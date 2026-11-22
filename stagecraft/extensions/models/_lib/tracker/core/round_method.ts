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
  cursorName,
  CursorSchema,
  isShippedKind,
  type MethodOutput,
  type ModelDataRecord,
  parseRun,
  recordObject,
  RUN_NAME,
  RUN_SPEC,
  type RunRecord,
  safePart,
  WORK_ITEM_TYPE,
} from "../../engine/tracker.ts";
import { waitingOn } from "./ticket_view.ts";
import type { TrackerIssue } from "./adapter.ts";
import {
  ConformanceInputsSchema,
  conformancePass,
  ConformanceStateSchema,
  type ConformanceTracker,
  freshConformance,
} from "./conformance_round.ts";
import { TrackerError, type TrackerErrorKind } from "./adapter.ts";
import {
  AnswerSchema,
  errorOf,
  failureOf,
  type OperationName,
  OPERATIONS,
  TRACKER_CONTRACT_VERSION,
  TrackerDescriptionSchema,
  TrackerIssueSchema,
} from "./operations.ts";
import {
  answerName,
  type Answers,
  type Described,
  freshState,
  round,
  RoundStateSchema,
  type TrackerStep,
} from "./publish_rounds.ts";
import {
  adoptWith,
  claimWith,
  createWith,
  DESCRIPTION_NAME,
  DESCRIPTION_SPEC,
  fetchWith,
  lastPerName,
  markDuplicateWith,
  publishWith,
  type TrackerContext,
  type TrackerModelOptions,
  type TrackerPort,
} from "./tracker_methods.ts";

// ---------------------------------------------------------------------------
// The round method (swamp-club #3274): one round of publish or
// mark_duplicate as a shipped workflow runs it. It records the answers the
// tracker wrote for the last round's steps, plans the next pass, and keeps
// the state, with the steps for the workflow to make, in a `round` record.
// The workflow then calls the tracker's `operate` for each step, in order,
// and for the read, and calls this again. A tracker model has it for
// itself; the publisher has it for the external tracker it publishes to.
// ---------------------------------------------------------------------------

export const ROUND_SPEC = "round";

/** One operate call for the workflow to make: what, and where it answers. */
const OperateCallSchema = z.object({
  /** The tracker instance whose operate makes it. */
  tracker: z.string(),
  operation: z.string(),
  request: z.record(z.string(), z.unknown()),
  answer: z.string(),
  /** The answer of the call before it, which must have succeeded; "" for
   * the first. */
  prev: z.string(),
});

/**
 * The calls as the workflow iterates them. swamp runs a forEach's
 * iterations in the order of their names, not their place in the list, so
 * the workflow iterates zero-padded ids, whose names sort in list order, and
 * finds each call by its id.
 */
const CallIdsSchema = {
  /** The writes' ids, in order. */
  opIds: z.array(z.string()).default([]),
  /** The read's id, if there is one. */
  readIds: z.array(z.string()).default([]),
  /** Every call, by id. */
  byId: z.record(z.string(), OperateCallSchema).default({}),
};

/** What a claim run came to (claim.ts ClaimOutcome, with its ticket): what
 * @swamp/stagecraft/start-from-ticket's start step reads. */
export const ClaimedTicketSchema = z.object({
  start: z.boolean(),
  key: z.string().optional(),
  factory: z.string().optional(),
  stage: z.string().optional(),
  issue: z.string(),
  display: z.string(),
  title: z.string(),
  /** The ticket's ids, as a work item started from it records them. */
  externalRefs: z.record(z.string(), z.string()),
});

/** A round's record: its state, and the calls for the workflow. */
export const RoundRecordSchema = RoundStateSchema.extend({
  /** The writes to make, in order. */
  ops: z.array(OperateCallSchema),
  /** The ticket to read, at most one. */
  reads: z.array(OperateCallSchema),
  ...CallIdsSchema,
  /** A claim run, once its claim has answered. */
  claim: ClaimedTicketSchema.optional(),
});

/** The calls' ids for the workflow: writes first, then the read. */
export function withCallIds<
  T extends {
    ops: z.infer<typeof OperateCallSchema>[];
    reads: z.infer<typeof OperateCallSchema>[];
  },
>(record: T) {
  const id = (n: number) => String(n).padStart(4, "0");
  const all = [...record.ops, ...record.reads];
  return {
    ...record,
    opIds: record.ops.map((_, n) => id(n)),
    readIds: record.reads.map((_, n) => id(record.ops.length + n)),
    byId: Object.fromEntries(all.map((call, n) => [id(n), call])),
  };
}
export type RoundRecord = z.infer<typeof RoundRecordSchema>;

