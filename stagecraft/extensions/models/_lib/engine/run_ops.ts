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
  type Actor,
  actorLabel,
  type DispatchOutcomeValue,
  type DispatchOverrideHold,
  type JournalEvent,
  type OnEnterOutcome,
  type ProductKind,
} from "./journal.ts";
import {
  type FactoryDefinition,
  findStage,
  type GateSpec,
  maxCyclesFor,
  maxDispatchesFor,
  maxInterruptionsFor,
  type OnEnterSpec,
  type StageSpec,
  transitionsFrom,
  type TransitionSpec,
} from "./definition_schema.ts";
import {
  OUTCOME_SCHEMA,
  validateArtifactPayload,
  validatePayload,
} from "./payload_schema.ts";
import {
  type CheckpointRef,
  currentCycle,
  RUN_SCHEMA_VERSION,
  type RunRecord,
} from "./run_record.ts";
import { attachUsage, type UsageReport } from "./dispatch_usage.ts";
import { jsonSafe } from "./canonical.ts";
import type { TrackerBinding } from "./tracker_binding.ts";
import type { SubagentPrompt } from "./dispatch.ts";

// ---------------------------------------------------------------------------
// Pure operations on a run record. Each takes the current record and returns
// the next one (or a refusal); none does I/O, so the store layer decides when
// to commit and the rules are testable on their own.
//
// Every write the caller makes on the strength of what it last read takes
// the caller's expectation of the current stage, cycle and era, and refuses
// a mismatch as stale: products, dispatches, approvals, advance, reset and
// retarget.
// Only recordUsage does not, because usage arrives after the run moves on.
// The per-instance lock serialises writers; the expectation stops a writer
// acting on a view that was already out of date.
// ---------------------------------------------------------------------------

/** Clock and id source, injected so operations stay deterministic. */
export interface Env {
  now(): string;
  newEra(): string;
}

export const systemEnv: Env = {
  now: () => new Date().toISOString(),
  newEra: () => crypto.randomUUID(),
};

/** Where the caller believes the run is. */
export interface Expected {
  stage: string;
  cycle: number;
  era: string;
}

export type OpResult<T = RunRecord> =
  | { ok: true; run: RunRecord; value: T }
  | { ok: false; reason: string };

function refuse(reason: string): { ok: false; reason: string } {
  return { ok: false, reason };
}

function journal(
  run: RunRecord,
  actor: Actor,
  env: Env,
  event: DistributiveOmit<
    JournalEvent,
    "at" | "era" | "stage" | "cycle" | "actor"
  >,
): JournalEvent {
  return {
    ...event,
    at: env.now(),
    era: run.era,
    stage: run.stage,
    cycle: currentCycle(run),
    actor,
  } as JournalEvent;
}

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K>
  : never;

function requireActive(run: RunRecord): string | null {
  return run.status === "active"
    ? null
    : `the work item finished at stage '${run.stage}'`;
}

/** Where a run is now: what a caller passes back as its expectation. */
export function expectedOf(run: RunRecord): Expected {
  return { stage: run.stage, cycle: currentCycle(run), era: run.era };
}

/** Refuse when the caller's view of the run is out of date. */
export function checkExpected(
  run: RunRecord,
  expected: Expected,
): string | null {
  const cycle = currentCycle(run);
  if (
    expected.stage === run.stage && expected.cycle === cycle &&
    expected.era === run.era
  ) {
    return null;
  }
  return `stale: the work item is at stage '${run.stage}' cycle ${cycle} ` +
    `(era ${run.era}), not stage '${expected.stage}' cycle ${expected.cycle} ` +
    `(era ${expected.era}); read its status and try again`;
}

function stageOf(definition: FactoryDefinition, run: RunRecord): StageSpec {
  const stage = findStage(definition, run.stage);
  if (stage === undefined) {
    throw new Error(
      `run is at stage '${run.stage}', which its definition does not declare`,
    );
  }
  return stage;
}

// --- start and reset ---------------------------------------------------------

export interface StartInput {
  key: string;
  /** The work's title, if given. */
  title?: string;
  /** The factory the work item starts in: its model's name. */
  factory: string;
  externalRefs?: Record<string, string>;
  /** The tracker the factory is bound to. */
  tracker: TrackerBinding;
  definitionDigest: string;
  /** The version of the pinned factory definition copy the run uses. */
  definitionVersion?: number;
}

/** A new run at the factory definition's initial stage. */
export function start(
  definition: FactoryDefinition,
  input: StartInput,
  actor: Actor,
  env: Env,
): RunRecord {
  const initial = definition.stages.find((s) => s.initial === true);
  if (initial === undefined) throw new Error("definition has no initial stage");
  const run: RunRecord = {
    schemaVersion: RUN_SCHEMA_VERSION,
    key: input.key,
    ...(input.title !== undefined ? { title: input.title } : {}),
    externalRefs: input.externalRefs ?? {},
    tracker: { ...input.tracker },
    factory: input.factory,
    definition: {
      digest: input.definitionDigest,
      ...(input.definitionVersion !== undefined
        ? { version: input.definitionVersion }
        : {}),
    },
    era: env.newEra(),
    status: "active",
    stage: initial.id,
    entries: { [initial.id]: 1 },
    products: { artifacts: {}, evidence: {} },
    validations: { artifacts: {}, evidence: {} },
    dispatches: [],
    approvals: [],
    overrides: [],
    journal: [],
  };
  run.journal.push(journal(run, actor, env, {
    type: "started",
    factory: run.factory,
    definition: { ...run.definition },
  }));
  return run;
}

/**
 * Start over at the initial stage in a new era. Earlier products, approvals
 * and dispatches stay recorded but belong to the old era, so no gate or
 * let value sees them. A finished run can be reset too: starting over is
 * how finished (or abandoned) work is taken up again.
 */
export function reset(
  run: RunRecord,
  definition: FactoryDefinition,
  expected: Expected,
  actor: Actor,
  env: Env,
  /** The pinned copy of `factory definition` when the reset adopts a new one;
   * omitted, the run keeps the factory definition it was pinned to. */
  repinned?: { digest: string; version?: number },
): OpResult<string> {
  const stale = checkExpected(run, expected);
  if (stale !== null) return refuse(stale);
  const held = heldRefusal(run, "resetting");
  if (held !== null) return refuse(held);
  const initial = definition.stages.find((s) => s.initial === true);
  if (initial === undefined) throw new Error("definition has no initial stage");
  const previousEra = run.era;
  const next: RunRecord = {
    ...run,
    ...(repinned !== undefined ? { definition: { ...repinned } } : {}),
    era: env.newEra(),
    status: "active",
    stage: initial.id,
    entries: { [initial.id]: 1 },
    products: { artifacts: {}, evidence: {} },
    validations: { artifacts: {}, evidence: {} },
    journal: [...run.journal],
  };
  next.journal.push(journal(next, actor, env, {
    type: "reset",
    previousEra,
    ...(repinned !== undefined ? { repinned } : {}),
  }));
  return { ok: true, run: next, value: next.era };
}

// ---------------------------------------------------------------------------
// Holds (swamp-club #5564): a person's decision to stop a work item where it
// is, for a reason only the factory's people know (a team decision, another
// ticket, a local run). The journal is the record: the current hold is the
// last held event with no released event after it, across eras. A hold
// moves nothing: stage, cycle, gates, products and dispatches stay as they
// are. While it stands, dispatch, advance and reset are refused; records,
// gate decisions and overrides still go through, so work already running
// can close and a person can still decide.
// ---------------------------------------------------------------------------

/** The longest hold reason kept. */
export const HOLD_REASON_MAX = 500;

/** Characters a hold reason may not carry: control, format and line or
 * paragraph separators, which would break the status line and the ticket
 * comment it is shown in. The zero-width joiner is let through: it joins
 * emoji, and breaks nothing. */
