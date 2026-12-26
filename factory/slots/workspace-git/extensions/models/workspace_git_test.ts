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
  assert,
  assertEquals,
  assertRejects,
  assertStringIncludes,
} from "@std/assert";
import { dirname } from "@std/path";
import { gitIn } from "../../../../_shared/testing/checker_conformance.ts";
import type { LedgerModel } from "../../../../_shared/testing/ledger_host.ts";
import {
  DANGERS,
  editQuietly,
  repositoryIn,
  springs,
  trap,
} from "../../../../_shared/testing/git_dangers.ts";
import {
  assertWorkspaceConformance,
  type WorkspaceCase,
  World,
} from "../../../../_shared/testing/workspace_conformance.ts";
import { ownFolder, temporaryAround } from "./_lib/factory_slot/own_folder.ts";
import {
  machineId,
  removeLeft,
  withFolder,
} from "./_lib/factory_slot/workspace.ts";
import { git, machine } from "./_lib/git.ts";
import { checkSettings } from "./_lib/settings.ts";
import { SEES_ALL } from "./_lib/view.ts";
import { model } from "./workspace_git.ts";

const test: WorkspaceCase = {
  model: model as unknown as LedgerModel,
  settings: (common) => common,
};
/** The same, with something in place of the folder that is the remote. */
const at = (remote: (path: string) => string): WorkspaceCase => ({
  ...test,
  settings: (common) => ({ ...common, remote: remote(common.remote) }),
});

/** Runs `run` while git gets these variables too, and no other process does. */
async function withEnv(
  env: Record<string, string>,
  run: () => Promise<void>,
): Promise<void> {
  const { variables } = machine;
  machine.variables = () => ({ ...variables(), ...env });
  try {
    await run();
  } finally {
    machine.variables = variables;
  }
}

Deno.test("workspace-git fills workspace@1", () =>
  assertWorkspaceConformance(test));

Deno.test("settings: addresses that git can use, without a credential", () => {
  const refusal = (settings: Record<string, string>) => {
    try {
      checkSettings({
        lease: "lease-wi-1",
        remote: "/srv/shop.git",
        base: "main",
        pushWhen: "true",
        ...settings,
      });
    } catch (error) {
      return (error as Error).message;
    }
  };
  for (
    const remote of [
      "https://git.example.com/team/shop.git",
      "http://127.0.0.1:3000/team/shop.git",
      "ssh://git@git.example.com:2222/team/shop.git",
      "git@git.example.com:team/shop.git",
      "file:///srv/shop.git",
      "/srv/shop.git",
    ]
  ) assertEquals(refusal({ remote }), undefined, remote);
  for (
    const remote of [
      "https://me:s3cret@git.example.com/shop.git",
      "https://s3cret@git.example.com/shop.git",
      "ssh://git:s3cret@git.example.com/shop.git",
      "https://git.example.com/shop.git?private_token=s3cret",
      "ext::sh -c s3cret",
      "ext::s3cret",
      "--upload-pack=s3cret",
      "git://git.example.com/s3cret.git",
      "../s3cret.git",
      "s3cret",
      "/srv/s3cret.git\nmore",
    ]
  ) {
    const said = refusal({ remote });
    assert(said, `${remote} must be refused`);
    assert(!said.includes("s3cret"), `It repeats what it refused: ${said}`);
  }
  for (
    const branch of [
      ...["-x", "a..b", "a b", "a~1", "a^", "a:b", "a?", "a*", "a[", "a\\b"],
      ...["/a", "a/", "a//b", ".a", "a/.b", "a.", "a.lock", "a.lock/b"],
      ...["@", "a@{1}", "HEAD", "refs/heads/a", "a\nb"],
    ]
  ) {
    for (const name of ["branch", "base"]) {
      assert(refusal({ [name]: branch }), `${name} "${branch}"`);
    }
  }
  for (const branch of ["acme-42", "factory/acme-42", "a.b", "a@b", "é"]) {
    assertEquals(refusal({ branch }), undefined, branch);
  }
  assert(refusal({ branch: "main" }), "The base cannot be the branch");
});

