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
import {
  cycleLimitLine,
  failureLine,
  type GateNeed,
  limitsClosedOf,
  type TransitionReadiness,
} from "./gates.ts";
import {
  type FactoryDefinition,
  findStage,
  resultRefusalOf,
} from "./definition_schema.ts";
import type { RunRecord } from "./run_record.ts";
import type { OnEnterView, RunStatus } from "./status_view.ts";

// ---------------------------------------------------------------------------
// The propulsion rule (the skill's rule 5) as data (swamp-club #5402). The
// next: line a write's short status and stage print is rendered from this
// record, so the line and the data a workflow branches on cannot disagree,
// and the record says nothing the line does not.
// ---------------------------------------------------------------------------

/** What the next step is. The first five are the driver's; person, wait,
 * held and terminal are not. */
export const NEXT_KINDS = [
  "advance",
  "dispatch",
  "finish-dispatch",
  "fix-dispatch",
  "on-enter",
  "person",
  "wait",
  "held",
  "terminal",
] as const;
export type NextKind = typeof NEXT_KINDS[number];

/** The kinds whose step is the driver's. */
export const DRIVER_KINDS: readonly NextKind[] = [
  "advance",
  "dispatch",
  "finish-dispatch",
  "fix-dispatch",
  "on-enter",
];

const NeedSchema = z.object({
  kind: z.enum(["artifact", "evidence", "approval"]),
  name: z.string(),
});

/** A decision open to a person, in the order the next: line names them. */
const DecisionSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("exit"),
    name: z.string(),
    manual: z.boolean(),
    global: z.boolean(),
  }),
  z.object({ kind: z.literal("approval"), name: z.string() }),
  z.object({ kind: z.literal("evidence"), name: z.string() }),
  /** The stage whose cycle limit closes a ready exit; with transition, that
   * exit of the stage `name` is closed by its own maxCycles. */
  z.object({
    kind: z.literal("cycle-override"),
    name: z.string(),
    transition: z.string().optional(),
  }),
  /** The dispatch cap is reached: its name is the cap a park is at,
   * interruptions or dispatches. */
  z.object({ kind: z.literal("dispatch-override"), name: z.string() }),
]);
export type Decision = z.infer<typeof DecisionSchema>;

/** The call a workflow or behavior stage runs: what dispatch would send, or,
 * with a dispatch open, what that dispatch recorded. */
const CallSchema = z.object({
  workflow: z.string().nullable(),
  behavior: z.string().nullable(),
  method: z.string().nullable(),
  inputs: z.record(z.string(), z.unknown()),
});
export type NextCall = z.infer<typeof CallSchema>;

/** The next record: the work item's next step, as the next: line says it. */
export const NextStepSchema = z.object({
  workItem: z.string(),
  status: z.enum(["active", "terminal"]),
  stage: z.string(),
  cycle: z.number(),
  expected: z.object({
    expectedStage: z.string(),
    expectedCycle: z.number(),
    expectedEra: z.string(),
  }),
  kind: z.enum(NEXT_KINDS),
  /** The exit to advance on, when the kind is advance. */
  transition: z.string().nullable(),
  /** The current stage's work mode, or null when it has no work or the work
   * item has finished. */
  mode: z.enum(["interactive", "dispatch", "workflow", "behavior"]).nullable(),
  /** For a workflow or behavior stage whose step is dispatch or
   * finish-dispatch: the call. */
  call: CallSchema.nullable(),
  /** The evidence that records the call's outcome, when the stage names one. */
  resultEvidence: z.string().nullable(),
  /** Why that evidence's own schema refuses the payload the drive-call
   * workflow records (status and runId), else null: drive leaves such a
   * stage alone rather than dispatch a call it cannot record (#5746).
   * Optional, so a record an earlier version wrote still reads. */
  resultRefused: z.string().nullable().optional(),
  /** The open dispatch the step names (finish-dispatch), else null. */
  openDispatch: z.object({
    id: z.number(),
    at: z.string(),
    driverId: z.string().nullable(),
  }).nullable(),
  /** What the open dispatch still owes, for finish-dispatch. */
  owed: z.array(NeedSchema),
  /** Every decision open to a person, each named once. */
  person: z.array(DecisionSchema),
  /** What the exits wait on when neither the driver nor a person can act. */
  waitsOn: z.array(NeedSchema),
  hold: z.object({ reason: z.string(), since: z.string(), by: z.string() })
    .nullable(),
  /** Why the packet cannot be built, for fix-dispatch. */
  problems: z.array(z.string()),
  /** The next: line itself. */
  text: z.string(),
});
export type NextStep = z.infer<typeof NextStepSchema>;

