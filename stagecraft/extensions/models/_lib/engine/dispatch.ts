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

import { type Json, jsonSafe } from "./canonical.ts";
import { type CelContext, evaluateCel } from "./cel_context.ts";
import {
  type BehaviorCall,
  type FactoryDefinition,
  findStage,
  skillLabel,
  type WorkflowCall,
} from "./definition_schema.ts";
import {
  artifactContract,
  evidenceContract,
  type PayloadSchema,
  validatePayload,
  withoutNotes,
} from "./payload_schema.ts";
import type { RunRecord } from "./run_record.ts";
import { nextDispatchId, resumeCheckpoint } from "./run_ops.ts";
import { checkpointName, payloadName } from "./run_store.ts";
import { modelNameViolation, workflowNameViolation } from "./swamp_names.ts";
import { hasPlaceholders, renderTarget, renderTemplate } from "./template.ts";

// ---------------------------------------------------------------------------
// The dispatch packet: what the current stage's work is, with its let values
// resolved, its inputs merged and checked, and its prompt and target
// rendered. Whoever does the work (an agent following the skill, or later a
// driver) reads the packet; recordDispatch stores its inputs, prompt and
// target for replay.
//
// The packet names the products the stage's work must record, each with the
// schema its payload is checked against; evidence a person records
// (recordedBy: person) is not the work's and is left out. A dispatch stage's
// subagents get prompts the engine writes whole (buildSubagentPrompts): the
// rendered prompt, then where to read injected products and where to write
// each result. The driver sends them as they are and records the result files
// unedited, so what is recorded is what was sent and what came back.
//
// Problems (a let value that fails, a placeholder with no value, a target
// that is not a name swamp would create, inputs that break inputsSchema) are
// reported in the packet, and ready is false, rather than thrown: the caller
// can show them and fix the run data.
// ---------------------------------------------------------------------------

/** A product the stage declares, with the contract its payload must meet. */
export interface ProductContract {
  kind: "artifact" | "evidence";
  name: string;
  /** The artifact this one reviews, when it is a review. */
  reviews?: string;
  schema: PayloadSchema;
}

/** The checkpoint a dispatch resumes from: the latest one an earlier
 * dispatch of the same stage entry wrote. */
export interface ResumeCheckpoint {
  fromDispatch: number;
  version: number;
  digest: string;
  /** Prints the checkpoint's payload, the version the run indexes. */
  read: string;
}

/** The reserved input a workflow or behavior stage gets when its inputsSchema
 * declares it. The underscore marks it as the engine's, not the author's. */
export const STAGECRAFT_INPUT = "_stagecraft";

export interface StagecraftInput {
  workItem: string;
  dispatchId: number;
  resume: ResumeCheckpoint | null;
  /** Each injected product the run indexes: its record and the version the
   * run accepted, with the command that prints it. A required inject with no
   * version in this era is absent. Only when the stage's declaration of the
   * input lists it (swamp-club #4653). */
  inject?: Record<string, InjectedVersion>;
}

/** An injected product's indexed version, for a workflow or behavior call. */
export interface InjectedVersion {
  /** The record's name in the work item's data: artifact-<name> or
   * evidence-<name>. */
  record: string;
  version: number;
  /** Prints the payload of that version. */
  read: string;
}

