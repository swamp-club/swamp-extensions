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

// Auto-generated extension model for @swamp/azure/update-admin/update-location-update
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Update.Admin/updateLocations/updates.
 *
 * Get a specific update at an update location.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Update.Admin/updateLocations/{updateLocation}/updates/{updateName}",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Update.Admin/updateLocations/{updateLocation}/updates",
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
  "apply": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Update.Admin/updateLocations/{updateLocation}/updates/{updateName}/apply",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-07-01",
      "2016-05-01",
    ],
  },
  "healthCheck": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Update.Admin/updateLocations/{updateLocation}/updates/{updateName}/checkHealth",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-07-01",
    ],
  },
  "prepare": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Update.Admin/updateLocations/{updateLocation}/updates/{updateName}/prepare",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Update.Admin",
    "resourceType": "updateLocations/updates",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Update.Admin/updateLocations/{updateLocation}/updates/{updateName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "updateLocation": "updateLocation",
      "updateName": "name",
    },
    "knownApiVersions": [
      "2021-07-01",
      "2016-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const UpdatePrerequisite = z.looseObject({
  "updateType": z.string().describe("Update type of prerequisite update.")
    .nullish(),
  "packageName": z.string().describe("Name of prerequisite update.").nullish(),
  "version": z.string().describe("Version of prerequisite update.").nullish(),
});

const UpdateStateProperties = z.looseObject({
  "progressPercentage": z.number().int().describe(
    "Progress percentage of a running operation.",
  ).nullish(),
  "notifyMessage": z.string().describe(
    "Notify message of the update in this state.",
  ).nullish(),
});

const UpdateModel = z.looseObject({
  "displayName": z.string().describe("Name of the update.").nullish(),
  "description": z.string().describe("Description of the update.").nullish(),
  "version": z.string().describe("Version of the update.").nullish(),
  "oemVersion": z.string().describe("OEM version of the update.").nullish(),
  "state": z.string().describe("Current state of the update.").nullish(),
  "availabilityType": z.string().describe(
    "The availability type of the update. The location where the update is available.",
  ).nullish(),
  "releaseLink": z.string().describe(
    "Link to release notes or other details about the update.",
  ).nullish(),
  "packagePath": z.string().describe("Path to the update package.").nullish(),
  "packageSizeInMb": z.number().int().describe("Size of update package.")
    .nullish(),
  "publisher": z.string().describe("Publisher of the update.").nullish(),
  "packageType": z.string().describe("Type of the package.").nullish(),
  "updatePrerequisites": z.array(UpdatePrerequisite).describe(
    "List of update prerequisites.",
  ).nullish(),
  "updateStateProperties": UpdateStateProperties.describe(
    "Properties when update is in a specific state.",
  ).nullish(),
  "additionalProperties": z.string().describe(
    "Additional properties of the update.",
  ).nullish(),
  "kbLink": z.string().describe("Link to the KB article about the update.")
    .nullish(),
  "minVersionRequired": z.string().describe(
    "The minimum version required to install.",
  ).nullish(),
  "minOemVersionRequired": z.string().describe(
    "The minimum OEM version required to install.",
  ).nullish(),
  "installedDate": z.string().describe("Date update was installed.").nullish(),
});

const Update = z.looseObject({
  "id": z.string().describe("URI of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of resource.").nullish(),
  "location": z.string().describe("Region location of resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "List of key-value pairs.",
  ).nullish(),
  "properties": UpdateModel.describe("Properties of an update.").nullish(),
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
  "updateLocation": z.string().describe("Path parameter updateLocation.")
    .optional(),
  "name": z.string().describe(
    "Name of the update-location-update (path parameter updateName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Update.Admin/updateLocations/updates. Registered at `@swamp/azure/update-admin/update-location-update`. */
export const model = {
  type: "@swamp/azure/update-admin/update-location-update",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, updateLocation, name",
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
        "Microsoft.Update.Admin/updateLocations/updates as last read from Azure",
      schema: Update,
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
        "A update-location-update found by list, named from its ARM ID",
      schema: Update,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a specific update at an update location.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the update-location-update is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List update-location-update resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "apply": {
      description: "Apply a specific update at an update location.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["apply"], "apply", args, true),
    },
    "healthCheck": {
      description:
        "Run health check for a specified update at an update location.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["healthCheck"],
          "healthCheck",
          args,
          true,
        ),
    },
    "prepare": {
      description: "Prepare a specified update at an update location.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["prepare"], "prepare", args, true),
    },
  },
};
