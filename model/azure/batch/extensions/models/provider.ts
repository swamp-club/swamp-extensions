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

// Auto-generated extension model for @swamp/azure/batch/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Batch operations with no resource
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Batch/locations/{locationName}/checkNameAvailability",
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
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
    ],
    "pathArgs": {
      "locationName": "locationName",
    },
  },
  "listSupportedCloudServiceSkus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Batch/locations/{locationName}/cloudServiceSkus",
    "lro": false,
    "query": [
      {
        "arg": "maxresults",
        "wire": "maxresults",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
    ],
    "pathArgs": {
      "locationName": "locationName",
    },
  },
  "getQuotas": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Batch/locations/{locationName}/quotas",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
      "2017-01-01",
      "2015-12-01",
    ],
    "pathArgs": {
      "locationName": "locationName",
    },
  },
  "listSupportedVirtualMachineSkus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Batch/locations/{locationName}/virtualMachineSkus",
    "lro": false,
    "query": [
      {
        "arg": "maxresults",
        "wire": "maxresults",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
    ],
    "pathArgs": {
      "locationName": "locationName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkNameAvailability": {
    "provider": "Microsoft.Batch",
    "resourceType": "locations/checkNameAvailability",
    "instancePath": "/providers/Microsoft.Batch/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
    ],
    "fieldVersions": [],
  },
  "listSupportedCloudServiceSkus": {
    "provider": "Microsoft.Batch",
    "resourceType": "locations/cloudServiceSkus",
    "instancePath": "/providers/Microsoft.Batch/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
    ],
    "fieldVersions": [],
  },
  "getQuotas": {
    "provider": "Microsoft.Batch",
    "resourceType": "locations/quotas",
    "instancePath": "/providers/Microsoft.Batch/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
      "2017-01-01",
      "2015-12-01",
    ],
    "fieldVersions": [],
  },
  "listSupportedVirtualMachineSkus": {
    "provider": "Microsoft.Batch",
    "resourceType": "locations/virtualMachineSkus",
    "instancePath": "/providers/Microsoft.Batch/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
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

/** Swamp extension model for Microsoft.Batch operations. Registered at `@swamp/azure/batch/provider`. */
export const model = {
  type: "@swamp/azure/batch/provider",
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
        "Checks whether the Batch account name is available in the specified region.",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
        "name": z.string().describe("The name to check for availability")
          .nullish(),
        "type": z.enum(["Microsoft.Batch/batchAccounts"]).describe(
          "The resource type.",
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
    "listSupportedCloudServiceSkus": {
      description:
        "Gets the list of Batch supported Cloud Service VM sizes available at the given location.",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
        "maxresults": z.number().int().describe(
          "The maximum number of items to return in the response.",
        ).optional(),
        "$filter": z.string().describe(
          'OData filter expression. Valid properties for filtering are "familyName".',
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listSupportedCloudServiceSkus"],
          OPS["listSupportedCloudServiceSkus"],
          "listSupportedCloudServiceSkus",
          args,
          false,
        ),
    },
    "getQuotas": {
      description:
        "Gets the Batch service quotas for the specified subscription at the given location.",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getQuotas"],
          OPS["getQuotas"],
          "getQuotas",
          args,
          false,
        ),
    },
    "listSupportedVirtualMachineSkus": {
      description:
        "Gets the list of Batch supported Virtual Machine VM sizes available at the given location.",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
        "maxresults": z.number().int().describe(
          "The maximum number of items to return in the response.",
        ).optional(),
        "$filter": z.string().describe(
          'OData filter expression. Valid properties for filtering are "familyName".',
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listSupportedVirtualMachineSkus"],
          OPS["listSupportedVirtualMachineSkus"],
          "listSupportedVirtualMachineSkus",
          args,
          false,
        ),
    },
  },
};
