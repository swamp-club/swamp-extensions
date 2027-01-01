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

// Auto-generated extension model for @swamp/azure/netapp/net-app-account-capacity-pool-volume-volume-quota-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetApp/netAppAccounts/capacityPools/volumes/volumeQuotaRules.
 *
 * Quota Rule of a Volume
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/volumeQuotaRules/{volumeQuotaRuleName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/volumeQuotaRules/{volumeQuotaRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/volumeQuotaRules/{volumeQuotaRuleName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/volumeQuotaRules/{volumeQuotaRuleName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
    ],
  },
  "list:listByVolume": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/volumeQuotaRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetApp",
    "resourceType": "netAppAccounts/capacityPools/volumes/volumeQuotaRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/volumeQuotaRules/{volumeQuotaRuleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "poolName": "poolName",
      "volumeName": "volumeName",
      "volumeQuotaRuleName": "name",
    },
    "knownApiVersions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VolumeQuotaRulesPropertiesInput = z.object({
  "quotaSizeInKiBs": z.number().int().describe("Size of quota").nullish(),
  "quotaType": z.string().describe(
    "Type of quota Known values: DefaultUserQuota, DefaultGroupQuota, IndividualUserQuota, IndividualGroupQuota. Set at create; cannot change.",
  ).nullish(),
  "quotaTarget": z.string().describe(
    "UserID/GroupID/SID based on the quota target type. UserID and groupID can be found by running ‘id’ or ‘getent’ command for the user or group and SID can be found by running <wmic useraccount where name='user-name' get sid> Set at create; cannot change.",
  ).nullish(),
});

const VolumeQuotaRulesPropertiesCreate: z.ZodType = z.object({
  "quotaSizeInKiBs": z.number().int().nullish(),
  "quotaType": z.string().nullish(),
  "quotaTarget": z.string().nullish(),
});

const VolumeQuotaRulesPropertiesUpdate: z.ZodType = z.object({
  "quotaSizeInKiBs": z.number().int().nullish(),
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

const VolumeQuotaRulesProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Creating"),
    z.literal("Patching"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Moving"),
  ]).describe(
    "Gets the status of the VolumeQuotaRule at the time the operation was called.",
  ).nullish(),
  "quotaSizeInKiBs": z.number().int().describe("Size of quota").nullish(),
  "quotaType": z.string().describe("Type of quota").nullish(),
  "quotaTarget": z.string().describe(
    "UserID/GroupID/SID based on the quota target type. UserID and groupID can be found by running ‘id’ or ‘getent’ command for the user or group and SID can be found by running <wmic useraccount where name='user-name' get sid>",
  ).nullish(),
});

const VolumeQuotaRule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of volume quota rule").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": VolumeQuotaRulesProperties.describe(
    "Volume Quota Rule Properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": VolumeQuotaRulesPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": VolumeQuotaRulesPropertiesUpdate.nullish(),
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "poolName": z.string().describe("Path parameter poolName.").optional(),
  "volumeName": z.string().describe("Path parameter volumeName.").optional(),
  "name": z.string().describe(
    "Name of the net-app-account-capacity-pool-volume-volume-quota-rule (path parameter volumeQuotaRuleName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": VolumeQuotaRulesPropertiesInput.describe(
    "Volume Quota Rule Properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetApp/netAppAccounts/capacityPools/volumes/volumeQuotaRules. Registered at `@swamp/azure/netapp/net-app-account-capacity-pool-volume-volume-quota-rule`. */
export const model = {
  type:
    "@swamp/azure/netapp/net-app-account-capacity-pool-volume-volume-quota-rule",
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
        "Microsoft.NetApp/netAppAccounts/capacityPools/volumes/volumeQuotaRules as last read from Azure",
      schema: VolumeQuotaRule,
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
        "A net-app-account-capacity-pool-volume-volume-quota-rule found by list, named from its ARM ID",
      schema: VolumeQuotaRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the net-app-account-capacity-pool-volume-volume-quota-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Get details of the specified quota rule",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the net-app-account-capacity-pool-volume-volume-quota-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch a quota rule",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete quota rule",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List net-app-account-capacity-pool-volume-volume-quota-rule resources; each is stored as an item named from its ARM ID. Operations: listByVolume.",
      arguments: z.object({
        listOperation: z.enum(["listByVolume"]).default("listByVolume")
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
