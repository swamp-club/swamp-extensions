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

// Auto-generated extension model for @swamp/azure/alertsmanagement/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AlertsManagement operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "previewAlertRule": {
    "verb": "POST",
    "path":
      "/{resourceId}/providers/Microsoft.AlertsManagement/previewAlertRule",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "location",
        "wire": "location",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01-preview",
    ],
    "pathArgs": {
      "resourceId": "resourceId",
    },
  },
  "listByResource": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.AlertsManagement/alertRuleRecommendations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01-preview",
      "2023-01-01-preview",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "getSummary": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.AlertsManagement/alertsSummary",
    "lro": false,
    "query": [
      {
        "arg": "groupby",
        "wire": "groupby",
      },
      {
        "arg": "includeSmartGroupsCount",
        "wire": "includeSmartGroupsCount",
      },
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
    "pathArgs": {
      "scope": "scope",
    },
  },
  "metaData": {
    "verb": "GET",
    "path": "/providers/Microsoft.AlertsManagement/alertsMetaData",
    "lro": false,
    "query": [
      {
        "arg": "identifier",
        "wire": "identifier",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-25-preview",
      "2019-05-05-preview",
      "2019-03-01",
    ],
  },
  "listByTenant": {
    "verb": "GET",
    "path": "/providers/Microsoft.AlertsManagement/tenantActivityLogAlerts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-04-01-preview",
    ],
  },
  "listByTargetType": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AlertsManagement/alertRuleRecommendations",
    "lro": false,
    "query": [
      {
        "arg": "targetType",
        "wire": "targetType",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01-preview",
      "2023-01-01-preview",
    ],
  },
  "alertsGetSummary": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AlertsManagement/alertsSummary",
    "lro": false,
    "query": [
      {
        "arg": "groupby",
        "wire": "groupby",
      },
      {
        "arg": "includeSmartGroupsCount",
        "wire": "includeSmartGroupsCount",
      },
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
      "2019-05-05-preview",
      "2018-11-02-privatepreview",
      "2018-05-05-preview",
      "2018-05-05",
    ],
  },
  "startMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AlertsManagement/migrateFromSmartDetection",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "scope",
        "wire": "scope",
      },
      {
        "arg": "actionGroupCreationPolicy",
        "wire": "actionGroupCreationPolicy",
      },
      {
        "arg": "customActionGroupName",
        "wire": "customActionGroupName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-01-01-preview",
    ],
  },
  "operationsPreviewAlertRule": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AlertsManagement/previewAlertRule",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "location",
        "wire": "location",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "previewAlertRule": {
    "provider": "Microsoft.AlertsManagement",
    "resourceType": "previewAlertRule",
    "instancePath": "/providers/Microsoft.AlertsManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-07-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByResource": {
    "provider": "Microsoft.AlertsManagement",
    "resourceType": "alertRuleRecommendations",
    "instancePath": "/providers/Microsoft.AlertsManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-08-01-preview",
      "2023-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "getSummary": {
    "provider": "Microsoft.AlertsManagement",
    "resourceType": "alertsSummary",
    "instancePath": "/providers/Microsoft.AlertsManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-05-25-preview",
      "2019-03-01",
    ],
    "fieldVersions": [],
  },
  "metaData": {
    "provider": "Microsoft.AlertsManagement",
    "resourceType": "alertsMetaData",
    "instancePath": "/providers/Microsoft.AlertsManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-05-25-preview",
      "2019-05-05-preview",
      "2019-03-01",
    ],
    "fieldVersions": [],
  },
  "listByTenant": {
    "provider": "Microsoft.AlertsManagement",
    "resourceType": "tenantActivityLogAlerts",
    "instancePath": "/providers/Microsoft.AlertsManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByTargetType": {
    "provider": "Microsoft.AlertsManagement",
    "resourceType": "alertRuleRecommendations",
    "instancePath": "/providers/Microsoft.AlertsManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-08-01-preview",
      "2023-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "alertsGetSummary": {
    "provider": "Microsoft.AlertsManagement",
    "resourceType": "alertsSummary",
    "instancePath": "/providers/Microsoft.AlertsManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-05-05-preview",
      "2018-11-02-privatepreview",
      "2018-05-05-preview",
      "2018-05-05",
    ],
    "fieldVersions": [],
  },
  "startMigration": {
    "provider": "Microsoft.AlertsManagement",
    "resourceType": "migrateFromSmartDetection",
    "instancePath": "/providers/Microsoft.AlertsManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "operationsPreviewAlertRule": {
    "provider": "Microsoft.AlertsManagement",
    "resourceType": "previewAlertRule",
    "instancePath": "/providers/Microsoft.AlertsManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-05-01-preview",
    ],
    "fieldVersions": [],
  },
};

