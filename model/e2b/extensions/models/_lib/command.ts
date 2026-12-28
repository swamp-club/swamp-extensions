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

// Auto-generated shared helper for E2B extension models.
// Do not edit manually. Re-generate with: deno task generate:e2b

import {
  asRecord,
  call,
  cleanText,
  type Doc,
  type E2bArgs,
  E2bError,
  isMissing,
  type MethodContext,
  type MethodResult,
  ownSettings,
  parseJson,
  readById,
  readInside,
  recordName,
  redact,
  running,
  sandboxPath,
  sendInside,
  type Session,
  sleep,
  target,
  timing,
} from "./e2b.ts";

export interface CommandOptions {
  timeoutMs: number;
  maxOutputBytes: number;
  cwd?: string;
  env?: Record<string, string>;
  sudo?: boolean;
}

export interface CommandResult {
  exitCode: number;
  stdout: string;
  stderr: string;
  /** Output went past the limit and the rest was dropped */
  truncated: boolean;
  /** The command was killed when its time was up */
  timedOut: boolean;
  /** Of a command that ran out of time: what went wrong while ending it */
  problem?: string;
}

// --- The Connect protocol: JSON messages, each after a 5-byte header ---

const START = "/process.Process/Start";
const CONNECT = "/process.Process/Connect";
/** Marks the last message, which says whether the call worked */
const LAST = 2;
/** No message of these calls comes near this, so more is a broken stream */
const MAX_MESSAGE = 16 * 1024 * 1024;

function envelope(message: Doc): Uint8Array {
  const json = new TextEncoder().encode(JSON.stringify(message));
  const bytes = new Uint8Array(5 + json.length);
  new DataView(bytes.buffer).setUint32(1, json.length);
  bytes.set(json, 5);
  return bytes;
}

/** The messages in a stream. A stream that just stops is an error. */
export async function* messages(
  body: AsyncIterable<Uint8Array> | Iterable<Uint8Array>,
): AsyncGenerator<{ last: boolean; message: Doc }> {
  let pending = new Uint8Array();
  for await (const chunk of body) {
    const joined = new Uint8Array(pending.length + chunk.length);
    joined.set(pending);
    joined.set(chunk, pending.length);
    pending = joined;
    while (pending.length >= 5) {
      const size = new DataView(pending.buffer, pending.byteOffset)
        .getUint32(1);
      if (size > MAX_MESSAGE) throw new Error("unexpected data");
      if (pending.length < 5 + size) break;
      const text = new TextDecoder().decode(pending.subarray(5, 5 + size));
      const last = (pending[0] & LAST) !== 0;
      yield { last, message: asRecord(parseJson(text)) ?? {} };
      if (last) return;
      pending = pending.slice(5 + size);
    }
  }
  throw new Error("the stream was cut off");
}

/** Codes of the Connect protocol that say nothing about the command. */
const LOST = ["unavailable", "unknown", "internal", "aborted"];

/**
 * Follows a process until it ends and returns its exit code, or -1 when a
 * signal ended it. An `E2bError` without a status means the connection was
 * lost, and the process may still run.
 */
async function follow(
  session: Session,
  path: string,
  message: Doc,
  options: {
    timeoutMs: number;
    signal: AbortSignal;
    sudo?: boolean;
    headers?: Record<string, string>;
    secrets?: string[];
  },
): Promise<number> {
  const resp = await sendInside(session, {
    method: "POST",
    path,
    raw: { type: "application/connect+json", content: envelope(message) },
    noRepeat: true,
    ...options,
    headers: {
      "Connect-Protocol-Version": "1",
      // Seconds. Keeps proxies from closing a stream with nothing to say.
      "Keepalive-Ping-Interval": "50",
      ...options.headers,
    },
  }, (resp) => resp);
  const lost = (why: string) =>
    new E2bError(null, `Lost the connection to the command: ${why}`);
  let exitCode: number | undefined;
  try {
    for await (const { last, message } of messages(resp.body ?? [])) {
      const end = asRecord(asRecord(message.event)?.end);
      // A field that is 0 is left out.
      if (end) {
        exitCode = typeof end.exitCode === "number" ? end.exitCode : 0;
      }
      const error = last ? asRecord(message.error) : undefined;
      if (error && exitCode === undefined) {
        const code = String(error.code);
        const text = cleanText(
          redact(String(error.message ?? code), [
            session.token,
            ...(options.secrets ?? []),
          ]),
        );
        if (LOST.includes(code)) throw lost(text);
        throw new E2bError(code === "not_found" ? 404 : 400, text, code);
      }
    }
  } catch (error) {
    // The end came through, which is all that matters.
    if (exitCode !== undefined) return exitCode;
    if (error instanceof E2bError) throw error;
    throw lost(error instanceof Error ? error.message : String(error));
  }
  if (exitCode === undefined) throw lost("it closed without an exit code");
  return exitCode;
}

