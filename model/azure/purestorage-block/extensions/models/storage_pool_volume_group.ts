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

// Auto-generated extension model for @swamp/azure/purestorage-block/storage-pool-volume-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for PureStorage.Block/storagePools/volumeGroups.
 *
 * Volume Group resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/volumeGroups/{volumeGroupName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/volumeGroups/{volumeGroupName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/volumeGroups/{volumeGroupName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/volumeGroups/{volumeGroupName}",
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
  "list:listByStoragePool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/volumeGroups",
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
  "listConnectionParameters": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/volumeGroups/{volumeGroupName}/listConnectionParameters",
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
  "getStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/volumeGroups/{volumeGroupName}/getStatus",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/volumeGroups/{volumeGroupName}/overwrite",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "sourceSnapshotResourceId",
        "wire": "sourceSnapshotResourceId",
      },
      {
        "arg": "sourceVolumeGroupResourceId",
        "wire": "sourceVolumeGroupResourceId",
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
  "listSnapshots": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/volumeGroups/{volumeGroupName}/listSnapshots",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "filter",
        "wire": "filter",
      },
      {
        "arg": "orderby",
        "wire": "orderby",
      },
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "skip",
        "wire": "skip",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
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
    "resourceType": "storagePools/volumeGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/volumeGroups/{volumeGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "storagePoolName": "storagePoolName",
      "volumeGroupName": "name",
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
        "tags",
        "2026-10-01",
        null,
      ],
      [
        "location",
        "2026-10-01",
        null,
      ],
      [
        "properties",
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
        "properties.sourceSnapshotResourceId",
        "2026-10-01",
        null,
      ],
      [
        "properties.sourceRecoverableVolumeGroupResourceId",
        "2026-10-01",
        null,
      ],
      [
        "properties.performanceParameters",
        "2026-10-01",
        null,
      ],
      [
        "properties.performanceParameters.bandwidthLimitMbPerSec",
        "2026-10-01",
        null,
      ],
      [
        "properties.performanceParameters.iopsLimit",
        "2026-10-01",
        null,
      ],
      [
        "properties.protectionParameters",
        "2026-10-01",
        null,
      ],
      [
        "properties.protectionParameters.retention",
        "2026-10-01",
        null,
      ],
      [
        "properties.protectionParameters.frequency",
        "2026-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PerformanceParametersInput = z.object({
  "bandwidthLimitMbPerSec": z.number().int().describe(
    "Bandwidth limit in MB per second",
  ).nullish(),
  "iopsLimit": z.number().int().describe("IOPS limit").nullish(),
});

const ProtectionParametersInput = z.object({
  "retention": z.string().describe(
    "Retention period for snapshots in ISO 8601 duration format",
  ).nullish(),
  "frequency": z.string().describe(
    "Snapshot frequency in ISO 8601 duration format",
  ).nullish(),
});

const PerformanceParametersCreate: z.ZodType = z.object({
  "bandwidthLimitMbPerSec": z.number().int().nullish(),
  "iopsLimit": z.number().int().nullish(),
});

const ProtectionParametersCreate: z.ZodType = z.object({
  "retention": z.string().nullish(),
  "frequency": z.string().nullish(),
});

const VolumeGroupPropertiesCreate: z.ZodType = z.object({
  "sourceVolumeGroupResourceId": z.string().nullish(),
  "sourceType": z.string().nullish(),
  "sourceSnapshotResourceId": z.string().nullish(),
  "sourceRecoverableVolumeGroupResourceId": z.string().nullish(),
  "performanceParameters": PerformanceParametersCreate.nullish(),
  "protectionParameters": ProtectionParametersCreate.nullish(),
});

const PerformanceParametersUpdate: z.ZodType = z.object({
  "bandwidthLimitMbPerSec": z.number().int().nullish(),
  "iopsLimit": z.number().int().nullish(),
});

