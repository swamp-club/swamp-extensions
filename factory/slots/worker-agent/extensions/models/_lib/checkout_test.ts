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
import { withFolder } from "../../../../../_shared/testing/outside_temporary.ts";
import { dirname } from "@std/path";
import { Attempts } from "./attempts.ts";
import { Checkout, requireNotTemporary } from "./checkout.ts";
import { git } from "./git.ts";

type Files = Record<string, string | null | { link: string } | { run: string }>;

/** Writes files, links and programs, or takes them away. */
async function put(dir: string, files: Files): Promise<void> {
  for (const [path, what] of Object.entries(files)) {
    const at = `${dir}/${path}`;
    await Deno.remove(at, { recursive: true }).catch(() => {});
    if (what === null) continue;
    await Deno.mkdir(at.replace(/\/[^/]*$/, ""), { recursive: true });
    if (typeof what === "string") await Deno.writeTextFile(at, what);
    else if ("link" in what) await Deno.symlink(what.link, at);
    else await Deno.writeTextFile(at, what.run, { mode: 0o755 });
  }
}

async function snapshotOf(dir: string): Promise<Record<string, string>> {
  const found: Record<string, string> = {};
  const walk = async (folder: string) => {
    for await (const entry of Deno.readDir(`${dir}${folder}`)) {
      const path = `${folder}/${entry.name}`;
      if (path === "/.git") continue;
      if (entry.isDirectory) await walk(path);
      else if (entry.isSymlink) {
        found[path] = `-> ${await Deno.readLink(dir + path)}`;
      } else {
        const { mode } = await Deno.stat(dir + path);
        found[path] = `${(mode ?? 0) & 0o100 ? "x" : "-"} ${await Deno
          .readTextFile(dir + path)}`;
      }
    }
  };
  await walk("");
  return found;
}

const FIRST: Files = {
  "a.txt": "a\n",
  "b.txt": "b\n",
  "gone/deep/c.txt": "c\n",
  "run.sh": "#!/bin/sh\n",
  "folder/one": "1\n",
  "link": { link: "a.txt" },
  "setup/install.sh": "#!/bin/sh\n",
};
/** Every kind of change there is. */
const SECOND: Files = {
  "a.txt": "A\n",
  "gone": null,
  "run.sh": { run: "#!/bin/sh\n" },
  "folder": "now a file\n",
  "b.txt": null,
  "b.txt/now/a-folder": "2\n",
  "link": { link: "run.sh" },
  "new/ü name.txt": "new\n",
};

interface Setting {
  readonly dir: string;
  readonly checkout: Checkout;
  readonly base: string;
  readonly attempts: Attempts;
  /** Commits what an agent makes of a fresh clone. */
  agent(files: Files, scope?: string[], by?: Checkout): Promise<string>;
}

async function withCheckout(
  test: (setting: Setting) => Promise<void>,
): Promise<void> {
  const top = await Deno.realPath(
    await Deno.makeTempDir({ prefix: "worker-checkout-" }),
  );
  try {
    const dir = `${top}/acme-1`;
    await Deno.mkdir(dir);
    const run = (...args: string[]) => git(args, { cwd: dir });
    await run("init", "--quiet", "--initial-branch=main");
    await put(dir, FIRST);
    await Deno.writeTextFile(`${dir}/.gitignore`, "ignored\n");
    await run("add", ".");
    await run(
      ...["-c", "user.name=t", "-c", "user.email=t@invalid"],
      ...["commit", "--quiet", "-m", "one"],
    );
    const checkout = await open(dir);
    const base = await checkout.head();
    const attempts = new Attempts(dir, "acme-1-worker");
    await test({
      dir,
      checkout,
      base,
      attempts,
      agent: async (files, scope = ["**"], by = checkout) => {
        const folder = await attempts.start(1);
        try {
          const from = await by.head();
          await by.repository.clone(from, folder.work);
          await put(folder.work, files);
          const tree = await by.snapshot(folder.work, folder.index, from);
          await by.requireAllowed(from, tree, scope);
          return await by.commit(tree, from, "work\n", "acme-1-worker");
        } finally {
          await folder.end({ keep: false });
        }
      },
    });
  } finally {
    await Deno.remove(top, { recursive: true });
  }
}

/** Not in the user's cache, which another test file moves meanwhile. */
const open = (dir: string) => Checkout.open(dir, dirname(dir));

const staging = async (dir: string) => {
  const folder = `${dir}-staging-${crypto.randomUUID()}`;
  await Deno.mkdir(folder);
  return folder;
};

