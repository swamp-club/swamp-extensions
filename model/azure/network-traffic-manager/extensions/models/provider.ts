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

// Auto-generated extension model for @swamp/azure/network-traffic-manager/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network operations with no resource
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
  "checkTrafficManagerRelativeDnsNameAvailability": {
    "verb": "POST",
    "path": "/providers/Microsoft.Network/checkTrafficManagerNameAvailability",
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
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
      "2018-03-01",
      "2018-02-01",
      "2017-05-01",
      "2017-03-01",
      "2015-11-01",
    ],
  },
  "getDefault": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Network/trafficManagerGeographicHierarchies/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
      "2018-03-01",
      "2018-02-01",
      "2017-05-01",
      "2017-03-01",
    ],
  },
  "checkTrafficManagerNameAvailabilityV2": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/checkTrafficManagerNameAvailabilityV2",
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
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01",
    ],
  },
  "listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficmanagerprofiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
      "2018-03-01",
      "2018-02-01",
      "2017-05-01",
      "2017-03-01",
      "2015-11-01",
    ],
  },
  "trafficManagerUserMetricsKeysDelete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficManagerUserMetricsKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-09-01-preview",
    ],
  },
  "trafficManagerUserMetricsKeysGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficManagerUserMetricsKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-09-01-preview",
    ],
  },
  "createOrUpdate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficManagerUserMetricsKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-09-01-preview",
    ],
  },
  "userMetricsModelsDelete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficManagerUserMetricsKeys/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
    ],
  },
  "userMetricsModelsGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficManagerUserMetricsKeys/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
    ],
  },
  "userMetricsModelsCreateOrUpdate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficManagerUserMetricsKeys/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
    ],
  },
  "listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
      "2018-03-01",
      "2018-02-01",
      "2017-05-01",
      "2017-03-01",
      "2015-11-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkTrafficManagerRelativeDnsNameAvailability": {
    "provider": "Microsoft.Network",
    "resourceType": "checkTrafficManagerNameAvailability",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
      "2018-03-01",
      "2018-02-01",
      "2017-05-01",
      "2017-03-01",
      "2015-11-01",
    ],
    "fieldVersions": [],
  },
  "getDefault": {
    "provider": "Microsoft.Network",
    "resourceType": "trafficManagerGeographicHierarchies/default",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
      "2018-03-01",
      "2018-02-01",
      "2017-05-01",
      "2017-03-01",
    ],
    "fieldVersions": [],
  },
  "checkTrafficManagerNameAvailabilityV2": {
    "provider": "Microsoft.Network",
    "resourceType": "checkTrafficManagerNameAvailabilityV2",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01",
    ],
    "fieldVersions": [],
  },
  "listBySubscription": {
    "provider": "Microsoft.Network",
    "resourceType": "trafficmanagerprofiles",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
      "2018-03-01",
      "2018-02-01",
      "2017-05-01",
      "2017-03-01",
      "2015-11-01",
    ],
    "fieldVersions": [],
  },
  "trafficManagerUserMetricsKeysDelete": {
    "provider": "Microsoft.Network",
    "resourceType": "trafficManagerUserMetricsKeys",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2017-09-01-preview",
    ],
    "fieldVersions": [],
  },
  "trafficManagerUserMetricsKeysGet": {
    "provider": "Microsoft.Network",
    "resourceType": "trafficManagerUserMetricsKeys",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2017-09-01-preview",
    ],
    "fieldVersions": [],
  },
  "createOrUpdate": {
    "provider": "Microsoft.Network",
    "resourceType": "trafficManagerUserMetricsKeys",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2017-09-01-preview",
    ],
    "fieldVersions": [],
  },
  "userMetricsModelsDelete": {
    "provider": "Microsoft.Network",
    "resourceType": "trafficManagerUserMetricsKeys/default",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
    ],
    "fieldVersions": [],
  },
  "userMetricsModelsGet": {
    "provider": "Microsoft.Network",
    "resourceType": "trafficManagerUserMetricsKeys/default",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
    ],
    "fieldVersions": [],
  },
  "userMetricsModelsCreateOrUpdate": {
    "provider": "Microsoft.Network",
    "resourceType": "trafficManagerUserMetricsKeys/default",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroup": {
    "provider": "Microsoft.Network",
    "resourceType": "trafficmanagerprofiles",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
      "2018-03-01",
      "2018-02-01",
      "2017-05-01",
      "2017-03-01",
      "2015-11-01",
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

/** Swamp extension model for Microsoft.Network operations. Registered at `@swamp/azure/network-traffic-manager/provider`. */
export const model = {
  type: "@swamp/azure/network-traffic-manager/provider",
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
    "checkTrafficManagerRelativeDnsNameAvailability": {
      description:
        "Checks the availability of a Traffic Manager Relative DNS name.",
      arguments: z.object({
        "name": z.string().describe("The name of the resource.").nullish(),
        "type": z.string().describe("The type of the resource.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkTrafficManagerRelativeDnsNameAvailability"],
          OPS["checkTrafficManagerRelativeDnsNameAvailability"],
          "checkTrafficManagerRelativeDnsNameAvailability",
          args,
          false,
        ),
    },
    "getDefault": {
      description:
        "Gets the default Geographic Hierarchy used by the Geographic traffic routing method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getDefault"],
          OPS["getDefault"],
          "getDefault",
          args,
          false,
        ),
    },
    "checkTrafficManagerNameAvailabilityV2": {
      description:
        "Checks the availability of a Traffic Manager Relative DNS name.",
      arguments: z.object({
        "name": z.string().describe("The name of the resource.").nullish(),
        "type": z.string().describe("The type of the resource.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkTrafficManagerNameAvailabilityV2"],
          OPS["checkTrafficManagerNameAvailabilityV2"],
          "checkTrafficManagerNameAvailabilityV2",
          args,
          false,
        ),
    },
    "listBySubscription": {
      description: "Lists all Traffic Manager profiles within a subscription.",
      arguments: z.object({}),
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
    "trafficManagerUserMetricsKeysDelete": {
      description:
        "Delete a subscription-level key used for Real User Metrics collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["trafficManagerUserMetricsKeysDelete"],
          OPS["trafficManagerUserMetricsKeysDelete"],
          "trafficManagerUserMetricsKeysDelete",
          args,
          false,
        ),
    },
    "trafficManagerUserMetricsKeysGet": {
      description:
        "Get the subscription-level key used for Real User Metrics collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["trafficManagerUserMetricsKeysGet"],
          OPS["trafficManagerUserMetricsKeysGet"],
          "trafficManagerUserMetricsKeysGet",
          args,
          false,
        ),
    },
    "createOrUpdate": {
      description:
        "Create or update a subscription-level key used for Real User Metrics collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["createOrUpdate"],
          OPS["createOrUpdate"],
          "createOrUpdate",
          args,
          false,
        ),
    },
    "userMetricsModelsDelete": {
      description:
        "Delete a subscription-level key used for Real User Metrics collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["userMetricsModelsDelete"],
          OPS["userMetricsModelsDelete"],
          "userMetricsModelsDelete",
          args,
          false,
        ),
    },
    "userMetricsModelsGet": {
      description:
        "Get the subscription-level key used for Real User Metrics collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["userMetricsModelsGet"],
          OPS["userMetricsModelsGet"],
          "userMetricsModelsGet",
          args,
          false,
        ),
    },
    "userMetricsModelsCreateOrUpdate": {
      description:
        "Create or update a subscription-level key used for Real User Metrics collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["userMetricsModelsCreateOrUpdate"],
          OPS["userMetricsModelsCreateOrUpdate"],
          "userMetricsModelsCreateOrUpdate",
          args,
          false,
        ),
    },
    "listByResourceGroup": {
      description:
        "Lists all Traffic Manager profiles within a resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByResourceGroup"],
          OPS["listByResourceGroup"],
          "listByResourceGroup",
          args,
          false,
        ),
    },
  },
};
