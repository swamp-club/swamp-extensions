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

// Auto-generated extension model for @swamp/azure/intune/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Intune operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "getLocations": {
    "verb": "GET",
    "path": "/providers/Microsoft.Intune/locations",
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
  "getApps": {
    "verb": "GET",
    "path": "/providers/Microsoft.Intune/locations/{hostName}/apps",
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
    "pathArgs": {
      "hostName": "hostName",
    },
  },
  "getMAMStatuses": {
    "verb": "GET",
    "path": "/providers/Microsoft.Intune/locations/{hostName}/statuses/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
    "pathArgs": {
      "hostName": "hostName",
    },
  },
  "getLocationByHostName": {
    "verb": "GET",
    "path": "/providers/Microsoft.Intune/locations/hostName",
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

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "getLocations": {
    "provider": "Microsoft.Intune",
    "resourceType": "locations",
    "instancePath": "/providers/Microsoft.Intune/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
    "fieldVersions": [],
  },
  "getApps": {
    "provider": "Microsoft.Intune",
    "resourceType": "locations/apps",
    "instancePath": "/providers/Microsoft.Intune/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
    "fieldVersions": [],
  },
  "getMAMStatuses": {
    "provider": "Microsoft.Intune",
    "resourceType": "locations/statuses/default",
    "instancePath": "/providers/Microsoft.Intune/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
    "fieldVersions": [],
  },
  "getLocationByHostName": {
    "provider": "Microsoft.Intune",
    "resourceType": "locations/hostName",
    "instancePath": "/providers/Microsoft.Intune/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2015-01-14-privatepreview",
      "2015-01-14-preview",
    ],
    "fieldVersions": [],
  },
};

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
});

/** Swamp extension model for Microsoft.Intune operations. Registered at `@swamp/azure/intune/provider`. */
export const model = {
  type: "@swamp/azure/intune/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "getLocations": {
      description: "Returns location for user tenant.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getLocations"],
          OPS["getLocations"],
          "getLocations",
          args,
          false,
        ),
    },
    "getApps": {
      description: "Returns Intune Manageable apps.",
      arguments: z.object({
        "hostName": z.string().describe("Path parameter hostName."),
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
        "$top": z.number().int().optional(),
        "$select": z.string().describe("select specific fields in entity.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getApps"],
          OPS["getApps"],
          "getApps",
          args,
          false,
        ),
    },
    "getMAMStatuses": {
      description: "Returns Intune Tenant level statuses.",
      arguments: z.object({
        "hostName": z.string().describe("Path parameter hostName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getMAMStatuses"],
          OPS["getMAMStatuses"],
          "getMAMStatuses",
          args,
          false,
        ),
    },
    "getLocationByHostName": {
      description: "Returns location for given tenant.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getLocationByHostName"],
          OPS["getLocationByHostName"],
          "getLocationByHostName",
          args,
          false,
        ),
    },
  },
};
