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
  type GateSpec,
  type StageSpec,
  transitionsFrom,
  type WorkMode,
} from "./definition_schema.ts";
import { subagentPromptBlock } from "./dispatch.ts";
import { GATE_TYPES, stageField } from "./field_docs.ts";
import type { TransitionReadiness } from "./gates.ts";
import {
  FINDINGS_SCHEMA,
  OUTCOME_SCHEMA,
  type PayloadSchema,
} from "./payload_schema.ts";
import { currentCycle, type RunRecord } from "./run_record.ts";
import { type OutlineNode, schemaOutline } from "./schema_outline.ts";
import type { NextStep } from "./next_step.ts";
import type { IncludeSource } from "./includes.ts";
import {
  onEnterStatusLine,
  openDispatchCloseLine,
  type RunStatus,
} from "./status_view.ts";

// ---------------------------------------------------------------------------
// What the work item's current stage expects (swamp-club #4956): its work and
// prompt, each product it records with who records it, its contract as
// fields and the version the run indexes, and each exit with every gate it
// checks, met or not. Built from the status view (status_view.ts), so the
// gates are evaluated once and the prompt is the dispatch packet's, from the
// same buildDispatch dispatch calls; never a second rendering. Pure: the
// stage read method (work_item_ops.ts) gives it the status and the next step
// and prints the text.
// ---------------------------------------------------------------------------

/** Who records a product: a person, a subagent's result file the driver
 * records, the driver itself, or the driver from a workflow or behavior
 * call's result. */
export type Recorder = "person" | "subagent" | "driver" | "call";

/** What a product's payload is checked against. */
export type ContractSource =
  | "schema"
  | "findings"
  | "findings and schema"
  | "outcome"
  | "none";

export interface StageProduct {
  kind: "artifact" | "evidence";
  name: string;
  /** The artifact this one reviews, when it is a review. */
  reviews?: string;
  recordedBy: Recorder;
  contract: ContractSource;
  /** The payload's fields, from its contract, descriptions kept. */
  fields: OutlineNode[];
  /** The version the run indexes, the one gates and reads judge: the latest
   * in this era. thisEntry when it was recorded in this stage and cycle. */
  recorded: {
    version: number;
    stage: string;
    cycle: number;
    at: string;
    thisEntry: boolean;
  } | null;
  /** The latest rejection, kept until the product is recorded. */
  rejected: { errors: string[]; stage: string; cycle: number } | null;
}

export interface StageGate {
  type: GateSpec["type"];
  /** What the gate is about: its artifact, evidence, approval id, stage or
   * CEL message. */
  subject: string;
  config: Record<string, unknown>;
  met: boolean;
  /** Why it is not met, as status prints it after the gate's type. */
  reason?: string;
  /** For a human-approval gate, whether a person must decide it now. */
  required?: boolean;
}

export interface StageExit {
  name: string;
  to: string;
  manual: boolean;
  global: boolean;
  humanGates: string[];
  humanGatesNotRequired: string[];
  ready: boolean;
  gates: StageGate[];
  /** The closed cycle limit's line, when it closes the exit. */
  cycleLimit?: string;
}

export interface StagePrompt {
  text: string;
  /** rendered: as dispatch would send it now; dispatch: as the open
   * dispatch recorded it when it was sent. */
  source: "rendered" | "dispatch";
  dispatchId?: number;
  /** The repository file the pinned definition read it from, when the
   * stage's systemPrompt is `{ file }` (swamp-club #4937). */
  file?: string;
}

