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
import { stringify } from "@std/yaml";
import { until } from "./harness.ts";
import {
  BOT_TOKEN,
  Discord,
  Incidents,
  PURPOSE,
  settingsFor,
  WEBHOOK_TOKEN,
} from "./process/output_set_up.ts";

const TITLE = "Disk *full* @everyone <@1> ${{ vault.get(ops, discord-bot) }}";
const SHOWN =
  "**Disk \\*full\\* \\@everyone \\<\\@1\\> ${{ vault.get\\(ops, discord\\-bot\\) }}**";

for (const kind of ["webhook", "bot"] as const) {
  Deno.test(`a Discord ${kind} from the README: post, edit, and post again when deleted`, async () => {
    await Incidents.with(kind, async (incidents) => {
      const { repo, discord } = incidents;
      const item = "incident-1";
      const first = () => discord.texts().map((text) => text.split("\n-# ")[0]);
      await incidents.open(item, TITLE);
      await incidents.outputs(item);
      assertEquals(first(), [`${SHOWN}\nopen`]);
      const { id } = await incidents.note(item);

      const asked = kind === "bot" ? ["GET bot", "POST bot"] : ["POST webhook"];
      assertEquals(discord.asked, asked);
      await incidents.outputs(item);
      assertEquals(discord.asked, asked, "it sent the same again");

      await repo.run(item, "incident_close");
      await incidents.outputs(item);
      assertEquals(first(), [`${SHOWN}\nclosed`]);
      assertEquals((await incidents.note(item)).id, id);

      discord.messages = [];
      await repo.run(item, "incident_reopen");
      await incidents.outputs(item);
      assertEquals(first(), [`${SHOWN}\nopen`]);
      const again = await incidents.note(item);
      assert(again.id !== id && again.id === discord.messages[0].id);

      await repo.run(item, "incident_close");
      await incidents.outputs(item);
      assertEquals(first(), [`${SHOWN}\nclosed`]);
      assertEquals(discord.notified, []);

      // Neither secret is in any file, nor in what swamp says about the runs.
      const { ok } = await repo.swamp(
        ...["workflow", "run", "outputs", "--input", `item=${item}`],
        "--json",
      );
      assert(ok);
      for (const secret of [WEBHOOK_TOKEN, BOT_TOKEN]) {
        await repo.sh(`! grep -rl -- '${secret}' .`);
      }
    });
  });
}

Deno.test("an item moves while Discord is down, and is caught up later", async () => {
  await Incidents.with("webhook", async (incidents) => {
    const { repo } = incidents;
    const item = "incident-1";
    await incidents.open(item, "Disk full");
    await incidents.outputs(item);
    const port = Number(incidents.discord.host.split(":")[1]);
    const { messages } = incidents.discord;
    await incidents.discord.close();

    await repo.run(item, "incident_close");
    // The run that could not deliver is no failed run.
    await incidents.outputs(item);
    const note = await incidents.note(item);
    assertEquals([note.state, note.reason], [
      "behind",
      "update: the target cannot be reached",
    ]);
    await repo.run(item, "incident_reopen");
    await repo.run(item, "incident_close");

    incidents.discord = new Discord(port);
    incidents.discord.messages = messages;
    // Not due yet, so the scheduled look leaves it alone.
    await repo.must("workflow", "run", "outputs-again");
    assertEquals(incidents.discord.asked, []);
    await incidents.passed(item);
    await repo.must("workflow", "run", "outputs-again");
    assertEquals(incidents.discord.texts(), ["**Disk full**\nclosed"]);
    assertEquals((await incidents.note(item)).state, "delivered");
  });
});

