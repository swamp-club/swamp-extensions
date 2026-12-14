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

// ---------------------------------------------------------------------------
// The `metrics` record a work item stores after every commit, as a schema
// with a description on every field. metrics.ts takes its types from here,
// and REFERENCE.md's metrics field table is generated from these
// descriptions (scripts/build_reference.ts), so the code, the record and the
// reference cannot drift apart. The record is a contract: within one
// METRICS_SCHEMA_VERSION fields are only added, never renamed, removed or
// given a new meaning (REFERENCE.md, "The metrics record").
// ---------------------------------------------------------------------------

export const METRICS_SCHEMA_VERSION = 1;

/** Said of every field added after schema version 1 was first written, so a
 * consumer knows a stored record may lack it. */
const ADDED_5526 = " Added in stagecraft 2026.12.09.1: a record written " +
  "before then has no such field, which means not known, never zero.";

const count = (description: string) =>
  z.number().int().nonnegative().describe(description);

const ms = (description: string) => z.number().int().describe(description);

/** A point in time, as ISO 8601 text; the reference says so. */
const time = (description: string) =>
  z.string().meta({ description, format: "time" });

export const ModelUsageSchema = z.strictObject({
  totalTokens: count(
    "Tokens on this model: each record's totalTokens when reported, else " +
      "every part it reported added up (input, output, cache read, cache " +
      "write).",
  ),
  inputTokens: count(
    "Uncached input tokens, over the records counted in recordsWithSplit.",
  ),
  outputTokens: count(
    "Output tokens, over the records counted in recordsWithSplit.",
  ),
  cacheReadTokens: count(
    "Input tokens read from the provider's prompt cache, over the records " +
      "counted in recordsWithCache." + ADDED_5526,
  ),
  cacheWriteTokens: count(
    "Input tokens written to the provider's prompt cache, over the records " +
      "counted in recordsWithCache." + ADDED_5526,
  ),
  dispatches: count(
    "Dispatches that used this model. A dispatch whose subagents ran on " +
      "several models counts once for each.",
  ),
  records: count(
    "Usage records on this model: one per subagent that reported, or one " +
      "for a dispatch with a single record." + ADDED_5526,
  ),
  recordsWithSplit: count(
    "Of records, those that reported inputTokens and outputTokens. Counts " +
      "records, not dispatches." + ADDED_5526,
  ),
  recordsWithCache: count(
    "Of records, those that reported cacheReadTokens and cacheWriteTokens. " +
      "Counts records, not dispatches." + ADDED_5526,
  ),
}).describe("Usage on one model.");

export const UsageSchema = z.strictObject({
  totalTokens: count(
    "Tokens over every dispatch with usage: each dispatch's totalTokens " +
      "when reported, else every part it reported added up (input, output, " +
      "cache read, cache write).",
  ),
  inputTokens: count(
    "Uncached input tokens, over the dispatches counted in " +
      "dispatchesWithSplit.",
  ),
  outputTokens: count(
    "Output tokens, over the dispatches counted in dispatchesWithSplit.",
  ),
  dispatchesWithSplit: count(
    "Dispatches that reported inputTokens and outputTokens (for a dispatch " +
      "with subagents: every subagent did).",
  ),
  cacheReadTokens: count(
    "Input tokens read from the provider's prompt cache, over the " +
      "dispatches counted in dispatchesWithCache." + ADDED_5526,
  ),
  cacheWriteTokens: count(
    "Input tokens written to the provider's prompt cache, over the " +
      "dispatches counted in dispatchesWithCache." + ADDED_5526,
  ),
  dispatchesWithCache: count(
    "Dispatches that reported cacheReadTokens and cacheWriteTokens (for a " +
      "dispatch with subagents: every subagent did). Cache figures are " +
      "complete when this equals dispatchesWithUsage, partial when it is " +
      "less, and not known when it is 0." + ADDED_5526,
  ),
  toolUses: count("Tool uses, over the dispatches that reported them."),
  durationMs: count(
    "Reported duration, over the dispatches that reported it. A " +
      "dispatch's duration is its longest subagent's, since its subagents " +
      "run side by side.",
  ),
  byModel: z.record(z.string(), ModelUsageSchema).describe(
    "Usage per model, keyed by the model name each record gave, or " +
      "`unknown`.",
  ),
  dispatchesWithUsage: count("Dispatches with any usage recorded."),
  dispatchesPartial: count(
    "Of dispatchesWithUsage, those where some subagents have not reported " +
      "yet: their figures are in the totals but are not final.",
  ),
  dispatchesPartialEnded: count(
    "The same count as dispatchesPartialClosed, under its first name, kept " +
      "for queries written against it.",
  ),
  dispatchesPartialClosed: count(
    "Of dispatchesPartial, those that are closed (an outcome is recorded). " +
      "Their missing reports may still come, since a driver records the " +
      "product first and usage when it arrives." + ADDED_5526,
  ),
  subagentsReported: count(
    "Over the partial dispatches: the subagents that have reported.",
  ),
  subagentsExpected: count(
    "Over the partial dispatches: the subagents those dispatches sent.",
  ),
  dispatchesWithoutUsage: count("Dispatches with no usage recorded."),
  withoutUsageByMode: z.record(z.string(), count("Dispatches.")).describe(
    "Dispatches without usage by their stage's work mode. An interactive " +
      "dispatch normally has none: nothing reports the driver's own tokens.",
  ),
  attested: z.literal(true).describe(
    "Always true: usage is reported by whoever did the work, not measured.",
  ),
}).describe(
  "Token usage over a set of dispatches. Stagecraft records tokens only, " +
    "never prices.",
);

