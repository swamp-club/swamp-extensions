/**
 * The assessment (swamp-club#4621): reads Claude Code transcripts and Codex
 * rollouts in a window and scope, through the importer's own discovery,
 * placement, selection and parsers, and writes one candidate set
 * (`SwampifyCandidateSet` v1): the repeated chores worth automating,
 * ranked, each with its evidence and per-occurrence cost. No model is
 * called. The same transcripts and registry list give the same set and ids.
 *
 * @module
 */

import { isAbsolute, resolve } from "jsr:@std/path@1.1.4";
import {
  readSwampifyOffer,
  SWAMPIFY_CANDIDATE_SET_SCHEMA_VERSION,
  SWAMPIFY_CANDIDATES_DATA_NAME,
  SWAMPIFY_CANDIDATES_TYPE_TAG,
  SWAMPIFY_LIMITS,
  SWAMPIFY_OFFER_DATA_NAME,
  SWAMPIFY_THIN_BELOW,
  type SwampifyCandidateKind,
  type SwampifyCandidateSet,
  swampifyCandidateSetTags,
  SwampifyCandidateSetV2Schema,
} from "../contract/swampify.ts";
import {
  promptChoreOf,
  SWAMPIFY_OCCURRENCES_DATA_NAME,
  type SwampifyOccurrences,
  SwampifyOccurrencesV1Schema,
  viewsOf,
} from "./occurrences.ts";
import {
  CLAUDE_CODE_HARNESS,
  type ParsedTranscript,
  parseTranscript,
} from "../claude_code/parse.ts";
import { discoverSessions } from "../claude_code/discover.ts";
import { transcriptLines } from "../sessions/lines.ts";
import type { SubagentSource } from "../claude_code/subagents.ts";
import { linkSubagents } from "../claude_code/subagents.ts";
import {
  type CodexChild,
  discoverCodexSessions,
  isDirectory,
} from "../codex/discover.ts";
import {
  CODEX_HARNESS,
  type ParsedRollout,
  parseRollout,
} from "../codex/parse.ts";
import { CoverageReader } from "../classify/coverage.ts";
import { expandHome, NoTranscriptsError } from "../sessions/place.ts";
import {
  displayPath,
  isPathLike,
  isUnder,
  RepoResolver,
} from "../sessions/resolve.ts";
import { type DataHandle, type ImportContext, selection } from "../importer.ts";
import type { RedactContext } from "../redact.ts";
import { coveredPrograms, coveredRuns } from "./covered.ts";
import {
  DEFAULT_REGISTRY_URL,
  type Fetcher,
  REGISTRY_INDEX_NAME,
  registryNames,
  type RegistrySource,
} from "./registry.ts";
import { CandidateCollector, type SessionRef } from "./rank.ts";
import { priceMatches, sequenceMatches, sessionSteps } from "./sequences.ts";
import {
  addCost,
  type Cost,
  costOfTurns,
  EXCERPT_SOURCE_LENGTH,
  minedTurns,
  promptUnits,
  type SessionInput,
  ZERO_COST,
} from "./sessions.ts";

/** Where to look, and how, resolved by the method. */
export interface AssessSettings {
  readonly repoDir: string;
  readonly projectsDir: string;
  readonly codexDir?: string;
  readonly repos: readonly string[];
  readonly all: boolean;
  readonly exclude: readonly string[];
  readonly worktreeGlobs: readonly string[];
  /** Sessions active on or after this; every session on disk when unset. */
  readonly since?: Date;
  readonly home?: string;
  readonly importerVersion: string;
  /** The run's time: `generatedAt`, and an empty window's start and end. */
  readonly now: Date;
  /** The registry's base URL. */
  readonly registryUrl?: string;
  readonly fetcher: Fetcher;
}

