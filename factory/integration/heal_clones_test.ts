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
/** Checkouts that share a datastore, of which one runs the healing pass. */
import { assert, assertEquals } from "@std/assert";
import { HEAL, reported } from "./drive/heal.ts";
import {
  datastores,
  hold,
  ITEM,
  letGo,
  lines,
  nameOf,
  onItsOwn,
  withStages,
} from "./drive/set_up.ts";
import { until } from "./harness.ts";

for (const datastore of datastores) {
  Deno.test(`another checkout heals what a killed one left on ${nameOf(datastore)}`, () =>
    onItsOwn(datastore, (shared) =>
      withStages(
        (repo) =>
          repo.clone(async (other) => {
            await hold(repo);
            const run = repo.start(...HEAL);
            await until(
              "the work starts",
              async () => (await lines(repo, "planning")).length > 0,
            );
            run.kill("SIGKILL");
            await run.status;
            await letGo(repo);
            // A bucket's lock is free again only after a while.
            await until(
              "the other one gets in",
              async () => (await other.swamp(...HEAL)).ok,
              180,
            );
            assertEquals((await reported(other)).moved, [ITEM]);
            assertEquals(await lines(other, "planning"), ["start", "end"]);
            // The first one learns of it, and has nothing left to do.
            await repo.must(...HEAL);
            assertEquals((await reported(repo)).tried, []);
            const { state } = await repo.data(ITEM, "_lifecycle");
            assert(state === "approving");
          }),
        "2h",
        shared,
      )));
}
