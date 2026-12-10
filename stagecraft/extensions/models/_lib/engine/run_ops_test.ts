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

import { assert, assertEquals } from "@std/assert";
import {
  DEFINITION_SCHEMA_VERSION,
  type FactoryDefinition,
  parseDefinition,
} from "./definition_schema.ts";
import {
  acceptProduct,
  advance,
  checkpointRefusal,
  checkProduct,
  closeIfRecorded,
  currentHold,
  cycleLimit,
  dispatchCap,
  type Env,
  expectedOf,
  grantOverride,
  heldRefusal,
  hold,
  HOLD_REASON_MAX,
  lastAwaitingEvent,
  openDispatches,
  parkAtDispatchCap,
  rebind,
  type RebindInput,
  recordApproval,
  recordCheckpoint,
  recordDispatch,
  recordOutcome,
  recordUsage,
  rejectProduct,
  release,
  reset,
  resumeCheckpoint,
  retarget,
  stageWorkProducts,
  start,
  workProductsByExit,
  wouldRefuseAtCap,
} from "./run_ops.ts";
import { productsOf } from "./dispatch.ts";
import { parseExample } from "./fake_swamp.ts";
import { heldDispatchOverride } from "./awaiting.ts";
import { currentCycle, parseRun, type RunRecord } from "./run_record.ts";
import {
  ALICE,
  BOB,
  FAIL,
  NOBODY,
  PASS,
  smallDefinition,
  TEST_TRACKER,
  testEnv,
} from "./test_support.ts";

const DEFINITION = smallDefinition();

function fresh(env: Env = testEnv()): RunRecord {
  return start(
    DEFINITION,
    {
      key: "wi-1",
      tracker: TEST_TRACKER,
      factory: "team",
      definitionDigest: "sha256:l",
    },
    ALICE,
    env,
  );
}

async function toReview(run: RunRecord, env: Env): Promise<RunRecord> {
  const moved = await advance(
    run,
    DEFINITION,
    expectedOf(run),
    { transition: "submit" },
    PASS,
    ALICE,
    env,
  );
  assert(moved.ok, moved.ok ? "" : moved.reason);
  return moved.run;
}

// --- start ---------------------------------------------------------------------

Deno.test("start: at the initial stage, cycle 1, in a new era, journaled", () => {
  const run = fresh();
  assertEquals(run.stage, "write");
  assertEquals(run.entries, { write: 1 });
  assertEquals(run.era, "era-1");
  assertEquals(run.status, "active");
  assertEquals(run.factory, "team");
  assertEquals(run.definition, { digest: "sha256:l" });
  assertEquals(run.journal.map((e) => e.type), ["started"]);
  const started = run.journal[0];
  assert(started.type === "started");
  assertEquals(started.factory, "team");
  assertEquals(started.definition, { digest: "sha256:l" });
  assertEquals(run.journal[0].actor, ALICE);
});

// --- products ------------------------------------------------------------------

Deno.test("checkProduct: only products the current stage declares", () => {
  const run = fresh();
  assertEquals(
    checkProduct(run, DEFINITION, "artifact", "summary", { text: "t" }),
    { declared: true, errors: null },
  );
  const elsewhere = checkProduct(run, DEFINITION, "evidence", "test-run", {});
  assert(!elsewhere.declared);
  assert(elsewhere.reason.includes("does not declare evidence 'test-run'"));
});

Deno.test("checkProduct: a stage's resultEvidence uses the outcome contract", async () => {
  const env = testEnv();
  const run = await toReview(fresh(env), env);
  assertEquals(
    checkProduct(run, DEFINITION, "evidence", "test-run", {
      status: "succeeded",
      runId: "r1",
    }),
    { declared: true, errors: null },
  );
  const bad = checkProduct(run, DEFINITION, "evidence", "test-run", {
    status: "ok",
  });
  assert(bad.declared && bad.errors !== null);
});

Deno.test("products: a rejection is kept as feedback until a valid record clears it", () => {
  const env = testEnv();
  let run = fresh(env);
  const check = checkProduct(run, DEFINITION, "artifact", "summary", {
    text: "",
  });
  assert(check.declared && check.errors !== null);
  run = rejectProduct(
    run,
    "artifact",
    "summary",
    { text: "" },
    check.errors,
    ALICE,
    env,
  );
  assertEquals(run.validations.artifacts.summary.rejected, { text: "" });
  assertEquals(run.products.artifacts, {});
  run = acceptProduct(
    run,
    "artifact",
    "summary",
    { version: 1, digest: "sha256:d" },
    ALICE,
    env,
  );
  assertEquals(run.validations.artifacts, {});
  assertEquals(run.products.artifacts.summary.version, 1);
  assertEquals(run.products.artifacts.summary.stage, "write");
  assertEquals(run.journal.map((e) => e.type), [
    "started",
    "rejected",
    "recorded",
  ]);
});

// --- dispatch and usage --------------------------------------------------------

