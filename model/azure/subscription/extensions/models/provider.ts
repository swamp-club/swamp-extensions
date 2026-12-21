// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/subscription/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Subscription operations with no resource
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
  "subscriptionList": {
    "verb": "GET",
    "path": "/providers/Microsoft.Subscription/subscriptionOperations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-03-01-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscription/cancel",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
      "2020-09-01",
      "2020-01-01",
      "2019-10-01-preview",
      "2019-03-01-preview",
    ],
  },
  "enable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscription/enable",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
      "2020-09-01",
      "2020-01-01",
      "2019-10-01-preview",
      "2019-03-01-preview",
    ],
  },
  "rename": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscription/rename",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "subscriptionName",
        "wire": "subscriptionName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
      "2020-09-01",
      "2020-01-01",
      "2019-10-01-preview",
      "2019-03-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "subscriptionList": {
    "provider": "Microsoft.Subscription",
    "resourceType": "subscriptionOperations",
    "instancePath": "/providers/Microsoft.Subscription/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "cancel": {
    "provider": "Microsoft.Subscription",
    "resourceType": "cancel",
    "instancePath": "/providers/Microsoft.Subscription/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
      "2020-09-01",
      "2020-01-01",
      "2019-10-01-preview",
      "2019-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "enable": {
    "provider": "Microsoft.Subscription",
    "resourceType": "enable",
    "instancePath": "/providers/Microsoft.Subscription/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
      "2020-09-01",
      "2020-01-01",
      "2019-10-01-preview",
      "2019-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "rename": {
    "provider": "Microsoft.Subscription",
    "resourceType": "rename",
    "instancePath": "/providers/Microsoft.Subscription/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
      "2020-09-01",
      "2020-01-01",
      "2019-10-01-preview",
      "2019-03-01-preview",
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

/** Swamp extension model for Microsoft.Subscription operations. Registered at `@swamp/azure/subscription/provider`. */
export const model = {
  type: "@swamp/azure/subscription/provider",
  version: "2026.12.21.1",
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
    "subscriptionList": {
      description:
        "Lists all of the available pending Microsoft.Subscription API operations.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["subscriptionList"],
          OPS["subscriptionList"],
          "subscriptionList",
          args,
          false,
        ),
    },
    "cancel": {
      description: "The operation to cancel a subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["cancel"], OPS["cancel"], "cancel", args, false),
    },
    "enable": {
      description: "The operation to enable a subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["enable"], OPS["enable"], "enable", args, false),
    },
    "rename": {
      description: "The operation to rename a subscription",
      arguments: z.object({
        "subscriptionName": z.string().describe("New subscription name")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["rename"], OPS["rename"], "rename", args, false),
    },
  },
};