/** A git server that wants this user and password, over a folder. */
function serve(root: string, password: string) {
  return Deno.serve(
    { hostname: "127.0.0.1", port: 0, onListen() {} },
    async (request) => {
      if (request.headers.get("authorization") !== `Basic ${btoa(password)}`) {
        return new Response("no", {
          status: 401,
          headers: { "www-authenticate": 'Basic realm="git"' },
        });
      }
      const url = new URL(request.url);
      const child = new Deno.Command("git", {
        args: ["http-backend"],
        env: {
          GIT_PROJECT_ROOT: root,
          GIT_HTTP_EXPORT_ALL: "1",
          PATH_INFO: url.pathname,
          QUERY_STRING: url.search.slice(1),
          REQUEST_METHOD: request.method,
          CONTENT_TYPE: request.headers.get("content-type") ?? "",
          HTTP_CONTENT_ENCODING: request.headers.get("content-encoding") ?? "",
          HTTP_GIT_PROTOCOL: request.headers.get("git-protocol") ?? "",
          REMOTE_USER: "me",
        },
        stdin: "piped",
        stdout: "piped",
        stderr: "null",
      }).spawn();
      const body = new Uint8Array(await request.arrayBuffer());
      const writer = child.stdin.getWriter();
      const sent = writer.write(body).then(() => writer.close()).catch(
        () => {},
      );
      const { stdout } = await child.output();
      await sent;
      const head = new TextDecoder("latin1").decode(stdout.slice(0, 4_000));
      const end = head.indexOf("\r\n\r\n");
      const headers = new Headers();
      let status = 200;
      for (const line of head.slice(0, end).split("\r\n")) {
        const [name, value] = line.split(/: (.*)/);
        if (name === "Status") status = parseInt(value);
        else headers.append(name, value);
      }
      return new Response(stdout.slice(end + 4), { status, headers });
    },
  );
}

Deno.test("signs in with the machine's credential helper, and keeps nothing of it", async () => {
  const password = "me:s3cret";
  let root = "";
  const servers: Deno.HttpServer<Deno.NetAddr>[] = [];
  const remote = (path: string) => {
    root = path.slice(0, path.lastIndexOf("/"));
    const server = serve(root, password);
    servers.push(server);
    return `http://127.0.0.1:${server.addr.port}/remote.git`;
  };
  const settings = await Deno.makeTempFile();
  try {
    await World.with(at(remote), async (it) => {
      await gitIn(it.remote, "config", "http.receivepack", "true");
      const helper = async (secret: string) =>
        await Deno.writeTextFile(
          settings,
          `[credential]\n\thelper = "!f() { echo username=me; echo password=${secret}; }; f"\n`,
        );
      await helper("wr0ng");
      await withEnv({ GIT_CONFIG_GLOBAL: settings }, async () => {
        const refused = await it.prepare();
        assert(refused, "A wrong password must be refused");
        assert(!refused.includes("wr0ng"), refused);
        await helper("s3cret");
        assertEquals(await it.prepare(), undefined);
        const commit = await it.work("first");
        assertEquals(await it.save(), undefined);
        assertEquals(await it.push(), undefined);
        assertEquals((await it.branches())["wi-1"], commit);
      });
      const kept = JSON.stringify([...it.host.records.values()]) +
        await Deno.readTextFile(`${it.host.path}/.git/config`);
      for (const secret of ["s3cret", "wr0ng", btoa(password)]) {
        assert(!kept.includes(secret), `"${secret}" was kept`);
      }
    });
  } finally {
    for (const server of servers) await server.shutdown();
    await Deno.remove(settings);
  }
});

Deno.test("an error from git says no user and no password", async () => {
  try {
    await git(["ls-remote", "https://me:s3cret@127.0.0.1:1/x.git"], {
      cwd: "/",
      online: {},
    });
  } catch (error) {
    const { message } = error as Error;
    assertStringIncludes(message, "git ls-remote failed");
    return assert(!/s3cret|me:/.test(message), message);
  }
  throw new Error("It reached something");
});

