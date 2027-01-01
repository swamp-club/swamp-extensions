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

// Auto-generated extension model for @swamp/azure/synapse/workspace-big-data-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Synapse/workspaces/bigDataPools.
 *
 * Get a Big Data pool.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/bigDataPools/{bigDataPoolName}",
    "lro": true,
    "query": [
      {
        "arg": "force",
        "wire": "force",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/bigDataPools/{bigDataPoolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/bigDataPools/{bigDataPoolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/bigDataPools/{bigDataPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/bigDataPools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Synapse",
    "resourceType": "workspaces/bigDataPools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/bigDataPools/{bigDataPoolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "bigDataPoolName": "name",
    },
    "knownApiVersions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
    "fieldVersions": [
      [
        "tags",
        "2020-12-01",
        null,
      ],
      [
        "location",
        "2020-12-01",
        null,
      ],
      [
        "properties",
        "2020-12-01",
        null,
      ],
      [
        "properties.provisioningState",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoScale",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoScale.minNodeCount",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoScale.enabled",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoScale.maxNodeCount",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoPause",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoPause.delayInMinutes",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoPause.enabled",
        "2020-12-01",
        null,
      ],
      [
        "properties.isComputeIsolationEnabled",
        "2020-12-01",
        null,
      ],
      [
        "properties.isAutotuneEnabled",
        "2021-06-01",
        null,
      ],
      [
        "properties.sessionLevelPackagesEnabled",
        "2020-12-01",
        null,
      ],
      [
        "properties.cacheSize",
        "2020-12-01",
        null,
      ],
      [
        "properties.dynamicExecutorAllocation",
        "2020-12-01",
        null,
      ],
      [
        "properties.dynamicExecutorAllocation.enabled",
        "2020-12-01",
        null,
      ],
      [
        "properties.dynamicExecutorAllocation.minExecutors",
        "2021-06-01",
        null,
      ],
      [
        "properties.dynamicExecutorAllocation.maxExecutors",
        "2021-06-01",
        null,
      ],
      [
        "properties.sparkEventsFolder",
        "2020-12-01",
        null,
      ],
      [
        "properties.nodeCount",
        "2020-12-01",
        null,
      ],
      [
        "properties.libraryRequirements",
        "2020-12-01",
        null,
      ],
      [
        "properties.libraryRequirements.content",
        "2020-12-01",
        null,
      ],
      [
        "properties.libraryRequirements.filename",
        "2020-12-01",
        null,
      ],
      [
        "properties.customLibraries",
        "2020-12-01",
        null,
      ],
      [
        "properties.customLibraries[].name",
        "2020-12-01",
        null,
      ],
      [
        "properties.customLibraries[].path",
        "2020-12-01",
        null,
      ],
      [
        "properties.customLibraries[].containerName",
        "2020-12-01",
        null,
      ],
      [
        "properties.customLibraries[].type",
        "2020-12-01",
        null,
      ],
      [
        "properties.sparkConfigProperties",
        "2020-12-01",
        null,
      ],
      [
        "properties.sparkConfigProperties.content",
        "2020-12-01",
        null,
      ],
      [
        "properties.sparkConfigProperties.filename",
        "2020-12-01",
        null,
      ],
      [
        "properties.sparkConfigProperties.configurationType",
        "2021-06-01",
        null,
      ],
      [
        "properties.sparkVersion",
        "2020-12-01",
        null,
      ],
      [
        "properties.defaultSparkLogFolder",
        "2020-12-01",
        null,
      ],
      [
        "properties.nodeSize",
        "2020-12-01",
        null,
      ],
      [
        "properties.nodeSizeFamily",
        "2020-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AutoScalePropertiesInput = z.object({
  "minNodeCount": z.number().int().describe(
    "The minimum number of nodes the Big Data pool can support. Set at create; cannot change.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Whether automatic scaling is enabled for the Big Data pool.",
  ).nullish(),
  "maxNodeCount": z.number().int().describe(
    "The maximum number of nodes the Big Data pool can support. Set at create; cannot change.",
  ).nullish(),
});

const AutoPausePropertiesInput = z.object({
  "delayInMinutes": z.number().int().describe(
    "Number of minutes of idle time before the Big Data pool is automatically paused.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Whether auto-pausing is enabled for the Big Data pool.",
  ).nullish(),
});

const DynamicExecutorAllocationInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether Dynamic Executor Allocation is enabled or not.",
  ).nullish(),
  "minExecutors": z.number().int().describe(
    "The minimum number of executors alloted",
  ).nullish(),
  "maxExecutors": z.number().int().describe(
    "The maximum number of executors alloted",
  ).nullish(),
});

const LibraryRequirementsInput = z.object({
  "content": z.string().describe("The library requirements.").nullish(),
  "filename": z.string().describe(
    "The filename of the library requirements file.",
  ).nullish(),
});

const LibraryInfoInput = z.object({
  "name": z.string().describe("Name of the library.").nullish(),
  "path": z.string().describe("Storage blob path of library.").nullish(),
  "containerName": z.string().describe("Storage blob container name.")
    .nullish(),
  "type": z.string().describe("Type of the library.").nullish(),
});

const SparkConfigPropertiesInput = z.object({
  "content": z.string().describe("The spark config properties.").nullish(),
  "filename": z.string().describe(
    "The filename of the spark config properties file.",
  ).nullish(),
  "configurationType": z.string().describe(
    "The type of the spark config properties file. Known values: File, Artifact. Set at create; cannot change.",
  ).nullish(),
});

const BigDataPoolResourcePropertiesInput = z.object({
  "provisioningState": z.string().describe("The state of the Big Data pool.")
    .nullish(),
  "autoScale": AutoScalePropertiesInput.describe("Auto-scaling properties")
    .nullish(),
  "autoPause": AutoPausePropertiesInput.describe("Auto-pausing properties")
    .nullish(),
  "isComputeIsolationEnabled": z.boolean().describe(
    "Whether compute isolation is required or not.",
  ).nullish(),
  "isAutotuneEnabled": z.boolean().describe(
    "Whether autotune is required or not. Set at create; cannot change.",
  ).nullish(),
  "sessionLevelPackagesEnabled": z.boolean().describe(
    "Whether session level packages enabled.",
  ).nullish(),
  "cacheSize": z.number().int().describe("The cache size").nullish(),
  "dynamicExecutorAllocation": DynamicExecutorAllocationInput.describe(
    "Dynamic Executor Allocation",
  ).nullish(),
  "sparkEventsFolder": z.string().describe("The Spark events folder").nullish(),
  "nodeCount": z.number().int().describe(
    "The number of nodes in the Big Data pool. Set at create; cannot change.",
  ).nullish(),
  "libraryRequirements": LibraryRequirementsInput.describe(
    "Library version requirements",
  ).nullish(),
  "customLibraries": z.array(LibraryInfoInput).describe(
    "List of custom libraries/packages associated with the spark pool.",
  ).nullish(),
  "sparkConfigProperties": SparkConfigPropertiesInput.describe(
    "Spark configuration file to specify additional properties",
  ).nullish(),
  "sparkVersion": z.string().describe("The Apache Spark version.").nullish(),
  "defaultSparkLogFolder": z.string().describe(
    "The default folder where Spark logs will be written.",
  ).nullish(),
  "nodeSize": z.string().describe(
    "The level of compute power that each node in the Big Data pool has. Known values: None, Small, Medium, Large, XLarge, XXLarge, XXXLarge.",
  ).nullish(),
  "nodeSizeFamily": z.string().describe(
    "The kind of nodes that the Big Data pool provides. Known values: None, MemoryOptimized, HardwareAcceleratedFPGA, HardwareAcceleratedGPU.",
  ).nullish(),
});

const AutoScalePropertiesCreate: z.ZodType = z.object({
  "minNodeCount": z.number().int().nullish(),
  "enabled": z.boolean().nullish(),
  "maxNodeCount": z.number().int().nullish(),
});

const AutoPausePropertiesCreate: z.ZodType = z.object({
  "delayInMinutes": z.number().int().nullish(),
  "enabled": z.boolean().nullish(),
});

const DynamicExecutorAllocationCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "minExecutors": z.number().int().nullish(),
  "maxExecutors": z.number().int().nullish(),
});

