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

// Auto-generated extension model for @swamp/daytona/snapshot
// Do not edit manually. Re-generate with: deno task generate:daytona

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for snapshots of Daytona sandboxes.
 *
 * Snapshots are made by the `snapshot` method of the sandbox model, and
 * outlive their sandbox.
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
  apiKey: z.string().meta({ sensitive: true }).describe(
    "Daytona API key. Defaults to the DAYTONA_API_KEY environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  name: z.string().describe(
    "Name of the snapshot that sync, and by default get and delete, act on.",
  ).optional(),
});

const RESOURCES = {
  state: {
    description: "A snapshot",
    schema: z.looseObject({
      bytes: z.number().nullish(),
      class: z.string().nullish(),
      created_at: z.string().nullish(),
      disk_bytes: z.number().nullish(),
      error: z.string().nullish(),
      id: z.string().nullish(),
      kind: z.string().nullish(),
      memory_bytes: z.number().nullish(),
      name: z.string().nullish(),
      region_id: z.string().nullish(),
      region_ids: z.array(z.string()).nullish(),
      sandbox_id: z.string().nullish(),
      status: z.string().nullish(),
      updated_at: z.string().nullish(),
      existed: z.boolean().nullish(),
      deletedAt: z.string().nullish(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
} as const;

/** Swamp extension model for Daytona snapshot. Registered at `@swamp/daytona/snapshot`. */
export const model = {
  type: "@swamp/daytona/snapshot",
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
        name: z.string().describe(
          "Snapshot name or ID; defaults to the name global argument.",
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
      description: "Store every snapshot, or those of one sandbox",
      arguments: z.object({
        sandbox: z.string().describe(
          "Only snapshots of this sandbox, by name or Daytona ID.",
        ).optional(),
      }),
      execute: (args: any, context: any) =>
        listAndStoreSnapshots(context, args),
    },
    delete: {
      description:
        "Delete a snapshot. Daytona refuses while there are sandboxes that were made from it",
      kind: "action",
      arguments: z.object({
        name: z.string().describe(
          "Snapshot name or ID; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => deleteSnapshot(context, args),
    },
  },
};
