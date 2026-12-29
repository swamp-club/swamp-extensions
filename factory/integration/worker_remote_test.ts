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
import { join } from "@std/path";
import {
  COST,
  DONE,
  placeAgent,
  startsOf,
} from "../slots/worker-agent/testing/stand_in.ts";
import { until } from "./harness.ts";
import {
  gitIn,
  readyToWork,
  SETTINGS,
  there,
  withRepo,
  workOn,
} from "./worker/set_up.ts";

const ITEM = "acme-1";
const STEP = `inputs:
  properties:
    subject: { type: string }
  required: [subject]
jobs:
  - name: work
    steps:
      - name: work
        labels: { role: builder }
        writes: true
        task:
          type: behavior
          behavior: ${ITEM}-worker
          methodName: work
          inputs: { subject: "\${{ inputs.subject }}" }
`;

Deno.test("on a remote worker: works there, and tells the item here", () =>
  withRepo(async (repo) => {
    const checkout = join(repo.dir, "work", ITEM);
    const { plan, base } = await readyToWork(repo, ITEM, {}, {
      path: checkout,
      worker: "builder",
    });
    await repo.workflow("remote", STEP);
    // Only that machine has the agent's CLI.
    await placeAgent(
      repo.builder,
      `echo changed >tracked.txt; ${DONE}`,
    );
    await repo.withRemote("role=builder", async (run) => {
      const { ok, output } = await run(
        ...["workflow", "run", "remote", "--input", `subject=${plan}`],
      );
      if (!ok) throw new Error(output);
    });
    const head = await gitIn(checkout, "rev-parse", "HEAD");
    assertEquals(await gitIn(checkout, "rev-parse", "HEAD^"), base);
    const { subject } = await repo.data(ITEM, "subject-commit");
    assertEquals(subject, `commit:${ITEM}@${head}#1`);
    const work = await workOn(repo, ITEM, "commit");
    assertEquals(work?.paths, ["tracked.txt"]);
  }));

Deno.test("on a remote worker: a lost connection is told apart from a failure, and says how long its agent worked", () =>
  withRepo(async (repo) => {
    const checkout = join(repo.dir, "work", ITEM);
    const { plan } = await readyToWork(repo, ITEM, {
      budget: { ...SETTINGS.budget, attempts: 1, cutOffs: 1 },
    }, { path: checkout, worker: "builder" });
    await repo.workflow("remote", STEP);
    const { builder } = repo;
    await placeAgent(builder, "sleep 300");
    await repo.withRemote("role=builder", async (run, line) => {
      const work = () =>
        run(...["workflow", "run", "remote", "--input", `subject=${plan}`]);
      const first = work();
      await until("the agent works", async () => await startsOf(builder) === 1);
      await new Promise((resolve) => setTimeout(resolve, 2_000));
      line.cut();
      await until(
        "how it ended is kept",
        () => there(join(checkout, ".git/refs/factory/ended")),
      );
      line.mend();
      assert(!(await first).ok);

      await placeAgent(builder, `echo changed >tracked.txt; ${DONE}`);
      const { ok, output } = await work();
      assert(ok, output);
    });
    const { tries, spent } = await workOn(repo, ITEM, "commit") as {
      tries: {
        outcome: string;
        reason?: string;
        usage?: { durationMs?: number; costUsd?: number };
      }[];
      spent: unknown;
    };
    assertEquals(tries.map(({ outcome }) => outcome), ["cut_off", "committed"]);
    const [{ reason, usage }] = tries;
    assert(reason?.startsWith("It was cut off"), reason);
    assert(usage?.durationMs && usage.durationMs >= 2_000);
    assertEquals([usage.costUsd, spent], [
      undefined,
      { costUsd: COST, unknown: 1 },
    ]);
  }));

for (
  // Swamp keeps a step for a minute without a connection, then its run fails.
  const [what, seconds, isLost] of [
    [
      "a short cut before the agent starts, and after its commit, ends no run",
      1,
      false,
    ],
    [
      "a connection lost before the agent starts, or after its commit, costs no attempt",
      75,
      true,
    ],
  ] as const
) {
  Deno.test(`on a remote worker: ${what}`, () =>
    withRepo(async (repo) => {
      const checkout = join(repo.dir, "work", ITEM);
      const { builder } = repo;
      const waits = join(repo.dir, "waits");
      const { plan, base } = await readyToWork(repo, ITEM, {
        budget: { ...SETTINGS.budget, attempts: 1 },
        setup: [
          "sh",
          "-c",
          `[ -e "${waits}" ] || { : >"${waits}"; sleep ${isLost ? 300 : 10}; }`,
        ],
        setupInputs: [],
      }, { path: checkout, worker: "builder" });
      await repo.workflow("remote", STEP);
      // Slow to move the checkout, so the line can be cut after the commit.
      await placeAgent(
        builder,
        `mkdir src; i=0; while [ $i -lt 1500 ]; do echo $i >src/$i; i=$((i+1)); done; ${DONE}`,
      );
      await repo.withRemote("role=builder", async (run, line) => {
        const work = () =>
          run(...["workflow", "run", "remote", "--input", `subject=${plan}`]);
        const cutWhen = async (
          what: string,
          path: string,
          running: Promise<{ output: string }>,
        ) => {
          const early = running.then(({ output }) => {
            throw new Error(`It ended before ${what}: ${output}`);
          });
          await Promise.race([until(what, () => there(path)), early]);
          early.catch(() => {});
          line.cut();
          await new Promise((resolve) => setTimeout(resolve, seconds * 1_000));
          line.mend();
        };
        let running = work();
        await cutWhen("setup runs", waits, running);
        if (isLost) {
          assert(!(await running).ok);
          assertEquals(await startsOf(builder), 0);
          running = work();
        }
        await cutWhen(
          "the commit is kept",
          join(checkout, ".git/refs/factory/work"),
          running,
        );
        const { ok, output } = await running;
        if (!isLost) return assert(ok, output);
        const last = await work();
        assert(last.ok, last.output);
      });
      assertEquals(await startsOf(builder), 1);
      assertEquals(await gitIn(checkout, "rev-parse", "HEAD^"), base);
      const work = await workOn(repo, ITEM, "commit");
      assertEquals(work?.spent, { costUsd: COST, unknown: 0 });
    }));
}
