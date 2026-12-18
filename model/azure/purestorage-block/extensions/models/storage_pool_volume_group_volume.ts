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

// Auto-generated extension model for @swamp/azure/purestorage-block/storage-pool-volume-group-volume
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for PureStorage.Block/storagePools/volumeGroups/volumes.
 *
 * Azure Volume resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/volumeGroups/{volumeGroupName}/volumes/{volumeName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/volumeGroups/{volumeGroupName}/volumes/{volumeName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/volumeGroups/{volumeGroupName}/volumes/{volumeName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/volumeGroups/{volumeGroupName}/volumes/{volumeName}",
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
    ],
  },
  "list:listByVolumeGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/volumeGroups/{volumeGroupName}/volumes",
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
    ],
  },
  "overwrite": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/volumeGroups/{volumeGroupName}/volumes/{volumeName}/overwrite",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "sourceType",
        "wire": "sourceType",
      },
      {
        "arg": "sourceVolumeGroupResourceId",
        "wire": "sourceVolumeGroupResourceId",
      },
      {
        "arg": "sourceVolumeSnapshot",
        "wire": "sourceVolumeSnapshot",
      },
      {
        "arg": "sourceSerialNumber",
        "wire": "sourceSerialNumber",
      },
      {
        "arg": "sourceVolumeResourceId",
        "wire": "sourceVolumeResourceId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "PureStorage.Block",
    "resourceType": "storagePools/volumeGroups/volumes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/volumeGroups/{volumeGroupName}/volumes/{volumeName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "storagePoolName": "storagePoolName",
      "volumeGroupName": "volumeGroupName",
      "volumeName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties",
        "2026-10-01",
        null,
      ],
      [
        "properties.provisionedSize",
        "2026-10-01",
        null,
      ],
      [
        "properties.sourceVolumeResourceId",
        "2026-10-01",
        null,
      ],
      [
        "properties.sourceVolumeGroupResourceId",
        "2026-10-01",
        null,
      ],
      [
        "properties.sourceType",
        "2026-10-01",
        null,
      ],
      [
        "properties.sourceVolumeSnapshot",
        "2026-10-01",
        null,
      ],
      [
        "properties.sourceVolumeSnapshot.volumeGroupSnapshotResourceId",
        "2026-10-01",
        null,
      ],
      [
        "properties.sourceVolumeSnapshot.volumeSnapshotName",
        "2026-10-01",
        null,
      ],
      [
        "properties.sourceSerialNumber",
        "2026-10-01",
        null,
      ],
      [
        "properties.sourceRecoverableVolumeResourceId",
        "2026-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VolumeSnapshotSourceInput = z.object({
  "volumeGroupSnapshotResourceId": z.string().describe(
    "Azure resource ID of the volume group snapshot containing the desired volume snapshot Set at create; cannot change.",
  ),
  "volumeSnapshotName": z.string().describe(
    "Name of the volume snapshot within the volume group snapshot Set at create; cannot change.",
  ),
});

const AzureVolumePropertiesInput = z.object({
  "provisionedSize": z.number().int().describe(
    "Currently provisioned size of the volume, in bytes",
  ).nullish(),
  "sourceVolumeResourceId": z.string().describe(
    "Azure resource ID of the source volume for cloning Set at create; cannot change.",
  ).nullish(),
  "sourceVolumeGroupResourceId": z.string().describe(
    "Azure Resource ID of the source volume group to clone from. Set at create; cannot change.",
  ).nullish(),
  "sourceType": z.string().describe(
    "Indicates the source type for volume creation Known values: none, volume, serialNumber, snapshot, recoverableVolume. Set at create; cannot change.",
  ).nullish(),
  "sourceVolumeSnapshot": VolumeSnapshotSourceInput.describe(
    "Source volume group snapshot and volume snapshot name to restore from Set at create; cannot change.",
  ).nullish(),
  "sourceSerialNumber": z.string().describe(
    "Serial number of the source volume to import Set at create; cannot change.",
  ).nullish(),
  "sourceRecoverableVolumeResourceId": z.string().describe(
    "Azure resource ID of the soft-deleted volume to recover within the same volume group Set at create; cannot change.",
  ).nullish(),
});

const VolumeSnapshotSourceCreate: z.ZodType = z.object({
  "volumeGroupSnapshotResourceId": z.string().nullish(),
  "volumeSnapshotName": z.string().nullish(),
});

