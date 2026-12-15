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
import { parse as parseCel } from "npm:@marcbachmann/cel-js@7.6.1";
import {
  driveResultRefusal,
  FINDINGS_SCHEMA,
  lintFieldSchema,
  lintPayloadSchema,
  type PayloadSchema,
  SEVERITIES,
} from "./payload_schema.ts";
import type { CelContext } from "./cel_context.ts";
import { isCelNode, productKind, productRefs } from "./cel_refs.ts";
import { DEFAULT_TRACKER_KIND, TrackerNameSchema } from "./tracker_binding.ts";
import { IDENTIFIER_PATTERN, undeclaredPlaceholders } from "./template.ts";
import { parseSummary } from "./entry_summary.ts";

// ---------------------------------------------------------------------------
// The factory definition meta-schema: what a stagecraft factory definition
// looks like as data. Ported from @swamp/software-factory's definition schema,
// with three changes:
//
// - Payload schemas are standard JSON Schema 2020-12 (payload_schema.ts),
//   not a home-grown dialect.
// - Runtime values are bare CEL strings in `work.let`, cel gates and a
//   human-approval gate's `when`, never `${{ }}`. A factory definition is
//   stored in its factory's globalArguments, where swamp evaluates `${{ }}`
//   before each method runs. Text fields (prompts, command, a call's
//   target) refer to let values by name with `{{name}}` placeholders
//   (template.ts); a call's `passAsInputs` sends let values as inputs.
// - Referential integrity is part of the schema, so a factory definition with a
//   dangling reference fails when it is saved, not when a work item reaches
//   the broken stage. Graph analysis (reachability, dead ends, ambiguous
//   exits) is in graph.ts.
//
// Structure is by identity, never by name convention: the resultEvidence of a
// stage and an evidence entry of the same name on that stage are one
// declaration (#897).
// ---------------------------------------------------------------------------

export const DEFINITION_SCHEMA_VERSION = 5;

/** Names for stages, transitions, artifacts, evidence, gates. Safe as path
 * segments and shell words on every platform (#2290). */
const NAME_PATTERN = /^[a-z][a-z0-9_-]*$/;

export const NameSchema = z.string().regex(
  NAME_PATTERN,
  "must be lowercase alphanumeric with '-'/'_' separators, starting with a letter",
);

/** Default re-entry limit for every stage. Never unlimited by omission. */
export const DEFAULT_MAX_CYCLES = 5;

/**
 * Default dispatches allowed per stage entry: one execution plus one
 * tolerated retry. The next dispatch parks the work item for a human.
 */
export const DEFAULT_MAX_DISPATCHES = 2;

/**
 * Default interrupted dispatches allowed per stage entry. They do not count
 * against the dispatch cap, but past this many the next dispatch parks the
 * work item for a human too, so calling every failure an interruption cannot
 * get round the runaway-loop guard.
 */
export const DEFAULT_MAX_INTERRUPTIONS = 3;

/** Approvals a human-approval gate needs when it names no minApprovals. */
export const DEFAULT_MIN_APPROVALS = 1;

// ---------------------------------------------------------------------------
// Field documentation
// ---------------------------------------------------------------------------

/** Where the studio's field explorer puts a stage or work field. */
export const FIELD_GROUPS = [
  "identity",
  "work",
  "prompts",
  "products",
  "exits",
  "limits",
  "ticket",
] as const;

export type FieldGroup = typeof FIELD_GROUPS[number];

/**
 * How a field's value reads, where its zod type alone does not say: prose
 * (long text for people or agents), a CEL expression, a JSON Schema document,
 * or text with `{{name}}` placeholders.
 */
export type FieldKind = "prose" | "cel" | "schema" | "template";

/**
 * What a field means, written once here: field_docs.ts reads it for the
 * studio's field explorer and for REFERENCE.md's generated field tables, and
 * field_docs_test fails when a field has none. It is metadata only; it never
 * changes what the schema accepts.
 */
export interface FieldDoc {
  /** What the field does, and what leaving it out means. */
  description: string;
  /** The value the engine uses when the field is left out. */
  default?: string | number | boolean;
  /** A default that is not a literal, in words ("the stage's status"). */
  defaultText?: string;
  group?: FieldGroup;
  kind?: FieldKind;
  /** The work modes that accept the field; absent: every mode. */
  modes?: readonly WorkMode[];
  /** The field is required in its modes (it is optional in the others only
   * because they refuse it). */
  requiredInModes?: true;
}

/** Attaches a field's documentation. zod's meta returns a copy, so a shared
 * base schema (NameSchema) is never labelled by one of its uses. */
function doc<T extends z.ZodType>(schema: T, fieldDoc: FieldDoc): T {
  return schema.meta({ ...fieldDoc }) as T;
}

export const SeveritySchema = z.enum(SEVERITIES);

// ---------------------------------------------------------------------------
// Payload schemas and CEL
// ---------------------------------------------------------------------------

/** A JSON Schema 2020-12 document, checked when the factory definition is
 * saved. */
export const PayloadSchemaSchema: z.ZodType<PayloadSchema> = z.record(
  z.string(),
  z.unknown(),
).superRefine((schema, ctx) => {
  for (const issue of lintPayloadSchema(schema)) {
    ctx.addIssue({ code: "custom", path: issue.path, message: issue.message });
  }
});

/** A payload schema for a JSON object (artifacts, evidence, inputs). */
export const ObjectPayloadSchemaSchema = PayloadSchemaSchema.refine(
  (schema) => schema.type === "object",
  "must declare type: object (payloads are JSON objects)",
);

const TEMPLATE_OPEN = "${{";

/**
 * The names CEL reads from its context (cel_context.ts). A macro or cel.bind
 * variable may not reuse one: it would hide the context's value for the rest
 * of the expression, and tools that read CEL, such as the product reference
 * check (cel_refs.ts), take these names to always mean the context's.
 */
export const CEL_VOCABULARY = [
  "item",
  "stage",
  "artifacts",
  "evidence",
  "validations",
] as const satisfies readonly (keyof CelContext)[];

// Every context name is listed: this fails to compile when one is missing.
const _vocabularyComplete: Exclude<
  keyof CelContext,
  typeof CEL_VOCABULARY[number]
> extends never ? true : never = true;

/** Comprehension macros, whose leading arguments are variables they bind. */
const COMPREHENSIONS = new Set([
  "all",
  "exists",
  "exists_one",
  "existsOne",
  "map",
  "filter",
  "transformList",
  "transformMap",
  "transformMapEntry",
]);

/** Variables the expression's macros and cel.bind calls bind. */
function boundVariables(node: unknown, out: string[] = []): string[] {
  if (Array.isArray(node)) {
    for (const child of node) boundVariables(child, out);
    return out;
  }
  if (!isCelNode(node)) return out;
  if (node.op === "rcall") {
    const [name, receiver, args] = node.args as [string, unknown, unknown[]];
    let vars: unknown[] = [];
    if (name === "bind") {
      if (
        isCelNode(receiver) && receiver.op === "id" && receiver.args === "cel"
      ) {
        vars = args.slice(0, 1);
      }
    } else if (COMPREHENSIONS.has(name)) {
      // map(x, p, t) and filter bind one variable; the others may bind two.
      const most = name === "map" || name === "filter" ? 1 : 2;
      vars = args.slice(0, Math.min(most, args.length - 1));
    }
    for (const v of vars) {
      if (isCelNode(v) && v.op === "id" && typeof v.args === "string") {
        out.push(v.args);
      }
    }
  }
  if (node.op !== "id" && node.op !== "value") boundVariables(node.args, out);
  return out;
}

/** A bare CEL expression, syntax-checked when the factory definition is saved.
 */
export const CelExpressionSchema = z.string().min(1).superRefine(
  (expr, ctx) => {
    if (expr.includes(TEMPLATE_OPEN)) {
      ctx.addIssue({
        code: "custom",
        message: "write bare CEL without ${{ }}: the definition is data, and " +
          "swamp would evaluate ${{ }} before each method runs",
      });
      return;
    }
    let ast: unknown;
    try {
      ast = parseCel(expr).ast;
    } catch (error) {
      ctx.addIssue({
        code: "custom",
        message: `not valid CEL: ${
          error instanceof Error ? error.message : String(error)
        }`,
      });
      return;
    }
    const reserved: readonly string[] = CEL_VOCABULARY;
    for (const name of new Set(boundVariables(ast))) {
      if (reserved.includes(name)) {
        ctx.addIssue({
          code: "custom",
          message: `'${name}' is a name the CEL context defines (${
            CEL_VOCABULARY.join(", ")
          }); a macro or cel.bind variable may not reuse it`,
        });
      }
    }
  },
);

// ---------------------------------------------------------------------------
// Gates
// ---------------------------------------------------------------------------

/**
 * Prose for the factory definition's authors: why the gate is there. Shown in
 * the studio; no engine path sends it to an agent.
 */
const GateDescriptionSchema = doc(z.string().optional(), {
  description: "Why the gate is there, for the definition's authors. Shown " +
    "in the studio; never sent to whoever does the work.",
  kind: "prose",
});

/** The gate's type, which decides what its config holds. */
const gateType = <T extends string>(type: T) =>
  doc(z.literal(type), {
    description: "The kind of gate, which decides what its config holds.",
  });

