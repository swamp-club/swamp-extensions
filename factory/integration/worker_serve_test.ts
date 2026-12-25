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
  DONE,
  placeAgent,
  startsOf,
} from "../slots/worker-agent/testing/stand_in.ts";
import { type Shared, until } from "./harness.ts";
import {
  checksFor,
  gitIn,
  outcomeOf,
  readyToWork,
  SETTINGS,
  withRepo,
  workOn,
} from "./worker/set_up.ts";

const ITEM = "acme-1";
const WORKER = `${ITEM}-worker`;
const step = (task: string) =>
  `inputs:
  properties:
    subject: { type: string }
  required: [subject]
jobs:
  - name: stage
    steps:
      - name: step
        labels: { role: builder }
        writes: true
        task: ${task}
`;

/**
 * Serve is killed while the agent works on a remote worker. With one attempt
 * for the work and one for a repair, `cutOffs` keeps both.
 */
const crashing = (shared?: Shared) =>
  withRepo(async (repo) => {
    const checkout = join(repo.dir, "work", ITEM);
    const { plan } = await readyToWork(repo, ITEM, {
      budget: { ...SETTINGS.budget, attempts: 2, cutOffs: 1 },
    }, { path: checkout, worker: "builder" });
    await checksFor(repo, ITEM, 3);
    await repo.workflow(
      "build",
      step(
        `{ type: behavior, behavior: ${WORKER}, methodName: work, inputs: { subject: "\${{ inputs.subject }}" } }`,
      ),
    );
    await repo.workflow(
      "check",
      step(
        `{ type: workflow, workflowIdOrName: "@swamp/factory/verify", inputs: { item: ${ITEM}, kind: commit, checkers: [${ITEM}-tests], repairWith: ${WORKER} } }`,
      ),
    );
    const { builder } = repo;
    await placeAgent(builder, "sleep 60");
    await repo.withRemote("role=builder", async (run, _line, restart) => {
      const start = (workflow: string) =>
        run("workflow", "run", workflow, "--input", `subject=${plan}`);
      const cut = start("build");
      await until("the agent works", async () => await startsOf(builder) === 1);
      await restart();
      assert(!(await cut).ok);

      // Its second start makes a commit that fails, and the third repairs it.
      await placeAgent(
        builder,
        `wc -c <"$here/starts" | tr -d ' ' >tracked.txt; ${DONE}`,
      );
      for (const workflow of ["build", "check"]) {
        const { ok, output } = await start(workflow);
        assert(ok, output);
      }
    });
    assertEquals(
      [(await outcomeOf(repo, ITEM)).result, await startsOf(builder)],
      ["pass", 3],
    );
    assertEquals(
      (await repo.data(ITEM, "subject-commit")).digest,
      await gitIn(checkout, "rev-parse", "HEAD"),
    );
    const work = await workOn(repo, ITEM, "commit", "repair") ??
      await workOn(repo, ITEM, "commit");
    const { tries, spent } = work as {
      tries: { outcome: string; reason?: string }[];
      spent: { unknown: number };
    };
    assertEquals(tries.map(({ outcome }) => outcome), [
      "cut_off",
      "committed",
      "committed",
    ]);
    assert(tries[0].reason?.startsWith("It was cut off"), tries[0].reason);
    assertEquals(spent.unknown, 1);
  }, shared);

const NAME =
  "serve killed while a remote agent works: the plan and its repair still get their attempts";
Deno.test(NAME, () => crashing());

const datastores = JSON.parse(
  Deno.env.get("FACTORY_TEST_DATASTORES") ?? "[]",
) as Extract<Shared, { source: string }>[];
for (const { type, source, config } of datastores) {
  Deno.test(`on ${type}: ${NAME}`, () =>
    crashing({
      type,
      source,
      config: { ...config, prefix: `serve-${crypto.randomUUID()}` },
    }));
}
