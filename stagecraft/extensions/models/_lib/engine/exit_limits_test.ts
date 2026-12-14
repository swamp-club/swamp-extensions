// Exit limits (swamp-club #5093): maxCycles on a stage's exit counts the
// times that exit is taken, beside the stage's own maxCycles, which counts
// every way in. Both apply; a cycle override naming the exit adds one round.

import { assert, assertEquals } from "@std/assert";
import {
  DEFINITION_SCHEMA_VERSION,
  type FactoryDefinition,
  parseDefinition,
} from "./definition_schema.ts";
import {
  advance,
  closedLimits,
  type Env,
  exitCycleLimit,
  expectedOf,
  grantOverride,
  reset,
  start,
} from "./run_ops.ts";
import { parseRun, type RunRecord } from "./run_record.ts";
import { evaluateTransitions } from "./gates.ts";
import { personHeldExits } from "./awaiting.ts";
import { parksOf } from "./work_item_reads.ts";
import { memoryStore, startRun, update } from "./run_store.ts";
import { analyzeDefinition } from "./graph.ts";
import { nextOf, NextStepSchema, nextText, splitExits } from "./next_step.ts";
import { computeMetrics } from "./metrics.ts";
import { ALICE, PASS, TEST_TRACKER, testEnv } from "./test_support.ts";

/** The issue's factory: two reviews in series, each sending work back to
 * implement with its own limit, implement capping every entry. */
function twoReviews(
  implement: Record<string, unknown> = { maxCycles: 7 },
): Record<string, unknown> {
  return {
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages: [
      {
        id: "implement",
        initial: true,
        ...implement,
        transitions: [{ name: "submit", to: "code-review" }],
      },
      {
        id: "code-review",
        transitions: [
          { name: "accept", to: "test-review" },
          { name: "rework", to: "implement", maxCycles: 2 },
        ],
      },
      {
        id: "test-review",
        transitions: [
          { name: "accept", to: "release" },
          { name: "rework", to: "implement", maxCycles: 2 },
        ],
      },
      { id: "release", terminal: true },
    ],
  };
}

function parsed(raw: Record<string, unknown>): FactoryDefinition {
  const result = parseDefinition(raw);
  if (!result.ok) throw new Error(result.errors.join("\n"));
  return result.value;
}

const INPUT = {
  key: "wi-1",
  tracker: TEST_TRACKER,
  factory: "team",
  definitionDigest: "sha256:x",
};

async function walk(
  definition: FactoryDefinition,
  run: RunRecord,
  transitions: string[],
  env: Env,
): Promise<RunRecord> {
  for (const transition of transitions) {
    const moved = await advance(
      run,
      definition,
      expectedOf(run),
      { transition },
      PASS,
      ALICE,
      env,
    );
    assert(moved.ok, moved.ok ? "" : moved.reason);
    run = moved.run;
  }
  return run;
}

function exit(definition: FactoryDefinition, stage: string, name: string) {
  const found = definition.stages.find((s) => s.id === stage)?.transitions
    ?.find((t) => t.name === name);
  if (found === undefined) throw new Error(`no exit ${stage}.${name}`);
  return found;
}

// Code review sends work back twice; test review then still has both of its.
const CODE_REVIEW_TWICE = [
  "submit",
  "rework",
  "submit",
  "rework",
  "submit",
];

Deno.test("exit limits: one review's send-backs never count against another's", async () => {
  const definition = parsed(twoReviews());
  const env = testEnv();
  let run = start(definition, INPUT, ALICE, env);
  run = await walk(definition, run, CODE_REVIEW_TWICE, env);
  assertEquals(run.stage, "code-review");
  assertEquals(
    exitCycleLimit(
      run,
      "code-review",
      exit(definition, "code-review", "rework"),
    ),
    { count: 2, limit: 2, granted: 0, allowed: false },
  );
  assertEquals(
    exitCycleLimit(
      run,
      "test-review",
      exit(definition, "test-review", "rework"),
    ),
    { count: 0, limit: 2, granted: 0, allowed: true },
  );
  const refused = await advance(
    run,
    definition,
    expectedOf(run),
    { transition: "rework" },
    PASS,
    ALICE,
    env,
  );
  assert(!refused.ok);
  assertEquals(
    refused.reason,
    "exit 'rework' has been taken 2 time(s) in this era, its limit is 2; a " +
      "person must grant a cycle override for exit 'rework' to take it again",
  );
  // Test review still sends work back twice.
  run = await walk(
    definition,
    run,
    ["accept", "rework", "submit", "accept", "rework"],
    env,
  );
  assertEquals(run.stage, "implement");
  assertEquals(run.entries.implement, 5);
});

