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

// Auto-generated extension model for @swamp/azure/search/location-usage
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Search/locations/usages.
 *
 * Gets the quota usage for a search SKU in the given subscription.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Search/locations/{location}/usages/{skuName}",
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
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
  "list:listBySubscription": {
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
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Search",
    "resourceType": "locations/usages",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Search/locations/{location}/usages/{skuName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "skuName": "name",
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
  read: OPS.get,
};

const QuotaUsageResultName = z.looseObject({
  "value": z.string().describe("The SKU name supported by Azure AI Search.")
    .nullish(),
  "localizedValue": z.string().describe(
    "The localized string value for the SKU name.",
  ).nullish(),
});

const QuotaUsageResult = z.looseObject({
  "id": z.string().describe(
    "The resource ID of the quota usage SKU endpoint for Microsoft.Search provider.",
  ).nullish(),
  "unit": z.string().describe("The unit of measurement for the search SKU.")
    .nullish(),
  "currentValue": z.number().int().describe(
    "The currently used up value for the particular search SKU.",
  ).nullish(),
  "limit": z.number().int().describe(
    "The quota limit for the particular search SKU.",
  ).nullish(),
  "name": QuotaUsageResultName.describe(
    "The SKU name information of the current search service.",
  ).nullish(),
});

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
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the location-usage (path parameter skuName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Search/locations/usages. Registered at `@swamp/azure/search/location-usage`. */
export const model = {
  type: "@swamp/azure/search/location-usage",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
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
    state: {
      description: "Microsoft.Search/locations/usages as last read from Azure",
      schema: QuotaUsageResult,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    item: {
      description: "A location-usage found by list, named from its ARM ID",
      schema: QuotaUsageResult,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets the quota usage for a search SKU in the given subscription.",
      arguments: z.object({
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-usage is gone.",
      arguments: z.object({
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-usage resources; each is stored as an item named from its ARM ID. Operations: listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscription"]).default(
          "listBySubscription",
        )
          .describe("Which list operation to call"),
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
      execute: (
        args: Record<string, unknown> & { listOperation: string },
        context: ModelContext,
      ) =>
        listResources(
          context,
          RESOURCE,
          OPS["list:" + args.listOperation],
          args,
        ),
    },
  },
};
