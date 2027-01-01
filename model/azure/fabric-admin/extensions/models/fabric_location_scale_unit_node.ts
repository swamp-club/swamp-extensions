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

// Auto-generated extension model for @swamp/azure/fabric-admin/fabric-location-scale-unit-node
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Fabric.Admin/fabricLocations/scaleUnitNodes.
 *
 * Return the requested scale unit node.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric.Admin/fabricLocations/{location}/scaleUnitNodes/{scaleUnitNode}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric.Admin/fabricLocations/{location}/scaleUnitNodes",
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
  "powerOff": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric.Admin/fabricLocations/{location}/scaleUnitNodes/{scaleUnitNode}/PowerOff",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-10-01",
      "2016-05-01",
    ],
  },
  "powerOn": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric.Admin/fabricLocations/{location}/scaleUnitNodes/{scaleUnitNode}/PowerOn",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-10-01",
      "2016-05-01",
    ],
  },
  "repair": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric.Admin/fabricLocations/{location}/scaleUnitNodes/{scaleUnitNode}/Repair",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "bmcIpv4Address",
        "wire": "bmcIpv4Address",
      },
      {
        "arg": "vendor",
        "wire": "vendor",
      },
      {
        "arg": "model",
        "wire": "model",
      },
      {
        "arg": "serialNumber",
        "wire": "serialNumber",
      },
      {
        "arg": "biosVersion",
        "wire": "biosVersion",
      },
      {
        "arg": "computerName",
        "wire": "computerName",
      },
      {
        "arg": "clusterName",
        "wire": "clusterName",
      },
      {
        "arg": "macAddress",
        "wire": "macAddress",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-10-01",
      "2016-05-01",
    ],
  },
  "shutdown": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric.Admin/fabricLocations/{location}/scaleUnitNodes/{scaleUnitNode}/Shutdown",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-10-01",
      "2016-05-01",
    ],
  },
  "startMaintenanceMode": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric.Admin/fabricLocations/{location}/scaleUnitNodes/{scaleUnitNode}/StartMaintenanceMode",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-10-01",
      "2016-05-01",
    ],
  },
  "stopMaintenanceMode": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric.Admin/fabricLocations/{location}/scaleUnitNodes/{scaleUnitNode}/StopMaintenanceMode",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-10-01",
      "2016-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Fabric.Admin",
    "resourceType": "fabricLocations/scaleUnitNodes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric.Admin/fabricLocations/{location}/scaleUnitNodes/{scaleUnitNode}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "location": "location",
      "scaleUnitNode": "name",
    },
    "knownApiVersions": [
      "2020-10-01",
      "2016-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ScaleUnitCapacity = z.looseObject({
  "memoryGB": z.number().describe("The memory for the physical machine.")
    .nullish(),
  "cores": z.number().int().describe(
    "The number of CPU cores for the physical machine.",
  ).nullish(),
});

const GpuModel = z.looseObject({
  "hostDriverVersion": z.string().describe("GPU host driver version.")
    .nullish(),
  "name": z.string().describe("GPU name.").nullish(),
  "partitionSize": z.number().int().describe("GPU partition size.").nullish(),
  "slotLocation": z.string().describe("GPU slot location.").nullish(),
  "oem": z.string().describe("GPU OEM information").nullish(),
  "type": z.string().describe("Type of GPU.").nullish(),
});

const ScaleUnitNodeModel = z.looseObject({
  "scaleUnitNodeStatus": z.string().describe("Status of the physical machine.")
    .nullish(),
  "powerState": z.string().describe("PowerState of the physical machine.")
    .nullish(),
  "bmcAddress": z.string().describe("BMC address of the physical machine.")
    .nullish(),
  "scaleUnitName": z.string().describe("Cluster name of the physical machine.")
    .nullish(),
  "scaleUnitUri": z.string().describe("URI of the corresponding cluster.")
    .nullish(),
  "canPowerOff": z.boolean().describe(
    "Value indicating whether the node can be powered off.",
  ).nullish(),
  "vendor": z.string().describe("Vendor of the physical machine.").nullish(),
  "model": z.string().describe("Model of the physical machine.").nullish(),
  "serialNumber": z.string().describe("Serial number of the physical machine.")
    .nullish(),
  "biosVersion": z.string().describe("BIOS version of the physical machine.")
    .nullish(),
  "capacity": ScaleUnitCapacity.describe("Capacity of the physical machine.")
    .nullish(),
  "gpus": z.array(GpuModel).describe(
    "GPU resource list of the physical machine.",
  ).nullish(),
});

const ScaleUnitNode = z.looseObject({
  "id": z.string().describe("URI of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of resource.").nullish(),
  "location": z.string().describe("The region where the resource is located.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "List of key-value pairs.",
  ).nullish(),
  "properties": ScaleUnitNodeModel.describe(
    "Holds all properties related to a scale unit node.",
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
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the fabric-location-scale-unit-node (path parameter scaleUnitNode).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Fabric.Admin/fabricLocations/scaleUnitNodes. Registered at `@swamp/azure/fabric-admin/fabric-location-scale-unit-node`. */
export const model = {
  type: "@swamp/azure/fabric-admin/fabric-location-scale-unit-node",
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
        "Microsoft.Fabric.Admin/fabricLocations/scaleUnitNodes as last read from Azure",
      schema: ScaleUnitNode,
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
        "A fabric-location-scale-unit-node found by list, named from its ARM ID",
      schema: ScaleUnitNode,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Return the requested scale unit node.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the fabric-location-scale-unit-node is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List fabric-location-scale-unit-node resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "powerOff": {
      description: "Power off a scale unit node.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["powerOff"], "powerOff", args, true),
    },
    "powerOn": {
      description: "Power on a scale unit node.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["powerOn"], "powerOn", args, true),
    },
    "repair": {
      description: "Repairs a node of the cluster.",
      arguments: z.object({
        "bmcIpv4Address": z.string().describe(
          "BMC address of the physical machine.",
        ).nullish(),
        "vendor": z.string().describe("Vendor of the physical machine.")
          .nullish(),
        "model": z.string().describe("Model of the physical machine.")
          .nullish(),
        "serialNumber": z.string().describe(
          "Serial number of the physical machine.",
        ).nullish(),
        "biosVersion": z.string().describe(
          "Bios version of the physical machine.",
        ).nullish(),
        "computerName": z.string().describe("Name of the computer.").nullish(),
        "clusterName": z.string().describe("Name of the cluster.").nullish(),
        "macAddress": z.string().describe(
          "Name of the MAC address of the bare metal node.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["repair"], "repair", args, true),
    },
    "shutdown": {
      description: "Shutdown a scale unit node.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["shutdown"], "shutdown", args, true),
    },
    "startMaintenanceMode": {
      description: "Start maintenance mode for a scale unit node.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startMaintenanceMode"],
          "startMaintenanceMode",
          args,
          true,
        ),
    },
    "stopMaintenanceMode": {
      description: "Stop maintenance mode for a scale unit node.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopMaintenanceMode"],
          "stopMaintenanceMode",
          args,
          true,
        ),
    },
  },
};