Deno.test("exit limits: each override reopens the exit for one more round, and only that exit", async () => {
  const definition = parsed(twoReviews());
  const env = testEnv();
  let run = start(definition, INPUT, ALICE, env);
  run = await walk(definition, run, CODE_REVIEW_TWICE, env);
  // A stage override for implement does not open the exit's own limit.
  const stageGrant = grantOverride(
    run,
    definition,
    expectedOf(run),
    { kind: "cycle", stage: "implement" },
    ALICE,
    env,
  );
  assert(stageGrant.ok);
  run = stageGrant.run;
  assertEquals(
    closedLimits(run, definition, exit(definition, "code-review", "rework"))
      .map((c) => c.on),
    ["exit"],
  );
  const grant = () => {
    const granted = grantOverride(
      run,
      definition,
      expectedOf(run),
      { kind: "cycle", transition: "rework", note: "one more" },
      ALICE,
      env,
    );
    assert(granted.ok, granted.ok ? "" : granted.reason);
    run = granted.run;
  };
  grant();
  assertEquals(run.overrides.at(-1), {
    id: 2,
    kind: "cycle",
    stage: "code-review",
    transition: "rework",
    note: "one more",
    era: run.era,
    at: run.overrides.at(-1)?.at as string,
    actor: ALICE,
  });
  const event = run.journal.at(-1);
  assert(event?.type === "override");
  assertEquals([event.for, event.transition], ["code-review", "rework"]);
  run = await walk(definition, run, ["rework", "submit"], env);
  assert(
    closedLimits(run, definition, exit(definition, "code-review", "rework"))
      .length > 0,
  );
  grant();
  run = await walk(definition, run, ["rework"], env);
  assertEquals(run.stage, "implement");
});

Deno.test("exit limits: the stage's maxCycles still applies, and when both close both are named", async () => {
  // implement may be entered 3 times in all: the start and two send-backs.
  const definition = parsed(twoReviews({ maxCycles: 3 }));
  const env = testEnv();
  let run = start(definition, INPUT, ALICE, env);
  run = await walk(definition, run, CODE_REVIEW_TWICE, env);
  assertEquals(
    closedLimits(run, definition, exit(definition, "code-review", "rework"))
      .map((c) => c.on),
    ["exit", "stage"],
  );
  const refused = await advance(
    run,
    definition,
    expectedOf(run),
    { transition: "rework" },
    PASS,
    ALICE,
    env,
  );
  assert(!refused.ok);
  assert(refused.reason.startsWith("exit 'rework' has been taken 2"));
  assert(
    refused.reason.includes(
      "; and stage 'implement' has been entered 3 time(s)",
    ),
    refused.reason,
  );
  // Test review's exit is open, but implement is at its limit.
  run = await walk(definition, run, ["accept"], env);
  assertEquals(
    closedLimits(run, definition, exit(definition, "test-review", "rework"))
      .map((c) => c.on),
    ["stage"],
  );
});

