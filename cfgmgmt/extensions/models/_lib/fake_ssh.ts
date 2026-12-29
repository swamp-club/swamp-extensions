// Copyright (C) 2026 Adam Jacob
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
// Test harness: stand-in `ssh`, `scp`, `ssh-agent` and `ssh-add` binaries on
// PATH, so models run end to end against scripted remote output with no
// network. The keys tests use are not real, which a real ssh-add would refuse.
//
// The fake `ssh` treats ControlMaster calls (`-M`, `-O`) as successes, logs
// every remote command, and answers it from the first rule whose `match` is a
// substring of the command; unmatched commands exit 0 with no output. The fake
// `scp` logs the remote destination and keeps a copy of the uploaded file.

import type { DataHandle, Logger, ModelContext } from "./context.ts";
import { HOST_KEY_POLICY_ENV } from "./host_keys.ts";
import { SUDO_OK } from "./ssh.ts";

/** A scripted answer: the first rule whose `match` is a substring of a remote command supplies its stdout and exit code. */
export interface FakeRule {
  match: string;
  stdout?: string;
  exitCode?: number;
  /**
   * For a command run through sudo: sudo itself refuses (no marker, exit 1),
   * as with a wrong password or missing sudo rights.
   */
  sudoFails?: boolean;
  /**
   * Answer only the first matching command; later matches fall through to
   * the next rule, so a test can script a command that changes its answer.
   */
  once?: boolean;
}

/** What a test can inspect after the models ran against the fake. */
export interface FakeSsh {
  /** Remote commands the models ran, in order. */
  commands(): Promise<string[]>;
  /**
   * Content uploaded with scp, keyed by where it was installed (the upload
   * path itself when no install command moved it).
   */
  uploads(): Promise<Map<string, string>>;
  /** Every ssh and scp process started, in no particular order. */
  invocations(): Promise<Invocation[]>;
}

/** One ssh or scp process the code under test started. */
export interface Invocation {
  tool: "ssh" | "scp";
  args: string[];
  /** The `-i` argument, if any. */
  identityPath?: string;
  /** What the `-i` file held while the process ran (undefined if absent). */
  identityContent?: string;
  /** The `-i` file's permissions while the process ran, as `ls -l` shows them. */
  identityMode?: string;
  /** The agent socket given as `IdentityAgent`, if any. */
  agentSocket?: string;
  /** The private key that agent held while the process ran. */
  agentKey?: string;
}

/** Options for {@link withFakeSsh}. */
export interface FakeSshOptions {
  /**
   * No master is running (`ssh -O check` fails), so getConnection starts one
   * with `ssh -M` instead of reusing a socket.
   */
  masterDown?: boolean;
}

// Records each process: its arguments, and the -i file as it was while the
// process ran. Concurrent processes each get their own mktemp directory.
const RECORD = `
call="$(mktemp -d "$dir/calls/XXXXXX")"
printf '%s' "$tool" > "$call/tool"
prev=""
for a in "$@"; do
  printf '%s\\0' "$a" >> "$call/argv"
  if [ "$prev" = "-i" ]; then
    printf '%s' "$a" > "$call/ipath"
    if [ -f "$a" ]; then
      cp "$a" "$call/ikey"
      ls -l "$a" | cut -c1-10 > "$call/imode"
    fi
  fi
  case "$a" in IdentityAgent=*)
    sock="\${a#IdentityAgent=}"
    printf '%s' "$sock" > "$call/asock"
    held="$dir/agents/$(basename "$(dirname "$sock")")"
    [ -e "$sock" ] && cp "$held" "$call/akey" ;;
  esac
  prev="$a"
done
`;

// `-a <socket> <command...>`: like the real one, runs the command with the
// agent's pid in its environment. A sleep stands in for the agent itself.
const SSH_AGENT_SCRIPT = `#!/bin/sh
sock="$2"
shift 2
: > "$sock"
sleep 30 </dev/null >/dev/null 2>&1 &
export SSH_AGENT_PID=$!
exec "$@"
`;

