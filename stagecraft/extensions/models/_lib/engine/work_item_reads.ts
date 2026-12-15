// Copyright (C) 2026 System Initiative, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

import {
  type FactoryDefinition,
  findStage,
  transitionsFrom,
} from "./definition_schema.ts";
import { digestOf } from "./canonical.ts";
import { evaluateGates } from "./gates.ts";
import {
  closedLimits,
  currentHold,
  currentPark,
  dispatchCap,
  type Env,
  holdBy,
  lastAwaitingEvent,
} from "./run_ops.ts";
import { currentCycle, parseRun, type RunRecord } from "./run_record.ts";
import {
  type PayloadKind,
  payloadName,
  RUN_NAME,
  type RunStore,
} from "./run_store.ts";
import type {
  BoardCard,
  CardExit,
  CardHold,
  Park,
  WorkItemProblem,
} from "./studio_cards.ts";

export type { BoardCard, CardExit, Park, WorkItemProblem };
import {
  checkPinned,
  DEFINITION_NAME,
  type Pinned,
  recordObject,
  safePart,
  WORK_ITEM_TYPE,
} from "./work_item_ops.ts";

// ---------------------------------------------------------------------------
// The reads of work items the studio's Board and work-item page show, and the
// factory's waiting method lists (DESIGN.md, "The studio server"): every read
// goes through swamp's data query, the method context's queryData, so it
// works whatever datastore holds the records. Nothing here writes, and
// nothing here imports the studio's server, so the factory method shares the
// Board's answer without it (boundary_test.ts).
//
// A value put in a predicate passes safePart first, so no factory name or key
// can change the query. The board reads every work item of one factory with
// one query for their run records and one for their pinned factory
// definitions, and reads the products its parks need in a batch (#4799); the
// work-item page (#2944) reads one.
// ---------------------------------------------------------------------------

/** swamp's data query, as the method context gives it. */
export type QueryData = (
  predicate: string,
  select?: string,
) => Promise<unknown[]>;

/** The predicate for every run record of a factory's work items. */
export function runsPredicate(factory: string): string {
  return `modelType == "${WORK_ITEM_TYPE}" && name == "${RUN_NAME}" && ` +
    `attributes.factory == "${safePart("factory", factory)}"`;
}

/** The predicate for one work item's run record. */
export function runPredicate(key: string): string {
  return `modelName == "${safePart("work item", key)}" && ` +
    `name == "${RUN_NAME}"`;
}

/** The model name a query result names, when it carries one. */
function modelNameOf(record: unknown): string | undefined {
  const name = record !== null && typeof record === "object"
    ? (record as { modelName?: unknown }).modelName
    : undefined;
  return typeof name === "string" && name !== "" ? name : undefined;
}

/** A query result's version, or 0 when it carries none. */
function versionOf(record: unknown): number {
  const v = record !== null && typeof record === "object"
    ? (record as { version?: unknown }).version
    : undefined;
  return typeof v === "number" ? v : 0;
}

/** When a run last changed: its latest journal event. */
function lastAt(run: RunRecord): string {
  return run.journal.at(-1)?.at ?? "";
}

/**
 * The run record of every work item started on `factory`, latest versions
 * only. A record that does not parse is a problem, never a dropped item. Two
 * records for one key (a work item deleted and made again keeps the old
 * instance's data) keep the one that changed last.
 */
