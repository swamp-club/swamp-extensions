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

import { assert, assertEquals } from "@std/assert";
import { parseSubject } from "../lib/subject.ts";
import { SETTINGS_NAME } from "../lib/settings.ts";
import { gitIn, newRepository } from "./checker_conformance.ts";
import type { LedgerModel } from "./ledger_host.ts";
import { withFolder } from "./outside_temporary.ts";
import { assertFirstNeverMasked, assertNeverMasked } from "./masked.ts";
import { assertPinned } from "./pinned.ts";
import { WorkerHost, type WorkerHostOptions } from "./worker_host.ts";

type Ends = "works" | "fails" | "limited";

export interface WorkerCase {
  readonly model: LedgerModel;
  /**
   * Its settings for these of the contract's own. It may change every file of
   * a repository that has only `tracked.txt`, and nothing that costs is started
   * by them alone.
   */
  settings(
    common: {
      lease: string;
      approvedWhen: string;
      budget: { minutes: number; attempts: number; cutOffs?: number };
    },
  ): Record<string, unknown>;
  /**
   * Has whatever does the work, in this swamp repository, do one of these:
   * change `tracked.txt` into something new each time, fail after it started,
   * or be stopped by a usage limit after it started.
   */
  prepare(repoDir: string, ends: Ends): Promise<void>;
  /** How often something that costs was started in this swamp repository. */
  starts(repoDir: string): Promise<number>;
  /** What one start costs. */
  readonly costUsd?: number;
}

const COMMON: Parameters<WorkerCase["settings"]>[0] = {
  lease: "lease-wi-1",
  approvedWhen: "notes.plan.steps == 1",
  budget: { minutes: 5, attempts: 2 },
};

interface It {
  host: WorkerHost;
  subject: string;
  checkout: string;
  first: string;
  head(): Promise<string>;
  starts(): Promise<number>;
  /** Has the next ones end so. */
  ends(how: Ends): Promise<void>;
  tries(
    method: string,
    args?: Record<string, unknown>,
  ): Promise<string | undefined>;
  untouched(rule: string): Promise<void>;
}

/** A worker with an approved plan, a held lease and a new checkout. */
function workers(test: WorkerCase) {
  const { model } = test;
  return (
    ends: Ends,
    run: (it: It) => Promise<void>,
    { common = {}, held = true, ...options }: {
      common?: Partial<typeof COMMON>;
      held?: boolean;
    } & Partial<WorkerHostOptions> = {},
  ) =>
    withFolder(async (repoDir) => {
      const checkout = `${repoDir}/work/wi-1`;
      await Deno.mkdir(checkout, { recursive: true });
      const first = await newRepository(checkout);
      await test.prepare(repoDir, ends);
      const settings = test.settings({ ...COMMON, ...common });
      const host = new WorkerHost({ model, settings, repoDir, ...options });
      const subject = await host.write("change tracked.txt");
      if (held) await host.acquire(subject);
      const head = () => gitIn(checkout, "rev-parse", "HEAD");
      await run({
        host,
        subject,
        checkout,
        first,
        head,
        starts: () => test.starts(repoDir),
        ends: (how) => test.prepare(repoDir, how),
        tries: async (method, args = { subject }) => {
          try {
            await host.run(method, args);
          } catch (error) {
            return (error as Error).message;
          }
        },
        untouched: async (rule) => {
          assertEquals(
            [await head(), await gitIn(checkout, "status", "--porcelain")],
            [first, ""],
            `${rule}: the workspace must stay as it was`,
          );
          assertEquals(
            host.current("commit"),
            undefined,
            `${rule}: there must be no commit on the item`,
          );
        },
      });
    });
}

/** What a kill can cost: on a bucket, all that the run had saved. */
/** What a run that swamp never heard of leaves: the settings, and no more. */
export const loseRecords = ({ records }: WorkerHost) => {
  for (const name of [...records.keys()]) {
    if (name !== SETTINGS_NAME) records.delete(name);
  }
};

/**
 * `worker@1`: everything a filler of the worker slot must do, run in memory
 * against the real item, plan, lease and evidence. It needs git.
 */
