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

import { z } from "npm:zod@4.6.7";
import { digestOf } from "./canonical.ts";
import { type FactoryDefinition, findStage } from "./definition_schema.ts";
import type { Actor, JournalEvent, ProductKind } from "./journal.ts";
import {
  checkExpected,
  checkProduct,
  type Env,
  type Expected,
  type OpResult,
} from "./run_ops.ts";
import { currentCycle, type ProductRef, type RunRecord } from "./run_record.ts";
import { payloadName, update } from "./run_store.ts";
import {
  BATCH_SIZE,
  pinnedDefinitions,
  type QueryData,
  readRuns,
  runPredicate,
} from "./work_item_reads.ts";
import {
  actorOf,
  logWrite,
  type MethodContextLike,
  type MethodOutput,
  noPersonLine,
  openWorkItem,
  optionalExpected,
  type OutputDetail,
  recordObject,
  safePart,
  shellQuote,
} from "./work_item_ops.ts";

// ---------------------------------------------------------------------------
// Lost product references (swamp-club #5548).
//
// The run record indexes each product's payload version; a payload version it
// does not reference is ignored (run_store.ts). Before swamp-club #5519, a v2
// datastore could let another clone reuse a run record version number, so a
// committed run record version could be replaced by one that never saw a
// product write: the payload version stays, the reference is gone, and gates
// say the product has not been recorded. The journal entry of the lost commit
// is gone with it.
//
// This module finds, for one work item, the payload records whose latest
// version nothing in the run references (its products index, any recorded or
// repaired journal event in any era, any approval's products), the indexed
// refs whose payload version cannot be read, and the indexed refs whose stored
// payload digest is not the one indexed. Only the first kind is repaired: a
// repair writes one new run record version re-referencing each payload that
// fits, with a repaired journal event per product. The other two are reported.
//
// A payload fits when swamp's createdAt for it falls in the current era, the
// stage entry current then (by the journal) declares the product, and the
// payload passes that stage's schema. Nothing else about the lost commit is
// known, so the ref takes the stored payload's own digest, and a review takes
// its subject only when the subject's ref predates the review.
// ---------------------------------------------------------------------------

/** One payload version as the check read it. */
export interface PayloadRow {
  version: number;
  /** When swamp stored it, or null when the query gave no time. */
  createdAt: string | null;
  /** Its data, or null when it could not be read as an object. */
  payload: Record<string, unknown> | null;
}

/** One work item's payload versions: the latest of each record, by record
 * name, and exact versions an indexed ref names, by `record@version`. */
export interface ItemPayloads {
  latest: Map<string, PayloadRow>;
  exact: Map<string, PayloadRow>;
}

const RepairRefSchema = z.object({
  version: z.number(),
  digest: z.string(),
  stage: z.string(),
  cycle: z.number(),
  at: z.string(),
  subject: z.object({
    name: z.string(),
    version: z.number(),
    digest: z.string(),
  }).optional(),
});

export const DivergenceSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("unreferenced"),
    kind: z.enum(["artifact", "evidence"]),
    name: z.string(),
    version: z.number(),
    writtenAt: z.string().nullable(),
    /** The version the run indexes for the product now, or null. */
    indexedVersion: z.number().nullable(),
    /** The ref a repair writes, or why it does not. */
    repair: z.union([
      z.object({ ok: z.literal(true), ref: RepairRefSchema }),
      z.object({ ok: z.literal(false), reason: z.string() }),
    ]),
  }),
  z.object({
    type: z.literal("missing"),
    kind: z.enum(["artifact", "evidence"]),
    name: z.string(),
    version: z.number(),
  }),
  z.object({
    type: z.literal("changed"),
    kind: z.enum(["artifact", "evidence"]),
    name: z.string(),
    version: z.number(),
    indexedDigest: z.string(),
    storedDigest: z.string(),
  }),
]);

export type Divergence = z.infer<typeof DivergenceSchema>;
type Unreferenced = Extract<Divergence, { type: "unreferenced" }>;