// --- Running a command ---

/**
 * Runs the command with its output in files. That way output is not lost with
 * the connection, and something the command leaves running in the background
 * does not hold the call open.
 */
const WRAPPER = 'mkdir -m 700 "$1" || exit 1; ' +
  '/bin/sh -c "$2" >"$1/out" 2>"$1/err" </dev/null; ' +
  'code=$?; echo "$code" >"$1/code"; exit "$code"';

/**
 * Kills every process that has the marker in its environment. Going through
 * them twice catches one that was being started the first time.
 */
const KILL = "for round in 1 2; do for p in /proc/[0-9]*; do " +
  `if tr '\\0' '\\n' <"$p/environ" 2>/dev/null | grep -qxF "$1"; then ` +
  'kill -9 "${p#/proc/}" 2>/dev/null; fi; done; done; exit 0';

const shell = (script: string, ...args: string[]) => ({
  cmd: "/bin/sh",
  args: ["-c", script, "swamp", ...args],
});

/** Runs a short script of the runtime's own, whose output is not needed. */
async function helper(
  session: Session,
  sudo: boolean | undefined,
  script: string,
  ...args: string[]
): Promise<void> {
  await follow(session, START, { process: shell(script, ...args) }, {
    timeoutMs: 20_000,
    signal: new AbortController().signal,
    sudo,
  });
}

const message = (error: unknown) =>
  error instanceof Error ? error.message : String(error);

/** Kills a command. Returns what went wrong, if it could not. */
async function kill(
  session: Session,
  marker: string,
): Promise<string | undefined> {
  for (let attempt = 1;; attempt++) {
    try {
      await helper(session, true, KILL, marker);
      return undefined;
    } catch (error) {
      if (attempt === 3) {
        return `it could not be killed and may still run: ${message(error)}`;
      }
      await sleep(timing.reconnectDelayMs);
    }
  }
}

/** Gives the sandbox more time, a little at a time, until told to stop. */
async function keepAlive(
  g: E2bArgs,
  id: string,
  done: AbortSignal,
): Promise<void> {
  while (!done.aborted) {
    try {
      const doc = await call(g, {
        method: "GET",
        path: sandboxPath({ sandboxID: id }),
        signal: done,
      });
      const endsAt = Date.parse(String(doc.endAt));
      if (
        doc.state === "running" && !done.aborted &&
        endsAt - Date.now() < timing.extendBeforeMs
      ) {
        await call(g, {
          method: "POST",
          path: sandboxPath(doc, "/timeout"),
          body: { timeout: Math.ceil(timing.extendToMs / 1000) },
          signal: done,
        });
      }
    } catch { /* the next round tries again */ }
    if (done.aborted) return;
    await sleep(timing.extendCheckMs, done);
  }
}

/** Why a command that was lost cannot be followed, or null if it can. */
async function interruption(
  g: E2bArgs,
  session: Session,
): Promise<string | null> {
  const doc = await readById(g, session.id);
  if (!doc) return "the sandbox was deleted, or its time was up";
  if (doc.state !== "running") {
    return "the sandbox was paused, by hand or because it ran for as long as " +
      "the E2B plan allows; the command goes on if the sandbox is resumed " +
      "with its memory";
  }
  return null;
}

const text = (bytes: Uint8Array, max: number) =>
  // A character cut in half at the limit is left out.
  new TextDecoder().decode(bytes.subarray(0, max), {
    stream: bytes.length > max,
  });