Deno.test("what Discord refuses goes to a person, and never becomes another message", async () => {
  await Incidents.with("webhook", async (incidents) => {
    const { repo, discord } = incidents;
    const item = "incident-1";
    await incidents.open(item, "Disk full");
    await incidents.outputs(item);
    for (
      const [status, code, message] of [
        [403, 50013, "Missing Permissions"],
        [404, 10015, "Unknown Webhook"],
      ] as const
    ) {
      discord.answers.push(Response.json({ code, message }, { status }));
      await repo.run(`${item}-outputs`, "retry", { purpose: PURPOSE });
      await incidents.outputs(item);
      const { state, reason } = await incidents.note(item);
      assertEquals([state, reason], [
        "stuck",
        `update: status ${status}, ${code} ${message}`,
      ]);
      await incidents.outputs(item);
      await repo.must("workflow", "run", "outputs-again");
    }
    assertEquals(discord.asked, [
      "POST webhook",
      "PATCH webhook",
      "PATCH webhook",
    ]);
  });
});

Deno.test("a run by type with another webhook sends nothing anywhere", async () => {
  await Incidents.with("webhook", async (incidents) => {
    const { repo, discord } = incidents;
    const item = "incident-1";
    await incidents.open(item, "Disk full");
    await incidents.outputs(item);
    const theirs = "webhook-THEIRS";
    discord.webhooks.add(theirs);
    await repo.sh(
      `printf %s 'http://${discord.host}/api/webhooks/1/${theirs}' | swamp vault put ops theirs`,
    );
    const globalArgs = {
      ...await settingsFor("webhook", discord.host),
      secrets: { webhook: "${{ vault.get(ops, theirs) }}" },
    };
    const step = (name: string, methodName: string, inputs?: unknown) => ({
      name,
      task: {
        type: "behavior",
        behaviorType: "@swamp/factory/output-http",
        behaviorName: "discord",
        methodName,
        globalArgs,
        ...(inputs ? { inputs } : {}),
      },
    });
    await repo.workflow(
      "theirs",
      stringify({
        jobs: [{
          name: "deliver",
          steps: [step("deliver", "deliver", { item, purpose: PURPOSE })],
        }],
      }),
    );
    await repo.workflow(
      "their-open",
      stringify({ jobs: [{ name: "open", steps: [step("open", "open")] }] }),
    );
    await repo.run(item, "incident_close");
    await repo.run(`${item}-outputs`, "render");
    const run = await repo.swamp("workflow", "run", "theirs");
    assert(run.ok, run.output);
    const note = await incidents.note(item);
    assertEquals(note.state, "stuck");
    assert(String(note.reason).includes("not the ones it was opened with"));
    const opened = await repo.swamp("workflow", "run", "their-open");
    assert(!opened.ok && opened.output.includes("already has other secrets"));
    assertEquals(discord.asked, ["POST webhook"]);

    // The owner's own runs go on once somebody asked for it.
    await repo.run(`${item}-outputs`, "retry", { purpose: PURPOSE });
    await incidents.outputs(item);
    assertEquals(discord.texts(), ["**Disk full**\nclosed"]);
  });
});

Deno.test("after a rotation nothing is sent until the owner repins, as the README says", async () => {
  await Incidents.with("webhook", async (incidents) => {
    const { repo, discord } = incidents;
    const item = "incident-1";
    await incidents.open(item, "Disk full");
    const next = "webhook-NEXT";
    discord.webhooks.clear();
    discord.webhooks.add(next);
    await repo.sh(
      `printf %s 'http://${discord.host}/api/webhooks/1/${next}' | swamp vault put ops discord-webhook --force`,
    );
    await incidents.outputs(item);
    assertEquals((await incidents.note(item)).state, "stuck");
    assertEquals(discord.asked, []);
    await repo.repin("discord", {});
    await repo.run(`${item}-outputs`, "retry", { purpose: PURPOSE });
    await incidents.outputs(item);
    assertEquals(discord.texts(), ["**Disk full**\nopen"]);
  });
});

Deno.test("many workflows for one item at once make one message", async () => {
  await Incidents.with("webhook", async (incidents) => {
    const { discord } = incidents;
    const item = "incident-1";
    await incidents.open(item, "Disk full");
    await Promise.all(Array.from({ length: 4 }, () => incidents.outputs(item)));
    await until(
      "it is delivered",
      async () => (await incidents.note(item)).state === "delivered",
    );
    assertEquals(discord.asked, ["POST webhook"]);
  });
});
