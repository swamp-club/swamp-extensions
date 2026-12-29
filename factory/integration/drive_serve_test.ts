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
/** The same factory by hand, with drive and under `swamp serve`. */
import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import {
  datastores,
  DRIVE,
  hold,
  ITEM,
  letGo,
  lines,
  nameOf,
  next,
  onItsOwn,
  runsOf,
  withStages,
} from "./drive/set_up.ts";
import { type Shared, until } from "./harness.ts";

/**
 * Now and then a serve comes up without the triggers that an extension attaches
 * to the item, and then it never looks at an item that waits (#6481). Each of
 * these is told, also when there was none, so that nobody misses it here.
 */
const STARTS = 5;
const isDeaf = (so: number) =>
  console.log(`serve came up deaf: restarted, ${so} so far (#6481)`);
const hears = (deaf: number) =>
  console.log(`serve came up deaf ${deaf} times (#6481)`);

/** Whether serve does it: its second look, after 30 seconds, sends the first. */
async function isHeard(has: () => Promise<boolean>): Promise<boolean> {
  const end = Date.now() + 60_000;
  while (Date.now() < end) {
    if (await has()) return true;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  return false;
}

/** Starts serve until it starts the stage of the item that waits. */
async function untilStarted(
  restart: () => Promise<void>,
  hasStarted: () => Promise<boolean>,
): Promise<void> {
  for (let deaf = 0; deaf < STARTS; deaf++) {
    if (await isHeard(hasStarted)) return hears(deaf);
    isDeaf(deaf + 1);
    await restart();
  }
  throw new Error("No serve started the stage");
}

const BY_HAND = ["workflow", "run", "acme-planning", "--input", `item=${ITEM}`];

Deno.test("one factory by hand, then with drive, then under serve", () =>
  withStages(async (repo) => {
    await repo.must(...BY_HAND);
    assertEquals(await lines(repo, "planning"), ["start", "end"]);
    await repo.run(ITEM, "acme_approve");
    await repo.run(ITEM, "acme_stalled");
    await repo.run(ITEM, "acme_resume");

    await repo.must(...DRIVE);
    assertEquals((await next(repo)).state, "approving");
    await repo.run(ITEM, "acme_approve");

    await repo.crashing(async ({ restart }) => {
      await untilStarted(
        restart,
        async () => (await lines(repo, "building")).length > 0,
      );
      await until(
        "the stage has moved the item",
        async () =>
          (await runsOf(repo)).every(({ status }) => status === "succeeded"),
      );
    });
    // Two entries into planning, and one into building.
    assertEquals(await lines(repo, "planning"), [
      ...["start", "end"],
      ...["start", "end"],
    ]);
    assertEquals(await lines(repo, "building"), ["start", "end"]);
  }));

/** False when serve came up deaf, and then this says nothing about the race. */
async function together(shared: Shared): Promise<boolean> {
  let heard = false;
  await withStages(
    async (repo) => {
      await hold(repo);
      await repo.crashing(async ({ client }) => {
        const asked = [client(...DRIVE), client(...DRIVE), client(...BY_HAND)];
        // One that does not go through serve is turned away.
        const beside = repo.swamp(...DRIVE);
        heard = await isHeard(async () =>
          (await runsOf(repo, "acme-planning")).length >= 4
        );
        const { ok, output } = await beside;
        assertEquals(ok, false);
        assertStringIncludes(output, "holds the writer lease");
        assertEquals(await lines(repo, "planning"), ["start"]);
        await letGo(repo);
        for (const run of asked) {
          assert((await run.status).success);
        }
        await until(
          "the stage has moved the item",
          async () =>
            (await runsOf(repo, "acme-planning")).every(({ status }) =>
              status === "succeeded"
            ),
        );
      });
      assertEquals(await lines(repo, "planning"), ["start", "end"]);
      await repo.must(...DRIVE);
      assertEquals((await next(repo)).state, "approving");
    },
    "2h",
    shared,
  );
  return heard;
}

for (const datastore of datastores) {
  Deno.test(`serve's trigger, two drives and a person want one stage on ${nameOf(datastore)}: it runs once`, async () => {
    // Its clients end with a serve, so a deaf one takes a new item and repo.
    for (let deaf = 0; deaf < STARTS; deaf++) {
      let heard = false;
      await onItsOwn(datastore, async (shared) => {
        heard = await together(shared);
      });
      if (heard) return hears(deaf);
      isDeaf(deaf + 1);
    }
    throw new Error("No serve started the stage as well");
  });
}

Deno.test("serve killed in a stage goes on with it, and its claim is its own", () =>
  withStages(async (repo) => {
    await hold(repo);
    await repo.crashing(async ({ restart }) => {
      const started = (times: number) => async () =>
        (await lines(repo, "planning")).length === times;
      await untilStarted(restart, started(1));
      await restart(() => letGo(repo));
      await until("the stage goes on", started(3));
      await until(
        "nothing runs any more",
        async () =>
          (await runsOf(repo)).every(({ status }) => status !== "running"),
      );
    });
    assertEquals(await lines(repo, "planning"), ["start", "start", "end"]);
    await repo.must(...DRIVE);
    assertEquals((await next(repo)).state, "approving");
  }));
