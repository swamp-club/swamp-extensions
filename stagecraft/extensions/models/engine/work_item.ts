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
import { RunRecordSchema } from "../_lib/engine/run_record.ts";
import { systemEnv } from "../_lib/engine/run_ops.ts";
import { swampPublishRunner } from "../_lib/engine/publish_after_write.ts";
import { swampOnEnterRunner } from "../_lib/engine/on_enter_action.ts";
import type { WriteEnv } from "../_lib/engine/work_item_ops.ts";

// A write publishes its events to the tracker the work item is bound to
// (DESIGN.md, "The publisher"); reads never do. An advance into a terminal
// stage runs its onEnter call (DESIGN.md, decision log, 2026-12-08).
const writeEnv: WriteEnv = {
  ...systemEnv,
  publish: swampPublishRunner(),
  onEnter: swampOnEnterRunner(),
};
import {
  ARTIFACT_SPEC,
  CHECKPOINT_SPEC,
  DRIVER_NEXT_SPEC,
  EVIDENCE_SPEC,
  NEXT_SPEC,
  ON_ENTER_CALL_SPEC,
  RUN_SPEC,
} from "../_lib/engine/run_store.ts";
import { DISPATCH_OUTCOMES } from "../_lib/engine/journal.ts";
import { NextStepSchema } from "../_lib/engine/next_step.ts";
import {
  type QueryContext,
  repairProductsMethod,
} from "../_lib/engine/product_check.ts";
import {
  ActorInputs,
  advanceMethod,
  decide,
  DEFINITION_SPEC,
  dispatch,
  ExpectedInputs,
  ExternalRefsInput,
  grantOverrideMethod,
  holdMethod,
  type MethodContextLike,
  METRICS_SPEC,
  nextMethod,
  openDispatchesMethod,
  type OutputDetail,
  OutputInputs,
  PayloadInput,
  rebindMethod,
  rebuildMetrics,
  recordCheckpointMethod,
  recordOutcomeMethod,
  recordProductMethod,
  recordUsageMethod,
  releaseMethod,
  repinMethod,
  resetMethod,
  retargetMethod,
  runOnEnterMethod,
  stage,
  startWorkItem,
  status,
  summary,
} from "../_lib/engine/work_item_ops.ts";

// ---------------------------------------------------------------------------
// A work item: one instance per piece of work, named by a key (a tracker's
// claim makes one from the ticket's id). start pins the factory's
// definition; every other method works on that pinned copy, so editing the
// factory never changes a running work item. Every writing method takes the
// expectation status reports and is refused if the work item has moved since.
// ---------------------------------------------------------------------------

const payloadSchema = z.record(z.string(), z.unknown());

/** On an enrolled worker, the factory snapshot a step before took on the
 * serve, whose included-file texts start or a repin pins. */
const SnapshotVersionInput = z.coerce.number().int().positive().optional()
  .describe(
    "On an enrolled worker: the version of the factory's snapshot a step " +
      "before took with its snapshot method, so the files' texts are known " +
      "current; ignored where the repository can be read",
  );

const productArguments = z.object({
  name: z.string().min(1).describe("The artifact or evidence name"),
  payload: PayloadInput,
  ...ExpectedInputs,
  dispatchId: z.coerce.number().int().positive().optional().describe(
    "The dispatch whose work this product is, when the write carries " +
      "usage; give usage with it, or leave both out and record_usage later",
  ),
  usage: z.union([
    z.array(z.record(z.string(), z.unknown())),
    z.record(z.string(), z.unknown()),
    z.string(),
  ]).optional().describe(
    "The usage already reported for the dispatch, recorded with the " +
      "product (record_usage takes the rest when it arrives): one object " +
      "(totalTokens, or inputTokens and outputTokens; cacheReadTokens and " +
      "cacheWriteTokens together; toolUses, durationMs, model), or a list with one per subagent, each naming its subagent " +
      "(1, 2, ...), as JSON",
  ),
  ...ActorInputs,
  ...OutputInputs,
});

