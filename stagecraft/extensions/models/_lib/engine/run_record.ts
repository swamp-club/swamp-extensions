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
  ActorSchema,
  DISPATCH_OUTCOMES,
  JournalEventSchema,
} from "./journal.ts";
import {
  formatIssues,
  type ParseResult,
  WORK_MODES,
} from "./definition_schema.ts";
import {
  behaviorNames,
  checkChain,
  isObject,
  oldestVersion,
  type UpgradeChain,
  upgradeDefinition,
  type UpgradeStep,
} from "./definition_upgrade.ts";
import { TrackerBindingSchema } from "./tracker_binding.ts";

// ---------------------------------------------------------------------------
// The run record: everything about one work item, in one record under a
// fixed name. Product payloads live in their own records; the run record
// indexes the version and digest of each. Writing the run record is how every
// operation commits, so it is the only source of truth: a payload version it
// does not reference is ignored.
//
// swamp never upgrades stored data (only globalArguments), so the record
// carries its own schemaVersion and parseRun reads every version it knows,
// upgrading an older one in memory. A stored version is never rewritten; the
// next write commits the current form as a new one.
// ---------------------------------------------------------------------------

export const RUN_SCHEMA_VERSION = 2;

/**
 * 1 to 2 (#3855): a dispatch of work mode `method` is one of mode `behavior`,
 * with its call block renamed to match. Anything malformed is left as it is,
 * for the strict schema to refuse.
 */
const BEHAVIOR_DISPATCHES: UpgradeStep = {
  from: 1,
  description: "work mode method becomes behavior on each dispatch",
  upgrade(run) {
    return {
      ...run,
      schemaVersion: 2,
      ...(Array.isArray(run.dispatches)
        ? {
          dispatches: run.dispatches.map((dispatch) =>
            isObject(dispatch) ? behaviorNames(dispatch) : dispatch
          ),
        }
        : {}),
    };
  },
};

/** The versions a runtime reads a run record at. */
export const RUN_CHAIN: UpgradeChain = checkChain({
  current: RUN_SCHEMA_VERSION,
  steps: [BEHAVIOR_DISPATCHES],
});

/** A recorded product, as the run record indexes it. */
export const ProductRefSchema = z.strictObject({
  version: z.number().int().positive(),
  digest: z.string().min(1),
  stage: z.string().min(1),
  cycle: z.number().int().positive(),
  at: z.string().min(1),
  /** For an artifact that reviews another: the version of the subject it
   * reviewed, which artifact-fresh compares with the subject's current one. */
  subject: z.strictObject({
    name: z.string().min(1),
    version: z.number().int().positive(),
    digest: z.string().min(1),
  }).optional(),
});

export type ProductRef = z.infer<typeof ProductRefSchema>;

/** The latest rejected payload for a product, kept as retry feedback. */
export const ValidationSchema = z.strictObject({
  errors: z.array(z.string()).min(1),
  rejected: z.unknown(),
  stage: z.string().min(1),
  cycle: z.number().int().positive(),
  at: z.string().min(1),
});

export type Validation = z.infer<typeof ValidationSchema>;

/**
 * Token usage for one dispatch, as reported by whoever did the work. A
 * harness often reports one total (Claude Code's subagent_tokens), so the
 * input/output split is optional: a usage has a total, the split, or both.
 * The total is not checked against the split, since a harness total can count
 * tokens the split does not.
 *
 * Cache tokens are a second optional pair, given together or not at all:
 * cacheReadTokens (input read from the provider's prompt cache) and
 * cacheWriteTokens (input written to it). inputTokens is the input that was
 * neither, so input, cache read, cache write and output together are every
 * token the provider counted (swamp-club #5526).
 */
const USAGE_FIELDS = {
  totalTokens: z.number().int().nonnegative().optional(),
  inputTokens: z.number().int().nonnegative().optional(),
  outputTokens: z.number().int().nonnegative().optional(),
  cacheReadTokens: z.number().int().nonnegative().optional(),
  cacheWriteTokens: z.number().int().nonnegative().optional(),
  toolUses: z.number().int().nonnegative().optional(),
  durationMs: z.number().int().nonnegative().optional(),
  model: z.string().min(1).optional(),
  /** Always true until a driver measures usage itself. */
  attested: z.literal(true),
};

function usageComplete(u: {
  totalTokens?: number;
  inputTokens?: number;
  outputTokens?: number;
  cacheReadTokens?: number;
  cacheWriteTokens?: number;
}): boolean {
  return (u.inputTokens === undefined) === (u.outputTokens === undefined) &&
    (u.cacheReadTokens === undefined) === (u.cacheWriteTokens === undefined) &&
    (u.totalTokens !== undefined || u.inputTokens !== undefined);
}

