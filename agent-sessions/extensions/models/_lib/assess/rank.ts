/**
 * Clustering, ranking and candidate building (swamp-club#4621). Occurrences
 * are grouped by kind, invocation and key as sessions are read; each group
 * keeps only per-occurrence numbers, its distinct sessions and directories,
 * and one capped excerpt source per session, so memory grows with the
 * occurrences found, not with the size of the transcripts.
 *
 * A group is a candidate when it was seen in at least
 * {@link MIN_SESSIONS} sessions. Its score is occurrences × the median
 * weighted tokens per occurrence × (1 + failure rate) × log2(1 + sessions);
 * weighted tokens are input + output + cache writes + a tenth of cache
 * reads. Interactive and headless candidates are ranked apart and
 * interleaved, two interactive to one headless.
 *
 * @module
 */

import {
  SWAMPIFY_LIMITS,
  type SwampifyCandidate,
  swampifyCandidateId,
  type SwampifyCandidateKind,
  type SwampifyInvocation,
  swampifyWeightedTokens,
} from "../contract/swampify.ts";
import { type RedactContext, redactProse } from "../redact.ts";
import type { Cost } from "./sessions.ts";
import {
  candidateOccurrences,
  type CollectedOccurrence,
  type OccurrenceViews,
  type SwampifyOccurrences,
} from "./occurrences.ts";

/** A candidate needs at least this many distinct sessions (and so occurrences). */
export const MIN_SESSIONS = 3;

/** Interactive candidates placed before each headless one. */
const INTERACTIVE_PER_HEADLESS = 2;

/**
 * A call-sequence is dropped when a better-ranked kept one stands for it and
 * has at least this share of its occurrences: it is the same chore.
 */
const SUBSEQUENCE_SHARE = 0.8;

/** Tokens weighted by what they cost: the contract's figure, so a stored range is exactly what ranked. */
export function weightedTokens(cost: Cost): number {
  return swampifyWeightedTokens(cost);
}

/** A session, as candidates refer to it. */
export interface SessionRef {
  readonly harness: string;
  readonly sessionId: string;
}

/** Evidence a group may excerpt; redacted only when it is used. */
export interface ExcerptSource {
  readonly source: "prompt" | "call";
  readonly text: string;
  readonly redact: RedactContext;
}

/** One occurrence of a group. */
export interface Occurrence {
  readonly kind: SwampifyCandidateKind;
  readonly invocation: SwampifyInvocation;
  readonly key: string;
  readonly cost: Cost;
  readonly atMs: number;
  readonly cwd: string;
  readonly session: SessionRef;
  readonly steps?: readonly string[];
  readonly program?: string;
  readonly excerpt?: ExcerptSource;
  /** Both cost views and the turn span, for `swampify-occurrences`. */
  readonly views?: OccurrenceViews;
}

interface Latest {
  readonly atMs: number;
  readonly session: SessionRef;
  readonly excerpt?: ExcerptSource;
  readonly excerptMs?: number;
}

interface Group {
  readonly kind: SwampifyCandidateKind;
  readonly invocation: SwampifyInvocation;
  readonly key: string;
  readonly steps?: readonly string[];
  readonly program?: string;
  readonly input: number[];
  readonly output: number[];
  readonly cacheRead: number[];
  readonly cacheWrite: number[];
  readonly toolCalls: number[];
  readonly activeMs: number[];
  readonly weighted: number[];
  failed: number;
  firstMs: number;
  lastMs: number;
  readonly sessions: Set<string>;
  readonly directories: Set<string>;
  /** The latest occurrence per session, for the most recent refs and excerpts. */
  readonly latest: Map<string, Latest>;
  /** Every occurrence that carried views. */
  readonly collected: CollectedOccurrence[];
}

const sessionKeyOf = (s: SessionRef) => `${s.harness}:${s.sessionId}`;

/** The lower median of sorted numbers, so it is always one of them. */
function median(sorted: readonly number[]): number {
  return sorted[Math.floor((sorted.length - 1) / 2)];
}

function range(values: readonly number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  return {
    min: sorted[0],
    median: median(sorted),
    max: sorted[sorted.length - 1],
  };
}

/** Cuts text to the excerpt cap, never inside a surrogate pair. */
function capExcerpt(text: string): { text: string; truncated?: true } {
  const max = SWAMPIFY_LIMITS.excerptLength;
  if (text.length <= max) return { text };
  let cut = text.slice(0, max - 1);
  const last = cut.charCodeAt(cut.length - 1);
  if (last >= 0xd800 && last <= 0xdbff) cut = cut.slice(0, -1);
  return { text: `${cut}…`, truncated: true };
}

