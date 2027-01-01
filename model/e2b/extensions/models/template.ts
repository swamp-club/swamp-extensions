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

// Auto-generated extension model for @swamp/e2b/template
// Do not edit manually. Re-generate with: deno task generate:e2b

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for E2B templates.
 *
 * What a sandbox starts from: an image or another template, and the steps done
 * on top of it. `build` runs them in E2B; no Docker is needed. Use the
 * template's name as the `templateID` of a sandbox.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  addTags,
  buildTemplate,
  deleteTemplate,
  getTemplate,
  listAndStoreTemplates,
  removeTags,
  setPublic,
  syncTemplate,
} from "./_lib/template.ts";

const GlobalArgsSchema = z.object({
  apiKey: z.string().meta({ sensitive: true }).describe(
    "E2B API key. Defaults to the E2B_API_KEY environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  domain: z.string().regex(/^[A-Za-z0-9.-]+(:[0-9]+)?$/).describe(
    "Domain of a self-hosted E2B. Defaults to the E2B_DOMAIN environment variable, or else e2b.app.",
  ).optional(),
  name: z.string().regex(/^[a-z0-9][a-z0-9_-]{0,127}$/).describe(
    "Name of the template, unique in the project, without a tag. Needed by build.",
  ).optional(),
  steps: z.array(z.union([
    z.strictObject({
      run: z.string().min(1).describe("Shell command."),
      user: z.string().min(1).describe("User, such as root.").optional(),
    }),
    z.strictObject({
      copy: z.string().min(1).describe(
        "Local file or directory, at most 100MB.",
      ),
      to: z.string().min(1).describe(
        "Where to. A file goes into a directory if this ends in a slash; the content of a directory goes into this one.",
      ),
      user: z.string().min(1).describe("User, such as root.").optional(),
      mode: z.string().regex(/^[0-7]{3,4}$/).describe(
        "Octal file mode, e.g. 755.",
      ).optional(),
      exclude: z.array(z.string().min(1)).describe(
        "Names to leave out, such as .git, node_modules or *.log. With a slash, a path below the directory.",
      ).optional(),
    }),
    z.strictObject({
      env: z.record(z.string(), z.string()).describe(
        "Environment variables for the steps that follow. Sandboxes do not get them.",
      ),
    }),
    z.strictObject({
      workdir: z.string().min(1).describe(
        "Directory for the steps that follow, and for commands in sandboxes.",
      ),
    }),
    z.strictObject({ user: z.string().min(1).describe("User, such as root.") }),
  ])).describe(
    "What to do on top of the image or template, in order. Do not put secrets here: they would be in the template and in its log.",
  ).optional(),
  cpuCount: z.number().int().min(1).describe("CPU cores for the sandbox.")
    .optional(),
  fromImage: z.string().min(1).describe(
    "Image to use as a base for the template build. Such as python:3.12-slim. Set this or fromTemplate.",
  ).optional(),
  fromImageRegistry: z.union([
    z.strictObject({
      type: z.enum(["aws"]).describe("Type of registry authentication"),
      awsAccessKeyId: z.string().describe(
        "AWS Access Key ID for ECR authentication",
      ),
      awsSecretAccessKey: z.string().meta({ sensitive: true }).describe(
        "AWS Secret Access Key for ECR authentication",
      ),
      awsRegion: z.string().describe(
        "AWS Region where the ECR registry is located",
      ),
    }),
    z.strictObject({
      type: z.enum(["gcp"]).describe("Type of registry authentication"),
      serviceAccountJson: z.string().meta({ sensitive: true }).describe(
        "Service Account JSON for GCP authentication",
      ),
    }),
    z.strictObject({
      type: z.enum(["registry"]).describe("Type of registry authentication"),
      username: z.string().describe("Username to use for the registry"),
      password: z.string().meta({ sensitive: true }).describe(
        "Password to use for the registry",
      ),
    }),
  ]).describe(
    "The login for a private registry that fromImage is in. Wire the secret parts with vault.get(...) expressions.",
  ).optional(),
  fromTemplate: z.string().min(1).describe(
    "Template to use as a base for the template build. Such as base. Set this or fromImage.",
  ).optional(),
  maxCpuCount: z.number().int().min(1).describe(
    "Maximum CPU count the template's sandboxes can be resized to; makes the template resizable. Must be at least cpuCount.",
  ).optional(),
  maxMemoryMB: z.number().int().min(128).describe(
    "Memory the template's sandboxes can grow to, in MiB. memoryMB is what they boot with; the rest is added when a sandbox asks for it. Must be at least memoryMB, and the difference a multiple of 128 MiB.",
  ).optional(),
  memoryMB: z.number().int().min(128).describe("Memory for the sandbox in MiB.")
    .optional(),
  minFreeDiskMb: z.number().int().min(0).describe(
    "Requested minimum free space after the template's build steps, in MiB. Omit to use the team's default. Set to 0 to request no minimum free-disk growth. The filesystem is never shrunk, including inherited or already-larger filesystems. Growth is best effort, so filesystem metadata can leave the available space slightly below the requested minimum.",
  ).optional(),
  readyCmd: z.string().describe(
    "Ready check command to execute in the template after the build. Repeated until it succeeds; the template is saved then.",
  ).optional(),
  startCmd: z.string().describe(
    "Start command to execute in the template after the build. Sandboxes start with this program already running, such as a server.",
  ).optional(),
  tags: z.array(z.string()).describe(
    "Tags to assign to the template build. Without any, the build gets the tag default, which a sandbox uses unless it names another.",
  ).optional(),
});