const PLURAL = { artifact: "artifacts", evidence: "evidence" } as const;

/** The product records a run may hold payloads in: every product the pinned
 * definition declares, and every one the run indexes. */
export function productRecords(
  run: RunRecord,
  definition: FactoryDefinition,
): { kind: ProductKind; name: string }[] {
  const seen = new Set<string>();
  const out: { kind: ProductKind; name: string }[] = [];
  const add = (kind: ProductKind, name: string) => {
    const id = payloadName(kind, name);
    if (seen.has(id)) return;
    seen.add(id);
    out.push({ kind, name });
  };
  for (const stage of definition.stages) {
    for (const a of stage.artifacts ?? []) add("artifact", a.name);
    for (const e of stage.evidence ?? []) add("evidence", e.name);
    if (stage.work?.resultEvidence !== undefined) {
      add("evidence", stage.work.resultEvidence);
    }
  }
  for (const name of Object.keys(run.products.artifacts)) {
    add("artifact", name);
  }
  for (const name of Object.keys(run.products.evidence)) {
    add("evidence", name);
  }
  return out;
}

/** Every product version the run references anywhere, as kind:name:version. */
function referenced(run: RunRecord): Set<string> {
  const ids = new Set<string>();
  const id = (kind: ProductKind, name: string, version: number) =>
    `${kind}:${name}:${version}`;
  for (const kind of ["artifact", "evidence"] as const) {
    for (const [name, ref] of Object.entries(run.products[PLURAL[kind]])) {
      ids.add(id(kind, name, ref.version));
    }
    for (const approval of run.approvals) {
      for (
        const [name, ref] of Object.entries(approval.products[PLURAL[kind]])
      ) {
        ids.add(id(kind, name, ref.version));
      }
    }
  }
  for (const e of run.journal) {
    if (e.type === "recorded" || e.type === "repaired") {
      ids.add(id(e.kind, e.name, e.version));
    }
  }
  return ids;
}

/** The stage entries of the run's current era, in journal order: where the
 * era began, and each advance. */
function eraEntries(
  run: RunRecord,
): { stage: string; cycle: number; at: string }[] {
  const entries: { stage: string; cycle: number; at: string }[] = [];
  for (const e of run.journal) {
    if (e.era !== run.era) continue;
    if (e.type === "started" || e.type === "reset") {
      entries.push({ stage: e.stage, cycle: e.cycle, at: e.at });
    } else if (e.type === "advanced") {
      entries.push({ stage: e.to, cycle: e.toCycle, at: e.at });
    }
  }
  return entries;
}

/** The ref a repair would write for an unreferenced payload, judged on
 * `run`, or why it would not. */
async function repairVerdict(
  run: RunRecord,
  definition: FactoryDefinition,
  kind: ProductKind,
  name: string,
  row: PayloadRow,
): Promise<{ ok: true; ref: ProductRef } | { ok: false; reason: string }> {
  const refuse = (reason: string) => ({ ok: false as const, reason });
  if (run.status !== "active") {
    return refuse(
      `the work item finished at stage '${run.stage}'; a repair only ` +
        "restores an active work item's products",
    );
  }
  if (row.payload === null) return refuse("its payload could not be read");
  if (row.createdAt === null) {
    return refuse(
      "swamp gave no time for it, so the stage it was written in is unknown",
    );
  }
  const written = row.createdAt;
  const entries = eraEntries(run);
  if (entries.length === 0) {
    return refuse("the journal does not say where the current era began");
  }
  if (written < entries[0].at) {
    return refuse(
      `written ${written}, before the current era began (${
        entries[0].at
      }); a repair only restores the current era's products`,
    );
  }
  const entry = entries.filter((e) => e.at <= written).at(-1) ?? entries[0];
  const where =
    `written ${written} in stage '${entry.stage}' cycle ${entry.cycle}`;
  if (findStage(definition, entry.stage) === undefined) {
    return refuse(`${where}, which the pinned definition does not declare`);
  }
  const check = checkProduct(
    { ...run, stage: entry.stage },
    definition,
    kind,
    name,
    row.payload,
  );
  if (!check.declared) return refuse(`${where}: ${check.reason}`);
  if (check.errors !== null) {
    return refuse(
      `${where}, but it does not match the ${kind}'s schema: ${
        check.errors.join("; ")
      }`,
    );
  }
  const current = run.products[PLURAL[kind]][name];
  if (current !== undefined && current.at > written) {
    return refuse(
      `${where}, before version ${current.version} that the run indexes ` +
        `(recorded ${current.at})`,
    );
  }
  const reviews = kind === "artifact"
    ? definition.stages.flatMap((s) => s.artifacts ?? [])
      .find((a) => a.name === name)?.reviews
    : undefined;
  const subject = reviews === undefined
    ? undefined
    : run.products.artifacts[reviews];
  return {
    ok: true,
    ref: {
      version: row.version,
      digest: await digestOf(row.payload),
      stage: entry.stage,
      cycle: entry.cycle,
      at: written,
      ...(reviews !== undefined && subject !== undefined &&
          subject.at <= written
        ? {
          subject: {
            name: reviews,
            version: subject.version,
            digest: subject.digest,
          },
        }
        : {}),
    },
  };
}