const LogAlertRuleDimensionInput = z.object({
  "name": z.string().describe("Name of the dimension"),
  "operator": z.string().describe(
    "Operator for dimension values Known values: Include, Exclude.",
  ),
  "values": z.array(z.string()).describe("List of dimension values"),
});

const LogAlertRuleConditionFailingPeriodsInput = z.object({
  "numberOfEvaluationPeriods": z.number().int().describe(
    "The number of aggregated lookback points. The lookback time window is calculated based on the aggregation granularity (windowSize) and the selected number of aggregated points. Default value is 1",
  ).nullish(),
  "minFailingPeriodsToAlert": z.number().int().describe(
    "The number of violations to trigger an alert. Should be smaller or equal to numberOfEvaluationPeriods. Default value is 1",
  ).nullish(),
});

const LogAlertRuleConditionInput = z.object({
  "criterionType": z.string().describe(
    "Specifies the type of threshold criteria Known values: StaticThresholdCriterion, DynamicThresholdCriterion.",
  ).nullish(),
  "query": z.string().describe("KQL log query alert").nullish(),
  "timeAggregation": z.string().describe(
    "Aggregation type. Relevant and required only for rules of the kind LogAlert. Known values: Count, Average, Minimum, Maximum, Total.",
  ).nullish(),
  "metricMeasureColumn": z.string().describe(
    "The column containing the metric measure number. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "resourceIdColumn": z.string().describe(
    "The column containing the resource id. The content of the column must be a uri formatted as resource id. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "dimensions": z.array(LogAlertRuleDimensionInput).describe(
    "List of Dimensions conditions",
  ).nullish(),
  "operator": z.string().describe(
    "The criteria operator. Relevant and required only for rules of the kind LogAlert. Known values: Equals, GreaterThan, GreaterThanOrEqual, LessThan, LessThanOrEqual, GreaterOrLessThan.",
  ).nullish(),
  "threshold": z.number().describe(
    "the criteria threshold value that activates the alert. Relevant and required only for static threshold rules of the kind LogAlert.",
  ).nullish(),
  "alertSensitivity": z.string().describe(
    "The extent of deviation required to trigger an alert. Allowed values are 'Low', 'Medium' and 'High'. This will affect how tight the threshold is to the metric series pattern. Relevant and required only for dynamic threshold rules of the kind LogAlert.",
  ).nullish(),
  "ignoreDataBefore": z.string().describe(
    "Use this option to set the date from which to start learning the metric historical data and calculate the dynamic thresholds (in ISO8601 format). Relevant only for dynamic threshold rules of the kind LogAlert.",
  ).nullish(),
  "failingPeriods": LogAlertRuleConditionFailingPeriodsInput.describe(
    "The minimum number of violations required within the selected lookback time window required to raise an alert. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "metricName": z.string().describe(
    "The name of the metric to be sent. Relevant and required only for rules of the kind LogToMetric.",
  ).nullish(),
});

const LogAlertRuleCriteriaInput = z.object({
  "allOf": z.array(LogAlertRuleConditionInput).describe(
    "A list of conditions to evaluate against the specified scopes",
  ).nullish(),
});

const LogAlertRulePropertiesInput = z.object({
  "description": z.string().describe(
    "The description of the scheduled query rule.",
  ).nullish(),
  "displayName": z.string().describe("The display name of the alert rule")
    .nullish(),
  "severity": z.union([
    z.number().int(),
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
  ]).describe(
    "Severity of the alert. Should be an integer between [0-4]. Value of 0 is severest. Relevant and required only for rules of the kind LogAlert.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "The flag which indicates whether this scheduled query rule is enabled. Value should be true or false",
  ).nullish(),
  "scopes": z.array(z.string()).describe(
    "The list of resource id's that this scheduled query rule is scoped to.",
  ).nullish(),
  "evaluationFrequency": z.string().describe(
    "How often the scheduled query rule is evaluated represented in ISO 8601 duration format. Relevant and required only for rules of the kind LogAlert.",
  ).nullish(),
  "windowSize": z.string().describe(
    "The period of time (in ISO 8601 duration format) on which the Alert query will be executed (bin size). Relevant and required only for rules of the kind LogAlert.",
  ).nullish(),
  "overrideQueryTimeRange": z.string().describe(
    "If specified then overrides the query time range (default is WindowSize*NumberOfEvaluationPeriods). Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "targetResourceTypes": z.array(z.string()).describe(
    "List of resource type of the target resource(s) on which the alert is created/updated. For example if the scope is a resource group and targetResourceTypes is Microsoft.Compute/virtualMachines, then a different alert will be fired for each virtual machine in the resource group which meet the alert criteria. Relevant only for rules of the kind LogAlert",
  ).nullish(),
  "criteria": LogAlertRuleCriteriaInput.describe(
    "The rule criteria that defines the conditions of the scheduled query rule.",
  ).nullish(),
});

