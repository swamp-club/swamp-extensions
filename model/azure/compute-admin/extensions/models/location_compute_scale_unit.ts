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

// Auto-generated extension model for @swamp/azure/compute-admin/location-compute-scale-unit
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute.Admin/locations/computeScaleUnits.
 *
 * Get the scale unit view.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/computeScaleUnits/{scaleUnitName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-03-30",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute.Admin",
    "resourceType": "locations/computeScaleUnits",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/computeScaleUnits/{scaleUnitName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "scaleUnitName": "name",
    },
    "knownApiVersions": [
      "2021-03-30",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const VirtualMachineView = z.looseObject({
  "vmName": z.string().describe("The name of the virtual machine.").nullish(),
  "vmId": z.string().describe("The identifier of the virtual machine.")
    .nullish(),
  "subscriptionId": z.string().describe("The identifier of the subscription.")
    .nullish(),
  "resourceGroupName": z.string().describe("The resource group name.")
    .nullish(),
  "vmSize": z.string().describe("The virtual machine size.").nullish(),
  "vmScaleSetName": z.string().describe("The virtual machine scale set name.")
    .nullish(),
  "lastProvisioningErrorMessage": z.string().describe(
    "The virtual machine last provisioning error message.",
  ).nullish(),
  "timeOfLastConfigurationChange": z.string().describe(
    "The time of last configuration change (UTC).",
  ).nullish(),
  "powerState": z.string().describe("The fabric VM power state.").nullish(),
});

const NodeView = z.looseObject({
  "nodeName": z.string().describe("The name of the node.").nullish(),
  "lastUpdatedTime": z.string().describe("The node last update time (UTC).")
    .nullish(),
  "nodeHealthState": z.string().describe("The node health state.").nullish(),
  "virtualMachines": z.array(VirtualMachineView).describe(
    "The virtual machines on the node.",
  ).nullish(),
});

const ScaleUnitProperties = z.looseObject({
  "scaleUnitName": z.string().describe("The name of the scale unit.").nullish(),
  "lastUpdatedTime": z.string().describe(
    "The scale unit last update time (UTC).",
  ).nullish(),
  "nodes": z.array(NodeView).describe("The nodes of the scale unit.").nullish(),
});

const ScaleUnit = z.looseObject({
  "id": z.string().describe("ID of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of Resource.").nullish(),
  "location": z.string().describe("Location of the resource.").nullish(),
  "properties": ScaleUnitProperties.describe(
    "The scale unit operator view properties.",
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
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the location-compute-scale-unit (path parameter scaleUnitName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Compute.Admin/locations/computeScaleUnits. Registered at `@swamp/azure/compute-admin/location-compute-scale-unit`. */
export const model = {
  type: "@swamp/azure/compute-admin/location-compute-scale-unit",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location, name",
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
        "Microsoft.Compute.Admin/locations/computeScaleUnits as last read from Azure",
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
  },
  methods: {
    get: {
      description: "Get the scale unit view.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-compute-scale-unit is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
