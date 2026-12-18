// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/insights/metric-alert
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/metricAlerts.
 *
 * The metric alert resource.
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/metricAlerts/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2024-03-01-preview",
      "2018-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/metricAlerts/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2024-03-01-preview",
      "2018-03-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/metricAlerts/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2024-03-01-preview",
      "2018-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/metricAlerts/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-01",
      "2024-03-01-preview",
      "2018-03-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/metricAlerts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2024-03-01-preview",
      "2018-03-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/metricAlerts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2024-03-01-preview",
      "2018-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "metricAlerts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/metricAlerts/{ruleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "ruleName": "name",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2024-03-01-preview",
      "2018-03-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-03-11",
        null,
      ],
      [
        "properties.resolveConfiguration",
        "2026-01-01",
        null,
      ],
      [
        "properties.resolveConfiguration.autoResolved",
        "2026-01-01",
        null,
      ],
      [
        "properties.resolveConfiguration.timeToResolve",
        "2026-01-01",
        null,
      ],
      [
        "properties.customProperties",
        "2026-01-01",
        null,
      ],
      [
        "properties.actionProperties",
        "2026-01-01",
        null,
      ],
      [
        "identity",
        "2026-01-01",
        null,
      ],
      [
        "identity.type",
        "2026-01-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MetricAlertCriteriaInput = z.looseObject({
  "odata.type": z.string().describe(
    "Specifies the type of the alert criteria. Previously undocumented values might be returned Known values: Microsoft.Azure.Monitor.SingleResourceMultipleMetricCriteria, Microsoft.Azure.Monitor.MultipleResourceMultipleMetricCriteria, Microsoft.Azure.Monitor.WebtestLocationAvailabilityCriteria, Microsoft.Azure.Monitor.PromQLCriteria.",
  ),
});

const ResolveConfigurationInput = z.object({
  "autoResolved": z.boolean().describe(
    "Indicates whether the alert should be auto resolved",
  ),
  "timeToResolve": z.string().describe(
    "The time (in ISO 8601 duration format) after which the alert should be auto resolved",
  ).nullish(),
});

const MetricAlertActionInput = z.object({
  "actionGroupId": z.string().describe("The id of the action group to use.")
    .nullish(),
  "webHookProperties": z.record(z.string(), z.string().nullable()).describe(
    "This field allows specifying custom properties, which would be appended to the alert payload sent as input to the webhook.",
  ).nullish(),
});

