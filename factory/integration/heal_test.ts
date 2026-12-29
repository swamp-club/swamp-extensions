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
/** Stuck items go on by themselves, with no `swamp serve`. */
import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { join } from "@std/path";
import {
  claimed,
  DRIVE,
  heldMoves,
  hold,
  ITEM,
  letGo,
  lines,
  stage,
  triedAgain,
  withStages,
} from "./drive/set_up.ts";
import { HEAL, reported } from "./drive/heal.ts";
import { type Repo, until } from "./harness.ts";

const state = async (repo: Repo, item = ITEM) =>
  (await repo.data(item, "_lifecycle")).state;
const open = (repo: Repo, item: string) =>
  repo.runType("@swamp/factory/item", "open", item, { title: "Fix" });
const worked = async (repo: Repo, item: string) =>
  (await Deno.readTextFile(join(repo.dir, `work-${item}-planning`))
    .catch(() => "")).split("\n").filter(Boolean);
const started = (repo: Repo) =>
  until(
    "the work starts",
    async () => (await lines(repo, "planning")).length > 0,
  );
const file = (repo: Repo, name: string) => join(repo.dir, name);

/** Its stage may be tried again, so a failure leaves the item there. */
async function mayFail(repo: Repo) {
  await repo.must("workflow", "delete", "acme-planning", "--force");
  await repo.workflow(
    "acme-planning",
    triedAgain(await stage("planning", "acme_planned")),
  );
}

Deno.test("heal starts a stage that never ran, and one that was killed", () =>
  withStages(async (repo) => {
    await repo.must(...HEAL);
    assertEquals(await state(repo), "approving");
    assertEquals(await lines(repo, "planning"), ["start", "end"]);

    // It waits for a person now, so the next pass has nothing to do.
    await repo.must(...HEAL);
    assertEquals((await reported(repo)).tried, []);

    await open(repo, "acme-2");
    await hold(repo);
    const run = repo.start(
      "workflow",
      "run",
      "acme-planning",
      "--input",
      "item=acme-2",
    );
    await until(
      "the work starts",
      async () => (await worked(repo, "acme-2")).length > 0,
    );
    run.kill("SIGKILL");
    await run.status;
    await letGo(repo);
    await repo.must(...HEAL);
    assertEquals(await state(repo, "acme-2"), "approving");
    assertEquals(await worked(repo, "acme-2"), ["start", "start", "end"]);
    assertEquals((await reported(repo)).moved, ["acme-2"]);
  }));

Deno.test("heal leaves an item alone that somebody works on", () =>
  withStages(async (repo) => {
    await hold(repo);
    const run = repo.start(...DRIVE);
    await started(repo);
    await repo.must(...HEAL);
    assertEquals((await reported(repo)).still, [ITEM]);
    assertStringIncludes((await claimed(repo)).why as string, "has it since");
    await letGo(repo);
    assert((await run.status).success);
    assertEquals(await lines(repo, "planning"), ["start", "end"]);
    assertEquals(await state(repo), "approving");
  }));

Deno.test("heal, a drive and a person at once do a stage's work once", () =>
  withStages(async (repo) => {
    await Deno.writeTextFile(file(repo, "slow"), "");
    const all = await Promise.all([
      repo.swamp(...HEAL),
      repo.swamp(...DRIVE),
      repo.swamp("workflow", "run", "acme-planning", "--input", `item=${ITEM}`),
    ]);
    for (const { ok, output } of all) assert(ok, output);
    assertEquals(await lines(repo, "planning"), ["start", "end"]);
    assertEquals(await state(repo), "approving");
  }));

Deno.test("an item cut off in its move costs no more work, and is said", () =>
  withStages(
    async (repo) => {
      await Deno.writeTextFile(file(repo, "hold-move"), "");
      const run = repo.start(...DRIVE);
      await until(
        "it moves",
        () => Deno.stat(file(repo, "moving")).then(() => true, () => false),
      );
      run.kill("SIGKILL");
      await run.status;
      await Deno.remove(file(repo, "hold-move"));
      const once = ["start", "end"];
      assertEquals(await lines(repo, "planning"), once);

      // At first it may still be going on.
      await repo.must(...DRIVE);
      assertStringIncludes(
        (await claimed(repo)).why as string,
        "is being moved",
      );
      assertEquals(await lines(repo, "planning"), once);
      await new Promise((resolve) => setTimeout(resolve, 121_000));
      for (const command of [DRIVE, DRIVE, HEAL, HEAL]) {
        const { ok, output } = await repo.swamp(...command);
        assertEquals(ok, false);
        assertStringIncludes(output, `lifecycle set ${ITEM}`);
        assertEquals(await lines(repo, "planning"), once);
      }
      const { tried, lost } = await reported(repo);
      assertEquals([tried, (lost as unknown[]).length], [[], 1]);

      // As the message says. The work was done, so it is where it was going.
      await repo.must("behavior", "lifecycle", "set", ITEM, "approving");
      await repo.must(...HEAL);
      await repo.run(ITEM, "acme_approve");
      await repo.must(...HEAL);
      assertEquals(await state(repo), "done");
    },
    "2h",
    undefined,
    heldMoves,
  ));

