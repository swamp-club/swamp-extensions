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

/** Kept of each output stream: the end, which is where failures are told. */
const MAX_OUTPUT = 4_000_000;
/** How long to wait for output after the command itself has ended. */
const DRAIN_MS = 2_000;

export interface Finished {
  readonly code: number;
  readonly output: string;
}

export interface CommandOptions {
  readonly command: readonly string[];
  readonly dir: string;
  readonly env: Record<string, string>;
  readonly timeoutMs: number;
  /** The limit to name when it is used up, in seconds. */
  readonly limit?: number;
  readonly signal?: AbortSignal;
}

/** Collects a stream until it ends or is given up on. */
function collect(stream: ReadableStream<Uint8Array>) {
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  const ended = (async () => {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return;
      chunks.push(value);
      size += value.length;
      while (size - chunks[0].length >= MAX_OUTPUT) {
        size -= chunks.shift()!.length;
      }
    }
  })();
  return {
    ended,
    giveUp: () => reader.cancel().catch(() => {}),
    text: () => {
      const decoder = new TextDecoder();
      return chunks.map((c) => decoder.decode(c, { stream: true })).join("") +
        decoder.decode();
    },
  };
}

/**
 * Runs a command without a shell. Throws when it did not come to an end of its
 * own: not found, too slow, cancelled or killed.
 */
export async function runCommand(options: CommandOptions): Promise<Finished> {
  const { command: [program, ...args], dir, env, timeoutMs, signal } = options;
  const limit = options.limit ?? timeoutMs / 1000;
  signal?.throwIfAborted();
  if (!(await Deno.stat(dir)).isDirectory) {
    throw new Error(`"${dir}" is not a directory`);
  }
  let child: Deno.ChildProcess;
  try {
    child = new Deno.Command(program, {
      args,
      cwd: dir,
      env,
      clearEnv: true,
      stdin: "null",
      stdout: "piped",
      stderr: "piped",
    }).spawn();
  } catch (error) {
    throw new Error(`"${program}" could not be started: ${error}`);
  }
  let stopped: string | undefined;
  const stop = (why: string) => {
    stopped ??= why;
    try {
      child.kill("SIGKILL");
    } catch {
      // It has just ended by itself.
    }
  };
  const cancel = () => stop("was cancelled");
  signal?.addEventListener("abort", cancel, { once: true });
  const timer = setTimeout(
    () => stop(`took longer than ${limit} seconds`),
    timeoutMs,
  );
  const streams = [collect(child.stdout), collect(child.stderr)];
  try {
    const status = await child.status;
    // It ended by itself, so waiting for its output is not its delay.
    clearTimeout(timer);
    // Something it started may still hold the output open.
    let drain: ReturnType<typeof setTimeout> | undefined;
    await Promise.race([
      Promise.all(streams.map(({ ended }) => ended)),
      new Promise((resolve) => drain = setTimeout(resolve, DRAIN_MS)),
    ]);
    clearTimeout(drain);
    if (stopped) throw new Error(`"${program}" ${stopped}`);
    if (status.signal) {
      throw new Error(`"${program}" was killed by ${status.signal}`);
    }
    return {
      code: status.code,
      output: streams.map(({ text }) => text()).join("\n"),
    };
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", cancel);
    await Promise.all(streams.map(({ giveUp }) => giveUp()));
  }
}