const gateConfig = <T extends z.ZodType>(schema: T) =>
  doc(schema, {
    description: "The gate's settings, which depend on its type.",
  });

export const ArtifactExistsGateSchema = z.strictObject({
  type: gateType("artifact-exists"),
  description: GateDescriptionSchema,
  config: gateConfig(z.strictObject({
    artifact: doc(NameSchema, {
      description: "The artifact that must have been recorded, in any stage " +
        "or cycle.",
    }),
  })),
}).meta({
  description: "Passes once the artifact has been recorded at least once.",
});

export const ArtifactFreshGateSchema = z.strictObject({
  type: gateType("artifact-fresh"),
  description: GateDescriptionSchema,
  config: gateConfig(z.strictObject({
    artifact: doc(NameSchema, {
      description: "The review artifact that must be current. It declares " +
        "reviews, and must have been recorded against the latest version of " +
        "the artifact it reviews.",
    }),
    recordedThisCycle: doc(z.boolean().optional(), {
      description: "Also require the artifact to have been recorded in this " +
        "entry into the stage, not an earlier one.",
      default: false,
    }),
  })),
}).meta({
  description: "Passes when a review artifact was recorded against the " +
    "current version of the artifact it reviews.",
});

/** The severities that block, shared by findings-clear and findings-open. */
const blockingSeverities = (verb: string) =>
  doc(z.array(SeveritySchema).min(1), {
    description: `The severities that ${verb}. An unresolved finding at ` +
      "any other severity is ignored.",
  });

const findingsArtifact = doc(NameSchema, {
  description: "The findings artifact (kind: findings) to read.",
});

export const FindingsClearGateSchema = z.strictObject({
  type: gateType("findings-clear"),
  description: GateDescriptionSchema,
  config: gateConfig(z.strictObject({
    artifact: findingsArtifact,
    blocking: blockingSeverities("keep the gate closed"),
  })),
}).meta({
  description: "Passes when the findings artifact has no unresolved finding " +
    "at a blocking severity.",
});

/**
 * The mirror of findings-clear: passes while the findings artifact has an
 * unresolved finding at one of the blocking severities. A rework exit gated on
 * it and an approve exit gated on findings-clear, with the same `blocking`,
 * never pass together.
 */
export const FindingsOpenGateSchema = z.strictObject({
  type: gateType("findings-open"),
  description: GateDescriptionSchema,
  config: gateConfig(z.strictObject({
    artifact: findingsArtifact,
    blocking: blockingSeverities("open the gate"),
  })),
}).meta({
  description: "The mirror of findings-clear: passes while the findings " +
    "artifact has an unresolved finding at a blocking severity, for a " +
    "rework exit.",
});

/**
 * A person's decision. With `when`, the gate applies only while that CEL
 * expression over run data is true; while it is false the gate passes and no
 * one is asked.
 */
export const HumanApprovalGateSchema = z.strictObject({
  type: gateType("human-approval"),
  description: GateDescriptionSchema,
  config: gateConfig(z.strictObject({
    id: doc(NameSchema, {
      description: "The approval's name: a person approves it by this id, " +
        "and tracker entries and duplicates refer to it.",
    }),
    minApprovals: doc(z.number().int().positive().optional(), {
      description: "How many people must approve before the gate passes.",
      default: DEFAULT_MIN_APPROVALS,
    }),
    when: doc(CelExpressionSchema.optional(), {
      description: "A CEL condition over run data. While it is false the " +
        "gate passes and no one is asked. Absent: a person is always asked.",
      kind: "cel",
    }),
  })),
}).meta({
  description: "A person's decision: passes once enough people approve.",
});

/**
 * Field paths to values an evidence payload must hold. A key of __proto__ is
 * refused: zod drops it when building the record, which would silently turn
 * the requirement into none.
 */
const RequireFieldSchema = z.unknown().superRefine((raw, ctx) => {
  if (
    raw !== null && typeof raw === "object" && Object.hasOwn(raw, "__proto__")
  ) {
    ctx.addIssue({
      code: "custom",
      message: "requireField cannot name '__proto__'",
    });
  }
}).pipe(z.record(z.string(), z.unknown()));

/**
 * Field paths to JSON Schema 2020-12 fragments the evidence payload's value
 * there must satisfy: a sibling of requireField rather than operator objects
 * inside it, because a requireField value may itself be any object. The same
 * __proto__ refusal applies.
 */
const MatchSchema = z.unknown().superRefine((raw, ctx) => {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) return;
  if (Object.hasOwn(raw, "__proto__")) {
    ctx.addIssue({ code: "custom", message: "match cannot name '__proto__'" });
    return;
  }
  for (const [field, schema] of Object.entries(raw)) {
    for (const issue of lintFieldSchema(schema)) {
      ctx.addIssue({
        code: "custom",
        path: [field, ...issue.path],
        message: issue.message,
      });
    }
  }
}).pipe(
  z.record(
    z.string(),
    z.union([z.boolean(), z.record(z.string(), z.unknown())]),
  ),
);

export const EvidenceRecordedGateSchema = z.strictObject({
  type: gateType("evidence-recorded"),
  description: GateDescriptionSchema,
  config: gateConfig(z.strictObject({
    name: doc(NameSchema, {
      description: "The evidence that must have been recorded.",
    }),
    requireField: doc(RequireFieldSchema.optional(), {
      description: "Field paths to the exact values the evidence payload " +
        "must hold, such as status: succeeded. Absent: any payload passes.",
    }),
    match: doc(MatchSchema.optional(), {
      description: "Field paths to JSON Schema fragments the payload's " +
        "value there must satisfy, for checks an exact value can't express.",
    }),
    /** Shown, with the detail, when a field's value does not qualify. */
    message: doc(z.string().optional(), {
      description: "Shown, with the detail, when a field's value does not " +
        "qualify.",
    }),
  })),
}).meta({
  description: "Passes once the evidence is recorded and its payload holds " +
    "the required values.",
});

export const CooldownGateSchema = z.strictObject({
  type: gateType("cooldown"),
  description: GateDescriptionSchema,
  config: gateConfig(
    z.strictObject({
      afterEvidence: doc(NameSchema.optional(), {
        description: "The evidence whose latest record starts the wait. " +
          "Give this or afterArtifact, not both.",
      }),
      afterArtifact: doc(NameSchema.optional(), {
        description: "The artifact whose latest record starts the wait. " +
          "Give this or afterEvidence, not both.",
      }),
      seconds: doc(z.number().positive(), {
        description: "How long to wait after that record before the gate " +
          "passes.",
      }),
    }).refine(
      (c) =>
        (c.afterEvidence === undefined) !== (c.afterArtifact === undefined),
      "exactly one of afterEvidence or afterArtifact is required",
    ),
  ),
}).meta({
  description: "Passes once enough time has gone by since a product was " +
    "recorded.",
});

export const MaxCyclesGateSchema = z.strictObject({
  type: gateType("max-cycles"),
  description: GateDescriptionSchema,
  config: gateConfig(z.strictObject({
    stage: doc(NameSchema, {
      description: "The stage whose entries are counted.",
    }),
    limit: doc(z.number().int().positive(), {
      description: "The gate passes while that stage has been entered fewer " +
        "times than this.",
    }),
    invert: doc(z.boolean().optional(), {
      description: "Pass at the limit or past it instead, for the route " +
        "taken once the loop has run out.",
      default: false,
    }),
  })),
}).meta({
  description: "Passes while a stage has been entered fewer times than a " +
    "limit, or, inverted, once it has reached it.",
});

export const CelGateSchema = z.strictObject({
  type: gateType("cel"),
  description: GateDescriptionSchema,
  config: gateConfig(z.strictObject({
    expr: doc(CelExpressionSchema, {
      description: "A CEL condition over run data; the gate passes while it " +
        "is true.",
      kind: "cel",
    }),
    message: doc(z.string().optional(), {
      description: "Shown when the condition is false. Absent: the " +
        "expression itself is shown.",
    }),
  })),
}).meta({
  description: "Passes while a CEL condition over run data is true.",
});

/**
 * The gate library. software-factory's `workflow-succeeded` is not here: at
 * launch, run outcomes are attested as resultEvidence and gated with
 * `evidence-recorded` (requireField: { status: succeeded }), because no
 * component yet dispatches runs and so knows their identity.
 */
export const GateSchema = z.discriminatedUnion("type", [
  ArtifactExistsGateSchema,
  ArtifactFreshGateSchema,
  FindingsClearGateSchema,
  FindingsOpenGateSchema,
  HumanApprovalGateSchema,
  EvidenceRecordedGateSchema,
  CooldownGateSchema,
  MaxCyclesGateSchema,
  CelGateSchema,
]);

export type GateSpec = z.infer<typeof GateSchema>;

// ---------------------------------------------------------------------------
// Work
// ---------------------------------------------------------------------------

/**
 * Let values sent as call inputs, under their own names and with their types
 * kept. A let value not listed is never sent: swamp refuses a method
 * input the method does not declare.
 */
const PassAsInputsSchema = doc(
  z.array(z.string().min(1)).refine(
    (names) => new Set(names).size === names.length,
    "each name may appear once",
  ).optional(),
  {
    description: "The let values sent as inputs, under their own names and " +
      "with their types kept. A let value not listed is never sent.",
  },
);

