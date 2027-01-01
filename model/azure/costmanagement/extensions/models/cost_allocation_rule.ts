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

// Auto-generated extension model for @swamp/azure/costmanagement/cost-allocation-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CostManagement/costAllocationRules.
 *
 * The cost allocation rule model definition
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
      "/providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/costAllocationRules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2020-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/costAllocationRules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2020-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/costAllocationRules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2020-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/costAllocationRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2020-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CostManagement",
    "resourceType": "costAllocationRules",
    "instancePath":
      "/providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/costAllocationRules/{ruleName}",
    "pathParams": {
      "billingAccountId": "billingAccountId",
      "ruleName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2020-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-03-01",
        null,
      ],
      [
        "properties",
        "2023-08-01",
        null,
      ],
      [
        "properties.description",
        "2023-08-01",
        null,
      ],
      [
        "properties.details",
        "2023-08-01",
        null,
      ],
      [
        "properties.details.sourceResources",
        "2023-08-01",
        null,
      ],
      [
        "properties.details.sourceResources[].resourceType",
        "2023-08-01",
        null,
      ],
      [
        "properties.details.sourceResources[].name",
        "2023-08-01",
        null,
      ],
      [
        "properties.details.sourceResources[].values",
        "2023-08-01",
        null,
      ],
      [
        "properties.details.targetResources",
        "2023-08-01",
        null,
      ],
      [
        "properties.details.targetResources[].resourceType",
        "2023-08-01",
        null,
      ],
      [
        "properties.details.targetResources[].name",
        "2023-08-01",
        null,
      ],
      [
        "properties.details.targetResources[].values",
        "2023-08-01",
        null,
      ],
      [
        "properties.details.targetResources[].values[].name",
        "2023-08-01",
        null,
      ],
      [
        "properties.details.targetResources[].values[].percentage",
        "2023-08-01",
        null,
      ],
      [
        "properties.details.targetResources[].policyType",
        "2023-08-01",
        null,
      ],
      [
        "properties.status",
        "2023-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SourceCostAllocationResourceInput = z.object({
  "resourceType": z.string().describe(
    "Type of resources contained in this cost allocation rule Known values: Dimension, Tag.",
  ),
  "name": z.string().describe(
    "If resource type is dimension, this must be either ResourceGroupName or SubscriptionId. If resource type is tag, this must be a valid Azure tag",
  ),
  "values": z.array(z.string()).describe(
    "Source Resources for cost allocation. This list cannot contain more than 25 values.",
  ),
});

const CostAllocationProportionInput = z.object({
  "name": z.string().describe("Target resource for cost allocation"),
  "percentage": z.number().describe(
    "Percentage of source cost to allocate to this resource. This value can be specified to two decimal places and the total percentage of all resources in this rule must sum to 100.00.",
  ),
});

const TargetCostAllocationResourceInput = z.object({
  "resourceType": z.string().describe(
    "Type of resources contained in this cost allocation rule Known values: Dimension, Tag.",
  ),
  "name": z.string().describe(
    "If resource type is dimension, this must be either ResourceGroupName or SubscriptionId. If resource type is tag, this must be a valid Azure tag",
  ),
  "values": z.array(CostAllocationProportionInput).describe(
    "Target resources for cost allocation. This list cannot contain more than 25 values.",
  ),
  "policyType": z.string().describe(
    "Method of cost allocation for the rule Known values: FixedProportion.",
  ),
});

const CostAllocationRuleDetailsInput = z.object({
  "sourceResources": z.array(SourceCostAllocationResourceInput).describe(
    "Source resources for cost allocation. At this time, this list can contain no more than one element.",
  ).nullish(),
  "targetResources": z.array(TargetCostAllocationResourceInput).describe(
    "Target resources for cost allocation. At this time, this list can contain no more than one element.",
  ).nullish(),
});

const CostAllocationRulePropertiesInput = z.object({
  "description": z.string().describe("Description of a cost allocation rule.")
    .nullish(),
  "details": CostAllocationRuleDetailsInput.describe(
    "Resource information for the cost allocation rule",
  ),
  "status": z.string().describe(
    "Status of the rule Known values: NotActive, Active, Processing.",
  ),
});

