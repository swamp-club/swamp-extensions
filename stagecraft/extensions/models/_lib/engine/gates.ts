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

import { canonicalJson, fieldAt, type Json } from "./canonical.ts";
import {
  buildCelContext,
  type CelContext,
  evaluateCel,
} from "./cel_context.ts";
import {
  DEFAULT_MIN_APPROVALS,
  type FactoryDefinition,
  findStage,
  type GateSpec,
  transitionsFrom,
  type TransitionSpec,
} from "./definition_schema.ts";
import { actorLabel } from "./journal.ts";
import { validateField } from "./payload_schema.ts";
import {
  cycleLimitMessage,
  type Env,
  exitCycleLimitMessage,
  exitLimits,
  type GateEvaluator,
  type Limit,
} from "./run_ops.ts";
import { type Approval, currentCycle, type RunRecord } from "./run_record.ts";
import type { RunStore } from "./run_store.ts";

// ---------------------------------------------------------------------------
// Gate evaluation. Every gate of a transition is evaluated, and every failure
// is returned, each saying which gate, what it needed and what it found, so a
// person or agent can see everything that stands in the way at once.
//
// Gates read the run record and the CEL context. A context that cannot be
// built (a payload failing its digest check) becomes a failure on each gate
// that needs it, never an exception out of advance.
// ---------------------------------------------------------------------------

export interface GateCheck {
  type: GateSpec["type"];
  pass: boolean;
  /** Why it failed: what the gate needed and what it found. */
  reason?: string;
  /** A human-approval gate's id. */
  gateId?: string;
  /** For a human-approval gate, whether a person must decide it now: false
   * only while its `when` is false. */
  required?: boolean;
  /** A human-approval gate whose `when` could not be evaluated. It counts as
   * required, but the fix is to the run data or the factory definition, not a
   * person's decision. */
  conditionError?: true;
  /** A failure that only waits on something plain: a product not recorded
   * yet, or a person's approval with nothing earlier to explain. A write's
   * short status names these once each instead of printing the reason;
   * every other failure's reason is printed as written. */
  needs?: GateNeed;
}

/** What a plain failure waits on: a product to record, or an approval. */
export interface GateNeed {
  kind: "artifact" | "evidence" | "approval";
  name: string;
}

interface GateInputs {
  run: RunRecord;
  definition: FactoryDefinition;
  context: CelContext | Error;
  now: Date;
}

/** Evaluate every gate of a transition against a run. */
export async function evaluateGates(
  run: RunRecord,
  definition: FactoryDefinition,
  transition: TransitionSpec,
  store: RunStore,
  env: Env,
): Promise<GateCheck[]> {
  const gates = transition.gates ?? [];
  if (gates.length === 0) return [];
  const context = await buildCelContext(run, store).catch((error) =>
    error instanceof Error ? error : new Error(String(error))
  );
  const inputs: GateInputs = {
    run,
    definition,
    context,
    now: new Date(env.now()),
  };
  return gates.map((gate) => evaluateGate(gate, inputs));
}

/** The evaluator GW-4's advance takes. */
export function makeGateEvaluator(
  definition: FactoryDefinition,
  store: RunStore,
  env: Env,
): GateEvaluator {
  return async (run, transition) => {
    const checks = await evaluateGates(run, definition, transition, store, env);
    const failures = failuresOf(checks);
    return { pass: failures.length === 0, failures };
  };
}

/**
 * The failing gates as lines a person reads, each line once: two gates that
 * read the same missing evidence fail with the same words, and saying it
 * twice adds nothing.
 */
function failuresOf(checks: GateCheck[]): string[] {
  return [
    ...new Set(checks.flatMap((c) => c.pass ? [] : [failureLine(c)])),
  ];
}

/** A failing gate as the line status prints: its type, then its reason. */
export function failureLine(check: GateCheck): string {
  return `${check.type}: ${check.reason}`;
}

