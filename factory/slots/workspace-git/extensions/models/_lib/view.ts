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

/**
 * Shows git a workspace without the settings in it. Git gets a folder of its
 * own, with its own settings, that has only the workspace's commits, refs,
 * index and files.
 */
export async function viewing<T>(
  path: string,
  look: (run: Run) => Promise<T>,
): Promise<T> {
  const from = `${path}/.git`;
  return await withFolder(async (dir) => {
    const format = await settingOf(path, "extensions.objectformat");
    await git([
      ...["init", "--quiet", "--template="],
      `--object-format=${format === "sha256" ? format : "sha1"}`,
      ...["--", dir],
    ], { cwd: "/" });
    const own = `${dir}/.git`;
    for (const name of ["objects", "refs"]) {
      await Deno.remove(`${own}/${name}`, { recursive: true });
      await Deno.symlink(`${from}/${name}`, `${own}/${name}`);
    }
    for (const name of ["HEAD", "index", "packed-refs"]) {
      if (await isKind(`${from}/${name}`, "isFile")) {
        await Deno.copyFile(`${from}/${name}`, `${own}/${name}`);
      }
    }
    const env = {
      GIT_DIR: own,
      GIT_WORK_TREE: path,
      GIT_NO_REPLACE_OBJECTS: "1",
    };
    const run: Run = (args, allow) =>
      git(args, {
        cwd: path,
        allow,
        env,
        config: ["core.untrackedCache=false"],
      });
    await distrust(`${own}/index`, path, run);
    return await look(run);
  });
}

/**
 * Has git read every file to see whether it changed. By itself it goes by a
 * file's size and time, which are the same after a quick edit, and it leaves
 * out what somebody told it to take as unchanged.
 */
async function distrust(
  index: string,
  path: string,
  run: Run,
): Promise<void> {
  if (!await isKind(index, "isFile")) return;
  // Git reads what is not older than its index, so all is newer than this.
  const age = () => Deno.utime(index, 1, 1);
  await age();
  const { out } = await run(["ls-files", "-v", "-z"]);
  const skipped = out.split("\0").filter((entry) => /^[a-zS] /.test(entry))
    .map((entry) => `${path}/${entry.slice(2)}`);
  for (const bit of ["--no-assume-unchanged", "--no-skip-worktree"]) {
    for (let i = 0; i < skipped.length; i += 100) {
      await run(["update-index", bit, "--", ...skipped.slice(i, i + 100)]);
    }
  }
  await age();
}

/** The files that no commit has as they are, by name. */
export async function changedFiles(path: string, run: Run): Promise<string[]> {
  // A repository inside this one is named below, and not looked into.
  const { out } = await run([
    ...["status", "--porcelain", "-z", "--no-renames"],
    ...["--untracked-files=all", "--ignore-submodules=dirty"],
  ]);
  const changed = out.split("\0").filter((entry) => entry !== "")
    .map((entry) => entry.slice(3));
  const { out: index } = await run(["ls-files", "--stage", "-z"]);
  for (const entry of index.split("\0")) {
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
