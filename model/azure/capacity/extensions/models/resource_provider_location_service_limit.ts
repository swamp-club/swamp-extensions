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

// Auto-generated extension model for @swamp/azure/capacity/resource-provider-location-service-limit
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Capacity/resourceProviders/locations/serviceLimits.
 *
 * Quota properties.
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
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/resourceProviders/{providerId}/locations/{location}/serviceLimits/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-10-25",
      "2019-07-19-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/resourceProviders/{providerId}/locations/{location}/serviceLimits/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-10-25",
      "2019-07-19-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/resourceProviders/{providerId}/locations/{location}/serviceLimits/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-10-25",
      "2019-07-19-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/resourceProviders/{providerId}/locations/{location}/serviceLimits",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-10-25",
      "2019-07-19-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Capacity",
    "resourceType": "resourceProviders/locations/serviceLimits",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/resourceProviders/{providerId}/locations/{location}/serviceLimits/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "providerId": "providerId",
      "location": "location",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2020-10-25",
      "2019-07-19-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2020-10-25",
        null,
      ],
      [
        "properties",
        "2020-10-25",
        null,
      ],
      [
        "properties.limit",
        "2020-10-25",
        null,
      ],
      [
        "properties.unit",
        "2020-10-25",
        null,
      ],
      [
        "properties.name",
        "2020-10-25",
        null,
      ],
      [
        "properties.name.value",
        "2020-10-25",
        null,
      ],
      [
        "properties.resourceType",
        "2020-10-25",
        null,
      ],
      [
        "properties.properties",
        "2020-10-25",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ResourceNameInput = z.object({
  "value": z.string().describe("Resource name.").nullish(),
});

const QuotaPropertiesInput = z.object({
  "limit": z.number().int().describe("Quota properties.").nullish(),
  "unit": z.string().describe(
    "The limit units, such as **count** and **bytes**. Use the unit field provided in the response of the GET quota operation.",
  ).nullish(),
  "name": ResourceNameInput.describe(
    "Name of the resource provide by the resource provider. Use this property for quotaRequests resource operations.",
  ).nullish(),
  "resourceType": z.string().describe(
    "The name of the resource type. Known values: standard, dedicated, lowPriority, shared, serviceSpecific.",
  ).nullish(),
  "properties": z.unknown().describe(
    "Additional properties for the specified resource provider.",
  ).nullish(),
});

const ResourceNameCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const QuotaPropertiesCreate: z.ZodType = z.object({
  "limit": z.number().int().nullish(),
  "unit": z.string().nullish(),
  "name": ResourceNameCreate.nullish(),
  "resourceType": z.string().nullish(),
  "properties": z.unknown().nullish(),
});

const ResourceNameUpdate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const QuotaPropertiesUpdate: z.ZodType = z.object({
  "limit": z.number().int().nullish(),
  "unit": z.string().nullish(),
  "name": ResourceNameUpdate.nullish(),
  "resourceType": z.string().nullish(),
  "properties": z.unknown().nullish(),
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

const ResourceName = z.looseObject({
  "value": z.string().describe("Resource name.").nullish(),
  "localizedValue": z.string().describe("Resource display localized name.")
    .nullish(),
});

const QuotaProperties = z.looseObject({
  "limit": z.number().int().describe("Quota properties.").nullish(),
  "currentValue": z.number().int().describe(
    "Current usage value for the resource.",
  ).nullish(),
  "unit": z.string().describe(
    "The limit units, such as **count** and **bytes**. Use the unit field provided in the response of the GET quota operation.",
  ).nullish(),
  "name": ResourceName.describe(
    "Name of the resource provide by the resource provider. Use this property for quotaRequests resource operations.",
  ).nullish(),
  "resourceType": z.string().describe("The name of the resource type.")
    .nullish(),
  "quotaPeriod": z.string().describe(
    "The time period over which the quota usage values are summarized. For example, P1D (per one day), PT1M (per one minute), and PT1S (per one second). This parameter is optional because, for some resources such as compute, the time period is irrelevant.",
  ).nullish(),
  "properties": z.unknown().describe(
    "Additional properties for the specified resource provider.",
  ).nullish(),
});

const CurrentQuotaLimitBase = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The resource name for a resource provider, such as SKU name for Microsoft.Compute, Sku or TotalLowPriorityCores for Microsoft.MachineLearningServices",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": QuotaProperties.describe("Quota properties for the resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": QuotaPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": QuotaPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "providerId": z.string().describe("Path parameter providerId.").optional(),
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the resource-provider-location-service-limit (path parameter resourceName).",
  ).optional(),
  "properties": QuotaPropertiesInput.describe(
    "Quota properties for the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Capacity/resourceProviders/locations/serviceLimits. Registered at `@swamp/azure/capacity/resource-provider-location-service-limit`. */
export const model = {
  type: "@swamp/azure/capacity/resource-provider-location-service-limit",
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
        "Microsoft.Capacity/resourceProviders/locations/serviceLimits as last read from Azure",
      schema: CurrentQuotaLimitBase,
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
        "A resource-provider-location-service-limit found by list, named from its ARM ID",
      schema: CurrentQuotaLimitBase,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the resource-provider-location-service-limit, or converge it to the definition (PUT is idempotent).",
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
        "Get the current quota (service limit) and usage of a resource. You can use the response from the GET operation to submit quota update request.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the resource-provider-location-service-limit is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update the quota (service limits) of this resource to the requested value.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List resource-provider-location-service-limit resources; each is stored as an item named from its ARM ID. Operations: list.",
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
