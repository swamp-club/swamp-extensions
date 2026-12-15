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

import { noteAwaiting } from "./awaiting.ts";
import { digestOf, jsonSafe } from "./canonical.ts";
import type { Actor, ProductKind } from "./journal.ts";
import { type FactoryDefinition, findStage } from "./definition_schema.ts";
import {
  acceptProduct,
  checkExpected,
  checkpointRefusal,
  checkProduct,
  closeIfRecorded,
  type Env,
  type Expected,
  type OpResult,
  recordCheckpoint,
  recordUsage,
  rejectProduct,
  start,
  type StartInput,
} from "./run_ops.ts";
import { parseRun, type RunRecord } from "./run_record.ts";
import type { UsageReport } from "./dispatch_usage.ts";

// ---------------------------------------------------------------------------
// Storage and the commit protocol.
//
// A work item is one model instance. Inside it, the run record lives under
// the fixed name `run`, and each product's payloads under `artifact-<name>`
// or `evidence-<name>`, where <name> is a name the factory definition declares.
// No record name carries the work item's identity; the instance is the
// identity.
//
// Every change commits by writing the run record last. Payloads are written
// first, so a crash in between leaves a payload version that nothing
// references, which is ignored, never a half-applied change. This needs no
// rollbackOnFailure, which swamp only offers per method and refuses under
// remote placement.
// ---------------------------------------------------------------------------

/** Resource spec names the work-item model type (GW-6) must declare. */
export const RUN_SPEC = "run";
export const ARTIFACT_SPEC = "artifact";
export const EVIDENCE_SPEC = "evidence";
export const CHECKPOINT_SPEC = "checkpoint";
/** The onEnter call run_on_enter prepare=true writes for the run-on-enter
 * workflow to run at top level (swamp-club #5095). Spec and record share the
 * name. */
export const ON_ENTER_CALL_SPEC = "on-enter-call";

/** The work item's next step as data, which the next method writes when it
 * changed (swamp-club #5402). Spec and record share the name. */
export const NEXT_SPEC = "next";

/** A driver's own copy of the next record, next-<driverId>, which the next
 * method writes when called with a driverId (swamp-club #5746): drive and
 * drive-call read only their own, so a next someone else runs between their
 * steps cannot change what they act on. Its own spec: a second record under
 * the next spec makes data.latest(item, "next") ambiguous in swamp. */
export const DRIVER_NEXT_SPEC = "driver-next";

/** The record name of a driver's own next record. */
export function driverNextName(driverId: string): string {
  return `next-${driverId}`;
}

/** The rule a driverId breaks for the next method, or undefined: the one
 * swamp applies to a data name, since the driver's record is named
 * next-<driverId>. A workflow builds that name in CEL and cannot encode it,
 * so an id swamp would refuse as a name is refused here, up front. */
export function driverIdViolation(driverId: string): string | undefined {
  if (
    driverId.includes("..") || driverId.includes("/") ||
    driverId.includes("\\") || driverId.includes("\0")
  ) {
    return `driverId "${driverId}" must not contain '..', '/', '\\' or a ` +
      "null byte: the driver's next record is named next-<driverId>, and " +
      "swamp refuses those in a data name";
  }
  return undefined;
}

/** What a payload record holds: a product, or a dispatch's checkpoint
 * (named d<dispatchId>, see checkpointName). */
export type PayloadKind = ProductKind | "checkpoint";

/** The fixed name of the run record inside a work item's instance. */
export const RUN_NAME = "run";

/** The record name holding a product's payload versions. */
export function payloadName(kind: PayloadKind, name: string): string {
  return `${kind}-${name}`;
}

/** The payload name of a dispatch's checkpoints: one record per dispatch,
 * a new version per write. */
export function checkpointName(dispatchId: number): string {
  return `d${dispatchId}`;
}

/** What the runtime needs from storage. */
export interface RunStore {
  readRun(): Promise<unknown | null>;
  /** Commit a run record; returns the record as committed. */
  writeRun(run: RunRecord): Promise<RunRecord>;
  /** Write a new payload version; returns its version number. */
  writePayload(
    kind: PayloadKind,
    name: string,
    payload: Record<string, unknown>,
  ): Promise<number>;
  readPayload(
    kind: PayloadKind,
    name: string,
    version: number,
  ): Promise<unknown | null>;
}

