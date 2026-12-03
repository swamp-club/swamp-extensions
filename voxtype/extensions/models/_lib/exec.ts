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
 * The process boundary. Every voxtype, ffmpeg and package-manager call goes
 * through `exec`, as `Deno.Command(bin, { args })` and never `sh -c`. Tests
 * swap the executor for a fake that records argv and answers with canned
 * output.
 *
 * @module
 */

export interface ExecRequest {
  bin: string;
  args: string[];
  signal?: AbortSignal;
}

export interface ExecResult {
  exitCode: number;
  stdout: string;
  stderr: string;
}

export type CommandExecutor = (req: ExecRequest) => Promise<ExecResult>;

const realExecutor: CommandExecutor = async (req) => {
  // voxtype, ffmpeg and the package manager are the work itself; argv only,
  // never a shell, and the README lists every binary.
  // swamp-quality-ignore deno-command
  const cmd = new Deno.Command(req.bin, {
    args: req.args,
    stdin: "null",
    stdout: "piped",
    stderr: "piped",
    signal: req.signal,
  });
  const out = await cmd.output();
  const dec = new TextDecoder();
  return {
    exitCode: out.code,
    stdout: dec.decode(out.stdout),
    stderr: dec.decode(out.stderr),
  };
};

let executor: CommandExecutor = realExecutor;

/** Replace the process boundary (tests). */
export function setCommandExecutor(fn: CommandExecutor): void {
  executor = fn;
}

/** Restore the real process boundary. */
export function resetCommandExecutor(): void {
  executor = realExecutor;
}

/** A binary that is not on PATH (or not at the configured path). */
export class NotInstalledError extends Error {
  constructor(readonly bin: string) {
    super(`${bin} not found: install it or point the binary setting at it`);
  }
}

/** A command that exited non-zero. */
export class ExecError extends Error {
  constructor(
    readonly bin: string,
    readonly exitCode: number,
    readonly stdout: string,
    readonly stderr: string,
  ) {
    const tail = (stderr.trim() || stdout.trim()).split("\n").slice(-15)
      .join("\n");
    super(`${bin} exited ${exitCode}${tail ? `:\n${tail}` : ""}`);
  }
}

/** Run a command and return its result whatever the exit code. */
export async function exec(req: ExecRequest): Promise<ExecResult> {
  try {
    return await executor(req);
  } catch (err) {
    if (err instanceof Deno.errors.NotFound) {
      throw new NotInstalledError(req.bin);
    }
    throw err;
  }
}

/** Run a command; throw with the last output lines when it fails. */
export async function run(req: ExecRequest): Promise<ExecResult> {
  const result = await exec(req);
  if (result.exitCode !== 0) {
    throw new ExecError(req.bin, result.exitCode, result.stdout, result.stderr);
  }
  return result;
}
