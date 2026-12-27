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

import {
  basename,
  dirname,
  join,
  relative,
  resolve,
} from "jsr:@std/path@1.1.4";
import { FactoryError } from "../factory/errors.ts";
import { git, GitView, parts, requireOwnFolder } from "./git_view.ts";

const FOLDER =
  /^copy-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** The file beside a copy that its check holds a lock on. */
const lockOf = (dir: string) => `${dir}.lock`;
/** How long what a killed check left stays. */
const LEFT_MS = 48 * 60 * 60_000;

export interface CopyOptions {
  /** What git gets besides this process's own environment. */
  readonly env?: Readonly<Record<string, string>>;
  /** Where copies go, when not in the user's cache. */
  readonly place?: string;
}

/** Lets this user remove what is in a folder, such as a cache of Go's. */
async function unlock(dir: string): Promise<void> {
  await Deno.chmod(dir, 0o700);
  for await (const { name, isDirectory } of Deno.readDir(dir)) {
    if (isDirectory) await unlock(join(dir, name));
  }
}

async function remove(dir: string): Promise<void> {
  const once = () => Deno.remove(dir, { recursive: true });
  await once().catch(async () => {
    await unlock(dir);
    await once();
  }).catch(() => {
    // The check's answer counts all the same. A later check tries again.
  });
}

/** Whether it is older than anything that a killed check left should get. */
const isOld = ({ mtime }: Deno.FileInfo): boolean =>
  mtime !== null && Date.now() - mtime.getTime() > LEFT_MS;

/**
 * Removes what killed checks left. Never a copy whose check still holds its
 * lock, however old: a review has no time limit. The system gives a lock back
 * when the process that held it ends, in whatever way. A copy without a lock
 * is of a version that made none, so its age has to do.
 */
export async function removeLeft(place: string): Promise<void> {
  const names = new Set<string>();
  for await (const { name } of Deno.readDir(place)) {
    names.add(name.endsWith(".lock") ? name.slice(0, -".lock".length) : name);
  }
  for (const name of names) {
    if (!FOLDER.test(name)) continue;
    const dir = join(place, name);
    let lock: Deno.FsFile | undefined;
    try {
      lock = await Deno.open(lockOf(dir), { write: true });
    } catch (error) {
      if (!(error instanceof Deno.errors.NotFound)) continue;
    }
    try {
      const found = await (lock ? lock.stat() : Deno.lstat(dir));
      if (!isOld(found) || !(lock || found.isDirectory)) continue;
      if (lock && !await lock.tryLock(true)) continue;
      await remove(dir);
      if (lock) await Deno.remove(lockOf(dir)).catch(() => {});
    } catch {
      // Its own check, or another clean-up, was faster.
    } finally {
      lock?.close();
    }
  }
}

/** Removes a check's own copy, and then gives its lock back. */
async function letGo(dir: string, lock: Deno.FsFile): Promise<void> {
  try {
    await remove(dir);
    await Deno.remove(lockOf(dir)).catch(() => {});
  } finally {
    lock.close();
  }
}

