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
 * Materialize `identityContent` keys for the duration of one method call.
 *
 * Agent path (identityContentMode auto/agent): start a private ssh-agent on
 * a socket in a fresh 0700 directory and load each key with
 * `ssh-add -t <lifetime> -` over stdin; its public half comes back from
 * `ssh-add -L`. The private key never touches disk. Each host then points at the
 * agent (`IdentityAgent`) and its own `.pub` (`-i`), with IdentitiesOnly so
 * ssh offers exactly that key.
 *
 * The agent ends with the call, and with swamp however swamp ends
 * (swamp-club #6250): it runs under a helper shell ({@link AGENT_HOLDER})
 * that waits on a pipe only this process holds. When the pipe closes the
 * helper kills the agent and removes the directory. If the helper itself is
 * killed, ssh-agent notices within about 10s that its command is gone and
 * exits; the `-t` lifetime bounds the key beyond that.
 *
 * Without a working agent the call fails; only mode file puts a private key
 * on disk (swamp-club #6273).
 *
 * File path (mode file): write the keys to 0600 files in a fresh 0700
 * directory and pass `-i`. A helper shell of the same kind
 * ({@link KEY_DIR_HOLDER}) removes the directory when swamp ends. Only if
 * that helper is killed together with swamp can a key stay behind.
 *
 * Every spawn goes through the runner's seams, `executeCommand` and
 * `holdProcess`.
 * Temp directories avoid paths with whitespace: ssh splits
 * `UserKnownHostsFile` (and other `-o` path values) on spaces.
 *
 * @module
 */

import type { EffectiveHost } from "./hosts.ts";
import {
  anySignal,
  executeCommand,
  type HeldProcess,
  holdProcess,
} from "./runner.ts";

export type IdentityContentMode = "auto" | "agent" | "file";

export interface IdentityOptions {
  mode: IdentityContentMode;
  sshAgentBinary: string;
  sshAddBinary: string;
  /** Seconds the agent keeps each key (ssh-add -t). */
  keyLifetimeSec: number;
  /** The run's cancel signal. */
  signal: AbortSignal;
  logger: { warn(message: string, ...args: unknown[]): void };
}

export interface PreparedIdentities {
  hosts: EffectiveHost[];
  cleanup(): Promise<void>;
}

// macOS sockaddr_un.sun_path is 104 bytes including the NUL.
const UNIX_SOCKET_MAX = 103;

const HELPER_TIMEOUT_MS = 30_000;

/**
 * How long a helper gets to clean up and exit. It takes milliseconds; the
 * bound keeps a cancelled call within the few seconds swamp waits for a method.
 */
const HELPER_RELEASE_MS = 1_000;

/**
 * Runs as ssh-agent's command, with the agent's directory as its argument.
 * It ignores the signals a service manager or terminal sends to every
 * process, or it would die before removing the directory. `cat` returns when
 * the pipe closes.
 */
const AGENT_HOLDER = `trap "" TERM INT HUP
echo "$SSH_AGENT_PID"
cat >/dev/null
kill "$SSH_AGENT_PID" 2>/dev/null
rm -rf -- "$1"`;

/** The same for file mode: removes the key directory, its argument. */
const KEY_DIR_HOLDER = `trap "" TERM INT HUP
echo ready
cat >/dev/null
rm -rf -- "$1"`;

/**
 * Canonical key text: LF line endings, no trailing whitespace, one final
 * newline. Used for both the key handed to ssh and agent de-duplication, so
 * the same key with CRLF or extra blank lines is loaded once.
 */
function withTrailingNewline(key: string): string {
  return key.replaceAll("\r\n", "\n").trimEnd() + "\n";
}

/** `<algorithm> <base64>` of an `ssh-add -L` line — the comment varies. */
function keyId(line: string): string {
  return line.split(/\s+/).slice(0, 2).join(" ");
}

function needsIdentity(host: EffectiveHost): boolean {
  return host.transport.kind === "ssh" &&
    host.transport.identityContent !== undefined;
}

/** Spawn a short helper and return stdout, throwing on any failure. */
async function helper(
  command: string,
  args: string[],
  env: Record<string, string>,
  cancel: AbortSignal,
  stdin?: string,
): Promise<string> {
  const out = await executeCommand({
    command,
    args,
    env,
    stdin,
    capture: true,
    signal: anySignal([AbortSignal.timeout(HELPER_TIMEOUT_MS), cancel]),
  });
  if (out.code !== 0) {
    throw new Error(
      `${command} ${args[0] ?? ""} exited ${out.code ?? out.signal}: ${
        out.stderr.trim() || "no message"
      }`,
    );
  }
  return out.stdout;
}

/**
 * A fresh temp directory whose path has no whitespace. ssh splits some
 * `-o` path values (UserKnownHostsFile) on spaces, so a TMPDIR containing
 * one would silently point ssh at the wrong file; fall back to /tmp.
 */
export async function makeSafeTempDir(prefix: string): Promise<string> {
  const dir = await Deno.makeTempDir({ prefix });
  if (!/\s/.test(dir)) return dir;
  await Deno.remove(dir);
  return await Deno.makeTempDir({ prefix, dir: "/tmp" });
}

async function prepareFiles(
  hosts: EffectiveHost[],
  opts: IdentityOptions,
): Promise<PreparedIdentities> {
  const dir = await makeSafeTempDir("swamp-ssh-key-");
  let holder: HeldProcess | undefined;
  const cleanup = async () => {
    try {
      await Deno.remove(dir, { recursive: true });
    } catch {
      // Already removed — ignore.
    }
    if (holder !== undefined && !await holder.release(HELPER_RELEASE_MS)) {
      holder.kill();
    }
  };
  try {
    // Before any key is written, so there is no moment when one is on disk
    // and nothing would remove it.
    try {
      holder = await holdProcess({
        command: "sh",
        args: ["-c", KEY_DIR_HOLDER, "swamp-ssh-key", dir],
        startTimeoutMs: HELPER_TIMEOUT_MS,
        signal: opts.signal,
      });
    } catch (err) {
      if (opts.signal.aborted) throw new Error("the run was cancelled");
      opts.logger.warn(
        "identityContentMode 'file': could not start the helper that removes the key file if swamp is killed during the call ({reason})",
        { reason: err instanceof Error ? err.message : String(err) },
      );
    }
    const patched: EffectiveHost[] = [];
    for (const [i, host] of hosts.entries()) {
      if (host.transport.kind !== "ssh" || !needsIdentity(host)) {
        patched.push(host);
        continue;
      }
      const keyFile = `${dir}/k${i}`;
      await Deno.writeTextFile(
        keyFile,
        withTrailingNewline(host.transport.identityContent!),
        { mode: 0o600 },
      );
      patched.push({
        ...host,
        transport: {
          ...host.transport,
          identityFile: keyFile,
          identityContent: undefined,
        },
      });
    }
    return { hosts: patched, cleanup };
  } catch (err) {
    await cleanup();
    throw err;
  }
}

async function prepareAgent(
  hosts: EffectiveHost[],
  opts: IdentityOptions,
): Promise<PreparedIdentities> {
  const dir = await makeSafeTempDir("swamp-ssh-agent-");
  await Deno.chmod(dir, 0o700);
  const socket = `${dir}/a.sock`;
  let agent: HeldProcess | undefined;
  // Set only once checked: 0 and -1 would signal whole groups of processes.
  let agentPid: number | undefined;

  const cleanup = async () => {
    if (agent !== undefined && !await agent.release(HELPER_RELEASE_MS)) {
      // The helper is stuck: end the agent itself, then the helper.
      try {
        if (agentPid !== undefined) Deno.kill(agentPid, "SIGTERM");
      } catch {
        // Already gone.
      }
      agent.kill();
    }
    try {
      await Deno.remove(dir, { recursive: true });
    } catch {
      // The helper already removed it — ignore.
    }
  };

  try {
    if (socket.length > UNIX_SOCKET_MAX) {
      throw new Error(`agent socket path too long (${socket.length} bytes)`);
    }
    agent = await holdProcess({
      command: opts.sshAgentBinary,
      args: ["-a", socket, "sh", "-c", AGENT_HOLDER, "swamp-ssh-agent", dir],
      startTimeoutMs: HELPER_TIMEOUT_MS,
      signal: opts.signal,
    });
    if (!/^[1-9]\d*$/.test(agent.firstLine)) {
      throw new Error("ssh-agent did not report SSH_AGENT_PID");
    }
    agentPid = Number(agent.firstLine);

    // One .pub per distinct key. Keys are added one at a time to a fresh
    // agent, so the line `ssh-add -L` lists after an add that it did not
    // list before is exactly that key's public half — a host can never be
    // pointed at another host's key. (`ssh-keygen -y -f /dev/stdin` is not
    // an option: OpenSSH's private-key permission check rejects a pipe,
    // which macOS reports as mode 0660.)
    const env = { SSH_AUTH_SOCK: socket };
    const add = (key: string) =>
      helper(
        opts.sshAddBinary,
        ["-t", String(opts.keyLifetimeSec), "-"],
        env,
        opts.signal,
        key,
      );
    const list = async () =>
      (await helper(opts.sshAddBinary, ["-L"], env, opts.signal))
        .split("\n").map((l) => l.trim()).filter((l) => l !== "");
    const pubByKey = new Map<string, string>();
    const pubById = new Map<string, string>();
    const listed = new Set<string>();
    const patched: EffectiveHost[] = [];
    for (const host of hosts) {
      if (host.transport.kind !== "ssh" || !needsIdentity(host)) {
        patched.push(host);
        continue;
      }
      if (host.transport.identityAgent !== undefined) {
        opts.logger.warn(
          "identityContent on {host}: using a per-call agent instead of identityAgent {agent}",
          { host: host.name, agent: host.transport.identityAgent },
        );
      }
      const key = withTrailingNewline(host.transport.identityContent!);
      let pubPath = pubByKey.get(key);
      if (pubPath === undefined) {
        await add(key);
        const lines = await list();
        const added = lines.filter((l) => !listed.has(keyId(l)));
        if (added.length === 0) {
          // The same key is already loaded under another encoding (PEM vs
          // OpenSSH format): the agent stores it once, so nothing new is
          // listed. Find out which by loading it alone, then reload the rest.
          // Nothing has connected yet, so briefly emptying the agent is safe;
          // a failed reload throws and the caller kills the agent.
          await helper(opts.sshAddBinary, ["-D"], env, opts.signal);
          await add(key);
          const alone = await list();
          pubPath = alone.length === 1
            ? pubById.get(keyId(alone[0]))
            : undefined;
          for (const other of pubByKey.keys()) await add(other);
          if (pubPath === undefined) {
            throw new Error(
              `could not identify the loaded key (ssh-add -L listed ${alone.length} keys after loading it alone)`,
            );
          }
        } else if (added.length !== 1) {
          throw new Error(
            `could not identify the loaded key (ssh-add -L listed ${added.length} new keys)`,
          );
        } else {
          for (const l of lines) listed.add(keyId(l));
          pubPath = `${dir}/k${pubById.size}.pub`;
          await Deno.writeTextFile(pubPath, added[0] + "\n", { mode: 0o600 });
          pubById.set(keyId(added[0]), pubPath);
        }
        pubByKey.set(key, pubPath);
      }
      patched.push({
        ...host,
        transport: {
          ...host.transport,
          identityFile: pubPath,
          identityAgent: socket,
          // Always yes: the per-call agent holds every identityContent key in
          // the call, so falling back to "any agent key" would offer other
          // hosts' keys. The user's own agent is not consulted here anyway.
          identitiesOnly: true,
          // Never forward this agent: it holds every identityContent key in
          // the call, so a forwarded copy would let one target sign as any
          // other. Put first so it wins over the user's extraOptions and
          // over `ForwardAgent yes` in the runner's ssh_config.
          extraOptions: ["ForwardAgent=no", ...host.transport.extraOptions],
          identityContent: undefined,
        },
      });
    }
    return { hosts: patched, cleanup };
  } catch (err) {
    await cleanup();
    throw err;
  }
}

/**
 * Patch every `identityContent` host so ssh can use its key: from a key file
 * in mode file, else from an agent. A key the agent cannot take fails the
 * call rather than going to disk. Hosts without identityContent pass through
 * untouched. Always call `cleanup()` in a finally.
 */
export async function prepareIdentities(
  hosts: EffectiveHost[],
  opts: IdentityOptions,
): Promise<PreparedIdentities> {
  if (!hosts.some(needsIdentity)) {
    return { hosts, cleanup: () => Promise.resolve() };
  }
  if (opts.signal.aborted) throw new Error("the run was cancelled");
  if (opts.mode === "file") return await prepareFiles(hosts, opts);
  try {
    return await prepareAgent(hosts, opts);
  } catch (err) {
    if (opts.signal.aborted) throw new Error("the run was cancelled");
    const reason = err instanceof Error ? err.message : String(err);
    // ssh-add does not say why it refuses a key with a passphrase.
    const hint = opts.mode === "auto"
      ? ". The key is not written to disk unless you set " +
        "`identityContentMode: file`, which uses a temporary key file for " +
        "the call. A key with a passphrase cannot be loaded into the agent."
      : "";
    throw new Error(
      `identityContentMode '${opts.mode}': could not load the key into an ssh-agent: ${reason}${hint}`,
    );
  }
}
