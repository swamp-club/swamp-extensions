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

// Auto-generated extension model for @swamp/azure/discovery/supercomputer-node-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Discovery/supercomputers/nodePools.
 *
 * Get a NodePool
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Discovery/supercomputers/{supercomputerName}/nodePools/{nodePoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Discovery/supercomputers/{supercomputerName}/nodePools/{nodePoolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Discovery/supercomputers/{supercomputerName}/nodePools/{nodePoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Discovery/supercomputers/{supercomputerName}/nodePools/{nodePoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
  },
  "list:listBySupercomputer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Discovery/supercomputers/{supercomputerName}/nodePools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Discovery",
    "resourceType": "supercomputers/nodePools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Discovery/supercomputers/{supercomputerName}/nodePools/{nodePoolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "supercomputerName": "supercomputerName",
      "nodePoolName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
    "fieldVersions": [
      [
        "tags",
        "2026-06-01",
        null,
      ],
      [
        "location",
        "2026-06-01",
        null,
      ],
      [
        "properties",
        "2026-06-01",
        null,
      ],
      [
        "properties.subnetId",
        "2026-06-01",
        null,
      ],
      [
        "properties.vmSize",
        "2026-06-01",
        null,
      ],
      [
        "properties.maxNodeCount",
        "2026-06-01",
        null,
      ],
      [
        "properties.minNodeCount",
        "2026-06-01",
        null,
      ],
      [
        "properties.scaleSetPriority",
        "2026-06-01",
        null,
      ],
      [
        "properties.osDiskSizeGb",
        "2026-06-01",
        null,
      ],
      [
        "properties.imageCacheLowerThreshold",
        "2026-06-01",
        null,
      ],
      [
        "properties.imageCacheUpperThreshold",
        "2026-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NodePoolPropertiesInput = z.object({
  "subnetId": z.string().describe(
    "The node pool subnet. Set at create; cannot change.",
  ),
  "vmSize": z.string().describe(
    "The size of the underlying Azure VM. Known values: Standard_NC24ads_A100_v4, Standard_NC48ads_A100_v4, Standard_NC96ads_A100_v4, Standard_NC4as_T4_v3, Standard_NC8as_T4_v3, Standard_NC16as_T4_v3, Standard_NC64as_T4_v3, Standard_NV6ads_A10_v5, Standard_NV12ads_A10_v5, Standard_NV24ads_A10_v5, Standard_NV36ads_A10_v5, Standard_NV36adms_A10_v5, Standard_NV72ads_A10_v5, Standard_ND40rs_v2. Set at create; cannot change.",
  ),
  "maxNodeCount": z.number().int().describe("The maximum number of nodes."),
  "minNodeCount": z.number().int().describe("The minimum number of nodes.")
    .nullish(),
  "scaleSetPriority": z.string().describe(
    "The Virtual Machine Scale Set priority. If not specified, the default is 'Regular'. Known values: Regular, Spot. Set at create; cannot change.",
  ).nullish(),
  "osDiskSizeGb": z.number().int().describe(
    "The size of the OS disk in GB. If not specified, the default is 120 GB. Set at create; cannot change.",
  ).nullish(),
  "imageCacheLowerThreshold": z.number().int().describe(
    "The percent of disk usage before which image garbage collection is never run. This cannot be set higher than imageCacheUpperThreshold. The default is 40% Set at create; cannot change.",
  ).nullish(),
  "imageCacheUpperThreshold": z.number().int().describe(
    "The percent of disk usage after which image garbage collection is guaranteed to run. The default is 60% Set at create; cannot change.",
  ).nullish(),
});

const NodePoolPropertiesCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "vmSize": z.string().nullish(),
  "maxNodeCount": z.number().int().nullish(),
  "minNodeCount": z.number().int().nullish(),
  "scaleSetPriority": z.string().nullish(),
  "osDiskSizeGb": z.number().int().nullish(),
  "imageCacheLowerThreshold": z.number().int().nullish(),
  "imageCacheUpperThreshold": z.number().int().nullish(),
});

const NodePoolPropertiesUpdateUpdate: z.ZodType = z.object({
  "maxNodeCount": z.number().int().nullish(),
  "minNodeCount": z.number().int().nullish(),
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

const NodePoolProperties = z.looseObject({
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "subnetId": z.string().describe("The node pool subnet.").nullish(),
  "vmSize": z.string().describe("The size of the underlying Azure VM.")
    .nullish(),
  "maxNodeCount": z.number().int().describe("The maximum number of nodes.")
    .nullish(),
  "minNodeCount": z.number().int().describe("The minimum number of nodes.")
    .nullish(),
  "scaleSetPriority": z.string().describe(
    "The Virtual Machine Scale Set priority. If not specified, the default is 'Regular'.",
  ).nullish(),
  "osDiskSizeGb": z.number().int().describe(
    "The size of the OS disk in GB. If not specified, the default is 120 GB.",
  ).nullish(),
  "imageCacheLowerThreshold": z.number().int().describe(
    "The percent of disk usage before which image garbage collection is never run. This cannot be set higher than imageCacheUpperThreshold. The default is 40%",
  ).nullish(),
  "imageCacheUpperThreshold": z.number().int().describe(
    "The percent of disk usage after which image garbage collection is guaranteed to run. The default is 60%",
  ).nullish(),
});

const NodePool = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "properties": NodePoolProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NodePoolPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": NodePoolPropertiesUpdateUpdate.nullish(),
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
  "supercomputerName": z.string().describe("Path parameter supercomputerName.")
    .optional(),
  "name": z.string().describe(
    "Name of the supercomputer-node-pool (path parameter nodePoolName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "subnetId": z.string().describe(
      "The node pool subnet. Set at create; cannot change.",
    ).nullish(),
    "vmSize": z.string().describe(
      "The size of the underlying Azure VM. Known values: Standard_NC24ads_A100_v4, Standard_NC48ads_A100_v4, Standard_NC96ads_A100_v4, Standard_NC4as_T4_v3, Standard_NC8as_T4_v3, Standard_NC16as_T4_v3, Standard_NC64as_T4_v3, Standard_NV6ads_A10_v5, Standard_NV12ads_A10_v5, Standard_NV24ads_A10_v5, Standard_NV36ads_A10_v5, Standard_NV36adms_A10_v5, Standard_NV72ads_A10_v5, Standard_ND40rs_v2. Set at create; cannot change.",
    ).nullish(),
    "maxNodeCount": z.number().int().describe("The maximum number of nodes.")
      .nullish(),
    "minNodeCount": z.number().int().describe("The minimum number of nodes.")
      .nullish(),
    "scaleSetPriority": z.string().describe(
      "The Virtual Machine Scale Set priority. If not specified, the default is 'Regular'. Known values: Regular, Spot. Set at create; cannot change.",
    ).nullish(),
    "osDiskSizeGb": z.number().int().describe(
      "The size of the OS disk in GB. If not specified, the default is 120 GB. Set at create; cannot change.",
    ).nullish(),
    "imageCacheLowerThreshold": z.number().int().describe(
      "The percent of disk usage before which image garbage collection is never run. This cannot be set higher than imageCacheUpperThreshold. The default is 40% Set at create; cannot change.",
    ).nullish(),
    "imageCacheUpperThreshold": z.number().int().describe(
      "The percent of disk usage after which image garbage collection is guaranteed to run. The default is 60% Set at create; cannot change.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.Discovery/supercomputers/nodePools. Registered at `@swamp/azure/discovery/supercomputer-node-pool`. */
export const model = {
  type: "@swamp/azure/discovery/supercomputer-node-pool",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Discovery/supercomputers/nodePools as last read from Azure",
      schema: NodePool,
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
        "A supercomputer-node-pool found by list, named from its ARM ID",
      schema: NodePool,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the supercomputer-node-pool, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a NodePool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the supercomputer-node-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a NodePool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a NodePool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List supercomputer-node-pool resources; each is stored as an item named from its ARM ID. Operations: listBySupercomputer.",
      arguments: z.object({
        listOperation: z.enum(["listBySupercomputer"]).default(
          "listBySupercomputer",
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