const LibraryRequirementsCreate: z.ZodType = z.object({
  "content": z.string().nullish(),
  "filename": z.string().nullish(),
});

const LibraryInfoCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "path": z.string().nullish(),
  "containerName": z.string().nullish(),
  "type": z.string().nullish(),
});

const SparkConfigPropertiesCreate: z.ZodType = z.object({
  "content": z.string().nullish(),
  "filename": z.string().nullish(),
  "configurationType": z.string().nullish(),
});

const BigDataPoolResourcePropertiesCreate: z.ZodType = z.object({
  "provisioningState": z.string().nullish(),
  "autoScale": AutoScalePropertiesCreate.nullish(),
  "autoPause": AutoPausePropertiesCreate.nullish(),
  "isComputeIsolationEnabled": z.boolean().nullish(),
  "isAutotuneEnabled": z.boolean().nullish(),
  "sessionLevelPackagesEnabled": z.boolean().nullish(),
  "cacheSize": z.number().int().nullish(),
  "dynamicExecutorAllocation": DynamicExecutorAllocationCreate.nullish(),
  "sparkEventsFolder": z.string().nullish(),
  "nodeCount": z.number().int().nullish(),
  "libraryRequirements": LibraryRequirementsCreate.nullish(),
  "customLibraries": z.array(LibraryInfoCreate).nullish(),
  "sparkConfigProperties": SparkConfigPropertiesCreate.nullish(),
  "sparkVersion": z.string().nullish(),
  "defaultSparkLogFolder": z.string().nullish(),
  "nodeSize": z.string().nullish(),
  "nodeSizeFamily": z.string().nullish(),
});

