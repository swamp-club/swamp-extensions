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

// Auto-generated extension model for @swamp/exe-dev/api-key
// Do not edit manually. Re-generate with: deno task generate:exe-dev

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for exe.dev API key.
 *
 * A token for exe.dev's HTTPS API, or for one VM's HTTPS endpoints.
 * exe.dev shows the token once, so `create` puts it in a vault.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import type { FlagArg } from "./_lib/exe_dev.ts";
import {
  deleteKey,
  generateApiKey,
  getKey,
  listKeys,
  renameKey,
  syncKey,
} from "./_lib/keys.ts";

const GlobalArgsSchema = z.object({
  name: z.string().describe("Key name.").optional(),
  cmds: z.string().describe(
    "Commands the key may run, separated by commas. Without it exe.dev chooses a default set.",
  ).optional(),
  exp: z.string().describe("Expiry duration (e.g. 30d, 1y) or 'never'.")
    .optional(),
  ips: z.string().describe(
    "Comma-separated CIDR ranges to allow use from, e.g. 203.0.113.0/24,2001:db8::/32.",
  ).optional(),
  tag: z.string().describe("Limit the key to VMs with this tag.").optional(),
  vm: z.string().describe(
    "Make a key for this VM's HTTPS endpoints instead of exe.dev commands.",
  ).optional(),
  token: z.string().meta({ sensitive: true }).describe(
    "exe.dev API token. Overrides the EXE_TOKEN environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  baseUrl: z.string().describe(
    "exe.dev URL. Defaults to EXE_BASE_URL, then https://exe.dev.",
  ).optional(),
});

const InputsSchema = z.object({});

const CREATE_FLAGS: FlagArg[] = [
  { arg: "cmds", flag: "cmds", kind: "string" },
  { arg: "exp", flag: "exp", kind: "string" },
  { arg: "ips", flag: "ips", kind: "string" },
  { arg: "tag", flag: "tag", kind: "string" },
  { arg: "vm", flag: "vm", kind: "string" },
];

const StateSchema = z.object({
  "name": z.string().optional(),
  "fingerprint": z.string().optional(),
  "public_key": z.string().optional(),
  "added_at": z.string().optional(),
  "last_used_at": z.string().nullable().optional(),
  "expires_at": z.string().nullable().optional(),
  "current": z.boolean().describe("The key this model signs in with")
    .optional(),
  "status": z.string().describe("active, renamed, deleted or not_found")
    .optional(),
  "renamedTo": z.string().optional(),
  "deletedAt": z.string().optional(),
  "api_key_hint": z.string().describe("The last characters of the token")
    .optional(),
}).passthrough();

/** Swamp extension model for exe.dev API key. Registered at `@swamp/exe-dev/api-key`. */
export const model = {
  type: "@swamp/exe-dev/api-key",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.27.2",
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
  inputsSchema: InputsSchema,
  resources: {
    state: {
      description: "The key, without its token",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
    key: {
      description: "The token, as create returned it",
      schema: z.object({
        token: z.string().optional().meta({ sensitive: true }),
        "name": z.string().optional(),
        "label": z.string().optional(),
        "namespace": z.string().describe(
          "Where the key works: exe.dev's API, or one VM's HTTPS endpoints.",
        ).optional(),
        "fingerprint": z.string().describe(
          "The fingerprint of the key's SSH key, as in `ssh-key list`.",
        ).optional(),
        "expires_at": z.string().describe(
          "When the key expires, in RFC 3339 format; absent if it does not.",
        ).optional(),
        "ips": z.array(z.string()).describe(
          "The CIDR ranges the key can be used from; absent if from anywhere.",
        ).optional(),
      }).passthrough(),
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Generate the key and store its token in a vault. Refuses a name that is already taken",
      arguments: z.object({}),
      execute: (_args: any, context: any) =>
        generateApiKey(context, CREATE_FLAGS),
    },
    get: {
      description: "Read an API key and store it; also adopts an existing one",
      arguments: z.object({
        name: z.string().describe(
          "API key name; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => getKey(context, args, "api"),
    },
    sync: {
      description:
        "Refresh the stored API key, recording it as not_found when it is gone",
      arguments: z.object({}),
      execute: (_args: any, context: any) => syncKey(context, "api"),
    },
    list: {
      description: "Store every API key of the account",
      arguments: z.object({}),
      execute: (_args: any, context: any) => listKeys(context, "api"),
    },
    rename: {
      description: "Rename an API key",
      arguments: z.object({
        name: z.string().describe(
          "API key name; defaults to the name global argument.",
        ).optional(),
        newName: z.string().describe("The new name."),
      }),
      execute: (args: any, context: any) => renameKey(context, args, "api"),
    },
    delete: {
      description: "Remove an API key, which stops working at once",
      kind: "action",
      arguments: z.object({
        name: z.string().describe(
          "API key name; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => deleteKey(context, args, "api"),
    },
  },
};