export async function readRuns(
  query: QueryData,
  factory: string,
): Promise<{
  runs: RunRecord[];
  problems: WorkItemProblem[];
  /** Each kept run record's modelId, when the query gave one. */
  modelIds: Map<string, string>;
}> {
  const byKey = new Map<string, RunRecord>();
  const modelIds = new Map<string, string>();
  const problems: WorkItemProblem[] = [];
  for (const record of await query(runsPredicate(factory))) {
    const data = recordObject(record);
    const parsed = parseRun(data);
    if (!parsed.ok) {
      const key = modelNameOf(record) ??
        (typeof data?.key === "string" ? data.key : "(unknown)");
      problems.push({
        key,
        error: `its run record does not parse: ${parsed.errors.join("; ")}`,
      });
      continue;
    }
    const run = parsed.value;
    const held = byKey.get(run.key);
    if (held === undefined || lastAt(run) > lastAt(held)) {
      byKey.set(run.key, run);
      const id = (record as { modelId?: unknown } | null)?.modelId;
      if (typeof id === "string" && id !== "") modelIds.set(run.key, id);
      else modelIds.delete(run.key);
    }
  }
  const runs = [...byKey.values()].sort((a, b) =>
    a.key < b.key ? -1 : a.key > b.key ? 1 : 0
  );
  return { runs, problems, modelIds };
}

/**
 * One work item's run record, latest version, or null when no work item has
 * that key. Only a record whose own key is the key counts (a query is not
 * limited to this repository's namespace); of two, the one that changed last
 * wins, as readRuns keeps it, and of two equally recent, the newer version.
 * A record that does not parse throws.
 */
export async function readRun(
  query: QueryData,
  key: string,
): Promise<RunRecord | null> {
  let found: { run: RunRecord; version: number } | null = null;
  for (const record of await query(runPredicate(key))) {
    const data = recordObject(record);
    if (data?.key !== key) continue;
    const parsed = parseRun(data);
    if (!parsed.ok) {
      throw new Error(
        `work item '${key}': its run record does not parse: ${
          parsed.errors.join("; ")
        }`,
      );
    }
    // Changed last wins; versions of one record break a tie (versions of
    // records in different namespaces do not compare, journals do).
    const version = versionOf(record);
    const at = lastAt(parsed.value);
    if (
      found === null || at > lastAt(found.run) ||
      (at === lastAt(found.run) && version > found.version)
    ) {
      found = { run: parsed.value, version };
    }
  }
  return found?.run ?? null;
}

/**
 * Each run record's work item and version, as one string: it changes
 * whenever any of them is written, added or removed, so a poll compares it
 * without reading whole records.
 */
export async function versionSignature(
  query: QueryData,
  predicate: string,
): Promise<string> {
  const pairs = (await query(predicate, "[modelName, version]")).map((p) =>
    JSON.stringify(p)
  );
  return pairs.sort().join("\n");
}

/**
 * The pinned factory definition of each run, by the digest it recorded. One
 * query reads the latest pinned copy of every work item of `factory`; a run
 * whose copy is not among them (a repinning reset cut short) is read by the
 * exact version it names. A copy counts only when its digest is the one the
 * run recorded (checkPinned), so a run is never shown against another
 * definition. A run whose copy cannot be read is a problem.
 */
export async function pinnedDefinitions(
  query: QueryData,
  factory: string,
  runs: RunRecord[],
): Promise<{
  definitions: Map<string, FactoryDefinition>;
  problems: WorkItemProblem[];
}> {
  const definitions = new Map<string, FactoryDefinition>();
  const problems: WorkItemProblem[] = [];
  const wanted = new Map<string, RunRecord>();
  for (const run of runs) wanted.set(run.definition.digest, run);
  const latest = await query(
    `modelType == "${WORK_ITEM_TYPE}" && name == "${DEFINITION_NAME}" && ` +
      `attributes.factory == "${safePart("factory", factory)}"`,
  );
  for (const record of latest) {
    const data = recordObject(record);
    const run = typeof data?.digest === "string"
      ? wanted.get(data.digest)
      : undefined;
    if (run === undefined || definitions.has(run.definition.digest)) continue;
    try {
      definitions.set(
        run.definition.digest,
        (await checkPinned(data, run)).definition,
      );
    } catch {
      // Not the copy it claims to be; the run is read by version below.
    }
  }
  for (const run of runs) {
    if (definitions.has(run.definition.digest)) continue;
    try {
      definitions.set(
        run.definition.digest,
        await pinnedByVersion(query, run),
      );
    } catch (e) {
      problems.push({
        key: run.key,
        error: e instanceof Error ? e.message : String(e),
      });
    }
  }
  return { definitions, problems };
}

