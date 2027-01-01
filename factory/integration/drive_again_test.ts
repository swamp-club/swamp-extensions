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
/** What was done is not done again after a kill at the worst moment. */
import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { join } from "@std/path";
import {
  datastores,
  DRIVE,
  files,
  ITEM,
  KEPT,
  lines,
  nameOf,
  next,
  onItsOwn,
  reviewing,
  stage,
  withStages,
  WORK,
} from "./drive/set_up.ts";
import { type Repo, type Shared, until } from "./harness.ts";
import { Incidents } from "./process/output_set_up.ts";

/** Holds between the last thing a stage does and its move. */
const HELD = `- name: held
  dependsOn: [{ step: BEFORE, condition: { type: succeeded } }]
  guard: "${KEPT.replace("-stage-building", "-stage-planning")}"
  task: { type: behavior, behaviorType: "@demo/work", behaviorName: "\${{ inputs.item }}-held", methodName: work, inputs: { item: "\${{ inputs.item }}", state: held } }
`;
const holding = (whole: string, before: string) =>
  whole.replace(
    /^ *- name: move\n( *)dependsOn: \[\{ step: \w+/m,
    (_, indent: string) =>
      HELD.replace("BEFORE", before).replaceAll(
        /^(?=.)/gm,
        indent.slice(2),
      ) + `${indent.slice(2)}- name: move\n${indent}dependsOn: [{ step: held`,
  );

/** Kills a run once its stage has done everything but move the item. */
async function killedBeforeTheMove(repo: Repo): Promise<void> {
  const only = join(repo.dir, "hold-held");
  await Deno.writeTextFile(only, "");
  const held = async () => (await lines(repo, "held")).length;
  const before = await held();
  const run = repo.start(...DRIVE);
  await until(
    "only the move is left",
    async () => await held() > before,
  );
  run.kill("SIGKILL");
  await run.status;
  await Deno.remove(only);
}

Deno.test("a review that was recorded is not done again, until somebody asks for it", () =>
  withStages(async (repo) => {
    const { reviews, settings } = await reviewing(
      repo,
      (whole) => holding(whole, "work"),
    );

    await killedBeforeTheMove(repo);
    assertEquals(await reviews(), 1);
    // With other settings it may say something else.
    await repo.run(`${ITEM}-tests`, "repin", {
      settings: { ...settings, timeout: 77 },
    });
    await killedBeforeTheMove(repo);
    assertEquals(await reviews(), 2, "after a repin");
    await repo.must(...DRIVE);
    assertEquals(await reviews(), 2, "a review was done again");
    assertEquals((await next(repo)).state, "approving");
    const { verifiers } = await repo.summary(ITEM, "findings", "plan");
    assertEquals(verifiers, { tests: "pass" });
    const { missing } = await repo.summary(ITEM, "evidence", "plan");
    assertEquals(missing, []);

    // It comes back with the same plan, and that is a new question.
    await repo.run(ITEM, "acme_approve");
    await repo.run(ITEM, "acme_stalled", { state: "building" });
    await repo.run(ITEM, "acme_resume");
    await repo.must(...DRIVE);
    assertEquals(await reviews(), 3, "after it came back");
  }));

const telling = (shared: Shared) =>
  Incidents.with(
    "bot",
    async ({ repo, discord }) => {
      // Nothing at the target hides a second message.
      discord.knowsNonces = false;
      for (const [name, source] of Object.entries(await files())) {
        await Deno.writeTextFile(
          join(repo.dir, "extensions/models", name),
          source,
        );
      }
      await repo.workflow(
        "acme-planning",
        holding(await stage("planning", "acme_planned", true), "tell"),
      );
      await repo.runType("@swamp/factory/item", "open", ITEM, {
        title: "Full",
      });
      await repo.clone(async (other) => {
        await killedBeforeTheMove(repo);
        assertEquals(discord.messages.length, 1);
        // The item's record changes, and what finds the message must not.
        await other.run(ITEM, "set_field", { name: "seen", value: "yes" });
        await other.must(...DRIVE);
        assertEquals((await next(other)).state, "approving");
        assertEquals(discord.messages.length, 1, "it was sent again");
      });
    },
    { timeoutSeconds: 1 },
    shared,
  );

for (const datastore of datastores) {
  Deno.test(`a message that a killed clone sent is not sent again on ${nameOf(datastore)}`, () =>
    onItsOwn(datastore, telling));
}

for (const isNew of [false, true]) {
  Deno.test(
    `a review of a stage that lost its claim ends late: the item stays where it is${
      isNew ? ", and its next version has no answer yet" : ""
    }`,
    () =>
      withStages(async (repo) => {
        const { reviews } = await reviewing(repo);
        const { subject } = await repo.data(ITEM, "subject-plan");
        await repo.must(...DRIVE);
        if (isNew) await repo.advance(ITEM, "plan", "v2");
        await repo.run(ITEM, "acme_approve");
        const before = await repo.data(ITEM, "_lifecycle");
        assertEquals(before.state, "building");
        // The step that swamp goes on with in the verify of the one that lost.
        await Deno.writeTextFile(join(repo.dir, "hold-review-fails-2"), "");
        const late = await repo.try(`${ITEM}-tests`, "check", { subject });
        assertEquals(await reviews(), 2);
        assertEquals(await repo.data(ITEM, "_lifecycle"), before);
        const { summary } = await repo.data(ITEM, "note-findings-plan");
        if (isNew) {
          // The item refuses an answer about an older version.
          assert(!late.ok);
          assertStringIncludes(late.output, "is not the current plan");
          assertEquals(summary, undefined);
        } else {
          const { verifiers } = summary as { verifiers: unknown };
          assertEquals(verifiers, { tests: "fail" });
        }
      }),
  );
}

Deno.test("a stage whose work fails sends its item to a person", () =>
  withStages(async (repo) => {
    const whole = await stage("planning", "acme_planned");
    await repo.must("workflow", "delete", "acme-planning", "--force");
    await repo.workflow(
      "acme-planning",
      whole.replace(
        WORK,
        "task: { type: workflow, workflowIdOrName: missing }\n",
      ),
    );
    const { ok } = await repo.swamp(...DRIVE);
    assertEquals(ok, false);
    assertEquals(
      (await repo.data(ITEM, "_lifecycle")).state,
      "needs_attention",
    );
  }));

Deno.test("drive runs as many stages as it is told to", () =>
  withStages(async (repo) => {
    await repo.must(...DRIVE, "--input", "stages=1");
    assertEquals(await lines(repo, "planning"), ["start", "end"]);
    assertEquals((await next(repo)).state, "approving");
    await repo.run(ITEM, "acme_approve");
    const { ok, output } = await repo.swamp(...DRIVE, "--input", "stages=0");
    assert(!ok, output);
    assertEquals(await lines(repo, "building"), []);
    await repo.must(...DRIVE, "--input", "stages=1");
    assertEquals(await lines(repo, "building"), ["start", "end"]);
    assertEquals((await next(repo)).state, "done");
  }));
