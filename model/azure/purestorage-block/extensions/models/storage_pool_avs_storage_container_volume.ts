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

// Auto-generated extension model for @swamp/azure/purestorage-block/storage-pool-avs-storage-container-volume
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for PureStorage.Block/storagePools/avsStorageContainers/volumes.
 *
 * A volume contained in an AVS storage container
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  deleteResource,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/avsStorageContainers/{storageContainerName}/volumes/{volumeId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/avsStorageContainers/{storageContainerName}/volumes/{volumeId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/avsStorageContainers/{storageContainerName}/volumes/{volumeId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
  },
  "list:listByAvsStorageContainer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/avsStorageContainers/{storageContainerName}/volumes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "PureStorage.Block",
    "resourceType": "storagePools/avsStorageContainers/volumes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/avsStorageContainers/{storageContainerName}/volumes/{volumeId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "storagePoolName": "storagePoolName",
      "storageContainerName": "storageContainerName",
      "volumeId": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SoftDeletionInput = z.object({
  "destroyed": z.boolean().describe(
    "If false, the resource is active; if true, the resource has been destroyed; resources can be soft-deleted by setting destroyed to true, and recovered by setting it to false",
  ),
});

const ResourceUpdateModelPropertiesInput = z.object({
  "softDeletion": SoftDeletionInput.describe("Volume's soft-deletion state")
    .nullish(),
});

const SoftDeletionUpdate: z.ZodType = z.object({
  "destroyed": z.boolean().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "softDeletion": SoftDeletionUpdate.nullish(),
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

const Space = z.looseObject({
  "totalUsed": z.number().int().describe(
    "Total space occupied by customer data (i.e., being billed for), in bytes",
  ).nullish(),
  "unique": z.number().int().describe(
    "Unique space occupied by customer data, in bytes; for a volume, this is the amount of storage that would be freed by deleting the volume, since snapshot and shared data would be kept",
  ).nullish(),
  "snapshots": z.number().int().describe(
    "Space occupied by data unique to one or more snapshots, in bytes",
  ).nullish(),
  "shared": z.number().int().describe(
    "Space occupied by duplicated data, meaning data shared with other volumes and snapshots as a result of data deduplication, in bytes",
  ).nullish(),
});

const SoftDeletion = z.looseObject({
  "destroyed": z.boolean().describe(
    "If false, the resource is active; if true, the resource has been destroyed; resources can be soft-deleted by setting destroyed to true, and recovered by setting it to false",
  ).nullish(),
  "eradicationTimestamp": z.string().describe(
    "Date at which the resource will be eradicated and impossible to recover, as an RFC 3339 timestamp; invalid if destroyed is false;",
  ).nullish(),
});

const AvsDiskDetails = z.looseObject({
  "diskId": z.string().describe("VMware ID of the disk/volume").nullish(),
  "diskName": z.string().describe("VMware name of the disk/volume").nullish(),
  "folder": z.string().describe(
    "Name of the top-level folder in the datastore that contains the disk/volume",
  ).nullish(),
  "avsVmInternalId": z.string().describe(
    "VMware ID assigned to the disk/volume",
  ).nullish(),
  "avsVmResourceId": z.string().describe(
    "Azure resource ID of the AVS VM connected to this disk/volume",
  ).nullish(),
  "avsVmName": z.string().describe(
    "Name of the AVS VM connected to this disk/volume",
  ).nullish(),
  "avsStorageContainerResourceId": z.string().describe(
    "Azure resource ID of the AVS storage container containing this disk/volume",
  ).nullish(),
});

const VolumeProperties = z.looseObject({
  "storagePoolInternalId": z.string().describe(
    "Pure Storage's internal ID for the storage pool containing the volume",
  ).nullish(),
  "storagePoolResourceId": z.string().describe(
    "Azure Resource ID of the storage pool containing this volume",
  ).nullish(),
  "volumeInternalId": z.string().describe(
    "Pure Storage's internal ID for the volume",
  ).nullish(),
  "displayName": z.string().describe("Human-readable name of the volume")
    .nullish(),
  "space": Space.describe("Storage space usage").nullish(),
  "softDeletion": SoftDeletion.describe("Volume's soft-deletion state")
    .nullish(),
  "createdTimestamp": z.string().describe(
    "Volume creation date, as an RFC 3339 timestamp",
  ).nullish(),
  "provisionedSize": z.number().int().describe(
    "Currently provisioned size of the volume, in bytes",
  ).nullish(),
  "volumeType": z.string().describe(
    "Specify which control plane handles the lifecycle of the volume",
  ).nullish(),
  "avs": AvsDiskDetails.describe("AVS-specific volume information").nullish(),
  "provisioningState": z.string().describe("Provisioning state of the resource")
    .nullish(),
});

const AvsStorageContainerVolume = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("ID of the volume in the storage container")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": VolumeProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "storagePoolName": z.string().describe("Path parameter storagePoolName.")
    .optional(),
  "storageContainerName": z.string().describe(
    "Path parameter storageContainerName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the storage-pool-avs-storage-container-volume (path parameter volumeId).",
  ).optional(),
  "properties": ResourceUpdateModelPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for PureStorage.Block/storagePools/avsStorageContainers/volumes. Registered at `@swamp/azure/purestorage-block/storage-pool-avs-storage-container-volume`. */
export const model = {
  type:
    "@swamp/azure/purestorage-block/storage-pool-avs-storage-container-volume",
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
        "PureStorage.Block/storagePools/avsStorageContainers/volumes as last read from Azure",
      schema: AvsStorageContainerVolume,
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
        "A storage-pool-avs-storage-container-volume found by list, named from its ARM ID",
      schema: AvsStorageContainerVolume,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a volume in an AVS storage container",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-pool-avs-storage-container-volume is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a volume in an AVS storage container",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a volume in an AVS storage container",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-pool-avs-storage-container-volume resources; each is stored as an item named from its ARM ID. Operations: listByAvsStorageContainer.",
      arguments: z.object({
        listOperation: z.enum(["listByAvsStorageContainer"]).default(
          "listByAvsStorageContainer",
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
  },
};
