/**
 * `compare` (swamp-club#4706): what a built Swampify option cost raw against
 * what it costs through swamp, written as core's comparison v2,
 * `swampify-comparison-<option id>`.
 *
 * It reads records only, never transcripts, and calls no model:
 *
 * - **Build cost**: the session record holding the `built` call for this
 *   target, from the `pick` call (else the session's start) to the `built`
 *   call, each turn at its share of the calls inside, with the subagents
 *   those calls started.
 * - **History**: the option's candidates' occurrences before the build, from
 *   `swampify-occurrences`, summed across candidates; an occurrence lying
 *   inside another one's turns in the same session counts once.
 * - **Swamp run**: the target's first run, from swamp's own run records.
 * - **Forward**: occurrences still done by hand after the build (from the
 *   newest `swampify-occurrences`), and agent calls that ran the target.
 * - **Break-even**: in weighted tokens, the occurrences that recover the
 *   build cost; `low` against whole turns, `high` against the chore's calls.
 *
 * The first comparison fixes the build, history and swamp run; later runs
 * carry them forward and refresh only the forward figures.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  readSwampifyComparison,
  readSwampifyOffer,
  SWAMPIFY_COMPARISON_TYPE_TAG,
  SWAMPIFY_OFFER_DATA_NAME,
  type SwampifyComparison,
  swampifyComparisonDataName,
  swampifyComparisonTags,
  type SwampifyCostRange,
  type SwampifyOfferOption,
  SwampifyOptionIdSchema,
  type SwampifyRange,
  swampifyWeightedTokens,
} from "../contract/swampify.ts";
import {
  AGENT_SESSION_LIST_SELECT,
  AGENT_SESSION_QUERY_PREDICATE,
  AGENT_SESSION_STARTED_AT_TAG,
  AGENT_SESSION_SUMMARY_TAG,
  type AgentSessionRecord,
  readAgentSessionRecord,
  readAgentSessionSummary,
} from "../contract/session_record.ts";
import type { DataHandle, ImportContext } from "../importer.ts";
import {
  type OccurrenceCost,
  type OccurrenceRecord,
  readSwampifyOccurrences,
  SWAMPIFY_OCCURRENCES_DATA_NAME,
  type SwampifyOccurrences,
} from "../assess/occurrences.ts";
import { type SwampifyTarget, type SwampRun } from "./swamp_runs.ts";

/** The comparison resource's spec name on the model. */
export const COMPARISON_SPEC = "swampifyComparison";

/** How far before the offer's candidate set a build session may have started. */
const SESSION_LOOKBACK_MS = 2 * 24 * 60 * 60 * 1000;

const PerMillion = z.number().nonnegative();

/** Arguments of the compare method. */
export const CompareArgsSchema = z.object({
  optionId: SwampifyOptionIdSchema.optional().describe(
    "The offer option to compare. Defaults to the option the offer last recorded as built.",
  ),
  prices: z.strictObject({
    input: PerMillion,
    output: PerMillion,
    cacheRead: PerMillion,
    cacheWrite: PerMillion,
  }).optional().describe(
    "A price table in US dollars per million tokens of each kind. With it the comparison adds a dollar estimate; without it, tokens only.",
  ),
});

export type CompareArgs = z.infer<typeof CompareArgsSchema>;

type Prices = NonNullable<CompareArgs["prices"]>;

/** What compare needs besides the method's own resources. */
export interface CompareContext extends ImportContext {
  /** The behavior compare runs on; its session records and items are read. */
  readonly behaviorName: string;
  queryData(predicate: string, select?: string): Promise<unknown[]>;
}

/** What compare needs that is not data. */
export interface CompareSettings {
  readonly now: Date;
  readonly writerVersion: string;
  /** The target's first settled run, or undefined when it has none. */
  /** the target's first finished run, at or after a time when one is given */
  readonly firstRun: (
    target: SwampifyTarget,
    since?: string,
  ) => Promise<SwampRun | undefined>;
}

/** A refusal: nothing was written, and the message says what to do. */
export class CompareRefusal extends Error {}

// ---------------------------------------------------------------------------
// Command lines

/** A swamp run a call made: what it ran and, for a behavior, which method. */
export interface SwampRunCall {
  readonly kind: "behavior" | "workflow";
  readonly name: string;
  readonly method?: string;
}