/** Text cut to a cap, keeping whole code points. */
function capText(text: string, max: number): string {
  if (text.length <= max) return text;
  let cut = text.slice(0, max - 1);
  const last = cut.charCodeAt(cut.length - 1);
  if (last >= 0xd800 && last <= 0xdbff) cut = cut.slice(0, -1);
  return `${cut}…`;
}

/** The redacted, capped text of an excerpt; undefined when nothing is left. */
export function excerptText(
  e: ExcerptSource,
): { text: string; truncated?: true } | undefined {
  const text = redactProse(e.text, e.redact).replace(/\s+/g, " ").trim();
  return text.length > 0 ? capExcerpt(text) : undefined;
}

/** A candidate's label: its key, redacted, as people read it. */
export function labelOf(
  kind: SwampifyCandidateKind,
  key: string,
  steps: readonly string[] | undefined,
  program: string | undefined,
): string {
  const raw = kind === "call-sequence"
    ? (steps ?? []).join(" → ")
    : kind === "covered-cli"
    ? `${program ?? key} run directly`
    : key;
  // The key holds placeholders, not volatile parts, but can still hold a
  // secret written in prose; redaction runs on every label.
  const text = redactProse(raw, { cwd: "" }).replace(/\s+/g, " ").trim();
  return capText(text.length > 0 ? text : kind, SWAMPIFY_LIMITS.labelLength);
}

/** Collects occurrences into groups, then ranks them into candidates. */
export class CandidateCollector {
  readonly #groups = new Map<string, Group>();

  add(o: Occurrence): void {
    if (o.key.length === 0) return;
    const id = JSON.stringify([o.kind, o.invocation, o.key]);
    let g = this.#groups.get(id);
    if (!g) {
      g = {
        kind: o.kind,
        invocation: o.invocation,
        key: o.key,
        ...(o.steps ? { steps: o.steps } : {}),
        ...(o.program ? { program: o.program } : {}),
        input: [],
        output: [],
        cacheRead: [],
        cacheWrite: [],
        toolCalls: [],
        activeMs: [],
        weighted: [],
        failed: 0,
        firstMs: o.atMs,
        lastMs: o.atMs,
        sessions: new Set(),
        directories: new Set(),
        latest: new Map(),
        collected: [],
      };
      this.#groups.set(id, g);
    }
    g.input.push(o.cost.input);
    g.output.push(o.cost.output);
    g.cacheRead.push(o.cost.cacheRead);
    g.cacheWrite.push(o.cost.cacheWrite);
    g.toolCalls.push(o.cost.toolCalls);
    g.activeMs.push(o.cost.activeMs);
    g.weighted.push(weightedTokens(o.cost));
    if (o.cost.failed) g.failed++;
    if (o.views) {
      g.collected.push({ atMs: o.atMs, session: o.session, views: o.views });
    }
    g.firstMs = Math.min(g.firstMs, o.atMs);
    g.lastMs = Math.max(g.lastMs, o.atMs);
    const sk = sessionKeyOf(o.session);
    g.sessions.add(sk);
    g.directories.add(o.cwd);
    const prev = g.latest.get(sk);
    // Per session: when it last ran, and its latest excerptable occurrence.
    const takeExcerpt = o.excerpt !== undefined &&
      (prev?.excerptMs === undefined || o.atMs >= prev.excerptMs);
    g.latest.set(sk, {
      atMs: Math.max(prev?.atMs ?? o.atMs, o.atMs),
      session: o.session,
      ...(takeExcerpt
        ? { excerpt: o.excerpt, excerptMs: o.atMs }
        : prev?.excerpt
        ? { excerpt: prev.excerpt, excerptMs: prev.excerptMs }
        : {}),
    });
  }

  /**
   * Every occurrence of the groups whose candidate id is in `ids`, whether or
   * not the group reached the set, in id order.
   */
  async occurrences(
    ids: ReadonlySet<string>,
  ): Promise<SwampifyOccurrences["candidates"]> {
    const out: SwampifyOccurrences["candidates"] = [];
    for (const g of this.#groups.values()) {
      const id = await swampifyCandidateId(g.kind, g.invocation, g.key);
      if (ids.has(id)) out.push(candidateOccurrences(id, g.collected));
    }
    return out.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  }

  /** How many groups are held; for tests and logs. */
  get size(): number {
    return this.#groups.size;
  }