export const ROUND_KINDS = [
  "publish",
  "pending",
  "mark_duplicate",
  "claim",
  "create",
  "fetch_issue",
  "adopt",
  "conformance",
] as const;

/** An optional text input a workflow passes as "" when it has none. */
const optionalText = (description: string) =>
  z.preprocess(
    (v) => v === "" || v === null ? undefined : v,
    z.string().min(1).optional(),
  ).describe(description);

export const roundArguments = z.object({
  kind: z.enum(ROUND_KINDS).describe(
    "What the run does: publish a work item, list the work items publish " +
      "has events waiting for, mark a duplicate, claim a ticket, create " +
      "one, fetch one, or adopt one for a rebind",
  ),
  run: z.string().min(1).describe(
    "The run's id (a workflow's run.id): a new run starts afresh",
  ),
  workItem: optionalText(
    "publish, adopt: the work item's key; pending: just that work item, " +
      "else every one with events waiting",
  ),
  issue: optionalText(
    "mark_duplicate: the duplicate ticket; claim, fetch_issue, adopt: the " +
      "ticket",
  ),
  primary: optionalText("mark_duplicate: the ticket it duplicates"),
  factory: optionalText("claim: the factory to start a new work item under"),
  dryRun: z.boolean().optional().describe(
    "claim: report the ticket's work item, and write nothing",
  ),
  startsNext: z.boolean().optional().describe(
    "claim, from start-from-ticket: the run starts the reserved key itself, " +
      "so claim says so instead of printing the start command",
  ),
  statusNames: optionalText(
    "conformance: two status names the tracker has, comma-separated; a new " +
      "ticket starts in neither",
  ),
  createType: optionalText("conformance: a type create accepts"),
  missing: optionalText("conformance: a well-formed stable id of no ticket"),
  entryStatus: optionalText(
    "conformance, for a tracker that keeps history: a status name entries " +
      "may carry",
  ),
  entryTypes: optionalText(
    "conformance, for a tracker that keeps history: two ticket types, " +
      "comma-separated; a new ticket is in neither",
  ),
  user: optionalText(
    "conformance, for a tracker that assigns: a user it accepts",
  ),
  title: optionalText("create: the title"),
  body: z.string().optional().describe("create: the body"),
  type: optionalText("create: the type"),
  check: z.boolean().optional().describe(
    "Only check that the run finished, and fail if it did not",
  ),
  sweep: optionalText(
    "publish: the run id of the publish sweep running it, if any. A " +
      "publish that finds the tracker unreachable stops the sweep, and one " +
      "started after that makes no call",
  ),
});
export type RoundArguments = z.infer<typeof roundArguments>;

/** Refuse a run missing an argument its kind needs. */
function checkArguments(args: RoundArguments): void {
  const required: Record<RoundArguments["kind"], (keyof RoundArguments)[]> = {
    publish: ["workItem"],
    pending: [],
    mark_duplicate: ["issue", "primary"],
    claim: ["issue"],
    fetch_issue: ["issue"],
    adopt: ["workItem", "issue"],
    create: ["title", "type"],
    conformance: ["statusNames", "createType", "missing"],
  };
  for (const name of required[args.kind]) needs(args, name);
}

/** An argument a kind needs, or an error naming it. */
function needs<T>(args: RoundArguments, name: keyof RoundArguments): T {
  const value = args[name];
  if (value === undefined) throw new Error(`${args.kind} needs ${name}`);
  return value as T;
}

/** The round record's name: one per run, which a workflow finds by its
 * run.id. */
export function roundName(args: RoundArguments): string {
  return `round-${args.kind}-${args.run.replace(/[^A-Za-z0-9._-]/g, "_")}`;
}

/** The workflow's calls for a state: its steps, then its read. */
function callsOf(
  tracker: string,
  steps: TrackerStep[],
  reading?: RoundRecord["reading"],
) {
  const ops: z.infer<typeof OperateCallSchema>[] = [];
  for (const step of steps) {
    if (step.asked === null) continue;
    ops.push({
      tracker,
      operation: step.asked.operation,
      request: step.asked.request,
      answer: step.answer,
      prev: ops.at(-1)?.answer ?? "",
    });
  }
  const reads = reading === undefined ? [] : [{
    tracker,
    operation: "fetch_issue",
    request: { issue: reading.id },
    answer: reading.answer,
    prev: ops.at(-1)?.answer ?? "",
  }];
  return { ops, reads };
}

/** An instance's definition ids, looked up once per method call. */
const definitionIds = new WeakMap<object, Map<string, string | undefined>>();

