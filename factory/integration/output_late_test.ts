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
import { Incidents, PURPOSE } from "./process/output_set_up.ts";

async function* filesIn(folder: string): AsyncGenerator<string> {
  for await (const { name, isDirectory } of Deno.readDir(folder)) {
    const path = `${folder}/${name}`;
    if (isDirectory) yield* filesIn(path);
    else yield path;
  }
}

/** Whether some method of an outputs ledger is running in this repo. */
async function isLedgerBusy({ repo }: Incidents): Promise<boolean> {
  for await (const path of filesIn(`${repo.dir}/.swamp`)) {
    if (/\/factory\/outputs\/.*\.lock$/.test(path)) return true;
  }
  return false;
}

/**
 * Freezes a run once Discord has made its message, as a machine that goes to
 * sleep does, and wakes it up after `meanwhile`. False when it froze while it
 * held the ledger's lock: then nobody else could have run anything there.
 */
async function asleep(
  incidents: Incidents,
  item: string,
  meanwhile: () => Promise<void>,
): Promise<boolean> {
  const { repo, discord } = incidents;
  const log = await Deno.makeTempFile({ dir: repo.dir });
  const frozen = Promise.withResolvers<void>();
  const process = repo.startInto(
    log,
    ...["workflow", "run", "outputs", "--input", `item=${item}`],
  );
  discord.onHandled = () => {
    discord.onHandled = () => {};
    // By then it has the answer. It has yet to tell the ledger, which it does
    // within milliseconds, so this can come too late.
    setTimeout(() => {
      process.kill("SIGSTOP");
      frozen.resolve();
    }, 0);
  };
  try {
    await frozen.promise;
    if (await isLedgerBusy(incidents)) return false;
    await meanwhile();
    return true;
  } finally {
    process.kill("SIGCONT");
    await process.status;
  }
}

Deno.test("a delivery that wakes up after somebody looked makes no second message", async () => {
  await Incidents.with("webhook", async (incidents) => {
    const { repo, discord } = incidents;
    for (let attempt = 1;; attempt++) {
      assert(
        attempt <= 12,
        "it never froze between the message and the ledger",
      );
      const item = `incident-${attempt}`;
      const title = `Disk ${attempt}`;
      await incidents.open(item, title);
      const slept = await asleep(incidents, item, async () => {
        await incidents.passed(item);
        await repo.run(`${item}-outputs`, "retry", {
          purpose: PURPOSE,
          looked: true,
        });
      });
      if (!slept) continue;
      const mine = () =>
        discord.messages.filter((m) => m.content.includes(title));
      const [{ id }] = mine();
      await incidents.outputs(item);
      assertEquals(mine().length, 1);
      const note = await incidents.note(item);
      assertEquals(note.state, "stuck");
      assert(String(note.reason).includes(`"${id}"`));
      await repo.run(`${item}-outputs`, "retry", { purpose: PURPOSE, id });
      await repo.run(item, "incident_close");
      await incidents.outputs(item);
      assertEquals(mine().map((m) => m.content), [`**${title}**\nclosed`]);
      return;
    }
  }, { timeoutSeconds: 1, whenUnsure: "person" });
});

Deno.test("a delivery that sleeps while its request is on its way hides no message", async () => {
  await Incidents.with("webhook", async (incidents) => {
    const { repo, discord } = incidents;
    const item = "incident-1";
    await incidents.open(item, "Disk full");
    const log = await Deno.makeTempFile({ dir: repo.dir });
    const frozen = Promise.withResolvers<void>();
    const process = repo.startInto(
      log,
      ...["workflow", "run", "outputs", "--input", `item=${item}`],
    );
    // Before the answer, so it is waiting for one and holds no lock of the
    // ledger's.
    discord.onHandled = () => {
      discord.onHandled = () => {};
      process.kill("SIGSTOP");
      frozen.resolve();
    };
    const retry = (more: Record<string, unknown>) =>
      repo.run(`${item}-outputs`, "retry", { purpose: PURPOSE, ...more });
    try {
      await frozen.promise;
      await incidents.passed(item);
      // Somebody looks in the wrong place.
      await retry({ looked: true });
    } finally {
      process.kill("SIGCONT");
      await process.status;
    }
    await incidents.outputs(item);
    assertEquals(discord.messages.length, 1);
    // It says which, or only that there may be one: it may not have waited for
    // the answer any more.
    const [{ id }] = discord.messages;
    assertEquals((await incidents.note(item)).state, "stuck");
    await retry({ id });
    await incidents.outputs(item);
    // After a timeout the output lets the target rest, so this can wait.
    const { state, id: known } = await incidents.note(item);
    assert(state === "behind" || state === "delivered", String(state));
    assertEquals(known, id);
    assertEquals(discord.messages.length, 1);
  }, { timeoutSeconds: 1, whenUnsure: "person" });
});