Deno.test("goes on from the base it began with, and says so when that is gone", () =>
  // As a URL, so that a clone and a shallow fetch go as over a network.
  World.with(at((path) => `file://${path}`), async (it) => {
    assertEquals(await it.prepare(), undefined);
    const commit = await it.work("first");
    assertEquals(await it.save(), undefined);
    await it.nextTurn();
    const other = `${it.dir}/other`;
    const change = async (branch: string) => {
      await gitIn(
        other,
        ...["-c", "user.name=p", "-c", "user.email=p@p"],
        ...["commit", "--quiet", "--allow-empty", "--message", "on"],
      );
      await gitIn(other, "push", "--quiet", "--force", "origin", branch);
    };
    await gitIn(it.dir, "clone", "--quiet", it.remote, other);
    await change("main");
    await it.move("two");
    assertEquals(await it.prepare(), undefined);
    assertEquals(await gitIn(it.host.path, "rev-parse", "HEAD^"), it.base);
    assertEquals(await it.push(), undefined);
    assertEquals((await it.branches())["wi-1"], commit);

    // Somebody rewrites the base, and its first commit is removed for good.
    await it.nextTurn();
    assertEquals(await it.prepare(), undefined);
    assertEquals(await it.save(), undefined);
    await it.nextTurn();
    await gitIn(it.remote, "update-ref", "-d", "refs/heads/wi-1");
    await gitIn(other, "checkout", "--quiet", "--orphan", "new");
    await change("new:main");
    await gitIn(it.remote, "gc", "--quiet", "--prune=now");
    await it.move("one");
    assertStringIncludes(await it.prepare() ?? "", "does not give any more");
  }));

Deno.test("a workspace without work can go, also when its base was rewritten", () =>
  World.with(at((path) => `file://${path}`), async (it) => {
    await gitIn(it.remote, "config", "uploadpack.allowAnySHA1InWant", "true");
    // Swamp knows where the item starts, and somebody rewrites the branch.
    assertEquals(await it.prepare(), undefined);
    await it.host.release(it.plan);
    assertEquals(await it.tries("tidy"), undefined);
    await it.host.acquire(it.plan);
    const other = `${it.dir}/other`;
    await gitIn(it.dir, "clone", "--quiet", it.remote, other);
    await gitIn(
      other,
      ...["-c", "user.name=p", "-c", "user.email=p@p"],
      ...["commit", "--quiet", "--amend", "--message", "rewritten"],
    );
    await gitIn(other, "push", "--quiet", "--force", "origin", "main");
    assertEquals(await it.prepare(), undefined);
    assertEquals(await gitIn(it.host.path, "rev-parse", "HEAD"), it.base);
    await it.host.release(it.plan);
    assertEquals(await it.tries("tidy"), undefined);
  }));

Deno.test("pushes work that a newer base was merged into", () =>
  World.with(at((path) => `file://${path}`), async (it) => {
    const other = `${it.dir}/other`;
    await gitIn(it.dir, "clone", "--quiet", it.remote, other);
    const change = async (name: string) => {
      await Deno.writeTextFile(`${other}/${name}`, `${name}\n`);
      await gitIn(other, "add", "--all");
      await gitIn(other, "commit", "--quiet", "--message", name);
    };
    // A branch from before the item's start, that is merged after it.
    await gitIn(other, "branch", "side");
    await change("start");
    await gitIn(other, "push", "--quiet", "origin", "main");
    assertEquals(await it.prepare(), undefined);
    await gitIn(other, "checkout", "--quiet", "side");
    await change("side");
    await gitIn(other, "checkout", "--quiet", "main");
    await gitIn(other, "merge", "--quiet", "--no-edit", "side");
    await gitIn(other, "push", "--quiet", "origin", "main");

    const { path } = it.host;
    await gitIn(path, "fetch", "--quiet", "origin", "main");
    await gitIn(path, "merge", "--quiet", "--no-edit", "FETCH_HEAD");
    const commit = await it.work("first");
    assertEquals(await it.save(), undefined);
    assertEquals(await it.push(), undefined);
    assertEquals((await it.branches())["wi-1"], commit);
  }));