/** What the rule reads: the status view, as status_view and work_item_ops
 * build it. */
export interface NextView {
  key: string;
  status: "active" | "terminal";
  stage: string;
  cycle: number;
  expected: NextStep["expected"];
  hold: NextStep["hold"];
  exits: {
    name: string;
    to: string;
    manual: boolean;
    humanGates: string[];
    ready: boolean;
    needs: GateNeed[];
    escape: boolean;
    cycleLimited: boolean;
    /** Which limits close it: the exit's own, the stage's it enters. */
    limitedBy?: { exit: boolean; stage: boolean };
    /** Every gate of the exit passes: only its limits keep it closed. */
    gatesPass?: boolean;
    approvals: string[];
    onlyApprovals: boolean;
  }[];
  dispatch: {
    mode: "interactive" | "dispatch" | "workflow" | "behavior";
    ready: boolean;
    problems: string[];
    products: { kind: string; name: string }[];
    inputs?: Record<string, unknown>;
    workflow?: string;
    behavior?: { behaviorIdOrName: string; methodName: string };
  } | null;
  dispatchCap: { allowed: boolean } | null;
  awaitingDispatchOverride: boolean;
  parkedOn: "interruptions" | "dispatches" | null;
  openDispatches: { id: number; at: string; driverId: string | null }[];
  personRecords: string[];
  onEnter: OnEnterView | null;
}

/** An open dispatch's recorded call, for finish-dispatch. */
export interface RecordedCall {
  id: number;
  inputs: Record<string, unknown>;
  workflow?: string;
  behavior?: { behaviorIdOrName: string; methodName: string };
}

/**
 * Every plain need of the stage's exits that are not ready, each named once.
 * A global escape's (abandon's) are left out: its exit line still shows it
 * and its human gate. Actionable is what the next step may act on: a cycle-
 * limited exit opens only on a person's override, whatever is recorded, and
 * an approval opens nothing while its exit fails on another reason too.
 */
export function needsOf(view: NextView, actionable: boolean): GateNeed[] {
  const seen = new Set<string>();
  const out: GateNeed[] = [];
  for (const e of view.exits) {
    if (e.ready || e.escape) continue;
    if (actionable && e.cycleLimited) continue;
    for (const need of e.needs) {
      // The next step takes approvals from the exits themselves.
      if (actionable && need.kind === "approval") continue;
      const id = `${need.kind}:${need.name}`;
      if (seen.has(id)) continue;
      seen.add(id);
      out.push(need);
    }
  }
  return out;
}

export function needsText(needs: GateNeed[]): string {
  return (["artifact", "evidence", "approval"] as const).flatMap((kind) => {
    const names = needs.filter((n) => n.kind === kind).map((n) => n.name);
    return names.length > 0 ? [`${kind} ${names.join(", ")}`] : [];
  }).join("; ");
}

function callOf(
  source: {
    inputs?: Record<string, unknown>;
    workflow?: string;
    behavior?: { behaviorIdOrName: string; methodName: string };
  },
): NextCall {
  return {
    workflow: source.workflow ?? null,
    behavior: source.behavior?.behaviorIdOrName ?? null,
    method: source.behavior?.methodName ?? null,
    inputs: source.inputs ?? {},
  };
}