/**
 * One run's pinned factory definition: the copy at the exact version the run
 * names, checked against its digest. The work-item page reads only this, not
 * the factory's every pin as the Board does.
 */
export async function pinnedByVersion(
  query: QueryData,
  run: RunRecord,
): Promise<FactoryDefinition> {
  return (await pinnedRecordByVersion(query, run)).definition;
}

/** One run's pinned copy in full: the definition, and where its included
 * texts came from. */
export async function pinnedRecordByVersion(
  query: QueryData,
  run: RunRecord,
): Promise<Pinned> {
  if (run.definition.version === undefined) {
    throw new Error("its pinned definition is missing");
  }
  const found = await query(
    `modelName == "${safePart("work item", run.key)}" && ` +
      `name == "${DEFINITION_NAME}" && version == ${run.definition.version}`,
  );
  const refusals: string[] = [];
  for (const record of found) {
    try {
      return await checkPinned(recordObject(record), run);
    } catch (e) {
      refusals.push(e instanceof Error ? e.message : String(e));
    }
  }
  throw new Error(
    refusals.length > 0
      ? `its pinned definition at version ${run.definition.version}: ${
        refusals.join("; ")
      }`
      : "its pinned definition is missing",
  );
}

/**
 * A work item's records, read-only, through the data query: what gate checks
 * read (the run and its product payloads). Writing throws.
 */
export function queryStore(query: QueryData, key: string): RunStore {
  const item = safePart("work item", key);
  const read = async (name: string, version?: number) => {
    const found = await query(
      `modelName == "${item}" && name == "${safePart("record", name)}"` +
        (version === undefined ? "" : ` && version == ${version}`),
    );
    // swamp's query gives latest versions only unless one is named; should
    // a datastore give more, the newest wins.
    const newest = [...found].sort((a, b) => versionOf(b) - versionOf(a));
    for (const record of newest) {
      const data = recordObject(record);
      if (data !== null) return data;
    }
    return null;
  };
  const readOnly = () => {
    throw new Error("this store only reads work items");
  };
  return {
    readRun: () => read(RUN_NAME),
    writeRun: readOnly,
    writePayload: readOnly,
    readPayload: (kind, name, version) =>
      read(payloadName(kind, name), version),
  };
}

// --- payloads read in a batch (swamp-club #4799) -------------------------------

/** One payload version a read needs: a work item's product at a version. */
export interface PayloadRef {
  key: string;
  kind: PayloadKind;
  name: string;
  version: number;
}

/** Payloads read in a batch, by work item, record name and version. */
export type PayloadCache = Map<string, unknown>;

function cacheId(key: string, record: string, version: number): string {
  return JSON.stringify([key, record, version]);
}

/** How many work items or exact versions one batched query names at most,
 * so no predicate grows with the factory. */
export const BATCH_SIZE = 100;

function chunks<T>(items: T[]): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += BATCH_SIZE) {
    out.push(items.slice(i, i + BATCH_SIZE));
  }
  return out;
}

/** The product versions a run's index names: what its gates and lets read. */
export function indexedRefs(run: RunRecord): PayloadRef[] {
  const refs: PayloadRef[] = [];
  for (const kind of ["artifact", "evidence"] as const) {
    const index = kind === "artifact"
      ? run.products.artifacts
      : run.products.evidence;
    for (const [name, ref] of Object.entries(index)) {
      refs.push({ key: run.key, kind, name, version: ref.version });
    }
  }
  return refs;
}