/** Runs a shell command in a running sandbox and collects its output. */
export async function runCommand(
  g: E2bArgs,
  session: Session,
  command: string,
  options: CommandOptions,
): Promise<CommandResult> {
  const id = crypto.randomUUID();
  const dir = `/tmp/.swamp-exec-${id}`;
  const marker = `SWAMP_EXEC_ID=${id}`;
  const { sudo } = options;
  const secrets = Object.values(options.env ?? {});
  const giveUpAt = Date.now() + options.timeoutMs;
  const timeUp = AbortSignal.timeout(options.timeoutMs);
  const done = new AbortController();
  const alive = keepAlive(g, session.id, done.signal);
  const following = {
    // Only the time limit above ends the call.
    timeoutMs: options.timeoutMs + 60_000,
    signal: timeUp,
    sudo,
    secrets,
  };

  const finish = async (): Promise<number> => {
    let started = false;
    while (true) {
      try {
        if (started) {
          return await follow(
            session,
            CONNECT,
            { process: { tag: id } },
            following,
          );
        }
        started = true;
        return await follow(session, START, {
          process: {
            ...shell(WRAPPER, dir, command),
            envs: { ...options.env, SWAMP_EXEC_ID: id },
            ...(options.cwd ? { cwd: options.cwd } : {}),
          },
          tag: id,
          stdin: false,
        }, {
          ...following,
          // Ends the command even if nobody is left to do it.
          headers: { "Connect-Timeout-Ms": String(options.timeoutMs + 30_000) },
        });
      } catch (error) {
        if (!(error instanceof E2bError) || timeUp.aborted) throw error;
        if (isMissing(error)) {
          // It ended a while ago, or never started.
          const code = await readInside(session, `${dir}/code`, 16)
            .then((bytes) => text(bytes, 16).trim()).catch(() => "");
          if (/^\d+$/.test(code)) return Number(code);
          const why = await interruption(g, session);
          throw new Error(
            `Lost the command in "${session.name}": ${
              why ?? "it did not start, or was killed"
            }`,
          );
        }
        if (!error.outcomeUnknown) {
          throw new Error(
            `The command in "${session.name}" did not start: ${error.message}`,
          );
        }
        await sleep(timing.reconnectDelayMs);
        const why = await interruption(g, session).catch(() => null);
        if (why) {
          throw new Error(`Lost the command in "${session.name}": ${why}`);
        }
      }
    }
  };

  let timedOut = false;
  let problem: string | undefined;
  try {
    let exitCode: number;
    try {
      exitCode = await finish();
    } catch (error) {
      if (!timeUp.aborted && Date.now() < giveUpAt) throw error;
      timedOut = true;
      exitCode = 124;
      problem = await kill(session, marker);
    }
    // A signal ended the shell itself; shells report that as 128 and more.
    if (exitCode < 0) exitCode = 137;
    const max = options.maxOutputBytes;
    const [out, err] = await Promise.all(
      ["out", "err"].map((name) =>
        readInside(session, `${dir}/${name}`, max + 1).catch(async (error) => {
          // The limit was reached before the command could start.
          if (isMissing(error) && timedOut) return new Uint8Array();
          const why = await interruption(g, session).catch(() => null);
          if (timedOut) {
            problem ??= `its output could not be read: ${
              why ?? message(error)
            }`;
            return new Uint8Array();
          }
          if (!why) throw error;
          throw new Error(
            `Lost the output of the command in "${session.name}": ${why}`,
          );
        })
      ),
    );
    return {
      exitCode,
      stdout: text(out, max),
      stderr: text(err, max),
      truncated: out.length > max || err.length > max,
      timedOut,
      ...(problem ? { problem } : {}),
    };
  } finally {
    done.abort();
    await alive;
    await helper(session, sudo, 'rm -rf "$1"', dir).catch(() => {});
  }
}

export async function execInSandbox(
  context: MethodContext,
  args: {
    name?: string;
    command: string;
    cwd?: string;
    env?: Record<string, string>;
    sudo?: boolean;
    okExitCodes: number[] | "any";
    timeoutSeconds: number;
    waitSeconds: number;
    maxOutputBytes: number;
  },
): Promise<MethodResult> {
  const { doc, session } = await running(
    context,
    target(context, args),
    args.waitSeconds * 1000,
  );
  const { name } = session;
  const startedAt = new Date();
  const { problem, ...result } = await runCommand(
    context.globalArgs,
    session,
    args.command,
    {
      timeoutMs: args.timeoutSeconds * 1000,
      maxOutputBytes: args.maxOutputBytes,
      cwd: args.cwd,
      // E2B forgets a sandbox's variables when it resumes without its memory.
      env: {
        ...ownSettings(context, name).envVars as Record<string, string>,
        ...args.env,
      },
      sudo: args.sudo,
    },
  );
  const record = recordName(name, "exec");
  const handle = await context.writeResource("exec", record, {
    sandbox: name,
    sandboxID: doc.sandboxID,
    ...result,
    startedAt: startedAt.toISOString(),
    durationMs: Date.now() - startedAt.getTime(),
  });
  // Killed for taking too long is a failure whatever exit codes are accepted.
  if (result.timedOut) {
    throw new Error(
      `The command in "${name}" was stopped after ${args.timeoutSeconds} ` +
        `seconds; its output so far is in the "${record}" record${
          problem ? `. However, ${problem}` : ""
        }`,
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
