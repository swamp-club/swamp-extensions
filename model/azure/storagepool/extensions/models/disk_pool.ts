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

// Auto-generated extension model for @swamp/azure/storagepool/disk-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StoragePool/diskPools.
 *
 * Get a Disk pool.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StoragePool/diskPools/{diskPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2021-04-01-preview",
      "2020-03-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StoragePool/diskPools/{diskPoolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2021-04-01-preview",
      "2020-03-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StoragePool/diskPools/{diskPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2021-04-01-preview",
      "2020-03-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StoragePool/diskPools/{diskPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-08-01",
      "2021-04-01-preview",
      "2020-03-15-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StoragePool/diskPools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2021-04-01-preview",
      "2020-03-15-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StoragePool/diskPools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2021-04-01-preview",
      "2020-03-15-preview",
    ],
  },
  "deallocate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StoragePool/diskPools/{diskPoolName}/deallocate",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-08-01",
      "2021-04-01-preview",
    ],
  },
  "listOutboundNetworkDependenciesEndpoints": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StoragePool/diskPools/{diskPoolName}/outboundNetworkDependenciesEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2021-04-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StoragePool/diskPools/{diskPoolName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-08-01",
      "2021-04-01-preview",
    ],
  },
  "upgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StoragePool/diskPools/{diskPoolName}/upgrade",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StoragePool",
    "resourceType": "diskPools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StoragePool/diskPools/{diskPoolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "diskPoolName": "name",
    },
    "knownApiVersions": [
      "2021-08-01",
      "2021-04-01-preview",
      "2020-03-15-preview",
    ],
    "fieldVersions": [
      [
        "sku",
        "2021-08-01",
        null,
      ],
      [
        "sku.name",
        "2021-08-01",
        null,
      ],
      [
        "sku.tier",
        "2021-08-01",
        null,
      ],
      [
        "properties",
        "2021-08-01",
        null,
      ],
      [
        "properties.availabilityZones",
        "2021-08-01",
        null,
      ],
      [
        "properties.disks",
        "2021-08-01",
        null,
      ],
      [
        "properties.disks[].id",
        "2021-08-01",
        null,
      ],
      [
        "properties.subnetId",
        "2021-08-01",
        null,
      ],
      [
        "properties.additionalCapabilities",
        "2021-08-01",
        null,
      ],
      [
        "tags",
        "2021-08-01",
        null,
      ],
      [
        "location",
        "2021-08-01",
        null,
      ],
      [
        "managedBy",
        "2021-08-01",
        null,
      ],
      [
        "managedByExtended",
        "2021-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SkuInput = z.object({
  "name": z.string().describe("Sku name"),
  "tier": z.string().describe("Sku tier").nullish(),
});

const DiskInput = z.object({
  "id": z.string().describe("Unique Azure Resource ID of the Managed Disk."),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const DiskCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const DiskPoolCreatePropertiesCreate: z.ZodType = z.object({
  "availabilityZones": z.array(z.string()).nullish(),
  "disks": z.array(DiskCreate).nullish(),
  "subnetId": z.string().nullish(),
  "additionalCapabilities": z.array(z.string()).nullish(),
});

const DiskUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const DiskPoolUpdatePropertiesUpdate: z.ZodType = z.object({
  "disks": z.array(DiskUpdate).nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("Sku name").nullish(),
  "tier": z.string().describe("Sku tier").nullish(),
});

const Disk = z.looseObject({
  "id": z.string().describe("Unique Azure Resource ID of the Managed Disk.")
    .nullish(),
});

const DiskPoolProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "State of the operation on the resource.",
  ).nullish(),
  "availabilityZones": z.array(z.string()).describe(
    'Logical zone for Disk Pool resource; example: ["1"].',
  ).nullish(),
  "status": z.string().describe("Operational status of the Disk Pool.")
    .nullish(),
  "disks": z.array(Disk).describe(
    "List of Azure Managed Disks to attach to a Disk Pool.",
  ).nullish(),
  "subnetId": z.string().describe(
    "Azure Resource ID of a Subnet for the Disk Pool.",
  ).nullish(),
  "additionalCapabilities": z.array(z.string()).describe(
    "List of additional capabilities for Disk Pool.",
  ).nullish(),
});

