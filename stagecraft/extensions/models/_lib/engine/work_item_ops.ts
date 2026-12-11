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
import { canonicalJson, digestOf, jsonSafe } from "./canonical.ts";
import { buildCelContext } from "./cel_context.ts";
import {
  buildDispatch,
  buildSubagentPrompts,
  checkInjectedVersions,
  type DispatchPacket,
  type SubagentPrompt,
  subagentPromptBlock,
} from "./dispatch.ts";
import {
  cycleLimitLine,
  failureLine,
  type GateNeed,
  makeGateEvaluator,
  type TransitionReadiness,
} from "./gates.ts";
import { runScenario, SavedScenariosSchema } from "./scenario.ts";
import {
  CURSOR_SPEC,
  cursorName,
  CursorSchema,
  DESCRIPTION_NAME,
  DESCRIPTION_SPEC,
  DescriptionHeadSchema,
  isShippedKind,
  PUBLISHER_TYPE,
  TRACKER_CONTRACT_VERSION,
  TRACKER_TYPES,
  type TrackerBinding,
} from "./tracker_binding.ts";
import { isAbsolute } from "jsr:@std/path@1.1.4";
import {
  analyzeDefinition,
  DEFAULT_MAX_STATES,
  formatFinding,
} from "./graph.ts";
import {
  type Actor,
  actorFrom,
  type DispatchOutcomeValue,
  type ProductKind,
} from "./journal.ts";
import {
  type FactoryDefinition,
  findStage,
  formatIssues,
  parseDefinition,
  trackerKindOf,
  transitionsFrom,
} from "./definition_schema.ts";
import {
  DEFINITION_CHAIN,
  readDefinition,
  type UpgradeChain,
  UpgradeError,
  upgradeFactoryArguments,
} from "./definition_upgrade.ts";
import {
  advance,
  checkExpected,
  checkExpectedId,
  type Env,
  type Expected,
  expectedOf,
  grantOverride,
  heldRefusal,
  hold,
  lastOnEnter,
  onEnterDue,
  onEnterKey,
  openDispatches,
  type OpResult,
  parkAtDispatchCap,
  rebind,
  recordApproval,
  recordDispatch,
  recordOnEnter,
  recordOutcome,
  recordUsage,
  release,
  repin,
  reset,
  retarget,
  wouldRefuseAtCap,
} from "./run_ops.ts";
import { computeMetrics } from "./metrics.ts";
import { buildSummary } from "./summary.ts";
import {
  currentProductProblems,
  previewLines,
  repinPreview,
} from "./repin_preview.ts";
import { currentCycle, type RunRecord } from "./run_record.ts";
import {
  coverageText,
  dispatchUsage,
  type UsageReport,
  usageReportsFrom,
} from "./dispatch_usage.ts";
import {
  expectationProps,
  onEnterStatusLine,
  openDispatchCloseLine,
  type Pinned,
  type RunStatus,
  runStatus,
} from "./status_view.ts";
import { stageRead, stageText } from "./stage_view.ts";
import {
  committingStore,
  contextStore,
  loadRun,
  ON_ENTER_CALL_SPEC,
  type ProductUsage,
  recordProduct,
  type ResourceContext,
  RUN_NAME,
  RUN_SPEC,
  type RunStore,
  startRun,
  update,
  writeCheckpoint,
} from "./run_store.ts";
import { SWAMP_NAME_MAX_LENGTH } from "./swamp_names.ts";
import { noWorkItemRefusal } from "./not_found.ts";
import { claimIn, type KeyClaim, startRefs } from "./start_claim.ts";
import {
  buildOnEnter,
  onEnterLine,
  type OnEnterRun,
  type OnEnterRunner,
  type OnEnterStagecraftInput,
} from "./on_enter_action.ts";
import {
  publishLines,
  type PublishOutcome,
  type PublishRunner,
  repoKindOf,
  type RunModel,
} from "./publish_after_write.ts";

import {
  type IncludeContext,
  type IncludeOptions,
  type IncludeOrigin,
  latestSnapshot,
  readIncludes,
} from "./factory_includes.ts";
import { type IncludeSource, namingFiles, stubIncludes } from "./includes.ts";
import { readIncludeTexts } from "./include_files.ts";

export type { Pinned } from "./status_view.ts";

// ---------------------------------------------------------------------------
// The methods of the model types, written against a narrow view of
// swamp's method context so they can be tested with a fake one.
//
// Output: methods return swamp data handles; what a person or agent reads
// (the status, a dispatch packet, a refusal) goes through the logger, as in
// @swamp/issue-lifecycle. A refusal throws with its reason after writing
// nothing. A rejected payload is committed to the run as retry feedback and
// then thrown: no method declares rollbackOnFailure, so the feedback
// survives and the caller still gets a non-zero exit.
// ---------------------------------------------------------------------------

export const FACTORY_TYPE = "@swamp/stagecraft/factory";
export const WORK_ITEM_TYPE = "@swamp/stagecraft/work-item";

/** The resource spec and fixed name of a work item's pinned factory definition.
 */
export const DEFINITION_SPEC = "definition";
export const DEFINITION_NAME = "definition";

/** The resource spec and fixed name of a work item's derived metrics. */
export const METRICS_SPEC = "metrics";
export const METRICS_NAME = "metrics";

export interface Logger {
  info(message: string, props?: Record<string, unknown>): void;
}

/** The part of swamp's definition repository the methods use. */
export interface DefinitionLookup {
  findByNameGlobal(
    name: string,
  ): Promise<{ definition: unknown; type: unknown } | null>;
}

/** The part of swamp's method context the methods use. */
export interface MethodContextLike extends ResourceContext {
  definition?: { name: string };
  tagOverrides?: Record<string, string>;
  logger: Logger;
  definitionRepository?: DefinitionLookup;
}

/**
 * A data record as swamp's readModelData (and queryData) returns it: the
 * parts stagecraft reads. swamp gives a JSON resource's data as both
 * `attributes` and `content`; claim reads the one, publish the other.
 */
export interface ModelDataRecord {
  /** The instance the record belongs to; queryData gives it. */
  modelName?: string;
  /** Its definition's id and type; queryData gives them. */
  modelId?: string;
  modelType?: string;
  name?: string;
  version: number;
  isLatest?: boolean;
  attributes?: Record<string, unknown>;
  content?: unknown;
}

/**
 * A record's data as an object: its content, or its attributes. swamp
 * parses JSON content for readModelData and queryData, but a query result
 * may carry it as the JSON text instead, so that is parsed here; anything
 * else is no object.
 */
export function recordObject(record: unknown): Record<string, unknown> | null {
  const r = record !== null && typeof record === "object"
    ? record as { content?: unknown; attributes?: unknown }
    : {};
  let content = r.content ?? r.attributes;
  if (typeof content === "string") {
    try {
      content = JSON.parse(content);
    } catch {
      return null;
    }
  }
  return content !== null && typeof content === "object" &&
      !Array.isArray(content)
    ? content as Record<string, unknown>
    : null;
}

/** A method context that can also read another model's data. */
export interface DataReadingContext extends MethodContextLike {
  readModelData?(
    modelName: string,
    specName?: string,
  ): Promise<ModelDataRecord[]>;
}

export interface MethodOutput {
  dataHandles: unknown[];
}

// --- inputs (CLI inputs arrive as strings) --------------------------------------

export const ExpectedInputs = {
  expectedStage: z.string().min(1).describe(
    "The stage status reported; a write is refused if the item has moved",
  ),
  expectedCycle: z.coerce.number().int().positive().describe(
    "The cycle status reported",
  ),
  expectedEra: z.string().min(1).describe("The era status reported"),
};

export const ActorInputs = {
  onBehalfOf: z.string().min(1).optional().describe(
    "Who the caller acts for; recorded beside the platform principal, unverified",
  ),
};

/** How much a write prints: its short status (the default), or the full
 * status block that status prints, and a dispatch's whole packet. */
export const OUTPUT_DETAILS = ["short", "full"] as const;
export type OutputDetail = typeof OUTPUT_DETAILS[number];

export const OutputInputs = {
  detail: z.enum(OUTPUT_DETAILS).optional().describe(
    "short (default): the status a driver acts on; full: every exit's " +
      "reasons, as status prints them, and a dispatch's whole packet",
  ),
};

/** A payload as an object (from --input-file) or a JSON string (--input). */
export const PayloadInput = z.union([
  z.record(z.string(), z.unknown()),
  z.string(),
]).describe("The payload: an object, or a JSON object as a string");