Deno.test("one item that fails keeps no other from being healed", () =>
  withStages(async (repo) => {
    await mayFail(repo);
    for (const n of [2, 3, 4, 5]) await open(repo, `acme-${n}`);
    await Deno.writeTextFile(file(repo, "fail-acme-2"), "");
    const { ok, output } = await repo.swamp(...HEAL);
    assertEquals(ok, false);
    assertStringIncludes(output, 'The drive of "acme-2" failed');
    for (const n of [1, 3, 4, 5]) {
      assertEquals(await state(repo, `acme-${n}`), "approving");
    }
    const { failed, moved } = await reported(repo);
    assertEquals((moved as string[]).length, 4);
    // The run that it names is there to look at.
    const [{ run }] = failed as { run: string }[];
    await repo.must("workflow", "history", "get", run);

    // After maxClaims a person has it, and heal has no more to say.
    await repo.swamp(...HEAL);
    await repo.swamp(...HEAL);
    assertEquals((await worked(repo, "acme-2")).length, 3);
    await repo.must(...HEAL);
    assertEquals(await state(repo, "acme-2"), "needs_attention");
    assertEquals((await worked(repo, "acme-2")).length, 3);
  }));

Deno.test("a second pass does nothing beside one that runs", () =>
  withStages(async (repo) => {
    await hold(repo);
    const first = repo.start(...HEAL);
    await started(repo);
    await repo.must(...HEAL);
    const look = await repo.data("healer-acme", "look-main");
    assertEquals([look.turn, look.items], [0, []]);
    await letGo(repo);
    assert((await first.status).success);
    assertEquals((await reported(repo)).moved, [ITEM]);
    assertEquals(await lines(repo, "planning"), ["start", "end"]);
  }));

Deno.test("without that guard, two passes still do the work once", () =>
  withStages(async (repo) => {
    await hold(repo);
    const first = repo.start(...HEAL);
    await started(repo);
    // With its record gone, nobody knows of the first pass.
    await repo.must("behavior", "delete", "healer-acme", "--force");
    await repo.must(...HEAL);
    await letGo(repo);
    await first.status;
    assertEquals(await lines(repo, "planning"), ["start", "end"]);
    assertEquals(await state(repo), "approving");
  }));

for (const at of ["in the work", "after the work"]) {
  Deno.test(`heal killed ${at}: the next pass finishes`, () =>
    withStages(async (repo) => {
      const inWork = at === "in the work";
      if (inWork) await hold(repo);
      await open(repo, "acme-2");
      const run = repo.start(...HEAL);
      await started(repo);
      if (!inWork) {
        await until(
          "the work ends",
          async () => (await lines(repo, "planning")).includes("end"),
        );
      }
      run.kill("SIGKILL");
      await run.status;
      if (inWork) await letGo(repo);
      const { ok, output } = await repo.swamp(...HEAL);
      // Killed in the very moment of its move, it is for a person.
      const { moving } = await reported(repo);
      if (!ok) assertStringIncludes(output, "may have lost its move");
      else if ((moving as string[]).includes(ITEM)) return;
      else assertEquals(await state(repo), "approving");
      assertEquals(await state(repo, "acme-2"), "approving");
      const starts = (await lines(repo, "planning"))
        .filter((line) => line === "start");
      assert(starts.length <= 2, `${starts.length} starts`);
    }));
}

Deno.test("heal killed at any moment: a later pass finishes", () =>
  withStages(async (repo) => {
    // While it looks, before the claim, in a stage and while it reports: with
    // something to do each time.
    const items: string[] = [];
    let cutOff = 0;
    for (const wait of [300, 700, 1_100, 1_500, 1_900, 2_300, 2_700]) {
      const item = `acme-k${wait}`;
      await open(repo, item);
      items.push(item);
      const run = repo.start(...HEAL);
      await new Promise((resolve) => setTimeout(resolve, wait));
      try {
        run.kill("SIGKILL");
      } catch { /* it had ended */ }
      const { signal } = await run.status;
      if (signal) cutOff++;
      const pass = await repo.data("healer-acme", "pass-main")
        .catch(() => undefined);
      console.log(
        ...[`killed after ${wait} ms: ${signal ?? "it had ended"}, turn`],
        ...[pass?.turn, "tried", pass?.tried, "ended", pass?.ended],
      );
    }
    assert(cutOff > 0, "no kill hit a pass");
    const { ok, output } = await repo.swamp(...HEAL);
    if (!ok) assertStringIncludes(output, "may have lost its move");
    const { moving, lost } = await reported(repo);
    const cut = [
      ...moving as string[],
      ...(lost as { item: string }[]).map(({ item }) => item),
    ];
    for (const item of [ITEM, ...items]) {
      const starts = (await worked(repo, item))
        .filter((line) => line === "start").length;
      assert(starts <= 3, `${item}: ${starts} starts`);
      // One that was killed in its work three times has gone to a person.
      assert(
        cut.includes(item) || starts === 3 ||
          await state(repo, item) === "approving",
        `${item} is stuck`,
      );
    }
  }));