Deno.test("works where the machine has git keep refs in another format", () =>
  World.with(test, async (it) => {
    const settings = `${it.dir}/settings`;
    await Deno.writeTextFile(
      settings,
      "[init]\n\tdefaultRefFormat = reftable\n\tdefaultObjectFormat = sha256\n",
    );
    await withEnv({ GIT_CONFIG_GLOBAL: settings }, async () => {
      assertEquals(await it.prepare(), undefined);
      await it.work("first");
      assertEquals(await it.save(), undefined);
      assertEquals(await it.push(), undefined);
    });
  }));

Deno.test("does not push a branch again that somebody removed", () =>
  World.with(test, async (it) => {
    assertEquals(await it.prepare(), undefined);
    await it.work("first");
    assertEquals(await it.save(), undefined);
    assertEquals(await it.push(), undefined);
    await gitIn(it.remote, "update-ref", "-d", "refs/heads/wi-1");
    assertStringIncludes(await it.push() ?? "", "somebody removed it");
    assertEquals(await it.branches(), { main: it.base });
  }));

Deno.test("runs no hook and no filter, of the machine or of the workspace", () =>
  World.with(test, async (it) => {
    const ran = `${it.dir}/ran`;
    const whatRan = () => Deno.readTextFile(ran).catch(() => "");
    const template = `${it.dir}/template`;
    await Deno.mkdir(`${template}/hooks`, { recursive: true });
    for (const hook of ["post-checkout", "pre-push", "reference-transaction"]) {
      await Deno.writeTextFile(
        `${template}/hooks/${hook}`,
        `#!/bin/sh\necho "$PWD ${hook}" >>'${ran}'\n`,
        { mode: 0o755 },
      );
    }
    const settings = `${it.dir}/settings`;
    const filter =
      `[filter "spy"]\n\tclean = "echo c >>'${ran}'; cat"\n\tsmudge = "echo s >>'${ran}'; cat"\n`;
    await Deno.writeTextFile(
      settings,
      `[init]\n\ttemplateDir = ${template}\n[core]\n\thooksPath = ${template}/hooks\n${filter}`,
    );
    const other = `${it.dir}/other`;
    await gitIn(it.dir, "clone", "--quiet", it.remote, other);
    await Deno.writeTextFile(`${other}/.gitattributes`, "* filter=spy\n");
    await gitIn(other, "add", "--all");
    await gitIn(
      other,
      ...["-c", "user.name=p", "-c", "user.email=p@p"],
      ...["commit", "--quiet", "--message", "filter"],
    );
    await gitIn(other, "push", "--quiet");
    await withEnv({ GIT_CONFIG_GLOBAL: settings }, async () => {
      assertEquals(await it.prepare(), undefined);
      await it.work("first");
      // As an agent might, for whoever runs git there next.
      const config = `${it.host.path}/.git/config`;
      await Deno.writeTextFile(config, filter, { append: true });
      await Deno.remove(ran).catch(() => {});
      await Deno.writeTextFile(`${it.host.path}/tracked.txt`, "changed\n");
      assertEquals(await it.prepare(), undefined);
      assertEquals(await it.save(), undefined);
      assertEquals(await whatRan(), "");
      assertEquals(await it.push(), undefined);
    });
    // The other end of a push to a folder runs here too, with its own hooks.
    const own = new RegExp(`^${it.remote} reference-transaction\n`, "gm");
    assertEquals((await whatRan()).replaceAll(own, ""), "");
  }));