const HOLD_REASON_REFUSED = /(?!\u200D)[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u;

/** A hold that stands: why, since when, and who held the work item. */
export interface WorkItemHold {
  reason: string;
  since: string;
  actor: Actor;
}

/** The hold that stands on a run, or undefined when it is not held. */
export function currentHold(run: RunRecord): WorkItemHold | undefined {
  for (let i = run.journal.length - 1; i >= 0; i--) {
    const event = run.journal[i];
    if (event.type === "released") return undefined;
    if (event.type === "held") {
      return { reason: event.reason, since: event.at, actor: event.actor };
    }
  }
  return undefined;
}

/** Who a reader names for a hold: the person, else the platform caller. */
export function holdBy(hold: WorkItemHold): string {
  return actorLabel(hold.actor, "an unknown caller");
}

/** The refusal a held work item gives a write that would move it on, or
 * null when it is not held. */
export function heldRefusal(run: RunRecord, what: string): string | null {
  const hold = currentHold(run);
  if (hold === undefined) return null;
  return `the work item is held by ${holdBy(hold)} since ${hold.since}: ` +
    `${hold.reason}. Release it (method release) before ${what}`;
}

/** Why a hold reason is refused, or null when it may be kept as given. */
export function holdReasonProblem(reason: string): string | null {
  if (reason === "") return "hold needs a reason";
  const length = [...reason].length;
  if (length > HOLD_REASON_MAX) {
    return `the hold reason is ${length} characters; at most ` +
      `${HOLD_REASON_MAX} are kept`;
  }
  const refused = HOLD_REASON_REFUSED.exec(reason);
  if (refused !== null) {
    const code = refused[0].codePointAt(0)!.toString(16).toUpperCase()
      .padStart(4, "0");
    return "the hold reason must be one line of text, with no control, " +
      `format or line separator characters; it has U+${code}`;
  }
  return null;
}

/**
 * Hold a work item: journal a held event. A held work item may be held again
 * for another reason, which replaces it; the same reason again changes
 * nothing (value false, run unchanged), so a script may run it twice.
 */
export function hold(
  run: RunRecord,
  reason: string,
  expected: Expected | undefined,
  actor: Actor,
  env: Env,
): OpResult<boolean> {
  const inactive = requireActive(run);
  if (inactive !== null) {
    return refuse(`${inactive}; only an active work item can be held`);
  }
  if (expected !== undefined) {
    const stale = checkExpected(run, expected);
    if (stale !== null) return refuse(stale);
  }
  const kept = reason.trim();
  const problem = holdReasonProblem(kept);
  if (problem !== null) return refuse(problem);
  if (currentHold(run)?.reason === kept) {
    return { ok: true, run, value: false };
  }
  return {
    ok: true,
    value: true,
    run: {
      ...run,
      journal: [
        ...run.journal,
        journal(run, actor, env, { type: "held", reason: kept }),
      ],
    },
  };
}

/**
 * Release a held work item: journal a released event. A work item that is
 * not held changes nothing (value false, run unchanged), so a script may
 * run it twice. A finished work item cannot be held, so release asks only
 * that a hold stands.
 */
export function release(
  run: RunRecord,
  expected: Expected | undefined,
  actor: Actor,
  env: Env,
): OpResult<boolean> {
  if (expected !== undefined) {
    const stale = checkExpected(run, expected);
    if (stale !== null) return refuse(stale);
  }
  if (currentHold(run) === undefined) return { ok: true, run, value: false };
  return {
    ok: true,
    value: true,
    run: {
      ...run,
      journal: [
        ...run.journal,
        journal(run, actor, env, { type: "released" }),
      ],
    },
  };
}

/** A pinned copy of a factory definition, as a run record names it. */
export interface PinnedRef {
  digest: string;
  version?: number;
}

/**
 * Why a run cannot adopt `definition` where it stands, or null. Checked
 * before the new copy is pinned, and again on the latest run inside the
 * commit, so a dispatch opened in between still refuses (swamp-club #5530).
 * `invalidProducts` are the current stage entry's recorded products that the
 * new definition's schemas refuse, one line each (repin_preview.ts reads the
 * payloads).
 */
export function repinRefusal(
  run: RunRecord,
  definition: FactoryDefinition,
  expected: Expected,
  invalidProducts: readonly string[] = [],
): string | null {
  const stale = checkExpected(run, expected);
  if (stale !== null) return stale;
  if (run.status !== "active") {
    return `the work item finished at stage '${run.stage}': nothing is ` +
      "left for a new definition to change; reset with repin=true takes " +
      "finished work up again";
  }
  const stage = findStage(definition, run.stage);
  if (stage === undefined) {
    return `the factory's current definition has no stage '${run.stage}' ` +
      `(it has: ${definition.stages.map((s) => s.id).join(", ")}); ` +
      "reset with repin=true starts the work item over on it instead";
  }
  if (stage.terminal === true) {
    return `stage '${run.stage}' is terminal in the factory's current ` +
      "definition, so adopting it would finish the work item without an " +
      "advance; reset with repin=true starts it over instead";
  }
  const open = openDispatches(run);
  if (open.length > 0) {
    return `dispatch(es) ${
      open.map((d) => d.id).join(", ")
    } in stage '${run.stage}' cycle ${currentCycle(run)} are still open: ` +
      "record their products, or close each with record_outcome, then repin";
  }
  if (invalidProducts.length > 0) {
    return "the factory's current definition refuses product(s) recorded " +
      `in stage '${run.stage}' cycle ${currentCycle(run)}: ` +
      `${invalidProducts.join("; ")}. Record them again in the form it ` +
      "asks for after a reset, or change the definition";
  }
  return null;
}

/**
 * Adopt a newly pinned factory definition where the run stands: same era,
 * stage and cycle; every entry count, product, approval, dispatch and
 * override stays as recorded, and the new definition's gates and caps apply
 * from the next write. Unlike reset, nothing starts over and the stage is not
 * entered again, so no onEnter runs (swamp-club #5530).
 */
export function repin(
  run: RunRecord,
  definition: FactoryDefinition,
  expected: Expected,
  actor: Actor,
  env: Env,
  to: { digest: string; version: number },
  invalidProducts: readonly string[] = [],
): OpResult<PinnedRef> {
  const refused = repinRefusal(run, definition, expected, invalidProducts);
  if (refused !== null) return refuse(refused);
  if (run.definition.digest === to.digest) {
    return refuse(
      `the work item already follows the factory's current definition ` +
        `(${to.digest})`,
    );
  }
  const from: PinnedRef = { ...run.definition };
  const next: RunRecord = {
    ...run,
    definition: { ...to },
    journal: [...run.journal],
  };
  next.journal.push(journal(next, actor, env, {
    type: "repinned",
    from,
    to: { ...to },
  }));
  return { ok: true, run: next, value: from };
}

export interface RetargetInput {
  externalRefs: Record<string, string>;
  reason: string;
}

function sameRefs(
  a: Record<string, string>,
  b: Record<string, string>,
): boolean {
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length &&
    keys.every((k) => Object.hasOwn(b, k) && a[k] === b[k]);
}

/**
 * Point the work item at other tracker tickets: replace externalRefs whole
 * and journal the move. No gate and no stage change; gates, products and
 * cycles are untouched. It knows nothing of trackers: which ticket each
 * event belongs to is the publisher's to work out from the journal.
 */
export function retarget(
  run: RunRecord,
  expected: Expected,
  input: RetargetInput,
  actor: Actor,
  env: Env,
): OpResult<Record<string, string>> {
  const inactive = requireActive(run);
  if (inactive !== null && !attachesFirstTicket(run, input.externalRefs)) {
    const kind = run.tracker.kind;
    return refuse(
      `${inactive}; a finished work item can only be given its first ` +
        `ticket on tracker '${run.tracker.instance}': externalRefs that add ` +
        `a ${kind} ticket where it has none and keep every other ref as it ` +
        "is",
    );
  }
  const stale = checkExpected(run, expected);
  if (stale !== null) return refuse(stale);
  // A ticket is a non-empty stable id: a `<tracker>.display` key alone
  // names none, and would detach the work item from every tracker.
  const names = Object.entries(input.externalRefs).some(([key, value]) =>
    !key.endsWith(".display") && value !== ""
  );
  if (!names) {
    return refuse(
      "retarget needs externalRefs naming at least one ticket: a non-empty " +
        "stable id under a tracker's name, not only <tracker>.display",
    );
  }
  if (sameRefs(run.externalRefs, input.externalRefs)) {
    return refuse("the work item already has these externalRefs");
  }
  if (input.reason.trim() === "") {
    return refuse("retarget needs a reason");
  }
  const to = { ...input.externalRefs };
  return {
    ok: true,
    value: to,
    run: {
      ...run,
      externalRefs: to,
      journal: [
        ...run.journal,
        journal(run, actor, env, {
          type: "retargeted",
          from: { ...run.externalRefs },
          to: { ...to },
          reason: input.reason,
        }),
      ],
    },
  };
}

/**
 * Whether new refs only give the work item its first ticket on its bound
 * tracker: it has no stable id under the tracker's kind, the new refs add
 * one, and every other ref (the kind's display key aside) stays as it is.
 * The one retarget a finished work item takes (swamp-club #4987): a work
 * item started without its ticket can still be published to it, while a
 * finished work item never moves from one ticket to another.
 */
export function attachesFirstTicket(
  run: RunRecord,
  next: Record<string, string>,
): boolean {
  const kind = run.tracker.kind;
  const display = `${kind}.display`;
  const has = (refs: Record<string, string>) =>
    refs[kind] !== undefined && refs[kind] !== "";
  if (has(run.externalRefs) || !has(next)) return false;
  // Never a ticket on this tracker before either: one a retarget removed, or
  // a rebind, makes this a move, which a finished work item never takes.
  const hadTicket = run.journal.some((e) =>
    e.type === "rebound" ||
    (e.type === "retargeted" && (has(e.from) || has(e.to)))
  );
  if (hadTicket) return false;
  const rest = (refs: Record<string, string>) =>
    Object.entries(refs).filter(([k]) => k !== kind && k !== display);
  const before = rest(run.externalRefs);
  const after = rest(next);
  return before.length === after.length &&
    before.every(([k, v]) => next[k] === v);
}

export interface RebindInput {
  /** The tracker the work item reports to from now on. */
  tracker: TrackerBinding;
  externalRefs: Record<string, string>;
  reason: string;
}

/**
 * Move the work item to another tracker instance: replace the tracker it
 * was pinned to at start and its externalRefs together, in one journaled
 * event. No gate and no stage change. Whether the new instance is the one
 * the factory is bound to, and is a tracker of its kind, is the caller's to
 * check (rebindMethod); the ticket index and the two tickets' notes are the
 * publisher's, worked out from the journal (DESIGN.md, "Rebinding").
 */
export function rebind(
  run: RunRecord,
  expected: Expected,
  input: RebindInput,
  actor: Actor,
  env: Env,
): OpResult<{ tracker: TrackerBinding; externalRefs: Record<string, string> }> {
  const inactive = requireActive(run);
  if (inactive !== null) return refuse(inactive);
  const stale = checkExpected(run, expected);
  if (stale !== null) return refuse(stale);
  if (input.tracker.instance === run.tracker.instance) {
    return refuse(
      `the work item already reports to tracker '${run.tracker.instance}'; ` +
        "retarget moves it to another ticket there",
    );
  }
  // The new tracker's ticket: a non-empty stable id under its kind. Refs
  // naming tickets elsewhere only would leave nothing to publish to.
  const ticket = input.externalRefs[input.tracker.kind];
  if (ticket === undefined || ticket === "") {
    return refuse(
      `rebind needs externalRefs naming the ticket on '${input.tracker.instance}': ` +
        `a non-empty stable id under '${input.tracker.kind}'`,
    );
  }
  if (input.reason.trim() === "") {
    return refuse("rebind needs a reason");
  }
  const tracker = { ...input.tracker };
  const to = { ...input.externalRefs };
  return {
    ok: true,
    value: { tracker, externalRefs: to },
    run: {
      ...run,
      tracker,
      externalRefs: to,
      journal: [
        ...run.journal,
        journal(run, actor, env, {
          type: "rebound",
          from: { tracker: { ...run.tracker }, refs: { ...run.externalRefs } },
          to: { tracker: { ...tracker }, refs: { ...to } },
          reason: input.reason,
        }),
      ],
    },
  };
}

// --- products ----------------------------------------------------------------

const PLURAL = { artifact: "artifacts", evidence: "evidence" } as const;

/**
 * Check a product payload before anything is written: the current stage must
 * declare it (gates only use products recorded on their own stage), and the
 * payload must match its schema. Returns the errors, or null.
 */
export function checkProduct(
  run: RunRecord,
  definition: FactoryDefinition,
  kind: ProductKind,
  name: string,
  payload: unknown,
): { declared: false; reason: string } | {
  declared: true;
  errors: string[] | null;
} {
  const inactive = requireActive(run);
  if (inactive !== null) return { declared: false, reason: inactive };
  const stage = stageOf(definition, run);
  if (kind === "artifact") {
    const spec = (stage.artifacts ?? []).find((a) => a.name === name);
    if (spec === undefined) {
      return {
        declared: false,
        reason: `stage '${stage.id}' does not declare artifact '${name}'`,
      };
    }
    return { declared: true, errors: validateArtifactPayload(spec, payload) };
  }
  const spec = (stage.evidence ?? []).find((e) => e.name === name);
  if (spec?.schema !== undefined) {
    return { declared: true, errors: validatePayload(spec.schema, payload) };
  }
  if (stage.work?.resultEvidence === name) {
    return { declared: true, errors: validatePayload(OUTCOME_SCHEMA, payload) };
  }
  if (spec !== undefined) {
    // Unreachable for a factory definition that passed its schema, which
    // requires a payload schema on every evidence except the stage's
    // resultEvidence.
    return {
      declared: false,
      reason: `evidence '${name}' on stage '${stage.id}' has no payload schema`,
    };
  }
  return {
    declared: false,
    reason: `stage '${stage.id}' does not declare evidence '${name}'`,
  };
}

/** Keep a rejected payload as retry feedback. Nothing else changes. */
export function rejectProduct(
  run: RunRecord,
  kind: ProductKind,
  name: string,
  payload: unknown,
  errors: string[],
  actor: Actor,
  env: Env,
): RunRecord {
  const plural = PLURAL[kind];
  return {
    ...run,
    validations: {
      ...run.validations,
      [plural]: {
        ...run.validations[plural],
        [name]: {
          errors,
          rejected: jsonSafe(payload),
          stage: run.stage,
          cycle: currentCycle(run),
          at: env.now(),
        },
      },
    },
    journal: [
      ...run.journal,
      journal(run, actor, env, { type: "rejected", kind, name, errors }),
    ],
  };
}

/** Index a written payload version as the product's latest, and clear any
 * rejection it had. A review also records the subject version it reviewed. */
export function acceptProduct(
  run: RunRecord,
  kind: ProductKind,
  name: string,
  written: {
    version: number;
    digest: string;
    subject?: { name: string; version: number; digest: string };
  },
  actor: Actor,
  env: Env,
): RunRecord {
  const plural = PLURAL[kind];
  const validations = { ...run.validations[plural] };
  delete validations[name];
  return {
    ...run,
    products: {
      ...run.products,
      [plural]: {
        ...run.products[plural],
        [name]: {
          version: written.version,
          digest: written.digest,
          stage: run.stage,
          cycle: currentCycle(run),
          at: env.now(),
          ...(written.subject !== undefined
            ? { subject: written.subject }
            : {}),
        },
      },
    },
    validations: { ...run.validations, [plural]: validations },
    journal: [
      ...run.journal,
      journal(run, actor, env, {
        type: "recorded",
        kind,
        name,
        version: written.version,
        digest: written.digest,
      }),
    ],
  };
}

// --- dispatch and usage ------------------------------------------------------

export interface DispatchInput {
  inputs: Record<string, unknown>;
  prompt?: string;
  command?: string;
  workflow?: string;
  behavior?: { behaviorIdOrName: string; methodName: string };
  subagentPrompts?: SubagentPrompt[];
  /** Who is doing the work, as the driver names itself. */
  driverId?: string;
  /** An open dispatch of this stage and cycle that this one replaces: it is
   * closed as interrupted. */
  supersedes?: number;
  /** The id the caller built its packet with (the next id when it read the
   * run). Another dispatch recorded since makes the packet stale. */
  expectedId?: number;
}

/** The id the next dispatch gets. Ids never repeat across eras. */
export function nextDispatchId(run: RunRecord): number {
  return run.dispatches.length + 1;
}

/** Refuse when a dispatch was recorded since the caller built its packet. */
export function checkExpectedId(
  run: RunRecord,
  expectedId: number | undefined,
): string | null {
  if (expectedId === undefined || expectedId === nextDispatchId(run)) {
    return null;
  }
  return `stale: dispatch ${
    nextDispatchId(run) - 1
  } was recorded after this packet was built (for dispatch ${expectedId}); ` +
    "read the work item's status and dispatch again";
}

/**
 * Whether a dispatch is refused at a cap, judged as recordDispatch would
 * judge it: on an active run the caller's view matches, after closing the
 * dispatch it supersedes. A stale or invalid request is refused for that
 * reason instead, and does not park.
 */
export function wouldRefuseAtCap(
  run: RunRecord,
  definition: FactoryDefinition,
  expected: Expected,
  input: Pick<DispatchInput, "supersedes" | "expectedId">,
  actor: Actor,
  env: Env,
): boolean {
  if (requireActive(run) !== null || checkExpected(run, expected) !== null) {
    return false;
  }
  // A held work item refuses the dispatch for the hold, and does not park.
  if (heldRefusal(run, "dispatching") !== null) return false;
  if (checkExpectedId(run, input.expectedId) !== null) return false;
  const base = input.supersedes === undefined
    ? run
    : interrupt(run, input.supersedes, undefined, actor, env);
  if (!("dispatches" in base)) return false;
  return !dispatchCap(base, definition).allowed;
}

/**
 * Record that the current stage's work is being done; returns its id.
 * Refused past the stage's dispatch cap as a suspected runaway loop, or past
 * its interruption cap as a suspected restart loop, unless a person has
 * granted dispatch overrides for this stage and cycle. A dispatch that
 * supersedes an open one closes it as interrupted first, and the caps are
 * judged on the result.
 */
export function recordDispatch(
  run: RunRecord,
  definition: FactoryDefinition,
  expected: Expected,
  input: DispatchInput,
  actor: Actor,
  env: Env,
): OpResult<number> {
  const inactive = requireActive(run);
  if (inactive !== null) return refuse(inactive);
  const stale = checkExpected(run, expected);
  if (stale !== null) return refuse(stale);
  const held = heldRefusal(run, "dispatching");
  if (held !== null) return refuse(held);
  const staleId = checkExpectedId(run, input.expectedId);
  if (staleId !== null) return refuse(staleId);
  const id = nextDispatchId(run);
  let base = run;
  if (input.supersedes !== undefined) {
    const closed = interrupt(run, input.supersedes, id, actor, env);
    if (!("dispatches" in closed)) return refuse(closed.reason);
    base = closed;
  }
  const cap = dispatchCap(base, definition);
  if (!cap.allowed) return refuse(dispatchCapMessage(base, cap));
  const dispatch = {
    id,
    era: run.era,
    stage: run.stage,
    cycle: currentCycle(run),
    at: env.now(),
    actor,
    mode: findStage(definition, run.stage)?.work?.mode ?? "interactive",
    inputs: jsonSafe(input.inputs) as Record<string, unknown>,
    ...(input.prompt !== undefined ? { prompt: input.prompt } : {}),
    ...(input.command !== undefined ? { command: input.command } : {}),
    ...(input.workflow !== undefined ? { workflow: input.workflow } : {}),
    ...(input.behavior !== undefined ? { behavior: input.behavior } : {}),
    ...(input.subagentPrompts !== undefined
      ? { subagentPrompts: input.subagentPrompts }
      : {}),
    ...(input.driverId !== undefined ? { driverId: input.driverId } : {}),
    ...(input.supersedes !== undefined ? { supersedes: input.supersedes } : {}),
  };
  return {
    ok: true,
    value: id,
    run: {
      ...base,
      dispatches: [...base.dispatches, dispatch],
      journal: [
        ...base.journal,
        journal(run, actor, env, { type: "dispatched", dispatchId: id }),
      ],
    },
  };
}

/**
 * Close an open dispatch of the current stage entry as interrupted, because
 * a dispatch replaces it (`by`, absent when that dispatch was refused).
 * Returns the run, or why it cannot be superseded.
 */
function interrupt(
  run: RunRecord,
  target: number,
  by: number | undefined,
  actor: Actor,
  env: Env,
): RunRecord | { reason: string } {
  const index = run.dispatches.findIndex((d) => d.id === target);
  if (index === -1) return { reason: `no dispatch ${target} to supersede` };
  const dispatch = run.dispatches[index];
  if (
    dispatch.era !== run.era || dispatch.stage !== run.stage ||
    dispatch.cycle !== currentCycle(run)
  ) {
    return {
      reason: `dispatch ${target} is not in the current stage and cycle; ` +
        "only an open dispatch of this stage entry can be superseded",
    };
  }
  if (dispatch.outcome !== undefined) {
    return {
      reason: `dispatch ${target} is already closed ` +
        `(${dispatch.outcome.value}); only an open dispatch can be superseded`,
    };
  }
  return closeDispatch(run, index, "interrupted", undefined, by, actor, env);
}

function closeDispatch(
  run: RunRecord,
  index: number,
  value: DispatchOutcomeValue,
  reason: string | undefined,
  supersededBy: number | undefined,
  actor: Actor,
  env: Env,
): RunRecord {
  const dispatches = [...run.dispatches];
  const dispatchId = dispatches[index].id;
  dispatches[index] = {
    ...dispatches[index],
    outcome: {
      value,
      at: env.now(),
      actor,
      ...(reason !== undefined ? { reason } : {}),
      ...(supersededBy !== undefined ? { supersededBy } : {}),
    },
  };
  return {
    ...run,
    dispatches,
    journal: [
      ...run.journal,
      journal(run, actor, env, {
        type: "outcome",
        dispatchId,
        outcome: value,
        ...(supersededBy !== undefined ? { supersededBy } : {}),
      }),
    ],
  };
}

/**
 * Record how a dispatch ended. Like usage, the outcome is often known after
 * the run has moved on, so the dispatch is named by id. A dispatch takes one
 * outcome, once.
 */
export function recordOutcome(
  run: RunRecord,
  dispatchId: number,
  value: DispatchOutcomeValue,
  reason: string | undefined,
  actor: Actor,
  env: Env,
): OpResult<number> {
  const index = run.dispatches.findIndex((d) => d.id === dispatchId);
  if (index === -1) return refuse(`no dispatch ${dispatchId}`);
  const existing = run.dispatches[index].outcome;
  if (existing !== undefined) {
    return refuse(
      `dispatch ${dispatchId} already has an outcome (${existing.value})`,
    );
  }
  return {
    ok: true,
    value: dispatchId,
    run: closeDispatch(run, index, value, reason, undefined, actor, env),
  };
}

/**
 * Why a checkpoint cannot be written for a dispatch, or null. Only the open,
 * latest dispatch of the current stage entry takes checkpoints: work a later
 * dispatch replaced cannot overwrite the retry's state, and nothing would ever
 * resume one written for an entry the work item has left.
 */
export function checkpointRefusal(
  run: RunRecord,
  dispatchId: number,
): string | null {
  const inactive = requireActive(run);
  if (inactive !== null) return inactive;
  const dispatch = run.dispatches.find((d) => d.id === dispatchId);
  if (dispatch === undefined) return `no dispatch ${dispatchId}`;
  if (
    dispatch.era !== run.era || dispatch.stage !== run.stage ||
    dispatch.cycle !== currentCycle(run)
  ) {
    return `dispatch ${dispatchId} is not in the current stage and cycle; ` +
      "nothing would resume from its checkpoint";
  }
  if (dispatch.outcome !== undefined) {
    return `dispatch ${dispatchId} is closed (${dispatch.outcome.value}); ` +
      "only an open dispatch takes checkpoints";
  }
  const later = run.dispatches.find((d) =>
    d.id > dispatchId && d.era === dispatch.era &&
    d.stage === dispatch.stage && d.cycle === dispatch.cycle
  );
  if (later !== undefined) {
    return `dispatch ${later.id} has replaced dispatch ${dispatchId} in ` +
      `stage '${dispatch.stage}' cycle ${dispatch.cycle}`;
  }
  return null;
}

/**
 * Index a checkpoint payload already written for a dispatch. Refused as
 * checkpointRefusal says; the payload then stays unreferenced, so ignored.
 */
export function recordCheckpoint(
  run: RunRecord,
  dispatchId: number,
  ref: Omit<CheckpointRef, "at">,
  actor: Actor,
  env: Env,
): OpResult<number> {
  const refused = checkpointRefusal(run, dispatchId);
  if (refused !== null) return refuse(refused);
  const dispatches = run.dispatches.map((d) =>
    d.id === dispatchId ? { ...d, checkpoint: { ...ref, at: env.now() } } : d
  );
  return {
    ok: true,
    value: ref.version,
    run: {
      ...run,
      dispatches,
      journal: [
        ...run.journal,
        journal(run, actor, env, {
          type: "checkpoint",
          dispatchId,
          version: ref.version,
        }),
      ],
    },
  };
}

/** The latest checkpoint an earlier dispatch of the current stage entry
 * wrote: what the next dispatch resumes from. */
export function resumeCheckpoint(
  run: RunRecord,
): { dispatchId: number; checkpoint: CheckpointRef } | undefined {
  const cycle = currentCycle(run);
  for (let i = run.dispatches.length - 1; i >= 0; i--) {
    const d = run.dispatches[i];
    if (d.era !== run.era || d.stage !== run.stage || d.cycle !== cycle) {
      continue;
    }
    if (d.checkpoint !== undefined) {
      return { dispatchId: d.id, checkpoint: d.checkpoint };
    }
  }
  return undefined;
}

/**
 * The products the stage's work records, by kind and name: its artifacts,
 * its evidence not recorded by a person, and its resultEvidence. The same
 * list, in the same order, as the packet's `products` (dispatch.ts); a test
 * holds the two together.
 */
export function stageWorkProducts(
  stage: StageSpec,
): { kind: ProductKind; name: string }[] {
  const products: { kind: ProductKind; name: string }[] = (
    stage.artifacts ?? []
  ).map((spec) => ({ kind: "artifact", name: spec.name }));
  for (const spec of stage.evidence ?? []) {
    if (spec.recordedBy === "person") continue;
    products.push({ kind: "evidence", name: spec.name });
  }
  const result = stage.work?.resultEvidence;
  if (
    result !== undefined &&
    !(stage.evidence ?? []).some((spec) => spec.name === result)
  ) {
    products.push({ kind: "evidence", name: result });
  }
  return products;
}

/** The product a gate needs recorded, when it names one. */
function gateProduct(
  gate: GateSpec,
): { kind: ProductKind; name: string } | undefined {
  switch (gate.type) {
    case "artifact-exists":
    case "artifact-fresh":
    case "findings-clear":
    case "findings-open":
      return { kind: "artifact", name: gate.config.artifact };
    case "evidence-recorded":
      return { kind: "evidence", name: gate.config.name };
    default:
      return undefined;
  }
}

/**
 * For each of the stage's own exits (global ones aside), the products of the
 * stage's work its gates need recorded. An exit that needs none of them is
 * left out. A stage's products are often alternatives (a plan, or the
 * duplicate-of that only the duplicate exit needs), so the work is done when
 * one way out has what it needs, not when every product is recorded.
 */
export function workProductsByExit(
  stage: StageSpec,
): { exit: string; products: { kind: ProductKind; name: string }[] }[] {
  const work = new Set(
    stageWorkProducts(stage).map((p) => `${p.kind}:${p.name}`),
  );
  return (stage.transitions ?? []).flatMap((t) => {
    const seen = new Set<string>();
    const products = (t.gates ?? []).flatMap((g) => {
      const p = gateProduct(g);
      if (p === undefined) return [];
      const id = `${p.kind}:${p.name}`;
      if (!work.has(id) || seen.has(id)) return [];
      seen.add(id);
      return [p];
    });
    return products.length > 0 ? [{ exit: t.name, products }] : [];
  });
}

/**
 * Close a dispatch as succeeded once its work is recorded: for one of the
 * stage's own exits whose needs no other exit's include and exceed, every
 * product of the stage's work its gates need has been accepted in this stage
 * entry since the dispatch was opened, or, when no exit gates on any of them,
 * every one of them has (swamp-club #5032). A dispatch that sent subagents
 * also waits for every product their prompts told them to write. Whether the
 * exit is then ready (a finding, an approval) is not the work's to decide.
 *
 * So work that leaves by a narrower exit is not closed here: when the checks
 * record a failure, the failed exit's needs (checks) are met, but passed needs
 * checks and quality, so the dispatch stays open. The driver closes it with
 * record_outcome (failed); otherwise it is left open when the stage moves on,
 * as every dispatch was before this rule.
 *
 * The dispatch is the one a product write names, or, when it names none
 * (interactive work and a call's result evidence carry no usage, so no
 * dispatchId), the entry's only open one.
 * Applied after a product is accepted, in the same commit. A dispatch that
 * already has an outcome or belongs to another entry, a stage whose work
 * records no product, and work still owed leave the run as it is.
 *
 * The outcome is how the dispatch ended; its usage (#4949) is separate. A
 * product write carries its usage and may close it, record_usage never
 * closes, and record_outcome stays for failed, interrupted, or work that
 * records no product.
 */
export function closeIfRecorded(
  run: RunRecord,
  definition: FactoryDefinition,
  dispatchId: number | undefined,
  actor: Actor,
  env: Env,
): RunRecord {
  const stage = findStage(definition, run.stage);
  if (stage === undefined || run.status !== "active") return run;
  const open = openDispatches(run);
  const target = dispatchId !== undefined
    ? open.find((d) => d.id === dispatchId)
    : open.length === 1
    ? open[0]
    : undefined;
  if (target === undefined) return run;
  const opened = run.journal.findIndex((e) =>
    e.type === "dispatched" && e.dispatchId === target.id
  );
  if (opened === -1) return run;
  const since = new Set(
    run.journal.slice(opened + 1).flatMap((e) =>
      e.type === "recorded" && e.era === run.era && e.stage === run.stage &&
        e.cycle === target.cycle
        ? [`${e.kind}:${e.name}`]
        : []
    ),
  );
  const recorded = (products: { kind: ProductKind; name: string }[]) =>
    products.length > 0 &&
    products.every((p) => since.has(`${p.kind}:${p.name}`));
  const byExit = workProductsByExit(stage).map(({ products }) =>
    products.map((p) => `${p.kind}:${p.name}`)
  );
  // An exit whose needs another exit's include and exceed (failed needs
  // checks; passed needs checks and quality) does not end the work: the
  // checks alone may be half of it.
  const widest = byExit.filter((ids) =>
    !byExit.some((other) =>
      other.length > ids.length && ids.every((id) => other.includes(id))
    )
  );
  // With no exit gating on the work's products (a call stage whose exits
  // check an approval, say), the work is all of them.
  const done = widest.length > 0
    ? widest.some((ids) => ids.every((id) => since.has(id)))
    : recorded(stageWorkProducts(stage));
  if (!done) return run;
  // Subagents were each told which products to write: one exit's needs met
  // by the first of them is not the end of the others' work, and closing
  // would drop their prompts from the stage read while they still matter.
  // resultPaths is keyed by product name alone; that is enough, since a
  // definition refuses a name used by both an artifact and evidence
  // (definition_schema.ts, "names both an artifact and evidence").
  const sentNames = new Set(
    (target.subagentPrompts ?? []).flatMap((s) => Object.keys(s.resultPaths)),
  );
  if (
    sentNames.size > 0 &&
    !stageWorkProducts(stage).every((p) =>
      !sentNames.has(p.name) || since.has(`${p.kind}:${p.name}`)
    )
  ) {
    return run;
  }
  const index = run.dispatches.findIndex((d) => d.id === target.id);
  return closeDispatch(
    run,
    index,
    "succeeded",
    undefined,
    undefined,
    actor,
    env,
  );
}

/** The open dispatches of the current stage entry, optionally one driver's. */
export function openDispatches(
  run: RunRecord,
  driverId?: string,
): RunRecord["dispatches"] {
  if (run.status !== "active") return [];
  const cycle = currentCycle(run);
  return run.dispatches.filter((d) =>
    d.era === run.era && d.stage === run.stage && d.cycle === cycle &&
    d.outcome === undefined &&
    (driverId === undefined || d.driverId === driverId)
  );
}

/**
 * Attach reported token usage to a dispatch. Usage is known only after the
 * work, often after the run has moved on, so the dispatch is named by id.
 * A dispatch stage's dispatch takes one report per subagent, each naming it
 * when there are several; any other dispatch takes one (dispatch_usage.ts).
 * With `currentEntry`, as on a product write, the dispatch must belong to the
 * stage entry the work item is in.
 */
export function recordUsage(
  run: RunRecord,
  dispatchId: number,
  reports: UsageReport | UsageReport[],
  actor: Actor,
  env: Env,
  options: { currentEntry?: boolean } = {},
): OpResult<number> {
  const index = run.dispatches.findIndex((d) => d.id === dispatchId);
  if (index === -1) return refuse(`no dispatch ${dispatchId}`);
  const dispatch = run.dispatches[index];
  if (
    options.currentEntry === true &&
    (dispatch.era !== run.era || dispatch.stage !== run.stage ||
      dispatch.cycle !== currentCycle(run))
  ) {
    return refuse(
      `dispatch ${dispatchId} is not in the current stage and cycle; ` +
        "a product write carries only its own dispatch's usage (record_usage " +
        "takes usage for an earlier one)",
    );
  }
  const attached = attachUsage(
    dispatch,
    Array.isArray(reports) ? reports : [reports],
  );
  if (!attached.ok) return refuse(attached.reason);
  const dispatches = [...run.dispatches];
  dispatches[index] = attached.dispatch;
  return {
    ok: true,
    value: dispatchId,
    run: {
      ...run,
      dispatches,
      journal: [
        ...run.journal,
        journal(run, actor, env, {
          type: "usage",
          dispatchId,
          ...(attached.subagents !== undefined
            ? { subagents: attached.subagents }
            : {}),
        }),
      ],
    },
  };
}

// --- approvals ---------------------------------------------------------------

/** Human-approval gate ids a decision may name from the current stage. */
function approvalGatesFrom(
  definition: FactoryDefinition,
  stage: StageSpec,
): Set<string> {
  const ids = new Set<string>();
  for (const t of transitionsFrom(definition, stage)) {
    for (const gate of t.gates ?? []) {
      if (gate.type === "human-approval") ids.add(gate.config.id);
    }
  }
  return ids;
}

export interface ApprovalInput {
  gateId: string;
  decision: "approve" | "decline";
  note?: string;
}

/**
 * Record one approval decision, bound to the version and digest of every
 * product in the era: what a person approves is usually declared on an
 * earlier stage (plan-approval is decided on plan-review about the plan).
 */
export function recordApproval(
  run: RunRecord,
  definition: FactoryDefinition,
  expected: Expected,
  input: ApprovalInput,
  actor: Actor,
  env: Env,
): OpResult<number> {
  const inactive = requireActive(run);
  if (inactive !== null) return refuse(inactive);
  const stale = checkExpected(run, expected);
  if (stale !== null) return refuse(stale);
  const gates = approvalGatesFrom(definition, stageOf(definition, run));
  if (!gates.has(input.gateId)) {
    return refuse(
      `no human-approval gate '${input.gateId}' on the ways out of stage '${run.stage}'` +
        (gates.size > 0 ? ` (there is: ${[...gates].join(", ")})` : ""),
    );
  }
  const snapshot = (
    index: Record<string, { version: number; digest: string }>,
  ) =>
    Object.fromEntries(
      Object.entries(index).map((
        [name, ref],
      ) => [name, { version: ref.version, digest: ref.digest }]),
    );
  const id = run.approvals.length + 1;
  const approval = {
    id,
    gateId: input.gateId,
    decision: input.decision,
    ...(input.note !== undefined ? { note: input.note } : {}),
    era: run.era,
    stage: run.stage,
    cycle: currentCycle(run),
    at: env.now(),
    actor,
    products: {
      artifacts: snapshot(run.products.artifacts),
      evidence: snapshot(run.products.evidence),
    },
  };
  return {
    ok: true,
    value: id,
    run: {
      ...run,
      approvals: [...run.approvals, approval],
      journal: [
        ...run.journal,
        journal(run, actor, env, {
          type: "approval",
          approvalId: id,
          gateId: input.gateId,
          decision: input.decision,
        }),
      ],
    },
  };
}

// --- circuit breakers ----------------------------------------------------------

export interface Limit {
  /** Entries into the stage so far (cycle limit), or dispatches in this
   * stage and cycle (dispatch cap). */
  count: number;
  /** The factory definition's limit. */
  limit: number;
  /** Overrides granted in this era; each adds one. */
  granted: number;
  /** Whether one more is allowed. */
  allowed: boolean;
  /** For the dispatch cap: interrupted dispatches in this stage and cycle,
   * which `count` leaves out, and the definition's limit on them. */
  interruptions?: { count: number; limit: number };
}

/**
 * Whether the run may enter a stage once more: its maxCycles plus every cycle
 * override granted for it in this era. Grants accumulate; none resets the
 * count.
 */
export function cycleLimit(
  run: RunRecord,
  definition: FactoryDefinition,
  stageId: string,
): Limit {
  const stage = findStage(definition, stageId);
  if (stage === undefined) throw new Error(`no stage '${stageId}'`);
  const count = run.entries[stageId] ?? 0;
  const limit = maxCyclesFor(stage);
  const granted =
    run.overrides.filter((o) =>
      o.era === run.era && o.kind === "cycle" && o.stage === stageId &&
      o.transition === undefined
    ).length;
  return { count, limit, granted, allowed: count + 1 <= limit + granted };
}

/**
 * Whether the run may take a stage's exit once more: the exit's maxCycles plus
 * every cycle override granted for that exit in this era. The count is the
 * exit's `advanced` events in this era, which record the stage left and the
 * exit taken (swamp-club #5093). Null when the exit has no maxCycles.
 */
export function exitCycleLimit(
  run: RunRecord,
  stageId: string,
  transition: TransitionSpec,
): Limit | null {
  if (transition.maxCycles === undefined) return null;
  const count =
    run.journal.filter((e) =>
      e.type === "advanced" && e.era === run.era && e.stage === stageId &&
      e.transition === transition.name
    ).length;
  const granted =
    run.overrides.filter((o) =>
      o.era === run.era && o.kind === "cycle" && o.stage === stageId &&
      o.transition === transition.name
    ).length;
  const limit = transition.maxCycles;
  return { count, limit, granted, allowed: count + 1 <= limit + granted };
}

/** The limits a transition out of the run's current stage is subject to. */
export interface ExitLimits {
  /** The cycle limit of the stage it enters; null for a global transition. */
  stage: Limit | null;
  /** The exit's own maxCycles; null when it has none. */
  exit: Limit | null;
}

/**
 * Both limits on taking a transition from the run's current stage: the stage
 * it enters (cycleLimitFor) and the exit's own (exitCycleLimit). Advance
 * needs both open.
 */
export function exitLimits(
  run: RunRecord,
  definition: FactoryDefinition,
  transition: TransitionSpec,
): ExitLimits {
  // A global transition never has maxCycles (the schema refuses it).
  return {
    stage: cycleLimitFor(run, definition, transition),
    exit: exitCycleLimit(run, run.stage, transition),
  };
}

/** The closed limits on a transition from the run's current stage: the
 * exit's own first, then the stage it enters. Empty when it may be taken. */
export function closedLimits(
  run: RunRecord,
  definition: FactoryDefinition,
  transition: TransitionSpec,
): Array<{ on: "exit" | "stage"; limit: Limit }> {
  const { stage, exit } = exitLimits(run, definition, transition);
  return [
    ...(exit !== null && !exit.allowed
      ? [{ on: "exit" as const, limit: exit }]
      : []),
    ...(stage !== null && !stage.allowed
      ? [{ on: "stage" as const, limit: stage }]
      : []),
  ];
}

/** Why taking an exit is refused by its own limit, for the refusal and the
 * status view. */
export function exitCycleLimitMessage(
  transition: string,
  limit: Limit,
): string {
  return `exit '${transition}' has been taken ` +
    `${limit.count} time(s) in this era, its limit is ${limit.limit}` +
    (limit.granted > 0 ? ` plus ${limit.granted} granted` : "") +
    `; a person must grant a cycle override for exit '${transition}' to ` +
    "take it again";
}

/**
 * The cycle limit a transition is subject to, or null for a global
 * transition. Global transitions are escape hatches (abort, escalate); a
 * limit on the stage they lead to must never close the way out. Recognised by
 * identity against the factory definition's own list, not by name.
 */
export function cycleLimitFor(
  run: RunRecord,
  definition: FactoryDefinition,
  transition: TransitionSpec,
): Limit | null {
  if ((definition.globalTransitions ?? []).includes(transition)) return null;
  return cycleLimit(run, definition, transition.to);
}

/** Why entering a stage is refused, for the refusal and the status view. */
export function cycleLimitMessage(stage: string, limit: Limit): string {
  return `stage '${stage}' has been entered ${limit.count} time(s) in this ` +
    `era, its limit is ${limit.limit}` +
    (limit.granted > 0 ? ` plus ${limit.granted} granted` : "") +
    `; a person must grant a cycle override for '${stage}' to enter it again`;
}

/** Why one more dispatch is refused, for the refusal. */
export function dispatchCapMessage(run: RunRecord, cap: Limit): string {
  if (cap.interruptions !== undefined && overInterruptions(cap)) {
    return `restart loop suspected: stage '${run.stage}' cycle ${
      currentCycle(run)
    } has had ${cap.interruptions.count} interrupted dispatch(es), its ` +
      `limit is ${cap.interruptions.limit}` +
      (cap.granted > 0 ? ` plus ${cap.granted} granted` : "") +
      "; a person must grant a dispatch override to dispatch again";
  }
  return `runaway loop suspected: stage '${run.stage}' cycle ${
    currentCycle(run)
  } has had ${cap.count} dispatch(es), its limit is ${cap.limit}` +
    (cap.granted > 0 ? ` plus ${cap.granted} granted` : "") +
    "; a person must grant a dispatch override to dispatch again";
}

/** Whether the interruption cap is what refuses one more dispatch. */
export function overInterruptions(cap: Limit): boolean {
  return cap.interruptions !== undefined &&
    cap.interruptions.count > cap.interruptions.limit + cap.granted;
}

/**
 * Whether the current stage and cycle may take one more dispatch. Interrupted
 * dispatches do not count against maxDispatchesPerCycle, but past
 * maxInterruptionsPerCycle of them no dispatch is allowed either. A dispatch
 * override adds one to both limits. With nothing interrupted this is the
 * plain dispatch cap.
 */
export function dispatchCap(
  run: RunRecord,
  definition: FactoryDefinition,
): Limit {
  const cycle = currentCycle(run);
  const entry = run.dispatches.filter((d) =>
    d.era === run.era && d.stage === run.stage && d.cycle === cycle
  );
  const interrupted =
    entry.filter((d) => d.outcome?.value === "interrupted").length;
  const count = entry.length - interrupted;
  const stage = stageOf(definition, run);
  const limit = maxDispatchesFor(stage);
  const interruptionLimit = maxInterruptionsFor(stage);
  const granted =
    run.overrides.filter((o) =>
      o.era === run.era && o.kind === "dispatch" && o.stage === run.stage &&
      o.cycle === cycle
    ).length;
  return {
    count,
    limit,
    granted,
    allowed: count + 1 <= limit + granted &&
      interrupted <= interruptionLimit + granted,
    interruptions: { count: interrupted, limit: interruptionLimit },
  };
}

type AwaitingEvent = Extract<JournalEvent, { type: "awaiting" }>;

/** The `awaiting` event the journal last recorded in the current stage
 * entry, if any. */
export function lastAwaitingEvent(run: RunRecord): AwaitingEvent | undefined {
  const cycle = currentCycle(run);
  for (let i = run.journal.length - 1; i >= 0; i--) {
    const e = run.journal[i];
    if (e.era !== run.era || e.stage !== run.stage || e.cycle !== cycle) {
      continue;
    }
    if (e.type === "awaiting") return e;
  }
  return undefined;
}

/**
 * The park the stage entry's last `awaiting` event recorded, while it still
 * stands: the cap refuses one more dispatch, and no dispatch override has
 * been granted since it was written (a grant is the only thing that changes
 * `granted`, and a dispatch needs one once parked).
 */
export function currentPark(
  run: RunRecord,
  cap: Limit,
): DispatchOverrideHold | undefined {
  const hold = lastAwaitingEvent(run)?.dispatchOverride;
  if (hold === undefined || cap.allowed || hold.granted !== cap.granted) {
    return undefined;
  }
  return hold;
}

/**
 * Park the stage entry at its dispatch cap: an `awaiting` event that keeps
 * the exits already held by a person and adds the dispatch override hold.
 * Committed by a dispatch the cap refused, so the stop a person must end is
 * in the journal, its metrics and its tracker; the commit's own awaiting
 * check then carries the hold until a grant lets one more dispatch through.
 * Refused, so nothing is written, when the caller's view is stale, the cap
 * allows a dispatch, or the entry is parked already.
 *
 * A refused dispatch that superseded an open one still closes it as
 * interrupted (`supersedes`): that is a fact the driver asserts, and the caps
 * were judged with it closed. Committing it keeps the stored run refusing, so
 * the park stands, and a driver's scan does not find the dispatch again.
 * When the entry is parked already, only the close is written.
 */
export function parkAtDispatchCap(
  run: RunRecord,
  definition: FactoryDefinition,
  expected: Expected,
  actor: Actor,
  env: Env,
  supersedes?: number,
): OpResult<Limit> {
  const inactive = requireActive(run);
  if (inactive !== null) return refuse(inactive);
  const stale = checkExpected(run, expected);
  if (stale !== null) return refuse(stale);
  let base = run;
  if (supersedes !== undefined) {
    const closed = interrupt(run, supersedes, undefined, actor, env);
    if (!("dispatches" in closed)) return refuse(closed.reason);
    base = closed;
  }
  const cap = dispatchCap(base, definition);
  if (cap.allowed) {
    return refuse(`stage '${run.stage}' may take one more dispatch`);
  }
  if (currentPark(base, cap) !== undefined) {
    return base === run
      ? refuse(`stage '${run.stage}' is already parked at its dispatch cap`)
      : { ok: true, value: cap, run: base };
  }
  const last = lastAwaitingEvent(base);
  const interruptions = overInterruptions(cap) ? cap.interruptions : undefined;
  return {
    ok: true,
    value: cap,
    run: {
      ...base,
      journal: [
        ...base.journal,
        journal(run, actor, env, {
          type: "awaiting",
          exits: last?.exits ?? [],
          dispatchOverride: {
            count: cap.count,
            limit: cap.limit,
            granted: cap.granted,
            ...(interruptions !== undefined ? { interruptions } : {}),
          },
        }),
      ],
    },
  };
}

export type OverrideInput =
  /** A cycle override for entering `stage`, or, with `transition`, for that
   * exit of `stage` (the current stage when `stage` is absent). */
  | { kind: "cycle"; stage?: string; transition?: string; note?: string }
  | { kind: "dispatch"; note?: string };

/**
 * Record a person's override: one more entry into a stage, or one more
 * dispatch in the current stage and cycle. Overrides are records of their
 * own, never an approval id with a reserved prefix, so no id ends up in a
 * path or a shell word (#2290).
 */
export function grantOverride(
  run: RunRecord,
  definition: FactoryDefinition,
  expected: Expected,
  input: OverrideInput,
  actor: Actor,
  env: Env,
): OpResult<number> {
  const inactive = requireActive(run);
  if (inactive !== null) return refuse(inactive);
  const stale = checkExpected(run, expected);
  if (stale !== null) return refuse(stale);
  if (
    input.kind === "cycle" && input.stage === undefined &&
    input.transition === undefined
  ) {
    return refuse(
      "a cycle override names the stage to enter, or an exit with " +
        "transition: --input stage=<id> or --input transition=<exit>",
    );
  }
  const stage = input.kind === "cycle" ? input.stage ?? run.stage : run.stage;
  const spec = findStage(definition, stage);
  if (spec === undefined) {
    return refuse(`no stage '${stage}' to grant a ${input.kind} override for`);
  }
  const transition = input.kind === "cycle" ? input.transition : undefined;
  if (transition !== undefined) {
    const exit = (spec.transitions ?? []).find((t) => t.name === transition);
    if (exit === undefined) {
      return refuse(
        `stage '${stage}' has no exit '${transition}' to grant a cycle ` +
          `override for (there is: ${
            (spec.transitions ?? []).map((t) => t.name).join(", ") || "none"
          })`,
      );
    }
    if (exit.maxCycles === undefined) {
      return refuse(
        `exit '${transition}' of stage '${stage}' has no maxCycles of its ` +
          `own; grant a cycle override for stage '${exit.to}' instead`,
      );
    }
  }
  const id = run.overrides.length + 1;
  const override = {
    id,
    kind: input.kind,
    stage,
    ...(input.kind === "dispatch" ? { cycle: currentCycle(run) } : {}),
    ...(transition !== undefined ? { transition } : {}),
    ...(input.note !== undefined ? { note: input.note } : {}),
    era: run.era,
    at: env.now(),
    actor,
  };
  return {
    ok: true,
    value: id,
    run: {
      ...run,
      overrides: [...run.overrides, override],
      journal: [
        ...run.journal,
        journal(run, actor, env, {
          type: "override",
          overrideId: id,
          kind: input.kind,
          for: stage,
          ...(transition !== undefined ? { transition } : {}),
        }),
      ],
    },
  };
}

// --- onEnter (swamp-club #5095) -----------------------------------------------

/** The idempotency key of the stage entry the run is in: the same on every
 * retry, new after a reset brings the work item back to the stage. */
export function onEnterKey(run: RunRecord): string {
  return `${run.key}:${run.era}:${run.stage}:${currentCycle(run)}`;
}

export interface OnEnterDue {
  key: string;
  spec: OnEnterSpec;
  /** The last attempt for this entry, when there was one. */
  last?: Extract<JournalEvent, { type: "on_enter" }>;
}

/** The latest onEnter event for the run's current stage entry. */
export function lastOnEnter(
  run: RunRecord,
): Extract<JournalEvent, { type: "on_enter" }> | undefined {
  const key = onEnterKey(run);
  for (let i = run.journal.length - 1; i >= 0; i--) {
    const event = run.journal[i];
    if (event.type === "on_enter" && event.key === key) return event;
  }
  return undefined;
}

/** The terminal stage's onEnter call when it has not yet succeeded for the
 * stage entry the run is in; null when there is none or it has. */
export function onEnterDue(
  run: RunRecord,
  definition: FactoryDefinition,
): OnEnterDue | null {
  if (run.status !== "terminal") return null;
  const spec = findStage(definition, run.stage)?.onEnter;
  if (spec === undefined) return null;
  const key = onEnterKey(run);
  if (
    run.journal.some((e) =>
      e.type === "on_enter" && e.key === key && e.outcome === "succeeded"
    )
  ) {
    return null;
  }
  const last = lastOnEnter(run);
  return { key, spec, ...(last !== undefined ? { last } : {}) };
}

export interface OnEnterRecord {
  key: string;
  target: string;
  outcome: OnEnterOutcome;
  reason?: string;
}

/** Journal how an onEnter call went. Allowed on a finished run, since that is
 * where the call runs; refused unless the call is still due for that key. */
export function recordOnEnter(
  run: RunRecord,
  definition: FactoryDefinition,
  input: OnEnterRecord,
  actor: Actor,
  env: Env,
): OpResult<string> {
  const due = onEnterDue(run, definition);
  if (due === null) {
    return refuse(
      `stage '${run.stage}' has no onEnter call waiting to be recorded`,
    );
  }
  if (due.key !== input.key) {
    return refuse(
      `onEnter ran for '${input.key}', but the work item is now at ` +
        `'${due.key}'`,
    );
  }
  return {
    ok: true,
    value: input.outcome,
    run: {
      ...run,
      journal: [
        ...run.journal,
        journal(run, actor, env, {
          type: "on_enter",
          key: input.key,
          target: input.target,
          outcome: input.outcome,
          ...(input.reason !== undefined && input.reason !== ""
            ? { reason: input.reason }
            : {}),
        }),
      ],
    },
  };
}

// --- advance -----------------------------------------------------------------

/** Decides whether a transition's gates pass. GW-5 supplies the real one. */
export type GateEvaluator = (
  run: RunRecord,
  transition: TransitionSpec,
) => Promise<{ pass: boolean; failures: string[] }>;

export interface AdvanceInput {
  transition: string;
  /** A manual transition moves only on an explicit human go. */
  manualConfirmed?: boolean;
}

/** Move along a transition from the current stage. */
export async function advance(
  run: RunRecord,
  definition: FactoryDefinition,
  expected: Expected,
  input: AdvanceInput,
  gates: GateEvaluator,
  actor: Actor,
  env: Env,
): Promise<OpResult<string>> {
  const inactive = requireActive(run);
  if (inactive !== null) return refuse(inactive);
  const stale = checkExpected(run, expected);
  if (stale !== null) return refuse(stale);
  const held = heldRefusal(run, "advancing");
  if (held !== null) return refuse(held);
  const available = transitionsFrom(definition, stageOf(definition, run));
  const transition = available.find((t) => t.name === input.transition);
  if (transition === undefined) {
    return refuse(
      `stage '${run.stage}' has no transition '${input.transition}' ` +
        `(there is: ${available.map((t) => t.name).join(", ") || "none"})`,
    );
  }
  if (transition.manual === true && input.manualConfirmed !== true) {
    return refuse(
      `transition '${transition.name}' is manual: a person must confirm it`,
    );
  }
  const limits = exitLimits(run, definition, transition);
  const closed = [
    ...(limits.exit !== null && !limits.exit.allowed
      ? [exitCycleLimitMessage(transition.name, limits.exit)]
      : []),
    ...(limits.stage !== null && !limits.stage.allowed
      ? [cycleLimitMessage(transition.to, limits.stage)]
      : []),
  ];
  if (closed.length > 0) return refuse(closed.join("; and "));
  const verdict = await gates(run, transition);
  if (!verdict.pass) {
    return refuse(
      `transition '${transition.name}' is not ready: ${
        verdict.failures.join("; ")
      }`,
    );
  }
  const to = transition.to;
  const target = findStage(definition, to);
  if (target === undefined) throw new Error(`no stage '${to}'`);
  const toCycle = (run.entries[to] ?? 0) + 1;
  const event = journal(run, actor, env, {
    type: "advanced",
    transition: transition.name,
    to,
    toCycle,
  });
  return {
    ok: true,
    value: to,
    run: {
      ...run,
      stage: to,
      status: target.terminal === true ? "terminal" : "active",
      entries: { ...run.entries, [to]: toCycle },
      journal: [...run.journal, event],
    },
  };
}
