/**
 * `compare` (swamp-club#4706): what a built Swampify option cost raw against
 * what it costs through swamp, written as core's comparison v2,
 * `swampify-comparison-<option id>`.
 *
 * It reads records, not transcripts, and calls no model. When no record holds
 * the build yet and no earlier comparison carries it (compare run in the same
 * session as `built`, before any import), it first imports the sessions
 * changed since the pick in the candidate set's scope (swamp-club#6086).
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
  readSwampifyCandidateSet,
  readSwampifyComparison,
  readSwampifyOffer,
  SWAMPIFY_CANDIDATES_DATA_NAME,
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
import type { RunTokens, SwampifyTarget, SwampRun } from "./swamp_runs.ts";
import {
  passesAnyInput,
  passesInput,
  runsMethod,
  runsTarget,
} from "./commands.ts";
import {
  addTokens,
  type BuildSpan,
  type CallAt,
  findFixSessions,
  fixEnd,
  fixMatcher,
  priceSpan,
  type Tokens,
  ZERO_TOKENS,
} from "./fixes.ts";

export type { BuildSpan } from "./fixes.ts";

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
  projectsDir: z.string().min(1).optional().describe(
    "Claude Code's transcript root, as import takes it, for when no record holds the build yet and compare imports. Defaults to CLAUDE_CONFIG_DIR/projects, else ~/.claude/projects.",
  ),
  codexDir: z.string().min(1).optional().describe(
    "Codex's rollout root, as import takes it, for when compare imports. Defaults to CODEX_HOME/sessions, else ~/.codex/sessions.",
  ),
  worktreeGlobs: z.array(z.string().min(1)).optional().describe(
    "Where your worktrees live, as import takes them, for when compare imports: a build session in a removed worktree is placed by these globs. Empty by default.",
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
  /**
   * the target's first settled run and its latest successful one, at or
   * after a time when one is given, each with the model tokens it used;
   * undefined when it has no settled run
   */
  readonly runs: (
    target: SwampifyTarget,
    since?: string,
  ) => Promise<MeasuredRuns | undefined>;
  /**
   * imports the sessions changed since a time in a scope and returns what it
   * wrote; without it, compare reads only the records already stored
   */
  readonly importSessions?: CompareImporter;
}

/**
 * Which sessions an import on a miss reads: the candidate set's scope, paths
 * as the set stores them (home as `~`). This repo is always imported.
 */
export interface CompareImportScope {
  readonly all: boolean;
  readonly repos: readonly string[];
  readonly exclude: readonly string[];
}

/**
 * Imports the sessions changed since a time in a scope. One that fails after
 * writing throws a `CompareImportFailure` carrying what it wrote, so compare
 * can still look there (swamp-club#6095).
 */
export type CompareImporter = (
  scope: CompareImportScope,
  since: Date,
) => Promise<DataHandle[]>;

/** A refusal: nothing was written, and the message says what to do. */
export class CompareRefusal extends Error {}

/** An import that failed partway, with the handles it wrote before failing. */
export class CompareImportFailure extends Error {
  constructor(
    message: string,
    readonly handles: readonly DataHandle[],
    options?: ErrorOptions,
  ) {
    super(message, options);
  }
}

// Command lines live in commands.ts; these are re-exported for callers.
export {
  passesInput,
  runsTarget,
  type SwampRunCall,
  swampRunCalls,
} from "./commands.ts";

// ---------------------------------------------------------------------------
// Session records

/** What identifies the build in session records. */
export interface BuildFacts {
  readonly behavior: string;
  readonly optionId: string;
  readonly target: SwampifyTarget;
  readonly builtAt: string;
  /** when the option was picked: with no pick call, the span starts here */
  readonly pickedAt?: string;
}

