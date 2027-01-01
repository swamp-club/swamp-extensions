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

// Auto-generated extension model for @swamp/azure/insights/scheduled-query-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/scheduledQueryRules.
 *
 * The scheduled query rule resource.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  createOrReplace,
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/scheduledQueryRules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-01-01-preview",
      "2023-12-01",
      "2023-03-15-preview",
      "2022-08-01-preview",
      "2022-06-15",
      "2021-08-01",
      "2021-02-01-preview",
      "2020-05-01-preview",
      "2018-04-16",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/scheduledQueryRules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-01-01-preview",
      "2023-12-01",
      "2023-03-15-preview",
      "2022-08-01-preview",
      "2022-06-15",
      "2021-08-01",
      "2021-02-01-preview",
      "2020-05-01-preview",
      "2018-04-16",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/scheduledQueryRules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-01-01-preview",
      "2023-12-01",
      "2023-03-15-preview",
      "2022-08-01-preview",
      "2022-06-15",
      "2021-08-01",
      "2021-02-01-preview",
      "2020-05-01-preview",
      "2018-04-16",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/scheduledQueryRules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-01-01-preview",
      "2023-12-01",
      "2023-03-15-preview",
      "2022-08-01-preview",
      "2022-06-15",
      "2021-08-01",
      "2021-02-01-preview",
      "2020-05-01-preview",
      "2018-04-16",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/scheduledQueryRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-01-01-preview",
      "2023-12-01",
      "2023-03-15-preview",
      "2022-08-01-preview",
      "2022-06-15",
      "2021-08-01",
      "2021-02-01-preview",
      "2020-05-01-preview",
      "2018-04-16",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/scheduledQueryRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-01-01-preview",
      "2023-12-01",
      "2023-03-15-preview",
      "2022-08-01-preview",
      "2022-06-15",
      "2021-08-01",
      "2021-02-01-preview",
      "2020-05-01-preview",
      "2018-04-16",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "scheduledQueryRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/scheduledQueryRules/{ruleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "ruleName": "name",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-01-01-preview",
      "2023-12-01",
      "2023-03-15-preview",
      "2022-08-01-preview",
      "2022-06-15",
      "2021-08-01",
      "2021-02-01-preview",
      "2020-05-01-preview",
      "2018-04-16",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-03-11",
        null,
      ],
      [
        "properties.severity",
        "2021-08-01",
        null,
      ],
      [
        "properties.scopes",
        "2021-08-01",
        null,
      ],
      [
        "properties.evaluationFrequency",
        "2021-08-01",
        null,
      ],
      [
        "properties.windowSize",
        "2021-08-01",
        null,
      ],
      [
        "properties.overrideQueryTimeRange",
        "2021-08-01",
        null,
      ],
      [
        "properties.targetResourceTypes",
        "2021-08-01",
        null,
      ],
      [
        "properties.criteria",
        "2021-08-01",
        null,
      ],
      [
        "properties.criteria.allOf",
        "2021-08-01",
        null,
      ],
      [
        "properties.criteria.allOf[].criterionType",
        "2026-03-01",
        null,
      ],
      [
        "properties.criteria.allOf[].query",
        "2021-08-01",
        null,
      ],
      [
        "properties.criteria.allOf[].timeAggregation",
        "2021-08-01",
        null,
      ],
      [
        "properties.criteria.allOf[].metricMeasureColumn",
        "2021-08-01",
        null,
      ],
      [
        "properties.criteria.allOf[].resourceIdColumn",
        "2021-08-01",
        null,
      ],
      [
        "properties.criteria.allOf[].dimensions",
        "2021-08-01",
        null,
      ],
      [
        "properties.criteria.allOf[].dimensions[].name",
        "2021-08-01",
        null,
      ],
      [
        "properties.criteria.allOf[].dimensions[].operator",
        "2021-08-01",
        null,
      ],
      [
        "properties.criteria.allOf[].dimensions[].values",
        "2021-08-01",
        null,
      ],
      [
        "properties.criteria.allOf[].operator",
        "2021-08-01",
        null,
      ],
      [
        "properties.criteria.allOf[].threshold",
        "2021-08-01",
        null,
      ],
      [
        "properties.criteria.allOf[].alertSensitivity",
        "2026-03-01",
        null,
      ],
      [
        "properties.criteria.allOf[].ignoreDataBefore",
        "2026-03-01",
        null,
      ],
      [
        "properties.criteria.allOf[].failingPeriods",
        "2021-08-01",
        null,
      ],
      [
        "properties.criteria.allOf[].failingPeriods.numberOfEvaluationPeriods",
        "2021-08-01",
        null,
      ],
      [
        "properties.criteria.allOf[].failingPeriods.minFailingPeriodsToAlert",
        "2021-08-01",
        null,
      ],
      [
        "properties.criteria.allOf[].metricName",
        "2021-08-01",
        null,
      ],
      [
        "properties.criteria.allOf[].minRecurrenceCount",
        "2026-03-01",
        null,
      ],
      [
        "properties.muteActionsDuration",
        "2021-08-01",
        null,
      ],
      [
        "properties.actions",
        "2021-08-01",
        null,
      ],
      [
        "properties.actions.actionGroups",
        "2021-08-01",
        null,
      ],
      [
        "properties.actions.customProperties",
        "2021-08-01",
        null,
      ],
      [
        "properties.actions.actionProperties",
        "2023-12-01",
        null,
      ],
      [
        "properties.checkWorkspaceAlertsStorageConfigured",
        "2021-08-01",
        null,
      ],
      [
        "properties.skipQueryValidation",
        "2021-08-01",
        null,
      ],
      [
        "properties.resolveConfiguration",
        "2023-12-01",
        null,
      ],
      [
        "properties.resolveConfiguration.autoResolved",
        "2023-12-01",
        null,
      ],
      [
        "properties.resolveConfiguration.timeToResolve",
        "2023-12-01",
        null,
      ],
      [
        "identity",
        "2023-12-01",
        null,
      ],
      [
        "identity.type",
        "2023-12-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-12-01",
        null,
      ],
      [
        "kind",
        "2021-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DimensionInput = z.object({
  "name": z.string().describe("Name of the dimension"),
  "operator": z.string().describe(
    "Operator for dimension values Known values: Include, Exclude.",
  ),
  "values": z.array(z.string()).describe("List of dimension values"),
});

