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

// Auto-generated extension model for @swamp/azure/search/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Search operations with no resource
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
  "fetch": {
    "verb": "POST",
    "path": "/providers/Microsoft.Search/fetchOfferings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
    ],
  },
  "offeringsList": {
    "verb": "GET",
    "path": "/providers/Microsoft.Search/offerings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Search/checkNameAvailability",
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
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
      "2020-03-13",
      "2019-10-01-preview",
      "2015-08-19",
    ],
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
  "listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Search/locations/{location}/usages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
    ],
    "pathArgs": {
      "location": "location",
    },
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "fetch": {
    "provider": "Microsoft.Search",
    "resourceType": "fetchOfferings",
    "instancePath": "/providers/Microsoft.Search/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
    ],
    "fieldVersions": [],
  },
  "offeringsList": {
    "provider": "Microsoft.Search",
    "resourceType": "offerings",
    "instancePath": "/providers/Microsoft.Search/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
    "fieldVersions": [],
  },
  "checkNameAvailability": {
    "provider": "Microsoft.Search",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.Search/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
      "2020-03-13",
      "2019-10-01-preview",
      "2015-08-19",
    ],
    "fieldVersions": [],
  },
  "listBySubscription": {
    "provider": "Microsoft.Search",
    "resourceType": "locations/usages",
    "instancePath": "/providers/Microsoft.Search/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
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

/** Swamp extension model for Microsoft.Search operations. Registered at `@swamp/azure/search/provider`. */
export const model = {
  type: "@swamp/azure/search/provider",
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
    "fetch": {
      description:
        "Fetches the features and SKUs offered by the Azure AI Search service in each region, along with the recommended default region for creating new services.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["fetch"], OPS["fetch"], "fetch", args, false),
    },
    "offeringsList": {
      description:
        "Lists all of the features and SKUs offered by the Azure AI Search service in each region. Note: This API returns a non-ARM resource collection and is not RPC-compliant. It will be replaced with an action-style API in the next preview as a breaking change. Customers should avoid taking new dependencies on the current shape.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["offeringsList"],
          OPS["offeringsList"],
          "offeringsList",
          args,
          false,
        ),
    },
    "checkNameAvailability": {
      description:
        "Checks whether or not the given search service name is available for use. Search service names must be globally unique since they are part of the service URI (https://<name>.search.windows.net).",
      arguments: z.object({
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
        "name": z.string().describe(
          "The search service name to validate. Search service names must only contain lowercase letters, digits or dashes, cannot use dash as the first two or last one characters, cannot contain consecutive dashes, and must be between 2 and 60 characters in length.",
        ).nullish(),
        "type": z.literal("searchServices").describe(
          "The type of the resource whose name is to be validated. This value must always be 'searchServices'.",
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
    "listBySubscription": {
      description:
        "Get a list of all Azure AI Search quota usages across the subscription.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listBySubscription"],
          OPS["listBySubscription"],
          "listBySubscription",
          args,
          false,
        ),
    },
  },
};
