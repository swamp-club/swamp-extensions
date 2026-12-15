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
import { DefinitionSchema } from "../_lib/engine/definition_schema.ts";
import {
  upgradeFactoryArguments,
  upgradeOrPass,
} from "../_lib/engine/definition_upgrade.ts";
import { systemEnv } from "../_lib/engine/run_ops.ts";
import { stubIncludes } from "../_lib/engine/includes.ts";
import { SNAPSHOT_SPEC, SnapshotSchema } from "../_lib/engine/snapshot.ts";
import { SavedScenariosSchema } from "../_lib/engine/scenario.ts";
import {
  DRIVER_TURN_SPEC,
  type DriverTurnContext,
  driverTurnMethod,
  DriverTurnSchema,
} from "../_lib/engine/driver_turn.ts";
import {
  WAITING_SPEC,
  type WaitingContext,
  WaitingListSchema,
  waitingMethod,
} from "../_lib/engine/waiting.ts";
import {
  loadFactory,
  type MethodContextLike,
  PUBLISH_MODES,
  snapshotFactory,
  validateFactory,
} from "../_lib/engine/work_item_ops.ts";
import {
  STALE_PINS_SPEC,
  type StalePinsContext,
  stalePinsMethod,
  StalePinsSchema,
} from "../_lib/engine/stale_pins.ts";
import {
  checkProductsMethod,
  PRODUCT_CHECK_SPEC,
  ProductCheckSchema,
  type QueryContext,
} from "../_lib/engine/product_check.ts";

// ---------------------------------------------------------------------------
// The factory: a model instance whose globalArguments hold a team's factory
// definition, the tracker instance work items publish to, and the saved
// scenarios its validate method runs. There is one copy of the definition,
// in the factory's model definition. Work items read it when they start and
// pin a copy, so editing it never changes a running work item.
//
// swamp checks the globalArguments against this schema with schema.partial()
// before every method, and swamp behavior validate does too. partial() only
// makes the top-level keys optional, so a definition that is present gets the
// whole definition schema. The top level must stay a plain object with no
// refinement of its own: swamp falls back to checking key by key when it
// cannot call partial(). definition is optional because swamp behavior create
// checks the full schema whenever a --global-arg is given, and a factory is
// created with only its tracker before its definition is written in. The
// tracker's model type must be the one the definition's tracker kind needs;
// validate and start check it.
//
// definition and scenarios are marked as foreign template text: their
// {{name}} placeholders are stagecraft's, not swamp's, so swamp's template
// scan neither warns about them nor fails one whose name is a swamp
// namespace, such as {{run}}.
//
// A prompt or skill may be { file: <path> } (includes.ts): swamp checks the
// shape with each include stood in for by empty text, and stagecraft reads
// the file when it validates or pins the definition. The snapshot record
// holds the texts for work items started on enrolled workers.
//
// The methods read the definition from the factory's raw model definition,
// not swamp's evaluated globalArguments (work_item_ops.ts, loadFactory). The
// full check is the validate method (schema, tracker, graph analysis, saved
// scenarios), and its schema check runs again whenever a work item starts.
// A method never reads context.globalArgs.definition: that is the upgraded
// form swamp checked, not what was written.
//
// A definition at an older schemaVersion is upgraded by the same steps
// everywhere (definition_upgrade.ts). swamp writes the upgrade back to the
// factory's file through `upgrades` when one of its methods runs. swamp behavior
// validate checks globalArguments without running `upgrades` (swamp-club
// #3196), so the schema upgrades a definition before checking it, and accepts
// every version this runtime reads.
// ---------------------------------------------------------------------------

/** A factory's global arguments: its definition and its saved scenarios. */
export const FactoryArgumentsSchema = z.object({
  // Each included file stands as empty text here: swamp checks the shape;
  // stagecraft reads the files (validate, start) and checks their text.
  definition: z.preprocess(
    (raw, ctx) => stubIncludes(upgradeOrPass(raw, ctx)),
    DefinitionSchema,
  ).optional().meta({
    foreignTemplate: true,
    description: "The factory definition: its stages, transitions, gates " +
      "and prompts. Start from one of the skill's examples.",
  }),
  tracker: z.string().min(1).describe(
    "The tracker instance work items publish to, e.g. board: a model of the " +
      "type the definition's tracker kind needs (the built-in tracker, " +
      "@swamp/stagecraft/tracker, unless it names another)",
  ),
  publish: z.enum(PUBLISH_MODES).optional().describe(
    "after-write (the default): each work-item write publishes its events " +
      "to the tracker; manual: run @swamp/stagecraft/publish yourself",
  ),
  scenarios: SavedScenariosSchema.optional().meta({
    foreignTemplate: true,
    description: "Saved scenarios: work items walked through the " +
      "definition, which validate runs",
  }),
});

