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

// Auto-generated extension model for @swamp/azure/storagecache/cache-storage-target
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StorageCache/caches/storageTargets.
 *
 * Type of the Storage Target.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/storageTargets/{storageTargetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/storageTargets/{storageTargetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/storageTargets/{storageTargetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/storageTargets/{storageTargetName}",
    "lro": true,
    "query": [
      {
        "arg": "force",
        "wire": "force",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
  },
  "list:listByCache": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/storageTargets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
  },
  "dnsRefresh": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/storageTargets/{storageTargetName}/dnsRefresh",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
    ],
  },
  "restoreDefaults": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/storageTargets/{storageTargetName}/restoreDefaults",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
    ],
  },
  "flush": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/storageTargets/{storageTargetName}/flush",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
    ],
  },
  "suspend": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/storageTargets/{storageTargetName}/suspend",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
    ],
  },
  "resume": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/storageTargets/{storageTargetName}/resume",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
    ],
  },
  "invalidate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/storageTargets/{storageTargetName}/invalidate",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StorageCache",
    "resourceType": "caches/storageTargets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/storageTargets/{storageTargetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cacheName": "cacheName",
      "storageTargetName": "name",
    },
    "knownApiVersions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2019-11-01",
        null,
      ],
      [
        "properties.junctions",
        "2019-11-01",
        null,
      ],
      [
        "properties.junctions[].namespacePath",
        "2019-11-01",
        null,
      ],
      [
        "properties.junctions[].targetPath",
        "2019-11-01",
        null,
      ],
      [
        "properties.junctions[].nfsExport",
        "2019-11-01",
        null,
      ],
      [
        "properties.junctions[].nfsAccessPolicy",
        "2020-10-01",
        null,
      ],
      [
        "properties.targetType",
        "2019-11-01",
        null,
      ],
      [
        "properties.state",
        "2021-09-01",
        null,
      ],
      [
        "properties.nfs3",
        "2019-11-01",
        null,
      ],
      [
        "properties.nfs3.target",
        "2019-11-01",
        null,
      ],
      [
        "properties.nfs3.usageModel",
        "2019-11-01",
        null,
      ],
      [
        "properties.nfs3.verificationTimer",
        "2023-01-01",
        null,
      ],
      [
        "properties.nfs3.writeBackTimer",
        "2023-01-01",
        null,
      ],
      [
        "properties.clfs",
        "2019-11-01",
        null,
      ],
      [
        "properties.clfs.target",
        "2019-11-01",
        null,
      ],
      [
        "properties.unknown",
        "2019-11-01",
        null,
      ],
      [
        "properties.unknown.attributes",
        "2021-03-01",
        null,
      ],
      [
        "properties.blobNfs",
        "2021-03-01",
        null,
      ],
      [
        "properties.blobNfs.target",
        "2021-03-01",
        null,
      ],
      [
        "properties.blobNfs.usageModel",
        "2021-03-01",
        null,
      ],
      [
        "properties.blobNfs.verificationTimer",
        "2023-01-01",
        null,
      ],
      [
        "properties.blobNfs.writeBackTimer",
        "2023-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NamespaceJunctionInput = z.object({
  "namespacePath": z.string().describe(
    "Namespace path on a cache for a Storage Target.",
  ).nullish(),
  "targetPath": z.string().describe(
    "Path in Storage Target to which namespacePath points.",
  ).nullish(),
  "nfsExport": z.string().describe("NFS export where targetPath exists.")
    .nullish(),
  "nfsAccessPolicy": z.string().describe(
    "Name of the access policy applied to this junction.",
  ).nullish(),
});

const NamespaceJunctionInput2 = z.object({
  "namespacePath": z.string().describe(
    "Namespace path on a cache for a storage target.",
  ).nullish(),
  "targetPath": z.string().describe(
    "Path in storage target to which namespacePath points.",
  ).nullish(),
  "nfsExport": z.string().describe("NFS export where targetPath exists.")
    .nullish(),
});

const BlobNfsTargetInput = z.object({
  "target": z.string().describe(
    "Resource ID of the storage container. Set at create; cannot change.",
  ).nullish(),
  "usageModel": z.string().describe(
    "Identifies the StorageCache usage model to be used for this storage target.",
  ).nullish(),
  "verificationTimer": z.number().int().describe(
    "Amount of time (in seconds) the cache waits before it checks the back-end storage for file updates.",
  ).nullish(),
  "writeBackTimer": z.number().int().describe(
    "Amount of time (in seconds) the cache waits after the last file change before it copies the changed file to back-end storage.",
  ).nullish(),
});

const NamespaceJunctionCreate: z.ZodType = z.object({
  "namespacePath": z.string().nullish(),
  "targetPath": z.string().nullish(),
  "nfsExport": z.string().nullish(),
  "nfsAccessPolicy": z.string().nullish(),
});

const Nfs3TargetCreate: z.ZodType = z.object({
  "target": z.string().nullish(),
  "usageModel": z.string().nullish(),
  "verificationTimer": z.number().int().nullish(),
  "writeBackTimer": z.number().int().nullish(),
});