const CallInputsSchema = doc(z.record(z.string(), z.unknown()).optional(), {
  description: "Literal inputs sent with the call, beside the let values " +
    "passAsInputs lists. A name may not be both.",
});

export const WorkflowCallSchema = z.strictObject({
  /** The workflow to run; may use `{{name}}` placeholders. */
  name: doc(z.string().min(1), {
    description: "The swamp workflow to run. May use {{name}} placeholders " +
      "for let values.",
    kind: "template",
  }),
  inputs: CallInputsSchema,
  passAsInputs: PassAsInputsSchema,
});

export const BehaviorCallSchema = z.strictObject({
  /** The swamp behavior to call; may use `{{name}}` placeholders. */
  behaviorIdOrName: doc(z.string().min(1), {
    description: "The swamp behavior to call, by id or name. May use " +
      "{{name}} placeholders for let values.",
    kind: "template",
  }),
  methodName: doc(z.string().min(1), {
    description: "The behavior's method to run.",
  }),
  inputs: CallInputsSchema,
  passAsInputs: PassAsInputsSchema,
}, {
  // schemaVersion 4's name is upgraded on read (definition_upgrade.ts), so one
  // here was written at version 5.
  error: (issue) =>
    issue.code === "unrecognized_keys" && issue.keys.includes("modelIdOrName")
      ? "modelIdOrName became behaviorIdOrName in schemaVersion 5"
      : undefined,
});

export type WorkflowCall = z.infer<typeof WorkflowCallSchema>;
export type BehaviorCall = z.infer<typeof BehaviorCallSchema>;

export const WorkContextSchema = z.strictObject({
  /** Artifacts and evidence handed to whoever does the work. */
  inject: doc(z.array(NameSchema).optional(), {
    description: "Artifacts and evidence handed to whoever does the work. " +
      "A required one that is missing stops the work.",
  }),
  /** The injected products a route to this stage may leave unrecorded. The
   * work is told which are absent, rather than failing to read them. */
  optional: doc(z.array(NameSchema).optional(), {
    description: "The injected products a route to this stage may leave " +
      "unrecorded. The work is told which are absent instead of failing. " +
      "Only names inject lists.",
  }),
});

/**
 * A stage's skill: a name, or, in a definition a work item pinned, a skill
 * whose text was read from a file. As written, a file skill is `{ file }`;
 * the text is filled in from the file at pin (includes.ts), never written.
 */
export const SkillEntrySchema = z.union([
  z.string().min(1),
  z.strictObject({
    file: doc(z.string().min(1), {
      description:
        "The repo file the skill is read from, as { file: <path> } " +
        "names it.",
    }),
    text: doc(z.string(), {
      description: "The file's text, filled in when a work item starts; " +
        "never written by hand.",
    }),
  }),
]);

export type SkillEntry = z.infer<typeof SkillEntrySchema>;

/** How a skill is named in a packet, the studio and prompts: its name, or the
 * path its text was read from. */
export function skillLabel(entry: SkillEntry): string {
  return typeof entry === "string" ? entry : entry.file;
}

export const WORK_MODES = [
  "interactive",
  "dispatch",
  "workflow",
  "behavior",
] as const;

export type WorkMode = typeof WORK_MODES[number];

/** The let names, placeholders and passAsInputs of a block with calls (a
 * stage's work, a terminal stage's onEnter). */
function checkCallBlocks(
  work: {
    let?: Record<string, string>;
    systemPrompt?: string;
    command?: string;
    workflow?: WorkflowCall;
    behavior?: BehaviorCall;
  },
  issue: (path: string | (string | number)[], message: string) => void,
): void {
  // Checked here rather than as a record key schema, whose own message zod
  // replaces with "Invalid key in record".
  for (const name of Object.keys(work.let ?? {})) {
    if (!IDENTIFIER_PATTERN.test(name)) {
      issue(
        ["let", name],
        "a let name is an identifier (letters, digits, '_'; not starting " +
          "with a digit), so it can be used as {{name}}",
      );
    }
  }
  const names = Object.keys(work.let ?? {}).filter((name) =>
    IDENTIFIER_PATTERN.test(name)
  );
  const placeholders = (path: string[], text: string | undefined) => {
    if (text === undefined) return;
    for (const name of undeclaredPlaceholders(text, names)) {
      issue(
        path,
        `{{${name}}} is not a declared let value; declare it under let, ` +
          "or write \\{{ for a literal {{",
      );
    }
  };
  placeholders(["systemPrompt"], work.systemPrompt);
  placeholders(["command"], work.command);
  placeholders(["workflow", "name"], work.workflow?.name);
  placeholders(
    ["behavior", "behaviorIdOrName"],
    work.behavior?.behaviorIdOrName,
  );
  for (const block of ["workflow", "behavior"] as const) {
    const call = work[block];
    if (call === undefined) continue;
    const literals = call.inputs ?? {};
    (call.passAsInputs ?? []).forEach((name, i) => {
      const at = [block, "passAsInputs", i];
      if (!names.includes(name)) {
        issue(
          at,
          `'${name}' is not a declared let value; declare it under let`,
        );
      } else if (Object.hasOwn(literals, name)) {
        issue(at, `'${name}' is both a literal input and passed; keep one`);
      }
    });
  }
}

export const WorkSchema = z.strictObject({
  mode: doc(z.enum(WORK_MODES), {
    description: "Who does the work. interactive: an agent with a person in " +
      "the session. dispatch: a fresh agent with a packet, alone. workflow: " +
      "a swamp workflow runs. behavior: a swamp behavior's method runs.",
    group: "work",
  }),
  /**
   * Prose for the factory definition's authors: what the work is and why. Shown
   * in the studio; never sent to whoever does the work (that is systemPrompt
   * and command).
   */
  description: doc(z.string().optional(), {
    description: "What the work is and why, for the definition's authors. " +
      "Shown in the studio; never sent to whoever does the work.",
    group: "work",
    kind: "prose",
  }),
  skills: doc(z.array(SkillEntrySchema).optional(), {
    description: "Skills whoever does the work follows: a name, which the " +
      "agent finds where its skills are installed, or { file: <path> }, a " +
      "skill read from a repo file and sent as instructions. A dispatch " +
      "stage runs one subagent per skill, or one reviewer when none are " +
      "listed.",
    group: "work",
  }),
  /** Prose for whoever does the work; may use `{{name}}` placeholders. */
  systemPrompt: doc(z.string().optional(), {
    description: "Prose for whoever does the work: the role and how to " +
      "approach it. May use {{name}} placeholders for let values. Or " +
      "{ file: <path> }: a repo file whose text is read in when a work " +
      "item starts.",
    group: "prompts",
    kind: "prose",
  }),
  /** Command for whoever does the work; may use `{{name}}` placeholders. */
  command: doc(z.string().optional(), {
    description: "What to do now, for whoever does the work. May use " +
      "{{name}} placeholders for let values. Or { file: <path> }: a repo " +
      "file whose text is read in when a work item starts.",
    group: "prompts",
    kind: "prose",
  }),
  constraints: doc(z.string().optional(), {
    description: "Rules whoever does the work must keep to, sent with the " +
      "prompt and command. Or { file: <path> }: a repo file whose text is " +
      "read in when a work item starts.",
    group: "prompts",
    kind: "prose",
  }),
  context: doc(WorkContextSchema.optional(), {
    description: "The products handed to whoever does the work. Absent: " +
      "none are injected.",
    group: "work",
  }),
  workflow: doc(WorkflowCallSchema.optional(), {
    description: "The swamp workflow a workflow stage runs.",
    group: "work",
    modes: ["workflow"],
    requiredInModes: true,
  }),
  behavior: doc(BehaviorCallSchema.optional(), {
    description: "The swamp behavior method a behavior stage runs.",
    group: "work",
    modes: ["behavior"],
    requiredInModes: true,
  }),
  /**
   * Named values resolved from run data when the stage is dispatched, each a
   * bare CEL expression. They fill `{{name}}` placeholders in systemPrompt,
   * command and a call's target (workflow.name, behavior.behaviorIdOrName). A
   * `workflow` or `behavior` call sends the ones its `passAsInputs` lists, and
   * no others; `interactive` and `dispatch` stages hand them all to the agent
   * as data. The resolved values are recorded on the dispatch.
   */
  let: doc(z.record(z.string(), CelExpressionSchema).optional(), {
    description: "Named values resolved from run data at dispatch, each a " +
      "CEL expression. They fill {{name}} placeholders; interactive and " +
      "dispatch stages hand them all to the agent, and a call sends the " +
      "ones passAsInputs lists.",
    group: "work",
    kind: "cel",
  }),
  /** Schema the merged inputs of a workflow or behavior call must satisfy. */
  inputsSchema: doc(ObjectPayloadSchemaSchema.optional(), {
    description: "A JSON Schema the call's merged inputs must satisfy " +
      "before it runs. Absent: the inputs are not checked here.",
    group: "work",
    kind: "schema",
    modes: ["workflow", "behavior"],
  }),
  /** Evidence that records the stage's run outcome. */
  resultEvidence: doc(NameSchema.optional(), {
    description: "The evidence that records the stage's run outcome: its " +
      "status and run id, unless an evidence entry of the same name gives " +
      "another schema. Exits usually gate on it.",
    group: "work",
  }),
}, {
  // schemaVersion 1's bindings are upgraded on read (definition_upgrade.ts),
  // so one here was written at version 2.
  error: (issue) => {
    if (issue.code !== "unrecognized_keys") return undefined;
    if (issue.keys.includes("bindings")) {
      return "bindings became let and passAsInputs in schemaVersion 2: name " +
        "the values under let, and list the ones a workflow or behavior call " +
        "sends under its passAsInputs";
    }
    return issue.keys.includes("method")
      ? "the method block became behavior in schemaVersion 5: write mode " +
        "behavior and a behavior block"
      : undefined;
  },
}).superRefine((work, ctx) => {
  const issue = (path: string | (string | number)[], message: string) =>
    ctx.addIssue({
      code: "custom",
      path: Array.isArray(path) ? path : [path],
      message,
    });
  const calls = work.mode === "workflow" || work.mode === "behavior";
  if (work.mode === "workflow" && work.workflow === undefined) {
    issue("workflow", "mode 'workflow' requires a workflow block");
  }
  if (work.mode === "behavior" && work.behavior === undefined) {
    issue("behavior", "mode 'behavior' requires a behavior block");
  }
  if (work.mode !== "workflow" && work.workflow !== undefined) {
    issue(
      "workflow",
      `a workflow block needs mode 'workflow' (not '${work.mode}')`,
    );
  }
  if (work.mode !== "behavior" && work.behavior !== undefined) {
    issue(
      "behavior",
      `a behavior block needs mode 'behavior' (not '${work.mode}')`,
    );
  }
  if (!calls && work.inputsSchema !== undefined) {
    issue(
      "inputsSchema",
      "inputsSchema only applies to mode 'workflow' or 'behavior' (the modes with call inputs)",
    );
  }
  checkCallBlocks(work, issue);
});

