/**
 * The per-occurrence figures `compare` measures from (swamp-club#4706).
 *
 * A candidate set stores one cost range per candidate and no occurrence
 * times, so it cannot give a comparison its two history views (the chore's
 * own calls, up to the whole turns that held it) or tell which occurrences
 * came after a build. `assess` therefore also writes `swampify-occurrences`:
 * for every candidate in the set, and for the candidate ids of the offer's
 * options even when they fall below the set's threshold, each occurrence's
 * time, session, turn span and both costs. Numbers and ids only, never text.
 * This item is the extension's own; swamp core does not read it.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  SwampifyCandidateIdSchema,
  SwampifySessionRefSchema,
} from "../contract/swampify.ts";
import { type AgentSessionToolCall } from "../contract/session_record.ts";
import { addCost, type Cost, type MinedTurn, ZERO_COST } from "./sessions.ts";

export const SWAMPIFY_OCCURRENCES_DATA_NAME = "swampify-occurrences";

/** Occurrences kept per candidate, newest first; `occurrences` keeps the true count. */
export const OCCURRENCES_PER_CANDIDATE = 200;

const Count = z.number().int().nonnegative();

/** A cost as stored: tokens, calls and active time, all whole numbers. */
export const OccurrenceCostSchema = z.strictObject({
  input: Count,
  output: Count,
  cacheRead: Count,
  cacheWrite: Count,
  toolCalls: Count,
  activeMs: Count,
});

export type OccurrenceCost = z.infer<typeof OccurrenceCostSchema>;

/**
 * One occurrence. `turns` is the first and last turn index it covers in its
 * session, so occurrences of merged candidates that are the same work can be
 * told apart from separate ones.
 */
export const OccurrenceRecordSchema = z.strictObject({
  at: z.iso.datetime(),
  session: SwampifySessionRefSchema,
  turns: z.tuple([Count, Count]),
  chore: OccurrenceCostSchema,
  wholeTurns: OccurrenceCostSchema,
});

export type OccurrenceRecord = z.infer<typeof OccurrenceRecordSchema>;

export const SwampifyOccurrencesV1Schema = z.strictObject({
  schemaVersion: z.literal(1),
  /** the candidate set written by the same assess run */
  candidateSetGeneratedAt: z.iso.datetime(),
  window: z.strictObject({ since: z.iso.datetime(), until: z.iso.datetime() }),
  candidates: z.array(z.strictObject({
    id: SwampifyCandidateIdSchema,
    occurrences: Count,
    records: z.array(OccurrenceRecordSchema).max(OCCURRENCES_PER_CANDIDATE),
  })),
});

export type SwampifyOccurrences = z.infer<typeof SwampifyOccurrencesV1Schema>;

/** Both views of one occurrence, before it is stored. */
export interface OccurrenceViews {
  readonly chore: Cost;
  readonly wholeTurns: Cost;
  readonly firstTurn: number;
  readonly lastTurn: number;
}

/** A stored cost: rounded, and the chore never above its whole turns. */
export function storedCost(cost: Cost, cap?: Cost): OccurrenceCost {
  const v = (key: keyof OccurrenceCost) => {
    const n = Math.max(0, Math.round(cost[key]));
    return cap === undefined
      ? n
      : Math.min(n, Math.max(0, Math.round(cap[key])));
  };
  return {
    input: v("input"),
    output: v("output"),
    cacheRead: v("cacheRead"),
    cacheWrite: v("cacheWrite"),
    toolCalls: v("toolCalls"),
    activeMs: v("activeMs"),
  };
}

/**
 * The whole turns an occurrence sits in: every token, call and subagent of
 * those turns, and the time from the first turn's start to the last turn's
 * end, which holds any span of calls inside them.
 */