const AzureVolumePropertiesCreate: z.ZodType = z.object({
  "provisionedSize": z.number().int().nullish(),
  "sourceVolumeResourceId": z.string().nullish(),
  "sourceVolumeGroupResourceId": z.string().nullish(),
  "sourceType": z.string().nullish(),
  "sourceVolumeSnapshot": VolumeSnapshotSourceCreate.nullish(),
  "sourceSerialNumber": z.string().nullish(),
  "sourceRecoverableVolumeResourceId": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "provisionedSize": z.number().int().nullish(),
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

const VolumeSnapshotSource = z.looseObject({
  "volumeGroupSnapshotResourceId": z.string().describe(
    "Azure resource ID of the volume group snapshot containing the desired volume snapshot",
  ).nullish(),
  "volumeSnapshotName": z.string().describe(
    "Name of the volume snapshot within the volume group snapshot",
  ).nullish(),
});

const DestroyedStateProperties = z.looseObject({
  "destroyed": z.boolean().describe(
    "If false, the resource is active; if true, the resource has been destroyed",
  ).nullish(),
  "destroyedAt": z.string().describe(
    "Date and time at which the resource was destroyed, as an RFC 3339 timestamp",
  ).nullish(),
  "previousName": z.string().describe(
    "Name of the resource before it was destroyed",
  ).nullish(),
  "eradicationTimestamp": z.string().describe(
    "Date at which the resource will be eradicated and impossible to recover, as an RFC 3339 timestamp",
  ).nullish(),
});

const AzureVolumeProperties = z.looseObject({
  "space": Space.describe("Storage space usage for the volume").nullish(),
  "provisionedSize": z.number().int().describe(
    "Currently provisioned size of the volume, in bytes",
  ).nullish(),
  "serialNumber": z.string().describe("Serial number of the volume").nullish(),
  "createdAt": z.string().describe(
    "Volume creation date, as an RFC 3339 timestamp",
  ).nullish(),
  "sourceVolumeResourceId": z.string().describe(
    "Azure resource ID of the source volume for cloning",
  ).nullish(),
  "sourceVolumeGroupResourceId": z.string().describe(
    "Azure Resource ID of the source volume group to clone from.",
  ).nullish(),
  "sourceType": z.string().describe(
    "Indicates the source type for volume creation",
  ).nullish(),
  "sourceVolumeSnapshot": VolumeSnapshotSource.describe(
    "Source volume group snapshot and volume snapshot name to restore from",
  ).nullish(),
  "sourceSerialNumber": z.string().describe(
    "Serial number of the source volume to import",
  ).nullish(),
  "sourceRecoverableVolumeResourceId": z.string().describe(
    "Azure resource ID of the soft-deleted volume to recover within the same volume group",
  ).nullish(),
  "softDeletion": DestroyedStateProperties.describe(
    "Soft-deletion state of the volume",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.string(),
  ]).describe("Provisioning state of the resource").nullish(),
});

const Volume = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the volume. Maximum length is 40 characters during creation; names up to 64 characters may appear in list and get responses for system-generated volumes.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AzureVolumeProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AzureVolumePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "storagePoolName": z.string().describe("Path parameter storagePoolName.")
    .optional(),
  "volumeGroupName": z.string().describe("Path parameter volumeGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the storage-pool-volume-group-volume (path parameter volumeName).",
  ).optional(),
  "properties": z.object({
    "provisionedSize": z.number().int().describe(
      "Currently provisioned size of the volume, in bytes",
    ).nullish(),
    "sourceVolumeResourceId": z.string().describe(
      "Azure resource ID of the source volume for cloning Set at create; cannot change.",
    ).nullish(),
    "sourceVolumeGroupResourceId": z.string().describe(
      "Azure Resource ID of the source volume group to clone from. Set at create; cannot change.",
    ).nullish(),
    "sourceType": z.string().describe(
      "Indicates the source type for volume creation Known values: none, volume, serialNumber, snapshot, recoverableVolume. Set at create; cannot change.",
    ).nullish(),
    "sourceVolumeSnapshot": VolumeSnapshotSourceInput.describe(
      "Source volume group snapshot and volume snapshot name to restore from Set at create; cannot change.",
    ).nullish(),
    "sourceSerialNumber": z.string().describe(
      "Serial number of the source volume to import Set at create; cannot change.",
    ).nullish(),
    "sourceRecoverableVolumeResourceId": z.string().describe(
      "Azure resource ID of the soft-deleted volume to recover within the same volume group Set at create; cannot change.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for PureStorage.Block/storagePools/volumeGroups/volumes. Registered at `@swamp/azure/purestorage-block/storage-pool-volume-group-volume`. */
export const model = {
  type: "@swamp/azure/purestorage-block/storage-pool-volume-group-volume",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "PureStorage.Block/storagePools/volumeGroups/volumes as last read from Azure",
      schema: Volume,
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
        "A storage-pool-volume-group-volume found by list, named from its ARM ID",
      schema: Volume,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-pool-volume-group-volume, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a volume",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-pool-volume-group-volume is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a volume",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a volume",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-pool-volume-group-volume resources; each is stored as an item named from its ARM ID. Operations: listByVolumeGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByVolumeGroup"]).default(
          "listByVolumeGroup",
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
    "overwrite": {
      description:
        "Overwrites the content of a volume from another volume or a snapshot",
      arguments: z.object({
        "sourceType": z.string().describe(
          "Source type for the overwrite operation Known values: none, volume, serialNumber, snapshot, recoverableVolume.",
        ).nullish(),
        "sourceVolumeGroupResourceId": z.string().describe(
          "Azure resource ID of the source volume group. Required when sourceType is 'snapshot' or when the source volume belongs to a different volume group than the target.",
        ).nullish(),
        "sourceVolumeSnapshot": VolumeSnapshotSourceInput.describe(
          "Source volume group snapshot and volume snapshot name to restore from. Used when sourceType is 'snapshot'.",
        ).nullish(),
        "sourceSerialNumber": z.string().describe(
          "Serial number of the source volume to overwrite from. Used when sourceType is 'serialNumber'.",
        ).nullish(),
        "sourceVolumeResourceId": z.string().describe(
          "Azure resource ID of the source volume to clone from. Used when sourceType is 'volume'.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["overwrite"], "overwrite", args, true),
    },
  },
};