export interface StageRead {
  key: string;
  title: string | null;
  status: RunRecord["status"];
  stage: string;
  cycle: number;
  expected: RunStatus["expected"];
  work: {
    mode: WorkMode;
    skills: string[];
    subagents: number;
    workflow?: string;
    behavior?: { behaviorIdOrName: string; methodName: string };
    inputs?: Record<string, unknown>;
    command?: string;
    constraints?: string;
    /** The file each text field or skill was read from, by its path in the
     * stage's work (systemPrompt, command, constraints, skills.<j>). */
    files: Record<string, string>;
    values: Record<string, unknown>;
    reads: Record<string, string>;
    missing: string[];
    notRecorded: string[];
    ready: boolean;
    problems: string[];
  } | null;
  dispatchCap: RunStatus["dispatchCap"];
  prompt: StagePrompt | null;
  openDispatches: RunStatus["openDispatches"];
  /** For an open dispatch of a dispatch stage: each subagent's prompt as
   * sent and where it was told to write each product, from the dispatch
   * record, so a driver whose dispatch output scrolled away reads them here
   * rather than dispatching again (swamp-club #5032). */
  subagents: {
    skill?: string;
    resultPaths: Record<string, string>;
    prompt: string;
  }[];
  /** The open dispatch the subagents were sent with. */
  subagentsDispatchId: number | null;
  awaitingDispatchOverride: boolean;
  parkedOn: RunStatus["parkedOn"];
  /** A person's hold, while it stands (swamp-club #5564). */
  hold: RunStatus["hold"];
  /** A terminal stage's onEnter call, when it declares one. */
  onEnter: RunStatus["onEnter"];
  products: StageProduct[];
  exits: StageExit[];
  next: string;
  /** The next step as data, the record next: is rendered from
   * (swamp-club #5402). */
  nextStep: NextStep;
}

/** Who records a product of this stage. */
function recorderOf(stage: StageSpec, personal: boolean): Recorder {
  if (personal) return "person";
  switch (stage.work?.mode ?? "interactive") {
    case "dispatch":
      return "subagent";
    case "workflow":
    case "behavior":
      return "call";
    default:
      return "driver";
  }
}

/** The fields a findings artifact's payload has: the built-in contract's,
 * and its own schema's beside them, as the definition reads them. */
function findingsFields(schema: PayloadSchema | undefined): PayloadSchema {
  if (schema === undefined) return FINDINGS_SCHEMA;
  const required = (s: PayloadSchema) =>
    Array.isArray(s.required) ? s.required.map(String) : [];
  return {
    ...FINDINGS_SCHEMA,
    properties: {
      ...(schema.properties as Record<string, unknown> | undefined),
      ...(FINDINGS_SCHEMA.properties as Record<string, unknown>),
    },
    required: [
      ...new Set([...required(FINDINGS_SCHEMA), ...required(schema)]),
    ],
  };
}

/** Every product the stage declares, with its contract and recorded state:
 * the artifacts, the evidence (a person's too), then the resultEvidence
 * when no evidence entry restates it. */
function productsOf(stage: StageSpec, run: RunRecord): StageProduct[] {
  const cycle = currentCycle(run);
  const state = (kind: "artifacts" | "evidence", name: string) => {
    // Own keys only: a product named like an Object.prototype member
    // (constructor) is not recorded by inheritance.
    const ref = Object.hasOwn(run.products[kind], name)
      ? run.products[kind][name]
      : undefined;
    const rejection = Object.hasOwn(run.validations[kind], name)
      ? run.validations[kind][name]
      : undefined;
    return {
      recorded: ref === undefined ? null : {
        version: ref.version,
        stage: ref.stage,
        cycle: ref.cycle,
        at: ref.at,
        thisEntry: ref.stage === run.stage && ref.cycle === cycle,
      },
      rejected: rejection === undefined ? null : {
        errors: rejection.errors,
        stage: rejection.stage,
        cycle: rejection.cycle,
      },
    };
  };
  const products: StageProduct[] = (stage.artifacts ?? []).map((spec) => {
    const findings = spec.kind === "findings";
    const contract: ContractSource = findings
      ? spec.schema === undefined ? "findings" : "findings and schema"
      : spec.schema === undefined
      ? "none"
      : "schema";
    return {
      kind: "artifact",
      name: spec.name,
      ...(spec.reviews !== undefined ? { reviews: spec.reviews } : {}),
      recordedBy: recorderOf(stage, false),
      contract,
      fields:
        schemaOutline(findings ? findingsFields(spec.schema) : spec.schema)
          .fields,
      ...state("artifacts", spec.name),
    };
  });
  const result = stage.work?.resultEvidence;
  const evidence = [...(stage.evidence ?? [])];
  if (result !== undefined && !evidence.some((spec) => spec.name === result)) {
    evidence.push({ name: result });
  }
  for (const spec of evidence) {
    const outcome = spec.schema === undefined && spec.name === result;
    products.push({
      kind: "evidence",
      name: spec.name,
      recordedBy: recorderOf(stage, spec.recordedBy === "person"),
      contract: outcome
        ? "outcome"
        : spec.schema === undefined
        ? "none"
        : "schema",
      fields: schemaOutline(outcome ? OUTCOME_SCHEMA : spec.schema).fields,
      ...state("evidence", spec.name),
    });
  }
  return products;
}

