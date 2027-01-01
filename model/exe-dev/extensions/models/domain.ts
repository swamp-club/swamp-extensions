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

// Auto-generated extension model for @swamp/exe-dev/domain
// Do not edit manually. Re-generate with: deno task generate:exe-dev

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for custom domain of an exe.dev VM.
 *
 * A domain of yours that serves a VM's web address, with a certificate
 * from exe.dev. Its DNS must point at the VM first: `create` fails and
 * stores the DNS records it needs until they exist.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  createDomain,
  deleteDomain,
  getDomain,
  listDomains,
  syncDomain,
} from "./_lib/domain.ts";

const GlobalArgsSchema = z.object({
  vm: z.string().describe("Name of the VM that serves the domain.").optional(),
  domain: z.string().describe(
    "The domain, such as app.example.com, or *.app.example.com for every name one level below it.",
  ).optional(),
  wildcard: z.boolean().describe(
    "Use one certificate for every name beside this one: *.example.com for app.example.com. Needs a team plan and an extra DNS record.",
  ).optional(),
  token: z.string().meta({ sensitive: true }).describe(
    "exe.dev API token. Overrides the EXE_TOKEN environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  baseUrl: z.string().describe(
    "exe.dev URL. Defaults to EXE_BASE_URL, then https://exe.dev.",
  ).optional(),
});

const InputsSchema = z.object({});

const StateSchema = z.object({
  "vm_name": z.string().optional(),
  "domain": z.string().optional(),
  "wildcard": z.boolean().optional(),
  "wildcard_base": z.string().describe(
    "With a wildcard certificate: the base it covers.",
  ).optional(),
  "pattern": z.boolean().describe("For a `*.<base>` pattern.").optional(),
  "status": z.string().describe("active, deleted or not_found").optional(),
  "deletedAt": z.string().optional(),
}).passthrough();

/** Swamp extension model for custom domain of an exe.dev VM. Registered at `@swamp/exe-dev/domain`. */
export const model = {
  type: "@swamp/exe-dev/domain",
  version: "2027.01.01.1",
  upgrades: [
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
      description: "The domain",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
    dns: {
      description: "DNS records that must exist before create can succeed",
      schema: z.object({
        vm_name: z.string(),
        domain: z.string(),
        records: z.array(z.object({
          type: z.string(),
          name: z.string(),
          value: z.string(),
        })),
      }),
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Put the domain on the VM. Fails, and stores the DNS records to add, until its DNS is right",
      arguments: z.object({}),
      execute: (_args: any, context: any) => createDomain(context),
    },
    get: {
      description:
        "Read a domain of the VM and store it; also adopts an existing one",
      arguments: z.object({
        domain: z.string().describe(
          "Domain; defaults to the domain global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => getDomain(context, args),
    },
    sync: {
      description:
        "Refresh the stored domain, recording it as not_found when it is gone",
      arguments: z.object({}),
      execute: (_args: any, context: any) => syncDomain(context),
    },
    list: {
      description: "Store the domains of every VM",
      arguments: z.object({}),
      execute: (_args: any, context: any) => listDomains(context),
    },
    delete: {
      description: "Take a domain off the VM. Your DNS records stay",
      kind: "action",
      arguments: z.object({
        domain: z.string().describe(
          "Domain; defaults to the domain global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => deleteDomain(context, args),
    },
  },
};