const SourceCostAllocationResourceCreate: z.ZodType = z.object({
  "resourceType": z.string().nullish(),
  "name": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const CostAllocationProportionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "percentage": z.number().nullish(),
});

const TargetCostAllocationResourceCreate: z.ZodType = z.object({
  "resourceType": z.string().nullish(),
  "name": z.string().nullish(),
  "values": z.array(CostAllocationProportionCreate).nullish(),
  "policyType": z.string().nullish(),
});

const CostAllocationRuleDetailsCreate: z.ZodType = z.object({
  "sourceResources": z.array(SourceCostAllocationResourceCreate).nullish(),
  "targetResources": z.array(TargetCostAllocationResourceCreate).nullish(),
});

const CostAllocationRulePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "details": CostAllocationRuleDetailsCreate.nullish(),
  "status": z.string().nullish(),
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

const SourceCostAllocationResource = z.looseObject({
  "resourceType": z.string().describe(
    "Type of resources contained in this cost allocation rule",
  ).nullish(),
  "name": z.string().describe(
    "If resource type is dimension, this must be either ResourceGroupName or SubscriptionId. If resource type is tag, this must be a valid Azure tag",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "Source Resources for cost allocation. This list cannot contain more than 25 values.",
  ).nullish(),
});

const CostAllocationProportion = z.looseObject({
  "name": z.string().describe("Target resource for cost allocation").nullish(),
  "percentage": z.number().describe(
    "Percentage of source cost to allocate to this resource. This value can be specified to two decimal places and the total percentage of all resources in this rule must sum to 100.00.",
  ).nullish(),
});

const TargetCostAllocationResource = z.looseObject({
  "resourceType": z.string().describe(
    "Type of resources contained in this cost allocation rule",
  ).nullish(),
  "name": z.string().describe(
    "If resource type is dimension, this must be either ResourceGroupName or SubscriptionId. If resource type is tag, this must be a valid Azure tag",
  ).nullish(),
  "values": z.array(CostAllocationProportion).describe(
    "Target resources for cost allocation. This list cannot contain more than 25 values.",
  ).nullish(),
  "policyType": z.string().describe("Method of cost allocation for the rule")
    .nullish(),
});

const CostAllocationRuleDetails = z.looseObject({
  "sourceResources": z.array(SourceCostAllocationResource).describe(
    "Source resources for cost allocation. At this time, this list can contain no more than one element.",
  ).nullish(),
  "targetResources": z.array(TargetCostAllocationResource).describe(
    "Target resources for cost allocation. At this time, this list can contain no more than one element.",
  ).nullish(),
});

const CostAllocationRuleProperties = z.looseObject({
  "description": z.string().describe("Description of a cost allocation rule.")
    .nullish(),
  "details": CostAllocationRuleDetails.describe(
    "Resource information for the cost allocation rule",
  ).nullish(),
  "status": z.string().describe("Status of the rule").nullish(),
  "createdDate": z.string().describe(
    "Time at which the rule was created. Rules that change cost for the same resource are applied in order of creation.",
  ).nullish(),
  "updatedDate": z.string().describe("Time at which the rule was last updated.")
    .nullish(),
});

const CostAllocationRuleDefinition = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Cost allocation rule name. The name cannot include spaces or any non alphanumeric characters other than '_' and '-'. The max length is 260 characters.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CostAllocationRuleProperties.describe(
    "Cost allocation rule properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CostAllocationRulePropertiesCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the cost-allocation-rule (path parameter ruleName).",
  ).optional(),
  "properties": CostAllocationRulePropertiesInput.describe(
    "Cost allocation rule properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.CostManagement/costAllocationRules. Registered at `@swamp/azure/costmanagement/cost-allocation-rule`. */
export const model = {
  type: "@swamp/azure/costmanagement/cost-allocation-rule",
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
        "Microsoft.CostManagement/costAllocationRules as last read from Azure",
      schema: CostAllocationRuleDefinition,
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
        "A cost-allocation-rule found by list, named from its ARM ID",
      schema: CostAllocationRuleDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cost-allocation-rule, or converge it to the definition (PUT is idempotent).",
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
        "Get a cost allocation rule by rule name and billing account or enterprise enrollment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cost-allocation-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Delete cost allocation rule for billing account or enterprise enrollment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cost-allocation-rule resources; each is stored as an item named from its ARM ID. Operations: list.",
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
