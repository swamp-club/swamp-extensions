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

// Auto-generated extension model for @swamp/daytona/volume
// Do not edit manually. Re-generate with: deno task generate:daytona

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Daytona volumes, which outlive the sandboxes that
 * mount them.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  createVolume,
  deleteVolume,
  getVolume,
  listAndStoreVolumes,
  syncVolume,
} from "./_lib/volume.ts";

const GlobalArgsSchema = z.object({
  apiKey: z.string().meta({ sensitive: true }).describe(
    "Daytona API key. Defaults to the DAYTONA_API_KEY environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  name: z.string().regex(/^[A-Za-z0-9_-]{1,128}$/).describe(
    "Name of the volume, unique in the project. Needed by create.",
  ).optional(),
  bucket: z.strictObject({
    // swamp-quality-ignore credentials-sensitive-field: the name of a secret
    credentials: z.strictObject({
      // swamp-quality-ignore credentials-sensitive-field: the name of a secret
      access_key_secret: z.string().describe(
        "The project secret containing the access key.",
      ).optional(),
      role_arn: z.string().describe(
        "An IAM role in your AWS account that the platform assumes, with your organization ID as its `ExternalId`. Replaces the secret names; AWS buckets only.",
      ).optional(),
      // swamp-quality-ignore credentials-sensitive-field: the name of a secret
      secret_key_secret: z.string().describe(
        "The project secret containing the secret key.",
      ).optional(),
    }).describe(
      "How the platform accesses the bucket: two project secret names, or an IAM role to assume.",
    ).optional(),
    endpoint: z.string().describe(
      "Non-AWS S3 endpoint (`http(s)://…`); absent or empty means AWS.",
    ).optional(),
    name: z.string().describe("The bucket name."),
    origin: z.enum(["external"]).describe(
      "The bucket origin. Defaults to `external`; managed buckets are requested by omitting this whole object.",
    ).optional(),
    path_style: z.boolean().describe(
      "Whether requests use path-style bucket addressing. Defaults to `false`.",
    ).optional(),
    prefix: z.string().describe(
      "Key prefix the volume is scoped to. A trailing `/` is added if missing.",
    ).optional(),
    region: z.string().describe(
      "The S3 bucket's region. The default bucket region is used when omitted.",
    ).optional(),
  }).describe(
    "A bucket of your own to use, on S3 or a service like it. Without it Daytona makes one.",
  ).optional(),
  size_gib: z.number().int().describe(
    "Size in GiB, for the type disk only. 100 without it.",
  ).optional(),
  type: z.enum(["disk", "bucket"]).describe(
    "bucket stores files as objects, and many sandboxes can mount it. disk is a file system, which Daytona has to enable for your organization. Daytona takes disk when this is left out.",
  ).optional(),
});

const RESOURCES = {
  state: {
    description: "A volume",
    schema: z.looseObject({
      created_at: z.string().nullish(),
      error: z.string().nullish(),
      id: z.string().nullish(),
      imported_from: z.looseObject({
        id: z.string().nullish(),
        platform: z.string().nullish(),
      }).nullish(),
      last_used_at: z.string().nullish(),
      name: z.string().nullish(),
      options: z.record(z.string(), z.unknown()).nullish(),
      size_gib: z.number().nullish(),
      status: z.string().nullish(),
      type: z.string().nullish(),
      updated_at: z.string().nullish(),
      used_bytes: z.number().nullish(),
      used_bytes_at: z.string().nullish(),
      existed: z.boolean().nullish(),
      deletedAt: z.string().nullish(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
} as const;

/** What is sent to Daytona. */
const SETTINGS = ["bucket", "size_gib", "type"];

/** Swamp extension model for Daytona volume. Registered at `@swamp/daytona/volume`. */
export const model = {
  type: "@swamp/daytona/volume",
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
      execute: (_args: any, context: any) => createVolume(context, SETTINGS),
    },
    get: {
      description: "Read a volume and store what is known of it",
      arguments: z.object({
        name: z.string().describe(
          "Volume name or Daytona ID; defaults to the name global argument.",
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
        "Delete a volume, with its files if Daytona made the bucket. Daytona refuses while a sandbox has it",
      kind: "action",
      arguments: z.object({
        name: z.string().describe(
          "Volume name or Daytona ID; defaults to the name global argument.",
        ).optional(),
        waitSeconds: z.number().min(0).max(3600).default(30).describe(
          "How long, in seconds, to wait for sandboxes that were deleted to let go of it.",
        ),
      }),
      execute: (args: any, context: any) => deleteVolume(context, args),
    },
  },
};