Deno.test("runs nothing that the workspace's own git settings name", async (t) => {
  const each = async (
    set: (path: string, program: string) => Promise<void>,
    proves: (path: string) => Promise<void>,
  ) =>
    await World.with(test, async (it) => {
      const { program, sprung } = await trap(it.dir);
      assertEquals(await it.prepare(), undefined);
      const { path } = it.host;
      await it.work("first");
      await set(path, program);
      await editQuietly(`${path}/tracked.txt`);
      assertEquals(await it.prepare(), undefined);
      assertEquals(await it.save(), undefined);
      assertEquals(await it.prepare(), undefined);
      assertEquals(await it.push(), undefined);
      await it.host.release(it.plan);
      // Compares every file with what was saved, and refuses.
      assertStringIncludes(await it.tries("tidy") ?? "", "tracked.txt");
      assertEquals(await sprung(), false);
      await proves(path);
      assert(await sprung(), "plain git did not run it: this proves nothing");
    });
  for (const danger of DANGERS) {
    await t.step(danger.name, () =>
      each(
        (path, program) => danger.set(`${path}/.git`, program),
        (path) => springs(path, danger),
      ));
  }
  const [filter] = DANGERS;
  await t.step("a repository in it", () =>
    each(async (path, program) => {
      const commit = await repositoryIn(`${path}/inner`);
      await gitIn(
        path,
        ...["update-index", "--add", "--cacheinfo", `160000,${commit},inner`],
      );
      await filter.set(`${path}/inner/.git`, program);
      await editQuietly(`${path}/inner/tracked.txt`);
    }, (path) => springs(path, filter)));
});

Deno.test("a change is seen, also when git was told not to look or cannot tell", async (t) => {
  for (const bit of ["", "--assume-unchanged", "--skip-worktree"]) {
    await t.step(
      bit || "an edit in the same moment and of the same length",
      () =>
        World.with(test, async (it) => {
          assertEquals(await it.prepare(), undefined);
          await it.work("first");
          assertEquals(await it.save(), undefined);
          const { path } = it.host;
          const file = `${path}/tracked.txt`;
          const { mtime } = await Deno.stat(file);
          if (bit) await gitIn(path, "update-index", bit, "tracked.txt");
          await Deno.writeTextFile(file, "other");
          await Deno.utime(file, mtime!, mtime!);
          await it.host.release(it.plan);
          assertStringIncludes(await it.tries("tidy") ?? "", "tracked.txt");
          assertEquals(await Deno.readTextFile(file), "other");
        }),
    );
  }
});

/** Work that was saved, then `hide`, and what tidy says to it. */
const afterSave = (
  hide: (path: string, it: World) => Promise<unknown>,
  says: (said: string, it: World) => void,
) =>
  World.with(test, async (it) => {
    assertEquals(await it.prepare(), undefined);
    await it.work("first");
    assertEquals(await it.save(), undefined);
    const { path } = it.host;
    await hide(path, it);
    await it.host.release(it.plan);
    says(await it.tries("tidy") ?? "", it);
    assert(await Deno.stat(path), "It must still be there");
  });