/** The run with `ref` indexed as the product's latest, and a rejection
 * older than it cleared. No journal event: applyRepairs adds those. */
function withRef(
  run: RunRecord,
  kind: ProductKind,
  name: string,
  ref: ProductRef,
): RunRecord {
  const plural = PLURAL[kind];
  const validations = { ...run.validations[plural] };
  const rejected = validations[name];
  if (rejected !== undefined && rejected.at <= ref.at) delete validations[name];
  return {
    ...run,
    products: {
      ...run.products,
      [plural]: { ...run.products[plural], [name]: ref },
    },
    validations: { ...run.validations, [plural]: validations },
  };
}

/** Reviews last, so a review judged after its subject's repair can take it
 * as its subject. */
function reviewsLast(
  definition: FactoryDefinition,
): (a: Unreferenced, b: Unreferenced) => number {
  const reviews = new Set(
    definition.stages.flatMap((s) => s.artifacts ?? [])
      .filter((a) => a.reviews !== undefined).map((a) => a.name),
  );
  const rank = (d: Unreferenced) =>
    d.kind === "artifact" && reviews.has(d.name) ? 1 : 0;
  return (a, b) => rank(a) - rank(b);
}

/**
 * Every divergence between one work item's run and its payloads. Each
 * unreferenced payload's verdict is judged on the run as earlier repairs in
 * the list would leave it, so the list is what a repair of all of them does.
 */
export async function divergencesOf(
  run: RunRecord,
  definition: FactoryDefinition,
  payloads: ItemPayloads,
): Promise<Divergence[]> {
  const refs = referenced(run);
  const unreferenced: Unreferenced[] = [];
  const reported: Divergence[] = [];
  for (const { kind, name } of productRecords(run, definition)) {
    const record = payloadName(kind, name);
    const indexed = run.products[PLURAL[kind]][name];
    const latest = payloads.latest.get(record);
    if (
      latest !== undefined && !refs.has(`${kind}:${name}:${latest.version}`) &&
      latest.version > (indexed?.version ?? 0)
    ) {
      unreferenced.push({
        type: "unreferenced",
        kind,
        name,
        version: latest.version,
        writtenAt: latest.createdAt,
        indexedVersion: indexed?.version ?? null,
        repair: { ok: false, reason: "not judged" },
      });
    }
    if (indexed === undefined) continue;
    const row = latest?.version === indexed.version
      ? latest
      : payloads.exact.get(`${record}@${indexed.version}`);
    if (row === undefined) {
      reported.push({ type: "missing", kind, name, version: indexed.version });
      continue;
    }
    if (row.payload === null) continue;
    const stored = await digestOf(row.payload);
    if (stored !== indexed.digest) {
      reported.push({
        type: "changed",
        kind,
        name,
        version: indexed.version,
        indexedDigest: indexed.digest,
        storedDigest: stored,
      });
    }
  }
  let planned = run;
  for (const d of unreferenced.sort(reviewsLast(definition))) {
    const row = payloads.latest.get(payloadName(d.kind, d.name));
    if (row === undefined) continue;
    d.repair = await repairVerdict(planned, definition, d.kind, d.name, row);
    if (d.repair.ok) planned = withRef(planned, d.kind, d.name, d.repair.ref);
  }
  return [...unreferenced, ...reported];
}