export const DispatchOutcomesSchema = z.strictObject({
  succeeded: count("Dispatches closed as succeeded."),
  failed: count("Dispatches closed as failed."),
  interrupted: count(
    "Dispatches closed as interrupted (abandoned, or superseded).",
  ),
  open: count(
    "Dispatches with no outcome yet, in the stage entry the work item is in " +
      "now.",
  ),
  none: count(
    "Dispatches with no outcome in a stage entry the work item has left, " +
      "which never will have one.",
  ),
}).describe("How dispatches ended.");

export const StageVisitSchema = z.strictObject({
  stage: z.string().describe("The stage entered."),
  cycle: z.number().int().positive().describe(
    "Which entry into the stage this is in the era, from 1. A rework " +
      "re-entry is a new visit with the next cycle.",
  ),
  enteredAt: time("When the work item entered the stage."),
  leftAt: time(
    "When it left; null while the stage is current, and for a " +
      "terminal stage.",
  ).nullable(),
  durationMs: ms(
    "Time in the visit; null while it is running, and for a " +
      "terminal stage.",
  ).nullable(),
  leftBy: z.string().describe("The transition taken out, or `reset`.")
    .nullable(),
  terminal: z.boolean().describe("Whether the stage is terminal."),
  usage: UsageSchema.describe(
    "Usage of the dispatches made in this visit (same era, stage and " +
      "cycle). Usage recorded after the work item left, with record_usage, " +
      "is counted here too: a dispatch keeps the visit it was made in." +
      ADDED_5526,
  ),
}).describe("One entry into a stage.");

export const WaitSchema = z.strictObject({
  kind: z.enum(["exit", "dispatch-override"]).describe(
    "`exit`: an exit of the stage held only by a person; " +
      "`dispatch-override`: the stage's next dispatch parked at its " +
      "dispatch cap until a person grants a dispatch override.",
  ),
  stage: z.string().describe("The stage the work item waited in."),
  cycle: z.number().int().positive().describe("The stage's cycle."),
  transition: z.string().describe(
    "The exit waited on; null for a dispatch-override wait.",
  ).nullable(),
  manual: z.boolean().describe("Whether the exit is manual."),
  gateIds: z.array(z.string()).describe(
    "The exit's human-approval gates pending.",
  ),
  from: time("When the wait began."),
  until: time("When it ended; null while still waiting.").nullable(),
  durationMs: ms("The wait's length; null while still waiting.").nullable(),
  endedBy: z.enum([
    "approved",
    "declined",
    "overridden",
    "advanced",
    "reset",
    "cleared",
  ]).describe(
    "`approved` / `declined`: a decision on one of its gates released it; " +
      "`overridden`: a dispatch override released a parked dispatch; " +
      "`advanced`: the work item moved on; `reset`: a reset ended it; " +
      "`cleared`: the exit stopped needing a person for another reason; " +
      "null: still waiting.",
  ).nullable(),
}).describe("A period in which work was held only by a person.");

export const StageTotalsSchema = z.strictObject({
  visits: count("Entries into the stage."),
  reentries: count("Entries after the first."),
  timeMs: count("Time in finished visits."),
  open: z.boolean().describe(
    "Whether a visit is still running (never for a terminal stage).",
  ),
}).describe("One stage's totals.");

