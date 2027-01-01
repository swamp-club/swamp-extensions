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

// Auto-generated extension model for @swamp/azure/purestorage-block/storage-pool-avs-vm
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for PureStorage.Block/storagePools/avsVms.
 *
 * AVS VM resource type, representing all the volumes associated to an AVS VM as defined by VMware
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/avsVms/{avsVmId}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/avsVms/{avsVmId}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/avsVms/{avsVmId}",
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
  "list:listByStoragePool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/avsVms",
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
    "resourceType": "storagePools/avsVms",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/avsVms/{avsVmId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "storagePoolName": "storagePoolName",
      "avsVmId": "name",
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
  "softDeletion": SoftDeletionInput.describe("AVS VM's soft-deletion state")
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

const SoftDeletion = z.looseObject({
  "destroyed": z.boolean().describe(
    "If false, the resource is active; if true, the resource has been destroyed; resources can be soft-deleted by setting destroyed to true, and recovered by setting it to false",
  ).nullish(),
  "eradicationTimestamp": z.string().describe(
    "Date at which the resource will be eradicated and impossible to recover, as an RFC 3339 timestamp; invalid if destroyed is false;",
  ).nullish(),
});

const AvsVmDetails = z.looseObject({
  "vmId": z.string().describe("ID of the AVS VM using this set of volumes")
    .nullish(),
  "vmName": z.string().describe(
    "Name of the VMware VM using this set of volumes",
  ).nullish(),
  "vmType": z.string().describe(
    "Type of the VMware VM using this set of volumes",
  ).nullish(),
  "avsVmInternalId": z.string().describe(
    "Pure Storage's internal ID for this AVS VM",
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

const AvsVmProperties = z.looseObject({
  "storagePoolInternalId": z.string().describe(
    "Pure Storage's internal ID for the storage pool",
  ).nullish(),
  "storagePoolResourceId": z.string().describe(
    "Azure resource ID of the storage pool",
  ).nullish(),
  "displayName": z.string().describe("Human-readable name of the AVS VM")
    .nullish(),
  "createdTimestamp": z.string().describe(
    "Date at which the AVS VM was created, as an RFC 3339 timestamp",
  ).nullish(),
  "softDeletion": SoftDeletion.describe("AVS VM's soft-deletion state")
    .nullish(),
  "volumeContainerType": z.string().describe(
    "Specify which control plane handles the lifecycle of the volume container",
  ).nullish(),
  "avs": AvsVmDetails.describe("AVS VM details").nullish(),
  "space": Space.describe("Contains properties related to used Flash space")
    .nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const AvsVm = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("ID of the AVS VM").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AvsVmProperties.describe(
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
  "name": z.string().describe(
    "Name of the storage-pool-avs-vm (path parameter avsVmId).",
  ).optional(),
  "properties": ResourceUpdateModelPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for PureStorage.Block/storagePools/avsVms. Registered at `@swamp/azure/purestorage-block/storage-pool-avs-vm`. */
export const model = {
  type: "@swamp/azure/purestorage-block/storage-pool-avs-vm",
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
        "PureStorage.Block/storagePools/avsVms as last read from Azure",
      schema: AvsVm,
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
      description: "A storage-pool-avs-vm found by list, named from its ARM ID",
      schema: AvsVm,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get an AVS VM",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-pool-avs-vm is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an AVS VM",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an AVS VM",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-pool-avs-vm resources; each is stored as an item named from its ARM ID. Operations: listByStoragePool.",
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
