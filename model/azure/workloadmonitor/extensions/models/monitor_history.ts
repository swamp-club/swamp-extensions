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

// Auto-generated extension model for @swamp/azure/workloadmonitor/monitor-history
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.WorkloadMonitor/monitors/history.
 *
 * Get the health state change of a monitor of a virtual machine at the provided timestamp. Optional parameter: $expand (retrieve the monitor's evidence and configuration).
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{providerName}/{resourceCollectionName}/{resourceName}/providers/Microsoft.WorkloadMonitor/monitors/{monitorId}/history/{timestampUnix}",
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
    ],
  },
  "list:listStateChanges": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{providerName}/{resourceCollectionName}/{resourceName}/providers/Microsoft.WorkloadMonitor/monitors/{monitorId}/history",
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
      {
        "arg": "startTimestampUtc",
        "wire": "startTimestampUtc",
      },
      {
        "arg": "endTimestampUtc",
        "wire": "endTimestampUtc",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-01-13-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.WorkloadMonitor",
    "resourceType": "monitors/history",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{providerName}/{resourceCollectionName}/{resourceName}/providers/Microsoft.WorkloadMonitor/monitors/{monitorId}/history/{timestampUnix}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "providerName": "providerName",
      "resourceCollectionName": "resourceCollectionName",
      "resourceName": "resourceName",
      "monitorId": "monitorId",
      "timestampUnix": "name",
    },
    "knownApiVersions": [
      "2020-01-13-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const HealthMonitorStateChangeProperties = z.looseObject({
  "monitorName": z.string().describe("Human-readable name of the monitor.")
    .nullish(),
  "monitorType": z.string().describe("Type of the monitor.").nullish(),
  "monitoredObject": z.string().describe(
    "Dynamic monitored object of the monitor.",
  ).nullish(),
  "evaluationTimestamp": z.string().describe(
    "Timestamp of the monitor's last health evaluation.",
  ).nullish(),
  "currentStateFirstObservedTimestamp": z.string().describe(
    "Timestamp of the monitor's last health state change.",
  ).nullish(),
  "previousMonitorState": z.string().describe(
    "Previous health state of the monitor.",
  ).nullish(),
  "currentMonitorState": z.string().describe(
    "Current health state of the monitor.",
  ).nullish(),
  "evidence": z.unknown().describe(
    "Evidence validating the monitor's current health state.",
  ).nullish(),
  "monitorConfiguration": z.unknown().describe(
    "The configuration settings at the time of the monitor's health evaluation.",
  ).nullish(),
});

const HealthMonitorStateChange = z.looseObject({
  "id": z.string().describe("The resource Id.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": HealthMonitorStateChangeProperties.describe(
    "Properties of the monitor's state change.",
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "providerName": z.string().describe("Path parameter providerName.")
    .optional(),
  "resourceCollectionName": z.string().describe(
    "Path parameter resourceCollectionName.",
  ).optional(),
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "monitorId": z.string().describe("Path parameter monitorId.").optional(),
  "name": z.string().describe(
    "Name of the monitor-history (path parameter timestampUnix).",
  ).optional(),
});

/** Swamp extension model for Microsoft.WorkloadMonitor/monitors/history. Registered at `@swamp/azure/workloadmonitor/monitor-history`. */
export const model = {
  type: "@swamp/azure/workloadmonitor/monitor-history",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, providerName, resourceCollectionName, resourceName, monitorId, name",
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
        "Microsoft.WorkloadMonitor/monitors/history as last read from Azure",
      schema: HealthMonitorStateChange,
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
      description: "A monitor-history found by list, named from its ARM ID",
      schema: HealthMonitorStateChange,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get the health state change of a monitor of a virtual machine at the provided timestamp. Optional parameter: $expand (retrieve the monitor's evidence and configuration).",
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
        "Refresh stored state from Azure; records notFound when the monitor-history is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Optionally expand the monitor’s evidence and/or configuration. Example: $expand=evidence,configuration.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List monitor-history resources; each is stored as an item named from its ARM ID. Operations: listStateChanges.",
      arguments: z.object({
        listOperation: z.enum(["listStateChanges"]).default("listStateChanges")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "Optionally filter by heartbeat condition. Example: $filter=isHeartbeat eq false.",
        ).optional(),
        "$expand": z.string().describe(
          "Optionally expand the monitor’s evidence and/or configuration. Example: $expand=evidence,configuration.",
        ).optional(),
        "startTimestampUtc": z.string().describe(
          "The start of the time window.",
        ).optional(),
        "endTimestampUtc": z.string().describe("The end of the time window.")
          .optional(),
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