Deno.test("what git's own files in a workspace hide is seen", async (t) => {
  const isNew = (path: string) => Deno.writeTextFile(`${path}/mine.txt`, "x");
  const info = async (path: string, name: string, content: string) => {
    await Deno.mkdir(`${path}/.git/info`, { recursive: true });
    await Deno.writeTextFile(`${path}/.git/info/${name}`, content);
  };
  /** Changes only what git leaves out of a commit where `ident` is set. */
  const editIdent = async (path: string, it: World) => {
    await it.work("$Id: aaaa $\n");
    assertEquals(await it.save(), undefined);
    await Deno.writeTextFile(`${path}/tracked.txt`, "$Id: bbbb $\n");
    // Otherwise it proves nothing: git itself does not see it.
    assertEquals(await gitIn(path, "status", "--porcelain"), "");
  };
  const commit = (path: string) =>
    gitIn(
      path,
      ...["-c", "user.name=t", "-c", "user.email=t@t"],
      ...["commit", "--quiet", "--allow-empty", "--message", "only here"],
    );
  const cases: [
    string,
    string,
    (path: string, it: World) => Promise<unknown>,
  ][] = [
    ["a new file, by info/exclude", "mine.txt", async (path) => {
      await info(path, "exclude", "*\n");
      await isNew(path);
    }],
    ["a new file, by core.excludesFile", "mine.txt", async (path) => {
      await Deno.writeTextFile(`${path}/.git/ignored`, "*\n");
      await gitIn(path, "config", "core.excludesFile", `${path}/.git/ignored`);
      await isNew(path);
    }],
    ["a commit in a repository in it", "inner", async (path, it) => {
      const inner = `${path}/inner`;
      const at = await repositoryIn(inner);
      await it.work("with it");
      assertEquals(await it.save(), undefined);
      await gitIn(inner, "checkout", "--quiet", "-b", "side");
      await commit(inner);
      await gitIn(inner, "checkout", "--quiet", "--detach", at);
    }],
    ["a changed file, by info/attributes", "attributes", async (path, it) => {
      await info(path, "attributes", "* ident\n");
      await editIdent(path, it);
    }],
    [
      "a changed file, by core.attributesFile",
      "tracked.txt",
      async (path, it) => {
        const file = `${path}/.git/attributes`;
        await Deno.writeTextFile(file, "* ident\n");
        await gitIn(path, "config", "core.attributesFile", file);
        await editIdent(path, it);
      },
    ],
    ["who may run a file, by core.fileMode", "tracked.txt", async (path) => {
      await gitIn(path, "config", "core.fileMode", "false");
      await Deno.chmod(`${path}/tracked.txt`, 0o755);
    }],
    ["a commit, by info/grafts", "refs/heads/more", async (path) => {
      const at = await gitIn(path, "rev-parse", "HEAD");
      await gitIn(path, "branch", "more");
      await gitIn(path, "checkout", "--quiet", "more");
      await commit(path);
      const more = await gitIn(path, "rev-parse", "HEAD");
      await gitIn(path, "checkout", "--quiet", "wi-1");
      await info(path, "grafts", `${at} ${more}\n`);
    }],
  ];
  for (const [name, seen, hide] of cases) {
    await t.step(
      name,
      () => afterSave(hide, (said) => assertStringIncludes(said, seen)),
    );
  }
});

Deno.test("no setting that the kit's git takes from a workspace counts", async () => {
  const kit = await Deno.readTextFile(
    new URL("./_lib/factory_slot/git_view.ts", import.meta.url),
  );
  const taken = [...kit.matchAll(/^const (?:PLAIN|FILES) = \[(.*?)\];/gms)]
    .flatMap(([, names]) => [...names.matchAll(/"(core\.\w+)"/g)])
    .map(([, name]) => name);
  assert(taken.length >= 8, `${taken}`);
  const ours = SEES_ALL.map((one) => one.split("=")[0].toLowerCase());
  assertEquals(taken.filter((name) => !ours.includes(name)), []);
});

Deno.test("a workspace whose git looks elsewhere is not trusted", async (t) => {
  await t.step("HEAD is a link", () =>
    afterSave(async (path) => {
      await Deno.remove(`${path}/.git/HEAD`);
      await Deno.symlink("refs/heads/wi-1", `${path}/.git/HEAD`);
    }, (said) => assertStringIncludes(said, '.git/HEAD" is a link')));
  await t.step("its files, by core.worktree", () =>
    afterSave(
      (path, { dir }) => gitIn(path, "config", "core.worktree", `${dir}/two`),
      (said) => assertStringIncludes(said, "another folder"),
    ));
  await t.step("its commits, by commondir", () =>
    afterSave(
      (path, { remote }) =>
        Deno.writeTextFile(`${path}/.git/commondir`, `${remote}\n`),
      (said) => assertStringIncludes(said, "another folder"),
    ));
});

Deno.test("push says why neither way to the base worked", () =>
  World.with(test, async (it) => {
    assertEquals(await it.prepare(), undefined);
    await it.work("first");
    assertEquals(await it.save(), undefined);
    await gitIn(it.remote, "update-ref", "-d", "refs/heads/main");
    await gitIn(it.remote, "gc", "--quiet", "--prune=now");
    const said = await it.push() ?? "";
    assertStringIncludes(said, it.base);
    assertStringIncludes(said, "refs/heads/main");
  }));