/** Which unreferenced payloads a repair takes: all, or one product. */
export interface RepairSelection {
  kind?: ProductKind;
  name?: string;
  version?: number;
}

function selected(d: Divergence, selection: RepairSelection): boolean {
  return (selection.kind === undefined || d.kind === selection.kind) &&
    (selection.name === undefined || d.name === selection.name) &&
    (selection.version === undefined || d.version === selection.version);
}

/**
 * Re-reference every selected unreferenced payload that fits, judged on
 * `run` as it is now: one new run, with a repaired journal event per
 * product. The value lists what was repaired; empty means nothing changed.
 */
export async function applyRepairs(
  run: RunRecord,
  definition: FactoryDefinition,
  payloads: ItemPayloads,
  selection: RepairSelection,
  expected: Expected | undefined,
  actor: Actor,
  env: Env,
): Promise<OpResult<Unreferenced[]>> {
  if (expected !== undefined) {
    const stale = checkExpected(run, expected);
    if (stale !== null) return { ok: false, reason: stale };
  }
  if (run.status !== "active") {
    return {
      ok: false,
      reason: `the work item finished at stage '${run.stage}'; a repair ` +
        "only restores an active work item's products",
    };
  }
  const repairs = (await divergencesOf(run, definition, payloads))
    .filter((d): d is Unreferenced =>
      d.type === "unreferenced" && d.repair.ok && selected(d, selection)
    );
  let next = run;
  const events: JournalEvent[] = [];
  for (const d of repairs) {
    if (!d.repair.ok) continue;
    const ref = d.repair.ref;
    next = withRef(next, d.kind, d.name, ref);
    events.push({
      type: "repaired",
      kind: d.kind,
      name: d.name,
      version: ref.version,
      digest: ref.digest,
      writtenAt: ref.at,
      at: env.now(),
      era: run.era,
      stage: run.stage,
      cycle: currentCycle(run),
      actor,
    });
  }
  if (events.length === 0) return { ok: true, run, value: [] };
  return {
    ok: true,
    run: { ...next, journal: [...run.journal, ...events] },
    value: repairs,
  };
}

// --- reading payload rows ------------------------------------------------------

/** One work item to read payloads for. */
export interface PayloadTarget {
  run: RunRecord;
  definition: FactoryDefinition;
  /** The run record's modelId: rows of another instance with the same model
   * name (one deleted and made again) are left out. Unknown: none are. */
  modelId?: string;
}

function rowField(record: unknown, field: string): unknown {
  return record !== null && typeof record === "object"
    ? (record as Record<string, unknown>)[field]
    : undefined;
}

function rowOf(record: unknown): PayloadRow {
  const createdAt = rowField(record, "createdAt");
  const version = rowField(record, "version");
  return {
    version: typeof version === "number" ? version : 0,
    createdAt: typeof createdAt === "string" && createdAt !== ""
      ? createdAt
      : null,
    payload: recordObject(record),
  };
}

function chunks<T>(items: T[]): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += BATCH_SIZE) {
    out.push(items.slice(i, i + BATCH_SIZE));
  }
  return out;
}

const quoted = (values: Iterable<string>) =>
  [...new Set(values)].sort().map((v) => `"${v}"`).join(", ");

/**
 * Read the payload rows divergencesOf needs for each target, in a few
 * queries: the latest version of every product record of up to BATCH_SIZE
 * work items at a time (swamp's query gives latest versions unless a
 * predicate names one), then each indexed ref whose latest version is
 * another, by exact version. A record name that is not path-safe is left
 * out, never put in a predicate.
 */