/** What one assessment found, for logs and tests. */
export interface AssessSummary {
  readonly sessions: number;
  readonly interactive: number;
  readonly headless: number;
  readonly candidates: number;
  readonly thin: boolean;
  readonly registry: RegistrySource;
  /**
   * The earliest last activity of the sessions in scope, whatever the
   * window: how far back a wider window could reach.
   */
  readonly oldestOnDisk?: string;
}

/** One session to read, from either harness, placed or not. */
interface Source {
  readonly harness: string;
  readonly sessionId: string;
  readonly cwd: string;
  /** The directory paths are made relative to: its repo root, else its cwd. */
  readonly root: string;
  readonly mainCheckout: string;
  readonly read: () => Promise<SessionInput>;
}

type Logger = ImportContext["logger"];

/** The text a session's excerpts and calls are redacted with. */
function redactFor(settings: AssessSettings, cwd: string): RedactContext {
  return {
    cwd,
    logDirs: [
      settings.projectsDir,
      ...(settings.codexDir ? [settings.codexDir] : []),
    ],
    ...(settings.home ? { home: settings.home } : {}),
  };
}

async function mtimeOf(path: string): Promise<number> {
  return (await Deno.stat(path)).mtime?.getTime() ?? 0;
}

function invocationOf(
  parsed: { invocation: "interactive" | "headless" | "unknown" },
): "interactive" | "headless" {
  // A session whose entrypoint is unknown was steered by a person as far as
  // anyone can tell.
  return parsed.invocation === "headless" ? "headless" : "interactive";
}

/**
 * What each Claude Code subagent cost, by the top-level call that started
 * it; a nested subagent counts toward the call its chain started from.
 */
async function claudeDelegated(
  topId: string,
  top: ParsedTranscript,
  subagents: ReadonlyArray<
    { source: SubagentSource; parsed: ParsedTranscript }
  >,
): Promise<Map<string, Cost>> {
  const linked = await linkSubagents(topId, top, subagents);
  const byId = new Map(linked.children.map((c) => [c.id, c]));
  const delegated = new Map<string, Cost>();
  for (const child of linked.children) {
    let at = child;
    const seen = new Set<string>();
    while (at.parentSessionId !== topId && byId.has(at.parentSessionId)) {
      if (seen.has(at.id)) break;
      seen.add(at.id);
      at = byId.get(at.parentSessionId)!;
    }
    if (at.parentSessionId !== topId || at.callId === undefined) continue;
    const cost = costOfTurns(child.parsed.turns);
    delegated.set(
      at.callId,
      addCost(delegated.get(at.callId) ?? ZERO_COST, cost),
    );
  }
  return delegated;
}

/** What each Codex subagent cost, by the top-level call that spawned its chain. */
function codexDelegated(
  topId: string,
  parsed: ReadonlyMap<string, ParsedRollout>,
): Map<string, Cost> {
  const spawnedBy = new Map<string, { parent: string; callId: string }>();
  for (const [thread, p] of parsed) {
    for (const [callId, child] of p.spawned) {
      if (!spawnedBy.has(child)) {
        spawnedBy.set(child, { parent: thread, callId });
      }
    }
  }
  const delegated = new Map<string, Cost>();
  for (const [thread, p] of parsed) {
    if (thread === topId) continue;
    let at = spawnedBy.get(thread);
    const seen = new Set<string>([thread]);
    while (at && at.parent !== topId && !seen.has(at.parent)) {
      seen.add(at.parent);
      at = spawnedBy.get(at.parent);
    }
    if (!at || at.parent !== topId) continue;
    delegated.set(
      at.callId,
      addCost(delegated.get(at.callId) ?? ZERO_COST, costOfTurns(p.turns)),
    );
  }
  return delegated;
}