/**
 * The build session: among top-level records, the `built` call for this
 * behavior and target nearest the offer's builtAt. A `built` call that passes
 * no inline `name=` (an input file, JSON input) counts only when none names
 * the target. Its span runs from the
 * last `pick` call for this option before it (else the session's first turn)
 * to the end of the `built` call, or, when the session fixed the target after
 * that, to the end of that fix (see fixes.ts). Each turn it touches counts at its share of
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
  // a fix later in the build session (after built) extends the build
  const isFix = fixMatcher(records, facts);
  const next = built.call + 1 < turns[built.turn].calls.length
    ? { turn: built.turn, call: built.call + 1 }
    : { turn: built.turn + 1, call: 0 };
  const end = next.turn < turns.length
    ? fixEnd(record, next, isFix, facts.target) ?? built
    : built;
  const endCall = turns[end.turn].calls[end.call];
  const spanEnd = Math.max(spanStart, endCall.end);

  const byId = new Map(records.map((r) => [r.id, r]));
  return priceSpan(record, first, end, spanStart, spanEnd, byId);
}

function inBuild(
  spans: readonly BuildSpan[],
  harness: string,
  sessionId: string,
  atMs: number,
): boolean {
  return spans.some((span) =>
    harness === span.harness && sessionId === span.sessionId &&
    atMs >= span.startMs && atMs <= span.endMs
  );
}

/** One agent call that ran the target, and what it cost. */
interface SwampCall {
  readonly cost: OccurrenceCost;
}

/**
 * Agent calls at or after builtAt that ran the target, outside the build
 * spans (the build and its fixes) and their subagents. Each costs its share of its turn's tokens (a turn's
 * tokens over its calls), one call, and its own duration.
 */
