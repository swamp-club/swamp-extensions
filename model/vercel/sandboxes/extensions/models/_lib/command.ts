// Copyright (C) 2027 Elder Swamp Club, Inc.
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

// Auto-generated shared helper for Vercel sandbox extension models.
// Do not edit manually. Re-generate with: deno task generate:vercel

import {
  asRecord,
  call,
  type Doc,
  inSession,
  type MethodContext,
  type MethodResult,
  recordName,
  refuseOldInputs,
  send,
  type Session,
  sessionOf,
  sleep,
  target,
  timing,
  type VercelArgs,
  VercelError,
} from "./sandbox_api.ts";

export interface CommandOptions {
  timeoutMs: number;
  waitMs: number;
  maxOutputBytes: number;
  cwd?: string;
  env?: Record<string, string>;
  sudo?: boolean;
  warn?: (message: string) => void;
}

export interface CommandResult {
  command_id: string;
  exitCode: number;
  stdout: string;
  stderr: string;
  /** Output went past the limit and the rest was dropped */
  truncated: boolean;
  /** Vercel killed the command when its time was up */
  timedOut: boolean;
}

/** The start of each output stream, up to a number of bytes. */
class Output {
  readonly text = { stdout: "", stderr: "" };
  /** Characters received, which is where a new connection picks up */
  readonly received = { stdout: 0, stderr: 0 };
  truncated = false;
  #bytes = { stdout: 0, stderr: 0 };

  constructor(readonly maxBytes: number) {}

  add(stream: "stdout" | "stderr", data: string): void {
    this.received[stream] += data.length;
    const bytes = new TextEncoder().encode(data);
    const room = this.maxBytes - this.#bytes[stream];
    if (bytes.length <= room) {
      this.text[stream] += data;
      this.#bytes[stream] += bytes.length;
      return;
    }
    this.truncated = true;
    // A character cut in half at the limit is left out.
    this.text[stream] += new TextDecoder().decode(
      bytes.subarray(0, Math.max(0, room)),
      { stream: true },
    );
    this.#bytes[stream] = this.maxBytes;
  }

  get full(): boolean {
    return this.truncated && this.#bytes.stdout >= this.maxBytes &&
      this.#bytes.stderr >= this.maxBytes;
  }
}

/** Reads a command's output from its start, adding what is not yet known. */
async function readLogs(
  g: VercelArgs,
  path: string,
  output: Output,
  timeoutMs: number,
  signal: AbortSignal,
): Promise<void> {
  const resp = await send(g, { method: "GET", path, timeoutMs, signal });
  const type = (resp.headers.get("Content-Type") ?? "").split(";")[0].trim();
  if (type !== "application/x-ndjson" || !resp.body) {
    await resp.body?.cancel();
    throw new Error(
      "Vercel did not return the command's output in the expected format",
    );
  }
  const skip = { ...output.received };
  const line = (text: string) => {
    if (text.trim() === "") return;
    let frame: Doc | undefined;
    try {
      frame = asRecord(JSON.parse(text));
    } catch { /* cut off, or not JSON */ }
    if (!frame) throw new VercelError(null, "The output was cut off");
    if (frame.stream === "error") {
      const error = asRecord(frame.data);
      throw new VercelError(
        410,
        `the sandbox stopped (${String(error?.code ?? "unknown")})`,
        String(error?.code ?? ""),
      );
    }
    if (frame.stream !== "stdout" && frame.stream !== "stderr") return;
    if (typeof frame.data !== "string") return;
    const known = Math.min(skip[frame.stream], frame.data.length);
    skip[frame.stream] -= known;
    if (known < frame.data.length) {
      output.add(frame.stream, frame.data.slice(known));
    }
  };

  const reader = resp.body.pipeThrough(new TextDecoderStream()).getReader();
  try {
    let pending = "";
    while (!output.full) {
      let chunk;
      try {
        chunk = await reader.read();
      } catch {
        throw new VercelError(null, "Lost the connection to the output");
      }
      if (chunk.done) {
        line(pending);
        return;
      }
      const lines = (pending + chunk.value).split("\n");
      pending = lines.pop()!;
      lines.forEach(line);
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
}

/** Repeats a read that a lost connection broke, until the deadline. */
async function persist<T>(
  until: number,
  stop: AbortSignal,
  read: () => Promise<T>,
): Promise<T> {
  for (let attempt = 0;; attempt++) {
    try {
      return await read();
    } catch (error) {
      const delay = Math.min(
        timing.retryDelayMs * 2 ** attempt,
        timing.maxRetryDelayMs,
      );
      if (
        !(error instanceof VercelError) || !error.outcomeUnknown ||
        stop.aborted || Date.now() + delay > until
      ) throw error;
      await sleep(delay);
    }
  }
}

/** Resolves to null at a moment, unless stopped before it. */
function expiry(at: number, stop: AbortSignal): Promise<null> {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(null), Math.max(0, at - Date.now()));
    stop.addEventListener("abort", () => clearTimeout(timer));
  });
}