  /** The ranked candidates, at most `SWAMPIFY_LIMITS.candidates`. */
  async candidates(): Promise<SwampifyCandidate[]> {
    const scored = await Promise.all(
      [...this.#groups.values()]
        .filter((g) => g.sessions.size >= MIN_SESSIONS)
        .map(async (g) => {
          const s = score(g);
          return { g, score: s, candidate: await build(g, s) };
        }),
    );
    type Scored = typeof scored[number];
    const order = (a: Scored, b: Scored) =>
      b.score - a.score ||
      (a.candidate.id < b.candidate.id
        ? -1
        : a.candidate.id > b.candidate.id
        ? 1
        : 0);
    const ranked = pruneSequences([...scored].sort(order));
    const interactive = ranked.filter((c) =>
      c.candidate.invocation === "interactive"
    ).map((c) => c.candidate);
    const headless = ranked.filter((c) => c.candidate.invocation === "headless")
      .map((c) => c.candidate);
    // rank is the stored position, after pruning and interleaving
    return interleave(interactive, headless).slice(
      0,
      SWAMPIFY_LIMITS.candidates,
    ).map((candidate, i) => ({ ...candidate, rank: i + 1 }));
  }
}

/** Two interactive candidates, then one headless, until one list runs out. */
export function interleave<T>(
  interactive: readonly T[],
  headless: readonly T[],
): T[] {
  const out: T[] = [];
  let i = 0, h = 0;
  while (i < interactive.length || h < headless.length) {
    for (
      let n = 0;
      n < INTERACTIVE_PER_HEADLESS && i < interactive.length;
      n++
    ) {
      out.push(interactive[i++]);
    }
    if (h < headless.length) out.push(headless[h++]);
  }
  return out;
}

/** The ranking score of a group. */
function score(g: Group): number {
  const occurrences = g.weighted.length;
  const med = median([...g.weighted].sort((a, b) => a - b));
  const failureRate = g.failed / occurrences;
  return occurrences * med * (1 + failureRate) * Math.log2(1 + g.sessions.size);
}

/** The length of the longest run of steps two sequences share in a row. */
export function sharedRun(a: readonly string[], b: readonly string[]): number {
  let best = 0;
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) {
      let n = 0;
      while (i + n < a.length && j + n < b.length && a[i + n] === b[j + n]) n++;
      best = Math.max(best, n);
    }
  }
  return best;
}

/**
 * Drops call sequences that a better-ranked kept sequence already stands
 * for: one holding all its steps in a row, or overlapping it in all but one
 * step (the windows of one longer run), seen at least
 * {@link SUBSEQUENCE_SHARE} as often.
 */
function pruneSequences<T extends { g: Group }>(ranked: readonly T[]): T[] {
  const kept: T[] = [];
  for (const r of ranked) {
    const g = r.g;
    if (g.kind === "call-sequence" && g.steps) {
      const covered = kept.some(({ g: k }) => {
        if (k.kind !== "call-sequence" || !k.steps) return false;
        if (k.invocation !== g.invocation) return false;
        const run = sharedRun(k.steps, g.steps!);
        const overlaps = run === g.steps!.length ||
          (run >= 2 && run >= Math.min(k.steps.length, g.steps!.length) - 1);
        return overlaps &&
          k.weighted.length >= SUBSEQUENCE_SHARE * g.weighted.length;
      });
      if (covered) continue;
    }
    kept.push(r);
  }
  return kept;
}

async function build(
  g: Group,
  score: number,
): Promise<Omit<SwampifyCandidate, "rank">> {
  const latest = [...g.latest.values()].sort((a, b) =>
    b.atMs - a.atMs ||
    (sessionKeyOf(a.session) < sessionKeyOf(b.session) ? -1 : 1)
  );
  const excerpts: SwampifyCandidate["excerpts"][number][] = [];
  for (const l of latest) {
    if (excerpts.length >= SWAMPIFY_LIMITS.excerpts) break;
    if (!l.excerpt) continue;
    const e = excerptText(l.excerpt);
    if (!e) continue;
    excerpts.push({ source: l.excerpt.source, session: l.session, ...e });
  }
  const occurrences = g.weighted.length;
  return {
    id: await swampifyCandidateId(g.kind, g.invocation, g.key),
    kind: g.kind,
    invocation: g.invocation,
    label: labelOf(g.kind, g.key, g.steps, g.program),
    score,
    occurrences,
    sessions: g.sessions.size,
    directories: g.directories.size,
    firstSeen: new Date(g.firstMs).toISOString(),
    lastSeen: new Date(g.lastMs).toISOString(),
    perOccurrence: {
      tokens: {
        input: range(g.input),
        output: range(g.output),
        cacheRead: range(g.cacheRead),
        cacheWrite: range(g.cacheWrite),
      },
      weightedTokens: range(g.weighted),
      toolCalls: range(g.toolCalls),
      activeMs: range(g.activeMs),
    },
    failureRate: g.failed / occurrences,
    sessionRefs: latest.slice(0, SWAMPIFY_LIMITS.sessionRefs).map((l) =>
      l.session
    ),
    ...(g.steps ? { steps: [...g.steps] } : {}),
    ...(g.program ? { program: g.program } : {}),
    excerpts,
  };
}
