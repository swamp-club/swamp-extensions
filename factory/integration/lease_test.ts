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
import { fromFileUrl, join } from "@std/path";
import { filesOf, Repo, until } from "./harness.ts";

const ITEM = "@swamp/factory/item";
const LEASE = "@swamp/factory/lease";
const FACTORY = fromFileUrl(new URL("../", import.meta.url));

const withLeases = async (test: (repo: Repo) => Promise<void>) =>
  Repo.with(test, await filesOf("lease", "process.ts", "coder.ts"));

/** An open item that may hold these leases, and its plan's subject. */
async function open(repo: Repo, item: string, leases: string[]) {
  await repo.create(ITEM, item, { leases });
  await repo.run(item, "open", { title: "Fix it" });
  return await repo.advance(item, "plan", "v1");
}

const held = async (repo: Repo, lease: string) => {
  const { turn, ended } = await repo.data(lease, "lease-main");
  return [turn, (ended as { cause: string } | undefined)?.cause];
};

Deno.test("the README's stage works in a leased workspace and gives it back", async () => {
  const readme = await Deno.readTextFile(
    join(FACTORY, "ledgers/lease/README.md"),
  );
  const stage = readme.match(/^```yaml\n(inputs:[\s\S]*?)^```$/m)![1];
  await withLeases(async (repo) => {
    await repo.workflow("stage", stage);
    const run = (item: string) =>
      repo.swamp("workflow", "run", "stage", "--input", `item=${item}`);
    const log = (item: string) =>
      Deno.readTextFile(join(repo.dir, "work", item, "log"));

    const subject = await open(repo, "acme-42", ["lease-acme-42"]);
    await repo.create("@acme/coder", "acme-42-coder");
    const first = await run("acme-42");
    assert(first.ok, first.output);
    assertEquals(await log("acme-42"), `${subject}\n`);
    assertEquals(await held(repo, "lease-acme-42"), [1, "released"]);
    const note = await repo.summary("acme-42", "lease-acme-42", "plan");
    assertEquals([note.held, note.turn], [false, 1]);

    // Another run has it: this one neither works nor releases it.
    await repo.run("lease-acme-42", "acquire", { subject });
    const second = await run("acme-42");
    assert(!second.ok && second.output.includes("[factory:lease_held]"));
    assertEquals(await log("acme-42"), `${subject}\n`);
    assertEquals(await held(repo, "lease-acme-42"), [2, undefined]);

    // The work fails, and the workspace is given back all the same.
    await open(repo, "acme-43", ["lease-acme-43"]);
    await repo.create("@acme/coder", "acme-43-coder", { fails: true });
    assertEquals((await run("acme-43")).ok, false);
    assertEquals(await held(repo, "lease-acme-43"), [1, "released"]);
  });
});

Deno.test("of many that ask at once, one gets the lease", async () => {
  await withLeases(async (repo) => {
    const lease = "lease-staging";
    await repo.create(LEASE, lease);
    const subjects: string[] = [];
    for (const n of [1, 2, 3, 4]) {
      subjects.push(await open(repo, `acme-${n}`, n < 4 ? [lease] : []));
    }
    // One that the item does not name can never be held for it.
    await repo.refused(
      lease,
      "acquire",
      { subject: subjects[3] },
      "[factory:note_source_refused]",
    );
    const asked = [0, 1, 2, 0, 1, 2];
    const answers = await Promise.all(
      asked.map((n) => repo.try(lease, "acquire", { subject: subjects[n] })),
    );
    const won = answers.flatMap(({ ok }, n) => ok ? [asked[n]] : []);
    assertEquals(won.length, 1);
    for (const { ok, output } of answers) {
      assert(ok || output.includes("[factory:lease_held]"), output);
    }
    const mine = { subject: subjects[won[0]], turn: 1 };
    assertEquals(
      (await repo.data(lease, "lease-main")).subject,
      mine.subject,
    );

    // The item is rejected while it holds the lease.
    await repo.run(`acme-${won[0] + 1}`, "acme_reject");
    await repo.run(lease, "release", mine);
    const { noteRefused } = await repo.data(lease, "lease-main");
    assert(String(noteRefused).includes("refused note"), String(noteRefused));
    const other = subjects[(won[0] + 1) % 3];
    await repo.run(lease, "acquire", { subject: other });
    await repo.refused(lease, "release", mine, "[factory:lease_lost]");
    assertEquals(await held(repo, lease), [2, undefined]);
  });
});

Deno.test("after a killed run the next one goes on by itself", async () => {
  await withLeases(async (repo) => {
    const lease = "lease-staging";
    const subject = await open(repo, "acme-1", [lease]);
    const other = await open(repo, "acme-2", [lease]);
    await repo.create(LEASE, lease);
    const busy = join(repo.dir, "busy");
    const output = join(repo.dir, "output");

    /** Kills it while it waits for the item, which is kept busy. */
    const kill = async (method: string, args: Record<string, unknown>) => {
      const hang = repo.start(
        ...["behavior", "run", "acme-1", "acme_hang"],
        ...["--input", `file=${busy}`],
      );
      await until(
        "the item is busy",
        () => Deno.stat(busy).then(() => true, () => false),
      );
      const run = repo.startInto(
        output,
        ...["behavior", "run", lease, method],
        ...Object.entries(args).flatMap(([key, value]) => [
          ...["--input", `${key}:json=${JSON.stringify(value)}`],
        ]),
      );
      await until(
        `${method} runs`,
        async () => (await Deno.readTextFile(output)).includes("Executing"),
      );
      await new Promise((resolve) => setTimeout(resolve, 1_000));
      run.kill("SIGKILL");
      const { signal } = await run.status;
      assertEquals(signal, "SIGKILL", `${method} had ended by itself`);
      await Deno.remove(busy);
      await hang.status;
    };

    await kill("acquire", { subject });
    await repo.run(lease, "acquire", { subject });
    const { turn } = await repo.data(lease, "lease-main");
    const mine = { subject, turn };
    await kill("renew", mine);
    await repo.run(lease, "renew", mine);
    await kill("release", mine);
    await repo.run(lease, "release", mine);
    assertEquals(await held(repo, lease), [turn, "released"]);
    assertEquals((await repo.summary("acme-1", lease, "plan")).held, false);

    // And somebody else after one that never comes back.
    await kill("acquire", { subject });
    await repo.run(lease, "acquire", { subject: other });
    assertEquals((await repo.data(lease, "lease-main")).subject, other);
  });
});

Deno.test("an expired lease goes to the next one to ask", async () => {
  await withLeases(async (repo) => {
    const lease = "lease-staging";
    const first = await open(repo, "acme-1", [lease]);
    const second = await open(repo, "acme-2", [lease]);
    await repo.create(LEASE, lease, { term: 1 });
    await repo.run(lease, "acquire", { subject: first });
    const { until: end } = await repo.data(lease, "lease-main");
    await repo.refused(
      lease,
      "acquire",
      { subject: second },
      "[factory:lease_held]",
    );
    const left = Date.parse(String(end)) - Date.now();
    await new Promise((resolve) => setTimeout(resolve, left + 100));
    await repo.run(lease, "acquire", { subject: second });
    const { ended } = await repo.data(lease, "turn-1");
    assertEquals((ended as { cause: string }).cause, "expired");
    assertEquals((await repo.summary("acme-1", lease, "plan")).held, false);
    await repo.refused(
      lease,
      "renew",
      { subject: first, turn: 1 },
      "[factory:lease_lost]",
    );
    assertEquals(await held(repo, lease), [2, undefined]);
  });
});