const LogAlertRuleResourceInput = z.object({
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ),
  "kind": z.string().describe(
    "Indicates the type of scheduled query rule. The default is LogAlert. Known values: LogAlert, EventLogAlert, LogToMetric.",
  ).nullish(),
  "properties": LogAlertRulePropertiesInput.describe(
    "The rule properties of the resource.",
  ),
});

const PreviewAlertRuleRequestPropertiesInput = z.object({
  "timespan": z.string().describe(
    "Specifies the timespan of the preview in ISO 8601 duration format.",
  ),
  "scheduledQueryRuleProperties": LogAlertRuleResourceInput.describe(
    "The properties of the alert rule to preview.",
  ).nullish(),
});

const LogAlertRuleDimensionInput2 = z.object({
  "name": z.string().describe("Name of the dimension"),
  "operator": z.string().describe(
    "Operator for dimension values Known values: Include, Exclude.",
  ),
  "values": z.array(z.string()).describe("List of dimension values"),
});

const LogAlertRuleConditionInput2 = z.object({
  "criterionType": z.string().describe(
    "Specifies the type of threshold criteria Known values: StaticThresholdCriterion, DynamicThresholdCriterion.",
  ).nullish(),
  "query": z.string().describe("KQL log query alert").nullish(),
  "timeAggregation": z.string().describe(
    "Aggregation type. Relevant and required only for rules of the kind LogAlert. Known values: Count, Average, Minimum, Maximum, Total.",
  ).nullish(),
  "metricMeasureColumn": z.string().describe(
    "The column containing the metric measure number. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "resourceIdColumn": z.string().describe(
    "The column containing the resource id. The content of the column must be a uri formatted as resource id. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "dimensions": z.array(LogAlertRuleDimensionInput2).describe(
    "List of Dimensions conditions",
  ).nullish(),
  "operator": z.string().describe(
    "The criteria operator. Relevant and required only for rules of the kind LogAlert. Known values: Equals, GreaterThan, GreaterThanOrEqual, LessThan, LessThanOrEqual, GreaterOrLessThan.",
  ).nullish(),
  "threshold": z.number().describe(
    "the criteria threshold value that activates the alert. Relevant and required only for static threshold rules of the kind LogAlert.",
  ).nullish(),
  "alertSensitivity": z.string().describe(
    "The extent of deviation required to trigger an alert. Allowed values are 'Low', 'Medium' and 'High'. This will affect how tight the threshold is to the metric series pattern. Relevant and required only for dynamic threshold rules of the kind LogAlert.",
  ).nullish(),
  "ignoreDataBefore": z.string().describe(
    "Use this option to set the date from which to start learning the metric historical data and calculate the dynamic thresholds (in ISO8601 format). Relevant only for dynamic threshold rules of the kind LogAlert.",
  ).nullish(),
  "failingPeriods": z.object({
    "numberOfEvaluationPeriods": z.number().int().describe(
      "The number of aggregated lookback points. The lookback time window is calculated based on the aggregation granularity (windowSize) and the selected number of aggregated points. Default value is 1",
    ).nullish(),
    "minFailingPeriodsToAlert": z.number().int().describe(
      "The number of violations to trigger an alert. Should be smaller or equal to numberOfEvaluationPeriods. Default value is 1",
    ).nullish(),
  }).describe(
    "The minimum number of violations required within the selected lookback time window required to raise an alert. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "metricName": z.string().describe(
    "The name of the metric to be sent. Relevant and required only for rules of the kind LogToMetric.",
  ).nullish(),
});

const LogAlertRuleCriteriaInput2 = z.object({
  "allOf": z.array(LogAlertRuleConditionInput2).describe(
    "A list of conditions to evaluate against the specified scopes",
  ).nullish(),
});

