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

/** Every git call a worker makes for an attempt, with what the agent left. */
async function attempt(
  top: string,
  leave: (work: string) => Promise<void>,
): Promise<string[]> {
  const checkout = await Checkout.open(`${top}/ws`, top);
  const [work, index] = [`${top}/work`, `${top}/index`];
  await checkout.requireClean();
  const head = await checkout.base("item");
  await checkout.repository.clone(head, work);
  await checkout.start("one", 1);
  await leave(work);
  const tree = await checkout.snapshot(work, index, head);
  const changes = await checkout.requireAllowed(head, tree, ["**"]);
  const commit = await checkout.commit(tree, head, "work\n", "worker");
  await checkout.keep("one", commit, {});
  await Deno.mkdir(`${top}/staging`);
  await checkout.moveTo(head, commit, `${top}/staging`);
  assertEquals((await checkout.kept("one"))?.commit, commit);
  assertEquals(await checkout.head(), commit);
  return changes.map(({ path }) => path);
}

for (const danger of DANGERS) {
  Deno.test(`Checkout: runs no program that a setting names: ${danger.name}`, () =>
    withFolder(async (dir) => {
      const { program, sprung } = await trap(dir);
      const edit = (work: string) =>
        Deno.writeTextFile(`${work}/tracked.txt`, "two\n");
      const proven = async (files: string) => {
        assertEquals(await sprung(), false);
        await editQuietly(`${files}/tracked.txt`);
        await springs(files, danger);
        assert(
          await sprung(),
          "plain git did not run it, so this proves nothing",
        );
      };

      const own = `${dir}/own`;
      await repositoryIn(`${own}/ws`);
      await danger.set(`${own}/ws/.git`, program);
      assertEquals(await attempt(own, edit), ["tracked.txt"]);
      await proven(`${own}/ws`);

      for (const by of [".git", "plain"]) {
        const top = `${dir}/submodule${by}`;
        await repositoryIn(`${top}/ws/sub`);
        await repositoryIn(`${top}/ws`);
        const changes = await attempt(top, async (work) => {
          await edit(work);
          await Deno.remove(`${work}/sub`);
          await new Deno.Command("cp", {
            args: ["-R", `${top}/ws/sub`, `${work}/sub`],
          }).output();
          if (by === "plain") {
            await Deno.rename(`${work}/sub/.git`, `${top}/plain`);
            await Deno.writeTextFile(
              `${work}/sub/.git`,
              `gitdir: ${top}/plain\n`,
            );
          }
          const gitDir = by === "plain" ? `${top}/plain` : `${work}/sub/.git`;
          await danger.set(gitDir, program);
          await editQuietly(`${work}/sub/tracked.txt`);
        });
        // Of a submodule only its commit counts, and that is the same.
        assertEquals(changes, ["tracked.txt"]);
        await Deno.writeTextFile(`${top}/work/sub/tracked.txt`, "one\n");
        await proven(`${top}/work/sub`);
      }

      const nested = `${dir}/nested`;
      await repositoryIn(`${nested}/ws`);
      await assertRejects(
        () =>
          attempt(nested, async (work) => {
            await repositoryIn(`${work}/new`);
            await danger.set(`${work}/new/.git`, program);
            await editQuietly(`${work}/new/tracked.txt`);
          }),
        Error,
        "another git repository",
      );
      await Deno.writeTextFile(`${nested}/work/new/tracked.txt`, "one\n");
      await proven(`${nested}/work/new`);
    }));
}

Deno.test("moveTo: moves a HEAD that names no branch, and nobody else's lock", () =>
  withFolder(async (top) => {
    const head = await repositoryIn(`${top}/ws`);
    const plain = async (...args: string[]) =>
      (await git(args, { cwd: `${top}/ws` })).out.trim();
    await plain("checkout", "--quiet", "--detach");
    await attempt(
      top,
      (work) => Deno.writeTextFile(`${work}/tracked.txt`, "two\n"),
    );
    const now = await plain("rev-parse", "HEAD");
    assertEquals(
      await plain("rev-parse", "HEAD~1", "main"),
      `${head}\n${head}`,
    );
    assertEquals(await plain("status", "--porcelain"), "");
    assertEquals(
      await plain("reflog", "-1", "--format=%H %gs"),
      `${now} factory: work`,
    );
    assertEquals(await plain("rev-parse", "HEAD@{1}"), head);
    const { repository } = await Checkout.open(`${top}/ws`, top);
    await Deno.writeTextFile(`${top}/ws/.git/HEAD.lock`, "theirs");
    await assertRejects(() => repository.moveHead(now, head));
    assertEquals(
      await Deno.readTextFile(`${top}/ws/.git/HEAD.lock`),
      "theirs",
    );
    assertEquals(await plain("rev-parse", "HEAD"), now);
    await Deno.remove(`${top}/ws/.git/HEAD.lock`);
    // Somebody moved it: it stays there, and nothing is left locked.
    await assertRejects(() => repository.moveHead(head, now), Error, now);
    assertEquals(await plain("rev-parse", "HEAD"), now);
    await repository.moveHead(now, head);
    assertEquals(await plain("rev-parse", "HEAD"), head);
  }));

Deno.test("clone: has the branch and the tags, and only them", () =>
  withFolder(async (top) => {
    const head = await repositoryIn(`${top}/ws`);
    const refs = async (cwd: string) =>
      (await git(["for-each-ref", "--format=%(refname)"], { cwd })).out;
    for (const ref of ["refs/tags/v1", "refs/heads/other", "refs/factory/x"]) {
      await git(["update-ref", ref, head], { cwd: `${top}/ws` });
    }
    const { repository } = await Checkout.open(`${top}/ws`, top);
    await repository.clone(head, `${top}/work`);
    assertEquals(await refs(`${top}/work`), "refs/heads/main\nrefs/tags/v1\n");
  }));