const MetricAlertPropertiesInput = z.object({
  "description": z.string().describe(
    "The description of the metric alert that will be included in the alert email.",
  ).nullish(),
  "severity": z.number().int().describe("Alert severity {0, 1, 2, 3, 4}"),
  "enabled": z.boolean().describe(
    "The flag that indicates whether the metric alert is enabled.",
  ),
  "scopes": z.array(z.string()).describe(
    "The list of resource id's that this metric alert is scoped to. You cannot change the scope of a metric rule based on logs.",
  ),
  "evaluationFrequency": z.string().describe(
    "How often the metric alert is evaluated represented in ISO 8601 duration format.",
  ),
  "windowSize": z.string().describe(
    "The period of time (in ISO 8601 duration format) that is used to monitor alert activity based on the threshold.",
  ).nullish(),
  "targetResourceType": z.string().describe(
    "The resource type of the target resource(s) on which the alert is created/updated. Mandatory if the scope contains a subscription, resource group, or more than one resource.",
  ).nullish(),
  "targetResourceRegion": z.string().describe(
    "The region of the target resource(s) on which the alert is created/updated. Mandatory if the scope contains a subscription, resource group, or more than one resource.",
  ).nullish(),
  "criteria": MetricAlertCriteriaInput.describe(
    "Defines the specific alert criteria information.",
  ),
  "autoMitigate": z.boolean().describe(
    "The flag that indicates whether the alert should be auto resolved or not. The default is true.",
  ).nullish(),
  "resolveConfiguration": ResolveConfigurationInput.describe(
    "The configuration for how the alert is resolved. Applicable for PromQLCriteria.",
  ).nullish(),
  "actions": z.array(MetricAlertActionInput).describe(
    "The array of actions that are performed when the alert rule becomes active, and when an alert condition is resolved.",
  ).nullish(),
  "customProperties": z.record(z.string(), z.string().nullable()).describe(
    "The properties of an alert payload.",
  ).nullish(),
  "actionProperties": z.record(z.string(), z.string().nullable()).describe(
    "The properties of an action properties.",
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

const MetricDimensionInput = z.object({
  "name": z.string().describe("Name of the dimension."),
  "operator": z.string().describe(
    "The dimension operator. Only 'Include' and 'Exclude' are supported",
  ),
  "values": z.array(z.string()).describe("List of dimension values."),
});

const MetricCriteriaInput = z.looseObject({
  "criterionType": z.literal("StaticThresholdCriterion").describe(
    "Specifies the type of threshold criteria. Previously undocumented values might be returned",
  ),
  "name": z.string().describe("Name of the criteria."),
  "metricName": z.string().describe("Name of the metric."),
  "metricNamespace": z.string().describe("Namespace of the metric.").nullish(),
  "timeAggregation": z.string().describe(
    "The criteria time aggregation types. Previously undocumented values might be returned Known values: Average, Count, Minimum, Maximum, Total.",
  ),
  "dimensions": z.array(MetricDimensionInput).describe(
    "List of dimension conditions.",
  ).nullish(),
  "skipMetricValidation": z.boolean().describe(
    "Allows creating an alert rule on a custom metric that isn't yet emitted, by causing the metric validation to be skipped.",
  ).nullish(),
  "operator": z.string().describe(
    "The criteria operator. Previously undocumented values might be returned Known values: Equals, GreaterThan, GreaterThanOrEqual, LessThan, LessThanOrEqual.",
  ),
  "threshold": z.number().describe(
    "The criteria threshold value that activates the alert.",
  ),
});

const MultiMetricCriteriaInput = z.looseObject({
  "criterionType": z.string().describe(
    "Specifies the type of threshold criteria. Previously undocumented values might be returned Known values: StaticThresholdCriterion, DynamicThresholdCriterion.",
  ),
  "name": z.string().describe("Name of the criteria."),
  "metricName": z.string().describe("Name of the metric."),
  "metricNamespace": z.string().describe("Namespace of the metric.").nullish(),
  "timeAggregation": z.string().describe(
    "The criteria time aggregation types. Previously undocumented values might be returned Known values: Average, Count, Minimum, Maximum, Total.",
  ),
  "dimensions": z.array(MetricDimensionInput).describe(
    "List of dimension conditions.",
  ).nullish(),
  "skipMetricValidation": z.boolean().describe(
    "Allows creating an alert rule on a custom metric that isn't yet emitted, by causing the metric validation to be skipped.",
  ).nullish(),
});

const MultiPromQLCriteriaInput = z.looseObject({
  "criterionType": z.string().describe(
    "Specifies the type of threshold criteria. Previously undocumented values might be returned Known values: StaticThresholdCriterion, DynamicThresholdCriterion.",
  ),
  "name": z.string().describe("Name of the criteria."),
  "query": z.string().describe("The query used to evaluate the alert rule"),
});

const QueryFailingPeriodsInput = z.object({
  "for": z.string().describe(
    "The amount of time (in ISO 8601 duration format) alert must be active before firing.",
  ),
});

const MetricDimensionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const MetricCriteriaCreate: z.ZodType = z.looseObject({
  "criterionType": z.literal("StaticThresholdCriterion").nullish(),
  "name": z.string().nullish(),
  "metricName": z.string().nullish(),
  "metricNamespace": z.string().nullish(),
  "timeAggregation": z.string().nullish(),
  "dimensions": z.array(MetricDimensionCreate).nullish(),
  "skipMetricValidation": z.boolean().nullish(),
  "operator": z.string().nullish(),
  "threshold": z.number().nullish(),
});

const MetricAlertSingleResourceMultipleMetricCriteriaCreate: z.ZodType = z
  .looseObject({
    "odata.type": z.literal(
      "Microsoft.Azure.Monitor.SingleResourceMultipleMetricCriteria",
    ),
    "allOf": z.array(MetricCriteriaCreate).nullish(),
  });

const WebtestLocationAvailabilityCriteriaCreate: z.ZodType = z.looseObject({
  "odata.type": z.literal(
    "Microsoft.Azure.Monitor.WebtestLocationAvailabilityCriteria",
  ),
  "webTestId": z.string().nullish(),
  "componentId": z.string().nullish(),
  "failedLocationCount": z.number().nullish(),
});

const MetricCriteriaCreate2: z.ZodType = z.looseObject({
  "criterionType": z.literal("StaticThresholdCriterion"),
  "name": z.string().nullish(),
  "metricName": z.string().nullish(),
  "metricNamespace": z.string().nullish(),
  "timeAggregation": z.string().nullish(),
  "dimensions": z.array(MetricDimensionCreate).nullish(),
  "skipMetricValidation": z.boolean().nullish(),
  "operator": z.string().nullish(),
  "threshold": z.number().nullish(),
});

const DynamicThresholdFailingPeriodsCreate: z.ZodType = z.object({
  "numberOfEvaluationPeriods": z.number().nullish(),
  "minFailingPeriodsToAlert": z.number().nullish(),
});

const DynamicMetricCriteriaCreate: z.ZodType = z.looseObject({
  "criterionType": z.literal("DynamicThresholdCriterion"),
  "name": z.string().nullish(),
  "metricName": z.string().nullish(),
  "metricNamespace": z.string().nullish(),
  "timeAggregation": z.string().nullish(),
  "dimensions": z.array(MetricDimensionCreate).nullish(),
  "skipMetricValidation": z.boolean().nullish(),
  "operator": z.string().nullish(),
  "alertSensitivity": z.string().nullish(),
  "failingPeriods": DynamicThresholdFailingPeriodsCreate.nullish(),
  "ignoreDataBefore": z.string().nullish(),
});

const MultiMetricCriteriaCreate: z.ZodType = z.union([
  MetricCriteriaCreate2,
  DynamicMetricCriteriaCreate,
  z.looseObject({
    "criterionType": z.string().nullish(),
    "name": z.string().nullish(),
    "metricName": z.string().nullish(),
    "metricNamespace": z.string().nullish(),
    "timeAggregation": z.string().nullish(),
    "dimensions": z.array(MetricDimensionCreate).nullish(),
    "skipMetricValidation": z.boolean().nullish(),
  }),
]);

const MetricAlertMultipleResourceMultipleMetricCriteriaCreate: z.ZodType = z
  .looseObject({
    "odata.type": z.literal(
      "Microsoft.Azure.Monitor.MultipleResourceMultipleMetricCriteria",
    ),
    "allOf": z.array(MultiMetricCriteriaCreate).nullish(),
  });

const QueryFailingPeriodsCreate: z.ZodType = z.object({
  "for": z.string().nullish(),
});

const StaticPromQLCriteriaCreate: z.ZodType = z.object({
  "criterionType": z.literal("StaticThresholdCriterion"),
  "name": z.string().nullish(),
  "query": z.string().nullish(),
});

const DynamicPromQLCriteriaCreate: z.ZodType = z.object({
  "criterionType": z.literal("DynamicThresholdCriterion"),
  "name": z.string().nullish(),
  "query": z.string().nullish(),
  "operator": z.string().nullish(),
  "alertSensitivity": z.string().nullish(),
  "ignoreDataBefore": z.string().nullish(),
});

const MultiPromQLCriteriaCreate: z.ZodType = z.union([
  StaticPromQLCriteriaCreate,
  DynamicPromQLCriteriaCreate,
  z.object({
    "criterionType": z.string().nullish(),
    "name": z.string().nullish(),
    "query": z.string().nullish(),
  }),
]);

const PromQLCriteriaCreate: z.ZodType = z.looseObject({
  "odata.type": z.literal("Microsoft.Azure.Monitor.PromQLCriteria"),
  "failingPeriods": QueryFailingPeriodsCreate.nullish(),
  "allOf": z.array(MultiPromQLCriteriaCreate).nullish(),
});

const MetricAlertCriteriaCreate: z.ZodType = z.union([
  MetricAlertSingleResourceMultipleMetricCriteriaCreate,
  WebtestLocationAvailabilityCriteriaCreate,
  MetricAlertMultipleResourceMultipleMetricCriteriaCreate,
  PromQLCriteriaCreate,
  z.looseObject({
    "odata.type": z.string().nullish(),
  }),
]);

const ResolveConfigurationCreate: z.ZodType = z.object({
  "autoResolved": z.boolean().nullish(),
  "timeToResolve": z.string().nullish(),
});

const MetricAlertActionCreate: z.ZodType = z.object({
  "actionGroupId": z.string().nullish(),
  "webHookProperties": z.record(z.string(), z.string().nullable()).nullish(),
});

const MetricAlertPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "severity": z.number().int().nullish(),
  "enabled": z.boolean().nullish(),
  "scopes": z.array(z.string()).nullish(),
  "evaluationFrequency": z.string().nullish(),
  "windowSize": z.string().nullish(),
  "targetResourceType": z.string().nullish(),
  "targetResourceRegion": z.string().nullish(),
  "criteria": MetricAlertCriteriaCreate.nullish(),
  "autoMitigate": z.boolean().nullish(),
  "resolveConfiguration": ResolveConfigurationCreate.nullish(),
  "actions": z.array(MetricAlertActionCreate).nullish(),
  "customProperties": z.record(z.string(), z.string().nullable()).nullish(),
  "actionProperties": z.record(z.string(), z.string().nullable()).nullish(),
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

const MetricDimensionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const MetricCriteriaUpdate: z.ZodType = z.looseObject({
  "criterionType": z.literal("StaticThresholdCriterion").nullish(),
  "name": z.string().nullish(),
  "metricName": z.string().nullish(),
  "metricNamespace": z.string().nullish(),
  "timeAggregation": z.string().nullish(),
  "dimensions": z.array(MetricDimensionUpdate).nullish(),
  "skipMetricValidation": z.boolean().nullish(),
  "operator": z.string().nullish(),
  "threshold": z.number().nullish(),
});

const MetricAlertSingleResourceMultipleMetricCriteriaUpdate: z.ZodType = z
  .looseObject({
    "odata.type": z.literal(
      "Microsoft.Azure.Monitor.SingleResourceMultipleMetricCriteria",
    ),
    "allOf": z.array(MetricCriteriaUpdate).nullish(),
  });

const WebtestLocationAvailabilityCriteriaUpdate: z.ZodType = z.looseObject({
  "odata.type": z.literal(
    "Microsoft.Azure.Monitor.WebtestLocationAvailabilityCriteria",
  ),
  "webTestId": z.string().nullish(),
  "componentId": z.string().nullish(),
  "failedLocationCount": z.number().nullish(),
});

const MetricCriteriaUpdate2: z.ZodType = z.looseObject({
  "criterionType": z.literal("StaticThresholdCriterion"),
  "name": z.string().nullish(),
  "metricName": z.string().nullish(),
  "metricNamespace": z.string().nullish(),
  "timeAggregation": z.string().nullish(),
  "dimensions": z.array(MetricDimensionUpdate).nullish(),
  "skipMetricValidation": z.boolean().nullish(),
  "operator": z.string().nullish(),
  "threshold": z.number().nullish(),
});

const DynamicThresholdFailingPeriodsUpdate: z.ZodType = z.object({
  "numberOfEvaluationPeriods": z.number().nullish(),
  "minFailingPeriodsToAlert": z.number().nullish(),
});

const DynamicMetricCriteriaUpdate: z.ZodType = z.looseObject({
  "criterionType": z.literal("DynamicThresholdCriterion"),
  "name": z.string().nullish(),
  "metricName": z.string().nullish(),
  "metricNamespace": z.string().nullish(),
  "timeAggregation": z.string().nullish(),
  "dimensions": z.array(MetricDimensionUpdate).nullish(),
  "skipMetricValidation": z.boolean().nullish(),
  "operator": z.string().nullish(),
  "alertSensitivity": z.string().nullish(),
  "failingPeriods": DynamicThresholdFailingPeriodsUpdate.nullish(),
  "ignoreDataBefore": z.string().nullish(),
});

const MultiMetricCriteriaUpdate: z.ZodType = z.union([
  MetricCriteriaUpdate2,
  DynamicMetricCriteriaUpdate,
  z.looseObject({
    "criterionType": z.string().nullish(),
    "name": z.string().nullish(),
    "metricName": z.string().nullish(),
    "metricNamespace": z.string().nullish(),
    "timeAggregation": z.string().nullish(),
    "dimensions": z.array(MetricDimensionUpdate).nullish(),
    "skipMetricValidation": z.boolean().nullish(),
  }),
]);

const MetricAlertMultipleResourceMultipleMetricCriteriaUpdate: z.ZodType = z
  .looseObject({
    "odata.type": z.literal(
      "Microsoft.Azure.Monitor.MultipleResourceMultipleMetricCriteria",
    ),
    "allOf": z.array(MultiMetricCriteriaUpdate).nullish(),
  });

const QueryFailingPeriodsUpdate: z.ZodType = z.object({
  "for": z.string().nullish(),
});

const StaticPromQLCriteriaUpdate: z.ZodType = z.object({
  "criterionType": z.literal("StaticThresholdCriterion"),
  "name": z.string().nullish(),
  "query": z.string().nullish(),
});

const DynamicPromQLCriteriaUpdate: z.ZodType = z.object({
  "criterionType": z.literal("DynamicThresholdCriterion"),
  "name": z.string().nullish(),
  "query": z.string().nullish(),
  "operator": z.string().nullish(),
  "alertSensitivity": z.string().nullish(),
  "ignoreDataBefore": z.string().nullish(),
});

const MultiPromQLCriteriaUpdate: z.ZodType = z.union([
  StaticPromQLCriteriaUpdate,
  DynamicPromQLCriteriaUpdate,
  z.object({
    "criterionType": z.string().nullish(),
    "name": z.string().nullish(),
    "query": z.string().nullish(),
  }),
]);

const PromQLCriteriaUpdate: z.ZodType = z.looseObject({
  "odata.type": z.literal("Microsoft.Azure.Monitor.PromQLCriteria"),
  "failingPeriods": QueryFailingPeriodsUpdate.nullish(),
  "allOf": z.array(MultiPromQLCriteriaUpdate).nullish(),
});

const MetricAlertCriteriaUpdate: z.ZodType = z.union([
  MetricAlertSingleResourceMultipleMetricCriteriaUpdate,
  WebtestLocationAvailabilityCriteriaUpdate,
  MetricAlertMultipleResourceMultipleMetricCriteriaUpdate,
  PromQLCriteriaUpdate,
  z.looseObject({
    "odata.type": z.string().nullish(),
  }),
]);

const ResolveConfigurationUpdate: z.ZodType = z.object({
  "autoResolved": z.boolean().nullish(),
  "timeToResolve": z.string().nullish(),
});

const MetricAlertActionUpdate: z.ZodType = z.object({
  "actionGroupId": z.string().nullish(),
  "webHookProperties": z.record(z.string(), z.string().nullable()).nullish(),
});

const MetricAlertPropertiesPatchUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "severity": z.number().int().nullish(),
  "enabled": z.boolean().nullish(),
  "scopes": z.array(z.string()).nullish(),
  "evaluationFrequency": z.string().nullish(),
  "windowSize": z.string().nullish(),
  "targetResourceType": z.string().nullish(),
  "targetResourceRegion": z.string().nullish(),
  "criteria": MetricAlertCriteriaUpdate.nullish(),
  "autoMitigate": z.boolean().nullish(),
  "resolveConfiguration": ResolveConfigurationUpdate.nullish(),
  "actions": z.array(MetricAlertActionUpdate).nullish(),
  "customProperties": z.record(z.string(), z.string().nullable()).nullish(),
  "actionProperties": z.record(z.string(), z.string().nullable()).nullish(),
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

const MetricAlertCriteria = z.looseObject({
  "odata.type": z.string().describe(
    "Specifies the type of the alert criteria. Previously undocumented values might be returned",
  ).nullish(),
});

const ResolveConfiguration = z.looseObject({
  "autoResolved": z.boolean().describe(
    "Indicates whether the alert should be auto resolved",
  ).nullish(),
  "timeToResolve": z.string().describe(
    "The time (in ISO 8601 duration format) after which the alert should be auto resolved",
  ).nullish(),
});

const MetricAlertAction = z.looseObject({
  "actionGroupId": z.string().describe("The id of the action group to use.")
    .nullish(),
  "webHookProperties": z.record(z.string(), z.string().nullable()).describe(
    "This field allows specifying custom properties, which would be appended to the alert payload sent as input to the webhook.",
  ).nullish(),
});

const MetricAlertProperties = z.looseObject({
  "description": z.string().describe(
    "The description of the metric alert that will be included in the alert email.",
  ).nullish(),
  "severity": z.number().int().describe("Alert severity {0, 1, 2, 3, 4}")
    .nullish(),
  "enabled": z.boolean().describe(
    "The flag that indicates whether the metric alert is enabled.",
  ).nullish(),
  "scopes": z.array(z.string()).describe(
    "The list of resource id's that this metric alert is scoped to. You cannot change the scope of a metric rule based on logs.",
  ).nullish(),
  "evaluationFrequency": z.string().describe(
    "How often the metric alert is evaluated represented in ISO 8601 duration format.",
  ).nullish(),
  "windowSize": z.string().describe(
    "The period of time (in ISO 8601 duration format) that is used to monitor alert activity based on the threshold.",
  ).nullish(),
  "targetResourceType": z.string().describe(
    "The resource type of the target resource(s) on which the alert is created/updated. Mandatory if the scope contains a subscription, resource group, or more than one resource.",
  ).nullish(),
  "targetResourceRegion": z.string().describe(
    "The region of the target resource(s) on which the alert is created/updated. Mandatory if the scope contains a subscription, resource group, or more than one resource.",
  ).nullish(),
  "criteria": MetricAlertCriteria.describe(
    "Defines the specific alert criteria information.",
  ).nullish(),
  "autoMitigate": z.boolean().describe(
    "The flag that indicates whether the alert should be auto resolved or not. The default is true.",
  ).nullish(),
  "resolveConfiguration": ResolveConfiguration.describe(
    "The configuration for how the alert is resolved. Applicable for PromQLCriteria.",
  ).nullish(),
  "actions": z.array(MetricAlertAction).describe(
    "The array of actions that are performed when the alert rule becomes active, and when an alert condition is resolved.",
  ).nullish(),
  "lastUpdatedTime": z.string().describe(
    "Last time the rule was updated in ISO8601 format.",
  ).nullish(),
  "isMigrated": z.boolean().describe(
    "The value indicating whether this alert rule is migrated.",
  ).nullish(),
  "customProperties": z.record(z.string(), z.string().nullable()).describe(
    "The properties of an alert payload.",
  ).nullish(),
  "actionProperties": z.record(z.string(), z.string().nullable()).describe(
    "The properties of an action properties.",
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

const MetricAlertResource = z.looseObject({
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
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": MetricAlertProperties.describe(
    "The alert rule properties of the resource.",
  ).nullish(),
  "identity": Identity.describe("The identity of the resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": MetricAlertPropertiesCreate.nullish(),
  "identity": IdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": IdentityUpdate.nullish(),
  "properties": MetricAlertPropertiesPatchUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the metric-alert (path parameter ruleName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "description": z.string().describe(
      "The description of the metric alert that will be included in the alert email.",
    ).nullish(),
    "severity": z.number().int().describe("Alert severity {0, 1, 2, 3, 4}")
      .nullish(),
    "enabled": z.boolean().describe(
      "The flag that indicates whether the metric alert is enabled.",
    ).nullish(),
    "scopes": z.array(z.string()).describe(
      "The list of resource id's that this metric alert is scoped to. You cannot change the scope of a metric rule based on logs.",
    ).nullish(),
    "evaluationFrequency": z.string().describe(
      "How often the metric alert is evaluated represented in ISO 8601 duration format.",
    ).nullish(),
    "windowSize": z.string().describe(
      "The period of time (in ISO 8601 duration format) that is used to monitor alert activity based on the threshold.",
    ).nullish(),
    "targetResourceType": z.string().describe(
      "The resource type of the target resource(s) on which the alert is created/updated. Mandatory if the scope contains a subscription, resource group, or more than one resource.",
    ).nullish(),
    "targetResourceRegion": z.string().describe(
      "The region of the target resource(s) on which the alert is created/updated. Mandatory if the scope contains a subscription, resource group, or more than one resource.",
    ).nullish(),
    "criteria": z.looseObject({
      "odata.type": z.union([
        z.string(),
        z.literal(
          "Microsoft.Azure.Monitor.SingleResourceMultipleMetricCriteria",
        ),
        z.literal(
          "Microsoft.Azure.Monitor.WebtestLocationAvailabilityCriteria",
        ),
        z.literal(
          "Microsoft.Azure.Monitor.MultipleResourceMultipleMetricCriteria",
        ),
        z.literal("Microsoft.Azure.Monitor.PromQLCriteria"),
      ]).describe(
        "Specifies the type of the alert criteria. Previously undocumented values might be returned Known values: Microsoft.Azure.Monitor.SingleResourceMultipleMetricCriteria, Microsoft.Azure.Monitor.MultipleResourceMultipleMetricCriteria, Microsoft.Azure.Monitor.WebtestLocationAvailabilityCriteria, Microsoft.Azure.Monitor.PromQLCriteria.",
      ).nullish(),
      "allOf": z.union([
        z.array(MetricCriteriaInput),
        z.array(MultiMetricCriteriaInput),
        z.array(MultiPromQLCriteriaInput),
      ]).describe("The list of metric criteria for this 'all of' operation.")
        .nullish(),
      "webTestId": z.string().describe("The Application Insights web test Id.")
        .nullish(),
      "componentId": z.string().describe(
        "The Application Insights resource Id.",
      ).nullish(),
      "failedLocationCount": z.number().describe(
        "The number of failed locations.",
      ).nullish(),
      "failingPeriods": QueryFailingPeriodsInput.describe(
        "Configuration for failing periods in query-based alerts.",
      ).nullish(),
    }).describe("Defines the specific alert criteria information.").nullish(),
    "autoMitigate": z.boolean().describe(
      "The flag that indicates whether the alert should be auto resolved or not. The default is true.",
    ).nullish(),
    "resolveConfiguration": ResolveConfigurationInput.describe(
      "The configuration for how the alert is resolved. Applicable for PromQLCriteria.",
    ).nullish(),
    "actions": z.array(MetricAlertActionInput).describe(
      "The array of actions that are performed when the alert rule becomes active, and when an alert condition is resolved.",
    ).nullish(),
    "customProperties": z.record(z.string(), z.string().nullable()).describe(
      "The properties of an alert payload.",
    ).nullish(),
    "actionProperties": z.record(z.string(), z.string().nullable()).describe(
      "The properties of an action properties.",
    ).nullish(),
  }).describe("The alert rule properties of the resource.").nullish(),
  "identity": IdentityInput.describe("The identity of the resource.").nullish(),
});

/** Swamp extension model for Microsoft.Insights/metricAlerts. Registered at `@swamp/azure/insights/metric-alert`. */
export const model = {
  type: "@swamp/azure/insights/metric-alert",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Insights/metricAlerts as last read from Azure",
      schema: MetricAlertResource,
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
      description: "A metric-alert found by list, named from its ARM ID",
      schema: MetricAlertResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the metric-alert, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieve an alert rule definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the metric-alert is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an metric alert definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an alert rule definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List metric-alert resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
