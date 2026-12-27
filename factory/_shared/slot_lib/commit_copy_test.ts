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

import { assert, assertEquals, assertRejects } from "jsr:@std/assert@1.0.19";
import {
  DANGERS,
  editQuietly,
  repositoryIn,
  springs,
  trap,
} from "../testing/git_dangers.ts";
import { CommitCopy, removeLeft } from "./commit_copy.ts";
import { git } from "./git_view.ts";

const ME = ["-c", "user.name=t", "-c", "user.email=t@invalid"];

async function withFolder(test: (top: string) => Promise<void>): Promise<void> {
  const top = await Deno.realPath(await Deno.makeTempDir());
  try {
    await Deno.mkdir(`${top}/place`);
    await test(top);
  } finally {
    await Deno.remove(top, { recursive: true });
  }
}

const run = async (cwd: string, ...args: string[]) =>
  (await git([...ME, ...args], { cwd })).out.trim();
const write = async (path: string, text: string) => {
  await Deno.mkdir(path.replace(/\/[^/]*$/, ""), { recursive: true });
  await Deno.writeTextFile(path, text);
};
const names = (dir: string) =>
  [...Deno.readDirSync(dir)].map(({ name }) => name).sort();

/** A repository with these files beside `tracked.txt`, all in one commit. */
async function commitOf(
  dir: string,
  files: Record<string, string> = {},
): Promise<string> {
  for (const [path, text] of Object.entries(files)) {
    await write(`${dir}/${path}`, text);
  }
  return await repositoryIn(dir);
}

Deno.test("CommitCopy: has the commit's files, whatever the workspace holds", () =>
  withFolder(async (top) => {
    const ws = `${top}/ws`;
    const head = await commitOf(ws, { ".gitignore": "built\n", "run.sh": "" });
    const change: Record<string, () => Promise<unknown>> = {
      "assume-unchanged": async () => {
        await run(ws, "update-index", "--assume-unchanged", "tracked.txt");
        await write(`${ws}/tracked.txt`, "two\n");
      },
      "a mode git is told to ignore": async () => {
        await run(ws, "config", "core.fileMode", "false");
        await Deno.chmod(`${ws}/run.sh`, 0o755);
      },
      "info/exclude": () =>
        write(`${ws}/.git/info/exclude`, "one\n")
          .then(() => write(`${ws}/one`, "")),
      "core.excludesFile": async () => {
        await write(`${top}/exclude`, "two\n");
        await run(ws, "config", "core.excludesFile", `${top}/exclude`);
        await write(`${ws}/two`, "");
      },
      "a folder that ignores itself": () => write(`${ws}/self/.gitignore`, "*"),
      "a file the commit ignores": () => write(`${ws}/built/out`, ""),
    };
    for (const [name, make] of Object.entries(change)) {
      await make();
      assertEquals(
        await run(ws, "status", "--porcelain"),
        "",
        `git reports ${name}, so this proves nothing`,
      );
    }
    // What git does report, and another commit, make no difference either.
    await write(`${ws}/new`, "");
    await run(ws, "commit", "--quiet", "--allow-empty", "-m", "later");
    const copy = await CommitCopy.make(ws, head, { place: `${top}/place` });
    assertEquals(names(copy.dir), [
      ".git",
      ".gitignore",
      "run.sh",
      "tracked.txt",
    ]);
    assertEquals(await Deno.readTextFile(`${copy.dir}/tracked.txt`), "one\n");
    assertEquals((await Deno.stat(`${copy.dir}/run.sh`)).mode! & 0o111, 0);
    assertEquals(await copy.requireUnchanged(), { untracked: 0 });
    // Commands that ask git find the commit, its history and the branches.
    assertEquals(
      await run(copy.dir, "rev-parse", "HEAD", "main~1"),
      `${head}\n${head}`,
    );
    assertEquals(await run(copy.dir, "status", "--porcelain"), "");
    await copy.remove();
    assertEquals(names(`${top}/place`), []);
  }));

