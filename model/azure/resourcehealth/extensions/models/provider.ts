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

// Auto-generated extension model for @swamp/azure/resourcehealth/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ResourceHealth operations with no resource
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
  "availabilityStatusesList": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.ResourceHealth/availabilityStatuses",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-05-01-preview",
      "2022-05-01",
      "2020-05-01-preview",
      "2020-05-01",
      "2018-08-01",
      "2018-07-01",
      "2017-07-01",
      "2015-01-01",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "getByResource": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.ResourceHealth/availabilityStatuses/current",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-05-01-preview",
      "2022-05-01",
      "2020-05-01-preview",
      "2020-05-01",
      "2018-08-01",
      "2018-07-01",
      "2017-07-01",
      "2015-01-01",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "childAvailabilityStatusesList": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.ResourceHealth/childAvailabilityStatuses",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01",
      "2017-07-01",
      "2015-01-01",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "childAvailabilityStatusesGetByResource": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.ResourceHealth/childAvailabilityStatuses/current",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01",
      "2017-07-01",
      "2015-01-01",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "childResourcesList": {
    "verb": "GET",
    "path": "/{resourceUri}/providers/Microsoft.ResourceHealth/childResources",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01",
      "2017-07-01",
      "2015-01-01",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "listBySingleResource": {
    "verb": "GET",
    "path": "/{resourceUri}/providers/Microsoft.ResourceHealth/events",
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
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-05-01-preview",
      "2022-05-01",
      "2018-08-01",
      "2018-07-01",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "listBySubscriptionId": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceHealth/availabilityStatuses",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-05-01-preview",
      "2022-05-01",
      "2020-05-01-preview",
      "2020-05-01",
      "2018-08-01",
      "2018-07-01",
      "2017-07-01",
      "2015-01-01",
    ],
  },
  "impactedResourcesListBySubscriptionId": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceHealth/impactedResources",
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
      "2018-08-01",
    ],
  },
  "listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ResourceHealth/availabilityStatuses",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-05-01-preview",
      "2022-05-01",
      "2020-05-01-preview",
      "2020-05-01",
      "2018-08-01",
      "2018-07-01",
      "2017-07-01",
      "2015-01-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "availabilityStatusesList": {
    "provider": "Microsoft.ResourceHealth",
    "resourceType": "availabilityStatuses",
    "instancePath": "/providers/Microsoft.ResourceHealth/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-05-01-preview",
      "2022-05-01",
      "2020-05-01-preview",
      "2020-05-01",
      "2018-08-01",
      "2018-07-01",
      "2017-07-01",
      "2015-01-01",
    ],
    "fieldVersions": [],
  },
  "getByResource": {
    "provider": "Microsoft.ResourceHealth",
    "resourceType": "availabilityStatuses/current",
    "instancePath": "/providers/Microsoft.ResourceHealth/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-05-01-preview",
      "2022-05-01",
      "2020-05-01-preview",
      "2020-05-01",
      "2018-08-01",
      "2018-07-01",
      "2017-07-01",
      "2015-01-01",
    ],
    "fieldVersions": [],
  },
  "childAvailabilityStatusesList": {
    "provider": "Microsoft.ResourceHealth",
    "resourceType": "childAvailabilityStatuses",
    "instancePath": "/providers/Microsoft.ResourceHealth/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01",
      "2017-07-01",
      "2015-01-01",
    ],
    "fieldVersions": [],
  },
  "childAvailabilityStatusesGetByResource": {
    "provider": "Microsoft.ResourceHealth",
    "resourceType": "childAvailabilityStatuses/current",
    "instancePath": "/providers/Microsoft.ResourceHealth/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01",
      "2017-07-01",
      "2015-01-01",
    ],
    "fieldVersions": [],
  },
  "childResourcesList": {
    "provider": "Microsoft.ResourceHealth",
    "resourceType": "childResources",
    "instancePath": "/providers/Microsoft.ResourceHealth/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01",
      "2017-07-01",
      "2015-01-01",
    ],
    "fieldVersions": [],
  },
  "listBySingleResource": {
    "provider": "Microsoft.ResourceHealth",
    "resourceType": "events",
    "instancePath": "/providers/Microsoft.ResourceHealth/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-05-01-preview",
      "2022-05-01",
      "2018-08-01",
      "2018-07-01",
    ],
    "fieldVersions": [],
  },
  "listBySubscriptionId": {
    "provider": "Microsoft.ResourceHealth",
    "resourceType": "availabilityStatuses",
    "instancePath": "/providers/Microsoft.ResourceHealth/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-05-01-preview",
      "2022-05-01",
      "2020-05-01-preview",
      "2020-05-01",
      "2018-08-01",
      "2018-07-01",
      "2017-07-01",
      "2015-01-01",
    ],
    "fieldVersions": [],
  },
  "impactedResourcesListBySubscriptionId": {
    "provider": "Microsoft.ResourceHealth",
    "resourceType": "impactedResources",
    "instancePath": "/providers/Microsoft.ResourceHealth/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-08-01",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroup": {
    "provider": "Microsoft.ResourceHealth",
    "resourceType": "availabilityStatuses",
    "instancePath": "/providers/Microsoft.ResourceHealth/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-05-01-preview",
      "2022-05-01",
      "2020-05-01-preview",
      "2020-05-01",
      "2018-08-01",
      "2018-07-01",
      "2017-07-01",
      "2015-01-01",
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

/** Swamp extension model for Microsoft.ResourceHealth operations. Registered at `@swamp/azure/resourcehealth/provider`. */
export const model = {
  type: "@swamp/azure/resourcehealth/provider",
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
    "availabilityStatusesList": {
      description:
        "Lists all historical availability transitions and impacting events for a single resource.",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
        "$filter": z.string().describe(
          "The filter to apply on the operation. For more information please see https://docs.microsoft.com/en-us/rest/api/apimanagement/apis?redirectedfrom=MSDN",
        ).optional(),
        "$expand": z.string().describe(
          "Setting $expand=recommendedactions in url query expands the recommendedactions in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["availabilityStatusesList"],
          OPS["availabilityStatusesList"],
          "availabilityStatusesList",
          args,
          false,
        ),
    },
    "getByResource": {
      description: "Gets current availability status for a single resource",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
        "$filter": z.string().describe(
          "The filter to apply on the operation. For more information please see https://docs.microsoft.com/en-us/rest/api/apimanagement/apis?redirectedfrom=MSDN",
        ).optional(),
        "$expand": z.string().describe(
          "Setting $expand=recommendedactions in url query expands the recommendedactions in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getByResource"],
          OPS["getByResource"],
          "getByResource",
          args,
          false,
        ),
    },
    "childAvailabilityStatusesList": {
      description:
        "Lists the historical availability statuses for a single child resource. Use the nextLink property in the response to get the next page of availability status",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
        "$filter": z.string().describe(
          "The filter to apply on the operation. For more information please see https://docs.microsoft.com/en-us/rest/api/apimanagement/apis?redirectedfrom=MSDN",
        ).optional(),
        "$expand": z.string().describe(
          "Setting $expand=recommendedactions in url query expands the recommendedactions in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["childAvailabilityStatusesList"],
          OPS["childAvailabilityStatusesList"],
          "childAvailabilityStatusesList",
          args,
          false,
        ),
    },
    "childAvailabilityStatusesGetByResource": {
      description: "Gets current availability status for a single resource",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
        "$filter": z.string().describe(
          "The filter to apply on the operation. For more information please see https://docs.microsoft.com/en-us/rest/api/apimanagement/apis?redirectedfrom=MSDN",
        ).optional(),
        "$expand": z.string().describe(
          "Setting $expand=recommendedactions in url query expands the recommendedactions in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["childAvailabilityStatusesGetByResource"],
          OPS["childAvailabilityStatusesGetByResource"],
          "childAvailabilityStatusesGetByResource",
          args,
          false,
        ),
    },
    "childResourcesList": {
      description:
        "Lists the all the children and its current health status for a parent resource. Use the nextLink property in the response to get the next page of children current health",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
        "$filter": z.string().describe(
          "The filter to apply on the operation. For more information please see https://docs.microsoft.com/en-us/rest/api/apimanagement/apis?redirectedfrom=MSDN",
        ).optional(),
        "$expand": z.string().describe(
          "Setting $expand=recommendedactions in url query expands the recommendedactions in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["childResourcesList"],
          OPS["childResourcesList"],
          "childResourcesList",
          args,
          false,
        ),
    },
    "listBySingleResource": {
      description: "Lists current service health events for given resource.",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
        "$filter": z.string().describe(
          "The filter to apply on the operation. For more information please see https://docs.microsoft.com/en-us/rest/api/apimanagement/apis?redirectedfrom=MSDN",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listBySingleResource"],
          OPS["listBySingleResource"],
          "listBySingleResource",
          args,
          false,
        ),
    },
    "listBySubscriptionId": {
      description:
        "Lists the current availability status for all the resources in the subscription.",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the operation. For more information please see https://docs.microsoft.com/en-us/rest/api/apimanagement/apis?redirectedfrom=MSDN",
        ).optional(),
        "$expand": z.string().describe(
          "Setting $expand=recommendedactions in url query expands the recommendedactions in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listBySubscriptionId"],
          OPS["listBySubscriptionId"],
          "listBySubscriptionId",
          args,
          false,
        ),
    },
    "impactedResourcesListBySubscriptionId": {
      description:
        "Lists the current availability status for impacted resources in the subscription.",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the operation. For more information please see https://docs.microsoft.com/en-us/rest/api/apimanagement/apis?redirectedfrom=MSDN",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["impactedResourcesListBySubscriptionId"],
          OPS["impactedResourcesListBySubscriptionId"],
          "impactedResourcesListBySubscriptionId",
          args,
          false,
        ),
    },
    "listByResourceGroup": {
      description:
        "Lists the current availability status for all the resources in the resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "$filter": z.string().describe(
          "The filter to apply on the operation. For more information please see https://docs.microsoft.com/en-us/rest/api/apimanagement/apis?redirectedfrom=MSDN",
        ).optional(),
        "$expand": z.string().describe(
          "Setting $expand=recommendedactions in url query expands the recommendedactions in the response.",
        ).optional(),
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
