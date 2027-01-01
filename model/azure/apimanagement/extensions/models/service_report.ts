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

// Auto-generated extension model for @swamp/azure/apimanagement/service-report
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/service/reports.
 *
 * Lists report records.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/reports/{aggregation}",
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
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "interval",
        "wire": "interval",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-10-10",
      "2016-07-07",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiManagement",
    "resourceType": "service/reports",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/reports/{aggregation}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "aggregation": "name",
    },
    "knownApiVersions": [
      "2016-10-10",
      "2016-07-07",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ReportRecordContract = z.looseObject({
  "name": z.string().describe(
    "Name depending on report endpoint specifies product, API, operation or developer name.",
  ).nullish(),
  "timestamp": z.string().describe(
    "Start of aggregation period. The date conforms to the following format: `yyyy-MM-ddTHH:mm:ssZ` as specified by the ISO 8601 standard.\n",
  ).nullish(),
  "interval": z.number().int().describe("Length of aggregation period.")
    .nullish(),
  "country": z.string().describe(
    "Country to which this record data is related.",
  ).nullish(),
  "region": z.string().describe(
    "Country region to which this record data is related.",
  ).nullish(),
  "zip": z.string().describe("Zip code to which this record data is related.")
    .nullish(),
  "userId": z.string().describe("User identifier path. /users/{userId}")
    .nullish(),
  "productId": z.string().describe(
    "Product identifier path. /products/{productId}",
  ).nullish(),
  "apiId": z.string().describe("API identifier path. /apis/{apiId}").nullish(),
  "operationId": z.string().describe(
    "Operation identifier path. /apis/{apiId}/operations/{operationId}",
  ).nullish(),
  "apiRegion": z.string().describe("API region identifier.").nullish(),
  "subscriptionId": z.string().describe(
    "Subscription identifier path. /subscriptions/{subscriptionId}",
  ).nullish(),
  "callCountSuccess": z.number().int().describe(
    "Number of successful calls. This includes calls returning HttpStatusCode <= 301 and HttpStatusCode.NotModified and HttpStatusCode.TemporaryRedirect",
  ).nullish(),
  "callCountBlocked": z.number().int().describe(
    "Number of calls blocked due to invalid credentials. This includes calls returning HttpStatusCode.Unauthorized and HttpStatusCode.Forbidden and HttpStatusCode.TooManyRequests",
  ).nullish(),
  "callCountFailed": z.number().int().describe(
    "Number of calls failed due to proxy or backend errors. This includes calls returning HttpStatusCode.BadRequest(400) and any Code between HttpStatusCode.InternalServerError (500) and 600",
  ).nullish(),
  "callCountOther": z.number().int().describe("Number of other calls.")
    .nullish(),
  "callCountTotal": z.number().int().describe("Total number of calls.")
    .nullish(),
  "bandwidth": z.number().int().describe("Bandwidth consumed.").nullish(),
  "cacheHitCount": z.number().int().describe(
    "Number of times when content was served from cache policy.",
  ).nullish(),
  "cacheMissCount": z.number().int().describe(
    "Number of times content was fetched from backend.",
  ).nullish(),
  "apiTimeAvg": z.number().describe("Average time it took to process request.")
    .nullish(),
  "apiTimeMin": z.number().describe("Minimum time it took to process request.")
    .nullish(),
  "apiTimeMax": z.number().describe("Maximum time it took to process request.")
    .nullish(),
  "serviceTimeAvg": z.number().describe(
    "Average time it took to process request on backend.",
  ).nullish(),
  "serviceTimeMin": z.number().describe(
    "Minimum time it took to process request on backend.",
  ).nullish(),
  "serviceTimeMax": z.number().describe(
    "Maximum time it took to process request on backend.",
  ).nullish(),
});

const ReportCollection = z.looseObject({
  "value": z.array(ReportRecordContract).describe("Page values.").nullish(),
  "count": z.number().int().describe(
    "Total record count number across all pages.",
  ).nullish(),
  "nextLink": z.string().describe("Next page link if any.").nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "name": z.string().describe(
    "Name of the service-report (path parameter aggregation).",
  ).optional(),
});

/** Swamp extension model for Microsoft.ApiManagement/service/reports. Registered at `@swamp/azure/apimanagement/service-report`. */
export const model = {
  type: "@swamp/azure/apimanagement/service-report",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, serviceName, name",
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
        "Microsoft.ApiManagement/service/reports as last read from Azure",
      schema: ReportCollection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Lists report records.",
      arguments: z.object({
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
        "interval": z.string().describe(
          "By time interval. This value is only applicable to ByTime aggregation. Interval must be multiple of 15 minutes and may not be zero. The value should be in ISO  8601 format (http://en.wikipedia.org/wiki/ISO_8601#Durations).This code can be used to convert TimSpan to a valid interval string: XmlConvert.ToString(new TimeSpan(hours, minutes, seconds))",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-report is gone.",
      arguments: z.object({
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
        "interval": z.string().describe(
          "By time interval. This value is only applicable to ByTime aggregation. Interval must be multiple of 15 minutes and may not be zero. The value should be in ISO  8601 format (http://en.wikipedia.org/wiki/ISO_8601#Durations).This code can be used to convert TimSpan to a valid interval string: XmlConvert.ToString(new TimeSpan(hours, minutes, seconds))",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