export type WorkSpec = z.infer<typeof WorkSchema>;

/**
 * What a terminal stage runs when a work item enters it, on every path in,
 * global transitions included (swamp-club #5095). Stagecraft runs it after
 * the write that entered the stage commits, so it never holds up or undoes
 * the finish; its outcome is journaled, and run_on_enter runs it again while
 * it has not succeeded. Only terminal stages take it: a stage that is not
 * terminal does its on-entry work as its own work.
 */
export const OnEnterSchema = z.strictObject({
  description: doc(z.string().optional(), {
    description: "What the call is for, for the definition's authors. " +
      "Shown in the studio.",
    kind: "prose",
  }),
  workflow: doc(WorkflowCallSchema.optional(), {
    description: "The swamp workflow to run. Give this or behavior.",
  }),
  behavior: doc(BehaviorCallSchema.optional(), {
    description: "The swamp behavior method to run. Give this or workflow.",
  }),
  let: doc(z.record(z.string(), CelExpressionSchema).optional(), {
    description: "Named values resolved from run data when the call runs, " +
      "each a CEL expression. They fill {{name}} placeholders in the call's " +
      "target, and the call sends the ones passAsInputs lists.",
    kind: "cel",
  }),
  inputsSchema: doc(ObjectPayloadSchemaSchema.optional(), {
    description: "A JSON Schema the call's merged inputs must satisfy " +
      "before it runs. Declaring _stagecraft in it sends the work item, " +
      "ticket, stage, tracker status and idempotency key.",
    kind: "schema",
  }),
}).superRefine((onEnter, ctx) => {
  const issue = (path: string | (string | number)[], message: string) =>
    ctx.addIssue({
      code: "custom",
      path: Array.isArray(path) ? path : [path],
      message,
    });
  if ((onEnter.workflow === undefined) === (onEnter.behavior === undefined)) {
    issue([], "onEnter takes one of workflow or behavior");
  }
  checkCallBlocks(onEnter, issue);
});

export type OnEnterSpec = z.infer<typeof OnEnterSchema>;

// ---------------------------------------------------------------------------
// Artifacts, evidence, transitions, stages
// ---------------------------------------------------------------------------

const productDescription = doc(z.string().optional(), {
  description: "What the product is, for the definition's authors. Shown " +
    "in the studio.",
  kind: "prose",
});

export const ArtifactSpecSchema = z.strictObject({
  name: doc(NameSchema, {
    description: "The artifact's name, unique among the definition's " +
      "artifacts and evidence.",
  }),
  description: productDescription,
  /** Built-in findings contract (payload_schema.ts FINDINGS_SCHEMA). */
  kind: doc(z.literal("findings").optional(), {
    description: "findings: the artifact is a list of review findings, " +
      "with the built-in findings contract, which findings gates read.",
  }),
  /** The artifact this one reviews, for freshness checks. */
  reviews: doc(NameSchema.optional(), {
    description: "The artifact this one reviews. Recording it pins that " +
      "artifact's version, for artifact-fresh gates.",
  }),
  schema: doc(ObjectPayloadSchemaSchema.optional(), {
    description: "The JSON Schema its payload must satisfy. Required unless " +
      "kind is findings.",
    kind: "schema",
  }),
}).superRefine((spec, ctx) => {
  if (spec.kind !== "findings" && spec.schema === undefined) {
    ctx.addIssue({
      code: "custom",
      path: ["schema"],
      message: "every artifact declares a payload schema (or is " +
        "kind: findings), e.g. schema: { type: object, required: [summary], " +
        "properties: { summary: { type: string } } }",
    });
  }
  const properties = spec.schema?.properties;
  if (
    spec.kind === "findings" && spec.schema?.additionalProperties === false &&
    !(typeof properties === "object" && properties !== null &&
      Object.hasOwn(properties, "findings"))
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["schema"],
      message: "a kind: findings artifact whose schema sets " +
        "additionalProperties: false must declare the findings property, " +
        "or it rejects its own findings",
    });
  }
});

export type ArtifactSpec = z.infer<typeof ArtifactSpecSchema>;

export const EvidenceSpecSchema = z.strictObject({
  name: doc(NameSchema, {
    description: "The evidence's name, unique among the definition's " +
      "artifacts and evidence.",
  }),
  description: productDescription,
  /** Required, except on the entry that restates the stage's resultEvidence
   * (which otherwise uses the built-in outcome contract). */
  schema: doc(ObjectPayloadSchemaSchema.optional(), {
    description: "The JSON Schema its payload must satisfy. Required, " +
      "except on the entry that restates the stage's resultEvidence, which " +
      "otherwise uses the built-in outcome contract.",
    kind: "schema",
  }),
  /** Who records it. `person`: a person gives it (a person's feedback, say),
   * so it is not part of the stage's work: the dispatch packet leaves it out
   * and status names it. Absent: the stage's work records it. */
  recordedBy: doc(z.literal("person").optional(), {
    description: "person: a person records it, such as their feedback, so " +
      "the work is not asked for it. Absent: the stage's work records it.",
    defaultText: "the stage's work",
  }),
});

export type EvidenceSpec = z.infer<typeof EvidenceSpecSchema>;

export const TransitionSchema = z.strictObject({
  name: doc(NameSchema, {
    description: "The exit's name, which advance takes and tracker entries " +
      "refer to.",
  }),
  /** Target stage. */
  to: doc(NameSchema, { description: "The stage the exit leads to." }),
  description: doc(z.string().optional(), {
    description: "When and why to take the exit, for the definition's " +
      "authors. Shown in the studio.",
    kind: "prose",
  }),
  /** Require an explicit human "go" even when every gate passes. */
  manual: doc(z.boolean().optional(), {
    description: "Wait for a person to say go even when every gate passes.",
    default: false,
  }),
  maxCycles: doc(z.number().int().positive().optional(), {
    description: "How many times a work item may take this exit before the " +
      "next time parks it for a person, such as one review's send-backs. " +
      "The stage it leads to keeps its own maxCycles, which counts every " +
      "way in; both apply. Not on a global transition. Absent: only the " +
      "stage's limit applies.",
    defaultText: "no limit of its own",
  }),
  gates: doc(z.array(GateSchema).optional(), {
    description: "Conditions that must all pass before the exit opens. " +
      "Absent: the exit is open as soon as it is tried.",
  }),
});

export type TransitionSpec = z.infer<typeof TransitionSchema>;

/**
 * What a tracker entry answers to: the work item entering the stage
 * (including starting in it), the stage's first dispatch in a cycle, a
 * product the stage declares being recorded, a person approving one of its
 * human-approval gates, or the work item leaving it by a transition (its
 * own, or a global one).
 */
export const EntryTriggerSchema = z.union([
  z.literal("enter"),
  z.literal("dispatch"),
  z.strictObject({
    record: doc(NameSchema, {
      description: "A product the stage declares: the entry is written " +
        "when it is recorded.",
    }),
  }),
  z.strictObject({
    approve: doc(NameSchema, {
      description: "A human-approval gate id on the stage's exits: the " +
        "entry is written when a person approves it.",
    }),
  }),
  z.strictObject({
    transition: doc(NameSchema, {
      description: "An exit: the entry is written when the work item " +
        "leaves the stage by it.",
    }),
  }),
]);

export type EntryTrigger = z.infer<typeof EntryTriggerSchema>;

/**
 * One journal event as a structured entry in the ticket's history (the
 * Lab's lifecycle entry). DESIGN.md, "The publisher".
 */
