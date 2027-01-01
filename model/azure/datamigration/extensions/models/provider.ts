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

// Auto-generated extension model for @swamp/azure/datamigration/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataMigration operations with no resource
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
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataMigration/locations/{location}/checkNameAvailability",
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
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "usagesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataMigration/locations/{location}/usages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listSkus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataMigration/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkNameAvailability": {
    "provider": "Microsoft.DataMigration",
    "resourceType": "locations/checkNameAvailability",
    "instancePath": "/providers/Microsoft.DataMigration/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
    "fieldVersions": [],
  },
  "usagesList": {
    "provider": "Microsoft.DataMigration",
    "resourceType": "locations/usages",
    "instancePath": "/providers/Microsoft.DataMigration/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
    "fieldVersions": [],
  },
  "listSkus": {
    "provider": "Microsoft.DataMigration",
    "resourceType": "skus",
    "instancePath": "/providers/Microsoft.DataMigration/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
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

/** Swamp extension model for Microsoft.DataMigration operations. Registered at `@swamp/azure/datamigration/provider`. */
export const model = {
  type: "@swamp/azure/datamigration/provider",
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
    "checkNameAvailability": {
      description:
        "This method checks whether a proposed top-level resource name is valid and available.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "name": z.string().describe("The proposed resource name").nullish(),
        "type": z.string().describe(
          "The resource type chain (e.g. virtualMachines/extensions)",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkNameAvailability"],
          OPS["checkNameAvailability"],
          "checkNameAvailability",
          args,
          false,
        ),
    },
    "usagesList": {
      description:
        "This method returns region-specific quotas and resource usage information for the Azure Database Migration Service (classic).",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["usagesList"],
          OPS["usagesList"],
          "usagesList",
          args,
          false,
        ),
    },
    "listSkus": {
      description:
        "The skus action returns the list of SKUs that DMS (classic) supports.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listSkus"],
          OPS["listSkus"],
          "listSkus",
          args,
          false,
        ),
    },
  },
};