const SystemMetadata = z.looseObject({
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
    "The type of identity that last modified the resource.",
  ).nullish(),
});

const DiskPool = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource Id for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    "The type of the resource. Ex- Microsoft.Compute/virtualMachines or Microsoft.Storage/storageAccounts.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives.")
    .nullish(),
  "sku": Sku.describe("Determines the SKU of the Disk pool").nullish(),
  "properties": DiskPoolProperties.describe("Properties of Disk Pool.")
    .nullish(),
  "managedBy": z.string().describe(
    "Azure resource id. Indicates if this resource is managed by another Azure resource.",
  ).nullish(),
  "managedByExtended": z.array(z.string()).describe(
    "List of Azure resource ids that manage this resource.",
  ).nullish(),
  "systemData": SystemMetadata.describe("Resource metadata required by ARM RPC")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "sku": SkuCreate.nullish(),
  "properties": DiskPoolCreatePropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "managedBy": z.string().nullish(),
  "managedByExtended": z.array(z.string()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "managedBy": z.string().nullish(),
  "managedByExtended": z.array(z.string()).nullish(),
  "properties": DiskPoolUpdatePropertiesUpdate.nullish(),
  "sku": SkuUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["sku", "properties", "location"];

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
    "Name of the disk-pool (path parameter diskPoolName).",
  ).optional(),
  "sku": SkuInput.describe("Determines the SKU of the Disk Pool").nullish(),
  "properties": z.object({
    "availabilityZones": z.array(z.string()).describe(
      'Logical zone for Disk Pool resource; example: ["1"].',
    ).nullish(),
    "disks": z.array(DiskInput).describe(
      "List of Azure Managed Disks to attach to a Disk Pool.",
    ).nullish(),
    "subnetId": z.string().describe(
      "Azure Resource ID of a Subnet for the Disk Pool. Set at create; cannot change.",
    ).nullish(),
    "additionalCapabilities": z.array(z.string()).describe(
      "List of additional capabilities for a Disk Pool.",
    ).nullish(),
  }).describe("Properties for Disk Pool create request.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives. Set at create; cannot change.",
  ).nullish(),
  "managedBy": z.string().describe(
    "Azure resource id. Indicates if this resource is managed by another Azure resource.",
  ).nullish(),
  "managedByExtended": z.array(z.string()).describe(
    "List of Azure resource ids that manage this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.StoragePool/diskPools. Registered at `@swamp/azure/storagepool/disk-pool`. */
export const model = {
  type: "@swamp/azure/storagepool/disk-pool",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, sku, properties, tags, location, managedBy, managedByExtended",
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
      description: "Microsoft.StoragePool/diskPools as last read from Azure",
      schema: DiskPool,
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
      description: "A disk-pool found by list, named from its ARM ID",
      schema: DiskPool,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the disk-pool, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Disk pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the disk-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Disk pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete a Disk pool; attached disks are not affected. This delete operation can take 10 minutes to complete. This is expected service behavior.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List disk-pool resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "deallocate": {
      description:
        "Shuts down the Disk Pool and releases the compute resources. You are not billed for the compute resources that this Disk Pool uses. This operation can take 10 minutes to complete. This is expected service behavior.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deallocate"],
          "deallocate",
          args,
          true,
        ),
    },
    "listOutboundNetworkDependenciesEndpoints": {
      description:
        "Gets the network endpoints of all outbound dependencies of a Disk Pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listOutboundNetworkDependenciesEndpoints"],
          "listOutboundNetworkDependenciesEndpoints",
          args,
          false,
        ),
    },
    "start": {
      description:
        "The operation to start a Disk Pool. This start operation can take 10 minutes to complete. This is expected service behavior.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "upgrade": {
      description:
        "Upgrade replaces the underlying virtual machine hosts one at a time. This operation can take 10-15 minutes to complete. This is expected service behavior.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["upgrade"], "upgrade", args, true),
    },
  },
};