/**
 * Read many payload versions in a few queries, not one each: one query reads
 * the latest copy of every named record of the named work items (swamp's
 * query gives latest versions unless a predicate names a version), and one
 * more reads, by exact version, each ref whose latest copy is another. Each
 * query names at most BATCH_SIZE work items or versions. A ref whose names
 * are not path-safe is left out, so the single read refuses it as before; a
 * ref neither query finds is left out too, for the single read to settle.
 */
export async function prefetchPayloads(
  query: QueryData,
  refs: PayloadRef[],
): Promise<PayloadCache> {
  const cache: PayloadCache = new Map();
  const wanted = new Map<
    string,
    { key: string; record: string; version: number }
  >();
  for (const ref of refs) {
    const record = payloadName(ref.kind, ref.name);
    try {
      safePart("work item", ref.key);
      safePart("record", record);
    } catch {
      continue;
    }
    wanted.set(cacheId(ref.key, record, ref.version), {
      key: ref.key,
      record,
      version: ref.version,
    });
  }
  if (wanted.size === 0) return cache;
  const keep = (records: unknown[]) => {
    for (const record of records) {
      const key = modelNameOf(record);
      const name = record !== null && typeof record === "object"
        ? (record as { name?: unknown }).name
        : undefined;
      if (key === undefined || typeof name !== "string") continue;
      const id = cacheId(key, name, versionOf(record));
      if (!wanted.has(id) || cache.has(id)) continue;
      const data = recordObject(record);
      if (data !== null) cache.set(id, data);
    }
  };
  const quoted = (values: Iterable<string>) =>
    [...new Set(values)].sort().map((v) => `"${v}"`).join(", ");
  const byKey = new Map<string, Set<string>>();
  for (const w of wanted.values()) {
    const names = byKey.get(w.key) ?? new Set<string>();
    names.add(w.record);
    byKey.set(w.key, names);
  }
  for (const keys of chunks([...byKey.keys()].sort())) {
    const names = keys.flatMap((k) => [...(byKey.get(k) ?? [])]);
    keep(
      await query(
        `modelName in [${quoted(keys)}] && name in [${quoted(names)}]`,
      ),
    );
  }
  const missing = [...wanted.entries()]
    .filter(([id]) => !cache.has(id))
    .map(([, w]) => w);
  for (const part of chunks(missing)) {
    keep(
      await query(
        part.map((w) =>
          `(modelName == "${w.key}" && name == "${w.record}" && ` +
          `version == ${w.version})`
        ).join(" || "),
      ),
    );
  }
  return cache;
}

/**
 * prefetchPayloads, or an empty batch when its query fails: the single reads
 * then settle each payload, so one failed batch costs speed, never the
 * Board or the page (a failed single read is one card's problem).
 */
export function prefetchOrNone(
  query: QueryData,
  refs: PayloadRef[],
): Promise<PayloadCache> {
  return prefetchPayloads(query, refs).catch(() => new Map());
}

/**
 * A work item's records, read-only, answering payloads from a batch read
 * first. A payload the batch does not hold is read singly, as queryStore
 * reads it; every answer is kept, so the gate checks of each exit read
 * nothing more.
 */
export function cachedStore(
  query: QueryData,
  key: string,
  cache: PayloadCache,
): RunStore {
  const single = queryStore(query, key);
  const kept = new Map<string, Promise<unknown | null>>();
  return {
    ...single,
    readPayload: (kind, name, version) => {
      const id = cacheId(key, payloadName(kind, name), version);
      if (cache.has(id)) return Promise.resolve(cache.get(id));
      let read = kept.get(id);
      if (read === undefined) {
        read = single.readPayload(kind, name, version);
        kept.set(id, read);
      }
      return read;
    },
  };
}

// --- the board's cards -----------------------------------------------------------

/**
 * When the current stage entry began: the advance into this stage and
 * cycle, else the start or reset that began the era at its initial stage.
 * An advance is journaled under the stage it leaves, so it is found by `to`.
 */
