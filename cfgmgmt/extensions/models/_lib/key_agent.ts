// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

/**
 * A private ssh-agent that holds one key for one ssh or scp process, so a key
 * given as content never touches disk (swamp-club #6548).
 *
 * Mirrors the per-call agent of `@swamp/ssh` (`_lib/identities.ts`), copied
 * rather than imported because extensions do not import each other.
 *
 * @module
 */

import { withTrailingNewline } from "./identity.ts";

/** How long ssh-agent may take to start, and ssh-add to load the key. */
const START_TIMEOUT_MS = 30_000;
/**
 * Seconds the agent keeps the key. ssh authenticates within seconds of
 * starting; this only bounds an agent that outlives swamp and its helper.
 */
const KEY_LIFETIME_SEC = 300;
/** How long the helper gets to end the agent; it takes milliseconds. */
const RELEASE_MS = 1_000;

/**
 * Runs as ssh-agent's command, with the agent's directory as its argument.
 * `cat` returns when the pipe that only swamp holds closes, however swamp
 * ends. It ignores the signals a service manager or terminal sends to every
 * process, or it would die before cleaning up. If it is killed anyway,
 * ssh-agent notices within about 10s and exits.
 */
const AGENT_HOLDER = `trap "" TERM INT HUP
echo "$SSH_AGENT_PID"
cat >/dev/null
kill "$SSH_AGENT_PID" 2>/dev/null
rm -rf -- "$1"`;

/** A running agent that holds one key. */
export interface KeyAgent {
  /** The ssh and scp options that offer that key alone. */
  args: string[];
  /** Ends the agent and removes its directory. */
  release(): Promise<void>;
}