const ConditionFailingPeriodsInput = z.object({
  "numberOfEvaluationPeriods": z.number().int().describe(
    "The number of aggregated lookback points. The lookback time window is calculated based on the aggregation granularity (windowSize) and the selected number of aggregated points. Default value is 1",
  ).nullish(),
  "minFailingPeriodsToAlert": z.number().int().describe(
    "The number of violations to trigger an alert. Should be smaller or equal to numberOfEvaluationPeriods. Default value is 1",
  ).nullish(),
});

const ConditionInput = z.object({
  "criterionType": z.string().describe(
    "Specifies the type of threshold criteria Known values: StaticThresholdCriterion, DynamicThresholdCriterion.",
  ).nullish(),
  "query": z.string().describe("Log query alert").nullish(),
  "timeAggregation": z.string().describe(
    "Aggregation type. Relevant and required only for rules of the kind LogAlert. Known values: Count, Average, Minimum, Maximum, Total.",
  ).nullish(),
  "metricMeasureColumn": z.string().describe(
    "The column containing the metric measure number. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "resourceIdColumn": z.string().describe(
    "The column containing the resource id. The content of the column must be a uri formatted as resource id. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "dimensions": z.array(DimensionInput).describe(
    "List of Dimensions conditions",
  ).nullish(),
  "operator": z.string().describe(
    "The criteria operator. Relevant and required only for rules of the kind LogAlert. Known values: Equals, GreaterThan, GreaterThanOrEqual, LessThan, LessThanOrEqual, GreaterOrLessThan.",
  ).nullish(),
  "threshold": z.number().describe(
    "the criteria threshold value that activates the alert. Relevant and required only for static threshold rules of the kind LogAlert.",
  ).nullish(),
  "alertSensitivity": z.string().describe(
    "The extent of deviation required to trigger an alert. Allowed values are 'Low', 'Medium' and 'High'. This will affect how tight the threshold is to the metric series pattern. Relevant only for dynamic threshold rules of the kind LogAlert.",
  ).nullish(),
  "ignoreDataBefore": z.string().describe(
    "Use this option to set the date from which to start learning the metric historical data and calculate the dynamic thresholds (in ISO8601 format). Relevant only for dynamic threshold rules of the kind LogAlert.",
  ).nullish(),
  "failingPeriods": ConditionFailingPeriodsInput.describe(
    "The minimum number of violations required within the selected lookback time window required to raise an alert. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "metricName": z.string().describe(
    "The name of the metric to be sent. Relevant and required only for rules of the kind LogToMetric.",
  ).nullish(),
  "minRecurrenceCount": z.number().int().describe(
    "The minimum results count that should be found for triggering an alert. Relevant only for rules of the kind SimpleLogAlert.",
  ).nullish(),
});