/**
 * A command line's segments (split on `;`, `|`, `||`, `&&` and newlines) as
 * tokens, with quotes honoured: a separator or space inside quotes is part of
 * its token, and the quotes themselves are dropped.
 */
function shellSegments(text: string): string[][] {
  const segments: string[][] = [];
  let tokens: string[] = [];
  let current = "";
  let started = false;
  let quote: string | undefined;
  const endToken = () => {
    if (started) tokens.push(current);
    current = "";
    started = false;
  };
  const endSegment = () => {
    endToken();
    if (tokens.length > 0) segments.push(tokens);
    tokens = [];
  };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quote !== undefined) {
      if (ch === quote) quote = undefined;
      else current += ch;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      started = true;
    } else if (ch === "\n" || ch === ";") {
      endSegment();
    } else if (ch === "|" || (ch === "&" && text[i + 1] === "&")) {
      if (text[i + 1] === ch) i++;
      endSegment();
    } else if (/\s/.test(ch)) {
      endToken();
    } else {
      current += ch;
      started = true;
    }
  }
  endSegment();
  return segments;
}

function isSwamp(token: string): boolean {
  return token === "swamp" || token.endsWith("/swamp") ||
    token.endsWith("\\swamp.exe") || token === "swamp.exe";
}

const ENV_ASSIGNMENT = /^[A-Za-z_][A-Za-z0-9_]*=/;

/**
 * Where a segment's command word is swamp: its first token, after any
 * `NAME=value` assignments and an `env` prefix with its flags. Quoted text
 * (an echo, a commit message) mentioning swamp is never a run, separators
 * inside it included.
 */
function swampCommandAt(tokens: readonly string[]): number {
  let i = 0;
  while (i < tokens.length && ENV_ASSIGNMENT.test(tokens[i])) i++;
  if (tokens[i] === "env") {
    i++;
    while (
      i < tokens.length &&
      (tokens[i].startsWith("-") || ENV_ASSIGNMENT.test(tokens[i]))
    ) {
      // -u takes a name
      if (tokens[i] === "-u") i++;
      i++;
    }
  }
  return i < tokens.length && isSwamp(tokens[i]) ? i : -1;
}

/** Flags of swamp's own that take a value, so the value is not a subcommand. */
const VALUE_FLAGS = new Set(["--repo-dir", "--log-level"]);

/**
 * The swamp runs a command line makes: `swamp behavior run <name> <method>`,
 * its `swamp model` aliases (`model run`, `model method run`, `behavior
 * method run`), and `swamp workflow run <name>`.
 */
export function swampRunCalls(text: string): SwampRunCall[] {
  const out: SwampRunCall[] = [];
  for (const tokens of shellSegments(text)) {
    const at = swampCommandAt(tokens);
    if (at === -1) continue;
    const words: string[] = [];
    for (let i = at + 1; i < tokens.length; i++) {
      const t = tokens[i];
      if (t.startsWith("-")) {
        if (VALUE_FLAGS.has(t)) i++;
        continue;
      }
      words.push(t);
    }
    const [group, a, b, c, d] = words;
    if (group === "workflow" && a === "run" && b) {
      out.push({ kind: "workflow", name: b });
    } else if (group === "behavior" || group === "model") {
      if (a === "run" && b) {
        out.push({ kind: "behavior", name: b, ...(c ? { method: c } : {}) });
      } else if (a === "method" && b === "run" && c) {
        out.push({ kind: "behavior", name: c, ...(d ? { method: d } : {}) });
      } else if (a && b === "method" && c === "run") {
        // the name-first form: swamp model <name> method run <method>
        out.push({ kind: "behavior", name: a, ...(d ? { method: d } : {}) });
      }
    }
  }
  return out;
}