const USAGE_MESSAGE = "usage needs totalTokens, or inputTokens and " +
  "outputTokens together (or all three); cacheReadTokens and " +
  "cacheWriteTokens go together or not at all";

export const UsageSchema = z.strictObject(USAGE_FIELDS).refine(
  usageComplete,
  { message: USAGE_MESSAGE },
);

export type Usage = z.infer<typeof UsageSchema>;

/**
 * One subagent's usage on a dispatch stage's dispatch, numbered as its
 * prompt was (1 to the number of subagentPrompts). A dispatch's usage is the
 * sum of these (dispatch_usage.ts); each subagent takes one.
 */
export const SubagentUsageSchema = z.strictObject({
  subagent: z.number().int().positive(),
  ...USAGE_FIELDS,
}).refine(usageComplete, { message: USAGE_MESSAGE });

export type SubagentUsage = z.infer<typeof SubagentUsageSchema>;

/**
 * How a dispatch ended, set once: by a driver's record_outcome, or as
 * `interrupted` by a later dispatch that supersedes it. A dispatch without
 * one is open.
 */
export const DispatchOutcomeSchema = z.strictObject({
  value: z.enum(DISPATCH_OUTCOMES),
  at: z.string().min(1),
  actor: ActorSchema,
  reason: z.string().min(1).optional(),
  /** The dispatch that superseded this one, when that is how it ended. */
  supersededBy: z.number().int().positive().optional(),
});

export type DispatchOutcome = z.infer<typeof DispatchOutcomeSchema>;

/** The latest checkpoint the dispatch's work wrote: a payload version in the
 * checkpoint record for this dispatch, and its digest. */
export const CheckpointRefSchema = z.strictObject({
  version: z.number().int().positive(),
  digest: z.string().min(1),
  at: z.string().min(1),
});

export type CheckpointRef = z.infer<typeof CheckpointRefSchema>;

export const DispatchSchema = z.strictObject({
  id: z.number().int().positive(),
  era: z.string().min(1),
  stage: z.string().min(1),
  cycle: z.number().int().positive(),
  at: z.string().min(1),
  actor: ActorSchema,
  /** The stage's work mode when dispatched. Absent on dispatches recorded
   * before it was kept. */
  mode: z.enum(WORK_MODES).optional(),
  /** The inputs the stage's work was given (a call's, or an interactive or
   * dispatch stage's let values), for replay. */
  inputs: z.record(z.string(), z.unknown()),
  prompt: z.string().optional(),
  command: z.string().optional(),
  /** For a workflow stage: the workflow run, its name rendered. Absent on
   * dispatches recorded before it was kept. */
  workflow: z.string().min(1).optional(),
  /** For a behavior stage: the behavior's method called, its name rendered.
   * Absent on dispatches recorded before it was kept. */
  behavior: z.strictObject({
    behaviorIdOrName: z.string().min(1),
    methodName: z.string().min(1),
  }).optional(),
  /** For a dispatch stage: exactly what each subagent was sent, and where
   * it was told to write each product. */
  subagentPrompts: z.array(z.strictObject({
    skill: z.string().min(1).optional(),
    resultPaths: z.record(z.string(), z.string()),
    prompt: z.string(),
  })).optional(),
  /** The dispatch's usage as one record: a dispatch with no subagent
   * prompts, or one recorded before usage was kept per subagent. */
  usage: UsageSchema.optional(),
  /** A dispatch stage's usage, one record per subagent that has reported.
   * Absent on dispatches recorded before it was kept. */
  subagentUsage: z.array(SubagentUsageSchema).optional(),
  /** Who is doing the work, as the driver names itself. The actor is no
   * help here: remote workers have none. */
  driverId: z.string().min(1).optional(),
  /** The open dispatch this one replaced, closing it as interrupted. */
  supersedes: z.number().int().positive().optional(),
  outcome: DispatchOutcomeSchema.optional(),
  checkpoint: CheckpointRefSchema.optional(),
});

export type Dispatch = z.infer<typeof DispatchSchema>;

const VersionedSchema = z.strictObject({
  version: z.number().int().positive(),
  digest: z.string().min(1),
});

export const ApprovalSchema = z.strictObject({
  id: z.number().int().positive(),
  gateId: z.string().min(1),
  decision: z.enum(["approve", "decline"]),
  note: z.string().optional(),
  era: z.string().min(1),
  stage: z.string().min(1),
  cycle: z.number().int().positive(),
  at: z.string().min(1),
  actor: ActorSchema,
  /** Every product in the era when the decision was made. */
  products: z.strictObject({
    artifacts: z.record(z.string(), VersionedSchema),
    evidence: z.record(z.string(), VersionedSchema),
  }),
});

