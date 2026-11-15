/**
 * Build cost beyond the build session (swamp-club#4755): the later sessions
 * that fixed a built target, found from session records alone.
 *
 * A call fixes the target when it edits or writes the target's definition
 * file (`workflows/workflow-<name>.yaml`, or `models/<type>/<name>.yaml` for a
 * behavior), runs `swamp workflow create|edit <name>` or `swamp
 * behavior|model create <type> <name>` / `edit <name>`, or records the target
 * as built again. A call that started a subagent fixes it when the subagent
 * did. Extension source is never matched: an edit there cannot be told from
 * unrelated work in the same file.
 *
 * A fix runs from its session's first fixing call to its last one, and on to
 * the first run of the target after that (the run that checks the fix); later
 * runs are forward use. Calls are priced at their share of their turn, with
 * the subagents they started, as the build span is.
 *
 * @module
 */

import type {
  AgentSessionRecord,
  AgentSessionToolCall,
} from "../contract/session_record.ts";
import type { SwampifyComparison } from "../contract/swampify.ts";
import {
  passesInput,
  runsMethod,
  runsTarget,
  swampCommandWords,
} from "./commands.ts";
import type { SwampifyTarget } from "./swamp_runs.ts";

export type Tokens = SwampifyComparison["build"]["tokens"];

export const ZERO_TOKENS: Tokens = {
  input: 0,
  output: 0,
  cacheRead: 0,
  cacheWrite: 0,
};

export function addTokens(a: Tokens, b: Tokens): Tokens {
  return {
    input: a.input + b.input,
    output: a.output + b.output,
    cacheRead: a.cacheRead + b.cacheRead,
    cacheWrite: a.cacheWrite + b.cacheWrite,
  };
}

/** Every token of a record and of the subagents it started, recursively. */
export function recordTokens(
  record: AgentSessionRecord,
  byId: ReadonlyMap<string, AgentSessionRecord>,
  seen = new Set<string>(),
): Tokens {
  if (seen.has(record.id)) return ZERO_TOKENS;
  seen.add(record.id);
  let total = ZERO_TOKENS;
  for (const turn of record.turns) {
    total = addTokens(total, turn.tokens);
    for (const call of turn.calls) {
      const child = call.subagentSessionId
        ? byId.get(call.subagentSessionId)
        : undefined;
      if (child) total = addTokens(total, recordTokens(child, byId, seen));
    }
  }
  return total;
}

/** Adds a record and every subagent below it, however deep. */
export function descendants(
  record: AgentSessionRecord,
  byId: ReadonlyMap<string, AgentSessionRecord>,
  into: Set<string>,
): void {
  if (into.has(record.id)) return;
  into.add(record.id);
  for (const turn of record.turns) {
    for (const call of turn.calls) {
      const child = call.subagentSessionId
        ? byId.get(call.subagentSessionId)
        : undefined;
      if (child) descendants(child, byId, into);
    }
  }
}

/**
 * A stretch of one session that counts as build cost. A turn can hold a long
 * run of work (a Claude Code turn runs from a prompt to the reply, every call
 * between), so a span is measured in calls and time, not whole turns.
 */
export interface BuildSpan {
  readonly harness: string;
  readonly sessionId: string;
  readonly repo: string;
  /** Epoch ms of the span's first call (or the session's first turn) and of its last call's end. */
  readonly startMs: number;
  readonly endMs: number;
  readonly tokens: Tokens;
  readonly activeMs: number;
  /** Subagent sessions started inside the span. */
  readonly children: ReadonlySet<string>;
}

/** A call's place in a record. */
export interface CallAt {
  readonly turn: number;
  readonly call: number;
}

export function before(a: CallAt, b: CallAt): boolean {
  return a.turn < b.turn || (a.turn === b.turn && a.call < b.call);
}

/**
 * Prices the calls from `first` to `last` of a record: each turn at its share
 * of the calls inside (a turn's tokens over its calls), with the subagents
 * those calls started; active time is the span's time inside its turns.
 * `spanStart` and `spanEnd` are ms from the session's start.
 */
