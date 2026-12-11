// Copyright (C) 2026 System Initiative, Inc.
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
import { type SwampRepo, withRepo } from "../harness.ts";
import { smallDefinition } from "../../extensions/models/_lib/engine/test_support.ts";

// ---------------------------------------------------------------------------
// swamp-club #5530 on the real engine: a work item in flight adopts the
// factory's current definition where it stands (repin), and the new gates
// apply at once; a stage the new definition removed is refused; and the
// shipped repin workflow moves every stale item of a factory, listing the
// one it refuses without stopping.
// ---------------------------------------------------------------------------

type Raw = { stages: Array<Record<string, unknown>> } & Record<string, unknown>;

function raw(): Raw {
  return JSON.parse(JSON.stringify(smallDefinition()));
}

function stageOf(def: Raw, id: string): Record<string, unknown> {
  const found = def.stages.find((s) => s.id === id);
  if (found === undefined) throw new Error(`no stage ${id}`);
  return found;
}

/** The small definition with ship's approval gate dropped. */
function withoutShipApproval(): Raw {
  const def = raw();
  stageOf(def, "review").transitions = [
    { name: "ship", to: "done" },
    { name: "force", to: "done", manual: true },
    { name: "again", to: "write" },
  ];
  return def;
}

/** Run `fn` in a fresh repo whose datastore is in `format`: swamp's default
 * (v2), or a v3 filesystem datastore set up before it holds any record. */
async function inRepo(
  format: "v2" | "v3",
  fn: (repo: SwampRepo) => Promise<void>,
): Promise<void> {
  const store = format === "v3"
    ? await Deno.makeTempDir({ prefix: "stagecraft-v3-" })
    : null;
  try {
    await withRepo(async (repo) => {
      if (store !== null) {
        await repo.swamp([
          "datastore",
          "setup",
          "filesystem",
          "--path",
          store,
          "--format",
          "3",
          "--json",
        ]);
      }
      await fn(repo);
    });
  } finally {
    if (store !== null) await Deno.remove(store, { recursive: true });
  }
}

/** Start a work item on `factory` and move it to review cycle 1. */
async function atReview(repo: SwampRepo, factory: string): Promise<string> {
  const key = await repo.newKey(factory);
  await repo.workItem(key, "start", { factory });
  await repo.workItem(key, "record_artifact", {
    name: "summary",
    payload: JSON.stringify({ text: "hello there" }),
    ...await repo.expected(key),
  });
  await repo.workItem(key, "advance", {
    transition: "submit",
    ...await repo.expected(key),
  });
  return key;
}

for (const format of ["v2", "v3"] as const) {
  Deno.test(`repin (${format}): a work item at review adopts the edited definition where it stands, and the dropped approval no longer holds ship`, async () => {
    await inRepo(format, async (repo) => {
      await repo.factory("team", raw());
      const key = await atReview(repo, "team");
      const before = await repo.run(key);
      const held = await repo.workItem(key, "advance", {
        transition: "ship",
        ...await repo.expected(key),
      }, { allowFailure: true });
      assert(held.code !== 0, "ship waits on its approval before the repin");

      await repo.editFactory("team", withoutShipApproval());
      const status = await repo.workItem(key, "status");
      assertStringIncludes(
        status.output,
        "the factory's definition has changed since this work item pinned it",
      );

      const dry = await repo.workItem(key, "repin", {
        dryRun: "true",
        ...await repo.expected(key),
      });
      assertStringIncludes(
        dry.output,
        "dry run: repin would move stage 'review'",
      );
      assertStringIncludes(dry.output, "ship [ship-approval] -> none");
      assertEquals((await repo.run(key)).definition, before.definition);

      const moved = await repo.workItem(key, "repin", {
        onBehalfOf: "sam",
        ...await repo.expected(key),
      });
      assertStringIncludes(moved.output, "repinned: now on definition");
      const after = await repo.run(key);
      assertEquals(after.definition.version, 2);
      assert(after.definition.digest !== before.definition.digest);
      assertEquals([after.era, after.stage, after.entries], [
        before.era,
        "review",
        before.entries,
      ]);
      const event = after.journal.findLast((e) => e.type === "repinned");
      assert(event?.type === "repinned");
      assertEquals(event.from, before.definition);
      assertEquals(event.to, after.definition);
      assertEquals(event.actor.asserted, "sam");

      await repo.workItem(key, "advance", {
        transition: "ship",
        ...await repo.expected(key),
      });
      assertEquals((await repo.run(key)).stage, "done");
    });
  });
}