Deno.test("CommitCopy: a change in the copy counts, however git is told to hide it", () =>
  withFolder(async (top) => {
    const ws = `${top}/ws`;
    const head = await commitOf(ws, { "run.sh": "", "id.txt": "$Id$\n" });
    const changes: Record<string, (dir: string) => Promise<unknown>> = {
      "a file": (dir) => write(`${dir}/tracked.txt`, "two\n"),
      "a file that is gone": (dir) => Deno.remove(`${dir}/tracked.txt`),
      "a mode": async (dir) => {
        await run(dir, "config", "core.fileMode", "false");
        await Deno.chmod(`${dir}/run.sh`, 0o755);
      },
      "assume-unchanged": async (dir) => {
        await run(dir, "update-index", "--assume-unchanged", "tracked.txt");
        await write(`${dir}/tracked.txt`, "two\n");
      },
      "skip-worktree": async (dir) => {
        await run(dir, "update-index", "--skip-worktree", "tracked.txt");
        await write(`${dir}/tracked.txt`, "two\n");
      },
      "a commit of its own": async (dir) => {
        await write(`${dir}/tracked.txt`, "two\n");
        await run(dir, "commit", "--quiet", "-am", "two");
      },
      "the ident attribute": async (dir) => {
        await write(`${dir}/.git/info/attributes`, "* ident\n");
        await write(`${dir}/tracked.txt`, "$Id: one$\n");
      },
      // Each hides exactly this change from git's own comparison.
      ...Object.fromEntries(
        [["ident", "$Id: other$\n"], ["text", "$Id$\r\n"]].map((
          [attribute, text],
        ) => [
          `a .gitattributes of its own: ${attribute}`,
          async (dir: string) => {
            await write(`${dir}/.gitattributes`, `* ${attribute}\n`);
            await write(`${dir}/id.txt`, text);
          },
        ]),
      ),
      "the same size and time": async (dir) => {
        const { mtime, atime } = await Deno.stat(`${dir}/tracked.txt`);
        await write(`${dir}/tracked.txt`, "two\n");
        await Deno.utime(`${dir}/tracked.txt`, atime!, mtime!);
      },
      "no .git at all": async (dir) => {
        await Deno.remove(`${dir}/.git`, { recursive: true });
        await write(`${dir}/tracked.txt`, "two\n");
      },
    };
    for (const [name, change] of Object.entries(changes)) {
      const copy = await CommitCopy.make(ws, head, { place: `${top}/place` });
      await change(copy.dir);
      await assertRejects(
        () => copy.requireUnchanged(),
        Error,
        "changed during the check",
        name,
      );
      await copy.remove();
    }
    const copy = await CommitCopy.make(ws, head, { place: `${top}/place` });
    await write(`${copy.dir}/.git/info/exclude`, "*\n");
    await write(`${copy.dir}/new`, "");
    assertEquals(await copy.requireUnchanged(), { untracked: 1 });
  }));

Deno.test("CommitCopy: files that git calls changed right after a checkout count only when they do change", () =>
  withFolder(async (top) => {
    const ws = `${top}/ws`;
    await commitOf(ws, { "a.txt": "one\r\ntwo\r\n", "b.txt": "one\r\n" });
    // The files were committed before anybody said how their lines end.
    await write(`${ws}/.gitattributes`, "[ab].txt text eol=crlf\n");
    await run(ws, "add", ".gitattributes");
    await run(ws, "commit", "--quiet", "-m", "two");
    const head = await run(ws, "rev-parse", "HEAD");
    const copy = await CommitCopy.make(ws, head, { place: `${top}/place` });
    await Deno.utime(`${copy.dir}/a.txt`, 1, 1);
    assert(
      (await run(copy.dir, "status", "--porcelain")).includes("a.txt"),
      "git calls nothing changed, so this proves nothing",
    );
    assertEquals(await copy.requireUnchanged(), { untracked: 0 });
    await write(`${copy.dir}/a.txt`, "one\r\ntwo\n");
    await assertRejects(() => copy.requireUnchanged(), Error, '"a.txt"');
  }));

Deno.test("CommitCopy: any name is compared, and a link by where it leads", () =>
  withFolder(async (top) => {
    const ws = `${top}/ws`;
    const paths = [
      '"quoted"',
      "back\\slash",
      "tab\there",
      "line\nbreak",
      " ü ",
    ];
    await commitOf(ws, Object.fromEntries(paths.map((path) => [path, "one"])));
    await Deno.symlink("tracked.txt", `${ws}/link`);
    await run(ws, "add", ".");
    await run(ws, "commit", "--quiet", "-m", "link");
    const head = await run(ws, "rev-parse", "HEAD");
    const copy = await CommitCopy.make(ws, head, { place: `${top}/place` });
    await copy.requireUnchanged();
    for (const path of paths) {
      await write(`${copy.dir}/${path}`, "two");
      await assertRejects(
        () => copy.requireUnchanged(),
        Error,
        "changed",
        path,
      );
      await write(`${copy.dir}/${path}`, "one");
    }
    await copy.requireUnchanged();
    await Deno.remove(`${copy.dir}/link`);
    await Deno.writeTextFile(`${copy.dir}/link`, "one\n");
    await assertRejects(() => copy.requireUnchanged(), Error, '"link"');
  }));