/** The definition id of an instance in this repository, if swamp says. */
async function definitionIdOf(
  ctx: TrackerContext,
  instance: string,
): Promise<string | undefined> {
  let known = definitionIds.get(ctx);
  if (known === undefined) {
    known = new Map();
    definitionIds.set(ctx, known);
  }
  if (known.has(instance)) return known.get(instance);
  const found = await ctx.definitionRepository?.findByNameGlobal(instance);
  const definition = found?.definition as
    | { id?: unknown; _id?: unknown }
    | undefined;
  const raw = definition?.id ?? definition?._id;
  const id = typeof raw === "string" && raw !== "" ? raw : undefined;
  known.set(instance, id);
  return id;
}

/** A record of another instance, by name, at its latest version. */
export async function readRecord(
  ctx: TrackerContext,
  instance: string,
  spec: string,
  name: string,
): Promise<Record<string, unknown> | null> {
  if (instance === ctx.definition?.name && ctx.readResource !== undefined) {
    return await ctx.readResource(name);
  }
  // One record, by name, of this repository's instance (its definition id,
  // so another namespace's record of the same name is never read). A query
  // without a version gives the latest. Without the id, every record of the
  // spec is read and the one picked by name.
  const querying = ctx as {
    queryData?(predicate: string): Promise<ModelDataRecord[]>;
  };
  const id = await definitionIdOf(ctx, instance);
  if (querying.queryData !== undefined && id !== undefined) {
    const found = (await querying.queryData(
      `modelId == ${JSON.stringify(id)} && name == ${JSON.stringify(name)}`,
    )).sort((a, b) => b.version - a.version)[0];
    return found === undefined ? null : recordObject(found);
  }
  if (ctx.readModelData === undefined) {
    throw new Error("this method context cannot read another model's data");
  }
  const records: ModelDataRecord[] = await ctx.readModelData(instance, spec);
  const found = records.find((r) => r.name === name);
  return found === undefined ? null : recordObject(found);
}

/** The answers the tracker instance wrote, as a round reads them. */
function answersOf(
  ctx: TrackerContext,
  tracker: { instance: string; name: string },
  run: string,
): Answers {
  const read = async (answer: string) => {
    const raw = await readRecord(ctx, tracker.instance, "answer", answer);
    if (raw === null) return undefined;
    const parsed = AnswerSchema.parse(raw);
    if (parsed.ok) {
      // A result that does not meet the contract is the tracker failing, so
      // the run stops with what is wrong rather than recording it.
      const schema = OPERATIONS[parsed.operation as OperationName]?.result;
      const checked = schema?.safeParse(parsed.result);
      if (checked !== undefined && !checked.success) {
        return {
          error: new TrackerError(
            "upstream",
            tracker.name,
            `its ${parsed.operation} answer does not meet the contract: ` +
              z.prettifyError(checked.error),
          ),
        };
      }
      return { result: parsed.result };
    }
    // A failure counts only for the run that asked: an earlier run's is
    // retried.
    if (parsed.run !== run) return undefined;
    return { error: errorOf(tracker.name, parsed) };
  };
  return {
    step: (step) => read(step.answer),
    read: async (reading) => {
      const answer = await read(reading.answer);
      if (answer === undefined) return undefined;
      if (answer.error !== undefined) return { error: answer.error };
      return {
        issue: TrackerIssueSchema.parse(answer.result) as TrackerIssue,
      };
    },
  };
}

/** What a tracker instance described of itself. */
export async function readDescription(
  ctx: TrackerContext,
  instance: string,
) {
  const raw = await readRecord(
    ctx,
    instance,
    DESCRIPTION_SPEC,
    DESCRIPTION_NAME,
  );
  if (raw === null) {
    throw new Error(
      `tracker '${instance}' has not described itself: run ` +
        `swamp behavior run ${instance} describe`,
    );
  }
  const parsed = TrackerDescriptionSchema.safeParse(raw);
  if (!parsed.success) {
    throw new Error(
      `tracker '${instance}' described itself in a form this stagecraft ` +
        `does not read (${
          z.prettifyError(parsed.error)
        }); run swamp behavior ` +
        `run ${instance} describe again`,
    );
  }
  return parsed.data;
}

/** Where a round's tracker is and what it can do, for one method call. */
export interface RoundTarget {
  options: TrackerModelOptions;
  described: Described;
  /** The instance whose operate makes the steps. */
  tracker: { instance: string; name: string };
  /** What the tracker offers, as the conformance checks see it. */
  conformance: ConformanceTracker;
}

