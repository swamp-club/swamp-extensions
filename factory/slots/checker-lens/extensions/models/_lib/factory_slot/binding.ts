// Generated from factory/_shared/slot_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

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

import { FactoryError } from "../factory/errors.ts";

/** What a working directory holds, as far as git can say. */
export interface GitState {
  readonly head: string;
  /** Tracked files that differ from HEAD. */
  readonly changed: number;
  readonly untracked: number;
}

/** A file a checker was told to read, and exactly what it held. */
export interface FileDigest {
  readonly path: string;
  readonly sha256: string;
}

/** GIT_ variables could point git at another repository. */
function environment(): Record<string, string> {
  return Object.fromEntries(
    Object.entries(Deno.env.toObject()).filter(([name]) =>
      !name.startsWith("GIT_") && !name.startsWith("SWAMP_")
    ),
  );
}

async function git(dir: string, ...args: string[]): Promise<string> {
  const { success, stdout, stderr } = await new Deno.Command("git", {
    args: ["--no-optional-locks", "-c", "core.fsmonitor=false", ...args],
    cwd: dir,
    env: environment(),
    clearEnv: true,
    stdin: "null",
  }).output();
  const text = new TextDecoder();
  if (!success) {
    throw new Error(`git ${args[0]} failed: ${text.decode(stderr).trim()}`);
  }
  return text.decode(stdout);
}

export async function gitState(dir: string): Promise<GitState> {
  const head = (await git(dir, "rev-parse", "--verify", "HEAD")).trim();
  const status = (await git(dir, "status", "--porcelain")).split("\n")
    .filter((line) => line !== "");
  const untracked = status.filter((line) => line.startsWith("??")).length;
  return { head, changed: status.length - untracked, untracked };
}

/** Refuses a working directory that does not hold exactly this commit. */
export async function requireCommit(
  dir: string,
  digest: string,
): Promise<GitState> {
  const state = await gitState(dir);
  if (state.head !== digest) {
    throw new FactoryError(
      "subject_not_current",
      `The working directory is at ${state.head}, not ${digest}`,
    );
  }
  if (state.changed > 0) {
    throw new FactoryError(
      "subject_not_current",
      `The working directory has ${state.changed} changed file(s), so it is not ${digest}`,
    );
  }
  return state;
}

export async function digestFiles(
  dir: string,
  paths: readonly string[],
): Promise<FileDigest[]> {
  return await Promise.all(paths.map(async (path) => {
    const bytes = await Deno.readFile(
      path.startsWith("/") ? path : `${dir}/${path}`,
    );
    const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
    const sha256 = [...hash].map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    return { path, sha256 };
  }));
}
