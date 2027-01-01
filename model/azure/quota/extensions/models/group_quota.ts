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

// Auto-generated extension model for @swamp/azure/quota/group-quota
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Quota/groupQuotas.
 *
 * Properties and filters for ShareQuota. The request parameter is optional, if there are no filters specified.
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
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}",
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
      "2023-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}",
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
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}",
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
      "2023-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
  "list:list": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas",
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
  "groupQuotaLimitsRequestList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}/resourceProviders/{resourceProviderName}/groupQuotaRequests",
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
    "pathArgs": {
      "resourceProviderName": "resourceProviderName",
    },
  },
  "groupQuotaUsagesList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}/resourceProviders/{resourceProviderName}/locationUsages/{location}",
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
      "2024-10-15-preview",
      "2023-06-01-preview",
    ],
    "pathArgs": {
      "resourceProviderName": "resourceProviderName",
      "location": "location",
    },
  },
  "groupQuotaLimitsRequestUpdate": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}/resourceProviders/{resourceProviderName}/groupQuotaRequests/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
    ],
    "pathArgs": {
      "resourceProviderName": "resourceProviderName",
      "resourceName": "resourceName",
    },
  },
  "groupQuotaLimitsRequestCreateOrUpdate": {
    "verb": "PUT",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}/resourceProviders/{resourceProviderName}/groupQuotaRequests/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
    ],
    "pathArgs": {
      "resourceProviderName": "resourceProviderName",
      "resourceName": "resourceName",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Quota",
    "resourceType": "groupQuotas",
    "instancePath":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}",
    "pathParams": {
      "managementGroupId": "managementGroupId",
      "groupQuotaName": "name",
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
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties",
        "2025-03-01",
        null,
      ],
      [
        "properties.displayName",
        "2025-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const GroupQuotasEntityPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
});

const GroupQuotasEntityPatchPropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
});

const GroupQuotaRequestBaseInput = z.object({
  "properties": z.object({
    "limit": z.number().int().describe(
      "The new quota limit for the subscription. The incremental quota will be allocated from pre-approved group quota.",
    ).nullish(),
    "region": z.string().describe(
      "Location/Azure region for the quota requested for resource.",
    ).nullish(),
    "comments": z.string().describe(
      "GroupQuota Request comments and details for request. This is optional paramter to provide more details related to the requested resource.",
    ).nullish(),
  }).nullish(),
});

const GroupQuotaRequestBaseInput2 = z.object({
  "properties": z.object({
    "limit": z.number().int().describe(
      "The new quota limit for the subscription. The incremental quota will be allocated from pre-approved group quota.",
    ).nullish(),
    "region": z.string().describe(
      "Location/Azure region for the quota requested for resource.",
    ).nullish(),
    "comments": z.string().describe(
      "GroupQuota Request comments and details for request. This is optional paramter to provide more details related to the requested resource.",
    ).nullish(),
  }).nullish(),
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

const GroupQuotasEntityProperties = z.looseObject({
  "displayName": z.string().describe("Display name of the GroupQuota entity.")
    .nullish(),
  "groupType": z.string().describe("Type of the group.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the operation.",
  ).nullish(),
});

const GroupQuotasEntity = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The GroupQuota name. The name should be unique for the provided context tenantId/MgId.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": GroupQuotasEntityProperties.describe("Properties").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": GroupQuotasEntityPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": GroupQuotasEntityPatchPropertiesUpdate.nullish(),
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
  "managementGroupId": z.string().describe("Path parameter managementGroupId.")
    .optional(),
  "name": z.string().describe(
    "Name of the group-quota (path parameter groupQuotaName).",
  ).optional(),
  "properties": z.object({
    "displayName": z.string().describe("Display name of the GroupQuota entity.")
      .nullish(),
  }).describe("Properties").nullish(),
});