/**
 * The step the status points to, by the skill's rule 5, in two parts that
 * never hide each other: the driver's own step, if there is one, then every
 * decision open to a person. The driver's step is to advance on the one ready
 * exit that is neither manual, global nor human-gated, with no human-gated
 * exit ready; failing that, the stage's owed work: dispatch it, finish the
 * open dispatch, or fix a packet that cannot be built. A person's decisions
 * are every other ready exit (manual and global ones tagged), an approval
 * that is all that keeps its exit closed, the evidence a person records, a
 * cycle override and a dispatch override. With neither, it names what the
 * exits wait on. It never makes a person's decision the driver's.
 *
 * `recorded` gives an open dispatch's recorded call, and `resultEvidence`
 * the stage's, for the record's call fields; neither changes the answer.
 */
export function nextOf(
  view: NextView,
  extra: {
    resultEvidence?: string | null;
    resultRefused?: string | null;
    recorded?: (id: number) => RecordedCall | undefined;
  } = {},
): NextStep {
  const needs = needsOf(view, true);
  const active = view.status === "active";
  const mode = active ? view.dispatch?.mode ?? null : null;
  const isCall = mode === "workflow" || mode === "behavior";
  const record: NextStep = {
    workItem: view.key,
    status: view.status,
    stage: view.stage,
    cycle: view.cycle,
    expected: view.expected,
    kind: "wait",
    transition: null,
    mode,
    call: null,
    resultEvidence: active && isCall ? extra.resultEvidence ?? null : null,
    resultRefused: active && isCall ? extra.resultRefused ?? null : null,
    openDispatch: null,
    owed: [],
    person: [],
    waitsOn: [],
    hold: active ? view.hold : null,
    problems: [],
    text: "",
  };
  const done = (kind: NextKind): NextStep => {
    record.kind = kind;
    record.text = nextText(record, view.openDispatches.length > 0);
    return record;
  };
  if (!active) {
    return done(view.onEnter?.due === true ? "on-enter" : "terminal");
  }
  // A hold is a person's stop: nothing moves until someone releases it, so a
  // driver treats the work item as settled (swamp-club #5564).
  if (view.hold !== null) return done("held");

  const ready = view.exits.filter((e) => e.ready);
  const human = ready.filter((e) => e.humanGates.length > 0);
  // A global exit (abandon, abort) leaves the factory's path from any stage:
  // like a manual one it is the person's, even with no gate on it.
  const safe = ready.filter((e) =>
    !e.manual && !e.escape && e.humanGates.length === 0
  );
  const others = ready.filter((e) =>
    (e.manual || e.escape) && e.humanGates.length === 0
  );
  const exitDecision = (e: (typeof ready)[number]): Decision => ({
    kind: "exit",
    name: e.name,
    manual: e.manual,
    global: !e.manual && e.escape,
  });

  const workProducts = new Set(
    (view.dispatch?.products ?? []).map((p) => `${p.kind}:${p.name}`),
  );
  const owed = needs.filter((n) =>
    n.kind !== "approval" && workProducts.has(`${n.kind}:${n.name}`)
  );
  // The engine's own answer, which counts the interruption cap too.
  const capped = view.awaitingDispatchOverride ||
    (view.dispatchCap !== null && !view.dispatchCap.allowed);

  // The driver's step. With exits of its own to choose between, or one
  // beside a human-gated exit, the choice is the person's and there is none.
  let driver: NextKind | undefined;
  const choice = safe.length > 1 || (safe.length > 0 && human.length > 0);
  if (safe.length === 1 && human.length === 0) {
    driver = "advance";
    record.transition = safe[0].name;
  } else if (!choice && owed.length > 0 && !view.awaitingDispatchOverride) {
    // Only work still owed makes a packet that cannot be built the step: a
    // stage whose work is done waits on its person, not on a dispatch.
    if (view.dispatch !== null && !view.dispatch.ready) {
      driver = "fix-dispatch";
      record.problems = [...view.dispatch.problems];
    } else if (view.openDispatches.length > 0) {
      const open = view.openDispatches[view.openDispatches.length - 1];
      driver = "finish-dispatch";
      record.openDispatch = { ...open };
      record.owed = owed.map((n) => ({ kind: n.kind, name: n.name }));
      const recorded = extra.recorded?.(open.id);
      if (isCall && recorded !== undefined) record.call = callOf(recorded);
    } else if (!capped) {
      driver = "dispatch";
      if (isCall && view.dispatch !== null) {
        record.call = callOf(view.dispatch);
      }
    }
  }

  // Every decision open to a person, each named once.
  const approvals = [
    ...new Set(
      view.exits.flatMap((e) =>
        !e.ready && !e.escape && e.onlyApprovals ? e.approvals : []
      ),
    ),
  ];
  const byPerson = needs.filter((n) =>
    n.kind === "evidence" && view.personRecords.includes(n.name)
  );
  // A stage limit is named by the stage to enter; an exit's own limit by
  // the current stage and the exit (swamp-club #5093).
  const limited = view.exits.filter((e) =>
    !e.ready && !e.escape && e.cycleLimited
  );
  // An exit's override is a person's step only once its gates pass: until
  // the stage's work asks to take it again, nothing is waiting on it.
  const exitOverrides = limited.flatMap((e) =>
    e.limitedBy?.exit === true && e.gatesPass === true ? [e.name] : []
  );
  const cycleOverrides = [
    ...new Set(
      limited.flatMap((e) =>
        e.limitedBy?.exit === true && !e.limitedBy.stage ? [] : [e.to]
      ),
    ),
  ];
  record.person = [
    ...human.map(exitDecision),
    ...(choice ? safe.map(exitDecision) : []),
    ...approvals.map((id): Decision => ({ kind: "approval", name: id })),
    ...byPerson.map((n): Decision => ({ kind: "evidence", name: n.name })),
    ...others.map(exitDecision),
    ...exitOverrides.map((transition): Decision => ({
      kind: "cycle-override",
      name: view.stage,
      transition,
    })),
    ...cycleOverrides.map((to): Decision => ({
      kind: "cycle-override",
      name: to,
    })),
    ...(capped && driver === undefined
      ? [{
        kind: "dispatch-override" as const,
        name: view.parkedOn ?? "dispatches",
      }]
      : []),
  ];

  if (driver !== undefined) return done(driver);
  // With no exit of the stage's own ready, needs neither the work nor a
  // person records here (another stage's product, evidence the packet does
  // not list) are named: the exit lines say only "not ready".
  const ownReady = safe.length > 0 || human.length > 0;
  record.waitsOn = ownReady
    ? []
    : needs.filter((n) =>
      n.kind !== "approval" && !owed.includes(n) && !byPerson.includes(n)
    ).map((n) => ({ kind: n.kind, name: n.name }));
  return done(record.person.length > 0 ? "person" : "wait");
}

