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

// Auto-generated extension model for @swamp/azure/fabric-admin/fabric-location-scale-unit-storage-sub-system-drive
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Fabric.Admin/fabricLocations/scaleUnits/storageSubSystems/drives.
 *
 * Return the requested a storage drive.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric.Admin/fabricLocations/{location}/scaleUnits/{scaleUnit}/storageSubSystems/{storageSubSystem}/drives/{drive}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-10-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric.Admin/fabricLocations/{location}/scaleUnits/{scaleUnit}/storageSubSystems/{storageSubSystem}/drives",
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
        "arg": "$skip",
        "wire": "$skip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Fabric.Admin",
    "resourceType": "fabricLocations/scaleUnits/storageSubSystems/drives",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric.Admin/fabricLocations/{location}/scaleUnits/{scaleUnit}/storageSubSystems/{storageSubSystem}/drives/{drive}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "location": "location",
      "scaleUnit": "scaleUnit",
      "storageSubSystem": "storageSubSystem",
      "drive": "name",
    },
    "knownApiVersions": [
      "2019-05-01",
      "2018-10-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DriveModel = z.looseObject({
  "storageNode": z.string().describe(
    "Node that the drive is physically connected.",
  ).nullish(),
  "serialNumber": z.string().describe("Serial number of the drive.").nullish(),
  "healthStatus": z.string().describe("Health status of the drive.").nullish(),
  "operationalStatus": z.string().describe("Operational status of the drive.")
    .nullish(),
  "usage": z.string().describe("Intended usage of the drive.").nullish(),
  "physicalLocation": z.string().describe(
    "Indicate where the hardware is located.",
  ).nullish(),
  "model": z.string().describe("Model of the drive.").nullish(),
  "firmwareVersion": z.string().describe("The firmware version of the drive.")
    .nullish(),
  "isIndicationEnabled": z.boolean().describe(
    "Indicate whether the drive's identification LEDs are active or not.",
  ).nullish(),
  "manufacturer": z.string().describe("The name of the drive's manufacturer.")
    .nullish(),
  "storagePool": z.string().describe(
    "The storage pool where the drive is located.",
  ).nullish(),
  "mediaType": z.string().describe("Media type of the drive.").nullish(),
  "capacityGB": z.number().int().describe("Total capacity in GB of the drive.")
    .nullish(),
  "description": z.string().describe(
    "Detailed description for HealthStatus/OperationalStatus. Empty if HealthStatus/OperationalStatus is Healthy/Ok.",
  ).nullish(),
  "action": z.string().describe(
    "Detailed recommended action for HealthStatus/OperationalStatus. Empty if HealthStatus/OperationalStatus is Healthy/Ok.",
  ).nullish(),
});

const Drive = z.looseObject({
  "id": z.string().describe("URI of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of resource.").nullish(),
  "location": z.string().describe("The region where the resource is located.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "List of key-value pairs.",
  ).nullish(),
  "properties": DriveModel.describe("Properties of a drive.").nullish(),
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
  "scaleUnit": z.string().describe("Path parameter scaleUnit.").optional(),
  "storageSubSystem": z.string().describe("Path parameter storageSubSystem.")
    .optional(),
  "name": z.string().describe(
    "Name of the fabric-location-scale-unit-storage-sub-system-drive (path parameter drive).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Fabric.Admin/fabricLocations/scaleUnits/storageSubSystems/drives. Registered at `@swamp/azure/fabric-admin/fabric-location-scale-unit-storage-sub-system-drive`. */
export const model = {
  type:
    "@swamp/azure/fabric-admin/fabric-location-scale-unit-storage-sub-system-drive",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, location, scaleUnit, storageSubSystem, name",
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
        "Microsoft.Fabric.Admin/fabricLocations/scaleUnits/storageSubSystems/drives as last read from Azure",
      schema: Drive,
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
        "A fabric-location-scale-unit-storage-sub-system-drive found by list, named from its ARM ID",
      schema: Drive,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Return the requested a storage drive.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the fabric-location-scale-unit-storage-sub-system-drive is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List fabric-location-scale-unit-storage-sub-system-drive resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("OData filter parameter.").optional(),
        "$top": z.string().describe("OData top parameter.").optional(),
        "$skip": z.string().describe("OData skip parameter.").optional(),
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