const AutoScaleProperties = z.looseObject({
  "minNodeCount": z.number().int().describe(
    "The minimum number of nodes the Big Data pool can support.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Whether automatic scaling is enabled for the Big Data pool.",
  ).nullish(),
  "maxNodeCount": z.number().int().describe(
    "The maximum number of nodes the Big Data pool can support.",
  ).nullish(),
});

const AutoPauseProperties = z.looseObject({
  "delayInMinutes": z.number().int().describe(
    "Number of minutes of idle time before the Big Data pool is automatically paused.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Whether auto-pausing is enabled for the Big Data pool.",
  ).nullish(),
});

const DynamicExecutorAllocation = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether Dynamic Executor Allocation is enabled or not.",
  ).nullish(),
  "minExecutors": z.number().int().describe(
    "The minimum number of executors alloted",
  ).nullish(),
  "maxExecutors": z.number().int().describe(
    "The maximum number of executors alloted",
  ).nullish(),
});

const LibraryRequirements = z.looseObject({
  "time": z.string().describe(
    "The last update time of the library requirements file.",
  ).nullish(),
  "content": z.string().describe("The library requirements.").nullish(),
  "filename": z.string().describe(
    "The filename of the library requirements file.",
  ).nullish(),
});

const LibraryInfo = z.looseObject({
  "name": z.string().describe("Name of the library.").nullish(),
  "path": z.string().describe("Storage blob path of library.").nullish(),
  "containerName": z.string().describe("Storage blob container name.")
    .nullish(),
  "uploadedTimestamp": z.string().describe(
    "The last update time of the library.",
  ).nullish(),
  "type": z.string().describe("Type of the library.").nullish(),
  "provisioningStatus": z.string().describe(
    "Provisioning status of the library/package.",
  ).nullish(),
  "creatorId": z.string().describe("Creator Id of the library/package.")
    .nullish(),
});

