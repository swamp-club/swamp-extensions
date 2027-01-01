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

// Auto-generated extension model for @swamp/azure/fabric-admin/fabric-location-scale-unit
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Fabric.Admin/fabricLocations/scaleUnits.
 *
 * Returns the requested scale unit.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric.Admin/fabricLocations/{location}/scaleUnits/{scaleUnit}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-10-01",
      "2016-05-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric.Admin/fabricLocations/{location}/scaleUnits",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-10-01",
      "2016-05-01",
    ],
  },
  "createFromJson": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric.Admin/fabricLocations/{location}/scaleUnits/{scaleUnit}/createFromJson",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "clusterName",
        "wire": "clusterName",
      },
      {
        "arg": "physicalNodes",
        "wire": "physicalNodes",
      },
      {
        "arg": "torSwitchBgpAsn",
        "wire": "torSwitchBgpAsn",
      },
      {
        "arg": "softwareBgpAsn",
        "wire": "softwareBgpAsn",
      },
      {
        "arg": "torSwitchBgpPeerIp",
        "wire": "torSwitchBgpPeerIp",
      },
      {
        "arg": "infrastructureNetwork",
        "wire": "infrastructureNetwork",
      },
      {
        "arg": "storageNetwork",
        "wire": "storageNetwork",
      },
      {
        "arg": "netQosPriority",
        "wire": "netQosPriority",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-10-01",
      "2016-05-01",
    ],
  },
  "scaleOut": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric.Admin/fabricLocations/{location}/scaleUnits/{scaleUnit}/scaleOut",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "nodeList",
        "wire": "nodeList",
      },
      {
        "arg": "awaitStorageConvergence",
        "wire": "awaitStorageConvergence",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-10-01",
      "2016-05-01",
    ],
  },
  "setGPUPartitionSize": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric.Admin/fabricLocations/{location}/scaleUnits/{scaleUnit}/setGpuPartitionSize",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "gpuPartitionSize",
        "wire": "gpuPartitionSize",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Fabric.Admin",
    "resourceType": "fabricLocations/scaleUnits",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric.Admin/fabricLocations/{location}/scaleUnits/{scaleUnit}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "location": "location",
      "scaleUnit": "name",
    },
    "knownApiVersions": [
      "2020-10-01",
      "2016-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DeploymentJsonPhysicalNodeParametersInput = z.object({
  "bmcIpAddress": z.string().describe("BMC address of the physical machine.")
    .nullish(),
  "name": z.string().describe("Computer name of the physical machine.")
    .nullish(),
});

const NetworkDefinitionParameterInput = z.object({
  "subnet": z.array(z.string()).describe(
    "The subnet IP mask in the example format 10.0.0.0/25.",
  ).nullish(),
  "vlanId": z.array(z.string()).describe("The Vlan ID of the subnet.")
    .nullish(),
});

const ScaleOutScaleUnitParametersInput = z.object({
  "bmcIpv4Address": z.string().describe("BMC address of the physical machine.")
    .nullish(),
  "computerName": z.string().describe("Computer name of the physical machine.")
    .nullish(),
});

const ScaleUnitCapacity = z.looseObject({
  "memoryGB": z.number().describe("The memory for the physical machine.")
    .nullish(),
  "cores": z.number().int().describe(
    "The number of CPU cores for the physical machine.",
  ).nullish(),
});

const ScaleUnitModel = z.looseObject({
  "scaleUnitType": z.string().describe("Type of cluster.").nullish(),
  "logicalFaultDomain": z.number().int().describe(
    "Fault domain name of the cluster.",
  ).nullish(),
  "nodes": z.array(z.string()).describe("List of nodes in the server.")
    .nullish(),
  "state": z.string().describe("Current state of the cluster.").nullish(),
  "model": z.string().describe("Model of the servers in the cluster.")
    .nullish(),
  "totalCapacity": ScaleUnitCapacity.describe(
    "Capacity information for the cluster.",
  ).nullish(),
  "isMultiNode": z.boolean().describe(
    "Denotes if more than one node in cluster.",
  ).nullish(),
  "isGpuAvailable": z.boolean().describe(
    "Denotes if GPU resource is available in the cluster.",
  ).nullish(),
  "gpuPartitionSize": z.number().int().describe("GPU partition size.")
    .nullish(),
  "gpuType": z.string().describe("Type of GPU.").nullish(),
});

const ScaleUnit = z.looseObject({
  "id": z.string().describe("URI of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of resource.").nullish(),
  "location": z.string().describe("The region where the resource is located.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "List of key-value pairs.",
  ).nullish(),
  "properties": ScaleUnitModel.describe("Properties of a scale unit.")
    .nullish(),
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
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the fabric-location-scale-unit (path parameter scaleUnit).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Fabric.Admin/fabricLocations/scaleUnits. Registered at `@swamp/azure/fabric-admin/fabric-location-scale-unit`. */
export const model = {
  type: "@swamp/azure/fabric-admin/fabric-location-scale-unit",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, location, name",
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
        "Microsoft.Fabric.Admin/fabricLocations/scaleUnits as last read from Azure",
      schema: ScaleUnit,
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
        "A fabric-location-scale-unit found by list, named from its ARM ID",
      schema: ScaleUnit,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Returns the requested scale unit.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the fabric-location-scale-unit is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List fabric-location-scale-unit resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("OData filter parameter.").optional(),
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
    "createFromJson": {
      description: "Add a new scale unit.",
      arguments: z.object({
        "clusterName": z.string().describe(
          "Cluster name for the new scale unit.",
        ).nullish(),
        "physicalNodes": z.array(DeploymentJsonPhysicalNodeParametersInput)
          .describe("List of nodes in the scale unit.").nullish(),
        "torSwitchBgpAsn": z.string().describe(
          "The ASN for the cluster's rack TOR.",
        ).nullish(),
        "softwareBgpAsn": z.string().describe(
          "The software ASN for the cluster's rack.",
        ).nullish(),
        "torSwitchBgpPeerIp": z.array(z.string()).describe(
          "The list of IP addresses used for TOR communication.",
        ).nullish(),
        "infrastructureNetwork": NetworkDefinitionParameterInput.describe(
          "The information associated with the infrastructure network that will be subdivided into subnets.",
        ).nullish(),
        "storageNetwork": NetworkDefinitionParameterInput.describe(
          "The information associated with the storage network that will be subdivided into subnets.",
        ).nullish(),
        "netQosPriority": z.number().int().describe(
          "The network QOS priority setting.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createFromJson"],
          "createFromJson",
          args,
          true,
        ),
    },
    "scaleOut": {
      description: "Scales out a scale unit.",
      arguments: z.object({
        "nodeList": z.array(ScaleOutScaleUnitParametersInput).describe(
          "List of nodes in the scale unit.",
        ).nullish(),
        "awaitStorageConvergence": z.boolean().describe(
          "Flag indicates if the operation should wait for storage to converge before returning.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["scaleOut"], "scaleOut", args, true),
    },
    "setGPUPartitionSize": {
      description: "Set GPU partition size.",
      arguments: z.object({
        "gpuPartitionSize": z.number().int().describe(
          "Number of GPU partitions",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["setGPUPartitionSize"],
          "setGPUPartitionSize",
          args,
          true,
        ),
    },
  },
};
