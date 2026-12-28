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

import { join } from "jsr:@std/path@1.1.4";
import { git, parts } from "./factory_slot/git_view.ts";

/** What a commit does to one file. */
export interface FileChange {
  /** From the top of the repository. */
  readonly path: string;
  /** Lines added and removed, or nothing for a file that is not text. */
  readonly lines?: readonly [added: number, removed: number];
  readonly patch: string;
}

export interface Change {
  /** The commit it is compared with, or nothing for a first commit. */
  readonly from?: string;
  readonly message: string;
  readonly files: readonly FileChange[];
  /** The working directory from the top of the repository, "" at the top. */
  readonly folder: string;
}

/** The commit that a change is counted from. */
async function startOf(
  ask: (...args: string[]) => Promise<string>,
  commit: string,
  from: string | undefined,
): Promise<string | undefined> {
  const find = (name: string) =>
    ask("rev-parse", "--verify", "--quiet", "--end-of-options", name);
  if (from === undefined) {
    const parent = await find(`${commit}^1`);
    if (parent) return parent;
    // The commit itself says whether it has one, also where history was cut.
    const [header] = (await ask("cat-file", "commit", commit)).split("\n\n");
    if (!/^parent /m.test(header)) return undefined;
    throw new Error(
      `The repository in workingDir does not have the parent of ${commit}, as after a shallow clone. Fetch more of its history, or name a commit that it has in diffFrom`,
    );
  }
  const other = await find(`${from}^{commit}`);
  if (!other) {
    throw new Error(
      `diffFrom names "${from}", which the repository in workingDir does not have`,
    );
  }
  const base = await ask("merge-base", other, commit);
  if (!base) {
    throw new Error(
      `"${from}" in diffFrom and ${commit} have no common commit`,
    );
  }
  if (base === commit) {
    throw new Error(
      `"${from}" in diffFrom already has ${commit}, so there is no change to review`,
    );
  }
  return base;
}

/**
 * What a commit changes, read in the copy that was made for the check. Git runs
 * without the settings of the user or the workspace, and without what the
 * commit's own attributes say about diffs: one could hide a file's change.
 */
export async function changeOf(
  dir: string,
  commit: string,
  from?: string,
): Promise<Change> {
  const run = async (args: string[], input?: string) =>
    (await git(args, { cwd: dir, input, allow: [1, 128] })).out;
  const ask = async (...args: string[]) => (await run(args)).trim();
  const must = async (...args: string[]) => (await git(args, { cwd: dir })).out;

  const info = join(
    (await must("rev-parse", "--absolute-git-dir")).trim(),
    "info",
  );
  await Deno.mkdir(info, { recursive: true });
  await Deno.writeTextFile(join(info, "attributes"), "* !diff\n");

  const start = await startOf(ask, commit, from);
  // A first commit is compared with nothing at all.
  const base = start ??
    (await run(["hash-object", "-t", "tree", "--stdin"], "")).trim();
  const diff = (...options: string[]) =>
    must(
      "diff",
      ...["--no-color", "--no-ext-diff", "--no-textconv", "--no-renames"],
      ...options,
      base,
      commit,
    );
  const counted = parts(await diff("--numstat", "-z"));
  // For each file its status and then its path. One that became a link, or was
  // one, has two patches: what went and what came.
  const patchesOf = parts(await diff("--name-status", "-z"))
    .filter((_, i) => i % 2 === 0)
    .map((status) => status === "T" ? 2 : 1);
  const mark = "diff --git ";
  // Only a line break of git's own starts one: each line of a file has a sign
  // or a space before it.
  const patches = `\n${await diff()}`.split(`\n${mark}`).slice(1);
  if (
    patchesOf.length !== counted.length ||
    patches.length !== patchesOf.reduce((sum, count) => sum + count, 0)
  ) {
    throw new Error(`The diff of ${commit} could not be read`);
  }
  return {
    ...(start ? { from: start } : {}),
    message: (await must("log", "-1", "--format=%B", commit)).trim(),
    folder: (await must("rev-parse", "--show-prefix")).trim(),
    files: counted.map((entry, i) => {
      const [added, removed, ...path] = entry.split("\t");
      return {
        path: path.join("\t"),
        ...(added === "-" ? {} : { lines: [+added, +removed] as const }),
        // No argument of a program can hold a NUL.
        patch: patches.splice(0, patchesOf[i])
          .map((patch) => `${mark}${patch.replace(/\n$/, "")}\n`).join("")
          .replaceAll("\0", "\uFFFD"),
      };
    }),
  };
}
