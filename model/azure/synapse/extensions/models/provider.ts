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

// Auto-generated extension model for @swamp/azure/synapse/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Synapse operations with no resource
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
  "kustoList": {
    "verb": "GET",
    "path": "/providers/Microsoft.Synapse/kustooperations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Synapse/checkNameAvailability",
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
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "kustoPoolsCheckNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Synapse/locations/{location}/kustoPoolCheckNameAvailability",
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
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listSkus": {
    "verb": "GET",
    "path": "/subscriptions/{subscriptionId}/providers/Microsoft.Synapse/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "kustoList": {
    "provider": "Microsoft.Synapse",
    "resourceType": "kustooperations",
    "instancePath": "/providers/Microsoft.Synapse/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "checkNameAvailability": {
    "provider": "Microsoft.Synapse",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.Synapse/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "kustoPoolsCheckNameAvailability": {
    "provider": "Microsoft.Synapse",
    "resourceType": "locations/kustoPoolCheckNameAvailability",
    "instancePath": "/providers/Microsoft.Synapse/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "listSkus": {
    "provider": "Microsoft.Synapse",
    "resourceType": "skus",
    "instancePath": "/providers/Microsoft.Synapse/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-06-01-preview",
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

/** Swamp extension model for Microsoft.Synapse operations. Registered at `@swamp/azure/synapse/provider`. */
export const model = {
  type: "@swamp/azure/synapse/provider",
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
    "kustoList": {
      description:
        "Lists available operations for the Kusto sub-resources inside Microsoft.Synapse provider.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["kustoList"],
          OPS["kustoList"],
          "kustoList",
          args,
          false,
        ),
    },
    "checkNameAvailability": {
      description: "Check whether a workspace name is available",
      arguments: z.object({
        "name": z.string().describe("Workspace name").nullish(),
        "type": z.string().describe("Type: workspace").nullish(),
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
    "kustoPoolsCheckNameAvailability": {
      description:
        "Checks that the kusto pool name is valid and is not already in use.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "name": z.string().describe("Kusto Pool name.").nullish(),
        "type": z.enum(["Microsoft.Synapse/workspaces/kustoPools"]).describe(
          "The type of resource, Microsoft.Synapse/workspaces/kustoPools.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["kustoPoolsCheckNameAvailability"],
          OPS["kustoPoolsCheckNameAvailability"],
          "kustoPoolsCheckNameAvailability",
          args,
          false,
        ),
    },
    "listSkus": {
      description: "Lists eligible SKUs for Kusto Pool resource.",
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