export function priceSpan(
  record: AgentSessionRecord,
  first: CallAt,
  last: CallAt,
  spanStart: number,
  spanEnd: number,
  byId: ReadonlyMap<string, AgentSessionRecord>,
): BuildSpan {
  const turns = record.turns;
  let tokens = ZERO_TOKENS;
  let activeMs = 0;
  const children = new Set<string>();
  for (let t = first.turn; t <= last.turn; t++) {
    const turn = turns[t];
    const lo = t === first.turn ? first.call : 0;
    const hi = t === last.turn ? last.call : turn.calls.length - 1;
    const inside = turn.calls.slice(lo, hi + 1);
    const share = turn.calls.length === 0
      ? 1
      : inside.length / turn.calls.length;
    tokens = addTokens(tokens, {
      input: Math.round(turn.tokens.input * share),
      output: Math.round(turn.tokens.output * share),
      cacheRead: Math.round(turn.tokens.cacheRead * share),
      cacheWrite: Math.round(turn.tokens.cacheWrite * share),
    });
    activeMs += Math.max(
      0,
      Math.min(turn.end, spanEnd) - Math.max(turn.start, spanStart),
    );
    for (const call of inside) {
      const child = call.subagentSessionId
        ? byId.get(call.subagentSessionId)
        : undefined;
      if (!child) continue;
      descendants(child, byId, children);
      // a subagent runs inside its parent's time: its tokens count, its time does not
      tokens = addTokens(tokens, recordTokens(child, byId));
    }
  }
  const origin = Date.parse(record.startedAt);
  return {
    harness: record.harness,
    sessionId: record.id,
    repo: record.repo,
    startMs: origin + spanStart,
    endMs: origin + spanEnd,
    tokens,
    activeMs,
    children,
  };
}

// ---------------------------------------------------------------------------
// Fixing calls

/** What identifies the target's fixes. */
export interface FixFacts {
  readonly behavior: string;
  readonly target: SwampifyTarget;
}

/** A path's segments, either separator. */
function segments(path: string): string[] {
  return path.split(/[\\/]+/).filter((s) => s !== "");
}

/** Whether a path is the target's definition file, matched on whole segments. */
export function isDefinitionPath(
  path: string,
  target: SwampifyTarget,
): boolean {
  const segs = segments(path.trim());
  const last = segs[segs.length - 1];
  if (target.kind === "workflow") {
    return last === `workflow-${target.name}.yaml` &&
      segs[segs.length - 2] === "workflows";
  }
  // models/<type, one or more segments>/<name>.yaml
  const models = segs.lastIndexOf("models", segs.length - 3);
  return last === `${target.name}.yaml` && models !== -1 &&
    models <= segs.length - 3;
}

/** Whether a command line creates, edits or records the target as built. */
export function changesTarget(text: string, facts: FixFacts): boolean {
  const { target } = facts;
  for (const [group, verb, a, b] of swampCommandWords(text)) {
    if (target.kind === "workflow") {
      if (
        group === "workflow" && (verb === "create" || verb === "edit") &&
        a === target.name
      ) return true;
    } else if (group === "behavior" || group === "model") {
      if (verb === "create" && b === target.name) return true;
      if (verb === "edit" && a === target.name) return true;
    }
  }
  return runsMethod(text, facts.behavior, "built") &&
    passesInput(text, "name", target.name);
}

/** Whether one call, by itself, fixes the target. */
function fixesItself(call: AgentSessionToolCall, facts: FixFacts): boolean {
  if (call.toolKind === "file-edit" || call.toolKind === "file-write") {
    return isDefinitionPath(call.text, facts.target);
  }
  return changesTarget(call.text, facts);
}

/**
 * The subagent sessions that fixed the target, themselves or through a
 * subagent of their own.
 */
