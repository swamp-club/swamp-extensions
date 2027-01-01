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

// Auto-generated extension model for @swamp/azure/alertsmanagement/smart-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AlertsManagement/smartGroups.
 *
 * Get information related to a specific Smart Group.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AlertsManagement/smartGroups/{smartGroupId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-05-preview",
      "2018-11-02-privatepreview",
      "2018-05-05-preview",
      "2018-05-05",
    ],
  },
  "list:getAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AlertsManagement/smartGroups",
    "lro": false,
    "query": [
      {
        "arg": "targetResource",
        "wire": "targetResource",
      },
      {
        "arg": "targetResourceGroup",
        "wire": "targetResourceGroup",
      },
      {
        "arg": "targetResourceType",
        "wire": "targetResourceType",
      },
      {
        "arg": "monitorService",
        "wire": "monitorService",
      },
      {
        "arg": "monitorCondition",
        "wire": "monitorCondition",
      },
      {
        "arg": "severity",
        "wire": "severity",
      },
      {
        "arg": "smartGroupState",
        "wire": "smartGroupState",
      },
      {
        "arg": "timeRange",
        "wire": "timeRange",
      },
      {
        "arg": "pageCount",
        "wire": "pageCount",
      },
      {
        "arg": "sortBy",
        "wire": "sortBy",
      },
      {
        "arg": "sortOrder",
        "wire": "sortOrder",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-05-preview",
      "2018-11-02-privatepreview",
      "2018-05-05-preview",
      "2018-05-05",
    ],
  },
  "changeState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AlertsManagement/smartGroups/{smartGroupId}/changeState",
    "lro": false,
    "query": [
      {
        "arg": "newState",
        "wire": "newState",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-05-preview",
      "2018-11-02-privatepreview",
      "2018-05-05-preview",
      "2018-05-05",
    ],
  },
  "getHistory": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AlertsManagement/smartGroups/{smartGroupId}/history",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-05-preview",
      "2018-11-02-privatepreview",
      "2018-05-05-preview",
      "2018-05-05",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AlertsManagement",
    "resourceType": "smartGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AlertsManagement/smartGroups/{smartGroupId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "smartGroupId": "name",
    },
    "knownApiVersions": [
      "2019-05-05-preview",
      "2018-11-02-privatepreview",
      "2018-05-05-preview",
      "2018-05-05",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SmartGroupAggregatedProperty = z.looseObject({
  "name": z.string().describe("Name of the type.").nullish(),
  "count": z.number().int().describe("Total number of items of type.")
    .nullish(),
});

const SmartGroupProperties = z.looseObject({
  "alertsCount": z.number().int().describe(
    "Total number of alerts in smart group",
  ).nullish(),
  "smartGroupState": z.string().describe("Smart group state").nullish(),
  "severity": z.string().describe(
    "Severity of smart group is the highest(Sev0 >... > Sev4) severity of all the alerts in the group.",
  ).nullish(),
  "startDateTime": z.string().describe(
    "Creation time of smart group. Date-Time in ISO-8601 format.",
  ).nullish(),
  "lastModifiedDateTime": z.string().describe(
    "Last updated time of smart group. Date-Time in ISO-8601 format.",
  ).nullish(),
  "lastModifiedUserName": z.string().describe("Last modified by user name.")
    .nullish(),
  "resources": z.array(SmartGroupAggregatedProperty).describe(
    "Summary of target resources in the smart group",
  ).nullish(),
  "resourceTypes": z.array(SmartGroupAggregatedProperty).describe(
    "Summary of target resource types in the smart group",
  ).nullish(),
  "resourceGroups": z.array(SmartGroupAggregatedProperty).describe(
    "Summary of target resource groups in the smart group",
  ).nullish(),
  "monitorServices": z.array(SmartGroupAggregatedProperty).describe(
    "Summary of monitorServices in the smart group",
  ).nullish(),
  "monitorConditions": z.array(SmartGroupAggregatedProperty).describe(
    "Summary of monitorConditions in the smart group",
  ).nullish(),
  "alertStates": z.array(SmartGroupAggregatedProperty).describe(
    "Summary of alertStates in the smart group",
  ).nullish(),
  "alertSeverities": z.array(SmartGroupAggregatedProperty).describe(
    "Summary of alertSeverities in the smart group",
  ).nullish(),
  "nextLink": z.string().describe(
    "The URI to fetch the next page of alerts. Call ListNext() with this URI to fetch the next page alerts.",
  ).nullish(),
});

const SmartGroup = z.looseObject({
  "id": z.string().describe("Azure resource Id").nullish(),
  "type": z.string().describe("Azure resource type").nullish(),
  "name": z.string().describe("Azure resource name").nullish(),
  "properties": SmartGroupProperties.describe("Properties of smart group.")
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
  "name": z.string().describe(
    "Name of the smart-group (path parameter smartGroupId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.AlertsManagement/smartGroups. Registered at `@swamp/azure/alertsmanagement/smart-group`. */
export const model = {
  type: "@swamp/azure/alertsmanagement/smart-group",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, name",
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
        "Microsoft.AlertsManagement/smartGroups as last read from Azure",
      schema: SmartGroup,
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
      description: "A smart-group found by list, named from its ARM ID",
      schema: SmartGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get information related to a specific Smart Group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the smart-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List smart-group resources; each is stored as an item named from its ARM ID. Operations: getAll.",
      arguments: z.object({
        listOperation: z.enum(["getAll"]).default("getAll")
          .describe("Which list operation to call"),
        "targetResource": z.string().describe(
          "Filter by target resource( which is full ARM ID) Default value is select all.",
        ).optional(),
        "targetResourceGroup": z.string().describe(
          "Filter by target resource group name. Default value is select all.",
        ).optional(),
        "targetResourceType": z.string().describe(
          "Filter by target resource type. Default value is select all.",
        ).optional(),
        "monitorService": z.string().describe(
          "Filter by monitor service which generates the alert instance. Default value is select all. Known values: Application Insights, ActivityLog Administrative, ActivityLog Security, ActivityLog Recommendation, ActivityLog Policy, ActivityLog Autoscale, Log Analytics, Nagios, Platform, SCOM, ServiceHealth, SmartDetector, VM Insights, Zabbix.",
        ).optional(),
        "monitorCondition": z.string().describe(
          "Filter by monitor condition which is either 'Fired' or 'Resolved'. Default value is to select all. Known values: Fired, Resolved.",
        ).optional(),
        "severity": z.string().describe(
          "Filter by severity.  Default value is select all. Known values: Sev0, Sev1, Sev2, Sev3, Sev4.",
        ).optional(),
        "smartGroupState": z.string().describe(
          "Filter by state of the smart group. Default value is to select all. Known values: New, Acknowledged, Closed.",
        ).optional(),
        "timeRange": z.string().describe(
          "Filter by time range by below listed values. Default value is 1 day. Known values: 1h, 1d, 7d, 30d.",
        ).optional(),
        "pageCount": z.number().int().describe(
          'Determines number of alerts returned per page in response. Permissible value is between 1 to 250. When the "includeContent"  filter is selected, maximum value allowed is 25. Default value is 25.',
        ).optional(),
        "sortBy": z.string().describe(
          "Sort the query results by input field. Default value is sort by 'lastModifiedDateTime'. Known values: alertsCount, state, severity, startDateTime, lastModifiedDateTime.",
        ).optional(),
        "sortOrder": z.string().describe(
          "Sort the query results order in either ascending or descending.  Default value is 'desc' for time fields and 'asc' for others. Known values: asc, desc.",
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
    "changeState": {
      description: "Change the state of a Smart Group.",
      arguments: z.object({
        "newState": z.string().describe(
          "New state of the alert. Known values: New, Acknowledged, Closed.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["changeState"],
          "changeState",
          args,
          true,
        ),
    },
    "getHistory": {
      description:
        "Get the history a smart group, which captures any Smart Group state changes (New/Acknowledged/Closed) .",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getHistory"],
          "getHistory",
          args,
          false,
        ),
    },
  },
};
