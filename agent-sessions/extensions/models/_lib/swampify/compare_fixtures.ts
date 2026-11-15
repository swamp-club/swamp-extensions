/**
 * Synthetic session records, occurrences and offers for compare's tests. No
 * text from a real transcript: commands are made up, ids are patterns.
 *
 * @module
 */

import type { AgentSessionRecord } from "../contract/session_record.ts";
import type { SwampifyOffer } from "../contract/swampify.ts";
import type {
  OccurrenceCost,
  OccurrenceRecord,
  SwampifyOccurrences,
} from "../assess/occurrences.ts";

export const BEHAVIOR = "swampify";
export const OPTION_ID = "0123456789abcdef";
export const CAND_A = "a".repeat(32);
export const CAND_B = "b".repeat(32);
export const SET_AT = "2026-11-01T00:00:00.000Z";
export const OFFER_AT = "2026-11-01T01:00:00.000Z";
export const PICKED_AT = "2026-11-02T10:00:00.000Z";
export const BUILT_AT = "2026-11-02T11:00:00.000Z";
export const TARGET = { kind: "behavior" as const, name: "synthetic-report" };

export interface CallSpec {
  readonly text: string;
  /** ms from the session's start */
  readonly at: number;
  readonly ms?: number;
  readonly subagent?: string;
  /** a file edit or write: the call's text is its path */
  readonly file?: "file-edit" | "file-write";
}

export interface TurnSpec {
  readonly at: number;
  readonly ms: number;
  readonly tokens: number;
  readonly calls?: readonly CallSpec[];
}

/** A valid v2 session record. Tokens per turn: input = output = cache write = n, cache read 10n. */
export function record(
  id: string,
  startedAt: string,
  turns: readonly TurnSpec[],
  over: Partial<AgentSessionRecord> = {},
): AgentSessionRecord {
  let n = 0;
  return {
    schemaVersion: 2,
    id,
    repo: "synthetic",
    harness: "claude-code",
    startedAt,
    invocation: "interactive",
    importerVersion: "test",
    turns: turns.map((t, i) => ({
      n: i + 1,
      start: t.at,
      end: t.at + t.ms,
      tokens: {
        input: t.tokens,
        output: t.tokens,
        cacheRead: t.tokens * 10,
        cacheWrite: t.tokens,
      },
      calls: (t.calls ?? []).map((c) => ({
        id: `call-${id}-${n++}`,
        tool: c.subagent ? "Task" : c.file ? "Edit" : "Bash",
        toolKind: c.subagent ? "subagent" as const : c.file ?? "shell" as const,
        start: c.at,
        end: c.at + (c.ms ?? 100),
        ok: true,
        text: c.text,
        label: "swamp" as const,
        category: "swamp-cli",
        rule: "synthetic",
        ...(c.subagent ? { subagentSessionId: c.subagent } : {}),
      })),
    })),
    findings: [],
    ...over,
  };
}

export const pickCall = (at: number): CallSpec => ({
  text: `swamp behavior run ${BEHAVIOR} pick --input optionId=${OPTION_ID}`,
  at,
});

export const builtCall = (at: number): CallSpec => ({
  text:
    `swamp behavior run ${BEHAVIOR} built --input kind=behavior --input name=${TARGET.name}`,
  at,
});

export const targetRun = (at: number): CallSpec => ({
  text: `swamp behavior run ${TARGET.name} report --json`,
  at,
});

/** ms after a session start for an absolute time */
export function msAfter(startedAt: string, at: string): number {
  return Date.parse(at) - Date.parse(startedAt);
}