/**
 * One round, as a method: record the answers, plan the next pass, and
 * write the state with the workflow's calls. Fails with the run's error, or,
 * with `check`, when the run has not finished.
 */
export async function runRound(
  args: RoundArguments,
  ctx: TrackerContext,
  targetOf: () => RoundTarget | Promise<RoundTarget>,
): Promise<MethodOutput> {
  if (ctx.writeResource === undefined || ctx.readResource === undefined) {
    throw new Error("this method context has no writeResource/readResource");
  }
  // Every kind's own arguments are checked before anything is read.
  checkArguments(args);
  try {
    const target = await targetOf();
    return args.kind === "conformance"
      ? await runConformance(args, ctx, target)
      : args.kind === "pending"
      ? await runPending(args, ctx, target)
      : await runDeliveryRound(args, ctx, target);
  } catch (error) {
    // A round that fails stops its run: the record keeps no calls, so the
    // workflow's later jobs make none (nothing is retried within a run),
    // and the check reports why.
    if (args.check !== true && args.kind !== "pending") {
      await writeStopped(ctx, args, error);
    }
    throw error;
  }
}

/** The record of a run a round could not plan: stopped, with no calls. */
export async function writeStopped(
  ctx: TrackerContext,
  args: RoundArguments,
  error: unknown,
): Promise<void> {
  const message = error instanceof Error ? error.message : String(error);
  const name = roundName(args);
  try {
    const raw = await ctx.readResource?.(name) ?? null;
    if (args.kind === "conformance") {
      const stored = raw === null
        ? null
        : ConformanceRecordSchema.safeParse(raw).data;
      await ctx.writeResource?.(ROUND_SPEC, name, {
        calls: stored?.calls ?? [],
        done: true,
        passed: false,
        failure: message,
        ...withCallIds({ ops: [], reads: [] }),
      });
      return;
    }
    const stored = raw === null
      ? undefined
      : RoundStateSchema.safeParse(raw).data;
    const { reading: _reading, ...base } = stored ?? freshState(args.run);
    await ctx.writeResource?.(ROUND_SPEC, name, {
      ...base,
      steps: [],
      done: false,
      error: message,
      ...withCallIds({ ops: [], reads: [] }),
    });
  } catch {
    // The error being thrown says more than a failed write of it would.
  }
}