const SparkConfigProperties = z.looseObject({
  "time": z.string().describe(
    "The last update time of the spark config properties file.",
  ).nullish(),
  "content": z.string().describe("The spark config properties.").nullish(),
  "filename": z.string().describe(
    "The filename of the spark config properties file.",
  ).nullish(),
  "configurationType": z.string().describe(
    "The type of the spark config properties file.",
  ).nullish(),
});

const BigDataPoolResourceProperties = z.looseObject({
  "provisioningState": z.string().describe("The state of the Big Data pool.")
    .nullish(),
  "autoScale": AutoScaleProperties.describe("Auto-scaling properties")
    .nullish(),
  "creationDate": z.string().describe(
    "The time when the Big Data pool was created.",
  ).nullish(),
  "autoPause": AutoPauseProperties.describe("Auto-pausing properties")
    .nullish(),
  "isComputeIsolationEnabled": z.boolean().describe(
    "Whether compute isolation is required or not.",
  ).nullish(),
  "isAutotuneEnabled": z.boolean().describe(
    "Whether autotune is required or not.",
  ).nullish(),
  "sessionLevelPackagesEnabled": z.boolean().describe(
    "Whether session level packages enabled.",
  ).nullish(),
  "cacheSize": z.number().int().describe("The cache size").nullish(),
  "dynamicExecutorAllocation": DynamicExecutorAllocation.describe(
    "Dynamic Executor Allocation",
  ).nullish(),
  "sparkEventsFolder": z.string().describe("The Spark events folder").nullish(),
  "nodeCount": z.number().int().describe(
    "The number of nodes in the Big Data pool.",
  ).nullish(),
  "libraryRequirements": LibraryRequirements.describe(
    "Library version requirements",
  ).nullish(),
  "customLibraries": z.array(LibraryInfo).describe(
    "List of custom libraries/packages associated with the spark pool.",
  ).nullish(),
  "sparkConfigProperties": SparkConfigProperties.describe(
    "Spark configuration file to specify additional properties",
  ).nullish(),
  "sparkVersion": z.string().describe("The Apache Spark version.").nullish(),
  "defaultSparkLogFolder": z.string().describe(
    "The default folder where Spark logs will be written.",
  ).nullish(),
  "nodeSize": z.string().describe(
    "The level of compute power that each node in the Big Data pool has.",
  ).nullish(),
  "nodeSizeFamily": z.string().describe(
    "The kind of nodes that the Big Data pool provides.",
  ).nullish(),
  "lastSucceededTimestamp": z.string().describe(
    "The time when the Big Data pool was updated successfully.",
  ).nullish(),
});

const BigDataPoolResourceInfo = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": BigDataPoolResourceProperties.describe(
    "Big Data pool properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": BigDataPoolResourcePropertiesCreate.nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-big-data-pool (path parameter bigDataPoolName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": BigDataPoolResourcePropertiesInput.describe(
    "Big Data pool properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Synapse/workspaces/bigDataPools. Registered at `@swamp/azure/synapse/workspace-big-data-pool`. */
export const model = {
  type: "@swamp/azure/synapse/workspace-big-data-pool",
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
        "Microsoft.Synapse/workspaces/bigDataPools as last read from Azure",
      schema: BigDataPoolResourceInfo,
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
        "A workspace-big-data-pool found by list, named from its ARM ID",
      schema: BigDataPoolResourceInfo,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-big-data-pool, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "force": z.boolean().describe(
          "Whether to stop any running jobs in the Big Data pool",
        ).optional(),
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
      description: "Get a Big Data pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-big-data-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch a Big Data pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Big Data pool from the workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-big-data-pool resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
      arguments: z.object({
        listOperation: z.enum(["listByWorkspace"]).default("listByWorkspace")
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
