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

// Auto-generated extension model for @swamp/azure/billing/billing-account-billing-profile-instruction
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts/billingProfiles/instructions.
 *
 * Get the instruction by name. These are custom billing instructions and are only applicable for certain customers.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  createOrReplace,
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/instructions/{instructionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-05-01",
      "2019-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/instructions/{instructionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-05-01",
      "2019-10-01-preview",
    ],
  },
  "list:listByBillingProfile": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/instructions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-05-01",
      "2019-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Billing",
    "resourceType": "billingAccounts/billingProfiles/instructions",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/instructions/{instructionName}",
    "pathParams": {
      "billingAccountName": "billingAccountName",
      "billingProfileName": "billingProfileName",
      "instructionName": "name",
    },
    "knownApiVersions": [
      "2020-05-01",
      "2019-10-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2020-05-01",
        null,
      ],
      [
        "properties.amount",
        "2020-05-01",
        null,
      ],
      [
        "properties.startDate",
        "2020-05-01",
        null,
      ],
      [
        "properties.endDate",
        "2020-05-01",
        null,
      ],
      [
        "properties.creationDate",
        "2020-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const InstructionPropertiesInput = z.object({
  "amount": z.number().describe(
    "The amount budgeted for this billing instruction.",
  ),
  "startDate": z.string().describe(
    "The date this billing instruction goes into effect.",
  ),
  "endDate": z.string().describe(
    "The date this billing instruction is no longer in effect.",
  ),
  "creationDate": z.string().describe(
    "The date this billing instruction was created.",
  ).nullish(),
});

const InstructionPropertiesCreate: z.ZodType = z.object({
  "amount": z.number().nullish(),
  "startDate": z.string().nullish(),
  "endDate": z.string().nullish(),
  "creationDate": z.string().nullish(),
});

const InstructionProperties = z.looseObject({
  "amount": z.number().describe(
    "The amount budgeted for this billing instruction.",
  ).nullish(),
  "startDate": z.string().describe(
    "The date this billing instruction goes into effect.",
  ).nullish(),
  "endDate": z.string().describe(
    "The date this billing instruction is no longer in effect.",
  ).nullish(),
  "creationDate": z.string().describe(
    "The date this billing instruction was created.",
  ).nullish(),
});

const Instruction = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": InstructionProperties.describe(
    "A billing instruction used during invoice generation.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": InstructionPropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "billingAccountName": z.string().describe(
    "Path parameter billingAccountName.",
  ).optional(),
  "billingProfileName": z.string().describe(
    "Path parameter billingProfileName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the billing-account-billing-profile-instruction (path parameter instructionName).",
  ).optional(),
  "properties": InstructionPropertiesInput.describe(
    "A billing instruction used during invoice generation.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts/billingProfiles/instructions. Registered at `@swamp/azure/billing/billing-account-billing-profile-instruction`. */
export const model = {
  type: "@swamp/azure/billing/billing-account-billing-profile-instruction",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description:
        "Descriptions or types updated from the specs; stored attributes need no change",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Billing/billingAccounts/billingProfiles/instructions as last read from Azure",
      schema: Instruction,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    item: {
      description:
        "A billing-account-billing-profile-instruction found by list, named from its ARM ID",
      schema: Instruction,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the billing-account-billing-profile-instruction, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        createOrReplace(
          context,
          RESOURCE,
          OPS.create,
          CREATE_BODY,
          REQUIRED,
          args,
        ),
    },
    get: {
      description:
        "Get the instruction by name. These are custom billing instructions and are only applicable for certain customers.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-account-billing-profile-instruction is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List billing-account-billing-profile-instruction resources; each is stored as an item named from its ARM ID. Operations: listByBillingProfile.",
      arguments: z.object({
        listOperation: z.enum(["listByBillingProfile"]).default(
          "listByBillingProfile",
        )
          .describe("Which list operation to call"),
      }),
      execute: (
        args: Record<string, unknown> & { listOperation: string },
        context: ModelContext,
      ) =>
        listResources(
          context,
          RESOURCE,
          OPS["list:" + args.listOperation],
          args,
        ),
    },
  },
};