export const TrackerEntrySchema = z.strictObject({
  on: doc(EntryTriggerSchema, {
    description: "The event that writes the entry: enter (entering the " +
      "stage, including starting in it), dispatch (the stage's first " +
      "dispatch in a cycle), or record, approve or transition with a name.",
  }),
  /** Top-level payload fields the recorded product must hold, by equality. */
  match: doc(
    z.record(
      z.string().regex(IDENTIFIER_PATTERN),
      z.union([z.string(), z.number(), z.boolean()]),
    ).optional(),
    {
      description: "Top-level payload fields the recorded product must " +
        "hold, by equality, for the entry to be written.",
    },
  ),
  /** first: only the stage's first cycle; later: only a cycle after it. */
  cycle: doc(z.enum(["first", "later"]).optional(), {
    description: "first: only in the stage's first cycle. later: only in a " +
      "cycle after it.",
    defaultText: "every cycle",
  }),
  /** The entry's step, e.g. issue-lifecycle's classified. */
  step: doc(z.string().regex(/^[a-z][a-z0-9_]*$/).max(100), {
    description: "The entry's step in the ticket's history, such as " +
      "classified.",
  }),
  emoji: doc(z.string().min(1).max(32), {
    description: "The emoji shown beside the entry.",
  }),
  /** The entry's summary: `{{field}}` is a top-level field of the recorded
   * product's payload, and `{{$cycle}}`, `{{$version}}`,
   * `{{$version.<product>}}`, `{{$input.<name>}}` and `{{count ...}}` come
   * from the event (entry_summary.ts). */
  summary: doc(z.string().min(1).max(2000), {
    description: "The entry's text. {{field}} is a field of the recorded " +
      "payload; {{$cycle}}, {{$version}} and {{$input.<name>}} come from " +
      "the event, and {{count ...}} counts a list's items.",
    kind: "template",
  }),
  /** The status key that labels the entry; defaults to the stage's. */
  status: doc(NameSchema.optional(), {
    description: "The status key that labels the entry.",
    defaultText: "the stage's status",
  }),
  /** Shown only in the ticket's verbose history. */
  verbose: doc(z.boolean().optional(), {
    description: "Show the entry only in the ticket's verbose history.",
    default: false,
  }),
  /** A payload field holding the ticket type to set before the entry. */
  setsType: doc(z.string().regex(IDENTIFIER_PATTERN).optional(), {
    description: "A payload field holding the ticket type to set before " +
      "the entry is written.",
  }),
  /** A payload field holding a pull request url to link before the entry. */
  linkPr: doc(z.string().regex(IDENTIFIER_PATTERN).optional(), {
    description: "A payload field holding a pull request url to link on the " +
      "ticket before the entry, where the tracker links pull requests.",
  }),
});

export type TrackerEntry = z.infer<typeof TrackerEntrySchema>;

/**
 * A person's approval that marks the work item's ticket a duplicate (DESIGN.md,
 * "Duplicates"). The tracker reads it; the engine never does. When the gate
 * is approved, publish relates the ticket the work item has then
 * `duplicate_of` the stable id in the recorded product's field, and closes it.
 */
export const TrackerDuplicateSchema = z.strictObject({
  /** The human-approval gate whose approval marks the duplicate. */
  on: doc(
    z.strictObject({
      approve: doc(NameSchema, {
        description: "The human-approval gate id whose approval marks the " +
          "duplicate.",
      }),
    }),
    { description: "The approval that marks the ticket a duplicate." },
  ),
  /** The product that names the primary. */
  record: doc(NameSchema, {
    description: "The product that names the primary ticket.",
  }),
  /** Its top-level payload field holding the primary's stable id. */
  field: doc(z.string().regex(IDENTIFIER_PATTERN), {
    description: "The product's top-level payload field holding the " +
      "primary's stable id.",
  }),
});

export type TrackerDuplicate = z.infer<typeof TrackerDuplicateSchema>;

/** The key two entries collide on: the same kind of event, same target. */
export function triggerKey(on: EntryTrigger): string {
  if (on === "enter" || on === "dispatch") return on;
  if ("record" in on) return `record:${on.record}`;
  if ("approve" in on) return `approve:${on.approve}`;
  return `transition:${on.transition}`;
}

export const StageSchema = z.strictObject({
  id: doc(NameSchema, {
    description: "The stage's name, unique in the definition. Exits and " +
      "max-cycles gates refer to it.",
    group: "identity",
  }),
  description: doc(z.string().optional(), {
    description: "What the stage is for, for the definition's authors. " +
      "Shown in the studio; never sent to whoever does the work.",
    group: "identity",
    kind: "prose",
  }),
  initial: doc(z.boolean().optional(), {
    description: "Work items start here. Exactly one stage is initial.",
    group: "identity",
    default: false,
  }),
  terminal: doc(z.boolean().optional(), {
    description: "The work item ends here: the stage has no exits, and " +
      "global transitions don't apply. At least one stage is terminal.",
    group: "identity",
    default: false,
  }),
  maxCycles: doc(z.number().int().positive().optional(), {
    description: "How many times a work item may enter the stage before the " +
      "next entry parks it for a person. Never unlimited.",
    group: "limits",
    default: DEFAULT_MAX_CYCLES,
  }),
  maxDispatchesPerCycle: doc(z.number().int().positive().optional(), {
    description: "Dispatches allowed per entry into the stage: one run and " +
      "one retry by default. The next one parks the work item for a person.",
    group: "limits",
    default: DEFAULT_MAX_DISPATCHES,
  }),
  maxInterruptionsPerCycle: doc(z.number().int().positive().optional(), {
    description: "Interrupted dispatches allowed per entry. They don't " +
      "count as dispatches, but past this many the next dispatch parks the " +
      "work item for a person too.",
    group: "limits",
    default: DEFAULT_MAX_INTERRUPTIONS,
  }),
  work: doc(WorkSchema.optional(), {
    description: "What is done in the stage and who does it. Absent: " +
      "nothing is done; a person or an exit moves the work item on.",
    group: "work",
  }),
  artifacts: doc(z.array(ArtifactSpecSchema).optional(), {
    description: "Documents the stage records, such as a plan or a review, " +
      "each with a payload schema.",
    group: "products",
  }),
  evidence: doc(z.array(EvidenceSpecSchema).optional(), {
    description: "Facts the stage records, such as a run's outcome or a " +
      "person's feedback, that exits gate on.",
    group: "products",
  }),
  transitions: doc(z.array(TransitionSchema).optional(), {
    description: "The stage's exits: where a work item can go next, and " +
      "the gates that must pass first.",
    group: "exits",
  }),
  onEnter: doc(OnEnterSchema.optional(), {
    description: "A workflow or behavior method stagecraft runs once when " +
      "a work item enters this terminal stage, by any path, global " +
      "transitions included. It runs after the finish is saved, its outcome " +
      "is journaled, and run_on_enter runs it again until it succeeds. " +
      "Terminal stages only.",
    group: "work",
  }),
  /** How a tracker ticket shows this stage (DESIGN.md, "The publisher"). */
  tracker: doc(
    z.strictObject({
      /** A stagecraft status key, which a tracker adapter's statuses argument
       * maps to its own status name. Absent: entering the stage leaves the
       * ticket's status alone. */
      status: doc(NameSchema.optional(), {
        description: "The status key the ticket moves to when a work item " +
          "enters the stage; the tracker maps it to its own status. " +
          "Absent: the ticket's status is left alone.",
      }),
      /** Journal events this stage turns into ticket history entries. A
       * factory definition that declares any is published as entries, not
       * comments, to a tracker that keeps them. */
      entries: doc(z.array(TrackerEntrySchema).optional(), {
        description: "The stage's events that become entries in the " +
          "ticket's history. A definition that declares any is published as " +
          "entries, not comments.",
      }),
      /** The approval that marks the ticket a duplicate of a primary. */
      duplicate: doc(TrackerDuplicateSchema.optional(), {
        description: "The approval that marks the ticket a duplicate of a " +
          "primary ticket, and closes it.",
      }),
    }).optional(),
    {
      description: "How the work item's ticket shows the stage. Absent: " +
        "the stage doesn't change the ticket.",
      group: "ticket",
    },
  ),
});

export type StageSpec = z.infer<typeof StageSchema>;

// ---------------------------------------------------------------------------
// The document
// ---------------------------------------------------------------------------

/**
 * A factory definition: the state machine a work item runs, copied into the
 * work item at start so the run is pinned to it. It has no name of its own:
 * the factory model that holds it names it (#2816).
 */
export const DefinitionSchema = z.strictObject({
  // Older versions are upgraded before parsing (definition_upgrade.ts), so
  // only the current one reaches here; anything else is one this runtime
  // cannot read.
  schemaVersion: z.literal(DEFINITION_SCHEMA_VERSION, {
    error: (issue) =>
      typeof issue.input === "number" &&
        issue.input > DEFINITION_SCHEMA_VERSION
        ? `schemaVersion ${issue.input} is newer than this stagecraft reads ` +
          `(up to ${DEFINITION_SCHEMA_VERSION}): it needs a newer ` +
          `@swamp/stagecraft`
        : `schemaVersion must be a version this stagecraft reads ` +
          `(up to ${DEFINITION_SCHEMA_VERSION})`,
  }),
  description: z.string().optional(),
  /** The kind of tracker the factory definition is written for: its name,
   * which is also its externalRefs key. builtin, linear and swamp-club are
   * the trackers stagecraft ships; any other is a tracker written as a
   * separate extension, reached through a publisher. The factory names the
   * instance. Absent: the built-in tracker. */
  tracker: z.strictObject({ kind: TrackerNameSchema }).optional(),
  stages: z.array(StageSchema).min(1),
  /** Escape hatches (abort, escalate) available from any non-terminal stage. */
  globalTransitions: z.array(TransitionSchema).optional(),
}).superRefine((doc, ctx) => checkDocument(doc, ctx));