export function enteredAt(run: RunRecord): string | null {
  const cycle = currentCycle(run);
  let eraStart: string | null = null;
  for (const e of run.journal) {
    if (e.era !== run.era) continue;
    eraStart ??= e.at;
  }
  for (let i = run.journal.length - 1; i >= 0; i--) {
    const e = run.journal[i];
    if (e.era !== run.era) continue;
    if (e.type === "advanced" && e.to === run.stage && e.toCycle === cycle) {
      return e.at;
    }
  }
  return cycle === 1 ? eraStart : null;
}

/**
 * Held only by a person, from the last `awaiting` event of the stage entry:
 * since the earliest of its exits became held (a cooldown lifts at
 * `readyAt`), counting only exits held by `now`.
 */
export function waitingOf(
  run: RunRecord,
  now: string,
): { since: string; exits: CardExit[] } | null {
  if (run.status !== "active") return null;
  const event = lastAwaitingEvent(run);
  if (event === undefined) return null;
  const held = event.exits.filter((x) => (x.readyAt ?? event.at) <= now);
  if (held.length === 0) return null;
  const since = held.map((x) => x.readyAt ?? event.at).sort()[0];
  return {
    since,
    exits: held.map((x) => ({
      transition: x.transition,
      to: x.to,
      manual: x.manual,
      gateIds: [...x.gateIds],
    })),
  };
}

/**
 * Whether working out a run's parks reads its products: it is active and an
 * exit with gates leads to a stage its cycle limit refuses, so parksOf
 * checks that exit's gates.
 */
export function needsGateReads(
  run: RunRecord,
  definition: FactoryDefinition,
): boolean {
  if (run.status !== "active") return false;
  const stage = findStage(definition, run.stage);
  if (stage === undefined) return false;
  return transitionsFrom(definition, stage).some((transition) => {
    const closed = closedLimits(run, definition, transition);
    return closed.length > 0 && (transition.gates ?? []).length > 0;
  });
}

/**
 * What only an override lets go on: a dispatch cap the stage entry is parked
 * at, and each exit whose gates all pass but whose cycle limit refuses entry
 * to the stage it leads to. Gates are checked only for an exit a cycle limit
 * closes, so most work items read nothing more. Without a store (`null`) the
 * cycle-limit parks are not worked out: only the dispatch cap, which reads
 * nothing, is given.
 */
export async function parksOf(
  run: RunRecord,
  definition: FactoryDefinition,
  store: RunStore | null,
  env: Env,
): Promise<Park[]> {
  if (run.status !== "active") return [];
  const parks: Park[] = [];
  const hold = currentPark(run, dispatchCap(run, definition));
  if (hold !== undefined) {
    parks.push({
      kind: "dispatch-cap",
      count: hold.count,
      limit: hold.limit,
      granted: hold.granted,
      // The interruption cap refused, not the dispatch cap: status's
      // parkedOn says the same.
      ...(hold.interruptions !== undefined
        ? { interruptions: { ...hold.interruptions } }
        : {}),
    });
  }
  const stage = findStage(definition, run.stage);
  if (stage === undefined || store === null) return parks;
  for (const transition of transitionsFrom(definition, stage)) {
    const closed = closedLimits(run, definition, transition);
    if (closed.length === 0) continue;
    const checks = await evaluateGates(run, definition, transition, store, env);
    if (!checks.every((c) => c.pass)) continue;
    for (const { on, limit } of closed) {
      parks.push({
        kind: "cycle-limit",
        transition: transition.name,
        to: transition.to,
        ...(on === "exit" ? { on } : {}),
        count: limit.count,
        limit: limit.limit,
        granted: limit.granted,
      });
    }
  }
  return parks;
}

/** The ticket the work item is linked to, as people know it. */
export function trackerRefOf(run: RunRecord): string | null {
  const kind = run.tracker.kind;
  return run.externalRefs[`${kind}.display`] || run.externalRefs[kind] ||
    null;
}

