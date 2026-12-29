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
import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { join } from "@std/path";
import { withFolder } from "../_shared/testing/outside_temporary.ts";
import { type Shared, until } from "./harness.ts";
import {
  Incidents,
  ITEM,
  killedAt,
  RUN,
  settled,
} from "./process/output_set_up.ts";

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
      // Nothing at the target hides a second message.
      discord.knowsNonces = false;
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

/** The README's webhook, which can look nothing up, set to ask a person. */
const ASKING = { timeoutSeconds: 1, whenUnsure: "person" };

/**
 * A webhook has no nonce, so nothing at Discord's end hides a second message.
 * On a bucket there is one: swamp-club#6382. A clone does not see there that
 * another was killed in the middle of an attempt. Once this fails with 1, that
 * is fixed, and the limit in the READMEs can go.
 */
const messagesAfterKill = ({ type }: Shared) => type === "filesystem" ? 1 : 2;

const asking = (shared: Shared) =>
  Incidents.with(
    "webhook",
    async (first) => {
      await first.open(ITEM, "Disk full");
      await first.clone(async (second) => {
        await killedAt(first, "POST webhook");
        await settled(second);
        const messages = messagesAfterKill(shared);
        assertEquals(first.discord.messages.length, messages);
        const { state, reason } = await second.note(ITEM);
        assertEquals(state, messages === 1 ? "stuck" : "delivered");
        if (messages === 1) {
          assertStringIncludes(
            String(reason),
            "the last run was killed before it could say how it went",
          );
        }
      });
    },
    ASKING,
    shared,
  );

/** What the READMEs ask for on a bucket: one serve delivers. */
const serving = (shared: Shared) =>
  Incidents.with(
    "webhook",
    async (incidents) => {
      const { repo, discord } = incidents;
      await incidents.open(ITEM, "Disk full");
      await repo.crashing(async ({ client, restart }) => {
        const sent = Promise.withResolvers<void>();
        const killed = Promise.withResolvers<void>();
        discord.onHandled = () => {
          sent.resolve();
          return killed.promise;
        };
        client(...RUN);
        await sent.promise;
        await restart(() => {
          discord.onHandled = () => {};
          killed.resolve();
          return Promise.resolve();
        });
        await until("the item is stuck", async () => {
          await client(...RUN).status;
          return (await incidents.note(ITEM)).state === "stuck";
        });
      });
      assertEquals(discord.messages.length, 1);
    },
    ASKING,
    shared,
  );

const CASES = {
  "two clones: a kill in one is carried on in the other": crashing,
  "two clones: a webhook's kill in one, then the other": asking,
  "one serve: a webhook's kill makes no second message": serving,
};

for (const [name, run] of Object.entries(CASES)) {
  Deno.test(`${name}, on a folder`, async () => {
    const path = await Deno.makeTempDir({ prefix: "factory-shared-" });
    try {
      await run({ type: "filesystem", path });
    } finally {
      await Deno.remove(path, { recursive: true });
    }
  });

  for (const { type, source, config } of datastores) {
    Deno.test(`${name}, on ${type}`, () =>
      run({
        type,
        source,
        config: { ...config, prefix: `outputs-${crypto.randomUUID()}` },
      }));
  }
}

/** Test and production, say: the same names, and one channel. */
const twoFactories = (shared: Shared, theirs: Shared) =>
  Incidents.with(
    "bot",
    async (one) => {
      const { discord } = one;
      discord.knowsNonces = false;
      await one.open(ITEM, "Disk full");
      await one.outputs(ITEM);
      await Incidents.with(
        "bot",
        async (other) => {
          await other.open(ITEM, "Fan broken");
          await other.outputs(ITEM);
          const contents = () => discord.messages.map(({ content }) => content);
          assertEquals(contents().length, 2, "one wrote over the other");
          const [mine] = contents();
          assertStringIncludes(mine, "Disk full");
          assertStringIncludes(contents()[1], "Fan broken");
          await other.repo.run(ITEM, "incident_close");
          await other.outputs(ITEM);
          assertEquals([contents().length, contents()[0]], [2, mine]);
        },
        { timeoutSeconds: 1 },
        theirs,
        discord,
      );
    },
    { timeoutSeconds: 1 },
    shared,
  );

for (const datastore of [undefined, ...datastores]) {
  Deno.test(
    `two factories with the same names each keep their message on ${
      datastore?.type ?? "a folder"
    }`,
    () =>
      withFolder(async (dir) => {
        const [one, other] = ["one", "other"].map((name): Shared =>
          datastore
            ? {
              ...datastore,
              config: { ...datastore.config, prefix: crypto.randomUUID() },
            }
            : { type: "filesystem", path: join(dir, name) }
        );
        await twoFactories(one, other);
      }),
  );
}