/** The next: line, rendered from the record. */
export function nextText(next: NextStep, dispatchOpen: boolean): string {
  switch (next.kind) {
    case "on-enter":
      return `the work item is ${next.status}, and its onEnter call has not ` +
        "succeeded; run run_on_enter";
    case "terminal":
      return `the work item is ${next.status}; run summary`;
    case "held":
      return `the work item is held by ${next.hold?.by ?? ""}: leave it; a ` +
        "person runs release to go on";
  }
  let driver: string | undefined;
  switch (next.kind) {
    case "advance":
      driver = `advance --input transition=${next.transition}`;
      break;
    case "fix-dispatch":
      driver = "fix what dispatch not ready names, then dispatch";
      break;
    case "finish-dispatch":
      driver = `finish open dispatch ${next.openDispatch?.id} and record ${
        next.owed.map((n) => `${n.kind} ${n.name}`).join(", ")
      }, or close it with record_outcome if abandoned`;
      break;
    case "dispatch":
      driver = "dispatch";
      break;
  }
  const cycleOverrides = next.person.filter((d) => d.kind === "cycle-override")
    .map((d) =>
      d.kind === "cycle-override" && d.transition !== undefined
        ? `exit '${d.transition}'`
        : `'${d.name}'`
    );
  const person = next.person.flatMap((d): string[] => {
    switch (d.kind) {
      case "exit":
        return [
          `exit ${d.name}${
            d.manual ? " (manual)" : d.global ? " (global)" : ""
          }`,
        ];
      case "approval":
        return [`approval ${d.name}`];
      case "evidence":
        return [`evidence ${d.name}`];
      case "cycle-override":
        // Named once, for every stage at its limit, where the first is.
        return d === next.person.find((x) => x.kind === "cycle-override")
          ? [`a cycle override for ${cycleOverrides.join(", ")}`]
          : [];
      case "dispatch-override":
        return [
          dispatchOpen
            ? "a dispatch override (the dispatch cap is reached; an " +
              "abandoned open dispatch frees its slot when closed with " +
              "record_outcome outcome=interrupted)"
            : "a dispatch override (the dispatch cap is reached)",
        ];
    }
  });
  const decides = person.length > 0
    ? `a person decides: ${person.join(", ")}`
    : undefined;
  if (driver !== undefined) {
    return decides !== undefined ? `${driver}; or ${decides}` : driver;
  }
  if (next.waitsOn.length > 0) {
    const waits = `no exit is ready: it waits on ${needsText(next.waitsOn)}`;
    return decides !== undefined ? `${waits}; or ${decides}` : waits;
  }
  return decides ?? "no exit is ready: act on the reasons above";
}