/** What a gate is about, in one word or phrase. */
function subjectOf(gate: GateSpec): string {
  switch (gate.type) {
    case "artifact-exists":
    case "artifact-fresh":
    case "findings-clear":
    case "findings-open":
      return gate.config.artifact;
    case "human-approval":
      return gate.config.id;
    case "evidence-recorded":
      return gate.config.name;
    case "cooldown":
      return gate.config.afterEvidence ?? gate.config.afterArtifact ?? "";
    case "max-cycles":
      return gate.config.stage;
    case "cel":
      return gate.config.message ?? gate.config.expr;
  }
}

/** Each exit with its gates beside their checks, paired by position: the
 * status exits and the readiness both come from transitionsFrom, in its
 * order, and evaluateGates checks each of a transition's gates in order. A
 * name can be shared (a stage's transition and a global one), so it is not
 * the key; a count that disagrees is an engine fault, refused rather than
 * shown with gates marked wrongly. */
function exitsOf(
  definition: FactoryDefinition,
  stage: StageSpec,
  status: RunStatus,
  readiness: TransitionReadiness[],
): StageExit[] {
  const specs = transitionsFrom(definition, stage);
  if (
    specs.length !== status.exits.length || readiness.length !== specs.length
  ) {
    throw new Error(
      `stage '${stage.id}': ${specs.length} transitions, but ${status.exits.length} ` +
        `exits and ${readiness.length} readiness entries`,
    );
  }
  return status.exits.map((exit, at) => {
    const spec = specs[at];
    const checks = readiness[at];
    if (
      spec.name !== exit.name || checks.name !== exit.name ||
      checks.gates.length !== (spec.gates ?? []).length
    ) {
      throw new Error(
        `exit '${exit.name}': its gates and their checks do not line up`,
      );
    }
    const gates = (spec.gates ?? []).map((gate, i): StageGate => {
      const check = checks.gates[i];
      return {
        type: gate.type,
        subject: subjectOf(gate),
        config: gate.config as Record<string, unknown>,
        met: check?.pass === true,
        ...(check !== undefined && !check.pass && check.reason !== undefined
          ? { reason: check.reason }
          : {}),
        ...(check?.required !== undefined ? { required: check.required } : {}),
      };
    });
    const limit = exit.failures.find((f) => f.startsWith("cycle limit: "));
    return {
      name: exit.name,
      to: exit.to,
      manual: exit.manual,
      global: checks.global,
      humanGates: exit.humanGates,
      humanGatesNotRequired: exit.humanGatesNotRequired,
      ready: exit.ready,
      gates,
      ...(limit !== undefined ? { cycleLimit: limit } : {}),
    };
  });
}

/**
 * The read of the current stage. The prompt is the one the open dispatch
 * recorded when one is open, since a prompt rendered now may differ from
 * what was sent; otherwise the packet's, as dispatch would send it.
 */