const ScheduledQueryRuleCriteriaInput = z.object({
  "allOf": z.array(ConditionInput).describe(
    "A list of conditions to evaluate against the specified scopes",
  ).nullish(),
});

const ActionsInput = z.object({
  "actionGroups": z.array(z.string()).describe(
    "Action Group resource Ids to invoke when the alert fires.",
  ).nullish(),
  "customProperties": z.record(z.string(), z.string().nullable()).describe(
    "The properties of an alert payload.",
  ).nullish(),
  "actionProperties": z.record(z.string(), z.string().nullable()).describe(
    "The properties of an action properties.",
  ).nullish(),
});

const RuleResolveConfigurationInput = z.object({
  "autoResolved": z.boolean().describe(
    "The flag that indicates whether or not to auto resolve a fired alert.",
  ).nullish(),
  "timeToResolve": z.string().describe(
    "The duration a rule must evaluate as healthy before the fired alert is automatically resolved represented in ISO 8601 duration format.",
  ).nullish(),
});

const ScheduledQueryRulePropertiesInput = z.object({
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
  "criteria": ScheduledQueryRuleCriteriaInput.describe(
    "The rule criteria that defines the conditions of the scheduled query rule.",
  ).nullish(),
  "muteActionsDuration": z.string().describe(
    "Mute actions for the chosen period of time (in ISO 8601 duration format) after the alert is fired. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "actions": ActionsInput.describe("Actions to invoke when the alert fires.")
    .nullish(),
  "checkWorkspaceAlertsStorageConfigured": z.boolean().describe(
    "The flag which indicates whether this scheduled query rule should be stored in the customer's storage. The default is false. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "skipQueryValidation": z.boolean().describe(
    "The flag which indicates whether the provided query should be validated or not. The default is false. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "autoMitigate": z.boolean().describe(
    "The flag that indicates whether the alert should be automatically resolved or not. The default is true. Relevant only for rules of kinds LogAlert and SimpleLogAlert.",
  ).nullish(),
  "resolveConfiguration": RuleResolveConfigurationInput.describe(
    "Defines the configuration for resolving fired alerts. Relevant only for rules of kinds LogAlert and SimpleLogAlert.",
  ).nullish(),
});

const UserIdentityPropertiesInput = z.object({});

const IdentityInput = z.object({
  "type": z.enum(["SystemAssigned", "UserAssigned", "None"]).describe(
    "Type of managed service identity.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesInput.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const DimensionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const ConditionFailingPeriodsCreate: z.ZodType = z.object({
  "numberOfEvaluationPeriods": z.number().int().nullish(),
  "minFailingPeriodsToAlert": z.number().int().nullish(),
});

const ConditionCreate: z.ZodType = z.object({
  "criterionType": z.string().nullish(),
  "query": z.string().nullish(),
  "timeAggregation": z.string().nullish(),
  "metricMeasureColumn": z.string().nullish(),
  "resourceIdColumn": z.string().nullish(),
  "dimensions": z.array(DimensionCreate).nullish(),
  "operator": z.string().nullish(),
  "threshold": z.number().nullish(),
  "alertSensitivity": z.string().nullish(),
  "ignoreDataBefore": z.string().nullish(),
  "failingPeriods": ConditionFailingPeriodsCreate.nullish(),
  "metricName": z.string().nullish(),
  "minRecurrenceCount": z.number().int().nullish(),
});

const ScheduledQueryRuleCriteriaCreate: z.ZodType = z.object({
  "allOf": z.array(ConditionCreate).nullish(),
});

const ActionsCreate: z.ZodType = z.object({
  "actionGroups": z.array(z.string()).nullish(),
  "customProperties": z.record(z.string(), z.string().nullable()).nullish(),
  "actionProperties": z.record(z.string(), z.string().nullable()).nullish(),
});

const RuleResolveConfigurationCreate: z.ZodType = z.object({
  "autoResolved": z.boolean().nullish(),
  "timeToResolve": z.string().nullish(),
});

const ScheduledQueryRulePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "displayName": z.string().nullish(),
  "severity": z.union([
    z.number().int(),
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
  ]).nullish(),
  "enabled": z.boolean().nullish(),
  "scopes": z.array(z.string()).nullish(),
  "evaluationFrequency": z.string().nullish(),
  "windowSize": z.string().nullish(),
  "overrideQueryTimeRange": z.string().nullish(),
  "targetResourceTypes": z.array(z.string()).nullish(),
  "criteria": ScheduledQueryRuleCriteriaCreate.nullish(),
  "muteActionsDuration": z.string().nullish(),
  "actions": ActionsCreate.nullish(),
  "checkWorkspaceAlertsStorageConfigured": z.boolean().nullish(),
  "skipQueryValidation": z.boolean().nullish(),
  "autoMitigate": z.boolean().nullish(),
  "resolveConfiguration": RuleResolveConfigurationCreate.nullish(),
});