function claudeSource(
  settings: AssessSettings,
  s: {
    sessionId: string;
    transcript: string;
    cwd: string;
    subagents: readonly SubagentSource[];
  },
  root: string,
  mainCheckout: string,
): Source {
  const id = s.sessionId.toLowerCase();
  return {
    harness: CLAUDE_CODE_HARNESS,
    sessionId: id,
    cwd: s.cwd,
    root,
    mainCheckout,
    read: async () => {
      const redact = redactFor(settings, root);
      const options = { redact, root, prompts: true };
      const top = parseTranscript(transcriptLines(s.transcript), {
        ...options,
        sidechain: false,
      });
      const subagents = [];
      for (const source of s.subagents) {
        subagents.push({
          source,
          parsed: parseTranscript(transcriptLines(source.transcript), {
            redact,
            root,
            sidechain: true,
          }),
        });
      }
      return {
        harness: CLAUDE_CODE_HARNESS,
        sessionId: id,
        invocation: invocationOf(top),
        // A transcript with no timestamps dates from its file, as in import.
        startedAtMs: top.startedAtMs ?? await mtimeOf(s.transcript),
        cwd: top.cwd ?? s.cwd,
        turns: top.turns,
        prompts: top.prompts ?? [],
        delegated: await claudeDelegated(id, top, subagents),
      };
    },
  };
}

function codexSource(
  settings: AssessSettings,
  s: {
    sessionId: string;
    transcript: string;
    cwd: string;
    children: readonly CodexChild[];
  },
  root: string,
  mainCheckout: string,
): Source {
  return {
    harness: CODEX_HARNESS,
    sessionId: s.sessionId,
    cwd: s.cwd,
    root,
    mainCheckout,
    read: async () => {
      const redact = redactFor(settings, root);
      const top = parseRollout(transcriptLines(s.transcript), {
        redact,
        root,
        prompts: true,
      });
      const parsed = new Map<string, ParsedRollout>([[s.sessionId, top]]);
      for (const child of s.children) {
        parsed.set(
          child.threadId,
          parseRollout(transcriptLines(child.transcript), {
            redact,
            root,
          }),
        );
      }
      return {
        harness: CODEX_HARNESS,
        sessionId: s.sessionId,
        invocation: invocationOf(top),
        startedAtMs: top.startedAtMs ?? await mtimeOf(s.transcript),
        cwd: top.meta?.cwd ?? s.cwd,
        turns: top.turns,
        prompts: top.prompts ?? [],
        delegated: codexDelegated(s.sessionId, parsed),
      };
    },
  };
}

/** Feeds one session's prompt units, call sequences and covered CLIs to the collector. */
export function mineSession(
  session: SessionInput,
  settings: AssessSettings,
  since: number,
  covered: (program: string) => boolean,
  collector: CandidateCollector,
): number {
  const turns = minedTurns(session);
  const ref: SessionRef = {
    harness: session.harness,
    sessionId: session.sessionId,
  };
  const invocation = session.invocation;
  let newest = 0;
  for (const t of session.turns) {
    newest = Math.max(newest, session.startedAtMs + t.end);
  }

  const promptKind: SwampifyCandidateKind = invocation === "headless"
    ? "headless-job"
    : "prompt-repeat";
  for (const unit of promptUnits(session, turns)) {
    if (unit.atMs < since) continue;
    collector.add({
      kind: promptKind,
      invocation,
      key: unit.key,
      cost: unit.cost,
      views: viewsOf(promptChoreOf(unit.turns), unit.turns),
      atMs: unit.atMs,
      cwd: unit.cwd,
      session: ref,
      ...(unit.excerptable
        ? {
          excerpt: {
            source: "prompt",
            text: unit.line,
            redact: redactFor(settings, unit.cwd),
          },
        }
        : {}),
    });
  }

  // Matches are priced per key, so turns are shared only within a key.
  const byKey = new Map<string, ReturnType<typeof sequenceMatches>>();
  for (const m of sequenceMatches(sessionSteps(turns))) {
    const list = byKey.get(m.key) ?? [];
    list.push(m);
    byKey.set(m.key, list);
  }
  for (const [key, matches] of byKey) {
    const costs = priceMatches(matches);
    matches.forEach((m, i) => {
      const first = m.matchSteps[0].turn;
      if (first.atMs < since) return;
      collector.add({
        kind: "call-sequence",
        invocation,
        key,
        steps: m.steps,
        stepSpan: [m.start, m.start + m.steps.length - 1],
        cost: costs[i],
        views: viewsOf(costs[i], m.matchSteps.map((s) => s.turn)),
        atMs: first.atMs,
        cwd: first.cwd,
        session: ref,
        excerpt: {
          source: "call",
          text: [...new Set(m.matchSteps.map((s) => s.call))].map((c) => c.text)
            .join(" ; ").slice(0, EXCERPT_SOURCE_LENGTH),
          redact: { cwd: "" },
        },
      });
    });
  }

  for (const run of coveredRuns(turns, covered)) {
    if (run.turn.atMs < since) continue;
    collector.add({
      kind: "covered-cli",
      invocation,
      key: run.program,
      program: run.program,
      cost: run.cost,
      views: viewsOf(run.cost, [run.turn]),
      atMs: run.turn.atMs,
      cwd: run.turn.cwd,
      session: ref,
      excerpt: {
        source: "call",
        text: run.calls[0].text.slice(0, EXCERPT_SOURCE_LENGTH),
        redact: { cwd: "" },
      },
    });
  }
  return newest;
}