Deno.test("heal names an item whose stage's workflow is missing", () =>
  withStages(async (repo) => {
    await repo.must("workflow", "delete", "acme-planning", "--force");
    const { ok, output } = await repo.swamp(...HEAL);
    assertEquals(ok, false);
    assertStringIncludes(output, `The drive of "${ITEM}" failed`);
  }));

Deno.test("heal starts a stage once per pass that gives its claim back", () =>
  withStages(async (repo) => {
    const lease = `lease-${ITEM}-stage-planning`;
    await repo.must("workflow", "delete", "acme-planning", "--force");
    await repo.workflow(
      "acme-planning",
      `inputs:
  properties:
    item: { type: string }
  required: [item]
jobs:
  - name: poll
    steps:
      - name: claim
        task:
          type: behavior
          behaviorType: "@swamp/factory/lease"
          behaviorName: ${lease}
          methodName: claim
          inputs: { item: "\${{ inputs.item }}", state: planning }
      - name: release
        dependsOn:
          - { step: claim, condition: { type: succeeded } }
        guard: \${{ !steps.claim.outputs.won }}
        task:
          type: behavior
          behavior: ${lease}
          methodName: release
          inputs:
            subject: \${{ steps.claim.outputs.subject }}
            turn: \${{ steps.claim.outputs.turn }}
            counts: false
`,
    );
    // More often than maxClaims.
    for (let pass = 1; pass <= 4; pass++) {
      await repo.must(...HEAL);
      assertEquals((await reported(repo)).still, [ITEM]);
      assertEquals((await repo.data(lease, "lease-main")).turn, pass);
    }
  }));

Deno.test("heal through a server does a stage's work once", () =>
  withStages(async (repo) => {
    await repo.crashing(async (server) => {
      const run = server.client(...HEAL);
      assert((await run.status).success);
      const { turn } = await repo.data("healer-acme", "look-main");
      assertEquals(turn, 1);
      const { ok, moved, still } = await reported(repo);
      // The server starts the stage by itself as well.
      console.log("through a server:", { moved, still });
      assertEquals(ok, true);
      await until(
        "the stage ends",
        async () => await state(repo) === "approving",
      );
    });
    assertEquals(await lines(repo, "planning"), ["start", "end"]);
  }));

Deno.test("heal drives no deleted item, and one whose name is used again once", () =>
  withStages(async (repo) => {
    await open(repo, "acme-2");
    await open(repo, "acme-3");
    await repo.must("behavior", "delete", "acme-2", "--force");
    await repo.must("behavior", "delete", "acme-3", "--force");
    await open(repo, "acme-3");
    await repo.must(...HEAL);
    const { tried } = await reported(repo);
    assertEquals((tried as string[]).sort(), [ITEM, "acme-3"]);
    assertEquals(await worked(repo, "acme-3"), ["start", "end"]);
  }));

Deno.test("heal fires a timer once it is overdue, and not before", () =>
  withStages(
    async (repo) => {
      await repo.must(...HEAL);
      assertEquals(await state(repo), "approving");
      await repo.must(...HEAL);
      assertEquals((await reported(repo)).tried, []);
      await new Promise((resolve) => setTimeout(resolve, 61_000));
      await repo.must(...HEAL);
      assertEquals(await state(repo), "needs_attention");
    },
    "2h",
    undefined,
    (own) => ({
      ...own,
      "acme_process.ts": own["acme_process.ts"].replace(
        "timers: workingStates.map",
        'timers: [{ in: "approving", after: "1m", run: "acme_stalled" }, ...workingStates.map',
      ).replace(
        'run: "acme_stalled",\n    })),',
        'run: "acme_stalled",\n    }))],',
      ).replace(
        "from: workingStates,",
        'from: [...workingStates, "approving"],',
      ),
    }),
  ));

Deno.test("heal refuses a process whose next does not say what works", () =>
  withStages(
    async (repo) => {
      const { ok, output } = await repo.swamp(...HEAL);
      assertEquals(ok, false);
      assertStringIncludes(output, "Copy it again from the factory README");
      assertEquals(await lines(repo, "planning"), []);
      // drive needs no more than before.
      await repo.must(...DRIVE);
      assertEquals(await state(repo), "approving");
    },
    "2h",
    undefined,
    (own) => ({
      ...own,
      "acme_next.ts": own["acme_next.ts"].replace("          working,\n", ""),
    }),
  ));
