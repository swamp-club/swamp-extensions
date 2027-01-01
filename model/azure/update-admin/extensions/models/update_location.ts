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

// Auto-generated extension model for @swamp/azure/update-admin/update-location
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Update.Admin/updateLocations.
 *
 * Get an update location based on name.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Update.Admin/updateLocations/{updateLocation}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-07-01",
      "2016-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Update.Admin",
    "resourceType": "updateLocations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Update.Admin/updateLocations/{updateLocation}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "updateLocation": "name",
    },
    "knownApiVersions": [
      "2021-07-01",
      "2016-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const PackageVersionInfo = z.looseObject({
  "packageType": z.string().describe("Type of the update.").nullish(),
  "version": z.string().describe("Version of the update.").nullish(),
  "lastUpdated": z.string().describe("Date of last update.").nullish(),
});

const UpdateLocationModel = z.looseObject({
  "oemFamily": z.string().describe(
    "OEM family of your Azure Stack Hub deployment.",
  ).nullish(),
  "hardwareModel": z.string().describe(
    "Hardware model of your Azure Stack Hub deployment.",
  ).nullish(),
  "packageVersions": z.array(PackageVersionInfo).describe(
    "Package map of your Azure Stack Hub deployment.",
  ).nullish(),
  "currentVersion": z.string().describe(
    "Current version of your Azure Stack Hub deployment.",
  ).nullish(),
  "currentOemVersion": z.string().describe(
    "Current OEM version of your Azure Stack Hub deployment.",
  ).nullish(),
  "lastUpdated": z.string().describe("Date of last update.").nullish(),
  "lastChecked": z.string().describe(
    "Time of last successful check for new available updates.",
  ).nullish(),
  "state": z.string().describe("State with respect to the update.").nullish(),
});

const UpdateLocation = z.looseObject({
  "id": z.string().describe("URI of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of resource.").nullish(),
  "location": z.string().describe("Region location of resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "List of key-value pairs.",
  ).nullish(),
  "properties": UpdateLocationModel.describe(
    "Model which holds information related to update location.",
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
  "name": z.string().describe(
    "Name of the update-location (path parameter updateLocation).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Update.Admin/updateLocations. Registered at `@swamp/azure/update-admin/update-location`. */
export const model = {
  type: "@swamp/azure/update-admin/update-location",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, name",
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
        "Microsoft.Update.Admin/updateLocations as last read from Azure",
      schema: UpdateLocation,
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
      description: "Get an update location based on name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the update-location is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
