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
import {
  git,
  GitView,
  parts,
  type ViewOptions,
} from "./factory_slot/git_view.ts";

export { git, parts };

/** What the reflog says about a move. */
const MOVED = "factory: work";

/** Replaces a file of git's while holding git's own lock on it. */
async function replaceLocked(
  path: string,
  replace: (now: string) => string,
  before: () => Promise<void>,
): Promise<void> {
  const lock = `${path}.lock`;
  await Deno.writeTextFile(lock, "", { createNew: true });
  try {
    await Deno.writeTextFile(lock, replace(await Deno.readTextFile(path)));
    await before();
    await Deno.rename(lock, path);
  } catch (error) {
    await Deno.remove(lock).catch(() => {});
    throw error;
  }
}

/** A repository's folder, seen with any folder as its files. */
export class Repository {
  private constructor(private readonly view: GitView) {}

  /** Opens the repository whose top folder this is. */
  static async open(dir: string, place?: string): Promise<Repository> {
    const view = await GitView.open(dir, { place });
    if (view.dir !== await Deno.realPath(dir)) {
      throw new Error(`"${dir}" is not the top folder of a git repository`);
    }
    return new Repository(view);
  }

  /** The checkout, with every link in its path resolved. */
  get dir(): string {
    return this.view.dir;
  }

  get gitDir(): string {
    return this.view.gitDir;
  }

  /** Runs git on the repository, with these files and this index. */
  run(args: readonly string[], options?: ViewOptions): Promise<string> {
    return this.view.run(args, options);
  }

  /** The same, with the exit code. */
  ask(
    args: readonly string[],
    options?: ViewOptions,
  ): Promise<{ code: number; out: string }> {
    return this.view.ask(args, options);
  }

  /** Paths that differ from the commit it is at, also ones git doesn't track. */
  async changed(): Promise<string[]> {
    return (await this.view.changed("all")).map(({ path }) => path);
  }

  /** The branch HEAD names, if it names one. */
  async #branch(): Promise<string | undefined> {
    const { code, out } = await this.ask(["symbolic-ref", "-q", "HEAD"], {
      allow: [1],
    });
    return code === 0 ? out.trim() : undefined;
  }

  /** Moves HEAD, or the branch it names, from one commit to the next. */
  async moveHead(from: string, to: string): Promise<void> {
    if (await this.#branch()) {
      await this.run(["update-ref", "-m", MOVED, "HEAD", to, from]);
      return;
    }
    await replaceLocked(join(this.gitDir, "HEAD"), (now) => {
      if (now.trim() === from) return `${to}\n`;
      throw new Error(`The workspace is at ${now.trim()}, not ${from}`);
    }, () => this.#log(from, to));
  }

  /** Has `git reflog` show a move of HEAD, if this repository keeps one. */
  async #log(from: string, to: string): Promise<void> {
    const seconds = Math.floor(Date.now() / 1_000);
    const who = `factory <worker@factory.invalid> ${seconds} +0000`;
    try {
      await Deno.writeTextFile(
        join(this.gitDir, "logs/HEAD"),
        `${from} ${to} ${who}\t${MOVED}\n`,
        { append: true, create: false },
      );
    } catch (error) {
      if (!(error instanceof Deno.errors.NotFound)) throw error;
    }
  }

  /**
   * A clone of a commit in a new folder, with no way back to this one. It reads
   * this one's objects where they are. The links git makes to them by default
   * would let whoever writes in the clone rewrite them here.
   */
  async clone(commit: string, into: string): Promise<void> {
    const { commonDir, objectFormat } = this.view;
    const objects = join(commonDir, "objects");
    if (objects.includes("\n")) {
      throw new Error("The workspace's path has a line break in it");
    }
    const branch = await this.#branch();
    const tags = await this.run(
      ["for-each-ref", "--format=create %(refname) %(objectname)", "refs/tags"],
    );
    await Deno.mkdir(into, { recursive: true });
    const inside = { cwd: into };
    await git(
      ["init", "--quiet", "--template=", `--object-format=${objectFormat}`],
      inside,
    );
    const own = join(into, ".git");
    await Deno.writeTextFile(
      join(own, "objects/info/alternates"),
      `${objects}\n`,
    );
    await Deno.copyFile(join(commonDir, "shallow"), join(own, "shallow"))
      .catch((error) => {
        if (!(error instanceof Deno.errors.NotFound)) throw error;
      });
    await git(["update-ref", "--stdin"], {
      ...inside,
      input: `${tags}${branch ? `create ${branch} ${commit}\n` : ""}`,
    });
    await git(["checkout", "--quiet", "--detach", commit], inside);
  }
}
