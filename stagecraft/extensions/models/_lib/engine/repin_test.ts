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
import {
  type FactoryDefinition,
  parseDefinition,
} from "./definition_schema.ts";
import {
  acceptProduct,
  advance,
  type Env,
  expectedOf,
  recordApproval,
  recordDispatch,
  repin,
  start,
} from "./run_ops.ts";
import { digestOf } from "./canonical.ts";
import { memoryStore, type RunStore } from "./run_store.ts";
import { parseRun, type RunRecord } from "./run_record.ts";
import {
  currentProductProblems,
  previewLines,
  repinPreview,
} from "./repin_preview.ts";
import { buildSummary } from "./summary.ts";
import { sameRules } from "./work_item_ops.ts";
import {
  ALICE,
  PASS,
  smallDefinition,
  TEST_TRACKER,
  testEnv,
} from "./test_support.ts";

const OLD = smallDefinition();
const TO = { digest: "sha256:new", version: 2 };

/** smallDefinition with `change` applied to its raw form. */
function changed(
  change: (raw: { stages: Array<Record<string, unknown>> }) => void,
): FactoryDefinition {
  const raw = structuredClone(OLD) as unknown as {
    stages: Array<Record<string, unknown>>;
  };
  change(raw);
  const parsed = parseDefinition(raw);
  if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
  return parsed.value;
}

function stage(
  raw: { stages: Array<Record<string, unknown>> },
  id: string,
): Record<string, unknown> {
  const found = raw.stages.find((s) => s.id === id);
  if (found === undefined) throw new Error(`no stage ${id}`);
  return found;
}

/** A run at review cycle 1 with a summary recorded on write, its payload in
 * `store`. */
async function atReview(store: RunStore, env: Env): Promise<RunRecord> {
  let run = start(
    OLD,
    {
      key: "wi-1",
      tracker: TEST_TRACKER,
      factory: "team",
      definitionDigest: "sha256:old",
    },
    ALICE,
    env,
  );
  run = { ...run, definition: { digest: "sha256:old", version: 1 } };
  const payload = { text: "hello there" };
  const version = await store.writePayload("artifact", "summary", payload);
  run = acceptProduct(
    run,
    "artifact",
    "summary",
    { version, digest: await digestOf(payload) },
    ALICE,
    env,
  );
  const moved = await advance(
    run,
    OLD,
    expectedOf(run),
    { transition: "submit" },
    PASS,
    ALICE,
    env,
  );
  assert(moved.ok, moved.ok ? "" : moved.reason);
  await store.writeRun(moved.run);
  return moved.run;
}

Deno.test("repin: same era, stage and cycle; everything recorded kept; journaled with both copies", async () => {
  const env = testEnv();
  const store = memoryStore();
  let run = await atReview(store, env);
  const approved = recordApproval(
    run,
    OLD,
    expectedOf(run),
    { gateId: "ship-approval", decision: "approve" },
    ALICE,
    env,
  );
  assert(approved.ok);
  run = approved.run;
  const result = repin(run, OLD, expectedOf(run), ALICE, env, TO);
  assert(result.ok, result.ok ? "" : result.reason);
  assertEquals(result.value, { digest: "sha256:old", version: 1 });
  const next = result.run;
  assertEquals(next.definition, TO);
  assertEquals(next.era, run.era);
  assertEquals(next.stage, "review");
  assertEquals(next.entries, run.entries);
  assertEquals(next.products, run.products);
  assertEquals(next.approvals, run.approvals);
  assertEquals(next.dispatches, run.dispatches);
  assertEquals(next.overrides, run.overrides);
  // The journal only grows, by one event.
  assertEquals(next.journal.slice(0, run.journal.length), run.journal);
  assertEquals(next.journal.length, run.journal.length + 1);
  const last = next.journal[next.journal.length - 1];
  assert(last.type === "repinned");
  assertEquals(last.from, { digest: "sha256:old", version: 1 });
  assertEquals(last.to, TO);
  assertEquals([last.era, last.stage, last.cycle], [run.era, "review", 1]);
  // It reads back through the stored schema.
  const parsed = parseRun(JSON.parse(JSON.stringify(next)));
  assert(parsed.ok, parsed.ok ? "" : parsed.errors.join("\n"));
});

Deno.test("repin: refuses a stale expectation, a finished run, and the definition it already follows", async () => {
  const env = testEnv();
  const run = await atReview(memoryStore(), env);
  const stale = repin(
    run,
    OLD,
    { ...expectedOf(run), stage: "write" },
    ALICE,
    env,
    TO,
  );
  assert(!stale.ok);
  assertStringIncludes(stale.reason, "stale");
  const same = repin(run, OLD, expectedOf(run), ALICE, env, {
    digest: "sha256:old",
    version: 3,
  });
  assert(!same.ok);
  assertStringIncludes(same.reason, "already follows");
  const done = await advance(
    run,
    OLD,
    expectedOf(run),
    { transition: "force", manualConfirmed: true },
    PASS,
    ALICE,
    env,
  );
  assert(done.ok);
  const finished = repin(
    done.run,
    OLD,
    expectedOf(done.run),
    ALICE,
    env,
    TO,
  );
  assert(!finished.ok);
  assertStringIncludes(finished.reason, "finished");
  assertStringIncludes(finished.reason, "reset with repin=true");
});