/**
 * A work item's card. Without its pinned definition (`definition` null),
 * the card still shows where the work is, and says why parks are unknown.
 * Without a store (`null`), its cycle-limit parks are left for a later read
 * and the card says so (`parksPending`).
 */
export async function boardCard(
  run: RunRecord,
  definition: FactoryDefinition | null,
  store: RunStore | null,
  env: Env,
): Promise<BoardCard> {
  const card: BoardCard = {
    key: run.key,
    title: run.title ?? null,
    trackerRef: trackerRefOf(run),
    status: run.status,
    stage: run.stage,
    cycle: currentCycle(run),
    enteredAt: enteredAt(run),
    waiting: waitingOf(run, env.now()),
    parked: [],
    pinnedDigest: run.definition.digest,
  };
  const held = run.status === "active" ? currentHold(run) : undefined;
  if (held !== undefined) {
    card.hold = { reason: held.reason, since: held.since, by: holdBy(held) };
  }
  if (definition === null) {
    card.problem = "its pinned definition could not be read, so whether it " +
      "is parked is unknown";
    return card;
  }
  // The digest of the pinned definition in the current form, as the page
  // digests the factory's file: a copy pinned at an older schemaVersion is
  // not stale when its upgrade is what the factory holds now.
  card.pinnedDigest = await digestOf(definition);
  if (store === null) card.parksPending = true;
  try {
    card.parked = await parksOf(run, definition, store, env);
  } catch (e) {
    card.problem = `whether it is parked could not be worked out: ${
      e instanceof Error ? e.message : String(e)
    }`;
  }
  return card;
}

/**
 * When the Board works out cycle-limit parks: in the answer (`now`), or left
 * for a later read (`later`), so a slow serve still shows the cards at once.
 */
export type ParksWhen = "now" | "later";

/**
 * The board for one factory, with the run each card was made from: what both
 * the Board and the waiting method read, so they cannot disagree. The
 * products the cycle-limit parks need are read in a batch for every work
 * item at once (prefetchPayloads), so the reads do not grow with the work
 * items: one query for the runs, one for their pinned definitions, and a few
 * for the products. With `later`, those products are not read and the cards
 * that need them say their parks are pending.
 */
async function readBoardRuns(
  query: QueryData,
  factory: string,
  env: Env,
  parks: ParksWhen = "now",
): Promise<{
  entries: Array<{ run: RunRecord; card: BoardCard }>;
  problems: WorkItemProblem[];
}> {
  const { runs, problems } = await readRuns(query, factory);
  const pinned = await pinnedDefinitions(query, factory, runs);
  const definitionOf = (run: RunRecord) =>
    pinned.definitions.get(run.definition.digest) ?? null;
  const reading = new Set<string>();
  const refs: PayloadRef[] = [];
  for (const run of runs) {
    const definition = definitionOf(run);
    if (definition === null || !needsGateReads(run, definition)) continue;
    reading.add(run.key);
    refs.push(...indexedRefs(run));
  }
  const cache = parks === "now" && refs.length > 0
    ? await prefetchOrNone(query, refs)
    : new Map();
  const entries: Array<{ run: RunRecord; card: BoardCard }> = [];
  for (const run of runs) {
    const card = await boardCard(
      run,
      definitionOf(run),
      parks === "later" && reading.has(run.key)
        ? null
        : cachedStore(query, run.key, cache),
      env,
    );
    entries.push({ run, card });
  }
  return { entries, problems: [...problems, ...pinned.problems] };
}

/** The board for one factory: a card per work item, and what could not be read. */
export async function readBoard(
  query: QueryData,
  factory: string,
  env: Env,
  options: { parks?: ParksWhen } = {},
): Promise<{ cards: BoardCard[]; problems: WorkItemProblem[] }> {
  const { entries, problems } = await readBoardRuns(
    query,
    factory,
    env,
    options.parks,
  );
  return { cards: entries.map((e) => e.card), problems };
}

