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

// Auto-generated extension model for @swamp/azure/databoxedge/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataBoxEdge operations with no resource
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
  "availableSkusList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataBoxEdge/availableSkus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
    ],
  },
  "skusList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataBoxEdge/skus",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-05-01-preview",
      "2019-08-01",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "availableSkusList": {
    "provider": "Microsoft.DataBoxEdge",
    "resourceType": "availableSkus",
    "instancePath": "/providers/Microsoft.DataBoxEdge/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
    ],
    "fieldVersions": [],
  },
  "skusList": {
    "provider": "Microsoft.DataBoxEdge",
    "resourceType": "skus",
    "instancePath": "/providers/Microsoft.DataBoxEdge/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2020-05-01-preview",
      "2019-08-01",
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

/** Swamp extension model for Microsoft.DataBoxEdge operations. Registered at `@swamp/azure/databoxedge/provider`. */
export const model = {
  type: "@swamp/azure/databoxedge/provider",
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
    "availableSkusList": {
      description:
        "List all the available Skus and information related to them.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["availableSkusList"],
          OPS["availableSkusList"],
          "availableSkusList",
          args,
          false,
        ),
    },
    "skusList": {
      description:
        "List all the available Skus in the region and information related to them",
      arguments: z.object({
        "$filter": z.string().describe(
          "Specify $filter='location eq <location>' to filter on location.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["skusList"],
          OPS["skusList"],
          "skusList",
          args,
          false,
        ),
    },
  },
};
