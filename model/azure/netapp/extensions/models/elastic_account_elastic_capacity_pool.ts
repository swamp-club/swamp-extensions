// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/netapp/elastic-account-elastic-capacity-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetApp/elasticAccounts/elasticCapacityPools.
 *
 * NetApp Elastic Capacity Pool resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticCapacityPools/{poolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticCapacityPools/{poolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticCapacityPools/{poolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticCapacityPools/{poolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "list:listByElasticAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticCapacityPools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "changeZone": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticCapacityPools/{poolName}/changeZone",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "newZone",
        "wire": "newZone",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "checkVolumeFilePathAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticCapacityPools/{poolName}/checkVolumeFilePathAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "filePath",
        "wire": "filePath",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetApp",
    "resourceType": "elasticAccounts/elasticCapacityPools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticCapacityPools/{poolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "poolName": "name",
    },
    "knownApiVersions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "tags",
        "2025-06-01",
        null,
      ],
      [
        "location",
        "2025-06-01",
        null,
      ],
      [
        "properties",
        "2025-06-01",
        null,
      ],
      [
        "properties.size",
        "2025-06-01",
        null,
      ],
      [
        "properties.serviceLevel",
        "2025-06-01",
        null,
      ],
      [
        "properties.encryption",
        "2025-06-01",
        null,
      ],
      [
        "properties.encryption.elasticPoolEncryptionKeySource",
        "2025-06-01",
        null,
      ],
      [
        "properties.encryption.keyVaultPrivateEndpointResourceId",
        "2025-06-01",
        null,
      ],
      [
        "properties.subnetResourceId",
        "2025-06-01",
        null,
      ],
      [
        "properties.activeDirectoryConfigResourceId",
        "2025-06-01",
        null,
      ],
      [
        "zones",
        "2025-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ElasticEncryptionConfigurationInput = z.object({
  "elasticPoolEncryptionKeySource": z.string().describe(
    "Pool Encryption Key Source. Known values: NetApp, KeyVault.",
  ),
  "keyVaultPrivateEndpointResourceId": z.string().describe(
    "The resource ID of private endpoint for KeyVault. It must reside in the same VNET as the volume. Only applicable if encryptionKeySource = 'Microsoft.KeyVault'.",
  ),
});

const ElasticCapacityPoolPropertiesInput = z.object({
  "size": z.number().int().describe(
    "Provisioned size of the pool (in bytes). For zoneRedundant service level pool, value must be in the range 1TiB to 16TiB or 1TiB to 128TiB for supported region. Values expressed in bytes as multiples of 1TiB till 16TiB and in multiples of 8TiB from 24TiB to 128TiB. Pool size can't be shrunk once it is created.",
  ),
  "serviceLevel": z.string().describe(
    "The service level of the elastic capacity pool Known values: ZoneRedundant. Set at create; cannot change.",
  ),
  "encryption": ElasticEncryptionConfigurationInput.describe(
    "Encryption settings",
  ).nullish(),
  "subnetResourceId": z.string().describe(
    "The Azure Resource URI for a delegated subnet. Must have the delegation Microsoft.NetApp/elasticVolumes, this is used by all the volumes within the pool Set at create; cannot change.",
  ),
  "activeDirectoryConfigResourceId": z.string().describe(
    "The Azure Resource URI for an Active Directory configuration. This is used by all the SMB volumes within the pool",
  ).nullish(),
});

const ElasticEncryptionConfigurationCreate: z.ZodType = z.object({
  "elasticPoolEncryptionKeySource": z.string().nullish(),
  "keyVaultPrivateEndpointResourceId": z.string().nullish(),
});

const ElasticCapacityPoolPropertiesCreate: z.ZodType = z.object({
  "size": z.number().int().nullish(),
  "serviceLevel": z.string().nullish(),
  "encryption": ElasticEncryptionConfigurationCreate.nullish(),
  "subnetResourceId": z.string().nullish(),
  "activeDirectoryConfigResourceId": z.string().nullish(),
});

const ElasticEncryptionConfigurationUpdate: z.ZodType = z.object({
  "elasticPoolEncryptionKeySource": z.string().nullish(),
  "keyVaultPrivateEndpointResourceId": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "size": z.number().int().nullish(),
  "encryption": ElasticEncryptionConfigurationUpdate.nullish(),
  "activeDirectoryConfigResourceId": z.string().nullish(),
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

const ElasticEncryptionConfiguration = z.looseObject({
  "elasticPoolEncryptionKeySource": z.string().describe(
    "Pool Encryption Key Source.",
  ).nullish(),
  "keyVaultPrivateEndpointResourceId": z.string().describe(
    "The resource ID of private endpoint for KeyVault. It must reside in the same VNET as the volume. Only applicable if encryptionKeySource = 'Microsoft.KeyVault'.",
  ).nullish(),
});

const ElasticCapacityPoolProperties = z.looseObject({
  "size": z.number().int().describe(
    "Provisioned size of the pool (in bytes). For zoneRedundant service level pool, value must be in the range 1TiB to 16TiB or 1TiB to 128TiB for supported region. Values expressed in bytes as multiples of 1TiB till 16TiB and in multiples of 8TiB from 24TiB to 128TiB. Pool size can't be shrunk once it is created.",
  ).nullish(),
  "serviceLevel": z.string().describe(
    "The service level of the elastic capacity pool",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Creating"),
    z.literal("Patching"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Moving"),
  ]).describe("Azure lifecycle management.").nullish(),
  "encryption": ElasticEncryptionConfiguration.describe("Encryption settings")
    .nullish(),
  "totalThroughputMibps": z.number().describe(
    "Total throughput of the pool in MiB/s",
  ).nullish(),
  "subnetResourceId": z.string().describe(
    "The Azure Resource URI for a delegated subnet. Must have the delegation Microsoft.NetApp/elasticVolumes, this is used by all the volumes within the pool",
  ).nullish(),
  "currentZone": z.string().describe(
    "Indicates the current zone of the pool. This can be changed for zoneRedundant service level pool with the changeZone action",
  ).nullish(),
  "availabilityStatus": z.string().describe(
    "Current availability status of the resource.",
  ).nullish(),
  "activeDirectoryConfigResourceId": z.string().describe(
    "The Azure Resource URI for an Active Directory configuration. This is used by all the SMB volumes within the pool",
  ).nullish(),
});

const ElasticCapacityPool = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ElasticCapacityPool").nullish(),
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
  "properties": ElasticCapacityPoolProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ElasticCapacityPoolPropertiesCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the elastic-account-elastic-capacity-pool (path parameter poolName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "size": z.number().int().describe(
      "Provisioned size of the pool (in bytes). For zoneRedundant service level pool, value must be in the range 1TiB to 16TiB or 1TiB to 128TiB for supported region. Values expressed in bytes as multiples of 1TiB till 16TiB and in multiples of 8TiB from 24TiB to 128TiB. Pool size can't be shrunk once it is created.",
    ).nullish(),
    "serviceLevel": z.string().describe(
      "The service level of the elastic capacity pool Known values: ZoneRedundant. Set at create; cannot change.",
    ).nullish(),
    "encryption": ElasticEncryptionConfigurationInput.describe(
      "Encryption settings",
    ).nullish(),
    "subnetResourceId": z.string().describe(
      "The Azure Resource URI for a delegated subnet. Must have the delegation Microsoft.NetApp/elasticVolumes, this is used by all the volumes within the pool Set at create; cannot change.",
    ).nullish(),
    "activeDirectoryConfigResourceId": z.string().describe(
      "The Azure Resource URI for an Active Directory configuration. This is used by all the SMB volumes within the pool",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "zones": z.array(z.string()).describe(
    "The availability zones. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetApp/elasticAccounts/elasticCapacityPools. Registered at `@swamp/azure/netapp/elastic-account-elastic-capacity-pool`. */
export const model = {
  type: "@swamp/azure/netapp/elastic-account-elastic-capacity-pool",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.NetApp/elasticAccounts/elasticCapacityPools as last read from Azure",
      schema: ElasticCapacityPool,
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
        "A elastic-account-elastic-capacity-pool found by list, named from its ARM ID",
      schema: ElasticCapacityPool,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the elastic-account-elastic-capacity-pool, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the NetApp Elastic Capacity Pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the elastic-account-elastic-capacity-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch the specified NetApp Elastic Capacity Pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the specified NetApp Elastic Capacity Pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List elastic-account-elastic-capacity-pool resources; each is stored as an item named from its ARM ID. Operations: listByElasticAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByElasticAccount"]).default(
          "listByElasticAccount",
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
    "changeZone": {
      description: "Moves pool to another zone",
      arguments: z.object({
        "newZone": z.string().describe(
          "Availability zone to move Zone Redundant elastic capacity pool to",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["changeZone"],
          "changeZone",
          args,
          true,
        ),
    },
    "checkVolumeFilePathAvailability": {
      description:
        "Check if an Elastic Volume file path is available within the given Elastic Capacity Pool.",
      arguments: z.object({
        "filePath": z.string().describe(
          "A unique file path for the volume. Used when creating mount targets. This needs to be unique within the elastic capacity pool.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkVolumeFilePathAvailability"],
          "checkVolumeFilePathAvailability",
          args,
          true,
        ),
    },
  },
};