Deno.test("repin: a stage the factory's definition removed is refused, and the work item is left as it was", async () => {
  await withRepo(async (repo) => {
    await repo.factory("team", raw());
    const key = await atReview(repo, "team");
    const before = await repo.run(key);
    const def = raw();
    def.stages = def.stages.filter((s) => s.id !== "review");
    stageOf(def, "write").transitions = [{ name: "submit", to: "done" }];
    await repo.editFactory("team", def);
    const refused = await repo.workItem(key, "repin", {
      onBehalfOf: "sam",
      ...await repo.expected(key),
    }, { allowFailure: true });
    assert(refused.code !== 0);
    assertStringIncludes(
      refused.output,
      "the factory's current definition has no stage 'review'",
    );
    assertEquals(await repo.run(key), before);
  });
});

for (const format of ["v2", "v3"] as const) {
  Deno.test(`repin workflow (${format}): moves every stale work item of a factory; one refused up front and one refused by repin itself do not stop the rest`, async () => {
    await inRepo(format, async (repo) => {
      await repo.factory("team", raw());
      // Created first, so the workflow tries it first: at write, with a
      // summary the new definition's schema refuses. Only repin reads the
      // payload, so stale_pins lists it as repinnable and the repin fails.
      const strict = await repo.newKey("team");
      await repo.workItem(strict, "start", { factory: "team" });
      await repo.workItem(strict, "record_artifact", {
        name: "summary",
        payload: JSON.stringify({ text: "no title" }),
        ...await repo.expected(strict),
      });
      const first = await atReview(repo, "team");
      const second = await atReview(repo, "team");
      // An open dispatch at write: stale_pins lists it as refused up front.
      const open = await repo.newKey("team");
      await repo.workItem(open, "start", { factory: "team" });
      await repo.workItem(open, "dispatch", { ...await repo.expected(open) });
      const pinned = (await repo.run(first)).definition.digest;
      const edited = withoutShipApproval();
      stageOf(edited, "write").artifacts = [{
        name: "summary",
        schema: {
          type: "object",
          required: ["text", "title"],
          properties: { text: { type: "string" }, title: { type: "string" } },
        },
      }];
      await repo.editFactory("team", edited);

      const run = (dryRun: string) =>
        repo.swamp([
          "workflow",
          "run",
          "@swamp/stagecraft/repin",
          "--input",
          "factory=team",
          "--input",
          "onBehalfOf=sam",
          "--input",
          `dryRun=${dryRun}`,
          "--json",
        ], { allowFailure: true });

      await run("true");
      for (const key of [strict, first, second, open]) {
        assertEquals((await repo.run(key)).definition.digest, pinned);
      }

      await run("false");
      for (const key of [first, second]) {
        const after = await repo.run(key);
        assert(after.definition.digest !== pinned, `${key} was not repinned`);
        assertEquals(after.stage, "review");
      }
      for (const key of [strict, open]) {
        assertEquals((await repo.run(key)).definition.digest, pinned);
      }
      const remaining = await repo.data("team", "stale-pins");
      const items = remaining.items as Array<{
        key: string;
        refusal: string | null;
      }>;
      assertEquals(items.map((i) => i.key).sort(), [open, strict].sort());
      assertStringIncludes(
        items.find((i) => i.key === open)?.refusal ?? "",
        "still open",
      );
      const refused = await repo.workItem(strict, "repin", {
        onBehalfOf: "sam",
        ...await repo.expected(strict),
      }, { allowFailure: true });
      assertStringIncludes(refused.output, "refuses product(s) recorded");
      assertStringIncludes(refused.output, "artifact 'summary'");
    });
  });
}
