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

import { assert, assertEquals, assertRejects } from "@std/assert";
import { model } from "./work_item.ts";
import { type FakeSwamp, fakeSwamp } from "../_lib/engine/fake_swamp.ts";
import { currentHold, systemEnv } from "../_lib/engine/run_ops.ts";
import type { RunRecord } from "../_lib/engine/run_record.ts";
import { contextStore, loadRun } from "../_lib/engine/run_store.ts";
import {
  describeStatus,
  type MethodContextLike,
} from "../_lib/engine/work_item_ops.ts";
import { smallDefinition } from "../_lib/engine/test_support.ts";

// The repin method on the fake swamp (swamp-club #5530): what it writes, what
// a dry run leaves alone, and what it refuses. The pure rules are in
// _lib/engine/repin_test.ts.

const ITEM = "wi-repin";

type Raw = { stages: Array<Record<string, unknown>> } & Record<string, unknown>;

function raw(): Raw {
  return JSON.parse(JSON.stringify(smallDefinition()));
}

function stageOf(def: Raw, id: string): Record<string, unknown> {
  const found = def.stages.find((s) => s.id === id);
  if (found === undefined) throw new Error(`no stage ${id}`);
  return found;
}

async function call(
  swamp: FakeSwamp,
  name: keyof typeof model.methods,
  input: Record<string, unknown> = {},
  initiatedBy?: string,
) {
  const method = model.methods[name];
  const args = method.arguments.parse(input);
  const execute = method.execute as (
    args: unknown,
    context: MethodContextLike,
  ) => Promise<unknown>;
  return await execute(args, swamp.context(ITEM, initiatedBy));
}

async function expected(swamp: FakeSwamp): Promise<Record<string, string>> {
  const view = await describeStatus(swamp.context(ITEM), systemEnv);
  return {
    expectedStage: view.expected.expectedStage,
    expectedCycle: String(view.expected.expectedCycle),
    expectedEra: view.expected.expectedEra,
  };
}

async function runOf(swamp: FakeSwamp): Promise<RunRecord> {
  const run = await loadRun(contextStore(swamp.context(ITEM)));
  assert(run !== null);
  return run;
}

function lastSummary(swamp: FakeSwamp): string {
  return String(swamp.logs.at(-1)?.props?.summary);
}

/** A work item at review cycle 1, its summary recorded on write. */
async function atReview(remote = false): Promise<FakeSwamp> {
  const swamp = fakeSwamp();
  swamp.factory("team", raw(), { remote });
  await call(swamp, "start", { factory: "team" });
  await call(swamp, "record_artifact", {
    name: "summary",
    payload: JSON.stringify({ text: "hello there" }),
    ...await expected(swamp),
  });
  await call(swamp, "advance", {
    transition: "submit",
    ...await expected(swamp),
  });
  return swamp;
}

/** The review stage with its approval gate dropped from ship. */
function withoutShipApproval(): Raw {
  const def = raw();
  stageOf(def, "review").transitions = [
    { name: "ship", to: "done" },
    { name: "force", to: "done", manual: true },
    { name: "again", to: "write" },
  ];
  return def;
}

Deno.test("repin: adopts the edited definition where the item stands, and its gates apply at once", async () => {
  const swamp = await atReview();
  const before = await runOf(swamp);
  const view = await describeStatus(swamp.context(ITEM), systemEnv);
  assert(
    !view.exits.some((t) => t.name === "ship" && t.ready),
    "ship waits on its approval before the repin",
  );
  swamp.factory("team", withoutShipApproval());

  await call(swamp, "repin", {
    ...await expected(swamp),
    onBehalfOf: "Sam",
  }, "user:alice");
  const run = await runOf(swamp);
  assertEquals(run.definition.version, 2);
  assert(run.definition.digest !== before.definition.digest);
  assertEquals([run.era, run.stage, run.entries], [
    before.era,
    "review",
    before.entries,
  ]);
  assertEquals(run.products, before.products);
  const last = run.journal.findLast((e) => e.type === "repinned");
  assert(last?.type === "repinned");
  assertEquals(last.from, before.definition);
  assertEquals(last.to, run.definition);
  assertEquals(last.actor.asserted, "sam");
  const summary = lastSummary(swamp);
  assert(summary.includes("repin moves stage 'review' cycle 1"), summary);
  assert(summary.includes("exit 'ship' changed: gates changed"), summary);
  assert(summary.includes("repinned: now on definition"), summary);
  assert(!summary.includes("no onBehalfOf"), summary);
  const after = await describeStatus(swamp.context(ITEM), systemEnv);
  assertEquals(after.definition.digest, run.definition.digest);
  assert(
    after.exits.some((t) => t.name === "ship" && t.ready),
    "the new definition's gates apply at once",
  );
});

