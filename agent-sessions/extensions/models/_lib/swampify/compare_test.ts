import {
  assert,
  assertEquals,
  assertRejects,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import {
  readSwampifyComparison,
  SWAMPIFY_CANDIDATES_DATA_NAME,
  SWAMPIFY_OFFER_DATA_NAME,
  swampifyComparisonDataName,
} from "../contract/swampify.ts";
import { SWAMPIFY_OCCURRENCES_DATA_NAME } from "../assess/occurrences.ts";
import { model } from "../../agent_sessions.ts";
import type { DataHandle } from "../importer.ts";
import {
  type AgentSessionRecord,
  agentSessionTags,
} from "../contract/session_record.ts";
import {
  breakEven,
  type CompareContext,
  CompareImportFailure,
  type CompareImportScope,
  type CompareInputs,
  compareOption,
  CompareRefusal,
  computeComparison,
  distinctOccurrences,
  findBuildSpan,
  forwardSwampCalls,
  type MeasuredRun,
  type MeasuredRuns,
  passesInput,
  runsTarget,
  swampRunCalls,
} from "./compare.ts";
import {
  BEHAVIOR,
  buildSession,
  BUILT_AT,
  builtCall,
  builtOffer,
  CAND_A,
  CAND_B,
  childSession,
  cost,
  fixSession,
  msAfter,
  occurrence,
  occurrencesItem,
  OPTION_ID,
  pickCall,
  PICKED_AT,
  record,
  SET_AT,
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
const ZERO = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 };
const RUN: MeasuredRun = {
  startedAt: "2026-11-02T10:30:00.000Z",
  wallMs: 1200,
  outcome: "succeeded",
  tokens: ZERO,
  modelSteps: 0,
  unrecordedSteps: 0,
};
const NOW = new Date("2026-11-06T00:00:00.000Z");

/** History: two candidates; one occurrence nested in another, one in the build span. */
function historyItem() {
  return occurrencesItem(SET_AT, {
    [CAND_A]: [
      occurrence("2026-10-20T10:00:00.000Z", "s1", [2, 4], 50, 100),
      occurrence("2026-10-21T10:00:00.000Z", "s2", [0, 0], 30, 60),
    ],
    [CAND_B]: [
      occurrence("2026-10-20T10:05:00.000Z", "s1", [3, 3], 20, 40),
      occurrence("2026-10-22T10:00:00.000Z", "s3", [1, 1], 80, 160),
      occurrence("2026-11-02T10:10:00.000Z", "build-1", [2, 2], 5, 10),
    ],
  });
}

function newestItem() {
  return occurrencesItem("2026-11-05T12:00:00.000Z", {
    [CAND_A]: [
      occurrence("2026-11-05T09:00:00.000Z", "s4", [1, 2], 40, 80),
      occurrence("2026-10-21T10:00:00.000Z", "s2", [0, 0], 30, 60),
    ],
  });
}

function laterSession() {
  const start = "2026-11-04T08:00:00.000Z";
  return record("later-1", start, [
    {
      at: 0,
      ms: 1000,
      tokens: 90,
      calls: [
        {
          text: `cd ~/repo && swamp model method run ${TARGET.name} report`,
          at: 10,
          ms: 400,
        },
        { text: "swamp behavior run other-thing report", at: 500 },
        { text: "git status", at: 700 },
      ],
    },
    { at: 2000, ms: 500, tokens: 30, calls: [targetRun(2010)] },
  ]);
}

function inputs(over: Partial<CompareInputs> = {}): CompareInputs {
  return {
    behavior: BEHAVIOR,
    option: builtOffer().options[0],
    target: TARGET,
    builtAt: BUILT_AT,
    records: [buildSession(), childSession(), laterSession()],
    historyItem: historyItem(),
    newestItem: newestItem(),
    runs: { first: RUN },
    now: NOW,
    writerVersion: "test",
    ...over,
  };
}

// --- command lines ---------------------------------------------------------

Deno.test("compare: swamp runs are read from behavior, model alias and workflow command lines", () => {
  assertEquals(swampRunCalls("swamp behavior run swampify pick --input x=1"), [
    { kind: "behavior", name: "swampify", method: "pick" },
  ]);
  assertEquals(
    swampRunCalls(
      "cd /x && ~/.local/bin/swamp --repo-dir /r model method run a get; swamp workflow run 'nightly' --json",
    ),
    [
      { kind: "behavior", name: "a", method: "get" },
      { kind: "workflow", name: "nightly" },
    ],
  );
  assertEquals(swampRunCalls("swamp model run b list"), [
    { kind: "behavior", name: "b", method: "list" },
  ]);
  assertEquals(swampRunCalls("echo swamp is great; swamp data query x"), []);
});

Deno.test("compare: swamp counts only as a segment's command word, never inside quoted text", () => {
  assertEquals(
    swampRunCalls(`git commit -m "swamp behavior run synthetic-report report"`),
    [],
  );
  assertEquals(swampRunCalls(`echo 'swamp workflow run x'`), []);
  assertEquals(
    swampRunCalls(
      "SWAMP_X=1 env -u FOO swamp behavior run synthetic-report report",
    ),
    [{ kind: "behavior", name: "synthetic-report", method: "report" }],
  );
  assertEquals(
    swampRunCalls("cd sub && ~/.local/bin/swamp workflow run nightly"),
    [{ kind: "workflow", name: "nightly" }],
  );
});

Deno.test("compare: the name-first model form and separators inside quotes are read as swamp does", () => {
  assertEquals(
    swampRunCalls(
      "swamp model synthetic-report method run report --input x=1",
    ),
    [{ kind: "behavior", name: "synthetic-report", method: "report" }],
  );
  assertEquals(
    swampRunCalls(
      `git commit -m "wip; swamp behavior run synthetic-report report"`,
    ),
    [],
  );
  assertEquals(
    swampRunCalls(
      `swamp behavior run b m --input 'q=a;b' && swamp workflow run w`,
    ),
    [{ kind: "behavior", name: "b", method: "m" }, {
      kind: "workflow",
      name: "w",
    }],
  );
});

Deno.test("compare: an input is matched as a whole key=value, quoted or not", () => {
  assert(
    passesInput("--input name=synthetic-report", "name", "synthetic-report"),
  );
  assert(
    passesInput("--input 'name=synthetic-report'", "name", "synthetic-report"),
  );
  assert(
    !passesInput("--input name=synthetic-report-2", "name", "synthetic-report"),
  );
  assert(
    !passesInput("--input rename=synthetic-report", "name", "synthetic-report"),
  );
});

Deno.test("compare: a run of a workflow target is not a run of a behavior of the same name", () => {
  assert(
    runsTarget("swamp workflow run synthetic-report", {
      kind: "workflow",
      name: "synthetic-report",
    }),
  );
  assert(!runsTarget("swamp workflow run synthetic-report", TARGET));
});

// --- finding the build session -----------------------------------------------

Deno.test("compare: the build session spans the pick to the built call, with its subagent's tokens", () => {
  const span = findBuildSpan([buildSession(), childSession()], FACTS);
  assert(span);
  assertEquals(span.sessionId, "build-1");
  assertEquals(span.startMs, Date.parse(PICKED_AT) + 10);
  assertEquals(span.endMs, Date.parse(BUILT_AT) + 50);
  // turns 1-3 (10 + 100 + 20) and the subagent's 40; turn 0's assess is left out
  assertEquals(span.tokens, {
    input: 170,
    output: 170,
    cacheRead: 1700,
    cacheWrite: 170,
  });
  // from the pick call to the built call's end, inside the turns; the
  // subagent's time runs inside its parent's
  assertEquals(span.activeMs, (500 - 10) + 2000 + 150);
  assertEquals([...span.children], ["child-1"]);
});

Deno.test("compare: with no pick call in the session, the build starts at the offer's pick time", () => {
  const session = buildSession();
  const turns = session.turns.map((t, i) =>
    i === 1
      ? { ...t, calls: t.calls.map((c) => ({ ...c, text: "git status" })) }
      : t
  );
  const records = [{ ...session, turns }, childSession()];
  // without the pick time, a resumed session's earlier work counts too
  assertEquals(findBuildSpan(records, FACTS)?.tokens.input, 670);
  const span = findBuildSpan(records, { ...FACTS, pickedAt: PICKED_AT });
  assertEquals(span?.startMs, Date.parse(PICKED_AT));
  assertEquals(span?.tokens.input, 170);
});

Deno.test("compare: with several built calls the one nearest builtAt is the build", () => {
  const start = "2026-10-30T09:00:00.000Z";
  const earlier = record("build-0", start, [
    { at: 0, ms: 100, tokens: 999, calls: [builtCall(10)] },
  ]);
  const span = findBuildSpan([earlier, buildSession(), childSession()], FACTS);
  assertEquals(span?.sessionId, "build-1");
});

Deno.test("compare: a build session without a pick call counts from its first turn", () => {
  const start = "2026-11-02T10:55:00.000Z";
  const brief = record("brief-1", start, [
    { at: 0, ms: 100, tokens: 7 },
    {
      at: 200,
      ms: 100,
      tokens: 3,
      calls: [builtCall(msAfter(start, BUILT_AT))],
    },
  ]);
  const span = findBuildSpan([brief], FACTS);
  assertEquals(span?.startMs, Date.parse(start));
  assertEquals(span?.tokens.input, 10);
});

Deno.test("compare: in one long turn, the build counts only the calls from the pick to the built call", () => {
  const start = "2026-11-02T09:00:00.000Z";
  const pickAt = msAfter(start, PICKED_AT);
  const builtAt = msAfter(start, BUILT_AT);
  // one turn, ten calls: two before the pick, the pick, five, built, one after
  const calls = [
    { text: "git status", at: 0 },
    { text: "git log", at: 10 },
    pickCall(pickAt),
    ...Array.from({ length: 5 }, (_, i) => ({
      text: "deno test",
      at: pickAt + 1000 * (i + 1),
    })),
    builtCall(builtAt - 100),
    { text: "git diff", at: builtAt + 1000 },
  ];
  const long = record("long-1", start, [
    { at: 0, ms: builtAt + 5000, tokens: 1000, calls },
  ]);
  const span = findBuildSpan([long], FACTS);
  assert(span);
  // seven of the turn's ten calls
  assertEquals(span.tokens.input, 700);
  assertEquals(span.activeMs, builtAt - pickAt);
  // calls and occurrences outside the span, in the same session, are not the build
  const after = forwardSwampCalls(
    [record("long-1", start, [{
      at: 0,
      ms: builtAt + 5000,
      tokens: 10,
      calls: [targetRun(builtAt - 50), targetRun(builtAt + 2000)],
    }])],
    TARGET,
    BUILT_AT,
    [span],
  );
  assertEquals(after.length, 1);
});

Deno.test("compare: a built call for another target, behavior or a subagent is not the build", () => {
  const start = "2026-11-02T10:55:00.000Z";
  const other = record("other-1", start, [{
    at: 0,
    ms: 100,
    tokens: 1,
    calls: [
      {
        text:
          `swamp behavior run ${BEHAVIOR} built --input name=something-else`,
        at: 1,
      },
      {
        text: `swamp behavior run elsewhere built --input name=${TARGET.name}`,
        at: 2,
      },
    ],
  }]);
  const sub = record("sub-1", start, [{
    at: 0,
    ms: 1,
    tokens: 1,
    calls: [builtCall(0)],
  }], {
    parentSessionId: "x",
    agentId: "a",
  });
  assertEquals(findBuildSpan([other, sub], FACTS), undefined);
});

Deno.test("compare: a built call with no inline name (an input file) is the build when none names the target", () => {
  const session = buildSession();
  const turns = session.turns.map((t, i) =>
    i === 3
      ? {
        ...t,
        calls: t.calls.map((c) => ({
          ...c,
          text: `swamp behavior run ${BEHAVIOR} built --input-file built.yaml`,
        })),
      }
      : t
  );
  const span = findBuildSpan([{ ...session, turns }, childSession()], FACTS);
  assertEquals(span?.sessionId, "build-1");
  // one naming the target wins over a nearer one that names none
  const start = "2026-11-02T10:59:59.000Z";
  const nearer = record("nearer-1", start, [{
    at: 0,
    ms: 2000,
    tokens: 1,
    calls: [{
      text: `swamp behavior run ${BEHAVIOR} built --input-file built.yaml`,
      at: 1000,
    }],
  }]);
  assertEquals(
    findBuildSpan([nearer, buildSession(), childSession()], FACTS)?.sessionId,
    "build-1",
  );
});

Deno.test("compare: a run of the target by a subagent's own subagent during the build is not forward", () => {
  const child = record("child-1", "2026-11-02T10:00:01.100Z", [{
    at: 0,
    ms: 400,
    tokens: 40,
    calls: [{ text: "synthetic subagent", at: 10, subagent: "grand-1" }],
  }], { parentSessionId: "build-1", agentId: "agent-1" });
  const grand = record("grand-1", "2026-11-02T10:00:01.200Z", [{
    at: 0,
    ms: 100,
    tokens: 5,
    calls: [targetRun(10)],
  }], { parentSessionId: "child-1", agentId: "agent-2" });
  const records = [buildSession(), child, grand];
  const span = findBuildSpan(records, FACTS);
  assertEquals([...(span?.children ?? [])].sort(), ["child-1", "grand-1"]);
  assert(span);
  assertEquals(forwardSwampCalls(records, TARGET, BUILT_AT, [span]).length, 0);
});

Deno.test("compare: no build session found refuses, saying to import first", () => {
  const e = assertThrows(
    () => computeComparison(inputs({ records: [laterSession()] })),
    CompareRefusal,
  );
  assert(e.message.includes("even after importing"));
  assert(e.message.includes("outside an agent session"));
});

// --- history -----------------------------------------------------------------

Deno.test("compare: history sums the option's candidates, counts nested occurrences once and leaves out the build span", () => {
  const c = computeComparison(inputs());
  // s1's [3,3] lies inside s1's [2,4]; build-1's sits in the build span
  assertEquals(c.history.occurrences, 3);
  const h = c.history.perOccurrence!;
  assertEquals(h.chore.tokens.input, { min: 30, median: 50, max: 80 });
  assertEquals(h.wholeTurns.tokens.input, { min: 60, median: 100, max: 160 });
  assertEquals(h.chore.toolCalls, { min: 1, median: 1, max: 1 });
  assertEquals(h.wholeTurns.activeMs, { min: 200, median: 200, max: 200 });
});

Deno.test("compare: disjoint occurrences in one session both count, and a capped candidate's older occurrences are added", () => {
  const item = occurrencesItem(SET_AT, {
    [CAND_A]: [
      occurrence("2026-10-20T10:00:00.000Z", "s1", [0, 1], 10, 20),
      occurrence("2026-10-20T11:00:00.000Z", "s1", [2, 3], 10, 20),
    ],
  }, { [CAND_A]: 12 });
  assertEquals(
    distinctOccurrences(
      item.candidates[0].records.map((record) => ({
        candidate: CAND_A,
        record,
      })),
    ).length,
    2,
  );
  const c = computeComparison(inputs({ historyItem: item }));
  assertEquals(c.history.occurrences, 12);
});

Deno.test("compare: a candidate's own occurrences in one turn all count; only another candidate's inside them is merged", () => {
  const item = occurrencesItem(SET_AT, {
    [CAND_A]: [
      occurrence("2026-10-20T10:00:00.000Z", "s1", [5, 5], 10, 20),
      occurrence("2026-10-20T10:01:00.000Z", "s1", [5, 5], 10, 20),
      occurrence("2026-10-20T10:02:00.000Z", "s1", [5, 5], 10, 20),
    ],
    [CAND_B]: [
      occurrence("2026-10-20T10:03:00.000Z", "s1", [5, 5], 10, 20),
    ],
  });
  const c = computeComparison(inputs({ historyItem: item }));
  assertEquals(c.history.occurrences, 3);
});

Deno.test("compare: an earlier occurrence of one candidate stands for only one of another's repeats in its turn", () => {
  const item = occurrencesItem(SET_AT, {
    [CAND_B]: [
      occurrence("2026-10-20T10:00:00.000Z", "s1", [5, 5], 10, 20),
    ],
    [CAND_A]: [
      occurrence("2026-10-20T10:01:00.000Z", "s1", [5, 5], 10, 20),
      occurrence("2026-10-20T10:02:00.000Z", "s1", [5, 5], 10, 20),
      occurrence("2026-10-20T10:03:00.000Z", "s1", [5, 5], 10, 20),
    ],
  });
  const c = computeComparison(inputs({ historyItem: item }));
  assertEquals(c.history.occurrences, 3);
});

Deno.test("compare: an option with no past occurrences has no history ranges and no break-even", () => {
  const c = computeComparison(
    inputs({ historyItem: occurrencesItem(SET_AT, {}) }),
  );
  assertEquals(c.history, { occurrences: 0 });
  assertEquals(c.breakEven, { low: null, high: null });
  assertEquals(readSwampifyComparison(c).kind, "record");
});

// --- forward -----------------------------------------------------------------

Deno.test("compare: forward raw counts the newest assess's occurrences after the build", () => {
  const c = computeComparison(inputs());
  assertEquals(c.forward.since, BUILT_AT);
  assertEquals(c.forward.raw.occurrences, 1);
  assertEquals(c.forward.raw.perOccurrence?.tokens.input.median, 40);
});

Deno.test("compare: forward through swamp counts agent calls that ran the target after the build, each at its share of its turn", () => {
  const calls = forwardSwampCalls(
    [buildSession(), childSession(), laterSession()],
    TARGET,
    BUILT_AT,
    [findBuildSpan([buildSession(), childSession()], FACTS)!],
  );
  // the build span's own run is left out; the other behavior and git are not the target
  assertEquals(calls.length, 2);
  assertEquals(calls[0], {
    input: 30,
    output: 30,
    cacheRead: 300,
    cacheWrite: 30,
    toolCalls: 1,
    activeMs: 400,
  });
  assertEquals(calls[1].input, 30);
  const c = computeComparison(inputs());
  assertEquals(c.forward.swamp.occurrences, 2);
});

Deno.test("compare: a target run before the build is not forward", () => {
  const start = "2026-11-01T08:00:00.000Z";
  const before = record("before-1", start, [{
    at: 0,
    ms: 10,
    tokens: 1,
    calls: [targetRun(0)],
  }]);
  assertEquals(forwardSwampCalls([before], TARGET, BUILT_AT, []), []);
});

// --- break-even --------------------------------------------------------------

Deno.test("compare: break-even is build over saving per occurrence, low against whole turns and high against the chore", () => {
  // weighted per occurrence: 4n; chore medians 200, whole 400; build 170·3 + 170 = 680
  const c = computeComparison(inputs());
  assertEquals(c.build.tokens.input, 170);
  assertEquals(c.breakEven, { low: 2, high: 4 });
  assertEquals(breakEven(1000, 0, { chore: 100, wholeTurns: 300 }), {
    low: 4,
    high: 10,
  });
});

Deno.test("compare: break-even is null when the swamp side never saves", () => {
  assertEquals(breakEven(1000, 500, { chore: 400, wholeTurns: 500 }), {
    low: null,
    high: null,
  });
  assertEquals(breakEven(1000, 300, { chore: 300, wholeTurns: 400 }), {
    low: 10,
    high: null,
  });
  assertEquals(breakEven(1000, 0, undefined), { low: null, high: null });
  assertEquals(breakEven(0, 0, { chore: 1, wholeTurns: 2 }), {
    low: 0,
    high: 0,
  });
});

// --- swamp run ---------------------------------------------------------------

Deno.test("compare: a target with no run yet refuses, saying to run it once", () => {
  const e = assertThrows(
    () => computeComparison(inputs({ runs: undefined })),
    CompareRefusal,
  );
  assert(e.message.includes("Run it once"));
});

Deno.test("compare: a behavior run with no model steps is the first run's wall-clock and outcome, with zero tokens", () => {
  const c = computeComparison(
    inputs({ runs: { first: { ...RUN, outcome: "failed" } } }),
  );
  assertEquals(c.swampRun, {
    startedAt: RUN.startedAt,
    wallMs: 1200,
    tokens: ZERO,
    modelSteps: 0,
    outcome: "failed",
  });
  assertEquals(c.latestRun, undefined);
});

// --- money -------------------------------------------------------------------

Deno.test("compare: money appears only with a price table", () => {
  assertEquals(computeComparison(inputs()).estimatedUsd, undefined);
  const prices = { input: 3, output: 15, cacheRead: 0.3, cacheWrite: 3.75 };
  const c = computeComparison(inputs({ prices }));
  const usd = c.estimatedUsd!;
  assertEquals(usd.swampRun, 0);
  assertEquals(usd.build, (170 * 3 + 170 * 15 + 1700 * 0.3 + 170 * 3.75) / 1e6);
  assert(
    usd.historyPerOccurrence!.chore.median <=
      usd.historyPerOccurrence!.wholeTurns.median,
  );
  assertEquals(readSwampifyComparison(c).kind, "record");
});

// --- the method --------------------------------------------------------------

function harness(
  initial: Record<string, unknown>,
  versions: { version: number; content: unknown }[] = [],
  opts: {
    records?: AgentSessionRecord[];
    stringContent?: boolean;
    candidateSets?: { version: number; content: unknown }[];
  } = {},
) {
  const store = new Map<string, unknown>(Object.entries(initial));
  const sessions = new Map<string, unknown>();
  const records = opts.records ??
    [buildSession(), childSession(), laterSession()];
  for (const r of records) {
    sessions.set(`agent-session-claude-code_${r.id}`, r);
  }
  const warnings: string[] = [];
  const queries: string[] = [];
  const ctx: CompareContext = {
    behaviorName: BEHAVIOR,
    logger: { info: () => {}, warn: (m) => warnings.push(m) },
    writeResource: (_spec, name, data) => {
      store.set(name, structuredClone(data));
      return Promise.resolve({ name } as DataHandle);
    },
    readResource: (name) =>
      Promise.resolve(
        (store.get(name) ?? sessions.get(name) ?? null) as
          | Record<string, unknown>
          | null,
      ),
    queryData: (predicate, select) => {
      queries.push(predicate);
      if (predicate.includes(`"${SWAMPIFY_CANDIDATES_DATA_NAME}"`)) {
        return Promise.resolve(opts.candidateSets ?? []);
      }
      if (predicate.includes("agent-session")) {
        return Promise.resolve([...sessions].map(([name, r]) => ({
          name,
          tags: agentSessionTags(r as AgentSessionRecord),
        })));
      }
      // as the host does: content is loaded only when the select names it
      return Promise.resolve(versions.map((v) =>
        select?.includes("content")
          ? {
            version: v.version,
            content: opts.stringContent ? JSON.stringify(v.content) : v.content,
          }
          : { version: v.version }
      ));
    },
  };
  return { ctx, store, sessions, warnings, queries };
}

const firstRunSince: (string | undefined)[] = [];
const settings = (run: "run" | "none" | MeasuredRuns = "run") => ({
  now: NOW,
  writerVersion: "test",
  runs: (_target: unknown, since?: string) => {
    firstRunSince.push(since);
    return Promise.resolve(
      run === "run" ? { first: RUN } : run === "none" ? undefined : run,
    );
  },
});

Deno.test("compare method: writes a comparison core's reader accepts, with history from the offer's assess", async () => {
  const h = harness(
    {
      [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
      [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
    },
    [{ version: 1, content: historyItem() }, {
      version: 2,
      content: newestItem(),
    }],
  );
  firstRunSince.length = 0;
  const { comparison } = await compareOption(h.ctx, {}, settings());
  assertEquals(comparison.history.occurrences, 3);
  // the first run is looked for from the pick, not a reused name's old runs
  assertEquals(firstRunSince, [PICKED_AT]);
  const stored = readSwampifyComparison(
    h.store.get(swampifyComparisonDataName(OPTION_ID)),
  );
  assertEquals(stored.kind, "record");
  assertEquals(h.warnings, []);
});

// swamp checks each write against the resource's declared schema and warns on a mismatch
Deno.test("compare method: the comparison it writes matches the declared resource schema", async () => {
  const h = harness(
    {
      [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
      [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
    },
    [{ version: 1, content: historyItem() }, {
      version: 2,
      content: newestItem(),
    }],
  );
  await compareOption(h.ctx, {}, settings());
  const parsed = model.resources.swampifyComparison.schema.safeParse(
    h.store.get(swampifyComparisonDataName(OPTION_ID)),
  );
  assert(parsed.success, JSON.stringify(parsed.error?.issues));
});

Deno.test("compare method: a later run carries build, history and swamp run forward and refreshes forward", async () => {
  const h = harness(
    {
      [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
      [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
    },
    [{ version: 1, content: historyItem() }],
  );
  const first = (await compareOption(h.ctx, {}, settings())).comparison;
  // history's item is gone and the target's run records are not read again
  const h2 = harness({
    [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
    [SWAMPIFY_OCCURRENCES_DATA_NAME]: occurrencesItem(
      "2026-11-06T00:00:00.000Z",
      {
        [CAND_B]: [
          occurrence("2026-11-05T09:00:00.000Z", "s5", [0, 0], 10, 20),
          occurrence("2026-11-05T10:00:00.000Z", "s6", [0, 0], 10, 20),
        ],
      },
    ),
    [swampifyComparisonDataName(OPTION_ID)]: first,
  });
  const second = (await compareOption(h2.ctx, {}, settings("none"))).comparison;
  assertEquals(second.build, first.build);
  assertEquals(second.history, first.history);
  assertEquals(second.swampRun, first.swampRun);
  assertEquals(second.breakEven, first.breakEven);
  assertEquals(second.forward.raw.occurrences, 2);
});

Deno.test("compare method: an option the offer moved past is compared from its earlier comparison", async () => {
  const h = harness(
    {
      [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
      [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
    },
    [{ version: 1, content: historyItem() }],
  );
  const first = (await compareOption(h.ctx, {}, settings())).comparison;
  const offer = builtOffer();
  offer.options.push({
    id: "fedcba9876543210",
    name: "Another",
    why: "Also repeats.",
    becomes: "workflow",
    candidateIds: ["c".repeat(32)],
  });
  offer.state = {
    kind: "picked",
    optionId: "fedcba9876543210",
    pickedAt: "2026-11-05T00:00:00.000Z",
  };
  offer.updatedAt = "2026-11-05T00:00:00.000Z";
  offer.reading = { ...offer.reading, candidates: 3 };
  const h2 = harness({
    [SWAMPIFY_OFFER_DATA_NAME]: offer,
    [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
    [swampifyComparisonDataName(OPTION_ID)]: first,
  });
  const again = await compareOption(
    h2.ctx,
    { optionId: OPTION_ID },
    settings(),
  );
  assertEquals(again.comparison.target, TARGET);
  await assertRejects(
    () => compareOption(h2.ctx, {}, settings()),
    CompareRefusal,
    "no built option",
  );
});

Deno.test("compare method: refuses without an offer, a built option or per-occurrence figures, writing nothing", async () => {
  const empty = harness({});
  await assertRejects(
    () => compareOption(empty.ctx, {}, settings()),
    CompareRefusal,
    "no readable Swampify offer",
  );
  const noItem = harness({ [SWAMPIFY_OFFER_DATA_NAME]: builtOffer() });
  await assertRejects(
    () => compareOption(noItem.ctx, {}, settings()),
    CompareRefusal,
    "Run assess",
  );
  const unknown = harness({
    [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
    [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
  });
  await assertRejects(
    () =>
      compareOption(unknown.ctx, { optionId: "ffffffffffffffff" }, settings()),
    CompareRefusal,
    "holds no option",
  );
  const noRun = harness({
    [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
    [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
  });
  await assertRejects(
    () => compareOption(noRun.ctx, {}, settings("none")),
    CompareRefusal,
    "Run it once",
  );
  for (const h of [empty, noItem, unknown, noRun]) {
    assertEquals(h.store.has(swampifyComparisonDataName(OPTION_ID)), false);
  }
});

Deno.test("compare method: without the offer's own figures, history falls back to the newest assess and says so", async () => {
  const h = harness({
    [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
    [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
  });
  const { comparison } = await compareOption(h.ctx, {}, settings());
  assertEquals(comparison.history.occurrences, 1);
  assertEquals(h.warnings.length, 1);
});

Deno.test("compare method: history reads the offer's own figures when the host returns content as JSON text", async () => {
  const h = harness(
    {
      [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
      [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
    },
    [{ version: 1, content: historyItem() }, {
      version: 2,
      content: newestItem(),
    }],
    { stringContent: true },
  );
  const { comparison } = await compareOption(h.ctx, {}, settings());
  assertEquals(comparison.history.occurrences, 3);
  assertEquals(h.warnings, []);
});

Deno.test("compare method: a build session that started days before the offer is still found", async () => {
  // resumed long after it began: started 10 days before the pick
  const old = buildSession({ startedAt: "2026-10-23T09:00:00.000Z" });
  const shift = Date.parse("2026-11-02T09:00:00.000Z") -
    Date.parse(old.startedAt);
  const resumed = {
    ...old,
    turns: old.turns.map((t) => ({
      ...t,
      start: t.start + shift,
      end: t.end + shift,
      calls: t.calls.map((c) => ({
        ...c,
        start: c.start + shift,
        end: c.end + shift,
      })),
    })),
  };
  const h = harness(
    {
      [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
      [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
    },
    [{ version: 1, content: historyItem() }],
    { records: [resumed, childSession(), laterSession()] },
  );
  const { comparison } = await compareOption(h.ctx, {}, settings());
  assertEquals(comparison.build.activeMs, (500 - 10) + 2000 + 150);
});

Deno.test("compare method: a session that began before the offer and runs the target after the build counts forward, on a refresh too", async () => {
  const start = "2026-10-01T08:00:00.000Z";
  const long = record("long-1", start, [
    { at: 0, ms: 1000, tokens: 10 },
    {
      at: msAfter(start, "2026-11-04T09:00:00.000Z"),
      ms: 1000,
      tokens: 30,
      calls: [targetRun(msAfter(start, "2026-11-04T09:00:00.000Z") + 10)],
    },
  ]);
  const h = harness(
    {
      [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
      [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
    },
    [{ version: 1, content: historyItem() }],
    { records: [buildSession(), childSession(), laterSession(), long] },
  );
  const first = await compareOption(h.ctx, {}, settings());
  assertEquals(first.comparison.forward.swamp.occurrences, 3);
  const again = await compareOption(h.ctx, {}, settings("none"));
  assertEquals(again.comparison.forward.swamp.occurrences, 3);
});

Deno.test("compare method: history of only capped occurrences shows 0 and says why", async () => {
  const capped = occurrencesItem(SET_AT, {
    [CAND_A]: [occurrence("2026-11-03T00:00:00.000Z", "s9", [0, 0], 5, 9)],
  }, { [CAND_A]: 4 });
  const h = harness(
    {
      [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
      [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
    },
    [{ version: 1, content: capped }],
  );
  const { comparison } = await compareOption(h.ctx, {}, settings());
  assertEquals(comparison.history.occurrences, 0);
  assertEquals(comparison.breakEven, { low: null, high: null });
  assertEquals(h.warnings.length, 1);
  assert(h.warnings[0].includes("3 older ones"));
});

// --- model tokens, both runs, fixes and no-call occurrences (swamp-club#4755) --

const LATEST_AT = "2026-11-04T10:00:00.000Z";
/** 30 + 10 + 10 = 50 weighted */
const SMALL = { input: 30, output: 10, cacheRead: 0, cacheWrite: 10 };

Deno.test("compare: a workflow whose steps call a model counts their tokens, and break-even uses them", () => {
  const flow = { kind: "workflow" as const, name: TARGET.name };
  const c = computeComparison(inputs({
    target: flow,
    runs: { first: { ...RUN, tokens: SMALL, modelSteps: 2 } },
  }));
  assertEquals(c.swampRun.tokens, SMALL);
  assertEquals(c.swampRun.modelSteps, 2);
  assertEquals(c.swampRun.unrecordedSteps, undefined);
  // build 680 weighted; whole turns save 400 − 50, the chore 200 − 50
  assertEquals(c.breakEven, { low: 2, high: 5 });
  assertEquals(readSwampifyComparison(c).kind, "record");
});

Deno.test("compare: a model step with no recorded usage is reported, not read as zero, and warned about", () => {
  const warnings: string[] = [];
  const c = computeComparison(inputs({
    runs: {
      first: { ...RUN, tokens: SMALL, modelSteps: 3, unrecordedSteps: 1 },
    },
    warn: (m) => warnings.push(m),
  }));
  assertEquals(c.swampRun.modelSteps, 3);
  assertEquals(c.swampRun.unrecordedSteps, 1);
  assertEquals(warnings.length, 1);
  assert(warnings[0].includes("1 of its 3 model steps"));
  assertEquals(readSwampifyComparison(c).kind, "record");
});

Deno.test("compare: the latest successful run is kept beside the first, and break-even is against it", () => {
  const first = { ...RUN, outcome: "failed" as const };
  const latest = {
    ...RUN,
    startedAt: LATEST_AT,
    tokens: SMALL,
    modelSteps: 1,
  };
  const c = computeComparison(inputs({ runs: { first, latest } }));
  assertEquals(c.swampRun.outcome, "failed");
  assertEquals(c.latestRun, {
    startedAt: LATEST_AT,
    wallMs: 1200,
    tokens: SMALL,
    modelSteps: 1,
    outcome: "succeeded",
  });
  assertEquals(c.breakEven, { low: 2, high: 5 });
  assertEquals(readSwampifyComparison(c).kind, "record");
  // the same run twice, or one not yet started, is no latest run
  const same = computeComparison(inputs({ runs: { first: RUN, latest: RUN } }));
  assertEquals(same.latestRun, undefined);
  const future = computeComparison(inputs({
    runs: {
      first: RUN,
      latest: { ...latest, startedAt: "2026-12-01T00:00:00.000Z" },
    },
  }));
  assertEquals(future.latestRun, undefined);
});

Deno.test("compare: build cost includes a later fixing session and says how many sessions it took", () => {
  const records = [
    buildSession(),
    childSession(),
    laterSession(),
    fixSession(),
  ];
  const c = computeComparison(inputs({ records }));
  assertEquals(c.build.sessions, 2);
  assertEquals(c.build.tokens.input, 170 + 40);
  assertEquals(c.build.activeMs, (500 - 10) + 2000 + 150 + 1500);
  // the fix's own runs are build cost; its later run is forward
  assertEquals(c.forward.swamp.occurrences, 3);
  assertEquals(computeComparison(inputs()).build.sessions, 1);
});

Deno.test("compare: an occurrence with no attributed calls is reported, not counted as zero", () => {
  const noCalls = {
    ...occurrence("2026-10-25T10:00:00.000Z", "s7", [0, 1], 0, 70),
    chore: cost(0, 0, 0),
  };
  const item = historyItem();
  item.candidates[0].records.push(noCalls);
  item.candidates[0].occurrences++;
  const c = computeComparison(inputs({ historyItem: item }));
  assertEquals(c.history.occurrences, 4);
  assertEquals(c.history.noCallOccurrences, 1);
  // the figures are the measured three's, as without it
  assertEquals(
    c.history.perOccurrence,
    computeComparison(inputs()).history.perOccurrence,
  );
  assertEquals(readSwampifyComparison(c).kind, "record");

  const only = occurrencesItem(SET_AT, { [CAND_A]: [noCalls] });
  const none = computeComparison(inputs({ historyItem: only }));
  assertEquals(none.history, { occurrences: 1, noCallOccurrences: 1 });
  assertEquals(none.breakEven, { low: null, high: null });
  assertEquals(readSwampifyComparison(none).kind, "record");
});

Deno.test("compare: break-even against real swamp tokens is null when the swamp run costs as much as the chore", () => {
  // 100 + 50 + 50 = 200 weighted: the chore's median saves nothing
  const even = { input: 100, output: 50, cacheRead: 0, cacheWrite: 50 };
  const c = computeComparison(inputs({
    runs: { first: { ...RUN, tokens: even, modelSteps: 1 } },
  }));
  assertEquals(c.breakEven, { low: 4, high: null });
  const dear = { input: 400, output: 0, cacheRead: 0, cacheWrite: 0 };
  const never = computeComparison(inputs({
    runs: { first: { ...RUN, tokens: dear, modelSteps: 1 } },
  }));
  assertEquals(never.breakEven, { low: null, high: null });
});

Deno.test("compare: with prices, the latest run gets its own estimate", () => {
  const prices = { input: 3, output: 15, cacheRead: 0.3, cacheWrite: 3.75 };
  const c = computeComparison(inputs({
    prices,
    runs: {
      first: RUN,
      latest: { ...RUN, startedAt: LATEST_AT, tokens: SMALL, modelSteps: 1 },
    },
  }));
  assertEquals(c.estimatedUsd?.swampRun, 0);
  assertEquals(c.estimatedUsd?.latestRun, (30 * 3 + 10 * 15 + 10 * 3.75) / 1e6);
  assertEquals(readSwampifyComparison(c).kind, "record");
});

Deno.test("compare method: a v2 comparison is not carried; its figures are measured again", async () => {
  const h = harness(
    {
      [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
      [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
    },
    [{ version: 1, content: historyItem() }],
  );
  const v3 = (await compareOption(h.ctx, {}, settings())).comparison;
  const { modelSteps: _m, startedAt: _s, ...v2Run } = v3.swampRun;
  const v2 = {
    ...v3,
    schemaVersion: 2,
    build: { tokens: v3.build.tokens, activeMs: v3.build.activeMs },
    swampRun: v2Run,
  };
  assertEquals(readSwampifyComparison(v2).kind, "record");
  const h2 = harness({
    [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
    [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
    [swampifyComparisonDataName(OPTION_ID)]: v2,
  });
  await assertRejects(
    () => compareOption(h2.ctx, {}, settings("none")),
    CompareRefusal,
    "Run it once",
  );
});

Deno.test("compare method: a fix after the last comparison raises the build cost, and break-even is estimated when history's figures are gone", async () => {
  const h = harness(
    {
      [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
      [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
    },
    [{ version: 1, content: historyItem() }],
  );
  const first = (await compareOption(h.ctx, {}, settings())).comparison;
  const h2 = harness(
    {
      [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
      [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
      [swampifyComparisonDataName(OPTION_ID)]: first,
    },
    [],
    {
      records: [buildSession(), childSession(), laterSession(), fixSession()],
    },
  );
  const second = (await compareOption(h2.ctx, {}, settings())).comparison;
  assertEquals(second.build.sessions, 2);
  assertEquals(second.history, first.history);
  // 680 + 160 weighted over the medians' 400 and 200
  assertEquals(second.breakEven, { low: 3, high: 5 });
  assert(
    h2.warnings.some((w) => w.includes("estimated from history's medians")),
  );
});

// --- importing on a miss (swamp-club#6086) -----------------------------------

function candidateSetAt(
  generatedAt: string,
  scope: { all: boolean; include: string[]; exclude: string[] },
) {
  return {
    schemaVersion: 2,
    generatedAt,
    importerVersion: "test",
    window: { since: "2026-10-01T00:00:00.000Z", until: generatedAt },
    scope: { harnesses: ["claude-code"], ...scope },
    candidates: [],
  };
}

const SCOPED = candidateSetAt(SET_AT, {
  all: false,
  include: ["~/work/swampify", "~/work/app"],
  exclude: ["~/work/old"],
});

/**
 * An importer that writes the given records into the harness's sessions,
 * as import writes session records, and remembers how it was called.
 */
function importer(
  h: ReturnType<typeof harness>,
  records: AgentSessionRecord[],
  fail?: Error,
) {
  const calls: { scope: CompareImportScope; since: string }[] = [];
  const run = (scope: CompareImportScope, since: Date) => {
    calls.push({ scope, since: since.toISOString() });
    if (fail) return Promise.reject(fail);
    const handles: DataHandle[] = [{ name: "import-index-test" } as DataHandle];
    for (const r of records) {
      const name = `agent-session-claude-code_${r.id}`;
      h.sessions.set(name, r);
      handles.push({ name } as DataHandle);
    }
    return Promise.resolve(handles);
  };
  return { calls, run };
}

function missing(
  candidateSets: { version: number; content: unknown }[] = [{
    version: 1,
    content: SCOPED,
  }],
) {
  return harness(
    {
      [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
      [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
    },
    [{ version: 1, content: historyItem() }],
    { records: [laterSession()], candidateSets },
  );
}

Deno.test("compare method: with the build session not imported yet, it imports in the candidate set's scope since the pick, then compares", async () => {
  const h = missing();
  const imp = importer(h, [buildSession(), childSession()]);
  const { comparison, dataHandles } = await compareOption(h.ctx, {}, {
    ...settings(),
    importSessions: imp.run,
  });
  assertEquals(imp.calls, [{
    // the first included path is the repo assess ran in, imported anyway
    scope: { all: false, repos: ["~/work/app"], exclude: ["~/work/old"] },
    // the earlier of the candidate set and the pick
    since: SET_AT,
  }]);
  assertEquals(comparison.build.sessions, 1);
  assertEquals(
    dataHandles.map((d) => d.name),
    [
      "import-index-test",
      `agent-session-claude-code_${buildSession().id}`,
      `agent-session-claude-code_${childSession().id}`,
      swampifyComparisonDataName(OPTION_ID),
    ],
  );
  assertEquals(h.warnings, []);
});

Deno.test("compare method: imported records are read by name, not queried again, beside a stale stored version of the session", async () => {
  // stored: the build session as an earlier import left it, before built
  const stale = { ...buildSession(), turns: buildSession().turns.slice(0, 1) };
  const h = harness(
    {
      [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
      [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
    },
    [{ version: 1, content: historyItem() }],
    { records: [stale, childSession()], candidateSets: [] },
  );
  const fresh = buildSession();
  let imports = 0;
  let sessionQueries = 0;
  const query = h.ctx.queryData;
  h.ctx.queryData = (predicate, select) => {
    if (predicate.includes("agent-session")) sessionQueries++;
    return query(predicate, select);
  };
  const { comparison } = await compareOption(h.ctx, {}, {
    ...settings(),
    importSessions: () => {
      imports++;
      // written, but a query would not show it yet
      h.store.set(`agent-session-claude-code_${fresh.id}`, fresh);
      return Promise.resolve([
        { name: `agent-session-claude-code_${fresh.id}` } as DataHandle,
      ]);
    },
  });
  assertEquals(imports, 1);
  assertEquals(sessionQueries, 1);
  assertEquals(comparison.build.sessions, 1);
  assert(comparison.build.tokens.input > 0);
});

Deno.test("compare method: when the import finds no build either, it refuses and writes no comparison", async () => {
  const h = missing();
  const imp = importer(h, []);
  await assertRejects(
    () => compareOption(h.ctx, {}, { ...settings(), importSessions: imp.run }),
    CompareRefusal,
    "even after importing the sessions since it was picked",
  );
  assertEquals(imp.calls.length, 1);
  assertEquals(h.store.has(swampifyComparisonDataName(OPTION_ID)), false);
});

Deno.test("compare method: with the offer's candidate set gone, it imports in the newest set's scope, else this repo only, and says so", async () => {
  const newer = candidateSetAt("2026-11-20T00:00:00.000Z", {
    all: true,
    include: [],
    exclude: [],
  });
  const h = missing([{ version: 3, content: newer }]);
  const imp = importer(h, [buildSession(), childSession()]);
  await compareOption(h.ctx, {}, { ...settings(), importSessions: imp.run });
  assertEquals(imp.calls[0].scope, { all: true, repos: [], exclude: [] });
  assert(h.warnings.some((w) => w.includes("newest candidate set")));

  const none = missing([]);
  const imp2 = importer(none, [buildSession(), childSession()]);
  await compareOption(none.ctx, {}, {
    ...settings(),
    importSessions: imp2.run,
  });
  assertEquals(imp2.calls[0].scope, { all: false, repos: [], exclude: [] });
  assert(none.warnings.some((w) => w.includes("only this repo")));
});

Deno.test("compare method: the offer's own candidate set wins over a newer one", async () => {
  const newer = candidateSetAt("2026-11-20T00:00:00.000Z", {
    all: true,
    include: [],
    exclude: [],
  });
  const h = missing([{ version: 1, content: SCOPED }, {
    version: 2,
    content: newer,
  }]);
  const imp = importer(h, [buildSession(), childSession()]);
  await compareOption(h.ctx, {}, { ...settings(), importSessions: imp.run });
  assertEquals(imp.calls[0].scope.repos, ["~/work/app"]);
  assertEquals(h.warnings, []);
});

Deno.test("compare method: a failed import is a warning naming the error, then the refusal", async () => {
  const h = missing();
  const imp = importer(h, [], new Error("No transcripts on this host"));
  await assertRejects(
    () => compareOption(h.ctx, {}, { ...settings(), importSessions: imp.run }),
    CompareRefusal,
    "outside an agent session",
  );
  assert(
    h.warnings.some((w) =>
      w.includes("importing the sessions since it was picked failed") &&
      w.includes("No transcripts on this host")
    ),
  );
});

Deno.test("compare method: no import when the build session is stored, an earlier comparison carries it, or no importer is given", async () => {
  // stored already
  const stored = harness(
    {
      [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
      [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
    },
    [{ version: 1, content: historyItem() }],
  );
  const imp = importer(stored, []);
  const first = (await compareOption(stored.ctx, {}, {
    ...settings(),
    importSessions: imp.run,
  })).comparison;
  assertEquals(imp.calls.length, 0);

  // carried: the records are gone, the earlier comparison holds the build
  const carried = harness(
    {
      [SWAMPIFY_OFFER_DATA_NAME]: builtOffer(),
      [SWAMPIFY_OCCURRENCES_DATA_NAME]: newestItem(),
      [swampifyComparisonDataName(OPTION_ID)]: first,
    },
    [],
    { records: [laterSession()] },
  );
  const imp2 = importer(carried, []);
  const again = (await compareOption(carried.ctx, {}, {
    ...settings(),
    importSessions: imp2.run,
  })).comparison;
  assertEquals(imp2.calls.length, 0);
  assertEquals(again.build, first.build);

  // no importer: refuses as before
  const bare = missing();
  await assertRejects(
    () => compareOption(bare.ctx, {}, settings()),
    CompareRefusal,
    "outside an agent session",
  );
  assertEquals(
    bare.queries.some((q) => q.includes("swampify-candidates")),
    false,
  );
});

Deno.test("compare method: a candidate set it cannot read is a refusal saying to run assess again, and nothing is imported or written", async () => {
  const h = missing();
  const query = h.ctx.queryData;
  h.ctx.queryData = (predicate, select) =>
    predicate.includes("swampify-candidates")
      ? Promise.reject(new Error("datastore locked"))
      : query(predicate, select);
  const imp = importer(h, [buildSession(), childSession()]);
  await assertRejects(
    () => compareOption(h.ctx, {}, { ...settings(), importSessions: imp.run }),
    CompareRefusal,
    "datastore locked",
  );
  await assertRejects(
    () => compareOption(h.ctx, {}, { ...settings(), importSessions: imp.run }),
    CompareRefusal,
    "Run assess again",
  );
  assertEquals(imp.calls.length, 0);
  assertEquals(h.store.has(swampifyComparisonDataName(OPTION_ID)), false);
});

/** An importer that writes these records, then fails as compareImporter does. */
function failingPartway(
  h: ReturnType<typeof harness>,
  records: AgentSessionRecord[],
) {
  return () => {
    const handles: DataHandle[] = [];
    for (const r of records) {
      const name = `agent-session-claude-code_${r.id}`;
      h.sessions.set(name, r);
      handles.push({ name } as DataHandle);
    }
    return Promise.reject(
      new CompareImportFailure("Could not write the import index", handles),
    );
  };
}

Deno.test("compare method: an import that fails after writing the build session still compares, with a warning naming the failure", async () => {
  const h = missing();
  const { comparison, dataHandles } = await compareOption(h.ctx, {}, {
    ...settings(),
    importSessions: failingPartway(h, [buildSession(), childSession()]),
  });
  assertEquals(comparison.build.sessions, 1);
  assert(
    h.warnings.some((w) =>
      w.includes("Could not write the import index") &&
      w.includes("2 session records")
    ),
  );
  // what the failed import wrote is listed with the comparison
  const names = dataHandles.map((d) => d.name);
  assert(names.includes(`agent-session-claude-code_${buildSession().id}`));
  assert(names.includes(swampifyComparisonDataName(OPTION_ID)));
});

Deno.test("compare method: an import that fails after writing records without the build still refuses", async () => {
  const h = missing();
  await assertRejects(
    () =>
      compareOption(h.ctx, {}, {
        ...settings(),
        importSessions: failingPartway(h, [laterSession()]),
      }),
    CompareRefusal,
    "even after importing the sessions since it was picked",
  );
  assert(
    h.warnings.some((w) => w.includes("Could not write the import index")),
  );
  assertEquals(h.store.has(swampifyComparisonDataName(OPTION_ID)), false);
});