export async function readPayloads(
  query: QueryData,
  targets: PayloadTarget[],
): Promise<Map<string, ItemPayloads>> {
  const out = new Map<string, ItemPayloads>();
  const names = new Map<string, Set<string>>();
  const owner = new Map<string, string | undefined>();
  for (const t of targets) {
    const key = t.run.key;
    try {
      safePart("work item", key);
    } catch {
      continue;
    }
    const records = new Set<string>();
    for (const { kind, name } of productRecords(t.run, t.definition)) {
      try {
        records.add(safePart("record", payloadName(kind, name)));
      } catch {
        // Not path-safe: no record can have this name.
      }
    }
    names.set(key, records);
    owner.set(key, t.modelId);
    out.set(key, { latest: new Map(), exact: new Map() });
  }
  const ours = (record: unknown): string | undefined => {
    const key = rowField(record, "modelName");
    if (typeof key !== "string" || !out.has(key)) return undefined;
    const want = owner.get(key);
    const id = rowField(record, "modelId");
    if (
      want !== undefined && want !== "" && typeof id === "string" &&
      id !== "" && id !== want
    ) {
      return undefined;
    }
    return key;
  };
  for (const keys of chunks([...out.keys()].sort())) {
    const all = keys.flatMap((k) => [...(names.get(k) ?? [])]);
    if (all.length === 0) continue;
    for (
      const record of await query(
        `modelName in [${quoted(keys)}] && name in [${quoted(all)}]`,
      )
    ) {
      const key = ours(record);
      const name = rowField(record, "name");
      if (key === undefined || typeof name !== "string") continue;
      if (!names.get(key)?.has(name)) continue;
      const row = rowOf(record);
      const latest = out.get(key)!.latest;
      // swamp gives only the latest; a store that gives history keeps the
      // highest.
      if ((latest.get(name)?.version ?? 0) < row.version) latest.set(name, row);
    }
  }
  const wanted: { key: string; record: string; version: number }[] = [];
  for (const t of targets) {
    const item = out.get(t.run.key);
    if (item === undefined) continue;
    for (const kind of ["artifact", "evidence"] as const) {
      for (const [name, ref] of Object.entries(t.run.products[PLURAL[kind]])) {
        const record = payloadName(kind, name);
        if (!names.get(t.run.key)?.has(record)) continue;
        if (item.latest.get(record)?.version === ref.version) continue;
        wanted.push({ key: t.run.key, record, version: ref.version });
      }
    }
  }
  for (const part of chunks(wanted)) {
    for (
      const record of await query(
        part.map((w) =>
          `(modelName == "${w.key}" && name == "${w.record}" && ` +
          `version == ${w.version})`
        ).join(" || "),
      )
    ) {
      const key = ours(record);
      const name = rowField(record, "name");
      if (key === undefined || typeof name !== "string") continue;
      const row = rowOf(record);
      out.get(key)!.exact.set(`${name}@${row.version}`, row);
    }
  }
  return out;
}

/** The modelId of one work item's run record, as the query gives it: of
 * the rows whose own key is `run.key`, the one whose journal ends where the
 * run's does. Undefined when none says. */
async function runModelId(
  query: QueryData,
  run: RunRecord,
): Promise<string | undefined> {
  const last = run.journal.at(-1)?.at;
  for (const record of await query(runPredicate(run.key))) {
    const data = recordObject(record);
    if (data?.key !== run.key) continue;
    const journal = Array.isArray(data.journal) ? data.journal : [];
    const at = rowField(journal.at(-1), "at");
    const id = rowField(record, "modelId");
    if (at === last && typeof id === "string" && id !== "") return id;
  }
  return undefined;
}

// --- what a reader says ----------------------------------------------------------

