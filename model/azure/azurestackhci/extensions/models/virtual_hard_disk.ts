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

// Auto-generated extension model for @swamp/azure/azurestackhci/virtual-hard-disk
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/virtualHardDisks.
 *
 * The virtual hard disk resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualHardDisks/{virtualHardDiskName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualHardDisks/{virtualHardDiskName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualHardDisks/{virtualHardDiskName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualHardDisks/{virtualHardDiskName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualHardDisks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureStackHCI/virtualHardDisks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "upload": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualHardDisks/{virtualHardDiskName}/upload",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "azureManagedDiskUploadUrl",
        "wire": "azureManagedDiskUploadUrl",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "virtualHardDisks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualHardDisks/{virtualHardDiskName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualHardDiskName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-02-01-preview",
        null,
      ],
      [
        "tags",
        "2024-01-01",
        null,
      ],
      [
        "location",
        "2024-01-01",
        null,
      ],
      [
        "properties",
        "2024-01-01",
        null,
      ],
      [
        "properties.blockSizeBytes",
        "2024-01-01",
        null,
      ],
      [
        "properties.creationData",
        "2026-02-01-preview",
        null,
      ],
      [
        "properties.creationData.createOption",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.creationData.sourceResourceId",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.diskSizeGB",
        "2024-01-01",
        null,
      ],
      [
        "properties.dynamic",
        "2024-01-01",
        null,
      ],
      [
        "properties.logicalSectorBytes",
        "2024-01-01",
        null,
      ],
      [
        "properties.physicalSectorBytes",
        "2024-01-01",
        null,
      ],
      [
        "properties.downloadUrl",
        "2024-05-01-preview",
        null,
      ],
      [
        "properties.hyperVGeneration",
        "2024-01-01",
        null,
      ],
      [
        "properties.diskFileFormat",
        "2024-01-01",
        null,
      ],
      [
        "properties.createFromLocal",
        "2025-02-01-preview",
        null,
      ],
      [
        "properties.localVhdPath",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties.containerId",
        "2024-01-01",
        null,
      ],
      [
        "properties.maxShares",
        "2025-06-01-preview",
        null,
      ],
      [
        "extendedLocation",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CreationDataInput = z.object({
  "createOption": z.string().describe(
    "This enumerates the possible sources of a disk's creation Known values: Copy, Empty.",
  ),
  "sourceResourceId": z.string().describe(
    "ARM ID of the source resource used for disk creation. Required when createOption is Copy",
  ).nullish(),
});

const VirtualHardDiskPropertiesInput = z.object({
  "blockSizeBytes": z.number().int().describe("Block size in bytes").nullish(),
  "creationData": CreationDataInput.describe(
    "Data used when creating a virtual hard disk",
  ).nullish(),
  "diskSizeGB": z.number().int().describe("Size of the disk in GB").nullish(),
  "dynamic": z.boolean().describe(
    "Boolean for enabling dynamic sizing on the virtual hard disk",
  ).nullish(),
  "logicalSectorBytes": z.number().int().describe("Logical sector in bytes")
    .nullish(),
  "physicalSectorBytes": z.number().int().describe("Physical sector in bytes")
    .nullish(),
  "downloadUrl": z.string().meta({ sensitive: true }).describe(
    "URL for downloading or accessing the virtual hard disk. This URL points to a secure link from where the VHD can be downloaded or accessed directly.",
  ).nullish(),
  "hyperVGeneration": z.string().describe(
    "The hypervisor generation of the Virtual Machine [V1, V2] Known values: V1, V2, NA.",
  ).nullish(),
  "diskFileFormat": z.string().describe(
    "The format of the actual VHD file [vhd, vhdx] Known values: vhdx, vhd.",
  ).nullish(),
  "createFromLocal": z.boolean().describe(
    "Boolean indicating whether it is an existing local hard disk or if one should be created.",
  ).nullish(),
  "localVhdPath": z.string().meta({ sensitive: true }).describe(
    "Absolute path of the VHD. This is only applicable when createFromLocal is true.",
  ).nullish(),
  "containerId": z.string().describe(
    "Storage ContainerID of the storage container to be used for VHD",
  ).nullish(),
  "maxShares": z.number().int().describe(
    "The maximum number of VMs that can attach to the disk at the same time. Value greater than one indicates a disk that can be mounted on multiple VMs at the same time.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: CustomLocation.",
  ).nullish(),
});

const CreationDataCreate: z.ZodType = z.object({
  "createOption": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
});

const VirtualHardDiskPropertiesCreate: z.ZodType = z.object({
  "blockSizeBytes": z.number().int().nullish(),
  "creationData": CreationDataCreate.nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "dynamic": z.boolean().nullish(),
  "logicalSectorBytes": z.number().int().nullish(),
  "physicalSectorBytes": z.number().int().nullish(),
  "downloadUrl": z.string().nullish(),
  "hyperVGeneration": z.string().nullish(),
  "diskFileFormat": z.string().nullish(),
  "createFromLocal": z.boolean().nullish(),
  "localVhdPath": z.string().nullish(),
  "containerId": z.string().nullish(),
  "maxShares": z.number().int().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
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

const CreationData = z.looseObject({
  "createOption": z.string().describe(
    "This enumerates the possible sources of a disk's creation",
  ).nullish(),
  "sourceResourceId": z.string().describe(
    "ARM ID of the source resource used for disk creation. Required when createOption is Copy",
  ).nullish(),
  "sourceUniqueId": z.string().describe(
    "Unique ID of the source resource used for disk creation. Read-only and not required for disk creation.",
  ).nullish(),
});

const VirtualHardDiskStatusProvisioningStatus = z.looseObject({
  "operationId": z.string().describe(
    "The ID of the operation performed on the virtual hard disk",
  ).nullish(),
  "status": z.string().describe(
    "The status of the operation performed on the virtual hard disk [Succeeded, Failed, InProgress]",
  ).nullish(),
});

const VirtualHardDiskDownloadStatus = z.looseObject({
  "downloadedSizeInMB": z.number().int().describe(
    "The downloaded sized of the virtual hard disk in MB",
  ).nullish(),
  "status": z.string().describe(
    "The status of Uploading virtual hard disk [Succeeded, Failed, InProgress]",
  ).nullish(),
  "progressPercentage": z.number().int().describe(
    "The progress of the operation in percentage",
  ).nullish(),
});

const VirtualHardDiskUploadStatus = z.looseObject({
  "uploadedSizeInMB": z.number().int().describe(
    "The uploaded sized of the virtual hard disk in MB",
  ).nullish(),
  "status": z.string().describe(
    "The status of Uploading virtual hard disk [Succeeded, Failed, InProgress]",
  ).nullish(),
  "progressPercentage": z.number().int().describe(
    "The progress of the operation in percentage",
  ).nullish(),
  "errorCode": z.string().describe("VirtualHardDisk upload error code")
    .nullish(),
  "errorMessage": z.string().describe("Descriptive upload error message")
    .nullish(),
});

const VirtualHardDiskStatus = z.looseObject({
  "errorCode": z.string().describe("VirtualHardDisk provisioning error code")
    .nullish(),
  "errorMessage": z.string().describe("Descriptive error message").nullish(),
  "provisioningStatus": VirtualHardDiskStatusProvisioningStatus.describe(
    "Provisioning status of the vhd",
  ).nullish(),
  "downloadStatus": VirtualHardDiskDownloadStatus.describe(
    "The download status of the virtual hard disk",
  ).nullish(),
  "uploadStatus": VirtualHardDiskUploadStatus.describe(
    "The upload status of the virtual hard disk",
  ).nullish(),
  "managedBy": z.array(z.string()).describe(
    "Azure Resource IDs of the VMs that are consuming the VHD.",
  ).nullish(),
  "uniqueId": z.string().describe("Unique Guid identifying the resource.")
    .nullish(),
});

const VirtualHardDiskProperties = z.looseObject({
  "blockSizeBytes": z.number().int().describe("Block size in bytes").nullish(),
  "creationData": CreationData.describe(
    "Data used when creating a virtual hard disk",
  ).nullish(),
  "diskSizeGB": z.number().int().describe("Size of the disk in GB").nullish(),
  "dynamic": z.boolean().describe(
    "Boolean for enabling dynamic sizing on the virtual hard disk",
  ).nullish(),
  "logicalSectorBytes": z.number().int().describe("Logical sector in bytes")
    .nullish(),
  "physicalSectorBytes": z.number().int().describe("Physical sector in bytes")
    .nullish(),
  "downloadUrl": z.string().meta({ sensitive: true }).describe(
    "URL for downloading or accessing the virtual hard disk. This URL points to a secure link from where the VHD can be downloaded or accessed directly.",
  ).nullish(),
  "hyperVGeneration": z.string().describe(
    "The hypervisor generation of the Virtual Machine [V1, V2]",
  ).nullish(),
  "diskFileFormat": z.string().describe(
    "The format of the actual VHD file [vhd, vhdx]",
  ).nullish(),
  "createFromLocal": z.boolean().describe(
    "Boolean indicating whether it is an existing local hard disk or if one should be created.",
  ).nullish(),
  "localVhdPath": z.string().meta({ sensitive: true }).describe(
    "Absolute path of the VHD. This is only applicable when createFromLocal is true.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the virtual hard disk.",
  ).nullish(),
  "containerId": z.string().describe(
    "Storage ContainerID of the storage container to be used for VHD",
  ).nullish(),
  "status": VirtualHardDiskStatus.describe(
    "The observed state of virtual hard disks",
  ).nullish(),
  "maxShares": z.number().int().describe(
    "The maximum number of VMs that can attach to the disk at the same time. Value greater than one indicates a disk that can be mounted on multiple VMs at the same time.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const VirtualHardDisk = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the virtual hard disk").nullish(),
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
  "properties": VirtualHardDiskProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": VirtualHardDiskPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the virtual-hard-disk (path parameter virtualHardDiskName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": VirtualHardDiskPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/virtualHardDisks. Registered at `@swamp/azure/azurestackhci/virtual-hard-disk`. */
export const model = {
  type: "@swamp/azure/azurestackhci/virtual-hard-disk",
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
        "Microsoft.AzureStackHCI/virtualHardDisks as last read from Azure",
      schema: VirtualHardDisk,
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
      description: "A virtual-hard-disk found by list, named from its ARM ID",
      schema: VirtualHardDisk,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-hard-disk, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a virtual hard disk",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-hard-disk is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation to update a virtual hard disk.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete a virtual hard disk.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-hard-disk resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listAll.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listAll"]).default(
          "listByResourceGroup",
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
    "upload": {
      description: "The operation to upload a virtual hard disk.",
      arguments: z.object({
        "azureManagedDiskUploadUrl": z.string().meta({ sensitive: true })
          .describe(
            "The Azure managed disk SAS URL to upload the virtual hard disk to.",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["upload"], "upload", args, true),
    },
  },
};
