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

// Auto-generated extension model for @swamp/e2b/volume
// Do not edit manually. Re-generate with: deno task generate:e2b

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for E2B volumes.
 *
 * Storage that outlives sandboxes and that several can use at once. A sandbox
 * mounts one with its `volumeMounts` setting. Files can be copied to and from
 * a volume without a sandbox.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  createVolume,
  deletePath,
  deleteVolume,
  downloadFromVolume,
  getVolume,
  listAndStoreVolumes,
  listFiles,
  syncVolume,
  uploadToVolume,
} from "./_lib/volume.ts";

const GlobalArgsSchema = z.object({
  apiKey: z.string().meta({ sensitive: true }).describe(
    "E2B API key. Defaults to the E2B_API_KEY environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  domain: z.string().regex(/^[A-Za-z0-9.-]+(:[0-9]+)?$/).describe(
    "Domain of a self-hosted E2B. Defaults to the E2B_DOMAIN environment variable, or else e2b.app.",
  ).optional(),
  name: z.string().regex(/^[A-Za-z0-9_-]{1,128}$/).describe(
    "Name of the volume, unique in the project. Needed by create.",
  ).optional(),
});

const RESOURCES = {
  state: {
    description: "A volume",
    schema: z.looseObject({
      volumeID: z.string().nullish(),
      name: z.string().nullish(),
      status: z.string().nullish(),
      existed: z.boolean().nullish(),
      deletedAt: z.string().nullish(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
  file: {
    description: "The last file copied to or from the volume",
    schema: z.looseObject({
      volume: z.string(),
      direction: z.enum(["upload", "download"]),
      source: z.string(),
      destination: z.string(),
      size: z.number(),
      sha256: z.string(),
      copiedAt: z.string(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
  files: {
    description: "The last list of files",
    schema: z.looseObject({
      volume: z.string(),
      path: z.string(),
      depth: z.number(),
      files: z.array(
        z.looseObject({
          path: z.string().nullish(),
          type: z.string().nullish(),
          size: z.number().nullish(),
          mode: z.number().nullish(),
          mtime: z.string().nullish(),
        }),
      ),
      truncated: z.boolean(),
      listedAt: z.string(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
} as const;

/** Swamp extension model for E2B volume. Registered at `@swamp/e2b/volume`. */
export const model = {
  type: "@swamp/e2b/volume",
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
    create: {
      description: "Create the volume. Refuses a name that is already taken",
      arguments: z.object({}),
      execute: (_args: any, context: any) => createVolume(context),
    },
    get: {
      description: "Read a volume and store it; also adopts an existing one",
      arguments: z.object({
        name: z.string().describe(
          "Volume name or E2B ID; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => getVolume(context, args),
    },
    sync: {
      description:
        "Refresh the stored volume, recording it as not_found when it is gone",
      arguments: z.object({}),
      execute: (_args: any, context: any) => syncVolume(context),
    },
    list: {
      description: "Store every volume of the project",
      arguments: z.object({}),
      execute: (_args: any, context: any) => listAndStoreVolumes(context),
    },
    delete: {
      description:
        "Delete a volume with everything in it. Refuses while a sandbox has it mounted, unless forced",
      kind: "action",
      arguments: z.object({
        name: z.string().describe(
          "Volume name or E2B ID; defaults to the name global argument.",
        ).optional(),
        force: z.boolean().default(false).describe(
          "Delete it under running and paused sandboxes too. Their programs then fail to read it.",
        ),
      }),
      execute: (args: any, context: any) => deleteVolume(context, args),
    },
    upload: {
      description:
        "Copy a local file to a volume, replacing one that is there. No sandbox is needed",
      arguments: z.object({
        name: z.string().describe(
          "Volume name or E2B ID; defaults to the name global argument.",
        ).optional(),
        source: z.string().min(1).describe("Local file, at most 100MB."),
        destination: z.string().min(1).describe(
          "File path in the volume, from its top. Directories are created.",
        ),
        mode: z.string().regex(/^[0-7]{3,4}$/).describe(
          "Octal file mode, e.g. 755. E2B uses 666 without it.",
        ).optional(),
      }),
      execute: (args: any, context: any) => uploadToVolume(context, args),
    },
    download: {
      description:
        "Copy a file from a volume to a local file, replacing it once complete",
      arguments: z.object({
        name: z.string().describe(
          "Volume name or E2B ID; defaults to the name global argument.",
        ).optional(),
        source: z.string().min(1).describe(
          "File path in the volume, from its top, at most 100MB.",
        ),
        destination: z.string().min(1).describe(
          "Local file path; its directory must exist.",
        ),
      }),
      execute: (args: any, context: any) => downloadFromVolume(context, args),
    },
    list_files: {
      description: "Store what is in a directory of a volume",
      arguments: z.object({
        name: z.string().describe(
          "Volume name or E2B ID; defaults to the name global argument.",
        ).optional(),
        path: z.string().min(1).default("/").describe(
          "Directory in the volume.",
        ),
        depth: z.number().int().min(1).max(100).default(1).describe(
          "How many levels to go down.",
        ),
      }),
      execute: (args: any, context: any) => listFiles(context, args),
    },
    delete_path: {
      description:
        "Delete a file, or a directory with everything in it, from a volume",
      arguments: z.object({
        name: z.string().describe(
          "Volume name or E2B ID; defaults to the name global argument.",
        ).optional(),
        path: z.string().min(1).describe("File or directory in the volume."),
      }),
      execute: (args: any, context: any) => deletePath(context, args),
    },
  },
};
