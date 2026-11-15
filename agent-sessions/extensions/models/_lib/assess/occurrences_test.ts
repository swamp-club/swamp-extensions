import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import { swampifyCandidateId } from "../contract/swampify.ts";
import type { AgentSessionToolCall } from "../contract/session_record.ts";
import {
  callsMs,
  candidateOccurrences,
  occurrenceRecord,
  OCCURRENCES_PER_CANDIDATE,
  promptChoreOf,
  readSwampifyOccurrences,
  viewsOf,
  wholeTurnsOf,
} from "./occurrences.ts";
import { CandidateCollector } from "./rank.ts";
import { type Cost, type MinedTurn, ZERO_COST } from "./sessions.ts";

// Synthetic fixtures only: no text from a real transcript.

const T = Date.parse("2026-11-01T10:00:00.000Z");

function call(id: string, start: number, end: number): AgentSessionToolCall {
  return {
    id,
    tool: "Bash",
    toolKind: "shell",
    start,
    end,
    ok: true,
    text: "synthetic",
    label: "neutral",
  };
}

function turn(
  index: number,
  tokens: number,
  calls: AgentSessionToolCall[],
  startMs: number,
  endMs: number,
): MinedTurn {
  return {
    index,
    cost: {
      input: tokens,
      output: tokens,
      cacheRead: tokens * 10,
      cacheWrite: tokens,
      toolCalls: calls.length,
      activeMs: endMs - startMs,
      failed: false,
    },
    cwd: "/tmp/synthetic",
    atMs: T + startMs,
    endMs: T + endMs,
    calls,
  };
}

const cost = (n: number, activeMs = n): Cost => ({
  ...ZERO_COST,
  input: n,
  output: n,
  toolCalls: 1,
  activeMs,
});

Deno.test("occurrences: whole turns count every token of each turn once, and span first start to last end", () => {
  const a = turn(2, 100, [call("c1", 0, 10)], 0, 50);
  const b = turn(4, 30, [call("c2", 200, 220)], 200, 260);
  const whole = wholeTurnsOf([a, b, a]);
  assertEquals(whole.input, 130);
  assertEquals(whole.cacheRead, 1300);
  assertEquals(whole.toolCalls, 2);
  assertEquals(whole.activeMs, 260);
});

Deno.test("occurrences: a prompt unit's chore leaves out turns that only replied", () => {
  const acting = turn(0, 100, [call("c1", 5, 25), call("c2", 30, 40)], 0, 50);
  const reply = turn(1, 70, [], 60, 90);
  const chore = promptChoreOf([acting, reply]);
  assertEquals(chore.input, 100);
  assertEquals(chore.toolCalls, 2);
  assertEquals(chore.activeMs, 30);
  const whole = wholeTurnsOf([acting, reply]);
  assert(chore.input <= whole.input && chore.activeMs <= whole.activeMs);
});

Deno.test("occurrences: parallel calls' overlapping time counts once in the chore", () => {
  // three calls: two overlapping (10-40, 20-60), one apart (80-90)
  const parallel = turn(
    0,
    100,
    [call("c1", 10, 40), call("c2", 20, 60), call("c3", 80, 90)],
    0,
    100,
  );
  assertEquals(callsMs(parallel.calls), 60);
  assertEquals(promptChoreOf([parallel]).activeMs, 60);
  // summed durations (30 + 40 + 10 = 80) would be wrong; whole turns are 100
  assert(
    promptChoreOf([parallel]).activeMs < wholeTurnsOf([parallel]).activeMs,
  );
  assertEquals(callsMs([]), 0);
});

Deno.test("occurrences: a stored chore never exceeds its whole turns, even when its calls outlast their turn", () => {
  const t = turn(3, 40, [call("c1", 0, 500)], 0, 100);
  const views = viewsOf(cost(80, 500), [t]);
  const record = occurrenceRecord({
    atMs: t.atMs,
    session: { harness: "claude-code", sessionId: "s1" },
    views,
  });
  assertEquals(record.turns, [3, 3]);
  assertEquals(record.chore.input, 40);
  assertEquals(record.chore.activeMs, 100);
  assertEquals(record.wholeTurns.activeMs, 100);
});

Deno.test("occurrences: records are newest first and capped, with the true count kept", () => {
  const t = turn(0, 1, [call("c", 0, 1)], 0, 1);
  const collected = Array.from(
    { length: OCCURRENCES_PER_CANDIDATE + 5 },
    (_, i) => ({
      atMs: T + i * 1000,
      session: { harness: "claude-code", sessionId: `s${i}` },
      views: viewsOf(cost(1), [t]),
    }),
  );
  const out = candidateOccurrences("a".repeat(32), collected);
  assertEquals(out.occurrences, OCCURRENCES_PER_CANDIDATE + 5);
  assertEquals(out.records.length, OCCURRENCES_PER_CANDIDATE);
  assertEquals(
    out.records[0].at,
    new Date(T + (OCCURRENCES_PER_CANDIDATE + 4) * 1000).toISOString(),
  );
});

Deno.test("occurrences: the collector lists a watched candidate below the set's threshold", async () => {
  const collector = new CandidateCollector();
  const t = turn(0, 10, [call("c", 0, 5)], 0, 10);
  const add = (key: string, sessionId: string) =>
    collector.add({
      kind: "prompt-repeat",
      invocation: "interactive",
      key,
      cost: cost(10),
      atMs: t.atMs,
      cwd: "/tmp/synthetic",
      session: { harness: "claude-code", sessionId },
      views: viewsOf(cost(10), [t]),
    });
  for (const s of ["s1", "s2", "s3"]) add("synthetic often", s);
  add("synthetic once", "s4");
  const often = await swampifyCandidateId(
    "prompt-repeat",
    "interactive",
    "synthetic often",
  );
  const once = await swampifyCandidateId(
    "prompt-repeat",
    "interactive",
    "synthetic once",
  );
  const set = await collector.candidates();
  assertEquals(set.map((c) => c.id), [often]);
  const listed = await collector.occurrences(new Set([often, once]));
  assertEquals(
    listed.map((c) => [c.id, c.occurrences]).sort(),
    [[often, 3], [once, 1]].sort(),
  );
});

Deno.test("occurrences: a stored item reads back, and anything else reads as absent", () => {
  const item = {
    schemaVersion: 1,
    candidateSetGeneratedAt: "2026-11-10T12:00:00.000Z",
    window: {
      since: "2026-10-11T00:00:00.000Z",
      until: "2026-11-10T12:00:00.000Z",
    },
    candidates: [],
  };
  assertEquals(readSwampifyOccurrences(item), item as unknown);
  assertEquals(
    readSwampifyOccurrences({ ...item, schemaVersion: 2 }),
    undefined,
  );
  assertEquals(readSwampifyOccurrences(null), undefined);
});