const LogAlertRuleResolveConfigurationInput = z.object({
  "autoResolved": z.boolean().describe(
    "The flag that indicates whether or not to auto resolve a fired alert.",
  ).nullish(),
  "timeToResolve": z.string().describe(
    "The duration a rule must evaluate as healthy before the fired alert is automatically resolved represented in ISO 8601 duration format.",
  ).nullish(),
});

const LogAlertRulePropertiesInput2 = z.object({
  "description": z.string().describe(
    "The description of the scheduled query rule.",
  ).nullish(),
  "displayName": z.string().describe("The display name of the alert rule")
    .nullish(),
  "severity": z.number().int().describe(
    "Severity of the alert. Should be an integer between [0-4]. Value of 0 is severest. Relevant and required only for rules of the kind LogAlert.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "The flag which indicates whether this scheduled query rule is enabled. Value should be true or false",
  ).nullish(),
  "scopes": z.array(z.string()).describe(
    "The list of resource id's that this scheduled query rule is scoped to.",
  ).nullish(),
  "evaluationFrequency": z.string().describe(
    "How often the scheduled query rule is evaluated represented in ISO 8601 duration format. Relevant and required only for rules of the kind LogAlert.",
  ).nullish(),
  "windowSize": z.string().describe(
    "The period of time (in ISO 8601 duration format) on which the Alert query will be executed (bin size). Relevant and required only for rules of the kind LogAlert.",
  ).nullish(),
  "overrideQueryTimeRange": z.string().describe(
    "If specified then overrides the query time range (default is WindowSize*NumberOfEvaluationPeriods). Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "targetResourceTypes": z.array(z.string()).describe(
    "List of resource type of the target resource(s) on which the alert is created/updated. For example if the scope is a resource group and targetResourceTypes is Microsoft.Compute/virtualMachines, then a different alert will be fired for each virtual machine in the resource group which meet the alert criteria. Relevant only for rules of the kind LogAlert",
  ).nullish(),
  "criteria": LogAlertRuleCriteriaInput2.describe(
    "The rule criteria that defines the conditions of the scheduled query rule.",
  ).nullish(),
  "muteActionsDuration": z.string().describe(
    "Mute actions for the chosen period of time (in ISO 8601 duration format) after the alert is fired. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "autoMitigate": z.boolean().describe(
    "The flag that indicates whether the alert should be automatically resolved or not. The default is true. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "resolveConfiguration": LogAlertRuleResolveConfigurationInput.describe(
    "Defines the configuration for resolving fired alerts. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
});

const LogAlertRuleResourceInput2 = z.object({
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ),
  "kind": z.string().describe(
    "Indicates the type of scheduled query rule. The default is LogAlert. Known values: LogAlert, EventLogAlert, LogToMetric.",
  ).nullish(),
  "properties": LogAlertRulePropertiesInput2.describe(
    "The rule properties of the resource.",
  ),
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
});