export async function assertWorkerConformance(test: WorkerCase): Promise<void> {
  const { model } = test;

  const withWorker = workers(test);

  for (
    const method of ["open", "work", "tidy", "repin"]
  ) assert(model.methods[method], `methods: there is no "${method}"`);

  await withWorker("works", async (it) => {
    const { host, subject, checkout, first } = it;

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

    // subject: only the item's current plan.
    const old = subject;
    const current = await host.write("change tracked.txt, please");
    await host.release(old);
    await host.acquire(current);
    const commit = `commit:wi-1@${"0".repeat(40)}#1`;
    for (const wrong of [old, commit, "not a subject"]) {
      assert(
        await it.tries("work", { subject: wrong }),
        `subject: "${wrong}" must be refused`,
      );
    }
    assertEquals(
      await it.starts(),
      0,
      "subject: a refused one must cost nothing",
    );
    await it.untouched("subject");

    // work: one commit on the last, which the workspace is at.
    assertEquals(
      await it.tries("work", { subject: current }),
      undefined,
      "work: an approved plan in a held lease must be carried out",
    );
    const made = host.current("commit");
    assert(made, "work: the commit must be the item's current one");
    const { digest } = parseSubject(made);
    assertEquals(
      [
        await gitIn(checkout, "log", "--format=%H"),
        await gitIn(checkout, "status", "--porcelain"),
      ],
      [`${digest}\n${first}`, ""],
      "work: the workspace must be at the one new commit, with nothing changed",
    );

    // evidence: whose work it is, for which plan, and at what cost.
    const work = await host.work(made);
    assert(work, "evidence: there must be evidence of work on the commit");
    const { data } = work;
    assertEquals(
      [data.outcome, data.plan, data.commit, data.paths],
      ["committed", current, digest, ["tracked.txt"]],
      "evidence: it must say the outcome, plan, commit and changed paths",
    );
    const by = data.by as Record<string, unknown>;
    assert(
      by.kind !== "person" && by.id === host.name,
      `evidence: it must name the worker, not ${by.kind} "${by.id}"`,
    );
    assertEquals(
      data.spent,
      test.costUsd === undefined
        ? { costUsd: 0, unknown: 1 }
        : { costUsd: test.costUsd, unknown: 0 },
      "evidence: it must say what was spent, or that it is not known",
    );
    assertEquals(
      host.item.noteOf("evidence", "commit")?.summary?.missing,
      [],
      "evidence: it must be a receipt for the worker's own record",
    );

    // repeat: the same plan again is the same commit, and costs nothing.
    assertEquals(
      await it.tries("work", { subject: current }),
      undefined,
      "repeat: doing it again must succeed",
    );
    assertEquals(
      [await it.starts(), await it.head(), host.current("commit")],
      [1, digest, made],
      "repeat: doing it again must change nothing and cost nothing",
    );
  });

  // approved: the team's rule decides, and one that breaks says no.
  for (const approvedWhen of ["false", "notes.plan.nothing == 1"]) {
    await withWorker("works", async (it) => {
      assert(
        await it.tries("work"),
        "approved: a plan that is not approved must be refused",
      );
      assertEquals(
        await it.starts(),
        0,
        "approved: a refusal must cost nothing",
      );
      await it.untouched("approved");
    }, { common: { approvedWhen } });
  }

  // lease: held for this plan, and for long enough.
  for (const how of [{ held: false }, { term: 5 }]) {
    await withWorker("works", async (it) => {
      assert(
        await it.tries("work"),
        `lease: ${
          how.term ? "one that could run out" : "work without it"
        } must be refused`,
      );
      assertEquals(await it.starts(), 0, "lease: a refusal must cost nothing");
      await it.untouched("lease");
    }, how);
  }

  // lost: whoever lost the lease commits nothing.
  await withWorker("works", async (it) => {
    const { host, subject } = it;
    host.beforeCall = async (call) => {
      if (call !== "lease-wi-1.show" || await it.starts() === 0) return;
      host.beforeCall = () => Promise.resolve();
      await host.release(subject);
      await host.acquire(subject);
    };
    assert(
      await it.tries("work"),
      "lost: work whose lease was lost meanwhile must fail",
    );
    await it.untouched("lost");
  });

  // dirty: what somebody left in the workspace is theirs.
  await withWorker("works", async (it) => {
    await Deno.writeTextFile(`${it.checkout}/mine.txt`, "mine\n");
    assert(
      await it.tries("work"),
      "dirty: a workspace with changes must be refused",
    );
    assertEquals(
      [await it.starts(), await it.head()],
      [0, it.first],
      "dirty: a refusal must cost nothing and commit nothing",
    );
    await Deno.remove(`${it.checkout}/mine.txt`);
    await it.untouched("dirty");
  });

  // failed: it stops the stage, changes nothing, and what it cost is known.
  await withWorker("fails", async (it) => {
    const { host, subject } = it;
    for (const n of [1, 2]) {
      assert(await it.tries("work"), "failed: work that failed must throw");
      await it.untouched("failed");
      const { data } = await host.work(subject) ?? {};
      assertEquals(
        [data?.outcome, data?.spent],
        [
          "failed",
          test.costUsd === undefined
            ? { costUsd: 0, unknown: n }
            : { costUsd: n * test.costUsd, unknown: 0 },
        ],
        "failed: there must be evidence on the plan of all that was spent",
      );
      assert(data?.reason, "failed: it must say why");
    }
    // attempts: no more than the budget says.
    assert(await it.tries("work"), "attempts: one too many must be refused");
    assertEquals(
      await it.starts(),
      2,
      "attempts: one too many must cost nothing",
    );
    await host.run("tidy");
  });

  // killed: an attempt counts, also when swamp lost what it had saved.
  await withWorker("fails", async (it) => {
    assert(await it.tries("work"), "failed: work that failed must throw");
    loseRecords(it.host);
    assert(await it.tries("work"), "killed: one too many must be refused");
    assertEquals(
      await it.starts(),
      1,
      "killed: an attempt must count when swamp lost its records",
    );
    const { data } = await it.host.work(it.subject) ?? {};
    const { costUsd, unknown } = data?.spent as {
      costUsd: number;
      unknown: number;
    };
    assert(
      unknown === 1 || (unknown === 0 && costUsd === test.costUsd),
      "killed: what it cost must be known, or be said to be unknown",
    );
  }, { common: { budget: { minutes: 5, attempts: 1 } } });

  // cutOffs: they add so many starts at most, whatever swamp lost.
  await withWorker("fails", async (it) => {
    for (let n = 0; n < 5; n++) {
      assert(await it.tries("work"), "failed: work that failed must throw");
      loseRecords(it.host);
    }
    const starts = await it.starts();
    assert(
      starts >= 1 && starts <= 3,
      `cutOffs: attempts and cutOffs allow 3 starts, and not ${starts}`,
    );
  }, { common: { budget: { minutes: 5, attempts: 1, cutOffs: 2 } } });

  // finish: work that was cut off after its commit is not paid for twice.
  for (
    const { cut, lost } of ["wi-1.advance", "wi-1-evidence.record"]
      .flatMap((cut) => [{ cut, lost: false }, { cut, lost: true }])
  ) {
    await withWorker("works", async (it) => {
      const { host } = it;
      host.refuseOnce.add(cut);
      assert(await it.tries("work"), `finish: a refused ${cut} must throw`);
      if (lost) loseRecords(host);
      assertEquals(
        await it.tries("work"),
        undefined,
        "finish: the next one must finish it, also when no attempt is left",
      );
      const made = host.current("commit")!;
      assertEquals(
        [await it.starts(), await it.head()],
        [1, parseSubject(made).digest],
        "finish: it must be the same commit, and nothing started again",
      );
      const { data } = await host.work(made) ?? {};
      assertEquals(
        data?.spent,
        test.costUsd === undefined
          ? { costUsd: 0, unknown: 1 }
          : { costUsd: test.costUsd, unknown: 0 },
        "finish: what the first one cost must still be known",
      );
    }, { common: { budget: { minutes: 5, attempts: 1 } } });
  }

  // pinned: a run by type cannot bring another rule, scope or budget.
  for (const first of ["open", "work"] as const) {
    await withWorker("works", async ({ host, subject, tries }) => {
      await assertPinned(host, {
        first: () =>
          first === "open" ? host.run("open") : host.run("work", { subject }),
        answer: async () => {
          if (await tries("work") === undefined) return "done";
          // Nothing is recorded of a refusal, so its version is read here.
          if (
            [...host.records.keys()].some((name) => name.startsWith("run-"))
          ) {
            host.lastRun.details = {
              settingsVersion: host.records.get(SETTINGS_NAME)?.attributes
                .settingsVersion,
            };
          }
          return "refused";
        },
        swapped: test.settings({ ...COMMON, approvedWhen: "false" }),
        answers: ["done", "refused"],
      });
    }, { common: { budget: { minutes: 5, attempts: 9 } } });
  }

  // masked: no agent and no rule gets what swamp writes in place of a secret.
  await assertNeverMasked({
    model,
    settings: test.settings(COMMON),
    given: "created",
  });
  await withWorker(
    "works",
    ({ host, subject }) =>
      assertFirstNeverMasked(host, () => host.run("work", { subject })),
  );

  // remote: on another machine, what a call answers must be read by version.
  await withWorker("works", async (it) => {
    it.host.remote = true;
    assertEquals(
      await it.tries("work"),
      undefined,
      "remote: it must work where answers name only a record's version",
    );
    assertEquals(
      parseSubject(it.host.current("commit")!).digest,
      await it.head(),
      "remote: the commit must be the item's current one",
    );
  });
}