Deno.test("moveTo: the checkout becomes exactly the commit, on its branch", () =>
  withCheckout(async ({ dir, checkout, base, agent }) => {
    const commit = await agent(SECOND);
    assertEquals(await checkout.head(), base);
    await checkout.moveTo(base, commit, await staging(dir));
    assertEquals(await checkout.head(), commit);
    await checkout.requireClean();
    const branch = await git(["symbolic-ref", "HEAD"], { cwd: dir });
    assertEquals(branch.out, "refs/heads/main\n");

    const other = `${dir}-other`;
    await checkout.repository.clone(commit, other);
    assertEquals(await snapshotOf(dir), await snapshotOf(other));
    await assertRejects(() => Deno.lstat(`${dir}/gone`), Deno.errors.NotFound);
    // Again changes nothing.
    await checkout.moveTo(base, commit, await staging(dir));
  }));

Deno.test("moveTo: goes on from wherever it was cut off, unless somebody made an edit", () =>
  withCheckout(async ({ dir, checkout, base, agent }) => {
    const commit = await agent(SECOND);
    const steps = Object.keys(SECOND);
    const edits: Files[] = [
      { "a.txt": "mine\n" },
      { "mine.txt": "mine\n" },
      { "setup/install.sh": "mine\n" },
      { "new/ü name.txt": "mine\n" },
      { "link": { link: "setup" } },
    ];
    for (let done = 0; done <= steps.length; done++) {
      const each = `${dir}-${done}`;
      await checkout.repository.clone(base, each);
      const cut = await open(each);
      await git(["fetch", "--quiet", dir, commit], { cwd: each });
      for (const path of steps.slice(0, done)) {
        await put(each, { [path]: SECOND[path] });
      }
      const edit = edits[done % edits.length];
      const [path] = Object.keys(edit);
      const before = await snapshotOf(each);
      const was = await Deno.lstat(`${each}/${path}`).then(
        (found) => found.isSymlink ? Deno.readLinkSync(`${each}/${path}`) : "",
        () => null,
      );
      await Deno.rename(`${each}/${path}`, `${each}-aside`).catch(() => {});
      await put(each, edit);
      const edited = await snapshotOf(each);
      const error = await assertRejects(
        async () => cut.moveTo(base, commit, await staging(each)),
        Error,
        "Somebody changed the workspace",
      );
      assert(error.message.includes(path), error.message);
      assertEquals(await snapshotOf(each), edited);
      assertEquals(await cut.head(), base);

      await Deno.remove(`${each}/${path}`);
      if (was !== null) await Deno.rename(`${each}-aside`, `${each}/${path}`);
      await Deno.remove(`${each}/new`).catch(() => {});
      assertEquals(await snapshotOf(each), before);
      await cut.moveTo(base, commit, await staging(each));
      assertEquals(await cut.head(), commit);
      await cut.requireClean();
    }
  }));

Deno.test("moveTo: refuses a workspace that somebody moved, and an ignored file in the way", () =>
  withCheckout(async ({ dir, checkout, base, agent }) => {
    const commit = await agent({ "folder": "a file\n" });
    await Deno.writeTextFile(`${dir}/folder/ignored`, "theirs\n");
    await assertRejects(
      async () => checkout.moveTo(base, commit, await staging(dir)),
      Error,
      '"folder/ignored"',
    );
    assertEquals(await Deno.readTextFile(`${dir}/folder/ignored`), "theirs\n");
    await Deno.remove(`${dir}/folder/ignored`);

    const other = await agent({ "a.txt": "other\n" });
    await checkout.moveTo(base, other, await staging(dir));
    await assertRejects(
      async () => checkout.moveTo(base, commit, await staging(dir)),
      Error,
      "somebody moved it",
    );
  }));