export type Approval = z.infer<typeof ApprovalSchema>;

/**
 * A person's grant past a circuit breaker. A cycle override lets a stage be
 * entered once more than its maxCycles, or, naming a transition, lets that
 * exit be taken once more than its own maxCycles; a dispatch override lets the current
 * stage and cycle take one more dispatch than its maxDispatchesPerCycle.
 * Grants accumulate: each one adds one, and none resets a count.
 */
export const OverrideSchema = z.strictObject({
  id: z.number().int().positive(),
  kind: z.enum(["cycle", "dispatch"]),
  /** The stage the grant is for: the stage to enter, or the one dispatching. */
  stage: z.string().min(1),
  /** For a dispatch override, the cycle it applies to. */
  cycle: z.number().int().positive().optional(),
  /** For a cycle override on an exit: the exit of `stage` it lets be taken
   * once more than its maxCycles. Absent: the grant is for entering `stage`
   * (swamp-club #5093). */
  transition: z.string().min(1).optional(),
  note: z.string().optional(),
  era: z.string().min(1),
  at: z.string().min(1),
  actor: ActorSchema,
});

export type Override = z.infer<typeof OverrideSchema>;

export const RunRecordSchema = z.strictObject({
  schemaVersion: z.literal(RUN_SCHEMA_VERSION),
  /** The work item's key: swamp-generated, stable, not a ticket number. */
  key: z.string().min(1),
  /** The work's title, given at start. Absent on a record written before
   * titles were kept, or started without one; the key stands in for it. */
  title: z.string().min(1).optional(),
  /** Tracker ids (a Linear UUID, a display identifier), kept as data. */
  externalRefs: z.record(z.string(), z.string()),
  /** The tracker the factory was bound to at start: the instance publish
   * runs on, and its kind. status reads that instance's cursor. */
  tracker: TrackerBindingSchema,
  /** The factory the work item started in: its model's name. */
  factory: z.string().min(1),
  /** The factory definition pinned at start: its content digest, and the
   * version of the pinned copy the run uses. */
  definition: z.strictObject({
    digest: z.string().min(1),
    version: z.number().int().positive().optional(),
  }),
  /** Changes on reset; every record carries the era it belongs to. */
  era: z.string().min(1),
  status: z.enum(["active", "terminal"]),
  stage: z.string().min(1),
  /** Entries into each stage in this era; the current cycle is entries[stage]. */
  entries: z.record(z.string(), z.number().int().positive()),
  /** The latest product of each name in this era. */
  products: z.strictObject({
    artifacts: z.record(z.string(), ProductRefSchema),
    evidence: z.record(z.string(), ProductRefSchema),
  }),
  /** The latest rejection of each product in this era, until it is recorded. */
  validations: z.strictObject({
    artifacts: z.record(z.string(), ValidationSchema),
    evidence: z.record(z.string(), ValidationSchema),
  }),
  /** Every dispatch, across eras; ids never repeat. */
  dispatches: z.array(DispatchSchema),
  /** Every approval decision, across eras; ids never repeat. */
  approvals: z.array(ApprovalSchema),
  /** Every override grant, across eras; ids never repeat. Defaults to none,
   * so a record written before overrides existed still reads. */
  overrides: z.array(OverrideSchema).default([]),
  journal: z.array(JournalEventSchema),
});

export type RunRecord = z.infer<typeof RunRecordSchema>;

/** Read a stored run record, in the current form, refusing a schema version
 * this code does not know rather than guessing. */
export function parseRun(raw: unknown): ParseResult<RunRecord> {
  const version = raw !== null && typeof raw === "object"
    ? (raw as Record<string, unknown>).schemaVersion
    : undefined;
  if (
    typeof version !== "number" || !Number.isInteger(version) ||
    version < oldestVersion(RUN_CHAIN) || version > RUN_SCHEMA_VERSION
  ) {
    return {
      ok: false,
      errors: [
        `run record schemaVersion ${
          JSON.stringify(version)
        } is not one this runtime reads (${
          oldestVersion(RUN_CHAIN)
        } to ${RUN_SCHEMA_VERSION})`,
      ],
    };
  }
  const { definition: current } = upgradeDefinition(raw, RUN_CHAIN);
  const result = RunRecordSchema.safeParse(current);
  return result.success
    ? { ok: true, value: result.data }
    : { ok: false, errors: formatIssues(result.error) };
}

/** The current cycle: how many times the current stage has been entered. */
export function currentCycle(run: RunRecord): number {
  return run.entries[run.stage] ?? 1;
}