const BROKEN = {
  severity: "high",
  title: "It is broken",
  location: { path: "tracked.txt", line: 1 },
};

/**
 * `repair@1`: what `verify` can be given as `repairWith` when it is a worker.
 * It says what `worker@1` leaves open: what `work` does once checks failed.
 */
export async function assertRepairConformance(test: WorkerCase): Promise<void> {
  const withWorker = workers(test);
  const spent = (n: number) =>
    test.costUsd === undefined
      ? { costUsd: 0, unknown: n }
      : { costUsd: n * test.costUsd, unknown: 0 };
  const budget = (attempts: number) => ({
    common: { budget: { minutes: 5, attempts } },
  });
  /** A worker whose first commit is made. */
  const withCommit = (
    attempts: number,
    run: (it: It & { made: string; commit: string }) => Promise<void>,
  ) =>
    withWorker("works", async (it) => {
      assertEquals(await it.tries("work"), undefined);
      const made = it.host.current("commit")!;
      await run({ ...it, made, commit: parseSubject(made).digest });
    }, budget(attempts));

  // state: verify asks this before any check runs.
  assert(test.model.methods.state, 'state: there is no "state"');
  const stateOf = async ({ host }: It, subject: string) => {
    await host.run("state", { subject });
    const { repairs, stop, exhausted } =
      host.records.get("state-main")!.attributes;
    assertEquals(repairs, true, "state: it must say that it repairs");
    return { stop, exhausted };
  };

  // repair: a failed check leads to a new commit, by the plan or the commit.
  for (const by of ["plan", "commit"]) {
    await withCommit(2, async (it) => {
      const { host, made, commit, checkout } = it;
      const args = { subject: by === "plan" ? it.subject : made };
      const text = () => Deno.readTextFile(`${checkout}/tracked.txt`);
      const before = await text();
      await host.check({ tests: [] });
      assertEquals(await it.tries("work", args), undefined);
      assertEquals(
        [await it.starts(), host.current("commit")],
        [1, made],
        "clean: with nothing to repair, it must start nothing",
      );

      await host.check({ tests: [BROKEN] });
      assertEquals(
        await it.tries("work", args),
        undefined,
        "repair: a commit whose checks failed must be repaired",
      );
      const next = host.current("commit")!;
      const { digest } = parseSubject(next);
      assertEquals(
        [
          await it.starts(),
          await gitIn(checkout, "log", "--format=%H"),
          await gitIn(checkout, "status", "--porcelain"),
          await text() !== before,
        ],
        [2, `${digest}\n${commit}\n${it.first}`, "", true],
        "repair: it must be one new commit on top of the failed one",
      );
      const { data } = await host.work(next) ?? {};
      assertEquals(
        [
          data?.outcome,
          data?.plan,
          (data?.repairs as { commit?: string })?.commit,
          data?.spent,
        ],
        ["committed", it.subject, commit, spent(2)],
        "repair: its evidence must name the plan, what it repairs and all that was spent",
      );
      // Its own checks have not run yet.
      assertEquals(await it.tries("work", args), undefined);
      assertEquals(
        [await it.starts(), host.current("commit")],
        [2, next],
        "repair: the same call again must start nothing",
      );

      // budget: one for the plan, whatever its attempts are for.
      await host.check({ tests: [BROKEN] });
      assert(
        await it.tries("work"),
        "budget: a repair beyond budget.attempts must be refused",
      );
      assertEquals(
        [await it.starts(), await it.head()],
        [2, digest],
        "budget: a repair beyond budget.attempts must start nothing",
      );
      const { stop, exhausted } = await stateOf(it, next);
      assert(
        exhausted && stop === "",
        "exhausted: state must say why no attempt is left, and not to wait",
      );
      await host.run("repin", {
        settings: test.settings({ ...COMMON, ...budget(9).common }),
      });
      await host.release(it.subject);
      assert(await it.tries("work"), "lease: work without it must be refused");
      assertEquals(
        (await stateOf(it, next)).exhausted,
        "",
        "raised: once the budget was raised, state must not say it is used up",
      );
    });
  }

  // half: nothing is repaired before every checker has answered.
  await withCommit(2, async (it) => {
    await it.host.check({ tests: [BROKEN] }, ["lint"]);
    assertEquals(await it.tries("work"), undefined);
    assertEquals(
      [await it.starts(), it.host.current("commit")],
      [1, it.made],
      "half: with a checker that has not answered, it must start nothing",
    );
  });

  // crash: a repair that was cut off after its commit is not paid for twice.
  for (
    const { cut, lost, by } of ["wi-1.advance", "wi-1-evidence.record"]
      .flatMap((cut) =>
        ["plan", "commit"].flatMap((by) => [
          { cut, by, lost: false },
          { cut, by, lost: true },
        ])
      )
  ) {
    await withCommit(2, async (it) => {
      const { host, made } = it;
      const args = { subject: by === "plan" ? it.subject : made };
      await host.check({ tests: [BROKEN] });
      host.refuseOnce.add(cut);
      assert(
        await it.tries("work", args),
        `crash: a refused ${cut} must throw`,
      );
      if (lost) loseRecords(host);
      assertEquals(
        await it.tries("work", args),
        undefined,
        "crash: the next one must finish the repair",
      );
      const next = host.current("commit")!;
      assertEquals(
        [
          await it.starts(),
          await gitIn(it.checkout, "rev-parse", "HEAD^"),
          await it.head(),
        ],
        [2, it.commit, parseSubject(next).digest],
        "crash: it must be the same commit, and nothing started again",
      );
      assertEquals(
        (await host.work(next))?.data.outcome,
        "committed",
        "crash: there must be evidence of it",
      );
    });
  }

  // foreign: it goes on only from its own newest commit, whatever swamp knows.
  for (const lost of [false, true]) {
    await withCommit(3, async (it) => {
      const { host, checkout } = it;
      if (lost) loseRecords(host);
      await Deno.writeTextFile(`${checkout}/tracked.txt`, "somebody\n");
      await gitIn(checkout, "add", ".");
      await gitIn(checkout, "commit", "--quiet", "--no-gpg-sign", "-m", "mine");
      const theirs = await it.head();
      await host.item.advance("commit", theirs);
      const subject = host.current("commit")!;
      await host.check({ tests: [BROKEN] });
      assert(
        await it.tries("work", { subject }),
        "foreign: a commit somebody else made must be refused",
      );
      assertEquals(
        [await it.starts(), await it.head()],
        [1, theirs],
        "foreign: a refusal must cost nothing and change nothing",
      );
    });
  }

  // failed: it says why on the commit, beside the evidence of the work.
  for (const ends of ["fails", "limited"] as const) {
    await withCommit(3, async (it) => {
      const { host, made } = it;
      await host.check({ tests: [BROKEN] });
      await it.ends(ends);
      const nothing = { stop: "", exhausted: "" };
      assertEquals(
        await stateOf(it, made),
        nothing,
        "state: nothing has stopped it yet",
      );
      assert(
        await it.tries("work", { subject: made }),
        "failed: a repair that failed must throw",
      );
      assertEquals(
        [
          await it.head(),
          host.current("commit"),
          (await host.work(made))?.data.outcome,
        ],
        [it.commit, made, "committed"],
        "failed: the commit and the evidence of the work must stay",
      );
      const { data } = await host.work(made, "repair") ?? {};
      assertEquals(
        [data?.outcome, data?.spent],
        ["failed", spent(2)],
        "failed: there must be evidence of the repair, and of what it cost",
      );
      assert(data?.reason, "failed: it must say why");
      const after = await stateOf(it, made);
      assertEquals(
        [after.stop !== "", after.exhausted],
        [ends === "limited", ""],
        "limit: state must say so after a usage limit, and only then",
      );

      // kept: only an agent that ran shows that the limit is gone.
      await host.release(it.subject);
      assert(await it.tries("work"), "lease: work without it must be refused");
      assertEquals(
        await stateOf(it, made),
        after,
        "kept: a refused call must not clear the usage limit",
      );
      await host.acquire(it.subject);
      await it.ends("works");
      assertEquals(await it.tries("work"), undefined);
      assertEquals(
        await stateOf(it, made),
        nothing,
        "kept: an agent that ran must clear the usage limit",
      );
    });
  }

  // remote: as in `worker@1`.
  await withCommit(2, async (it) => {
    it.host.remote = true;
    await it.host.check({ tests: [BROKEN] });
    assertEquals(
      await it.tries("work"),
      undefined,
      "remote: it must repair where answers name only a record's version",
    );
    assertEquals(await it.starts(), 2, "remote: it must repair");
  });
}
