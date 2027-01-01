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

// Auto-generated extension model for @swamp/azure/costmanagement/markup-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CostManagement/markupRules.
 *
 * Markup rule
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
  deleteResource,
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
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.CostManagement/markupRules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2022-10-05-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.CostManagement/markupRules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2022-10-05-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.CostManagement/markupRules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2022-10-05-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.CostManagement/markupRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2022-10-05-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CostManagement",
    "resourceType": "markupRules",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.CostManagement/markupRules/{ruleName}",
    "pathParams": {
      "billingAccountId": "billingAccountId",
      "billingProfileId": "billingProfileId",
      "ruleName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2022-10-05-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-03-01",
        null,
      ],
      [
        "properties",
        "2025-03-01",
        null,
      ],
      [
        "properties.description",
        "2025-03-01",
        null,
      ],
      [
        "properties.percentage",
        "2025-03-01",
        null,
      ],
      [
        "properties.startDate",
        "2025-03-01",
        null,
      ],
      [
        "properties.endDate",
        "2025-03-01",
        null,
      ],
      [
        "properties.customerDetails",
        "2025-03-01",
        null,
      ],
      [
        "properties.customerDetails.billingAccountId",
        "2025-03-01",
        null,
      ],
      [
        "properties.customerDetails.billingProfileId",
        "2025-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CustomerMetadataInput = z.object({
  "billingAccountId": z.string().describe("Customer billing account id"),
  "billingProfileId": z.string().describe("Customer billing profile id"),
});

const MarkupRulePropertiesInput = z.object({
  "description": z.string().describe("The description of the markup rule.")
    .nullish(),
  "percentage": z.number().describe("The markup percentage of the rule."),
  "startDate": z.string().describe("Starting date of the markup rule."),
  "endDate": z.string().describe("Ending date of the markup rule.").nullish(),
  "customerDetails": CustomerMetadataInput.describe(
    "Customer information for the markup rule.",
  ),
});

const CustomerMetadataCreate: z.ZodType = z.object({
  "billingAccountId": z.string().nullish(),
  "billingProfileId": z.string().nullish(),
});

const MarkupRulePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "percentage": z.number().nullish(),
  "startDate": z.string().nullish(),
  "endDate": z.string().nullish(),
  "customerDetails": CustomerMetadataCreate.nullish(),
});

const SystemData = z.looseObject({
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const CustomerMetadata = z.looseObject({
  "billingAccountId": z.string().describe("Customer billing account id")
    .nullish(),
  "billingProfileId": z.string().describe("Customer billing profile id")
    .nullish(),
});

const MarkupRuleProperties = z.looseObject({
  "description": z.string().describe("The description of the markup rule.")
    .nullish(),
  "percentage": z.number().describe("The markup percentage of the rule.")
    .nullish(),
  "startDate": z.string().describe("Starting date of the markup rule.")
    .nullish(),
  "endDate": z.string().describe("Ending date of the markup rule.").nullish(),
  "customerDetails": CustomerMetadata.describe(
    "Customer information for the markup rule.",
  ).nullish(),
});

const MarkupRule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Markup rule name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MarkupRuleProperties.describe("Markup rule properties")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MarkupRulePropertiesCreate.nullish(),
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
  "billingAccountId": z.string().describe("Path parameter billingAccountId.")
    .optional(),
  "billingProfileId": z.string().describe("Path parameter billingProfileId.")
    .optional(),
  "name": z.string().describe(
    "Name of the markup-rule (path parameter ruleName).",
  ).optional(),
  "properties": MarkupRulePropertiesInput.describe("Markup rule properties")
    .nullish(),
});

/** Swamp extension model for Microsoft.CostManagement/markupRules. Registered at `@swamp/azure/costmanagement/markup-rule`. */
export const model = {
  type: "@swamp/azure/costmanagement/markup-rule",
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
        "Microsoft.CostManagement/markupRules as last read from Azure",
      schema: MarkupRule,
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
      description: "A markup-rule found by list, named from its ARM ID",
      schema: MarkupRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the markup-rule, or converge it to the definition (PUT is idempotent).",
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
        "Get a markup rule by name for a billing account and billing profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the markup-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Delete a markup rule for a billing account and billing profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List markup-rule resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
