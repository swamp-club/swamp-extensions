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

// Auto-generated extension model for @swamp/azure/intune/location-user-device
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Intune/locations/users/devices.
 *
 * Get a unique device for a user.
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
      "/providers/Microsoft.Intune/locations/{hostName}/users/{userName}/devices/{deviceName}",
    "lro": false,
    "query": [
      {
        "arg": "$select",
        "wire": "$select",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
  },
  "list:getMAMUserDevices": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Intune/locations/{hostName}/users/{userName}/devices",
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
        "arg": "$select",
        "wire": "$select",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
  },
  "wipeMAMUserDevice": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Intune/locations/{hostName}/users/{userName}/devices/{deviceName}/wipe",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Intune",
    "resourceType": "locations/users/devices",
    "instancePath":
      "/providers/Microsoft.Intune/locations/{hostName}/users/{userName}/devices/{deviceName}",
    "pathParams": {
      "hostName": "hostName",
      "userName": "userName",
      "deviceName": "name",
    },
    "knownApiVersions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DeviceProperties = z.looseObject({
  "userId": z.string().nullish(),
  "friendlyName": z.string().nullish(),
  "platform": z.string().nullish(),
  "platformVersion": z.string().nullish(),
  "deviceType": z.string().nullish(),
});

const Device = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource Tags")
    .nullish(),
  "location": z.string().describe("Resource Location").nullish(),
  "properties": DeviceProperties.nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "hostName": z.string().describe("Path parameter hostName.").optional(),
  "userName": z.string().describe("Path parameter userName.").optional(),
  "name": z.string().describe(
    "Name of the location-user-device (path parameter deviceName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Intune/locations/users/devices. Registered at `@swamp/azure/intune/location-user-device`. */
export const model = {
  type: "@swamp/azure/intune/location-user-device",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: hostName, userName, name",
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
        "Microsoft.Intune/locations/users/devices as last read from Azure",
      schema: Device,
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
        "A location-user-device found by list, named from its ARM ID",
      schema: Device,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a unique device for a user.",
      arguments: z.object({
        "$select": z.string().describe("select specific fields in entity.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-user-device is gone.",
      arguments: z.object({
        "$select": z.string().describe("select specific fields in entity.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-user-device resources; each is stored as an item named from its ARM ID. Operations: getMAMUserDevices.",
      arguments: z.object({
        listOperation: z.enum(["getMAMUserDevices"]).default(
          "getMAMUserDevices",
        )
          .describe("Which list operation to call"),
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
        "$top": z.number().int().optional(),
        "$select": z.string().describe("select specific fields in entity.")
          .optional(),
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
    "wipeMAMUserDevice": {
      description: "Wipe a device for a user.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["wipeMAMUserDevice"],
          "wipeMAMUserDevice",
          args,
          true,
        ),
    },
  },
};
