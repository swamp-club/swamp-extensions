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

// Auto-generated extension model for @swamp/azure/containerstorage/pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerStorage/pools.
 *
 * Pool resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerStorage/pools/{poolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerStorage/pools/{poolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerStorage/pools/{poolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerStorage/pools/{poolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerStorage/pools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ContainerStorage/pools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerStorage",
    "resourceType": "pools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerStorage/pools/{poolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "poolName": "name",
    },
    "knownApiVersions": [
      "2023-07-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const RequestsInput = z.object({
  "storage": z.number().int().describe("Requested capacity of the pool in GiB.")
    .nullish(),
});

const ResourcesInput = z.object({
  "requests": RequestsInput.describe("Requests for capacity for the pool.")
    .nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityV4Input = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const EncryptionInput = z.object({
  "keyName": z.string().describe("The name of the key vault key."),
  "keyVaultUri": z.string().describe("The URI of the key vault."),
  "identity": ManagedServiceIdentityV4Input.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const DiskInput = z.object({
  "id": z.string().describe(
    "ID is the disk identifier visible to the OS. It is typically the WWN or disk ID in formats such as eui.e8238fa6bf530001001b448b45263379 or 0x5002cf6cbc5dd460",
  ),
  "reference": z.string().describe(
    "Reference is the location of the disk in an external system.",
  ),
});

const AzureDiskInput = z.object({
  "skuName": z.string().describe(
    "Sku name Known values: Premium_LRS, Standard_LRS, StandardSSD_LRS, UltraSSD_LRS, Premium_ZRS, PremiumV2_LRS, StandardSSD_ZRS. Set at create; cannot change.",
  ).nullish(),
  "encryption": EncryptionInput.describe(
    "Encryption specifies the encryption configuration for the Azure Disk pool Set at create; cannot change.",
  ).nullish(),
  "disks": z.array(DiskInput).describe(
    "Only required if individual disk selection is desired. Path to disk, e.g. <nodename>:/dev/sda or WWN. Supports specifying multiple disks (same syntax as tags).",
  ).nullish(),
});

const ElasticSanInput = z.object({
  "skuName": z.string().describe(
    "Sku name Known values: Premium_LRS, Premium_ZRS. Set at create; cannot change.",
  ).nullish(),
  "encryption": EncryptionInput.describe(
    "Encryption specifies the encryption configuration for the Azure Disk pool Set at create; cannot change.",
  ).nullish(),
});

const EphemeralDiskInput = z.object({
  "replicas": z.number().int().describe("The number of data copies. Default 3.")
    .nullish(),
  "disks": z.array(DiskInput).describe(
    "Only required if individual disk selection is desired. Path to disk, e.g. <nodename>:/dev/sda or WWN. Supports specifying multiple disks (same syntax as tags).",
  ).nullish(),
});

const PoolTypeInput = z.object({
  "azureDisk": AzureDiskInput.describe("Disk Pool Properties").nullish(),
  "elasticSan": ElasticSanInput.describe("Elastic San Pool Properties")
    .nullish(),
  "ephemeralDisk": EphemeralDiskInput.describe("Ephemeral Pool Properties")
    .nullish(),
});

const AssignmentInput = z.object({
  "id": z.string().describe(
    "Resource id for the assigned resource Set at create; cannot change.",
  ),
});

const RequestsCreate: z.ZodType = z.object({
  "storage": z.number().int().nullish(),
});

const ResourcesCreate: z.ZodType = z.object({
  "requests": RequestsCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityV4Create: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const EncryptionCreate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
  "identity": ManagedServiceIdentityV4Create.nullish(),
});

const DiskCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "reference": z.string().nullish(),
});

const AzureDiskCreate: z.ZodType = z.object({
  "skuName": z.string().nullish(),
  "encryption": EncryptionCreate.nullish(),
  "disks": z.array(DiskCreate).nullish(),
});

const ElasticSanCreate: z.ZodType = z.object({
  "skuName": z.string().nullish(),
  "encryption": EncryptionCreate.nullish(),
});

const EphemeralDiskCreate: z.ZodType = z.object({
  "replicas": z.number().int().nullish(),
  "disks": z.array(DiskCreate).nullish(),
});

const PoolTypeCreate: z.ZodType = z.object({
  "azureDisk": AzureDiskCreate.nullish(),
  "elasticSan": ElasticSanCreate.nullish(),
  "ephemeralDisk": EphemeralDiskCreate.nullish(),
});

const AssignmentCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const PoolPropertiesCreate: z.ZodType = z.object({
  "zones": z.array(z.string()).nullish(),
  "resources": ResourcesCreate.nullish(),
  "poolType": PoolTypeCreate.nullish(),
  "reclaimPolicy": z.string().nullish(),
  "assignments": z.array(AssignmentCreate).nullish(),
});

const RequestsUpdate: z.ZodType = z.object({
  "storage": z.number().int().nullish(),
});

const ResourcesUpdate: z.ZodType = z.object({
  "requests": RequestsUpdate.nullish(),
});

const DiskUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "reference": z.string().nullish(),
});

const AzureDiskUpdate: z.ZodType = z.object({
  "disks": z.array(DiskUpdate).nullish(),
});

const ElasticSanUpdate: z.ZodType = z.object({});

const EphemeralDiskUpdate: z.ZodType = z.object({
  "replicas": z.number().int().nullish(),
  "disks": z.array(DiskUpdate).nullish(),
});

const PoolTypeUpdate: z.ZodType = z.object({
  "azureDisk": AzureDiskUpdate.nullish(),
  "elasticSan": ElasticSanUpdate.nullish(),
  "ephemeralDisk": EphemeralDiskUpdate.nullish(),
});

const AssignmentUpdate: z.ZodType = z.object({});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "resources": ResourcesUpdate.nullish(),
  "poolType": PoolTypeUpdate.nullish(),
  "assignments": z.array(AssignmentUpdate).nullish(),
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

const ResourceOperationalStatus = z.looseObject({
  "state": z.string().describe("state of the resource").nullish(),
  "message": z.string().describe("Reason for state.").nullish(),
});

const Requests = z.looseObject({
  "storage": z.number().int().describe("Requested capacity of the pool in GiB.")
    .nullish(),
});

const Resources = z.looseObject({
  "requests": Requests.describe("Requests for capacity for the pool.")
    .nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentityV4 = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const Encryption = z.looseObject({
  "keyName": z.string().describe("The name of the key vault key.").nullish(),
  "keyVaultUri": z.string().describe("The URI of the key vault.").nullish(),
  "identity": ManagedServiceIdentityV4.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const Disk = z.looseObject({
  "id": z.string().describe(
    "ID is the disk identifier visible to the OS. It is typically the WWN or disk ID in formats such as eui.e8238fa6bf530001001b448b45263379 or 0x5002cf6cbc5dd460",
  ).nullish(),
  "reference": z.string().describe(
    "Reference is the location of the disk in an external system.",
  ).nullish(),
});

const AzureDisk = z.looseObject({
  "resourceGroup": z.string().describe("Managed resource group for the pool.")
    .nullish(),
  "skuName": z.string().describe("Sku name").nullish(),
  "encryption": Encryption.describe(
    "Encryption specifies the encryption configuration for the Azure Disk pool",
  ).nullish(),
  "disks": z.array(Disk).describe(
    "Only required if individual disk selection is desired. Path to disk, e.g. <nodename>:/dev/sda or WWN. Supports specifying multiple disks (same syntax as tags).",
  ).nullish(),
});

const ElasticSan = z.looseObject({
  "resourceGroup": z.string().describe("Managed resource group for the pool.")
    .nullish(),
  "skuName": z.string().describe("Sku name").nullish(),
  "encryption": Encryption.describe(
    "Encryption specifies the encryption configuration for the Azure Disk pool",
  ).nullish(),
});

const EphemeralDisk = z.looseObject({
  "replicas": z.number().int().describe("The number of data copies. Default 3.")
    .nullish(),
  "disks": z.array(Disk).describe(
    "Only required if individual disk selection is desired. Path to disk, e.g. <nodename>:/dev/sda or WWN. Supports specifying multiple disks (same syntax as tags).",
  ).nullish(),
});

const PoolType = z.looseObject({
  "azureDisk": AzureDisk.describe("Disk Pool Properties").nullish(),
  "elasticSan": ElasticSan.describe("Elastic San Pool Properties").nullish(),
  "ephemeralDisk": EphemeralDisk.describe("Ephemeral Pool Properties")
    .nullish(),
});

const AssignmentStatus = z.looseObject({
  "state": z.string().describe("State of the assignment resource").nullish(),
  "message": z.string().describe("Reason for the status").nullish(),
});

const Assignment = z.looseObject({
  "status": AssignmentStatus.describe(
    "Indicates if the assignment is in a usable state",
  ).nullish(),
  "id": z.string().describe("Resource id for the assigned resource").nullish(),
});

const PoolProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
  "status": ResourceOperationalStatus.describe(
    "The operational status of the resource",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "List of availability zones that resources can be created in.",
  ).nullish(),
  "resources": Resources.describe(
    "Resources represent the resources the pool should have.",
  ).nullish(),
  "poolType": PoolType.describe(
    "Type of the Pool: ephemeralDisk, azureDisk, or elasticsan.",
  ).nullish(),
  "reclaimPolicy": z.string().describe(
    "ReclaimPolicy defines what happens to the backend storage when StoragePool is deleted",
  ).nullish(),
  "assignments": z.array(Assignment).describe(
    "List of resources that should have access to the pool. Typically ARM references to AKS clusters or ACI Container Groups. For local and standard this must be a single reference. For ElasticSAN there can be many.",
  ).nullish(),
});

const Pool = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Pool Object").nullish(),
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
  "properties": PoolProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": PoolPropertiesCreate.nullish(),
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
  "name": z.string().describe("Name of the pool (path parameter poolName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "zones": z.array(z.string()).describe(
      "List of availability zones that resources can be created in. Set at create; cannot change.",
    ).nullish(),
    "resources": ResourcesInput.describe(
      "Resources represent the resources the pool should have.",
    ).nullish(),
    "poolType": PoolTypeInput.describe(
      "Type of the Pool: ephemeralDisk, azureDisk, or elasticsan.",
    ).nullish(),
    "reclaimPolicy": z.string().describe(
      "ReclaimPolicy defines what happens to the backend storage when StoragePool is deleted Known values: Delete, Retain. Set at create; cannot change.",
    ).nullish(),
    "assignments": z.array(AssignmentInput).describe(
      "List of resources that should have access to the pool. Typically ARM references to AKS clusters or ACI Container Groups. For local and standard this must be a single reference. For ElasticSAN there can be many.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.ContainerStorage/pools. Registered at `@swamp/azure/containerstorage/pool`. */
export const model = {
  type: "@swamp/azure/containerstorage/pool",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties",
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
      description: "Microsoft.ContainerStorage/pools as last read from Azure",
      schema: Pool,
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
      description: "A pool found by list, named from its ARM ID",
      schema: Pool,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the pool, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List pool resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