export type FactoryDefinition = z.infer<typeof DefinitionSchema>;

/** The tracker kind a factory definition is written for. */
export function trackerKindOf(definition: FactoryDefinition): string {
  return definition.tracker?.kind ?? DEFAULT_TRACKER_KIND;
}

type Doc = {
  stages: StageSpec[];
  globalTransitions?: TransitionSpec[];
};

export type Path = (string | number)[];

/** Cross-reference checks over a whole factory definition. */
function checkDocument(doc: Doc, ctx: z.RefinementCtx): void {
  const fail = (path: Path, message: string) =>
    ctx.addIssue({ code: "custom", path, message });

  // Stages: unique ids, one initial, at least one terminal.
  const stageIds = new Set<string>();
  doc.stages.forEach((stage, i) => {
    if (stageIds.has(stage.id)) {
      fail(["stages", i, "id"], `duplicate stage id '${stage.id}'`);
    }
    stageIds.add(stage.id);
    if (stage.initial === true && stage.terminal === true) {
      fail(
        ["stages", i],
        `stage '${stage.id}' cannot be both initial and terminal`,
      );
    }
  });
  const initials = doc.stages.filter((s) => s.initial === true).length;
  if (initials !== 1) {
    fail(
      ["stages"],
      `exactly one stage must declare initial: true (found ${initials})`,
    );
  }
  if (!doc.stages.some((s) => s.terminal === true)) {
    fail(["stages"], "at least one stage must declare terminal: true");
  }

  // Products: names are unique per kind across the document. A stage's
  // resultEvidence and its own evidence entry of the same name are one
  // declaration.
  const artifacts = new Map<string, ArtifactSpec>();
  const evidence = new Set<string>();
  doc.stages.forEach((stage, i) => {
    (stage.artifacts ?? []).forEach((spec, j) => {
      if (artifacts.has(spec.name)) {
        fail(
          ["stages", i, "artifacts", j, "name"],
          `artifact '${spec.name}' is declared more than once; artifact names are unique across the definition`,
        );
      }
      artifacts.set(spec.name, spec);
    });
    const own = new Set<string>();
    (stage.evidence ?? []).forEach((spec, j) => {
      if (evidence.has(spec.name) || own.has(spec.name)) {
        fail(
          ["stages", i, "evidence", j, "name"],
          `evidence '${spec.name}' is declared more than once; evidence names are unique across the definition`,
        );
      }
      own.add(spec.name);
      if (
        spec.schema === undefined && spec.name !== stage.work?.resultEvidence
      ) {
        fail(
          ["stages", i, "evidence", j, "schema"],
          "every evidence declares a payload schema (only the stage's own " +
            "resultEvidence may omit it, to use the built-in outcome contract)",
        );
      }
      if (
        spec.recordedBy === "person" &&
        spec.name === stage.work?.resultEvidence
      ) {
        fail(
          ["stages", i, "evidence", j, "recordedBy"],
          `evidence '${spec.name}' is the stage's resultEvidence, which its ` +
            "work records; it cannot be recordedBy: person",
        );
      }
    });
    const result = stage.work?.resultEvidence;
    if (result !== undefined && !own.has(result)) {
      if (evidence.has(result)) {
        fail(
          ["stages", i, "work", "resultEvidence"],
          `evidence '${result}' is declared more than once; evidence names are unique across the definition`,
        );
      }
      own.add(result);
    }
    for (const name of own) evidence.add(name);
  });

  // A name is one kind: context.inject and the graph find a product by name
  // alone.
  const oneKind = (name: string, path: Path) =>
    fail(
      path,
      `'${name}' names both an artifact and evidence; use a different name ` +
        "for one of them (context.inject refers to a product by name alone)",
    );
  doc.stages.forEach((stage, i) => {
    const own = stage.evidence ?? [];
    own.forEach((spec, j) => {
      if (artifacts.has(spec.name)) {
        oneKind(spec.name, ["stages", i, "evidence", j, "name"]);
      }
    });
    const result = stage.work?.resultEvidence;
    if (
      result !== undefined && !own.some((e) => e.name === result) &&
      artifacts.has(result)
    ) {
      oneKind(result, ["stages", i, "work", "resultEvidence"]);
    }
  });

  // reviews: links resolve, and the chain is acyclic.
  doc.stages.forEach((stage, i) => {
    (stage.artifacts ?? []).forEach((spec, j) => {
      if (spec.reviews === undefined) return;
      const path: Path = ["stages", i, "artifacts", j, "reviews"];
      if (!artifacts.has(spec.reviews)) {
        fail(path, `reviews undeclared artifact '${spec.reviews}'`);
        return;
      }
      const chain = new Set<string>([spec.name]);
      let current: string | undefined = spec.reviews;
      while (current !== undefined) {
        if (chain.has(current)) {
          fail(
            path,
            `reviews chain from '${spec.name}' loops through '${current}'`,
          );
          return;
        }
        chain.add(current);
        current = artifacts.get(current)?.reviews;
      }
    });
  });

  // Work: injected context and cycle limits refer to declared things.
  doc.stages.forEach((stage, i) => {
    (stage.work?.context?.inject ?? []).forEach((name, j) => {
      if (!artifacts.has(name) && !evidence.has(name)) {
        fail(
          ["stages", i, "work", "context", "inject", j],
          `injects '${name}', which is not a declared artifact or evidence`,
        );
      }
    });
    (stage.work?.context?.optional ?? []).forEach((name, j) => {
      if (!(stage.work?.context?.inject ?? []).includes(name)) {
        fail(
          ["stages", i, "work", "context", "optional", j],
          `'${name}' is optional, but the stage does not inject it`,
        );
      }
    });
  });

  // CEL: every fixed product reference names a declared product of the kind
  // its map holds. Expressions that do not parse are reported by
  // CelExpressionSchema.
  for (const { path, expr } of celExpressions(doc)) {
    let ast: unknown;
    try {
      ast = parseCel(expr).ast;
    } catch {
      continue;
    }
    const seen = new Set<string>();
    for (const ref of productRefs(ast)) {
      const key = `${ref.map}:${ref.name}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const kind = productKind(ref.map);
      const declared = kind === "artifact" ? artifacts : evidence;
      if (declared.has(ref.name)) continue;
      const other = kind === "artifact" ? evidence : artifacts;
      const verb = ref.use === "read" ? "reads" : "tests for";
      fail(
        path,
        other.has(ref.name)
          ? `${verb} '${ref.name}' in ${ref.map}, but '${ref.name}' is ${
            kind === "artifact"
              ? "evidence, not an artifact"
              : "an artifact, not evidence"
          }`
          : `${verb} '${ref.name}' in ${ref.map}, which is not ${
            kind === "artifact" ? "a declared artifact" : "declared evidence"
          }`,
      );
    }
  }

  // Transitions and gates.
  const globalNames = new Set(
    (doc.globalTransitions ?? []).map((t) => t.name),
  );
  const checkGate = (gate: GateSpec, path: Path) => {
    const configPath = [...path, "config"];
    const needArtifact = (name: string, key: string) => {
      if (!artifacts.has(name)) {
        fail(
          [...configPath, key],
          `${gate.type} references undeclared artifact '${name}'`,
        );
        return undefined;
      }
      return artifacts.get(name);
    };
    switch (gate.type) {
      case "artifact-exists":
        needArtifact(gate.config.artifact, "artifact");
        return;
      case "artifact-fresh": {
        const spec = needArtifact(gate.config.artifact, "artifact");
        if (spec !== undefined && spec.reviews === undefined) {
          fail(
            [...configPath, "artifact"],
            `artifact-fresh on '${gate.config.artifact}' requires that artifact to declare reviews: <subject>`,
          );
        }
        return;
      }
      case "findings-clear":
      case "findings-open": {
        const spec = needArtifact(gate.config.artifact, "artifact");
        if (spec !== undefined && spec.kind !== "findings") {
          fail(
            [...configPath, "artifact"],
            `${gate.type} on '${gate.config.artifact}' requires that artifact to be kind: findings`,
          );
        }
        return;
      }
      case "evidence-recorded":
        if (!evidence.has(gate.config.name)) {
          fail(
            [...configPath, "name"],
            `evidence-recorded references undeclared evidence '${gate.config.name}'`,
          );
        }
        return;
      case "cooldown":
        if (
          gate.config.afterEvidence !== undefined &&
          !evidence.has(gate.config.afterEvidence)
        ) {
          fail(
            [...configPath, "afterEvidence"],
            `cooldown references undeclared evidence '${gate.config.afterEvidence}'`,
          );
        }
        if (gate.config.afterArtifact !== undefined) {
          needArtifact(gate.config.afterArtifact, "afterArtifact");
        }
        return;
      case "max-cycles":
        if (!stageIds.has(gate.config.stage)) {
          fail(
            [...configPath, "stage"],
            `max-cycles references unknown stage '${gate.config.stage}'`,
          );
        }
        return;
      case "human-approval":
      case "cel":
        return;
    }
  };
  const checkTransitions = (
    transitions: TransitionSpec[],
    base: Path,
    global: boolean,
  ) => {
    const names = new Set<string>();
    transitions.forEach((t, j) => {
      const path = [...base, j];
      if (names.has(t.name)) {
        fail([...path, "name"], `duplicate transition '${t.name}'`);
      }
      names.add(t.name);
      if (!global && globalNames.has(t.name)) {
        fail(
          [...path, "name"],
          `transition '${t.name}' has the same name as a global transition`,
        );
      }
      if (global && t.maxCycles !== undefined) {
        fail(
          [...path, "maxCycles"],
          `global transition '${t.name}' cannot have maxCycles: an escape ` +
            "hatch is never closed by a limit",
        );
      }
      if (!stageIds.has(t.to)) {
        fail([...path, "to"], `targets unknown stage '${t.to}'`);
      }
      (t.gates ?? []).forEach((gate, k) =>
        checkGate(gate, [...path, "gates", k])
      );
    });
  };
  doc.stages.forEach((stage, i) => {
    const transitions = stage.transitions ?? [];
    checkTransitions(transitions, ["stages", i, "transitions"], false);
    if (stage.terminal !== true && stage.onEnter !== undefined) {
      fail(
        ["stages", i, "onEnter"],
        `onEnter is for terminal stages: '${stage.id}' is not terminal, so ` +
          "do its on-entry work as the stage's own work",
      );
    }
    if (stage.terminal === true && transitions.length > 0) {
      fail(
        ["stages", i, "transitions"],
        `terminal stage '${stage.id}' cannot have transitions`,
      );
    }
    if (
      stage.terminal !== true && transitions.length === 0 &&
      globalNames.size === 0
    ) {
      fail(
        ["stages", i],
        `non-terminal stage '${stage.id}' has no way out (no transitions, and no global transitions)`,
      );
    }
  });
  checkTransitions(doc.globalTransitions ?? [], ["globalTransitions"], true);
  const entryContext = {
    products: new Set([
      ...artifacts.keys(),
      ...evidence,
      ...doc.stages.flatMap((s) =>
        s.work?.resultEvidence === undefined ? [] : [s.work.resultEvidence]
      ),
    ]),
    globalTransitions: globalNames,
  };
  doc.stages.forEach((stage, i) => {
    checkEntries(
      stage,
      ["stages", i, "tracker", "entries"],
      fail,
      entryContext,
    );
    checkDuplicate(stage, ["stages", i, "tracker", "duplicate"], fail);
  });

  // `${{ }}` anywhere else would be evaluated by swamp before each method.
  findTemplates(doc, [], (path) =>
    fail(
      path,
      "contains ${{ }}, which swamp evaluates before each method runs; " +
        "declare runtime values in work.let as bare CEL and refer to " +
        "them as {{name}}",
    ));
}

/** The fields an artifact's payload has: its declared schema's, and for
 * `kind: findings` the built-in contract's as well. */
function productSchema(spec: ArtifactSpec): PayloadSchema | undefined {
  if (spec.kind !== "findings") return spec.schema;
  return {
    ...FINDINGS_SCHEMA,
    properties: {
      ...(spec.schema?.properties as Record<string, unknown> | undefined),
      ...(FINDINGS_SCHEMA.properties as Record<string, unknown>),
    },
  };
}

/** The products a stage declares, by name, with their payload schemas. */
function stageProducts(
  stage: StageSpec,
): Map<string, PayloadSchema | undefined> {
  const products = new Map<string, PayloadSchema | undefined>();
  for (const spec of stage.artifacts ?? []) {
    products.set(spec.name, productSchema(spec));
  }
  for (const spec of stage.evidence ?? []) products.set(spec.name, spec.schema);
  const result = stage.work?.resultEvidence;
  if (result !== undefined && !products.has(result)) {
    products.set(result, undefined);
  }
  return products;
}

/** The ids of the human-approval gates on a stage's own transitions. */
function stageApprovals(stage: StageSpec): Set<string> {
  return new Set(
    (stage.transitions ?? []).flatMap((t) =>
      (t.gates ?? []).flatMap((g) =>
        g.type === "human-approval" ? [g.config.id] : []
      )
    ),
  );
}

/**
 * A stage's duplicate mark: its gate is a human-approval gate on the stage,
 * its product one the stage declares, and its field one that product's
 * schema declares, when the schema lists fields.
 */
function checkDuplicate(
  stage: StageSpec,
  path: Path,
  fail: (path: Path, message: string) => void,
): void {
  const duplicate = stage.tracker?.duplicate;
  if (duplicate === undefined) return;
  if (!stageApprovals(stage).has(duplicate.on.approve)) {
    fail(
      [...path, "on", "approve"],
      `'${duplicate.on.approve}' is not a human-approval gate on stage ` +
        `'${stage.id}'`,
    );
  }
  const products = stageProducts(stage);
  if (!products.has(duplicate.record)) {
    fail(
      [...path, "record"],
      `'${duplicate.record}' is not a product stage '${stage.id}' declares`,
    );
    return;
  }
  const properties = products.get(duplicate.record)?.properties;
  if (typeof properties !== "object" || properties === null) return;
  if (!Object.hasOwn(properties, duplicate.field)) {
    fail(
      [...path, "field"],
      `'${duplicate.field}' is not a field of '${duplicate.record}'`,
    );
  }
}

/**
 * A stage's tracker entries: each names something the stage has, only a
 * recorded product has payload fields to match, fill, count or read a type
 * from, every event value in a summary is one its trigger has, and no two
 * entries can answer the same event.
 */
function checkEntries(
  stage: StageSpec,
  path: Path,
  fail: (path: Path, message: string) => void,
  doc: { products: Set<string>; globalTransitions: Set<string> },
): void {
  const entries = stage.tracker?.entries ?? [];
  const products = stageProducts(stage);
  const gates = stageApprovals(stage);
  const transitions = new Set([
    ...(stage.transitions ?? []).map((t) => t.name),
    ...doc.globalTransitions,
  ]);
  // What the dispatch records as inputs: a call's literal inputs and the
  // let values it passes, or every let value for the other modes.
  const work = stage.work;
  const call = work?.workflow ?? work?.behavior;
  const inputs = new Set(
    call !== undefined
      ? [...Object.keys(call.inputs ?? {}), ...(call.passAsInputs ?? [])]
      : Object.keys(work?.let ?? {}),
  );
  entries.forEach((entry, j) => {
    const at: Path = [...path, j];
    const on = entry.on;
    const parsed = parseSummary(entry.summary);
    for (const error of parsed.errors) fail([...at, "summary"], error);
    const parts = parsed.parts;
    // An absent value fills as empty text, and the tracker refuses an empty
    // summary, so some fixed text must always be there.
    if (
      !parts.some((p) => p.kind === "text" && p.text.trim() !== "")
    ) {
      fail(
        [...at, "summary"],
        "a summary needs some text besides its {{...}} placeholders, " +
          "since an absent value fills as empty",
      );
    }
    const record = typeof on === "object" && "record" in on;
    const placeholders: string[] = [];
    const counts: { field: string; key?: string }[] = [];
    for (const part of parts) {
      switch (part.kind) {
        case "field":
          placeholders.push(part.name);
          break;
        case "count":
          counts.push({ field: part.field, key: part.where?.key });
          break;
        case "version":
          if (part.product === undefined && !record) {
            fail(
              [...at, "summary"],
              "{{$version}} is the recorded product's version, so only an " +
                "entry on a recorded product has it; name the product, " +
                "{{$version.<product>}}",
            );
          }
          if (part.product !== undefined && !doc.products.has(part.product)) {
            fail(
              [...at, "summary"],
              `{{$version.${part.product}}}: '${part.product}' is not a ` +
                "product the factory definition declares",
            );
          }
          break;
        case "input":
          if (on !== "dispatch") {
            fail(
              [...at, "summary"],
              `{{$input.${part.name}}}: only an entry on dispatch has ` +
                "resolved inputs",
            );
          } else if (!inputs.has(part.name)) {
            fail(
              [...at, "summary"],
              `{{$input.${part.name}}}: '${part.name}' is not an input the ` +
                `dispatch of stage '${stage.id}' records (a call's literal ` +
                "inputs and passAsInputs, or an interactive or dispatch stage's let " +
                "values)",
            );
          }
          break;
      }
    }
    if (!record) {
      if (typeof on === "object" && "approve" in on && !gates.has(on.approve)) {
        fail(
          [...at, "on", "approve"],
          `'${on.approve}' is not a human-approval gate on stage '${stage.id}'`,
        );
      }
      if (
        typeof on === "object" && "transition" in on &&
        !transitions.has(on.transition)
      ) {
        fail(
          [...at, "on", "transition"],
          `'${on.transition}' is not a transition out of stage ` +
            `'${stage.id}', nor a global one`,
        );
      }
      if (on === "dispatch" && work === undefined) {
        fail([...at, "on"], `stage '${stage.id}' has no work to dispatch`);
      }
      const payloadOnly: [string, boolean][] = [
        ["match", entry.match !== undefined],
        ["setsType", entry.setsType !== undefined],
        ["linkPr", entry.linkPr !== undefined],
        ["summary", placeholders.length > 0 || counts.length > 0],
      ];
      for (const [field, used] of payloadOnly) {
        if (used) {
          fail(
            [...at, field],
            `only an entry on a recorded product has payload fields ` +
              `(${
                field === "summary" ? "{{field}} and {{count ...}}" : field
              })`,
          );
        }
      }
      return;
    }
    if (!products.has(on.record)) {
      fail(
        [...at, "on", "record"],
        `'${on.record}' is not a product stage '${stage.id}' declares`,
      );
      return;
    }
    const properties = products.get(on.record)?.properties;
    if (typeof properties !== "object" || properties === null) return;
    const declared = (name: string) => Object.hasOwn(properties, name);
    const typeOf = (name: string) =>
      declared(name)
        ? (properties as Record<string, { type?: unknown }>)[name]?.type
        : undefined;
    const fields: [Path, string][] = [
      ...placeholders.map((n): [Path, string] => [[...at, "summary"], n]),
      ...counts.map((c): [Path, string] => [[...at, "summary"], c.field]),
      ...Object.keys(entry.match ?? {}).map((n): [Path, string] => [
        [...at, "match", n],
        n,
      ]),
      ...(entry.setsType === undefined
        ? []
        : [[[...at, "setsType"], entry.setsType] as [Path, string]]),
      ...(entry.linkPr === undefined
        ? []
        : [[[...at, "linkPr"], entry.linkPr] as [Path, string]]),
    ];
    for (const [where, name] of fields) {
      if (!declared(name)) {
        fail(where, `'${name}' is not a field of '${on.record}'`);
      }
    }
    // A summary is one line of text: an object or a list would be pasted in
    // as JSON.
    for (const name of placeholders) {
      const type = typeOf(name);
      if (type === "object" || type === "array") {
        fail(
          [...at, "summary"],
          `{{${name}}} is an ${type} field of '${on.record}'; a summary ` +
            "placeholder needs a string, number or boolean field",
        );
      }
    }
    // A count reads a list, and its key from the list's items where they
    // declare theirs.
    for (const count of counts) {
      if (!declared(count.field)) continue;
      const type = typeOf(count.field);
      if (type !== undefined && type !== "array") {
        fail(
          [...at, "summary"],
          `{{count ${count.field}}}: '${count.field}' is a ` +
            `${JSON.stringify(type)} field of '${on.record}'; a count needs ` +
            "an array field",
        );
        continue;
      }
      const items = (properties as Record<string, { items?: unknown }>)[
        count.field
      ]?.items as { properties?: unknown } | undefined;
      const itemProps = items?.properties;
      if (
        count.key !== undefined && typeof itemProps === "object" &&
        itemProps !== null && !Object.hasOwn(itemProps, count.key)
      ) {
        fail(
          [...at, "summary"],
          `{{count ${count.field} ${count.key}=...}}: '${count.key}' is not ` +
            `a field of the items of '${count.field}'`,
        );
      }
    }
    // A pull request is linked by its url, which is text.
    const prType = entry.linkPr !== undefined
      ? typeOf(entry.linkPr)
      : undefined;
    if (prType !== undefined && prType !== "string") {
      fail(
        [...at, "linkPr"],
        `'${entry.linkPr}' is a ${
          JSON.stringify(prType)
        } field of '${on.record}'; linkPr needs a string field holding the ` +
          "pull request url",
      );
    }
  });
  // Exclusive: two entries on one trigger must differ in cycle, or require
  // different values of one match field.
  entries.forEach((a, j) => {
    entries.slice(j + 1).forEach((b, k) => {
      if (triggerKey(a.on) !== triggerKey(b.on)) return;
      const byCycle = a.cycle !== undefined && b.cycle !== undefined &&
        a.cycle !== b.cycle;
      const byMatch = Object.entries(a.match ?? {}).some(([field, value]) =>
        Object.hasOwn(b.match ?? {}, field) && b.match![field] !== value
      );
      if (!byCycle && !byMatch) {
        fail(
          [...path, j + 1 + k],
          `entries '${a.step}' and '${b.step}' can both answer the same ` +
            "event; give them different cycles or different match values",
        );
      }
    });
  });
}

