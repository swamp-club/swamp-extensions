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
import { model as factory } from "./factory.ts";
import { type FakeSwamp, fakeSwamp } from "../_lib/engine/fake_swamp.ts";
import type { RunRecord } from "../_lib/engine/run_record.ts";
import { contextStore, loadRun } from "../_lib/engine/run_store.ts";
import type { MethodContextLike } from "../_lib/engine/work_item_ops.ts";
import { smallDefinition } from "../_lib/engine/test_support.ts";
import type { ProductCheck } from "../_lib/engine/product_check.ts";

// ---------------------------------------------------------------------------
// repair_products and check_products through the model types, on the fake
// swamp (swamp-club #5548). The divergence is the 5519 shape: a product is
// recorded, then the run record version before it is committed again.
// ---------------------------------------------------------------------------

const ITEM = "team-wi-abcdefgh";

type MethodName = keyof typeof model.methods;

async function call(
  swamp: FakeSwamp,
  name: MethodName,
  raw: Record<string, unknown> = {},
): Promise<void> {
  const method = model.methods[name];
  const execute = method.execute as (
    args: unknown,
    context: MethodContextLike,
  ) => Promise<unknown>;
  await execute(method.arguments.parse(raw), swamp.context(ITEM));
}

async function runOf(swamp: FakeSwamp): Promise<RunRecord> {
  const run = await loadRun(contextStore(swamp.context(ITEM)));
  assert(run !== null);
  return run;
}

function expectation(run: RunRecord): Record<string, string> {
  return {
    expectedStage: run.stage,
    expectedCycle: String(run.entries[run.stage] ?? 1),
    expectedEra: run.era,
  };
}

/** A work item whose summary was recorded, then lost to a run record
 * version written over it. */
async function diverged(): Promise<FakeSwamp> {
  const swamp = fakeSwamp();
  swamp.factory("team", smallDefinition());
  await call(swamp, "start", { factory: "team" });
  const before = await runOf(swamp);
  await call(swamp, "record_artifact", {
    name: "summary",
    payload: JSON.stringify({ text: "the summary" }),
    ...expectation(before),
  });
  swamp.resources.get(ITEM)?.get("run")?.push(structuredClone(before));
  return swamp;
}

function lastSummary(swamp: FakeSwamp): string {
  return String(swamp.logs.at(-1)?.props?.summary ?? "");
}

Deno.test("repair_products: a dry run lists the lost reference and writes nothing", async () => {
  const swamp = await diverged();
  const written = swamp.versionsWritten(ITEM);
  await call(swamp, "repair_products");
  assertEquals(swamp.versionsWritten(ITEM), written);
  const summary = lastSummary(swamp);
  assert(
    summary.startsWith(
      "dry run, nothing written; repair with apply=true:\n" +
        "artifact 'summary' version 1 is referenced by nothing in the run: " +
        "repairable, as recorded in stage 'write' cycle 1 at ",
    ),
    summary,
  );
});

Deno.test("repair_products: apply re-references it, the exit's gate passes and advance moves; a second apply writes nothing", async () => {
  const swamp = await diverged();
  await assertRejects(
    () =>
      call(swamp, "advance", {
        transition: "submit",
        ...expectation(
          swamp.resources.get(ITEM)!.get("run")!.at(-1) as RunRecord,
        ),
      }),
    Error,
    "artifact 'summary' has not been recorded",
  );
  await call(swamp, "repair_products", { apply: "true", onBehalfOf: "sam" });
  const run = await runOf(swamp);
  assertEquals(run.products.artifacts.summary?.version, 1);
  const event = run.journal.findLast((e) => e.type === "repaired");
  assertEquals(event?.actor, {
    principal: "user:alice",
    source: "platform",
    asserted: "sam",
  });
  assert(
    swamp.logs.some((l) =>
      String(l.props?.summary ?? "").startsWith(
        "repaired: re-referenced artifact 'summary' version 1",
      )
    ),
  );
  const written = swamp.versionsWritten(ITEM);
  await call(swamp, "repair_products", { apply: "true" });
  assertEquals(swamp.versionsWritten(ITEM), written);
  assertEquals(
    lastSummary(swamp),
    "no lost product references: nothing to repair; nothing written",
  );
  await call(swamp, "advance", { transition: "submit", ...expectation(run) });
  assertEquals((await runOf(swamp)).stage, "review");
});

Deno.test("repair_products: a name that matches nothing repairs nothing; version needs name", async () => {
  const swamp = await diverged();
  const written = swamp.versionsWritten(ITEM);
  await call(swamp, "repair_products", { apply: "true", name: "pr" });
  assertEquals(swamp.versionsWritten(ITEM), written);
  assertEquals(
    lastSummary(swamp),
    "no lost product references: nothing to repair; nothing written",
  );
  await assertRejects(
    () => call(swamp, "repair_products", { version: "1" }),
    Error,
    "version names a version of one product: give name too",
  );
});

Deno.test("repair_products: refused while the caller's expectation is stale", async () => {
  const swamp = await diverged();
  const run = await runOf(swamp);
  await assertRejects(
    () =>
      call(swamp, "repair_products", {
        apply: "true",
        expectedStage: "review",
        expectedCycle: "1",
        expectedEra: run.era,
      }),
    Error,
    "stale: ",
  );
});

Deno.test("check_products: lists the diverged work item with the repair command, writes the product-check record, and is clear once repaired", async () => {
  const swamp = await diverged();
  const check = async (): Promise<ProductCheck> => {
    await factory.methods.check_products.execute({}, swamp.context("team"));
    const versions = swamp.resources.get("team")?.get("product-check") ?? [];
    return versions.at(-1) as ProductCheck;
  };
  const found = await check();
  assertEquals(found.checked, 1);
  assertEquals(found.items.map((i) => [i.key, i.repairable]), [[ITEM, 1]]);
  assertEquals(found.items[0].divergences[0].type, "unreferenced");
  assert(
    lastSummary(swamp).includes(
      "repair: swamp behavior run @swamp/stagecraft/work-item " +
        `repair_products '${ITEM}', then again with --input apply=true`,
    ),
    lastSummary(swamp),
  );
  await call(swamp, "repair_products", { apply: "true" });
  const clear = await check();
  assertEquals(clear.items, []);
  assertEquals(
    lastSummary(swamp),
    "1 active work item(s) checked: no lost product references",
  );
});
