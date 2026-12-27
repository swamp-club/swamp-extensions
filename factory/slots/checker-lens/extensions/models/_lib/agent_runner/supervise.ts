// Generated from agent-runner/extensions/models/_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

import { isWindows } from "./platform.ts";
import type { Platform } from "./types.ts";

/**
 * Runs a command and ends it, with everything it started, when standard input
 * closes: when the parent closes it, or is gone. Its arguments are "end" or
 * "keep" (what the command left running once it finished) and the command.
 *
 * On Linux it is started in a session of its own, so a signal to the parent's
 * process group cannot end the command before its children are known. The
 * command runs in the foreground there: a shell without job control has what it
 * runs in the background ignore SIGINT. macOS has no setsid, and its shell has
 * job control without a terminal, which gives the command its own group.
 */
export const SUPERVISOR = `
after=$1; shift
exec 3<&0 4>&2 </dev/null 2>/dev/null # what this shell says is not output
unset SHLVL OLDPWD
table() { # pid, parent, and session (Linux) or process group
  if [ -r /proc/self/stat ]; then
    for file in /proc/[0-9]*/stat; do
      read -r line <"$file" || continue
      pid=\${line%% *}
      set -- \${line##*) }
      echo "$pid $2 $4"
    done
  else
    PATH=/usr/bin:/bin ps -axo pid=,ppid=,pgid=
  fi
}
tree() { # what descends from $1 or is in its group, deepest first, without $2
  found=" $1 "; list=; all=$(table); more=1
  while [ $more = 1 ]; do
    more=0
    while read -r pid parent group; do
      if [ "$pid" = "$2" ] || [ "$parent" = "$2" ]; then continue; fi
      case "$found" in *" $pid "*) continue ;; esac
      if [ "$group" != "$1" ]; then
        case "$found" in *" $parent "*) ;; *) continue ;; esac
      fi
      found="$found$pid "; list="$pid $list"; more=1
    done <<TABLE
$all
TABLE
  done
  echo "$list"
}
sweep() { # $3 is $1 itself, or empty to spare it
  before=
  for round in 1 2 3 4 5; do # frozen first, so nothing new is started
    now=$(tree "$1" "$2")
    kill -STOP $now $3
    [ "$now" = "$before" ] && break
    before=$now
  done
  # The command goes last: when it ends, so does whoever runs this.
  kill -KILL $now $3
} >/dev/null
if [ -r /proc/self/stat ]; then
  {
    trap '' TERM INT HUP
    read -r self rest </proc/self/stat
    while read -r rest <&3; do :; done
    sweep $$ "$self"
  } >/dev/null 4>&- &
  watcher=$!
  trap : TERM INT HUP
  (exec "$@" 2>&4 3<&- 4>&-) # dash would report a killed command on its stderr
  code=$?
  kill -KILL $watcher; wait $watcher
  [ "$after" = end ] && sweep $$ none
else
  set -m
  "$@" 2>&4 3<&- 4>&- &
  agent=$!
  trap 'sweep $agent none $agent; exit 143' TERM INT HUP
  {
    trap '' TERM INT HUP
    while read -r rest <&3; do :; done
    sweep $agent none $agent
  } >/dev/null 4>&- &
  watcher=$!
  while :; do # it can also return because the command was frozen
    wait $agent
    code=$?
    kill -0 $agent || break
    sleep 0.2
  done
  kill -KILL $watcher; wait $watcher
  [ "$after" = end ] && sweep $agent none
fi
exit $code
`;

/** How long output may stay open once the command and its children ended. */
const OUTPUT_GRACE_MS = 2_000;

export interface SupervisedOptions {
  readonly args: readonly string[];
  readonly cwd: string;
  readonly env: Record<string, string>;
  readonly platform: Platform;
  readonly signal: AbortSignal;
  readonly timeLimitMs?: number;
  /** End what the command left running once it finished. */
  readonly endLeftovers: boolean;
}

export interface SupervisedOutput {
  readonly code: number;
  readonly stdout: string;
  readonly stderr: string;
  /** The time limit ended it. */
  readonly timedOut: boolean;
}

/** Collects a stream; stop() gives up on what has not come by then. */
function collect(stream: ReadableStream<Uint8Array>) {
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  const done = (async () => {
    while (true) {
      const { value, done } = await reader.read();
      if (done) return;
      chunks.push(value);
    }
  })();
  return {
    done,
    stop: () => reader.cancel(),
    text: async () =>
      new TextDecoder().decode(await new Blob(chunks as BlobPart[]).bytes()),
  };
}

async function setsidPath(): Promise<string | undefined> {
  for (const path of ["/usr/bin/setsid", "/bin/setsid"]) {
    try {
      await Deno.stat(path);
      return path;
    } catch {
      // Not here
    }
  }
}

/** The command line that runs a binary under the supervisor. */
async function supervised(
  binary: string,
  options: SupervisedOptions,
): Promise<string[]> {
  const line = [
    "/bin/sh",
    "-c",
    SUPERVISOR,
    "agent-supervisor",
    options.endLeftovers ? "end" : "keep",
    binary,
    ...options.args,
  ];
  const setsid = options.platform.startsWith("linux-")
    ? await setsidPath()
    : undefined;
  return setsid ? [setsid, ...line] : line;
}

/**
 * Runs a binary to its end. On macOS and Linux it never outlives this process,
 * even when this one is killed. On Windows only an abort ends it early.
 */
export async function runSupervised(
  binary: string,
  options: SupervisedOptions,
): Promise<SupervisedOutput> {
  options.signal.throwIfAborted();
  const plain = isWindows(options.platform);
  const [command, ...args] = plain
    ? [binary, ...options.args]
    : await supervised(binary, options);
  const child = new Deno.Command(command, {
    args,
    cwd: options.cwd,
    clearEnv: true,
    env: options.env,
    stdin: plain ? "null" : "piped",
    stdout: "piped",
    stderr: "piped",
  }).spawn();

  let closed = false;
  let ended = false;
  const status = child.status.finally(() => ended = true);
  // Closing its standard input tells the supervisor to end everything.
  const stop = async () => {
    if (closed) return;
    closed = true;
    try {
      if (plain) child.kill();
      else await child.stdin.close();
    } catch {
      // It has ended
    }
  };
  let timedOut = false;
  const timer = options.timeLimitMs === undefined
    ? undefined
    : setTimeout(() => {
      timedOut = !closed && !ended;
      stop();
    }, options.timeLimitMs);
  options.signal.addEventListener("abort", stop);
  if (options.signal.aborted) stop();

  const stdout = collect(child.stdout);
  const stderr = collect(child.stderr);
  const outputs = Promise.all([stdout.done, stderr.done]);
  try {
    const { code } = await status;
    clearTimeout(timer);
    if (options.endLeftovers || closed) {
      // A process that detached itself may hold the output open for good.
      let grace: ReturnType<typeof setTimeout> | undefined;
      await Promise.race([
        outputs,
        new Promise((resolve) => grace = setTimeout(resolve, OUTPUT_GRACE_MS)),
      ]);
      clearTimeout(grace);
      await Promise.all([stdout.stop(), stderr.stop()]);
    }
    await outputs;
    return {
      code,
      stdout: await stdout.text(),
      stderr: await stderr.text(),
      timedOut,
    };
  } finally {
    clearTimeout(timer);
    options.signal.removeEventListener("abort", stop);
    await stop();
  }
}