// Keeps each agent's key under the harness directory, not beside the socket,
// so a test can still tell whether the code under test wrote a key there.
const SSH_ADD_SCRIPT = `#!/bin/sh
dir="$(dirname "$0")"
held="$dir/agents/$(basename "$(dirname "$SSH_AUTH_SOCK")")"
case "$1" in
  -t) cat > "$held" ;;
  -L) echo "ssh-ed25519 fake$(cksum < "$held" | cut -d' ' -f1) (stdin)" ;;
esac
`;

const SSH_SCRIPT = `#!/bin/sh
dir="$(dirname "$0")"
tool=ssh
${RECORD}
case " $* " in *" -O check "*) [ -e "$dir/master-down" ] && exit 255 ;; esac
# ssh's own options are every argument before the remote command (the last).
opts=""
for a in "$@"; do opts="$opts \${last-}"; last="$a"; done
case "$opts " in *" -M "*|*" -O "*) exit 0 ;; esac
printf '%s\\0' "$last" >> "$dir/commands.log"
# Like real sudo, the wrapped shell prints the marker before the command runs.
case "$last" in *${SUDO_OK}*) sudo=1 ;; *) sudo=0 ;; esac
tab="$(printf '\\t')"
while IFS="$tab" read -r pat code out flag; do
  [ -n "$pat" ] || continue
  case "$last" in *"$pat"*)
    # A "once" rule answers its first match only, then later rules answer.
    case "$flag" in *once*)
      [ -e "$dir/used-$out" ] && continue
      : > "$dir/used-$out" ;;
    esac
    case "$flag" in *sudofails*) fails=1 ;; *) fails=0 ;; esac
    if [ "$sudo" = 1 ] && [ "$fails" = 1 ]; then
      echo "sudo: a password is required" >&2; exit 1
    fi
    [ "$sudo" = 1 ] && [ "$code" != 255 ] && printf '%s\\n' ${SUDO_OK}
    cat "$dir/$out"; exit "$code" ;;
  esac
done < "$dir/rules.tsv"
[ "$sudo" = 1 ] && printf '%s\\n' ${SUDO_OK}
exit 0
`;

const SCP_SCRIPT = `#!/bin/sh
dir="$(dirname "$0")"
tool=scp
${RECORD}
for a in "$@"; do src="$dst"; dst="$a"; done
remote="\${dst#*:}"
n=$(ls "$dir/uploads" | wc -l | tr -d ' ')
cp "$src" "$dir/uploads/$n"
printf '%s\\0' "$remote" >> "$dir/uploads.log"
`;

function splitNul(text: string): string[] {
  return text.split("\0").filter((s) => s.length > 0);
}

