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

import { FactoryError } from "./factory/errors.ts";
import { GitView } from "./factory_slot/git_view.ts";
import { withFolder } from "./factory_slot/workspace.ts";
import { git, lines } from "./git.ts";

/** Runs git in one repository, and gives back what it wrote. */
export type Run = (
  args: readonly string[],
  allow?: readonly number[],
) => Promise<{ code: number; out: string }>;

/** Git in a repository that only this extension has written to. */
export const inOwn = (cwd: string): Run => (args, allow) =>
  git(args, { cwd, allow });

async function isKind(
  path: string,
  kind: "isFile" | "isDirectory",
): Promise<boolean> {
  try {
    return (await Deno.lstat(path))[kind];
  } catch (error) {
    if (error instanceof Deno.errors.NotFound) return false;
    throw error;
  }
}

/** One of a workspace's git settings, read as text: no other file counts. */
export async function settingOf(
  path: string,
  name: string,
): Promise<string | undefined> {
  const file = `${path}/.git/config`;
  if (!await isKind(file, "isFile")) return undefined;
  const { code, out } = await git(
    ["config", "--file", file, "--no-includes", "--get", name],
    { cwd: "/", allow: [1] },
  );
  return code === 0 ? out.trimEnd() : undefined;
}

/** What git's own files in a workspace could say to it, taken back. */
const PLAINLY = {
  GIT_ALLOW_PROTOCOL: "",
  // Commits have the parents that are in them.
  GIT_GRAFT_FILE: "/dev/null",
  LC_ALL: "C",
};
/**
 * The same for settings that could hide a change: each one that `GitView` takes
 * from the workspace, and others that git has by itself.
 */
export const SEES_ALL = [
  "core.fileMode=true",
  "core.symlinks=true",
  "core.ignoreCase=false",
  `core.precomposeUnicode=${Deno.build.os === "darwin"}`,
  "core.autocrlf=false",
  "core.eol=native",
  "core.excludesFile=/dev/null",
  "core.attributesFile=/dev/null",
  "core.splitIndex=false",
  "core.untrackedCache=false",
].flatMap((one) => ["-c", one]);

const split = (out: string) => out.split("\0").filter((one) => one !== "");

/**
 * Shows git a workspace without the settings in it, and with an index of its
 * own that `distrust` has been through.
 */
export async function viewing<T>(
  path: string,
  look: (run: Run) => Promise<T>,
): Promise<T> {
  if (!await isKind(`${path}/.git/HEAD`, "isFile")) {
    throw new FactoryError(
      "not_allowed",
      `"${path}/.git/HEAD" is a link or missing, so what the workspace is at cannot be trusted. Make it a file again, as git writes it`,
    );
  }
  return await withFolder(async (place) => {
    const view = await GitView.open(path, { place, env: PLAINLY });
    const dir = await Deno.realPath(path);
    // Git follows these to files, commits and refs that are not the workspace's.
    if (
      view.dir !== dir || view.gitDir !== `${dir}/.git` ||
      view.commonDir !== view.gitDir
    ) {
      throw new FactoryError(
        "not_allowed",
        `The git settings in "${path}" name another folder for its files or its commits, so it is not looked at`,
      );
    }
    const index = `${place}/index`;
    if (await isKind(`${view.gitDir}/index`, "isFile")) {
      await Deno.copyFile(`${view.gitDir}/index`, index);
    }
    const run: Run = (args, allow) =>
      view.ask([...SEES_ALL, ...args], { index, allow });
    await distrust(index, run);
    return await look(run);
  });
}

/**
 * Has git read every file to see whether it changed. By itself it goes by a
 * file's size and time, which are the same after a quick edit, and it leaves
 * out what somebody told it to take as unchanged.
 */
async function distrust(index: string, run: Run): Promise<void> {
  if (!await isKind(index, "isFile")) return;
  // Git reads what is not older than its index, so all is newer than this.
  const age = () => Deno.utime(index, 1, 1);
  await age();
  const { out } = await run(["ls-files", "-v", "-z"]);
  const skipped = split(out).filter((entry) => /^[a-zS] /.test(entry))
    .map((entry) => entry.slice(2));
  for (const bit of ["--no-assume-unchanged", "--no-skip-worktree"]) {
    for (let i = 0; i < skipped.length; i += 100) {
      await run(["update-index", bit, "--", ...skipped.slice(i, i + 100)]);
    }
  }
  await age();
}

/**
 * The files that no commit has as they are, by name. Stricter than
 * `GitView.changed()`, which leaves out what a file or a setting in `.git`
 * hides, because `tidy` removes what is not named here.
 */
export async function changedFiles(path: string, run: Run): Promise<string[]> {
  const { out } = await run([
    ...["status", "--porcelain", "-z", "--no-renames"],
    // A repository inside this one is named below, and not looked into.
    ...["--untracked-files=no", "--ignore-submodules=dirty"],
  ]);
  const changed = split(out).map((entry) => entry.slice(3));
  // Only the .gitignore files hide a new one: those are part of the work.
  const { out: added } = await run(
    ["ls-files", "--others", "-z", "--exclude-per-directory=.gitignore"],
  );
  changed.push(...split(added));
  // It can have git take a changed file for the same.
  if (await isKind(`${path}/.git/info/attributes`, "isFile")) {
    changed.push(".git/info/attributes");
  }
  const { out: index } = await run(["ls-files", "--stage", "-z"]);
  for (const entry of split(index)) {
    const [, inner] = entry.match(/^160000 [^\t]*\t(.*)$/s) ?? [];
    if (inner === undefined || changed.includes(inner)) continue;
    // What it holds is in no commit of this one.
    if (
      await isKind(`${path}/${inner}/.git`, "isFile") ||
      await isKind(`${path}/${inner}/.git`, "isDirectory")
    ) changed.push(inner);
  }
  return changed;
}

export async function refsOf(
  run: Run,
  ...patterns: string[]
): Promise<Record<string, string>> {
  const { out } = await run(
    ["for-each-ref", "--format=%(refname) %(objectname)", ...patterns],
  );
  return Object.fromEntries(lines(out).map((line) => line.split(" ")));
}

export const hasCommit = async (run: Run, commit: string): Promise<boolean> =>
  (await run(["cat-file", "-e", `${commit}^{commit}`], [1, 128])).code === 0;
