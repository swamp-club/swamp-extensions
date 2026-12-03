// Copyright (C) 2026 Elder Swamp Club, Inc.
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

/**
 * `@swamp/video/obs`: OBS for @swamp/video.
 *
 * - `add-stage` adds @swamp/video/brand's studio look to one existing OBS
 *   scene over obs-websocket v5: the backdrop behind everything, the
 *   user's screen item in the screen rectangle, the webcam masked to a
 *   circle in a prefixed nested scene at the camera spot (the user's own
 *   webcam item hidden, not moved), and the looping ring around it. The
 *   ring and the mask are optional. Re-running sends only what differs.
 * - `remove-stage` takes all of it out and puts the screen and webcam items
 *   back as they were saved before the first change.
 *
 * Both refuse while OBS records or streams, and with `dryRun` they list
 * every change request and send none. They touch the named scene in the
 * current scene collection and never the profile.
 *
 * @module
 */

import { z } from "zod";
import { ConnectionArgs, withObs } from "./_lib/connection.ts";
import { type ObsContext, readLatest } from "./_lib/context.ts";
import { type Stage, StageSchema } from "./_lib/contract.ts";
import {
  type AddInput,
  applyChanges,
  type Change,
  checkAdd,
  checkRemove,
  describeChange,
  hasStageItems,
  observe,
  planAdd,
  planRemove,
  PREFIX,
  type Snapshot,
  snapshotStillFits,
  takeSnapshot,
} from "./_lib/stage_plan.ts";

const SavedItemSchema = z.object({
  sceneItemId: z.number(),
  sourceName: z.string(),
  sceneItemIndex: z.number(),
  sceneItemEnabled: z.boolean(),
  transform: z.record(z.string(), z.unknown()),
});

const SnapshotSchema = z.object({
  collection: z.string(),
  sceneName: z.string(),
  active: z.boolean(),
  screen: SavedItemSchema,
  webcam: SavedItemSchema,
  savedAt: z.string(),
});

const RunSchema = z.object({
  method: z.enum(["add-stage", "remove-stage"]),
  collection: z.string(),
  sceneName: z.string(),
  dryRun: z.boolean(),
  ring: z.boolean().optional(),
  mask: z.boolean().optional(),
  /** Every change request, sent or (on a dry run) not. */
  changes: z.array(z.string()),
  warnings: z.array(z.string()),
  ranAt: z.string(),
});

const SceneName = z.string().min(1).describe(
  "The OBS scene to change, in the current scene collection",
);
const DryRun = z.boolean().default(false).describe(
  "List every change request and send none (only Get requests are sent)",
);

const AddArgs = z.object({
  sceneName: SceneName,
  screenSource: z.string().min(1).describe(
    "The screen-capture source in that scene, moved to the screen rectangle",
  ),
  webcamSource: z.string().min(1).describe(
    "The webcam source in that scene; its item is hidden and a masked copy placed at the camera spot",
  ),
  brand: z.string().default("video-brand").describe(
    "The @swamp/video/brand instance whose latest stage (from its stage method) to add",
  ),
  ring: z.boolean().default(true).describe(
    "Add the looping ring around the webcam; false removes one added before",
  ),
  mask: z.boolean().default(true).describe(
    "Cut the webcam to a circle; false leaves it a square",
  ),
  dryRun: DryRun,
});

const RemoveArgs = z.object({
  sceneName: SceneName,
  dryRun: DryRun,
});

function slug(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "").slice(0, 40) || "x";
}

/**
 * The key in a scene's snapshot and run data names (`snapshot-<key>`,
 * `run-<key>`): readable, with no `/`, `\` or `..`, and a hash so names
 * that read alike stay apart.
 */
export async function sceneKey(
  collection: string,
  sceneName: string,
): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`${collection}\u0000${sceneName}`),
  );
  const hash = [...new Uint8Array(digest).slice(0, 4)]
    .map((b) => b.toString(16).padStart(2, "0")).join("");
  return `${slug(collection)}--${slug(sceneName)}-${hash}`;
}

/** Absolute on Linux and macOS (`/...`) or Windows (`C:\...`, `\\server\...`). */
export function isAbsolutePath(path: string): boolean {
  return /^(\/|[A-Za-z]:[\\/]|\\\\)/.test(path);
}

const LOOPBACK = new Set(["127.0.0.1", "localhost", "::1", "[::1]"]);

async function loadStage(ctx: ObsContext, instance: string): Promise<Stage> {
  // brand writes its stage under the name "stage".
  const data = await readLatest(ctx, instance, "stage", "stage");
  if (!data) {
    throw new Error(
      `no stage on ${instance}: render it with ` +
        `swamp model method run ${instance} stage (an @swamp/video/brand instance), ` +
        `or name yours with --input brand=<instance>`,
    );
  }
  const stage = StageSchema.parse(data);
  for (
    const [what, path] of [
      ["backdrop", stage.backdropPath],
      ["ring", stage.cameraRingPath],
      ["mask", stage.cameraMaskPath],
    ]
  ) {
    if (!isAbsolutePath(path)) {
      throw new Error(
        `the stage's ${what} path ${path} isn't absolute; OBS needs one`,
      );
    }
    try {
      await Deno.stat(path);
    } catch {
      throw new Error(
        `the stage's ${what} file ${path} is missing: re-run ${instance} stage`,
      );
    }
  }
  return stage;
}

