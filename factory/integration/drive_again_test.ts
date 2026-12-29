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
  hold,
  ITEM,
  KEPT,
  letGo,
  lines,
  nameOf,
  next,
  onItsOwn,
  reviewing,
  runsOf,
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

const STARTED = {
  "by serve's own trigger": null,
  "by hand": ["workflow", "run", "acme-planning", "--input", `item=${ITEM}`],
  "with drive": DRIVE,
};
const isGoing = (repo: Repo, starts: number) => async () =>
  (await lines(repo, "planning")).length >= starts;

/** What becomes of a server in the middle of a stage's work. */
const ENDS = {
  "killed": "restart",
  "stopped as for a deploy": "redeploy",
} as const;
const moved = (repo: Repo) =>
  until(
    "the item has moved without help",
    async () => (await repo.data(ITEM, "_lifecycle")).state === "approving",
    180,
  );
/** Long enough for a run that would go on beside another. */
const aWhile = (ms = 5_000) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const VERIFY = "@swamp/factory/verify";
const verified = (repo: Repo) =>
  until(
    "no verify runs any more",
    async () =>
      (await runsOf(repo, VERIFY)).every(({ status }) =>
        ["succeeded", "cancelled"].includes(status)
      ),
    180,
  );
/**
 * The reviews that began while another one still ran. After a kill the first
 * one's command goes on by itself, with nobody left to hear its answer.
 */
const overlaps = (history: string[], isKilled = false) =>
  history.filter((line) => {
    const beside = line.split("beside:")[1];
    const first = history[0].split(" ")[1];
    return line.startsWith("start") && !!beside &&
      !(isKilled && beside === `${first},`);
  });

/** Everything that was said and saved about the stage's claim, in order. */
async function claims(repo: Repo): Promise<string> {
  const said = JSON.parse(
    await repo.must(
      ...["data", "query", "--json"],
      `modelName == "lease-${ITEM}-stage-planning" && version >= 1`,
      ...["--select", '{"at": createdAt, "of": name, "is": attributes}'],
    ),
  );
  return (said.results as { at: string; of: string; is: unknown }[])
    .sort((a, b) => a.at.localeCompare(b.at))
    .map(({ at, of, is }) => `${at} ${of} ${JSON.stringify(is)}`).join("\n");
}

