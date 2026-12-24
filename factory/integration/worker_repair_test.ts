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

import { assertEquals, assertStringIncludes } from "@std/assert";
import { join } from "@std/path";
import type { Repo } from "./harness.ts";
import {
  COST,
  DONE,
  FAILED,
  LIMITED,
  placeAgent,
  startsOf,
} from "../slots/worker-agent/testing/stand_in.ts";
import {
  checksFor,
  countsUp,
  gitIn,
  outcomeOf,
  readyToWork,
  withRepo,
  workOn,
} from "./worker/set_up.ts";

const ITEM = "acme-1";
const WORKER = `${ITEM}-worker`;

const verify = async (repo: Repo, repairWith?: string) => {
  const { ok, output } = await repo.verify(
    ITEM,
    "commit",
    [`${ITEM}-tests`],
    repairWith,
  );
  assertEquals(ok, true, output);
  return await outcomeOf(repo, ITEM);
};
const digestOf = async (repo: Repo) =>
  String((await repo.data(ITEM, "subject-commit")).digest);

Deno.test("verify has the worker repair until the checks pass, and the gate opens on the last commit", () =>
  withRepo(async (repo) => {
    const { plan, checkout, base } = await readyToWork(repo, ITEM);
    await countsUp(repo, ITEM, 3);
    await repo.run(WORKER, "work", { subject: plan });
    const { result } = await verify(repo, WORKER);
    assertEquals([result, await startsOf(repo.dir)], ["pass", 3]);

    const log = await gitIn(checkout, "log", "--format=%H");
    const [last, second, first, root] = log.split("\n");
    assertEquals([await digestOf(repo), root], [last, base]);
    const work = await workOn(repo, ITEM, "commit");
    assertEquals(
      [
        work?.outcome,
        (work?.repairs as { commit: string }).commit,
        work?.spent,
      ],
      ["committed", second, { costUsd: 3 * COST, unknown: 0 }],
    );
    assertStringIncludes(
      await gitIn(checkout, "log", "-1", "--format=%B", second),
      `Factory-Repairs: ${first}`,
    );
    await repo.run(ITEM, "acme_accept");
  }));

Deno.test("work on the same plan repairs a commit whose checks failed, and only finishes one that was not checked", () =>
  withRepo(async (repo) => {
    const { plan } = await readyToWork(repo, ITEM);
    await countsUp(repo, ITEM, 2);
    const work = async () => {
      await repo.run(WORKER, "work", { subject: plan });
      return [await digestOf(repo), await startsOf(repo.dir)];
    };
    const first = await work();
    // As after a crash: nobody has checked it.
    assertEquals(await work(), first);
    assertEquals((await verify(repo)).result, "fail");
    await repo.refused(ITEM, "acme_accept", {}, "needs clean checks");

    const [second, starts] = await work();
    assertEquals([second !== first[0], starts], [true, 2]);
    assertEquals(await work(), [second, 2]);
    assertEquals((await verify(repo)).result, "pass");
    assertEquals(await work(), [second, 2]);
    await repo.run(ITEM, "acme_accept");
  }));