export interface DispatchPacket {
  stage: string;
  cycle: number;
  /** The work item's key. */
  workItem: string;
  /** The id this dispatch gets when it is recorded. */
  dispatchId: number;
  /** The checkpoint to resume from, or null. */
  resume: ResumeCheckpoint | null;
  mode: "interactive" | "dispatch" | "workflow" | "behavior";
  skills: string[];
  /** How many subagents a dispatch stage runs: one per skill, or one
   * reviewer when no skills are listed. Zero for other modes. */
  subagents: number;
  /** Resolved let values. */
  values: Record<string, Json>;
  /** For workflow and behavior stages: literal inputs plus the let values the
   * call passes. */
  inputs?: Record<string, Json>;
  /** The workflow to run, its name rendered. */
  workflow?: string;
  /** The behavior's method to call, its name rendered. */
  behavior?: { behaviorIdOrName: string; methodName: string };
  prompt?: string;
  command?: string;
  constraints?: string;
  /** The injected products to read: every required one, and each optional one
   * that was recorded. */
  inject: string[];
  /** The optional injects not recorded for this work item. Left out when
   * there are none. */
  notRecorded?: string[];
  /** For each injected product the run indexes, the command that prints the
   * version it indexes: the one gates and let values judged, never a later
   * version the run did not accept (swamp-club #4653). */
  reads: Record<string, string>;
  /** The required injects with no version in this era: absent on a first
   * pass through their loop, or after a reset. Left out when there are
   * none. */
  missing?: string[];
  /** Every product the stage's work records, in declaration order, its
   * schema without notes (descriptions are for the definition's authors).
   * Evidence a person records (recordedBy: person) is not the work's and is
   * left out. */
  products: ProductContract[];
  problems: string[];
  ready: boolean;
}

/** A stage's let values resolved from run data. Each one that fails is a
 * problem, and is named in `failed` so a placeholder naming it is not
 * reported again. */
export function evaluateLet(
  lets: Record<string, string> | undefined,
  context: CelContext,
  problems: string[],
): { values: Record<string, Json>; failed: Set<string> } {
  const values: Record<string, Json> = {};
  const failed = new Set<string>();
  for (const [name, expression] of Object.entries(lets ?? {})) {
    try {
      values[name] = evaluateCel(expression, context);
    } catch (error) {
      failed.add(name);
      problems.push(
        `let '${name}' (${expression}) failed: ${
          error instanceof Error ? error.message.split("\n")[0] : String(error)
        }`,
      );
    }
  }
  return { values, failed };
}

/** What a workflow or behavior call is given: a stage's work, or a terminal
 * stage's onEnter. */
export interface CallSpec {
  workflow?: WorkflowCall;
  behavior?: BehaviorCall;
  inputsSchema?: PayloadSchema;
}

/** A call resolved from let values: its target and merged inputs. */
export interface ResolvedCall {
  inputs: Record<string, Json>;
  workflow?: string;
  behavior?: { behaviorIdOrName: string; methodName: string };
}

/**
 * Resolve a workflow or behavior call: literal inputs, the let values its
 * passAsInputs lists, the reserved _stagecraft input when the inputsSchema
 * declares it, and its target with placeholders filled. Problems are pushed
 * onto `problems`; a target that cannot be rendered is left out.
 */
