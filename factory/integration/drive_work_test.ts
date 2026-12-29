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
/** Work that was done is not done, or paid for, again. */
import { assertEquals, assertStringIncludes } from "@std/assert";
import { join } from "@std/path";
import {
  DONE,
  placeAgent,
  startsOf,
} from "../slots/worker-agent/testing/stand_in.ts";
import {
  claimed,
  DRIVE,
  files,
  hold,
  ITEM,
  letGo,
  lines,
  next,
} from "./drive/set_up.ts";
import { type Repo, until } from "./harness.ts";
import { Incidents } from "./process/output_set_up.ts";
import {
  gitIn,
  kill,
  openItem,
  SETTINGS,
  withRepo,
  WORKER,
} from "./worker/set_up.ts";

const step = (name: string, after: string, task: string) =>
  `      - name: ${name}
        dependsOn: [{ step: ${after}, condition: { type: succeeded } }]
        guard: \${{ !steps[?'claim'].outputs.won.orValue(false) }}
        task: ${task}
`;

/** A stage that does this work, and can be held before it moves the item. */
const stage = (work: string, last: string) =>
  `inputs:
  properties: { item: { type: string } }
  required: [item]
jobs:
  - name: stage
    steps:
      - name: claim
        guard: \${{ false }}
        task: { type: behavior, behaviorType: "@swamp/factory/lease", behaviorName: "lease-\${{ inputs.item }}-stage-planning", methodName: claim, inputs: { item: "\${{ inputs.item }}", state: planning } }
${work}` +
  step(
    "held",
    last,
    `{ type: behavior, behaviorType: "@demo/work", behaviorName: "\${{ inputs.item }}-held", methodName: work, inputs: { item: "\${{ inputs.item }}", state: planning } }`,
  ) +
  step(
    "move",
    "held",
    `{ type: behavior, behavior: "\${{ inputs.item }}", methodName: acme_planned }`,
  );

const AGENT = stage(
  step(
    "look",
    "claim",
    `{ type: behavior, behavior: "\${{ inputs.item }}", methodName: summary }`,
  ) +
    step(
      "acquire",
      "look",
      `{ type: behavior, behavior: "lease-\${{ inputs.item }}", methodName: acquire, inputs: { subject: "\${{ steps.look.outputs.subjects.plan }}", stage: { lease: "lease-\${{ inputs.item }}-stage-planning", turn: "\${{ steps.claim.outputs.turn }}" } } }`,
    ) +
    step(
      "work",
      "acquire",
      `{ type: behavior, behavior: "\${{ inputs.item }}-worker", methodName: work, inputs: { subject: "\${{ steps.look.outputs.subjects.plan }}" } }`,
    ),
  "work",
);

/** An item whose stage has an agent do the plan. */
const withAgent = (
  test: (repo: Repo, checkout: string) => Promise<void>,
) =>
  withRepo(async (repo) => {
    for (const [name, source] of Object.entries(await files())) {
      await Deno.writeTextFile(
        join(repo.dir, "extensions/models", name),
        source,
      );
    }
    await Deno.remove(join(repo.dir, "extensions/models/process.ts"));
    await repo.workflow("acme-planning", AGENT);
    const { checkout } = await openItem(repo, ITEM);
    const lease = `lease-${ITEM}`;
    await repo.runType("@swamp/factory/lease", "open", lease, {
      settings: { workspace: { path: `work/${ITEM}` }, term: 60 },
    });
    await repo.create(WORKER, `${ITEM}-worker`, { ...SETTINGS, lease });
    await test(repo, checkout);
  });

Deno.test("killed after the agent's work and before the move: nobody pays twice", () =>
  withAgent(async (repo, checkout) => {
    await placeAgent(repo.dir, `echo changed >tracked.txt; ${DONE}`);
    await hold(repo);
    const run = repo.start(...DRIVE);
    await until(
      "the work is done",
      async () => (await lines(repo, "planning")).length > 0,
    );
    const commit = await gitIn(checkout, "rev-parse", "HEAD");
    await kill(run);
    await letGo(repo);
    await repo.must(...DRIVE);
    assertStringIncludes((await claimed(repo)).tookOver as string, "is gone");
    assertEquals((await next(repo)).state, "approving");
    assertEquals(await startsOf(repo.dir), 1);
    assertEquals(await gitIn(checkout, "rev-parse", "HEAD"), commit);
  }));

Deno.test("killed while the agent works: the next drive has the workspace at once", () =>
  withAgent(async (repo) => {
    await placeAgent(repo.dir, "sleep 60");
    const run = repo.start(...DRIVE);
    await until("the agent works", async () => await startsOf(repo.dir) === 1);
    await kill(run);
    await placeAgent(repo.dir, `echo changed >tracked.txt; ${DONE}`);
    await repo.must(...DRIVE);
    assertEquals((await next(repo)).state, "approving");
    assertEquals((await repo.data(`lease-${ITEM}`, "lease-main")).turn, 2);
  }));

Deno.test("killed after a message was sent and before the move: it is not sent again", () =>
  Incidents.with("bot", async ({ repo, discord }) => {
    for (const [name, source] of Object.entries(await files())) {
      await Deno.writeTextFile(
        join(repo.dir, "extensions/models", name),
        source,
      );
    }
    await repo.workflow(
      "acme-planning",
      stage(
        step(
          "tell",
          "claim",
          `{ type: workflow, workflowIdOrName: outputs, inputs: { item: "\${{ inputs.item }}" } }`,
        ),
        "tell",
      ),
    );
    await repo.runType("@swamp/factory/item", "open", ITEM, { title: "Full" });
    await hold(repo);
    const run = repo.start(...DRIVE);
    await until(
      "the message is sent",
      async () => (await lines(repo, "planning")).length > 0,
    );
    await kill(run);
    await letGo(repo);
    await repo.must(...DRIVE);
    assertEquals((await next(repo)).state, "approving");
    assertEquals(
      discord.asked.filter((asked) => asked.startsWith("POST")),
      ["POST bot"],
    );
    assertEquals(discord.messages.length, 1);
  }));