Deno.test("CommitCopy: a commit whose names are one file on this disk is refused", () =>
  withFolder(async (top) => {
    const ws = `${top}/ws`;
    await repositoryIn(ws);
    const blob = await run(ws, "rev-parse", "HEAD:tracked.txt");
    const cacheinfo = (path: string) =>
      run(ws, ...["-c", "core.ignoreCase=false", "update-index", "--add"], ...[
        "--cacheinfo",
        `100644,${blob},${path}`,
      ]);
    await cacheinfo("a");
    await cacheinfo("A");
    await run(ws, "commit", "--quiet", "-m", "two names");
    const head = await run(ws, "rev-parse", "HEAD");
    await write(`${top}/case`, "");
    const ignoresCase = await Deno.stat(`${top}/CASE`)
      .then(() => true, () => false);
    const make = () => CommitCopy.make(ws, head, { place: `${top}/place` });
    if (ignoresCase) await assertRejects(make, Error, "one on this disk");
    else await (await make()).requireUnchanged();
  }));

Deno.test("CommitCopy: uses the filters of the user, and none of the workspace", () =>
  withFolder(async (top) => {
    const ws = `${top}/ws`;
    const head = await commitOf(ws, {
      ".gitattributes": "tracked.txt filter=up\n",
    });
    const filter =
      '[filter "up"]\n\tclean = tr A-Z a-z\n\tsmudge = tr a-z A-Z\n';
    await write(
      `${ws}/.git/config`,
      await Deno.readTextFile(`${ws}/.git/config`) + filter,
    );
    const options = { place: `${top}/place`, env: { XDG_CONFIG_HOME: top } };
    const read = async () => {
      const copy = await CommitCopy.make(ws, head, options);
      await copy.requireUnchanged();
      return await Deno.readTextFile(`${copy.dir}/tracked.txt`);
    };
    assertEquals(await read(), "one\n");
    await write(`${top}/git/config`, filter);
    assertEquals(await read(), "ONE\n");
  }));

Deno.test("CommitCopy: refuses files kept with Git LFS when the user has none", () =>
  withFolder(async (top) => {
    const ws = `${top}/ws`;
    const head = await commitOf(ws, { ".gitattributes": "*.txt filter=lfs\n" });
    const place = `${top}/place`;
    const make = () =>
      CommitCopy.make(ws, head, {
        place,
        env: { HOME: top, XDG_CONFIG_HOME: top },
      });
    const system = await git(["config", "--system", "--list"], {
      cwd: top,
      machine: true,
      allow: [1, 128],
    });
    if (!system.out.includes("filter.lfs")) {
      await assertRejects(make, Error, '"tracked.txt" is kept with Git LFS');
    }
    await write(`${top}/git/config`, '[filter "lfs"]\n\tsmudge = cat\n');
    await make();
  }));

/** What can be in a path's place. Links lead to what was there before. */
const KINDS: Record<string, (at: string, was: string) => Promise<unknown>> = {
  "nothing": () => Promise.resolve(),
  "an empty folder": (at) => Deno.mkdir(at),
  "a folder with a file": (at) => write(`${at}/other`, "other\n"),
  "a file": (at) => Deno.writeTextFile(at, "one\n"),
  "a program": (at) => Deno.writeTextFile(at, "one\n", { mode: 0o755 }),
  "a link to what was there": (at, was) => Deno.symlink(was, at),
  "a link to nothing": (at) => Deno.symlink("nowhere", at),
  "a repository": (at) => repositoryIn(at),
};

/** Of each type one, and the kind that is the same as what git wrote. */
const ENTRIES = {
  "a/folder": "",
  "a/file": "a file",
  "a/program": "a program",
  "a/link": "a link to nothing",
  "a/sub": "an empty folder",
};