export function resolveCall(
  spec: CallSpec,
  values: Record<string, Json>,
  failedLet: ReadonlySet<string>,
  problems: string[],
  stagecraft: () => unknown,
): ResolvedCall {
  // A call's target with its placeholders filled. Filled from run data, it
  // must be a name swamp would create (swamp_names.ts), so a stray space,
  // newline or brace never reaches a swamp command line. A literal target is
  // left as written: it may name a model made before swamp's rule, and the
  // factory's validate warns about it (graph.ts).
  const target = (
    field: string,
    template: string,
    violation: (name: string) => string | undefined,
  ): string | undefined => {
    const rendered = renderTarget(template, values);
    // Literal: only its `\{{` escapes resolve, as written.
    if (!hasPlaceholders(template) && rendered.ok) return rendered.text;
    if (!rendered.ok) {
      for (const { name, value } of rendered.problems) {
        if (failedLet.has(name)) continue;
        problems.push(
          `${field} placeholder {{${name}}} needs a non-empty string, not ${
            describe(value)
          }`,
        );
      }
      return undefined;
    }
    const broken = violation(rendered.text);
    if (broken !== undefined) {
      problems.push(
        `${field} '${template}' gave ${
          JSON.stringify(rendered.text)
        }, which swamp would not accept: ${broken}`,
      );
      return undefined;
    }
    return rendered.text;
  };

  const call = spec.workflow ?? spec.behavior;
  const literal = jsonSafe(call?.inputs ?? {}) as Record<string, Json>;
  // Only the let values the call passes: swamp refuses a method
  // input the method does not declare. A value that failed to resolve is
  // already a problem.
  const inputs: Record<string, Json> = { ...literal };
  for (const name of call?.passAsInputs ?? []) {
    if (Object.hasOwn(values, name)) inputs[name] = values[name];
  }
  // Filled only when the call declares it and nothing else supplies it:
  // swamp refuses an input a method does not declare, and gives a method
  // no way to read another's arguments, so the inputsSchema is the one
  // place that says the call takes it.
  if (
    declaresInput(spec.inputsSchema, STAGECRAFT_INPUT) &&
    !(STAGECRAFT_INPUT in inputs)
  ) {
    inputs[STAGECRAFT_INPUT] = stagecraft() as Json;
  }
  const resolved: ResolvedCall = { inputs };
  if (spec.workflow !== undefined) {
    const name = target(
      "workflow.name",
      spec.workflow.name,
      workflowNameViolation,
    );
    if (name !== undefined) resolved.workflow = name;
  }
  if (spec.behavior !== undefined) {
    const behavior = target(
      "behavior.behaviorIdOrName",
      spec.behavior.behaviorIdOrName,
      modelNameViolation,
    );
    if (behavior !== undefined) {
      resolved.behavior = {
        behaviorIdOrName: behavior,
        methodName: spec.behavior.methodName,
      };
    }
  }
  if (spec.inputsSchema !== undefined) {
    for (const error of validatePayload(spec.inputsSchema, inputs) ?? []) {
      problems.push(`inputs: ${error}`);
    }
  }
  return resolved;
}

/** Build the dispatch packet for the run's current stage. */
export function buildDispatch(
  definition: FactoryDefinition,
  run: RunRecord,
  context: CelContext,
): DispatchPacket {
  const stage = findStage(definition, run.stage);
  if (stage === undefined) throw new Error(`no stage '${run.stage}'`);
  const work = stage.work ?? { mode: "interactive" as const };
  const problems: string[] = [];

  const { values, failed: failedLet } = evaluateLet(
    work.let,
    context,
    problems,
  );

  const render = (field: "systemPrompt" | "command"): string | undefined => {
    const text = work[field];
    if (text === undefined) return undefined;
    const rendered = renderTemplate(text, values);
    if (rendered.ok) return rendered.text;
    for (const name of rendered.missing) {
      problems.push(`${field} placeholder {{${name}}} has no value`);
    }
    return undefined;
  };

  const found = resumeCheckpoint(run);
  const resume: ResumeCheckpoint | null = found === undefined ? null : {
    fromDispatch: found.dispatchId,
    version: found.checkpoint.version,
    digest: found.checkpoint.digest,
    read:
      `swamp data query 'modelName == "${run.key}" && name == "${
        payloadName("checkpoint", checkpointName(found.dispatchId))
      }" && version == ${found.checkpoint.version}' --select content ` +
      "--single --json",
  };

  const optional = work.context?.optional ?? [];
  const absent = (work.context?.inject ?? []).filter((name) =>
    optional.includes(name) && !Object.hasOwn(context.artifacts, name) &&
    !Object.hasOwn(context.evidence, name)
  );

  const inject = (work.context?.inject ?? []).filter((n) =>
    !absent.includes(n)
  );
  const { reads, indexed, missing } = injectReads(
    definition,
    run.key,
    inject,
    run.products,
  );
  const packet: DispatchPacket = {
    stage: stage.id,
    cycle: context.stage.cycle,
    workItem: run.key,
    dispatchId: nextDispatchId(run),
    resume,
    mode: work.mode,
    skills: (work.skills ?? []).map(skillLabel),
    subagents: work.mode === "dispatch"
      ? Math.max(1, (work.skills ?? []).length)
      : 0,
    values,
    inject,
    ...(absent.length > 0 ? { notRecorded: absent } : {}),
    reads,
    ...(missing.length > 0 ? { missing } : {}),
    products: productsOf(stage),
    problems,
    ready: false,
  };
  const prompt = render("systemPrompt");
  if (prompt !== undefined) packet.prompt = prompt;
  const command = render("command");
  if (command !== undefined) packet.command = command;
  if (work.constraints !== undefined) packet.constraints = work.constraints;

  if (work.mode === "workflow" || work.mode === "behavior") {
    const call = resolveCall(
      work,
      values,
      failedLet,
      problems,
      (): StagecraftInput => ({
        workItem: packet.workItem,
        dispatchId: packet.dispatchId,
        resume: packet.resume,
        ...(takesInject(work.inputsSchema) ? { inject: indexed } : {}),
      }),
    );
    packet.inputs = call.inputs;
    if (call.workflow !== undefined) packet.workflow = call.workflow;
    if (call.behavior !== undefined) packet.behavior = call.behavior;
  }
  packet.ready = problems.length === 0;
  return packet;
}

