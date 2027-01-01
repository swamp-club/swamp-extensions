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

// Auto-generated extension model for @swamp/daytona/image
// Do not edit manually. Re-generate with: deno task generate:daytona

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for images that Daytona sandboxes start from.
 *
 * An image comes from a registry, or is built from a Dockerfile. The
 * `capture_image` method of the sandbox model makes one of a sandbox.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  createImage,
  deleteImage,
  getImage,
  listAndStoreImages,
  syncImage,
} from "./_lib/image.ts";

const GlobalArgsSchema = z.object({
  apiKey: z.string().meta({ sensitive: true }).describe(
    "Daytona API key. Defaults to the DAYTONA_API_KEY environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  name: z.string().regex(/^[A-Za-z0-9_-][A-Za-z0-9._-]{0,127}$/).describe(
    "Name of the image, unique in the project, without a tag. Needed by create.",
  ).optional(),
  context: z.string().min(1).describe(
    "Local directory with the files that the Dockerfile copies, at most 64 MiB. A .dockerignore in it works, but its files are sent.",
  ).optional(),
  exclude: z.array(z.string().min(1)).describe(
    "Files and directories of context not to send, such as node_modules or *.log. One with a slash is a path from the top of context.",
  ).optional(),
  builder_sandbox: z.strictObject({
    region_id: z.string().describe(
      "The region to create the image in. When omitted, the project's default region is used, then the organization's, then the platform's default region.",
    ).optional(),
  }).describe("Where the image is built. Only `region_id` is accepted.")
    .optional(),
  cpu_arch: z.string().describe(
    "The CPU architecture: `amd64` or `arm64`. Omit it to use the region default.",
  ).optional(),
  create_timeout_seconds: z.number().int().describe(
    "Seconds that a build may wait for a free builder. Daytona's own limit without it.",
  ).optional(),
  dockerfile: z.string().describe(
    "Content of a Dockerfile to build. With context it is the path of the Dockerfile in there instead, and Dockerfile if left out.",
  ).optional(),
  source: z.union([
    z.strictObject({
      ref: z.string().describe("The OCI image reference."),
      type: z.enum(["registry"]).describe("The object type."),
    }),
    z.strictObject({
      name: z.string().describe("The existing image name."),
      type: z.enum(["named"]).describe("The object type."),
    }),
  ]).describe(
    "An image to import instead of building one: { type: registry, ref: python:3.12-slim } from a registry, or { type: named, name: my-image } from your project.",
  ).optional(),
});

const RESOURCES = {
  state: {
    description: "An image. A failed one has its log in error",
    schema: z.looseObject({
      anonymous: z.boolean().nullish(),
      base_image: z.string().nullish(),
      billed_bytes: z.number().nullish(),
      build_started_at: z.string().nullish(),
      bytes: z.number().nullish(),
      class: z.string().nullish(),
      created_at: z.string().nullish(),
      default: z.boolean().nullish(),
      deprecated: z.boolean().nullish(),
      disk_mib: z.number().nullish(),
      disk_sizes: z.array(
        z.looseObject({
          disk_mib: z.number().nullish(),
          error: z.string().nullish(),
          status: z.string().nullish(),
        }),
      ).nullish(),
      error: z.string().nullish(),
      expires_at: z.string().nullish(),
      format_outdated: z.boolean().nullish(),
      format_version: z.number().nullish(),
      id: z.string().nullish(),
      imported_from: z.looseObject({
        id: z.string().nullish(),
        platform: z.string().nullish(),
      }).nullish(),
      last_build: z.looseObject({
        billable: z.boolean().nullish(),
        cause: z.string().nullish(),
        charge_status: z.string().nullish(),
        cpu: z.number().nullish(),
        created_at: z.string().nullish(),
        duration_seconds: z.number().nullish(),
        ended_at: z.string().nullish(),
        error: z.string().nullish(),
        id: z.string().nullish(),
        image_id: z.string().nullish(),
        memory_mib: z.number().nullish(),
        region_id: z.string().nullish(),
        started_at: z.string().nullish(),
        status: z.string().nullish(),
        updated_at: z.string().nullish(),
      }).nullish(),
      layer_count: z.number().nullish(),
      name: z.string().nullish(),
      origin: z.string().nullish(),
      platform: z.boolean().nullish(),
      queue_wait_seconds: z.number().nullish(),
      region_id: z.string().nullish(),
      region_ids: z.array(z.string()).nullish(),
      retention: z.string().nullish(),
      source: z.unknown().nullish(),
      status: z.string().nullish(),
      updated_at: z.string().nullish(),
      existed: z.boolean().nullish(),
      deletedAt: z.string().nullish(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
} as const;

/** What is sent to Daytona. */
const SETTINGS = [
  "builder_sandbox",
  "cpu_arch",
  "create_timeout_seconds",
  "dockerfile",
  "source",
];

/** Swamp extension model for Daytona image. Registered at `@swamp/daytona/image`. */
export const model = {
  type: "@swamp/daytona/image",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.31.1",
      description: "Added: builder_sandbox. Removed: region_id",
      upgradeAttributes: (old: Record<string, unknown>) => {
        const { region_id: _region_id, ...rest } = old;
        return rest;
      },
    },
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
      description:
        "Import the image, or build it from a Dockerfile, and wait until it is ready. The same definition again changes nothing, or tries again if it had failed",
      arguments: z.object({
        waitSeconds: z.number().min(0).max(86400).default(1800).describe(
          "How long, in seconds, to wait for the image to be ready. Daytona goes on after that.",
        ),
      }),
      execute: (args: any, context: any) =>
        createImage(context, args, SETTINGS),
    },
    get: {
      description: "Read a image and store what is known of it",
      arguments: z.object({
        name: z.string().describe(
          "Image name or Daytona ID; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => getImage(context, args),
    },
    sync: {
      description:
        "Refresh the stored image, recording it as not_found when it is gone",
      arguments: z.object({}),
      execute: (_args: any, context: any) => syncImage(context),
    },
    list: {
      description:
        "Store every named image of the project, without Daytona's own",
      arguments: z.object({}),
      execute: (_args: any, context: any) => listAndStoreImages(context),
    },
    delete: {
      description:
        "Delete an image. Daytona refuses while there are sandboxes that were made from it",
      kind: "action",
      arguments: z.object({
        name: z.string().describe(
          "Image name or Daytona ID; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => deleteImage(context, args),
    },
  },
};