const UserIdentityPropertiesCreate: z.ZodType = z.object({});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesCreate.nullable(),
  ).nullish(),
});

const UserIdentityPropertiesUpdate: z.ZodType = z.object({});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesUpdate.nullable(),
  ).nullish(),
});

const DimensionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const ConditionFailingPeriodsUpdate: z.ZodType = z.object({
  "numberOfEvaluationPeriods": z.number().int().nullish(),
  "minFailingPeriodsToAlert": z.number().int().nullish(),
});

const ConditionUpdate: z.ZodType = z.object({
  "criterionType": z.string().nullish(),
  "query": z.string().nullish(),
  "timeAggregation": z.string().nullish(),
  "metricMeasureColumn": z.string().nullish(),
  "resourceIdColumn": z.string().nullish(),
  "dimensions": z.array(DimensionUpdate).nullish(),
  "operator": z.string().nullish(),
  "threshold": z.number().nullish(),
  "alertSensitivity": z.string().nullish(),
  "ignoreDataBefore": z.string().nullish(),
  "failingPeriods": ConditionFailingPeriodsUpdate.nullish(),
  "metricName": z.string().nullish(),
  "minRecurrenceCount": z.number().int().nullish(),
});

const ScheduledQueryRuleCriteriaUpdate: z.ZodType = z.object({
  "allOf": z.array(ConditionUpdate).nullish(),
});

const ActionsUpdate: z.ZodType = z.object({
  "actionGroups": z.array(z.string()).nullish(),
  "customProperties": z.record(z.string(), z.string().nullable()).nullish(),
  "actionProperties": z.record(z.string(), z.string().nullable()).nullish(),
});

const RuleResolveConfigurationUpdate: z.ZodType = z.object({
  "autoResolved": z.boolean().nullish(),
  "timeToResolve": z.string().nullish(),
});

const ScheduledQueryRulePropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "displayName": z.string().nullish(),
  "severity": z.union([
    z.number().int(),
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
  ]).nullish(),
  "enabled": z.boolean().nullish(),
  "scopes": z.array(z.string()).nullish(),
  "evaluationFrequency": z.string().nullish(),
  "windowSize": z.string().nullish(),
  "overrideQueryTimeRange": z.string().nullish(),
  "targetResourceTypes": z.array(z.string()).nullish(),
  "criteria": ScheduledQueryRuleCriteriaUpdate.nullish(),
  "muteActionsDuration": z.string().nullish(),
  "actions": ActionsUpdate.nullish(),
  "checkWorkspaceAlertsStorageConfigured": z.boolean().nullish(),
  "skipQueryValidation": z.boolean().nullish(),
  "autoMitigate": z.boolean().nullish(),
  "resolveConfiguration": RuleResolveConfigurationUpdate.nullish(),
});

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

const Dimension = z.looseObject({
  "name": z.string().describe("Name of the dimension").nullish(),
  "operator": z.string().describe("Operator for dimension values").nullish(),
  "values": z.array(z.string()).describe("List of dimension values").nullish(),
});

const ConditionFailingPeriods = z.looseObject({
  "numberOfEvaluationPeriods": z.number().int().describe(
    "The number of aggregated lookback points. The lookback time window is calculated based on the aggregation granularity (windowSize) and the selected number of aggregated points. Default value is 1",
  ).nullish(),
  "minFailingPeriodsToAlert": z.number().int().describe(
    "The number of violations to trigger an alert. Should be smaller or equal to numberOfEvaluationPeriods. Default value is 1",
  ).nullish(),
});

const Condition = z.looseObject({
  "criterionType": z.string().describe(
    "Specifies the type of threshold criteria",
  ).nullish(),
  "query": z.string().describe("Log query alert").nullish(),
  "timeAggregation": z.string().describe(
    "Aggregation type. Relevant and required only for rules of the kind LogAlert.",
  ).nullish(),
  "metricMeasureColumn": z.string().describe(
    "The column containing the metric measure number. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "resourceIdColumn": z.string().describe(
    "The column containing the resource id. The content of the column must be a uri formatted as resource id. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "dimensions": z.array(Dimension).describe("List of Dimensions conditions")
    .nullish(),
  "operator": z.string().describe(
    "The criteria operator. Relevant and required only for rules of the kind LogAlert.",
  ).nullish(),
  "threshold": z.number().describe(
    "the criteria threshold value that activates the alert. Relevant and required only for static threshold rules of the kind LogAlert.",
  ).nullish(),
  "alertSensitivity": z.string().describe(
    "The extent of deviation required to trigger an alert. Allowed values are 'Low', 'Medium' and 'High'. This will affect how tight the threshold is to the metric series pattern. Relevant only for dynamic threshold rules of the kind LogAlert.",
  ).nullish(),
  "ignoreDataBefore": z.string().describe(
    "Use this option to set the date from which to start learning the metric historical data and calculate the dynamic thresholds (in ISO8601 format). Relevant only for dynamic threshold rules of the kind LogAlert.",
  ).nullish(),
  "failingPeriods": ConditionFailingPeriods.describe(
    "The minimum number of violations required within the selected lookback time window required to raise an alert. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "metricName": z.string().describe(
    "The name of the metric to be sent. Relevant and required only for rules of the kind LogToMetric.",
  ).nullish(),
  "minRecurrenceCount": z.number().int().describe(
    "The minimum results count that should be found for triggering an alert. Relevant only for rules of the kind SimpleLogAlert.",
  ).nullish(),
});

const ScheduledQueryRuleCriteria = z.looseObject({
  "allOf": z.array(Condition).describe(
    "A list of conditions to evaluate against the specified scopes",
  ).nullish(),
});

const Actions = z.looseObject({
  "actionGroups": z.array(z.string()).describe(
    "Action Group resource Ids to invoke when the alert fires.",
  ).nullish(),
  "customProperties": z.record(z.string(), z.string().nullable()).describe(
    "The properties of an alert payload.",
  ).nullish(),
  "actionProperties": z.record(z.string(), z.string().nullable()).describe(
    "The properties of an action properties.",
  ).nullish(),
});

const RuleResolveConfiguration = z.looseObject({
  "autoResolved": z.boolean().describe(
    "The flag that indicates whether or not to auto resolve a fired alert.",
  ).nullish(),
  "timeToResolve": z.string().describe(
    "The duration a rule must evaluate as healthy before the fired alert is automatically resolved represented in ISO 8601 duration format.",
  ).nullish(),
});

const ScheduledQueryRuleProperties = z.looseObject({
  "createdWithApiVersion": z.string().describe(
    "The api-version used when creating this alert rule",
  ).nullish(),
  "isLegacyLogAnalyticsRule": z.boolean().describe(
    "True if alert rule is legacy Log Analytic rule",
  ).nullish(),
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
  "criteria": ScheduledQueryRuleCriteria.describe(
    "The rule criteria that defines the conditions of the scheduled query rule.",
  ).nullish(),
  "muteActionsDuration": z.string().describe(
    "Mute actions for the chosen period of time (in ISO 8601 duration format) after the alert is fired. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "actions": Actions.describe("Actions to invoke when the alert fires.")
    .nullish(),
  "isWorkspaceAlertsStorageConfigured": z.boolean().describe(
    "The flag which indicates whether this scheduled query rule has been configured to be stored in the customer's storage. The default is false.",
  ).nullish(),
  "checkWorkspaceAlertsStorageConfigured": z.boolean().describe(
    "The flag which indicates whether this scheduled query rule should be stored in the customer's storage. The default is false. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "skipQueryValidation": z.boolean().describe(
    "The flag which indicates whether the provided query should be validated or not. The default is false. Relevant only for rules of the kind LogAlert.",
  ).nullish(),
  "autoMitigate": z.boolean().describe(
    "The flag that indicates whether the alert should be automatically resolved or not. The default is true. Relevant only for rules of kinds LogAlert and SimpleLogAlert.",
  ).nullish(),
  "resolveConfiguration": RuleResolveConfiguration.describe(
    "Defines the configuration for resolving fired alerts. Relevant only for rules of kinds LogAlert and SimpleLogAlert.",
  ).nullish(),
});

const UserIdentityProperties = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "clientId": z.string().describe("The client ID of resource identity.")
    .nullish(),
});