// The install script names its destination as `dest='<path>'`, or
// `dest='\\''<path>'\\''` once sudo's `sh -c` has quoted the script again.
const INSTALL_DEST = /dest=(?:'\\'')?'?([^'\\\n]+)/;

/**
 * Where a staged upload ended up: the destination of the install command that
 * moved it, or the upload path itself when nothing moved it.
 */
function installedPath(staged: string, commands: string[]): string {
  const install = commands.find((c) =>
    c.includes(staged) && c.includes("set -e")
  );
  return install?.match(INSTALL_DEST)?.[1] ?? staged;
}

async function readIfPresent(path: string): Promise<string | undefined> {
  try {
    return await Deno.readTextFile(path);
  } catch {
    return undefined;
  }
}

async function readInvocations(dir: string): Promise<Invocation[]> {
  const out: Invocation[] = [];
  for await (const entry of Deno.readDir(`${dir}/calls`)) {
    const call = `${dir}/calls/${entry.name}`;
    out.push({
      tool: (await Deno.readTextFile(`${call}/tool`)) as "ssh" | "scp",
      args: splitNul(await readIfPresent(`${call}/argv`) ?? ""),
      identityPath: await readIfPresent(`${call}/ipath`),
      identityContent: await readIfPresent(`${call}/ikey`),
      identityMode: (await readIfPresent(`${call}/imode`))?.trim(),
      agentSocket: await readIfPresent(`${call}/asock`),
      agentKey: await readIfPresent(`${call}/akey`),
    });
  }
  return out;
}

/**
 * Runs `fn` with the fake binaries first on PATH. PATH is restored, and the
 * fake's directory removed, whether `fn` passes or throws. The host-key
 * policy environment variable is cleared for the duration, so a runner that
 * exports it cannot change what the tests see; a test that needs it sets it
 * inside `fn`.
 */
export async function withFakeSsh(
  rules: FakeRule[],
  fn: (fake: FakeSsh) => Promise<void>,
  options: FakeSshOptions = {},
): Promise<void> {
  const dir = await Deno.makeTempDir({ prefix: "cfgmgmt-fake-ssh-" });
  const originalPath = Deno.env.get("PATH");
  const originalPolicy = Deno.env.get(HOST_KEY_POLICY_ENV);
  Deno.env.delete(HOST_KEY_POLICY_ENV);
  try {
    await Deno.mkdir(`${dir}/calls`);
    if (options.masterDown) await Deno.writeTextFile(`${dir}/master-down`, "");
    await Deno.writeTextFile(`${dir}/ssh`, SSH_SCRIPT, { mode: 0o755 });
    await Deno.writeTextFile(`${dir}/scp`, SCP_SCRIPT, { mode: 0o755 });
    await Deno.writeTextFile(`${dir}/ssh-agent`, SSH_AGENT_SCRIPT, {
      mode: 0o755,
    });
    await Deno.writeTextFile(`${dir}/ssh-add`, SSH_ADD_SCRIPT, { mode: 0o755 });
    await Deno.mkdir(`${dir}/agents`);
    await Deno.mkdir(`${dir}/uploads`);
    await Deno.writeTextFile(`${dir}/commands.log`, "");
    await Deno.writeTextFile(`${dir}/uploads.log`, "");
    const lines: string[] = [];
    for (const [i, rule] of rules.entries()) {
      if (rule.match.includes("\t")) throw new Error("rule match has a tab");
      await Deno.writeTextFile(`${dir}/out-${i}`, rule.stdout ?? "");
      lines.push(
        `${rule.match}\t${rule.exitCode ?? 0}\tout-${i}\t${
          [rule.sudoFails && "sudofails", rule.once && "once"]
            .filter(Boolean).join(",") || "-"
        }`,
      );
    }
    await Deno.writeTextFile(`${dir}/rules.tsv`, lines.join("\n") + "\n");
    Deno.env.set("PATH", `${dir}:${originalPath ?? ""}`);

    await fn({
      commands: async () =>
        splitNul(await Deno.readTextFile(`${dir}/commands.log`)),
      uploads: async () => {
        const remotes = splitNul(await Deno.readTextFile(`${dir}/uploads.log`));
        const commands = splitNul(
          await Deno.readTextFile(`${dir}/commands.log`),
        );
        const out = new Map<string, string>();
        for (const [i, remote] of remotes.entries()) {
          out.set(
            installedPath(remote, commands),
            await Deno.readTextFile(`${dir}/uploads/${i}`),
          );
        }
        return out;
      },
      invocations: () => readInvocations(dir),
    });
  } finally {
    if (originalPath === undefined) Deno.env.delete("PATH");
    else Deno.env.set("PATH", originalPath);
    if (originalPolicy === undefined) Deno.env.delete(HOST_KEY_POLICY_ENV);
    else Deno.env.set(HOST_KEY_POLICY_ENV, originalPolicy);
    await Deno.remove(dir, { recursive: true });
  }
}

/** One log call recorded by the fake context. */
export interface LogLine {
  level: "debug" | "info" | "warn" | "error";
  message: string;
  props?: Record<string, unknown>;
}

/** One resource write recorded by the fake context. */
export interface Write {
  specName: string;
  name: string;
  data: Record<string, unknown>;
}

/** A model context that records every resource write and log line. */
export function fakeContext<G>(
  globalArgs: G,
  repoDir = "/nonexistent",
): ModelContext<G> & { writes: Write[]; logs: LogLine[] } {
  const writes: Write[] = [];
  const logs: LogLine[] = [];
  const at =
    (level: LogLine["level"]) =>
    (message: string, props?: Record<string, unknown>) => {
      logs.push({ level, message, props });
    };
  const logger: Logger = {
    debug: at("debug"),
    info: at("info"),
    warn: at("warn"),
    error: at("error"),
  };
  return {
    globalArgs,
    repoDir,
    logger,
    writes,
    logs,
    writeResource: (specName, name, data): Promise<DataHandle> => {
      writes.push({ specName, name, data });
      return Promise.resolve({ name });
    },
  };
}