/** One round of a delivery run (publish, mark_duplicate, claim, ...). */
async function runDeliveryRound(
  args: RoundArguments,
  ctx: TrackerContext,
  target: RoundTarget,
): Promise<MethodOutput> {
  if (ctx.writeResource === undefined || ctx.readResource === undefined) {
    throw new Error("this method context has no writeResource/readResource");
  }
  const name = roundName(args);
  const raw = await ctx.readResource(name);
  const stored = raw === null ? null : RoundRecordSchema.parse(raw);
  if (args.check === true) {
    if (stored?.done === true) return { dataHandles: [] };
    throw new Error(
      stored?.error ??
        `${args.kind} did not finish in this run's rounds; run it again, ` +
          "and it carries on from what was delivered",
    );
  }
  if (stored !== null && stored.error !== undefined) {
    // The run stopped: nothing more is asked, and the check reports why.
    return { dataHandles: [] };
  }
  if (stored === null && args.kind === "publish" && args.sweep !== undefined) {
    // The sweep stopped before this work item's turn (the workflow's guard
    // skips it; this is for a run that starts anyway): ask nothing.
    const sweep = await readSweep(ctx, args.sweep);
    if (sweep !== null && (sweep.stopped ?? "") !== "") {
      const handle = await ctx.writeResource(ROUND_SPEC, name, {
        ...freshState(args.run),
        error: `skipped: the sweep stopped after ` +
          `${sweep.stoppedAfter ?? "an earlier work item"}, because ` +
          stopCause(target.tracker.instance, sweep.stoppedBy).cause,
        ...withCallIds({ ops: [], reads: [] }),
      });
      return { dataHandles: [handle] };
    }
  }
  const prior = stored === null
    ? freshState(args.run)
    : RoundStateSchema.parse(stored);
  const now = target.options.now ?? (() => new Date());
  const { options } = target;
  // A claim's answer, for the record; a round that only asks for a read
  // has none yet.
  let claimed: z.infer<typeof ClaimedTicketSchema> | undefined;
  const body = (port: TrackerPort): Promise<MethodOutput> => {
    switch (args.kind) {
      case "publish":
        return publishWith(
          ctx,
          { workItem: needs(args, "workItem") },
          port,
          options,
          now,
        );
      case "mark_duplicate":
        return markDuplicateWith(
          ctx,
          { issue: needs(args, "issue"), primary: needs(args, "primary") },
          port,
          options,
        );
      case "claim":
        return claimWith(
          ctx,
          {
            issue: needs(args, "issue"),
            ...(args.factory === undefined ? {} : { factory: args.factory }),
            ...(args.dryRun === undefined ? {} : { dryRun: args.dryRun }),
            ...(args.startsNext === true ? { startsNext: true } : {}),
          },
          port,
          options,
          now,
          (outcome) => {
            claimed = outcome;
          },
        );
      case "fetch_issue":
        return fetchWith(
          ctx,
          { issue: needs(args, "issue") },
          port,
          options,
          now,
        );
      case "create":
        return createWith(
          ctx,
          {
            title: needs(args, "title"),
            body: args.body ?? "",
            type: needs(args, "type"),
          },
          port,
          options,
          now,
        );
      case "adopt":
        return adoptWith(
          ctx,
          { workItem: needs(args, "workItem"), issue: needs(args, "issue") },
          port,
          options,
          now,
        );
      case "conformance":
        throw new Error("conformance runs apart from the delivery rounds");
      case "pending":
        throw new Error("pending runs apart from the delivery rounds");
    }
  };
  const result = await round(
    ctx,
    target.options,
    target.described,
    body,
    prior,
    answersOf(ctx, target.tracker, args.run),
  );
  const record: RoundRecord = withCallIds({
    ...result.state,
    ...callsOf(
      target.tracker.instance,
      result.state.steps,
      result.state.reading,
    ),
    // Kept from an earlier round of the run once the claim has answered.
    ...(claimed !== undefined && result.state.done
      ? { claim: claimed }
      : stored?.claim !== undefined
      ? { claim: stored.claim }
      : {}),
  });
  const handle = await ctx.writeResource(ROUND_SPEC, name, record);
  if (result.state.error !== undefined) {
    ctx.logger.info("{warning}", {
      warning: `${args.kind} stopped: ${result.state.error}`,
    });
    const stopped = args.kind === "publish" && args.sweep !== undefined &&
        result.error instanceof TrackerError &&
        stopsSweep(result.error.kind)
      ? await stopSweep(
        ctx,
        args.sweep,
        needs(args, "workItem"),
        result.error.kind,
        // "" reads as not stopped, so a failure with no message still names
        // its kind.
        result.state.error || `a ${result.error.kind} failure`,
      )
      : [];
    return {
      dataHandles: lastPerName([...result.handles, handle, ...stopped]),
    };
  }
  ctx.logger.info("{summary}", {
    summary: record.done
      ? `${args.kind} is done`
      : `${record.ops.length} write(s) and ${record.reads.length} read(s) ` +
        `for ${target.tracker.instance}`,
  });
  return { dataHandles: lastPerName([...result.handles, handle]) };
}

// ---------------------------------------------------------------------------
// pending (swamp-club #4916): the work items publish has events waiting for
// on this instance, for the publish workflow to deliver one by one. With a
// workItem it is just that one, refused as publish refuses it (another
// tracker's work item, or one with no ticket here), so the run says why
// rather than delivering nothing. With check, it fails naming each listed
// work item that still has events waiting: its publish failed or did not
// finish. It makes no tracker call.
// ---------------------------------------------------------------------------

/** The pending record: the work items to publish, in key order. */
export const PendingRecordSchema = z.object({
  pending: z.literal(true),
  keys: z.array(z.string()),
  done: z.literal(true),
  /** Why the sweep stopped: "" until a work item's publish finds the
   * tracker unreachable (swamp-club #4983). The publish workflow skips the
   * rest once it is set. Optional: records before #4983 have none. */
  stopped: z.string().optional(),
  /** The work item whose publish stopped the sweep. */
  stoppedAfter: z.string().optional(),
  /** The failure kind that stopped it, so the skip and the check name the
   * actual cause. */
  stoppedBy: z.enum(["upstream", "auth", "rate_limited"]).optional(),
});

type SweepStoppingKind = NonNullable<
  z.infer<typeof PendingRecordSchema>["stoppedBy"]
>;

/** What a stopped sweep says about the tracker, and when to run it again. */
function stopCause(
  instance: string,
  kind: SweepStoppingKind | undefined,
): { cause: string; again: string } {
  switch (kind) {
    case "auth":
      return {
        cause: `tracker '${instance}' refused its credentials`,
        again: "once its credentials are fixed",
      };
    case "rate_limited":
      return {
        cause: `tracker '${instance}' is rate limiting requests`,
        again: "once its rate limit resets",
      };
    default:
      return {
        cause: `tracker '${instance}' did not answer`,
        again: "once it answers",
      };
  }
}

