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

// Auto-generated extension model for @swamp/azure/security/iot-security-solution-analytics-model-aggregated-alert
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/iotSecuritySolutions/analyticsModels/aggregatedAlerts.
 *
 * Security Solution Aggregated Alert information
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}/analyticsModels/default/aggregatedAlerts/{aggregatedAlertName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-01",
      "2017-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}/analyticsModels/default/aggregatedAlerts",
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
      "2019-08-01",
      "2017-08-01-preview",
    ],
  },
  "dismiss": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}/analyticsModels/default/aggregatedAlerts/{aggregatedAlertName}/dismiss",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-08-01",
      "2017-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "iotSecuritySolutions/analyticsModels/aggregatedAlerts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}/analyticsModels/default/aggregatedAlerts/{aggregatedAlertName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "solutionName": "solutionName",
      "aggregatedAlertName": "name",
    },
    "knownApiVersions": [
      "2019-08-01",
      "2017-08-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SystemData = z.looseObject({
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const IoTSecurityAggregatedAlertPropertiesTopDevicesListItem = z.looseObject({
  "deviceId": z.string().describe("Name of the device.").nullish(),
  "alertsCount": z.number().int().describe(
    "Number of alerts raised for this device.",
  ).nullish(),
  "lastOccurrence": z.string().describe(
    "Most recent time this alert was raised for this device, on this day.",
  ).nullish(),
});

const IoTSecurityAggregatedAlertProperties = z.looseObject({
  "alertType": z.string().describe("Name of the alert type.").nullish(),
  "alertDisplayName": z.string().describe("Display name of the alert type.")
    .nullish(),
  "aggregatedDateUtc": z.string().describe("Date of detection.").nullish(),
  "vendorName": z.string().describe(
    "Name of the organization that raised the alert.",
  ).nullish(),
  "reportedSeverity": z.string().describe("Assessed alert severity.").nullish(),
  "remediationSteps": z.string().describe("Recommended steps for remediation.")
    .nullish(),
  "description": z.string().describe(
    "Description of the suspected vulnerability and meaning.",
  ).nullish(),
  "count": z.number().int().describe(
    "Number of alerts occurrences within the aggregated time window.",
  ).nullish(),
  "effectedResourceType": z.string().describe(
    "Azure resource ID of the resource that received the alerts.",
  ).nullish(),
  "systemSource": z.string().describe(
    "The type of the alerted resource (Azure, Non-Azure).",
  ).nullish(),
  "actionTaken": z.string().describe("IoT Security solution alert response.")
    .nullish(),
  "logAnalyticsQuery": z.string().describe(
    "Log analytics query for getting the list of affected devices/alerts.",
  ).nullish(),
  "topDevicesList": z.array(
    IoTSecurityAggregatedAlertPropertiesTopDevicesListItem,
  ).describe(
    "10 devices with the highest number of occurrences of this alert type, on this day.",
  ).nullish(),
});

const IoTSecurityAggregatedAlert = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Identifier of the aggregated alert.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": IoTSecurityAggregatedAlertProperties.describe(
    "IoT Security solution aggregated alert details.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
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
  "solutionName": z.string().describe("Path parameter solutionName.")
    .optional(),
  "name": z.string().describe(
    "Name of the iot-security-solution-analytics-model-aggregated-alert (path parameter aggregatedAlertName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Security/iotSecuritySolutions/analyticsModels/aggregatedAlerts. Registered at `@swamp/azure/security/iot-security-solution-analytics-model-aggregated-alert`. */
export const model = {
  type:
    "@swamp/azure/security/iot-security-solution-analytics-model-aggregated-alert",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, solutionName, name",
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
        "Microsoft.Security/iotSecuritySolutions/analyticsModels/aggregatedAlerts as last read from Azure",
      schema: IoTSecurityAggregatedAlert,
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
        "A iot-security-solution-analytics-model-aggregated-alert found by list, named from its ARM ID",
      schema: IoTSecurityAggregatedAlert,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Use this method to get a single the aggregated alert of yours IoT Security solution. This aggregation is performed by alert name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the iot-security-solution-analytics-model-aggregated-alert is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List iot-security-solution-analytics-model-aggregated-alert resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe("Number of results to retrieve.")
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
    "dismiss": {
      description:
        "Use this method to dismiss an aggregated IoT Security Solution Alert.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["dismiss"], "dismiss", args, true),
    },
  },
};
