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
import { GitView } from "./git_view.ts";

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

export async function gitState(
  dir: string,
  options: { env?: Readonly<Record<string, string>>; place?: string } = {},
): Promise<GitState> {
  // With the machine's settings, which say how to read files kept with LFS.
  const view = await GitView.open(dir, { ...options, machine: true });
  const head = (await view.run(["rev-parse", "--verify", "HEAD"])).trim();
  const changed = await view.changed();
  const untracked = changed.filter((one) => one.untracked).length;
  return { head, changed: changed.length - untracked, untracked };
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