/** The line a transition's closed cycle limit prints. */
export function cycleLimitLine(
  t: Pick<TransitionReadiness, "name" | "to" | "cycleLimit" | "exitLimit">,
): string | undefined {
  const closed = [
    ...(t.exitLimit !== undefined && !t.exitLimit.allowed
      ? [exitCycleLimitMessage(t.name, t.exitLimit)]
      : []),
    ...(t.cycleLimit !== null && !t.cycleLimit.allowed
      ? [cycleLimitMessage(t.to, t.cycleLimit)]
      : []),
  ];
  return closed.length > 0
    ? `cycle limit: ${closed.join("; and ")}`
    : undefined;
}

/** Which of an exit's limits are closed: the exit's own, the stage's it
 * enters. */
export function limitsClosedOf(
  t: Pick<TransitionReadiness, "cycleLimit" | "exitLimit">,
): { exit: boolean; stage: boolean } {
  return {
    exit: t.exitLimit !== undefined && !t.exitLimit.allowed,
    stage: t.cycleLimit !== null && !t.cycleLimit.allowed,
  };
}

export interface TransitionReadiness {
  name: string;
  to: string;
  /** A manual transition moves only on a person's explicit go. */
  manual: boolean;
  /** A global transition (an escape such as abandon), open from every
   * stage. */
  global: boolean;
  gates: GateCheck[];
  /** The target stage's cycle limit; null for a global escape transition,
   * which the limit never closes. */
  cycleLimit: Limit | null;
  /** The exit's own maxCycles (swamp-club #5093); absent when it has none. */
  exitLimit?: Limit;
  /** Every gate passes and the cycle limit allows entry. A manual
   * transition still needs confirmation. */
  ready: boolean;
  failures: string[];
}

/**
 * The readiness of every transition out of the current stage: its gates and
 * the cycle limit of the stage it enters, so the status view never shows a
 * transition as ready that advance would refuse.
 */
export async function evaluateTransitions(
  run: RunRecord,
  definition: FactoryDefinition,
  store: RunStore,
  env: Env,
): Promise<TransitionReadiness[]> {
  if (run.status !== "active") return [];
  const stage = findStage(definition, run.stage);
  if (stage === undefined) throw new Error(`no stage '${run.stage}'`);
  const out: TransitionReadiness[] = [];
  for (const transition of transitionsFrom(definition, stage)) {
    const gates = await evaluateGates(run, definition, transition, store, env);
    const limits = exitLimits(run, definition, transition);
    const limit = limits.stage;
    const failures = failuresOf(gates);
    const limitLine = cycleLimitLine({
      name: transition.name,
      to: transition.to,
      cycleLimit: limit,
      ...(limits.exit !== null ? { exitLimit: limits.exit } : {}),
    });
    if (limitLine !== undefined) failures.push(limitLine);
    out.push({
      name: transition.name,
      to: transition.to,
      manual: transition.manual === true,
      // By name, so a copied transition spec is still told apart.
      global: (definition.globalTransitions ?? []).some((g) =>
        g.name === transition.name
      ),
      gates,
      cycleLimit: limit,
      ...(limits.exit !== null ? { exitLimit: limits.exit } : {}),
      ready: failures.length === 0,
      failures,
    });
  }
  return out;
}

// --- the gates ---------------------------------------------------------------