async function loadSnapshot(
  ctx: ObsContext,
  key: string,
): Promise<Snapshot | undefined> {
  const data = await readLatest(
    ctx,
    ctx.definition.name,
    "snapshot",
    `snapshot-${key}`,
  );
  return data ? SnapshotSchema.parse(data) : undefined;
}

function refuse(method: string, problems: string[]): never {
  throw new Error(`${method} refused:\n- ${problems.join("\n- ")}`);
}

function report(
  ctx: ObsContext,
  changes: Change[],
  dryRun: boolean,
): string[] {
  const lines = changes.map(describeChange);
  if (lines.length === 0) {
    ctx.logger.info("nothing to change");
  }
  for (const line of lines) {
    ctx.logger.info(dryRun ? `would send ${line}` : `sending ${line}`);
  }
  return lines;
}

export const model = {
  type: "@swamp/video/obs",
  version: "2026.12.02.1",
  globalArguments: ConnectionArgs,
  resources: {
    snapshot: {
      description:
        "Where a scene's screen and webcam items were before the stage went in, for remove-stage",
      schema: SnapshotSchema,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    run: {
      description:
        "One add-stage or remove-stage: every change request it sent, or would send on a dry run",
      schema: RunSchema,
      lifetime: "infinite" as const,
      garbageCollection: 20,
    },
  },
  methods: {
    "add-stage": {
      description:
        "Add the brand stage (backdrop, screen placement, round webcam, looping ring) to an existing OBS scene",
      arguments: AddArgs,
      execute: async (args: z.infer<typeof AddArgs>, ctx: ObsContext) => {
        const connection = ConnectionArgs.parse(ctx.globalArgs);
        const stage = await loadStage(ctx, args.brand);
        if (!LOOPBACK.has(connection.host)) {
          ctx.logger.warn(
            `OBS is at ${connection.host}, not this machine: OBS opens the stage files by their paths here (${stage.dir}), so they must exist at the same paths where OBS runs`,
          );
        }
        const input: AddInput = {
          sceneName: args.sceneName,
          screenSource: args.screenSource,
          webcamSource: args.webcamSource,
          stage,
          ring: args.ring,
          mask: args.mask,
        };
        return await withObs(connection, async (obs) => {
          const seen = await observe(obs, args.sceneName);
          const key = await sceneKey(seen.collection, args.sceneName);
          const snapshot = await loadSnapshot(ctx, key);
          const problems = checkAdd(seen, input, snapshot);
          if (problems.length > 0) refuse("add-stage", problems);
          const changes = planAdd(seen, input);
          const lines = report(ctx, changes, args.dryRun);
          const handles = [];
          if (!args.dryRun) {
            // Saved before the first change, while the scene is clean; a
            // re-run keeps the snapshot from before the stage went in, and
            // so does a scene whose stage items were deleted by hand, as
            // long as the saved screen and webcam items are still there.
            if (
              !hasStageItems(seen, args.sceneName) &&
              !snapshotStillFits(snapshot, seen, input)
            ) {
              const fresh = takeSnapshot(seen, input, new Date());
              handles.push(
                await ctx.writeResource("snapshot", `snapshot-${key}`, {
                  ...fresh,
                }),
              );
            }
            await applyChanges(obs, changes);
            ctx.logger.info(
              `the stage is in "${args.sceneName}" (collection "${seen.collection}"); ` +
                `everything added is named "${PREFIX}..."`,
            );
          }
          handles.push(
            await ctx.writeResource("run", `run-${key}`, {
              method: "add-stage",
              collection: seen.collection,
              sceneName: args.sceneName,
              dryRun: args.dryRun,
              ring: args.ring,
              mask: args.mask,
              changes: lines,
              warnings: [],
              ranAt: new Date().toISOString(),
            }),
          );
          return { dataHandles: handles };
        });
      },
    },

    "remove-stage": {
      description:
        "Take the brand stage out of an OBS scene and put the screen and webcam items back as they were",
      arguments: RemoveArgs,
      execute: async (args: z.infer<typeof RemoveArgs>, ctx: ObsContext) => {
        const connection = ConnectionArgs.parse(ctx.globalArgs);
        return await withObs(connection, async (obs) => {
          const seen = await observe(obs, args.sceneName);
          const problems = checkRemove(seen, args.sceneName);
          if (problems.length > 0) refuse("remove-stage", problems);
          const key = await sceneKey(seen.collection, args.sceneName);
          const snapshot = await loadSnapshot(ctx, key);
          const { changes, warnings } = planRemove(
            seen,
            args.sceneName,
            snapshot,
          );
          for (const warning of warnings) ctx.logger.warn(warning);
          const lines = report(ctx, changes, args.dryRun);
          const handles = [];
          if (!args.dryRun) {
            await applyChanges(obs, changes);
            if (snapshot?.active) {
              handles.push(
                await ctx.writeResource("snapshot", `snapshot-${key}`, {
                  ...snapshot,
                  active: false,
                }),
              );
            }
          }
          handles.push(
            await ctx.writeResource("run", `run-${key}`, {
              method: "remove-stage",
              collection: seen.collection,
              sceneName: args.sceneName,
              dryRun: args.dryRun,
              changes: lines,
              warnings,
              ranAt: new Date().toISOString(),
            }),
          );
          return { dataHandles: handles };
        });
      },
    },
  },
};