/** Whether `promise` settles within `ms`. */
async function settlesWithin(
  promise: Promise<unknown>,
  ms: number,
): Promise<boolean> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise.then(() => true, () => true),
      new Promise<boolean>((resolve) => {
        timer = setTimeout(() => resolve(false), ms);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

/** The first line of `stream`, or undefined when it ends without one. */
async function firstLine(
  stream: ReadableStream<Uint8Array>,
): Promise<string | undefined> {
  const decoder = new TextDecoder();
  let text = "";
  for await (const chunk of stream) {
    text += decoder.decode(chunk, { stream: true });
    const end = text.indexOf("\n");
    if (end !== -1) return text.slice(0, end).trim();
  }
  return undefined;
}

/** Runs ssh-add against the agent at `socket` and returns its stdout. */
async function sshAdd(
  socket: string,
  args: string[],
  stdin?: string,
): Promise<string> {
  // swamp-quality-ignore deno-command
  const child = new Deno.Command("ssh-add", {
    args,
    // Never ask for a passphrase. Detached, it has no terminal to ask on;
    // OpenSSH before 8.4 ignores SSH_ASKPASS_REQUIRE and could open a window,
    // so its askpass program is one that just fails.
    env: {
      SSH_AUTH_SOCK: socket,
      SSH_ASKPASS_REQUIRE: "never",
      SSH_ASKPASS: "false",
      DISPLAY: "",
    },
    detached: true,
    stdin: stdin === undefined ? "null" : "piped",
    stdout: "piped",
    stderr: "piped",
    signal: AbortSignal.timeout(START_TIMEOUT_MS),
  }).spawn();
  if (stdin !== undefined) {
    const writer = child.stdin.getWriter();
    try {
      await writer.write(new TextEncoder().encode(stdin));
      await writer.close();
    } catch {
      // It exited before reading; its status and stderr, read below, say why.
    }
  }
  const out = await child.output();
  if (!out.success) {
    const stderr = new TextDecoder().decode(out.stderr).trim();
    throw new Error(
      `ssh-add ${args[0]} exited ${out.signal ?? out.code}: ${
        stderr || "no message"
      }`,
    );
  }
  return new TextDecoder().decode(out.stdout);
}

/** Starts the agent in `dir` under its helper; see {@link AGENT_HOLDER}. */
async function startAgent(
  dir: string,
  socket: string,
): Promise<{ release(): Promise<void> }> {
  // Detached, so a Ctrl-C meant for swamp does not reach it.
  // swamp-quality-ignore deno-command
  const child = new Deno.Command("ssh-agent", {
    args: ["-a", socket, "sh", "-c", AGENT_HOLDER, "swamp-cfgmgmt-agent", dir],
    detached: true,
    stdin: "piped",
    stdout: "piped",
    stderr: "piped",
  }).spawn();
  let stderrText = "";
  const stderr = new Response(child.stderr).text().then((text) => {
    stderrText = text.trim();
  }, () => {});
  // 0 until checked, and never signalled as such: it means a whole group.
  let agentPid = 0;

  const release = async () => {
    await child.stdin.close().catch(() => {});
    if (!await settlesWithin(child.status, RELEASE_MS)) {
      // The helper is stuck: end the agent itself, then the helper.
      try {
        if (agentPid > 0) Deno.kill(agentPid, "SIGTERM");
      } catch {
        // Already gone.
      }
      try {
        child.kill("SIGKILL");
      } catch {
        // Already gone.
      }
      await child.status;
    }
    await settlesWithin(stderr, RELEASE_MS);
  };

  let line: string | undefined;
  const reading = firstLine(child.stdout).then((l) => {
    line = l;
  });
  if (!await settlesWithin(reading, START_TIMEOUT_MS) || line === undefined) {
    await release();
    const { code } = await child.status;
    throw new Error(
      `ssh-agent did not start (exit ${code}): ${stderrText || "no message"}`,
    );
  }
  if (!/^[1-9]\d*$/.test(line)) {
    await release();
    throw new Error("ssh-agent did not report SSH_AGENT_PID");
  }
  agentPid = Number(line);
  child.unref();
  return { release };
}

/**
 * Starts an agent in a fresh directory under `parent` and loads `key` into it
 * over stdin. Only the public half is written to disk. Throws when the key
 * cannot be loaded; it never goes to a file instead.
 */
export async function startKeyAgent(
  parent: string,
  key: string,
): Promise<KeyAgent> {
  // Its socket path is shorter than the control sockets beside it, which
  // `socketBase` already keeps within the limit.
  const dir = await Deno.makeTempDir({ dir: parent, prefix: "agent-" });
  const socket = `${dir}/s`;
  let agent: { release(): Promise<void> } | undefined;
  const release = async () => {
    await agent?.release();
    await Deno.remove(dir, { recursive: true }).catch(() => {});
  };
  try {
    agent = await startAgent(dir, socket);
    await sshAdd(
      socket,
      ["-t", String(KEY_LIFETIME_SEC), "-"],
      withTrailingNewline(key),
    );
    // The agent is fresh, so the one key it lists is this one.
    const publicKey = await sshAdd(socket, ["-L"]);
    const publicKeyFile = `${dir}/key.pub`;
    await Deno.writeTextFile(publicKeyFile, publicKey, { mode: 0o600 });
    return {
      args: [
        "-o",
        "IdentitiesOnly=yes",
        "-o",
        `IdentityAgent=${socket}`,
        // `ForwardAgent yes` in the runner's ssh_config would hand this agent
        // to the target.
        "-o",
        "ForwardAgent=no",
        "-i",
        publicKeyFile,
      ],
      release,
    };
  } catch (err) {
    await release();
    throw new Error(
      `could not load the SSH key given as content into an ssh-agent: ${
        err instanceof Error ? err.message : String(err)
      }. The key is never written to disk, so the machine running swamp needs ssh-agent and ssh-add (OpenSSH 8 or newer) and sh. A key with a passphrase cannot be loaded. To use a key file instead, set nodeIdentityFile (sshIdentityFile on @swamp/cfgmgmt/node).`,
    );
  }
}