/** A path as `git hash-object --stdin-paths` reads any name. */
function quoted(path: string): string {
  const escaped = path.replace(/["\\]/g, "\\$&").replace(/\n/g, "\\n");
  return `"${escaped}"\n`;
}

/** The path from one folder to what is in it, or nothing for any other. */
function inside(folder: string, path: string): string | undefined {
  const way = relative(folder, path);
  return way.startsWith("/") || way.split("/")[0] === ".." ? undefined : way;
}

/** One entry of a commit, folders included. */
interface Entry {
  readonly type: "tree" | "blob" | "commit";
  readonly id: string;
  readonly path: string;
}

/** Whether a repository has a commit by its full id, with a folder in it. */
async function hasFolder(
  view: GitView,
  commit: string,
  folder: string,
): Promise<"no commit" | "no folder" | "yes"> {
  const found = await view.ask(
    ["rev-parse", "--verify", "--quiet", `${commit}^{commit}`],
    { allow: [1, 128] },
  );
  if (found.out.trim() !== commit) return "no commit";
  if (folder === "") return "yes";
  const tree = await view.run(["ls-tree", "-d", commit, "--", folder]);
  return tree.startsWith("040000 ") ? "yes" : "no folder";
}

/**
 * The repository that a folder is in, and the folder's path in it. The path
 * counts as it is written. Whoever works in the workspace can put a link or
 * another repository in a folder's place, so the outermost repository that has
 * the commit, with this folder in it, is the one.
 */
async function find(
  dir: string,
  commit: string,
  options: CopyOptions,
): Promise<{ view: GitView; top: string; folder: string }> {
  const tops: string[] = [];
  for (let at = dir;; at = dirname(at)) {
    const has = await Deno.lstat(join(at, ".git")).then(
      () => true,
      () => false,
    );
    if (has) tops.unshift(at);
    if (at === dirname(at)) break;
  }
  let problem =
    `The repository of the working directory does not have the commit "${commit}"`;
  for (const top of tops) {
    const view = await GitView.open(top, { ...options, machine: true })
      .catch((error) => {
        problem = (error as Error).message;
      });
    if (!view || view.dir !== await Deno.realPath(top)) continue;
    const folder = relative(top, dir);
    const has = await hasFolder(view, commit, folder);
    if (has === "yes") return { view, top, folder };
    if (has === "no folder") {
      problem = `${commit} has no folder "${folder}", which workingDir names`;
    }
  }
  throw new FactoryError("subject_not_current", problem);
}

/**
 * A commit's files in a new folder that only this check uses. Two rules tie a
 * check to its commit. The copy has to hold the commit's whole tree: each
 * folder, file, link and submodule, by its type and what is in it. And nothing
 * in the workspace decides what is looked at: a path is the one in the commit
 * that it says, wherever it leads in the workspace.
 */
export class CommitCopy {
  #entries: readonly Entry[] = [];
  /** What each entry was when git had just written it. */
  #made: ReadonlyMap<string, string> = new Map();

  private constructor(
    private readonly commit: string,
    /** The workspace's top folder, as it is written, and the copy of it. */
    private readonly from: string,
    readonly top: string,
    /** The same folder in the copy as the one that was asked for. */
    readonly dir: string,
    private readonly folder: string,
    private readonly lock: Deno.FsFile,
    private readonly options: CopyOptions,
  ) {}

  static async make(
    dir: string,
    commit: string,
    options: CopyOptions = {},
  ): Promise<CommitCopy> {
    const { view, top: from, folder: way } = await find(
      resolve(dir),
      commit,
      options,
    );
    const place = options.place ?? await requireOwnFolder();
    await removeLeft(place);
    const folder = join(place, `copy-${crypto.randomUUID()}`);
    const lock = await Deno.open(lockOf(folder), {
      createNew: true,
      write: true,
    });
    try {
      await lock.lock(true);
      await Deno.mkdir(folder, { mode: 0o700 });
      const real = await Deno.realPath(folder);
      const top = join(real, basename(view.dir) || "files");
      const copy = new CommitCopy(
        ...[commit, from, top, join(top, way), real, lock, options] as const,
      );
      await copy.#fill(view);
      return copy;
    } catch (error) {
      await letGo(folder, lock);
      throw error;
    }
  }

  async #fill(view: GitView): Promise<void> {
    const { top, commit, options: { env } } = this;
    const objects = join(view.commonDir, "objects");
    if (objects.includes("\n")) {
      throw new Error("The working directory's path has a line break in it");
    }
    const init = [
      ...["init", "--quiet", "--template="],
      `--object-format=${view.objectFormat}`,
    ];
    // One to work in, and one to compare with that nothing else is told of.
    await Deno.mkdir(top);
    await git(init, { cwd: top });
    await git([...init, "--bare", this.#compare], { cwd: this.folder });
    for (const gitDir of [join(top, ".git"), this.#compare]) {
      await Deno.writeTextFile(
        join(gitDir, "objects/info/alternates"),
        `${objects}\n`,
      );
      await Deno.copyFile(
        join(view.commonDir, "shallow"),
        join(gitDir, "shallow"),
      ).catch((error) => {
        if (!(error instanceof Deno.errors.NotFound)) throw error;
      });
    }
    const refs = await view.run([
      ...["for-each-ref", "--format=create %(refname) %(objectname)"],
      ...["refs/heads", "refs/remotes", "refs/tags"],
    ]);
    const inside = { cwd: top, machine: true, env };
    await git(["update-ref", "--no-deref", "--stdin"], {
      ...inside,
      input: refs,
    });
    await git(["checkout", "--quiet", "--detach", commit], inside);
    await this.#requireLfs();
    // Only for telling which files the commit does not have.
    await this.#git(["read-tree", commit]);
    const tree = parts(await this.#git(["ls-tree", "-r", "-t", "-z", commit]));
    this.#entries = tree.map((entry) => {
      const at = entry.indexOf("\t");
      const [, type, id] = entry.slice(0, at).split(" ");
      return { type: type as Entry["type"], id, path: entry.slice(at + 1) };
    });
    await this.#requireOneEach();
    this.#made = await this.#held(top);
    const missing = this.#entries.find(({ path }) => !this.#made.has(path));
    if (missing) {
      throw new Error(`Git did not write "${missing.path}" of ${commit}`);
    }
  }

  /** Refuses names that differ, but not on this disk. */
  async #requireOneEach(): Promise<void> {
    const seen = new Map<string, string>();
    for (const { path } of this.#entries) {
      const found = await Deno.lstat(join(this.top, path))
        .catch(() => undefined);
      if (!found) continue;
      const other = seen.get(`${found.dev}:${found.ino}`);
      if (other !== undefined) {
        throw new Error(
          `The commit has "${other}" and "${path}", which are one on this disk`,
        );
      }
      seen.set(`${found.dev}:${found.ino}`, path);
    }
  }

  /** Refuses a copy that has Git LFS's notes about files in their place. */
  async #requireLfs(): Promise<void> {
    const inside = { cwd: this.top, machine: true, env: this.options.env };
    const { out } = await git(
      ["config", "--get-regexp", "^filter\\.lfs\\.(process|smudge)$"],
      { ...inside, allow: [1] },
    );
    if (out) return;
    const input = (await git(["ls-files", "-z"], inside)).out;
    const answers = parts(
      (await git(["check-attr", "-z", "--stdin", "filter"], {
        ...inside,
        input,
      })).out,
    );
    const at = answers.findIndex((value, i) => i % 3 === 2 && value === "lfs");
    if (at < 0) return;
    throw new Error(
      `"${
        answers[at - 2]
      }" is kept with Git LFS, which is not set up for the user who runs this. Run git lfs install, without --local`,
    );
  }

  get #compare(): string {
    return join(this.folder, "compare");
  }

  async #git(args: readonly string[], input?: string): Promise<string> {
    const { out } = await git(["-c", "core.bare=false", ...args], {
      cwd: this.top,
      machine: true,
      input,
      env: {
        ...this.options.env,
        GIT_DIR: this.#compare,
        GIT_WORK_TREE: this.top,
        GIT_INDEX_FILE: join(this.#compare, "index"),
      },
    });
    return out;
  }

  /**
   * What each entry is now in a folder, without following a link: a folder, or
   * a file or link with every byte. Git's own comparison first turns a file
   * into what it would store, by attributes that a check can write. What is
   * not there, or is something else, is left out.
   */
  async #held(top: string): Promise<Map<string, string>> {
    const held = new Map<string, string>();
    const files: [path: string, mode: string][] = [];
    for (const { path, type } of this.#entries) {
      const found = await Deno.lstat(join(top, path)).catch(() => undefined);
      if (found?.isDirectory) held.set(path, "folder");
      else if (type !== "blob") continue;
      else if (found?.isSymlink) {
        held.set(path, `link ${await Deno.readLink(join(top, path))}`);
      } else if (found?.isFile) {
        files.push([path, (found.mode ?? 0) & 0o100 ? "program" : "file"]);
      }
    }
    const ids = files.length === 0 ? [] : (await this.#git(
      ["hash-object", "--no-filters", "--stdin-paths"],
      files.map(([path]) => quoted(join(top, path))).join(""),
    )).split("\n");
    files.forEach(([path, mode], i) => held.set(path, `${mode} ${ids[i]}`));
    return held;
  }

  /** The entries that are not in a folder as they are in the commit. */
  async #changedIn(top: string): Promise<string[]> {
    if (!(await Deno.lstat(top).catch(() => undefined))?.isDirectory) {
      return ["."];
    }
    const now = await this.#held(top);
    const changed = [...this.#made].flatMap(([path, held]) =>
      now.get(path) === held ? [] : [path]
    );
    for (const { path, type, id } of this.#entries) {
      if (type !== "commit" || changed.includes(path)) continue;
      if (!await this.#isSubmodule(join(top, path), id)) changed.push(path);
    }
    return changed;
  }

  /** Whether a folder is empty, as git leaves it, or holds just this commit. */
  async #isSubmodule(dir: string, commit: string): Promise<boolean> {
    const names = await Array.fromAsync(Deno.readDir(dir));
    if (names.length === 0) return true;
    // Its own, or this would find the repository that it is in.
    if (!names.some(({ name }) => name === ".git")) return false;
    try {
      const copy = await CommitCopy.make(dir, commit, {
        ...this.options,
        place: this.folder,
      });
      try {
        return (await copy.#changedIn(dir)).length === 0;
      } finally {
        await copy.remove();
      }
    } catch {
      // Without the commit, nothing can vouch for what is there.
      return false;
    }
  }

  /**
   * Refuses a copy that no longer holds the commit, and counts the files that
   * the commit does not have.
   */
  async requireUnchanged(): Promise<{ untracked: number }> {
    const changed = await this.#changedIn(this.top);
    if (changed.length > 0) {
      throw new FactoryError(
        "subject_not_current",
        `${changed.length} file(s) or folder(s) of the commit changed during the check, such as "${
          changed[0]
        }", so it did not check ${this.commit}`,
      );
    }
    const untracked = parts(
      await this.#git([
        ...["ls-files", "--others", "--directory", "--no-empty-directory"],
        ...["--exclude-standard", "-z"],
      ]),
    ).length;
    return { untracked };
  }

  /**
   * Where to read a file: in the copy if its path, as it is written or by where
   * it leads, is in the workspace, and otherwise where it is.
   */
  async at(path: string): Promise<string> {
    const written = inside(this.from, resolve(path));
    const real = await Deno.realPath(path).catch(() => resolve(path));
    const way = written ?? inside(await Deno.realPath(this.from), real);
    if (way === undefined) return path;
    const at = join(this.top, way);
    const leads = await Deno.realPath(at).catch(() => at);
    if (inside(this.top, leads) === undefined) {
      throw new Error(`"${way}" is a link in the commit that leads out of it`);
    }
    return at;
  }

  remove(): Promise<void> {
    return letGo(this.folder, this.lock);
  }
}