/**
 * The read for each injected product: a data query naming its record and the
 * version the run indexes. swamp's data query keeps only the latest version
 * unless the predicate names one, and the latest may be a version the run
 * never accepted: one written before a crash, before the run committed it,
 * or one refused because swamp changed it on write (swamp-club #4596). A
 * product with no version in this era has no read: it is missing.
 */
export function injectReads(
  definition: FactoryDefinition,
  key: string,
  inject: readonly string[],
  products: RunRecord["products"],
): {
  reads: Record<string, string>;
  indexed: Record<string, InjectedVersion>;
  missing: string[];
} {
  const reads: Record<string, string> = {};
  const indexed: Record<string, InjectedVersion> = {};
  const missing: string[] = [];
  for (const name of inject) {
    const kind = kindOf(definition, name);
    const ref = kind === "artifact"
      ? products.artifacts[name]
      : products.evidence[name];
    if (ref === undefined) {
      missing.push(name);
      continue;
    }
    const record = payloadName(kind, name);
    reads[name] = `swamp data query 'modelName == "${key}" && ` +
      `name == "${record}" && version == ${ref.version}' --select content ` +
      "--single --json";
    indexed[name] = { record, version: ref.version, read: reads[name] };
  }
  return { reads, indexed, missing };
}

/**
 * Refuse a packet whose injected reads no longer match the run the dispatch
 * commits with: a product recorded again at the same stage after the packet
 * was built. The prompts, the reads and the _stagecraft input all come from
 * the packet, so they agree with each other only while it is current.
 */
export function checkInjectedVersions(
  definition: FactoryDefinition,
  packet: DispatchPacket,
  run: RunRecord,
): string | null {
  const { reads } = injectReads(
    definition,
    run.key,
    packet.inject,
    run.products,
  );
  const changed = packet.inject.filter((name) =>
    reads[name] !== packet.reads[name]
  );
  if (changed.length === 0) return null;
  return `stale: ${
    changed.map((name) => `'${name}'`).join(", ")
  } was recorded after this packet was built; read the work item's status ` +
    "and dispatch again";
}

/** Whether the stage's declaration of the _stagecraft input lists `inject`.
 * Added after workItem, dispatchId and resume, it is opt-in: the workflow or
 * method may declare _stagecraft strictly in its own inputs, which stagecraft
 * cannot see, so a stage that does not ask for it gets the input as before. */