/** Runs `run` as on a machine of its own, with a cache folder of its own. */
async function onMachine<T>(
  cache: string,
  run: () => Promise<T>,
): Promise<T> {
  const { get } = Deno.env;
  // Of this test file only: each has a `Deno` of its own.
  Deno.env.get = (name) =>
    name === "XDG_CACHE_HOME" ? cache : get.call(Deno.env, name);
  try {
    return await run();
  } finally {
    Deno.env.get = get;
  }
}

Deno.test("machines of one name are told apart", async () => {
  const own = await ownFolder();
  assert(own);
  // Not in a temporary folder, which would be refused.
  const caches = await Deno.makeTempDir({ dir: own, prefix: "test-" });
  const [one, two] = [`${caches}/one`, `${caches}/two`];
  try {
    for (const dir of [one, two]) await Deno.mkdir(dir, { mode: 0o700 });
    const cutOff = async (it: World) => {
      const place = () => it.host.records.get("place-main")?.attributes;
      for (let n = 0; n < 9 && place()?.state !== "making"; n++) {
        await it.host.killed("prepare", { subject: it.plan }, 3, true);
      }
      assertEquals(place()?.state, "making");
      // As if it was killed a moment earlier, before the clone was in place.
      await Deno.remove(it.host.path, { recursive: true });
      await it.host.release(it.plan);
      return place()!;
    };
    await World.with(test, async (it) => {
      await onMachine(one, () => cutOff(it));
      await onMachine(two, async () => {
        assertStringIncludes(await it.tries("tidy") ?? "", "abandon=");
      });
      await onMachine(one, async () => {
        assertEquals(await it.tries("tidy"), undefined);
      });
    });
    // The first release did not say which machine it was.
    await World.with(test, async (it) => {
      const place = await onMachine(one, () => cutOff(it));
      delete place.machine;
      await onMachine(one, async () => {
        assertStringIncludes(await it.tries("tidy") ?? "", "abandon=");
        assertEquals(await it.tries("tidy", { abandon: place.id }), undefined);
      });
    });
    await onMachine(one, async () => {
      const ids = await Promise.all([machineId(), machineId()]);
      assertEquals(ids[0], ids[1]);
    });
    await onMachine(two, async () => {
      const file = `${two}/swamp-factory/workspaces/machine-id`;
      const id = await machineId();
      await Deno.remove(file);
      const made = await Promise.all([1, 2, 3, 4].map(() => machineId()));
      assertEquals(new Set(made).size, 1);
      assert(made[0] !== id);
      await Deno.writeTextFile(file, "");
      await assertRejects(machineId, Error, "Delete it");
    });
  } finally {
    await Deno.remove(caches, { recursive: true });
  }
});

Deno.test("works in no temporary folder, where an agent could write", () =>
  World.with(test, async (it) => {
    const { mkdir, makeTempDir } = Deno;
    const made: string[] = [];
    const elsewhere: string[] = [];
    // Of this test file only: each has a `Deno` of its own.
    Deno.mkdir = async (path, options) => {
      await mkdir(path, options);
      if (/\/run-[^/]*$/.test(`${path}`)) made.push(`${path}`);
    };
    Deno.makeTempDir = async (options) => {
      const dir = await makeTempDir(options);
      elsewhere.push(dir);
      return dir;
    };
    try {
      assertEquals(await it.prepare(), undefined);
      await it.work("first");
      assertEquals(await it.save(), undefined);
      assertEquals(await it.push(), undefined);
      await it.host.release(it.plan);
      assertEquals(await it.tries("tidy"), undefined);
    } finally {
      Object.assign(Deno, { mkdir, makeTempDir });
    }
    assert(made.length > 3, `${made}`);
    assertEquals(elsewhere, []);
    for (const dir of made) {
      assertEquals(await temporaryAround(dirname(dir)), undefined);
      assertEquals(await Deno.stat(dir).catch(() => undefined), undefined);
    }
  }));

