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

// Auto-generated extension model for @swamp/azure/scvmm/cloud
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ScVmm/clouds.
 *
 * The Clouds resource definition.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/clouds/{cloudResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/clouds/{cloudResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/clouds/{cloudResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/clouds/{cloudResourceName}",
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
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/clouds",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path": "/subscriptions/{subscriptionId}/providers/Microsoft.ScVmm/clouds",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ScVmm",
    "resourceType": "clouds",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/clouds/{cloudResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cloudResourceName": "name",
    },
    "knownApiVersions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-10-07",
        null,
      ],
      [
        "tags",
        "2023-10-07",
        null,
      ],
      [
        "location",
        "2023-10-07",
        null,
      ],
      [
        "properties",
        "2023-10-07",
        null,
      ],
      [
        "properties.inventoryItemId",
        "2023-10-07",
        null,
      ],
      [
        "properties.uuid",
        "2023-10-07",
        null,
      ],
      [
        "properties.vmmServerId",
        "2023-10-07",
        null,
      ],
      [
        "extendedLocation",
        "2023-10-07",
        null,
      ],
      [
        "extendedLocation.type",
        "2023-10-07",
        null,
      ],
      [
        "extendedLocation.name",
        "2023-10-07",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CloudPropertiesInput = z.object({
  "inventoryItemId": z.string().describe(
    "Gets or sets the inventory Item ID for the resource.",
  ).nullish(),
  "uuid": z.string().describe("Unique ID of the cloud.").nullish(),
  "vmmServerId": z.string().describe(
    "ARM Id of the vmmServer resource in which this resource resides.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "type": z.string().describe("The extended location type.").nullish(),
  "name": z.string().describe("The extended location name.").nullish(),
});

const CloudPropertiesCreate: z.ZodType = z.object({
  "inventoryItemId": z.string().nullish(),
  "uuid": z.string().nullish(),
  "vmmServerId": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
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

const CloudCapacity = z.looseObject({
  "cpuCount": z.number().int().describe(
    "CPUCount specifies the maximum number of CPUs that can be allocated in the cloud.",
  ).nullish(),
  "memoryMB": z.number().int().describe(
    "MemoryMB specifies a memory usage limit in megabytes.",
  ).nullish(),
  "vmCount": z.number().int().describe(
    "VMCount gives the max number of VMs that can be deployed in the cloud.",
  ).nullish(),
  "storageGB": z.number().int().describe(
    "StorageGB gives the storage in GB present in the cloud.",
  ).nullish(),
});

const StorageQosPolicy = z.looseObject({
  "name": z.string().describe("The name of the policy.").nullish(),
  "id": z.string().describe("The ID of the QoS policy.").nullish(),
  "iopsMaximum": z.number().int().describe(
    "The maximum IO operations per second.",
  ).nullish(),
  "iopsMinimum": z.number().int().describe(
    "The minimum IO operations per second.",
  ).nullish(),
  "bandwidthLimit": z.number().int().describe(
    "The Bandwidth Limit for internet traffic.",
  ).nullish(),
  "policyId": z.string().describe("The underlying policy.").nullish(),
});

const CloudProperties = z.looseObject({
  "inventoryItemId": z.string().describe(
    "Gets or sets the inventory Item ID for the resource.",
  ).nullish(),
  "uuid": z.string().describe("Unique ID of the cloud.").nullish(),
  "vmmServerId": z.string().describe(
    "ARM Id of the vmmServer resource in which this resource resides.",
  ).nullish(),
  "cloudName": z.string().describe("Name of the cloud in VmmServer.").nullish(),
  "cloudCapacity": CloudCapacity.describe("Capacity of the cloud.").nullish(),
  "storageQosPolicies": z.array(StorageQosPolicy).describe(
    "List of QoS policies available for the cloud.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.literal("Created"),
  ]).describe("Provisioning state of the resource.").nullish(),
});

const ExtendedLocation = z.looseObject({
  "type": z.string().describe("The extended location type.").nullish(),
  "name": z.string().describe("The extended location name.").nullish(),
});

const Cloud = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Cloud.").nullish(),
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
  "properties": CloudProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe("The extended location.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CloudPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "extendedLocation"];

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
    "Name of the cloud (path parameter cloudResourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": CloudPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe("The extended location.")
    .nullish(),
});

/** Swamp extension model for Microsoft.ScVmm/clouds. Registered at `@swamp/azure/scvmm/cloud`. */
export const model = {
  type: "@swamp/azure/scvmm/cloud",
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
      description: "Microsoft.ScVmm/clouds as last read from Azure",
      schema: Cloud,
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
      description: "A cloud found by list, named from its ARM ID",
      schema: Cloud,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cloud, or converge it to the definition (PUT is idempotent).",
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
      description: "Implements Cloud GET method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the Clouds resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deregisters the ScVmm fabric cloud from Azure.",
      arguments: z.object({
        "force": z.string().describe(
          "Forces the resource to be deleted. Known values: true, false.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
