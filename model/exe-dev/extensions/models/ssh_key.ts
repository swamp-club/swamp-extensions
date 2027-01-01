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

// Auto-generated extension model for @swamp/exe-dev/ssh-key
// Do not edit manually. Re-generate with: deno task generate:exe-dev

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for exe.dev SSH key.
 *
 * A public key that can sign in to your exe.dev account, or only to
 * chosen VMs. A key cannot be changed, apart from its name.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import type { FlagArg } from "./_lib/exe_dev.ts";
import {
  addSshKey,
  deleteKey,
  getKey,
  listKeys,
  renameKey,
  syncKey,
} from "./_lib/keys.ts";

const GlobalArgsSchema = z.object({
  name: z.string().describe("Key name. It replaces the comment in publicKey.")
    .optional(),
  publicKey: z.string().describe("The public key: the one line of a .pub file.")
    .optional(),
  ips: z.string().describe(
    "Comma-separated CIDR ranges to allow use from, e.g. 203.0.113.0/24,2001:db8::/32.",
  ).optional(),
  sshUser: z.string().describe(
    "With vms, the Unix user to log in as (default: the VM's default user).",
  ).optional(),
  tag: z.string().describe("Limit the key to VMs with this tag.").optional(),
  vms: z.array(z.string().min(1)).describe("Limit the key to these VMs.")
    .optional(),
  token: z.string().meta({ sensitive: true }).describe(
    "exe.dev API token. Overrides the EXE_TOKEN environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  baseUrl: z.string().describe(
    "exe.dev URL. Defaults to EXE_BASE_URL, then https://exe.dev.",
  ).optional(),
});

const InputsSchema = z.object({});

const CREATE_FLAGS: FlagArg[] = [
  { arg: "ips", flag: "ips", kind: "string" },
  { arg: "sshUser", flag: "ssh-user", kind: "string" },
  { arg: "tag", flag: "tag", kind: "string" },
  { arg: "vms", flag: "vm", kind: "nonempty" },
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
  "permissions": z.unknown().describe(
    "What the key may do; known only right after create",
  ).optional(),
}).passthrough();

/** Swamp extension model for exe.dev SSH key. Registered at `@swamp/exe-dev/ssh-key`. */
export const model = {
  type: "@swamp/exe-dev/ssh-key",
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
      description: "The key",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Add the public key. Refuses a name that is already taken",
      arguments: z.object({}),
      execute: (_args: any, context: any) => addSshKey(context, CREATE_FLAGS),
    },
    get: {
      description: "Read an SSH key and store it; also adopts an existing one",
      arguments: z.object({
        name: z.string().describe(
          "SSH key name; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => getKey(context, args, "ssh"),
    },
    sync: {
      description:
        "Refresh the stored SSH key, recording it as not_found when it is gone",
      arguments: z.object({}),
      execute: (_args: any, context: any) => syncKey(context, "ssh"),
    },
    list: {
      description: "Store every SSH key of the account",
      arguments: z.object({}),
      execute: (_args: any, context: any) => listKeys(context, "ssh"),
    },
    rename: {
      description: "Rename an SSH key",
      arguments: z.object({
        name: z.string().describe(
          "SSH key name; defaults to the name global argument.",
        ).optional(),
        newName: z.string().describe("The new name."),
      }),
      execute: (args: any, context: any) => renameKey(context, args, "ssh"),
    },
    delete: {
      description: "Remove an SSH key, which stops working at once",
      kind: "action",
      arguments: z.object({
        name: z.string().describe(
          "SSH key name; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => deleteKey(context, args, "ssh"),
    },
  },
};