function fixingSubagents(
  records: readonly AgentSessionRecord[],
  facts: FixFacts,
): Set<string> {
  const byId = new Map(records.map((r) => [r.id, r]));
  const memo = new Map<string, boolean>();
  const fixes = (id: string, seen: Set<string>): boolean => {
    const known = memo.get(id);
    if (known !== undefined) return known;
    const record = byId.get(id);
    if (record === undefined || seen.has(id)) return false;
    seen.add(id);
    const found = record.turns.some((turn) =>
      turn.calls.some((call) =>
        fixesItself(call, facts) ||
        (call.subagentSessionId !== undefined &&
          fixes(call.subagentSessionId, seen))
      )
    );
    memo.set(id, found);
    return found;
  };
  const out = new Set<string>();
  for (const r of records) {
    if (r.parentSessionId !== undefined && fixes(r.id, new Set())) {
      out.add(r.id);
    }
  }
  return out;
}

/** A matcher for one set of records: whether a call fixes the target. */
export function fixMatcher(
  records: readonly AgentSessionRecord[],
  facts: FixFacts,
): (call: AgentSessionToolCall) => boolean {
  const subagents = fixingSubagents(records, facts);
  return (call) =>
    fixesItself(call, facts) ||
    (call.subagentSessionId !== undefined &&
      subagents.has(call.subagentSessionId));
}

/**
 * Where a fix ends among a record's calls: at the last fixing call at or
 * after `from`, or the first run of the target after it. Undefined when no
 * call at or after `from` fixes the target.
 */
export function fixEnd(
  record: AgentSessionRecord,
  from: CallAt,
  isFix: (call: AgentSessionToolCall) => boolean,
  target: SwampifyTarget,
): CallAt | undefined {
  let lastFix: CallAt | undefined;
  record.turns.forEach((turn, t) => {
    turn.calls.forEach((call, c) => {
      const at = { turn: t, call: c };
      if (!before(at, from) && isFix(call)) lastFix = at;
    });
  });
  if (lastFix === undefined) return undefined;
  for (let t = lastFix.turn; t < record.turns.length; t++) {
    const calls = record.turns[t].calls;
    for (
      let c = t === lastFix.turn ? lastFix.call + 1 : 0;
      c < calls.length;
      c++
    ) {
      if (runsTarget(calls[c].text, target)) return { turn: t, call: c };
    }
  }
  return lastFix;
}

/**
 * The later sessions that fixed the target: top-level records in the build
 * session's repo, other than the build session and its subagents, holding a
 * fixing call after the build span. Each is priced from its first fixing
 * call after the build to its fix's end, oldest first.
 */
export function findFixSessions(
  records: readonly AgentSessionRecord[],
  facts: FixFacts,
  build: BuildSpan,
): BuildSpan[] {
  const isFix = fixMatcher(records, facts);
  const byId = new Map(records.map((r) => [r.id, r]));
  const out: BuildSpan[] = [];
  for (const record of records) {
    if (
      record.parentSessionId !== undefined || record.repo !== build.repo ||
      (record.harness === build.harness && record.id === build.sessionId) ||
      build.children.has(record.id)
    ) continue;
    const origin = Date.parse(record.startedAt);
    let first: CallAt | undefined;
    record.turns.forEach((turn, t) => {
      turn.calls.forEach((call, c) => {
        if (
          first === undefined && origin + call.start > build.endMs &&
          isFix(call)
        ) first = { turn: t, call: c };
      });
    });
    if (first === undefined) continue;
    const last = fixEnd(record, first, isFix, facts.target) ?? first;
    const firstCall = record.turns[first.turn].calls[first.call];
    const lastCall = record.turns[last.turn].calls[last.call];
    out.push(
      priceSpan(
        record,
        first,
        last,
        firstCall.start,
        Math.max(firstCall.start, lastCall.end),
        byId,
      ),
    );
  }
  return out.sort((a, b) =>
    a.startMs - b.startMs || a.sessionId.localeCompare(b.sessionId)
  );
}