export function forwardSwampCalls(
  records: readonly AgentSessionRecord[],
  target: SwampifyTarget,
  builtAt: string,
  spans: readonly BuildSpan[],
): OccurrenceCost[] {
  const since = Date.parse(builtAt);
  const out: SwampCall[] = [];
  for (const record of records) {
    if (spans.some((span) => span.children.has(record.id))) continue;
    const start = Date.parse(record.startedAt);
    for (const turn of record.turns) {
      const share = 1 / Math.max(1, turn.calls.length);
      for (const call of turn.calls) {
        const at = start + call.start;
        if (
          at < since || !runsTarget(call.text, target) ||
          inBuild(spans, record.harness, record.id, at)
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

function inSpan(r: OccurrenceRecord, spans: readonly BuildSpan[]): boolean {
  return inBuild(
    spans,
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

/** The option's occurrences in an item, before or from a time, outside the build spans. */
export function optionOccurrences(
  item: SwampifyOccurrences,
  candidateIds: readonly string[],
  spans: readonly BuildSpan[],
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
      if (keep(Date.parse(r.at)) && !inSpan(r, spans)) {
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

/** A run as compare measures it: its record and the model tokens it used. */
export type MeasuredRun = SwampRun & RunTokens;

/** The target's first settled run, and its latest successful one when that is another run. */
export interface MeasuredRuns {
  readonly first: MeasuredRun;
  readonly latest?: MeasuredRun;
}

/** Everything the comparison is computed from, already read. */
export interface CompareInputs {
  readonly behavior: string;
  readonly option: SwampifyOfferOption;
  readonly target: SwampifyTarget;
  readonly builtAt: string;
  /** when the option was picked, when the offer still says */
  readonly pickedAt?: string;
  readonly records: readonly AgentSessionRecord[];
  /**
   * history's occurrences: the item written with the offer's candidate set;
   * undefined when it is gone and a previous comparison carries history
   */
  readonly historyItem: SwampifyOccurrences | undefined;
  /** forward's occurrences: the newest item */
  readonly newestItem: SwampifyOccurrences;
  readonly runs: MeasuredRuns | undefined;
  /** a readable earlier v3 comparison of the same option, target and build */
  readonly previous?: SwampifyComparison;
  readonly prices?: Prices;
  readonly now: Date;
  readonly writerVersion: string;
  /** says what a figure fell back to; nothing is written through it */
  readonly warn?: (message: string) => void;
}

type ComparisonRun = SwampifyComparison["swampRun"];
type LatestRun = NonNullable<SwampifyComparison["latestRun"]>;

function runFigures(run: MeasuredRun) {
  return {
    startedAt: new Date(Date.parse(run.startedAt)).toISOString(),
    wallMs: run.wallMs,
    tokens: { ...run.tokens },
    modelSteps: run.modelSteps,
    ...(run.unrecordedSteps > 0
      ? { unrecordedSteps: run.unrecordedSteps }
      : {}),
  };
}

function sameTokens(a: Tokens, b: Tokens): boolean {
  return a.input === b.input && a.output === b.output &&
    a.cacheRead === b.cacheRead && a.cacheWrite === b.cacheWrite;
}

/** The weighted tokens of a cost range's per-kind medians: an approximation. */
function medianWeighted(cost: SwampifyCostRange): number {
  return swampifyWeightedTokens({
    input: cost.tokens.input.median,
    output: cost.tokens.output.median,
    cacheRead: cost.tokens.cacheRead.median,
    cacheWrite: cost.tokens.cacheWrite.median,
  });
}

/** Computes the comparison, or refuses with what to do. Pure. */
export function computeComparison(inputs: CompareInputs): SwampifyComparison {
  const { option, target, builtAt, previous } = inputs;
  const warn = inputs.warn ?? (() => {});
  const facts: BuildFacts = {
    behavior: inputs.behavior,
    optionId: option.id,
    target,
    builtAt,
    ...(inputs.pickedAt ? { pickedAt: inputs.pickedAt } : {}),
  };
  const span = findBuildSpan(inputs.records, facts);
  const fixes = span ? findFixSessions(inputs.records, facts, span) : [];
  const spans = span ? [span, ...fixes] : [];
  const builtMs = Date.parse(builtAt);

  // build: the build span and every later fix, recomputed each time
  let build: SwampifyComparison["build"];
  if (span !== undefined) {
    let tokens = ZERO_TOKENS;
    let activeMs = 0;
    for (const s of spans) {
      tokens = addTokens(tokens, s.tokens);
      activeMs += s.activeMs;
    }
    const sessions = new Set(spans.map((s) => `${s.harness}:${s.sessionId}`));
    build = { tokens, activeMs, sessions: sessions.size };
  } else if (previous !== undefined) {
    build = previous.build;
    warn(
      "No session record holds the build any more; the build cost is carried from the last comparison.",
    );
  } else {
    throw new CompareRefusal(
      `No session record holds the call that recorded ${target.name} as built, even after importing the sessions since it was picked. If built ran outside an agent session, there is no build session to measure.`,
    );
  }

  // the swamp runs: the first, and the latest successful one when it differs
  let swampRun: ComparisonRun;
  let latestRun: LatestRun | undefined;
  if (inputs.runs !== undefined) {
    const { first, latest } = inputs.runs;
    swampRun = { ...runFigures(first), outcome: first.outcome };
    if (
      latest !== undefined && latest.outcome === "succeeded" &&
      Date.parse(latest.startedAt) > Date.parse(first.startedAt) &&
      Date.parse(latest.startedAt) <= inputs.now.getTime()
    ) {
      latestRun = { ...runFigures(latest), outcome: "succeeded" };
    }
  } else if (previous !== undefined) {
    swampRun = previous.swampRun;
    latestRun = previous.latestRun;
    warn(
      "swamp's run records no longer hold the target's runs; the runs are carried from the last comparison.",
    );
  } else {
    throw new CompareRefusal(
      `${target.name} has no finished run yet. Run it once, then compare again.`,
    );
  }
  const evenRun = latestRun ?? swampRun;
  for (
    const [which, run] of [["first", swampRun], ["latest", latestRun]] as const
  ) {
    if (run?.unrecordedSteps !== undefined) {
      warn(
        `The ${which} run's token usage was not recorded for ${run.unrecordedSteps} of its ${run.modelSteps} model steps, so its tokens are a floor.`,
      );
    }
  }

  // history: occurrences before the build; ones with no calls are reported apart
  let history: SwampifyComparison["history"];
  let weighted: { chore: number; wholeTurns: number } | undefined;
  let usdHistory: NonNullable<
    SwampifyComparison["estimatedUsd"]
  >["historyPerOccurrence"];
  if (inputs.historyItem !== undefined) {
    const past = optionOccurrences(
      inputs.historyItem,
      option.candidateIds,
      spans,
      (at) => at < builtMs,
      true,
    );
    const noCalls = past.records.filter((r) => r.chore.toolCalls === 0).length;
    const measured = past.records.filter((r) => r.chore.toolCalls > 0);
    const noCallField = noCalls > 0 ? { noCallOccurrences: noCalls } : {};
    if (measured.length === 0) {
      // the contract needs figures for any measured occurrence
      history = { occurrences: noCalls, ...noCallField };
      if (past.uncounted > 0) {
        warn(
          `History has no measured occurrence: every kept one is after the build or had no calls, and ${past.uncounted} older ones were dropped past the cap, so they could not be measured.`,
        );
      }
    } else {
      history = {
        occurrences: past.records.length + past.uncounted,
        ...noCallField,
        perOccurrence: {
          chore: costRange(measured.map((r) => r.chore)),
          wholeTurns: costRange(measured.map((r) => r.wholeTurns)),
        },
      };
      weighted = {
        chore: range(measured.map((r) => swampifyWeightedTokens(r.chore)))
          .median,
        wholeTurns: range(
          measured.map((r) => swampifyWeightedTokens(r.wholeTurns)),
        ).median,
      };
      if (inputs.prices) {
        const p = inputs.prices;
        usdHistory = {
          chore: range(measured.map((r) => usd(r.chore, p))),
          wholeTurns: range(measured.map((r) => usd(r.wholeTurns, p))),
        };
      }
    }
  } else if (previous !== undefined) {
    history = previous.history;
    usdHistory = previous.estimatedUsd?.historyPerOccurrence;
  } else {
    throw new Error(
      "compare needs history's occurrences or a previous comparison",
    );
  }

  // break-even, against the latest run when there is one
  const buildWeighted = swampifyWeightedTokens(build.tokens);
  const runWeighted = swampifyWeightedTokens(evenRun.tokens);
  let even: SwampifyComparison["breakEven"];
  const perOccurrence = history.perOccurrence;
  if (weighted !== undefined || perOccurrence === undefined) {
    even = breakEven(buildWeighted, runWeighted, weighted);
  } else if (
    previous !== undefined && sameTokens(previous.build.tokens, build.tokens) &&
    sameTokens(
      (previous.latestRun ?? previous.swampRun).tokens,
      evenRun.tokens,
    )
  ) {
    even = previous.breakEven;
  } else {
    warn(
      "The figures written with the offer's candidate set are gone, so break-even is estimated from history's medians.",
    );
    even = breakEven(buildWeighted, runWeighted, {
      chore: medianWeighted(perOccurrence.chore),
      wholeTurns: medianWeighted(perOccurrence.wholeTurns),
    });
  }

  const raw = optionOccurrences(
    inputs.newestItem,
    option.candidateIds,
    spans,
    (at) => at >= builtMs,
    false,
  );
  const swampCalls = forwardSwampCalls(inputs.records, target, builtAt, spans);

  const comparison: SwampifyComparison = {
    schemaVersion: 3,
    generatedAt: inputs.now.toISOString(),
    importerVersion: inputs.writerVersion,
    optionId: option.id,
    candidateIds: [...option.candidateIds],
    target: { kind: target.kind, name: target.name },
    build,
    history,
    swampRun,
    ...(latestRun ? { latestRun } : {}),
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
      ...(latestRun ? { latestRun: usd(latestRun.tokens, inputs.prices) } : {}),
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
 * The scope of the candidate set the offer was made from, else of the newest
 * set, else this repo only. `all`, the repos it named besides this one, and
 * `exclude`; which transcript roots exist is left to the importer.
 */
async function readImportScope(
  ctx: CompareContext,
  candidateSetGeneratedAt: string,
): Promise<CompareImportScope> {
  let rows: unknown[];
  try {
    // naming version opts into every stored version, not just the latest
    rows = await ctx.queryData(
      `modelName == ${
        JSON.stringify(ctx.behaviorName)
      } && name == "${SWAMPIFY_CANDIDATES_DATA_NAME}" && version > 0`,
      `{"version": version, "content": content}`,
    );
  } catch (error) {
    // swamp-club#6095: a refusal that says what to do, not the raw error
    throw new CompareRefusal(
      `No session record holds the build yet, and the candidate sets that say which sessions to import cannot be read: ${
        error instanceof Error ? error.message : String(error)
      }. Run assess again, then compare.`,
    );
  }
  let matched: { version: number; scope: CompareImportScope } | undefined;
  let newest: { version: number; scope: CompareImportScope } | undefined;
  for (const row of rows) {
    if (typeof row !== "object" || row === null) continue;
    const r = row as { version?: unknown; content?: unknown };
    const read = readSwampifyCandidateSet(parsedContent(r.content));
    if (read.kind !== "record") continue;
    const set = read.record;
    const version = typeof r.version === "number" ? r.version : 0;
    const scope: CompareImportScope = {
      all: set.scope.all,
      // the first path is the repo assess ran in: this one
      repos: set.scope.include.slice(1),
      exclude: set.scope.exclude,
    };
    if (
      set.generatedAt === candidateSetGeneratedAt &&
      (matched === undefined || version > matched.version)
    ) matched = { version, scope };
    if (newest === undefined || version > newest.version) {
      newest = { version, scope };
    }
  }
  if (matched !== undefined) return matched.scope;
  if (newest !== undefined) {
    ctx.logger.warn(
      "The offer's candidate set is gone; the sessions are imported in the newest candidate set's scope instead.",
    );
    return newest.scope;
  }
  ctx.logger.warn(
    "There is no readable candidate set on this behavior; only this repo's sessions are imported.",
  );
  return { all: false, repos: [], exclude: [] };
}

/**
 * Imports the sessions that could hold the build, and reads back the session
 * records it wrote. They are read by name rather than queried again, so a
 * write a query does not show yet is still found. A failed import is a
 * warning naming the error; what it wrote before failing is read back too,
 * so the caller finds the build there or refuses (swamp-club#6095).
 */
async function importForBuild(
  ctx: CompareContext,
  importer: CompareImporter,
  candidateSetGeneratedAt: string,
  since: Date,
): Promise<{ handles: DataHandle[]; records: AgentSessionRecord[] }> {
  const scope = await readImportScope(ctx, candidateSetGeneratedAt);
  let handles: DataHandle[];
  let failed = false;
  let failure: unknown;
  try {
    handles = await importer(scope, since);
  } catch (error) {
    failed = true;
    failure = error;
    handles = error instanceof CompareImportFailure ? [...error.handles] : [];
  }
  const records: AgentSessionRecord[] = [];
  for (const name of new Set(handles.map((h) => h.name))) {
    const read = readAgentSessionRecord(await ctx.readResource(name));
    if (read.kind === "record") records.push(read.record);
  }
  if (failed) {
    const written = records.length === 0
      ? ""
      : records.length === 1
      ? "; the session record it wrote before failing is looked at too"
      : `; the ${records.length} session records it wrote before failing are looked at too`;
    ctx.logger.warn(
      `No session record holds the build yet, and importing the sessions since it was picked failed: ${
        failure instanceof Error ? failure.message : String(failure)
      }${written}`,
    );
    return { handles, records };
  }
  ctx.logger.info(
    `No session record held the build yet, so the sessions since it was picked were imported: ${records.length} session record${
      records.length === 1 ? "" : "s"
    } written.`,
  );
  return { handles, records };
}

/** Stored records with imported ones in place of the same session's. */
function mergeRecords(
  stored: readonly AgentSessionRecord[],
  imported: readonly AgentSessionRecord[],
): AgentSessionRecord[] {
  const key = (r: AgentSessionRecord) => `${r.harness}:${r.id}`;
  const fresh = new Set(imported.map(key));
  return [...stored.filter((r) => !fresh.has(key(r))), ...imported];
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
  // only a v3 comparison carries what the records no longer hold
  const carried = prev !== undefined && prev.schemaVersion === 3 &&
      prev.target.kind === target.kind &&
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
  let historyItem: SwampifyOccurrences | undefined = await readOccurrencesFor(
    ctx,
    offer.candidateSet.generatedAt,
  );
  if (historyItem === undefined && carried === undefined) {
    historyItem = newestItem;
    ctx.logger.warn(
      "The figures written with the offer's candidate set are gone; history comes from the newest assess instead.",
    );
  }

  let records = await readSessions(
    ctx,
    Date.parse(earliest) - SESSION_LOOKBACK_MS,
  );
  // compare run in the build session itself, before any import
  // (swamp-club#6086): import what could hold the build, then look again
  const imported: DataHandle[] = [];
  if (
    carried === undefined && settings.importSessions !== undefined &&
    findBuildSpan(records, {
        behavior: ctx.behaviorName,
        optionId: option.id,
        target,
        builtAt,
        ...(pickedAt ? { pickedAt } : {}),
      }) === undefined
  ) {
    const found = await importForBuild(
      ctx,
      settings.importSessions,
      offer.candidateSet.generatedAt,
      new Date(Date.parse(earliest)),
    );
    imported.push(...found.handles);
    records = mergeRecords(records, found.records);
  }
  const runs = await settings.runs(target, pickedAt);

  const comparison = computeComparison({
    behavior: ctx.behaviorName,
    option,
    target,
    builtAt,
    ...(pickedAt ? { pickedAt } : {}),
    records,
    historyItem,
    newestItem,
    runs,
    ...(carried ? { previous: carried } : {}),
    ...(args.prices ? { prices: args.prices } : {}),
    now: settings.now,
    writerVersion: settings.writerVersion,
    warn: (message) => ctx.logger.warn(message),
  });

  const read = readSwampifyComparison(comparison);
  if (read.kind !== "record") {
    throw new Error(`The comparison does not meet the contract: ${read.note}`);
  }
  const handle = await ctx.writeResource(
    COMPARISON_SPEC,
    swampifyComparisonDataName(optionId),
    comparison as unknown as Record<string, unknown>,
    {
      tags: {
        type: SWAMPIFY_COMPARISON_TYPE_TAG,
        ...swampifyComparisonTags(comparison),
      },
    },
  );
  const latest = comparison.latestRun ? " and its latest successful run" : "";
  ctx.logger.info(
    `Compared ${target.name}: built in ${comparison.build.sessions} session${
      comparison.build.sessions === 1 ? "" : "s"
    }, its first run${latest} measured, ${comparison.history.occurrences} past occurrences, ${comparison.forward.raw.occurrences} by hand and ${comparison.forward.swamp.occurrences} through swamp since it was built; break-even ${
      comparison.breakEven.low === null
        ? "never"
        : `${comparison.breakEven.low} to ${
          comparison.breakEven.high ?? "never"
        }`
    } occurrences`,
  );
  return { dataHandles: [...imported, handle], comparison };
}
