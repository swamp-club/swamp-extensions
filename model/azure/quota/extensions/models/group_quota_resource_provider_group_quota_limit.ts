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

// Auto-generated extension model for @swamp/azure/quota/group-quota-resource-provider-group-quota-limit
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Quota/groupQuotas/resourceProviders/groupQuotaLimits.
 *
 * List of Group Quota Limit details.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}/resourceProviders/{resourceProviderName}/groupQuotaLimits/{location}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
      "2025-09-01",
      "2025-07-15",
      "2025-03-15-preview",
      "2025-03-01",
      "2024-12-18-preview",
      "2024-10-15-preview",
      "2023-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}/resourceProviders/{resourceProviderName}/groupQuotaLimits/{location}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
      "2025-09-01",
      "2025-07-15",
      "2025-03-15-preview",
      "2025-03-01",
      "2024-12-18-preview",
      "2024-10-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}/resourceProviders/{resourceProviderName}/groupQuotaLimits",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Quota",
    "resourceType": "groupQuotas/resourceProviders/groupQuotaLimits",
    "instancePath":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}/resourceProviders/{resourceProviderName}/groupQuotaLimits/{location}",
    "pathParams": {
      "managementGroupId": "managementGroupId",
      "groupQuotaName": "groupQuotaName",
      "resourceProviderName": "resourceProviderName",
      "location": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
      "2025-09-01",
      "2025-07-15",
      "2025-03-15-preview",
      "2025-03-01",
      "2024-12-18-preview",
      "2024-10-15-preview",
      "2023-06-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const GroupQuotaLimitPropertiesInput = z.object({
  "resourceName": z.string().describe("The resource name, such as SKU name.")
    .nullish(),
  "limit": z.number().int().describe(
    "The current Group Quota Limit at the parentId level.",
  ).nullish(),
  "comment": z.string().describe("Any comment related to quota request.")
    .nullish(),
});

const GroupQuotaLimitInput = z.object({
  "properties": GroupQuotaLimitPropertiesInput.describe(
    "Group Quota properties for the specified resource.",
  ).nullish(),
});

const GroupQuotaLimitListPropertiesInput = z.object({
  "value": z.array(GroupQuotaLimitInput).describe(
    "List of Group Quota Limit details.",
  ).nullish(),
});

const GroupQuotaLimitPropertiesUpdate: z.ZodType = z.object({
  "resourceName": z.string().nullish(),
  "limit": z.number().int().nullish(),
  "comment": z.string().nullish(),
});

const GroupQuotaLimitUpdate: z.ZodType = z.object({
  "properties": GroupQuotaLimitPropertiesUpdate.nullish(),
});

const GroupQuotaLimitListPropertiesUpdate: z.ZodType = z.object({
  "value": z.array(GroupQuotaLimitUpdate).nullish(),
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

const GroupQuotaDetailsName = z.looseObject({
  "value": z.string().describe("Resource name.").nullish(),
  "localizedValue": z.string().describe("Resource display name.").nullish(),
});

const AllocatedToSubscription = z.looseObject({
  "subscriptionId": z.string().describe("An Azure subscriptionId.").nullish(),
  "quotaAllocated": z.number().int().describe(
    "The amount of quota allocated to this subscriptionId from the GroupQuotasEntity.",
  ).nullish(),
});

const AllocatedQuotaToSubscriptionList = z.looseObject({
  "value": z.array(AllocatedToSubscription).describe(
    "List of Group Quota Limit allocated to subscriptions.",
  ).nullish(),
});

const GroupQuotaLimitProperties = z.looseObject({
  "resourceName": z.string().describe("The resource name, such as SKU name.")
    .nullish(),
  "limit": z.number().int().describe(
    "The current Group Quota Limit at the parentId level.",
  ).nullish(),
  "comment": z.string().describe("Any comment related to quota request.")
    .nullish(),
  "unit": z.string().describe(
    "The usages units, such as Count and Bytes. When requesting quota, use the **unit** value returned in the GET response in the request body of your PUT operation.",
  ).nullish(),
  "name": GroupQuotaDetailsName.describe(
    "Name of the resource provided by the resource provider. This property is already included in the request URI, so it is a readonly property returned in the response.",
  ).nullish(),
  "availableLimit": z.number().int().describe(
    "The available Group Quota Limit at the MG level. This Group quota can be allocated to subscription(s).",
  ).nullish(),
  "allocatedToSubscriptions": AllocatedQuotaToSubscriptionList.describe(
    "Quota allocated to subscriptions",
  ).nullish(),
});

const GroupQuotaLimit = z.looseObject({
  "properties": GroupQuotaLimitProperties.describe(
    "Group Quota properties for the specified resource.",
  ).nullish(),
});

const GroupQuotaLimitListProperties = z.looseObject({
  "provisioningState": z.string().describe("Request status.").nullish(),
  "value": z.array(GroupQuotaLimit).describe(
    "List of Group Quota Limit details.",
  ).nullish(),
  "nextLink": z.string().describe(
    "The URL to use for getting the next set of results.",
  ).nullish(),
});

const GroupQuotaLimitList = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Azure region.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": GroupQuotaLimitListProperties.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": GroupQuotaLimitListPropertiesUpdate.nullish(),
});

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "managementGroupId": z.string().describe("Path parameter managementGroupId.")
    .optional(),
  "groupQuotaName": z.string().describe("Path parameter groupQuotaName.")
    .optional(),
  "resourceProviderName": z.string().describe(
    "Path parameter resourceProviderName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the group-quota-resource-provider-group-quota-limit (path parameter location).",
  ).optional(),
  "properties": GroupQuotaLimitListPropertiesInput.nullish(),
});

/** Swamp extension model for Microsoft.Quota/groupQuotas/resourceProviders/groupQuotaLimits. Registered at `@swamp/azure/quota/group-quota-resource-provider-group-quota-limit`. */
export const model = {
  type: "@swamp/azure/quota/group-quota-resource-provider-group-quota-limit",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: list",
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
        "Microsoft.Quota/groupQuotas/resourceProviders/groupQuotaLimits as last read from Azure",
      schema: GroupQuotaLimitList,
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
        "A group-quota-resource-provider-group-quota-limit found by list, named from its ARM ID",
      schema: GroupQuotaLimitList,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets the GroupQuotaLimits for the specified resource provider and location for resource names passed in $filter=resourceName eq {SKU}.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the group-quota-resource-provider-group-quota-limit is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Create the GroupQuota requests for a specific ResourceProvider/Location/Resource. The resourceName properties are specified in the request body. Only 1 resource quota can be requested. Please note that patch request creates a new groupQuota request.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List group-quota-resource-provider-group-quota-limit resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "| Field | Supported operators  \r\n|---------------------|------------------------\n\r\n location eq {location}\n Example: $filter=location eq eastus",
        ).optional(),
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