/** A scope path as the set shows it: home as `~`, capped. */
function scopePath(path: string, home: string | undefined): string {
  const shown = displayPath(path, home ? [home] : []);
  return shown.length <= SWAMPIFY_LIMITS.pathLength
    ? shown
    : "…" + shown.slice(-(SWAMPIFY_LIMITS.pathLength - 1));
}

function registryNote(
  source: RegistrySource,
  programs: number,
): string | undefined {
  switch (source.kind) {
    case "fetched":
    case "cached":
      return undefined;
    case "stale":
      return `The registry did not answer: covered CLIs matched a registry list from ${source.fetchedAt} (${programs} programs) and installed extensions`;
    case "offline":
      return "The registry did not answer: covered CLIs matched installed extensions only";
  }
}

/** Runs the assessment and writes the candidate set. */
export async function assessSessions(
  ctx: ImportContext,
  settings: AssessSettings,
): Promise<
  {
    dataHandles: DataHandle[];
    summary: AssessSummary;
    set: SwampifyCandidateSet;
  }
> {
  const logger: Logger = ctx.logger;
  const claudeThere = await isDirectory(settings.projectsDir);
  let codexThere = false;
  if (settings.codexDir !== undefined) {
    try {
      codexThere = await isDirectory(settings.codexDir);
    } catch (error) {
      logger.warn(
        `Cannot read Codex's rollouts at ${settings.codexDir}; no Codex sessions assessed: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
    }
  }
  if (!claudeThere && !codexThere) {
    let host = "this host";
    try {
      host = Deno.hostname();
    } catch {
      // No --allow-sys; the paths alone say enough.
    }
    throw new NoTranscriptsError(host, [
      settings.projectsDir,
      ...(settings.codexDir ? [settings.codexDir] : []),
    ]);
  }

  // With no since, every session on disk is read: the window then starts at
  // the oldest session read.
  const sinceMs = settings.since?.getTime() ?? -Infinity;
  const resolver = new RepoResolver(settings.home, settings.worktreeGlobs);
  const { selects, mayHold } = await selection(settings, resolver, ctx);
  // Sessions with no repo are read only with all, and only outside every
  // excluded path.
  const excludedPaths = settings.exclude.filter(isPathLike).map((e) => {
    const p = expandHome(e, settings.home);
    return isAbsolute(p) ? p : resolve(settings.repoDir, p);
  });
  const outsideExcluded = (cwd: string) =>
    !excludedPaths.some((p) => isUnder(cwd, p));
  const common = {
    resolver,
    selects,
    mayHold,
    ...(settings.since ? { since: settings.since } : {}),
    keepUnplaced: settings.all,
    unplacedInScope: outsideExcluded,
    reportOldest: true,
  };
  let oldestOnDisk = Infinity;
  const onDisk = (found: { oldestActivity?: Date }) => {
    if (found.oldestActivity) {
      oldestOnDisk = Math.min(oldestOnDisk, found.oldestActivity.getTime());
    }
  };

  const sources: Source[] = [];
  if (claudeThere) {
    const found = await discoverSessions({
      projectsDir: settings.projectsDir,
      ...common,
    });
    onDisk(found);
    for (const s of found.sessions) {
      sources.push(claudeSource(settings, s, s.root, s.repo.mainCheckout));
    }
    for (const s of found.unplaced) {
      if (outsideExcluded(s.cwd)) {
        sources.push(claudeSource(settings, s, s.cwd, s.cwd));
      }
    }
  }
  if (codexThere) {
    const found = await discoverCodexSessions({
      sessionsDir: settings.codexDir!,
      ...common,
    });
    onDisk(found);
    for (const s of found.sessions) {
      sources.push(codexSource(settings, s, s.root, s.repo.mainCheckout));
    }
    for (const s of found.unplaced) {
      if (outsideExcluded(s.cwd)) {
        sources.push(codexSource(settings, s, s.cwd, s.cwd));
      }
    }
  }
  sources.sort((a, b) =>
    a.harness < b.harness
      ? -1
      : a.harness > b.harness
      ? 1
      : a.sessionId < b.sessionId
      ? -1
      : a.sessionId > b.sessionId
      ? 1
      : 0
  );

  const registry = await registryNames({
    cached: await ctx.readResource(REGISTRY_INDEX_NAME),
    now: settings.now,
    baseUrl: settings.registryUrl ?? DEFAULT_REGISTRY_URL,
    fetcher: settings.fetcher,
  });
  const dataHandles: DataHandle[] = [];
  if (registry.store) {
    dataHandles.push(
      await ctx.writeResource(
        "registryIndex",
        REGISTRY_INDEX_NAME,
        registry.store,
      ),
    );
  }
  const fromRegistry = coveredPrograms(registry.names);
  // swamp itself is never a chore to hand to swamp.
  fromRegistry.delete("swamp");
  const note = registryNote(registry.source, fromRegistry.size);
  if (note) logger.warn(note);

  logger.info(
    `Reading ${sources.length} sessions ${
      settings.since
        ? `active since ${settings.since.toISOString()}`
        : "(all history on disk)"
    }`,
  );
  const reader = new CoverageReader();
  const collector = new CandidateCollector();
  let interactive = 0;
  let headless = 0;
  let newest = 0;
  let oldest = Infinity;
  let unreadable = 0;
  for (const source of sources) {
    const installed = await reader.read(source.root, source.mainCheckout);
    const covered = (program: string) =>
      program !== "swamp" &&
      (fromRegistry.has(program) || installed.programs.has(program));
    let session: SessionInput;
    try {
      session = await source.read();
    } catch (error) {
      if (!Object.values(Deno.errors).some((E) => error instanceof E)) {
        throw error;
      }
      // A transcript a harness deleted mid-run is left out.
      unreadable++;
      continue;
    }
    if (session.invocation === "headless") headless++;
    else interactive++;
    oldest = Math.min(oldest, session.startedAtMs);
    newest = Math.max(
      newest,
      mineSession(session, settings, sinceMs, covered, collector),
    );
  }
  if (unreadable > 0) {
    logger.warn(`${unreadable} sessions could not be read and were left out`);
  }

  const candidates = await collector.candidates();
  const harnesses = [
    ...(claudeThere ? [CLAUDE_CODE_HARNESS] : []),
    ...(codexThere ? [CODEX_HARNESS] : []),
  ];
  // An all-history window starts at the oldest session read, or at the run's
  // time when none was read.
  const since = settings.since ??
    new Date(oldest < Infinity ? oldest : settings.now.getTime());
  const until = new Date(Math.max(since.getTime(), newest));
  const scopeList = (list: readonly string[]) =>
    list.slice(0, SWAMPIFY_LIMITS.scopePaths).map((p) =>
      isPathLike(p)
        ? scopePath(
          isAbsolute(expandHome(p, settings.home))
            ? expandHome(p, settings.home)
            : resolve(settings.repoDir, expandHome(p, settings.home)),
          settings.home,
        )
        : p.slice(0, SWAMPIFY_LIMITS.pathLength)
    );
  const set = SwampifyCandidateSetV2Schema.parse({
    schemaVersion: SWAMPIFY_CANDIDATE_SET_SCHEMA_VERSION,
    generatedAt: settings.now.toISOString(),
    importerVersion: settings.importerVersion,
    window: { since: since.toISOString(), until: until.toISOString() },
    scope: {
      harnesses,
      all: settings.all,
      include: settings.all ? [] : [
        scopePath(settings.repoDir, settings.home),
        ...scopeList(settings.repos),
      ]
        .slice(0, SWAMPIFY_LIMITS.scopePaths),
      exclude: scopeList(settings.exclude),
    },
    candidates,
  });
  dataHandles.push(
    await ctx.writeResource(
      "swampifyCandidates",
      SWAMPIFY_CANDIDATES_DATA_NAME,
      set as unknown as Record<string, unknown>,
      {
        tags: {
          type: SWAMPIFY_CANDIDATES_TYPE_TAG,
          ...swampifyCandidateSetTags(set),
        },
      },
    ),
  );

  // compare measures from these: the set's candidates, and the offer's
  // options' candidates even where they fell below the set's threshold
  const watched = new Set(set.candidates.map((c) => c.id));
  const offer = readSwampifyOffer(
    await ctx.readResource(SWAMPIFY_OFFER_DATA_NAME),
  );
  if (offer.kind === "record") {
    for (const o of offer.record.options) {
      for (const id of o.candidateIds) watched.add(id);
    }
  }
  const occurrences: SwampifyOccurrences = SwampifyOccurrencesV1Schema.parse({
    schemaVersion: 1,
    candidateSetGeneratedAt: set.generatedAt,
    window: set.window,
    candidates: await collector.occurrences(watched),
  });
  dataHandles.push(
    await ctx.writeResource(
      "swampifyOccurrences",
      SWAMPIFY_OCCURRENCES_DATA_NAME,
      occurrences as unknown as Record<string, unknown>,
      {
        tags: {
          type: SWAMPIFY_OCCURRENCES_DATA_NAME,
          candidateSetGeneratedAt: set.generatedAt,
        },
      },
    ),
  );

  const kinds = new Map<string, number>();
  for (const c of set.candidates) {
    kinds.set(c.kind, (kinds.get(c.kind) ?? 0) + 1);
  }
  const thin = set.candidates.length < SWAMPIFY_THIN_BELOW;
  const oldestDay = oldestOnDisk < Infinity
    ? localDay(oldestOnDisk)
    : undefined;
  logger.info(
    `Assessed ${
      sources.length - unreadable
    } sessions (${interactive} interactive, ${headless} headless) since ${set.window.since}: ${set.candidates.length} candidates` +
      (kinds.size > 0
        ? ` (${[...kinds].map(([k, n]) => `${n} ${k}`).join(", ")})`
        : "") +
      (oldestDay ? `; on disk back to ${oldestDay}` : "") +
      (thin
        ? "; thin: fewer than 3 repeated chores, widen the window (leave since out to read everything on disk) or start from a typed task"
        : ""),
  );
  return {
    dataHandles,
    set,
    summary: {
      sessions: sources.length - unreadable,
      interactive,
      headless,
      candidates: set.candidates.length,
      thin,
      registry: registry.source,
      ...(oldestDay ? { oldestOnDisk: oldestDay } : {}),
    },
  };
}

/** A time's local calendar day, YYYY-MM-DD, as `since` reads a date. */
export function localDay(ms: number): string {
  const d = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
