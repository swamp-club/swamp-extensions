// Copyright (C) 2027 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/vercel/sandboxes/snapshot
// Do not edit manually. Re-generate with: deno task generate:vercel

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for snapshots of Vercel sandboxes.
 *
 * Snapshots are made by the `snapshot` method of the sandbox model, and by
 * Vercel when a persistent sandbox stops. They outlive their sandbox.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  deleteSnapshot,
  getSnapshot,
  listAndStoreSnapshots,
  syncSnapshot,
} from "./_lib/snapshot.ts";

const GlobalArgsSchema = z.object({
  token: z.string().meta({ sensitive: true }).describe(
    "Vercel access token. Defaults to the VERCEL_TOKEN environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  teamId: z.string().describe(
    "ID of the team that owns the project. Defaults to the VERCEL_TEAM_ID or VERCEL_ORG_ID environment variable.",
  ).optional(),
  slug: z.string().describe("Slug of the team, instead of teamId.").optional(),
  projectId: z.string().describe(
    "ID or name of the project that holds the sandboxes. Defaults to the VERCEL_PROJECT_ID environment variable.",
  ).optional(),
  snapshotId: z.string().describe(
    "Snapshot that sync, and by default get and delete, act on.",
  ).optional(),
});

const RESOURCES = {
  state: {
    description: "A sandbox snapshot",
    schema: z.looseObject({
      architecture: z.string().nullish(),
      createdAt: z.number().nullish(),
      creationMethod: z.string().nullish(),
      expiresAt: z.number().nullish(),
      id: z.string().nullish(),
      lastUsedAt: z.number().nullish(),
      parentId: z.string().nullish(),
      region: z.string().nullish(),
      regions: z.array(z.string()).nullish(),
      sizeBytes: z.number().nullish(),
      sourceSessionId: z.string().nullish(),
      status: z.string().nullish(),
      updatedAt: z.number().nullish(),
      workloadType: z.string().nullish(),
      existed: z.boolean().nullish(),
      deletedAt: z.string().nullish(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
} as const;

/** Swamp extension model for Vercel snapshot. Registered at `@swamp/vercel/sandboxes/snapshot`. */
export const model = {
  type: "@swamp/vercel/sandboxes/snapshot",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2027.01.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  resources: RESOURCES,
  methods: {
    get: {
      description: "Read a snapshot and store it",
      arguments: z.object({
        id: z.string().describe(
          "Snapshot ID; defaults to the snapshotId global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => getSnapshot(context, args),
    },
    sync: {
      description:
        "Refresh the stored snapshot, recording it as not_found when it is gone",
      arguments: z.object({}),
      execute: (_args: any, context: any) => syncSnapshot(context),
    },
    list: {
      description: "Store every snapshot of the project, or of one sandbox",
      arguments: z.object({
        sandbox: z.string().describe(
          "Only snapshots of the sandbox with this name.",
        ).optional(),
      }),
      execute: (args: any, context: any) =>
        listAndStoreSnapshots(context, args),
    },
    delete: {
      description:
        "Delete a snapshot. Sandboxes that would start from it no longer can",
      kind: "action",
      arguments: z.object({
        id: z.string().describe(
          "Snapshot ID; defaults to the snapshotId global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => deleteSnapshot(context, args),
    },
  },
};