const ProtectionParametersUpdate: z.ZodType = z.object({
  "retention": z.string().nullish(),
  "frequency": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "performanceParameters": PerformanceParametersUpdate.nullish(),
  "protectionParameters": ProtectionParametersUpdate.nullish(),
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

const PerformanceParameters = z.looseObject({
  "bandwidthLimitMbPerSec": z.number().int().describe(
    "Bandwidth limit in MB per second",
  ).nullish(),
  "iopsLimit": z.number().int().describe("IOPS limit").nullish(),
});

const ProtectionParameters = z.looseObject({
  "retention": z.string().describe(
    "Retention period for snapshots in ISO 8601 duration format",
  ).nullish(),
  "frequency": z.string().describe(
    "Snapshot frequency in ISO 8601 duration format",
  ).nullish(),
});

const VolumeGroupProperties = z.looseObject({
  "storagePoolInternalId": z.string().describe(
    "Pure Storage's internal ID of the storage pool",
  ).nullish(),
  "volumeGroupInternalId": z.string().describe(
    "Pure Storage's internal ID of the volume group",
  ).nullish(),
  "sourceVolumeGroupResourceId": z.string().describe(
    "Azure resource ID of the source volume group for cloning",
  ).nullish(),
  "sourceType": z.string().describe(
    "Indicates the source type for volume group creation",
  ).nullish(),
  "sourceSnapshotResourceId": z.string().describe(
    "Azure resource ID of the volume group snapshot to restore from",
  ).nullish(),
  "sourceRecoverableVolumeGroupResourceId": z.string().describe(
    "Azure resource ID of the soft-deleted volume group to recover",
  ).nullish(),
  "performanceParameters": PerformanceParameters.describe(
    "Performance parameters for the volume group",
  ).nullish(),
  "protectionParameters": ProtectionParameters.describe(
    "Protection parameters for the volume group",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.string(),
  ]).describe("Provisioning state of the resource").nullish(),
});

const VolumeGroup = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the volume group").nullish(),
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
  "properties": VolumeGroupProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": VolumeGroupPropertiesCreate.nullish(),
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
  "storagePoolName": z.string().describe("Path parameter storagePoolName.")
    .optional(),
  "name": z.string().describe(
    "Name of the storage-pool-volume-group (path parameter volumeGroupName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "sourceVolumeGroupResourceId": z.string().describe(
      "Azure resource ID of the source volume group for cloning Set at create; cannot change.",
    ).nullish(),
    "sourceType": z.string().describe(
      "Indicates the source type for volume group creation Known values: none, volumeGroup, snapshot, recoverableVolumeGroup. Set at create; cannot change.",
    ).nullish(),
    "sourceSnapshotResourceId": z.string().describe(
      "Azure resource ID of the volume group snapshot to restore from Set at create; cannot change.",
    ).nullish(),
    "sourceRecoverableVolumeGroupResourceId": z.string().describe(
      "Azure resource ID of the soft-deleted volume group to recover Set at create; cannot change.",
    ).nullish(),
    "performanceParameters": PerformanceParametersInput.describe(
      "Performance parameters for the volume group",
    ).nullish(),
    "protectionParameters": ProtectionParametersInput.describe(
      "Protection parameters for the volume group",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for PureStorage.Block/storagePools/volumeGroups. Registered at `@swamp/azure/purestorage-block/storage-pool-volume-group`. */
export const model = {
  type: "@swamp/azure/purestorage-block/storage-pool-volume-group",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, storagePoolName, name, tags, location, properties",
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
        "PureStorage.Block/storagePools/volumeGroups as last read from Azure",
      schema: VolumeGroup,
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
        "A storage-pool-volume-group found by list, named from its ARM ID",
      schema: VolumeGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-pool-volume-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a volume group",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-pool-volume-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a volume group",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a volume group",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-pool-volume-group resources; each is stored as an item named from its ARM ID. Operations: listByStoragePool.",
      arguments: z.object({
        listOperation: z.enum(["listByStoragePool"]).default(
          "listByStoragePool",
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
    "listConnectionParameters": {
      description:
        "Get connection parameters for ISCSI connection to the volume group",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listConnectionParameters"],
          "listConnectionParameters",
          args,
          false,
        ),
    },
    "getStatus": {
      description:
        "Get current status and space information of the volume group",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getStatus"],
          "getStatus",
          args,
          false,
        ),
    },
    "overwrite": {
      description:
        "Restores a volume group to a specific snapshot state, including volume structure and data",
      arguments: z.object({
        "sourceSnapshotResourceId": z.string().describe(
          "Azure resource ID of the volume group snapshot to restore from",
        ).nullish(),
        "sourceVolumeGroupResourceId": z.string().describe(
          "Azure resource ID of the source volume group",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["overwrite"], "overwrite", args, true),
    },
    "listSnapshots": {
      description:
        "List all snapshots for a given volume group using POST with the same request and response contract",
      arguments: z.object({
        "filter": z.string().describe(
          "OData filter expression (e.g. filter=substringof('sna', name) and space/unique gt 1000)",
        ).nullish(),
        "orderby": z.string().describe(
          "OData order-by expression (e.g. orderby=name asc)",
        ).nullish(),
        "top": z.number().int().describe(
          "Maximum number of results to return per page",
        ).nullish(),
        "skip": z.number().int().describe(
          "Number of results to skip (page offset)",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSnapshots"],
          "listSnapshots",
          args,
          false,
        ),
    },
  },
};