Deno.test("requireAllowed: refuses what an agent may not change", () =>
  withCheckout(async ({ agent, dir }) => {
    const refused = async (files: Files, message: string, scope?: string[]) => {
      await assertRejects(() => agent(files, scope), Error, message);
    };
    await refused({}, "changed nothing");
    await refused(
      { "a.txt": "A\n", "b.txt": "B\n" },
      'outside its scope: "b.txt"',
      ["a.txt"],
    );
    await refused({ "b.txt": null }, "outside its scope", ["a.txt"]);
    await refused({ "x": { link: "/etc/passwd" } }, "leads out");
    await refused({ "x": { link: "../../other" } }, "leads out");
    await refused({ "x": { link: ".git/config" } }, "leads out");
    await refused(
      { "d": { link: "folder" }, "x": { link: "d/../../y" } },
      "leads out",
    );
    await refused(
      { "x": { link: "y" }, "y": { link: "x" } },
      "leads out",
    );
    await refused({ "a\nb": "" }, "control characters");
    // Where the disk ignores case, git sees no change at all.
    const ignoresCase = await Deno.stat(`${dir}/A.txt`).then(
      () => true,
      () => false,
    );
    await refused(
      { "a.txt": null, "A.txt": "a\n" },
      ignoresCase ? "It changed nothing" : "differ only in case",
    );
    await agent({ "x": { link: "folder/../a.txt" } });
  }));

Deno.test("requireAllowed: refuses a repository in the repository", () =>
  withCheckout(async ({ checkout, attempts, base }) => {
    for (const nested of ["inner", "folder"]) {
      const folder = await attempts.start(1);
      await checkout.repository.clone(base, folder.work);
      const inner = `${folder.work}/${nested}`;
      await Deno.mkdir(inner, { recursive: true });
      const run = (...args: string[]) => git(args, { cwd: inner });
      await run("init", "--quiet");
      await Deno.writeTextFile(`${inner}/file`, "");
      await run("add", ".");
      await run(
        ...["-c", "user.name=t", "-c", "user.email=t@invalid"],
        ...["commit", "--quiet", "-m", "inner"],
      );
      const taken = checkout.snapshot(folder.work, folder.index, base);
      if (nested === "inner") {
        await assertRejects(() => taken, Error, "another git repository");
      } else {
        const tree = await taken;
        // Of a folder that was there, its files count and its .git does not.
        const changes = await checkout.requireAllowed(base, tree, ["**"]);
        assertEquals(changes.map(({ path }) => path), ["folder/file"]);
      }
      await folder.end({ keep: false });
    }
  }));

Deno.test("requireInputs: refuses setup when an agent changed what it reads", () =>
  withCheckout(async ({ dir, checkout, base, agent }) => {
    const inputs = ["setup/", "a.txt", "absent.json"];
    assertEquals(await checkout.base("acme-1"), base);
    await checkout.requireInputs(base, base, inputs);
    const cases: [Files, string][] = [
      [{ "setup/install.sh": "evil\n" }, '"setup"'],
      [{ "setup/more.sh": "evil\n" }, '"setup"'],
      [{ "a.txt": { link: "b.txt" } }, '"a.txt"'],
      [{ "absent.json": "{}\n" }, '"absent.json"'],
    ];
    for (const [files, message] of cases) {
      const commit = await agent(files);
      await assertRejects(
        () => checkout.requireInputs(base, commit, inputs),
        Error,
        message,
      );
    }
    await assertRejects(
      () => checkout.requireInputs(base, base, ["link"]),
      Error,
      "goes through the link",
    );
    await assertRejects(
      () => checkout.requireInputs(base, base, ["setup"]),
      Error,
      'only a folder ends with "/"',
    );
    const fine = await agent({ "b.txt": "B\n" });
    await checkout.requireInputs(base, fine, inputs);
    // The base stays the first one, whatever is committed after it.
    await checkout.moveTo(base, fine, await staging(dir));
    assertEquals(await checkout.base("acme-1"), base);
  }));

Deno.test("keep: the commit and what is known about it, together and once", () =>
  withCheckout(async ({ checkout, agent }) => {
    const commit = await agent({ "a.txt": "A\n" });
    assertEquals(await checkout.kept("plan-r1-x"), undefined);
    await checkout.keep("plan-r1-x", commit, { costUsd: 1 });
    assertEquals(await checkout.kept("plan-r1-x"), {
      commit,
      about: { costUsd: 1 },
    });
    await assertRejects(() => checkout.keep("plan-r1-x", commit, {}));
  }));

Deno.test("git: no hook, filter or setting of the repository runs", () =>
  withCheckout(async ({ dir, base, agent }) => {
    const program = `${dir}-ran.sh`;
    await Deno.writeTextFile(
      program,
      `#!/bin/sh\necho ran >>${dir}-ran\ncat\n`,
      {
        mode: 0o755,
      },
    );
    for (
      const hook of [
        "reference-transaction",
        "post-checkout",
        "post-index-change",
      ]
    ) {
      await Deno.mkdir(`${dir}/.git/hooks`, { recursive: true });
      await Deno.copyFile(program, `${dir}/.git/hooks/${hook}`);
    }
    for (const way of ["clean", "smudge"]) {
      await git(["config", `filter.big.${way}`, program], { cwd: dir });
    }
    const checkout = await open(dir);
    const commit = await agent(
      {
        ".gitattributes": "* filter=big\n",
        "a.txt": "A\n",
      },
      ["**"],
      checkout,
    );
    await checkout.moveTo(base, commit, await staging(dir));
    await assertRejects(() => Deno.stat(`${dir}-ran`), Deno.errors.NotFound);
  }));

