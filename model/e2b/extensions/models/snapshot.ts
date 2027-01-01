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

// Auto-generated extension model for @swamp/e2b/snapshot
// Do not edit manually. Re-generate with: deno task generate:e2b

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for snapshots of E2B sandboxes.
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
    "E2B API key. Defaults to the E2B_API_KEY environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  domain: z.string().regex(/^[A-Za-z0-9.-]+(:[0-9]+)?$/).describe(
    "Domain of a self-hosted E2B. Defaults to the E2B_DOMAIN environment variable, or else e2b.app.",
  ).optional(),
  snapshotId: z.string().describe(
    "Snapshot that sync, and by default get and delete, act on, such as abc123:default.",
  ).optional(),
});

const RESOURCES = {
  state: {
    description: "A snapshot",
    schema: z.looseObject({
      snapshotID: z.string().nullish(),
      names: z.array(z.string()).nullish(),
      status: z.string().nullish(),
      existed: z.boolean().nullish(),
      deletedAt: z.string().nullish(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
} as const;

/** Swamp extension model for E2B snapshot. Registered at `@swamp/e2b/snapshot`. */
export const model = {
  type: "@swamp/e2b/snapshot",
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
      description: "Store every snapshot, or those of one sandbox",
      arguments: z.object({
        sandbox: z.string().describe(
          "Only snapshots of this sandbox, by name or E2B ID.",
        ).optional(),
      }),
      execute: (args: any, context: any) =>
        listAndStoreSnapshots(context, args),
    },
    delete: {
      description:
        "Delete a snapshot. E2B refuses while a sandbox that was made from it exists",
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
