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

import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { SETTINGS_NAME } from "../lib/settings.ts";
import { gitIn, newRepository } from "./checker_conformance.ts";
import type { LedgerModel } from "./ledger_host.ts";
import { LEASE, WorkspaceHost } from "./workspace_host.ts";

const KEPT = "refs/factory/started/plan-1";

export interface WorkspaceCase {
  readonly model: LedgerModel;
  /** Its settings for these of the contract's own. */
  settings(
    common: { lease: string; remote: string; base: string; pushWhen: string },
  ): Record<string, unknown>;
}

const there = (path: string) => Deno.stat(path).then(() => true, () => false);

/** One item, two machines and a remote repository, all in one folder. */
export class World {
  private constructor(
    readonly dir: string,
    readonly remote: string,
    readonly base: string,
    readonly host: WorkspaceHost,
    readonly plan: string,
  ) {}

  static async with(
    test: WorkspaceCase,
    run: (world: World) => Promise<void>,
    { pushWhen = "true", held = true }: { pushWhen?: string; held?: boolean } =
      {},
  ): Promise<void> {
    const dir = await Deno.realPath(
      await Deno.makeTempDir({ prefix: "factory-workspaces-" }),
    );
    try {
      const [source, remote] = [`${dir}/source`, `${dir}/remote.git`];
      await Deno.mkdir(source);
      const base = await newRepository(source);
      await gitIn(source, "branch", "-M", "main");
      await gitIn(dir, "clone", "--quiet", "--bare", source, remote);
      await Deno.mkdir(`${dir}/one`);
      await Deno.mkdir(`${dir}/two`);
      const common = { lease: LEASE, remote, base: "main", pushWhen };
      const host = new WorkspaceHost(
        test.model,
        test.settings(common),
        `${dir}/one`,
      );
      const plan = await host.write("change tracked.txt");
      if (held) await host.acquire(plan);
      await run(new World(dir, remote, base, host, plan));
    } finally {
      await Deno.remove(dir, { recursive: true });
    }
  }

  /** Why a run was refused, or undefined when it was not. */
  async tries(
    method: string,
    args: Record<string, unknown> = {},
  ): Promise<string | undefined> {
    try {
      await this.host.run(method, args);
    } catch (error) {
      return (error as Error).message;
    }
  }

  prepare = (more: Record<string, unknown> = {}) =>
    this.tries("prepare", { subject: this.plan, ...more });
  save = () => this.tries("save", { subject: this.plan });
  push = () => this.tries("push", { subject: this.host.current("commit") });

  async must(rule: string, ran: Promise<string | undefined>): Promise<void> {
    assertEquals(await ran, undefined, rule);
  }

  /** Commits in the workspace as a worker does, with a note of its own. */
  async work(text: string): Promise<string> {
    const { path } = this.host;
    await Deno.writeTextFile(`${path}/tracked.txt`, text);
    await gitIn(path, "add", "--all");
    await gitIn(
      path,
      ...["-c", "user.name=t", "-c", "user.email=t@t"],
      ...["commit", "--quiet", "--message", text],
    );
    const commit = await gitIn(path, "rev-parse", "HEAD");
    const tree = await gitIn(path, "rev-parse", "HEAD:tracked.txt");
    await gitIn(path, "update-ref", KEPT, tree);
    await gitIn(path, "update-ref", "refs/factory/base/wi-1", this.base);
    await this.host.advance(commit);
    return commit;
  }

  /** All that a workspace holds, to compare. */
  async held(): Promise<unknown> {
    const { path } = this.host;
    return {
      at: await gitIn(path, "rev-parse", "HEAD"),
      on: await gitIn(path, "symbolic-ref", "HEAD"),
      refs: await gitIn(
        path,
        "for-each-ref",
        "--format=%(refname) %(objectname)",
        "refs/heads",
        "refs/factory",
      ),
      changed: await gitIn(path, "status", "--porcelain"),
      tracked: await Deno.readTextFile(`${path}/tracked.txt`),
    };
  }