// --- what is waiting on a person -------------------------------------------------

/** A work item a person must act on: its card's own fields. */
export interface WaitingItem {
  key: string;
  title: string | null;
  trackerRef: string | null;
  stage: string;
  cycle: number;
  /** Held only by a person: since when, and on which exits. */
  waiting: { since: string; exits: CardExit[] } | null;
  /** Parked until a person grants an override. */
  parked: Park[];
  /** A person's hold: listed only when the read includes held work items. */
  hold?: CardHold;
}

/** Every work item of a factory a person must act on, as of `asOf`. */
export interface WaitingList {
  factory: string;
  /** When this was read. */
  asOf: string;
  /**
   * The earliest time a cooldown lifts on an exit only a person will then
   * hold: the answer can change then with nothing written, so a copy of it
   * is not current past it. Null when no such lift is ahead.
   */
  recheckBy: string | null;
  items: WaitingItem[];
  /** Work items left out because a person holds them (swamp-club #5564):
   * held work is settled until it is released, so it is not listed unless
   * the read asks for it; 0 when it does. */
  heldHidden: number;
  /** What could not be read or worked out: such a work item may be waiting
   * too, so it is named here whether or not it is listed. */
  problems: WorkItemProblem[];
}

/**
 * The cooldown lift still ahead of `now` on the stage entry's held exits:
 * the readyAt waitingOf compares with the time, so the list changes then.
 */
function nextLift(run: RunRecord, now: string): string | null {
  if (run.status !== "active") return null;
  const event = lastAwaitingEvent(run);
  const ahead = (event?.exits ?? []).flatMap((x) =>
    x.readyAt !== undefined && x.readyAt > now ? [x.readyAt] : []
  );
  return ahead.sort()[0] ?? null;
}

/**
 * What is waiting on a person on one factory: the Board's cards it marks
 * waiting on a person or parked, read the way the Board reads them. Reads
 * only; one query for the run records, one for their pinned definitions, and
 * a batch of payload reads only when some exit a cycle limit closes. Its parks
 * are always worked out: a script gets the full answer.
 */
export async function readWaiting(
  query: QueryData,
  factory: string,
  env: Env,
  options: {
    /** List work items a person holds too (by default they are counted in
     * heldHidden and left out). */
    includeHeld?: boolean;
  } = {},
): Promise<WaitingList> {
  const asOf = env.now();
  // One moment for the whole read: every card's waitingOf and recheckBy
  // compare with asOf, so the record is a copy of that moment.
  const { entries, problems } = await readBoardRuns(query, factory, {
    ...env,
    now: () => asOf,
  });
  const items: WaitingItem[] = [];
  const cardProblems: WorkItemProblem[] = [];
  let recheckBy: string | null = null;
  let heldHidden = 0;
  for (const { run, card } of entries) {
    // A work item already named (its pin could not be read) is named once.
    if (
      card.problem !== undefined && !problems.some((p) => p.key === card.key)
    ) {
      cardProblems.push({ key: card.key, error: card.problem });
    }
    const lift = nextLift(run, asOf);
    if (lift !== null && (recheckBy === null || lift < recheckBy)) {
      recheckBy = lift;
    }
    if (card.waiting === null && card.parked.length === 0) continue;
    if (card.hold !== undefined && options.includeHeld !== true) {
      heldHidden++;
      continue;
    }
    items.push({
      key: card.key,
      title: card.title,
      trackerRef: card.trackerRef,
      stage: card.stage,
      cycle: card.cycle,
      waiting: card.waiting,
      parked: card.parked,
      ...(card.hold !== undefined ? { hold: card.hold } : {}),
    });
  }
  return {
    factory,
    asOf,
    recheckBy,
    items,
    heldHidden,
    problems: [...problems, ...cardProblems],
  };
}
