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

// Auto-generated extension model for @swamp/azure/purestorage-block/storage-pool-recoverable-volume-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for PureStorage.Block/storagePools/recoverableVolumeGroups.
 *
 * A destroyed volume group that is pending eradication
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/recoverableVolumeGroups/{recoverableVolumeGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/recoverableVolumeGroups/{recoverableVolumeGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
    ],
  },
  "list:listByStoragePool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/recoverableVolumeGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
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
    "resourceType": "storagePools/recoverableVolumeGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/recoverableVolumeGroups/{recoverableVolumeGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "storagePoolName": "storagePoolName",
      "recoverableVolumeGroupName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const RecoverableVolumeGroupProperties = z.looseObject({
  "createdAt": z.string().describe(
    "Date and time at which the volume group was created, as an RFC 3339 timestamp",
  ).nullish(),
  "softDeletion": DestroyedStateProperties.describe(
    "Soft-deletion state of the recoverable volume group",
  ).nullish(),
  "performanceParameters": PerformanceParameters.describe(
    "Performance parameters of the volume group",
  ).nullish(),
  "protectionParameters": ProtectionParameters.describe(
    "Protection parameters of the volume group",
  ).nullish(),
  "space": Space.describe("Storage space usage of the volume group").nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.string(),
  ]).describe("Provisioning state of the resource").nullish(),
});

const RecoverableVolumeGroup = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the recoverable volume group").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RecoverableVolumeGroupProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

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
    "Name of the storage-pool-recoverable-volume-group (path parameter recoverableVolumeGroupName).",
  ).optional(),
});

/** Swamp extension model for PureStorage.Block/storagePools/recoverableVolumeGroups. Registered at `@swamp/azure/purestorage-block/storage-pool-recoverable-volume-group`. */
export const model = {
  type: "@swamp/azure/purestorage-block/storage-pool-recoverable-volume-group",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, storagePoolName, name",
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
        "PureStorage.Block/storagePools/recoverableVolumeGroups as last read from Azure",
      schema: RecoverableVolumeGroup,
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
        "A storage-pool-recoverable-volume-group found by list, named from its ARM ID",
      schema: RecoverableVolumeGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a recoverable volume group",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-pool-recoverable-volume-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Eradicate a recoverable volume group",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-pool-recoverable-volume-group resources; each is stored as an item named from its ARM ID. Operations: listByStoragePool.",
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
  },
};
