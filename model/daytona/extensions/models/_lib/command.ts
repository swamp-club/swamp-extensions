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

// Auto-generated shared helper for Daytona extension models.
// Do not edit manually. Re-generate with: deno task generate:daytona

import {
  asRecord,
  call,
  type DaytonaArgs,
  DaytonaError,
  type Doc,
  type MethodContext,
  type MethodResult,
  open,
  readById,
  recordName,
  running,
  sandboxPath,
  type Session,
  sleep,
  target,
  timing,
} from "./daytona.ts";

/**
 * Starts the countdown to a sandbox's timeout again when it is about to run
 * out, until told to stop. Sending the timeout that it has does just that.
 */
async function keepAlive(
  g: DaytonaArgs,
  id: string,
  done: AbortSignal,
): Promise<void> {
  while (!done.aborted) {
    let next = timing.extendCheckMs;
    try {
      const doc = await readById(g, id, undefined, done);
      const policy = asRecord(doc?.lifecycle_policy);
      const seconds = Number(policy?.timeout_seconds);
      const endsAt = Date.parse(String(policy?.timeout_at));
      if (doc?.status === "running" && seconds > 0 && endsAt) {
        // A short timeout needs more looks, and leaves less to wait for.
        next = Math.min(next, seconds * 1000 / 4);
        const early = Math.min(timing.extendBeforeMs, seconds * 1000 / 2);
        if (!done.aborted && endsAt - Date.now() < early) {
          await call(g, {
            method: "PATCH",
            path: sandboxPath({ id }, "/lifecycle-policy"),
            body: { timeout_seconds: seconds },
            signal: done,
          });
        }
      }
    } catch { /* the next round tries again */ }
    await sleep(next, done);
  }
}

/** Why a command that was lost cannot be followed, or null if it can. */
async function interruption(
  g: DaytonaArgs,
  id: string,
): Promise<string | null> {
  const doc = await readById(g, id);
  if (!doc) return "the sandbox was deleted, or its time was up";
  if (doc.status === "running") return null;
  return `the sandbox is ${doc.status}`;
}

const processPath = (process: Doc, rest = "") =>
  `/processes/${encodeURIComponent(String(process.id))}${rest}`;

/** Finds the command that a request may have started before it was lost. */
async function findStarted(
  session: Session,
  tag: string,
): Promise<Doc | null> {
  const giveUpAt = Date.now() + timing.lostStartMs;
  while (true) {
    const { items } = await session.call({
      method: "GET",
      path: "/processes",
      query: { tag },
    });
    const found = Array.isArray(items) ? asRecord(items[0]) : undefined;
    if (found) return found;
    if (Date.now() > giveUpAt) return null;
    await sleep(timing.pollMs);
  }
}

/** One output channel, up to a limit. */
class Output {
  readonly #chunks: Uint8Array[] = [];
  readonly #max: number;
  #size = 0;

  constructor(max: number) {
    this.#max = max;
  }

