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

// Auto-generated extension model for @swamp/azure/machinelearning/commitment-plan
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearning/commitmentPlans.
 *
 * Retrieve an Azure ML commitment plan by its subscription, resource group and name.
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
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/commitmentPlans/{commitmentPlanName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/commitmentPlans/{commitmentPlanName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/commitmentPlans/{commitmentPlanName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/commitmentPlans/{commitmentPlanName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-05-01-preview",
    ],
  },
  "list:listInResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/commitmentPlans",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.MachineLearning/commitmentPlans",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-05-01-preview",
    ],
  },
  "usageHistoryList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/commitmentPlans/{commitmentPlanName}/usageHistory",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearning",
    "resourceType": "commitmentPlans",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/commitmentPlans/{commitmentPlanName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "commitmentPlanName": "name",
    },
    "knownApiVersions": [
      "2016-05-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ResourceSkuInput = z.object({
  "capacity": z.number().int().describe(
    "The scale-out capacity of the resource. 1 is 1x, 2 is 2x, etc. This impacts the quantities and cost of any commitment plan resource.",
  ).nullish(),
  "name": z.string().describe(
    "The SKU name. Along with tier, uniquely identifies the SKU.",
  ).nullish(),
  "tier": z.string().describe(
    "The SKU tier. Along with name, uniquely identifies the SKU.",
  ).nullish(),
});

const ResourceSkuCreate: z.ZodType = z.object({
  "capacity": z.number().int().nullish(),
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const ResourceSkuUpdate: z.ZodType = z.object({
  "capacity": z.number().int().nullish(),
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const PlanQuantity = z.looseObject({
  "allowance": z.number().describe(
    "The quantity added to the commitment plan at an interval specified by its allowance frequency.",
  ).nullish(),
  "amount": z.number().describe(
    "The quantity available to the plan the last time usage was calculated.",
  ).nullish(),
  "includedQuantityMeter": z.string().describe(
    "The Azure meter for usage against included quantities.",
  ).nullish(),
  "overageMeter": z.string().describe(
    "The Azure meter for usage which exceeds included quantities.",
  ).nullish(),
});

const CommitmentPlanProperties = z.looseObject({
  "chargeForOverage": z.boolean().describe(
    "Indicates whether usage beyond the commitment plan's included quantities will be charged.",
  ).nullish(),
  "chargeForPlan": z.boolean().describe(
    "Indicates whether the commitment plan will incur a charge.",
  ).nullish(),
  "creationDate": z.string().describe(
    "The date at which this commitment plan was created, in ISO 8601 format.",
  ).nullish(),
  "includedQuantities": z.record(z.string(), PlanQuantity.nullable()).describe(
    "The included resource quantities this plan gives you.",
  ).nullish(),
  "maxAssociationLimit": z.number().int().describe(
    "The maximum number of commitment associations that can be children of this commitment plan.",
  ).nullish(),
  "maxCapacityLimit": z.number().int().describe(
    "The maximum scale-out capacity for this commitment plan.",
  ).nullish(),
  "minCapacityLimit": z.number().int().describe(
    "The minimum scale-out capacity for this commitment plan.",
  ).nullish(),
  "planMeter": z.string().describe(
    "The Azure meter which will be used to charge for this commitment plan.",
  ).nullish(),
  "refillFrequencyInDays": z.number().int().describe(
    "The frequency at which this commitment plan's included quantities are refilled.",
  ).nullish(),
  "suspendPlanOnOverage": z.boolean().describe(
    "Indicates whether this commitment plan will be moved into a suspended state if usage goes beyond the commitment plan's included quantities.",
  ).nullish(),
});

const ResourceSku = z.looseObject({
  "capacity": z.number().int().describe(
    "The scale-out capacity of the resource. 1 is 1x, 2 is 2x, etc. This impacts the quantities and cost of any commitment plan resource.",
  ).nullish(),
  "name": z.string().describe(
    "The SKU name. Along with tier, uniquely identifies the SKU.",
  ).nullish(),
  "tier": z.string().describe(
    "The SKU tier. Along with name, uniquely identifies the SKU.",
  ).nullish(),
});

const CommitmentPlan = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "User-defined tags for the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "An entity tag used to enforce optimistic concurrency.",
  ).nullish(),
  "properties": CommitmentPlanProperties.describe(
    "The commitment plan properties.",
  ).nullish(),
  "sku": ResourceSku.describe("The commitment plan SKU.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "etag": z.string().nullish(),
  "sku": ResourceSkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": ResourceSkuUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the commitment-plan (path parameter commitmentPlanName).",
  ).optional(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "User-defined tags for the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "An entity tag used to enforce optimistic concurrency.",
  ).nullish(),
  "sku": ResourceSkuInput.describe("The commitment plan SKU.").nullish(),
});

/** Swamp extension model for Microsoft.MachineLearning/commitmentPlans. Registered at `@swamp/azure/machinelearning/commitment-plan`. */
export const model = {
  type: "@swamp/azure/machinelearning/commitment-plan",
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
        "Microsoft.MachineLearning/commitmentPlans as last read from Azure",
      schema: CommitmentPlan,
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
      description: "A commitment-plan found by list, named from its ARM ID",
      schema: CommitmentPlan,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the commitment-plan, or converge it to the definition (PUT is idempotent).",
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
        "Retrieve an Azure ML commitment plan by its subscription, resource group and name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the commitment-plan is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch an existing Azure ML commitment plan resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Remove an existing Azure ML commitment plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List commitment-plan resources; each is stored as an item named from its ARM ID. Operations: listInResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listInResourceGroup", "list"]).default(
          "listInResourceGroup",
        )
          .describe("Which list operation to call"),
        "$skipToken": z.string().describe("Continuation token for pagination.")
          .optional(),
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
    "usageHistoryList": {
      description:
        "Retrieve the usage history for an Azure ML commitment plan.",
      arguments: z.object({
        "$skipToken": z.string().describe("Continuation token for pagination.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["usageHistoryList"],
          "usageHistoryList",
          args,
          false,
        ),
    },
  },
};