/**
 * The failure kinds that say the tracker itself is not answering, or will
 * not answer this caller, rather than that one ticket or request is wrong.
 * A publish sweep stops on the first (swamp-club #4983): every later work
 * item would wait out the same timeout. not_found and invalid are about one
 * ticket, so the sweep goes on.
 */
export const SWEEP_STOPPING_KINDS: readonly SweepStoppingKind[] = [
  "upstream",
  "auth",
  "rate_limited",
];

function stopsSweep(kind: TrackerErrorKind): kind is SweepStoppingKind {
  return (SWEEP_STOPPING_KINDS as readonly string[]).includes(kind);
}

/** The pending record of the sweep with this run id. */
function sweepRecordName(sweep: string): string {
  return roundName({ kind: "pending", run: sweep } as RoundArguments);
}

/** The sweep's pending record, or null when it has none. */
async function readSweep(
  ctx: TrackerContext,
  sweep: string,
): Promise<z.infer<typeof PendingRecordSchema> | null> {
  const raw = await ctx.readResource?.(sweepRecordName(sweep)) ?? null;
  if (raw === null) return null;
  const parsed = PendingRecordSchema.safeParse(raw);
  return parsed.success ? parsed.data : null;
}

/** Record that the sweep stopped, once: the first reason is kept. */
async function stopSweep(
  ctx: TrackerContext,
  sweep: string,
  workItem: string,
  kind: SweepStoppingKind,
  reason: string,
): Promise<unknown[]> {
  const stored = await readSweep(ctx, sweep);
  if (stored === null || (stored.stopped ?? "") !== "") return [];
  const handle = await ctx.writeResource?.(
    ROUND_SPEC,
    sweepRecordName(sweep),
    { ...stored, stopped: reason, stoppedAfter: workItem, stoppedBy: kind },
  );
  return handle === undefined ? [] : [handle];
}

/** A work item's latest run record, or null when it has none. */
async function readRunOf(
  ctx: TrackerContext,
  key: string,
): Promise<RunRecord | null> {
  if (ctx.readModelData === undefined) {
    throw new Error("this method context cannot read another model's data");
  }
  // Only a run whose own key is this work item counts (see claim.ts).
  const records = (await ctx.readModelData(key, RUN_SPEC)).filter((r) =>
    r.name === RUN_NAME && recordObject(r)?.key === key
  ).sort((a, b) => b.version - a.version);
  if (records.length === 0) return null;
  const parsed = parseRun(recordObject(records[0]));
  if (!parsed.ok) {
    throw new Error(
      `work item '${key}' has an unreadable run record:\n${
        parsed.errors.join("\n")
      }`,
    );
  }
  return parsed.value;
}

/** Whether the work item reports to this instance, or once did. */
function boundHere(run: RunRecord, self: string): boolean {
  return run.tracker.instance === self ||
    run.journal.some((e) =>
      e.type === "rebound" && e.from.tracker.instance === self
    );
}

/** This instance's cursor for a work item, or null. */
async function cursorOf(ctx: TrackerContext, key: string) {
  const raw = await ctx.readResource?.(cursorName(key)) ?? null;
  return raw === null ? null : CursorSchema.parse(raw);
}

/** Every work item bound to this instance (or once), latest runs only. */
async function runsHere(
  ctx: TrackerContext,
  self: string,
): Promise<RunRecord[]> {
  const querying = ctx as {
    queryData?(predicate: string): Promise<ModelDataRecord[]>;
  };
  if (querying.queryData === undefined) {
    throw new Error(
      "this method context cannot query data, so publish needs a workItem",
    );
  }
  const byKey = new Map<string, RunRecord>();
  for (
    const record of await querying.queryData(
      `modelType == "${WORK_ITEM_TYPE}" && name == "${RUN_NAME}"`,
    )
  ) {
    const parsed = parseRun(recordObject(record));
    // A run that does not parse is publish's to report, given its key.
    if (!parsed.ok) continue;
    const run = parsed.value;
    if (!boundHere(run, self)) continue;
    // The journal only grows, so the longest is the latest.
    const held = byKey.get(run.key);
    if (held === undefined || run.journal.length > held.journal.length) {
      byKey.set(run.key, run);
    }
  }
  return [...byKey.values()].sort((a, b) =>
    a.key < b.key ? -1 : a.key > b.key ? 1 : 0
  );
}

