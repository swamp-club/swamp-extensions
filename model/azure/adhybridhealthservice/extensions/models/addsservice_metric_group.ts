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

// Auto-generated extension model for @swamp/azure/adhybridhealthservice/addsservice-metric-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ADHybridHealthService/addsservices/metrics/groups.
 *
 * Gets the server related metrics for a given metric and group combination.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/addsservices/{serviceName}/metrics/{metricName}/groups/{groupName}",
    "lro": false,
    "query": [
      {
        "arg": "groupKey",
        "wire": "groupKey",
      },
      {
        "arg": "fromDate",
        "wire": "fromDate",
      },
      {
        "arg": "toDate",
        "wire": "toDate",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "listMetricsAverage": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/addsservices/{serviceName}/metrics/{metricName}/groups/{groupName}/average",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "listMetricsSum": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/addsservices/{serviceName}/metrics/{metricName}/groups/{groupName}/sum",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ADHybridHealthService",
    "resourceType": "addsservices/metrics/groups",
    "instancePath":
      "/providers/Microsoft.ADHybridHealthService/addsservices/{serviceName}/metrics/{metricName}/groups/{groupName}",
    "pathParams": {
      "serviceName": "serviceName",
      "metricName": "metricName",
      "groupName": "name",
    },
    "knownApiVersions": [
      "2014-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const MetricSet = z.looseObject({
  "setName": z.string().describe("The name of the set.").nullish(),
  "values": z.array(z.number().int()).describe("The list of the metric values.")
    .nullish(),
});

const MetricSets = z.looseObject({
  "sets": z.array(MetricSet).describe("The list of metric set.").nullish(),
  "timeStamps": z.array(z.string()).describe(
    "The list of timestamps for each metric in the metric set.",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "metricName": z.string().describe("Path parameter metricName.").optional(),
  "name": z.string().describe(
    "Name of the addsservice-metric-group (path parameter groupName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.ADHybridHealthService/addsservices/metrics/groups. Registered at `@swamp/azure/adhybridhealthservice/addsservice-metric-group`. */
export const model = {
  type: "@swamp/azure/adhybridhealthservice/addsservice-metric-group",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: serviceName, metricName, name",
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
        "Microsoft.ADHybridHealthService/addsservices/metrics/groups as last read from Azure",
      schema: MetricSets,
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
      description:
        "Gets the server related metrics for a given metric and group combination.",
      arguments: z.object({
        "groupKey": z.string().describe("The group key").optional(),
        "fromDate": z.string().describe("The start date.").optional(),
        "toDate": z.string().describe("The end date.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the addsservice-metric-group is gone.",
      arguments: z.object({
        "groupKey": z.string().describe("The group key").optional(),
        "fromDate": z.string().describe("The start date.").optional(),
        "toDate": z.string().describe("The end date.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    "listMetricsAverage": {
      description:
        "Gets the average of the metric values for a given metric and group combination.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMetricsAverage"],
          "listMetricsAverage",
          args,
          false,
        ),
    },
    "listMetricsSum": {
      description:
        "Gets the sum of the metric values for a given metric and group combination.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMetricsSum"],
          "listMetricsSum",
          args,
          false,
        ),
    },
  },
};