Deno.test("CommitCopy: an entry of one type that becomes another is refused", async (t) => {
  await withFolder(async (top) => {
    const ws = `${top}/ws`;
    await write(`${ws}/a/folder/file`, "one\n");
    await write(`${ws}/a/file`, "one\n");
    await Deno.writeTextFile(`${ws}/a/program`, "one\n", { mode: 0o755 });
    await Deno.symlink("nowhere", `${ws}/a/link`);
    await repositoryIn(`${ws}/a/sub`);
    const head = await repositoryIn(ws);
    let i = 0;
    for (const [path, same] of Object.entries(ENTRIES)) {
      for (const [kind, put] of Object.entries(KINDS)) {
        await t.step(`${path} becomes ${kind}`, async () => {
          const copy = await CommitCopy.make(ws, head, {
            place: `${top}/place`,
          });
          const was = `${top}/was${i++}`;
          await Deno.rename(`${copy.top}/${path}`, was);
          await put(`${copy.top}/${path}`, was);
          const compared = copy.requireUnchanged();
          if (kind === same) await compared;
          else await assertRejects(() => compared, Error, `"${path}`);
          await copy.remove();
        });
      }
    }
  });
});

Deno.test("CommitCopy: a link at any level above a file is refused", async (t) => {
  await withFolder(async (top) => {
    const ws = `${top}/ws`;
    const head = await commitOf(ws, { "a/b/c/file": "one\n" });
    for (const level of ["", "a", "a/b", "a/b/c", "a/b/c/file"]) {
      await t.step(level || "the copy itself", async () => {
        const copy = await CommitCopy.make(ws, head, { place: `${top}/place` });
        const at = level ? `${copy.top}/${level}` : copy.top;
        const was = `${top}/was-${level.replaceAll("/", "-")}`;
        await Deno.rename(at, was);
        await Deno.symlink(was, at);
        assertEquals(
          await Deno.readTextFile(`${copy.top}/a/b/c/file`),
          "one\n",
        );
        await assertRejects(
          () => copy.requireUnchanged(),
          Error,
          `"${level || "."}"`,
        );
      });
    }
  });
});

Deno.test("CommitCopy: a submodule counts by what is in it, whatever git says there", async (t) => {
  await withFolder(async (top) => {
    const ws = `${top}/ws`;
    await write(`${ws}/sub/folder/file`, "one\n");
    const inner = await repositoryIn(`${ws}/sub`);
    const head = await repositoryIn(ws);
    const changes: Record<string, (sub: string) => Promise<unknown>> = {
      "a hidden change": async (sub) => {
        await run(sub, "update-index", "--assume-unchanged", "tracked.txt");
        await write(`${sub}/tracked.txt`, "two\n");
      },
      "a mode it ignores": async (sub) => {
        await run(sub, "config", "core.fileMode", "false");
        await Deno.chmod(`${sub}/tracked.txt`, 0o755);
      },
      "attributes of its own": async (sub) => {
        await write(`${sub}/.git/info/attributes`, "* text\n");
        await write(`${sub}/tracked.txt`, "one\r\n");
      },
      "a link in a folder's place": async (sub) => {
        await Deno.rename(`${sub}/folder`, `${sub}/.git/folder`);
        await Deno.symlink(".git/folder", `${sub}/folder`);
      },
    };
    for (const [name, change] of Object.entries(changes)) {
      await t.step(name, async () => {
        const copy = await CommitCopy.make(ws, head, { place: `${top}/place` });
        const sub = `${copy.top}/sub`;
        await git(["clone", "--quiet", `${ws}/sub`, sub], { cwd: top });
        assertEquals(await run(sub, "rev-parse", "HEAD"), inner);
        await copy.requireUnchanged();
        await change(sub);
        await assertRejects(() => copy.requireUnchanged(), Error, '"sub"');
        await copy.remove();
      });
    }
  });
});

/** What somebody can put in the place of a path in the workspace. */
const SWAPS: Record<
  string,
  (at: string, top: string, ws: string) => Promise<unknown>