async function runPending(
  args: RoundArguments,
  ctx: TrackerContext,
  target: RoundTarget,
): Promise<MethodOutput> {
  if (ctx.writeResource === undefined || ctx.readResource === undefined) {
    throw new Error("this method context has no writeResource/readResource");
  }
  const self = ctx.definition?.name;
  if (self === undefined) {
    throw new Error("this method context does not name its instance");
  }
  const tracker = target.options.tracker;
  const name = roundName(args);
  if (args.check === true) {
    const raw = await ctx.readResource(name);
    const stored = raw === null ? null : PendingRecordSchema.parse(raw);
    if (stored === null) throw new Error("pending did not run in this run");
    const behind: string[] = [];
    for (const key of stored.keys) {
      const run = await readRunOf(ctx, key);
      if (run === null) continue;
      if (waitingOn(run, tracker, self, await cursorOf(ctx, key))) {
        behind.push(key);
      }
    }
    if (behind.length > 0 && (stored.stopped ?? "") !== "") {
      const { cause, again } = stopCause(self, stored.stoppedBy);
      throw new Error(
        `${cause} (${stored.stopped}), so the ` +
          `sweep stopped after ${stored.stoppedAfter ?? "one work item"}. ` +
          `Not delivered: ${behind.join(", ")}. Run publish again ${again}; ` +
          "it carries on from what was delivered",
      );
    }
    if (behind.length > 0) {
      throw new Error(
        `not delivered to tracker '${self}': ${behind.join(", ")}. Each ` +
          "work item's publish-work-item run above says why; fix it and " +
          "run publish again, which carries on from what was delivered",
      );
    }
    return { dataHandles: [] };
  }
  let keys: string[];
  if (args.workItem !== undefined) {
    const key = safePart("workItem", args.workItem);
    const run = await readRunOf(ctx, key);
    if (run === null) {
      throw new Error(`no work item '${key}': it has no run record`);
    }
    if (!boundHere(run, self)) {
      throw new Error(
        `work item '${key}' reports to tracker '${run.tracker.instance}', ` +
          `not '${self}': publish it there`,
      );
    }
    if (!waitingOn(run, tracker, self, null)) {
      throw new Error(
        `work item '${key}' has no externalRefs.${tracker}; start it with ` +
          "the ticket's stable id to publish it",
      );
    }
    keys = [key];
  } else {
    keys = [];
    for (const run of await runsHere(ctx, self)) {
      if (waitingOn(run, tracker, self, await cursorOf(ctx, run.key))) {
        keys.push(run.key);
      }
    }
  }
  const handle = await ctx.writeResource(ROUND_SPEC, name, {
    pending: true,
    keys,
    done: true,
    stopped: "",
  });
  ctx.logger.info("{summary}", {
    summary: keys.length === 0
      ? `no work item has events waiting for tracker '${self}'`
      : `${keys.length} work item(s) to publish to tracker '${self}': ` +
        keys.join(", "),
  });
  return { dataHandles: [handle] };
}

/**
 * A round's target when the tracker is another instance (a tracker written
 * as a separate extension): what it described of itself, its operate for
 * the steps, and the publishing instance's own statuses.
 */
export async function externalTarget(
  ctx: TrackerContext,
  instance: string,
  statuses: (globalArgs: Record<string, unknown>) => Record<string, string>,
  now?: () => Date,
): Promise<RoundTarget> {
  const description = await readDescription(ctx, instance);
  if (isShippedKind(description.tracker)) {
    throw new Error(
      `tracker '${instance}' calls itself '${description.tracker}', a name ` +
        "only the tracker stagecraft ships may have",
    );
  }
  if (description.contract !== TRACKER_CONTRACT_VERSION) {
    throw new Error(
      `tracker '${instance}' implements tracker contract ` +
        `${description.contract}, and this stagecraft speaks ` +
        `${TRACKER_CONTRACT_VERSION}`,
    );
  }
  const { assignee } = description;
  return {
    options: {
      tracker: description.tracker,
      adapter: () => {
        throw new Error(
          `tracker '${instance}' is reached only through its operate method`,
        );
      },
      statuses,
      ...(assignee === undefined
        ? {}
        : { assignee: () => Promise.resolve(assignee) }),
      ...(now === undefined ? {} : { now }),
    },
    described: {
      capabilities: {
        history: description.capabilities.history,
        assign: description.capabilities.assign && assignee !== undefined,
        pullRequests: description.capabilities.pullRequests,
      },
      closesDuplicates: description.closesDuplicates,
      origin: description.origin,
    },
    tracker: { instance, name: description.tracker },
    conformance: {
      tracker: description.tracker,
      origin: description.origin,
      capabilities: description.capabilities,
      closesDuplicates: description.closesDuplicates,
    },
  };
}