function takesInject(schema: PayloadSchema | undefined): boolean {
  const properties = schema?.properties;
  if (properties === null || typeof properties !== "object") return false;
  const declared = (properties as Record<string, unknown>)[STAGECRAFT_INPUT];
  if (declared === null || typeof declared !== "object") return false;
  const listed = (declared as Record<string, unknown>).properties;
  return listed !== null && typeof listed === "object" &&
    Object.hasOwn(listed, "inject");
}

function declaresInput(
  schema: PayloadSchema | undefined,
  name: string,
): boolean {
  const properties = schema?.properties;
  return properties !== null && typeof properties === "object" &&
    Object.hasOwn(properties, name);
}

/** The packet's products: what the stage's work records, with each
 * contract. run_ops.ts stageWorkProducts lists the same names. */
export function productsOf(
  stage: NonNullable<ReturnType<typeof findStage>>,
): ProductContract[] {
  const products: ProductContract[] = (stage.artifacts ?? []).map((spec) => ({
    kind: "artifact",
    name: spec.name,
    ...(spec.reviews !== undefined ? { reviews: spec.reviews } : {}),
    schema: withoutNotes(artifactContract(spec)),
  }));
  const result = stage.work?.resultEvidence;
  for (const spec of stage.evidence ?? []) {
    if (spec.recordedBy === "person") continue;
    products.push({
      kind: "evidence",
      name: spec.name,
      schema: withoutNotes(evidenceContract(spec, spec.name === result)),
    });
  }
  if (
    result !== undefined &&
    !(stage.evidence ?? []).some((spec) => spec.name === result)
  ) {
    products.push({
      kind: "evidence",
      name: result,
      schema: withoutNotes(evidenceContract(undefined, true)),
    });
  }
  return products;
}

/** What one subagent of a dispatch stage is sent. */
export interface SubagentPrompt {
  /** The skill this subagent follows, when the stage lists skills. */
  skill?: string;
  /** Where the subagent writes each product's result file (its name and
   * payload, a swamp input file), by product name. */
  resultPaths: Record<string, string>;
  /** The whole prompt, ready to send as it is. */
  prompt: string;
}

/**
 * One subagent's prompt between the lines dispatch prints it with, so a
 * driver sends exactly what is between them. `stage` prints an open
 * dispatch's prompts the same way (swamp-club #5032).
 */
export function subagentPromptBlock(
  n: number,
  total: number,
  skill: string | undefined,
  prompt: string,
): string {
  return `--- subagent ${n} of ${total}` +
    (skill !== undefined ? ` (${skill})` : "") +
    ` prompt; send it as it is ---\n${prompt}--- end subagent ${n} prompt ---`;
}

/**
 * The prompts for a dispatch stage's subagents, one each: the rendered
 * prompt byte for byte, then a fixed section naming the skill to follow,
 * where to read each injected product, which optional ones were not recorded,
 * and where to write each product's result file, its name and payload, with
 * the schema the payload must meet.
 * Empty for other modes.
 */