function evaluateGate(gate: GateSpec, inputs: GateInputs): GateCheck {
  const fail = (reason: string): GateCheck => ({
    type: gate.type,
    pass: false,
    reason,
  });
  const notRecorded = (
    kind: "artifact" | "evidence",
    name: string,
    reason: string,
  ): GateCheck => ({ ...fail(reason), needs: { kind, name } });
  const pass: GateCheck = { type: gate.type, pass: true };
  const { run, definition, context, now } = inputs;
  const cycle = currentCycle(run);
  const needContext = (): CelContext | GateCheck =>
    context instanceof Error
      ? fail(`run data could not be read: ${context.message}`)
      : context;

  switch (gate.type) {
    case "artifact-exists": {
      const name = gate.config.artifact;
      return run.products.artifacts[name] !== undefined ? pass : notRecorded(
        "artifact",
        name,
        `artifact '${name}' has not been recorded`,
      );
    }

    case "artifact-fresh": {
      const name = gate.config.artifact;
      const ref = run.products.artifacts[name];
      if (ref === undefined) {
        return notRecorded(
          "artifact",
          name,
          `artifact '${name}' has not been recorded`,
        );
      }
      const reviews = definition.stages.flatMap((s) => s.artifacts ?? [])
        .find((a) => a.name === name)?.reviews;
      if (reviews === undefined) {
        return fail(`artifact '${name}' declares no reviews: subject`);
      }
      const subject = run.products.artifacts[reviews];
      if (subject === undefined) {
        return fail(
          `'${name}' reviews '${reviews}', which has not been recorded`,
        );
      }
      const reasons: string[] = [];
      if (
        ref.subject?.name !== reviews ||
        ref.subject.version !== subject.version ||
        ref.subject.digest !== subject.digest
      ) {
        reasons.push(
          `'${name}' reviews '${reviews}' version ${
            ref.subject?.version ?? "(none)"
          }, but the current version is ${subject.version}; record '${name}' again against it`,
        );
      }
      if (
        gate.config.recordedThisCycle === true &&
        (ref.stage !== run.stage || ref.cycle !== cycle)
      ) {
        reasons.push(
          `'${name}' was recorded in stage '${ref.stage}' cycle ${ref.cycle}, ` +
            `not in this entry into '${run.stage}' (cycle ${cycle})`,
        );
      }
      return reasons.length === 0 ? pass : fail(reasons.join("; "));
    }

    case "findings-clear": {
      const ctx = needContext();
      if ("pass" in ctx) return ctx;
      const name = gate.config.artifact;
      const view = ctx.artifacts[name];
      if (view === undefined) {
        return notRecorded(
          "artifact",
          name,
          `findings artifact '${name}' has not been recorded`,
        );
      }
      const findings = findingsOf(view.payload);
      const blocking = new Set<string>(gate.config.blocking);
      const open = findings.filter((f) =>
        f.resolved !== true && blocking.has(f.severity)
      );
      return open.length === 0 ? pass : fail(
        `${open.length} unresolved blocking finding(s) in '${name}': ${
          open.map((f) => `${f.id} (${f.severity})`).join(", ")
        }; resolve them (record '${name}' again with resolved: true) or rework`,
      );
    }

    case "findings-open": {
      const ctx = needContext();
      if ("pass" in ctx) return ctx;
      const name = gate.config.artifact;
      const view = ctx.artifacts[name];
      if (view === undefined) {
        return notRecorded(
          "artifact",
          name,
          `findings artifact '${name}' has not been recorded`,
        );
      }
      const blocking = new Set<string>(gate.config.blocking);
      const open = findingsOf(view.payload).some((f) =>
        f.resolved !== true && blocking.has(f.severity)
      );
      return open ? pass : fail(
        `'${name}' has no unresolved finding at a blocking severity (${
          gate.config.blocking.join(", ")
        })`,
      );
    }

    case "human-approval": {
      const id = gate.config.id;
      const when = gate.config.when;
      if (when !== undefined) {
        const ctx = needContext();
        const condition = "pass" in ctx
          ? { error: ctx.reason ?? "run data could not be read" }
          : evaluateCondition(when, ctx);
        if ("error" in condition) {
          return {
            ...fail(`when: ${condition.error}`),
            gateId: id,
            required: true,
            conditionError: true,
          };
        }
        if (!condition.value) return { ...pass, gateId: id, required: false };
      }
      return {
        ...humanApproval(
          id,
          gate.config.minApprovals ?? DEFAULT_MIN_APPROVALS,
          run,
          fail,
          pass,
        ),
        gateId: id,
        required: true,
      };
    }

    case "evidence-recorded": {
      const name = gate.config.name;
      const ref = run.products.evidence[name];
      if (ref === undefined) {
        return notRecorded(
          "evidence",
          name,
          `evidence '${name}' has not been recorded`,
        );
      }
      if (ref.stage !== run.stage || ref.cycle !== cycle) {
        return fail(
          `evidence '${name}' was recorded in stage '${ref.stage}' cycle ${ref.cycle}, ` +
            `not in this entry into '${run.stage}' (cycle ${cycle}); record it again`,
        );
      }
      const required = Object.entries(gate.config.requireField ?? {});
      const matches = Object.entries(gate.config.match ?? {});
      if (required.length === 0 && matches.length === 0) return pass;
      const ctx = needContext();
      if ("pass" in ctx) return ctx;
      const payload = ctx.evidence[name]?.payload;
      const equalities = required.flatMap(([field, expected]) => {
        const actual = fieldAt(payload, field);
        // Canonical JSON: objects and arrays compare by content, not identity.
        return actual !== undefined &&
            canonicalJson(actual) === canonicalJson(expected)
          ? []
          : [
            `field '${field}' is ${
              JSON.stringify(actual) ?? "missing"
            }, expected ${JSON.stringify(expected)}`,
          ];
      });
      // A missing field fails even under `not`: match constrains a value
      // that is there, as requireField does.
      const schemaMismatches = matches.flatMap(([field, schema]) => {
        const actual = fieldAt(payload, field);
        if (actual === undefined) {
          return [
            `field '${field}' is missing, expected to match ${
              JSON.stringify(schema)
            }`,
          ];
        }
        const reasons = validateField(schema, field, actual);
        return reasons === null ? [] : [
          `field '${field}' is ${JSON.stringify(actual)}, expected to match ${
            JSON.stringify(schema)
          } (${reasons.join("; ")})`,
        ];
      });
      const mismatches = [...equalities, ...schemaMismatches];
      if (mismatches.length === 0) return pass;
      const detail = mismatches.join("; ");
      return fail(
        gate.config.message === undefined
          ? `evidence '${name}': ${detail}`
          : `${gate.config.message} (evidence '${name}': ${detail})`,
      );
    }

    case "cooldown": {
      const { afterEvidence, afterArtifact } = gate.config;
      const target = afterEvidence !== undefined
        ? {
          what: `evidence '${afterEvidence}'`,
          ref: run.products.evidence[afterEvidence],
        }
        : afterArtifact !== undefined
        ? {
          what: `artifact '${afterArtifact}'`,
          ref: run.products.artifacts[afterArtifact],
        }
        : undefined;
      if (target === undefined) {
        return fail("names neither afterEvidence nor afterArtifact");
      }
      const { what, ref } = target;
      if (ref === undefined) {
        return fail(`${what} has not been recorded; nothing to cool down from`);
      }
      const recordedAt = new Date(ref.at).getTime();
      if (Number.isNaN(recordedAt)) {
        return fail(`${what} has an unreadable record time '${ref.at}'`);
      }
      const elapsed = (now.getTime() - recordedAt) / 1000;
      if (elapsed >= gate.config.seconds) return pass;
      return fail(
        `${what} was recorded ${Math.floor(elapsed)}s ago; wait ${
          Math.ceil(gate.config.seconds - elapsed)
        }s more (${gate.config.seconds}s cooldown)`,
      );
    }

    case "max-cycles": {
      const entries = run.entries[gate.config.stage] ?? 0;
      const under = entries < gate.config.limit;
      if (under === (gate.config.invert !== true)) return pass;
      return fail(
        `stage '${gate.config.stage}' has been entered ${entries} time(s); ` +
          (gate.config.invert === true
            ? `this route needs at least ${gate.config.limit}`
            : `this route needs fewer than ${gate.config.limit}`),
      );
    }

    case "cel": {
      const ctx = needContext();
      if ("pass" in ctx) return ctx;
      const result = evaluateCondition(gate.config.expr, ctx);
      if ("error" in result) return fail(result.error);
      return result.value
        ? pass
        : fail(gate.config.message ?? `${gate.config.expr} is false`);
    }
  }
}