Deno.test("exit limits: a run stored before exit limits reads cleanly and counts from its journal", async () => {
  // The definition as a factory had it before exits had maxCycles.
  const before = twoReviews();
  for (const stage of before.stages as { transitions?: object[] }[]) {
    for (const t of stage.transitions ?? []) {
      delete (t as { maxCycles?: number }).maxCycles;
    }
  }
  const old = parsed(before);
  const env = testEnv();
  let run = start(old, INPUT, ALICE, env);
  run = await walk(old, run, CODE_REVIEW_TWICE, env);
  const granted = grantOverride(
    run,
    old,
    expectedOf(run),
    { kind: "cycle", stage: "implement" },
    ALICE,
    env,
  );
  assert(granted.ok);
  // Stored and read back: no field the older release did not write.
  const stored = JSON.parse(JSON.stringify(granted.run));
  assert(!("transition" in stored.overrides[0]));
  const read = parseRun(stored);
  assert(read.ok, read.ok ? "" : read.errors.join("\n"));
  assert(!("transition" in read.value.overrides[0]));
  // Under a definition that adds exit limits, the journal already says how
  // often each exit was taken, and the stage override opens no exit.
  const now = parsed(twoReviews());
  assertEquals(
    closedLimits(read.value, now, exit(now, "code-review", "rework")),
    [{ on: "exit", limit: { count: 2, limit: 2, granted: 0, allowed: false } }],
  );
  assertEquals(
    exitCycleLimit(
      read.value,
      "test-review",
      exit(now, "test-review", "rework"),
    ),
    { count: 0, limit: 2, granted: 0, allowed: true },
  );
});

Deno.test("exit limits: a reset starts the counts afresh", async () => {
  const definition = parsed(twoReviews());
  const env = testEnv();
  let run = start(definition, INPUT, ALICE, env);
  run = await walk(definition, run, CODE_REVIEW_TWICE, env);
  const fresh = reset(run, definition, expectedOf(run), ALICE, env);
  assert(fresh.ok);
  run = await walk(definition, fresh.run, ["submit"], env);
  assertEquals(
    exitCycleLimit(
      run,
      "code-review",
      exit(definition, "code-review", "rework"),
    ),
    { count: 0, limit: 2, granted: 0, allowed: true },
  );
});

Deno.test("exit limits: a grant names an exit that has its own limit", async () => {
  const definition = parsed(twoReviews());
  const env = testEnv();
  let run = start(definition, INPUT, ALICE, env);
  run = await walk(definition, run, ["submit"], env);
  const unknown = grantOverride(
    run,
    definition,
    expectedOf(run),
    { kind: "cycle", transition: "nope" },
    ALICE,
    env,
  );
  assert(!unknown.ok);
  assertEquals(
    unknown.reason,
    "stage 'code-review' has no exit 'nope' to grant a cycle override for " +
      "(there is: accept, rework)",
  );
  const unlimited = grantOverride(
    run,
    definition,
    expectedOf(run),
    { kind: "cycle", transition: "accept" },
    ALICE,
    env,
  );
  assert(!unlimited.ok);
  assertEquals(
    unlimited.reason,
    "exit 'accept' of stage 'code-review' has no maxCycles of its own; " +
      "grant a cycle override for stage 'test-review' instead",
  );
  const neither = grantOverride(
    run,
    definition,
    expectedOf(run),
    { kind: "cycle" },
    ALICE,
    env,
  );
  assert(!neither.ok);
  // Another stage's exit, named with its stage.
  const other = grantOverride(
    run,
    definition,
    expectedOf(run),
    { kind: "cycle", stage: "test-review", transition: "rework" },
    ALICE,
    env,
  );
  assert(other.ok);
  assertEquals(
    exitCycleLimit(
      other.run,
      "test-review",
      exit(definition, "test-review", "rework"),
    )?.granted,
    1,
  );
});

