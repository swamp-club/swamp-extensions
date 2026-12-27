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
import fc from "fast-check";
import {
  repositoryIn,
  trap,
} from "../../../../../_shared/testing/git_dangers.ts";
import { Checkout } from "./checkout.ts";
import { git } from "./git.ts";

async function withFolder(test: (dir: string) => Promise<void>): Promise<void> {
  const dir = await Deno.realPath(await Deno.makeTempDir());
  try {
    await test(dir);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

// A path is one of a few, so that files, folders and links meet at the same.
const NAMES = ["a", "A", "b", "ü", "sp ace", "ignored", "-x", "tab\there"];
const path = fc.array(fc.constantFrom(...NAMES), {
  minLength: 1,
  maxLength: 3,
}).map((names) => names.join("/"));
const thing = fc.oneof(
  {
    weight: 5,
    arbitrary: fc.record({
      text: fc.constantFrom("", "one\n", "two\n", "a\r\nb\r\n", "\0binary"),
      run: fc.boolean(),
    }),
  },
  { weight: 2, arbitrary: fc.record({ link: path }) },
  { weight: 1, arbitrary: fc.constant("folder" as const) },
);
type Thing = typeof thing extends fc.Arbitrary<infer T> ? T : never;
const tree = fc.array(fc.tuple(path, thing), { maxLength: 8 });
const step = fc.oneof(
  fc.tuple(fc.constant("put" as const), path, thing),
  fc.tuple(fc.constant("remove" as const), path),
  fc.tuple(fc.constant("move" as const), path, path),
  fc.tuple(fc.constant("mode" as const), path),
);
type Step = typeof step extends fc.Arbitrary<infer T> ? T : never;

/** Whether everything above a path is a real folder, or can become one. */
async function reaches(dir: string, path: string): Promise<boolean> {
  const names = path.split("/").slice(0, -1);
  for (let i = 1; i <= names.length; i++) {
    const at = await Deno.lstat(`${dir}/${names.slice(0, i).join("/")}`)
      .catch(() => undefined);
    if (at && !at.isDirectory) return false;
  }
  return true;
}

async function put(dir: string, path: string, what: Thing): Promise<void> {
  const at = `${dir}/${path}`;
  if (!await reaches(dir, path)) return;
  await Deno.remove(at, { recursive: true }).catch(() => {});
  await Deno.mkdir(at.replace(/\/[^/]*$/, ""), { recursive: true });
  if (what === "folder") await Deno.mkdir(at);
  else if ("link" in what) await Deno.symlink(what.link, at);
  else {
    await Deno.writeTextFile(at, what.text);
    await Deno.chmod(at, what.run ? 0o755 : 0o644);
  }
}

async function take(dir: string, one: Step): Promise<void> {
  const at = `${dir}/${one[1]}`;
  if (one[0] === "put") return await put(dir, one[1], one[2]);
  if (!await reaches(dir, one[1])) return;
  const found = await Deno.lstat(at).catch(() => undefined);
  if (!found) return;
  if (one[0] === "remove") await Deno.remove(at, { recursive: true });
  else if (one[0] === "mode") {
    if (found.isFile) await Deno.chmod(at, (found.mode ?? 0) ^ 0o111);
  } else if (await reaches(dir, one[2])) {
    // Onto another name of the same file too, where the disk ignores case.
    const to = `${dir}/${one[2]}`;
    await Deno.mkdir(to.replace(/\/[^/]*$/, ""), { recursive: true });
    await Deno.rename(at, to).catch(() => {});
  }
}

const LOOP = "Too many levels of symbolic links";

for (const part of [1, 2, 3, 4]) {
  Deno.test(`snapshot: takes exactly what git add --all would (${part} of 4)`, () =>
    withFolder(async (top) => {
      const ws = `${top}/ws`;
      await repositoryIn(ws);
      const checkout = await Checkout.open(ws, top);
      const plain = (files: string, index: string, ...args: string[]) =>
        git(args, {
          cwd: files,
          env: {
            GIT_DIR: `${ws}/.git`,
            GIT_WORK_TREE: files,
            GIT_INDEX_FILE: index,
          },
        });
      let changed = 0;
      await fc.assert(
        fc.asyncProperty(
          tree,
          fc.array(step, { maxLength: 8 }),
          fc.constantFrom("", "* text=auto\n", "*a text eol=crlf\n"),
          async (before, steps, attributes) => {
            const work = await Deno.makeTempDir({ dir: top });
            const index = `${work}.index`;
            const added = async () => {
              const { stderr } = await new Deno.Command("git", {
                args: [
                  ...["-c", "core.autocrlf=false", "-c", "core.safecrlf=false"],
                  ...["add", "--all"],
                ],
                cwd: work,
                env: {
                  GIT_CONFIG_GLOBAL: "/dev/null",
                  GIT_CONFIG_NOSYSTEM: "1",
                  GIT_DIR: `${ws}/.git`,
                  GIT_WORK_TREE: work,
                  GIT_INDEX_FILE: index,
                },
              }).output();
              // Then git itself keeps files that are gone; see the next test.
              fc.pre(!new TextDecoder().decode(stderr).includes(LOOP));
              return (await plain(work, index, "write-tree")).out.trim();
            };
            await Deno.writeTextFile(`${work}/.gitignore`, "ignored\n");
            await Deno.writeTextFile(`${work}/.gitattributes`, attributes);
            for (const [path, what] of before) await put(work, path, what);
            const from = await added();
            for (const one of steps) await take(work, one);
            await plain(work, index, "read-tree", from);
            const expected = await added();
            const mine = await checkout.snapshot(work, `${index}.mine`, from);
            if (expected !== from) changed++;
            const list = async (tree: string) =>
              (await plain(work, index, "ls-tree", "-r", tree)).out;
            assertEquals(await list(mine), await list(expected));
            assertEquals(mine, expected);
          },
        ),
        { numRuns: 75 },
      );
      // Trees that nothing happened to would prove little.
      assert(changed > 25, `only ${changed} of them changed`);
    }));
}

Deno.test("snapshot: a folder that became a link to itself is gone, and refused", () =>
  withFolder(async (top) => {
    const ws = `${top}/ws`;
    await Deno.mkdir(`${ws}/A`, { recursive: true });
    await Deno.writeTextFile(`${ws}/A/file`, "");
    const head = await repositoryIn(ws);
    const checkout = await Checkout.open(ws, top);
    for (const [i, name] of ["A", "a"].entries()) {
      const work = `${top}/${i}`;
      await checkout.repository.clone(head, work);
      await Deno.remove(`${work}/A`, { recursive: true });
      await Deno.symlink(name, `${work}/${name}`);
      const tree = await checkout.snapshot(work, `${work}.index`, head);
      const changes = await checkout.changes(head, tree);
      assertEquals(
        changes.map(({ path, to }) => [path, to?.mode]).sort(),
        [["A/file", undefined], [name, "120000"]].sort(),
      );
      await assertRejects(() => checkout.requireAllowed(head, tree, ["**"]));
    }
  }));

Deno.test("snapshot: a folder or file whose name changed case is as git add --all has it", () =>
  withFolder(async (top) => {
    const write = async (path: string, text: string) => {
      await Deno.mkdir(path.replace(/\/[^/]*$/, ""), { recursive: true });
      await Deno.writeTextFile(path, text);
    };
    const rename =
      (from: string, to: string, also?: string) => async (dir: string) => {
        await Deno.rename(`${dir}/${from}`, `${dir}/${to}`);
        if (also) await write(`${dir}/${also}`, "new\n");
      };
    const cases: [
      name: string,
      tracked: string,
      change: (dir: string) => Promise<void>,
      /** What it changed, where the disk ignores case; nothing if refused. */
      changed?: string[],
    ][] = [
      // What fast-check found: seed -1015733889, after 41 trees.
      ["made anew under both names", "a/a", async (dir) => {
        await Deno.remove(`${dir}/a`, { recursive: true });
        await write(`${dir}/A/sp ace/a`, "new\n");
        await write(`${dir}/a/a`, "one\n");
      }, ["a/sp ace/a"]],
      ["a folder", "a/a", rename("a", "A")],
      ["a folder, and a new file", "a/a", rename("a", "A", "A/new"), ["a/new"]],
      ["a nested one", "x/a/f", rename("x/a", "x/A", "x/A/new"), ["x/a/new"]],
      ["the top one", "X/b/f", rename("X", "x", "x/c/new"), ["X/c/new"]],
      ["a file", "a", rename("a", "A")],
      ["a file, and its text", "a", rename("a", "A", "A"), ["a"]],
      ["only new files", "a/a", async (dir) => {
        await Deno.remove(`${dir}/a`, { recursive: true });
        await write(`${dir}/A/new`, "new\n");
      }],
    ];
    await Deno.writeTextFile(`${top}/case`, "");
    const ignoresCase = await Deno.stat(`${top}/CASE`)
      .then(() => true, () => false);
    for (const [i, [name, tracked, change, changed]] of cases.entries()) {
      const ws = `${top}/${i}`;
      await write(`${ws}/${tracked}`, "one\n");
      const head = await repositoryIn(ws);
      const checkout = await Checkout.open(ws, top);
      const work = `${top}/work${i}`;
      await checkout.repository.clone(head, work);
      await change(work);
      const tree = await checkout.snapshot(work, `${work}.index`, head);
      const plain = async (...args: string[]) =>
        (await git(args, {
          cwd: work,
          env: {
            GIT_DIR: `${ws}/.git`,
            GIT_WORK_TREE: work,
            GIT_INDEX_FILE: `${work}.git-index`,
          },
        })).out;
      await plain("read-tree", head);
      await plain("add", "--all");
      const theirs = (await plain("write-tree")).trim();
      assertEquals(
        await plain("ls-tree", "-r", tree),
        await plain("ls-tree", "-r", theirs),
        name,
      );
      if (!ignoresCase) continue;
      const allowed = checkout.requireAllowed(head, tree, ["**"]);
      if (!changed) await assertRejects(() => allowed);
      else assertEquals((await allowed).map(({ path }) => path), changed, name);
    }
  }));

Deno.test("snapshot: a submodule at another commit changes, and git runs nothing in it", () =>
  withFolder(async (top) => {
    const ws = `${top}/ws`;
    await repositoryIn(`${ws}/sub`);
    const head = await repositoryIn(ws);
    const checkout = await Checkout.open(ws, top);
    const work = `${top}/work`;
    await checkout.repository.clone(head, work);
    await Deno.remove(`${work}/sub`);
    await Deno.writeTextFile(`${work}/new`, "");
    await repositoryIn(`${work}/sub`);
    await git(
      [
        ...["-c", "user.name=t", "-c", "user.email=t@invalid", "commit"],
        ...["--quiet", "--allow-empty", "-m", "two"],
      ],
      { cwd: `${work}/sub` },
    );
    const { program, sprung } = await trap(top);
    await git(["config", "core.fsmonitor", program], { cwd: `${work}/sub` });
    await Deno.writeTextFile(`${work}/sub/tracked.txt`, "two\n");
    const tree = await checkout.snapshot(work, `${top}/index`, head);
    assertEquals(
      (await checkout.changes(head, tree)).map(({ path }) => path),
      ["new", "sub"],
    );
    assertEquals(await sprung(), false);
  }));