/**
 * Keeps a session alive while a command runs in it. Vercel stops a session
 * when its own time is up, whatever is running, so it is extended a little at
 * a time: once the command ends, the sandbox is not left running for long.
 */
async function keepAlive(
  g: VercelArgs,
  session: Session,
  commandEndsAt: number,
  done: AbortSignal,
  warn?: (message: string) => void,
): Promise<void> {
  let { endsAt } = session;
  while (endsAt !== undefined && !done.aborted) {
    if (endsAt >= commandEndsAt) return;
    if (endsAt - Date.now() <= timing.extendBeforeMs) {
      const duration = Math.ceil(Math.max(
        1_000,
        Math.min(timing.extendByMs, commandEndsAt - endsAt),
      ));
      try {
        const doc = await call(g, {
          method: "POST",
          path: `/v2/sandboxes/sessions/${session.id}/extend-timeout`,
          body: { duration },
          signal: done,
        });
        endsAt = sessionOf(doc)?.endsAt ?? endsAt + duration;
        continue;
      } catch (error) {
        // Usually the plan's longest session. The command may still finish.
        if (!done.aborted) {
          warn?.(
            `The sandbox stops at ${new Date(endsAt).toISOString()}, which ` +
              `may be before the command ends: ${(error as Error).message}`,
          );
        }
        return;
      }
    }
    await new Promise<void>((resolve) => {
      const finish = () => {
        clearTimeout(timer);
        done.removeEventListener("abort", finish);
        resolve();
      };
      const timer = setTimeout(finish, timing.extendCheckMs);
      done.addEventListener("abort", finish);
      if (done.aborted) finish();
    });
  }
}

/**
 * Set for every command. What a command starts inherits it, which is how the
 * leftovers of one that ran out of time are found.
 */
const MARKER = "SWAMP_EXEC_ID";

/** Starts a shell command and returns its ID. */
export async function start(
  g: VercelArgs,
  session: Session,
  script: string,
  options: Pick<CommandOptions, "timeoutMs" | "cwd" | "env" | "sudo">,
): Promise<string> {
  const { timeoutMs, cwd, env, sudo } = options;
  const { command } = await call(g, {
    method: "POST",
    path: `/v2/sandboxes/sessions/${session.id}/cmd`,
    body: {
      command: "sh",
      args: ["-c", script],
      timeout: Math.ceil(timeoutMs),
      cwd,
      env,
      sudo,
    },
    secrets: Object.values(options.env ?? {}),
  });
  const id = asRecord(command)?.id;
  if (typeof id !== "string") {
    throw new Error("Vercel started a command without an ID");
  }
  return id;
}

/**
 * Kills what a command left running. Vercel's time limit kills the shell but
 * not what the shell started, and Vercel then waits for those processes to
 * close the output before it says that the command has ended.
 */
async function killLeftovers(
  g: VercelArgs,
  session: Session,
  marker: string,
  sudo?: boolean,
): Promise<void> {
  await start(
    g,
    session,
    "for p in /proc/[0-9]*; do " +
      `if tr '\\0' '\\n' < "$p/environ" | grep -qx '${MARKER}=${marker}'; ` +
      'then kill -KILL "${p#/proc/}"; fi; done 2>/dev/null',
    { timeoutMs: 10_000, sudo },
  ).catch(() => {}); // The time limit is what gets reported either way.
}

/**
 * Runs a shell command and returns its output. The command has an ID as soon
 * as it starts, so a lost connection afterwards is made again and picks up
 * where it left off. A lost answer to the start itself is not repeated.
 */