Deno.test("a repair ends at the budget or a usage limit, and verify says so", async (t) => {
  /** What verify says of a first commit, once later agents do this. */
  const ends = (
    script: string,
    attempts: number,
    test: (repo: Repo, said: { result: unknown; why: string }) => Promise<void>,
  ) =>
    withRepo(async (repo) => {
      const { plan } = await readyToWork(repo, ITEM, {
        budget: { usd: 1, minutes: 5, attempts },
      });
      await countsUp(repo, ITEM, 9);
      await repo.run(WORKER, "work", { subject: plan });
      const commit = await digestOf(repo);
      if (script) await placeAgent(repo.dir, script);
      const said = await verify(repo, WORKER);
      if (script) assertEquals(await digestOf(repo), commit);
      await repo.refused(ITEM, "acme_accept", {}, "needs clean checks");
      await test(repo, said);
    });
  const parts: Record<string, () => Promise<void>> = {
    "at the third round": () =>
      ends("", 9, async (repo, { result, why }) => {
        assertEquals([result, await startsOf(repo.dir)], ["fail", 4]);
        assertStringIncludes(why, "limit of three repair rounds");
      }),
    "at budget.attempts": () =>
      ends(FAILED, 2, async (repo, { result, why }) => {
        assertEquals([result, await startsOf(repo.dir)], ["fail", 2]);
        assertStringIncludes(why, "All 2 attempts");
        // It was refused once, and not again in a third round.
        const { tries } = await workOn(repo, ITEM, "commit", "repair") ?? {};
        const refused = (tries as { ran: boolean }[]).filter((t) => !t.ran);
        assertEquals(refused.length, 1);
        // The work is still proven, and the repair says why it failed.
        assertEquals(
          (await workOn(repo, ITEM, "commit"))?.outcome,
          "committed",
        );
        const repair = await workOn(repo, ITEM, "commit", "repair");
        assertStringIncludes(String(repair?.reason), "All 2 attempts");
        assertStringIncludes(String(repair?.reason), "It could not");
        assertEquals(repair?.spent, { costUsd: 2 * COST, unknown: 0 });
      }),
    "at a usage limit": () =>
      ends(LIMITED, 9, async (repo, { result, why }) => {
        assertEquals([result, await startsOf(repo.dir)], ["attention", 2]);
        assertStringIncludes(why, "usage limit");
      }),
  };
  await Promise.all(
    Object.entries(parts).map(([name, fn]) =>
      // They run side by side, which Deno allows only without the sanitizers.
      t.step({
        name,
        fn,
        sanitizeOps: false,
        sanitizeResources: false,
        sanitizeExit: false,
      })
    ),
  );
});

Deno.test("a repair that touches the plan, setup's inputs or anything out of scope is refused before its commit", () =>
  withRepo(async (repo) => {
    const { plan, checkout } = await readyToWork(repo, ITEM, {
      setup: ["true"],
      setupInputs: ["setup.sh"],
      budget: { usd: 1, minutes: 5, attempts: 9 },
    });
    await countsUp(repo, ITEM, 9);
    await repo.run(WORKER, "work", { subject: plan });
    const commit = await gitIn(checkout, "rev-parse", "HEAD");
    assertEquals((await verify(repo)).result, "fail");
    for (const file of ["plan.md", "setup.sh", "other/file"]) {
      await placeAgent(
        repo.dir,
        `mkdir -p other; echo 9 >tracked.txt; echo x >"${file}"; exit 0`,
      );
      await repo.refused(
        ...[WORKER, "work", { subject: plan }, `outside its scope: "${file}"`],
      );
      assertEquals(
        [
          await gitIn(checkout, "rev-parse", "HEAD"),
          await gitIn(checkout, "status", "--porcelain"),
          await digestOf(repo),
        ],
        [commit, "", commit],
      );
    }
  }));

Deno.test("verify repairs on the remote worker that a stage names", () =>
  withRepo(async (repo) => {
    const { plan, checkout } = await readyToWork(repo, ITEM, {}, {
      path: join(repo.dir, "work", ITEM),
      worker: "builder",
    });
    await checksFor(repo, ITEM, 2);
    // The CLI is kept beside the workspace there, so a repair here has none.
    const there = join(repo.dir, "work/.agent-cli");
    await placeAgent(
      there,
      `wc -c <"$here/starts" | tr -d ' ' >tracked.txt; ${DONE}`,
    );
    const step = (name: string, task: string, after?: string) =>
      `      - name: ${name}
${
        after
          ? `        dependsOn: [{ step: ${after}, condition: { type: succeeded } }]\n`
          : ""
      }        labels: { role: builder }
        writes: true
        task: ${task}
`;
    await repo.workflow(
      "stage",
      "jobs:\n  - name: build\n    steps:\n" +
        step(
          "work",
          `{ type: behavior, behavior: ${WORKER}, methodName: work, inputs: { subject: "${plan}" } }`,
        ) +
        step(
          "verify",
          `{ type: workflow, workflowIdOrName: "@swamp/factory/verify", inputs: { item: ${ITEM}, kind: commit, checkers: [${ITEM}-tests], repairWith: ${WORKER} } }`,
          "work",
        ),
    );
    await repo.withRemote("role=builder", async (run) => {
      const { ok, output } = await run("workflow", "run", "stage");
      if (!ok) throw new Error(output);
    });
    assertEquals(
      [(await outcomeOf(repo, ITEM)).result, await startsOf(there)],
      ["pass", 2],
    );
    assertEquals(
      await digestOf(repo),
      await gitIn(checkout, "rev-parse", "HEAD"),
    );
    await repo.run(ITEM, "acme_accept");
  }));