/** One line per divergence. */
export function divergenceLines(divergences: Divergence[]): string[] {
  return divergences.map((d) => {
    const what = `${d.kind} '${d.name}' version ${d.version}`;
    switch (d.type) {
      case "unreferenced":
        return d.repair.ok
          ? `${what} is referenced by nothing in the run: repairable, as ` +
            `recorded in stage '${d.repair.ref.stage}' cycle ${d.repair.ref.cycle} ` +
            `at ${d.repair.ref.at}` +
            (d.indexedVersion === null
              ? ""
              : ` (the run indexes version ${d.indexedVersion})`)
          : `${what} is referenced by nothing in the run: not repairable: ` +
            d.repair.reason;
      case "missing":
        return `${what} is indexed by the run, but no such payload version ` +
          "can be read";
      case "changed":
        return `${what} is indexed with digest ${
          d.indexedDigest.slice(0, 12)
        }, but its stored payload has digest ${d.storedDigest.slice(0, 12)}`;
    }
  });
}

// --- repair_products (the work-item method) ---------------------------------------

/** A method context with swamp's data query. */
export interface QueryContext extends MethodContextLike {
  queryData?: QueryData;
}

function queryOf(ctx: QueryContext, method: string): QueryData {
  if (typeof ctx.queryData !== "function") {
    throw new Error(
      `this swamp gives methods no data query (queryData), so ${method} ` +
        "cannot read payload versions; upgrade swamp",
    );
  }
  return ctx.queryData.bind(ctx);
}

/**
 * The repair_products method. Without apply, a dry run: what it finds and
 * what it would do, writing nothing. With apply, every repairable lost
 * reference the selection names is re-referenced in one commit; nothing to
 * repair writes nothing.
 */
export async function repairProductsMethod(
  ctx: QueryContext,
  args: {
    apply?: boolean;
    kind?: ProductKind;
    name?: string;
    version?: number;
    expectedStage?: string;
    expectedCycle?: number;
    expectedEra?: string;
    onBehalfOf?: string;
    detail?: OutputDetail;
  },
  env: Env,
): Promise<MethodOutput> {
  if (args.version !== undefined && args.name === undefined) {
    throw new Error("version names a version of one product: give name too");
  }
  const expected = optionalExpected(args);
  const query = queryOf(ctx, "repair_products");
  const { store, handles, run, pinned } = await openWorkItem(ctx, env);
  const target = async (current: RunRecord) =>
    (await readPayloads(query, [{
      run: current,
      definition: pinned.definition,
      modelId: await runModelId(query, current),
    }])).get(current.key) ?? { latest: new Map(), exact: new Map() };
  const selection: RepairSelection = {
    kind: args.kind,
    name: args.name,
    version: args.version,
  };
  const found = (await divergencesOf(run, pinned.definition, await target(run)))
    .filter((d) => d.type !== "unreferenced" || selected(d, selection));
  const lines = divergenceLines(found);
  const repairable = found.some((d) =>
    d.type === "unreferenced" && d.repair.ok
  );
  if (args.apply !== true || !repairable) {
    const head = found.length === 0
      ? "no lost product references: nothing to repair; nothing written"
      : args.apply === true
      ? "nothing repairable; nothing written"
      : repairable
      ? "dry run, nothing written; repair with apply=true:"
      : "dry run, nothing written; nothing repairable:";
    ctx.logger.info("{summary}", {
      summary: [head, ...lines].join("\n"),
      divergences: found,
    });
    return { dataHandles: handles };
  }
  const actor = actorOf(ctx, args.onBehalfOf);
  const result = await update(
    store,
    async (current) =>
      applyRepairs(
        current,
        pinned.definition,
        await target(current),
        selection,
        expected,
        actor,
        env,
      ),
  );
  if (!result.ok) throw new Error(result.reason);
  const repaired = result.value;
  await logWrite(
    ctx,
    (repaired.length === 0
      ? "nothing repairable; nothing written"
      : repaired.map((d) =>
        `repaired: re-referenced ${d.kind} '${d.name}' version ${d.version}`
      ).join("\n")) +
      (repaired.length === 0
        ? ""
        : noPersonLine(ctx, args.onBehalfOf, "repair")),
    { repaired, divergences: found },
    { store, run: result.run, pinned },
    env,
    args.detail,
  );
  return { dataHandles: handles };
}

// --- check_products (the factory read) ----------------------------------------------

