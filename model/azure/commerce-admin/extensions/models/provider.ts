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

// Auto-generated extension model for @swamp/azure/commerce-admin/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Commerce.Admin operations with no resource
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
  "subscriberUsageAggregatesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Commerce.Admin/subscriberUsageAggregates",
    "lro": false,
    "query": [
      {
        "arg": "reportedStartTime",
        "wire": "reportedStartTime",
      },
      {
        "arg": "reportedEndTime",
        "wire": "reportedEndTime",
      },
      {
        "arg": "aggregationGranularity",
        "wire": "aggregationGranularity",
      },
      {
        "arg": "subscriberId",
        "wire": "subscriberId",
      },
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-06-01-preview",
    ],
  },
  "updateEncryption": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Commerce.Admin/updateEncryption",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-06-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "subscriberUsageAggregatesList": {
    "provider": "Microsoft.Commerce.Admin",
    "resourceType": "subscriberUsageAggregates",
    "instancePath": "/providers/Microsoft.Commerce.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "updateEncryption": {
    "provider": "Microsoft.Commerce.Admin",
    "resourceType": "updateEncryption",
    "instancePath": "/providers/Microsoft.Commerce.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-06-01-preview",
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

/** Swamp extension model for Microsoft.Commerce.Admin operations. Registered at `@swamp/azure/commerce-admin/provider`. */
export const model = {
  type: "@swamp/azure/commerce-admin/provider",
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
    "subscriberUsageAggregatesList": {
      description:
        "Gets a collection of SubscriberUsageAggregates, which are UsageAggregates from users.",
      arguments: z.object({
        "reportedStartTime": z.string().describe(
          "The reported start time (inclusive).",
        ),
        "reportedEndTime": z.string().describe(
          "The reported end time (exclusive).",
        ),
        "aggregationGranularity": z.string().describe(
          "The aggregation granularity.",
        ).optional(),
        "subscriberId": z.string().describe(
          "The tenant subscription identifier.",
        ).optional(),
        "continuationToken": z.string().describe("The continuation token.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["subscriberUsageAggregatesList"],
          OPS["subscriberUsageAggregatesList"],
          "subscriberUsageAggregatesList",
          args,
          false,
        ),
    },
    "updateEncryption": {
      description: "Update the encryption.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["updateEncryption"],
          OPS["updateEncryption"],
          "updateEncryption",
          args,
          false,
        ),
    },
  },
};
