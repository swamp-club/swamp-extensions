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

// Auto-generated extension model for @swamp/azure/alertsmanagement/alert
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AlertsManagement/alerts.
 *
 * An alert created in alert management service.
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
    "path": "/{scope}/providers/Microsoft.AlertsManagement/alerts/{alertId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-25-preview",
      "2019-03-01",
    ],
  },
  "list:getAll": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.AlertsManagement/alerts",
    "lro": false,
    "query": [
      {
        "arg": "targetResource",
        "wire": "targetResource",
      },
      {
        "arg": "targetResourceType",
        "wire": "targetResourceType",
      },
      {
        "arg": "targetResourceGroup",
        "wire": "targetResourceGroup",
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
        "arg": "alertState",
        "wire": "alertState",
      },
      {
        "arg": "alertRule",
        "wire": "alertRule",
      },
      {
        "arg": "smartGroupId",
        "wire": "smartGroupId",
      },
      {
        "arg": "includeContext",
        "wire": "includeContext",
      },
      {
        "arg": "includeEgressConfig",
        "wire": "includeEgressConfig",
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
      {
        "arg": "select",
        "wire": "select",
      },
      {
        "arg": "timeRange",
        "wire": "timeRange",
      },
      {
        "arg": "customTimeRange",
        "wire": "customTimeRange",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-25-preview",
      "2019-03-01",
    ],
  },
  "changeState": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.AlertsManagement/alerts/{alertId}/changestate",
    "lro": false,
    "query": [
      {
        "arg": "newState",
        "wire": "newState",
      },
    ],
    "bodyFields": [
      {
        "arg": "comments",
        "wire": "comments",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-25-preview",
      "2019-03-01",
    ],
  },
  "getHistory": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.AlertsManagement/alerts/{alertId}/history",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-25-preview",
      "2019-03-01",
    ],
  },
  "getEnrichments": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.AlertsManagement/alerts/{alertId}/enrichments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-25-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AlertsManagement",
    "resourceType": "alerts",
    "instancePath":
      "/{scope}/providers/Microsoft.AlertsManagement/alerts/{alertId}",
    "pathParams": {
      "scope": "scope",
      "alertId": "name",
    },
    "knownApiVersions": [
      "2025-05-25-preview",
      "2019-03-01",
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

const ActionStatus = z.looseObject({
  "isSuppressed": z.boolean().describe(
    "Value indicating whether alert is suppressed.",
  ).nullish(),
});

const Essentials = z.looseObject({
  "severity": z.string().describe(
    "Severity of alert Sev0 being highest and Sev4 being lowest.",
  ).nullish(),
  "signalType": z.string().describe(
    "The type of signal the alert is based on, which could be metrics, logs or activity logs.",
  ).nullish(),
  "alertState": z.string().describe(
    "Alert object state, which can be modified by the user.",
  ).nullish(),
  "monitorCondition": z.string().describe(
    "Can be 'Fired' or 'Resolved', which represents whether the underlying conditions have crossed the defined alert rule thresholds.",
  ).nullish(),
  "targetResource": z.string().describe(
    "Target ARM resource, on which alert got created.",
  ).nullish(),
  "targetResourceName": z.string().describe(
    "Name of the target ARM resource name, on which alert got created.",
  ).nullish(),
  "targetResourceGroup": z.string().describe(
    "Resource group of target ARM resource, on which alert got created.",
  ).nullish(),
  "targetResourceType": z.string().describe(
    "Resource type of target ARM resource, on which alert got created.",
  ).nullish(),
  "monitorService": z.string().describe(
    "Monitor service on which the rule(monitor) is set.",
  ).nullish(),
  "alertRule": z.string().describe(
    "Rule(monitor) which fired alert instance. Depending on the monitor service,  this would be ARM id or name of the rule.",
  ).nullish(),
  "sourceCreatedId": z.string().describe(
    "Unique Id created by monitor service for each alert instance. This could be used to track the issue at the monitor service, in case of Nagios, Zabbix, SCOM etc.",
  ).nullish(),
  "smartGroupId": z.string().describe("Unique Id of the smart group").nullish(),
  "smartGroupingReason": z.string().describe(
    "Verbose reason describing the reason why this alert instance is added to a smart group",
  ).nullish(),
  "startDateTime": z.string().describe(
    "Creation time(ISO-8601 format) of alert instance.",
  ).nullish(),
  "lastModifiedDateTime": z.string().describe(
    "Last modification time(ISO-8601 format) of alert instance.",
  ).nullish(),
  "monitorConditionResolvedDateTime": z.string().describe(
    "Resolved time(ISO-8601 format) of alert instance. This will be updated when monitor service resolves the alert instance because the rule condition is no longer met.",
  ).nullish(),
  "lastModifiedUserName": z.string().describe(
    "User who last modified the alert, in case of monitor service updates user would be 'system', otherwise name of the user.",
  ).nullish(),
  "actionStatus": ActionStatus.describe("Action status").nullish(),
  "description": z.string().describe("Alert description.").nullish(),
});

const AlertProperties = z.looseObject({
  "essentials": Essentials.describe(
    "This object contains consistent fields across different monitor services.",
  ).nullish(),
  "context": z.unknown().describe(
    "Information specific to the monitor service that gives more contextual details about the alert.",
  ).nullish(),
  "egressConfig": z.unknown().describe(
    "Config which would be used for displaying the data in portal.",
  ).nullish(),
  "customProperties": z.record(z.string(), z.string().nullable()).describe(
    "Custom properties that can hold any user defined key-value pairs",
  ).nullish(),
});

const Alert = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Unique ID of an alert instance.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AlertProperties.describe("Alert property bag").nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "scope": z.string().describe(
    "Resource ID this alert applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe("Name of the alert (path parameter alertId).")
    .optional(),
});