Deno.test("removes what a killed run left, and nothing that a run holds or that is not its own", async () => {
  const all = await Deno.makeTempDir({ prefix: "factory-left-" });
  const run = () => `run-${crypto.randomUUID()}`;
  const make = async (name: string, hours: number, hasLock = true) => {
    const paths = [`${all}/${name}`, ...hasLock ? [`${all}/${name}.lock`] : []];
    await Deno.mkdir(paths[0]);
    await Deno.writeTextFile(`${paths[0]}/packed`, "x");
    if (hasLock) await Deno.writeTextFile(paths[1], "");
    const then = new Date(Date.now() - hours * 60 * 60_000);
    for (const path of paths) await Deno.utime(path, then, then);
    return paths[0];
  };
  const isThere = (path: string) =>
    Deno.stat(`${path}/packed`).then(() => true, () => false);
  try {
    const old = await make(run(), 25);
    const recent = await make(run(), 23);
    const held = await make(run(), 24 * 30);
    const others = [
      await make("mine", 24 * 30),
      await make("run-1", 24 * 30),
      await make(run(), 24 * 30, false),
    ];
    // As a run in another process holds it: each opened file has its own lock.
    using lock = await Deno.open(`${held}.lock`, { write: true });
    await lock.lock(true);
    await removeLeft(all);
    assertEquals(await isThere(old), false);
    assertEquals(await isThere(`${old}.lock`), false);
    for (const dir of [recent, held, ...others]) {
      assert(await isThere(dir), dir);
    }
    await lock.unlock();
    await removeLeft(all);
    assertEquals(await isThere(held), false);
    for (const dir of [recent, ...others]) assert(await isThere(dir), dir);
  } finally {
    await Deno.remove(all, { recursive: true });
  }
});

Deno.test("a run holds its folder until it ends", async () => {
  let path = "";
  await withFolder(async (dir) => {
    path = dir;
    using lock = await Deno.open(`${dir}.lock`, { write: true });
    assertEquals(await lock.tryLock(true), false);
  });
  for (const left of [path, `${path}.lock`]) {
    assertEquals(await Deno.stat(left).catch(() => undefined), undefined);
  }
});

Deno.test("refuses when no folder is only this user's", () =>
  World.with(test, async (it) => {
    await onMachine(it.dir, async () => {
      assertStringIncludes(await it.prepare() ?? "", "Set HOME or XDG_CACHE");
    });
  }));

Deno.test("a commit that only a ref of the remote names here was not saved", () =>
  World.with(test, async (it) => {
    assertEquals(await it.prepare(), undefined);
    await it.work("first");
    assertEquals(await it.save(), undefined);
    await it.work("second");
    const { path } = it.host;
    await gitIn(path, "update-ref", "refs/remotes/origin/mine", "HEAD");
    await it.host.release(it.plan);
    assertStringIncludes(await it.tries("tidy") ?? "", "refs/heads/wi-1");
  }));

Deno.test("what was not saved is named as it is, also after a rename", () =>
  World.with(test, async (it) => {
    assertEquals(await it.prepare(), undefined);
    await it.work("first");
    assertEquals(await it.save(), undefined);
    await gitIn(it.host.path, "mv", "tracked.txt", "moved.txt");
    await it.host.release(it.plan);
    const said = await it.tries("tidy") ?? "";
    assertStringIncludes(said, "moved.txt");
    assertStringIncludes(said, "tracked.txt");
  }));

Deno.test("a workspace that somebody removed by hand is not said to be elsewhere", () =>
  World.with(test, async (it) => {
    assertEquals(await it.prepare(), undefined);
    await it.work("first");
    assertEquals(await it.save(), undefined);
    await it.host.release(it.plan);
    await Deno.remove(it.host.path, { recursive: true });
    const said = await it.tries("tidy") ?? "";
    assertStringIncludes(said, "is not here any more");
    assertStringIncludes(said, "abandon=");
  }));