export function buildSubagentPrompts(
  definition: FactoryDefinition,
  packet: DispatchPacket,
  where: { key: string; dispatchId: number; resultDir: string },
): SubagentPrompt[] {
  if (packet.mode !== "dispatch") return [];
  const dir = where.resultDir.replace(/\/+$/, "");
  const missing = packet.missing ?? [];
  const reads = Object.entries(packet.reads).map(([name, read]) =>
    `- ${name}: ${read}`
  );
  return Array.from({ length: packet.subagents }, (_, i) => {
    const skill = packet.skills[i];
    // A skill read from a file is sent as its text; a named one by name.
    const entry = findStage(definition, packet.stage)?.work?.skills?.[i];
    const skillText = entry !== undefined && typeof entry !== "string"
      ? entry.text
      : undefined;
    const resultPaths: Record<string, string> = {};
    const writes: string[] = [];
    for (const product of packet.products) {
      const path = `${dir}/${where.key}-d${where.dispatchId}-${
        i + 1
      }-${product.name}.json`;
      resultPaths[product.name] = path;
      // Several subagents on one findings artifact are joined into one
      // record, so each numbers its findings apart from the others.
      const prefix = packet.subagents > 1 && isFindings(definition, product)
        ? `  Start every finding id with S${i + 1}- (S${i + 1}-F1, ` +
          `S${i + 1}-F2, ...), so ids from different subagents never ` +
          "collide.\n"
        : "";
      writes.push(
        `- ${product.kind} ${product.name}: write it to ${path} as\n` +
          `  {"name": ${
            JSON.stringify(product.name)
          }, "payload": <payload>}\n` +
          prefix +
          `  The payload's schema:\n${
            indent(JSON.stringify(product.schema, null, 2))
          }`,
      );
    }
    const sections = [
      ...(skillText !== undefined
        ? [
          `Follow these instructions (from ${skill}):\n\n${
            skillText.replace(/\n$/, "")
          }`,
        ]
        : skill !== undefined
        ? [`Follow the ${skill} skill.`]
        : []),
      ...(reads.length > 0
        ? [
          "Read these products fresh from the store. Each command prints\n" +
          "the product's payload as one JSON object, the version this work\n" +
          "item accepted. If it exits non-zero with an error (the record is\n" +
          "missing or not alone), stop and report that; never guess the\n" +
          "product.\n" +
          reads.join("\n"),
        ]
        : []),
      ...(missing.length > 0
        ? [
          "Missing for this work item, though this stage needs them.\n" +
          "Stop and report that; never guess the product:\n" +
          missing.map((name) => `- ${name}`).join("\n"),
        ]
        : []),
      ...(packet.notRecorded !== undefined
        ? [
          "Not recorded for this work item, which this stage allows, so do\n" +
          "not look for them:\n" +
          packet.notRecorded.map((name) => `- ${name}`).join("\n"),
        ]
        : []),
      ...(packet.resume !== null
        ? [
          `An earlier attempt at this work (dispatch ${packet.resume.fromDispatch})\n` +
          "left a checkpoint. Read it and resume from it rather than\n" +
          `starting over:\n- ${packet.resume.read}`,
        ]
        : []),
      ...(writes.length > 0
        ? [
          "Write your result as JSON, one file per product: an object with\n" +
          'the product\'s "name" and its "payload", and nothing else. The\n' +
          "file is recorded as written. These files are the only thing you\n" +
          `may write.\n${writes.join("\n")}`,
        ]
        : []),
    ];
    const prompt = [
      ...(packet.prompt !== undefined
        ? [packet.prompt.replace(/\n$/, "")]
        : []),
      ...(sections.length > 0 ? ["---", ...sections] : []),
    ].join("\n\n") + "\n";
    return {
      ...(skill !== undefined ? { skill } : {}),
      resultPaths,
      prompt,
    };
  });
}

function isFindings(
  definition: FactoryDefinition,
  product: ProductContract,
): boolean {
  return product.kind === "artifact" &&
    definition.stages.some((stage) =>
      (stage.artifacts ?? []).some((spec) =>
        spec.name === product.name && spec.kind === "findings"
      )
    );
}

/** Whether a name is an artifact or evidence; a definition keeps them apart. */
function kindOf(
  definition: FactoryDefinition,
  name: string,
): "artifact" | "evidence" {
  return definition.stages.some((stage) =>
      (stage.artifacts ?? []).some((spec) => spec.name === name)
    )
    ? "artifact"
    : "evidence";
}

function indent(text: string): string {
  return text.split("\n").map((line) => `    ${line}`).join("\n");
}

/** A value that cannot fill a target, in words. */
function describe(value: unknown): string {
  if (value === undefined) return "no value";
  if (value === null) return "null";
  if (value === "") return "an empty string";
  if (Array.isArray(value)) return "a list";
  if (typeof value === "object") return "an object";
  return `${typeof value === "bigint" ? "number" : typeof value} ${
    String(value)
  }`;
}
