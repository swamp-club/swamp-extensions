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

// Auto-generated extension model for @swamp/e2b/secret
// Do not edit manually. Re-generate with: deno task generate:e2b

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for secrets stored in E2B.
 *
 * E2B puts the value into requests as they leave a sandbox, where a network
 * rule of the sandbox says so. Code in the sandbox never sees it.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  createSecret,
  deleteSecret,
  getSecret,
  listAndStoreSecrets,
  syncSecret,
  updateSecret,
} from "./_lib/secret.ts";

const GlobalArgsSchema = z.object({
  apiKey: z.string().meta({ sensitive: true }).describe(
    "E2B API key. Defaults to the E2B_API_KEY environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  domain: z.string().regex(/^[A-Za-z0-9.-]+(:[0-9]+)?$/).describe(
    "Domain of a self-hosted E2B. Defaults to the E2B_DOMAIN environment variable, or else e2b.app.",
  ).optional(),
  name: z.string().regex(/^[A-Za-z0-9_-]{1,128}$/).describe(
    "Name of the secret, unique in the project. E2B keeps it in lower case. Needed by create and update.",
  ).optional(),
  metadata: z.record(z.string(), z.string().max(1024)).describe(
    "Labels of your own, at most 32. Not secret.",
  ).optional(),
  randomizedPlaceholder: z.boolean().describe(
    "Give the secret a randomized placeholder instead of its name reference. The secret keeps it until it is deleted, and updates cannot change it. Omitted or false keeps the name reference. The placeholder is then stored in your swamp vault, as randomPlaceholder. See the README.",
  ).optional(),
  value: z.string().meta({ sensitive: true }).describe(
    "The secret itself. Wire with a vault.get(...) expression. Needed by create and update.",
  ).optional(),
});

const RESOURCES = {
  state: {
    description: "A secret, without its value",
    schema: z.looseObject({
      secretID: z.string().nullish(),
      name: z.string().nullish(),
      currentVersion: z.number().nullish(),
      metadata: z.record(z.string(), z.unknown()).nullish(),
      createdAt: z.string().nullish(),
      updatedAt: z.string().nullish(),
      randomizedPlaceholder: z.boolean().nullish(),
      placeholder: z.string().nullish(),
      randomPlaceholder: z.string().optional().meta({ sensitive: true }),
      status: z.string().nullish(),
      existed: z.boolean().nullish(),
      deletedAt: z.string().nullish(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
} as const;

/** Swamp extension model for E2B secret. Registered at `@swamp/e2b/secret`. */
export const model = {
  type: "@swamp/e2b/secret",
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
      description:
        "Store the secret in E2B. Refuses a name that is already taken",
      arguments: z.object({}),
      execute: (_args: any, context: any) => createSecret(context),
    },
    update: {
      description:
        "Give the secret the value, and the metadata if set, of the global arguments. Running sandboxes use it from their next request",
      arguments: z.object({}),
      execute: (_args: any, context: any) => updateSecret(context),
    },
    get: {
      description:
        "Read a secret and store what is known of it, never its value",
      arguments: z.object({
        name: z.string().describe(
          "Secret name or E2B ID; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => getSecret(context, args),
    },
    sync: {
      description:
        "Refresh the stored secret, recording it as not_found when it is gone",
      arguments: z.object({}),
      execute: (_args: any, context: any) => syncSecret(context),
    },
    list: {
      description: "Store every secret of the project, without the values",
      arguments: z.object({}),
      execute: (_args: any, context: any) => listAndStoreSecrets(context),
    },
    delete: {
      description:
        "Delete a secret. Running sandboxes stop sending it from their next request",
      kind: "action",
      arguments: z.object({
        name: z.string().describe(
          "Secret name or E2B ID; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => deleteSecret(context, args),
    },
  },
};