  add(bytes: Uint8Array): void {
    if (this.#size <= this.#max) this.#chunks.push(bytes);
    this.#size += bytes.length;
  }

  get truncated(): boolean {
    return this.#size > this.#max;
  }

  async text(): Promise<string> {
    const all = new Blob(this.#chunks as BlobPart[]).slice(0, this.#max);
    // A character cut in half at the limit is left out.
    return new TextDecoder().decode(await all.arrayBuffer(), {
      stream: this.truncated,
    });
  }
}

async function readOutput(session: Session, process: Doc, max: number) {
  const channels = { stdout: new Output(max), stderr: new Output(max) };
  let truncated = false;
  let cursor: string | undefined;
  while (true) {
    const page = await session.call({
      method: "GET",
      path: processPath(process, "/logs"),
      query: { encoding: "base64", cursor },
      timeoutMs: timing.copyTimeoutMs,
    });
    // Daytona keeps the last 8 MiB of a command's output.
    truncated ||= page.truncatedHead === true;
    const frames = Array.isArray(page.frames) ? page.frames as Doc[] : [];
    for (const { channel, data } of frames) {
      if (channel === "stdout" || channel === "stderr") {
        channels[channel].add(
          Uint8Array.from(atob(String(data)), (c) => c.charCodeAt(0)),
        );
      }
    }
    const next = page.nextCursor;
    if (page.eof || typeof next !== "string" || next === cursor) break;
    cursor = next;
  }
  const { stdout, stderr } = channels;
  return {
    stdout: await stdout.text(),
    stderr: await stderr.text(),
    truncated: truncated || stdout.truncated || stderr.truncated,
  };
}

export interface CommandOptions {
  timeoutMs: number;
  maxOutputBytes: number;
  cwd?: string;
  env?: Record<string, string>;
  user?: string;
}

export interface CommandResult {
  exitCode: number;
  stdout: string;
  stderr: string;
  /** Some of the output was dropped */
  truncated: boolean;
  /** The command was killed when its time was up */
  timedOut: boolean;
}

/** Runs a shell command in a running sandbox and collects its output. */
export async function runCommand(
  g: DaytonaArgs,
  session: Session,
  command: string,
  options: CommandOptions,
): Promise<CommandResult> {
  const tag = `swamp-${crypto.randomUUID()}`;
  const done = new AbortController();
  const alive = keepAlive(g, session.id, done.signal);
  /** Says what became of the sandbox, if that is why a request failed. */
  const lost = async (error: unknown): Promise<never> => {
    const why = await interruption(g, session.id).catch(() => null);
    if (!why) throw error;
    throw new Error(`Lost the command in "${session.name}": ${why}`);
  };
  let process: Doc | null = null;
  try {
    try {
      process = await session.call({
        method: "POST",
        path: "/processes",
        body: {
          argv: ["sh", "-c", command],
          tag,
          timeoutMs: options.timeoutMs,
          // Until it is deleted below, however long the command takes.
          keepLogs: "until_cleanup",
          ...(options.cwd ? { cwd: options.cwd } : {}),
          ...(options.env ? { env: options.env } : {}),
          ...(options.user ? { user: options.user } : {}),
        },
        // It must not run twice; its tag tells whether it runs.
        noRepeat: true,
        secrets: Object.values(options.env ?? {}),
      });
    } catch (error) {
      if (!(error instanceof DaytonaError) || !error.outcomeUnknown) {
        throw new Error(
          `The command in "${session.name}" did not start: ${
            error instanceof Error ? error.message : error
          }`,
        );
      }
      process = await findStarted(session, tag).catch(lost);
      if (!process) {
        throw new Error(
          `The command in "${session.name}" did not start: ${error.message}`,
        );
      }
    }
    while (process.state !== "terminal") {
      await session.call({
        method: "GET",
        path: processPath(process, "/wait"),
        query: { timeoutMs: String(timing.holdMs) },
      }).catch(lost);
      // The answer to a wait does not tell whose time was up.
      process = await session.call({
        method: "GET",
        path: processPath(process),
      }).catch(lost);
    }
    const output = await readOutput(session, process, options.maxOutputBytes)
      .catch(lost);
    const timedOut = process.reason === "timed_out";
    return {
      // Shells report a signal as 128 and more, and a timeout as 124.
      exitCode: typeof process.exitCode === "number"
        ? process.exitCode
        : timedOut
        ? 124
        : 137,
      ...output,
      timedOut,
    };
  } finally {
    done.abort();
    await alive;
    if (process) {
      // Its record holds the command and its output.
      await session.call({ method: "DELETE", path: processPath(process) })
        .catch(() => {});
    }
  }
}

export async function execInSandbox(
  context: MethodContext,
  args: {
    name?: string;
    command: string;
    cwd?: string;
    commandEnv?: Record<string, string>;
    runAs?: string;
    okExitCodes: number[] | "any";
    timeoutSeconds: number;
    waitSeconds: number;
    maxOutputBytes: number;
  },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = target(context, args);
  const doc = await running(context, name, args.waitSeconds * 1000);
  const startedAt = new Date();
  const result = await runCommand(g, open(g, name, doc), args.command, {
    timeoutMs: args.timeoutSeconds * 1000,
    maxOutputBytes: args.maxOutputBytes,
    cwd: args.cwd,
    env: args.commandEnv,
    user: args.runAs,
  });
  const record = recordName(name, "exec");
  const handle = await context.writeResource("exec", record, {
    sandbox: name,
    sandboxId: doc.id,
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