Deno.test("repin: a dry run prints the differences and writes nothing", async () => {
  const swamp = await atReview();
  swamp.factory("team", withoutShipApproval());
  const written = swamp.versionsWritten(ITEM);
  await call(swamp, "repin", { ...await expected(swamp), dryRun: "true" });
  assertEquals(swamp.versionsWritten(ITEM), written);
  const summary = lastSummary(swamp);
  assert(summary.startsWith("dry run: repin would move stage 'review'"));
  assert(
    summary.includes(
      "exits only a person can open: ship [ship-approval] -> none",
    ),
  );
  assertEquals((await runOf(swamp)).definition.version, 1);
});

Deno.test("repin: on the definition it already follows, says so and writes nothing", async () => {
  const swamp = await atReview();
  const written = swamp.versionsWritten(ITEM);
  await call(swamp, "repin", { ...await expected(swamp) });
  assertEquals(swamp.versionsWritten(ITEM), written);
  assert(lastSummary(swamp).startsWith("already on the factory's current"));
});

Deno.test("repin: refuses a stage the new definition removed, and writes nothing", async () => {
  const swamp = await atReview();
  const def = raw();
  def.stages = def.stages.filter((s) => s.id !== "review");
  stageOf(def, "write").transitions = [{ name: "submit", to: "done" }];
  swamp.factory("team", def);
  const written = swamp.versionsWritten(ITEM);
  await assertRejects(
    async () => call(swamp, "repin", { ...await expected(swamp) }),
    Error,
    "repin refused: the factory's current definition has no stage 'review'",
  );
  assertEquals(swamp.versionsWritten(ITEM), written);
});

Deno.test("repin: a stale expectation is refused before the factory is read", async () => {
  const swamp = await atReview();
  await assertRejects(
    async () =>
      call(swamp, "repin", { ...await expected(swamp), expectedCycle: "2" }),
    Error,
    "stale:",
  );
});

Deno.test("repin: with no onBehalfOf, says the journal names only the caller", async () => {
  const swamp = await atReview();
  swamp.factory("team", withoutShipApproval());
  await call(swamp, "repin", { ...await expected(swamp) });
  assert(lastSummary(swamp).includes("no onBehalfOf"), lastSummary(swamp));
});

Deno.test("repin: reads a factory in the remote-worker shape too", async () => {
  const swamp = await atReview(true);
  swamp.factory("team", withoutShipApproval(), { remote: true });
  await call(swamp, "repin", { ...await expected(swamp) });
  assertEquals((await runOf(swamp)).definition.version, 2);
});

Deno.test("repin: a dry run that would be refused prints its preview and fails", async () => {
  const swamp = await atReview();
  const def = raw();
  def.stages = def.stages.filter((s) => s.id !== "review");
  stageOf(def, "write").transitions = [{ name: "submit", to: "done" }];
  swamp.factory("team", def);
  const written = swamp.versionsWritten(ITEM);
  await assertRejects(
    async () =>
      call(swamp, "repin", { ...await expected(swamp), dryRun: "true" }),
    Error,
    "repin refused: the factory's current definition has no stage 'review'",
  );
  assertEquals(swamp.versionsWritten(ITEM), written);
  assert(lastSummary(swamp).includes("  refused: "), lastSummary(swamp));
});

Deno.test("repin: a held work item is repinned and stays held; the preview says so", async () => {
  const swamp = await atReview();
  await call(swamp, "hold", {
    reason: "waiting on the platform team",
    onBehalfOf: "sam",
  });
  swamp.factory("team", withoutShipApproval());
  await call(swamp, "repin", { ...await expected(swamp), onBehalfOf: "sam" });
  const run = await runOf(swamp);
  assertEquals(run.definition.version, 2);
  assertEquals(currentHold(run)?.reason, "waiting on the platform team");
  const summary = lastSummary(swamp);
  assert(summary.includes("held by sam (via user:alice) since "), summary);
  assert(summary.includes("the hold stays"), summary);
  await assertRejects(
    async () =>
      call(swamp, "advance", { transition: "ship", ...await expected(swamp) }),
    Error,
    "held by sam",
  );
});