for (const [what, end] of Object.entries(ENDS)) {
  for (const [how, by] of Object.entries(STARTED)) {
    Deno.test(`a server is ${what} in a stage started ${how}: it goes on without help, and works once more`, () =>
      withStages(async (repo) => {
        await hold(repo);
        await repo.crashing(async (server) => {
          if (by) server.client(...by);
          await until("the work starts", isGoing(repo, 1));
          await server[end](() => letGo(repo));
          // Others who want the stage while the run goes on.
          const beside = [DRIVE, STARTED["by hand"]].map((run) =>
            server.client(...run).status
          );
          await moved(repo);
          await Promise.all(beside);
          await aWhile();
          const all = await lines(repo, "planning");
          assertEquals(all, ["start", "start", "end"], await claims(repo));
          for (const { status } of await runsOf(repo, "acme-planning")) {
            assertEquals(status, "succeeded");
          }
        });
      }));

    // What stops the old review after a kill depends on who is faster.
    const times = end === "restart" ? [1, 2, 3] : [1];
    for (const time of times) {
      Deno.test(`a server is ${what} in the review of a stage started ${how}: reviews never overlap, whoever else wants the stage (${time} of ${times.length})`, () =>
        withStages(async (repo) => {
          const { reviews, history } = await reviewing(repo);
          const held = join(repo.dir, "hold-review");
          await Deno.writeTextFile(held, "");
          const isKilled = end === "restart";
          if (isKilled) {
            await Deno.writeTextFile(`${held}-1`, "");
            await Deno.writeTextFile(`${held}-fails-1`, "");
          }
          await repo.crashing(async (server) => {
            if (by) server.client(...by);
            await until("the review starts", async () => await reviews() === 1);
            await server[end]();
            await until(
              "it starts anew",
              async () => await reviews() === 2,
              180,
            );
            const beside = [DRIVE, STARTED["by hand"]].map((run) =>
              server.client(...run).status
            );
            // Longer than serve takes to look for triggers and cut off runs.
            await aWhile(40_000);
            const during = await reviews();
            const { state } = await repo.data(ITEM, "_lifecycle");
            await Deno.remove(held);
            await moved(repo);
            await Promise.all(beside);
            await verified(repo);
            const all = await history();
            const verifies = await runsOf(repo, VERIFY);
            // Cancelled by swamp, or ended by itself with nothing done.
            console.log(
              `${what}, ${how}: verify runs ${
                verifies.map(({ status }) => status).reverse()
              }\n${all.join("\n")}\n${await claims(repo)}`,
            );
            assertEquals([state, during], ["planning", 2]);
            assertEquals(overlaps(all, isKilled), []);
            // After a normal stop another run may review it once more.
            const most = isKilled ? 2 : 3;
            assert(await reviews() <= most, `${await reviews()} reviews`);
            if (isKilled) {
              // The one that outlived its server fails, and that counts nowhere.
              await Deno.remove(`${held}-1`);
              const ends = async () =>
                (await history()).filter((it) => it.startsWith("end")).length;
              await until("it ends", async () => await ends() === 2);
              await aWhile();
            }
            const { verifiers } = await repo.summary(ITEM, "findings", "plan");
            assertEquals(verifiers, { tests: "pass" });
          });
        }));
    }
  }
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

Deno.test("a stage lost its claim in a repair: only the one that has it repairs, one at a time", () =>
  withStages(async (repo) => {
    const [fixed, held] = ["fixed", "hold-repair"].map((name) =>
      join(repo.dir, name)
    );
    await repo.create("@demo/worker", `${ITEM}-worker`, {
      file: fixed,
      hold: held,
    });
    await reviewing(
      repo,
      (whole) =>
        whole.replace(
          /^( *)kind: plan$/m,
          "$&\n$1repairWith: \${{ inputs.item }}-worker",
        ),
      fixed,
    );
    await Deno.writeTextFile(held, "");
    const log = async () =>
      (await Deno.readTextFile(`${fixed}-log`).catch(() => ""))
        .split("\n").filter(Boolean).map((line) => line.split(" "));
    const starts = async () =>
      (await log()).filter(([word]) => word === "start").length;
    await repo.crashing(async ({ client, redeploy }) => {
      client(...STARTED["by hand"]);
      await until("the first repairs", async () => await starts() === 1);
      const [{ runId }] = await runsOf(repo, VERIFY);
      // Another has the claim before serve is back, and dies with it.
      await redeploy(() =>
        repo.runType(
          "@swamp/factory/lease",
          "claim",
          `lease-${ITEM}-stage-planning`,
          { item: ITEM, state: "planning", minutes: 60 },
        ).then(() => {})
      );
      await until(
        "the first verify ends",
        async () =>
          (await runsOf(repo, VERIFY)).find((run) => run.runId === runId)
            ?.status === "succeeded",
        180,
      );
      assertEquals(await starts(), 1, await claims(repo));
      const other = client(...STARTED["by hand"]).status;
      await until("the other repairs", async () => await starts() === 2, 180);
      // Longer than serve takes to go on with what was cut off.
      await aWhile(40_000);
      await Deno.remove(held);
      await other;
      await moved(repo);
      await verified(repo);
      const all = await log();
      const words = all.filter(([word]) => word !== "beat");
      console.log(words.join("\n"), await claims(repo));
      const [[, a], [, b]] = words;
      assertEquals(words, [["start", a], ["start", b], ["end", b]]);
      const second = all.findIndex(([, run]) => run === b);
      assert(all.slice(second).every(([, run]) => run === b));
      assertEquals(await Deno.readTextFile(fixed), "fixed\n");
      const { verifiers } = await repo.summary(ITEM, "findings", "plan");
      assertEquals(verifiers, { tests: "pass" });
    });
  }));

Deno.test("a server is killed in a stage again and again: after maxClaims a person looks", () =>
  withStages(async (repo) => {
    await hold(repo);
    await repo.crashing(async ({ restart }) => {
      for (const starts of [1, 2, 3]) {
        await until(`start ${starts}`, isGoing(repo, starts));
        await restart();
      }
      await until(
        "the item waits for a person",
        async () =>
          (await repo.data(ITEM, "_lifecycle")).state === "needs_attention",
      );
      assertEquals(await lines(repo, "planning"), ["start", "start", "start"]);
    });
  }));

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