  /** The remote's branches, and where each is. */
  async branches(): Promise<Record<string, string>> {
    const out = await gitIn(
      this.remote,
      ...["for-each-ref", "--format=%(refname:short) %(objectname)"],
    );
    return Object.fromEntries(out.split("\n").map((line) => line.split(" ")));
  }

  /** Goes on on another machine, which cannot see the folders of this one. */
  async move(machine: "one" | "two"): Promise<void> {
    const to = `${this.dir}/${machine}`;
    const from = this.host.machine;
    if (from === to) return;
    await Deno.rename(from, `${from}.away`);
    if (await there(`${to}.away`)) {
      await Deno.remove(to, { recursive: true }).catch(() => {});
      await Deno.rename(`${to}.away`, to);
    }
    this.host.machine = to;
  }

  /** The end of one run and the start of the next. */
  async nextTurn(): Promise<void> {
    await this.host.release(this.plan);
    await this.host.acquire(this.plan);
  }
}

/**
 * `workspace@1`: everything a filler of the workspace slot must do, run in
 * memory against the real item, plan, lease and evidence. It needs git.
 */
export async function assertWorkspaceConformance(
  test: WorkspaceCase,
): Promise<void> {
  const { model } = test;
  const world = (
    run: (world: World) => Promise<void>,
    options?: { pushWhen?: string; held?: boolean },
  ) => World.with(test, run, options);

  for (
    const method of ["open", "prepare", "save", "push", "tidy", "repin"]
  ) assert(model.methods[method], `methods: there is no "${method}"`);

  await world(async (it) => {
    const { host, base } = it;
    // open: at most saves its own settings.
    await host.run("open");
    assertEquals(
      [
        [...host.records.keys()].filter((name) => name !== SETTINGS_NAME),
        host.called,
      ],
      [[], []],
      "open: it must call nothing, and save nothing but its settings",
    );

    // subject: only the item's current plan, or commit to push.
    const commit = `commit:wi-1@${"0".repeat(40)}#1`;
    for (const method of ["prepare", "save"]) {
      for (const subject of [commit, "not a subject"]) {
        assert(
          await it.tries(method, { subject }),
          `subject: ${method} must refuse "${subject}"`,
        );
      }
    }
    for (const subject of [commit, it.plan]) {
      assert(
        await it.tries("push", { subject }),
        `subject: push must refuse "${subject}"`,
      );
    }
    assertEquals(
      await there(host.path),
      false,
      "subject: a refused one must make nothing",
    );

    // prepare: a clean workspace at the base, on the item's own branch.
    await it.must("prepare: it must make a workspace", it.prepare());
    const made = await it.held() as Record<string, unknown>;
    assertEquals(
      [made.at, made.on, made.changed],
      [base, "refs/heads/wi-1", ""],
      "prepare: it must be clean, at the base and on the item's branch",
    );

    // reset: whatever is in it stays.
    await it.work("first");
    await Deno.writeTextFile(`${host.path}/mine.txt`, "mine\n");
    const before = await it.held();
    await it.must("reset: preparing it again must succeed", it.prepare());
    assertEquals(
      await it.held(),
      before,
      "reset: preparing it again must change nothing in it",
    );
    assertEquals(
      await Deno.readTextFile(`${host.path}/mine.txt`),
      "mine\n",
      "reset: preparing it again must keep what is in no commit",
    );
    await Deno.remove(`${host.path}/mine.txt`);

    // unsaved: what swamp does not have cannot be pushed.
    assert(await it.push(), "unsaved: a commit that was not saved is refused");
    assertEquals(
      await it.branches(),
      { main: base },
      "unsaved: a refused push must change nothing at the remote",
    );

    // push: the item's commit on its branch, and evidence of it.
    await it.must("save: it must save the workspace", it.save());
    const first = host.current("commit")!.match(/@(.*)#/)![1];
    await it.must("push: a saved commit must be pushed", it.push());
    assertEquals(
      await it.branches(),
      { main: base, "wi-1": first },
      "push: the branch must be at the commit, and no other may change",
    );
    assertEquals(
      host.item.noteOf("evidence", "commit")?.summary?.missing,
      [],
      "evidence: there must be a receipt of the push on the commit",
    );
    await it.must("push: pushing it again must succeed", it.push());

    // evidence: an older push says nothing about a newer commit.
    const second = await it.work("second");
    assert(
      (host.item.noteOf("evidence", "commit")?.summary?.missing as unknown[])
        ?.length !== 0,
      "evidence: an older push must not count for a newer commit",
    );
    await it.must("save: it must save more work", it.save());
    await it.must("push: more work must be pushed", it.push());
    assertEquals(
      (await it.branches())["wi-1"],
      second,
      "push: the branch must follow the item's commit",
    );

    // force: somebody else's commit is never lost.
    const other = `${it.dir}/other`;
    await gitIn(it.dir, "clone", "--quiet", "-b", "wi-1", it.remote, other);
    await gitIn(
      other,
      ...["-c", "user.name=p", "-c", "user.email=p@p"],
      ...["commit", "--quiet", "--allow-empty", "--message", "theirs"],
    );
    await gitIn(other, "push", "--quiet");
    const theirs = await gitIn(other, "rev-parse", "HEAD");
    await it.work("third");
    await it.must("save: it must save more work", it.save());
    assert(await it.push(), "force: a branch somebody pushed to is refused");
    assertEquals(
      (await it.branches())["wi-1"],
      theirs,
      "force: what somebody pushed must still be there",
    );
  });

  // foreign: a folder it did not make is somebody's.
  await world(async (it) => {
    await Deno.mkdir(it.host.path, { recursive: true });
    await Deno.writeTextFile(`${it.host.path}/mine.txt`, "mine\n");
    assert(await it.prepare(), "foreign: a folder it did not make is refused");
    assertEquals(
      await Deno.readTextFile(`${it.host.path}/mine.txt`),
      "mine\n",
      "foreign: a folder it did not make must stay",
    );
  });

  // allowed: the team's rule decides, and one that breaks says no.
  for (const pushWhen of ["false", "notes.nothing.at == 1"]) {
    await world(async (it) => {
      await it.must("prepare: it must make a workspace", it.prepare());
      await it.work("first");
      await it.must("save: it must save the workspace", it.save());
      assert(await it.push(), "allowed: a push that is not allowed is refused");
      assertEquals(
        await it.branches(),
        { main: it.base },
        "allowed: a refused push must change nothing at the remote",
      );
    }, { pushWhen });
  }

  // checked: a rule on the findings does not let out what no check has seen.
  const [blocking, missing] = ["blocking", "missingVerifiers"].map((field) =>
    `notes.findings.${field} == 0`
  );
  const named = `${blocking} && notes.findings.verifiers["tests"] == "pass"`;
  for (
    const [pushWhen, verdicts, asksFor] of [
      [
        `${blocking} && ${missing}`,
        { tests: "error" },
        '1 ("tests"). Add notes.findings.errored == 0',
      ],
      [blocking, { tests: "error" }, "errored == 0"],
      [blocking, { tests: "pass", style: "none" }, "missingVerifiers == 0"],
      // What reads like a pass by name, or like a count, and is not one.
      [
        `${blocking} && notes.findings.verifiers["tests"] != "fail"`,
        { tests: "error" },
        "errored == 0",
      ],
      [
        `${blocking} && ${missing} && notes.findings.errored >= 0`,
        { tests: "error" },
        "errored == 0",
      ],
      [
        `${blocking} && notes.findings.verifiers.tests == 'pass'`,
        { tests: "pass", style: "error" },
        undefined,
      ],
      [
        `notes.findings["blocking"]==0 && ${missing} && notes.findings.errored < 1`,
        { tests: "pass" },
        undefined,
      ],
      [`${blocking} && ${missing}`, { tests: "pass" }, undefined],
      [named, { tests: "pass", style: "error" }, undefined],
      ["true", { tests: "error" }, undefined],
    ] as const
  ) {
    await world(async (it) => {
      const rule = `checked: ${pushWhen} with ${JSON.stringify(verdicts)}`;
      await it.must("prepare: it must make a workspace", it.prepare());
      const commit = await it.work("first");
      await it.must("save: it must save the workspace", it.save());
      await it.host.checked(verdicts);
      const refused = await it.push();
      assertEquals(
        refused === undefined,
        asksFor === undefined,
        `${rule}: ${refused ?? "it was pushed"}`,
      );
      if (asksFor) assertStringIncludes(refused!, asksFor, rule);
      assertEquals(
        await it.branches(),
        { main: it.base, ...(asksFor ? {} : { "wi-1": commit }) },
        `${rule}: what is at the remote`,
      );
    }, { pushWhen });
  }

  // lease: held for the plan, from the start to the end.
  await world(async (it) => {
    assert(await it.prepare(), "lease: prepare without it must be refused");
    assertEquals(await there(it.host.path), false, "lease: nothing is made");
  }, { held: false });
  await world(async (it) => {
    const { host } = it;
    let shown = 0;
    host.beforeCall = async (call) => {
      if (call !== `${LEASE}.show` || ++shown < 2) return;
      host.beforeCall = () => Promise.resolve();
      await it.nextTurn();
    };
    assert(await it.prepare(), "lost: a lease that was lost must stop it");
    assertEquals(
      await there(host.path),
      false,
      "lost: a workspace must not appear once the lease was lost",
    );
  });

  // elsewhere: on another machine, with all that was saved, or not at all.
  for (const remote of [false, true]) {
    await world(async (it) => {
      const { host } = it;
      host.remote = remote;
      await it.must("prepare: it must make a workspace", it.prepare());
      await it.work("first");
      await it.must("save: it must save the workspace", it.save());
      const saved = await it.held();
      await it.move("two");
      const refused = await it.prepare();
      assert(
        refused,
        "elsewhere: a workspace that may hold more must not be made anew",
      );
      assertStringIncludes(
        refused,
        Deno.hostname(),
        "elsewhere: the refusal must name the other machine",
      );
      assert(await it.save(), "elsewhere: nothing here is to be saved");

      // The turn ended in order, so nothing came after the save.
      await it.nextTurn();
      await it.must("elsewhere: it must be made from the save", it.prepare());
      assertEquals(
        await it.held(),
        saved,
        "elsewhere: it must have all that was saved, and nothing else",
      );
      await it.work("second");
      await it.must("save: it must save the workspace", it.save());
      const more = await it.held();
      await it.nextTurn();
      await it.move("one");
      await it.must("elsewhere: the way back must work", it.prepare());
      assertEquals(
        await it.held(),
        more,
        "elsewhere: an older workspace must not come back",
      );

      // abandon: the way out for a person, who must name what is given up.
      await it.work("lost");
      await it.move("two");
      await it.nextTurn();
      const last = await it.prepare();
      assert(last, "elsewhere: a commit that was not saved must stop it");
      const id = last.match(/abandon=(\S+?)[\s[]/)?.[1];
      assert(id, "abandon: the refusal must say how to give it up");
      assert(
        await it.prepare({ abandon: "another" }),
        "abandon: another workspace's name must be refused",
      );
      await it.must("abandon: its own name", it.prepare({ abandon: id }));
      assertEquals(await it.held(), more, "abandon: it must be the last save");
    });
  }

  // cut off: its folder is there before its record, and says where it is.
  const cutOff = async (it: World) => {
    const { host, plan } = it;
    const work = `${host.machine}/work`;
    const place = () =>
      host.records.get("place-main")?.attributes as
        | { id: string; state: string }
        | undefined;
    // Killed before its origin, its record, and the record that it is ready.
    const folders: number[] = [];
    for (const beforeWrite of [3, 2, 2]) {
      assertEquals(place(), undefined, "cut off: it was recorded too early");
      await host.killed("prepare", { subject: plan }, beforeWrite, true);
      const names = await there(work)
        ? await Array.fromAsync(Deno.readDir(work))
        : [];
      folders.push(names.length);
    }
    assertEquals(
      folders,
      [0, 1, 1],
      "cut off: its folder must be there before its record, and only once",
    );
    const { id, state } = place()!;
    assertEquals(state, "making", "cut off: it must say so before");
    const aside = `${host.path}.making-${id}`;
    // As if it was killed a moment earlier, before it was put in its place.
    if (!await there(aside)) await Deno.rename(host.path, aside);
    await host.release(plan);
    return { aside, place };
  };
  await world(async (it) => {
    const { place } = await cutOff(it);
    await it.move("two");
    const refused = await it.tries("tidy");
    assert(refused, "cut off: tidy must not claim it elsewhere");
    assertStringIncludes(refused, "abandon=", "cut off: it can be given up");
    assertEquals(place()?.state, "making", "cut off: it must stay known");
    await it.move("one");
    await it.must("cut off: tidy must remove it", it.tries("tidy"));
    assertEquals(place()?.state, "removed", "cut off: it is gone");
    const left = await Array.fromAsync(
      Deno.readDir(`${it.host.machine}/work`),
    );
    assertEquals(left, [], "cut off: nothing may be left");
  });
  for (const method of ["tidy", "prepare"] as const) {
    await world(async (it) => {
      const { aside } = await cutOff(it);
      const { path } = it.host;
      const others = [".making-other", ".removing-other", ".txt", "0"];
      for (const other of others) {
        await Deno.mkdir(path + other);
        await Deno.writeTextFile(`${path + other}/mine`, "mine");
      }
      await it.host.leaseFolder("moved/wi-1");
      await it.host.acquire(it.plan);
      if (method === "tidy") await it.host.release(it.plan);
      const run = method === "tidy" ? it.tries("tidy") : it.prepare();
      await it.must(`cut off: ${method} with another folder leased`, run);
      assertEquals(
        await there(aside),
        false,
        `cut off: ${method} must remove it from the folder before`,
      );
      for (const other of others) {
        assert(
          await there(`${path + other}/mine`),
          `cut off: ${method} must leave what it did not make: ${other}`,
        );
      }
    });
  }

  // Who gave up a workspace stays known, also when its making was cut off.
  await world(async (it) => {
    const { host, plan } = it;
    const place = () =>
      host.records.get("place-main")?.attributes as
        | { id: string; state: string; abandoned?: unknown }
        | undefined;
    // One with a new settings record first, then one that gets further.
    for (let n = 0; n < 9 && place()?.state !== "making"; n++) {
      await host.killed("prepare", { subject: plan }, 3, true);
    }
    assertEquals(place()?.state, "making", "making: it must say so before");
    const { id } = place()!;
    await it.move("two");
    await it.nextTurn();
    const args = { subject: plan, abandon: id };
    assert(await host.killed("prepare", args, 2, true));
    const { id: given, state, abandoned } = place()!;
    assertEquals([given, state], [id, "abandoned"], "abandon: it is kept");
    assert(abandoned, "abandon: who did it must be kept");
    await it.must("abandon: again", it.prepare({ abandon: id }));
  });

  // tidy: removes it, and never something that was not saved.
  await world(async (it) => {
    const { host } = it;
    await it.must("tidy: without a workspace", it.tries("tidy"));
    await it.must("prepare: it must make a workspace", it.prepare());
    assert(await it.tries("tidy"), "tidy: a leased workspace must be refused");
    const between = async (leave: () => Promise<unknown>, what: string) => {
      await leave();
      await host.release(it.plan);
      assert(await it.tries("tidy"), `tidy: ${what} must stop it`);
      assert(await there(host.path), `tidy: ${what} must not be removed`);
      await host.acquire(it.plan);
      await it.must("prepare: again", it.prepare());
    };
    await between(() => it.work("first"), "a commit that was not saved");
    await it.must("save: it must save the workspace", it.save());
    const file = `${host.path}/mine.txt`;
    await between(
      () => Deno.writeTextFile(file, "mine\n"),
      "a file that is in no commit",
    );
    await Deno.remove(file);
    await it.must("save: it must save the workspace", it.save());
    await host.release(it.plan);
    await it.move("two");
    assert(await it.tries("tidy"), "tidy: it must not claim it elsewhere");
    await it.move("one");
    await it.must("tidy: a saved workspace must be removed", it.tries("tidy"));
    assertEquals(
      await Array.fromAsync(Deno.readDir(`${host.machine}/work`)),
      [],
      "tidy: nothing may be left",
    );
    await it.must("tidy: again", it.tries("tidy"));
    await host.acquire(it.plan);
    await it.must("tidy: it can be made again after that", it.prepare());
    // By then the lease may name another folder than the one it was made in.
    const { path } = host;
    await it.must("save: it must save the workspace", it.save());
    await host.release(it.plan);
    await host.leaseFolder("moved/wi-1");
    await host.acquire(it.plan);
    await host.release(it.plan);
    await it.must("tidy: where it was made counts", it.tries("tidy"));
    assertEquals(await there(path), false, "tidy: the first folder must go");
  });

  // killed: before any write, and whatever swamp lost, the next run goes on.
  for (const keeps of [true, false]) {
    let kills = 0;
    const killing = async (
      it: World,
      method: string,
      args: () => Record<string, unknown>,
      again: () => Promise<string | undefined>,
      n: number,
    ) => {
      if (await it.host.killed(method, args(), n, keeps)) kills++;
      await it.must(
        `killed: ${method} must go on after a kill before write ${n}, with its records ${
          keeps ? "kept" : "lost"
        }`,
        again(),
      );
    };
    // Each has a world of its own, so they need not wait for one another.
    await Promise.all([1, 2, 3, 4].map((n) =>
      world(async (it) => {
        const { host, plan } = it;
        await host.run("open");
        await killing(it, "prepare", () => ({ subject: plan }), it.prepare, n);
        assertEquals(
          (await it.held() as Record<string, unknown>).at,
          it.base,
          "killed: the workspace must be at the base",
        );
        const commit = await it.work("first");
        const before = await it.held();
        await killing(it, "save", () => ({ subject: plan }), it.save, n);
        const subject = () => ({ subject: host.current("commit") });
        await killing(it, "push", subject, it.push, n);
        assertEquals(
          [await it.held(), (await it.branches())["wi-1"]],
          [before, commit],
          "killed: the work must be there and on the remote",
        );
        await host.release(plan);
        await killing(it, "tidy", () => ({}), () => it.tries("tidy"), n);
        assertEquals(
          await Array.fromAsync(Deno.readDir(`${host.machine}/work`)),
          [],
          "killed: tidy must leave nothing",
        );
      })
    ));
    assert(kills >= 7, `killed: only ${kills} runs were killed`);
  }

  // kept: a file that swamp lost is saved anew, as long as the work is there.
  await world(async (it) => {
    const { host } = it;
    await it.must("prepare: it must make a workspace", it.prepare());
    const commit = await it.work("first");
    await it.must("save: it must save the workspace", it.save());
    const files = host.files.length;
    await it.must("save: again", it.save());
    assertEquals(host.files.length, files, "kept: the same is not saved twice");
    host.files.at(-1)!.content = new Uint8Array();
    await it.must("kept: a lost file must be saved anew", it.save());
    await it.nextTurn();
    await it.move("two");
    await it.must("kept: another machine must get it", it.prepare());
    assertEquals(
      await gitIn(host.path, "rev-parse", "HEAD"),
      commit,
      "kept: another machine must be at the commit",
    );
  });

  // in use: whatever happens to later saves, the file that the record of the
  // last one names stays as it is, and another machine gets the work from it.
  await world(async (it) => {
    const { host, plan } = it;
    await it.must("prepare: it must make a workspace", it.prepare());
    const commit = await it.work("first");
    await it.must("save: it must save the workspace", it.save());
    const record = () =>
      host.records.get("save-main")!.attributes as {
        commit: string;
        file: { name: string; version: number };
      };
    const { file } = record();
    const inUse = () =>
      host.files.find(({ name, version }) =>
        name === file.name && version === file.version
      )?.content;
    const before = inUse();
    assert(before, "in use: the record must name the file");
    const stays = (what: string) => {
      assertEquals(record().commit, commit, what);
      assertEquals(inUse(), before, `in use: ${what} must not cost it`);
    };
    await it.must("save: the same again", it.save());
    stays("a repeated save");
    let [made, last] = [0, host.files.at(-1)];
    for (let round = 0; round < 7; round++) {
      await it.work(`later ${round}`);
      // Before each of its writes, and so also between the file and the record.
      for (let n = 1; n <= 4; n++) {
        const isKilled = await host.killed("save", { subject: plan }, n, true);
        if (!isKilled || record().commit !== commit) {
          throw new Error(`in use: a save must have at least ${n} writes`);
        }
        if (host.files.at(-1) !== last) {
          [made, last] = [
            made + 1,
            host.files.at(-1),
          ];
        }
        stays("a killed save");
        if (made > round) break;
      }
      let shown = 0;
      host.beforeCall = async (call) => {
        if (call !== `${LEASE}.show` || ++shown < 2) return;
        host.beforeCall = () => Promise.resolve();
        await it.nextTurn();
      };
      assert(await it.save(), "lost: a lease that was lost must stop a save");
      stays("a refused save");
      await it.must("prepare: again", it.prepare());
    }
    assert(made >= 7, `in use: only ${made} killed saves had made a file`);

    await it.move("two");
    await it.nextTurn();
    const refused = await it.prepare();
    const id = refused?.match(/abandon=(\S+?)[\s[]/)?.[1];
    assert(id, "in use: the later work was not saved, and it must say so");
    // damaged: a file that is not what was saved is refused, and not used.
    const damaged = host.files.find(({ name }) => name === file.name)!;
    damaged.content = before.map((byte) => byte ^ 1);
    const said = await it.prepare({ abandon: id });
    assert(said?.includes("not what was saved"), `damaged: it said ${said}`);
    assertEquals(await there(host.path), false, "damaged: nothing is made");
    damaged.content = before;
    await it.must("in use: it can be restored", it.prepare({ abandon: id }));
    assertEquals(
      await gitIn(host.path, "rev-parse", "HEAD"),
      commit,
      "in use: another machine must be at the saved commit",
    );
  });

  // A save that is refused must not leave a file either.
  await world(async (it) => {
    const { host } = it;
    await it.must("prepare: it must make a workspace", it.prepare());
    await it.work("first");
    let shown = 0;
    host.beforeCall = async (call) => {
      if (call !== `${LEASE}.show` || ++shown < 2) return;
      host.beforeCall = () => Promise.resolve();
      await it.nextTurn();
    };
    assert(await it.save(), "lost: a lease that was lost must stop a save");
    assertEquals(
      host.files.length,
      0,
      "lost: a refused save must keep no file",
    );
  });

  // pinned: a run follows the settings it began with, until a repin.
  await world(async (it) => {
    const { host } = it;
    await it.must("prepare: it must make a workspace", it.prepare());
    await it.work("first");
    await it.must("save: it must save the workspace", it.save());
    const swapped = { ...host.settings, pushWhen: "false" };
    host.settings = swapped;
    await it.must("pinned: other settings of a run must not count", it.push());
    await host.run("repin", { settings: swapped });
    assert(await it.push(), "pinned: a repin must count");
  });

  // base: the evidence says where the work started, and nothing else.
  await world(async (it) => {
    const { host } = it;
    await gitIn(it.remote, "branch", "release", "main");
    await it.must("prepare: it must make a workspace", it.prepare());
    await it.work("first");
    await it.must("save: it must save the workspace", it.save());
    await host.run("repin", {
      settings: { ...host.settings, base: "release" },
    });
    assert(await it.push(), "base: another base after the start is refused");
    assertEquals(
      await it.branches(),
      { main: it.base, release: it.base },
      "base: a refused push must change nothing at the remote",
    );
  });
}