const RESOURCES = {
  state: {
    description: "A template and its tags",
    schema: z.looseObject({
      name: z.string(),
      templateID: z.string().nullish(),
      names: z.array(z.string()).nullish(),
      public: z.boolean().nullish(),
      createdAt: z.string().nullish(),
      updatedAt: z.string().nullish(),
      lastSpawnedAt: z.string().nullish(),
      spawnCount: z.number().nullish(),
      buildCount: z.number().nullish(),
      isDefault: z.boolean().nullish(),
      description: z.string().nullish(),
      buildStatus: z.string().nullish(),
      defaultBuild: z.looseObject({
        buildID: z.string().nullish(),
        status: z.string().nullish(),
        createdAt: z.string().nullish(),
        updatedAt: z.string().nullish(),
        finishedAt: z.string().nullish(),
        cpuCount: z.number().nullish(),
        maxCpuCount: z.number().nullish(),
        memoryMB: z.number().nullish(),
        maxMemoryMB: z.number().nullish(),
        diskSizeMB: z.number().nullish(),
        envdVersion: z.string().nullish(),
      }).nullish(),
      tags: z.array(
        z.looseObject({
          tag: z.string().nullish(),
          buildID: z.string().nullish(),
          createdAt: z.string().nullish(),
        }),
      ).nullish(),
      status: z.string().nullish(),
      existed: z.boolean().nullish(),
      deletedAt: z.string().nullish(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
  build: {
    description: "The last build, with its log",
    schema: z.looseObject({
      template: z.string(),
      templateID: z.string(),
      buildID: z.string(),
      status: z.string(),
      tags: z.array(z.string()).nullish(),
      reason: z.string().nullish(),
      log: z.string(),
      startedAt: z.string(),
      durationMs: z.number(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
} as const;

/** Global arguments that are sent to E2B. */
const REQUEST_SETTINGS = [
  "cpuCount",
  "maxCpuCount",
  "maxMemoryMB",
  "memoryMB",
  "minFreeDiskMb",
  "tags",
];
const START_SETTINGS = [
  "fromImage",
  "fromImageRegistry",
  "fromTemplate",
  "readyCmd",
  "startCmd",
];

/** Swamp extension model for E2B template. Registered at `@swamp/e2b/template`. */
export const model = {
  type: "@swamp/e2b/template",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.28.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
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
    build: {
      description:
        "Build the template, or build it again, and wait until it is done. Sandboxes that exist keep what they started from",
      arguments: z.object({
        timeoutSeconds: z.number().positive().max(86400).default(1800).describe(
          "How long to wait. E2B goes on building after that.",
        ),
        skipCache: z.boolean().default(false).describe(
          "Run every step again, also those that E2B has built before.",
        ),
      }),
      execute: (args: any, context: any) =>
        buildTemplate(context, args, REQUEST_SETTINGS, START_SETTINGS),
    },
    get: {
      description: "Read a template and store it, with its tags",
      arguments: z.object({
        name: z.string().describe(
          "Template name or E2B ID; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => getTemplate(context, args),
    },
    sync: {
      description:
        "Refresh the stored template, recording it as not_found when it is gone",
      arguments: z.object({}),
      execute: (_args: any, context: any) => syncTemplate(context),
    },
    list: {
      description: "Store every template of the project",
      arguments: z.object({}),
      execute: (_args: any, context: any) => listAndStoreTemplates(context),
    },
    delete: {
      description:
        "Delete a template with all its builds. E2B refuses while a sandbox that was made from it exists",
      kind: "action",
      arguments: z.object({
        name: z.string().describe(
          "Template name or E2B ID; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => deleteTemplate(context, args),
    },
    add_tags: {
      description:
        "Point tags at the build that another tag points at, such as to make v2 the default",
      arguments: z.object({
        name: z.string().describe(
          "Template name or E2B ID; defaults to the name global argument.",
        ).optional(),
        from: z.string().regex(/^[A-Za-z0-9_.-]{1,128}$/).default("default")
          .describe("Tag of the build to use."),
        tags: z.array(z.string().regex(/^[A-Za-z0-9_.-]{1,128}$/)).min(1)
          .describe(
            "Tags to give it. One that is in use is moved. Defaults to the tags global argument.",
          ),
      }),
      execute: (args: any, context: any) => addTags(context, args),
    },
    remove_tags: {
      description: "Remove tags. E2B refuses to remove default",
      arguments: z.object({
        name: z.string().describe(
          "Template name or E2B ID; defaults to the name global argument.",
        ).optional(),
        tags: z.array(z.string().regex(/^[A-Za-z0-9_.-]{1,128}$/)).min(1)
          .describe("Tags to remove. Defaults to the tags global argument."),
      }),
      execute: (args: any, context: any) => removeTags(context, args),
    },
    set_public: {
      description:
        "Let every E2B user start sandboxes from the template, or only your project",
      arguments: z.object({
        name: z.string().describe(
          "Template name or E2B ID; defaults to the name global argument.",
        ).optional(),
        public: z.boolean().describe(
          "true shows its files to anyone who knows its name.",
        ),
      }),
      execute: (args: any, context: any) => setPublic(context, args),
    },
  },
};