/** The positions that hold CEL: a stage's `work.let`, a cel gate's
 * `config.expr` and a human-approval gate's `config.when`. Matched on the
 * whole path, never on key names alone, so user data shaped like these (a
 * literal input called `let`, a payload schema `default`) is still
 * scanned. */
const CEL_POSITIONS: (string | "#")[][] = [
  ["stages", "#", "work", "let"],
  ["stages", "#", "onEnter", "let"],
  ["stages", "#", "transitions", "#", "gates", "#", "config", "expr"],
  ["globalTransitions", "#", "gates", "#", "config", "expr"],
  ["stages", "#", "transitions", "#", "gates", "#", "config", "when"],
  ["globalTransitions", "#", "gates", "#", "config", "when"],
];

function isCelPosition(path: Path): boolean {
  return CEL_POSITIONS.some((pattern) =>
    pattern.length === path.length &&
    pattern.every((segment, i) =>
      segment === "#" ? typeof path[i] === "number" : segment === path[i]
    )
  );
}

/** Every CEL expression in a factory definition, with its path: each
 * `work.let` entry, cel gate `expr` and human-approval `when`. */
export function celExpressions(
  doc: unknown,
): { path: Path; expr: string }[] {
  const out: { path: Path; expr: string }[] = [];
  const visit = (node: unknown, path: Path) => {
    if (isCelPosition(path)) {
      if (typeof node === "string") out.push({ path, expr: node });
      else if (node !== null && typeof node === "object") {
        for (const [key, expr] of Object.entries(node)) {
          if (typeof expr === "string") {
            out.push({ path: [...path, key], expr });
          }
        }
      }
      return;
    }
    if (Array.isArray(node)) {
      node.forEach((child, i) => visit(child, [...path, i]));
    } else if (node !== null && typeof node === "object") {
      for (const [key, child] of Object.entries(node)) {
        visit(child, [...path, key]);
      }
    }
  };
  visit(doc, []);
  return out;
}

