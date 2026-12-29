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
import {
  Incidents,
  ITEM,
  killedAt,
  PURPOSE,
  RUN,
  settled,
} from "./process/output_set_up.ts";

// Its requests are short here, so what a kill leaves is over sooner.
const SHORT = { timeoutSeconds: 1 };

Deno.test("a bot killed after its message was made finds it, and shows what is new", async () => {
  await Incidents.with("bot", async (incidents) => {
    const { repo, discord } = incidents;
    await incidents.open(ITEM, "Disk full");
    await killedAt(incidents, "POST bot");
    assertEquals(discord.messages.length, 1);
    // The incident goes on, whatever happened to its message.
    await repo.run(ITEM, "incident_close");
    await settled(incidents);
    assertEquals(discord.asked, [
      "GET bot",
      "POST bot",
      "GET bot",
      "PATCH bot",
    ]);
    assertEquals(discord.messages.length, 1);
    assert(discord.texts()[0].startsWith("**Disk full**\nclosed"));
    const note = await incidents.note(ITEM);
    assertEquals([note.state, note.id], ["delivered", discord.messages[0].id]);
  }, SHORT);
});

Deno.test("an update that was cut off is sent again, to the same message", async () => {
  await Incidents.with("webhook", async (incidents) => {
    const { repo, discord } = incidents;
    await incidents.open(ITEM, "Disk full");
    await incidents.outputs(ITEM);
    await repo.run(ITEM, "incident_close");
    await killedAt(incidents, "PATCH webhook");
    await settled(incidents);
    assertEquals(discord.asked, [
      "POST webhook",
      "PATCH webhook",
      "PATCH webhook",
    ]);
    assertEquals(discord.texts(), ["**Disk full**\nclosed"]);
  }, SHORT);
});

Deno.test("a webhook killed on its first post does what the settings say", async () => {
  await Promise.all([
    Incidents.with("webhook", async (incidents) => {
      await incidents.open(ITEM, "Disk full");
      await killedAt(incidents, "POST webhook");
      await settled(incidents);
      // At least once, as the README warns.
      assertEquals(incidents.discord.messages.length, 2);
      assertEquals((await incidents.note(ITEM)).state, "delivered");
    }, SHORT),
    Incidents.with("webhook", async (incidents) => {
      const { repo, discord } = incidents;
      await incidents.open(ITEM, "Disk full");
      await killedAt(incidents, "POST webhook");
      await settled(incidents);
      assertEquals(discord.messages.length, 1);
      const note = await incidents.note(ITEM);
      assertEquals([note.state, note.unsure], ["stuck", true]);
      const [{ id }] = discord.messages;
      await repo.run(ITEM, "incident_close");
      await repo.run(`${ITEM}-outputs`, "retry", { purpose: PURPOSE, id });
      await incidents.outputs(ITEM);
      assertEquals(discord.texts(), ["**Disk full**\nclosed"]);
    }, { ...SHORT, whenUnsure: "person" }),
  ]);
});

Deno.test("killed at any moment, a bot ends up with one right message", async () => {
  // Spread over a whole run, which takes a second or two.
  await Promise.all(
    [0, 1].map((half) =>
      Incidents.with("bot", async (incidents) => {
        const { repo, discord } = incidents;
        await incidents.open(ITEM, "Disk full");
        // Its first run, whose kill can strand a name, has a test of its own.
        await incidents.outputs(ITEM);
        for (let kill = 0; kill < 6; kill++) {
          const state = kill % 2 === 0 ? "closed" : "open";
          await repo.run(
            ITEM,
            state === "closed" ? "incident_close" : "incident_reopen",
          );
          // Every other time it has to be made again.
          if (kill % 4 > 1) discord.messages = [];
          const process = repo.start(...RUN);
          await new Promise((resolve) =>
            setTimeout(resolve, 250 + 200 * kill + 100 * half)
          );
          try {
            process.kill("SIGKILL");
          } catch {
            // It was done already.
          }
          await process.status;
          await settled(incidents);
          const [text, ...others] = discord.texts();
          assertEquals(others, [], `kill ${kill}`);
          assert(text.startsWith(`**Disk full**\n${state}`), `kill ${kill}`);
          const note = await incidents.note(ITEM);
          assertEquals(
            [note.state, note.id],
            ["delivered", discord.messages[0].id],
            `kill ${kill}`,
          );
        }
      }, SHORT)
    ),
  );
});
