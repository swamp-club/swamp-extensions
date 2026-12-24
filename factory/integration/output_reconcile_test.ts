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
import { assertEquals } from "@std/assert";
import { Incidents, ITEM, PURPOSE } from "./process/output_set_up.ts";

for (const kind of ["webhook", "bot"] as const) {
  Deno.test(`the README's reconcile says what became of a ${kind}'s message`, async () => {
    await Incidents.with(kind, async (incidents) => {
      const { repo, discord } = incidents;
      // Characters that the settings escape must compare as equal.
      await incidents.open(ITEM, "Disk *full* on db_1");
      await incidents.outputs(ITEM);
      const reconciled = async () => {
        const before = discord.asked.length;
        await repo.must("workflow", "run", "outputs-reconcile");
        const { item, found, did } = await repo.data(
          `${ITEM}-outputs`,
          `reconciled-${PURPOSE}`,
        );
        return [item, found, did, ...discord.asked.slice(before)];
      };
      const look = `GET ${kind}`;
      assertEquals(await reconciled(), [ITEM, "same", "nothing", look]);
      discord.messages[0].content = "somebody's";
      assertEquals(await reconciled(), [ITEM, "different", "nothing", look]);
      assertEquals(discord.texts(), ["somebody's"]);
      discord.messages.length = 0;
      assertEquals(await reconciled(), [ITEM, "gone", "needs_person", look]);
      assertEquals((await incidents.note(ITEM)).state, "stuck");
      assertEquals(await reconciled(), [ITEM, "not_asked", "needs_person"]);
      assertEquals(discord.messages, []);
    });
  });
}
