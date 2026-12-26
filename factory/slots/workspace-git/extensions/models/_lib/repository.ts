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
import {
  type Filler,
  type Found,
  type Making,
  type Pushing,
  type Saved,
  withFolder,
} from "./factory_slot/workspace.ts";
import { git, lines } from "./git.ts";
import {
  changedFiles,
  hasCommit,
  inOwn,
  refsOf,
  settingOf,
  viewing,
} from "./view.ts";
import { checkSettings, type Settings, SettingsSchema } from "./settings.ts";

/** Where a workspace says who made it. Git ignores it, and so does an agent. */
const MARK = "factory-workspace.json";
/** Where a worker keeps what it must not lose. */
const KEPT = "refs/factory/";
const REMOTE = "origin";
/** How many changed files a refusal names. */
const NAMED = 10;

const refOf = (branch: string) => `refs/heads/${branch}`;

const cannot = (message: string) => new FactoryError("not_allowed", message);

async function statOf(path: string): Promise<Deno.FileInfo | undefined> {
  try {
    return await Deno.lstat(path);
  } catch (error) {
    if (error instanceof Deno.errors.NotFound) return undefined;
    throw error;
  }
}

/** Where a branch is at the remote, if it is there. */
async function remoteBranch(
  remote: string,
  branch: string,
  cwd: string,
  signal?: AbortSignal,
): Promise<string | undefined> {
  const { out } = await git(["ls-remote", "--", remote, refOf(branch)], {
    cwd,
    online: { signal },
  });
  return lines(out).map((line) => line.split("\t"))
    .find(([, name]) => name === refOf(branch))?.[0];
}

/** Adds what was packed, and makes sure that nothing of `wanted` is missing. */
async function unpack(
  cwd: string,
  file: string | undefined,
  wanted: readonly string[],
  base: string,
): Promise<void> {
  if (file) await git(["bundle", "unbundle", file], { cwd });
  const each = [...new Set(wanted)];
  await git(["rev-list", "--objects", ...each, "--not", base], { cwd });
}

async function look(path: string, branch: string): Promise<Found | undefined> {
  const at = await statOf(path);
  if (!at) return undefined;
  const nothing: Found = { refs: {}, clean: false };
  if (!at.isDirectory) return nothing;
  if ((await Array.fromAsync(Deno.readDir(path))).length === 0) {
    return undefined;
  }
  // Without its own .git, git would answer about a repository around it.
  if (!(await statOf(`${path}/.git`))?.isDirectory) return nothing;
  if (!(await statOf(`${path}/.git/${MARK}`))?.isFile) return nothing;
  const remote = await settingOf(path, `remote.${REMOTE}.url`);
  const mark = await Deno.readTextFile(`${path}/.git/${MARK}`);
  return await viewing(path, async (run) => {
    const one = async (...args: string[]) => {
      const { code, out } = await run(args, [1]);
      return code === 0 ? out.trimEnd() : undefined;
    };
    const head = await one("symbolic-ref", "-q", "HEAD");
    const commit = await one("rev-parse", "-q", "--verify", "HEAD^{commit}");
    return {
      mark,
      ...(remote ? { remote } : {}),
      ...(head?.startsWith("refs/heads/")
        ? { branch: head.slice("refs/heads/".length) }
        : {}),
      ...(commit ? { commit } : {}),
      refs: await refsOf(run, KEPT, ...(branch ? [refOf(branch)] : [])),
      clean: (await changedFiles(path, run)).length === 0,
    };
  });
}

async function make(
  { settings, path, branch, commit, mark, from, signal }: Making<Settings>,
): Promise<void> {
  const { remote, base } = settings;
  const online = { signal };
  // The files come later, without the machine's settings and their filters.
  await git(
    [
      ...["clone", "--quiet", "--no-checkout", "--template="],
      ...["--origin", REMOTE, "--single-branch", "--branch", base],
      ...["--", remote, path],
    ],
    { cwd: "/", online },
  );
  const cwd = path;
  if (!await hasCommit(inOwn(cwd), commit)) {
    try {
      await git(["fetch", "--quiet", "--no-tags", REMOTE, commit], {
        cwd,
        online,
      });
    } catch (error) {
      throw cannot(
        `The work started from ${commit}, which "${remote}" does not give any more: ${
          (error as Error).message
        }`,
      );
    }
  }
  const at = from?.commit ?? commit;
  if (from) {
    await unpack(cwd, from.file, Object.values(from.refs), commit);
    for (const [name, value] of Object.entries(from.refs)) {
      if (name !== refOf(branch) && !name.startsWith(KEPT)) {
        throw new FactoryError("data_invalid", `"${name}" is not the item's`);
      }
      await git(["update-ref", name, value], { cwd });
    }
  }
  await git(["update-ref", refOf(branch), at], { cwd });
  await git(["symbolic-ref", "HEAD", refOf(branch)], { cwd });
  await git(["reset", "--quiet", "--hard"], { cwd });
  if (base !== branch) {
    await git(["branch", "--quiet", "-D", "--", base], { cwd, allow: [1] });
  }
  await Deno.writeTextFile(`${path}/.git/${MARK}`, mark);
}