/** The factory's resource the check_products method writes. */
export const PRODUCT_CHECK_SPEC = "product-check";
/** The one record it writes, a version per call. */
export const PRODUCT_CHECK_NAME = "product-check";

export const ProductCheckSchema = z.object({
  factory: z.string(),
  asOf: z.string(),
  /** How many active work items were checked. */
  checked: z.number(),
  /** Each work item with a divergence. */
  items: z.array(z.object({
    key: z.string(),
    title: z.string().nullable(),
    stage: z.string(),
    cycle: z.number(),
    era: z.string(),
    divergences: z.array(DivergenceSchema),
    /** How many of its divergences repair_products would repair. */
    repairable: z.number(),
  })),
  problems: z.array(z.object({ key: z.string(), error: z.string() })),
});

export type ProductCheck = z.infer<typeof ProductCheckSchema>;

/** What check_products logs. */
export function productCheckLines(check: ProductCheck): string[] {
  const lines = [
    check.items.length === 0
      ? `${check.checked} active work item(s) checked: no lost product ` +
        "references"
      : `${check.checked} active work item(s) checked; ${check.items.length} ` +
        "diverge from their payloads:",
  ];
  for (const item of check.items) {
    lines.push(
      `${item.key}${item.title === null ? "" : ` (${item.title})`}, at ` +
        `stage '${item.stage}' cycle ${item.cycle}:`,
    );
    lines.push(...divergenceLines(item.divergences).map((l) => `  ${l}`));
    if (item.repairable > 0) {
      lines.push(
        "  repair: swamp behavior run @swamp/stagecraft/work-item " +
          `repair_products ${shellQuote(item.key)}, then again with ` +
          "--input apply=true",
      );
    }
  }
  for (const problem of check.problems) {
    lines.push(`could not check ${problem.key}: ${problem.error}`);
  }
  return lines;
}

/**
 * The check_products method: every active work item of the factory, read
 * through swamp's data query, its divergences written as the factory's
 * product-check record and logged. Writes nothing else.
 */
export async function checkProductsMethod(
  ctx: QueryContext,
  env: Env,
): Promise<MethodOutput> {
  const factory = ctx.definition?.name;
  if (factory === undefined || factory === "") {
    throw new Error("this method context has no definition name");
  }
  const query = queryOf(ctx, "check_products");
  if (ctx.writeResource === undefined) {
    throw new Error(
      "this method context has no writeResource, so check_products cannot " +
        "write its record",
    );
  }
  const { runs, problems, modelIds } = await readRuns(query, factory);
  const active = runs.filter((r) => r.status === "active");
  const pinned = await pinnedDefinitions(query, factory, active);
  const targets: PayloadTarget[] = [];
  for (const run of active) {
    const definition = pinned.definitions.get(run.definition.digest);
    if (definition === undefined) continue;
    targets.push({ run, definition, modelId: modelIds.get(run.key) });
  }
  const payloads = await readPayloads(query, targets);
  const items: ProductCheck["items"] = [];
  for (const t of targets) {
    const divergences = await divergencesOf(
      t.run,
      t.definition,
      payloads.get(t.run.key) ?? { latest: new Map(), exact: new Map() },
    );
    if (divergences.length === 0) continue;
    items.push({
      key: t.run.key,
      title: t.run.title ?? null,
      stage: t.run.stage,
      cycle: currentCycle(t.run),
      era: t.run.era,
      divergences,
      repairable: divergences.filter((d) =>
        d.type === "unreferenced" && d.repair.ok
      ).length,
    });
  }
  const check: ProductCheck = {
    factory,
    asOf: env.now(),
    checked: active.length,
    items,
    problems: [...problems, ...pinned.problems],
  };
  const handle = await ctx.writeResource(
    PRODUCT_CHECK_SPEC,
    PRODUCT_CHECK_NAME,
    { ...check },
  );
  ctx.logger.info("{summary}", {
    summary: productCheckLines(check).join("\n"),
    productCheck: check,
  });
  return { dataHandles: [handle] };
}