/** Swamp extension model for Microsoft.AlertsManagement/alerts. Registered at `@swamp/azure/alertsmanagement/alert`. */
export const model = {
  type: "@swamp/azure/alertsmanagement/alert",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: scope, name",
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
      description: "Microsoft.AlertsManagement/alerts as last read from Azure",
      schema: Alert,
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
      description: "A alert found by list, named from its ARM ID",
      schema: Alert,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get information related to a specific alert. If scope is a deleted resource then please use scope as parent resource of the delete resource. For example if my alert id is '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/virtualMachines/vm1/providers/Microsoft.AlertsManagement/alerts/{alertId}' and 'vm1' is deleted then if you want to get alert by id then use parent resource of scope. So in this example get alert by id call will look like this: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AlertsManagement/alerts/{alertId}'.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the alert is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List alert resources; each is stored as an item named from its ARM ID. Operations: getAll.",
      arguments: z.object({
        listOperation: z.enum(["getAll"]).default("getAll")
          .describe("Which list operation to call"),
        "targetResource": z.string().describe(
          "Filter by target resource( which is full ARM ID) Default value is select all.",
        ).optional(),
        "targetResourceType": z.string().describe(
          "Filter by target resource type. Default value is select all.",
        ).optional(),
        "targetResourceGroup": z.string().describe(
          "Filter by target resource group name. Default value is select all.",
        ).optional(),
        "monitorService": z.string().describe(
          "Filter by monitor service which generates the alert instance. Default value is select all. Known values: Application Insights, ActivityLog Administrative, ActivityLog Security, ActivityLog Recommendation, ActivityLog Policy, ActivityLog Autoscale, Log Analytics, Nagios, Platform, SCOM, ServiceHealth, SmartDetector, VM Insights, Zabbix, Resource Health.",
        ).optional(),
        "monitorCondition": z.string().describe(
          "Filter by monitor condition which is either 'Fired' or 'Resolved'. Default value is to select all. Known values: Fired, Resolved.",
        ).optional(),
        "severity": z.string().describe(
          "Filter by severity.  Default value is select all. Known values: Sev0, Sev1, Sev2, Sev3, Sev4.",
        ).optional(),
        "alertState": z.string().describe(
          "Filter by state of the alert instance. Default value is to select all. Known values: New, Acknowledged, Closed.",
        ).optional(),
        "alertRule": z.string().describe(
          "Filter by specific alert rule.  Default value is to select all.",
        ).optional(),
        "smartGroupId": z.string().describe(
          "Filter the alerts list by the Smart Group Id. Default value is none.",
        ).optional(),
        "includeContext": z.boolean().describe(
          "Include context which has contextual data specific to the monitor service. Default value is false'",
        ).optional(),
        "includeEgressConfig": z.boolean().describe(
          "Include egress config which would be used for displaying the content in portal.  Default value is 'false'.",
        ).optional(),
        "pageCount": z.number().int().describe(
          'Determines number of alerts returned per page in response. Permissible value is between 1 to 250. When the "includeContent"  filter is selected, maximum value allowed is 25. Default value is 25.',
        ).optional(),
        "sortBy": z.string().describe(
          "Sort the query results by input field,  Default value is 'lastModifiedDateTime'. Known values: name, severity, alertState, monitorCondition, targetResource, targetResourceName, targetResourceGroup, targetResourceType, startDateTime, lastModifiedDateTime.",
        ).optional(),
        "sortOrder": z.string().describe(
          "Sort the query results order in either ascending or descending.  Default value is 'desc' for time fields and 'asc' for others. Known values: asc, desc.",
        ).optional(),
        "select": z.string().describe(
          "This filter allows to selection of the fields(comma separated) which would  be part of the essential section. This would allow to project only the  required fields rather than getting entire content.  Default is to fetch all the fields in the essentials section.",
        ).optional(),
        "timeRange": z.string().describe(
          "Filter by time range by below listed values. Default value is 1 day. Known values: 1h, 1d, 7d, 30d.",
        ).optional(),
        "customTimeRange": z.string().describe(
          "Filter by custom time range in the format <start-time>/<end-time>  where time is in (ISO-8601 format)'. Permissible values is within 30 days from  query time. Either timeRange or customTimeRange could be used but not both. Default is none.",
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
      description:
        "Change the state of an alert. If scope is a deleted resource then please use scope as parent resource of the delete resource. For example if my alert id is '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/virtualMachines/vm1/providers/Microsoft.AlertsManagement/alerts/{alertId}' and 'vm1' is deleted then if you want to change state of this particular alert then use parent resource of scope. So in this example change state call will look like this: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AlertsManagement/alerts/{alertId}'.",
      arguments: z.object({
        "newState": z.string().describe(
          "New state of the alert. Known values: New, Acknowledged, Closed.",
        ),
        "comments": z.string().nullish(),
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
        "Get the history of an alert, which captures any monitor condition changes (Fired/Resolved), alert state changes (New/Acknowledged/Closed) and applied action rules for that particular alert. If scope is a deleted resource then please use scope as parent resource of the delete resource. For example if my alert id is '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/virtualMachines/vm1/providers/Microsoft.AlertsManagement/alerts/{alertId}' and 'vm1' is deleted then if you want to get history of this particular alert then use parent resource of scope. So in this example get history call will look like this: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.AlertsManagement/alerts/{alertId}/history'.",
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
    "getEnrichments": {
      description:
        "Get the enrichments of an alert. It returns a collection of one object named default.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getEnrichments"],
          "getEnrichments",
          args,
          false,
        ),
    },
  },
};