const Identity = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("Type of managed service identity.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityProperties.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const ScheduledQueryRuleResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the rule.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ScheduledQueryRuleProperties.describe(
    "The rule properties of the resource.",
  ).nullish(),
  "identity": Identity.describe("The identity of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "kind": z.string().describe(
    "Indicates the type of scheduled query rule. The default is LogAlert.",
  ).nullish(),
  "etag": z.string().describe("Resource entity tag (ETag).").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ScheduledQueryRulePropertiesCreate.nullish(),
  "identity": IdentityCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": IdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ScheduledQueryRulePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties", "location"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "name": z.string().describe(
    "Name of the scheduled-query-rule (path parameter ruleName).",
  ).optional(),
  "properties": ScheduledQueryRulePropertiesInput.describe(
    "The rule properties of the resource.",
  ).nullish(),
  "identity": IdentityInput.describe("The identity of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "kind": z.string().describe(
    "Indicates the type of scheduled query rule. The default is LogAlert. Known values: LogAlert, SimpleLogAlert, LogToMetric.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Insights/scheduledQueryRules. Registered at `@swamp/azure/insights/scheduled-query-rule`. */
export const model = {
  type: "@swamp/azure/insights/scheduled-query-rule",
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
        "Microsoft.Insights/scheduledQueryRules as last read from Azure",
      schema: ScheduledQueryRuleResource,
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
        "A scheduled-query-rule found by list, named from its ARM ID",
      schema: ScheduledQueryRuleResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the scheduled-query-rule, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        createOrReplace(
          context,
          RESOURCE,
          OPS.create,
          CREATE_BODY,
          REQUIRED,
          args,
        ),
    },
    get: {
      description: "Retrieve an scheduled query rule definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the scheduled-query-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a scheduled query rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a scheduled query rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List scheduled-query-rule resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