/** Report every string containing `${{`, skipping CEL positions (which
 * report it themselves). */
function findTemplates(
  node: unknown,
  path: Path,
  report: (path: Path) => void,
): void {
  if (isCelPosition(path)) return;
  if (typeof node === "string") {
    if (node.includes(TEMPLATE_OPEN)) report(path);
    return;
  }
  if (Array.isArray(node)) {
    node.forEach((child, i) => findTemplates(child, [...path, i], report));
    return;
  }
  if (node !== null && typeof node === "object") {
    for (const [key, child] of Object.entries(node)) {
      findTemplates(child, [...path, key], report);
    }
  }
}

// ---------------------------------------------------------------------------
// Parsing and lookup
// ---------------------------------------------------------------------------

/** Format zod issues as `path: message` lines. */
export function formatIssues(error: z.ZodError): string[] {
  return error.issues.map((issue) => {
    const path = issue.path.length > 0 ? issue.path.join(".") : "(root)";
    return `${path}: ${issue.message}`;
  });
}

export type ParseResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: string[] };

export function parseDefinition(raw: unknown): ParseResult<FactoryDefinition> {
  const result = DefinitionSchema.safeParse(raw);
  return result.success
    ? { ok: true, value: result.data }
    : { ok: false, errors: formatIssues(result.error) };
}

export function findStage(
  doc: { stages: StageSpec[] },
  stageId: string,
): StageSpec | undefined {
  return doc.stages.find((s) => s.id === stageId);
}

export function initialStage(doc: { stages: StageSpec[] }): StageSpec {
  const stage = doc.stages.find((s) => s.initial === true);
  if (stage === undefined) {
    throw new Error("definition has no initial stage (it was not parsed)");
  }
  return stage;
}

/** Why a workflow or behavior stage's resultEvidence schema refuses the
 * payload drive-call records, or null (swamp-club #5746). */
export function resultRefusalOf(stage: StageSpec | undefined): string | null {
  const work = stage?.work;
  if (work?.mode !== "workflow" && work?.mode !== "behavior") return null;
  const result = work.resultEvidence;
  if (result === undefined) return null;
  const spec = (stage?.evidence ?? []).find((e) => e.name === result);
  return driveResultRefusal(spec?.schema);
}

export function maxCyclesFor(stage: StageSpec): number {
  return stage.maxCycles ?? DEFAULT_MAX_CYCLES;
}

export function maxDispatchesFor(stage: StageSpec): number {
  return stage.maxDispatchesPerCycle ?? DEFAULT_MAX_DISPATCHES;
}

export function maxInterruptionsFor(stage: StageSpec): number {
  return stage.maxInterruptionsPerCycle ?? DEFAULT_MAX_INTERRUPTIONS;
}

/** Transitions available from a stage, including global transitions. */
export function transitionsFrom(
  definition: FactoryDefinition,
  stage: StageSpec,
): TransitionSpec[] {
  if (stage.terminal === true) return [];
  return [
    ...(stage.transitions ?? []),
    ...(definition.globalTransitions ?? []),
  ];
}