/** A build session: turns 0 (assess etc.), 1 (pick), 2 (build, with a subagent), 3 (built). */
export function buildSession(
  over: Partial<AgentSessionRecord> = {},
): AgentSessionRecord {
  const start = "2026-11-02T09:00:00.000Z";
  return record("build-1", start, [
    { at: 0, ms: 1000, tokens: 500 },
    {
      at: msAfter(start, PICKED_AT),
      ms: 500,
      tokens: 10,
      calls: [pickCall(msAfter(start, PICKED_AT) + 10)],
    },
    {
      at: msAfter(start, PICKED_AT) + 1000,
      ms: 2000,
      tokens: 100,
      calls: [
        {
          text: "synthetic subagent",
          at: msAfter(start, PICKED_AT) + 1100,
          subagent: "child-1",
        },
        targetRun(msAfter(start, PICKED_AT) + 1500),
      ],
    },
    {
      at: msAfter(start, BUILT_AT) - 100,
      ms: 300,
      tokens: 20,
      calls: [builtCall(msAfter(start, BUILT_AT) - 50)],
    },
  ], over);
}

export function childSession(): AgentSessionRecord {
  return record("child-1", "2026-11-02T10:00:01.100Z", [
    { at: 0, ms: 400, tokens: 40 },
  ], { parentSessionId: "build-1", agentId: "agent-1" });
}

export function cost(n: number, calls = 1, ms = 100): OccurrenceCost {
  return {
    input: n,
    output: n,
    cacheRead: n * 10,
    cacheWrite: n,
    toolCalls: calls,
    activeMs: ms,
  };
}

export function occurrence(
  at: string,
  sessionId: string,
  turns: [number, number],
  chore: number,
  whole: number,
): OccurrenceRecord {
  return {
    at,
    session: { harness: "claude-code", sessionId },
    turns,
    chore: cost(chore),
    wholeTurns: cost(whole, 2, 200),
  };
}

export function occurrencesItem(
  candidateSetGeneratedAt: string,
  byCandidate: Record<string, readonly OccurrenceRecord[]>,
  counts: Record<string, number> = {},
): SwampifyOccurrences {
  return {
    schemaVersion: 1,
    candidateSetGeneratedAt,
    window: {
      since: "2026-10-01T00:00:00.000Z",
      until: candidateSetGeneratedAt,
    },
    candidates: Object.entries(byCandidate).map(([id, records]) => ({
      id,
      occurrences: counts[id] ?? records.length,
      records: [...records],
    })),
  };
}

export function builtOffer(): SwampifyOffer {
  return {
    schemaVersion: 1,
    createdAt: OFFER_AT,
    updatedAt: BUILT_AT,
    writerVersion: "test",
    candidateSet: { generatedAt: SET_AT },
    reading: {
      harness: "claude-code",
      model: "synthetic-model",
      candidates: 2,
      sessions: 4,
    },
    options: [{
      id: OPTION_ID,
      name: "Synthetic report",
      why: "It repeats.",
      becomes: "behavior",
      candidateIds: [CAND_A, CAND_B],
    }],
    considered: [],
    state: {
      kind: "built",
      optionId: OPTION_ID,
      pickedAt: PICKED_AT,
      builtAt: BUILT_AT,
      target: TARGET,
    },
  };
}

/** An edit of the behavior target's definition file. */
export const definitionEdit = (at: number): CallSpec => ({
  text: `models/@synthetic/report/${TARGET.name}.yaml`,
  at,
  file: "file-edit",
});

/**
 * A session two days after the build that fixes the target: it reads, edits
 * the definition, runs the target, edits again, re-runs it, then runs it once
 * more later as forward use.
 */
export function fixSession(
  id = "fix-1",
  over: Partial<AgentSessionRecord> = {},
): AgentSessionRecord {
  return record(id, "2026-11-04T09:00:00.000Z", [
    { at: 0, ms: 500, tokens: 1000, calls: [{ text: "git status", at: 10 }] },
    {
      at: 1000,
      ms: 4000,
      tokens: 60,
      calls: [
        definitionEdit(1100),
        targetRun(1500),
        definitionEdit(2000),
        targetRun(2500),
        { text: "git diff", at: 3000 },
        { text: "git log", at: 3500 },
      ],
    },
    { at: 600_000, ms: 1000, tokens: 40, calls: [targetRun(600_100)] },
  ], over);
}