/** The subset of swamp's method context the store uses. */
export interface ResourceContext {
  writeResource?(
    specName: string,
    name: string,
    data: Record<string, unknown>,
  ): Promise<{ version: number }>;
  readResource?(
    name: string,
    version?: number,
  ): Promise<Record<string, unknown> | null>;
}

/**
 * A RunStore over a swamp method context's writeResource/readResource. Every
 * handle swamp returns is pushed onto `handles`, so a method can report what
 * it wrote.
 */
export function contextStore(
  context: ResourceContext,
  handles: unknown[] = [],
): RunStore {
  if (
    context.writeResource === undefined || context.readResource === undefined
  ) {
    throw new Error(
      "this method context has no writeResource/readResource; the runtime " +
        "needs a method that runs with data access",
    );
  }
  // Bound, in case the context's helpers rely on `this`.
  const writeResource = context.writeResource.bind(context);
  const readResource = context.readResource.bind(context);
  return {
    readRun: () => readResource(RUN_NAME),
    writeRun: async (run) => {
      handles.push(await writeResource(RUN_SPEC, RUN_NAME, run));
      return run;
    },
    writePayload: async (kind, name, payload) => {
      const spec = kind === "artifact"
        ? ARTIFACT_SPEC
        : kind === "evidence"
        ? EVIDENCE_SPEC
        : CHECKPOINT_SPEC;
      const handle = await writeResource(
        spec,
        payloadName(kind, name),
        payload,
      );
      handles.push(handle);
      return handle.version;
    },
    readPayload: (kind, name, version) =>
      readResource(payloadName(kind, name), version),
  };
}

/**
 * A store whose every commit first notes any change in the exits held by a
 * person (awaiting.ts), writes the run record, then runs `afterCommit` with
 * what was committed: the model types write the derived metrics record there.
 * It runs after the run record, so a crash in between leaves the metrics one
 * commit behind, never ahead of the run.
 */
export function committingStore(
  base: RunStore,
  definition: FactoryDefinition,
  env: Env,
  afterCommit?: (run: RunRecord) => Promise<void>,
): RunStore {
  return {
    ...base,
    writeRun: async (run) => {
      const committed = await base.writeRun(
        await noteAwaiting(run, definition, base, env),
      );
      await afterCommit?.(committed);
      return committed;
    },
  };
}

/** An in-memory RunStore, for tests. */
export function memoryStore(): RunStore & {
  runVersions: RunRecord[];
  payloads: Map<string, unknown[]>;
} {
  const runVersions: RunRecord[] = [];
  const payloads = new Map<string, unknown[]>();
  return {
    runVersions,
    payloads,
    readRun: () =>
      Promise.resolve(
        runVersions.length === 0
          ? null
          : structuredClone(runVersions[runVersions.length - 1]),
      ),
    writeRun: (run) => {
      runVersions.push(structuredClone(run));
      return Promise.resolve(run);
    },
    writePayload: (kind, name, payload) => {
      const key = payloadName(kind, name);
      const versions = payloads.get(key) ?? [];
      versions.push(structuredClone(payload));
      payloads.set(key, versions);
      return Promise.resolve(versions.length);
    },
    readPayload: (kind, name, version) => {
      const value = payloads.get(payloadName(kind, name))?.[version - 1];
      return Promise.resolve(
        value === undefined ? null : structuredClone(value),
      );
    },
  };
}

// --- operations over a store -------------------------------------------------

/**
 * Why a product write naming a person (onBehalfOf) is refused, or null. Only
 * evidence the stage declares recordedBy: person is written on a person's
 * behalf; anything else is the work's own. A subagent's result file is a whole
 * swamp input file, so without this it could attribute its product to a
 * person (swamp-club #4596).
 */
function onBehalfRefusal(
  run: RunRecord,
  definition: FactoryDefinition,
  kind: ProductKind,
  name: string,
  actor: Actor,
): string | null {
  if (actor.asserted === undefined) return null;
  const byPerson = kind === "evidence" &&
    (findStage(definition, run.stage)?.evidence ?? []).some((e) =>
      e.name === name && e.recordedBy === "person"
    );
  return byPerson ? null : `onBehalfOf names a person, but ${kind} '${name}' ` +
    "is the work's own: only evidence the stage declares recordedBy: person " +
    "is recorded on a person's behalf. Record it without onBehalfOf";
}