const dispatchArguments = z.object({
  resultDir: z.string().min(1).optional().describe(
    "An existing directory for a dispatch stage's subagent result files; " +
      "a new temporary directory when omitted",
  ),
  driverId: z.string().min(1).optional().describe(
    "Who is doing the work, as the driver names itself; open_dispatches " +
      "filters on it",
  ),
  supersedes: z.coerce.number().int().positive().optional().describe(
    "An open dispatch of this stage and cycle that this one replaces, " +
      "closing it as interrupted",
  ),
  exclusive: z.stringbool().optional().describe(
    "Refuse, writing nothing, when another dispatch of this stage and " +
      "cycle is open (the one supersedes names aside): two drivers woken " +
      "at once dispatch the work once",
  ),
  ...ExpectedInputs,
  ...ActorInputs,
  ...OutputInputs,
});

/** A hold or release moves nothing, so the expectation is optional: all
 * three, or none. */
const HoldExpectedInputs = {
  expectedStage: ExpectedInputs.expectedStage.optional(),
  expectedCycle: ExpectedInputs.expectedCycle.optional(),
  expectedEra: ExpectedInputs.expectedEra.optional(),
};

/**
 * The `@swamp/stagecraft/work-item` model: starts work items in a factory and
 * drives each through its stages, gates and human stops.
 */