export const SummarySchema = z.strictObject({
  stages: z.record(z.string(), StageTotalsSchema).describe(
    "Totals per stage, keyed by stage name.",
  ),
  rework: z.strictObject({
    reentries: count("Entries into a stage after its first, in the era."),
    reviewRounds: z.record(
      z.string(),
      z.strictObject({
        reviews: z.string().describe("The artifact it reviews."),
        rounds: count("Versions recorded of the reviewing artifact."),
      }).describe("One reviewing artifact's rounds."),
    ).describe(
      "Per artifact the factory definition declares with `reviews`, keyed " +
        "by its name.",
    ),
    declines: count("Human-approval declines."),
    rejections: count("Payloads refused by their schema."),
  }).describe("Rework."),
  waits: z.strictObject({
    count: count("Waits, per exit."),
    open: count("Waits still running."),
    timeMs: count(
      "Time covered by finished waits; waits at once count once.",
    ),
  }).describe("Waits on a person."),
  dispatches: z.strictObject({
    count: count("Dispatches."),
    retries: count(
      "Dispatches after the first in a stage entry, not counting " +
        "interrupted ones.",
    ),
  }).describe("Dispatches."),
  dispatchOutcomes: DispatchOutcomesSchema,
  overrides: z.strictObject({
    cycle: count(
      "Cycle overrides granted, for entering a stage or for an exit's own " +
        "limit.",
    ),
    dispatch: count("Dispatch overrides granted."),
  }).describe("Overrides granted."),
  usage: UsageSchema,
}).describe("Counts and times over an era, or over the whole work item.");

export const EraMetricsSchema = z.strictObject({
  era: z.string().describe(
    "The era's id. A reset starts a new era.",
  ),
  startedAt: time("When the era began: the start, or a reset."),
  endedAt: time(
    "When it reached a terminal stage or was reset; null while running.",
  ).nullable(),
  endedBy: z.enum(["terminal", "reset"]).describe(
    "How the era ended; null while running.",
  ).nullable(),
  durationMs: ms("The era's length; null while running.").nullable(),
  visits: z.array(StageVisitSchema).describe(
    "Every stage visit in the era, in order.",
  ),
  waits: z.array(WaitSchema).describe(
    "Every wait in the era: finished ones in the order they ended, then " +
      "those still running in the order they began.",
  ),
  dispatches: z.array(
    z.strictObject({
      stage: z.string().describe("The stage."),
      cycle: z.number().int().positive().describe("The stage's cycle."),
      dispatches: count("Dispatches in the stage entry."),
      retries: count(
        "Those after the first, not counting interrupted ones.",
      ),
      outcomes: DispatchOutcomesSchema,
    }).describe("One stage entry's dispatches."),
  ).describe("Dispatches per stage entry that had any."),
  overrides: z.array(
    z.strictObject({
      kind: z.enum(["cycle", "dispatch"]).describe("The override's kind."),
      stage: z.string().describe("The stage it was granted for."),
      transition: z.string().optional().describe(
        "For a cycle override on an exit with its own maxCycles: the exit " +
          "of the stage. Absent: the grant is for entering the stage.",
      ),
      at: time("When it was granted."),
    }).describe("One override granted."),
  ).describe("Overrides granted in the era, in order."),
  summary: SummarySchema,
}).describe("One era: from the start or a reset until the next.");

export const MetricsSchema = z.strictObject({
  schemaVersion: z.literal(METRICS_SCHEMA_VERSION).describe(
    "The record's schema version. Fields are only added within one " +
      "version; a breaking change bumps it.",
  ),
  key: z.string().describe("The work item's key."),
  externalRefs: z.record(z.string(), z.string()).describe(
    "Tracker ids, as on the work item.",
  ),
  factory: z.string().describe("The factory the work item started in."),
  definition: z.strictObject({
    digest: z.string().describe("The pinned definition's content digest."),
    version: z.number().int().positive().optional().describe(
      "The version of the pinned copy; absent on older work items.",
    ),
  }).describe("The factory definition the work item is pinned to."),
  status: z.enum(["active", "terminal"]).describe("The work item's status."),
  stage: z.string().describe("The current stage."),
  journalVersion: count(
    "The length of the journal these metrics were computed from.",
  ),
  startedAt: time("When the work item started."),
  endedAt: time(
    "When it reached a terminal stage; null while active.",
  ).nullable(),
  durationMs: ms("Start to end; null while active.").nullable(),
  eras: z.array(EraMetricsSchema).describe("Every era, in order."),
  summary: SummarySchema.describe("Every era together."),
}).describe("A work item's metrics record.");

export type ModelUsage = z.infer<typeof ModelUsageSchema>;
export type Usage = z.infer<typeof UsageSchema>;
export type DispatchOutcomes = z.infer<typeof DispatchOutcomesSchema>;
export type StageVisit = z.infer<typeof StageVisitSchema>;
export type Wait = z.infer<typeof WaitSchema>;
export type StageTotals = z.infer<typeof StageTotalsSchema>;
export type Summary = z.infer<typeof SummarySchema>;
export type EraMetrics = z.infer<typeof EraMetricsSchema>;
export type Metrics = z.infer<typeof MetricsSchema>;
