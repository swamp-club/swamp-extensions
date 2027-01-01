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

// Auto-generated extension model for @swamp/azure/adhybridhealthservice/addsservice-metricmetadata
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ADHybridHealthService/addsservices/metricmetadata.
 *
 * Gets the service related metric information.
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
      "/providers/Microsoft.ADHybridHealthService/addsservices/{serviceName}/metricmetadata/{metricName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
  "list:listMetricMetadata": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.ADHybridHealthService/addsservices/{serviceName}/metricmetadata",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "perfCounter",
        "wire": "perfCounter",
      },
    ],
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
    "resourceType": "addsservices/metricmetadata",
    "instancePath":
      "/providers/Microsoft.ADHybridHealthService/addsservices/{serviceName}/metricmetadata/{metricName}",
    "pathParams": {
      "serviceName": "serviceName",
      "metricName": "name",
    },
    "knownApiVersions": [
      "2014-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const MetricGroup = z.looseObject({
  "key": z.string().describe("The key for the group.").nullish(),
  "displayName": z.string().describe("The display name for the group.")
    .nullish(),
  "invisibleForUi": z.boolean().describe(
    "indicates if the metric group is displayed in Azure Active Directory Connect Health UI.",
  ).nullish(),
});

const MetricMetadata = z.looseObject({
  "metricsProcessorClassName": z.string().describe(
    "The name of the class which retrieve and process the metric.",
  ).nullish(),
  "metricName": z.string().describe("The metric name").nullish(),
  "groupings": z.array(MetricGroup).describe("The groupings for the metrics.")
    .nullish(),
  "displayName": z.string().describe("The display name for the metric.")
    .nullish(),
  "valueKind": z.string().describe(
    "Indicates if the metrics is a rate,value, percent or duration type.",
  ).nullish(),
  "minValue": z.number().int().describe("The minimum value.").nullish(),
  "maxValue": z.number().int().describe("The maximum value.").nullish(),
  "kind": z.string().describe(
    "Indicates whether the dashboard to represent the metric is a line, bar,pie, area or donut chart.",
  ).nullish(),
  "isDefault": z.boolean().describe(
    "Indicates if the metric is a default metric or not.",
  ).nullish(),
  "isPerfCounter": z.boolean().describe(
    "Indicates if the metric is a performance counter metric or not.",
  ).nullish(),
  "isDevOps": z.boolean().describe(
    "Indicates if the metric is visible to DevOps or not.",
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
  "name": z.string().describe(
    "Name of the addsservice-metricmetadata (path parameter metricName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.ADHybridHealthService/addsservices/metricmetadata. Registered at `@swamp/azure/adhybridhealthservice/addsservice-metricmetadata`. */
export const model = {
  type: "@swamp/azure/adhybridhealthservice/addsservice-metricmetadata",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: serviceName, name",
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
        "Microsoft.ADHybridHealthService/addsservices/metricmetadata as last read from Azure",
      schema: MetricMetadata,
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
        "A addsservice-metricmetadata found by list, named from its ARM ID",
      schema: MetricMetadata,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets the service related metric information.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the addsservice-metricmetadata is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List addsservice-metricmetadata resources; each is stored as an item named from its ARM ID. Operations: listMetricMetadata.",
      arguments: z.object({
        listOperation: z.enum(["listMetricMetadata"]).default(
          "listMetricMetadata",
        )
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The metric metadata property filter to apply.",
        ).optional(),
        "perfCounter": z.boolean().describe(
          "Indicates if only performance counter metrics are requested.",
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