export const model = {
  // A string literal: swamp reads the type from the source without running
  // it. work_item_test checks it equals WORK_ITEM_TYPE.
  type: "@swamp/stagecraft/work-item",
  version: "2026.12.14.4",
  // The work item has no globalArguments to upgrade; each entry moves an
  // instance's typeVersion to the version it runs at.
  upgrades: [
    {
      toVersion: "2026.10.08.1",
      description: "Pinned definitions are read upgraded (no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.08.2",
      description:
        "Add the dispatch lifecycle (record_outcome, record_checkpoint, " +
        "open_dispatches) and the checkpoint resource (no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.09.1",
      description: "A dispatch records the workflow or model method it " +
        "calls (no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.12.1",
      description: "A work item may be bound to any tracker, by its name " +
        "(no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.05.1",
      description: "A dispatch names the optional injects not recorded " +
        "(no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.05.2",
      description: "Run record schemaVersion 2: work mode method becomes " +
        "behavior on each dispatch (no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.12.1",
      description: "Add rebind, which moves a work item to the tracker " +
        "its factory is bound to now, and the rebound journal event " +
        "(no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.19.1",
      description: "Writes print a short status by default, and the full " +
        "one with detail=full; records stay out of swamp's Data produced " +
        "box (no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.19.2",
      description: "A write publishes its events to the tracker the work " +
        "item is bound to, and says how that went (no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.20.4",
      description: "A product write carries its dispatch's usage; usage " +
        "is kept per subagent, complete or partial; onBehalfOf is stored " +
        "lowercased (no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.20.5",
      description: "A pinned definition may hold the text of files its " +
        "factory includes; start and reset take snapshotVersion (no " +
        "argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.20.6",
      description: "Add stage, a read of what the current stage expects: " +
        "its prompt, products and their fields, and gates (no argument " +
        "change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.08.1",
      description: "A terminal stage's onEnter call runs when a work item " +
        "enters it, journaled as an on_enter event; add run_on_enter (no " +
        "argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.09.1",
      description: "Usage takes cacheReadTokens and cacheWriteTokens, and " +
        "the metrics record carries cache tokens and usage per stage visit " +
        "(no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.10.1",
      description: "Add hold and release: a person holds a work item where " +
        "it is, journaled as held and released events (no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.10.4",
      description: "Add repin, which adopts the factory's current " +
        "definition where the work item stands, and its repinned journal " +
        "event (no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.11.1",
      description: "Add next, which writes the work item's next step as " +
        "data, the record status's and stage's next: line is rendered " +
        "from, and dispatch's optional exclusive (no change to existing " +
        "arguments)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.14.1",
      description: "grant_override takes an optional transition, for a " +
        "cycle override on an exit with its own maxCycles (#5093); no " +
        "change to existing arguments",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.14.3",
      description: "next takes an optional driverId and writes that " +
        "driver's own next-<driverId> record, which the drive workflows " +
        "read; the next record gains resultRefused (#5746). Breaking for " +
        "drive only: a driverId with '..', '/' or '\\' is refused, since " +
        "swamp refuses it in a data name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.14.4",
      description: "Add repair_products, which re-references a product " +
        "version the run record lost (a dry run unless apply=true) and " +
        "journals it as repaired (#5548); no change to existing arguments",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  // A string literal, for the same reason as the type; the report's test
  // checks it names the report.
  reports: ["@swamp/stagecraft/work-item-summary"],
  // Every record is display: false, so swamp prints no Data produced box
  // after a write: the write's own line names what it recorded, and the box
  // was most of each write's output (swamp-club #4907). swamp data query
  // still reads every record.
  resources: {
    [RUN_SPEC]: {
      description:
        "The work item's run record: state, products index, dispatches, " +
        "approvals, overrides and journal. The latest version holds all of it.",
      schema: RunRecordSchema,
      lifetime: "infinite" as const,
      display: false,
      garbageCollection: 20,
    },
    [ARTIFACT_SPEC]: {
      description:
        "Artifact payloads. Kept by age, not count: the run and approvals " +
        "refer to specific versions.",
      schema: payloadSchema,
      lifetime: "infinite" as const,
      display: false,
      garbageCollection: "1y",
    },
    [EVIDENCE_SPEC]: {
      description:
        "Evidence payloads. Kept by age, not count: the run and approvals " +
        "refer to specific versions.",
      schema: payloadSchema,
      lifetime: "infinite" as const,
      display: false,
      garbageCollection: "1y",
    },
    [CHECKPOINT_SPEC]: {
      description:
        "Checkpoints a dispatch's work wrote, one record per dispatch " +
        "(checkpoint-d<id>), a version per write. Kept by age: the run " +
        "refers to specific versions, and the next dispatch resumes from one.",
      schema: payloadSchema,
      lifetime: "infinite" as const,
      display: false,
      garbageCollection: "1y",
    },
    [ON_ENTER_CALL_SPEC]: {
      description:
        "The onEnter call run_on_enter prepare=true writes for the " +
        "run-on-enter workflow, which runs it at top level: its target, " +
        "inputs and idempotency key, or due false when none is waiting.",
      schema: z.object({
        due: z.boolean(),
        key: z.string(),
        target: z.string(),
        workflow: z.string(),
        behavior: z.string(),
        method: z.string(),
        inputs: z.record(z.string(), z.unknown()),
        problem: z.string(),
      }),
      lifetime: "infinite" as const,
      display: false,
      garbageCollection: 5,
    },
    [NEXT_SPEC]: {
      description:
        "The work item's next step as data, which the next method writes " +
        "when it changed: its kind, the exit to advance on, the call a " +
        "workflow or behavior stage runs, the open dispatch, the expect " +
        "triple and every decision open to a person, with the next: line.",
      schema: NextStepSchema,
      lifetime: "infinite" as const,
      display: false,
      garbageCollection: 5,
    },
    [DRIVER_NEXT_SPEC]: {
      description:
        "A driver's own copy of the next record, next-<driverId>, which " +
        "the next method writes with a driverId when it changed: what the " +
        "drive and drive-call workflows read (#5746).",
      schema: NextStepSchema,
      lifetime: "infinite" as const,
      display: false,
      garbageCollection: 5,
    },
    [DEFINITION_SPEC]: {
      description:
        "The definition pinned at start (and at a reset with repin); the run " +
        "names the version it uses.",
      schema: z.object({
        factory: z.string(),
        digest: z.string(),
        definition: payloadSchema,
        /** Where each included value's text came from (includes.ts). */
        sources: z.array(z.record(z.string(), z.unknown())).optional(),
        /** How the included files were read: from the repository, or from
         * the factory's snapshot, verified or not. */
        includes: z.record(z.string(), z.unknown()).optional(),
      }),
      lifetime: "infinite" as const,
      display: false,
      // By age, and long: the run reads one exact version, so retention must
      // never collect it. Copies are small and written only at start and on
      // a repinning reset.
      garbageCollection: "10y",
    },
    [METRICS_SPEC]: {
      description:
        "Metrics derived from the run record, written after every commit: " +
        "stage times, rework, waits at human stops, dispatches, overrides " +
        "and attested token usage. Always rebuildable from the run.",
      schema: z.record(z.string(), z.unknown()),
      lifetime: "infinite" as const,
      display: false,
      garbageCollection: 5,
    },
  },
  methods: {
    start: {
      description:
        "Start the work item on a factory's current definition, pinning a copy",
      arguments: z.object({
        factory: z.string().min(1).describe("The factory's name"),
        title: z.string().min(1).optional().describe(
          "The work's title, its ticket's; status and the studio show it",
        ),
        externalRefs: ExternalRefsInput.optional(),
        snapshotVersion: SnapshotVersionInput,
        ...ActorInputs,
        ...OutputInputs,
      }),
      execute: (
        args: {
          factory: string;
          title?: string;
          externalRefs?: Record<string, string> | string;
          snapshotVersion?: number;
          onBehalfOf?: string;
          detail?: OutputDetail;
        },
        context: MethodContextLike,
      ) => startWorkItem(context, args, writeEnv),
    },
    status: {
      description:
        "Where the work item is, what its stage needs, and which exits are ready",
      kind: "read" as const,
      arguments: z.object({}),
      execute: (_args: Record<string, never>, context: MethodContextLike) =>
        status(context, systemEnv),
    },
    stage: {
      description:
        "What the current stage expects: its prompt, each product with its " +
        "fields and whether it is recorded, and each exit's gates, met or not",
      kind: "read" as const,
      arguments: z.object({
        detail: z.enum(["short", "full"]).optional().describe(
          "short (default): a line per product and exit, no prompt text; " +
            "full: the prompt, every field with its description, and every " +
            "gate's config and reason",
        ),
      }),
      execute: (
        args: { detail?: OutputDetail },
        context: MethodContextLike,
      ) => stage(context, args, systemEnv),
    },
    summary: {
      description:
        "The work item's timeline and metrics as markdown; the summary report persists it",
      kind: "read" as const,
      arguments: z.object({}),
      execute: (_args: Record<string, never>, context: MethodContextLike) =>
        summary(context, systemEnv),
    },
    rebuild_metrics: {
      description:
        "Rewrite the derived metrics record from the run when it is missing or behind",
      arguments: z.object({}),
      execute: (_args: Record<string, never>, context: MethodContextLike) =>
        rebuildMetrics(context, systemEnv),
    },
    record_artifact: {
      description:
        "Record an artifact the current stage declares; a payload that breaks its schema is kept as feedback and refused",
      arguments: productArguments,
      execute: (
        args: z.infer<typeof productArguments>,
        context: MethodContextLike,
      ) => recordProductMethod(context, "artifact", args, writeEnv),
    },
    record_evidence: {
      description:
        "Record evidence the current stage declares; a payload that breaks its schema is kept as feedback and refused",
      arguments: productArguments,
      execute: (
        args: z.infer<typeof productArguments>,
        context: MethodContextLike,
      ) => recordProductMethod(context, "evidence", args, writeEnv),
    },
    dispatch: {
      description:
        "Record that the current stage's work is starting and report its dispatch packet",
      arguments: dispatchArguments,
      execute: (
        args: z.infer<typeof dispatchArguments>,
        context: MethodContextLike,
      ) => dispatch(context, args, writeEnv),
    },
    record_usage: {
      description:
        "Attach reported token usage to a dispatch, whenever it arrives: " +
        "after its product was recorded (even once the item has moved on), " +
        "or for a dispatch that records no product. totalTokens, or " +
        "inputTokens and outputTokens, or all three, with cacheReadTokens " +
        "and cacheWriteTokens together when the harness reports them; " +
        "inputTokens is the uncached input; once per dispatch, or " +
        "once per subagent, naming it, when the dispatch sent several",
      arguments: z.object({
        dispatchId: z.coerce.number().int().positive(),
        subagent: z.coerce.number().int().positive().optional().describe(
          "The subagent this usage is for, numbered as the dispatch printed " +
            "its prompts; needed when the dispatch sent several",
        ),
        totalTokens: z.coerce.number().int().nonnegative().optional(),
        inputTokens: z.coerce.number().int().nonnegative().optional(),
        outputTokens: z.coerce.number().int().nonnegative().optional(),
        cacheReadTokens: z.coerce.number().int().nonnegative().optional()
          .describe("Input tokens read from the provider's prompt cache"),
        cacheWriteTokens: z.coerce.number().int().nonnegative().optional()
          .describe("Input tokens written to the provider's prompt cache"),
        toolUses: z.coerce.number().int().nonnegative().optional(),
        durationMs: z.coerce.number().int().nonnegative().optional(),
        model: z.string().min(1).optional(),
        ...ActorInputs,
        ...OutputInputs,
      }),
      execute: (
        args: {
          dispatchId: number;
          subagent?: number;
          totalTokens?: number;
          inputTokens?: number;
          outputTokens?: number;
          cacheReadTokens?: number;
          cacheWriteTokens?: number;
          toolUses?: number;
          durationMs?: number;
          model?: string;
          onBehalfOf?: string;
          detail?: OutputDetail;
        },
        context: MethodContextLike,
      ) => recordUsageMethod(context, args, writeEnv),
    },
    record_outcome: {
      description:
        "Record how a dispatch ended, once: succeeded, failed, or interrupted " +
        "(interrupted dispatches count against maxInterruptionsPerCycle, not " +
        "the dispatch cap)",
      arguments: z.object({
        dispatchId: z.coerce.number().int().positive(),
        outcome: z.enum(DISPATCH_OUTCOMES),
        reason: z.string().min(1).optional(),
        ...ActorInputs,
        ...OutputInputs,
      }),
      execute: (
        args: {
          dispatchId: number;
          outcome: typeof DISPATCH_OUTCOMES[number];
          reason?: string;
          onBehalfOf?: string;
          detail?: OutputDetail;
        },
        context: MethodContextLike,
      ) => recordOutcomeMethod(context, args, writeEnv),
    },
    record_checkpoint: {
      description:
        "Save a checkpoint for an open dispatch, as often as the work likes; " +
        "the next dispatch of the same stage and cycle resumes from the latest",
      arguments: z.object({
        dispatchId: z.coerce.number().int().positive(),
        payload: PayloadInput,
        ...ActorInputs,
        ...OutputInputs,
      }),
      execute: (
        args: {
          dispatchId: number;
          payload: Record<string, unknown> | string;
          onBehalfOf?: string;
          detail?: OutputDetail;
        },
        context: MethodContextLike,
      ) => recordCheckpointMethod(context, args, writeEnv),
    },
    next: {
      description:
        "Write the work item's next step as data, by the rule its next: " +
        "line is rendered from, when it changed since the last next " +
        "record: what a workflow driving it unattended branches on",
      // A read: no lock and no run-record write. It writes only its own
      // record, and only when the answer changed.
      kind: "read" as const,
      arguments: z.object({
        driverId: z.string().min(1).optional().describe(
          "Write this driver's own copy, next-<driverId>, instead of the " +
            "shared next record: what drive and drive-call read, so another " +
            "next run between their steps changes nothing they act on. " +
            "Any id swamp takes in a data name: no '..', '/' or '\\'",
        ),
      }),
      execute: (args: { driverId?: string }, context: MethodContextLike) =>
        nextMethod(context, args, systemEnv),
    },
    open_dispatches: {
      description:
        "List the open dispatches of the current stage and cycle, optionally " +
        "one driver's: a driver's scan for work that died",
      kind: "read" as const,
      arguments: z.object({
        driverId: z.string().min(1).optional(),
      }),
      execute: (args: { driverId?: string }, context: MethodContextLike) =>
        openDispatchesMethod(context, args, systemEnv),
    },
    approve: {
      description:
        "Approve a human-approval gate on the ways out of this stage",
      arguments: z.object({
        gateId: z.string().min(1),
        note: z.string().optional(),
        ...ExpectedInputs,
        ...ActorInputs,
        ...OutputInputs,
      }),
      execute: (
        args: {
          gateId: string;
          note?: string;
          expectedStage: string;
          expectedCycle: number;
          expectedEra: string;
          onBehalfOf?: string;
          detail?: OutputDetail;
        },
        context: MethodContextLike,
      ) => decide(context, "approve", args, writeEnv),
    },
    decline: {
      description: "Decline a human-approval gate, with a note on why",
      arguments: z.object({
        gateId: z.string().min(1),
        note: z.string().optional(),
        ...ExpectedInputs,
        ...ActorInputs,
        ...OutputInputs,
      }),
      execute: (
        args: {
          gateId: string;
          note?: string;
          expectedStage: string;
          expectedCycle: number;
          expectedEra: string;
          onBehalfOf?: string;
          detail?: OutputDetail;
        },
        context: MethodContextLike,
      ) => decide(context, "decline", args, writeEnv),
    },
    grant_override: {
      description:
        "Grant one more entry into a stage (cycle with stage), one more use " +
        "of an exit with its own maxCycles (cycle with transition, an exit " +
        "of the current stage unless stage names another), or one more " +
        "dispatch in this stage and cycle (dispatch); a dispatch override " +
        "lifts both the dispatch cap and the interruption cap by one",
      arguments: z.object({
        kind: z.enum(["cycle", "dispatch"]),
        stage: z.string().min(1).optional(),
        transition: z.string().min(1).optional(),
        note: z.string().optional(),
        ...ExpectedInputs,
        ...ActorInputs,
        ...OutputInputs,
      }),
      execute: (
        args: {
          kind: "cycle" | "dispatch";
          stage?: string;
          transition?: string;
          note?: string;
          expectedStage: string;
          expectedCycle: number;
          expectedEra: string;
          onBehalfOf?: string;
          detail?: OutputDetail;
        },
        context: MethodContextLike,
      ) => grantOverrideMethod(context, args, writeEnv),
    },
    advance: {
      description:
        "Take a transition out of the current stage; a manual one needs confirm=true",
      arguments: z.object({
        transition: z.string().min(1),
        confirm: z.stringbool().optional(),
        ...ExpectedInputs,
        ...ActorInputs,
        ...OutputInputs,
      }),
      execute: (
        args: {
          transition: string;
          confirm?: boolean;
          expectedStage: string;
          expectedCycle: number;
          expectedEra: string;
          onBehalfOf?: string;
          detail?: OutputDetail;
        },
        context: MethodContextLike,
      ) => advanceMethod(context, args, writeEnv),
    },
    run_on_enter: {
      description:
        "Run the finished work item's onEnter call again, when it has not " +
        "succeeded for the stage entry the work item is in; with nothing " +
        "due it runs nothing. record=succeeded|failed with key journals a " +
        "call the caller ran itself (the run-on-enter workflow)",
      arguments: z.object({
        prepare: z.stringbool().optional().describe(
          "Write the due call to the on-enter-call record for the " +
            "run-on-enter workflow, and run nothing",
        ),
        record: z.enum(["succeeded", "failed"]).optional().describe(
          "Journal this outcome for a call run elsewhere, instead of " +
            "running it",
        ),
        key: z.string().min(1).optional().describe(
          "With record: the idempotency key the call was run with",
        ),
        reason: z.string().min(1).optional().describe(
          "With record=failed: why it failed",
        ),
        ...OutputInputs,
      }),
      execute: (
        args: {
          prepare?: boolean;
          record?: "succeeded" | "failed";
          key?: string;
          reason?: string;
          detail?: OutputDetail;
        },
        context: MethodContextLike,
      ) => runOnEnterMethod(context, args, writeEnv),
    },
    reset: {
      description:
        "Start the work item over in a new era (confirm=reset); repin=true adopts the factory's current definition",
      arguments: z.object({
        confirm: z.string(),
        repin: z.stringbool().optional(),
        snapshotVersion: SnapshotVersionInput,
        ...ExpectedInputs,
        ...ActorInputs,
        ...OutputInputs,
      }),
      execute: (
        args: {
          confirm: string;
          repin?: boolean;
          snapshotVersion?: number;
          expectedStage: string;
          expectedCycle: number;
          expectedEra: string;
          onBehalfOf?: string;
          detail?: OutputDetail;
        },
        context: MethodContextLike,
      ) => resetMethod(context, args, writeEnv),
    },
    repin: {
      description:
        "Adopt the factory's current definition where the work item stands: same stage, cycle and era, nothing recorded lost; dryRun=true shows what changes and writes nothing",
      arguments: z.object({
        dryRun: z.stringbool().optional().describe(
          "Show what adopting the current definition would change, and write nothing",
        ),
        snapshotVersion: SnapshotVersionInput,
        ...ExpectedInputs,
        ...ActorInputs,
        ...OutputInputs,
      }),
      execute: (
        args: {
          dryRun?: boolean;
          snapshotVersion?: number;
          expectedStage: string;
          expectedCycle: number;
          expectedEra: string;
          onBehalfOf?: string;
          detail?: OutputDetail;
        },
        context: MethodContextLike,
      ) => repinMethod(context, args, writeEnv),
    },
    retarget: {
      description:
        "Point the work item at other tracker tickets: replace externalRefs and journal why; no stage change",
      arguments: z.object({
        externalRefs: ExternalRefsInput,
        reason: z.string().min(1).describe("Why the work moves ticket"),
        ...ExpectedInputs,
        ...ActorInputs,
        ...OutputInputs,
      }),
      execute: (
        args: {
          externalRefs: Record<string, string> | string;
          reason: string;
          expectedStage: string;
          expectedCycle: number;
          expectedEra: string;
          onBehalfOf?: string;
          detail?: OutputDetail;
        },
        context: MethodContextLike,
      ) => retargetMethod(context, args, writeEnv),
    },
    hold: {
      description:
        "Hold the work item where it is, for a person's reason: dispatch, advance and reset are refused, and waiting and the studio hide it, until release; no stage change",
      arguments: z.object({
        reason: z.string().min(1).describe(
          "Why the work item is held: one line, shown in status, the studio and the ticket",
        ),
        ...HoldExpectedInputs,
        ...ActorInputs,
        ...OutputInputs,
      }),
      execute: (
        args: {
          reason: string;
          expectedStage?: string;
          expectedCycle?: number;
          expectedEra?: string;
          onBehalfOf?: string;
          detail?: OutputDetail;
        },
        context: MethodContextLike,
      ) => holdMethod(context, args, writeEnv),
    },
    release: {
      description:
        "Release a held work item, so it can be dispatched, advanced and reset again; no stage change",
      arguments: z.object({
        ...HoldExpectedInputs,
        ...ActorInputs,
        ...OutputInputs,
      }),
      execute: (
        args: {
          expectedStage?: string;
          expectedCycle?: number;
          expectedEra?: string;
          onBehalfOf?: string;
          detail?: OutputDetail;
        },
        context: MethodContextLike,
      ) => releaseMethod(context, args, writeEnv),
    },
    repair_products: {
      description:
        "Find product payload versions the run record has lost its reference to (an older swamp's v2 datastore could drop one), and with apply=true re-reference each one that fits the current era and its stage, in one commit journaled as a repair; a dry run by default, and nothing to repair writes nothing",
      arguments: z.object({
        apply: z.stringbool().optional().describe(
          "true: re-reference what the dry run lists as repairable; " +
            "omitted or false: a dry run that writes nothing",
        ),
        kind: z.enum(["artifact", "evidence"]).optional().describe(
          "Only payloads of this kind",
        ),
        name: z.string().min(1).optional().describe(
          "Only this product's payload",
        ),
        version: z.coerce.number().int().positive().optional().describe(
          "Only this version of the named product's payload (with name)",
        ),
        ...HoldExpectedInputs,
        ...ActorInputs,
        ...OutputInputs,
      }),
      execute: (
        args: {
          apply?: boolean;
          kind?: "artifact" | "evidence";
          name?: string;
          version?: number;
          expectedStage?: string;
          expectedCycle?: number;
          expectedEra?: string;
          onBehalfOf?: string;
          detail?: OutputDetail;
        },
        context: QueryContext,
      ) => repairProductsMethod(context, args, writeEnv),
    },
    rebind: {
      description:
        "Move the work item to the tracker its factory is bound to now: replace the tracker pinned at start and externalRefs together, and journal why; no stage change",
      arguments: z.object({
        tracker: z.string().min(1).describe(
          "The tracker instance the factory is bound to now",
        ),
        externalRefs: ExternalRefsInput,
        reason: z.string().min(1).describe("Why the work moves tracker"),
        ...ExpectedInputs,
        // "" is none: the rebind workflow passes it when it has none.
        onBehalfOf: z.preprocess(
          (v) => v === "" ? undefined : v,
          ActorInputs.onBehalfOf,
        ),
        ...OutputInputs,
      }),
      execute: (
        args: {
          tracker: string;
          externalRefs: Record<string, string> | string;
          reason: string;
          expectedStage: string;
          expectedCycle: number;
          expectedEra: string;
          onBehalfOf?: string;
          detail?: OutputDetail;
        },
        context: MethodContextLike,
      ) => rebindMethod(context, args, writeEnv),
    },
  },
};
