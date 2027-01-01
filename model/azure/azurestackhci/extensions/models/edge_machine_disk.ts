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

// Auto-generated extension model for @swamp/azure/azurestackhci/edge-machine-disk
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/edgeMachines/disks.
 *
 * Disk resource representing a physical disk on an Edge Machine.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/disks/{diskName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/disks/{diskName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/disks/{diskName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/disks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "edgeMachines/disks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/disks/{diskName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "edgeMachineName": "edgeMachineName",
      "diskName": "name",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-02-01",
        null,
      ],
      [
        "properties",
        "2026-02-01",
        null,
      ],
      [
        "properties.diskConfiguration",
        "2026-02-01",
        null,
      ],
      [
        "properties.diskConfiguration.volumes",
        "2026-02-01",
        null,
      ],
      [
        "properties.diskConfiguration.volumes[].sizeInBytes",
        "2026-02-01",
        null,
      ],
      [
        "properties.diskConfiguration.volumes[].path",
        "2026-02-01",
        null,
      ],
      [
        "properties.diskConfiguration.volumes[].fileSystem",
        "2026-02-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DiskVolumeConfigurationInput = z.object({
  "sizeInBytes": z.string().describe("Size of the volume in bytes."),
  "path": z.string().describe(
    "Mount path for the volume (e.g., /data or D:\\data).",
  ),
  "fileSystem": z.string().describe(
    "File system type to format the volume with. Known values: ext4, xfs, NTFS, ReFS, vfat, fat32, fat.",
  ).nullish(),
});

const DiskConfigurationInput = z.object({
  "volumes": z.array(DiskVolumeConfigurationInput).describe(
    "List of desired volumes on this disk.",
  ).nullish(),
});

const EdgeMachineDiskPropertiesInput = z.object({
  "diskConfiguration": DiskConfigurationInput.describe(
    "The authoritative desired configuration for this disk.",
  ).nullish(),
});

const DiskVolumeConfigurationCreate: z.ZodType = z.object({
  "sizeInBytes": z.string().nullish(),
  "path": z.string().nullish(),
  "fileSystem": z.string().nullish(),
});

const DiskConfigurationCreate: z.ZodType = z.object({
  "volumes": z.array(DiskVolumeConfigurationCreate).nullish(),
});

const EdgeMachineDiskPropertiesCreate: z.ZodType = z.object({
  "diskConfiguration": DiskConfigurationCreate.nullish(),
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

const DiskVolumeConfiguration = z.looseObject({
  "sizeInBytes": z.string().describe("Size of the volume in bytes.").nullish(),
  "path": z.string().describe(
    "Mount path for the volume (e.g., /data or D:\\data).",
  ).nullish(),
  "fileSystem": z.string().describe(
    "File system type to format the volume with.",
  ).nullish(),
});

const DiskConfiguration = z.looseObject({
  "volumes": z.array(DiskVolumeConfiguration).describe(
    "List of desired volumes on this disk.",
  ).nullish(),
});

const DiskVolumeReportedProperties = z.looseObject({
  "sizeInBytes": z.string().describe("Size of the volume in bytes.").nullish(),
  "path": z.string().describe("Mount path for the volume.").nullish(),
  "fileSystem": z.string().describe("File system type.").nullish(),
  "partitionId": z.string().describe("Unique identifier for the partition.")
    .nullish(),
  "partitionNumber": z.number().int().describe("Partition number.").nullish(),
  "offsetInBytes": z.number().int().describe(
    "Byte offset of the partition start.",
  ).nullish(),
  "name": z.string().describe("Name of the volume.").nullish(),
  "isBoot": z.boolean().describe("Indicates if this volume is a boot volume.")
    .nullish(),
  "sizeRemainingInBytes": z.string().describe(
    "Available space on the volume in bytes.",
  ).nullish(),
  "resourceName": z.string().describe("Resource name of the volume.").nullish(),
});

const DiskReportedProperties = z.looseObject({
  "diskName": z.string().describe("The actual disk name as reported by the OS.")
    .nullish(),
  "model": z.string().describe("Model number of the hardware.").nullish(),
  "manufacturer": z.string().describe("The manufacturer of the disk.")
    .nullish(),
  "isSupported": z.boolean().describe(
    "Indicates whether the disk manufacturer is supported for the validated solution recipe ring. Defaults to true. Set to false when the SAN vendor is not in the allowed vendor list for the current ring.",
  ).nullish(),
  "serialNumber": z.string().describe("Serial number.").nullish(),
  "firmwareVersion": z.string().describe("Firmware version.").nullish(),
  "sizeInBytes": z.string().describe("Size in bytes.").nullish(),
  "storageType": z.string().describe("Storage type of the disk.").nullish(),
  "diskType": z.string().describe("Type of the disk.").nullish(),
  "busLocation": z.string().describe("Bus location of the disk.").nullish(),
  "unallocatedSizeInBytes": z.string().describe(
    "Unallocated space on the disk in bytes.",
  ).nullish(),
  "state": z.string().describe("Current state of the disk.").nullish(),
  "volumes": z.array(DiskVolumeReportedProperties).describe(
    "List of volumes on this disk.",
  ).nullish(),
});

const EdgeMachineDiskProperties = z.looseObject({
  "diskConfiguration": DiskConfiguration.describe(
    "The authoritative desired configuration for this disk.",
  ).nullish(),
  "reportedProperties": DiskReportedProperties.describe(
    "The actual state of the disk as reported by the device.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the disk resource.",
  ).nullish(),
});

const EdgeMachineDisk = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the EdgeMachineDisk").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EdgeMachineDiskProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EdgeMachineDiskPropertiesCreate.nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "edgeMachineName": z.string().describe("Path parameter edgeMachineName.")
    .optional(),
  "name": z.string().describe(
    "Name of the edge-machine-disk (path parameter diskName).",
  ).optional(),
  "properties": EdgeMachineDiskPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/edgeMachines/disks. Registered at `@swamp/azure/azurestackhci/edge-machine-disk`. */
export const model = {
  type: "@swamp/azure/azurestackhci/edge-machine-disk",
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
        "Microsoft.AzureStackHCI/edgeMachines/disks as last read from Azure",
      schema: EdgeMachineDisk,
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
      description: "A edge-machine-disk found by list, named from its ARM ID",
      schema: EdgeMachineDisk,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the edge-machine-disk, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a specific disk on an Edge Machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the edge-machine-disk is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a disk from an Edge Machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List edge-machine-disk resources; each is stored as an item named from its ARM ID. Operations: list.",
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
