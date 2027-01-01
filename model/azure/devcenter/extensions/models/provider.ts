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

// Auto-generated extension model for @swamp/azure/devcenter/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevCenter operations with no resource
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevCenter/checkNameAvailability",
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
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
    ],
  },
  "checkScopedNameAvailabilityExecute": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevCenter/checkScopedNameAvailability",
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
      {
        "arg": "scope",
        "wire": "scope",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
    ],
  },
  "listByLocation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevCenter/locations/{location}/usages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevCenter/skus",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "execute": {
    "provider": "Microsoft.DevCenter",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.DevCenter/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
    ],
    "fieldVersions": [],
  },
  "checkScopedNameAvailabilityExecute": {
    "provider": "Microsoft.DevCenter",
    "resourceType": "checkScopedNameAvailability",
    "instancePath": "/providers/Microsoft.DevCenter/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
    ],
    "fieldVersions": [],
  },
  "listByLocation": {
    "provider": "Microsoft.DevCenter",
    "resourceType": "locations/usages",
    "instancePath": "/providers/Microsoft.DevCenter/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "listBySubscription": {
    "provider": "Microsoft.DevCenter",
    "resourceType": "skus",
    "instancePath": "/providers/Microsoft.DevCenter/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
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

/** Swamp extension model for Microsoft.DevCenter operations. Registered at `@swamp/azure/devcenter/provider`. */
export const model = {
  type: "@swamp/azure/devcenter/provider",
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
      description: "Check the availability of name for resource.",
      arguments: z.object({
        "name": z.string().describe(
          "The name of the resource for which availability needs to be checked.",
        ).nullish(),
        "type": z.string().describe("The resource type.").nullish(),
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
    "checkScopedNameAvailabilityExecute": {
      description: "Check the availability of name for resource.",
      arguments: z.object({
        "name": z.string().describe(
          "The name of the resource for which availability needs to be checked.",
        ).nullish(),
        "type": z.string().describe("The resource type.").nullish(),
        "scope": z.string().describe("The resource id to scope the name check.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkScopedNameAvailabilityExecute"],
          OPS["checkScopedNameAvailabilityExecute"],
          "checkScopedNameAvailabilityExecute",
          args,
          false,
        ),
    },
    "listByLocation": {
      description:
        "Lists the current usages and limits in this location for the provided subscription.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByLocation"],
          OPS["listByLocation"],
          "listByLocation",
          args,
          false,
        ),
    },
    "listBySubscription": {
      description:
        "Lists the Microsoft.DevCenter SKUs available in a subscription.",
      arguments: z.object({
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'.",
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