/**
 * Null when the payload version just written reads back with `digest`, the
 * digest of what the method received; otherwise why it is refused. swamp
 * evaluates a plain --input, so a vault expression in payload text reaches the
 * method as the secret, and swamp redacts that secret when it stores the
 * payload: the stored version could never match the digest (swamp-club
 * #4596). The caller refuses before committing the run record, so the version
 * is left unreferenced, as after a crash, and no digest of the secret is kept.
 */
async function storedChange(
  store: RunStore,
  kind: PayloadKind,
  name: string,
  version: number,
  digest: string,
): Promise<string | null> {
  const stored = await store.readPayload(kind, name, version);
  if (stored === null) {
    return `the ${kind} '${name}' payload version ${version} was written but ` +
      "could not be read back, so it was not recorded. Check the datastore, " +
      "then record it again";
  }
  if (await digestOf(stored) === digest) return null;
  return `the ${kind} '${name}' payload was not stored as received: swamp ` +
    "changed it on write, most likely redacting a secret that a vault " +
    "expression in the input resolved to. Nothing was recorded. Record it " +
    "again with --literal-inputs, so the text is stored as written, before " +
    "going on";
}

/** The committed run record, or null before start. Throws on a record this
 * runtime cannot read. */
export async function loadRun(store: RunStore): Promise<RunRecord | null> {
  const raw = await store.readRun();
  if (raw === null) return null;
  const parsed = parseRun(raw);
  if (!parsed.ok) {
    throw new Error(
      `the run record cannot be read:\n${parsed.errors.join("\n")}`,
    );
  }
  return parsed.value;
}

/** Start a work item; refuses when it has already started. */
export async function startRun(
  store: RunStore,
  definition: FactoryDefinition,
  input: StartInput,
  actor: Actor,
  env: Env,
): Promise<OpResult<string>> {
  const existing = await loadRun(store);
  if (existing !== null) {
    return {
      ok: false,
      reason: `work item '${existing.key}' has already started; read its ` +
        "status to resume, or reset it",
    };
  }
  const run = await store.writeRun(start(definition, input, actor, env));
  return { ok: true, run, value: run.era };
}

/** Apply a pure operation to the committed run and commit the result. */
export async function update<T>(
  store: RunStore,
  op: (run: RunRecord) => OpResult<T> | Promise<OpResult<T>>,
): Promise<OpResult<T>> {
  const run = await loadRun(store);
  if (run === null) {
    return { ok: false, reason: "the work item has not started" };
  }
  const result = await op(run);
  if (!result.ok) return result;
  return { ...result, run: await store.writeRun(result.run) };
}

export type RecordResult =
  | { ok: true; run: RunRecord; version: number; digest: string }
  | { ok: false; rejected: true; run: RunRecord; errors: string[] }
  | { ok: false; rejected: false; reason: string };

/** A dispatch's usage carried on a product write. */
export interface ProductUsage {
  dispatchId: number;
  reports: UsageReport[];
}

/**
 * Record a product. A payload that fails its schema is not written: the
 * rejection is kept on the run as retry feedback and returned, never thrown,
 * so it survives even where the caller's writes would be rolled back.
 *
 * A write that leaves every product of the stage's work recorded since its
 * dispatch opened closes that dispatch as succeeded (closeIfRecorded).
 *
 * With `usage`, the product's dispatch's usage is recorded in the same
 * commit: checked before the payload is written, so a refused usage writes
 * nothing, and left out of a rejection, since the work goes back to be
 * fixed and its usage comes with the next write.
 */
