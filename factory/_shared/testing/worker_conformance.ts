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
import { assertPinned } from "./pinned.ts";
import { WorkerHost, type WorkerHostOptions } from "./worker_host.ts";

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
      budget: { minutes: number; attempts: number };
    },
  ): Record<string, unknown>;
  /**
   * Has whatever does the work, in this swamp repository, do one of these:
   * change `tracked.txt`, or fail after it started.
   */
  prepare(repoDir: string, ends: "works" | "fails"): Promise<void>;
  /** How often something that costs was started in this swamp repository. */
  starts(repoDir: string): Promise<number>;
  /** What one start costs. */
  readonly costUsd?: number;
}

const COMMON = {
  lease: "lease-wi-1",
  approvedWhen: "notes.plan.steps == 1",
  budget: { minutes: 5, attempts: 2 },
};

/**
 * `worker@1`: everything a filler of the worker slot must do, run in memory
 * against the real item, plan, lease and evidence. It needs git.
 */
export async function assertWorkerConformance(test: WorkerCase): Promise<void> {
  const { model } = test;

  /** A worker with an approved plan, a held lease and a new checkout. */
  const withWorker = (
    ends: "works" | "fails",
    run: (it: {
      host: WorkerHost;
      subject: string;
      checkout: string;
      first: string;
      head(): Promise<string>;
      starts(): Promise<number>;
      tries(method: string, args?: Record<string, unknown>): Promise<
        string | undefined
      >;
      untouched(rule: string): Promise<void>;
    }) => Promise<void>,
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

  /** What a kill can cost: on a bucket, all that the run had saved. */
  const loseRecords = ({ records }: WorkerHost) => {
    for (const name of [...records.keys()]) {
      if (name !== SETTINGS_NAME) records.delete(name);
    }
  };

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
    assertEquals(
      data?.spent,
      { costUsd: 0, unknown: 1 },
      "killed: what it cost must be said to be unknown",
    );
  }, { common: { budget: { minutes: 5, attempts: 1 } } });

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
