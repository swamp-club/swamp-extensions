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

// Auto-generated extension model for @swamp/azure/netapp/external-cluster-external-svm-external-cache
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetApp/externalClusters/externalSvms/externalCaches.
 *
 * External Cache resource, representing a cache volume on an external ONTAP system
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/externalClusters/{externalClusterName}/externalSvms/{externalSvmName}/externalCaches/{externalCacheResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/externalClusters/{externalClusterName}/externalSvms/{externalSvmName}/externalCaches",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetApp",
    "resourceType": "externalClusters/externalSvms/externalCaches",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/externalClusters/{externalClusterName}/externalSvms/{externalSvmName}/externalCaches/{externalCacheResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "externalClusterName": "externalClusterName",
      "externalSvmName": "externalSvmName",
      "externalCacheResourceName": "name",
    },
    "knownApiVersions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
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

const ExternalCacheProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Creating"),
    z.literal("Patching"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Moving"),
  ]).describe("Azure lifecycle management").nullish(),
  "externalCacheName": z.string().describe(
    "Name of the cache volume on the external ONTAP system",
  ).nullish(),
  "originVolumeResourceId": z.string().describe(
    "Origin volume resource ID, the ANF volume that acts as the origin for this cache",
  ).nullish(),
  "originVolumeName": z.string().describe(
    "Name of the origin volume associated with this cache",
  ).nullish(),
  "originSvmName": z.string().describe(
    "Name of the origin SVM (Storage Virtual Machine) associated with this cache",
  ).nullish(),
  "sizeInBytes": z.number().int().describe("Size of the cache in bytes")
    .nullish(),
  "state": z.string().describe("State of the remote cache volume").nullish(),
  "createCommand": z.string().describe(
    "The ONTAP CLI command to create this cache",
  ).nullish(),
  "connectionStatus": z.string().describe(
    "Connection status of the external cache",
  ).nullish(),
});

const ExternalCache = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The externalCacheName with unique identifier added and leading underscores (if any) removed.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ExternalCacheProperties.describe(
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
  "externalClusterName": z.string().describe(
    "Path parameter externalClusterName.",
  ).optional(),
  "externalSvmName": z.string().describe("Path parameter externalSvmName.")
    .optional(),
  "name": z.string().describe(
    "Name of the external-cluster-external-svm-external-cache (path parameter externalCacheResourceName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.NetApp/externalClusters/externalSvms/externalCaches. Registered at `@swamp/azure/netapp/external-cluster-external-svm-external-cache`. */
export const model = {
  type: "@swamp/azure/netapp/external-cluster-external-svm-external-cache",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, externalClusterName, externalSvmName, name",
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
        "Microsoft.NetApp/externalClusters/externalSvms/externalCaches as last read from Azure",
      schema: ExternalCache,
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
        "A external-cluster-external-svm-external-cache found by list, named from its ARM ID",
      schema: ExternalCache,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get the External Cache",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the external-cluster-external-svm-external-cache is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List external-cluster-external-svm-external-cache resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
      arguments: z.object({
        listOperation: z.enum(["listByParent"]).default("listByParent")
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
