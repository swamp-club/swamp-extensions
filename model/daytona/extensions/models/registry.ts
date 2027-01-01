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

// Auto-generated extension model for @swamp/daytona/registry
// Do not edit manually. Re-generate with: deno task generate:daytona

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for the logins that Daytona uses to pull images from
 * private registries.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  deleteRegistry,
  getRegistry,
  listAndStoreRegistries,
  setRegistry,
  syncRegistry,
} from "./_lib/registry.ts";

const GlobalArgsSchema = z.object({
  apiKey: z.string().meta({ sensitive: true }).describe(
    "Daytona API key. Defaults to the DAYTONA_API_KEY environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  host: z.string().describe(
    "Host of the registry, such as ghcr.io. Needed by set.",
  ).optional(),
  description: z.string().describe("A note of your own. Not secret.")
    .optional(),
  kind: z.enum(["basic", "ghcr", "gcr", "ecr", "ecr_role"]).describe(
    "How to log in: basic for most registries. For ecr_role the username is the ARN of a role, and there is no password.",
  ).optional(),
  password: z.string().meta({ sensitive: true }).describe(
    "Password or token. Wire with a vault.get(...) expression. Needed by set, except for ecr_role.",
  ).optional(),
  username: z.string().describe("User name. Needed by set.").optional(),
});

const RESOURCES = {
  state: {
    description: "A registry, without its password",
    schema: z.looseObject({
      created_at: z.string().nullish(),
      description: z.string().nullish(),
      host: z.string().nullish(),
      kind: z.string().nullish(),
      updated_at: z.string().nullish(),
      username: z.string().nullish(),
      existed: z.boolean().nullish(),
      deletedAt: z.string().nullish(),
      status: z.string().nullish(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
} as const;

/** What is sent to Daytona. */
const SETTINGS = ["description", "kind", "password", "username"];

/** Swamp extension model for Daytona registry. Registered at `@swamp/daytona/registry`. */
export const model = {
  type: "@swamp/daytona/registry",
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
    set: {
      description:
        "Store the login for the registry, in place of one that is there",
      arguments: z.object({}),
      execute: (_args: any, context: any) => setRegistry(context, SETTINGS),
    },
    get: {
      description: "Read a registry and store what is known of it",
      arguments: z.object({
        host: z.string().describe(
          "Registry host; defaults to the host global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => getRegistry(context, args),
    },
    sync: {
      description:
        "Refresh the stored registry, recording it as not_found when it is gone",
      arguments: z.object({}),
      execute: (_args: any, context: any) => syncRegistry(context),
    },
    list: {
      description: "Store every registry of the project, without the passwords",
      arguments: z.object({}),
      execute: (_args: any, context: any) => listAndStoreRegistries(context),
    },
    delete: {
      description: "Delete the login for a registry. Images that exist stay",
      kind: "action",
      arguments: z.object({
        host: z.string().describe(
          "Registry host; defaults to the host global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => deleteRegistry(context, args),
    },
  },
};
