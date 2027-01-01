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

// Auto-generated extension model for @swamp/azure/capacity/resource-provider-location-service-limits-request
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests.
 *
 * For the specified Azure region (location), get the details and status of the quota request by the quota request ID for the resources of the resource provider. The PUT request for the quota (service limit) returns a response with the requestId parameter.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/resourceProviders/{providerId}/locations/{location}/serviceLimitsRequests/{id}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-10-25",
      "2019-07-19-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/resourceProviders/{providerId}/locations/{location}/serviceLimitsRequests",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-10-25",
      "2019-07-19-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Capacity",
    "resourceType": "resourceProviders/locations/serviceLimitsRequests",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/resourceProviders/{providerId}/locations/{location}/serviceLimitsRequests/{id}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "providerId": "providerId",
      "location": "location",
      "id": "name",
    },
    "knownApiVersions": [
      "2020-10-25",
      "2019-07-19-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ResourceName = z.looseObject({
  "value": z.string().describe("Resource name.").nullish(),
  "localizedValue": z.string().describe("Resource display localized name.")
    .nullish(),
});

const SubRequest = z.looseObject({
  "limit": z.number().int().describe("Quota (resource limit).").nullish(),
  "name": ResourceName.describe("The resource name.").nullish(),
  "resourceType": z.string().describe(
    "Resource type for which the quota check was made.",
  ).nullish(),
  "unit": z.string().describe(
    "The limit units, such as **count** and **bytes**. Use the unit field provided in the response of the GET quota operation.",
  ).nullish(),
  "provisioningState": z.string().describe("The quota request status.")
    .nullish(),
  "message": z.string().describe("User-friendly status message.").nullish(),
  "subRequestId": z.string().describe("Sub request ID for individual request.")
    .nullish(),
});

const QuotaRequestProperties = z.looseObject({
  "provisioningState": z.string().describe("The quota request status.")
    .nullish(),
  "message": z.string().describe("User friendly status message.").nullish(),
  "requestSubmitTime": z.string().describe(
    "The time when the quota request was submitted using format: yyyy-MM-ddTHH:mm:ssZ as specified by the ISO 8601 standard.",
  ).nullish(),
  "value": z.array(SubRequest).describe("The quotaRequests.").nullish(),
});

const QuotaRequestDetails = z.looseObject({
  "id": z.string().describe("Quota request ID.").nullish(),
  "name": z.string().describe("Quota request name.").nullish(),
  "properties": QuotaRequestProperties.describe("Quota request details.")
    .nullish(),
  "type": z.string().describe("Resource type").nullish(),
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
  "providerId": z.string().describe("Path parameter providerId.").optional(),
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the resource-provider-location-service-limits-request (path parameter id).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests. Registered at `@swamp/azure/capacity/resource-provider-location-service-limits-request`. */
export const model = {
  type:
    "@swamp/azure/capacity/resource-provider-location-service-limits-request",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, providerId, location, name",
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
      description:
        "Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests as last read from Azure",
      schema: QuotaRequestDetails,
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
      description:
        "A resource-provider-location-service-limits-request found by list, named from its ARM ID",
      schema: QuotaRequestDetails,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "For the specified Azure region (location), get the details and status of the quota request by the quota request ID for the resources of the resource provider. The PUT request for the quota (service limit) returns a response with the requestId parameter.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the resource-provider-location-service-limits-request is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List resource-provider-location-service-limits-request resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "| Field | Supported operators |\n|---------------------|------------------------|\n|requestSubmitTime | ge, le, eq, gt, lt |",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element includes a skiptoken parameter that specifies a starting point to use for subsequent calls.",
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
