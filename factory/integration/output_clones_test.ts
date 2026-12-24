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
import type { Shared } from "./harness.ts";
import { Incidents, ITEM, killedAt, settled } from "./process/output_set_up.ts";

/**
 * The datastores two clones share here: a folder, and whatever this variable
 * names as a JSON list, such as S3 and GCS emulators. Each entry's `config`
 * gets a `prefix` of its own. For example, for a GCS emulator, which needs
 * STORAGE_EMULATOR_HOST=127.0.0.1:4443 set as well:
 *
 * [{"type":"@swamp/gcs-datastore","source":"datastore/gcs","config":
 *   {"bucket":"test","apiEndpoint":"http://127.0.0.1:4443"}}]
 */
const MORE = "FACTORY_TEST_DATASTORES";
const datastores = JSON.parse(Deno.env.get(MORE) ?? "[]") as Exclude<
  Shared,
  { path: string }
>[];

async function crashing(shared: Shared): Promise<void> {
  await Incidents.with(
    "bot",
    async (first) => {
      const { discord } = first;
      await first.open(ITEM, "Disk full");
      await first.clone(async (second) => {
        // Killed in one clone when the message was made, carried on in the
        // other, and then the other way round with an edit and a new message.
        let [here, there] = [first, second];
        for (
          const [method, asked, isDeleted] of [
            [null, "POST bot", false],
            ["incident_close", "PATCH bot", false],
            ["incident_reopen", "POST bot", true],
            ["incident_close", "PATCH bot", false],
          ] as const
        ) {
          if (method) await here.repo.run(ITEM, method);
          if (isDeleted) discord.messages = [];
          await killedAt(here, asked);
          await settled(there);
          assertEquals(discord.messages.length, 1, `after ${asked}`);
          const [{ id, content }] = discord.messages;
          const state = method === "incident_close" ? "closed" : "open";
          assert(content.startsWith(`**Disk full**\n${state}`), content);
          for (const clone of [there, here]) {
            const note = await clone.note(ITEM);
            assertEquals([note.state, note.id], ["delivered", id]);
          }
          // What either does now changes nothing.
          const before = discord.asked.length;
          await here.outputs(ITEM);
          await there.outputs(ITEM);
          assertEquals(discord.asked.length, before);
          [here, there] = [there, here];
        }
      });
    },
    { timeoutSeconds: 1 },
    shared,
  );
}

Deno.test("two clones: a kill in one is carried on in the other", async () => {
  const path = await Deno.makeTempDir({ prefix: "factory-shared-" });
  try {
    await crashing({ type: "filesystem", path });
  } finally {
    await Deno.remove(path, { recursive: true });
  }
});

for (const { type, source, config } of datastores) {
  Deno.test(`two clones on ${type}: a kill in one is carried on in the other`, async () => {
    const prefix = `outputs-${crypto.randomUUID()}`;
    await crashing({ type, source, config: { ...config, prefix } });
  });
}