/**
 * The `@swamp/stagecraft/factory` model: holds a factory definition, and
 * validates and describes it.
 */
export const model = {
  // A string literal: swamp reads the type from the source without running
  // it. factory_test checks it equals FACTORY_TYPE.
  type: "@swamp/stagecraft/factory",
  version: "2026.12.14.4",
  globalArguments: FactoryArgumentsSchema,
  // Every entry runs the same function: it goes by the definition's own
  // schemaVersion, so it is right whichever typeVersion an instance is at,
  // and does nothing to a definition already current. A format change adds
  // an entry for its release (definition_upgrade.ts).
  upgrades: [
    {
      toVersion: "2026.10.08.1",
      description: "Upgrade the definition to the current schemaVersion",
      upgradeAttributes: (old: Record<string, unknown>) =>
        upgradeFactoryArguments(old),
    },
    {
      toVersion: "2026.10.09.1",
      description: "Definition schemaVersion 2: bindings become let and " +
        "passAsInputs (#3190)",
      upgradeAttributes: (old: Record<string, unknown>) =>
        upgradeFactoryArguments(old),
    },
    {
      toVersion: "2026.10.12.1",
      description: "Definition schemaVersion 3: a tracker kind may name " +
        "any tracker (#3274)",
      upgradeAttributes: (old: Record<string, unknown>) =>
        upgradeFactoryArguments(old),
    },
    {
      toVersion: "2026.11.05.1",
      description: "Definition schemaVersion 4: a stage may mark injected " +
        "products optional (#4163)",
      upgradeAttributes: (old: Record<string, unknown>) =>
        upgradeFactoryArguments(old),
    },
    {
      toVersion: "2026.11.05.2",
      description: "Definition schemaVersion 5: work mode method becomes " +
        "behavior (#3855)",
      upgradeAttributes: (old: Record<string, unknown>) =>
        upgradeFactoryArguments(old),
    },
    {
      toVersion: "2026.11.12.1",
      description: "The waiting method and its record (#3297); the " +
        "definition is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) =>
        upgradeFactoryArguments(old),
    },
    {
      toVersion: "2026.11.19.2",
      description: "The optional publish argument: work-item writes " +
        "publish to the tracker unless it is manual (#4916); the " +
        "definition is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) =>
        upgradeFactoryArguments(old),
    },
    {
      toVersion: "2026.11.20.5",
      description: "A prompt or skill may be { file: <path> }, and the " +
        "snapshot method and record (#4937); a definition is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) =>
        upgradeFactoryArguments(old),
    },
    {
      toVersion: "2026.12.10.1",
      description: "waiting leaves out work items a person holds unless " +
        "includeHeld, and its record counts them (#5564); a definition is " +
        "unchanged",
      upgradeAttributes: (old: Record<string, unknown>) =>
        upgradeFactoryArguments(old),
    },
    {
      toVersion: "2026.12.10.4",
      description: "The stale_pins method and its record (#5530); the " +
        "definition is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) =>
        upgradeFactoryArguments(old),
    },
    {
      toVersion: "2026.12.11.1",
      description: "The driver_turn method and its record (#5402); the " +
        "definition is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) =>
        upgradeFactoryArguments(old),
    },
    {
      toVersion: "2026.12.14.1",
      description: "Optional maxCycles on a stage exit (#5093), additive: " +
        "existing definitions read and digest unchanged",
      upgradeAttributes: (old: Record<string, unknown>) =>
        upgradeFactoryArguments(old),
    },
    {
      toVersion: "2026.12.14.3",
      description: "driver_turn skips held items in recheckBy, judges a " +
        "finished item's onEnter from the run record, and marks an item " +
        "whose result schema refuses drive's payload not drivable (#5746); " +
        "the definition is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) =>
        upgradeFactoryArguments(old),
    },
    {
      toVersion: "2026.12.14.4",
      description: "Add check_products, which lists work items whose run " +
        "record lost a product reference and writes the product-check " +
        "record (#5548); the definition is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) =>
        upgradeFactoryArguments(old),
    },
  ],
  resources: {
    [DRIVER_TURN_SPEC]: {
      description:
        "What the driver_turn method last read: every work item of the " +
        "factory whose next step is the driver's, as of asOf, and since " +
        "when. Not current past recheckBy, when a cooldown lifts.",
      schema: DriverTurnSchema,
      lifetime: "infinite" as const,
      // A copy of a moment; nobody needs its history.
      garbageCollection: 5,
    },
    [WAITING_SPEC]: {
      description:
        "What the waiting method last read: every work item of the factory " +
        "a person must act on, as of asOf. Not current past recheckBy, when " +
        "a cooldown lifts; run waiting again for a fresh answer.",
      schema: WaitingListSchema,
      lifetime: "infinite" as const,
      // A copy of a moment; nobody needs its history.
      garbageCollection: 5,
    },
    [STALE_PINS_SPEC]: {
      description:
        "What the stale_pins method last read: every active work item of " +
        "the factory pinned to an older definition than its current one, " +
        "where it stands, and whether repin would refuse it. The repin " +
        "workflow reads it.",
      schema: StalePinsSchema,
      lifetime: "infinite" as const,
      // A copy of a moment; nobody needs its history.
      garbageCollection: 5,
    },
    [PRODUCT_CHECK_SPEC]: {
      description:
        "What the check_products method last read: every active work item " +
        "of the factory whose run record and product payloads disagree " +
        "(a payload version nothing references, an indexed version that " +
        "cannot be read or whose stored digest differs), and what " +
        "repair_products would do.",
      schema: ProductCheckSchema,
      lifetime: "infinite" as const,
      // A copy of a moment; nobody needs its history.
      garbageCollection: 5,
    },
    [SNAPSHOT_SPEC]: {
      description: "The texts of the files the definition includes, for the " +
        "definition as written then: what a work item started on an " +
        "enrolled worker, with no repository, reads. Written only when the " +
        "files or the definition differ from the latest.",
      schema: SnapshotSchema,
      lifetime: "infinite" as const,
      display: false,
      // A run pins the texts it read, never the record, so old versions
      // are not needed.
      garbageCollection: 5,
    },
  },
  methods: {
    validate: {
      description:
        "Check the definition in full, analyse it as a graph, and report every problem with its path",
      kind: "read" as const,
      arguments: z.object({}),
      execute: (_args: Record<string, never>, context: MethodContextLike) =>
        validateFactory(context),
    },
    snapshot: {
      description:
        "Read the files the definition includes and write the snapshot a work item started on an enrolled worker reads, when it differs; run it where the repository is, in a step with no placement",
      // Like waiting: no lock on the factory, and it writes only its own
      // record, so a work item's start can run it.
      kind: "read" as const,
      arguments: z.object({
        quiet: z.boolean().optional().describe(
          "Log warnings only, not the summary: a work item's start that " +
            "brings the snapshot level says how it went itself",
        ),
      }),
      execute: (args: { quiet?: boolean }, context: MethodContextLike) =>
        snapshotFactory(context, args),
    },
    waiting: {
      description:
        "List every work item of this factory a person must act on: held by a person at an approval or decision, or parked until an override; the Board's answer, as one read, written as the waiting record. Work items a person put on hold are left out and counted, unless includeHeld",
      // A read: it takes no lock on the factory, runs no work-item method,
      // and writes only its own record.
      kind: "read" as const,
      arguments: z.object({
        includeHeld: z.stringbool().optional().describe(
          "List work items a person holds (method hold) too; by default " +
            "they are left out and counted",
        ),
      }),
      execute: (args: { includeHeld?: boolean }, context: WaitingContext) =>
        waitingMethod(context, systemEnv, args),
    },
    driver_turn: {
      description:
        "List every work item of this factory whose next step is the " +
        "driver's (advance, dispatch, finish an open dispatch, fix a packet, " +
        "run a finished stage's onEnter call), since when, and whether the " +
        "drive workflow acts on it, written as the driver-turn record a " +
        "sweep workflow reads. Work items a person holds are left out and " +
        "counted",
      // A read: it takes no lock on the factory, runs no work-item method,
      // and writes only its own record.
      kind: "read" as const,
      arguments: z.object({
        driverId: z.string().min(1).optional().describe(
          "The sweep's own driverId: a dispatch it left open (a run that " +
            "died) is listed as drivable, since drive supersedes only its " +
            "own",
        ),
      }),
      execute: (args: { driverId?: string }, context: DriverTurnContext) =>
        driverTurnMethod(context, systemEnv, args),
    },
    stale_pins: {
      description:
        "List every active work item of this factory pinned to an older definition than its current one, where it stands and whether repin would refuse it, written as the stale-pins record the repin workflow reads",
      // A read: it takes no lock on the factory, runs no work-item method,
      // and writes only its own record.
      kind: "read" as const,
      arguments: z.object({}),
      execute: (_args: Record<string, never>, context: StalePinsContext) =>
        stalePinsMethod(
          context,
          systemEnv,
          (ctx, name) => loadFactory(ctx, name),
        ),
    },
    check_products: {
      description:
        "List every active work item of this factory whose run record has lost a product reference (a payload version nothing in the run references), indexes a payload version that cannot be read, or indexes one whose stored digest differs; written as the product-check record, with the repair_products command for each",
      // A read: it takes no lock, runs no work-item method, and writes only
      // its own record.
      kind: "read" as const,
      arguments: z.object({}),
      execute: (_args: Record<string, never>, context: QueryContext) =>
        checkProductsMethod(context, systemEnv),
    },
  },
};