export function stageRead(
  run: RunRecord,
  definition: FactoryDefinition,
  status: RunStatus,
  readiness: TransitionReadiness[],
  next: NextStep,
  sources: readonly IncludeSource[] = [],
): StageRead {
  const base = {
    key: status.key,
    title: status.title,
    status: status.status,
    stage: status.stage,
    cycle: status.cycle,
    expected: status.expected,
    dispatchCap: status.dispatchCap,
    openDispatches: status.openDispatches,
    awaitingDispatchOverride: status.awaitingDispatchOverride,
    parkedOn: status.parkedOn,
    hold: status.hold,
    onEnter: status.onEnter,
    next: next.text,
    nextStep: next,
  };
  const stage = findStage(definition, run.stage);
  const packet = status.dispatch;
  if (run.status !== "active" || stage === undefined || packet === null) {
    return {
      ...base,
      work: null,
      prompt: null,
      subagents: [],
      subagentsDispatchId: null,
      products: [],
      exits: [],
    };
  }
  // The pinned definition holds each included file's text in place; its
  // sources say which file each value came from.
  const files: Record<string, string> = {};
  for (const s of sources) {
    if (s.stage !== stage.id) continue;
    files[s.field === "skills" ? `skills.${s.skill}` : s.field] = s.path;
  }
  const promptFile = files.systemPrompt;
  const openIds = new Set(status.openDispatches.map((d) => d.id));
  const open = run.dispatches.filter((d) => openIds.has(d.id)).at(-1);
  const fromFile = promptFile !== undefined ? { file: promptFile } : {};
  const prompt: StagePrompt | null = open?.prompt !== undefined
    ? {
      text: open.prompt,
      source: "dispatch",
      dispatchId: open.id,
      ...fromFile,
    }
    : packet.prompt !== undefined
    ? { text: packet.prompt, source: "rendered", ...fromFile }
    : null;
  return {
    ...base,
    work: {
      mode: packet.mode,
      skills: packet.skills,
      subagents: packet.subagents,
      ...(packet.workflow !== undefined ? { workflow: packet.workflow } : {}),
      ...(packet.behavior !== undefined ? { behavior: packet.behavior } : {}),
      ...(packet.inputs !== undefined ? { inputs: packet.inputs } : {}),
      ...(packet.command !== undefined ? { command: packet.command } : {}),
      ...(packet.constraints !== undefined
        ? { constraints: packet.constraints }
        : {}),
      files,
      values: packet.values,
      reads: packet.reads,
      missing: packet.missing ?? [],
      notRecorded: packet.notRecorded ?? [],
      ready: packet.ready,
      problems: packet.problems,
    },
    prompt,
    subagents: (open?.subagentPrompts ?? []).map((s) => ({
      ...(s.skill !== undefined ? { skill: s.skill } : {}),
      resultPaths: s.resultPaths,
      prompt: s.prompt,
    })),
    subagentsDispatchId:
      open !== undefined && (open.subagentPrompts ?? []).length > 0
        ? open.id
        : null,
    products: productsOf(stage, run),
    exits: exitsOf(definition, stage, status, readiness),
  };
}

// --- the text ----------------------------------------------------------------

const RECORDERS_SHORT: Record<Recorder, string> = {
  person: "a person records it, in their words",
  subagent: "a subagent writes it; you record its file",
  driver: "you record it",
  call: "you record it from the call's result",
};

const RECORDERS_FULL: Record<Recorder, string> = {
  person: "a person, in their words; record it only on their behalf",
  subagent: "a subagent writes its result file; you record the file " +
    "unedited",
  driver: "you, the driver",
  call: "you, from the workflow or behavior run's result",
};

const CONTRACTS: Record<ContractSource, string> = {
  schema: "its schema",
  findings: "the built-in findings contract",
  "findings and schema": "the built-in findings contract and its schema",
  outcome: "the built-in outcome contract",
  none: "no schema: any payload",
};

function recordedText(p: StageProduct): string {
  if (p.recorded === null) return "not recorded";
  return p.recorded.thisEntry
    ? `recorded v${p.recorded.version} this entry`
    : `v${p.recorded.version} from stage '${p.recorded.stage}' cycle ` +
      `${p.recorded.cycle}, not this entry`;
}