Deno.test("Checkout: works in a linked worktree, and only on a repository's top folder", () =>
  withCheckout(async ({ dir, checkout, base, agent }) => {
    const linked = `${dir}-linked`;
    await git(["worktree", "add", "--quiet", linked, "-b", "side"], {
      cwd: dir,
    });
    const commit = await agent(SECOND);
    const side = await open(linked);
    await side.moveTo(base, commit, await staging(dir));
    assertEquals([await side.head(), await checkout.head()], [commit, base]);
    await side.requireClean();
    await checkout.requireClean();
    await assertRejects(
      () => open(`${dir}/setup`),
      Error,
      "not the top folder",
    );
  }));

Deno.test("requireNotTemporary: refuses a folder that every sandbox leaves open", async () => {
  const dir = await Deno.makeTempDir();
  try {
    await assertRejects(() => requireNotTemporary(dir), Error, "temporary");
    await withFolder(requireNotTemporary);
  } finally {
    await Deno.remove(dir);
  }
});

Deno.test("Attempts: at most one is left, and never one in use or another's", () =>
  withCheckout(async ({ dir }) => {
    const mine = new Attempts(dir, "acme-1-worker");
    const theirs = new Attempts(dir, "acme-1-other");
    const names = async () => {
      const found: string[] = [];
      for await (const { name } of Deno.readDir(mine.dir)) found.push(name);
      return found.filter((name) => name.endsWith(".lock")).length;
    };
    const other = await theirs.start(1);
    await other.end({ keep: true });
    const first = await mine.start(1);
    await Deno.mkdir(first.work);
    await mine.tidy();
    await Deno.stat(first.work);
    await first.end({ keep: true });
    assertEquals(await names(), 2);
    await mine.tidy();
    assertEquals(await names(), 1);
    await assertRejects(() => Deno.stat(first.work), Deno.errors.NotFound);
    await theirs.tidy();
    await assertRejects(() => Deno.stat(mine.dir), Deno.errors.NotFound);
  }));

Deno.test("clone: shares no file with the checkout, so nobody can write through one", () =>
  withCheckout(async ({ dir, checkout, base }) => {
    const other = `${dir}-other`;
    await checkout.repository.clone(base, other);
    const linked = async (folder: string): Promise<string[]> => {
      const found: string[] = [];
      for await (const { name, isDirectory } of Deno.readDir(folder)) {
        const path = `${folder}/${name}`;
        if (isDirectory) found.push(...await linked(path));
        else if ((await Deno.lstat(path)).nlink !== 1) found.push(path);
      }
      return found;
    };
    assertEquals([await linked(dir), await linked(other)], [[], []]);
  }));

Deno.test("requireAllowed: refuses a name that differs only in case from one that is there", () =>
  withCheckout(async ({ checkout, base }) => {
    // Made in git alone, since this disk may not hold both.
    const { repository } = checkout;
    const blob = (await repository.run(["hash-object", "-w", "--stdin"], {
      input: "x\n",
    })).trim();
    const index = `${checkout.dir}-index`;
    await repository.run(["read-tree", base], { index });
    await repository.run(
      ["update-index", "--add", "--cacheinfo", `100644,${blob},A.txt`],
      { index },
    );
    const tree = (await repository.run(["write-tree"], { index })).trim();
    await assertRejects(
      () => checkout.requireAllowed(base, tree, ["**"]),
      Error,
      "differ only in case",
    );
  }));

Deno.test("started: gives the last number, and refuses what is none", () =>
  withFolder(async (dir) => {
    await git(["init", "-q"], { cwd: dir });
    const checkout = await open(dir);
    assertEquals(await checkout.started("a"), 0);
    await checkout.start("a", 1);
    await checkout.start("a", 2);
    assertEquals(await checkout.started("a"), 2);
    await checkout.start("a", NaN);
    await assertRejects(
      () => checkout.started("a"),
      Error,
      "does not hold a number",
    );
  }));
