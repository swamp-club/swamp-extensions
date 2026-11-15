/**
 * Property: whatever occurrences, sessions, runs and prices compare is
 * given, the chore never costs more than its whole turns, and every
 * comparison it writes passes core's reader. Occurrences go through the same
 * `occurrenceRecord` assess stores them with, from arbitrary (not ordered)
 * cost pairs.
 *
 * @module
 */

import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import fc from "npm:fast-check@3.23.2";
import {
  readSwampifyComparison,
  type SwampifyCostRange,
} from "../contract/swampify.ts";
import {
  type OccurrenceRecord,
  occurrenceRecord,
  type SwampifyOccurrences,
} from "../assess/occurrences.ts";
import type { Cost } from "../assess/sessions.ts";
import {
  computeComparison,
  type MeasuredRun,
  type MeasuredRuns,
} from "./compare.ts";
import {
  BEHAVIOR,
  buildSession,
  BUILT_AT,
  builtOffer,
  CAND_A,
  CAND_B,
  childSession,
  record,
  SET_AT,
  TARGET,
  targetRun,
} from "./compare_fixtures.ts";

const n = fc.integer({ min: 0, max: 50_000 });

const costArb: fc.Arbitrary<Cost> = fc.record({
  input: n,
  output: n,
  cacheRead: n,
  cacheWrite: n,
  toolCalls: fc.integer({ min: 0, max: 40 }),
  activeMs: fc.integer({ min: 0, max: 600_000 }),
  failed: fc.boolean(),
});

const BUILT_MS = Date.parse(BUILT_AT);
const DAY = 24 * 60 * 60 * 1000;

const occurrenceArb: fc.Arbitrary<OccurrenceRecord> = fc.record({
  offsetMs: fc.integer({ min: -30 * DAY, max: 10 * DAY }),
  session: fc.constantFrom("s1", "s2", "s3", "build-1"),
  first: fc.integer({ min: 0, max: 6 }),
  length: fc.integer({ min: 0, max: 3 }),
  chore: costArb,
  wholeTurns: costArb,
}).map((o) =>
  occurrenceRecord({
    atMs: BUILT_MS + o.offsetMs,
    session: { harness: "claude-code", sessionId: o.session },
    views: {
      chore: o.chore,
      wholeTurns: o.wholeTurns,
      firstTurn: o.first,
      lastTurn: o.first + o.length,
    },
  })
);

function itemArb(at: string): fc.Arbitrary<SwampifyOccurrences> {
  return fc.record({
    a: fc.array(occurrenceArb, { maxLength: 12 }),
    b: fc.array(occurrenceArb, { maxLength: 12 }),
    dropped: fc.integer({ min: 0, max: 5 }),
  }).map(({ a, b, dropped }) => ({
    schemaVersion: 1 as const,
    candidateSetGeneratedAt: at,
    window: { since: "2026-10-01T00:00:00.000Z", until: at },
    candidates: [
      { id: CAND_A, occurrences: a.length + dropped, records: a },
      { id: CAND_B, occurrences: b.length, records: b },
    ],
  }));
}

const laterArb = fc.array(
  fc.record({
    tokens: fc.integer({ min: 0, max: 10_000 }),
    calls: fc.integer({ min: 1, max: 4 }),
    runs: fc.integer({ min: 0, max: 2 }),
  }),
  { maxLength: 4 },
).map((turns) =>
  record(
    "later-1",
    "2026-11-03T00:00:00.000Z",
    turns.map((t, i) => ({
      at: i * 1000,
      ms: 900,
      tokens: t.tokens,
      calls: Array.from({ length: t.calls }, (_, j) =>
        j < t.runs
          ? targetRun(i * 1000 + j)
          : { text: "git status", at: i * 1000 + j }),
    })),
  )
);

const tokensArb = fc.record({
  input: n,
  output: n,
  cacheRead: n,
  cacheWrite: n,
});

/** a measured run: model tokens, and a few model steps, some unrecorded */
const runArb = (
  startedAt: string,
  outcome: fc.Arbitrary<"succeeded" | "failed">,
) =>
  fc.record({
    wallMs: fc.integer({ min: 0, max: 3_600_000 }),
    outcome,
    tokens: tokensArb,
    modelSteps: fc.integer({ min: 0, max: 4 }),
    unrecorded: fc.integer({ min: 0, max: 4 }),
  }).map((r): MeasuredRun => ({
    startedAt,
    wallMs: r.wallMs,
    outcome: r.outcome,
    tokens: r.modelSteps === 0
      ? { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 }
      : r.tokens,
    modelSteps: r.modelSteps,
    unrecordedSteps: Math.min(r.unrecorded, r.modelSteps),
  }));