Deno.test("exit limits: status, waiting exits, parks and next all see a closed exit", async () => {
  const definition = parsed(twoReviews());
  const env = testEnv();
  const store = memoryStore();
  assert((await startRun(store, definition, INPUT, ALICE, env)).ok);
  for (const transition of CODE_REVIEW_TWICE) {
    await update(store, (run) =>
      advance(
        run,
        definition,
        expectedOf(run),
        { transition },
        PASS,
        ALICE,
        env,
      ));
  }
  const run = store.runVersions.at(-1) as RunRecord;
  const readiness = await evaluateTransitions(run, definition, store, env);
  const rework = readiness.find((t) => t.name === "rework");
  assert(rework !== undefined && !rework.ready);
  assertEquals(rework.exitLimit, {
    count: 2,
    limit: 2,
    granted: 0,
    allowed: false,
  });
  assertEquals(rework.failures, [
    "cycle limit: exit 'rework' has been taken 2 time(s) in this era, its " +
    "limit is 2; a person must grant a cycle override for exit 'rework' to " +
    "take it again",
  ]);
  // An exit without its own limit carries no exitLimit field at all.
  const accept = readiness.find((t) => t.name === "accept");
  assert(accept !== undefined && !("exitLimit" in accept));

  assertEquals(
    (await personHeldExits(run, definition, store, env, env.now())).map((e) =>
      e.transition
    ),
    [],
  );
  assertEquals(await parksOf(run, definition, store, env), [{
    kind: "cycle-limit",
    transition: "rework",
    to: "implement",
    on: "exit",
    count: 2,
    limit: 2,
    granted: 0,
  }]);

  const exits = readiness.map((t) => ({
    name: t.name,
    to: t.to,
    manual: t.manual,
    humanGates: [],
    ready: t.ready,
  }));
  const view = splitExits(
    {
      key: run.key,
      status: "active",
      stage: run.stage,
      cycle: 1,
      expected: {
        expectedStage: run.stage,
        expectedCycle: 1,
        expectedEra: run.era,
      },
      hold: null,
      exits,
      dispatch: null,
      dispatchCap: { allowed: true },
      awaitingDispatchOverride: false,
      parkedOn: null,
      openDispatches: [],
      personRecords: [],
      onEnter: null,
    } as unknown as Parameters<typeof splitExits>[0],
    // accept is open: drop it so the person's step is the only one.
    readiness.filter((t) => t.name === "rework"),
  );
  view.exits = view.exits.filter((e) => e.name === "rework");
  const next = nextOf(view);
  NextStepSchema.parse(next);
  assertEquals(next.kind, "person");
  assertEquals(next.person, [{
    kind: "cycle-override",
    name: "code-review",
    transition: "rework",
  }]);
  assertEquals(nextText(next, false), next.text);
  assertEquals(
    next.text,
    "a person decides: a cycle override for exit 'rework'",
  );

  // Back in the stage with the exit still closed, but its own gate waiting
  // on the review's verdict: nothing asks to take it yet, so no person is
  // asked for an override.
  const waiting = readiness.filter((t) => t.name === "rework").map((t) => ({
    ...t,
    gates: [{
      type: "evidence-recorded" as const,
      pass: false,
      needs: { kind: "evidence" as const, name: "code-verdict" },
    }],
  }));
  const reentered = splitExits(
    { ...view, exits } as unknown as Parameters<typeof splitExits>[0],
    waiting,
  );
  reentered.exits = reentered.exits.filter((e) => e.name === "rework");
  const notYet = nextOf(reentered);
  NextStepSchema.parse(notYet);
  assertEquals(notYet.kind, "wait");
  assertEquals(notYet.person, []);
});

Deno.test("exit limits: metrics name the exit an override was for", async () => {
  const definition = parsed(twoReviews());
  const env = testEnv();
  let run = start(definition, INPUT, ALICE, env);
  run = await walk(definition, run, CODE_REVIEW_TWICE, env);
  const granted = grantOverride(
    run,
    definition,
    expectedOf(run),
    { kind: "cycle", transition: "rework" },
    ALICE,
    env,
  );
  assert(granted.ok);
  const metrics = computeMetrics(granted.run, definition);
  const era = metrics.eras.at(-1);
  assertEquals(
    era?.overrides.map((o) => [o.kind, o.stage, o.transition]),
    [["cycle", "code-review", "rework"]],
  );
  assertEquals(era?.summary.overrides.cycle, 1);
});

// --- definition and validate -------------------------------------------------

Deno.test("exit limits: a global transition cannot have maxCycles", () => {
  const raw = twoReviews();
  raw.globalTransitions = [{ name: "abandon", to: "release", maxCycles: 1 }];
  const result = parseDefinition(raw);
  assert(!result.ok);
  assert(
    result.errors.some((e) =>
      e.includes("globalTransitions.0.maxCycles") &&
      e.includes("global transition 'abandon' cannot have maxCycles")
    ),
    result.errors.join("\n"),
  );
});