/** Swamp extension model for Microsoft.Quota/groupQuotas. Registered at `@swamp/azure/quota/group-quota`. */
export const model = {
  type: "@swamp/azure/quota/group-quota",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: managementGroupId, name, properties",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.2",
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
      description:
        "Methods added: groupQuotaLimitsRequestUpdate, groupQuotaLimitsRequestCreateOrUpdate",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
      description: "Microsoft.Quota/groupQuotas as last read from Azure",
      schema: GroupQuotasEntity,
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
      description: "A group-quota found by list, named from its ARM ID",
      schema: GroupQuotasEntity,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the group-quota, or converge it to the definition (PUT is idempotent).",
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
        "Gets the GroupQuotas for the name passed. It will return the GroupQuotas properties only. The details on group quota can be access from the group quota APIs.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the group-quota is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the GroupQuotas for the name passed. A GroupQuotas RequestId will be returned by the Service. The status can be polled periodically. The status Async polling is using standards defined at - https://github.com/Azure/azure-resource-manager-rpc/blob/master/v1.0/async-api-reference.md#asynchronous-operations. Use the OperationsStatus URI provided in Azure-AsyncOperation header, the duration will be specified in retry-after header. Once the operation gets to terminal state - Succeeded | Failed, then the URI will change to Get URI and full details can be checked.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the GroupQuotas for the name passed. All the remaining shareQuota in the GroupQuotas will be lost.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List group-quota resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "groupQuotaLimitsRequestList": {
      description:
        "Get API to check the status of a GroupQuota request by requestId.",
      arguments: z.object({
        "resourceProviderName": z.string().describe(
          "Path parameter resourceProviderName.",
        ),
        "$filter": z.string().describe(
          "| Field | Supported operators  \\r\\n|---------------------|------------------------\\n\\r\\n location eq {location} and resource eq {resourceName}\\n Example: $filter=location eq eastus and resourceName eq cores",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["groupQuotaLimitsRequestList"],
          "groupQuotaLimitsRequestList",
          args,
          false,
        ),
    },
    "groupQuotaUsagesList": {
      description:
        "Gets the GroupQuotas usages and limits(quota). Location is required paramter.",
      arguments: z.object({
        "resourceProviderName": z.string().describe(
          "Path parameter resourceProviderName.",
        ),
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["groupQuotaUsagesList"],
          "groupQuotaUsagesList",
          args,
          false,
        ),
    },
    "groupQuotaLimitsRequestUpdate": {
      description:
        "Create the GroupQuota requests for a specific ResourceProvider/Location/Resource. the location and resourceName properties are specified in the request body. Only 1 resource quota can be requested. Please note that patch request creates a new groupQuota request.",
      arguments: z.object({
        "resourceProviderName": z.string().describe(
          "Path parameter resourceProviderName.",
        ),
        "resourceName": z.string().describe("Path parameter resourceName."),
        "propertiesArg": z.object({
          "requestedResource": GroupQuotaRequestBaseInput.describe(
            "Requested Resource.",
          ).nullish(),
        }).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["groupQuotaLimitsRequestUpdate"],
          "groupQuotaLimitsRequestUpdate",
          args,
          true,
        ),
    },
    "groupQuotaLimitsRequestCreateOrUpdate": {
      description:
        'Put the GroupQuota requests for a specific ResourceProvider/Location/Resource. the location and resourceName ("name": {"value" : "resourceName") properties are specified in the request body. Only 1 resource quota can be requested.',
      arguments: z.object({
        "resourceProviderName": z.string().describe(
          "Path parameter resourceProviderName.",
        ),
        "resourceName": z.string().describe("Path parameter resourceName."),
        "propertiesArg": z.object({
          "requestedResource": GroupQuotaRequestBaseInput2.describe(
            "Requested Resource.",
          ).nullish(),
        }).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["groupQuotaLimitsRequestCreateOrUpdate"],
          "groupQuotaLimitsRequestCreateOrUpdate",
          args,
          true,
        ),
    },
  },
};