function workLine(view: StageRead): string | undefined {
  const work = view.work;
  if (work === null) return undefined;
  const parts: string[] = [work.mode];
  if (work.mode === "dispatch") {
    parts[0] += `, ${work.subagents} subagent${
      work.subagents === 1 ? "" : "s"
    }${work.skills.length > 0 ? ` (${work.skills.join(", ")})` : ""}`;
  } else if (work.skills.length > 0) {
    parts[0] += ` (skills: ${work.skills.join(", ")})`;
  }
  if (work.workflow !== undefined) {
    parts.push(`runs workflow '${work.workflow}'`);
  }
  if (work.behavior !== undefined) {
    parts.push(
      `calls behavior '${work.behavior.behaviorIdOrName}' method ` +
        `'${work.behavior.methodName}'`,
    );
  }
  const cap = view.dispatchCap;
  if (cap !== null) {
    const interrupted = cap.interruptions !== undefined &&
        cap.interruptions.count > 0
      ? `; interruptions ${cap.interruptions.count} of ${
        cap.interruptions.limit + cap.granted
      }`
      : "";
    parts.push(
      `dispatches this cycle ${cap.count} of ${cap.limit + cap.granted}` +
        interrupted,
    );
  }
  return `  work: ${parts.join("; ")}`;
}

function promptSource(prompt: StagePrompt): string {
  return (prompt.file !== undefined ? `from ${prompt.file}, ` : "") +
    (prompt.source === "dispatch"
      ? `as sent with dispatch ${prompt.dispatchId}`
      : "rendered as dispatch would send it");
}

function exitHead(e: StageExit): string {
  return `  exit ${e.name} -> ${e.to}${e.manual ? " (manual)" : ""}${
    e.global ? " (global)" : ""
  }${e.humanGates.length > 0 ? ` [human: ${e.humanGates.join(", ")}]` : ""}${
    e.humanGatesNotRequired.length > 0
      ? ` [approval not required now: ${e.humanGatesNotRequired.join(", ")}]`
      : ""
  }: ${e.ready ? "ready" : "not ready"}`;
}

function gateMark(g: StageGate): string {
  if (g.met) return g.required === false ? "not required now" : "met";
  return "not met";
}

function fieldShort(f: OutlineNode): string {
  return `${f.name}${f.required ? "*" : ""} (${f.type})`;
}

function fieldLines(fields: OutlineNode[], indent: string): string[] {
  return fields.flatMap((f) => {
    const notes = f.notes.length > 0 ? ` [${f.notes.join("; ")}]` : "";
    const description = f.description !== undefined ? `: ${f.description}` : "";
    return [
      `${indent}${f.name}${f.required ? "*" : ""} ${f.type}${description}` +
      notes,
      ...fieldLines(f.children, `${indent}  `),
    ];
  });
}

function indentText(text: string, by: string): string[] {
  return text.replace(/\n$/, "").split("\n").map((line) =>
    line === "" ? "" : `${by}${line}`
  );
}

/** The opening lines both forms share: where the item is, and the
 * expectation a write passes back. */
function headLines(view: StageRead): string[] {
  return [
    `${view.key}${view.title === null ? "" : ` (${view.title})`}: ` +
    `${view.status} at stage '${view.stage}' cycle ${view.cycle}`,
    ...(view.hold === null ? [] : [
      `  HELD by ${view.hold.by} since ${view.hold.since}: ` +
      view.hold.reason,
    ]),
    `  expect: --input expectedStage=${view.expected.expectedStage} ` +
    `--input expectedCycle=${view.expected.expectedCycle} ` +
    `--input expectedEra=${view.expected.expectedEra}`,
  ];
}

function dispatchStateLines(view: StageRead): string[] {
  const lines: string[] = [];
  const onEnter = onEnterStatusLine(view.onEnter);
  if (onEnter !== null) lines.push(onEnter);
  for (const open of view.openDispatches) {
    lines.push(
      `  open dispatch ${open.id} since ${open.at}` +
        (open.driverId !== null ? ` (driver '${open.driverId}')` : ""),
    );
  }
  const closeLine = openDispatchCloseLine(
    view.openDispatches,
    view.awaitingDispatchOverride ||
      (view.dispatchCap !== null && !view.dispatchCap.allowed),
  );
  if (closeLine !== null) lines.push(closeLine);
  if (view.awaitingDispatchOverride) {
    lines.push(
      `  parked at the ${
        view.parkedOn === "interruptions" ? "interruption" : "dispatch"
      } cap: waiting on a person to grant a dispatch override`,
    );
  }
  if (view.work !== null && !view.work.ready) {
    lines.push(`  dispatch not ready: ${view.work.problems.join("; ")}`);
  }
  return lines;
}

