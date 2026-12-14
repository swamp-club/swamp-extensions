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

import { canonicalJson } from "./canonical.ts";
import {
  type FactoryDefinition,
  findStage,
  maxCyclesFor,
  maxDispatchesFor,
  maxInterruptionsFor,
  type StageSpec,
  transitionsFrom,
} from "./definition_schema.ts";
import { evaluateTransitions } from "./gates.ts";
import { personHeldExits } from "./awaiting.ts";
import type { ProductKind } from "./journal.ts";
import {
  checkProduct,
  currentHold,
  cycleLimit,
  dispatchCap,
  type Env,
  exitCycleLimit,
  type Expected,
  holdBy,
  type PinnedRef,
  repinRefusal,
} from "./run_ops.ts";
import { currentCycle, type RunRecord } from "./run_record.ts";
import type { RunStore } from "./run_store.ts";

// ---------------------------------------------------------------------------
// What adopting the factory's current definition would change for one work
// item where it stands (swamp-club #5530): repin prints it, and with
// dryRun=true prints only it. The person deciding sees the current stage's
// exits, gates, caps and products under both definitions, which exits a
// person holds before and after, and which recorded decisions carry over.
// ---------------------------------------------------------------------------

export interface RepinPreview {
  stage: string;
  cycle: number;
  era: string;
  from: PinnedRef;
  to: { digest: string };
  /** The run already follows the factory's current definition. */
  current: boolean;
  /** Why repin refuses, or null when it would go ahead. */
  refusal: string | null;
  stagesAdded: string[];
  stagesRemoved: string[];
  /** What differs on the current stage, one line each. */
  stageChanges: string[];
  /** Exits whose gates pass, by name (a manual one still needs a person's
   * go; a change to manual alone is a stage change, not an exit opening). */
  readyBefore: string[];
  readyAfter: string[];
  /** Exits only a person can open now (awaiting.ts). */
  heldBefore: string[];
  heldAfter: string[];
  /** Approvals given in this stage entry, by gate, that a gate of the same id
   * on the current stage still reads, and those no gate reads any more. */
  approvalsCarried: string[];
  approvalsUnread: string[];
  /** Products recorded in this stage entry that the stage no longer
   * declares: kept, but no gate of the stage reads them. */
  productsUndeclared: string[];
  /** Caps the entry already meets or passes under the new definition. */
  capsReached: string[];
  /** The hold that stands, which a repin keeps (swamp-club #5564): it moves
   * nothing, so it is not refused, and the hold still stops the work item. */
  hold: { by: string; since: string; reason: string } | null;
}

/**
 * The current stage entry's recorded products checked against `definition`:
 * those it refuses (each with its errors, which refuse a repin) and those its
 * stage no longer declares (kept; shown). A product recorded in an earlier
 * stage is not checked: it cannot be recorded again where the run stands, and
 * the stage that made it is behind the work item.
 */
export async function currentProductProblems(
  run: RunRecord,
  definition: FactoryDefinition,
  store: RunStore,
): Promise<{ invalid: string[]; undeclared: string[] }> {
  const invalid: string[] = [];
  const undeclared: string[] = [];
  if (findStage(definition, run.stage) === undefined) {
    return { invalid, undeclared };
  }
  const cycle = currentCycle(run);
  const kinds: Array<[ProductKind, RunRecord["products"]["artifacts"]]> = [
    ["artifact", run.products.artifacts],
    ["evidence", run.products.evidence],
  ];
  for (const [kind, index] of kinds) {
    for (const [name, ref] of Object.entries(index)) {
      if (ref.stage !== run.stage || ref.cycle !== cycle) continue;
      const payload = await store.readPayload(kind, name, ref.version);
      const checked = checkProduct(run, definition, kind, name, payload);
      if (!checked.declared) {
        undeclared.push(`${kind} '${name}'`);
      } else if (checked.errors !== null) {
        invalid.push(`${kind} '${name}' (${checked.errors.join(", ")})`);
      }
    }
  }
  return { invalid, undeclared };
}

function capLines(stage: StageSpec): Record<string, number> {
  return {
    maxCycles: maxCyclesFor(stage),
    maxDispatchesPerCycle: maxDispatchesFor(stage),
    maxInterruptionsPerCycle: maxInterruptionsFor(stage),
  };
}