function jsonObjectFrom(what: string, input: string): Record<string, unknown> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(input);
  } catch (error) {
    throw new Error(
      `${what} is not valid JSON: ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
  }
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error(`${what} must be a JSON object`);
  }
  return parsed as Record<string, unknown>;
}

function payloadFrom(input: Record<string, unknown> | string) {
  if (typeof input !== "string") return input;
  return jsonObjectFrom("payload", input);
}

/**
 * Tracker ids as an object (from --input-file) or a JSON string (--input),
 * which swamp passes through as a string rather than a record (#2640).
 */
export const ExternalRefsInput = z.union([
  z.record(z.string(), z.string()),
  z.string(),
]).describe(
  "Tracker ids, e.g. a Linear issue UUID: an object, or a JSON object as a string",
);

/**
 * A string-to-string map from either form; every value must be a string.
 * `what` names the input in errors.
 */
export function stringMapFrom(
  what: string,
  input: Record<string, string> | string | undefined,
): Record<string, string> {
  if (input === undefined) return {};
  if (typeof input !== "string") return input;
  const parsed = jsonObjectFrom(what, input);
  const bad = Object.entries(parsed).filter(([, v]) => typeof v !== "string");
  if (bad.length > 0) {
    throw new Error(
      `${what} values must be strings; not: ${bad.map(([k]) => k).join(", ")}`,
    );
  }
  return parsed as Record<string, string>;
}

/** The tracker ids from either form of ExternalRefsInput. */
export function externalRefsFrom(
  input: Record<string, string> | string | undefined,
): Record<string, string> {
  return stringMapFrom("externalRefs", input);
}

function expectedFrom(args: {
  expectedStage: string;
  expectedCycle: number;
  expectedEra: string;
}): Expected {
  return {
    stage: args.expectedStage,
    cycle: args.expectedCycle,
    era: args.expectedEra,
  };
}

function actorOf(ctx: MethodContextLike, onBehalfOf?: string): Actor {
  return actorFrom(ctx, onBehalfOf);
}

/**
 * The line a person's decision written with no onBehalfOf adds to its
 * output: the write stands, but the journal and the summary name only the
 * platform caller for it. Empty when a person is named.
 */
function noPersonLine(
  ctx: MethodContextLike,
  onBehalfOf: string | undefined,
  what: string,
): string {
  if (actorOf(ctx, onBehalfOf).asserted !== undefined) return "";
  const principal = actorOf(ctx).principal;
  return `\nno onBehalfOf: the journal names only ${
    principal ?? "no caller"
  } for this ${what}. On a person's word, pass onBehalfOf=<their swamp ` +
    "username>";
}

// --- the factory ----------------------------------------------------------------

/** A model type as swamp passes it (a string, or raw and normalized). */
export function typeNameOf(type: unknown): string {
  if (typeof type === "string") return type.toLowerCase();
  if (type !== null && typeof type === "object") {
    const t = type as { normalized?: unknown; raw?: unknown };
    if (typeof t.normalized === "string") return t.normalized;
    if (typeof t.raw === "string") return t.raw.toLowerCase();
  }
  return String(type);
}

/**
 * A factory's raw, unevaluated globalArguments, from its model definition as
 * the definition repository returns it: a Definition whose globalArguments
 * getter gives a copy, or, on a remote worker, a plain object with
 * _globalArguments. An empty object when there are none.
 */
export function factoryArguments(definition: unknown): Record<string, unknown> {
  const d = definition as {
    globalArguments?: unknown;
    _globalArguments?: unknown;
  };
  const args = d.globalArguments ?? d._globalArguments;
  return args !== null && typeof args === "object" && !Array.isArray(args)
    ? args as Record<string, unknown>
    : {};
}

/** One of a factory's raw globalArguments, as a string. */
function factoryArgument(definition: unknown, key: string): string | undefined {
  const value = factoryArguments(definition)[key];
  return typeof value === "string" ? value : undefined;
}

/** A factory's model definition, through the definition repository. */
async function findFactoryModel(
  ctx: MethodContextLike,
  name: string,
): Promise<{ definition: unknown }> {
  if (ctx.definitionRepository === undefined) {
    throw new Error("this method context cannot read model definitions");
  }
  const found = await ctx.definitionRepository.findByNameGlobal(name);
  if (found === null) throw new Error(`no factory named '${name}'`);
  const type = typeNameOf(found.type);
  if (type !== FACTORY_TYPE) {
    throw new Error(
      `'${name}' is a ${type}, not a factory (${FACTORY_TYPE})`,
    );
  }
  return found;
}

/**
 * The tracker a factory is bound to: the instance its tracker argument names,
 * checked to have the model type its definition's tracker kind needs. A kind
 * stagecraft ships needs that tracker's own model type. Any other kind is a
 * tracker written as a separate extension: the instance must be a publisher,
 * and the tracker it publishes to must have described itself under that
 * name and this contract version (read as data; the engine calls no
 * tracker). Throws when any of that does not hold. validate reports it and
 * start pins it.
 */
export async function resolveTrackerBinding(
  ctx: MethodContextLike,
  factory: string,
  definition: FactoryDefinition,
): Promise<TrackerBinding> {
  const kind = trackerKindOf(definition);
  const expected = isShippedKind(kind) ? TRACKER_TYPES[kind] : PUBLISHER_TYPE;
  const found = await findFactoryModel(ctx, factory);
  const instance = factoryArgument(found.definition, "tracker");
  if (instance === undefined) {
    throw new Error(
      `factory '${factory}' names no tracker: create a ${expected} instance ` +
        `and set the factory's tracker argument to its name, e.g. ` +
        `--global-arg tracker=<instance>`,
    );
  }
  const tracker = await ctx.definitionRepository?.findByNameGlobal(instance);
  if (tracker === null || tracker === undefined) {
    throw new Error(
      `factory '${factory}' names tracker '${instance}', but no model is ` +
        `named '${instance}': create it with swamp behavior create ${expected} ` +
        `${instance}`,
    );
  }
  const type = typeNameOf(tracker.type);
  if (type !== expected) {
    throw new Error(
      isShippedKind(kind)
        ? `factory '${factory}' has a definition for a ${kind} tracker, ` +
          `which is a ${expected}, but its tracker '${instance}' is a ${type}`
        : `factory '${factory}' has a definition for the ${kind} tracker, ` +
          `which stagecraft reaches through a ${expected}, but its tracker ` +
          `'${instance}' is a ${type}`,
    );
  }
  if (!isShippedKind(kind)) {
    await checkDescribed(ctx, factory, kind, instance, tracker.definition);
  }
  return { instance, kind };
}

/**
 * A publisher's tracker has described itself as the kind the definition
 * names, under the contract this stagecraft speaks.
 */
async function checkDescribed(
  ctx: MethodContextLike,
  factory: string,
  kind: string,
  publisher: string,
  definition: unknown,
): Promise<void> {
  const target = factoryArgument(definition, "tracker");
  if (target === undefined) {
    throw new Error(
      `publisher '${publisher}' names no tracker: set its tracker argument ` +
        "to the tracker instance it publishes to",
    );
  }
  const reader = ctx as DataReadingContext;
  if (reader.readModelData === undefined) {
    throw new Error("this method context cannot read the tracker's data");
  }
  const record = (await reader.readModelData(target, DESCRIPTION_SPEC))
    .filter((r) => r.name === DESCRIPTION_NAME)
    .sort((a, b) => b.version - a.version)[0];
  if (record === undefined) {
    throw new Error(
      `factory '${factory}' is bound to publisher '${publisher}', whose ` +
        `tracker '${target}' has not described itself: run swamp behavior ` +
        `run ${target} describe`,
    );
  }
  const parsed = DescriptionHeadSchema.safeParse(recordObject(record));
  if (!parsed.success) {
    throw new Error(
      `tracker '${target}' described itself in a form this stagecraft does ` +
        `not read: run swamp behavior run ${target} describe again`,
    );
  }
  const head = parsed.data;
  if (isShippedKind(head.tracker)) {
    throw new Error(
      `tracker '${target}' calls itself '${head.tracker}', a name only the ` +
        "tracker stagecraft ships may have",
    );
  }
  if (head.tracker !== kind) {
    throw new Error(
      `factory '${factory}' has a definition for the ${kind} tracker, but ` +
        `publisher '${publisher}' publishes to '${target}', which is the ` +
        `${head.tracker} tracker`,
    );
  }
  if (head.contract !== TRACKER_CONTRACT_VERSION) {
    throw new Error(
      `tracker '${target}' implements tracker contract ${head.contract}, ` +
        `and this stagecraft speaks ${TRACKER_CONTRACT_VERSION}`,
    );
  }
}

/**
 * Refuse externalRefs whose tickets are all on another kind of tracker than
 * the one the factory is bound to: no tracker could publish such a work item,
 * and status would report it as never behind. Only the names of the
 * trackers stagecraft ships count: any other key may be a tracker's or a
 * caller's own, so it is left alone, as are `<kind>.display` keys; no refs
 * at all is a work item with no ticket.
 */
function checkRefsFitTracker(
  key: string,
  factory: string,
  externalRefs: Record<string, string>,
  tracker: TrackerBinding,
): void {
  const kinds = Object.entries(externalRefs)
    .filter(([k, v]) => v !== "" && isShippedKind(k))
    .map(([k]) => k);
  if (kinds.length === 0 || kinds.includes(tracker.kind)) return;
  throw new Error(
    `work item '${key}' names a ticket on ${
      kinds.join(", ")
    }, but factory '${factory}' is bound to tracker '${tracker.instance}' ` +
      `(${tracker.kind}): start it with externalRefs.${tracker.kind}, or ` +
      `under a factory bound to that tracker`,
  );
}

/** A factory's definition, loaded: the current form, the raw
 * globalArguments it came from, and, when it includes files, where their
 * texts came from. */
export interface LoadedFactory {
  definition: FactoryDefinition;
  args: Record<string, unknown>;
  /** Where each included value's text came from (includes.ts). */
  sources: IncludeSource[];
  origin: IncludeOrigin;
}

/**
 * A factory's raw globalArguments, upgraded to the current form, with the
 * definition as written. The raw definition is read, not swamp's evaluated
 * globalArguments, so a pinned copy is what was written, upgraded, with each
 * included file's text in place: no expression evaluated, no default filled
 * in.
 */
async function factoryArgs(
  ctx: MethodContextLike,
  name: string,
): Promise<Record<string, unknown>> {
  const raw = factoryArguments((await findFactoryModel(ctx, name)).definition);
  if (raw.definition === undefined) {
    throw new Error(
      `factory '${name}' has no definition: write one under ` +
        `globalArguments.definition in its model definition, starting from ` +
        `one of the skill's examples`,
    );
  }
  // Upgraded in memory as well: swamp upgrades a factory's model definition
  // only when one of the factory's own methods runs, not when a work item
  // reads it (definition_upgrade.ts).
  try {
    return upgradeFactoryArguments(raw);
  } catch (e) {
    const where = e instanceof UpgradeError && e.path === "scenarios"
      ? "scenarios"
      : "definition";
    throw new Error(
      `factory '${name}': globalArguments.${where} cannot be upgraded: ${
        e instanceof Error ? e.message : String(e)
      }`,
    );
  }
}

function invalid(name: string, errors: string[]): Error {
  return new Error(
    `factory '${name}': globalArguments.definition is not a valid ` +
      `definition:\n${errors.join("\n")}`,
  );
}

/**
 * A factory's definition, read from the factory's raw model definition through
 * the definition repository and validated in full, with each included file's
 * text read (factory_includes.ts): from the repository where the method runs
 * in one, else from the factory's snapshot. `options` says whether the
 * snapshot is brought level with the files and, on a worker, how it is
 * trusted. Throws with every error, naming the stage, field and path of each
 * include that cannot be read.
 */
export async function loadFactory(
  ctx: MethodContextLike,
  name: string,
  options: IncludeOptions = { refresh: "none" },
): Promise<LoadedFactory> {
  const args = await factoryArgs(ctx, name);
  // The shape first, includes stood in for, so a definition that is wrong
  // anyway says so before any file is read.
  const shaped = parseDefinition(stubIncludes(args.definition));
  if (!shaped.ok) throw invalid(name, shaped.errors);
  const included = await readIncludes(
    ctx as unknown as IncludeContext,
    name,
    args.definition,
    options,
  );
  if (included.problems.length > 0) {
    throw new Error(
      `factory '${name}': globalArguments.definition includes files that ` +
        `cannot be read:\n${included.problems.join("\n")}`,
    );
  }
  const parsed = parseDefinition(included.definition);
  if (!parsed.ok) {
    throw invalid(name, namingFiles(parsed.errors, included.sources));
  }
  return {
    definition: parsed.value,
    args,
    sources: included.sources,
    origin: included.origin,
  };
}

/**
 * A factory's definition checked in full, its included files read but the
 * snapshot left alone (the tracker's claim, before it reserves a key).
 */
export async function loadFactoryDefinition(
  ctx: MethodContextLike,
  name: string,
): Promise<FactoryDefinition> {
  return (await loadFactory(ctx, name)).definition;
}

/**
 * A factory's definition for what needs only its structure (its tracker kind,
 * its stages): no included file is read, and each stands as empty text, so
 * this copy is never pinned or dispatched.
 */
export async function loadFactoryStructure(
  ctx: MethodContextLike,
  name: string,
): Promise<FactoryDefinition> {
  const args = await factoryArgs(ctx, name);
  const parsed = parseDefinition(stubIncludes(args.definition));
  if (!parsed.ok) throw invalid(name, parsed.errors);
  return parsed.value;
}

/**
 * The factory's validate method: the schema's errors, then the graph
 * analysis (graph.ts). Graph errors, or an analysis that stopped at the
 * state cap, fail the method with every finding; otherwise warnings are
 * logged one by one before the summary. Work items load the
 * factory definition with the schema check alone.
 */
export async function validateFactory(
  ctx: MethodContextLike,
): Promise<MethodOutput> {
  const name = selfName(ctx);
  const handles: unknown[] = [];
  const { definition, args, sources, origin } = await loadFactory(ctx, name, {
    refresh: "self",
    handles,
  });
  const tracker = await resolveTrackerBinding(ctx, name, definition);
  const maxStates = DEFAULT_MAX_STATES;
  const graph = analyzeDefinition(definition, { maxStates });
  // A partial exploration proves nothing, so it fails validation too. The
  // exploration-truncated warnings name the pass that stopped.
  if (graph.errors.length > 0 || graph.truncated) {
    const parts: string[] = [];
    if (graph.errors.length > 0) {
      parts.push(
        `factory '${name}' has design errors:\n${
          graph.errors.map(formatFinding).join("\n")
        }`,
      );
    }
    if (graph.truncated) {
      parts.push(
        `factory '${name}' could not be checked in full: the graph ` +
          `analysis stopped at its cap of ${maxStates} states, so ` +
          `its findings rest on a partial exploration. Reduce the ` +
          `stages or the branching between them.`,
      );
    }
    if (graph.warnings.length > 0) {
      parts.push(`warnings:\n${graph.warnings.map(formatFinding).join("\n")}`);
    }
    throw new Error(parts.join("\n"));
  }
  for (const finding of graph.warnings) {
    ctx.logger.info("{warning}", {
      warning: formatFinding(finding),
      ...finding,
    });
  }
  const scenarios = await runSavedScenarios(
    ctx,
    name,
    definition,
    args.scenarios,
  );
  ctx.logger.info("{summary}", {
    summary: `factory '${name}' is valid: ` +
      `${definition.stages.length} stages (${
        definition.stages.map((s) => s.id).join(", ")
      }), ${graph.warnings.length} warning(s), ` +
      `${scenarios} saved scenario(s) passed; tracker '${tracker.instance}' ` +
      `(${tracker.kind})` + includesLine(sources, origin),
    factory: name,
    tracker,
    digest: await digestOf(definition),
    includes: sources.map((s) => ({ at: s.at, path: s.path })),
  });
  return { dataHandles: handles };
}

/**
 * The factory's snapshot method: read the files its definition includes, in
 * the repository where it runs, and write the factory's snapshot of them when
 * it differs from the latest (factory_includes.ts). A workflow that starts
 * work items on enrolled workers runs it first, in a step with no placement
 * (so on the serve, where the repository is), and passes the version to
 * start as snapshotVersion.
 */
export async function snapshotFactory(
  ctx: MethodContextLike,
  args: { quiet?: boolean } = {},
): Promise<MethodOutput> {
  const name = selfName(ctx);
  const repoDir = (ctx as { repoDir?: unknown }).repoDir;
  if (
    typeof repoDir !== "string" || repoDir === "" ||
    await repoKindOf(repoDir) === "none"
  ) {
    throw new Error(
      `factory '${name}': snapshot reads the files in the repository, and ` +
        "this method has none (it runs on an enrolled worker): run it in a " +
        "step with no placement, which runs on the serve",
    );
  }
  const handles: unknown[] = [];
  const { sources, origin } = await loadFactory(ctx, name, {
    refresh: "self",
    handles,
  });
  if (args.quiet === true) return { dataHandles: handles };
  if (origin.from === "none") {
    ctx.logger.info("{summary}", {
      summary: `factory '${name}' includes no files: there is nothing to ` +
        "snapshot",
      factory: name,
    });
    return { dataHandles: handles };
  }
  const latest = await latestSnapshot(
    ctx as unknown as IncludeContext,
    name,
  ).catch(() => null);
  const paths = [...new Set(sources.map((s) => s.path))];
  ctx.logger.info("{summary}", {
    summary: `factory '${name}': snapshot ` +
      (handles.length > 0 ? "written" : "unchanged") +
      (latest === null ? "" : ` (version ${latest.version})`) +
      ` of ${paths.length} included file(s): ${paths.join(", ")}`,
    factory: name,
    version: latest?.version ?? null,
    written: handles.length > 0,
  });
  return { dataHandles: handles };
}

/** Status's lines on a work item's included texts: an unverified snapshot,
 * and each file changed since the pin. Nothing when all is current. */
function includeLines(status: IncludeStatus | null): string[] {
  if (status === null) return [];
  const lines: string[] = [];
  const origin = status.origin;
  if (origin.from === "snapshot" && !origin.verified) {
    lines.push(
      `  included texts: from factory snapshot version ${origin.version} ` +
        `(taken ${origin.takenAt}), unverified: ${origin.reason}`,
    );
  }
  for (const change of status.changed) {
    lines.push(
      `  included file ${change.path} ` +
        (change.problem === undefined
          ? "has changed since this work item pinned it"
          : `can no longer be read (${change.problem})`) +
        ` (${change.at.join(", ")}): this work item keeps its pinned text; ` +
        "repin takes the file where the item stands",
    );
  }
  return lines;
}

/** What validate and start say of a definition's included files. */
export function includesLine(
  sources: readonly IncludeSource[],
  origin: IncludeOrigin,
): string {
  if (origin.from === "none") return "";
  const paths = [...new Set(sources.map((s) => s.path))];
  const read = `; ${paths.length} included file(s): ${paths.join(", ")}`;
  if (origin.from === "files") {
    return read +
      (origin.snapshotVersion === undefined
        ? ""
        : ` (snapshot version ${origin.snapshotVersion})`);
  }
  return `${read}, read from the factory's snapshot (version ` +
    `${origin.version}, taken ${origin.takenAt}` +
    (origin.verified
      ? ")"
      : `; unverified: ${origin.reason}. The files may have changed since: ` +
        "once they can be read, status says so, and repin takes them)");
}

/**
 * Run every scenario saved in the factory's scenarios global argument on its
 * definition, logging each that passes. Throws with every problem: a list
 * that is not valid scenarios, and each step that did not do what its
 * scenario said, as scenarios.<i> (<name>) step <n> (<label>). Returns how
 * many passed.
 */
async function runSavedScenarios(
  ctx: MethodContextLike,
  name: string,
  definition: FactoryDefinition,
  raw: unknown,
): Promise<number> {
  if (raw === undefined) return 0;
  const parsed = SavedScenariosSchema.safeParse(raw);
  if (!parsed.success) {
    throw new Error(
      `factory '${name}' has saved scenarios that are not valid ` +
        `(globalArguments.scenarios):\n${
          formatIssues(parsed.error).map((e) =>
            e.startsWith("(root)")
              ? `  scenarios${e.slice("(root)".length)}`
              : `  scenarios.${e}`
          ).join("\n")
        }`,
    );
  }
  const scenarios = parsed.data;
  const problems: string[] = [];
  let passed = 0;
  for (const [i, scenario] of scenarios.entries()) {
    const at = `scenarios.${i} (${scenario.scenario})`;
    const result = await runScenario(definition, scenario);
    if (!result.passed) {
      for (const failure of result.failures) {
        problems.push(
          `${at} step ${failure.step} (${failure.label}): ${failure.message}`,
        );
      }
      continue;
    }
    passed++;
    ctx.logger.info("{scenario}", {
      scenario: `${at}: passed, ${scenario.steps.length} steps`,
      name: scenario.scenario,
    });
  }
  if (problems.length > 0) {
    throw new Error(
      `factory '${name}': ${scenarios.length - passed} of ` +
        `${scenarios.length} saved scenario(s) failed:\n${problems.join("\n")}`,
    );
  }
  return passed;
}

// A key names a work item's swamp model, so it is held to swamp's model-name
// length (swamp_names.ts); keyPart keeps it to the model-name pattern.
const KEY_MAX_LENGTH = SWAMP_NAME_MAX_LENGTH;

/** The longest tracker prefix: short, since it leads every id. */
export const PREFIX_MAX_LENGTH = 12;

/** A tracker prefix: lowercase letters, digits and '-'. */
export const PREFIX_PATTERN = /^[a-z0-9][a-z0-9-]*$/;

/** Lowercase ASCII letters and digits: accents removed, every other run of
 * characters a single '-', none at either end. */
function keyPart(text: string): string {
  return text.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/** The words that make a prefix too long or malformed, or null when it is a
 * good one. */
export function prefixProblem(prefix: string): string | null {
  if (!PREFIX_PATTERN.test(prefix)) {
    return `the prefix '${prefix}' can only use lowercase letters, digits ` +
      "and '-', and starts with a letter or digit";
  }
  if (prefix.length > PREFIX_MAX_LENGTH) {
    return `the prefix '${prefix}' is longer than ${PREFIX_MAX_LENGTH} ` +
      "characters";
  }
  return null;
}

/**
 * A tracker instance's prefix: the one given, a trailing '-' dropped, or,
 * when none is, the instance's own name made into one and cut to 12
 * characters. Refused when the given one breaks the prefix rules.
 */
export function trackerPrefix(
  given: string | undefined,
  instance: string,
): string {
  if (given !== undefined && given.replace(/-+$/, "") !== "") {
    const prefix = given.replace(/-+$/, "");
    const problem = prefixProblem(prefix);
    if (problem !== null) throw new Error(problem);
    return prefix;
  }
  const prefix = keyPart(instance).slice(0, PREFIX_MAX_LENGTH)
    .replace(/-+$/, "");
  if (prefix === "") {
    throw new Error(
      `tracker '${instance}' has no letters or digits to make a prefix ` +
        "from; set its prefix global argument",
    );
  }
  return prefix;
}

/**
 * A ticket's display id as the base of its work items' keys: `ABC-12` gives
 * `abc-12`. An id that is only a number, like the Lab's `#2711`, takes the
 * tracker's prefix: `lab-2711`. A longer id is cut to 64 characters.
 */
export function ticketKeyBase(display: string, prefix: string): string {
  const part = keyPart(display);
  if (part === "") {
    throw new Error(
      `the ticket id '${display}' has no letters or digits to make a key from`,
    );
  }
  const base = /^[0-9]+$/.test(part) ? `${prefix}-${part}` : part;
  // Cut to swamp's 64 characters; claim checks the key is free.
  return base.slice(0, KEY_MAX_LENGTH).replace(/-+$/, "");
}

/**
 * The key of a ticket's nth work item: the base for the first, `<base>-<n>`
 * for a later one. A qualifier, the tracker instance's name, goes after the
 * base when the plain key is taken (`abc-12-linear`, `abc-12-linear-2`). What
 * comes before the number is cut so the key fits swamp's 64 characters: an
 * old id may already fill them (`<prefix>-<slug>-<rnd>`). claim checks that
 * the key is free, so a cut never hides a clash.
 */
export function nthKey(base: string, n: number, qualifier?: string): string {
  const sequence = n > 1 ? `-${n}` : "";
  const head = qualifier === undefined || keyPart(qualifier) === ""
    ? base
    : `${base}-${keyPart(qualifier)}`;
  return head.slice(0, KEY_MAX_LENGTH - sequence.length).replace(/-+$/, "") +
    sequence;
}

/**
 * Whether a work item may take this name: no definition uses it, or only a
 * work item that never started does (DESIGN.md, "Keys are stagecraft's").
 * swamp creates an instance for any method run under a name it lacks, so a
 * status or a write under a key not claimed yet leaves an empty one; it must
 * not push the ticket onto `<key>-<tracker>`. A definition of any other type
 * takes the name, and so does a work item with a run record. A context that
 * cannot read data counts any definition, as before.
 */
export async function keyIsFree(
  ctx: {
    definitionRepository?: DefinitionLookup;
    readModelData?: DataReadingContext["readModelData"];
  },
  name: string,
): Promise<boolean> {
  const found = await ctx.definitionRepository?.findByNameGlobal(name);
  if (found == null) return true;
  if (typeNameOf(found.type) !== WORK_ITEM_TYPE) return false;
  if (ctx.readModelData === undefined) return false;
  return (await ownRunRecords(ctx, name)).length === 0;
}

/**
 * A work item's own run records, newest first. Only a record whose own key
 * is this key counts: swamp's readModelData labels every record it returns
 * with the name asked for, including data it attributes to that name from
 * an earlier definition.
 */
export async function ownRunRecords(
  ctx: { readModelData?: DataReadingContext["readModelData"] },
  key: string,
): Promise<ModelDataRecord[]> {
  if (ctx.readModelData === undefined) {
    throw new Error("this method context cannot read another model's data");
  }
  return (await ctx.readModelData(key, RUN_SPEC))
    .filter((r) => r.name === RUN_NAME && recordObject(r)?.key === key)
    .sort((a, b) => b.version - a.version);
}

/** What scoping query rows to this repository reads from the context. */
export interface QueryingContext {
  definitionRepository?: DefinitionLookup;
  queryData?(predicate: string): Promise<unknown[]>;
}

/**
 * The rows, of a data query, that belong to this repository's instances: a
 * query reaches every repository sharing the datastore, and no predicate
 * field names the repository. A row is kept when this repository resolves
 * its model name to a definition (of `type`, when given) whose id is the
 * row's modelId. A definition that carries no id (a remote worker's plain
 * object) cannot be told apart, so its rows are kept.
 */
export async function inThisRepository(
  ctx: QueryingContext,
  rows: readonly ModelDataRecord[],
  type?: string,
): Promise<ModelDataRecord[]> {
  const lookup = ctx.definitionRepository;
  if (lookup === undefined) return [];
  const owners = new Map<string, { id: unknown; type: string } | null>();
  const kept: ModelDataRecord[] = [];
  for (const row of rows) {
    const name = row.modelName;
    if (typeof name !== "string") continue;
    if (!owners.has(name)) {
      const found = await lookup.findByNameGlobal(name);
      owners.set(
        name,
        found === null ? null : {
          id: (found.definition as { id?: unknown } | null)?.id,
          type: typeNameOf(found.type),
        },
      );
    }
    const owner = owners.get(name);
    if (owner == null) continue;
    if (type !== undefined && owner.type !== type) continue;
    if (typeof owner.id === "string" && owner.id !== row.modelId) continue;
    kept.push(row);
  }
  return kept;
}

/** The resource spec of a tracker's ticket index records (DESIGN.md, "Start
 * from a ticket"); the tracker layer writes them, the engine only reads. */
export const TICKET_INDEX_SPEC = "ticket";

/**
 * The latest ticket index record of every tracker instance in this
 * repository: each names the key its ticket reserved or started.
 */
export async function ticketIndexRecords(
  ctx: QueryingContext,
): Promise<ModelDataRecord[]> {
  if (ctx.queryData === undefined) return [];
  return await inThisRepository(
    ctx,
    (await ctx.queryData(
      `specName == "${TICKET_INDEX_SPEC}" && isLatest == true`,
    )) as ModelDataRecord[],
  );
}

/**
 * The ticket that has claimed `key` and not started it, if a tracker's index
 * here names it: the tracker instance and the ticket's display id.
 */
export async function claimOf(
  ctx: QueryingContext,
  key: string,
): Promise<{ tracker: string; display?: string } | null> {
  for (const row of await ticketIndexRecords(ctx)) {
    const data = recordObject(row);
    if (data?.key !== key || typeof row.modelName !== "string") continue;
    return {
      tracker: row.modelName,
      ...(typeof data.display === "string" ? { display: data.display } : {}),
    };
  }
  return null;
}

/**
 * The claim the tracker instance's ticket index holds on `key`, or null
 * (swamp-club #4987). Read through readModelData, as a worker's start reads
 * its factory's snapshot, so it answers the same in the repository, under a
 * serve and on an enrolled worker. An index that cannot be read is logged
 * and taken as no claim: the start goes ahead with the refs it was given.
 */
export async function claimOnKey(
  ctx: MethodContextLike,
  instance: string,
  key: string,
): Promise<KeyClaim | null> {
  const reader = ctx as DataReadingContext;
  if (reader.readModelData === undefined) return null;
  let records: ModelDataRecord[];
  let id: unknown;
  try {
    const found = await ctx.definitionRepository?.findByNameGlobal(instance);
    id = (found?.definition as { id?: unknown } | null | undefined)?.id;
    records = await reader.readModelData(instance, TICKET_INDEX_SPEC);
  } catch (error) {
    ctx.logger.info("{warning}", {
      warning:
        `could not read tracker '${instance}''s ticket index (${
          error instanceof Error ? error.message : String(error)
        }), so a claim on '${key}' was not looked for; started with the ` +
        "externalRefs given",
    });
    return null;
  }
  // Outside the read's catch: two tickets claiming the key refuse the start.
  return claimIn(
    instance,
    key,
    records.map((r) => ({
      name: r.name,
      version: r.version,
      modelId: r.modelId,
      data: recordObject(r),
    })),
    typeof id === "string" ? id : undefined,
  );
}

/**
 * The keys of this repository's started work items: each work item whose
 * latest run record names it. Read for the refusal of a key with no work
 * item, so a typo or a qualified key (`cue-15-cue-board`) can be offered.
 */
export async function startedWorkItems(
  ctx: QueryingContext,
): Promise<string[]> {
  if (ctx.queryData === undefined) return [];
  const rows = (await ctx.queryData(
    `modelType == "${WORK_ITEM_TYPE}" && specName == "${RUN_SPEC}" && ` +
      `name == "${RUN_NAME}" && isLatest == true`,
  )) as ModelDataRecord[];
  const own = rows.filter((r) =>
    typeof r.modelName === "string" && recordObject(r)?.key === r.modelName
  );
  return [
    ...new Set(
      (await inThisRepository(ctx, own, WORK_ITEM_TYPE)).map((r) =>
        r.modelName as string
      ),
    ),
  ];
}

// Record names and query predicates are built from ids, keys and factory
// names; keep them to a path-safe alphabet, which also has no quote or
// operator that could change a predicate.
const SAFE = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

/** `value`, refused unless it is a path-safe name. */
export function safePart(what: string, value: string): string {
  if (!SAFE.test(value) || value.includes("..")) {
    throw new Error(
      `${what} '${value}' can only use letters, digits, '.', '_' and '-'`,
    );
  }
  return value;
}

/**
 * A value single-quoted for a POSIX shell, so no factory name, title or
 * display identifier can break a command a method prints.
 */
export function shellQuote(value: string): string {
  return `'${value.replaceAll("'", `'\\''`)}'`;
}

function selfName(ctx: MethodContextLike): string {
  const name = ctx.definition?.name;
  if (name === undefined || name === "") {
    throw new Error("this method context has no definition name");
  }
  return name;
}

// --- the pinned factory definition ----------------------------------------------

/** Pin a factory definition to the work item; returns the version written. */
async function pin(
  ctx: MethodContextLike,
  handles: unknown[],
  factory: string,
  definition: FactoryDefinition,
  included?: { sources: IncludeSource[]; origin: IncludeOrigin },
): Promise<{ digest: string; version: number }> {
  if (ctx.writeResource === undefined) {
    throw new Error("this method context cannot write resources");
  }
  // The digest is of the definition alone, texts in place: a factory whose
  // prompts are in files pins what the same text written inline pins.
  // Where the texts came from is kept beside it.
  const digest = await digestOf(definition);
  const handle = await ctx.writeResource(DEFINITION_SPEC, DEFINITION_NAME, {
    factory,
    digest,
    definition: jsonSafe(definition),
    ...(included !== undefined && included.origin.from !== "none"
      ? {
        sources: jsonSafe(included.sources),
        includes: jsonSafe(included.origin),
      }
      : {}),
  });
  handles.push(handle);
  return { digest, version: handle.version };
}

/**
 * The factory definition this run is pinned to: exactly the version its run
 * record names, checked against its digest. A copy pinned by an interrupted
 * reset is never used by mistake.
 */
async function readPinned(
  ctx: MethodContextLike,
  run: RunRecord,
): Promise<Pinned> {
  if (run.definition.version === undefined) {
    // Every run the model types start names its pinned version; reading the
    // latest copy instead could pick up an unused one.
    throw new Error("the run names no pinned definition version to read");
  }
  return checkPinned(
    await ctx.readResource?.(DEFINITION_NAME, run.definition.version) ?? null,
    run,
  );
}

/**
 * A pinned factory definition record, checked against the digest the run
 * recorded, then upgraded and parsed. The digest is of the copy as it was
 * stored, so a copy pinned at an older schemaVersion still matches; the
 * upgrade is in memory and the copy is never rewritten (definition_upgrade.ts).
 * Shared with the summary report, which reads the record through swamp's data
 * repository rather than a method context.
 */
export async function checkPinned(
  record: Record<string, unknown> | null,
  run: RunRecord,
  chain: UpgradeChain = DEFINITION_CHAIN,
): Promise<Pinned> {
  if (record === null) {
    throw new Error("the work item's pinned definition is missing");
  }
  if (await digestOf(record.definition) !== run.definition.digest) {
    throw new Error(
      "the pinned definition does not match the digest the run recorded",
    );
  }
  const parsed = readDefinition(record.definition, chain);
  if (!parsed.ok) {
    throw new Error(
      `the pinned definition is invalid:\n${parsed.errors.join("\n")}`,
    );
  }
  return {
    factory: String(record.factory),
    digest: run.definition.digest,
    definition: parsed.value,
    ...(Array.isArray(record.sources)
      ? { sources: record.sources as IncludeSource[] }
      : {}),
    ...(record.includes !== null && typeof record.includes === "object"
      ? { includes: record.includes as IncludeOrigin }
      : {}),
  };
}

interface Session {
  /** Commits through committingStore: awaiting events and metrics. */
  store: RunStore;
  /** The plain store, for a commit under a different factory definition. */
  base: RunStore;
  handles: unknown[];
  run: RunRecord;
  pinned: Pinned;
}

/** Write the derived metrics record for a committed run. */
async function writeMetrics(
  ctx: MethodContextLike,
  handles: unknown[],
  run: RunRecord,
  definition: FactoryDefinition,
): Promise<void> {
  if (ctx.writeResource === undefined) {
    throw new Error("this method context cannot write resources");
  }
  handles.push(
    await ctx.writeResource(
      METRICS_SPEC,
      METRICS_NAME,
      computeMetrics(run, definition) as unknown as Record<string, unknown>,
    ),
  );
}

/**
 * The store every work-item write commits through: it notes changes in the
 * exits a person holds, then writes the derived metrics record after the run.
 * The run is committed by then, so a failed metrics write is logged, not
 * thrown: the write took effect, and rebuild_metrics brings the record level.
 */
function committing(
  ctx: MethodContextLike,
  base: RunStore,
  handles: unknown[],
  definition: FactoryDefinition,
  env: Env,
): RunStore {
  return committingStore(base, definition, env, async (run) => {
    try {
      await writeMetrics(ctx, handles, run, definition);
    } catch (error) {
      ctx.logger.info("{warning}", {
        warning: `the metrics record was not written (${
          error instanceof Error ? error.message : String(error)
        }); the change itself is committed. Run rebuild_metrics to write it.`,
      });
    }
  });
}

async function open(ctx: MethodContextLike, env: Env): Promise<Session> {
  const handles: unknown[] = [];
  const base = contextStore(ctx, handles);
  const run = await loadRun(base);
  if (run === null) {
    // A key with no run is a typo or the wrong repository far more often
    // than work not begun, so the refusal never suggests start: that would
    // begin a second, empty work item (swamp-club #4922, #4359).
    throw new Error(
      await noWorkItemRefusal(
        (ctx as { repoDir?: unknown }).repoDir,
        selfName(ctx),
        () => startedWorkItems(ctx),
        () => claimOf(ctx, selfName(ctx)),
      ),
    );
  }
  const pinned = await readPinned(ctx, run);
  return {
    store: committing(ctx, base, handles, pinned.definition, env),
    base,
    handles,
    run,
    pinned,
  };
}

/**
 * The handles a method returns when it wrote a record more than once (an
 * advance that also journals its onEnter call): the last of each name, since
 * swamp refuses a method output naming one data instance twice.
 */
function lastOfEach(handles: unknown[]): unknown[] {
  const named = (h: unknown) =>
    h !== null && typeof h === "object" &&
      typeof (h as { name?: unknown }).name === "string"
      ? (h as { name: string }).name
      : null;
  return handles.filter((h, i) => {
    const name = named(h);
    return name === null ||
      !handles.slice(i + 1).some((later) => named(later) === name);
  });
}

function unwrap<T>(result: OpResult<T>): { run: RunRecord; value: T } {
  if (!result.ok) throw new Error(result.reason);
  return result;
}

// --- the work-item methods ------------------------------------------------------

/**
 * How start and a repinning reset read a factory's included files: from the
 * repository, bringing the factory's snapshot level with them; on a worker,
 * from the snapshot, which a step before took (snapshotVersion) or the serve
 * refreshes first.
 */
function pinOptions(args: { snapshotVersion?: number }): IncludeOptions {
  return {
    refresh: "runModel",
    callback: true,
    ...(args.snapshotVersion !== undefined
      ? { snapshotVersion: args.snapshotVersion }
      : {}),
  };
}

export async function startWorkItem(
  ctx: MethodContextLike,
  args: {
    factory: string;
    title?: string;
    externalRefs?: Record<string, string> | string;
    onBehalfOf?: string;
    detail?: OutputDetail;
    snapshotVersion?: number;
  },
  env: Env,
): Promise<MethodOutput> {
  const key = selfName(ctx);
  // Parsed before anything is read or written, so bad input changes nothing.
  const externalRefs = externalRefsFrom(args.externalRefs);
  const handles: unknown[] = [];
  const base = contextStore(ctx, handles);
  const existing = await loadRun(base);
  if (existing !== null) {
    throw new Error(
      `work item '${key}' has already started; run status to see where it is`,
    );
  }
  const loaded = await loadFactory(ctx, args.factory, pinOptions(args));
  const definition = loaded.definition;
  const tracker = await resolveTrackerBinding(ctx, args.factory, definition);
  // A key a ticket has claimed starts tied to that ticket (swamp-club #4987).
  const claimed = startRefs(
    key,
    args.factory,
    externalRefs,
    tracker,
    await claimOnKey(ctx, tracker.instance, key),
  );
  checkRefsFitTracker(key, args.factory, claimed.refs, tracker);
  // Pin first, then commit the run that names the pinned version.
  const pinned = await pin(ctx, handles, args.factory, definition, loaded);
  const started = unwrap(
    await startRun(
      committing(ctx, base, handles, definition, env),
      definition,
      {
        key,
        // A blank title is none: the key shows where a title would.
        ...(args.title !== undefined && args.title.trim() !== ""
          ? { title: args.title }
          : {}),
        factory: args.factory,
        externalRefs: claimed.refs,
        tracker,
        definitionDigest: pinned.digest,
        definitionVersion: pinned.version,
      },
      actorOf(ctx, args.onBehalfOf),
      env,
    ),
  );
  await logWrite(
    ctx,
    `started '${key}' at stage '${started.run.stage}' ` +
      `(factory '${args.factory}'; ` +
      `tracker '${tracker.instance}'` +
      (claimed.note === undefined ? "" : `; ${claimed.note}`) +
      includesLine(loaded.sources, loaded.origin) + ")" +
      (claimed.warning === undefined ? "" : `\nwarning: ${claimed.warning}`),
    expectationProps(started.run),
    {
      store: base,
      run: started.run,
      pinned: { factory: args.factory, digest: pinned.digest, definition },
    },
    env,
    args.detail,
  );
  return { dataHandles: handles };
}

/**
 * How far the bound tracker's ticket is behind the journal: the journal
 * version its publish cursor has delivered against the journal's length.
 * Read as data from the tracker instance, with no network call. A work item
 * with no ticket on that tracker (no externalRefs under its kind) has nothing
 * to publish, so it is never behind. When the cursor cannot be read, behind
 * is null and problem says why; status still answers. statusFailed is the
 * status move the last publish could not make, still waiting on a fix.
 *
 * After a rebind (DESIGN.md, "Rebinding"), the bound tracker owes only the
 * events from the rebind that brought the work item to it, and each tracker
 * the work item was rebound away from owes its ticket the events up to its
 * rebind: those still behind are listed under previous.
 */
export async function trackerLag(ctx: MethodContextLike, run: RunRecord) {
  const { instance, kind } = run.tracker;
  const journalLength = run.journal.length;
  const arrived =
    run.journal.findLastIndex((e) =>
      e.type === "rebound" && e.to.tracker.instance === instance
    ) + 1;
  // The rebind's own version is owed to the new ticket (its opening note
  // and first status write are keyed on it), so the floor is the one before.
  const current = await lagOn(ctx, run.key, {
    instance,
    kind,
    ticket: run.externalRefs[kind] !== undefined,
    floor: Math.max(0, arrived - 1),
    ceiling: journalLength,
  });
  // Each instance the work item left, at the last time it left it.
  const left = new Map<string, { kind: string; ticket: boolean; at: number }>();
  run.journal.forEach((e, i) => {
    if (e.type !== "rebound" || e.from.tracker.instance === instance) return;
    const { instance: from, kind: fromKind } = e.from.tracker;
    left.set(from, {
      kind: fromKind,
      ticket: e.from.refs[fromKind] !== undefined,
      at: i + 1,
    });
  });
  const previous = [];
  for (const [from, side] of left) {
    const lag = await lagOn(ctx, run.key, {
      instance: from,
      kind: side.kind,
      ticket: side.ticket,
      floor: 0,
      ceiling: side.at,
    });
    if (lag.behind !== 0 || lag.statusFailed !== undefined) previous.push(lag);
  }
  return { ...current, ...(previous.length === 0 ? {} : { previous }) };
}

/** One tracker's lag on the journal versions after floor, through ceiling:
 * a missing cursor has delivered up to floor. */
async function lagOn(
  ctx: MethodContextLike,
  key: string,
  on: {
    instance: string;
    kind: string;
    ticket: boolean;
    floor: number;
    ceiling: number;
  },
) {
  const { instance, kind, ticket } = on;
  const journalLength = on.ceiling;
  const view = (
    delivered: number | null,
    problem?: string,
    statusFailed?: { status: string; detail: string },
  ) => ({
    instance,
    kind,
    ticket,
    journalLength,
    delivered,
    behind: !ticket
      ? 0
      : delivered === null
      ? null
      : Math.max(0, journalLength - delivered),
    ...(problem === undefined ? {} : { problem }),
    ...(statusFailed === undefined ? {} : { statusFailed }),
  });
  if (!ticket) return view(null);
  const reader = ctx as DataReadingContext;
  if (reader.readModelData === undefined) {
    return view(null, "this method context cannot read the tracker's data");
  }
  try {
    const name = cursorName(key);
    const latest = (await reader.readModelData(instance, CURSOR_SPEC))
      .filter((r) => r.name === name)
      .sort((a, b) => b.version - a.version)[0];
    if (latest === undefined) return view(on.floor);
    const cursor = CursorSchema.parse(latest.content ?? latest.attributes);
    return view(
      Math.max(cursor.journalVersion, on.floor),
      undefined,
      cursor.statusFailed,
    );
  } catch (error) {
    return view(
      null,
      `reading tracker '${instance}': ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
  }
}

/** Everything a caller needs to act next, as data. */
export async function describeStatus(
  ctx: MethodContextLike,
  env: Env,
) {
  const { store, run, pinned } = await open(ctx, env);
  const { view, readiness } = await runStatus(run, pinned, store, env);
  // Only status itself reads the factory to tell a stale pin: a write's
  // status after it does not pay for that read (swamp-club #5530).
  return await statusFrom(ctx, run, pinned, view, readiness, true);
}

/**
 * The status of a given run. A write passes the run it just committed, so the
 * status it prints never depends on reading the run record back.
 */
async function statusView(
  ctx: MethodContextLike,
  store: RunStore,
  run: RunRecord,
  pinned: Pinned,
  env: Env,
) {
  const { view, readiness } = await runStatus(run, pinned, store, env);
  return await statusFrom(ctx, run, pinned, view, readiness);
}

/** The status view from a run's status and the readiness it was built from:
 * each exit's failures split for the short form, and the tracker's lag. */
async function statusFrom(
  ctx: MethodContextLike,
  run: RunRecord,
  pinned: Pinned,
  view: RunStatus,
  readiness: TransitionReadiness[],
  drift = false,
) {
  const byName = new Map(readiness.map((t) => [t.name, t]));
  return {
    ...view,
    exits: view.exits.map((e) => ({
      ...e,
      ...failuresSplit(byName.get(e.name)),
    })),
    tracker: await trackerLag(ctx, run),
    includes: await includeDrift(
      (ctx as { repoDir?: unknown }).repoDir,
      pinned,
    ),
    definitionDrift: drift ? await definitionDrift(ctx, run, pinned) : null,
  };
}

/**
 * Whether a pinned copy holds the same definition as one of `digest`: by the
 * digest the run recorded, or by the copy as upgraded to the current
 * schemaVersion, so a copy pinned before a format change that left the rules
 * alone is not taken for a stale one (swamp-club #5530).
 */
export async function sameRules(
  pinned: { digest: string; definition: FactoryDefinition },
  digest: string,
): Promise<boolean> {
  return pinned.digest === digest ||
    await digestOf(pinned.definition) === digest;
}

/**
 * The factory's current definition digest when it differs from the one the
 * run pinned, where the method runs in the repository; null when it is the
 * same, the run has finished, or it cannot be told. Never throws: status
 * still answers (swamp-club #5530).
 */
async function definitionDrift(
  ctx: MethodContextLike,
  run: RunRecord,
  pinned: Pinned,
): Promise<{ digest: string } | null> {
  if (run.status !== "active") return null;
  const repoDir = (ctx as { repoDir?: unknown }).repoDir;
  if (
    typeof repoDir !== "string" || repoDir === "" ||
    await repoKindOf(repoDir) === "none"
  ) {
    return null;
  }
  try {
    const loaded = await loadFactory(ctx, pinned.factory);
    const digest = await digestOf(loaded.definition);
    return await sameRules(pinned, digest) ? null : { digest };
  } catch {
    // A factory that cannot be read now is validate's news, not status's.
    return null;
  }
}

/** What status says of a work item's included texts: how they were read,
 * and each file that has changed since they were pinned. */
export interface IncludeStatus {
  origin: IncludeOrigin;
  /** Files that differ from the pinned text now, where the repository can
   * be read; empty where it cannot. */
  changed: { path: string; at: string[]; problem?: string }[];
}

/**
 * Compare a work item's pinned included texts with the files now, where the
 * method runs in the repository: only for a pin that has sources, so status
 * on other work items reads no file. Never throws: status still answers.
 */
async function includeDrift(
  repoDir: unknown,
  pinned: Pinned,
  read: typeof readIncludeTexts = readIncludeTexts,
): Promise<IncludeStatus | null> {
  const sources = pinned.sources ?? [];
  if (pinned.includes === undefined || sources.length === 0) return null;
  const status: IncludeStatus = { origin: pinned.includes, changed: [] };
  if (
    typeof repoDir !== "string" || repoDir === "" ||
    await repoKindOf(repoDir) === "none"
  ) {
    return status;
  }
  try {
    const texts = await read(sources, repoDir);
    const byPath = new Map<string, IncludeSource[]>();
    for (const source of sources) {
      byPath.set(source.path, [...(byPath.get(source.path) ?? []), source]);
    }
    for (const [path, at] of byPath) {
      const now = texts.get(path);
      if (now?.ok === true && at.every((s) => s.sha256 === now.sha256)) {
        continue;
      }
      status.changed.push({
        path,
        at: at.map(describeSource),
        ...(now?.ok === false ? { problem: now.problem } : {}),
      });
    }
  } catch {
    // A file that cannot be compared is not news; status still answers.
  }
  return status;
}

function describeSource(source: IncludeSource): string {
  return `stage '${source.stage}' ${
    source.skill === undefined ? source.field : `skills[${source.skill}]`
  }`;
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
  approvals: string[];
  onlyApprovals: boolean;
} {
  if (t === undefined) {
    return {
      needs: [],
      reasons: [],
      escape: false,
      cycleLimited: false,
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
  };
}

type StatusView = Awaited<ReturnType<typeof statusView>>;

/** The status as the logs carry it: each exit as status_view reports it,
 * without the fields the short form is rendered from. */
function loggedStatus(view: StatusView) {
  return {
    ...view,
    // Global is kept: both text forms tag it, so the record says it too.
    exits: view.exits.map((
      {
        needs: _n,
        reasons: _r,
        escape,
        cycleLimited: _c,
        approvals: _a,
        onlyApprovals: _o,
        ...exit
      },
    ) => ({ ...exit, global: escape })),
  };
}

/**
 * The text status prints: everything a driver acts on next. Full is what
 * status prints. Short is what a write prints by default: the same lines,
 * but an exit's plain failures (a product not recorded, an approval waited
 * on) are named once each on a needs line instead of in every exit's
 * reasons, and a next line and a pointer to the full form close it. Every
 * other reason, the rejections and the tracker lines are kept as written.
 */
function statusLines(
  view: StatusView,
  detail: OutputDetail = "full",
): string[] {
  const short = detail === "short";
  const lines = [
    `${view.key}${view.title === null ? "" : ` (${view.title})`}: ` +
    `${view.status} at stage '${view.stage}' cycle ${view.cycle}`,
    ...(view.hold === null ? [] : [
      `  HELD by ${view.hold.by} since ${view.hold.since}: ` +
      view.hold.reason,
    ]),
    `  expect: --input expectedStage=${view.expected.expectedStage} ` +
    `--input expectedCycle=${view.expected.expectedCycle} ` +
    `--input expectedEra=${view.expected.expectedEra}`,
    ...view.exits.map((e) =>
      `  exit ${e.name} -> ${e.to}${e.manual ? " (manual)" : ""}${
        e.escape ? " (global)" : ""
      }${
        e.humanGates.length > 0 ? ` [human: ${e.humanGates.join(", ")}]` : ""
      }${
        e.humanGatesNotRequired.length > 0
          ? ` [approval not required now: ${
            e.humanGatesNotRequired.join(", ")
          }]`
          : ""
      }: ${
        e.ready
          ? "ready"
          : !short
          ? `not ready: ${e.failures.join("; ")}`
          : e.reasons.length > 0
          ? `not ready: ${e.reasons.join("; ")}`
          // A global exit's needs stay off the needs line (they wait on
          // every stage), so its own line names them.
          : e.escape && e.needs.length > 0
          ? `not ready: needs ${needsText(e.needs)}`
          : "not ready"
      }`
    ),
  ];
  const needs = short ? needsOf(view, false) : [];
  if (needs.length > 0) lines.push(`  needs: ${needsText(needs)}`);
  if (view.personRecords.length > 0) {
    lines.push(`  a person records: ${view.personRecords.join(", ")}`);
  }
  const onEnter = onEnterStatusLine(view.onEnter);
  if (onEnter !== null) lines.push(onEnter);
  lines.push(...includeLines(view.includes));
  if (view.definitionDrift !== null) {
    lines.push(
      "  the factory's definition has changed since this work item pinned " +
        `it (now ${view.definitionDrift.digest.slice(0, 19)}): repin adopts ` +
        "it where the item stands, on a person's word; dryRun=true first " +
        "shows what changes",
    );
  }
  for (const lag of [view.tracker, ...(view.tracker.previous ?? [])]) {
    if (lag.behind === null) {
      lines.push(`  tracker '${lag.instance}' lag unknown: ${lag.problem}`);
    } else if (lag.behind > 0) {
      lines.push(
        `  tracker '${lag.instance}' behind by ${lag.behind} event(s): run ` +
          `publish on it`,
      );
    }
    if (lag.statusFailed !== undefined) {
      lines.push(
        `  tracker '${lag.instance}' could not move the ticket to ` +
          `'${lag.statusFailed.status}': ${lag.statusFailed.detail}; fix ` +
          "it, then run publish on it",
      );
    }
  }
  if (view.dispatch !== null && view.dispatchCap !== null) {
    const cap = view.dispatchCap;
    // Interruptions are named once there are any, so a stage that has had
    // none reads as it always has.
    const interrupted = cap.interruptions !== undefined &&
        cap.interruptions.count > 0
      ? `; interruptions ${cap.interruptions.count} of ${
        cap.interruptions.limit + cap.granted
      }`
      : "";
    lines.push(
      `  work: ${view.dispatch.mode}; dispatches this cycle ${cap.count} of ${
        cap.limit + cap.granted
      }${interrupted}`,
    );
  }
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
      view.parkedOn === "interruptions"
        ? "  parked at the interruption cap: waiting on a person to grant a " +
          "dispatch override"
        : "  parked at the dispatch cap: waiting on a person to grant a " +
          "dispatch override",
    );
  }
  if (view.dispatch !== null && !view.dispatch.ready) {
    lines.push(`  dispatch not ready: ${view.dispatch.problems.join("; ")}`);
  }
  // Rejections are retry feedback; the log is the only place a CLI caller
  // sees them without reading the run record.
  for (const kind of ["artifacts", "evidence"] as const) {
    for (const [name, v] of Object.entries(view.validations[kind])) {
      lines.push(
        `  rejected ${kind === "artifacts" ? "artifact" : "evidence"} ` +
          `'${name}' (stage '${v.stage}' cycle ${v.cycle}): ${
            v.errors.join("; ")
          }`,
      );
    }
  }
  if (short) {
    lines.push(`  next: ${nextStep(view, needsOf(view, true))}`);
    lines.push(
      "  every reason: run status, or pass --input detail=full to a write",
    );
  }
  return lines;
}

/**
 * Every plain need of the stage's exits that are not ready, each named once.
 * A global escape's (abandon's) are left out: its exit line still shows it
 * and its human gate. Actionable is what the next step may act on: a cycle-
 * limited exit opens only on a person's override, whatever is recorded, and
 * an approval opens nothing while its exit fails on another reason too.
 */
function needsOf(view: StatusView, actionable: boolean): GateNeed[] {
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

function needsText(needs: GateNeed[]): string {
  return (["artifact", "evidence", "approval"] as const).flatMap((kind) => {
    const names = needs.filter((n) => n.kind === kind).map((n) => n.name);
    return names.length > 0 ? [`${kind} ${names.join(", ")}`] : [];
  }).join("; ");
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
 */
function nextStep(view: StatusView, needs: GateNeed[]): string {
  if (view.status !== "active") {
    return view.onEnter?.due === true
      ? `the work item is ${view.status}, and its onEnter call has not ` +
        "succeeded; run run_on_enter"
      : `the work item is ${view.status}; run summary`;
  }
  // A hold is a person's stop: nothing moves until someone releases it, so a
  // driver treats the work item as settled (swamp-club #5564).
  if (view.hold !== null) {
    return `the work item is held by ${view.hold.by}: leave it; a person ` +
      "runs release to go on";
  }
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
  const exitName = (e: (typeof ready)[number]) =>
    `exit ${e.name}${e.manual ? " (manual)" : e.escape ? " (global)" : ""}`;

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
  let driver: string | undefined;
  const choice = safe.length > 1 || (safe.length > 0 && human.length > 0);
  if (safe.length === 1 && human.length === 0) {
    driver = `advance --input transition=${safe[0].name}`;
  } else if (!choice && owed.length > 0 && !view.awaitingDispatchOverride) {
    // Only work still owed makes a packet that cannot be built the step: a
    // stage whose work is done waits on its person, not on a dispatch.
    if (view.dispatch !== null && !view.dispatch.ready) {
      driver = "fix what dispatch not ready names, then dispatch";
    } else if (view.openDispatches.length > 0) {
      const open = view.openDispatches[view.openDispatches.length - 1].id;
      driver = `finish open dispatch ${open} and record ${
        owed.map((n) => `${n.kind} ${n.name}`).join(", ")
      }, or close it with record_outcome if abandoned`;
    } else if (!capped) {
      driver = "dispatch";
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
  const cycleOverrides = [
    ...new Set(
      view.exits.flatMap((e) =>
        !e.ready && !e.escape && e.cycleLimited ? [`'${e.to}'`] : []
      ),
    ),
  ];
  const person = [
    ...human.map(exitName),
    ...(choice ? safe.map(exitName) : []),
    ...approvals.map((id) => `approval ${id}`),
    ...byPerson.map((n) => `evidence ${n.name}`),
    ...others.map(exitName),
    ...(cycleOverrides.length > 0
      ? [`a cycle override for ${cycleOverrides.join(", ")}`]
      : []),
    ...(capped && driver === undefined
      ? [
        view.openDispatches.length > 0
          ? "a dispatch override (the dispatch cap is reached; an " +
            "abandoned open dispatch frees its slot when closed with " +
            "record_outcome outcome=interrupted)"
          : "a dispatch override (the dispatch cap is reached)",
      ]
      : []),
  ];

  const decides = person.length > 0
    ? `a person decides: ${person.join(", ")}`
    : undefined;
  if (driver !== undefined) {
    return decides !== undefined ? `${driver}; or ${decides}` : driver;
  }
  // With no exit of the stage's own ready, needs neither the work nor a
  // person records here (another stage's product, evidence the packet does
  // not list) are named: the exit lines say only "not ready".
  const ownReady = safe.length > 0 || human.length > 0;
  const rest = ownReady
    ? []
    : needs.filter((n) =>
      n.kind !== "approval" && !owed.includes(n) && !byPerson.includes(n)
    );
  if (rest.length > 0) {
    const waits = `no exit is ready: it waits on ${needsText(rest)}`;
    return decides !== undefined ? `${waits}; or ${decides}` : waits;
  }
  return decides ?? "no exit is ready: act on the reasons above";
}

export async function status(
  ctx: MethodContextLike,
  env: Env,
): Promise<MethodOutput> {
  const view = await describeStatus(ctx, env);
  ctx.logger.info("{summary}", {
    summary: statusLines(view).join("\n"),
    status: loggedStatus(view),
  });
  return { dataHandles: [] };
}

/**
 * What the current stage expects (swamp-club #4956): its work and prompt, each
 * product with who records it, its contract as fields and the version the run
 * indexes, each exit with every gate met or not, and the next step, by the
 * rule a write's short status uses. A read: no lock, nothing written. Short
 * by default; full prints the prompt, every field and every gate's reason.
 */
export async function stage(
  ctx: MethodContextLike,
  args: { detail?: OutputDetail },
  env: Env,
): Promise<MethodOutput> {
  const { store, run, pinned } = await open(ctx, env);
  const { view, readiness } = await runStatus(run, pinned, store, env);
  const status = await statusFrom(ctx, run, pinned, view, readiness);
  const read = stageRead(
    run,
    pinned.definition,
    view,
    readiness,
    nextStep(status, needsOf(status, true)),
    pinned.sources,
  );
  ctx.logger.info("{summary}", {
    summary: stageText(read, args.detail ?? "short"),
    stage: read,
  });
  return { dataHandles: [] };
}

/** The env a write runs with: the engine's, and how it publishes. */
export interface WriteEnv extends Env {
  /** Runs publish-work-item after a write; absent, a write publishes
   * nothing (tests, scenarios). */
  publish?: PublishRunner;
  /** Runs a terminal stage's onEnter call after the write that entered it;
   * absent, nothing runs it and status shows it waiting (tests,
   * scenarios). */
  onEnter?: OnEnterRunner;
}

/** The values of a factory's publish argument. */
export const PUBLISH_MODES = ["after-write", "manual"] as const;
export type PublishMode = typeof PUBLISH_MODES[number];

/** A factory's publish argument: after-write unless it says manual. A
 * factory that cannot be read publishes, and the write says why. */
async function publishModeOf(
  ctx: MethodContextLike,
  factory: string,
): Promise<PublishMode> {
  try {
    const found = await findFactoryModel(ctx, factory);
    return factoryArgument(found.definition, "publish") === "manual"
      ? "manual"
      : "after-write";
  } catch (error) {
    ctx.logger.info("{warning}", {
      warning: `factory '${factory}' could not be read for its publish ` +
        `setting (${
          error instanceof Error ? error.message : String(error)
        }); publishing after the write`,
    });
    return "after-write";
  }
}

/**
 * Publish a committed write (DESIGN.md, "The publisher"): run
 * publish-work-item on each tracker instance with events waiting, the one
 * the work item is bound to and any a rebind left still owing it events, in
 * that order. Nothing waiting, no ticket, a manual factory or no runner
 * publishes nothing. It never throws: the write is committed.
 */
export async function publishAfterWrite(
  ctx: MethodContextLike,
  run: RunRecord,
  env: Env,
): Promise<PublishOutcome[]> {
  const runner = (env as WriteEnv).publish;
  if (runner === undefined) return [];
  try {
    const lag = await trackerLag(ctx, run);
    const owed = [lag, ...(lag.previous ?? [])].filter((l) =>
      l.ticket &&
      (l.behind === null || l.behind > 0 || l.statusFailed !== undefined)
    );
    if (owed.length === 0) return [];
    if (await publishModeOf(ctx, run.factory) === "manual") return [];
    const repoDir = (ctx as { repoDir?: unknown }).repoDir;
    const runModel = (ctx as { runModel?: RunModel }).runModel;
    const outcomes: PublishOutcome[] = [];
    for (const { instance, kind } of owed) {
      outcomes.push({
        instance,
        ...await runner({
          instance,
          kind,
          ...(runModel === undefined
            ? {}
            : { runModel: runModel.bind(ctx) as RunModel }),
          workItem: run.key,
          repoDir: typeof repoDir === "string" && repoDir !== ""
            ? repoDir
            : undefined,
        }),
      });
    }
    return outcomes;
  } catch (error) {
    return [{
      instance: run.tracker.instance,
      outcome: "failed",
      reason: error instanceof Error ? error.message : String(error),
    }];
  }
}

/** A refusal that still committed events (a park at the dispatch cap, a
 * rejected payload kept as feedback): publish them, and say so after the
 * reason. */
async function refusedAfterPublishing(
  ctx: MethodContextLike,
  store: RunStore,
  env: Env,
  message: string,
): Promise<Error> {
  let run: RunRecord | null = null;
  try {
    run = await loadRun(store);
  } catch {
    // The refusal says more than a failed read would.
  }
  const lines = run === null
    ? []
    : publishLines(await publishAfterWrite(ctx, run, env));
  return new Error([message, ...lines].join("\n"));
}

/**
 * Log a committed write: its own line, then the status that follows it, so
 * the write's output counts as reading status: the short status unless the
 * caller asked for the full one. The write is committed by then, so a
 * status that cannot be built is reported, not thrown.
 */
export async function logWrite(
  ctx: MethodContextLike,
  line: string,
  props: Record<string, unknown>,
  after: { store: RunStore; run: RunRecord; pinned: Pinned },
  env: Env,
  detail: OutputDetail | undefined,
  options: {
    /** Publishes this write already ran, before `lines`. */
    earlier?: PublishOutcome[];
    /** Lines after the write's own and its earlier publishes. */
    lines?: string[];
  } = {},
): Promise<void> {
  // Publish first, so the status below reads the cursor it moved.
  const fresh = await publishAfterWrite(ctx, after.run, env);
  // A write that published before its onEnter call (advance) says each
  // publish once: a second one that went the same way adds nothing.
  const earlier = options.earlier ?? [];
  const again = fresh.filter((o) =>
    !earlier.some((e) =>
      e.instance === o.instance && e.outcome === o.outcome &&
      o.outcome === "published"
    )
  );
  const published = [...earlier, ...again];
  const head = [
    line,
    ...publishLines(earlier),
    ...(options.lines ?? []),
    ...publishLines(again),
  ];
  const publish = published.length === 0 ? {} : { publish: published };
  let view: StatusView;
  try {
    view = await statusView(ctx, after.store, after.run, after.pinned, env);
  } catch (error) {
    ctx.logger.info("{summary}", {
      summary: `${head.join("\n")}\nstatus could not be read after this ` +
        `write: ${
          error instanceof Error ? error.message : String(error)
        }; run status`,
      ...props,
      ...publish,
    });
    return;
  }
  ctx.logger.info("{summary}", {
    summary: [...head, ...statusLines(view, detail ?? "short")].join("\n"),
    ...props,
    ...publish,
    status: loggedStatus(view),
  });
}

/** The dispatch usage a product write carries, read from its inputs; each
 * of dispatchId and usage needs the other. */
function productUsageFrom(
  args: { dispatchId?: number; usage?: unknown },
): ProductUsage | undefined {
  if (args.dispatchId === undefined && args.usage === undefined) {
    return undefined;
  }
  if (args.usage === undefined) {
    throw new Error(
      "dispatchId names the dispatch whose usage this write carries; give " +
        "usage too, or leave both out",
    );
  }
  if (args.dispatchId === undefined) {
    throw new Error(
      "usage needs dispatchId: the dispatch whose work this product is",
    );
  }
  const read = usageReportsFrom(args.usage);
  if (!read.ok) throw new Error(read.reason);
  return { dispatchId: args.dispatchId, reports: read.reports };
}

/** What a write says about a dispatch's usage once it is recorded. */
function usageLine(run: RunRecord, dispatchId: number): string {
  const dispatch = run.dispatches.find((d) => d.id === dispatchId);
  const u = dispatch === undefined ? undefined : dispatchUsage(dispatch);
  return `usage for dispatch ${dispatchId}` +
    (u === undefined ? "" : `: ${coverageText(u)}`);
}

export async function recordProductMethod(
  ctx: MethodContextLike,
  kind: ProductKind,
  args: {
    name: string;
    payload: Record<string, unknown> | string;
    expectedStage: string;
    expectedCycle: number;
    expectedEra: string;
    dispatchId?: number;
    usage?: unknown;
    onBehalfOf?: string;
    detail?: OutputDetail;
  },
  env: Env,
): Promise<MethodOutput> {
  const usage = productUsageFrom(args);
  const { store, handles, pinned } = await open(ctx, env);
  const result = await recordProduct(
    store,
    pinned.definition,
    expectedFrom(args),
    kind,
    args.name,
    payloadFrom(args.payload),
    actorOf(ctx, args.onBehalfOf),
    env,
    usage,
  );
  if (!result.ok && result.rejected) {
    throw await refusedAfterPublishing(
      ctx,
      store,
      env,
      `${kind} '${args.name}' was rejected and kept as retry feedback:\n${
        result.errors.join("\n")
      }` +
        (usage !== undefined
          ? `\nIts usage for dispatch ${usage.dispatchId} was not recorded: ` +
            "carry it on the fixed write, adding any further work, or " +
            "record_usage once the fix's usage is in"
          : ""),
    );
  }
  if (!result.ok) throw new Error(result.reason);
  await logWrite(
    ctx,
    `recorded ${kind} '${args.name}' version ${result.version}` +
      (usage !== undefined
        ? `; ${usageLine(result.run, usage.dispatchId)}`
        : "") +
      (kind === "evidence" &&
          (findStage(pinned.definition, result.run.stage)?.evidence ?? [])
            .some((e) => e.name === args.name && e.recordedBy === "person")
        ? noPersonLine(ctx, args.onBehalfOf, "person's evidence")
        : ""),
    { version: result.version, digest: result.digest },
    { store, run: result.run, pinned },
    env,
    args.detail,
  );
  return { dataHandles: handles };
}

/** Where a dispatch stage's result files go when no resultDir is given:
 * a new temporary directory, removed again if the dispatch is refused. */
export interface ResultDirs {
  make(): Promise<string>;
  remove(dir: string): Promise<void>;
  /** Whether a given resultDir is an existing directory. */
  exists(dir: string): Promise<boolean>;
}

export const defaultResultDirs: ResultDirs = {
  make: () => Deno.makeTempDir({ prefix: "stagecraft-" }),
  remove: (dir) => Deno.remove(dir),
  exists: async (dir) => {
    try {
      return (await Deno.stat(dir)).isDirectory;
    } catch {
      return false;
    }
  },
};

export async function dispatch(
  ctx: MethodContextLike,
  args: {
    expectedStage: string;
    expectedCycle: number;
    expectedEra: string;
    resultDir?: string;
    driverId?: string;
    supersedes?: number;
    onBehalfOf?: string;
    detail?: OutputDetail;
  },
  env: Env,
  resultDirs: ResultDirs = defaultResultDirs,
): Promise<MethodOutput> {
  const { store, handles, run, pinned } = await open(ctx, env);
  // Said before the packet is built: a held work item is refused for its
  // hold, whatever else would stop the dispatch.
  const held = heldRefusal(run, "dispatching");
  if (held !== null) throw new Error(held);
  const packet = buildDispatch(
    pinned.definition,
    run,
    await buildCelContext(run, store),
  );
  if (!packet.ready) {
    throw new Error(
      `stage '${packet.stage}' is not ready to dispatch:\n${
        packet.problems.join("\n")
      }`,
    );
  }
  // A relative path would be read against whichever directory each of
  // swamp, the subagent and the driver runs in; a typo would only show when
  // a subagent fails to write.
  if (packet.mode === "dispatch" && args.resultDir !== undefined) {
    if (!isAbsolute(args.resultDir)) {
      throw new Error(
        `resultDir '${args.resultDir}' must be an absolute path`,
      );
    }
    if (!await resultDirs.exists(args.resultDir)) {
      throw new Error(
        `resultDir '${args.resultDir}' is not an existing directory`,
      );
    }
  }
  const madeDir = packet.mode === "dispatch" && args.resultDir === undefined;
  const resultDir = packet.mode !== "dispatch"
    ? undefined
    : args.resultDir ?? await resultDirs.make();
  // Built inside the update from the id this dispatch will get, so the paths
  // recorded, the paths sent and the id returned agree.
  let subagentPrompts: SubagentPrompt[] = [];
  // A directory made for this dispatch is removed again on every path that
  // records nothing: a refusal (stale expectation, the dispatch cap) or a
  // store failure.
  let outcome: OpResult<number> | undefined;
  // Whether the refusal was a cap, judged on the run it saw.
  let refusedAtCap = false;
  const actor = actorOf(ctx, args.onBehalfOf);
  // The packet was built for the next id when the run was read; a dispatch
  // recorded since makes it stale (its inputs name that id).
  const lifecycle = {
    expectedId: packet.dispatchId,
    ...(args.driverId !== undefined ? { driverId: args.driverId } : {}),
    ...(args.supersedes !== undefined ? { supersedes: args.supersedes } : {}),
  };
  try {
    outcome = await update(store, (current) => {
      // A product recorded again since the packet was built: its reads, its
      // prompts and its _stagecraft input would name a version the run no
      // longer indexes. Judged only on a run the caller's view and the
      // packet's dispatch id still match, so a reset, a move or another
      // dispatch is refused below for what it is.
      const viewCurrent = checkExpected(current, expectedFrom(args)) === null &&
        checkExpectedId(current, packet.dispatchId) === null;
      const drifted = viewCurrent
        ? checkInjectedVersions(pinned.definition, packet, current)
        : null;
      if (drifted !== null) {
        refusedAtCap = false;
        return { ok: false, reason: drifted };
      }
      refusedAtCap = wouldRefuseAtCap(
        current,
        pinned.definition,
        expectedFrom(args),
        lifecycle,
        actor,
        env,
      );
      subagentPrompts = resultDir === undefined
        ? []
        : buildSubagentPrompts(pinned.definition, packet, {
          key: current.key,
          dispatchId: packet.dispatchId,
          resultDir,
        });
      return recordDispatch(
        current,
        pinned.definition,
        expectedFrom(args),
        {
          inputs: packet.inputs ?? packet.values,
          ...(packet.prompt !== undefined ? { prompt: packet.prompt } : {}),
          ...(packet.command !== undefined ? { command: packet.command } : {}),
          ...(packet.workflow !== undefined
            ? { workflow: packet.workflow }
            : {}),
          ...(packet.behavior !== undefined
            ? { behavior: packet.behavior }
            : {}),
          ...(subagentPrompts.length > 0 ? { subagentPrompts } : {}),
          ...lifecycle,
        },
        actor,
        env,
      );
    });
  } finally {
    if (outcome?.ok !== true && madeDir && resultDir !== undefined) {
      await resultDirs.remove(resultDir);
    }
  }
  if (!outcome.ok && refusedAtCap) {
    // The stop the cap makes is a person's: journal it, once, so the wait
    // is measured and the tracker hears of it. Refused (nothing written)
    // when the entry is parked already. The cap's refusal is still the
    // answer; a failure to write the park is reported after it.
    try {
      await update(
        store,
        (current) =>
          parkAtDispatchCap(
            current,
            pinned.definition,
            expectedFrom(args),
            actor,
            env,
            args.supersedes,
          ),
      );
    } catch (error) {
      throw new Error(
        `${outcome.reason}\n(the park could not be journaled: ${
          error instanceof Error ? error.message : String(error)
        })`,
      );
    }
    // The park is journaled: the ticket hears of the stop now.
    throw await refusedAfterPublishing(ctx, store, env, outcome.reason);
  }
  const recorded = unwrap(outcome);
  // The whole packet goes into the text, since a CLI caller sees only the
  // log message: the prompt as written, then everything else as JSON. A
  // dispatch stage shows each subagent's prompt instead, which starts with
  // the rendered prompt; that is what to send.
  // Where to read it again goes in the header, before any prompt, so a
  // driver sending the prompts as they are never sends it (swamp-club #5032).
  const header =
    `dispatch ${recorded.value} for stage '${packet.stage}' cycle ${packet.cycle}` +
    `\nto read this dispatch again, run stage --input detail=full; ` +
    "dispatch again starts another attempt and counts against the cap";
  // Its products' schemas are in each subagent prompt, so they are left out
  // of the packet printed above them.
  const products = packet.products.map(({ schema: _, ...rest }) => rest);
  const summary = subagentPrompts.length > 0
    ? header +
      `\npacket: ${
        packetText({ ...packet, prompt: undefined, products }, args.detail)
      }` +
      subagentPrompts.map((s, i) =>
        `\n${
          subagentPromptBlock(i + 1, subagentPrompts.length, s.skill, s.prompt)
        }`
      ).join("")
    : header +
      (packet.prompt !== undefined ? `\n${packet.prompt}` : "") +
      `\npacket: ${packetText({ ...packet, prompt: undefined }, args.detail)}`;
  // The status follows the last prompt's end line, so a driver sending the
  // prompts as they are never sends it.
  await logWrite(
    ctx,
    summary,
    {
      dispatchId: recorded.value,
      packet,
      ...(subagentPrompts.length > 0 ? { subagentPrompts } : {}),
    },
    { store, run: recorded.run, pinned },
    env,
    args.detail,
  );
  return { dataHandles: handles };
}

/**
 * A dispatch packet as text, the prompts aside. Full is the whole packet,
 * indented, as it always was. Short is one line of JSON without what the
 * driver already has or that says nothing: the work item's key, ready (a
 * dispatch that prints is ready), no problems, no checkpoint, and no let
 * values or injected reads when there are none. Product schemas stay: an
 * interactive stage's driver records against them.
 */
function packetText(
  packet: Omit<DispatchPacket, "products"> & { products: unknown[] },
  detail: OutputDetail | undefined,
): string {
  if (detail === "full") return JSON.stringify(packet, null, 2);
  const { workItem: _key, ready: _ready, ...rest } = packet;
  const short: Record<string, unknown> = { ...rest };
  if (packet.problems.length === 0) delete short.problems;
  if (packet.resume === null) delete short.resume;
  if (Object.keys(packet.values).length === 0) delete short.values;
  if (Object.keys(packet.reads).length === 0) delete short.reads;
  return JSON.stringify(short);
}

export async function recordUsageMethod(
  ctx: MethodContextLike,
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
  env: Env,
): Promise<MethodOutput> {
  const { store, handles, pinned } = await open(ctx, env);
  const reported = {
    subagent: args.subagent,
    totalTokens: args.totalTokens,
    inputTokens: args.inputTokens,
    outputTokens: args.outputTokens,
    cacheReadTokens: args.cacheReadTokens,
    cacheWriteTokens: args.cacheWriteTokens,
    toolUses: args.toolUses,
    durationMs: args.durationMs,
    model: args.model,
  };
  // Only what was reported: the stored usage is a strict object.
  const usage = Object.fromEntries(
    Object.entries(reported).filter(([, v]) => v !== undefined),
  ) as UsageReport;
  const recorded = unwrap(
    await update(store, (run) =>
      recordUsage(
        run,
        args.dispatchId,
        usage,
        actorOf(ctx, args.onBehalfOf),
        env,
      )),
  );
  await logWrite(
    ctx,
    `recorded ${usageLine(recorded.run, args.dispatchId)}` +
      (args.subagent !== undefined ? ` (subagent ${args.subagent})` : ""),
    {},
    { store, run: recorded.run, pinned },
    env,
    args.detail,
  );
  return { dataHandles: handles };
}

export async function recordOutcomeMethod(
  ctx: MethodContextLike,
  args: {
    dispatchId: number;
    outcome: DispatchOutcomeValue;
    reason?: string;
    onBehalfOf?: string;
    detail?: OutputDetail;
  },
  env: Env,
): Promise<MethodOutput> {
  const { store, handles, pinned } = await open(ctx, env);
  const recorded = unwrap(
    await update(store, (run) =>
      recordOutcome(
        run,
        args.dispatchId,
        args.outcome,
        args.reason,
        actorOf(ctx, args.onBehalfOf),
        env,
      )),
  );
  await logWrite(
    ctx,
    `dispatch ${args.dispatchId} ${args.outcome}`,
    {},
    { store, run: recorded.run, pinned },
    env,
    args.detail,
  );
  return { dataHandles: handles };
}

export async function recordCheckpointMethod(
  ctx: MethodContextLike,
  args: {
    dispatchId: number;
    payload: Record<string, unknown> | string;
    onBehalfOf?: string;
    detail?: OutputDetail;
  },
  env: Env,
): Promise<MethodOutput> {
  const { store, handles, pinned } = await open(ctx, env);
  const recorded = unwrap(
    await writeCheckpoint(
      store,
      args.dispatchId,
      payloadFrom(args.payload),
      actorOf(ctx, args.onBehalfOf),
      env,
    ),
  );
  await logWrite(
    ctx,
    `recorded checkpoint version ${recorded.value} for dispatch ${args.dispatchId}`,
    { version: recorded.value },
    { store, run: recorded.run, pinned },
    env,
    args.detail,
  );
  return { dataHandles: handles };
}

/**
 * The open dispatches of the current stage entry, optionally one driver's: a
 * read, for a driver's scan at startup and on an interval. An open dispatch
 * under its own id that it is not running is dead; it dispatches again with
 * supersedes.
 */
export async function openDispatchesMethod(
  ctx: MethodContextLike,
  args: { driverId?: string },
  env: Env,
): Promise<MethodOutput> {
  const { run } = await open(ctx, env);
  const listed = openDispatches(run, args.driverId).map((d) => ({
    id: d.id,
    at: d.at,
    ...(d.driverId !== undefined ? { driverId: d.driverId } : {}),
    ...(d.mode !== undefined ? { mode: d.mode } : {}),
    ...(d.checkpoint !== undefined
      ? { checkpointVersion: d.checkpoint.version }
      : {}),
  }));
  const whose = args.driverId !== undefined
    ? ` for driver '${args.driverId}'`
    : "";
  ctx.logger.info("{summary}", {
    summary: listed.length === 0
      ? `no open dispatches${whose} in stage '${run.stage}' cycle ${
        currentCycle(run)
      }`
      : `open dispatches${whose} in stage '${run.stage}' cycle ${
        currentCycle(run)
      }:\n` +
        listed.map((d) =>
          `  dispatch ${d.id} at ${d.at}` +
          (d.driverId !== undefined ? ` by '${d.driverId}'` : "") +
          (d.checkpointVersion !== undefined
            ? `, checkpoint version ${d.checkpointVersion}`
            : "")
        ).join("\n"),
    open: listed,
  });
  return { dataHandles: [] };
}

export async function decide(
  ctx: MethodContextLike,
  decision: "approve" | "decline",
  args: {
    gateId: string;
    note?: string;
    expectedStage: string;
    expectedCycle: number;
    expectedEra: string;
    onBehalfOf?: string;
    detail?: OutputDetail;
  },
  env: Env,
): Promise<MethodOutput> {
  const { store, handles, pinned } = await open(ctx, env);
  const recorded = unwrap(
    await update(store, (run) =>
      recordApproval(
        run,
        pinned.definition,
        expectedFrom(args),
        {
          gateId: args.gateId,
          decision,
          ...(args.note !== undefined ? { note: args.note } : {}),
        },
        actorOf(ctx, args.onBehalfOf),
        env,
      )),
  );
  await logWrite(
    ctx,
    `${decision === "approve" ? "approved" : "declined"} '${args.gateId}' ` +
      `(decision ${recorded.value})` +
      noPersonLine(ctx, args.onBehalfOf, "decision"),
    {},
    { store, run: recorded.run, pinned },
    env,
    args.detail,
  );
  return { dataHandles: handles };
}

export async function grantOverrideMethod(
  ctx: MethodContextLike,
  args: {
    kind: "cycle" | "dispatch";
    stage?: string;
    note?: string;
    expectedStage: string;
    expectedCycle: number;
    expectedEra: string;
    onBehalfOf?: string;
    detail?: OutputDetail;
  },
  env: Env,
): Promise<MethodOutput> {
  if (args.kind === "cycle" && args.stage === undefined) {
    throw new Error(
      "a cycle override names the stage it is for: --input stage=<id>",
    );
  }
  const { store, handles, pinned } = await open(ctx, env);
  const input = args.kind === "cycle"
    ? { kind: "cycle" as const, stage: args.stage as string, note: args.note }
    : { kind: "dispatch" as const, note: args.note };
  const granted = unwrap(
    await update(store, (run) =>
      grantOverride(
        run,
        pinned.definition,
        expectedFrom(args),
        input,
        actorOf(ctx, args.onBehalfOf),
        env,
      )),
  );
  await logWrite(
    ctx,
    `granted ${args.kind} override ${granted.value}` +
      noPersonLine(ctx, args.onBehalfOf, "override"),
    {},
    { store, run: granted.run, pinned },
    env,
    args.detail,
  );
  return { dataHandles: handles };
}

export async function advanceMethod(
  ctx: MethodContextLike,
  args: {
    transition: string;
    confirm?: boolean;
    expectedStage: string;
    expectedCycle: number;
    expectedEra: string;
    onBehalfOf?: string;
    detail?: OutputDetail;
  },
  env: Env,
): Promise<MethodOutput> {
  const { store, handles, pinned } = await open(ctx, env);
  const gates = makeGateEvaluator(pinned.definition, store, env);
  // Whether the exit taken is a person's (manual or global), judged on the
  // run the advance commits from.
  let personsExit = false;
  const moved = unwrap(
    await update(store, (run) => {
      const from = findStage(pinned.definition, run.stage);
      const taken = from === undefined
        ? undefined
        : transitionsFrom(pinned.definition, from).find((t) =>
          t.name === args.transition
        );
      personsExit = taken !== undefined &&
        (taken.manual === true ||
          (pinned.definition.globalTransitions ?? []).some((t) =>
            t.name === taken.name
          ));
      return advance(
        run,
        pinned.definition,
        expectedFrom(args),
        { transition: args.transition, manualConfirmed: args.confirm === true },
        gates,
        actorOf(ctx, args.onBehalfOf),
        env,
      );
    }),
  );
  // A terminal stage's onEnter call runs once the finish is committed, after
  // a publish, so the ticket is current when it runs (swamp-club #5095).
  let after = moved.run;
  const options: { earlier?: PublishOutcome[]; lines?: string[] } = {};
  if (
    onEnterDue(moved.run, pinned.definition) !== null &&
    (env as WriteEnv).onEnter !== undefined
  ) {
    options.earlier = await publishAfterWrite(ctx, moved.run, env);
    const ran = await runOnEnter(ctx, store, moved.run, pinned, env);
    after = ran.run;
    options.lines = [ran.line];
  }
  await logWrite(
    ctx,
    `took '${args.transition}' to stage '${moved.run.stage}' cycle ${
      currentCycle(moved.run)
    }` + (moved.run.status === "terminal" ? " (finished)" : "") +
      (personsExit ? noPersonLine(ctx, args.onBehalfOf, "exit") : ""),
    expectationProps(after),
    { store, run: after, pinned },
    env,
    args.detail,
    options,
  );
  return { dataHandles: lastOfEach(handles) };
}

/** The call the run-on-enter workflow runs, as data its steps read. Every
 * field is present, empty when unused, so a step's guard can test it. */
export interface PreparedOnEnter {
  due: boolean;
  key: string;
  target: string;
  workflow: string;
  behavior: string;
  method: string;
  inputs: Record<string, unknown>;
  /** Why the call cannot run, when it is due but cannot be built. */
  problem: string;
}

/**
 * run_on_enter prepare=true: write the due call for the run-on-enter
 * workflow, which runs it at top level, where a v3 datastore's one writer is
 * the workflow itself. A call that cannot be built is journaled as failed,
 * as a run journals it, and the record names the problem, so the workflow
 * runs nothing.
 */
async function prepareOnEnter(
  ctx: MethodContextLike,
  store: RunStore,
  handles: unknown[],
  run: RunRecord,
  pinned: Pinned,
  due: ReturnType<typeof onEnterDue>,
  env: Env,
): Promise<MethodOutput> {
  const prepared: PreparedOnEnter = {
    due: false,
    key: onEnterKey(run),
    target: "",
    workflow: "",
    behavior: "",
    method: "",
    inputs: {},
    problem: "",
  };
  if (due !== null) {
    const built = buildOnEnter(
      due.spec,
      await buildCelContext(run, store),
      onEnterInput(run, pinned.definition, due.key),
    );
    prepared.target = built.target;
    if (built.ok) {
      prepared.due = true;
      prepared.workflow = built.call.workflow ?? "";
      prepared.behavior = built.call.behavior?.behaviorIdOrName ?? "";
      prepared.method = built.call.behavior?.methodName ?? "";
      prepared.inputs = built.call.inputs;
    } else {
      prepared.problem = built.problems.join("; ");
      // Journaled as a run would journal it, so status says why.
      unwrap(
        await update(store, (current) =>
          recordOnEnter(
            current,
            pinned.definition,
            {
              key: due.key,
              target: built.target,
              outcome: "failed",
              reason: prepared.problem,
            },
            actorOf(ctx),
            env,
          )),
      );
    }
  }
  const write = (ctx as {
    writeResource?: (
      spec: string,
      name: string,
      data: Record<string, unknown>,
    ) => Promise<unknown>;
  }).writeResource;
  if (write === undefined) {
    throw new Error("this method context cannot write the prepared call");
  }
  handles.push(
    await write.call(
      ctx,
      ON_ENTER_CALL_SPEC,
      ON_ENTER_CALL_SPEC,
      prepared as unknown as Record<string, unknown>,
    ),
  );
  ctx.logger.info("{summary}", {
    summary: prepared.due
      ? `prepared onEnter ${prepared.target} for '${prepared.key}'`
      : prepared.problem !== ""
      ? `onEnter ${prepared.target} cannot run: ${prepared.problem}`
      : `no onEnter call is due for '${run.key}'; nothing to run`,
    due: prepared.due,
  });
  return { dataHandles: lastOfEach(handles) };
}

/** What a terminal stage's onEnter call is given in _stagecraft. */
function onEnterInput(
  run: RunRecord,
  definition: FactoryDefinition,
  key: string,
): OnEnterStagecraftInput {
  const cycle = currentCycle(run);
  let transition: string | null = null;
  for (let i = run.journal.length - 1; i >= 0; i--) {
    const e = run.journal[i];
    if (
      e.type === "advanced" && e.era === run.era && e.to === run.stage &&
      e.toCycle === cycle
    ) {
      transition = e.transition;
      break;
    }
  }
  const ref = run.externalRefs[run.tracker.kind];
  return {
    workItem: run.key,
    factory: run.factory,
    stage: run.stage,
    cycle,
    transition,
    trackerStatus: findStage(definition, run.stage)?.tracker?.status ?? null,
    ticket: ref === undefined ? null : {
      tracker: run.tracker.instance,
      kind: run.tracker.kind,
      ref,
    },
    idempotencyKey: key,
  };
}

/**
 * Run the work item's due onEnter call and journal how it went (swamp-club
 * #5095). The caller has checked one is due. Never throws for the call's
 * sake: a call that cannot be built or fails is journaled as failed; only a
 * journal write that fails throws, which the caller reports.
 */
async function runOnEnter(
  ctx: MethodContextLike,
  store: RunStore,
  run: RunRecord,
  pinned: Pinned,
  env: Env,
): Promise<{ run: RunRecord; line: string; outcome: OnEnterRun }> {
  const due = onEnterDue(run, pinned.definition);
  if (due === null) throw new Error("no onEnter call is due");
  const runner = (env as WriteEnv).onEnter;
  let target = due.spec.workflow !== undefined
    ? `workflow ${due.spec.workflow.name}`
    : `behavior ${due.spec.behavior!.behaviorIdOrName} ${
      due.spec.behavior!.methodName
    }`;
  let outcome: OnEnterRun;
  try {
    const built = buildOnEnter(
      due.spec,
      await buildCelContext(run, store),
      onEnterInput(run, pinned.definition, due.key),
    );
    target = built.target;
    if (!built.ok) {
      outcome = { outcome: "failed", reason: built.problems.join("; ") };
    } else if (runner === undefined) {
      outcome = {
        outcome: "not_run",
        reason: "nothing in this process runs onEnter calls",
      };
    } else {
      const repoDir = (ctx as { repoDir?: unknown }).repoDir;
      const runModel = (ctx as { runModel?: RunModel }).runModel;
      outcome = await runner({
        call: built.call,
        workItem: run.key,
        ...(runModel === undefined
          ? {}
          : { runModel: runModel.bind(ctx) as RunModel }),
        repoDir: typeof repoDir === "string" && repoDir !== ""
          ? repoDir
          : undefined,
      });
    }
  } catch (error) {
    outcome = {
      outcome: "failed",
      reason: error instanceof Error ? error.message : String(error),
    };
  }
  const line = onEnterLine(target, outcome, run.key);
  let recorded: OpResult<string>;
  try {
    recorded = await update(store, (current) =>
      recordOnEnter(
        current,
        pinned.definition,
        {
          key: due.key,
          target,
          outcome: outcome.outcome,
          ...(outcome.reason !== undefined ? { reason: outcome.reason } : {}),
        },
        actorOf(ctx),
        env,
      ));
  } catch (error) {
    // The finish is committed and the call ran: a journal write that fails
    // now (a datastore or lock error) is reported, never thrown, so the
    // write still prints its line and status.
    recorded = {
      ok: false,
      reason: error instanceof Error ? error.message : String(error),
    };
  }
  if (!recorded.ok) {
    // Another writer recorded this entry's call meanwhile, or moved the
    // work item on: the call ran, so say so, and why it is not journaled.
    return {
      run: await loadRun(store).catch(() => null) ?? run,
      line: `${line}\nonEnter not journaled: ${recorded.reason}`,
      outcome,
    };
  }
  return { run: recorded.run, line, outcome };
}

/**
 * run_on_enter: run a finished work item's onEnter call again, when it has
 * not succeeded for the stage entry the work item is in (swamp-club #5095).
 * With nothing due it runs nothing and says why, so running it twice is
 * safe. `record` journals an outcome the caller ran itself (the shipped
 * run-on-enter workflow, which runs the call at top level) for `key`.
 */
export async function runOnEnterMethod(
  ctx: MethodContextLike,
  args: {
    prepare?: boolean;
    record?: "succeeded" | "failed";
    key?: string;
    reason?: string;
    detail?: OutputDetail;
  },
  env: Env,
): Promise<MethodOutput> {
  const { store, handles, run, pinned } = await open(ctx, env);
  const due = onEnterDue(run, pinned.definition);
  if (args.prepare === true) {
    return await prepareOnEnter(ctx, store, handles, run, pinned, due, env);
  }
  if (due === null) {
    const stage = findStage(pinned.definition, run.stage);
    const last = lastOnEnter(run);
    ctx.logger.info("{summary}", {
      summary: run.status !== "terminal"
        ? `'${run.key}' has not finished: onEnter runs when it enters a ` +
          "terminal stage that declares one; nothing ran"
        : stage?.onEnter === undefined
        ? `stage '${run.stage}' declares no onEnter; nothing ran`
        : `onEnter ${last?.target ?? ""} already succeeded for ` +
          `'${onEnterKey(run)}' at ${last?.at ?? "an earlier run"}; ` +
          "nothing ran",
      due: false,
    });
    return { dataHandles: lastOfEach(handles) };
  }
  if (args.record !== undefined) {
    if (args.key === undefined) {
      throw new Error("record needs the key the call was run with");
    }
    const built = buildOnEnter(
      due.spec,
      await buildCelContext(run, store),
      onEnterInput(run, pinned.definition, due.key),
    );
    const recorded = unwrap(
      await update(store, (current) =>
        recordOnEnter(
          current,
          pinned.definition,
          {
            key: args.key!,
            target: built.target,
            outcome: args.record!,
            ...(args.reason !== undefined ? { reason: args.reason } : {}),
          },
          actorOf(ctx),
          env,
        )),
    );
    await logWrite(
      ctx,
      `recorded onEnter ${built.target} ${args.record}`,
      { due: args.record !== "succeeded" },
      { store, run: recorded.run, pinned },
      env,
      args.detail,
    );
    return { dataHandles: lastOfEach(handles) };
  }
  const ran = await runOnEnter(ctx, store, run, pinned, env);
  await logWrite(
    ctx,
    ran.line,
    { due: ran.outcome.outcome !== "succeeded" },
    { store, run: ran.run, pinned },
    env,
    args.detail,
  );
  return { dataHandles: lastOfEach(handles) };
}

export async function resetMethod(
  ctx: MethodContextLike,
  args: {
    confirm: string;
    repin?: boolean;
    expectedStage: string;
    expectedCycle: number;
    expectedEra: string;
    onBehalfOf?: string;
    detail?: OutputDetail;
    snapshotVersion?: number;
  },
  env: Env,
): Promise<MethodOutput> {
  if (args.confirm !== "reset") {
    throw new Error(
      "reset starts the work item over in a new era; pass --input confirm=reset",
    );
  }
  const { store, base, handles, run, pinned } = await open(ctx, env);
  // Check the expectation before writing a new pin.
  const current = expectedOf(run);
  const expected = expectedFrom(args);
  if (
    current.stage !== expected.stage || current.cycle !== expected.cycle ||
    current.era !== expected.era
  ) {
    unwrap(
      reset(
        run,
        pinned.definition,
        expected,
        actorOf(ctx, args.onBehalfOf),
        env,
      ),
    );
  }
  let definition = pinned.definition;
  let repinned: { digest: string; version: number } | undefined;
  let commitStore = store;
  if (args.repin === true) {
    const loaded = await loadFactory(ctx, pinned.factory, pinOptions(args));
    definition = loaded.definition;
    repinned = await pin(ctx, handles, pinned.factory, definition, loaded);
    // The reset commits under the newly pinned factory definition.
    commitStore = committing(ctx, base, handles, definition, env);
  }
  const result = unwrap(
    await update(
      commitStore,
      (latest) =>
        reset(
          latest,
          definition,
          expected,
          actorOf(ctx, args.onBehalfOf),
          env,
          repinned,
        ),
    ),
  );
  await logWrite(
    ctx,
    `reset: new era ${result.value} at stage '${result.run.stage}'` +
      (repinned !== undefined ? ` with definition ${repinned.digest}` : "") +
      noPersonLine(ctx, args.onBehalfOf, "reset"),
    expectationProps(result.run),
    {
      store: commitStore,
      run: result.run,
      pinned: {
        factory: pinned.factory,
        digest: repinned?.digest ?? pinned.digest,
        definition,
      },
    },
    env,
    args.detail,
  );
  return { dataHandles: handles };
}

/**
 * Adopt the factory's current definition where the work item stands: same
 * era, stage and cycle, with what it recorded kept (swamp-club #5530). The
 * preview (repin_preview.ts) is printed first; dryRun stops there, writing
 * nothing to the work item. Otherwise the new copy is pinned first and the run
 * committed last under the new definition, so the exits a person holds are
 * noted again under its gates, and an interrupted repin leaves an unused copy,
 * as a repinning reset does.
 */
export async function repinMethod(
  ctx: MethodContextLike,
  args: {
    dryRun?: boolean;
    expectedStage: string;
    expectedCycle: number;
    expectedEra: string;
    onBehalfOf?: string;
    detail?: OutputDetail;
    snapshotVersion?: number;
  },
  env: Env,
): Promise<MethodOutput> {
  const { store, base, handles, run, pinned } = await open(ctx, env);
  const expected = expectedFrom(args);
  const stale = checkExpected(run, expected);
  if (stale !== null) throw new Error(stale);
  const loaded = await loadFactory(ctx, pinned.factory, pinOptions(args));
  const definition = loaded.definition;
  const digest = await digestOf(definition);
  const preview = await repinPreview(
    run,
    pinned.definition,
    definition,
    { digest },
    expected,
    store,
    env,
  );
  if (await sameRules(pinned, digest)) preview.current = true;
  const lines = previewLines(preview, args.dryRun === true);
  const props = {
    ...expectationProps(run),
    repin: {
      from: preview.from,
      to: preview.to,
      current: preview.current,
      refusal: preview.refusal,
    },
  };
  if (preview.current) {
    ctx.logger.info("{summary}", { summary: lines.join("\n"), ...props });
    return { dataHandles: [] };
  }
  if (preview.refusal !== null) {
    // A dry run that would be refused fails too, after its preview, so a
    // workflow's dry run shows the item as refused (swamp-club #5530).
    if (args.dryRun === true) {
      ctx.logger.info("{summary}", { summary: lines.join("\n"), ...props });
    }
    throw new Error(`repin refused: ${preview.refusal}`);
  }
  if (args.dryRun === true) {
    ctx.logger.info("{summary}", { summary: lines.join("\n"), ...props });
    return { dataHandles: [] };
  }
  const to = await pin(ctx, handles, pinned.factory, definition, loaded);
  const commitStore = committing(ctx, base, handles, definition, env);
  const actor = actorOf(ctx, args.onBehalfOf);
  const result = unwrap(
    await update(commitStore, async (latest) =>
      repin(
        latest,
        definition,
        expected,
        actor,
        env,
        to,
        (await currentProductProblems(latest, definition, store)).invalid,
      )),
  );
  await logWrite(
    ctx,
    lines.join("\n") +
      `\nrepinned: now on definition ${to.digest} at stage ` +
      `'${result.run.stage}' cycle ${currentCycle(result.run)}` +
      noPersonLine(ctx, args.onBehalfOf, "repin"),
    expectationProps(result.run),
    {
      store: commitStore,
      run: result.run,
      pinned: { factory: pinned.factory, digest: to.digest, definition },
    },
    env,
    args.detail,
  );
  return { dataHandles: lastOfEach(handles) };
}

export async function retargetMethod(
  ctx: MethodContextLike,
  args: {
    externalRefs: Record<string, string> | string;
    reason: string;
    expectedStage: string;
    expectedCycle: number;
    expectedEra: string;
    onBehalfOf?: string;
    detail?: OutputDetail;
  },
  env: Env,
): Promise<MethodOutput> {
  const externalRefs = externalRefsFrom(args.externalRefs);
  // Commits through the committing store like every write: CEL reads
  // item.externalRefs, so the awaiting event and metrics are recomputed.
  const { store, handles, pinned } = await open(ctx, env);
  const moved = unwrap(
    await update(store, (run) =>
      retarget(
        run,
        expectedFrom(args),
        { externalRefs, reason: args.reason },
        actorOf(ctx, args.onBehalfOf),
        env,
      )),
  );
  await logWrite(
    ctx,
    `retargeted to ${JSON.stringify(moved.value)}` +
      noPersonLine(ctx, args.onBehalfOf, "retarget"),
    expectationProps(moved.run),
    { store, run: moved.run, pinned },
    env,
    args.detail,
  );
  return { dataHandles: handles };
}

/** The expectation a hold or release was given: all three of
 * expectedStage, expectedCycle and expectedEra, or none (a hold moves
 * nothing, so it may be written without reading status first). */
function optionalExpected(args: {
  expectedStage?: string;
  expectedCycle?: number;
  expectedEra?: string;
}): Expected | undefined {
  const given = [args.expectedStage, args.expectedCycle, args.expectedEra]
    .filter((v) => v !== undefined).length;
  if (given === 0) return undefined;
  if (given < 3) {
    throw new Error(
      "pass all of expectedStage, expectedCycle and expectedEra, or none",
    );
  }
  return {
    stage: args.expectedStage!,
    cycle: args.expectedCycle!,
    era: args.expectedEra!,
  };
}

/** Hold the work item where it is, for a person's reason (swamp-club #5564). */
export async function holdMethod(
  ctx: MethodContextLike,
  args: {
    reason: string;
    expectedStage?: string;
    expectedCycle?: number;
    expectedEra?: string;
    onBehalfOf?: string;
    detail?: OutputDetail;
  },
  env: Env,
): Promise<MethodOutput> {
  const expected = optionalExpected(args);
  const { store, handles, run, pinned } = await open(ctx, env);
  const actor = actorOf(ctx, args.onBehalfOf);
  // The same reason again writes nothing: judged on the run as read, and
  // again in the write.
  const dry = hold(run, args.reason, expected, actor, env);
  if (dry.ok && !dry.value) {
    await logWrite(
      ctx,
      "already held for this reason; nothing written",
      {},
      { store, run, pinned },
      env,
      args.detail,
    );
    return { dataHandles: handles };
  }
  const held = unwrap(
    await update(
      store,
      (current) => hold(current, args.reason, expected, actor, env),
    ),
  );
  await logWrite(
    ctx,
    // Another write may have held it for this reason since it was read.
    (held.value ? "held" : "already held for this reason; nothing written") +
      noPersonLine(ctx, args.onBehalfOf, "hold"),
    expectationProps(held.run),
    { store, run: held.run, pinned },
    env,
    args.detail,
  );
  return { dataHandles: handles };
}

/** Release a held work item (swamp-club #5564). */
export async function releaseMethod(
  ctx: MethodContextLike,
  args: {
    expectedStage?: string;
    expectedCycle?: number;
    expectedEra?: string;
    onBehalfOf?: string;
    detail?: OutputDetail;
  },
  env: Env,
): Promise<MethodOutput> {
  const expected = optionalExpected(args);
  const { store, handles, run, pinned } = await open(ctx, env);
  const actor = actorOf(ctx, args.onBehalfOf);
  const dry = release(run, expected, actor, env);
  if (dry.ok && !dry.value) {
    await logWrite(
      ctx,
      "not held; nothing written",
      {},
      { store, run, pinned },
      env,
      args.detail,
    );
    return { dataHandles: handles };
  }
  const released = unwrap(
    await update(store, (current) => release(current, expected, actor, env)),
  );
  await logWrite(
    ctx,
    // Another write may have released it since it was read.
    (released.value ? "released" : "not held; nothing written") +
      noPersonLine(ctx, args.onBehalfOf, "release"),
    expectationProps(released.run),
    { store, run: released.run, pinned },
    env,
    args.detail,
  );
  return { dataHandles: handles };
}

/** Two externalRefs maps with the same keys and values. */
function sameRefMap(
  a: Record<string, string>,
  b: Record<string, string>,
): boolean {
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length &&
    keys.every((k) => Object.hasOwn(b, k) && a[k] === b[k]);
}

/**
 * The rebind method: move the work item to the tracker its factory is bound
 * to now (DESIGN.md, "Rebinding"). `tracker` names that instance, so the
 * caller and the factory agree on where the work goes: it is refused unless
 * the factory's tracker argument names it, and the binding passes the check
 * validate and start make, against the kind the factory's current definition
 * names. The pinned definition stays: a rebind changes where the work item
 * reports, not its stages.
 */
export async function rebindMethod(
  ctx: MethodContextLike,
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
  env: Env,
): Promise<MethodOutput> {
  const externalRefs = externalRefsFrom(args.externalRefs);
  const { store, handles, run, pinned } = await open(ctx, env);
  const definition = await loadFactoryStructure(ctx, run.factory);
  const tracker = await resolveTrackerBinding(ctx, run.factory, definition);
  if (tracker.instance !== args.tracker) {
    throw new Error(
      `factory '${run.factory}' is bound to tracker '${tracker.instance}', ` +
        `not '${args.tracker}': rebind moves a work item to the tracker its ` +
        "factory is bound to; change the factory's tracker argument first",
    );
  }
  // Run again after it landed (the rebind workflow re-run to retry its
  // publishes): nothing to write.
  if (
    run.tracker.instance === tracker.instance &&
    sameRefMap(run.externalRefs, externalRefs)
  ) {
    ctx.logger.info("{summary}", {
      summary: `'${run.key}' already reports to tracker ` +
        `'${tracker.instance}' with these externalRefs; nothing was written`,
    });
    return { dataHandles: handles };
  }
  const moved = unwrap(
    await update(store, (current) =>
      rebind(
        current,
        expectedFrom(args),
        { tracker, externalRefs, reason: args.reason },
        actorOf(ctx, args.onBehalfOf),
        env,
      )),
  );
  await logWrite(
    ctx,
    `rebound to tracker '${moved.value.tracker.instance}' with ` +
      JSON.stringify(moved.value.externalRefs) +
      noPersonLine(ctx, args.onBehalfOf, "rebind"),
    expectationProps(moved.run),
    { store, run: moved.run, pinned },
    env,
    args.detail,
  );
  return { dataHandles: handles };
}

/**
 * The summary method: the work item's timeline and metrics as markdown,
 * rendered from the run and its pinned factory definition. A read; the summary
 * report persists the same rendering after it.
 */
export async function summary(
  ctx: MethodContextLike,
  env: Env,
): Promise<MethodOutput> {
  const { run, pinned } = await open(ctx, env);
  const built = buildSummary(run, pinned.definition);
  ctx.logger.info("{summary}", {
    summary: built.markdown,
    metrics: built.metrics,
  });
  return { dataHandles: [] };
}

/**
 * Rewrite the derived metrics record from the run when it is missing, behind
 * or differs from what the run gives now: after a failed metrics write, for a
 * work item that has not committed since metrics were introduced, or for a
 * record written before fields were added to its schema version. Writes
 * nothing when it is level. Metrics are a pure function of the run, so a
 * level record is equal to the computed one, compared as canonical JSON.
 */
export async function rebuildMetrics(
  ctx: MethodContextLike,
  env: Env,
): Promise<MethodOutput> {
  const { handles, run, pinned } = await open(ctx, env);
  const stored = await ctx.readResource?.(METRICS_NAME) ?? null;
  const current = computeMetrics(run, pinned.definition);
  if (stored !== null && canonicalJson(stored) === canonicalJson(current)) {
    ctx.logger.info("{summary}", {
      summary:
        `metrics are up to date at journal version ${current.journalVersion}`,
    });
    return { dataHandles: [] };
  }
  await writeMetrics(ctx, handles, run, pinned.definition);
  ctx.logger.info("{summary}", {
    summary: `rebuilt metrics at journal version ${current.journalVersion}` +
      (stored === null
        ? " (there were none)"
        : stored.journalVersion === current.journalVersion
        ? " (they were at the same version, written before fields were added)"
        : ` (they were at ${String(stored.journalVersion)})`),
  });
  return { dataHandles: handles };
}
