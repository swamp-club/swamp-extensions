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

// Auto-generated extension model for @swamp/azure/intune/location-flagged-user
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Intune/locations/flaggedUsers.
 *
 * Returns Intune flagged user details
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
      "/providers/Microsoft.Intune/locations/{hostName}/flaggedUsers/{userName}",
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
  "list:getMAMFlaggedUsers": {
    "verb": "GET",
    "path": "/providers/Microsoft.Intune/locations/{hostName}/flaggedUsers",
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
  "getMAMUserFlaggedEnrolledApps": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Intune/locations/{hostName}/flaggedUsers/{userName}/flaggedEnrolledApps",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Intune",
    "resourceType": "locations/flaggedUsers",
    "instancePath":
      "/providers/Microsoft.Intune/locations/{hostName}/flaggedUsers/{userName}",
    "pathParams": {
      "hostName": "hostName",
      "userName": "name",
    },
    "knownApiVersions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const FlaggedUserProperties = z.looseObject({
  "errorCount": z.number().int().nullish(),
  "friendlyName": z.string().nullish(),
});

const FlaggedUser = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource Tags")
    .nullish(),
  "location": z.string().describe("Resource Location").nullish(),
  "properties": FlaggedUserProperties.nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "hostName": z.string().describe("Path parameter hostName.").optional(),
  "name": z.string().describe(
    "Name of the location-flagged-user (path parameter userName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Intune/locations/flaggedUsers. Registered at `@swamp/azure/intune/location-flagged-user`. */
export const model = {
  type: "@swamp/azure/intune/location-flagged-user",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: hostName, name",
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
        "Microsoft.Intune/locations/flaggedUsers as last read from Azure",
      schema: FlaggedUser,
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
        "A location-flagged-user found by list, named from its ARM ID",
      schema: FlaggedUser,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Returns Intune flagged user details",
      arguments: z.object({
        "$select": z.string().describe("select specific fields in entity.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-flagged-user is gone.",
      arguments: z.object({
        "$select": z.string().describe("select specific fields in entity.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-flagged-user resources; each is stored as an item named from its ARM ID. Operations: getMAMFlaggedUsers.",
      arguments: z.object({
        listOperation: z.enum(["getMAMFlaggedUsers"]).default(
          "getMAMFlaggedUsers",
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
    "getMAMUserFlaggedEnrolledApps": {
      description:
        "Returns Intune flagged enrolled app collection for the User",
      arguments: z.object({
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
        "$top": z.number().int().optional(),
        "$select": z.string().describe("select specific fields in entity.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getMAMUserFlaggedEnrolledApps"],
          "getMAMUserFlaggedEnrolledApps",
          args,
          false,
        ),
    },
  },
};
