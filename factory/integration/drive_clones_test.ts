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
/** Several checkouts and several items, still with no `swamp serve`. */
import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import {
  claimed,
  datastores,
  DRIVE,
  hold,
  ITEM,
  letGo,
  lines,
  nameOf,
  next,
  onItsOwn,
  withStages,
} from "./drive/set_up.ts";
import { type Shared, until } from "./harness.ts";

const clones = (shared: Shared) =>
  withStages(
    async (repo) => {
      await repo.clone(async (other) => {
        const works = async () => [
          ...await lines(repo, "planning"),
          ...await lines(other, "planning"),
        ];
        await Promise.all([hold(repo), hold(other)]);
        const both = Promise.all([
          repo.swamp(...DRIVE),
          other.swamp(...DRIVE),
        ]);
        await until("one works", async () => (await works()).length > 0);
        // Long enough for the other one to get as far.
        await new Promise((resolve) => setTimeout(resolve, 8_000));
        assertEquals(await works(), ["start"]);
        await Promise.all([letGo(repo), letGo(other)]);
        for (const { ok, output } of await both) assert(ok, output);
        assertEquals(await works(), ["start", "end"]);
        assertEquals((await next(other)).state, "approving");

        await repo.run(ITEM, "acme_approve");
        await hold(repo);
        const run = repo.start(...DRIVE);
        await until(
          "the work starts",
          async () => (await lines(repo, "building")).length > 0,
        );
        run.kill("SIGKILL");
        await run.status;
        await letGo(repo);
        await other.must(...DRIVE);
        // A bucket has only what a run finished, so there it was never claimed.
        if ("path" in shared) {
          assertStringIncludes(
            (await claimed(other, "building")).tookOver as string,
            "is gone",
          );
        }
        assertEquals((await next(repo)).state, "done");
        assertEquals(await lines(other, "building"), ["start", "end"]);
      });
    },
    "2h",
    shared,
  );

for (const datastore of datastores) {
  Deno.test(`two checkouts drive one item on ${nameOf(datastore)}: a stage runs once, and a killed one is taken over`, () =>
    onItsOwn(datastore, clones));
}

Deno.test("the README's workflow drives several items, and one that fails stops no other", () =>
  withStages(async (repo) => {
    const readme = await Deno.readTextFile(
      new URL("../workflows/README.md", import.meta.url),
    );
    const all = readme.match(/^ {2}```yaml\n( {2}inputs:[\s\S]*?)^ {2}```$/m)
      ?.[1];
    assert(all, "The README has no workflow for all items");
    await repo.workflow("all", all.replaceAll(/^ {2}/gm, ""));
    await repo.runType("@swamp/factory/item", "open", "acme-2", { title: "B" });
    const { ok, output } = await repo.swamp(
      ...["workflow", "run", "all", "--input"],
      `items:json=${JSON.stringify([ITEM, "acme-9", "acme-2"])}`,
    );
    assert(ok, output);
    for (const item of [ITEM, "acme-2"]) {
      assertEquals((await repo.data(item, "view-next")).state, "approving");
    }
  }));
