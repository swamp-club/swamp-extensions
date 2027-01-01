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

// Auto-generated extension model for @swamp/azure/workloadmonitor/monitor
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.WorkloadMonitor/monitors.
 *
 * Get the current health status of a monitor of a virtual machine. Optional parameter: $expand (retrieve the monitor's evidence and configuration).
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{providerName}/{resourceCollectionName}/{resourceName}/providers/Microsoft.WorkloadMonitor/monitors/{monitorId}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-01-13-preview",
      "2018-08-31-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceNamespace}/{resourceType}/{resourceName}/providers/Microsoft.WorkloadMonitor/monitors/{monitorId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-08-31-preview",
    ],
    "pathArgs": {
      "resourceNamespace": "providerName",
      "resourceType": "resourceType",
    },
    "spanArgs": [
      "resourceType",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{providerName}/{resourceCollectionName}/{resourceName}/providers/Microsoft.WorkloadMonitor/monitors",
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
      "2020-01-13-preview",
      "2018-08-31-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.WorkloadMonitor",
    "resourceType": "monitors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{providerName}/{resourceCollectionName}/{resourceName}/providers/Microsoft.WorkloadMonitor/monitors/{monitorId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "providerName": "providerName",
      "resourceCollectionName": "resourceCollectionName",
      "resourceName": "resourceName",
      "monitorId": "name",
    },
    "knownApiVersions": [
      "2020-01-13-preview",
      "2018-08-31-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const HealthMonitorProperties = z.looseObject({
  "monitorName": z.string().describe("Human-readable name of the monitor.")
    .nullish(),
  "monitorType": z.string().describe("Type of the monitor.").nullish(),
  "monitoredObject": z.string().describe(
    "Dynamic monitored object of the monitor.",
  ).nullish(),
  "parentMonitorName": z.string().describe("Name of the parent monitor.")
    .nullish(),
  "previousMonitorState": z.string().describe(
    "Previous health state of the monitor.",
  ).nullish(),
  "currentMonitorState": z.string().describe(
    "Current health state of the monitor.",
  ).nullish(),
  "evaluationTimestamp": z.string().describe(
    "Timestamp of the monitor's last health evaluation.",
  ).nullish(),
  "currentStateFirstObservedTimestamp": z.string().describe(
    "Timestamp of the monitor's last health state change.",
  ).nullish(),
  "lastReportedTimestamp": z.string().describe(
    "Timestamp of the monitor's last reported health state.",
  ).nullish(),
  "evidence": z.unknown().describe(
    "Evidence validating the monitor's current health state.",
  ).nullish(),
  "monitorConfiguration": z.unknown().describe(
    "The configuration settings at the time of the monitor's health evaluation.",
  ).nullish(),
});

const HealthMonitor = z.looseObject({
  "id": z.string().describe("The resource Id.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": HealthMonitorProperties.describe(
    "Properties of the monitor's health status.",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({});

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
  "providerName": z.string().describe("Path parameter providerName.")
    .optional(),
  "resourceCollectionName": z.string().describe(
    "Path parameter resourceCollectionName.",
  ).optional(),
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe("Name of the monitor (path parameter monitorId).")
    .optional(),
});

/** Swamp extension model for Microsoft.WorkloadMonitor/monitors. Registered at `@swamp/azure/workloadmonitor/monitor`. */
export const model = {
  type: "@swamp/azure/workloadmonitor/monitor",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description:
        "Descriptions or types updated from the specs; stored attributes need no change",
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
      description: "Microsoft.WorkloadMonitor/monitors as last read from Azure",
      schema: HealthMonitor,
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
      description: "A monitor found by list, named from its ARM ID",
      schema: HealthMonitor,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get the current health status of a monitor of a virtual machine. Optional parameter: $expand (retrieve the monitor's evidence and configuration).",
      arguments: z.object({
        "$expand": z.string().describe(
          "Optionally expand the monitor’s evidence and/or configuration. Example: $expand=evidence,configuration.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the monitor is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Optionally expand the monitor’s evidence and/or configuration. Example: $expand=evidence,configuration.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Monitor's configuration.",
      arguments: z.object({
        "resourceType": z.string().describe(
          "Path parameter resourceType; may contain / (servers/databases).",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List monitor resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "Optionally filter by monitor name. Example: $filter=monitorName eq 'logical-disks|C:|disk-free-space-mb.'",
        ).optional(),
        "$expand": z.string().describe(
          "Optionally expand the monitor’s evidence and/or configuration. Example: $expand=evidence,configuration.",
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