/** A conformance run's record: its state, and the call for the workflow. */
export const ConformanceRecordSchema = ConformanceStateSchema.extend({
  ops: z.array(OperateCallSchema),
  reads: z.array(OperateCallSchema),
  ...CallIdsSchema,
});

/** A comma-separated pair. */
function pair(
  args: RoundArguments,
  name: "statusNames" | "entryTypes",
) {
  const value = args[name];
  if (value === undefined) return undefined;
  const parts = value.split(",").map((p) => p.trim());
  if (parts.length !== 2 || parts.some((p) => p === "")) {
    throw new Error(`${name} must be two names, comma-separated`);
  }
  return parts as [string, string];
}

/** A conformance call's answer record: the run's, numbered by call. */
function conformanceAnswer(run: string, n: number): string {
  return answerName(run, n, null).replace(/-(\d+)$/, "-c$1");
}

/**
 * A conformance round: record the last call's answer, run the contract's
 * checks as far as the answers go, and write the next call for the
 * workflow. With `check`, fail unless every check held.
 */
async function runConformance(
  args: RoundArguments,
  ctx: TrackerContext,
  target: RoundTarget,
): Promise<MethodOutput> {
  if (ctx.writeResource === undefined || ctx.readResource === undefined) {
    throw new Error("this method context has no writeResource/readResource");
  }
  const name = roundName(args);
  const raw = await ctx.readResource(name);
  const stored = raw === null ? null : ConformanceRecordSchema.parse(raw);
  if (args.check === true) {
    if (stored?.passed === true) return { dataHandles: [] };
    throw new Error(
      stored?.failure !== undefined
        ? `the tracker does not meet the contract: ${stored.failure}`
        : "conformance did not finish in this run's rounds",
    );
  }
  const inputs = ConformanceInputsSchema.parse({
    statusNames: pair(args, "statusNames"),
    createType: args.createType,
    missing: args.missing,
    ...(args.entryStatus === undefined
      ? {}
      : { entryStatus: args.entryStatus }),
    ...(args.entryTypes === undefined
      ? {}
      : { types: pair(args, "entryTypes") }),
    ...(args.user === undefined ? {} : { user: args.user }),
  });
  const prior = stored === null
    ? freshConformance()
    : ConformanceStateSchema.parse(stored);
  const last = prior.calls.length - 1;
  const answer = last < 0 || prior.calls[last].answer !== undefined
    ? undefined
    : await answersOf(ctx, target.tracker, args.run).step(
      { answer: conformanceAnswer(args.run, last) } as TrackerStep,
    );
  const pass = await conformancePass(
    target.conformance,
    inputs,
    prior,
    answer,
    (failure) =>
      errorOf(target.tracker.name, {
        ok: false,
        kind: failure.kind as TrackerErrorKind,
        ...(failure.reason === "unreachable"
          ? { reason: "unreachable" as const }
          : {}),
        detail: failure.detail,
      }),
    (error) => {
      const { ok: _ok, ...failure } = failureOf(
        error instanceof TrackerError ? error : new TrackerError(
          "upstream",
          target.tracker.name,
          error instanceof Error ? error.message : String(error),
        ),
      );
      return failure;
    },
  );
  const n = pass.state.calls.length - 1;
  const record = withCallIds({
    ...pass.state,
    ops: pass.next === undefined ? [] : [{
      tracker: target.tracker.instance,
      operation: pass.next.operation,
      request: pass.next.request,
      answer: conformanceAnswer(args.run, n),
      prev: "",
    }],
    reads: [] as z.infer<typeof OperateCallSchema>[],
  });
  const handle = await ctx.writeResource(ROUND_SPEC, name, record);
  ctx.logger.info("{summary}", {
    summary: !pass.state.done
      ? `conformance call ${n + 1}: ${pass.next?.operation}`
      : pass.state.passed
      ? `the tracker meets the contract (${pass.state.calls.length} calls)`
      : `the tracker does not meet the contract: ${pass.state.failure}`,
  });
  return { dataHandles: [handle] };
}

/** The round record's resource spec, for a model that has the method. */
export const roundResource = {
  [ROUND_SPEC]: {
    description:
      "Each run's rounds (publish, pending, mark_duplicate, claim, create, fetch_issue, conformance): the state, and the operate calls for the workflow to make",
    schema: z.union([
      PendingRecordSchema,
      RoundRecordSchema,
      ConformanceRecordSchema,
    ]),
    lifetime: "infinite" as const,
    // One record per run, read only while the run goes on.
    garbageCollection: "7d",
  },
};