/**
 * An exit's failures split for a write's short status: the plain ones (a
 * product not recorded, an approval waited on) as what they wait on, and
 * every other failure as its line, built from the failing gates and the
 * cycle limit themselves, as status prints them.
 */
function failuresSplit(t: TransitionReadiness | undefined): {
  needs: GateNeed[];
  reasons: string[];
  escape: boolean;
  cycleLimited: boolean;
  limitedBy: { exit: boolean; stage: boolean };
  gatesPass: boolean;
  approvals: string[];
  onlyApprovals: boolean;
} {
  if (t === undefined) {
    return {
      needs: [],
      reasons: [],
      escape: false,
      cycleLimited: false,
      limitedBy: { exit: false, stage: false },
      gatesPass: true,
      approvals: [],
      onlyApprovals: false,
    };
  }
  const failing = t.gates.filter((g) => !g.pass);
  const limitLine = cycleLimitLine(t);
  type Gate = (typeof failing)[number];
  const isApproval = (g: Gate): g is Gate & { gateId: string } =>
    g.type === "human-approval" && g.conditionError !== true &&
    g.gateId !== undefined;
  return {
    // Every approval a person still has to give, plain or not (a decline,
    // one of several approvals, an approval gone stale), and whether those
    // are all that keeps the exit closed: only then can a person open it.
    approvals: failing.filter(isApproval).map((g) => g.gateId),
    onlyApprovals: failing.length > 0 && failing.every(isApproval) &&
      limitLine === undefined,
    needs: failing.flatMap((g) => g.needs !== undefined ? [g.needs] : []),
    reasons: [
      ...new Set(
        failing.flatMap((g) => g.needs === undefined ? [failureLine(g)] : []),
      ),
      ...(limitLine !== undefined ? [limitLine] : []),
    ],
    // A global escape (abandon) is open from every stage; its approval
    // waits on every stage, so it is not what the stage needs.
    escape: t.global,
    cycleLimited: limitLine !== undefined,
    limitedBy: limitsClosedOf(t),
    gatesPass: failing.length === 0,
  };
}

/** A run's status with each exit's failures split (failuresSplit): the view
 * the rule and the short status read. */
export function splitExits(
  view: RunStatus,
  readiness: TransitionReadiness[],
) {
  const byName = new Map(readiness.map((t) => [t.name, t]));
  return {
    ...view,
    exits: view.exits.map((e) => ({
      ...e,
      ...failuresSplit(byName.get(e.name)),
    })),
  };
}

/** The next step of a run, with its stage's resultEvidence and an open
 * dispatch's recorded call filled in. */
export function nextOfRun(
  run: RunRecord,
  definition: FactoryDefinition,
  view: NextView,
): NextStep {
  const stage = findStage(definition, run.stage);
  return nextOf(view, {
    resultEvidence: stage?.work?.resultEvidence ?? null,
    resultRefused: resultRefusalOf(stage),
    recorded: (id) => run.dispatches.find((d) => d.id === id),
  });
}