> = {
  "nothing": () => Promise.resolve(),
  "a file": (at) => Deno.writeTextFile(at, "swapped\n"),
  "a folder with other files": (at) => fill(at),
  "a link out of the workspace": async (at, top) => {
    const out = `${top}/out-${crypto.randomUUID()}`;
    await fill(out);
    await Deno.symlink(out, at);
  },
  "a link to another folder in it": (at, _, ws) =>
    Deno.symlink(`${ws}/other`, at),
  "a link to the workspace": (at, _, ws) => Deno.symlink(ws, at),
  "a link to nothing": (at) => Deno.symlink("nowhere", at),
  "a repository that has the commit": (at, _, ws) => borrowed(at, ws),
  "a link to a repository that has the commit": async (at, top, ws) => {
    const out = `${top}/out-${crypto.randomUUID()}`;
    await borrowed(out, ws);
    await Deno.symlink(out, at);
  },
};
/** Has the same names everywhere, so that whatever is read is something. */
async function fill(at: string): Promise<void> {
  for (const path of ["file", "b/file", "b/c/file", "c/file"]) {
    await write(`${at}/${path}`, "swapped\n");
  }
}
async function borrowed(at: string, ws: string): Promise<void> {
  await fill(at);
  await git(["init", "--quiet", "--template="], { cwd: at });
  await write(`${at}/.git/objects/info/alternates`, `${ws}/.git/objects\n`);
}

Deno.test("CommitCopy: nothing in the workspace decides what is looked at", async (t) => {
  await withFolder(async (top) => {
    let i = 0;
    for (const level of ["a", "a/b", "a/b/c", "a/b/c/file"]) {
      for (const [kind, put] of Object.entries(SWAPS)) {
        await t.step(`${kind} in the place of ${level}`, async () => {
          const ws = `${top}/${i++}/ws`;
          const head = await commitOf(ws, {
            "a/b/c/file": "one\n",
            "file": "wrong\n",
            "other/file": "wrong\n",
            "other/c/file": "wrong\n",
            "other/b/c/file": "wrong\n",
          });
          await Deno.remove(`${ws}/${level}`, { recursive: true });
          await put(`${ws}/${level}`, top, ws);
          // From the top, and from each folder down to the file.
          for (const folder of ["", "a", "a/b", "a/b/c"]) {
            const dir = folder ? `${ws}/${folder}` : ws;
            const copy = await CommitCopy.make(dir, head, {
              place: `${top}/place`,
            });
            const read = (path: string) =>
              Deno.readTextFile(path).then((text) => text.trim());
            const down = "a/b/c/file".slice(folder ? folder.length + 1 : 0);
            const up = folder ? folder.replace(/[^/]+/g, "..") + "/" : "";
            const said = [
              await read(`${copy.dir}/${down}`),
              // As settings name it: from there, over the top, and in full.
              await read(await copy.at(`${dir}/${down}`)),
              await read(await copy.at(`${dir}/${up}a/b/c/file`)),
              await read(await copy.at(`${ws}/a/b/c/file`)),
            ];
            assertEquals(
              said,
              ["one", "one", "one", "one"],
              `from "${folder}"`,
            );
            await copy.remove();
          }
        });
      }
    }
  });
});

Deno.test("CommitCopy: a path into the workspace by another way is in the copy, and none leads out of it", () =>
  withFolder(async (top) => {
    const ws = `${top}/ws`;
    await write(`${ws}/a/file`, "one\n");
    await write(`${top}/plan.md`, "plan\n");
    await Deno.symlink(`${top}/plan.md`, `${ws}/a/out`);
    await Deno.symlink("file", `${ws}/a/in`);
    const head = await repositoryIn(ws);
    await write(`${ws}/a/file`, "two\n");
    await Deno.symlink("ws", `${top}/way`);
    await Deno.symlink("ws/a/file", `${top}/one`);
    for (const dir of [`${ws}/a`, `${top}/way/a`]) {
      const copy = await CommitCopy.make(dir, head, { place: `${top}/place` });
      const paths = [
        ...["/file", "/in"].map((path) => dir + path),
        ...[`${ws}/a/file`, `${top}/way/a/file`, `${top}/one`],
      ];
      for (const path of paths) {
        const at = await copy.at(path);
        assert(at.startsWith(`${copy.top}/a/`), `${path} is read at ${at}`);
        assertEquals(await Deno.readTextFile(at), "one\n", path);
      }
      assertEquals(await copy.at(`${top}/plan.md`), `${top}/plan.md`);
      await assertRejects(
        () => copy.at(`${dir}/out`),
        Error,
        "leads out of it",
      );
    }
  }));