const runsArb: fc.Arbitrary<MeasuredRuns> = fc.record({
  first: runArb(
    BUILT_AT,
    fc.constantFrom("succeeded" as const, "failed" as const),
  ),
  latest: fc.option(
    runArb("2026-11-04T00:00:00.000Z", fc.constant("succeeded" as const)),
    { nil: undefined },
  ),
}).map(({ first, latest }) => (latest ? { first, latest } : { first }));

const pricesArb = fc.option(
  fc.record({
    input: fc.double({ min: 0, max: 20, noNaN: true }),
    output: fc.double({ min: 0, max: 80, noNaN: true }),
    cacheRead: fc.double({ min: 0, max: 2, noNaN: true }),
    cacheWrite: fc.double({ min: 0, max: 25, noNaN: true }),
  }),
  { nil: undefined },
);

function within(chore: SwampifyCostRange, whole: SwampifyCostRange): boolean {
  const pairs = [
    [chore.tokens.input, whole.tokens.input],
    [chore.tokens.output, whole.tokens.output],
    [chore.tokens.cacheRead, whole.tokens.cacheRead],
    [chore.tokens.cacheWrite, whole.tokens.cacheWrite],
    [chore.toolCalls, whole.toolCalls],
    [chore.activeMs, whole.activeMs],
  ];
  return pairs.every(([c, w]) =>
    c.min <= w.min && c.median <= w.median && c.max <= w.max
  );
}

Deno.test("compare property: the chore never exceeds its whole turns, and every comparison passes core's reader", () => {
  fc.assert(
    fc.property(
      itemArb(SET_AT),
      itemArb("2026-11-06T00:00:00.000Z"),
      laterArb,
      runsArb,
      pricesArb,
      (historyItem, newestItem, later, runs, prices) => {
        const comparison = computeComparison({
          behavior: BEHAVIOR,
          option: builtOffer().options[0],
          target: TARGET,
          builtAt: BUILT_AT,
          records: [buildSession(), childSession(), later],
          historyItem,
          newestItem,
          runs,
          ...(prices ? { prices } : {}),
          now: new Date("2026-11-06T00:00:00.000Z"),
          writerVersion: "test",
        });
        const read = readSwampifyComparison(comparison);
        assertEquals(read.kind, "record", JSON.stringify(read));
        for (const item of [historyItem, newestItem]) {
          for (const c of item.candidates) {
            for (const r of c.records) {
              for (
                const k of Object.keys(r.chore) as (keyof typeof r.chore)[]
              ) {
                assert(r.chore[k] <= r.wholeTurns[k]);
              }
            }
          }
        }
        const h = comparison.history.perOccurrence;
        if (h) assert(within(h.chore, h.wholeTurns));
        const { low, high } = comparison.breakEven;
        assert(low === null ? high === null : high === null || low <= high);
      },
    ),
    { numRuns: 300 },
  );
});

/** null (never) sorts after every count */
function notBelow(a: number | null, b: number | null): boolean {
  if (b === null) return a === null;
  return a === null || a >= b;
}

Deno.test("compare property: break-even never goes down when the swamp run costs more", () => {
  fc.assert(
    fc.property(
      itemArb(SET_AT),
      tokensArb,
      tokensArb,
      fc.boolean(),
      (historyItem, cheap, extra, latest) => {
        const dearer = {
          input: cheap.input + extra.input,
          output: cheap.output + extra.output,
          cacheRead: cheap.cacheRead + extra.cacheRead,
          cacheWrite: cheap.cacheWrite + extra.cacheWrite,
        };
        const run = (tokens: typeof cheap): MeasuredRun => ({
          startedAt: latest ? "2026-11-04T00:00:00.000Z" : BUILT_AT,
          wallMs: 1000,
          outcome: "succeeded",
          tokens,
          modelSteps: 1,
          unrecordedSteps: 0,
        });
        const first: MeasuredRun = {
          ...run({ input: 0, output: 0, cacheRead: 0, cacheWrite: 0 }),
          startedAt: BUILT_AT,
        };
        const compare = (tokens: typeof cheap) =>
          computeComparison({
            behavior: BEHAVIOR,
            option: builtOffer().options[0],
            target: TARGET,
            builtAt: BUILT_AT,
            records: [buildSession(), childSession()],
            historyItem,
            newestItem: historyItem,
            runs: latest
              ? { first, latest: run(tokens) }
              : { first: run(tokens) },
            now: new Date("2026-11-06T00:00:00.000Z"),
            writerVersion: "test",
          }).breakEven;
        const a = compare(cheap);
        const b = compare(dearer);
        assert(notBelow(b.low, a.low), JSON.stringify({ a, b }));
        assert(notBelow(b.high, a.high), JSON.stringify({ a, b }));
      },
    ),
    { numRuns: 300 },
  );
});