/** Evaluate a CEL condition; an error or a non-boolean result is an error. */
function evaluateCondition(
  expr: string,
  ctx: CelContext,
): { value: boolean } | { error: string } {
  let result: Json;
  try {
    result = evaluateCel(expr, ctx);
  } catch (error) {
    return {
      error: `could not evaluate ${expr}: ${
        error instanceof Error ? error.message.split("\n")[0] : String(error)
      }`,
    };
  }
  if (typeof result !== "boolean") {
    return {
      error: `${expr} must be true or false, but was ${JSON.stringify(result)}`,
    };
  }
  return { value: result };
}

/**
 * human-approval: each approver's latest decision in this stage, cycle and
 * era. An approver is a distinct platform principal; every decision without
 * one counts as a single unverified approver whatever name it asserts, so
 * asserted names cannot multiply approvals. A decline blocks. An approval
 * counts only while every product it was bound to is unchanged; a product
 * recorded after it does not invalidate it.
 */
function humanApproval(
  gateId: string,
  minApprovals: number,
  run: RunRecord,
  fail: (reason: string) => GateCheck,
  pass: GateCheck,
): GateCheck {
  const cycle = currentCycle(run);
  const decisions = run.approvals.filter((a) =>
    a.gateId === gateId && a.era === run.era && a.stage === run.stage &&
    a.cycle === cycle
  );
  const latest = new Map<string, Approval>();
  for (const decision of decisions) {
    latest.set(approverOf(decision), decision);
  }
  const declines = [...latest.values()].filter((d) => d.decision === "decline");
  if (declines.length > 0) {
    return fail(
      declines.map((d) =>
        `'${gateId}' was declined by ${deciderText(d)}` +
        (d.note !== undefined ? `: ${d.note}` : "")
      ).join("; ") + "; address it, then ask for approval again",
    );
  }
  const approvals = [...latest.values()];
  const standing = approvals.filter((a) =>
    changedProducts(a, run).length === 0
  );
  if (standing.length >= minApprovals) return pass;
  const stale = approvals.filter((a) => changedProducts(a, run).length > 0);
  const waiting = fail(
    `awaiting approval '${gateId}' (${standing.length}/${minApprovals}) for stage ` +
      `'${run.stage}' cycle ${cycle}` +
      (stale.length > 0
        ? `; ${stale.length} earlier approval(s) no longer count because ${
          [...new Set(stale.flatMap((a) => changedProducts(a, run)))].join(", ")
        } changed since`
        : "") +
      (minApprovals > 1
        ? "; each approver must be a distinct platform principal"
        : ""),
  );
  // Plain only when the reason says nothing but "waiting": one approval, no
  // earlier approval gone stale. The distinct-principal note above is added
  // only when more than one approval is needed, so it is never hidden.
  return stale.length === 0 && minApprovals === 1
    ? { ...waiting, needs: { kind: "approval", name: gateId } }
    : waiting;
}