Deno.test("CommitCopy: a worktree inside the repository, and a linked workspace, are found", () =>
  withFolder(async (top) => {
    const ws = `${top}/ws`;
    const place = `${top}/place`;
    const head = await commitOf(ws, { "a/file": "one\n" });
    await run(ws, "worktree", "add", "--quiet", `${ws}/.trees/x`, "-b", "x");
    const inTree = await CommitCopy.make(`${ws}/.trees/x/a`, head, { place });
    assertEquals(names(inTree.dir), ["file"]);
    // A repository around it that does not have the commit is not the one.
    await repositoryIn(`${top}/around`);
    await Deno.symlink(ws, `${top}/around/now`);
    const linked = await CommitCopy.make(`${top}/around/now/a`, head, {
      place,
    });
    assertEquals(names(linked.dir), ["file"]);
  }));

for (const danger of DANGERS) {
  Deno.test(`CommitCopy: runs no program that a setting names: ${danger.name}`, () =>
    withFolder(async (top) => {
      const ws = `${top}/ws`;
      const head = await repositoryIn(ws);
      const { program, sprung } = await trap(top);
      await danger.set(`${ws}/.git`, program);
      const copy = await CommitCopy.make(ws, head, { place: `${top}/place` });
      // What a check runs can write in the copy's git folder as well.
      await danger.set(`${copy.dir}/.git`, program);
      await copy.requireUnchanged();
      await editQuietly(`${copy.dir}/tracked.txt`);
      await assertRejects(() => copy.requireUnchanged());
      assertEquals(await sprung(), false);
      for (const dir of [ws, copy.dir]) {
        if (dir === ws) await editQuietly(`${ws}/tracked.txt`);
        await springs(dir, danger);
        assert(await sprung(), "plain git did not run it: this proves nothing");
      }
    }));
}

Deno.test("CommitCopy: a submodule is empty, and counts once setup brings it", () =>
  withFolder(async (top) => {
    const ws = `${top}/ws`;
    const inner = await repositoryIn(`${ws}/sub`);
    const head = await repositoryIn(ws);
    const copy = await CommitCopy.make(ws, head, { place: `${top}/place` });
    assertEquals(names(`${copy.dir}/sub`), []);
    await copy.requireUnchanged();
    await git(["clone", "--quiet", `${ws}/sub`, `${copy.dir}/sub`], {
      cwd: top,
    });
    assertEquals(await run(`${copy.dir}/sub`, "rev-parse", "HEAD"), inner);
    await copy.requireUnchanged();
    await write(`${copy.dir}/sub/tracked.txt`, "two\n");
    const refused = () =>
      assertRejects(() => copy.requireUnchanged(), Error, '"sub"');
    await refused();
    // At another commit, where git calls nothing in it changed.
    await run(`${copy.dir}/sub`, "commit", "--quiet", "-am", "two");
    assertEquals(await run(`${copy.dir}/sub`, "status", "--porcelain"), "");
    await refused();
    await run(`${copy.dir}/sub`, "checkout", "--quiet", "--detach", inner);
    await copy.requireUnchanged();
    // Files that no commit vouches for.
    await Deno.remove(`${copy.dir}/sub/.git`, { recursive: true });
    await refused();
  }));

Deno.test("CommitCopy: a folder of the repository is that folder of the copy", () =>
  withFolder(async (top) => {
    const ws = `${top}/ws`;
    const head = await commitOf(ws, { "app/a": "" });
    const place = `${top}/place`;
    const copy = await CommitCopy.make(`${ws}/app`, head, { place });
    assertEquals(names(copy.dir), ["a"]);
    assertEquals(copy.dir, `${copy.top}/app`);
    assertEquals(
      await copy.at(`${ws}/app/../tracked.txt`),
      `${copy.top}/tracked.txt`,
    );
    assertEquals(
      await copy.at(`${ws}/app/../../plan.md`),
      `${ws}/app/../../plan.md`,
    );
    await copy.remove();
    await Deno.mkdir(`${ws}/mine`);
    await assertRejects(
      () => CommitCopy.make(`${ws}/mine`, head, { place }),
      Error,
      'no folder "mine"',
    );
    for (const digest of [head.slice(0, 9), "0".repeat(40), "main", "-x"]) {
      await assertRejects(
        () => CommitCopy.make(ws, digest, { place }),
        Error,
        "does not have the commit",
      );
    }
    assertEquals(names(place), []);
  }));