/** Swamp extension model for Microsoft.AlertsManagement operations. Registered at `@swamp/azure/alertsmanagement/provider`. */
export const model = {
  type: "@swamp/azure/alertsmanagement/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "previewAlertRule": {
      description:
        "Retrieves the results of a simulated historical execution of an alert rule",
      arguments: z.object({
        "resourceId": z.string().describe("Path parameter resourceId."),
        "location": z.string().describe("The location of the rule resource.")
          .nullish(),
        "properties": PreviewAlertRuleRequestPropertiesInput.nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["previewAlertRule"],
          OPS["previewAlertRule"],
          "previewAlertRule",
          args,
          false,
        ),
    },
    "listByResource": {
      description: "Retrieve alert rule recommendations for a resource.",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByResource"],
          OPS["listByResource"],
          "listByResource",
          args,
          false,
        ),
    },
    "getSummary": {
      description:
        "Get a summarized count of your alerts grouped by various parameters (e.g. grouping by 'Severity' returns the count of alerts for each severity).",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "groupby": z.string().describe(
          "This parameter allows the result set to be grouped by input fields. For example, groupby=severity,alertstate. Known values: severity, alertState, monitorCondition, monitorService, signalType, alertRule.",
        ),
        "includeSmartGroupsCount": z.boolean().describe(
          "Include count of the SmartGroups as part of the summary. Default value is 'false'.",
        ).optional(),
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
        "timeRange": z.string().describe(
          "Filter by time range by below listed values. Default value is 1 day. Known values: 1h, 1d, 7d, 30d.",
        ).optional(),
        "customTimeRange": z.string().describe(
          "Filter by custom time range in the format <start-time>/<end-time>  where time is in (ISO-8601 format)'. Permissible values is within 30 days from  query time. Either timeRange or customTimeRange could be used but not both. Default is none.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getSummary"],
          OPS["getSummary"],
          "getSummary",
          args,
          false,
        ),
    },
    "metaData": {
      description:
        "List alerts meta data information based on value of identifier parameter.",
      arguments: z.object({
        "identifier": z.string().describe(
          "Identification of the information to be retrieved by API call. Known values: MonitorServiceList.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["metaData"],
          OPS["metaData"],
          "metaData",
          args,
          false,
        ),
    },
    "listByTenant": {
      description:
        "Get a list of all Tenant Activity Log Alert rules in the tenant.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByTenant"],
          OPS["listByTenant"],
          "listByTenant",
          args,
          false,
        ),
    },
    "listByTargetType": {
      description: "Retrieve alert rule recommendations for a target type.",
      arguments: z.object({
        "targetType": z.string().describe("The recommendations target type."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByTargetType"],
          OPS["listByTargetType"],
          "listByTargetType",
          args,
          false,
        ),
    },
    "alertsGetSummary": {
      description:
        "Get a summarized count of your alerts grouped by various parameters (e.g. grouping by 'Severity' returns the count of alerts for each severity).",
      arguments: z.object({
        "groupby": z.string().describe(
          "This parameter allows the result set to be grouped by input fields (Maximum 2 comma separated fields supported). For example, groupby=severity or groupby=severity,alertstate. Known values: severity, alertState, monitorCondition, monitorService, signalType, alertRule.",
        ),
        "includeSmartGroupsCount": z.boolean().describe(
          "Include count of the SmartGroups as part of the summary. Default value is 'false'.",
        ).optional(),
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
          "Filter by monitor service which generates the alert instance. Default value is select all. Known values: Application Insights, ActivityLog Administrative, ActivityLog Security, ActivityLog Recommendation, ActivityLog Policy, ActivityLog Autoscale, Log Analytics, Nagios, Platform, SCOM, ServiceHealth, SmartDetector, VM Insights, Zabbix.",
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
        "timeRange": z.string().describe(
          "Filter by time range by below listed values. Default value is 1 day. Known values: 1h, 1d, 7d, 30d.",
        ).optional(),
        "customTimeRange": z.string().describe(
          "Filter by custom time range in the format <start-time>/<end-time>  where time is in (ISO-8601 format)'. Permissible values is within 30 days from  query time. Either timeRange or customTimeRange could be used but not both. Default is none.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["alertsGetSummary"],
          OPS["alertsGetSummary"],
          "alertsGetSummary",
          args,
          false,
        ),
    },
    "startMigration": {
      description:
        "Starts an asynchronous migration process of Smart Detection to smart alerts in an Application Insights resource. Use the HTTP address in the response location header to GET the status of the migration process.",
      arguments: z.object({
        "scope": z.array(z.string()).describe(
          "The list of resource IDs that the requested migration should be performed on.",
        ).nullish(),
        "actionGroupCreationPolicy": z.string().describe(
          "The policy for migrating the email settings in the Smart Detection Rules into action groups. If not specified, 'Auto' policy is used. Known values: Custom, Auto.",
        ).nullish(),
        "customActionGroupName": z.string().describe(
          "A custom name of an existing action group to attach to the created alert rules. Required only when actionGroupCreationPolicy is set to 'Custom'.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["startMigration"],
          OPS["startMigration"],
          "startMigration",
          args,
          false,
        ),
    },
    "operationsPreviewAlertRule": {
      description:
        "Retrieves the results of a simulated historical execution of an alert rule",
      arguments: z.object({
        "location": z.string().describe("The location of the rule resource.")
          .nullish(),
        "properties": z.object({
          "lookbackPeriod": z.string().describe(
            "Specifies the lookback of the preview in ISO 8601 duration format.",
          ),
          "scheduledQueryRuleProperties": LogAlertRuleResourceInput2.describe(
            "The properties of the alert rule to preview.",
          ).nullish(),
        }).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["operationsPreviewAlertRule"],
          OPS["operationsPreviewAlertRule"],
          "operationsPreviewAlertRule",
          args,
          false,
        ),
    },
  },
};