/** The short form: a line per product and per exit, fields by name and
 * type, and no prompt text. */
function shortLines(view: StageRead): string[] {
  const lines = headLines(view);
  const work = workLine(view);
  if (work !== undefined) lines.push(work);
  if (view.prompt !== null) {
    lines.push(
      `  prompt: ${view.prompt.text.length} chars, ${
        promptSource(view.prompt)
      }; detail=full prints it`,
    );
  } else if (
    view.work !== null &&
    (view.work.mode === "interactive" || view.work.mode === "dispatch")
  ) {
    lines.push("  prompt: none");
  }
  lines.push(...dispatchStateLines(view));
  if (view.subagents.length > 0) {
    lines.push(
      `  subagent prompts: ${view.subagents.length}, as sent with dispatch ` +
        `${view.subagentsDispatchId}; detail=full prints them to send as ` +
        "they are",
    );
  }
  if (view.work !== null && view.work.missing.length > 0) {
    lines.push(`  missing injects: ${view.work.missing.join(", ")}`);
  }
  for (const p of view.products) {
    lines.push(
      `  ${p.kind} ${p.name}: ${recordedText(p)}; ${
        RECORDERS_SHORT[p.recordedBy]
      }; ${CONTRACTS[p.contract]}`,
    );
    if (p.rejected !== null) {
      lines.push(
        `    rejected (stage '${p.rejected.stage}' cycle ${p.rejected.cycle}): ` +
          p.rejected.errors.join("; "),
      );
    }
    if (p.fields.length > 0) {
      lines.push(`    fields: ${p.fields.map(fieldShort).join(", ")}`);
    }
  }
  for (const e of view.exits) {
    lines.push(exitHead(e));
    const gates = e.gates.map((g) =>
      `${g.type}${
        g.subject === ""
          ? ""
          : / /.test(g.subject)
          ? ` '${g.subject}'`
          : ` ${g.subject}`
      } ${gateMark(g)}`
    );
    if (e.cycleLimit !== undefined) gates.push(e.cycleLimit);
    if (gates.length > 0) lines.push(`    gates: ${gates.join("; ")}`);
  }
  lines.push(`  next: ${view.next}`);
  if (view.work !== null) {
    lines.push(
      "  the prompt, every field and every gate's reason: pass " +
        "--input detail=full",
    );
  }
  return lines;
}

/** The full form: the prompt as written, the call's inputs and the reads,
 * every field nested with its description, and each gate's config and
 * reason, with the documentation of each gate type and of a person's
 * evidence. */
