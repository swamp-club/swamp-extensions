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

// Auto-generated extension model for @swamp/azure/security/iot-security-solution-analytics-model
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/iotSecuritySolutions/analyticsModels.
 *
 * Security analytics of your IoT Security solution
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}/analyticsModels/default",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}/analyticsModels",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "iotSecuritySolutions/analyticsModels",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}/analyticsModels/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "solutionName": "solutionName",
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

const IoTSeverityMetrics = z.looseObject({
  "high": z.number().int().describe(
    "Count of high severity alerts/recommendations.",
  ).nullish(),
  "medium": z.number().int().describe(
    "Count of medium severity alerts/recommendations.",
  ).nullish(),
  "low": z.number().int().describe(
    "Count of low severity alerts/recommendations.",
  ).nullish(),
});

const IoTSecuritySolutionAnalyticsModelPropertiesDevicesMetricsItem = z
  .looseObject({
    "date": z.string().describe(
      "Aggregation of IoT Security solution device alert metrics by date.",
    ).nullish(),
    "devicesMetrics": IoTSeverityMetrics.describe(
      "Device alert count by severity.",
    ).nullish(),
  });

const IoTSecurityAlertedDevice = z.looseObject({
  "deviceId": z.string().describe("Device identifier.").nullish(),
  "alertsCount": z.number().int().describe(
    "Number of alerts raised for this device.",
  ).nullish(),
});

const IoTSecurityDeviceAlert = z.looseObject({
  "alertDisplayName": z.string().describe("Display name of the alert")
    .nullish(),
  "reportedSeverity": z.string().describe("Assessed Alert severity.").nullish(),
  "alertsCount": z.number().int().describe(
    "Number of alerts raised for this alert type.",
  ).nullish(),
});

const IoTSecurityDeviceRecommendation = z.looseObject({
  "recommendationDisplayName": z.string().describe(
    "Display name of the recommendation.",
  ).nullish(),
  "reportedSeverity": z.string().describe("Assessed recommendation severity.")
    .nullish(),
  "devicesCount": z.number().int().describe(
    "Number of devices with this recommendation.",
  ).nullish(),
});

const IoTSecuritySolutionAnalyticsModelProperties = z.looseObject({
  "metrics": IoTSeverityMetrics.describe(
    "Security analytics of your IoT Security solution.",
  ).nullish(),
  "unhealthyDeviceCount": z.number().int().describe(
    "Number of unhealthy devices within your IoT Security solution.",
  ).nullish(),
  "devicesMetrics": z.array(
    IoTSecuritySolutionAnalyticsModelPropertiesDevicesMetricsItem,
  ).describe("List of device metrics by the aggregation date.").nullish(),
  "topAlertedDevices": z.array(IoTSecurityAlertedDevice).describe(
    "List of the 3 devices with the most alerts.",
  ).nullish(),
  "mostPrevalentDeviceAlerts": z.array(IoTSecurityDeviceAlert).describe(
    "List of the 3 most prevalent device alerts.",
  ).nullish(),
  "mostPrevalentDeviceRecommendations": z.array(IoTSecurityDeviceRecommendation)
    .describe("List of the 3 most prevalent device recommendations.").nullish(),
});

const IoTSecuritySolutionAnalyticsModel = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": IoTSecuritySolutionAnalyticsModelProperties.describe(
    "Security Solution  Aggregated Alert data",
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
  "solutionName": z.string().describe("Path parameter solutionName.")
    .optional(),
});

/** Swamp extension model for Microsoft.Security/iotSecuritySolutions/analyticsModels. Registered at `@swamp/azure/security/iot-security-solution-analytics-model`. */
export const model = {
  type: "@swamp/azure/security/iot-security-solution-analytics-model",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, solutionName",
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
        "Microsoft.Security/iotSecuritySolutions/analyticsModels as last read from Azure",
      schema: IoTSecuritySolutionAnalyticsModel,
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
        "A iot-security-solution-analytics-model found by list, named from its ARM ID",
      schema: IoTSecuritySolutionAnalyticsModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Use this method to get IoT Security Analytics metrics.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the iot-security-solution-analytics-model is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List iot-security-solution-analytics-model resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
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