Deno.test("CommitCopy: removes what is read-only, and what a killed check left", () =>
  withFolder(async (top) => {
    const ws = `${top}/ws`;
    const place = `${top}/place`;
    const head = await repositoryIn(ws);
    const old = `copy-${crypto.randomUUID()}`;
    for (const name of [old, "copy-mine", `copy-${crypto.randomUUID()}`]) {
      await Deno.mkdir(`${place}/${name}`);
      if (name !== old) continue;
      const then = Date.now() / 1000 - 49 * 60 * 60;
      await Deno.utime(`${place}/${name}`, then, then);
    }
    const copy = await CommitCopy.make(ws, head, { place });
    // The two others, and the new one with its lock.
    assertEquals([names(place).length, names(place).includes(old)], [4, false]);
    await write(`${copy.dir}/cache/a`, "");
    await Deno.chmod(`${copy.dir}/cache`, 0o500);
    await copy.remove();
    assertEquals(names(place).length, 2);
  }));

/** Dates a copy, and its lock if it has one, so many hours back. */
async function age(copy: string, hours: number): Promise<void> {
  const then = Date.now() / 1000 - hours * 60 * 60;
  for (const path of [copy, `${copy}.lock`]) {
    await Deno.utime(path, then, then).catch(() => {});
  }
}

Deno.test("removeLeft: a copy that another process checks stays, however old, until that process ends", () =>
  withFolder(async (top) => {
    const [ws, place] = [`${top}/ws`, `${top}/place`];
    const head = await repositoryIn(ws);
    await using other = new Deno.Command("deno", {
      args: [
        ...["run", "--quiet", "--allow-read", "--allow-write", "--allow-env"],
        ...["--allow-run=git", "--allow-sys=hostname,uid"],
        new URL("../testing/hold_copy.ts", import.meta.url).pathname,
        ...[ws, head, place],
      ],
      stdout: "piped",
    }).spawn();
    const lines = other.stdout.pipeThrough(new TextDecoderStream()).getReader();
    const { value } = await lines.read();
    const dir = value!.trim();
    const held = dir.slice(0, dir.lastIndexOf("/"));
    await age(held, 72);
    await removeLeft(place);
    assertEquals(await Deno.readTextFile(`${dir}/tracked.txt`), "one\n");
    // A whole check beside it, with its own clean-up, takes nothing either.
    await (await CommitCopy.make(ws, head, { place })).remove();
    assertEquals(names(place).length, 2);

    other.kill("SIGKILL");
    await other.status;
    await lines.cancel();
    await removeLeft(place);
    assertEquals(names(place), []);
  }));

Deno.test("removeLeft: what is recent or not the kit's own stays, and a check holds its lock to its end", () =>
  withFolder(async (top) => {
    const place = `${top}/place`;
    const id = () => `copy-${crypto.randomUUID()}`;
    const [recent, killed, file, link, loose] = [id(), id(), id(), id(), id()];
    const others = ["copy-mine", `x${id()}`, `git-${crypto.randomUUID()}`];
    for (const name of [recent, killed, ...others]) {
      await write(`${place}/${name}/files/a`, "");
      await write(`${place}/${name}.lock`, "");
      await age(`${place}/${name}`, name === recent ? 47 : 49);
    }
    // Without a lock, only a folder can be a copy of an older version.
    await write(`${place}/${file}`, "");
    await age(`${place}/${file}`, 49);
    await Deno.symlink(`${top}/place/copy-mine`, `${place}/${link}`);
    // A check that was killed before its folder was there.
    await write(`${place}/${loose}.lock`, "");
    await age(`${place}/${loose}`, 49);
    await removeLeft(place);
    const stay = [recent, ...others].flatMap((name) => [name, `${name}.lock`]);
    assertEquals(names(place), [...stay, file, link].sort());

    const ws = `${top}/ws`;
    const mine = `${top}/mine`;
    await Deno.mkdir(mine);
    const copy = await CommitCopy.make(ws, await repositoryIn(ws), {
      place: mine,
    });
    const [, lockFile] = names(mine);
    using lock = await Deno.open(`${mine}/${lockFile}`, { write: true });
    assertEquals(await lock.tryLock(true), false);
    await copy.remove();
    assertEquals(names(mine), []);
    assertEquals(await lock.tryLock(true), true);
  }));