export async function recordProduct(
  store: RunStore,
  definition: FactoryDefinition,
  expected: Expected,
  kind: ProductKind,
  name: string,
  payload: Record<string, unknown>,
  actor: Actor,
  env: Env,
  usage?: ProductUsage,
): Promise<RecordResult> {
  const run = await loadRun(store);
  if (run === null) {
    return {
      ok: false,
      rejected: false,
      reason: "the work item has not started",
    };
  }
  const stale = checkExpected(run, expected);
  if (stale !== null) return { ok: false, rejected: false, reason: stale };
  let digest: string;
  try {
    digest = await digestOf(payload);
  } catch (error) {
    // No JSON form: nothing can be stored or kept as feedback.
    return {
      ok: false,
      rejected: false,
      reason: `the ${kind} payload cannot be stored: ${
        error instanceof Error ? error.message : String(error)
      }`,
    };
  }
  const check = checkProduct(run, definition, kind, name, payload);
  if (!check.declared) {
    return { ok: false, rejected: false, reason: check.reason };
  }
  const onBehalf = onBehalfRefusal(run, definition, kind, name, actor);
  if (onBehalf !== null) {
    return { ok: false, rejected: false, reason: onBehalf };
  }
  const withUsage = (r: RunRecord) =>
    usage === undefined
      ? { ok: true as const, run: r }
      : recordUsage(r, usage.dispatchId, usage.reports, actor, env, {
        currentEntry: true,
      });
  // A rejection is kept as feedback first, whatever the usage: the work goes
  // back to be fixed, and its usage is not recorded with it.
  if (check.errors !== null) {
    const next = rejectProduct(
      run,
      kind,
      name,
      payload,
      check.errors,
      actor,
      env,
    );
    const committed = await store.writeRun(next);
    return { ok: false, rejected: true, run: committed, errors: check.errors };
  }
  // Judged on the run as read; the commit below applies it to the run with
  // the product accepted, which never moves the stage or cycle it checks.
  const usageCheck = withUsage(run);
  if (!usageCheck.ok) {
    return { ok: false, rejected: false, reason: usageCheck.reason };
  }
  // Store the JSON-safe form: the digest was taken over it, so the stored
  // version reads back with the same digest.
  const version = await store.writePayload(
    kind,
    name,
    jsonSafe(payload) as Record<string, unknown>,
  );
  const changed = await storedChange(store, kind, name, version, digest);
  if (changed !== null) return { ok: false, rejected: false, reason: changed };
  const accepted = acceptProduct(
    run,
    kind,
    name,
    { version, digest, subject: reviewedSubject(run, definition, kind, name) },
    actor,
    env,
  );
  const next = withUsage(accepted);
  if (!next.ok) return { ok: false, rejected: false, reason: next.reason };
  // The write that completes the dispatch's work closes it as succeeded, in
  // the same commit (swamp-club #5032).
  const closed = closeIfRecorded(
    next.run,
    definition,
    usage?.dispatchId,
    actor,
    env,
  );
  return { ok: true, run: await store.writeRun(closed), version, digest };
}

/**
 * Record a checkpoint for a dispatch: the payload first, under its own record
 * (checkpoint-d<dispatchId>), then the run record indexing its version and
 * digest. Refused before anything is written when the dispatch cannot take
 * one (run_ops.ts, checkpointRefusal).
 */
export async function writeCheckpoint(
  store: RunStore,
  dispatchId: number,
  payload: Record<string, unknown>,
  actor: Actor,
  env: Env,
): Promise<OpResult<number>> {
  const run = await loadRun(store);
  if (run === null) {
    return { ok: false, reason: "the work item has not started" };
  }
  const refused = checkpointRefusal(run, dispatchId);
  if (refused !== null) return { ok: false, reason: refused };
  let digest: string;
  try {
    digest = await digestOf(payload);
  } catch (error) {
    return {
      ok: false,
      reason: `the checkpoint cannot be stored: ${
        error instanceof Error ? error.message : String(error)
      }`,
    };
  }
  const version = await store.writePayload(
    "checkpoint",
    checkpointName(dispatchId),
    jsonSafe(payload) as Record<string, unknown>,
  );
  const changed = await storedChange(
    store,
    "checkpoint",
    checkpointName(dispatchId),
    version,
    digest,
  );
  if (changed !== null) return { ok: false, reason: changed };
  const next = recordCheckpoint(
    run,
    dispatchId,
    { version, digest },
    actor,
    env,
  );
  if (!next.ok) return next;
  return { ...next, run: await store.writeRun(next.run) };
}

/** For an artifact that reviews another, the subject's current version and
 * digest, which the review is recorded against. */
function reviewedSubject(
  run: RunRecord,
  definition: FactoryDefinition,
  kind: ProductKind,
  name: string,
): { name: string; version: number; digest: string } | undefined {
  if (kind !== "artifact") return undefined;
  const reviews = definition.stages
    .flatMap((s) => s.artifacts ?? [])
    .find((a) => a.name === name)?.reviews;
  if (reviews === undefined) return undefined;
  const subject = run.products.artifacts[reviews];
  return subject === undefined
    ? undefined
    : { name: reviews, version: subject.version, digest: subject.digest };
}
