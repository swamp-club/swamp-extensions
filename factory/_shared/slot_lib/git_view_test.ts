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

import { assert, assertEquals, assertRejects } from "@std/assert";
import {
  DANGERS,
  editQuietly,
  repositoryIn,
  springs,
  trap,
} from "../testing/git_dangers.ts";
import { environment, git, GitView, removeLeft } from "./git_view.ts";

/** What a working directory holds, as far as git can say. */
interface GitState {
  readonly head: string;
  /** Tracked files that differ from HEAD. */
  readonly changed: number;
  readonly untracked: number;
}

async function gitState(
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

async function withFolder(test: (dir: string) => Promise<void>): Promise<void> {
  const dir = await Deno.realPath(await Deno.makeTempDir());
  try {
    await test(dir);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

/** The ways an agent or a check can leave a repository's settings. */
const PLACES = {
  "the workspace": async (dir: string) => {
    await repositoryIn(dir);
    return { files: dir, gitDir: `${dir}/.git` };
  },
  "a submodule": async (dir: string) => {
    await repositoryIn(`${dir}/sub`);
    await repositoryIn(dir);
    return { files: `${dir}/sub`, gitDir: `${dir}/sub/.git` };
  },
  "a folder that a submodule's .git names": async (dir: string) => {
    await repositoryIn(`${dir}/sub`);
    await repositoryIn(dir);
    await Deno.rename(`${dir}/sub/.git`, `${dir}/plain`);
    await Deno.writeTextFile(`${dir}/sub/.git`, "gitdir: ../plain\n");
    return { files: `${dir}/sub`, gitDir: `${dir}/plain` };
  },
  "a new repository in it": async (dir: string) => {
    await repositoryIn(dir);
    await repositoryIn(`${dir}/new`);
    return { files: `${dir}/new`, gitDir: `${dir}/new/.git` };
  },
};

for (const danger of DANGERS) {
  Deno.test(`gitState: runs no program that a setting names: ${danger.name}`, () =>
    withFolder(async (top) => {
      for (const [i, make] of Object.values(PLACES).entries()) {
        const dir = `${top}/${i}`;
        const { program, sprung } = await trap(top);
        const { files, gitDir } = await make(dir);
        await danger.set(gitDir, program);
        await editQuietly(`${files}/tracked.txt`);
        await gitState(dir, { place: top });
        assertEquals(await sprung(), false);
        await springs(files, danger);
        assert(
          await sprung(),
          "plain git did not run it, so this proves nothing",
        );
      }
    }));
}

Deno.test("gitState: a change in a submodule still counts, however deep", () =>
  withFolder(async (dir) => {
    await repositoryIn(`${dir}/a/b`);
    await repositoryIn(`${dir}/a`);
    const head = await repositoryIn(dir);
    const place = `${dir}/.git`;
    const state = async () => (await gitState(dir, { place })).changed;
    assertEquals(await gitState(dir, { place }), {
      head,
      changed: 0,
      untracked: 0,
    });
    await editQuietly(`${dir}/a/b/tracked.txt`);
    assertEquals(await state(), 1);
    await Deno.writeTextFile(`${dir}/a/b/tracked.txt`, "one\n");
    assertEquals(await state(), 0);
    await Deno.writeTextFile(`${dir}/a/new.txt`, "");
    assertEquals(await state(), 1);
    await Deno.remove(`${dir}/a/new.txt`);
    // Nobody can say what is in one whose repository is gone or another's.
    await Deno.rename(`${dir}/a/b/.git`, `${dir}/a/b/.was`);
    await Deno.symlink("../../.git", `${dir}/a/b/.git`);
    assertEquals(await state(), 1);
  }));

Deno.test("GitView: gives git what is in each kind of repository", async (t) => {
  const plain = (cwd: string, ...args: string[]) => git(args, { cwd });
  const agrees = async (dir: string) => {
    const view = await GitView.open(dir, { place: `${dir}/..` });
    for (
      const args of [
        ["rev-parse", "HEAD"],
        ["status", "--porcelain"],
        ["log", "--format=%H"],
        ["for-each-ref"],
      ]
    ) {
      assertEquals(await view.run(args), (await plain(dir, ...args)).out);
    }
    await Deno.writeTextFile(`${dir}/tracked.txt`, "two\n");
    assertEquals((await view.changed()).map(({ path }) => path), [
      "tracked.txt",
    ]);
  };
  const kinds: Record<string, (dir: string) => Promise<string>> = {
    "sha256": async (dir) => {
      await repositoryIn(dir, "--object-format=sha256");
      return dir;
    },
    "packed refs": async (dir) => {
      await repositoryIn(dir);
      await plain(dir, "pack-refs", "--all");
      return dir;
    },
    "a linked worktree": async (dir) => {
      await repositoryIn(dir);
      await plain(dir, "worktree", "add", "--quiet", "--detach", "../linked");
      return `${dir}/../linked`;
    },
    "objects elsewhere, by a relative path": async (dir) => {
      await repositoryIn(dir);
      await plain(dir, "clone", "--quiet", "--shared", ".", "../other");
      const other = `${dir}/../other`;
      await Deno.writeTextFile(
        `${other}/.git/objects/info/alternates`,
        "../../../repo/.git/objects\n",
      );
      return other;
    },
    "shallow": async (dir) => {
      await repositoryIn(dir);
      await plain(
        dir,
        ...["-c", "user.name=t", "-c", "user.email=t@invalid"],
        ...["commit", "--quiet", "--allow-empty", "-m", "two"],
      );
      const far = `file://${dir}`;
      await plain(dir, "clone", "--quiet", "--depth=1", far, "../shallow");
      return `${dir}/../shallow`;
    },
    "a split index": async (dir) => {
      await repositoryIn(dir);
      await plain(dir, "update-index", "--split-index");
      return dir;
    },
    "a sparse index": async (dir) => {
      await Deno.mkdir(`${dir}/left/out`, { recursive: true });
      await Deno.writeTextFile(`${dir}/left/out/file`, "");
      await repositoryIn(dir);
      await plain(dir, "sparse-checkout", "set", "--sparse-index", "none");
      return dir;
    },
  };
  for (const [name, make] of Object.entries(kinds)) {
    await t.step(
      name,
      () => withFolder(async (top) => await agrees(await make(`${top}/repo`))),
    );
  }
});

Deno.test("GitView: refuses a repository that keeps its refs in another way", () =>
  withFolder(async (dir) => {
    await repositoryIn(dir, "--ref-format=reftable");
    await assertRejects(() => GitView.open(dir), Error, "reftable");
  }));

Deno.test("GitView: leaves nothing behind, also when git fails", () =>
  withFolder(async (top) => {
    await repositoryIn(`${top}/repo`);
    const place = `${top}/place`;
    await Deno.mkdir(place);
    const view = await GitView.open(`${top}/repo`, { place });
    await view.changed();
    await assertRejects(() => view.run(["rev-parse", "--verify", "none"]));
    assertEquals(await Array.fromAsync(Deno.readDir(place)), []);
  }));

Deno.test("gitState: files kept with a filter of the user's compare as unchanged", () =>
  withFolder(async (top) => {
    const dir = `${top}/repo`;
    await repositoryIn(dir);
    await Deno.writeTextFile(
      `${dir}/.gitattributes`,
      "tracked.txt filter=up\n",
    );
    const user = `${top}/git/config`;
    const filter = '[filter "up"]\n\tclean = tr A-Z a-z\n';
    // The file is stored in small letters, and is in capitals here.
    await editQuietly(`${dir}/tracked.txt`);
    const env = { XDG_CONFIG_HOME: top };
    await Deno.mkdir(`${top}/git`);
    await Deno.writeTextFile(user, filter);
    assertEquals((await gitState(dir, { env, place: top })).changed, 0);
    await Deno.remove(user);
    await Deno.writeTextFile(`${dir}/.git/config`, filter, { append: true });
    assertEquals((await gitState(dir, { env, place: top })).changed, 1);
  }));

Deno.test("git: inherited GIT_ variables do not point it elsewhere", () =>
  withFolder(async (top) => {
    const head = await repositoryIn(`${top}/repo`);
    await repositoryIn(`${top}/other`);
    const inherited = {
      PATH: Deno.env.get("PATH") ?? "",
      GIT_DIR: `${top}/other/.git`,
      SWAMP_SECRET: "one",
    };
    for (const machine of [true, false]) {
      const env = environment(machine, inherited);
      assertEquals([env.GIT_DIR, env.SWAMP_SECRET], [undefined, undefined]);
      const { stdout } = await new Deno.Command("git", {
        args: ["rev-parse", "--show-toplevel", "HEAD"],
        cwd: `${top}/repo`,
        clearEnv: true,
        env,
      }).output();
      assertEquals(
        new TextDecoder().decode(stdout),
        `${top}/repo\n${head}\n`,
      );
    }
  }));

Deno.test("GitView: what the repository's own files say to ignore still counts", () =>
  withFolder(async (top) => {
    const dir = `${top}/repo`;
    await repositoryIn(dir);
    const file = `${top}/a "quoted" \\ name`;
    await Deno.writeTextFile(file, "built\n");
    await git(["config", "core.excludesFile", file], { cwd: dir });
    await Deno.writeTextFile(`${dir}/built`, "");
    await Deno.writeTextFile(`${dir}/new`, "");
    const view = await GitView.open(dir, { place: `${dir}/..` });
    assertEquals(await view.changed(), [{ path: "new", untracked: true }]);
  }));

Deno.test("GitView: an attributes file it names picks no program, and still counts", () =>
  withFolder(async (top) => {
    const dir = `${top}/repo`;
    await repositoryIn(dir);
    const { program, sprung } = await trap(top);
    const file = `${top}/attributes`;
    await Deno.writeTextFile(file, "* filter=x diff=x merge=x\n");
    const set = (name: string, value: string) =>
      git(["config", name, value], { cwd: dir });
    await set("core.attributesFile", file);
    for (const name of ["clean", "smudge", "process"]) {
      await set(`filter.x.${name}`, program);
    }
    for (const name of ["command", "textconv"]) {
      await set(`diff.x.${name}`, program);
    }
    await set("merge.x.driver", program);
    await editQuietly(`${dir}/tracked.txt`);
    const view = await GitView.open(dir, { place: `${dir}/..` });
    assertEquals(
      await view.run([
        "check-attr",
        "filter",
        "diff",
        "merge",
        "--",
        "tracked.txt",
      ]),
      ["filter", "diff", "merge"].map((name) => `tracked.txt: ${name}: x\n`)
        .join(""),
    );
    assertEquals(await view.changed(), [
      { path: "tracked.txt", untracked: false },
    ]);
    // Even a call that the kit does not make has no program to run.
    await view.run(["diff"]);
    const index = `${top}/index`;
    await view.run(["read-tree", "HEAD"], { index });
    await view.run(["add", "--all"], { index });
    await view.run(["checkout-index", "--force", "--all"], { index });
    assertEquals(await sprung(), false);
  }));

Deno.test("removeLeft: removes the kit's own folders that are old, and nothing else", () =>
  withFolder(async (top) => {
    const id = () => `git-${crypto.randomUUID()}`;
    const old = new Date(Date.now() - 25 * 60 * 60_000);
    const [left, recent, file, link] = [id(), id(), id(), id()];
    const others = [
      ...[
        ".swamp",
        "workspaces",
        "git",
        "git-",
        "git-mine",
        "git-0123456789abcdef",
      ],
      ...[`${id()}.lock`, `x${id()}`, id().toUpperCase()],
    ];
    await Deno.mkdir(`${top}/repo/refs`, { recursive: true });
    await Deno.writeTextFile(`${top}/repo/refs/one`, "");
    const place = `${top}/place`;
    for (const name of [left, recent, ...others]) {
      await Deno.mkdir(`${place}/${name}`, { recursive: true });
    }
    // What git was shown is behind links, and stays.
    await Deno.symlink(`${top}/repo/refs`, `${place}/${left}/refs`);
    await Deno.writeTextFile(`${place}/${file}`, "");
    await Deno.symlink(`${top}/repo`, `${place}/${link}`);
    for (const name of [left, file, ...others]) {
      await Deno.utime(`${place}/${name}`, old, old);
    }
    await Deno.utime(`${top}/repo`, old, old);
    await removeLeft(place);
    const names = async (dir: string) =>
      (await Array.fromAsync(Deno.readDir(dir))).map(({ name }) => name).sort();
    assertEquals(await names(place), [recent, file, link, ...others].sort());
    assertEquals(await names(`${top}/repo/refs`), ["one"]);
  }));

Deno.test("GitView: a folder that was killed in use is one that removeLeft knows", () =>
  withFolder(async (top) => {
    await repositoryIn(`${top}/repo`);
    const place = `${top}/place`;
    await Deno.mkdir(place);
    const view = await GitView.open(`${top}/repo`, { place });
    const { out } = await view.ask(["rev-parse", "--absolute-git-dir"]);
    const dir = out.trim();
    await Deno.mkdir(dir);
    await Deno.utime(dir, 1, 1);
    await removeLeft(place);
    assertEquals(await Array.fromAsync(Deno.readDir(place)), []);
  }));