export async function runCommand(
  g: VercelArgs,
  name: string,
  script: string,
  options: CommandOptions,
): Promise<CommandResult> {
  const { timeoutMs, waitMs, maxOutputBytes, sudo } = options;
  const marker = crypto.randomUUID();
  const env = { ...options.env, [MARKER]: marker };
  const { session, id } = await inSession(
    g,
    name,
    waitMs,
    async (session) => ({
      session,
      id: await start(g, session, script, { ...options, env }),
    }),
  );
  const path = `/v2/sandboxes/sessions/${session.id}/cmd/${
    encodeURIComponent(id)
  }`;
  const commandEndsAt = Date.now() + timeoutMs;
  const until = commandEndsAt + timing.killAfterMs + timing.commandGraceMs;
  // Past the deadline, so that it is the deadline that decides.
  const left = () => Math.max(1, until - Date.now()) + 5_000;
  const output = new Output(maxOutputBytes);
  const done = new AbortController();
  const alive = keepAlive(g, session, until, done.signal, options.warn);
  const logs = persist(
    until,
    done.signal,
    () => readLogs(g, `${path}/logs`, output, left(), done.signal),
  );
  const exit = persist(until, done.signal, () =>
    call(g, {
      method: "GET",
      path,
      query: { wait: "true" },
      timeoutMs: left(),
      signal: done.signal,
    }));
  // Each can fail after the other has decided the outcome.
  logs.catch(() => {});
  exit.catch(() => {});
  try {
    const ended = Promise.race([exit, logs.then(() => exit)]);
    let answer = await Promise.race([
      ended,
      expiry(commandEndsAt + timing.killAfterMs, done.signal),
    ]);
    const late = !answer;
    if (late) {
      await killLeftovers(g, session, marker, sudo);
      answer = await Promise.race([ended, expiry(until, done.signal)]);
    }
    if (!answer) {
      // Vercel has killed the command by now, but something still holds its
      // output open. This fails if it is the connection that is
      // gone, and then the outcome is unknown.
      await call(g, { method: "GET", path });
      return {
        command_id: id,
        exitCode: 137,
        ...output.text,
        truncated: output.truncated,
        timedOut: true,
      };
    }
    await logs;
    const result = asRecord(answer.command);
    if (typeof result?.exitCode !== "number") {
      throw new Error("Vercel returned no exit code");
    }
    const ran = typeof result.durationMs === "number"
      ? result.durationMs
      : Date.now() - (commandEndsAt - timeoutMs);
    // Killed once the time was up: what it left running, or itself (SIGKILL).
    const timedOut = late ||
      ran >= timeoutMs && [137, 9, -1].includes(result.exitCode);
    if (timedOut && !late) await killLeftovers(g, session, marker, sudo);
    return {
      command_id: id,
      exitCode: result.exitCode,
      ...output.text,
      truncated: output.truncated,
      timedOut,
    };
  } catch (error) {
    throw new Error(
      `The result of command ${id} in "${name}" is unknown: ` +
        (error as Error).message,
      { cause: error },
    );
  } finally {
    done.abort();
    await alive;
  }
}

export async function execInSandbox(
  context: MethodContext,
  args: {
    name?: string;
    command: string;
    cwd?: string;
    commandEnv?: Record<string, string>;
    sudo?: boolean;
    okExitCodes: number[] | "any";
    timeoutSeconds: number;
    waitSeconds: number;
    maxOutputBytes: number;
  },
): Promise<MethodResult> {
  refuseOldInputs(context, args, { env: "commandEnv" });
  const name = target(context, args);
  const startedAt = new Date();
  const result = await runCommand(context.globalArgs, name, args.command, {
    timeoutMs: args.timeoutSeconds * 1000,
    waitMs: args.waitSeconds * 1000,
    maxOutputBytes: args.maxOutputBytes,
    cwd: args.cwd,
    env: args.commandEnv,
    sudo: args.sudo,
    warn: (message) => context.logger.warning("{message}", { message }),
  });
  const record = recordName(name, "exec");
  const handle = await context.writeResource("exec", record, {
    sandbox: name,
    ...result,
    startedAt: startedAt.toISOString(),
    durationMs: Date.now() - startedAt.getTime(),
  });
  // Killed for taking too long is a failure whatever exit codes are accepted.
  if (result.timedOut) {
    throw new Error(
      `The command in "${name}" was stopped after ${args.timeoutSeconds} ` +
        `seconds; its output so far is in the "${record}" record`,
    );
  }
  if (
    args.okExitCodes !== "any" && !args.okExitCodes.includes(result.exitCode)
  ) {
    throw new Error(
      `The command in "${name}" exited ${result.exitCode}; its output is in ` +
        `the "${record}" record`,
    );
  }
  return { dataHandles: [handle] };
}
