import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import {
  changesTarget,
  findFixSessions,
  fixMatcher,
  isDefinitionPath,
} from "./fixes.ts";
import { findBuildSpan, forwardSwampCalls } from "./compare.ts";
import {
  BEHAVIOR,
  buildSession,
  BUILT_AT,
  builtCall,
  childSession,
  definitionEdit,
  fixSession,
  msAfter,
  OPTION_ID,
  record,
  TARGET,
  targetRun,
} from "./compare_fixtures.ts";

// Synthetic fixtures only: no text from a real transcript.

const FACTS = {
  behavior: BEHAVIOR,
  optionId: OPTION_ID,
  target: TARGET,
  builtAt: BUILT_AT,
};
const WORKFLOW = { kind: "workflow" as const, name: "synthetic-flow" };

function build(records = [buildSession(), childSession()]) {
  const span = findBuildSpan(records, FACTS);
  assert(span);
  return span;
}

// --- what fixes the target ---------------------------------------------------

Deno.test("fixes: the definition file is matched on whole path segments", () => {
  assert(isDefinitionPath("workflows/workflow-synthetic-flow.yaml", WORKFLOW));
  assert(
    isDefinitionPath("~/repo/workflows/workflow-synthetic-flow.yaml", WORKFLOW),
  );
  assert(
    isDefinitionPath(
      "C:\\r\\workflows\\workflow-synthetic-flow.yaml",
      WORKFLOW,
    ),
  );
  assert(
    !isDefinitionPath("workflows/workflow-synthetic-flow-2.yaml", WORKFLOW),
  );
  assert(!isDefinitionPath("docs/workflow-synthetic-flow.yaml", WORKFLOW));
  assert(
    isDefinitionPath("models/@synthetic/report/synthetic-report.yaml", TARGET),
  );
  assert(
    isDefinitionPath("models/command/shell/synthetic-report.yaml", TARGET),
  );
  assert(!isDefinitionPath("models/synthetic-report.yaml", TARGET));
  assert(!isDefinitionPath("models/x/my-synthetic-report.yaml", TARGET));
  assert(!isDefinitionPath("extensions/models/synthetic-report.ts", TARGET));
});

Deno.test("fixes: create, edit and built again change the target; runs and quoted text do not", () => {
  const flow = { behavior: BEHAVIOR, target: WORKFLOW };
  const behavior = { behavior: BEHAVIOR, target: TARGET };
  assert(changesTarget("swamp workflow create synthetic-flow", flow));
  assert(
    changesTarget("swamp --repo-dir /r workflow edit synthetic-flow", flow),
  );
  assert(!changesTarget("swamp workflow create synthetic-flow-2", flow));
  assert(!changesTarget("swamp workflow run synthetic-flow", flow));
  assert(!changesTarget(`echo "swamp workflow edit synthetic-flow"`, flow));
  assert(
    changesTarget(
      "swamp behavior create @synthetic/report synthetic-report",
      behavior,
    ),
  );
  assert(changesTarget("swamp model edit synthetic-report", behavior));
  assert(
    !changesTarget("swamp behavior run synthetic-report report", behavior),
  );
  // a behavior of the same name is not the workflow
  assert(!changesTarget("swamp behavior edit synthetic-flow", flow));
  assert(changesTarget(builtCall(0).text, behavior));
  assert(
    !changesTarget(
      `swamp behavior run ${BEHAVIOR} built --input name=something-else`,
      behavior,
    ),
  );
});

Deno.test("fixes: a call whose subagent edited the definition fixes the target", () => {
  const parent = record("p-1", "2026-11-04T09:00:00.000Z", [{
    at: 0,
    ms: 1000,
    tokens: 10,
    calls: [{ text: "synthetic subagent", at: 10, subagent: "s-1" }],
  }]);
  const sub = record("s-1", "2026-11-04T09:00:00.010Z", [{
    at: 0,
    ms: 100,
    tokens: 5,
    calls: [definitionEdit(10)],
  }], { parentSessionId: "p-1", agentId: "a" });
  const isFix = fixMatcher([parent, sub], FACTS);
  assert(isFix(parent.turns[0].calls[0]));
});

// --- fix sessions ------------------------------------------------------------

Deno.test("fixes: a later session's fix runs from its first edit to the run that checks the last one", () => {
  const records = [buildSession(), childSession(), fixSession()];
  const fixes = findFixSessions(records, FACTS, build(records));
  assertEquals(fixes.length, 1);
  const fix = fixes[0];
  assertEquals(fix.sessionId, "fix-1");
  // four of the turn's six calls; the read before and the git calls after are not the fix
  assertEquals(fix.tokens, {
    input: 40,
    output: 40,
    cacheRead: 400,
    cacheWrite: 40,
  });
  assertEquals(fix.activeMs, 2600 - 1100);
  // its runs while fixing are build cost; the later run is forward use
  assertEquals(
    forwardSwampCalls(records, TARGET, BUILT_AT, [build(records), fix]).length,
    1,
  );
});

Deno.test("fixes: another repo, a run-only session, the build's subagents and edits before the build are not fixes", () => {
  const otherRepo = fixSession("fix-2", { repo: "elsewhere" });
  const runOnly = record("run-1", "2026-11-04T09:00:00.000Z", [{
    at: 0,
    ms: 100,
    tokens: 5,
    calls: [targetRun(10)],
  }]);
  const start = "2026-11-02T08:00:00.000Z";
  const earlier = record("early-1", start, [{
    at: 0,
    ms: 100,
    tokens: 5,
    calls: [definitionEdit(10)],
  }]);
  const records = [
    buildSession(),
    childSession(),
    otherRepo,
    runOnly,
    earlier,
  ];
  assertEquals(findFixSessions(records, FACTS, build(records)), []);
});

Deno.test("fixes: a fix in the build session after built extends the build instead of adding a session", () => {
  const session = buildSession();
  const builtTurn = session.turns[3];
  const at = msAfter(session.startedAt, BUILT_AT);
  const extended = record("build-1", session.startedAt, [
    ...session.turns.map((t) => ({
      at: t.start,
      ms: t.end - t.start,
      tokens: t.tokens.input,
      calls: t.calls.map((c) => ({
        text: c.text,
        at: c.start,
        ms: c.end - c.start,
        ...(c.subagentSessionId ? { subagent: c.subagentSessionId } : {}),
      })),
    })),
    {
      at: at + 10_000,
      ms: 5000,
      tokens: 30,
      calls: [definitionEdit(at + 10_100), targetRun(at + 12_000)],
    },
  ]);
  assertEquals(builtTurn.calls.length, 1);
  const records = [extended, childSession()];
  const span = build(records);
  assertEquals(span.endMs, Date.parse(extended.startedAt) + at + 12_100);
  assertEquals(span.tokens.input, 170 + 30);
  assertEquals(findFixSessions(records, FACTS, span), []);
});