const ClfsTargetCreate: z.ZodType = z.object({
  "target": z.string().nullish(),
});

const UnknownTargetCreate: z.ZodType = z.object({
  "attributes": z.record(z.string(), z.string().nullable()).nullish(),
});

const BlobNfsTargetCreate: z.ZodType = z.object({
  "target": z.string().nullish(),
  "usageModel": z.string().nullish(),
  "verificationTimer": z.number().int().nullish(),
  "writeBackTimer": z.number().int().nullish(),
});

const StorageTargetPropertiesCreate: z.ZodType = z.object({
  "junctions": z.array(NamespaceJunctionCreate).nullish(),
  "targetType": z.string().nullish(),
  "state": z.string().nullish(),
  "nfs3": Nfs3TargetCreate.nullish(),
  "clfs": ClfsTargetCreate.nullish(),
  "unknown": UnknownTargetCreate.nullish(),
  "blobNfs": BlobNfsTargetCreate.nullish(),
});

const NamespaceJunctionUpdate: z.ZodType = z.object({
  "namespacePath": z.string().nullish(),
  "targetPath": z.string().nullish(),
  "nfsExport": z.string().nullish(),
});

const Nfs3TargetUpdate: z.ZodType = z.object({
  "target": z.string().nullish(),
  "usageModel": z.string().nullish(),
});

const ClfsTargetUpdate: z.ZodType = z.object({
  "target": z.string().nullish(),
});

const UnknownTargetUpdate: z.ZodType = z.object({
  "unknownMap": z.record(z.string(), z.string().nullable()).nullish(),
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

const NamespaceJunction = z.looseObject({
  "namespacePath": z.string().describe(
    "Namespace path on a cache for a Storage Target.",
  ).nullish(),
  "targetPath": z.string().describe(
    "Path in Storage Target to which namespacePath points.",
  ).nullish(),
  "nfsExport": z.string().describe("NFS export where targetPath exists.")
    .nullish(),
  "nfsAccessPolicy": z.string().describe(
    "Name of the access policy applied to this junction.",
  ).nullish(),
});

const Nfs3Target = z.looseObject({
  "target": z.string().describe(
    "IP address or host name of an NFSv3 host (e.g., 10.0.44.44).",
  ).nullish(),
  "usageModel": z.string().describe(
    "Identifies the StorageCache usage model to be used for this storage target.",
  ).nullish(),
  "verificationTimer": z.number().int().describe(
    "Amount of time (in seconds) the cache waits before it checks the back-end storage for file updates.",
  ).nullish(),
  "writeBackTimer": z.number().int().describe(
    "Amount of time (in seconds) the cache waits after the last file change before it copies the changed file to back-end storage.",
  ).nullish(),
});

const ClfsTarget = z.looseObject({
  "target": z.string().describe("Resource ID of storage container.").nullish(),
});

const UnknownTarget = z.looseObject({
  "attributes": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of string->string pairs containing information about the Storage Target.",
  ).nullish(),
});

const BlobNfsTarget = z.looseObject({
  "target": z.string().describe("Resource ID of the storage container.")
    .nullish(),
  "usageModel": z.string().describe(
    "Identifies the StorageCache usage model to be used for this storage target.",
  ).nullish(),
  "verificationTimer": z.number().int().describe(
    "Amount of time (in seconds) the cache waits before it checks the back-end storage for file updates.",
  ).nullish(),
  "writeBackTimer": z.number().int().describe(
    "Amount of time (in seconds) the cache waits after the last file change before it copies the changed file to back-end storage.",
  ).nullish(),
});

const StorageTargetProperties = z.looseObject({
  "junctions": z.array(NamespaceJunction).describe(
    "List of cache namespace junctions to target for namespace associations.",
  ).nullish(),
  "targetType": z.string().describe("Type of the Storage Target.").nullish(),
  "provisioningState": z.string().describe(
    "ARM provisioning state, see https://github.com/Azure/azure-resource-manager-rpc/blob/master/v1.0/Addendum.md#provisioningstate-property",
  ).nullish(),
  "state": z.string().describe("Storage target operational state.").nullish(),
  "nfs3": Nfs3Target.describe("Properties when targetType is nfs3.").nullish(),
  "clfs": ClfsTarget.describe("Properties when targetType is clfs.").nullish(),
  "unknown": UnknownTarget.describe("Properties when targetType is unknown.")
    .nullish(),
  "blobNfs": BlobNfsTarget.describe("Properties when targetType is blobNfs.")
    .nullish(),
  "allocationPercentage": z.number().int().describe(
    "The percentage of cache space allocated for this storage target",
  ).nullish(),
});

const StorageTarget = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of Storage Target.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": StorageTargetProperties.describe("StorageTarget properties")
    .nullish(),
  "location": z.string().describe("Region name string.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": StorageTargetPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": z.object({
    "junctions": z.array(NamespaceJunctionUpdate).nullish(),
    "targetType": z.string().nullish(),
    "provisioningState": z.string().nullish(),
    "nfs3": Nfs3TargetUpdate.nullish(),
    "clfs": ClfsTargetUpdate.nullish(),
    "unknown": UnknownTargetUpdate.nullish(),
  }).nullish(),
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
  "cacheName": z.string().describe("Path parameter cacheName.").optional(),
  "name": z.string().describe(
    "Name of the cache-storage-target (path parameter storageTargetName).",
  ).optional(),
  "properties": z.object({
    "junctions": z.union([
      z.array(NamespaceJunctionInput),
      z.array(NamespaceJunctionInput2),
    ]).describe(
      "List of cache namespace junctions to target for namespace associations.",
    ).nullish(),
    "targetType": z.string().describe(
      "Type of the Storage Target. Known values: nfs3, clfs, unknown, blobNfs. Set at create; cannot change.",
    ).nullish(),
    "state": z.string().describe(
      "Storage target operational state. Known values: Ready, Busy, Suspended, Flushing.",
    ).nullish(),
    "nfs3": z.object({
      "target": z.string().describe(
        "IP address or host name of an NFSv3 host (e.g., 10.0.44.44). Set at create; cannot change.",
      ).nullish(),
      "usageModel": z.string().describe(
        "Identifies the StorageCache usage model to be used for this storage target.",
      ).nullish(),
      "verificationTimer": z.number().int().describe(
        "Amount of time (in seconds) the cache waits before it checks the back-end storage for file updates.",
      ).nullish(),
      "writeBackTimer": z.number().int().describe(
        "Amount of time (in seconds) the cache waits after the last file change before it copies the changed file to back-end storage.",
      ).nullish(),
    }).describe("Properties when targetType is nfs3.").nullish(),
    "clfs": z.object({
      "target": z.string().describe(
        "Resource ID of storage container. Set at create; cannot change.",
      ).nullish(),
    }).describe("Properties when targetType is clfs.").nullish(),
    "unknown": z.object({
      "attributes": z.record(z.string(), z.string().nullable()).describe(
        "Dictionary of string->string pairs containing information about the Storage Target.",
      ).nullish(),
      "unknownMap": z.record(z.string(), z.string().nullable()).describe(
        "Dictionary of string->string pairs containing information about the StorageTarget.",
      ).nullish(),
    }).describe("Properties when targetType is unknown.").nullish(),
    "blobNfs": BlobNfsTargetInput.describe(
      "Properties when targetType is blobNfs.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "ARM provisioning state, see https://github.com/Azure/azure-resource-manager-rpc/blob/master/v1.0/Addendum.md#provisioningstate-property Known values: Succeeded, Failed, Cancelled, Creating, Deleting, Updating.",
    ).nullish(),
  }).describe("StorageTarget properties").nullish(),
});