function fullLines(view: StageRead): string[] {
  const lines = headLines(view);
  const work = workLine(view);
  if (work !== undefined) lines.push(work);
  lines.push(...dispatchStateLines(view));
  const w = view.work;
  if (w !== null) {
    if (view.prompt !== null) {
      lines.push(`  prompt, ${promptSource(view.prompt)}:`);
      lines.push(...indentText(view.prompt.text, "    "));
    } else if (w.mode === "interactive" || w.mode === "dispatch") {
      lines.push("  prompt: none");
    }
    if (w.mode === "dispatch" && view.prompt?.source === "rendered") {
      lines.push(
        "  each subagent's prompt is this one, then where to read and " +
          "write; dispatch prints them",
      );
    }
    const from = (field: string) =>
      w.files[field] !== undefined ? ` (from ${w.files[field]})` : "";
    if (w.command !== undefined) {
      lines.push(`  command${from("command")}: ${w.command}`);
    }
    if (w.constraints !== undefined) {
      lines.push(
        `  constraints${from("constraints")}:`,
        ...indentText(w.constraints, "    "),
      );
    }
    const skillFiles = Object.entries(w.files).filter(([at]) =>
      at.startsWith("skills.")
    );
    if (skillFiles.length > 0) {
      lines.push(
        "  skills from files, each sent as its text: " +
          skillFiles.map(([, path]) => path).join(", "),
      );
    }
    if (w.inputs !== undefined) {
      lines.push(`  inputs: ${JSON.stringify(w.inputs)}`);
    }
    if (Object.keys(w.values).length > 0) {
      lines.push(`  let values: ${JSON.stringify(w.values)}`);
    }
    const reads = Object.entries(w.reads);
    if (reads.length > 0) {
      lines.push("  reads:", ...reads.map(([n, r]) => `    ${n}: ${r}`));
    }
    if (w.missing.length > 0) {
      lines.push(`  missing injects: ${w.missing.join(", ")}`);
    }
    if (w.notRecorded.length > 0) {
      lines.push(
        `  optional injects not recorded: ${w.notRecorded.join(", ")}`,
      );
    }
  }
  view.subagents.forEach((s, i) => {
    lines.push(
      `  subagent ${i + 1} of ${view.subagents.length}${
        s.skill !== undefined ? ` (${s.skill})` : ""
      } writes:`,
      ...Object.entries(s.resultPaths).map(([n, path]) => `    ${n}: ${path}`),
    );
  });
  const personal = stageField("evidence.recordedBy")?.description;
  for (const p of view.products) {
    const when = p.recorded === null
      ? "not recorded"
      : `v${p.recorded.version}, recorded in stage '${p.recorded.stage}' ` +
        `cycle ${p.recorded.cycle} at ${p.recorded.at}${
          p.recorded.thisEntry ? ", this entry" : ", not this entry"
        }`;
    lines.push(`  ${p.kind} ${p.name} (${when})`);
    if (p.reviews !== undefined) lines.push(`    reviews: ${p.reviews}`);
    lines.push(`    recorded by: ${RECORDERS_FULL[p.recordedBy]}`);
    if (p.recordedBy === "person" && personal !== undefined) {
      lines.push(`      (recordedBy: ${personal})`);
    }
    lines.push(`    contract: ${CONTRACTS[p.contract]}`);
    if (p.rejected !== null) {
      lines.push(
        `    rejected (stage '${p.rejected.stage}' cycle ${p.rejected.cycle}): ` +
          p.rejected.errors.join("; "),
      );
    }
    if (p.fields.length > 0) {
      lines.push("    fields:", ...fieldLines(p.fields, "      "));
    }
  }
  const types = new Set<string>();
  for (const e of view.exits) {
    lines.push(exitHead(e));
    for (const g of e.gates) {
      types.add(g.type);
      lines.push(
        `    ${g.type} ${JSON.stringify(g.config)}: ${gateMark(g)}${
          g.reason !== undefined ? `: ${g.reason}` : ""
        }`,
      );
    }
    if (e.cycleLimit !== undefined) lines.push(`    ${e.cycleLimit}`);
  }
  const described = GATE_TYPES.filter((t) => types.has(t.tag));
  if (described.length > 0) {
    lines.push(
      "  gate types:",
      ...described.map((t) => `    ${t.tag}: ${t.description ?? ""}`),
    );
  }
  // Last, unindented and between the lines dispatch printed them with, so
  // a driver copies each exactly as dispatch sent it; next follows the last
  // end line, as a write's status does.
  lines.push(...subagentPromptLines(view));
  lines.push(`  next: ${view.next}`);
  return lines;
}

/** Each open dispatch's subagent prompt as dispatch printed it. */
function subagentPromptLines(view: StageRead): string[] {
  if (view.subagents.length === 0) return [];
  return [
    `  subagent prompts, as sent with dispatch ${view.subagentsDispatchId}:`,
    ...view.subagents.map((s, i) =>
      subagentPromptBlock(i + 1, view.subagents.length, s.skill, s.prompt)
    ),
  ];
}

/** The stage read as text: short by default, everything with full. */
export function stageText(
  view: StageRead,
  detail: "short" | "full" = "short",
): string {
  return (detail === "full" ? fullLines(view) : shortLines(view)).join("\n");
}
