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

import type { IncludeOrigin, IncludeSource } from "./includes.ts";
import { buildCelContext } from "./cel_context.ts";
import { buildDispatch } from "./dispatch.ts";
import {
  evaluateTransitions,
  type GateCheck,
  type TransitionReadiness,
} from "./gates.ts";
import { type FactoryDefinition, findStage } from "./definition_schema.ts";
import {
  currentHold,
  dispatchCap,
  type Env,
  holdBy,
  lastOnEnter,
  onEnterDue,
  onEnterKey,
  openDispatches,
} from "./run_ops.ts";
import type { OnEnterOutcome } from "./journal.ts";
import { heldDispatchOverride } from "./awaiting.ts";
import { currentCycle, type RunRecord } from "./run_record.ts";
import type { RunStore } from "./run_store.ts";

// ---------------------------------------------------------------------------
// A work item's status as data: what status prints, less the tracker's lag,
// which needs a method context. It reads only the run, the pinned definition
// and a store, so the status method and the studio's work-item route
// (studio_server.ts) give the same answer from the same code.
// ---------------------------------------------------------------------------

/** A run's pinned factory definition, checked against its digest. */
export interface Pinned {
  factory: string;
  digest: string;
  definition: FactoryDefinition;
  /** Where each included value's text came from, when the definition
   * includes files (includes.ts). */
  sources?: IncludeSource[];
  /** How the included files were read (factory_includes.ts). */
  includes?: IncludeOrigin;
}

/** The expectation a write passes back: where the caller believes the run is. */
export function expectationProps(run: RunRecord) {
  return {
    expectedStage: run.stage,
    expectedCycle: currentCycle(run),
    expectedEra: run.era,
  };
}

/**
 * An exit's human-approval gate ids, split by whether a person must decide
 * them now. A driver needs them to tell an exit a person must decide from one
 * it may take on its own, including once the gate is satisfied and the exit
 * shows ready. A conditional approval whose `when` is false is not required;
 * one whose `when` cannot be evaluated is, so the driver stops and asks.
 */
function humanGatesOf(gates: GateCheck[]): {
  humanGates: string[];
  humanGatesNotRequired: string[];
} {
  const ids = (required: boolean) =>
    gates.flatMap((g) =>
      g.gateId !== undefined && (g.required !== false) === required
        ? [g.gateId]
        : []
    );
  return { humanGates: ids(true), humanGatesNotRequired: ids(false) };
}

/**
 * The status of a run, with the transition readiness it was built from, so
 * a caller that shows both never evaluates the gates twice.
 */
export async function runStatus(
  run: RunRecord,
  pinned: Pinned,
  store: RunStore,
  env: Env,
) {
  const definition = pinned.definition;
  const context = await buildCelContext(run, store);
  const active = run.status === "active";
  const readiness: TransitionReadiness[] = active
    ? await evaluateTransitions(run, definition, store, env)
    : [];
  const park = heldDispatchOverride(run, definition);
  const held = active ? currentHold(run) : undefined;
  const view = {
    key: run.key,
    // A key no longer says what the work is, so the title goes beside it.
    title: run.title ?? null,
    definition: {
      factory: pinned.factory,
      digest: pinned.digest,
    },
    status: run.status,
    stage: run.stage,
    cycle: currentCycle(run),
    era: run.era,
    expected: expectationProps(run),
    dispatch: active ? buildDispatch(definition, run, context) : null,
    dispatchCap: active ? dispatchCap(run, definition) : null,
    /** Parked at the dispatch cap: a dispatch was refused, and the next one
     * waits on a person granting a dispatch override. */
    awaitingDispatchOverride: park !== undefined,
    /** Which cap the park is at: the interruption cap, when interrupted
     * dispatches are what refused. */
    parkedOn: park === undefined
      ? null
      : park.interruptions !== undefined
      ? "interruptions" as const
      : "dispatches" as const,
    /** A person's hold (swamp-club #5564): why, since when and who. While
     * it stands, dispatch, advance and reset are refused, and a driver
     * stops here until someone runs release. */
    hold: held === undefined
      ? null
      : { reason: held.reason, since: held.since, by: holdBy(held) },
    /** The open dispatches of this stage and cycle: work in flight, or work
     * that died and a driver has yet to supersede. */
    openDispatches: openDispatches(run).map((d) => ({
      id: d.id,
      at: d.at,
      driverId: d.driverId ?? null,
    })),
    exits: readiness.map((t) => ({
      name: t.name,
      to: t.to,
      manual: t.manual,
      ...humanGatesOf(t.gates),
      ready: t.ready,
      failures: t.failures,
    })),
    /** Evidence of this stage a person records, not its work. */
    personRecords: active
      ? (findStage(definition, run.stage)?.evidence ?? []).flatMap((spec) =>
        spec.recordedBy === "person" ? [spec.name] : []
      )
      : [],
    /** A terminal stage's onEnter call, when the stage declares one: whether
     * it is still due for this stage entry, and its last attempt. */
    onEnter: onEnterView(run, definition),
    validations: run.validations,
    products: run.products,
  };
  return { view, readiness };
}

export type RunStatus = Awaited<ReturnType<typeof runStatus>>["view"];

/** What status says of a terminal stage's onEnter call (swamp-club #5095). */
export interface OnEnterView {
  key: string;
  /** It has not succeeded for this stage entry. */
  due: boolean;
  last: {
    outcome: OnEnterOutcome;
    target: string;
    at: string;
    reason: string | null;
  } | null;
}

export function onEnterView(
  run: RunRecord,
  definition: FactoryDefinition,
): OnEnterView | null {
  if (run.status !== "terminal") return null;
  if (findStage(definition, run.stage)?.onEnter === undefined) return null;
  const last = lastOnEnter(run);
  return {
    key: onEnterKey(run),
    due: onEnterDue(run, definition) !== null,
    last: last === undefined ? null : {
      outcome: last.outcome,
      target: last.target,
      at: last.at,
      reason: last.reason ?? null,
    },
  };
}

/** The status line for a terminal stage's onEnter call, or null. */
export function onEnterStatusLine(view: OnEnterView | null): string | null {
  if (view === null) return null;
  const last = view.last;
  if (!view.due) return `  onEnter: ${last?.target ?? ""} succeeded`;
  if (last === null) {
    return "  onEnter: not run yet; run run_on_enter";
  }
  const how = last.outcome.replace("_", " ");
  return `  onEnter: ${last.target} ${how}` +
    (last.reason !== null ? ` (${last.reason})` : "") +
    "; run run_on_enter";
}

/**
 * How to close an open dispatch nobody will finish, worded as an option: a
 * line status and stage print when more than one dispatch is open or the
 * cap is reached with one open, the cases where a dead one costs a slot or
 * hides which is live (swamp-club #5032). Null otherwise.
 */
export function openDispatchCloseLine(
  open: { id: number }[],
  capped: boolean,
): string | null {
  if (open.length === 0 || (open.length === 1 && !capped)) return null;
  return "  an open dispatch nobody will finish closes with record_outcome " +
    "--input dispatchId=<id> --input outcome=failed (or interrupted, " +
    "which does not count against the dispatch cap)";
}