async function pack(
  path: string,
  refs: Readonly<Record<string, string>>,
  base: string,
  file: string,
): Promise<boolean> {
  return await viewing(path, async (run) => {
    const { out } = await run(
      ["rev-list", "--objects", ...Object.values(refs), "--not", base],
    );
    if (out === "") return false;
    await run([
      ...["bundle", "create", "--quiet", file, ...Object.keys(refs)],
      ...["--not", base],
    ]);
    await run(["bundle", "verify", "--quiet", file]);
    return true;
  });
}

async function unsaved(
  path: string,
  base: string | undefined,
  save: Omit<Saved, "file"> | undefined,
): Promise<string[]> {
  return await viewing(path, async (run) => {
    const changed = await changedFiles(path, run);
    const left = changed.slice(0, NAMED);
    if (changed.length > NAMED) {
      left.push(`${changed.length - NAMED} more files`);
    }
    const known: string[] = [];
    for (
      const one of new Set([
        ...base ? [base] : [],
        ...Object.values(save?.refs ?? {}),
      ])
    ) {
      if (await hasCommit(run, one)) known.push(one);
    }
    const { out: head } = await run(["rev-parse", "HEAD"]);
    const refs = { HEAD: head.trim(), ...await refsOf(run) };
    for (const [name, value] of Object.entries(refs)) {
      if (name.startsWith("refs/remotes/")) continue;
      if (name.startsWith(KEPT)) {
        if (save?.refs[name] !== value) left.push(name);
        continue;
      }
      // What a remote had by the refs here does not count: anybody writes those.
      const { out } = await run(["rev-list", "-1", value, "--not", ...known]);
      if (out !== "") left.push(name);
    }
    return left;
  });
}

async function push(
  { settings, branch, commit, base, from, wasPushed, signal }: Pushing<
    Settings
  >,
): Promise<void> {
  const { remote } = settings;
  const online = { signal };
  await withFolder(async (cwd) => {
    await git(["init", "--quiet", "--bare", "--template="], { cwd });
    const before = await remoteBranch(remote, branch, cwd, signal);
    if (before === commit) return;
    if (!before && wasPushed) {
      throw cannot(
        `"${branch}" was pushed to "${remote}" and is not there any more, so somebody removed it. It is not pushed again`,
      );
    }
    const fetch = (what: string) =>
      git(["fetch", "--quiet", "--no-tags", "--", remote, what], {
        cwd,
        online,
      });
    // With its history: what was saved can build on any commit of it. Not
    // every server gives a commit that no branch is at.
    try {
      await fetch(base);
    } catch (error) {
      const why = (one: unknown) => (one as Error).message;
      await fetch(refOf(settings.base)).catch((second) => {
        throw new Error(
          `The base cannot be fetched from "${remote}", neither ${base}: ${
            why(error)
          }, nor "${settings.base}": ${why(second)}`,
        );
      });
    }
    await unpack(cwd, from.file, [commit], base);
    const isOurs = !before || await hasCommit(inOwn(cwd), before) &&
        (await git(["merge-base", "--is-ancestor", before, commit], {
            cwd,
            allow: [1],
          })).code === 0;
    if (!isOurs) {
      throw cannot(
        `"${branch}" at "${remote}" is at ${before}, which is not part of this work. Somebody else pushed it, or commits that were pushed before were rewritten. Nothing was pushed`,
      );
    }
    // Only if the branch is still where it was a moment ago.
    await git(
      [
        ...["push", "--quiet", "--no-verify"],
        `--force-with-lease=${refOf(branch)}:${before ?? ""}`,
        ...["--", remote, `${commit}:${refOf(branch)}`],
      ],
      { cwd, online },
    );
    const after = await remoteBranch(remote, branch, cwd, signal);
    if (after !== commit) {
      throw new Error(
        `"${branch}" was pushed to "${remote}" and is at ${
          after ?? "nothing"
        } now, not at ${commit}`,
      );
    }
  });
}

/** Workspaces that are clones of a git repository. */
export const clones: Filler<Settings> = {
  schema: SettingsSchema,
  check: checkSettings,
  async tip({ remote, base }, signal) {
    const commit = await remoteBranch(remote, base, "/", signal);
    if (commit) return commit;
    throw cannot(`"${remote}" has no branch "${base}"`);
  },
  make,
  look,
  pack,
  unsaved,
  push,
};