export function wholeTurnsOf(turns: readonly MinedTurn[]): Cost {
  const distinct = [...new Set(turns)].sort((a, b) => a.index - b.index);
  if (distinct.length === 0) return ZERO_COST;
  let cost = ZERO_COST;
  for (const t of distinct) cost = addCost(cost, { ...t.cost, activeMs: 0 });
  const start = distinct[0].atMs;
  const end = Math.max(...distinct.map((t) => t.endMs));
  return { ...cost, activeMs: Math.max(0, end - start) };
}

/**
 * The time a turn's calls cover: parallel calls overlap, so overlapping time
 * counts once instead of their durations being summed.
 */
export function callsMs(calls: readonly AgentSessionToolCall[]): number {
  const spans = calls
    .map((c) => [c.start, Math.max(c.start, c.end)] as const)
    .sort((a, b) => a[0] - b[0]);
  let total = 0;
  let open: [number, number] | undefined;
  for (const [start, end] of spans) {
    if (open !== undefined && start <= open[1]) {
      open[1] = Math.max(open[1], end);
      continue;
    }
    if (open !== undefined) total += open[1] - open[0];
    open = [start, end];
  }
  return open === undefined ? total : total + open[1] - open[0];
}

/**
 * A prompt unit's chore: the turns that made calls, priced whole (all of a
 * turn's calls take all of its tokens), and the time its calls cover. Turns
 * that only replied drop out, so the chore is at most its whole turns. When
 * every turn made calls, the chore's tokens and calls equal its whole turns'
 * by design: for a prompt the user typed, the whole answer is the chore. Only
 * its time is narrower, and break-even's low and high then match.
 */
export function promptChoreOf(turns: readonly MinedTurn[]): Cost {
  let cost = ZERO_COST;
  for (const t of turns) {
    if (t.calls.length === 0) continue;
    cost = addCost(cost, { ...t.cost, activeMs: callsMs(t.calls) });
  }
  return cost;
}

/** Views for a set of turns whose chore is already priced. */
export function viewsOf(
  chore: Cost,
  turns: readonly MinedTurn[],
): OccurrenceViews {
  const indexes = turns.map((t) => t.index);
  return {
    chore,
    wholeTurns: wholeTurnsOf(turns),
    firstTurn: Math.min(...indexes),
    lastTurn: Math.max(...indexes),
  };
}

/** One occurrence as the collector holds it for this item. */
export interface CollectedOccurrence {
  readonly atMs: number;
  readonly session: { readonly harness: string; readonly sessionId: string };
  readonly views: OccurrenceViews;
}

/** A stored record for one collected occurrence. */
export function occurrenceRecord(o: CollectedOccurrence): OccurrenceRecord {
  const wholeTurns = storedCost(o.views.wholeTurns);
  return {
    at: new Date(o.atMs).toISOString(),
    session: { harness: o.session.harness, sessionId: o.session.sessionId },
    turns: [o.views.firstTurn, o.views.lastTurn],
    chore: storedCost(o.views.chore, o.views.wholeTurns),
    wholeTurns,
  };
}

/** The newest records first, capped, with the true count. */
export function candidateOccurrences(
  id: string,
  collected: readonly CollectedOccurrence[],
): SwampifyOccurrences["candidates"][number] {
  const newest = [...collected].sort((a, b) =>
    b.atMs - a.atMs ||
    (a.session.sessionId < b.session.sessionId
      ? -1
      : a.session.sessionId > b.session.sessionId
      ? 1
      : 0) ||
    a.views.firstTurn - b.views.firstTurn
  );
  return {
    id,
    occurrences: collected.length,
    records: newest.slice(0, OCCURRENCES_PER_CANDIDATE).map(occurrenceRecord),
  };
}

/** Reads a stored item; anything else reads as absent. */
export function readSwampifyOccurrences(
  content: unknown,
): SwampifyOccurrences | undefined {
  const parsed = SwampifyOccurrencesV1Schema.safeParse(content);
  return parsed.success ? parsed.data : undefined;
}