/** What differs on one stage between two definitions, one line each. */
export function stageDifferences(
  before: FactoryDefinition,
  after: FactoryDefinition,
  stageId: string,
): string[] {
  const old = findStage(before, stageId);
  const now = findStage(after, stageId);
  if (old === undefined || now === undefined) return [];
  const lines: string[] = [];
  const oldCaps = capLines(old);
  const newCaps = capLines(now);
  for (const [cap, value] of Object.entries(newCaps)) {
    if (oldCaps[cap] !== value) {
      lines.push(`${cap}: ${oldCaps[cap]} -> ${value}`);
    }
  }
  if (old.work?.mode !== now.work?.mode) {
    lines.push(
      `work mode: ${old.work?.mode ?? "none"} -> ${now.work?.mode ?? "none"}`,
    );
  } else if (
    canonicalJson(old.work ?? null) !== canonicalJson(now.work ?? null)
  ) {
    lines.push("work: changed (prompt, inputs or call)");
  }
  const exits = (d: FactoryDefinition, s: StageSpec) =>
    new Map(transitionsFrom(d, s).map((t) => [t.name, t]));
  const oldExits = exits(before, old);
  const newExits = exits(after, now);
  for (const [name, t] of newExits) {
    const was = oldExits.get(name);
    if (was === undefined) {
      lines.push(`exit '${name}' added (to '${t.to}')`);
    } else if (canonicalJson(was) !== canonicalJson(t)) {
      const parts: string[] = [];
      if (was.to !== t.to) parts.push(`to '${was.to}' -> '${t.to}'`);
      if ((was.manual === true) !== (t.manual === true)) {
        parts.push(t.manual === true ? "now manual" : "no longer manual");
      }
      if (canonicalJson(was.gates ?? []) !== canonicalJson(t.gates ?? [])) {
        parts.push("gates changed");
      }
      lines.push(
        `exit '${name}' changed` +
          (parts.length > 0 ? `: ${parts.join(", ")}` : ""),
      );
    }
  }
  for (const name of oldExits.keys()) {
    if (!newExits.has(name)) lines.push(`exit '${name}' removed`);
  }
  const products = (s: StageSpec) =>
    canonicalJson({ artifacts: s.artifacts ?? [], evidence: s.evidence ?? [] });
  if (products(old) !== products(now)) {
    lines.push("declared artifacts or evidence changed");
  }
  if (
    canonicalJson(old.onEnter ?? null) !== canonicalJson(now.onEnter ?? null)
  ) {
    lines.push("onEnter changed (it runs on the next entry, not on a repin)");
  }
  return lines;
}

