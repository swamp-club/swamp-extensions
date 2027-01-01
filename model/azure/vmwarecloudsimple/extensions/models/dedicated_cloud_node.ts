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

// Auto-generated extension model for @swamp/azure/vmwarecloudsimple/dedicated-cloud-node
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.VMwareCloudSimple/dedicatedCloudNodes.
 *
 * Returns dedicated cloud node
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VMwareCloudSimple/dedicatedCloudNodes/{dedicatedCloudNodeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-04-01",
    ],
    "headers": [
      {
        "arg": "Referer",
        "wire": "Referer",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VMwareCloudSimple/dedicatedCloudNodes/{dedicatedCloudNodeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-04-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VMwareCloudSimple/dedicatedCloudNodes/{dedicatedCloudNodeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VMwareCloudSimple/dedicatedCloudNodes/{dedicatedCloudNodeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-04-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VMwareCloudSimple/dedicatedCloudNodes",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-04-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.VMwareCloudSimple/dedicatedCloudNodes",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.VMwareCloudSimple",
    "resourceType": "dedicatedCloudNodes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VMwareCloudSimple/dedicatedCloudNodes/{dedicatedCloudNodeName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "dedicatedCloudNodeName": "name",
    },
    "knownApiVersions": [
      "2019-04-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SkuDescriptionInput = z.object({
  "id": z.string().describe("SKU's id"),
  "name": z.string().describe("SKU's name"),
});

const DedicatedCloudNodePropertiesInput = z.object({
  "availabilityZoneId": z.string().describe('Availability Zone id, e.g. "az1"'),
  "nodesCount": z.number().int().describe("count of nodes to create"),
  "placementGroupId": z.string().describe('Placement Group id, e.g. "n1"'),
  "purchaseId": z.string().describe("purchase id"),
  "skuDescription": SkuDescriptionInput.describe(
    "Dedicated Cloud Nodes SKU's description",
  ).nullish(),
});

const SkuInput = z.object({
  "capacity": z.string().describe("The capacity of the SKU").nullish(),
  "description": z.string().describe(
    "dedicatedCloudNode example: 8 x Ten-Core Intel® Xeon® Processor E5-2640 v4 2.40GHz 25MB Cache (90W); 12 x 64GB PC4-19200 2400MHz DDR4 ECC Registered DIMM, ...",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here",
  ).nullish(),
  "name": z.string().describe(
    "The name of the SKU for VMWare CloudSimple Node",
  ),
  "tier": z.string().describe("The tier of the SKU").nullish(),
});

const SkuDescriptionCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
});

const DedicatedCloudNodePropertiesCreate: z.ZodType = z.object({
  "availabilityZoneId": z.string().nullish(),
  "nodesCount": z.number().int().nullish(),
  "placementGroupId": z.string().nullish(),
  "purchaseId": z.string().nullish(),
  "skuDescription": SkuDescriptionCreate.nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "capacity": z.string().nullish(),
  "description": z.string().nullish(),
  "family": z.string().nullish(),
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const SkuDescription = z.looseObject({
  "id": z.string().describe("SKU's id").nullish(),
  "name": z.string().describe("SKU's name").nullish(),
});

const DedicatedCloudNodeProperties = z.looseObject({
  "availabilityZoneId": z.string().describe('Availability Zone id, e.g. "az1"')
    .nullish(),
  "availabilityZoneName": z.string().describe(
    'Availability Zone name, e.g. "Availability Zone 1"',
  ).nullish(),
  "cloudRackName": z.string().describe("VMWare Cloud Rack Name").nullish(),
  "created": z.string().describe("date time the resource was created")
    .nullish(),
  "nodesCount": z.number().int().describe("count of nodes to create").nullish(),
  "placementGroupId": z.string().describe('Placement Group id, e.g. "n1"')
    .nullish(),
  "placementGroupName": z.string().describe(
    'Placement Name, e.g. "Placement Group 1"',
  ).nullish(),
  "privateCloudId": z.string().describe("Private Cloud Id").nullish(),
  "privateCloudName": z.string().describe("Resource Pool Name").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning status of the resource",
  ).nullish(),
  "purchaseId": z.string().describe("purchase id").nullish(),
  "skuDescription": SkuDescription.describe(
    "Dedicated Cloud Nodes SKU's description",
  ).nullish(),
  "status": z.string().describe(
    "Node status, indicates is private cloud set up on this node or not",
  ).nullish(),
  "vmwareClusterName": z.string().describe("VMWare Cluster Name").nullish(),
});

const Sku = z.looseObject({
  "capacity": z.string().describe("The capacity of the SKU").nullish(),
  "description": z.string().describe(
    "dedicatedCloudNode example: 8 x Ten-Core Intel® Xeon® Processor E5-2640 v4 2.40GHz 25MB Cache (90W); 12 x 64GB PC4-19200 2400MHz DDR4 ECC Registered DIMM, ...",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here",
  ).nullish(),
  "name": z.string().describe("The name of the SKU for VMWare CloudSimple Node")
    .nullish(),
  "tier": z.string().describe("The tier of the SKU").nullish(),
});

const DedicatedCloudNode = z.looseObject({
  "id": z.string().describe(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/dedicatedCloudNodes/{dedicatedCloudNodeName}",
  ).nullish(),
  "location": z.string().describe("Azure region").nullish(),
  "name": z.string().describe("{dedicatedCloudNodeName}").nullish(),
  "properties": DedicatedCloudNodeProperties.describe(
    "Dedicated Cloud Nodes properties",
  ).nullish(),
  "sku": Sku.describe("Dedicated Cloud Nodes SKU").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dedicated Cloud Nodes tags",
  ).nullish(),
  "type": z.string().describe("{resourceProviderNamespace}/{resourceType}")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "properties": DedicatedCloudNodePropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "name": z.string().describe(
    "Name of the dedicated-cloud-node (path parameter dedicatedCloudNodeName).",
  ).optional(),
  "location": z.string().describe("Azure region Set at create; cannot change.")
    .nullish(),
  "properties": DedicatedCloudNodePropertiesInput.describe(
    "Dedicated Cloud Nodes properties",
  ).nullish(),
  "sku": SkuInput.describe("Dedicated Cloud Nodes SKU").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dedicated Cloud Nodes tags",
  ).nullish(),
});

/** Swamp extension model for Microsoft.VMwareCloudSimple/dedicatedCloudNodes. Registered at `@swamp/azure/vmwarecloudsimple/dedicated-cloud-node`. */
export const model = {
  type: "@swamp/azure/vmwarecloudsimple/dedicated-cloud-node",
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
        "Microsoft.VMwareCloudSimple/dedicatedCloudNodes as last read from Azure",
      schema: DedicatedCloudNode,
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
        "A dedicated-cloud-node found by list, named from its ARM ID",
      schema: DedicatedCloudNode,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the dedicated-cloud-node, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "Referer": z.string().describe("referer url"),
      }),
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
      description: "Returns dedicated cloud node",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the dedicated-cloud-node is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patches dedicated node properties",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete dedicated cloud node",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List dedicated-cloud-node resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the list operation",
        ).optional(),
        "$top": z.number().int().describe(
          "The maximum number of record sets to return",
        ).optional(),
        "$skipToken": z.string().describe(
          "to be used by nextLink implementation",
        ).optional(),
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
