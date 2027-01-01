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

// Auto-generated extension model for @swamp/azure/dbformariadb/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DBforMariaDB operations with no resource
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
  "execute": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DBforMariaDB/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-privatepreview",
      "2018-06-01-preview",
      "2018-06-01",
    ],
  },
  "locationBasedPerformanceTierList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DBforMariaDB/locations/{locationName}/performanceTiers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-privatepreview",
      "2018-06-01-preview",
      "2018-06-01",
    ],
    "pathArgs": {
      "locationName": "locationName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "execute": {
    "provider": "Microsoft.DBforMariaDB",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.DBforMariaDB/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-06-01-privatepreview",
      "2018-06-01-preview",
      "2018-06-01",
    ],
    "fieldVersions": [],
  },
  "locationBasedPerformanceTierList": {
    "provider": "Microsoft.DBforMariaDB",
    "resourceType": "locations/performanceTiers",
    "instancePath": "/providers/Microsoft.DBforMariaDB/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-06-01-privatepreview",
      "2018-06-01-preview",
      "2018-06-01",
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
});

/** Swamp extension model for Microsoft.DBforMariaDB operations. Registered at `@swamp/azure/dbformariadb/provider`. */
export const model = {
  type: "@swamp/azure/dbformariadb/provider",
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
    "execute": {
      description: "Check the availability of name for resource",
      arguments: z.object({
        "name": z.string().describe("Resource name to verify.").nullish(),
        "type": z.string().describe("Resource type used for verification.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["execute"],
          OPS["execute"],
          "execute",
          args,
          false,
        ),
    },
    "locationBasedPerformanceTierList": {
      description:
        "List all the performance tiers at specified location in a given subscription.",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["locationBasedPerformanceTierList"],
          OPS["locationBasedPerformanceTierList"],
          "locationBasedPerformanceTierList",
          args,
          false,
        ),
    },
  },
};
