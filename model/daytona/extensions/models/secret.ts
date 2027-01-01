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

// Auto-generated extension model for @swamp/daytona/secret
// Do not edit manually. Re-generate with: deno task generate:daytona

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for the secrets of a Daytona project.
 *
 * A sandbox sees a placeholder. Daytona puts the value in its place when a
 * request leaves for one of the allowed hosts.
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
    "Daytona API key. Defaults to the DAYTONA_API_KEY environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  name: z.string().regex(/^[A-Za-z_][A-Za-z0-9_-]{0,127}$/).describe(
    "Name of the secret, unique in the project, and its variable in a sandbox unless that sets another. Needed by create and update.",
  ).optional(),
  allowed_domains: z.array(z.string()).describe(
    'Hosts that the secret may be sent to, such as api.example.com or *.example.com. ["*"] allows every host. Needed by create.',
  ).optional(),
  aws: z.strictObject({
    access_key_id: z.string().min(16).max(128).regex(new RegExp("^[A-Z0-9]+$"))
      .meta({ sensitive: true }).describe(
        "The access key id: 16 to 128 characters of `A`-`Z` and `0`-`9`.",
      ),
    secret_access_key: z.string().min(1).max(128).regex(new RegExp("^[!-~]+$"))
      .meta({ sensitive: true }).describe(
        "The secret access key: 1 to 128 printable ASCII characters, no whitespace. Write-only — never echoed back.",
      ),
    session_token: z.string().min(1).max(8192).regex(new RegExp("^[!-~]+$"))
      .meta({ sensitive: true }).describe(
        "The session token of temporary credentials: 1 to 8192 printable ASCII characters, no whitespace. Write-only — never echoed back.",
      ).optional(),
  }).describe(
    "An AWS key pair, in place of value. A sandbox signs its AWS requests with a stand-in key, and Daytona signs them again with this one.",
  ).optional(),
  description: z.string().describe("A note of your own. Not secret.")
    .optional(),
  value: z.string().meta({ sensitive: true }).describe(
    "The secret itself, at most 64 KiB. Wire with a vault.get(...) expression. Needed by create, unless aws is set.",
  ).optional(),
});

const RESOURCES = {
  state: {
    description: "A secret, without its value",
    schema: z.looseObject({
      allowed_domains: z.array(z.string()).nullish(),
      created_at: z.string().nullish(),
      description: z.string().nullish(),
      kind: z.string().nullish(),
      name: z.string().nullish(),
      updated_at: z.string().nullish(),
      existed: z.boolean().nullish(),
      deletedAt: z.string().nullish(),
      status: z.string().nullish(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
} as const;

/** What is sent to Daytona. */
const SETTINGS = ["allowed_domains", "aws", "description", "value"];

/** Swamp extension model for Daytona secret. Registered at `@swamp/daytona/secret`. */
export const model = {
  type: "@swamp/daytona/secret",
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
      description: "Store the secret in Daytona. Refuses a name that is taken",
      arguments: z.object({}),
      execute: (_args: any, context: any) => createSecret(context, SETTINGS),
    },
    update: {
      description:
        "Change the secret to what the global arguments set, and leave the rest. Hosts can only be added together with the value",
      arguments: z.object({}),
      execute: (_args: any, context: any) => updateSecret(context, SETTINGS),
    },
    get: {
      description: "Read a secret and store what is known of it",
      arguments: z.object({
        name: z.string().describe(
          "Secret name; defaults to the name global argument.",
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
      description: "Delete a secret. Daytona refuses while a sandbox has it",
      kind: "action",
      arguments: z.object({
        name: z.string().describe(
          "Secret name; defaults to the name global argument.",
        ).optional(),
        waitSeconds: z.number().min(0).max(3600).default(30).describe(
          "How long, in seconds, to wait for sandboxes that were deleted to let go of it.",
        ),
      }),
      execute: (args: any, context: any) => deleteSecret(context, args),
    },
  },
};