/** Swamp extension model for Microsoft.StorageCache/caches/storageTargets. Registered at `@swamp/azure/storagecache/cache-storage-target`. */
export const model = {
  type: "@swamp/azure/storagecache/cache-storage-target",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: update",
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
        "Microsoft.StorageCache/caches/storageTargets as last read from Azure",
      schema: StorageTarget,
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
        "A cache-storage-target found by list, named from its ARM ID",
      schema: StorageTarget,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cache-storage-target, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns a Storage Target from a cache.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cache-storage-target is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update a storage target.  This operation is allowed at any time, but if the cache is down or unhealthy, the actual creation/modification of the storage target may be delayed until the cache is healthy again.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Removes a Storage Target from a cache. This operation is allowed at any time, but if the cache is down or unhealthy, the actual removal of the Storage Target may be delayed until the cache is healthy again. Note that if the cache has data to flush to the Storage Target, the data will be flushed before the Storage Target will be deleted.",
      arguments: z.object({
        "force": z.string().describe(
          "Boolean value requesting the force delete operation for a storage target. Force delete discards unwritten-data in the cache instead of flushing it to back-end storage.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cache-storage-target resources; each is stored as an item named from its ARM ID. Operations: listByCache.",
      arguments: z.object({
        listOperation: z.enum(["listByCache"]).default("listByCache")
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
    "dnsRefresh": {
      description: "Tells a storage target to refresh its DNS information.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["dnsRefresh"],
          "dnsRefresh",
          args,
          true,
        ),
    },
    "restoreDefaults": {
      description:
        "Tells a storage target to restore its settings to their default values.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restoreDefaults"],
          "restoreDefaults",
          args,
          true,
        ),
    },
    "flush": {
      description:
        "Tells the cache to write all dirty data to the Storage Target's backend storage. Client requests to this storage target's namespace will return errors until the flush operation completes.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["flush"], "flush", args, true),
    },
    "suspend": {
      description: "Suspends client access to a storage target.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["suspend"], "suspend", args, true),
    },
    "resume": {
      description:
        "Resumes client access to a previously suspended storage target.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resume"], "resume", args, true),
    },
    "invalidate": {
      description:
        "Invalidate all cached data for a storage target. Cached files are discarded and fetched from the back end on the next request.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["invalidate"],
          "invalidate",
          args,
          true,
        ),
    },
  },
};