function approverOf(decision: Approval): string {
  return decision.actor.principal ?? "an unverified caller";
}

/**
 * Who a decision names in a reason: the person the caller acted for, with
 * the principal as "via". Display only: approverOf stays the key, so names
 * asserted without a principal still count as one approver.
 */
function deciderText(decision: Approval): string {
  return actorLabel(decision.actor, "an unverified caller");
}

/** Products an approval was bound to that have changed or gone since. */
function changedProducts(approval: Approval, run: RunRecord): string[] {
  const changed: string[] = [];
  for (const kind of ["artifacts", "evidence"] as const) {
    for (const [name, bound] of Object.entries(approval.products[kind])) {
      if (run.products[kind][name]?.digest !== bound.digest) changed.push(name);
    }
  }
  return changed;
}

interface Finding {
  id: string;
  severity: string;
  resolved?: boolean;
}

function findingsOf(payload: Json): Finding[] {
  if (
    payload === null || typeof payload !== "object" || Array.isArray(payload)
  ) {
    return [];
  }
  const findings = payload.findings;
  return Array.isArray(findings)
    ? findings.filter((f): f is Json & Finding =>
      f !== null && typeof f === "object" && !Array.isArray(f) &&
      typeof f.id === "string" && typeof f.severity === "string"
    )
    : [];
}