/** The gate ids of a stage's human-approval gates across its exits. */
function approvalGateIds(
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

async function readyExits(
  run: RunRecord,
  definition: FactoryDefinition,
  store: RunStore,
  env: Env,
): Promise<string[]> {
  try {
    return (await evaluateTransitions(run, definition, store, env))
      .filter((t) => t.ready && !t.global)
      .map((t) => t.name);
  } catch (error) {
    return [
      `(not evaluated: ${error instanceof Error ? error.message : error})`,
    ];
  }
}

async function heldExits(
  run: RunRecord,
  definition: FactoryDefinition,
  store: RunStore,
  env: Env,
): Promise<string[]> {
  try {
    return (await personHeldExits(run, definition, store, env, env.now()))
      .map((e) =>
        e.transition +
        (e.gateIds.length > 0 ? ` [${e.gateIds.join(", ")}]` : "")
      );
  } catch (error) {
    return [
      `(not evaluated: ${error instanceof Error ? error.message : error})`,
    ];
  }
}

/**
 * What a repin of `run` from `before` to `after` would change, and whether it
 * would be refused. Reads the current entry's product payloads to check them
 * against the new schemas and to evaluate gates under both definitions;
 * writes nothing.
 */
export async function repinPreview(
  run: RunRecord,
  before: FactoryDefinition,
  after: FactoryDefinition,
  to: { digest: string },
  expected: Expected,
  store: RunStore,
  env: Env,
): Promise<RepinPreview> {
  const products = await currentProductProblems(run, after, store);
  const refusal = repinRefusal(run, after, expected, products.invalid);
  const oldIds = new Set(before.stages.map((s) => s.id));
  const newIds = new Set(after.stages.map((s) => s.id));
  const cycle = currentCycle(run);
  const preview: RepinPreview = {
    stage: run.stage,
    cycle,
    era: run.era,
    from: { ...run.definition },
    to,
    current: run.definition.digest === to.digest,
    refusal,
    stagesAdded: [...newIds].filter((id) => !oldIds.has(id)),
    stagesRemoved: [...oldIds].filter((id) => !newIds.has(id)),
    stageChanges: stageDifferences(before, after, run.stage),
    readyBefore: [],
    readyAfter: [],
    heldBefore: [],
    heldAfter: [],
    approvalsCarried: [],
    approvalsUnread: [],
    productsUndeclared: products.undeclared,
    capsReached: [],
    hold: holdOf(run),
  };
  const newStage = findStage(after, run.stage);
  if (run.status !== "active" || newStage === undefined) return preview;
  preview.readyBefore = await readyExits(run, before, store, env);
  preview.heldBefore = await heldExits(run, before, store, env);
  if (newStage.terminal !== true) {
    preview.readyAfter = await readyExits(run, after, store, env);
    preview.heldAfter = await heldExits(run, after, store, env);
  }
  const gateIds = approvalGateIds(after, newStage);
  const given = new Set(
    run.approvals.filter((a) =>
      a.era === run.era && a.stage === run.stage && a.cycle === cycle
    ).map((a) => a.gateId),
  );
  for (const id of given) {
    (gateIds.has(id) ? preview.approvalsCarried : preview.approvalsUnread)
      .push(id);
  }
  const entered = cycleLimit(run, after, run.stage);
  if (entered.count >= entered.limit + entered.granted) {
    preview.capsReached.push(
      `stage '${run.stage}' entered ${entered.count} time(s), its maxCycles ` +
        `is ${entered.limit}` +
        (entered.granted > 0 ? ` plus ${entered.granted} granted` : "") +
        ": entering it again needs a cycle override",
    );
  }
  for (const exit of newStage.transitions ?? []) {
    const taken = exitCycleLimit(run, run.stage, exit);
    if (taken === null || taken.allowed) continue;
    preview.capsReached.push(
      `exit '${exit.name}' taken ${taken.count} time(s), its maxCycles is ` +
        `${taken.limit}` +
        (taken.granted > 0 ? ` plus ${taken.granted} granted` : "") +
        ": taking it again needs a cycle override for the exit",
    );
  }
  const cap = dispatchCap(run, after);
  if (!cap.allowed) {
    preview.capsReached.push(
      `${cap.count} dispatch(es) this cycle, its maxDispatchesPerCycle is ` +
        `${cap.limit}` +
        (cap.granted > 0 ? ` plus ${cap.granted} granted` : "") +
        ": the next dispatch needs a dispatch override",
    );
  }
  return preview;
}

function holdOf(run: RunRecord): RepinPreview["hold"] {
  const hold = currentHold(run);
  return hold === undefined
    ? null
    : { by: holdBy(hold), since: hold.since, reason: hold.reason };
}

function list(items: string[]): string {
  return items.length === 0 ? "none" : items.join(", ");
}

/** The preview as the lines repin prints. */
export function previewLines(preview: RepinPreview, dryRun: boolean): string[] {
  const lines: string[] = [];
  const short = (d: string) => d.slice(0, 19);
  if (preview.current) {
    lines.push(
      `already on the factory's current definition (${
        short(preview.to.digest)
      })`,
    );
    return lines;
  }
  lines.push(
    (dryRun ? "dry run: repin would move" : "repin moves") +
      ` stage '${preview.stage}' cycle ${preview.cycle} from definition ` +
      `${short(preview.from.digest)} to ${short(preview.to.digest)}`,
  );
  if (preview.refusal !== null) lines.push(`  refused: ${preview.refusal}`);
  if (preview.stagesAdded.length > 0) {
    lines.push(`  stages added: ${list(preview.stagesAdded)}`);
  }
  if (preview.stagesRemoved.length > 0) {
    lines.push(`  stages removed: ${list(preview.stagesRemoved)}`);
  }
  for (const change of preview.stageChanges) {
    lines.push(`  ${preview.stage}: ${change}`);
  }
  if (preview.refusal === null) {
    const opens = preview.readyAfter.filter((e) =>
      !preview.readyBefore.includes(e)
    );
    const closes = preview.readyBefore.filter((e) =>
      !preview.readyAfter.includes(e)
    );
    if (opens.length > 0) lines.push(`  exits that open: ${list(opens)}`);
    if (closes.length > 0) lines.push(`  exits that close: ${list(closes)}`);
    if (opens.length === 0 && closes.length === 0) {
      lines.push("  no exit opens or closes");
    }
    if (
      list(preview.heldBefore) !== list(preview.heldAfter)
    ) {
      lines.push(
        `  exits only a person can open: ${list(preview.heldBefore)} -> ` +
          list(preview.heldAfter),
      );
    }
    if (preview.approvalsCarried.length > 0) {
      lines.push(
        `  approvals that still count: ${list(preview.approvalsCarried)}`,
      );
    }
    if (preview.approvalsUnread.length > 0) {
      lines.push(
        `  approvals no gate reads any more: ${list(preview.approvalsUnread)}`,
      );
    }
    if (preview.productsUndeclared.length > 0) {
      lines.push(
        `  recorded, no longer declared here: ` +
          list(preview.productsUndeclared),
      );
    }
    for (const cap of preview.capsReached) lines.push(`  cap: ${cap}`);
    if (preview.hold !== null) {
      lines.push(
        `  held by ${preview.hold.by} since ${preview.hold.since}: the hold ` +
          "stays; the new rules apply to what the work item does once it is " +
          "released",
      );
    }
  }
  return lines;
}