Deno.test("exit limits: validate counts a loop as bounded when every way round it passes a limited exit", () => {
  const raw = twoReviews({});
  const report = analyzeDefinition(parsed(raw));
  assertEquals(
    report.warnings.filter((w) => w.code === "default-cycle-bound"),
    [],
  );
  // Test review's way back without a limit leaves a loop the default bounds.
  const stages = raw.stages as Record<string, unknown>[];
  delete (stages[2].transitions as Record<string, unknown>[])[1].maxCycles;
  const bounds = analyzeDefinition(parsed(raw)).warnings.filter((w) =>
    w.code === "default-cycle-bound"
  );
  assertEquals(bounds.map((w) => w.message), [
    "the loop through 'implement', 'code-review', 'test-review' is bounded " +
    "only by the default cycle limit; set maxCycles on one of its stages or " +
    "exits, or gate it with max-cycles",
  ]);
});

Deno.test("exit limits: validate warns when the stage's limit stops the work before the exits' limits", () => {
  // No maxCycles on implement: its default of 5 fits 1 + 2 + 2, not
  // 1 + 3 + 3.
  const fits = analyzeDefinition(parsed(twoReviews({})));
  assertEquals(
    fits.warnings.filter((w) => w.code === "stage-limit-below-exit-limits"),
    [],
  );
  const raw = twoReviews({});
  for (const stage of (raw.stages as Record<string, unknown>[]).slice(1, 3)) {
    (stage.transitions as Record<string, unknown>[])[1].maxCycles = 3;
  }
  const short = analyzeDefinition(parsed(raw)).warnings.filter((w) =>
    w.code === "stage-limit-below-exit-limits"
  );
  assertEquals(short.map((w) => [w.path, w.message]), [[
    "stages.0",
    "stage 'implement' may be entered 5 time(s) (the default), but the " +
    "first entry and the exits into it allow 7 ('code-review' exit 'rework' " +
    "3, 'test-review' exit 'rework' 3): the stage's limit stops the work " +
    "first; set its maxCycles to 7, or lower an exit's",
  ]]);
});

Deno.test("exit limits: validate counts no extra first entry for a stage entered only through limited exits", () => {
  // review is entered only through submit, so its first entry is one of
  // submit's five: the default limit of five is enough.
  const definition = (submit: number) =>
    parsed({
      schemaVersion: DEFINITION_SCHEMA_VERSION,
      stages: [
        {
          id: "implement",
          initial: true,
          maxCycles: 9,
          transitions: [{ name: "submit", to: "review", maxCycles: submit }],
        },
        {
          id: "review",
          transitions: [
            { name: "accept", to: "done" },
            {
              name: "rework",
              to: "implement",
              description: "Review found problems to fix.",
            },
          ],
        },
        { id: "done", terminal: true },
      ],
    });
  const warned = (submit: number) =>
    analyzeDefinition(definition(submit)).warnings.filter((w) =>
      w.code === "stage-limit-below-exit-limits"
    ).map((w) => w.message);
  assertEquals(warned(5), []);
  assertEquals(warned(6), [
    "stage 'review' may be entered 5 time(s) (the default), but the exits " +
    "into it allow 6 ('implement' exit 'submit' 6): the stage's limit stops " +
    "the work first; set its maxCycles to 6, or lower an exit's",
  ]);
});

Deno.test("exit limits: validate reports a transition only an exit override opens", () => {
  // code-review may send work back once; a third stage is reached only by
  // the second send-back, so only an override for the exit opens it.
  const definition = parsed({
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages: [
      {
        id: "implement",
        initial: true,
        maxCycles: 9,
        transitions: [
          { name: "submit", to: "review" },
          {
            name: "escalate",
            to: "done",
            gates: [{
              type: "max-cycles",
              config: { stage: "implement", limit: 3, invert: true },
            }],
          },
        ],
      },
      {
        id: "review",
        transitions: [
          { name: "accept", to: "done" },
          { name: "rework", to: "implement", maxCycles: 1 },
        ],
      },
      { id: "done", terminal: true },
    ],
  });
  const findings = analyzeDefinition(definition).warnings.filter((w) =>
    w.code === "needs-cycle-override"
  );
  assertEquals(findings.map((w) => w.path), ["stages.0.transitions.1"]);
});