Deno.test("recordDispatch: ids never repeat, inputs are stored as plain JSON", () => {
  const env = testEnv();
  const run = fresh(env);
  const first = recordDispatch(
    run,
    DEFINITION,
    expectedOf(run),
    { inputs: { n: 3n }, prompt: "p" },
    ALICE,
    env,
  );
  assert(first.ok);
  assertEquals(first.value, 1);
  assertEquals(first.run.dispatches[0].inputs, { n: 3 });
  const second = recordDispatch(
    first.run,
    DEFINITION,
    expectedOf(first.run),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(second.ok);
  assertEquals(second.value, 2);
});

Deno.test("recordDispatch: subagent prompts are stored as sent and survive a round trip", () => {
  const env = testEnv();
  const run = fresh(env);
  const subagentPrompts = [{
    skill: "review",
    resultPaths: { review: "/r/wi-d1-1-review.json" },
    prompt: "p\n\n---\n\nWrite it to /r/wi-d1-1-review.json\n",
  }];
  const recorded = recordDispatch(
    run,
    DEFINITION,
    expectedOf(run),
    { inputs: {}, prompt: "p\n", subagentPrompts },
    ALICE,
    env,
  );
  assert(recorded.ok);
  assertEquals(recorded.run.dispatches[0].subagentPrompts, subagentPrompts);
  const parsed = parseRun(JSON.parse(JSON.stringify(recorded.run)));
  assert(parsed.ok);
  assertEquals(parsed.value.dispatches[0].subagentPrompts, subagentPrompts);
  // A dispatch recorded without them, as before this field existed, loads.
  const plain = recordDispatch(
    run,
    DEFINITION,
    expectedOf(run),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(plain.ok);
  assert(!("subagentPrompts" in plain.run.dispatches[0]));
  assert(parseRun(JSON.parse(JSON.stringify(plain.run))).ok);
});

Deno.test("recordDispatch: the call's resolved target is stored and survives a round trip", () => {
  const env = testEnv();
  const run = fresh(env);
  const behavior = { behaviorIdOrName: "agent-wi-7", methodName: "generate" };
  const called = recordDispatch(
    run,
    DEFINITION,
    expectedOf(run),
    { inputs: {}, behavior },
    ALICE,
    env,
  );
  assert(called.ok);
  assertEquals(called.run.dispatches[0].behavior, behavior);
  const parsed = parseRun(JSON.parse(JSON.stringify(called.run)));
  assert(parsed.ok);
  assertEquals(parsed.value.dispatches[0].behavior, behavior);
  const ran = recordDispatch(
    run,
    DEFINITION,
    expectedOf(run),
    { inputs: {}, workflow: "smoke-tests" },
    ALICE,
    env,
  );
  assert(ran.ok);
  assertEquals(ran.run.dispatches[0].workflow, "smoke-tests");
  // A dispatch recorded before the target was kept still loads.
  const plain = recordDispatch(
    run,
    DEFINITION,
    expectedOf(run),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(plain.ok);
  assert(!("behavior" in plain.run.dispatches[0]));
  assert(!("workflow" in plain.run.dispatches[0]));
  assert(parseRun(JSON.parse(JSON.stringify(plain.run))).ok);
});

Deno.test("recordUsage: attaches to a named dispatch after the run moved on, once", async () => {
  const env = testEnv();
  const run = fresh(env);
  const dispatched = recordDispatch(
    run,
    DEFINITION,
    expectedOf(run),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(dispatched.ok);
  const moved = await toReview(dispatched.run, env);
  const usage = recordUsage(
    moved,
    1,
    { inputTokens: 10, outputTokens: 5 },
    ALICE,
    env,
  );
  assert(usage.ok);
  assertEquals(usage.run.dispatches[0].usage, {
    inputTokens: 10,
    outputTokens: 5,
    attested: true,
  });
  assertEquals(usage.run.dispatches[0].stage, "write");
  const again = recordUsage(
    usage.run,
    1,
    { inputTokens: 1, outputTokens: 1 },
    ALICE,
    env,
  );
  assert(!again.ok && again.reason.includes("already has usage"));
  assert(
    !recordUsage(moved, 9, { inputTokens: 1, outputTokens: 1 }, ALICE, env).ok,
  );
});

Deno.test("recordUsage: takes a harness total alone, and refuses usage without tokens", () => {
  const env = testEnv();
  const run = fresh(env);
  const dispatched = recordDispatch(
    run,
    DEFINITION,
    expectedOf(run),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(dispatched.ok);
  assertEquals(dispatched.run.dispatches[0].mode, "interactive");
  const half = recordUsage(
    dispatched.run,
    1,
    { inputTokens: 10 },
    ALICE,
    env,
  );
  assert(!half.ok && half.reason.includes("totalTokens"), String(half));
  const total = recordUsage(
    dispatched.run,
    1,
    { totalTokens: 65155, toolUses: 4, durationMs: 90_000 },
    ALICE,
    env,
  );
  assert(total.ok);
  assertEquals(total.run.dispatches[0].usage, {
    totalTokens: 65155,
    toolUses: 4,
    durationMs: 90_000,
    attested: true,
  });
  assert(parseRun(JSON.parse(JSON.stringify(total.run))).ok);
});

// --- approvals -----------------------------------------------------------------

Deno.test("recordApproval: bound to every product in the era, including earlier stages", async () => {
  const env = testEnv();
  let run = acceptProduct(
    fresh(env),
    "artifact",
    "summary",
    { version: 2, digest: "sha256:s" },
    ALICE,
    env,
  );
  run = await toReview(run, env);
  const approved = recordApproval(
    run,
    DEFINITION,
    expectedOf(run),
    { gateId: "ship-approval", decision: "approve", note: "ok" },
    ALICE,
    env,
  );
  assert(approved.ok, approved.ok ? "" : approved.reason);
  assertEquals(approved.run.approvals[0].products, {
    artifacts: { summary: { version: 2, digest: "sha256:s" } },
    evidence: {},
  });
  assertEquals(approved.run.approvals[0].stage, "review");
  const declined = recordApproval(
    approved.run,
    DEFINITION,
    expectedOf(approved.run),
    { gateId: "ship-approval", decision: "decline" },
    NOBODY,
    env,
  );
  assert(declined.ok);
  assertEquals(declined.run.approvals.map((a) => [a.id, a.decision]), [
    [1, "approve"],
    [2, "decline"],
  ]);
});

Deno.test("recordApproval: an unknown gate or a stale view is refused", async () => {
  const env = testEnv();
  const run = await toReview(fresh(env), env);
  const unknown = recordApproval(
    run,
    DEFINITION,
    expectedOf(run),
    { gateId: "plan-approval", decision: "approve" },
    ALICE,
    env,
  );
  assert(
    !unknown.ok && unknown.reason.includes("ship-approval"),
    unknown.ok ? "" : unknown.reason,
  );
  const stale = recordApproval(
    run,
    DEFINITION,
    { ...expectedOf(run), stage: "write" },
    { gateId: "ship-approval", decision: "approve" },
    ALICE,
    env,
  );
  assert(!stale.ok && stale.reason.startsWith("stale:"));
});

Deno.test("recordApproval: a conditional gate takes decisions while its when is false", () => {
  const parsed = parseDefinition({
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages: [
      {
        id: "review",
        initial: true,
        transitions: [{
          name: "ship",
          to: "done",
          gates: [{
            type: "human-approval",
            config: { id: "look", when: "false" },
          }],
        }],
      },
      { id: "done", terminal: true },
    ],
  });
  assert(parsed.ok, parsed.ok ? "" : parsed.errors.join("\n"));
  const env = testEnv();
  let run = start(
    parsed.value,
    {
      key: "wi-c",
      tracker: TEST_TRACKER,
      factory: "team",
      definitionDigest: "sha256:c",
    },
    ALICE,
    env,
  );
  for (const decision of ["approve", "decline"] as const) {
    const result = recordApproval(
      run,
      parsed.value,
      expectedOf(run),
      { gateId: "look", decision },
      ALICE,
      env,
    );
    assert(result.ok, result.ok ? "" : result.reason);
    run = result.run;
  }
  assertEquals(run.approvals.map((a) => a.decision), ["approve", "decline"]);
});

// --- advance -------------------------------------------------------------------

Deno.test("advance: moves, counts entries, and journals", async () => {
  const env = testEnv();
  const run = await toReview(fresh(env), env);
  assertEquals(run.stage, "review");
  assertEquals(run.entries, { write: 1, review: 1 });
  const back = await advance(
    run,
    DEFINITION,
    expectedOf(run),
    { transition: "again" },
    PASS,
    ALICE,
    env,
  );
  assert(back.ok);
  assertEquals(back.run.entries, { write: 2, review: 1 });
  assertEquals(currentCycle(back.run), 2);
  const last = back.run.journal[back.run.journal.length - 1];
  assert(last.type === "advanced" && last.to === "write" && last.toCycle === 2);
  assertEquals(last.stage, "review");
});

Deno.test("advance: a stale view is refused and changes nothing", async () => {
  const env = testEnv();
  const run = fresh(env);
  const stale = await advance(
    run,
    DEFINITION,
    { ...expectedOf(run), cycle: 2 },
    { transition: "submit" },
    PASS,
    ALICE,
    env,
  );
  assert(!stale.ok && stale.reason.startsWith("stale:"));
  const otherEra = await advance(
    run,
    DEFINITION,
    { ...expectedOf(run), era: "era-0" },
    { transition: "submit" },
    PASS,
    ALICE,
    env,
  );
  assert(!otherEra.ok);
});

Deno.test("advance: unknown transitions and failing gates are refused with reasons", async () => {
  const env = testEnv();
  const run = fresh(env);
  const unknown = await advance(
    run,
    DEFINITION,
    expectedOf(run),
    { transition: "ship" },
    PASS,
    ALICE,
    env,
  );
  assert(
    !unknown.ok && unknown.reason.includes("submit"),
    unknown.ok ? "" : unknown.reason,
  );
  const blocked = await advance(
    run,
    DEFINITION,
    expectedOf(run),
    { transition: "submit" },
    FAIL,
    ALICE,
    env,
  );
  assert(!blocked.ok && blocked.reason.includes("not yet"));
});

Deno.test("advance: a manual transition needs a person's confirmation", async () => {
  const env = testEnv();
  const run = await toReview(fresh(env), env);
  const unconfirmed = await advance(
    run,
    DEFINITION,
    expectedOf(run),
    { transition: "force" },
    PASS,
    ALICE,
    env,
  );
  assert(!unconfirmed.ok && unconfirmed.reason.includes("manual"));
  const confirmed = await advance(
    run,
    DEFINITION,
    expectedOf(run),
    { transition: "force", manualConfirmed: true },
    PASS,
    ALICE,
    env,
  );
  assert(confirmed.ok);
  assertEquals(confirmed.run.status, "terminal");
});

Deno.test("advance: global transitions are available; a finished run refuses everything", async () => {
  const env = testEnv();
  const run = fresh(env);
  const aborted = await advance(
    run,
    DEFINITION,
    expectedOf(run),
    { transition: "abort" },
    PASS,
    ALICE,
    env,
  );
  assert(aborted.ok);
  assertEquals(aborted.run.stage, "aborted");
  assertEquals(aborted.run.status, "terminal");
  const after = await advance(
    aborted.run,
    DEFINITION,
    expectedOf(aborted.run),
    { transition: "abort" },
    PASS,
    ALICE,
    env,
  );
  assert(!after.ok && after.reason.includes("finished"));
  assert(
    !recordDispatch(
      aborted.run,
      DEFINITION,
      expectedOf(aborted.run),
      { inputs: {} },
      ALICE,
      env,
    ).ok,
  );
});

// --- reset -----------------------------------------------------------------------

Deno.test("reset: a new era at the initial stage; old records kept but out of era", async () => {
  const env = testEnv();
  let run = acceptProduct(
    fresh(env),
    "artifact",
    "summary",
    { version: 1, digest: "sha256:s" },
    ALICE,
    env,
  );
  const dispatched = recordDispatch(
    run,
    DEFINITION,
    expectedOf(run),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(dispatched.ok);
  run = await toReview(dispatched.run, env);
  const result = reset(run, DEFINITION, expectedOf(run), ALICE, env);
  assert(result.ok);
  assertEquals(result.value, "era-2");
  assertEquals(result.run.stage, "write");
  assertEquals(result.run.entries, { write: 1 });
  assertEquals(result.run.products, { artifacts: {}, evidence: {} });
  assertEquals(result.run.dispatches.map((d) => d.era), ["era-1"]);
  const last = result.run.journal[result.run.journal.length - 1];
  assert(
    last.type === "reset" && last.previousEra === "era-1" &&
      last.era === "era-2",
  );
  // The journal only grows: its length is the delivery key trackers use
  // (DESIGN.md, "Trackers"), so a reset must carry every event forward.
  assertEquals(result.run.journal.slice(0, run.journal.length), run.journal);
  assertEquals(result.run.journal.length, run.journal.length + 1);
  assert(
    !reset(run, DEFINITION, { ...expectedOf(run), stage: "write" }, ALICE, env)
      .ok,
  );
});

Deno.test("recordDispatch: a stale view is refused", () => {
  const env = testEnv();
  const run = fresh(env);
  const stale = recordDispatch(
    run,
    DEFINITION,
    { ...expectedOf(run), cycle: 2 },
    { inputs: {} },
    ALICE,
    env,
  );
  assert(!stale.ok && stale.reason.startsWith("stale:"));
});

Deno.test("recordApproval: a finished run takes no decisions", async () => {
  const env = testEnv();
  const run = await toReview(fresh(env), env);
  const done = await advance(
    run,
    DEFINITION,
    expectedOf(run),
    { transition: "force", manualConfirmed: true },
    PASS,
    ALICE,
    env,
  );
  assert(done.ok);
  const late = recordApproval(
    done.run,
    DEFINITION,
    expectedOf(done.run),
    { gateId: "ship-approval", decision: "approve" },
    ALICE,
    env,
  );
  assert(!late.ok && late.reason.includes("finished"));
});

Deno.test("reset: the work's title stays, as the key does", () => {
  const env = testEnv();
  const run = { ...fresh(env), title: "Add a board view" };
  const result = reset(run, DEFINITION, expectedOf(run), ALICE, env);
  assert(result.ok);
  assertEquals(result.run.title, "Add a board view");
});

Deno.test("reset: a finished run can be started over", async () => {
  const env = testEnv();
  const run = fresh(env);
  const aborted = await advance(
    run,
    DEFINITION,
    expectedOf(run),
    { transition: "abort" },
    PASS,
    ALICE,
    env,
  );
  assert(aborted.ok);
  const again = reset(
    aborted.run,
    DEFINITION,
    expectedOf(aborted.run),
    ALICE,
    env,
  );
  assert(again.ok);
  assertEquals(again.run.status, "active");
  assertEquals(again.run.stage, "write");
});

// --- circuit breakers ----------------------------------------------------------

/** loop <-> back, loop entered at most twice, one dispatch per cycle. */
function limited() {
  const result = parseDefinition({
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages: [
      {
        id: "loop",
        initial: true,
        maxCycles: 2,
        maxDispatchesPerCycle: 1,
        transitions: [{ name: "out", to: "back" }],
      },
      {
        id: "back",
        transitions: [{ name: "in", to: "loop" }, { name: "stop", to: "end" }],
      },
      { id: "end", terminal: true },
    ],
  });
  if (!result.ok) throw new Error(result.errors.join("\n"));
  return result.value;
}

async function take(
  definition: ReturnType<typeof limited>,
  run: RunRecord,
  transition: string,
  env: Env,
) {
  return await advance(
    run,
    definition,
    expectedOf(run),
    { transition },
    PASS,
    ALICE,
    env,
  );
}

Deno.test("cycle limit: entering a stage past maxCycles is refused, and says who can unblock it", async () => {
  const definition = limited();
  const env = testEnv();
  let run = start(
    definition,
    {
      key: "wi-1",
      tracker: TEST_TRACKER,
      factory: "team",
      definitionDigest: "sha256:l",
    },
    ALICE,
    env,
  );
  for (const t of ["out", "in", "out"]) {
    const moved = await take(definition, run, t, env);
    assert(moved.ok, moved.ok ? "" : moved.reason);
    run = moved.run;
  }
  assertEquals(cycleLimit(run, definition, "loop"), {
    count: 2,
    limit: 2,
    granted: 0,
    allowed: false,
  });
  const refused = await take(definition, run, "in", env);
  assert(!refused.ok);
  assert(
    refused.reason.includes(
      "'loop' has been entered 2 time(s) in this era, its limit is 2",
    ),
    refused.reason,
  );
  assert(
    refused.reason.includes("a person must grant a cycle override for 'loop'"),
  );
});

Deno.test("cycle overrides accumulate: each grant allows one more entry, none resets the count", async () => {
  const definition = limited();
  const env = testEnv();
  let run = start(
    definition,
    {
      key: "wi-1",
      tracker: TEST_TRACKER,
      factory: "team",
      definitionDigest: "sha256:l",
    },
    ALICE,
    env,
  );
  const go = async (t: string) => {
    const moved = await take(definition, run, t, env);
    assert(moved.ok, moved.ok ? "" : moved.reason);
    run = moved.run;
  };
  const grant = () => {
    const granted = grantOverride(
      run,
      definition,
      expectedOf(run),
      { kind: "cycle", stage: "loop", note: "one more" },
      ALICE,
      env,
    );
    assert(granted.ok);
    run = granted.run;
  };
  await go("out");
  await go("in");
  await go("out");
  grant();
  grant();
  await go("in"); // third entry: first grant
  await go("out");
  await go("in"); // fourth entry: second grant
  await go("out");
  assertEquals(cycleLimit(run, definition, "loop"), {
    count: 4,
    limit: 2,
    granted: 2,
    allowed: false,
  });
  assert(!(await take(definition, run, "in", env)).ok);
  assertEquals(run.overrides.map((o) => [o.id, o.kind, o.stage]), [[
    1,
    "cycle",
    "loop",
  ], [2, "cycle", "loop"]]);
  assertEquals(run.journal.filter((e) => e.type === "override").length, 2);
});

Deno.test("overrides belong to their era: a reset starts the counts afresh", () => {
  const definition = limited();
  const env = testEnv();
  let run = start(
    definition,
    {
      key: "wi-1",
      tracker: TEST_TRACKER,
      factory: "team",
      definitionDigest: "sha256:l",
    },
    ALICE,
    env,
  );
  const granted = grantOverride(
    run,
    definition,
    expectedOf(run),
    { kind: "cycle", stage: "loop" },
    ALICE,
    env,
  );
  assert(granted.ok);
  const fresh = reset(
    granted.run,
    definition,
    expectedOf(granted.run),
    ALICE,
    env,
  );
  assert(fresh.ok);
  run = fresh.run;
  assertEquals(cycleLimit(run, definition, "loop"), {
    count: 1,
    limit: 2,
    granted: 0,
    allowed: true,
  });
});

Deno.test("dispatch cap: past maxDispatchesPerCycle is a suspected runaway loop until a person grants more", () => {
  const definition = limited();
  const env = testEnv();
  let run = start(
    definition,
    {
      key: "wi-1",
      tracker: TEST_TRACKER,
      factory: "team",
      definitionDigest: "sha256:l",
    },
    ALICE,
    env,
  );
  const first = recordDispatch(
    run,
    definition,
    expectedOf(run),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(first.ok);
  run = first.run;
  const second = recordDispatch(
    run,
    definition,
    expectedOf(run),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(!second.ok);
  assert(
    second.reason.startsWith(
      "runaway loop suspected: stage 'loop' cycle 1 has had 1 dispatch(es), its limit is 1",
    ),
    second.reason,
  );
  const granted = grantOverride(
    run,
    definition,
    expectedOf(run),
    { kind: "dispatch" },
    ALICE,
    env,
  );
  assert(granted.ok);
  assertEquals(granted.run.overrides[0].cycle, 1);
  run = granted.run;
  assert(
    recordDispatch(run, definition, expectedOf(run), { inputs: {} }, ALICE, env)
      .ok,
  );
  assertEquals(dispatchCap(run, definition).granted, 1);
});

Deno.test("parkAtDispatchCap: journals the park once, only when the cap refuses, never on a stale view", () => {
  const definition = limited();
  const env = testEnv();
  let run = start(
    definition,
    {
      key: "wi-1",
      tracker: TEST_TRACKER,
      factory: "team",
      definitionDigest: "sha256:l",
    },
    ALICE,
    env,
  );
  const early = parkAtDispatchCap(run, definition, expectedOf(run), ALICE, env);
  assert(!early.ok);
  assertEquals(early.reason, "stage 'loop' may take one more dispatch");
  const first = recordDispatch(
    run,
    definition,
    expectedOf(run),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(first.ok);
  run = first.run;
  const stale = parkAtDispatchCap(
    run,
    definition,
    { ...expectedOf(run), cycle: 9 },
    ALICE,
    env,
  );
  assert(!stale.ok && stale.reason.startsWith("stale:"));
  const parked = parkAtDispatchCap(
    run,
    definition,
    expectedOf(run),
    ALICE,
    env,
  );
  assert(parked.ok);
  assertEquals(parked.value, {
    count: 1,
    limit: 1,
    granted: 0,
    allowed: false,
    interruptions: { count: 0, limit: 3 },
  });
  const event = parked.run.journal.at(-1);
  assertEquals(event?.type, "awaiting");
  assertEquals(event?.actor, ALICE);
  assertEquals(lastAwaitingEvent(parked.run), event);
  assertEquals(lastAwaitingEvent(parked.run)?.dispatchOverride, {
    count: 1,
    limit: 1,
    granted: 0,
  });
  assertEquals(lastAwaitingEvent(parked.run)?.exits, []);
  const again = parkAtDispatchCap(
    parked.run,
    definition,
    expectedOf(parked.run),
    ALICE,
    env,
  );
  assert(!again.ok);
  assertEquals(
    again.reason,
    "stage 'loop' is already parked at its dispatch cap",
  );
});

Deno.test("grantOverride: a stale view or an unknown stage is refused", () => {
  const definition = limited();
  const env = testEnv();
  const run = start(
    definition,
    {
      key: "wi-1",
      tracker: TEST_TRACKER,
      factory: "team",
      definitionDigest: "sha256:l",
    },
    ALICE,
    env,
  );
  const stale = grantOverride(
    run,
    definition,
    { ...expectedOf(run), cycle: 9 },
    { kind: "dispatch" },
    ALICE,
    env,
  );
  assert(!stale.ok && stale.reason.startsWith("stale:"));
  const unknown = grantOverride(
    run,
    definition,
    expectedOf(run),
    { kind: "cycle", stage: "nowhere" },
    ALICE,
    env,
  );
  assert(!unknown.ok && unknown.reason.includes("no stage 'nowhere'"));
});

Deno.test("cycle limit: a global escape transition is never closed by it", async () => {
  const result = parseDefinition({
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages: [
      { id: "work", initial: true, transitions: [{ name: "done", to: "end" }] },
      {
        id: "hold",
        maxCycles: 1,
        transitions: [{ name: "resume", to: "work" }],
      },
      { id: "end", terminal: true },
    ],
    globalTransitions: [{ name: "escalate", to: "hold" }],
  });
  assert(result.ok);
  const definition = result.value;
  const env = testEnv();
  let run = start(
    definition,
    {
      key: "wi-1",
      tracker: TEST_TRACKER,
      factory: "team",
      definitionDigest: "sha256:e",
    },
    ALICE,
    env,
  );
  for (const t of ["escalate", "resume", "escalate"]) {
    const moved = await take(definition, run, t, env);
    assert(moved.ok, moved.ok ? "" : moved.reason);
    run = moved.run;
  }
  assertEquals(
    run.entries.hold,
    2,
    "hold was entered past its maxCycles of 1 through the escape hatch",
  );
});

Deno.test("retarget: replaces externalRefs whole and journals the move; nothing else changes", async () => {
  const env = testEnv();
  let run = start(
    DEFINITION,
    {
      key: "wi-1",
      externalRefs: { "swamp-club": "12", "swamp-club.display": "#12" },
      tracker: TEST_TRACKER,
      factory: "team",
      definitionDigest: "sha256:l",
    },
    ALICE,
    env,
  );
  run = acceptProduct(
    run,
    "artifact",
    "summary",
    { version: 1, digest: "sha256:s" },
    ALICE,
    env,
  );
  run = await toReview(run, env);
  const result = retarget(
    run,
    expectedOf(run),
    {
      externalRefs: { "swamp-club": "7", "swamp-club.display": "#7" },
      reason: "12 duplicates 7",
    },
    NOBODY,
    env,
  );
  assert(result.ok, result.ok ? "" : result.reason);
  assertEquals(result.run.externalRefs, {
    "swamp-club": "7",
    "swamp-club.display": "#7",
  });
  const { externalRefs: _after, journal: after, ...restAfter } = result.run;
  const { externalRefs: _before, journal: before, ...restBefore } = run;
  assertEquals(restAfter, restBefore);
  assertEquals(after.slice(0, before.length), before);
  assertEquals(after.length, before.length + 1);
  const last = after[after.length - 1];
  assert(last.type === "retargeted");
  assertEquals(last.from, { "swamp-club": "12", "swamp-club.display": "#12" });
  assertEquals(last.to, { "swamp-club": "7", "swamp-club.display": "#7" });
  assertEquals(last.reason, "12 duplicates 7");
  assertEquals(last.actor, NOBODY);
  assertEquals([last.stage, last.cycle, last.era], ["review", 1, "era-1"]);
});

Deno.test("retarget: refused when finished, stale, naming no ticket, unchanged or without a reason", async () => {
  const env = testEnv();
  const run = start(
    DEFINITION,
    {
      key: "wi-1",
      externalRefs: { linear: "a" },
      tracker: TEST_TRACKER,
      factory: "team",
      definitionDigest: "sha256:l",
    },
    ALICE,
    env,
  );
  const refused = (
    r: RunRecord,
    input: { externalRefs: Record<string, string>; reason: string },
    expected = expectedOf(r),
  ): string => {
    const result = retarget(r, expected, input, ALICE, env);
    assert(!result.ok);
    return result.reason;
  };
  const ok = { externalRefs: { linear: "b" }, reason: "moved" };
  assert(
    refused(run, ok, { ...expectedOf(run), cycle: 2 }).startsWith("stale:"),
  );
  for (
    const externalRefs of [
      {} as Record<string, string>,
      { "linear.display": "A-2" },
      { linear: "" },
      { linear: "", "linear.display": "A-2" },
    ]
  ) {
    assert(
      refused(run, { ...ok, externalRefs }).includes("at least one ticket"),
      JSON.stringify(externalRefs),
    );
  }
  assert(
    refused(run, { ...ok, externalRefs: { linear: "a" } }).includes(
      "already has",
    ),
  );
  assert(refused(run, { ...ok, reason: "  " }).includes("reason"));
  const aborted = await advance(
    run,
    DEFINITION,
    expectedOf(run),
    { transition: "abort" },
    PASS,
    ALICE,
    env,
  );
  assert(aborted.ok);
  assert(refused(aborted.run, ok).includes("finished"));
  // A different map, even one that only adds a key, is a retarget.
  assert(
    retarget(
      run,
      expectedOf(run),
      { externalRefs: { linear: "a", "linear.display": "A-1" }, reason: "r" },
      ALICE,
      env,
    ).ok,
  );
});

Deno.test("rebind: replaces the tracker binding and externalRefs together, in one journaled event", async () => {
  const env = testEnv();
  let run = start(
    DEFINITION,
    {
      key: "wi-1",
      externalRefs: { builtin: "ops-1", "builtin.display": "SREMON-2131" },
      tracker: { instance: "board", kind: "builtin" },
      factory: "team",
      definitionDigest: "sha256:l",
    },
    ALICE,
    env,
  );
  run = await toReview(run, env);
  const result = rebind(
    run,
    expectedOf(run),
    {
      tracker: { instance: "jira", kind: "jira" },
      externalRefs: { jira: "10023", "jira.display": "SREMON-2131" },
      reason: "the team moved to Jira",
    },
    NOBODY,
    env,
  );
  assert(result.ok, result.ok ? "" : result.reason);
  assertEquals(result.run.tracker, { instance: "jira", kind: "jira" });
  assertEquals(result.run.externalRefs, {
    jira: "10023",
    "jira.display": "SREMON-2131",
  });
  const {
    tracker: _t,
    externalRefs: _r,
    journal: after,
    ...restAfter
  } = result.run;
  const {
    tracker: _t0,
    externalRefs: _r0,
    journal: before,
    ...restBefore
  } = run;
  assertEquals(restAfter, restBefore);
  assertEquals(after.slice(0, before.length), before);
  assertEquals(after.length, before.length + 1);
  const last = after[after.length - 1];
  assert(last.type === "rebound");
  assertEquals(last.from, {
    tracker: { instance: "board", kind: "builtin" },
    refs: { builtin: "ops-1", "builtin.display": "SREMON-2131" },
  });
  assertEquals(last.to, {
    tracker: { instance: "jira", kind: "jira" },
    refs: { jira: "10023", "jira.display": "SREMON-2131" },
  });
  assertEquals(last.reason, "the team moved to Jira");
  assertEquals([last.stage, last.cycle, last.era], ["review", 1, "era-1"]);
  // The run record still parses with the event in it.
  assert(parseRun(result.run).ok);
});

Deno.test("rebind: refused when finished, stale, to the same instance, naming no ticket on the new tracker, or without a reason", async () => {
  const env = testEnv();
  const run = start(
    DEFINITION,
    {
      key: "wi-1",
      externalRefs: { builtin: "ops-1" },
      tracker: { instance: "board", kind: "builtin" },
      factory: "team",
      definitionDigest: "sha256:l",
    },
    ALICE,
    env,
  );
  const ok: RebindInput = {
    tracker: { instance: "lin", kind: "linear" },
    externalRefs: { linear: "u-1", "linear.display": "ABC-1" },
    reason: "moved",
  };
  const refused = (
    r: RunRecord,
    input: RebindInput,
    expected = expectedOf(r),
  ): string => {
    const result = rebind(r, expected, input, ALICE, env);
    assert(!result.ok);
    return result.reason;
  };
  assert(rebind(run, expectedOf(run), ok, ALICE, env).ok);
  assert(
    refused(run, ok, { ...expectedOf(run), cycle: 2 }).startsWith("stale:"),
  );
  assert(
    refused(run, { ...ok, tracker: { instance: "board", kind: "builtin" } })
      .includes("already reports to tracker 'board'"),
  );
  for (
    const externalRefs of [
      {} as Record<string, string>,
      { "linear.display": "ABC-1" },
      { linear: "" },
      // A ticket, but on another tracker than the one moved to.
      { builtin: "ops-1" },
    ]
  ) {
    assert(
      refused(run, { ...ok, externalRefs }).includes(
        "naming the ticket on 'lin'",
      ),
      JSON.stringify(externalRefs),
    );
  }
  assert(refused(run, { ...ok, reason: "  " }).includes("reason"));
  const aborted = await advance(
    run,
    DEFINITION,
    expectedOf(run),
    { transition: "abort" },
    PASS,
    ALICE,
    env,
  );
  assert(aborted.ok);
  assert(refused(aborted.run, ok).includes("finished"));
});

// --- the dispatch lifecycle (swamp-club #3144) ---------------------------------

function restartable(stage: Record<string, unknown> = {}) {
  const result = parseDefinition({
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages: [
      {
        id: "work",
        initial: true,
        ...stage,
        transitions: [{ name: "done", to: "end" }],
      },
      { id: "end", terminal: true },
    ],
  });
  if (!result.ok) throw new Error(result.errors.join("\n"));
  return result.value;
}

function begin(definition: ReturnType<typeof restartable>, env: Env) {
  return start(
    definition,
    {
      key: "wi-1",
      tracker: TEST_TRACKER,
      factory: "team",
      definitionDigest: "sha256:r",
    },
    ALICE,
    env,
  );
}

function mustDispatch(
  definition: ReturnType<typeof restartable>,
  run: RunRecord,
  env: Env,
  extra: { driverId?: string; supersedes?: number } = {},
): RunRecord {
  const result = recordDispatch(
    run,
    definition,
    expectedOf(run),
    { inputs: {}, ...extra },
    NOBODY,
    env,
  );
  if (!result.ok) throw new Error(result.reason);
  return result.run;
}

Deno.test("dispatchCap: with nothing interrupted it is the plain dispatch cap", () => {
  const definition = restartable();
  const env = testEnv();
  let run = begin(definition, env);
  run = mustDispatch(definition, run, env);
  run = mustDispatch(definition, run, env);
  assertEquals(dispatchCap(run, definition), {
    count: 2,
    limit: 2,
    granted: 0,
    allowed: false,
    interruptions: { count: 0, limit: 3 },
  });
});

Deno.test("dispatch: a superseding dispatch closes the open one as interrupted and it does not count", () => {
  const definition = restartable();
  const env = testEnv();
  let run = begin(definition, env);
  run = mustDispatch(definition, run, env, { driverId: "w1" });
  run = mustDispatch(definition, run, env, { driverId: "w1", supersedes: 1 });
  const [first, second] = run.dispatches;
  assertEquals(first.outcome?.value, "interrupted");
  assertEquals(first.outcome?.supersededBy, 2);
  assertEquals(second.supersedes, 1);
  assertEquals(second.driverId, "w1");
  const outcome = run.journal.find((e) => e.type === "outcome");
  assertEquals(outcome?.type === "outcome" && outcome.dispatchId, 1);
  const cap = dispatchCap(run, definition);
  assertEquals(cap.count, 1);
  assertEquals(cap.interruptions, { count: 1, limit: 3 });
  assert(cap.allowed);
  assertEquals(openDispatches(run).map((d) => d.id), [2]);
  assertEquals(openDispatches(run, "w2"), []);
});

Deno.test("dispatch: supersedes must name an open dispatch of this stage entry", () => {
  const definition = restartable();
  const env = testEnv();
  let run = begin(definition, env);
  run = mustDispatch(definition, run, env);
  const missing = recordDispatch(
    run,
    definition,
    expectedOf(run),
    { inputs: {}, supersedes: 9 },
    NOBODY,
    env,
  );
  assert(!missing.ok && missing.reason === "no dispatch 9 to supersede");
  const closed = recordOutcome(run, 1, "failed", undefined, NOBODY, env);
  assert(closed.ok);
  const again = recordDispatch(
    closed.run,
    definition,
    expectedOf(closed.run),
    { inputs: {}, supersedes: 1 },
    NOBODY,
    env,
  );
  assert(!again.ok && again.reason.includes("already closed (failed)"));
});

Deno.test("dispatch: past maxInterruptionsPerCycle the next dispatch is refused as a restart loop", () => {
  const definition = restartable();
  const env = testEnv();
  let run = begin(definition, env);
  run = mustDispatch(definition, run, env);
  // Three interruptions are within the default limit.
  for (const id of [1, 2, 3]) {
    run = mustDispatch(definition, run, env, { supersedes: id });
  }
  assertEquals(dispatchCap(run, definition).interruptions?.count, 3);
  // The fourth supersede would make four: refused, and judged at the cap.
  const input = { inputs: {}, supersedes: 4 };
  assert(
    wouldRefuseAtCap(run, definition, expectedOf(run), input, NOBODY, env),
  );
  const refused = recordDispatch(
    run,
    definition,
    expectedOf(run),
    input,
    NOBODY,
    env,
  );
  assert(!refused.ok);
  assertEquals(
    refused.reason,
    "restart loop suspected: stage 'work' cycle 1 has had 4 interrupted " +
      "dispatch(es), its limit is 3; a person must grant a dispatch override " +
      "to dispatch again",
  );
});

Deno.test("parkAtDispatchCap: a refused supersede commits the close with the park, so the park stands", () => {
  const definition = restartable({ maxInterruptionsPerCycle: 1 });
  const env = testEnv();
  let run = begin(definition, env);
  run = mustDispatch(definition, run, env);
  run = mustDispatch(definition, run, env, { supersedes: 1 });
  const parked = parkAtDispatchCap(
    run,
    definition,
    expectedOf(run),
    NOBODY,
    env,
    2,
  );
  assert(parked.ok);
  const closed = parked.run.dispatches[1].outcome;
  assertEquals(closed?.value, "interrupted");
  assertEquals(closed?.supersededBy, undefined);
  assertEquals(lastAwaitingEvent(parked.run)?.dispatchOverride, {
    count: 0,
    limit: 2,
    granted: 0,
    interruptions: { count: 2, limit: 1 },
  });
  // The stored run itself refuses, so a later commit keeps the hold, and
  // the scan no longer finds the dispatch.
  assert(!dispatchCap(parked.run, definition).allowed);
  assert(heldDispatchOverride(parked.run, definition) !== undefined);
  assertEquals(openDispatches(parked.run), []);
});

Deno.test("parkAtDispatchCap: parked already, a refused supersede writes only its close", () => {
  const definition = restartable({
    maxDispatchesPerCycle: 1,
    maxInterruptionsPerCycle: 1,
  });
  const env = testEnv();
  let run = begin(definition, env);
  run = mustDispatch(definition, run, env);
  // Superseding the only dispatch frees its slot: no park.
  assert(
    !parkAtDispatchCap(run, definition, expectedOf(run), NOBODY, env, 1).ok,
  );
  run = mustDispatch(definition, run, env, { supersedes: 1 });
  const first = parkAtDispatchCap(
    run,
    definition,
    expectedOf(run),
    NOBODY,
    env,
  );
  assert(first.ok);
  const journalLength = first.run.journal.length;
  const again = parkAtDispatchCap(
    first.run,
    definition,
    expectedOf(first.run),
    NOBODY,
    env,
    2,
  );
  assert(again.ok);
  assertEquals(again.run.dispatches[1].outcome?.value, "interrupted");
  assertEquals(again.run.journal.length, journalLength + 1);
  assertEquals(again.run.journal.at(-1)?.type, "outcome");
});

Deno.test("dispatch override: one grant lifts the dispatch cap and the interruption cap", () => {
  const definition = restartable({
    maxDispatchesPerCycle: 1,
    maxInterruptionsPerCycle: 1,
  });
  const env = testEnv();
  let run = begin(definition, env);
  run = mustDispatch(definition, run, env);
  run = mustDispatch(definition, run, env, { supersedes: 1 });
  const closed = recordOutcome(
    run,
    2,
    "interrupted",
    "worker evicted",
    NOBODY,
    env,
  );
  assert(closed.ok);
  run = closed.run;
  assertEquals(run.dispatches[1].outcome?.reason, "worker evicted");
  assert(!dispatchCap(run, definition).allowed);
  const granted = grantOverride(
    run,
    definition,
    expectedOf(run),
    { kind: "dispatch" },
    ALICE,
    env,
  );
  assert(granted.ok);
  const cap = dispatchCap(granted.run, definition);
  assertEquals(cap.granted, 1);
  assert(cap.allowed);
});

Deno.test("recordOutcome: set once, named by id, refused for an unknown dispatch", () => {
  const definition = restartable();
  const env = testEnv();
  let run = begin(definition, env);
  run = mustDispatch(definition, run, env);
  assert(!recordOutcome(run, 5, "succeeded", undefined, NOBODY, env).ok);
  const done = recordOutcome(run, 1, "succeeded", undefined, NOBODY, env);
  assert(done.ok);
  const twice = recordOutcome(done.run, 1, "failed", undefined, NOBODY, env);
  assert(!twice.ok);
  assertEquals(twice.reason, "dispatch 1 already has an outcome (succeeded)");
  // A failure still counts against the dispatch cap; only interruptions do not.
  assertEquals(dispatchCap(done.run, definition).count, 1);
});

Deno.test("dispatch: a packet built for an id another dispatch took is refused as stale, not parked", () => {
  const definition = restartable({ maxDispatchesPerCycle: 1 });
  const env = testEnv();
  let run = begin(definition, env);
  run = mustDispatch(definition, run, env);
  const input = { inputs: {}, expectedId: 1 };
  assert(
    !wouldRefuseAtCap(run, definition, expectedOf(run), input, NOBODY, env),
  );
  const refused = recordDispatch(
    run,
    definition,
    expectedOf(run),
    input,
    NOBODY,
    env,
  );
  assert(!refused.ok);
  assert(refused.reason.startsWith("stale: dispatch 1 was recorded after"));
});

Deno.test("checkpoints: only the open, latest dispatch of its entry takes one, and the next dispatch resumes from it", () => {
  const definition = restartable();
  const env = testEnv();
  let run = begin(definition, env);
  run = mustDispatch(definition, run, env);
  assertEquals(resumeCheckpoint(run), undefined);
  const written = recordCheckpoint(
    run,
    1,
    { version: 1, digest: "sha256:a" },
    NOBODY,
    env,
  );
  assert(written.ok);
  run = written.run;
  const later = recordCheckpoint(
    run,
    1,
    { version: 2, digest: "sha256:b" },
    NOBODY,
    env,
  );
  assert(later.ok);
  run = later.run;
  assertEquals(run.journal.at(-1)?.type, "checkpoint");
  assertEquals(resumeCheckpoint(run)?.checkpoint.version, 2);
  run = mustDispatch(definition, run, env, { supersedes: 1 });
  // The interrupted dispatch is closed and replaced: a late write is refused.
  assertEquals(
    checkpointRefusal(run, 1),
    "dispatch 1 is closed (interrupted); only an open dispatch takes checkpoints",
  );
  assertEquals(resumeCheckpoint(run)?.dispatchId, 1);
  assertEquals(checkpointRefusal(run, 2), null);
  assertEquals(checkpointRefusal(run, 7), "no dispatch 7");
});

Deno.test("checkpoints: a replaced dispatch that never closed cannot overwrite the retry's", () => {
  const definition = restartable();
  const env = testEnv();
  let run = begin(definition, env);
  run = mustDispatch(definition, run, env);
  run = mustDispatch(definition, run, env);
  assertEquals(
    checkpointRefusal(run, 1),
    "dispatch 2 has replaced dispatch 1 in stage 'work' cycle 1",
  );
});

Deno.test("run record: dispatches written before the lifecycle still parse, and the new fields round-trip", () => {
  const definition = restartable();
  const env = testEnv();
  let run = begin(definition, env);
  run = mustDispatch(definition, run, env);
  const before = parseRun(structuredClone(run));
  assert(before.ok);
  assertEquals(before.value.dispatches[0].outcome, undefined);
  run = mustDispatch(definition, run, env, { driverId: "w1", supersedes: 1 });
  const checkpointed = recordCheckpoint(
    run,
    2,
    { version: 1, digest: "sha256:c" },
    NOBODY,
    env,
  );
  assert(checkpointed.ok);
  const after = parseRun(structuredClone(checkpointed.run));
  assert(after.ok);
  assertEquals(after.value, checkpointed.run);
});

Deno.test("checkpoints: a dispatch of an entry the work item has left, or of a finished run, takes none", async () => {
  const definition = restartable();
  const env = testEnv();
  let run = begin(definition, env);
  run = mustDispatch(definition, run, env);
  const moved = await advance(
    run,
    definition,
    expectedOf(run),
    { transition: "done" },
    () => Promise.resolve({ pass: true, failures: [] }),
    NOBODY,
    env,
  );
  assert(moved.ok, moved.ok ? "" : moved.reason);
  assertEquals(
    checkpointRefusal(moved.run, 1),
    "the work item finished at stage 'end'",
  );
  assertEquals(
    checkpointRefusal({ ...moved.run, status: "active" }, 1),
    "dispatch 1 is not in the current stage and cycle; nothing would " +
      "resume from its checkpoint",
  );
});

// --- closing a dispatch on its products (swamp-club #5032) -------------------

const EXAMPLES = new URL(
  "../../../../.claude/skills/stagecraft/references/examples/",
  import.meta.url,
);

async function exampleDefinitions(): Promise<[string, FactoryDefinition][]> {
  const out: [string, FactoryDefinition][] = [];
  for await (const entry of Deno.readDir(EXAMPLES)) {
    if (!entry.isFile || !entry.name.endsWith(".yaml")) continue;
    const parsed = parseDefinition(
      parseExample(await Deno.readTextFile(new URL(entry.name, EXAMPLES)))
        .definition,
    );
    if (!parsed.ok) throw new Error(`${entry.name}: ${parsed.errors}`);
    out.push([entry.name, parsed.value]);
  }
  return out;
}

Deno.test("stageWorkProducts: the same products, in order, as the packet lists", async () => {
  const definitions = [
    ["small", DEFINITION] as [string, FactoryDefinition],
    ...await exampleDefinitions(),
  ];
  let stages = 0;
  for (const [label, definition] of definitions) {
    for (const stage of definition.stages) {
      assertEquals(
        stageWorkProducts(stage),
        productsOf(stage).map((p) => ({ kind: p.kind, name: p.name })),
        `${label}: ${stage.id}`,
      );
      stages++;
    }
  }
  assert(stages > 10, `only ${stages} stages`);
});

Deno.test("workProductsByExit: each exit's products are its gates' work products; alternatives stay apart", async () => {
  const build = (await exampleDefinitions()).find(([n]) =>
    n === "build-swamp-extension.yaml"
  )?.[1];
  assert(build !== undefined);
  const plan = build.stages.find((s) => s.id === "plan");
  assert(plan !== undefined);
  const byExit = workProductsByExit(plan);
  assertEquals(
    byExit.find((e) => e.exit === "submit")?.products,
    [{ kind: "artifact", name: "plan" }],
  );
  assert(
    byExit.every((e) =>
      e.exit === "submit" ||
      e.products.every((p) => p.name !== "plan")
    ),
    JSON.stringify(byExit),
  );
  // A call stage whose exits gate on an approval only names none.
  const review = DEFINITION.stages.find((s) => s.id === "review");
  assert(review !== undefined);
  assertEquals(workProductsByExit(review), []);
});

function dispatched(run: RunRecord, env: Env): RunRecord {
  const d = recordDispatch(
    run,
    DEFINITION,
    expectedOf(run),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(d.ok, d.ok ? "" : d.reason);
  return d.run;
}

function accepted(
  run: RunRecord,
  kind: "artifact" | "evidence",
  name: string,
  env: Env,
): RunRecord {
  return acceptProduct(
    run,
    kind,
    name,
    { version: 1, digest: "sha256:d" },
    ALICE,
    env,
  );
}

Deno.test("closeIfRecorded: a call stage's result evidence closes its only open dispatch when no exit gates on it", async () => {
  const env = testEnv();
  let run = dispatched(await toReview(fresh(env), env), env);
  assertEquals(closeIfRecorded(run, DEFINITION, undefined, ALICE, env), run);
  run = accepted(run, "evidence", "test-run", env);
  const closed = closeIfRecorded(run, DEFINITION, undefined, ALICE, env);
  assertEquals(closed.dispatches[0].outcome?.value, "succeeded");
  assertEquals(closed.journal.at(-1)?.type, "outcome");
});

Deno.test("closeIfRecorded: a named dispatch closes only on its own entry's products recorded after it opened, and only once", () => {
  const env = testEnv();
  // Recorded before the dispatch: it does not finish it.
  let run = dispatched(accepted(fresh(env), "artifact", "summary", env), env);
  assertEquals(closeIfRecorded(run, DEFINITION, 1, ALICE, env), run);
  // pr is evidence no exit gates on: the submit exit's summary is the work.
  run = accepted(run, "evidence", "pr", env);
  assertEquals(closeIfRecorded(run, DEFINITION, 1, ALICE, env), run);
  run = accepted(run, "artifact", "summary", env);
  const closed = closeIfRecorded(run, DEFINITION, 1, ALICE, env);
  assertEquals(closed.dispatches[0].outcome?.value, "succeeded");
  // Already closed, or no such open dispatch: unchanged.
  assertEquals(closeIfRecorded(closed, DEFINITION, 1, ALICE, env), closed);
  assertEquals(closeIfRecorded(run, DEFINITION, 9, ALICE, env), run);
});

Deno.test("closeIfRecorded: with no dispatchId and two open, nothing closes", () => {
  const env = testEnv();
  let run = dispatched(dispatched(fresh(env), env), env);
  run = accepted(run, "artifact", "summary", env);
  assertEquals(closeIfRecorded(run, DEFINITION, undefined, ALICE, env), run);
  // Naming one closes that one.
  const closed = closeIfRecorded(run, DEFINITION, 2, ALICE, env);
  assertEquals(closed.dispatches.map((d) => d.outcome?.value), [
    undefined,
    "succeeded",
  ]);
});

Deno.test("closeIfRecorded: an exit whose needs another exit's include does not end the work", () => {
  // As the examples' check stage: failed needs checks, passed needs checks
  // and quality. Recording checks alone leaves the quality owed.
  const parsed = parseDefinition({
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages: [
      {
        id: "check",
        initial: true,
        work: { mode: "interactive", systemPrompt: "Check." },
        evidence: [
          { name: "checks", schema: { type: "object" } },
          { name: "quality", schema: { type: "object" } },
        ],
        transitions: [
          {
            name: "passed",
            to: "done",
            gates: [
              { type: "evidence-recorded", config: { name: "checks" } },
              { type: "evidence-recorded", config: { name: "quality" } },
            ],
          },
          {
            name: "failed",
            to: "done",
            gates: [{ type: "evidence-recorded", config: { name: "checks" } }],
          },
        ],
      },
      { id: "done", terminal: true },
    ],
  });
  assert(parsed.ok, parsed.ok ? "" : parsed.errors.join("\n"));
  const definition = parsed.value;
  const env = testEnv();
  let run = start(
    definition,
    {
      key: "wi-1",
      tracker: TEST_TRACKER,
      factory: "team",
      definitionDigest: "sha256:c",
    },
    ALICE,
    env,
  );
  const d = recordDispatch(
    run,
    definition,
    expectedOf(run),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(d.ok);
  run = accepted(d.run, "evidence", "checks", env);
  assertEquals(closeIfRecorded(run, definition, undefined, ALICE, env), run);
  run = accepted(run, "evidence", "quality", env);
  assertEquals(
    closeIfRecorded(run, definition, undefined, ALICE, env).dispatches[0]
      .outcome?.value,
    "succeeded",
  );
});

Deno.test("closeIfRecorded: a dispatch that sent subagents waits for every product their prompts name", () => {
  // The write stage's exit gates on summary only; the subagents were also
  // told to write pr. Summary alone leaves the dispatch open, so the stage
  // read still prints the prompts.
  const env = testEnv();
  const run0 = fresh(env);
  const d = recordDispatch(
    run0,
    DEFINITION,
    expectedOf(run0),
    {
      inputs: {},
      subagentPrompts: [
        {
          resultPaths: { summary: "/r/s.json", pr: "/r/pr.json" },
          prompt: "p",
        },
        {
          resultPaths: { summary: "/r/s2.json", pr: "/r/pr2.json" },
          prompt: "q",
        },
      ],
    },
    ALICE,
    env,
  );
  assert(d.ok);
  let run = accepted(d.run, "artifact", "summary", env);
  assertEquals(closeIfRecorded(run, DEFINITION, 1, ALICE, env), run);
  run = accepted(run, "evidence", "pr", env);
  assertEquals(
    closeIfRecorded(run, DEFINITION, 1, ALICE, env).dispatches[0].outcome
      ?.value,
    "succeeded",
  );
});

// --- holds (swamp-club #5564) ---------------------------------------------------

function held(
  run: RunRecord,
  env: Env,
  reason = "waiting on the API decision",
) {
  const result = hold(run, reason, undefined, ALICE, env);
  assert(result.ok, result.ok ? "" : result.reason);
  return result.run;
}

Deno.test("hold: journals a held event and moves nothing", async () => {
  const env = testEnv();
  const run = await toReview(fresh(env), env);
  const result = hold(
    run,
    "  waiting on the API decision ",
    undefined,
    ALICE,
    env,
  );
  assert(result.ok);
  assertEquals(result.value, true);
  const after = result.run;
  assertEquals(after.journal.length, run.journal.length + 1);
  const event = after.journal.at(-1)!;
  assert(event.type === "held");
  assertEquals(event.reason, "waiting on the API decision");
  assertEquals(event.actor, ALICE);
  assertEquals(event.stage, "review");
  const { journal: _a, ...rest } = after;
  const { journal: _b, ...before } = run;
  assertEquals(rest, before);
  const current = currentHold(after);
  assertEquals(current?.reason, "waiting on the API decision");
  assertEquals(current?.since, event.at);
  // It survives a parse: the run record keeps its schema.
  const parsed = parseRun(JSON.parse(JSON.stringify(after)));
  assert(parsed.ok);
  assertEquals(
    currentHold(parsed.value)?.reason,
    "waiting on the API decision",
  );
});

Deno.test("hold: again with another reason replaces it; the same reason writes nothing", () => {
  const env = testEnv();
  const run = held(fresh(env), env, "first");
  const same = hold(run, "first", undefined, BOB, env);
  assert(same.ok);
  assertEquals(same.value, false);
  assertEquals(same.run, run);
  const other = hold(run, "second", undefined, BOB, env);
  assert(other.ok && other.value);
  assertEquals(currentHold(other.run)?.reason, "second");
  assertEquals(currentHold(other.run)?.actor, BOB);
});

Deno.test("hold: refused when finished, stale, or the reason is empty, too long or more than a line", async () => {
  const env = testEnv();
  const run = fresh(env);
  const finished = await advance(
    run,
    DEFINITION,
    expectedOf(run),
    { transition: "abort" },
    PASS,
    ALICE,
    env,
  );
  assert(finished.ok);
  const done = hold(finished.run, "r", undefined, ALICE, env);
  assert(!done.ok && done.reason.includes("only an active work item"));
  const stale = hold(run, "r", { ...expectedOf(run), cycle: 9 }, ALICE, env);
  assert(!stale.ok && stale.reason.startsWith("stale:"));
  const current = hold(run, "r", expectedOf(run), ALICE, env);
  assert(current.ok);
  // A joined emoji and astral characters up to the limit are kept.
  assert(hold(run, "blocked 👩\u200D💻", undefined, ALICE, env).ok);
  assert(hold(run, "😀".repeat(HOLD_REASON_MAX), undefined, ALICE, env).ok);
  const named = hold(run, "bidi \u202e", undefined, ALICE, env);
  assert(!named.ok && named.reason.includes("U+202E"), JSON.stringify(named));
  for (
    const reason of [
      "   ",
      "x".repeat(HOLD_REASON_MAX + 1),
      "two\nlines",
      "bidi \u202e",
    ]
  ) {
    const refused = hold(run, reason, undefined, ALICE, env);
    assert(!refused.ok, JSON.stringify(reason));
  }
});

Deno.test("release: clears the hold; when not held it writes nothing", () => {
  const env = testEnv();
  const run = fresh(env);
  const none = release(run, undefined, ALICE, env);
  assert(none.ok);
  assertEquals(none.value, false);
  assertEquals(none.run, run);
  const h = held(run, env);
  const stale = release(h, { ...expectedOf(h), era: "other" }, BOB, env);
  assert(!stale.ok && stale.reason.startsWith("stale:"));
  const released = release(h, undefined, BOB, env);
  assert(released.ok && released.value);
  assertEquals(released.run.journal.at(-1)?.type, "released");
  assertEquals(released.run.journal.at(-1)?.actor, BOB);
  assertEquals(currentHold(released.run), undefined);
  // Held again after a release: the latest event decides.
  assertEquals(currentHold(held(released.run, env, "again"))?.reason, "again");
});

Deno.test("hold: dispatch, advance and reset are refused, naming the hold", async () => {
  const env = testEnv();
  const run = held(fresh(env), env);
  const dispatched = recordDispatch(
    run,
    DEFINITION,
    expectedOf(run),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(!dispatched.ok);
  assert(
    dispatched.reason.includes("held by user:alice") &&
      dispatched.reason.includes("waiting on the API decision") &&
      dispatched.reason.includes("before dispatching"),
    dispatched.reason,
  );
  const moved = await advance(
    run,
    DEFINITION,
    expectedOf(run),
    { transition: "submit" },
    PASS,
    ALICE,
    env,
  );
  assert(!moved.ok && moved.reason.includes("before advancing"));
  const again = reset(run, DEFINITION, expectedOf(run), ALICE, env);
  assert(!again.ok && again.reason.includes("before resetting"));
  assertEquals(heldRefusal(fresh(env), "x"), null);
  // Released, each goes through again.
  const free = release(run, undefined, ALICE, env);
  assert(free.ok);
  assert(
    recordDispatch(
      free.run,
      DEFINITION,
      expectedOf(free.run),
      { inputs: {} },
      ALICE,
      env,
    ).ok,
  );
});

Deno.test("hold: open dispatches still close, and a person still decides a gate", async () => {
  const env = testEnv();
  let run = fresh(env);
  const opened = recordDispatch(
    run,
    DEFINITION,
    expectedOf(run),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(opened.ok);
  run = held(opened.run, env);
  const closed = recordOutcome(
    run,
    opened.value,
    "failed",
    "stopped",
    ALICE,
    env,
  );
  assert(closed.ok, closed.ok ? "" : closed.reason);
  const accepted = acceptProduct(
    closed.run,
    "artifact",
    "summary",
    { version: 1, digest: "sha256:s" },
    ALICE,
    env,
  );
  assertEquals(currentHold(accepted)?.reason, "waiting on the API decision");
  // At the review stage, the approval is still a person's to give.
  const atReview = held(await toReview(fresh(env), env), env);
  const approved = recordApproval(
    atReview,
    DEFINITION,
    expectedOf(atReview),
    { gateId: "ship-approval", decision: "approve" },
    ALICE,
    env,
  );
  assert(approved.ok, approved.ok ? "" : approved.reason);
});

Deno.test("hold: a held work item at its dispatch cap is refused for the hold and does not park", () => {
  const definition = limited();
  const env = testEnv();
  let run = start(
    definition,
    {
      key: "wi-1",
      tracker: TEST_TRACKER,
      factory: "team",
      definitionDigest: "sha256:l",
    },
    ALICE,
    env,
  );
  const first = recordDispatch(
    run,
    definition,
    expectedOf(run),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(first.ok);
  run = held(first.run, env);
  assertEquals(
    wouldRefuseAtCap(run, definition, expectedOf(run), {}, ALICE, env),
    false,
  );
  const refused = recordDispatch(
    run,
    definition,
    expectedOf(run),
    { inputs: {} },
    ALICE,
    env,
  );
  assert(!refused.ok && refused.reason.includes("held by"));
});