function escape(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Whether a command line passes `key=value` as an input. */
export function passesInput(text: string, key: string, value: string): boolean {
  return new RegExp(
    `(?:^|[\\s'"=])${escape(key)}=['"]?${escape(value)}['"]?(?=[\\s'"]|$)`,
  ).test(text);
}

/** Whether a command line passes `key=` inline with any value. */
function passesAnyInput(text: string, key: string): boolean {
  return new RegExp(`(?:^|[\\s'"=])${escape(key)}=`).test(text);
}

function runsMethod(
  text: string,
  behavior: string,
  method: string,
): boolean {
  return swampRunCalls(text).some((r) =>
    r.kind === "behavior" && r.name === behavior && r.method === method
  );
}

/** Whether a command line runs the built target. */
export function runsTarget(text: string, target: SwampifyTarget): boolean {
  return swampRunCalls(text).some((r) =>
    r.kind === target.kind && r.name === target.name
  );
}

// ---------------------------------------------------------------------------
// Session records

type Tokens = SwampifyComparison["build"]["tokens"];

const ZERO_TOKENS: Tokens = {
  input: 0,
  output: 0,
  cacheRead: 0,
  cacheWrite: 0,
};

function addTokens(a: Tokens, b: Tokens): Tokens {
  return {
    input: a.input + b.input,
    output: a.output + b.output,
    cacheRead: a.cacheRead + b.cacheRead,
    cacheWrite: a.cacheWrite + b.cacheWrite,
  };
}

/** Every token of a record and of the subagents it started, recursively. */
function recordTokens(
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

/**
 * The session that built the option, and the calls the build took. A turn
 * can hold a long run of work (a Claude Code turn runs from a prompt to the
 * reply, every call between), so the span is measured in calls and time,
 * not whole turns.
 */
export interface BuildSpan {
  readonly harness: string;
  readonly sessionId: string;
  /** Epoch ms of the span's first call (or the session's first turn) and of its last call's end. */
  readonly startMs: number;
  readonly endMs: number;
  readonly tokens: Tokens;
  readonly activeMs: number;
  /** Subagent sessions started inside the span. */
  readonly children: ReadonlySet<string>;
}

/** What identifies the build in session records. */
export interface BuildFacts {
  readonly behavior: string;
  readonly optionId: string;
  readonly target: SwampifyTarget;
  readonly builtAt: string;
  /** when the option was picked: with no pick call, the span starts here */
  readonly pickedAt?: string;
}

interface CallAt {
  readonly turn: number;
  readonly call: number;
}

/** Adds a record and every subagent below it, however deep. */
function descendants(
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
 * The build session: among top-level records, the `built` call for this
 * behavior and target nearest the offer's builtAt. A `built` call that passes
 * no inline `name=` (an input file, JSON input) counts only when none names
 * the target. Its span runs from the
 * last `pick` call for this option before it (else the session's first turn)
 * to the end of the `built` call. Each turn it touches counts at its share of
 * the calls inside the span (a turn's tokens over its calls), with the
 * subagents those calls started; active time is the span's time inside its
 * turns. Undefined when no record holds such a call.
 */
export function findBuildSpan(
  records: readonly AgentSessionRecord[],
  facts: BuildFacts,
): BuildSpan | undefined {
  const builtAt = Date.parse(facts.builtAt);
  let best:
    | {
      record: AgentSessionRecord;
      at: CallAt;
      rank: number;
      distance: number;
    }
    | undefined;
  for (const record of records) {
    if (record.parentSessionId !== undefined) continue;
    const start = Date.parse(record.startedAt);
    record.turns.forEach((turn, t) => {
      turn.calls.forEach((call, c) => {
        if (!runsMethod(call.text, facts.behavior, "built")) return;
        const rank = passesInput(call.text, "name", facts.target.name)
          ? 0
          : passesAnyInput(call.text, "name")
          ? -1
          : 1;
        if (rank < 0) return;
        const distance = Math.abs(start + call.start - builtAt);
        if (
          best === undefined || rank < best.rank ||
          (rank === best.rank &&
            (distance < best.distance ||
              (distance === best.distance && record.id < best.record.id)))
        ) {
          best = { record, at: { turn: t, call: c }, rank, distance };
        }
      });
    });
  }
  if (best === undefined) return undefined;
  const { record, at: built } = best;
  const turns = record.turns;
  const builtCall = turns[built.turn].calls[built.call];

  let pick: CallAt | undefined;
  turns.forEach((turn, t) => {
    turn.calls.forEach((call, c) => {
      const before = t < built.turn || (t === built.turn && c < built.call);
      if (
        before && runsMethod(call.text, facts.behavior, "pick") &&
        passesInput(call.text, "optionId", facts.optionId)
      ) pick = { turn: t, call: c };
    });
  });
  const origin = Date.parse(record.startedAt);
  let first: CallAt = pick ?? { turn: 0, call: 0 };
  let spanStart = pick
    ? turns[pick.turn].calls[pick.call].start
    : turns[0].start;
  if (!pick && facts.pickedAt !== undefined) {
    // no pick call in this session (picked on the page, or earlier): start
    // at the pick time, not at a resumed session's first turn
    const at = Date.parse(facts.pickedAt) - origin;
    for (let t = 0; t <= built.turn; t++) {
      const turn = turns[t];
      if (turn.end < at && t < built.turn) continue;
      const last = t === built.turn ? built.call : turn.calls.length - 1;
      let c = turn.calls.findIndex((call, i) => i <= last && call.start >= at);
      if (c === -1) c = last + 1;
      first = { turn: t, call: c };
      spanStart = Math.min(Math.max(turn.start, at), builtCall.start);
      break;
    }
  }
  const spanEnd = Math.max(spanStart, builtCall.end);

  const byId = new Map(records.map((r) => [r.id, r]));
  let tokens = ZERO_TOKENS;
  let activeMs = 0;
  const children = new Set<string>();
  for (let t = first.turn; t <= built.turn; t++) {
    const turn = turns[t];
    const lo = t === first.turn ? first.call : 0;
    const hi = t === built.turn ? built.call : turn.calls.length - 1;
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
  return {
    harness: record.harness,
    sessionId: record.id,
    startMs: origin + spanStart,
    endMs: origin + spanEnd,
    tokens,
    activeMs,
    children,
  };
}

function inBuild(
  span: BuildSpan | undefined,
  harness: string,
  sessionId: string,
  atMs: number,
): boolean {
  return span !== undefined && harness === span.harness &&
    sessionId === span.sessionId && atMs >= span.startMs &&
    atMs <= span.endMs;
}

/** One agent call that ran the target, and what it cost. */
interface SwampCall {
  readonly cost: OccurrenceCost;
}

/**
 * Agent calls at or after builtAt that ran the target, outside the build
 * span and its subagents. Each costs its share of its turn's tokens (a turn's
 * tokens over its calls), one call, and its own duration.
 */
export function forwardSwampCalls(
  records: readonly AgentSessionRecord[],
  target: SwampifyTarget,
  builtAt: string,
  span: BuildSpan | undefined,
): OccurrenceCost[] {
  const since = Date.parse(builtAt);
  const out: SwampCall[] = [];
  for (const record of records) {
    if (span?.children.has(record.id)) continue;
    const start = Date.parse(record.startedAt);
    for (const turn of record.turns) {
      const share = 1 / Math.max(1, turn.calls.length);
      for (const call of turn.calls) {
        const at = start + call.start;
        if (
          at < since || !runsTarget(call.text, target) ||
          inBuild(span, record.harness, record.id, at)
        ) continue;
        out.push({
          cost: {
            input: Math.round(turn.tokens.input * share),
            output: Math.round(turn.tokens.output * share),
            cacheRead: Math.round(turn.tokens.cacheRead * share),
            cacheWrite: Math.round(turn.tokens.cacheWrite * share),
            toolCalls: 1,
            activeMs: Math.max(0, call.end - call.start),
          },
        });
      }
    }
  }
  return out.map((c) => c.cost);
}

// ---------------------------------------------------------------------------
// Occurrences

function inSpan(r: OccurrenceRecord, span: BuildSpan | undefined): boolean {
  return inBuild(
    span,
    r.session.harness,
    r.session.sessionId,
    Date.parse(r.at),
  );
}

/** An occurrence and the candidate it was stored under. */
export interface CandidateOccurrence {
  readonly candidate: string;
  readonly record: OccurrenceRecord;
}

/**
 * Occurrences of merged candidates counted once: within a session, one lying
 * inside another candidate's turns is the same work, and the wider one is
 * kept, standing for at most one occurrence of each other candidate. A
 * candidate's own occurrences always count, even several in one turn: a
 * Claude Code turn runs from a prompt to its reply and can repeat a chore.
 */
export function distinctOccurrences(
  entries: readonly CandidateOccurrence[],
): OccurrenceRecord[] {
  const bySession = new Map<string, CandidateOccurrence[]>();
  for (const e of entries) {
    const key = `${e.record.session.harness}:${e.record.session.sessionId}`;
    const list = bySession.get(key) ?? [];
    list.push(e);
    bySession.set(key, list);
  }
  const kept: OccurrenceRecord[] = [];
  for (const list of bySession.values()) {
    const widest = [...list].sort((x, y) => {
      const a = x.record;
      const b = y.record;
      return (b.turns[1] - b.turns[0]) - (a.turns[1] - a.turns[0]) ||
        swampifyWeightedTokens(b.wholeTurns) -
          swampifyWeightedTokens(a.wholeTurns) ||
        a.at.localeCompare(b.at) || x.candidate.localeCompare(y.candidate);
    });
    const mine: { entry: CandidateOccurrence; absorbed: Set<string> }[] = [];
    for (const e of widest) {
      const r = e.record;
      // one wider occurrence stands for at most one of each other candidate's
      const into = mine.find((k) =>
        k.entry.candidate !== e.candidate && !k.absorbed.has(e.candidate) &&
        k.entry.record.turns[0] <= r.turns[0] &&
        r.turns[1] <= k.entry.record.turns[1]
      );
      if (into) into.absorbed.add(e.candidate);
      else mine.push({ entry: e, absorbed: new Set() });
    }
    kept.push(...mine.map((k) => k.entry.record));
  }
  return kept.sort((a, b) => a.at.localeCompare(b.at));
}

/** The option's occurrences in an item, before or from a time, outside the build. */
export function optionOccurrences(
  item: SwampifyOccurrences,
  candidateIds: readonly string[],
  span: BuildSpan | undefined,
  keep: (at: number) => boolean,
  /** count the records dropped past the cap: they are the oldest, so history's */
  countDropped: boolean,
): { records: OccurrenceRecord[]; uncounted: number } {
  const ids = new Set(candidateIds);
  const records: CandidateOccurrence[] = [];
  let uncounted = 0;
  for (const c of item.candidates) {
    if (!ids.has(c.id)) continue;
    // records keep the newest; the ones dropped are the oldest
    if (countDropped) uncounted += c.occurrences - c.records.length;
    for (const r of c.records) {
      if (keep(Date.parse(r.at)) && !inSpan(r, span)) {
        records.push({ candidate: c.id, record: r });
      }
    }
  }
  return { records: distinctOccurrences(records), uncounted };
}

// ---------------------------------------------------------------------------
// Ranges and break-even

/** The lower median, so a range's median is a value that occurred. */
function range(values: readonly number[]): SwampifyRange {
  const sorted = [...values].sort((a, b) => a - b);
  return {
    min: sorted[0],
    median: sorted[Math.floor((sorted.length - 1) / 2)],
    max: sorted[sorted.length - 1],
  };
}

/** Each metric's range across costs, as core's cost range holds them. */
export function costRange(costs: readonly OccurrenceCost[]): SwampifyCostRange {
  const of = (k: keyof OccurrenceCost) => range(costs.map((c) => c[k]));
  return {
    tokens: {
      input: of("input"),
      output: of("output"),
      cacheRead: of("cacheRead"),
      cacheWrite: of("cacheWrite"),
    },
    toolCalls: of("toolCalls"),
    activeMs: of("activeMs"),
  };
}

/**
 * The occurrences that recover the build cost: build ÷ (raw per occurrence −
 * swamp per occurrence), rounded up, in weighted tokens. `low` uses the
 * whole-turn median and `high` the chore's; either is null when the swamp side
 * saves nothing against it, and both are when there is no history.
 */
export function breakEven(
  buildWeighted: number,
  swampWeighted: number,
  history: { chore: number; wholeTurns: number } | undefined,
): SwampifyComparison["breakEven"] {
  if (history === undefined) return { low: null, high: null };
  const count = (raw: number): number | null => {
    const saving = raw - swampWeighted;
    if (!(saving > 0)) return null;
    return Math.min(Number.MAX_SAFE_INTEGER, Math.ceil(buildWeighted / saving));
  };
  return { low: count(history.wholeTurns), high: count(history.chore) };
}

function usd(t: Tokens, p: Prices): number {
  return (t.input * p.input + t.output * p.output +
    t.cacheRead * p.cacheRead + t.cacheWrite * p.cacheWrite) / 1_000_000;
}

// ---------------------------------------------------------------------------
// The comparison

/** Everything the comparison is computed from, already read. */
export interface CompareInputs {
  readonly behavior: string;
  readonly option: SwampifyOfferOption;
  readonly target: SwampifyTarget;
  readonly builtAt: string;
  /** when the option was picked, when the offer still says */
  readonly pickedAt?: string;
  readonly records: readonly AgentSessionRecord[];
  /** history's occurrences: the item written with the offer's candidate set */
  readonly historyItem: SwampifyOccurrences;
  /** forward's occurrences: the newest item */
  readonly newestItem: SwampifyOccurrences;
  readonly swampRun: SwampRun | undefined;
  /** a readable earlier comparison of the same option and target */
  readonly previous?: SwampifyComparison;
  readonly prices?: Prices;
  readonly now: Date;
  readonly writerVersion: string;
}

/** Computes the comparison, or refuses with what to do. Pure. */
export function computeComparison(inputs: CompareInputs): SwampifyComparison {
  const { option, target, builtAt, previous } = inputs;
  const span = findBuildSpan(inputs.records, {
    behavior: inputs.behavior,
    optionId: option.id,
    target,
    builtAt,
    ...(inputs.pickedAt ? { pickedAt: inputs.pickedAt } : {}),
  });
  const builtMs = Date.parse(builtAt);

  let build: SwampifyComparison["build"];
  let history: SwampifyComparison["history"];
  let swampRun: SwampifyComparison["swampRun"];
  let even: SwampifyComparison["breakEven"];
  let usdHistory: NonNullable<
    SwampifyComparison["estimatedUsd"]
  >["historyPerOccurrence"];

  if (previous !== undefined) {
    build = previous.build;
    history = previous.history;
    swampRun = previous.swampRun;
    // build, history and swamp run are fixed, so break-even is too
    even = previous.breakEven;
    usdHistory = previous.estimatedUsd?.historyPerOccurrence;
  } else {
    if (span === undefined) {
      throw new CompareRefusal(
        `No session record holds the call that recorded ${target.name} as built. Run import, then compare again. If built ran outside an agent session, there is no build session to measure.`,
      );
    }
    if (inputs.swampRun === undefined) {
      throw new CompareRefusal(
        `${target.name} has no finished run yet. Run it once, then compare again.`,
      );
    }
    build = { tokens: span.tokens, activeMs: span.activeMs };
    swampRun = {
      wallMs: inputs.swampRun.wallMs,
      tokens: ZERO_TOKENS,
      outcome: inputs.swampRun.outcome,
    };
    const past = optionOccurrences(
      inputs.historyItem,
      option.candidateIds,
      span,
      (at) => at < builtMs,
      true,
    );
    const occurrences = past.records.length + past.uncounted;
    let weighted: { chore: number; wholeTurns: number } | undefined;
    if (past.records.length === 0) {
      // the contract needs figures for any counted occurrence; compareOption
      // warns when some were dropped past the cap
      history = { occurrences: 0 };
    } else {
      history = {
        occurrences,
        perOccurrence: {
          chore: costRange(past.records.map((r) => r.chore)),
          wholeTurns: costRange(past.records.map((r) => r.wholeTurns)),
        },
      };
      weighted = {
        chore: range(past.records.map((r) => swampifyWeightedTokens(r.chore)))
          .median,
        wholeTurns: range(
          past.records.map((r) => swampifyWeightedTokens(r.wholeTurns)),
        ).median,
      };
      if (inputs.prices) {
        const p = inputs.prices;
        usdHistory = {
          chore: range(past.records.map((r) => usd(r.chore, p))),
          wholeTurns: range(past.records.map((r) => usd(r.wholeTurns, p))),
        };
      }
    }
    even = breakEven(
      swampifyWeightedTokens(build.tokens),
      swampifyWeightedTokens(swampRun.tokens),
      weighted,
    );
  }

  const raw = optionOccurrences(
    inputs.newestItem,
    option.candidateIds,
    span,
    (at) => at >= builtMs,
    false,
  );
  const swampCalls = forwardSwampCalls(inputs.records, target, builtAt, span);

  const comparison: SwampifyComparison = {
    schemaVersion: 2,
    generatedAt: inputs.now.toISOString(),
    importerVersion: inputs.writerVersion,
    optionId: option.id,
    candidateIds: [...option.candidateIds],
    target: { kind: target.kind, name: target.name },
    build,
    history,
    swampRun,
    forward: {
      since: new Date(builtMs).toISOString(),
      raw: raw.records.length === 0 ? { occurrences: 0 } : {
        occurrences: raw.records.length,
        perOccurrence: costRange(raw.records.map((r) => r.chore)),
      },
      swamp: swampCalls.length === 0 ? { occurrences: 0 } : {
        occurrences: swampCalls.length,
        perOccurrence: costRange(swampCalls),
      },
    },
    breakEven: even,
  };
  if (inputs.prices) {
    comparison.estimatedUsd = {
      build: usd(build.tokens, inputs.prices),
      ...(usdHistory && history.perOccurrence
        ? { historyPerOccurrence: usdHistory }
        : {}),
      swampRun: usd(swampRun.tokens, inputs.prices),
    };
  }
  return comparison;
}

// ---------------------------------------------------------------------------
// Reading and writing

function asString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

/**
 * Session records active at or after a time: a session's last activity is
 * its start plus its summary's wall time, so one that began long before (a
 * long-lived or resumed session) is still read. One with no readable summary
 * is read anyway.
 */
async function readSessions(
  ctx: CompareContext,
  sinceMs: number,
): Promise<AgentSessionRecord[]> {
  const rows = await ctx.queryData(
    `modelName == ${
      JSON.stringify(ctx.behaviorName)
    } && ${AGENT_SESSION_QUERY_PREDICATE}`,
    AGENT_SESSION_LIST_SELECT,
  );
  const names: string[] = [];
  for (const row of rows) {
    if (typeof row !== "object" || row === null) continue;
    const r = row as { name?: unknown; tags?: Record<string, unknown> };
    const name = asString(r.name);
    const startedAt = asString(r.tags?.[AGENT_SESSION_STARTED_AT_TAG]);
    if (name === undefined || startedAt === undefined) continue;
    const wallMs =
      readAgentSessionSummary(r.tags?.[AGENT_SESSION_SUMMARY_TAG])?.wallMs ??
        Number.POSITIVE_INFINITY;
    if (Date.parse(startedAt) + wallMs >= sinceMs) names.push(name);
  }
  const records: AgentSessionRecord[] = [];
  for (const name of [...new Set(names)].sort()) {
    const read = readAgentSessionRecord(await ctx.readResource(name));
    if (read.kind === "record") records.push(read.record);
  }
  return records;
}

function parsedContent(content: unknown): unknown {
  if (typeof content !== "string") return content;
  try {
    return JSON.parse(content);
  } catch {
    return undefined;
  }
}

async function readOccurrencesFor(
  ctx: CompareContext,
  candidateSetGeneratedAt: string,
): Promise<SwampifyOccurrences | undefined> {
  // naming version opts into every stored version, not just the latest
  const rows = await ctx.queryData(
    `modelName == ${
      JSON.stringify(ctx.behaviorName)
    } && name == "${SWAMPIFY_OCCURRENCES_DATA_NAME}" && version > 0`,
    // a query loads content only when the select names it
    `{"version": version, "content": content}`,
  );
  let found: { version: number; item: SwampifyOccurrences } | undefined;
  for (const row of rows) {
    if (typeof row !== "object" || row === null) continue;
    const r = row as { version?: unknown; content?: unknown };
    const item = readSwampifyOccurrences(parsedContent(r.content));
    const version = typeof r.version === "number" ? r.version : 0;
    if (
      item && item.candidateSetGeneratedAt === candidateSetGeneratedAt &&
      (found === undefined || version > found.version)
    ) {
      found = { version, item };
    }
  }
  return found?.item;
}

/**
 * Reads what the comparison needs, computes it and writes it, or refuses
 * without writing.
 */
export async function compareOption(
  ctx: CompareContext,
  args: CompareArgs,
  settings: CompareSettings,
): Promise<{ dataHandles: DataHandle[]; comparison: SwampifyComparison }> {
  const offerRead = readSwampifyOffer(
    await ctx.readResource(SWAMPIFY_OFFER_DATA_NAME),
  );
  if (offerRead.kind !== "record") {
    throw new CompareRefusal(
      "There is no readable Swampify offer on this behavior. Run the swampify skill to make one.",
    );
  }
  const offer = offerRead.record;
  const state = offer.state;
  const optionId = args.optionId ??
    (state.kind === "built" ? state.optionId : undefined);
  if (optionId === undefined) {
    throw new CompareRefusal(
      "The offer has no built option. Record one with built, or pass optionId.",
    );
  }
  const option = offer.options.find((o) => o.id === optionId);
  if (option === undefined) {
    throw new CompareRefusal(`The offer holds no option ${optionId}.`);
  }

  const prevRead = readSwampifyComparison(
    await ctx.readResource(swampifyComparisonDataName(optionId)),
  );
  const prev = prevRead.kind === "record" ? prevRead.record : undefined;

  let target: SwampifyTarget;
  let builtAt: string;
  let earliest: string;
  let pickedAt: string | undefined;
  if (state.kind === "built" && state.optionId === optionId) {
    target = state.target;
    builtAt = state.builtAt;
    earliest = [offer.candidateSet.generatedAt, state.pickedAt].sort()[0];
    pickedAt = state.pickedAt;
  } else if (prev !== undefined) {
    target = prev.target;
    builtAt = prev.forward.since;
    earliest = builtAt;
  } else {
    throw new CompareRefusal(
      `Option ${optionId} has not been recorded as built. Build it, record it with built, then compare.`,
    );
  }
  const carried = prev !== undefined && prev.target.kind === target.kind &&
      prev.target.name === target.name &&
      prev.forward.since === new Date(Date.parse(builtAt)).toISOString() &&
      prev.candidateIds.join() === option.candidateIds.join()
    ? prev
    : undefined;

  const newestItem = readSwampifyOccurrences(
    await ctx.readResource(SWAMPIFY_OCCURRENCES_DATA_NAME),
  );
  if (newestItem === undefined) {
    throw new CompareRefusal(
      "There are no per-occurrence figures on this behavior. Run assess, then compare again.",
    );
  }
  let historyItem = newestItem;
  if (carried === undefined) {
    const matched = await readOccurrencesFor(
      ctx,
      offer.candidateSet.generatedAt,
    );
    if (matched) {
      historyItem = matched;
    } else {
      ctx.logger.warn(
        "The figures written with the offer's candidate set are gone; history comes from the newest assess instead.",
      );
    }
  }

  const records = await readSessions(
    ctx,
    Date.parse(earliest) - SESSION_LOOKBACK_MS,
  );
  const swampRun = carried === undefined
    ? await settings.firstRun(target, pickedAt)
    : undefined;

  const comparison = computeComparison({
    behavior: ctx.behaviorName,
    option,
    target,
    builtAt,
    ...(pickedAt ? { pickedAt } : {}),
    records,
    historyItem,
    newestItem,
    swampRun,
    ...(carried ? { previous: carried } : {}),
    ...(args.prices ? { prices: args.prices } : {}),
    now: settings.now,
    writerVersion: settings.writerVersion,
  });

  if (carried === undefined && comparison.history.occurrences === 0) {
    const dropped = historyItem.candidates
      .filter((c) => option.candidateIds.includes(c.id))
      .reduce((n, c) => n + c.occurrences - c.records.length, 0);
    if (dropped > 0) {
      ctx.logger.warn(
        `History shows 0: every kept occurrence is after the build, and ${dropped} older ones were dropped past the cap, so they could not be measured.`,
      );
    }
  }

  const read = readSwampifyComparison(comparison);
  if (read.kind !== "record") {
    throw new Error(`The comparison does not meet the contract: ${read.note}`);
  }
  const handle = await ctx.writeResource(
    COMPARISON_SPEC,
    swampifyComparisonDataName(optionId),
    read.record as unknown as Record<string, unknown>,
    {
      tags: {
        type: SWAMPIFY_COMPARISON_TYPE_TAG,
        ...swampifyComparisonTags(read.record),
      },
    },
  );
  ctx.logger.info(
    `Compared ${target.name}: ${comparison.history.occurrences} past occurrences, ${comparison.forward.raw.occurrences} by hand and ${comparison.forward.swamp.occurrences} through swamp since it was built; break-even ${
      comparison.breakEven.low === null
        ? "never"
        : `${comparison.breakEven.low} to ${
          comparison.breakEven.high ?? "never"
        }`
    } occurrences`,
  );
  return { dataHandles: [handle], comparison: read.record };
}