Deno.test("repin: refuses when the current stage is gone, naming the stages there are", async () => {
  const env = testEnv();
  const run = await atReview(memoryStore(), env);
  const without = changed((raw) => {
    raw.stages = raw.stages.filter((s) => s.id !== "review");
    stage(raw, "write").transitions = [{ name: "submit", to: "done" }];
  });
  const result = repin(run, without, expectedOf(run), ALICE, env, TO);
  assert(!result.ok);
  assertStringIncludes(result.reason, "has no stage 'review'");
  assertStringIncludes(result.reason, "write, done, aborted");
});

Deno.test("repin: refuses when the current stage is terminal in the new definition", async () => {
  const env = testEnv();
  const run = await atReview(memoryStore(), env);
  const terminal = changed((raw) => {
    const review = stage(raw, "review");
    for (const key of Object.keys(review)) {
      if (key !== "id") delete review[key];
    }
    review.terminal = true;
  });
  const result = repin(run, terminal, expectedOf(run), ALICE, env, TO);
  assert(!result.ok);
  assertStringIncludes(result.reason, "terminal");
});

Deno.test("repin: refuses while a dispatch of the stage entry is open", async () => {
  const env = testEnv();
  const run = await atReview(memoryStore(), env);
  const dispatched = recordDispatch(
    run,
    OLD,
    expectedOf(run),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(dispatched.ok);
  const result = repin(
    dispatched.run,
    OLD,
    expectedOf(dispatched.run),
    ALICE,
    env,
    TO,
  );
  assert(!result.ok);
  assertStringIncludes(result.reason, "still open");
  assertStringIncludes(result.reason, "record_outcome");
});

Deno.test("repin: refuses products of the entry the new schemas refuse", async () => {
  const env = testEnv();
  const run = await atReview(memoryStore(), env);
  const result = repin(run, OLD, expectedOf(run), ALICE, env, TO, [
    "evidence 'test-run' (bad)",
  ]);
  assert(!result.ok);
  assertStringIncludes(result.reason, "evidence 'test-run' (bad)");
});

Deno.test("currentProductProblems: checks only the current entry's products against the new schemas", async () => {
  const env = testEnv();
  const store = memoryStore();
  let run = await atReview(store, env);
  // summary was recorded on write: a stricter schema for it is not checked.
  const stricter = changed((raw) => {
    const write = stage(raw, "write");
    write.artifacts = [{
      name: "summary",
      schema: {
        type: "object",
        required: ["text", "title"],
        properties: { text: { type: "string" }, title: { type: "string" } },
      },
    }];
    stage(raw, "review").evidence = [{
      name: "lint",
      schema: {
        type: "object",
        required: ["clean"],
        properties: { clean: { type: "boolean" } },
      },
    }];
  });
  assertEquals(await currentProductProblems(run, stricter, store), {
    invalid: [],
    undeclared: [],
  });
  // Evidence recorded on review that its new schema refuses.
  const payload = { clean: "yes" };
  const version = await store.writePayload("evidence", "lint", payload);
  run = acceptProduct(
    run,
    "evidence",
    "lint",
    { version, digest: await digestOf(payload) },
    ALICE,
    env,
  );
  const problems = await currentProductProblems(run, stricter, store);
  assertEquals(problems.undeclared, []);
  assertEquals(problems.invalid.length, 1);
  assertStringIncludes(problems.invalid[0], "evidence 'lint'");
  // Under the old definition review declares no lint: kept, shown.
  assertEquals(
    (await currentProductProblems(run, OLD, store)).undeclared,
    ["evidence 'lint'"],
  );
});

Deno.test("repinPreview: a gate the new definition drops opens the exit at once; the approval given stays listed", async () => {
  const env = testEnv();
  const store = memoryStore();
  const run = await atReview(store, env);
  const looser = changed((raw) => {
    const review = stage(raw, "review");
    review.maxCycles = 1;
    review.transitions = [
      { name: "ship", to: "done" },
      { name: "force", to: "done", manual: true },
      { name: "again", to: "write" },
    ];
  });
  const preview = await repinPreview(
    run,
    OLD,
    looser,
    { digest: "sha256:new" },
    expectedOf(run),
    store,
    env,
  );
  assertEquals(preview.refusal, null);
  assertEquals(preview.current, false);
  assertEquals(preview.stagesAdded, []);
  assertEquals(preview.stagesRemoved, []);
  assert(preview.stageChanges.includes("maxCycles: 5 -> 1"));
  assert(preview.stageChanges.includes("exit 'ship' changed: gates changed"));
  assert(!preview.readyBefore.includes("ship"));
  assert(preview.readyAfter.includes("ship"));
  assertEquals(preview.heldBefore, ["ship [ship-approval]"]);
  assertEquals(preview.heldAfter, []);
  assertEquals(preview.capsReached.length, 1);
  assertStringIncludes(preview.capsReached[0], "cycle override");
  const lines = previewLines(preview, true).join("\n");
  assertStringIncludes(lines, "dry run: repin would move stage 'review'");
  assertStringIncludes(
    lines,
    "exits only a person can open: ship [ship-approval] -> none",
  );
  assertStringIncludes(lines, "exits that open: ship\n");
  assert(!lines.includes("exits that close"));
});

Deno.test("repinPreview: approvals by gate: still read, or read by no gate", async () => {
  const env = testEnv();
  const store = memoryStore();
  let run = await atReview(store, env);
  const approved = recordApproval(
    run,
    OLD,
    expectedOf(run),
    { gateId: "ship-approval", decision: "approve" },
    ALICE,
    env,
  );
  assert(approved.ok);
  run = approved.run;
  const renamed = changed((raw) => {
    const review = stage(raw, "review");
    review.transitions = [
      {
        name: "ship",
        to: "done",
        gates: [{ type: "human-approval", config: { id: "release-ok" } }],
      },
      { name: "again", to: "write" },
    ];
  });
  const kept = await repinPreview(
    run,
    OLD,
    OLD,
    { digest: "sha256:new" },
    expectedOf(run),
    store,
    env,
  );
  assertEquals(kept.approvalsCarried, ["ship-approval"]);
  const dropped = await repinPreview(
    run,
    OLD,
    renamed,
    { digest: "sha256:new" },
    expectedOf(run),
    store,
    env,
  );
  assertEquals(dropped.approvalsUnread, ["ship-approval"]);
  assert(dropped.stageChanges.includes("exit 'force' removed"));
});

Deno.test("repinPreview: the refusal and nothing else when the stage is gone; current when the digest matches", async () => {
  const env = testEnv();
  const store = memoryStore();
  const run = await atReview(store, env);
  const without = changed((raw) => {
    raw.stages = raw.stages.filter((s) => s.id !== "review");
    stage(raw, "write").transitions = [{ name: "submit", to: "done" }];
  });
  const preview = await repinPreview(
    run,
    OLD,
    without,
    { digest: "sha256:new" },
    expectedOf(run),
    store,
    env,
  );
  assertStringIncludes(preview.refusal ?? "", "has no stage 'review'");
  assertEquals(preview.stagesRemoved, ["review"]);
  const lines = previewLines(preview, false).join("\n");
  assertStringIncludes(lines, "refused:");
  assert(!lines.includes("exits that open"));
  assert(!lines.includes("no exit opens or closes"));
  const current = await repinPreview(
    run,
    OLD,
    OLD,
    { digest: "sha256:old" },
    expectedOf(run),
    store,
    env,
  );
  assert(current.current);
  assertStringIncludes(
    previewLines(current, true).join("\n"),
    "already on the factory's current definition",
  );
});

Deno.test("repinned: the summary names it", async () => {
  const env = testEnv();
  const run = await atReview(memoryStore(), env);
  const result = repin(run, OLD, expectedOf(run), ALICE, env, TO);
  assert(result.ok);
  assertStringIncludes(
    buildSummary(result.run, OLD).markdown,
    "repinned where it stands: definition sha256:old to sha256:new",
  );
});

Deno.test("sameRules: a copy pinned in an older format is current when its upgraded form is the definition", async () => {
  const digest = await digestOf(OLD);
  assert(
    await sameRules({ digest: "sha256:old-format", definition: OLD }, digest),
  );
  assert(await sameRules({ digest, definition: OLD }, digest));
  assert(
    !(await sameRules(
      { digest: "sha256:old-format", definition: OLD },
      "sha256:other",
    )),
  );
});

Deno.test("repinPreview: an exit that only becomes manual is a stage change, not an exit that opens and closes", async () => {
  const env = testEnv();
  const store = memoryStore();
  const run = await atReview(store, env);
  const manual = changed((raw) => {
    const review = stage(raw, "review");
    review.transitions = [
      {
        name: "ship",
        to: "done",
        gates: [{ type: "human-approval", config: { id: "ship-approval" } }],
      },
      { name: "force", to: "done", manual: true },
      { name: "again", to: "write", manual: true },
    ];
  });
  const preview = await repinPreview(
    run,
    OLD,
    manual,
    { digest: "sha256:new" },
    expectedOf(run),
    store,
    env,
  );
  assert(preview.stageChanges.includes("exit 'again' changed: now manual"));
  const lines = previewLines(preview, true).join("\n");
  assert(!lines.includes("exits that open"), lines);
  assert(!lines.includes("exits that close"), lines);
  assertStringIncludes(lines, "no exit opens or closes");
});
