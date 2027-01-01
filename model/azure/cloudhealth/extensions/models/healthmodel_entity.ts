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

// Auto-generated extension model for @swamp/azure/cloudhealth/healthmodel-entity
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CloudHealth/healthmodels/entities.
 *
 * An entity (aka node) of a health model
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
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CloudHealth/healthmodels/{healthModelName}/entities/{entityName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CloudHealth/healthmodels/{healthModelName}/entities/{entityName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CloudHealth/healthmodels/{healthModelName}/entities/{entityName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-01-01-preview",
    ],
  },
  "list:listByHealthModel": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CloudHealth/healthmodels/{healthModelName}/entities",
    "lro": false,
    "query": [
      {
        "arg": "timestamp",
        "wire": "timestamp",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-01-01-preview",
    ],
  },
  "getHistory": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CloudHealth/healthmodels/{healthModelName}/entities/{entityName}/getHistory",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "startAt",
        "wire": "startAt",
      },
      {
        "arg": "endAt",
        "wire": "endAt",
      },
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "nextMarker",
        "wire": "nextMarker",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-01-01-preview",
    ],
  },
  "getSignalHistory": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CloudHealth/healthmodels/{healthModelName}/entities/{entityName}/getSignalHistory",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "signalName",
        "wire": "signalName",
      },
      {
        "arg": "startAt",
        "wire": "startAt",
      },
      {
        "arg": "endAt",
        "wire": "endAt",
      },
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "nextMarker",
        "wire": "nextMarker",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-01-01-preview",
    ],
  },
  "ingestHealthReport": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CloudHealth/healthmodels/{healthModelName}/entities/{entityName}/ingestHealthReport",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "signalName",
        "wire": "signalName",
      },
      {
        "arg": "healthState",
        "wire": "healthState",
      },
      {
        "arg": "value",
        "wire": "value",
      },
      {
        "arg": "evaluationRules",
        "wire": "evaluationRules",
      },
      {
        "arg": "expiresInMinutes",
        "wire": "expiresInMinutes",
      },
      {
        "arg": "additionalContext",
        "wire": "additionalContext",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-01-01-preview",
    ],
  },
  "addDataAnnotation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CloudHealth/healthmodels/{healthModelName}/entities/{entityName}/addDataAnnotation",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "annotationDetails",
        "wire": "annotationDetails",
      },
      {
        "arg": "description",
        "wire": "description",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-09-01-preview",
      "2026-05-01-preview",
    ],
  },
  "getDataAnnotations": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CloudHealth/healthmodels/{healthModelName}/entities/{entityName}/getDataAnnotations",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "startAt",
        "wire": "startAt",
      },
      {
        "arg": "endAt",
        "wire": "endAt",
      },
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "nextMarker",
        "wire": "nextMarker",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-09-01-preview",
      "2026-05-01-preview",
    ],
  },
  "getSignalRecommendations": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CloudHealth/healthmodels/{healthModelName}/entities/{entityName}/getSignalRecommendations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-09-01-preview",
      "2026-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CloudHealth",
    "resourceType": "healthmodels/entities",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CloudHealth/healthmodels/{healthModelName}/entities/{entityName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "healthModelName": "healthModelName",
      "entityName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-01-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.signalGroups.azureResource.signals[].dimension",
        null,
        "2026-11-01",
      ],
      [
        "properties.signalGroups.azureResource.signals[].evaluationRules.degradedRule.sensitivity",
        "2026-11-01",
        null,
      ],
      [
        "properties.signalGroups.azureResource.signals[].evaluationRules.degradedRule.lookBackWindow",
        "2026-11-01",
        "2026-11-01",
      ],
      [
        "properties.signalGroups.azureResource.signals[].evaluationRules.unhealthyRule.sensitivity",
        "2026-11-01",
        null,
      ],
      [
        "properties.signalGroups.azureResource.signals[].evaluationRules.unhealthyRule.lookBackWindow",
        "2026-11-01",
        "2026-11-01",
      ],
      [
        "properties.signalGroups.azureResource.resourceHealth",
        "2026-11-01",
        null,
      ],
      [
        "properties.signalGroups.azureLogAnalytics.signals[].evaluationRules.degradedRule.sensitivity",
        "2026-11-01",
        null,
      ],
      [
        "properties.signalGroups.azureLogAnalytics.signals[].evaluationRules.degradedRule.lookBackWindow",
        "2026-11-01",
        "2026-11-01",
      ],
      [
        "properties.signalGroups.azureLogAnalytics.signals[].evaluationRules.unhealthyRule.sensitivity",
        "2026-11-01",
        null,
      ],
      [
        "properties.signalGroups.azureLogAnalytics.signals[].evaluationRules.unhealthyRule.lookBackWindow",
        "2026-11-01",
        "2026-11-01",
      ],
      [
        "properties.signalGroups.azureMonitorWorkspace.signals[].evaluationRules.degradedRule.sensitivity",
        "2026-11-01",
        null,
      ],
      [
        "properties.signalGroups.azureMonitorWorkspace.signals[].evaluationRules.degradedRule.lookBackWindow",
        "2026-11-01",
        "2026-11-01",
      ],
      [
        "properties.signalGroups.azureMonitorWorkspace.signals[].evaluationRules.unhealthyRule.sensitivity",
        "2026-11-01",
        null,
      ],
      [
        "properties.signalGroups.azureMonitorWorkspace.signals[].evaluationRules.unhealthyRule.lookBackWindow",
        "2026-11-01",
        "2026-11-01",
      ],
      [
        "properties.signalAggregationGroups",
        "2026-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const EntityCoordinatesInput = z.object({
  "x": z.number().describe("X Coordinate"),
  "y": z.number().describe("Y Coordinate"),
});

const IconDefinitionInput = z.object({
  "iconName": z.string().describe(
    "Name of the built-in icon, or 'Custom' to use customData",
  ),
  "customData": z.string().describe(
    "Custom data. Base64-encoded SVG data. If set, this overrides the built-in icon.",
  ).nullish(),
});

const ThresholdRuleV2Input = z.object({
  "operator": z.string().describe(
    "Operator how to compare the signal value with the threshold Known values: GreaterThan, LessThan, LessThanOrEqual, GreaterThanOrEqual, Equal, NotEqual, Dynamic.",
  ),
  "threshold": z.number().describe("Threshold value").nullish(),
  "sensitivity": z.string().describe(
    "Sensitivity level for dynamic threshold detection. Only applicable when operator is Dynamic. Known values: Low, Medium, High.",
  ).nullish(),
  "lookBackWindow": z.string().describe(
    "ISO 8601 duration for the historical look-back window used by dynamic threshold computation. Only applicable when operator is Dynamic. Known values: PT5M, PT15M, PT30M, PT1H.",
  ).nullish(),
});

const EvaluationRuleInput = z.object({
  "degradedRule": ThresholdRuleV2Input.describe(
    "Degraded rule with static threshold.",
  ).nullish(),
  "unhealthyRule": ThresholdRuleV2Input.describe(
    "Unhealthy rule with static threshold.",
  ),
});

const AzureResourceSignalInput = z.object({
  "signalKind": z.literal("AzureResourceMetric").describe(
    "Kind of the signal instance",
  ),
  "name": z.string().describe("Unique name of the signal within the entity."),
  "signalDefinitionName": z.string().describe(
    "Optional reference to a signal definition that provides default values.",
  ).nullish(),
  "metricNamespace": z.string().describe("Metric namespace").nullish(),
  "metricName": z.string().describe("Name of the metric").nullish(),
  "timeGrain": z.string().describe(
    "Time range of signal. ISO duration format like PT10M.",
  ).nullish(),
  "aggregationType": z.string().describe(
    "Type of aggregation to apply to the metric Known values: None, Average, Count, Minimum, Maximum, Total.",
  ).nullish(),
  "dimension": z.string().describe("Optional: Dimension to split by").nullish(),
  "dimensionFilter": z.string().describe(
    "Optional: Dimension filter to apply to the dimension.",
  ).nullish(),
  "displayName": z.string().describe("Display name").nullish(),
  "refreshInterval": z.string().describe(
    "Interval in which the signal is being evaluated. Defaults to PT1M (1 minute). Known values: PT1M, PT5M, PT10M, PT15M, PT30M, PT1H, PT2H.",
  ).nullish(),
  "dataUnit": z.string().describe(
    "Unit of the signal result (e.g. Bytes, MilliSeconds, Percent, Count))",
  ).nullish(),
  "evaluationRules": EvaluationRuleInput.describe(
    "Evaluation rules for the signal definition",
  ).nullish(),
});

const AzureResourceHealthSignalInput = z.object({
  "enabled": z.string().describe(
    "Whether to automatically add a signal for the Azure resource's availability state from Azure Resource Health. Defaults to Enabled. Known values: Enabled, Disabled.",
  ).nullish(),
});

const AzureResourceSignalsInput = z.object({
  "authenticationSetting": z.string().describe(
    "Reference to the name of the authentication setting which is used for querying the data source.",
  ),
  "azureResourceId": z.string().describe("Azure resource ID"),
  "azureResourceKind": z.string().describe(
    "Azure resource kind (e.g., 'functionapp'). Populated by the UI for icon rendering. Can be null if not populated.",
  ).nullish(),
  "signals": z.array(AzureResourceSignalInput).describe(
    "Signals assigned to this group.",
  ).nullish(),
  "resourceHealth": AzureResourceHealthSignalInput.describe(
    "Optional configuration for automatically adding a signal based on the resource's availability state in Azure Resource Health.",
  ).nullish(),
});

const LogAnalyticsSignalInput = z.object({
  "signalKind": z.literal("LogAnalyticsQuery").describe(
    "Kind of the signal instance",
  ),
  "name": z.string().describe("Unique name of the signal within the entity."),
  "signalDefinitionName": z.string().describe(
    "Optional reference to a signal definition that provides default values.",
  ).nullish(),
  "queryText": z.string().describe("Query text in KQL syntax").nullish(),
  "timeGrain": z.string().describe(
    "Time range of signal. ISO duration format like PT10M. If not specified, the KQL query must define a time range.",
  ).nullish(),
  "valueColumnName": z.string().describe(
    "Name of the column in the result set to evaluate against the thresholds. Defaults to the first column in the result set if not specified. The column must be numeric.",
  ).nullish(),
  "displayName": z.string().describe("Display name").nullish(),
  "refreshInterval": z.string().describe(
    "Interval in which the signal is being evaluated. Defaults to PT1M (1 minute). Known values: PT1M, PT5M, PT10M, PT15M, PT30M, PT1H, PT2H.",
  ).nullish(),
  "dataUnit": z.string().describe(
    "Unit of the signal result (e.g. Bytes, MilliSeconds, Percent, Count))",
  ).nullish(),
  "evaluationRules": EvaluationRuleInput.describe(
    "Evaluation rules for the signal definition",
  ).nullish(),
});

const LogAnalyticsSignalsInput = z.object({
  "authenticationSetting": z.string().describe(
    "Reference to the name of the authentication setting which is used for querying the data source.",
  ),
  "logAnalyticsWorkspaceResourceId": z.string().describe(
    "Log Analytics workspace resource ID.",
  ),
  "signals": z.array(LogAnalyticsSignalInput).describe(
    "Signals assigned to this group.",
  ).nullish(),
});

const PrometheusMetricsSignalInput = z.object({
  "signalKind": z.literal("PrometheusMetricsQuery").describe(
    "Kind of the signal instance",
  ),
  "name": z.string().describe("Unique name of the signal within the entity."),
  "signalDefinitionName": z.string().describe(
    "Optional reference to a signal definition that provides default values.",
  ).nullish(),
  "queryText": z.string().describe("Query text in PromQL syntax").nullish(),
  "timeGrain": z.string().describe(
    "Time range of signal. ISO duration format like PT10M.",
  ).nullish(),
  "displayName": z.string().describe("Display name").nullish(),
  "refreshInterval": z.string().describe(
    "Interval in which the signal is being evaluated. Defaults to PT1M (1 minute). Known values: PT1M, PT5M, PT10M, PT15M, PT30M, PT1H, PT2H.",
  ).nullish(),
  "dataUnit": z.string().describe(
    "Unit of the signal result (e.g. Bytes, MilliSeconds, Percent, Count))",
  ).nullish(),
  "evaluationRules": EvaluationRuleInput.describe(
    "Evaluation rules for the signal definition",
  ).nullish(),
});

const AzureMonitorWorkspaceSignalsInput = z.object({
  "authenticationSetting": z.string().describe(
    "Reference to the name of the authentication setting which is used for querying the data source.",
  ),
  "azureMonitorWorkspaceResourceId": z.string().describe(
    "Azure Monitor workspace resource ID.",
  ),
  "signals": z.array(PrometheusMetricsSignalInput).describe(
    "Signals assigned to this signal group.",
  ).nullish(),
});

const DependenciesSignalGroupV2Input = z.object({
  "aggregationType": z.string().describe(
    "Aggregation type for child dependencies. Known values: WorstOf, BestOf, MinHealthy, MaxNotHealthy.",
  ),
  "degradedThreshold": z.number().describe(
    "Degraded threshold for aggregation. For MinHealthy: parent is degraded when healthy count/percentage falls to or below this value. For MaxNotHealthy: parent is degraded when not-healthy count/percentage reaches or exceeds this value. Optional — if not set, there is no degraded state (transitions directly from Healthy to Unhealthy).",
  ).nullish(),
  "unhealthyThreshold": z.number().describe(
    "Unhealthy threshold for aggregation. For MinHealthy: parent is unhealthy when healthy count/percentage falls to or below this value. For MaxNotHealthy: parent is unhealthy when not-healthy count/percentage reaches or exceeds this value. Required when aggregationType is MinHealthy or MaxNotHealthy.",
  ).nullish(),
  "unit": z.string().describe(
    "Unit type for the aggregation thresholds. Required when aggregationType is MinHealthy or MaxNotHealthy. Known values: Absolute, Percentage.",
  ).nullish(),
  "ignoreUnknown": z.boolean().describe(
    "If true, children with Unknown health state are excluded from aggregation calculations. Defaults to true.",
  ).nullish(),
});

const SignalGroupsInput = z.object({
  "azureResource": AzureResourceSignalsInput.describe(
    "Azure Resource Signal Group",
  ).nullish(),
  "azureLogAnalytics": LogAnalyticsSignalsInput.describe(
    "Log Analytics Signal Group",
  ).nullish(),
  "azureMonitorWorkspace": AzureMonitorWorkspaceSignalsInput.describe(
    "Azure Monitor Workspace Signal Group",
  ).nullish(),
  "dependencies": DependenciesSignalGroupV2Input.describe(
    "Settings for dependency signals to control how the health state of child entities influences the health state of the parent entity.",
  ).nullish(),
});

const SignalAggregationGroupInput = z.object({
  "name": z.string().describe(
    "Name of the aggregation group. Unique within the entity.",
  ),
  "displayName": z.string().describe("Display name").nullish(),
  "aggregationType": z.string().describe(
    "Aggregation strategy applied across the members of this group. Known values: WorstOf, BestOf, MinHealthy, MaxNotHealthy.",
  ).nullish(),
  "members": z.array(z.string()).describe(
    "Names of signals on this entity which are members of the group. Members are matched by name; references to signals that do not currently exist on the entity are accepted (typically for pre-declared external signals) and surfaced via 'unresolvedMembers'. A signal may be listed in multiple groups; no duplicates within this list.",
  ),
  "degradedThreshold": z.number().describe(
    "Degraded threshold for threshold-bearing strategies (MinHealthy, MaxNotHealthy). For MinHealthy: group is degraded when the healthy member count/percentage falls to or below this value. For MaxNotHealthy: group is degraded when the not-healthy member count/percentage reaches or exceeds this value. Optional — if not set, the group transitions directly between Healthy and Unhealthy. MUST NOT be set when aggregationType is WorstOf or BestOf.",
  ).nullish(),
  "unhealthyThreshold": z.number().describe(
    "Unhealthy threshold for threshold-bearing strategies. Required when aggregationType is MinHealthy or MaxNotHealthy; MUST NOT be set otherwise.",
  ).nullish(),
  "unit": z.string().describe(
    "Unit type for the thresholds. Required when aggregationType is MinHealthy or MaxNotHealthy; MUST NOT be set otherwise. Known values: Absolute, Percentage.",
  ).nullish(),
  "ignoreUnknown": z.boolean().describe(
    "If true (default), members reporting Unknown are excluded from the aggregation. For MinHealthy and MaxNotHealthy this flag affects the denominator/count and is meaningful. For WorstOf and BestOf the flag has no observable effect: under WorstOf, Unknown=0 is the lowest severity and can never beat any non-Unknown member in a Max() so filtering it changes nothing observable; under BestOf, Unknown is unconditionally excluded by the strategy itself irrespective of the flag. The flag is retained on the contract for vocabulary symmetry across all four strategies.",
  ).nullish(),
});

const AlertConfigurationInput = z.object({
  "severity": z.string().describe(
    "The severity of triggered alert. Known values: Sev0, Sev1, Sev2, Sev3, Sev4.",
  ),
  "description": z.string().describe("The alert rule description.").nullish(),
  "actionGroupIds": z.array(z.string()).describe(
    "Optional list of action group resource IDs to be notified when the alert is triggered.",
  ).nullish(),
});

const EntityAlertsInput = z.object({
  "unhealthy": AlertConfigurationInput.describe(
    "Alert to be triggered on state change to unhealthy",
  ).nullish(),
  "degraded": AlertConfigurationInput.describe(
    "Alert to be triggered on state change to degraded",
  ).nullish(),
});

const EntityPropertiesInput = z.object({
  "displayName": z.string().describe("Display name").nullish(),
  "canvasPosition": EntityCoordinatesInput.describe(
    "Positioning of the entity on the model canvas",
  ).nullish(),
  "icon": IconDefinitionInput.describe(
    "Visual icon definition. If not set, a default icon is used.",
  ).nullish(),
  "healthObjective": z.number().describe(
    "Health objective as a percentage of time the entity should be healthy.",
  ).nullish(),
  "impact": z.string().describe(
    "Impact of the entity in health state propagation Known values: Standard, Limited, Suppressed.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Optional set of tags (key-value pairs)",
  ).nullish(),
  "signalGroups": SignalGroupsInput.describe(
    "Signal groups which are assigned to this entity",
  ).nullish(),
  "signalAggregationGroups": z.array(SignalAggregationGroupInput).describe(
    "Logical aggregation groups over the signals on this entity. Overlap is allowed: the same signal may appear in more than one group's members. Each group is evaluated independently according to its strategy, and a shared signal can contribute to multiple group states and related per-group telemetry. Group states contribute alongside any ungrouped signals and the dependency-aggregated child health to the entity's overall worst-of composite.",
  ).nullish(),
  "alerts": EntityAlertsInput.describe("Alert configuration for this entity")
    .nullish(),
});

const EntityCoordinatesCreate: z.ZodType = z.object({
  "x": z.number().nullish(),
  "y": z.number().nullish(),
});

const IconDefinitionCreate: z.ZodType = z.object({
  "iconName": z.string().nullish(),
  "customData": z.string().nullish(),
});

const ThresholdRuleV2Create: z.ZodType = z.object({
  "operator": z.string().nullish(),
  "threshold": z.number().nullish(),
  "sensitivity": z.string().nullish(),
  "lookBackWindow": z.string().nullish(),
});

const EvaluationRuleCreate: z.ZodType = z.object({
  "degradedRule": ThresholdRuleV2Create.nullish(),
  "unhealthyRule": ThresholdRuleV2Create.nullish(),
});

const AzureResourceSignalCreate: z.ZodType = z.object({
  "signalKind": z.literal("AzureResourceMetric").nullish(),
  "name": z.string().nullish(),
  "signalDefinitionName": z.string().nullish(),
  "metricNamespace": z.string().nullish(),
  "metricName": z.string().nullish(),
  "timeGrain": z.string().nullish(),
  "aggregationType": z.string().nullish(),
  "dimension": z.string().nullish(),
  "dimensionFilter": z.string().nullish(),
  "displayName": z.string().nullish(),
  "refreshInterval": z.string().nullish(),
  "dataUnit": z.string().nullish(),
  "evaluationRules": EvaluationRuleCreate.nullish(),
});

const AzureResourceHealthSignalCreate: z.ZodType = z.object({
  "enabled": z.string().nullish(),
});

const AzureResourceSignalsCreate: z.ZodType = z.object({
  "authenticationSetting": z.string().nullish(),
  "azureResourceId": z.string().nullish(),
  "azureResourceKind": z.string().nullish(),
  "signals": z.array(AzureResourceSignalCreate).nullish(),
  "resourceHealth": AzureResourceHealthSignalCreate.nullish(),
});

const LogAnalyticsSignalCreate: z.ZodType = z.object({
  "signalKind": z.literal("LogAnalyticsQuery").nullish(),
  "name": z.string().nullish(),
  "signalDefinitionName": z.string().nullish(),
  "queryText": z.string().nullish(),
  "timeGrain": z.string().nullish(),
  "valueColumnName": z.string().nullish(),
  "displayName": z.string().nullish(),
  "refreshInterval": z.string().nullish(),
  "dataUnit": z.string().nullish(),
  "evaluationRules": EvaluationRuleCreate.nullish(),
});

const LogAnalyticsSignalsCreate: z.ZodType = z.object({
  "authenticationSetting": z.string().nullish(),
  "logAnalyticsWorkspaceResourceId": z.string().nullish(),
  "signals": z.array(LogAnalyticsSignalCreate).nullish(),
});

const PrometheusMetricsSignalCreate: z.ZodType = z.object({
  "signalKind": z.literal("PrometheusMetricsQuery").nullish(),
  "name": z.string().nullish(),
  "signalDefinitionName": z.string().nullish(),
  "queryText": z.string().nullish(),
  "timeGrain": z.string().nullish(),
  "displayName": z.string().nullish(),
  "refreshInterval": z.string().nullish(),
  "dataUnit": z.string().nullish(),
  "evaluationRules": EvaluationRuleCreate.nullish(),
});

const AzureMonitorWorkspaceSignalsCreate: z.ZodType = z.object({
  "authenticationSetting": z.string().nullish(),
  "azureMonitorWorkspaceResourceId": z.string().nullish(),
  "signals": z.array(PrometheusMetricsSignalCreate).nullish(),
});

const DependenciesSignalGroupV2Create: z.ZodType = z.object({
  "aggregationType": z.string().nullish(),
  "degradedThreshold": z.number().nullish(),
  "unhealthyThreshold": z.number().nullish(),
  "unit": z.string().nullish(),
  "ignoreUnknown": z.boolean().nullish(),
});

const SignalGroupsCreate: z.ZodType = z.object({
  "azureResource": AzureResourceSignalsCreate.nullish(),
  "azureLogAnalytics": LogAnalyticsSignalsCreate.nullish(),
  "azureMonitorWorkspace": AzureMonitorWorkspaceSignalsCreate.nullish(),
  "dependencies": DependenciesSignalGroupV2Create.nullish(),
});

const SignalAggregationGroupCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "displayName": z.string().nullish(),
  "aggregationType": z.string().nullish(),
  "members": z.array(z.string()).nullish(),
  "degradedThreshold": z.number().nullish(),
  "unhealthyThreshold": z.number().nullish(),
  "unit": z.string().nullish(),
  "ignoreUnknown": z.boolean().nullish(),
});

const AlertConfigurationCreate: z.ZodType = z.object({
  "severity": z.string().nullish(),
  "description": z.string().nullish(),
  "actionGroupIds": z.array(z.string()).nullish(),
});

const EntityAlertsCreate: z.ZodType = z.object({
  "unhealthy": AlertConfigurationCreate.nullish(),
  "degraded": AlertConfigurationCreate.nullish(),
});

const EntityPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "canvasPosition": EntityCoordinatesCreate.nullish(),
  "icon": IconDefinitionCreate.nullish(),
  "healthObjective": z.number().nullish(),
  "impact": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "signalGroups": SignalGroupsCreate.nullish(),
  "signalAggregationGroups": z.array(SignalAggregationGroupCreate).nullish(),
  "alerts": EntityAlertsCreate.nullish(),
});

const HealthReportEvaluationRuleInput = z.object({
  "degradedRule": ThresholdRuleV2Input.describe(
    "Degraded rule with static threshold.",
  ).nullish(),
  "unhealthyRule": ThresholdRuleV2Input.describe(
    "Unhealthy rule with static threshold.",
  ),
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

const EntityCoordinates = z.looseObject({
  "x": z.number().describe("X Coordinate").nullish(),
  "y": z.number().describe("Y Coordinate").nullish(),
});

const IconDefinition = z.looseObject({
  "iconName": z.string().describe(
    "Name of the built-in icon, or 'Custom' to use customData",
  ).nullish(),
  "customData": z.string().describe(
    "Custom data. Base64-encoded SVG data. If set, this overrides the built-in icon.",
  ).nullish(),
});

const SignalStatus = z.looseObject({
  "healthState": z.string().describe("Health state of this signal").nullish(),
  "value": z.number().describe("Reported value of the signal").nullish(),
  "reportedAt": z.string().describe("Timestamp when the value was reported")
    .nullish(),
  "error": z.string().describe(
    "Error message if the signal status cannot be retrieved",
  ).nullish(),
  "additionalContext": z.string().describe(
    "Additional context as provided by the submitter",
  ).nullish(),
});

const ThresholdRuleV2 = z.looseObject({
  "operator": z.string().describe(
    "Operator how to compare the signal value with the threshold",
  ).nullish(),
  "threshold": z.number().describe("Threshold value").nullish(),
  "sensitivity": z.string().describe(
    "Sensitivity level for dynamic threshold detection. Only applicable when operator is Dynamic.",
  ).nullish(),
  "lookBackWindow": z.string().describe(
    "ISO 8601 duration for the historical look-back window used by dynamic threshold computation. Only applicable when operator is Dynamic.",
  ).nullish(),
});

const EvaluationRule = z.looseObject({
  "degradedRule": ThresholdRuleV2.describe(
    "Degraded rule with static threshold.",
  ).nullish(),
  "unhealthyRule": ThresholdRuleV2.describe(
    "Unhealthy rule with static threshold.",
  ).nullish(),
});

const AzureResourceSignal = z.looseObject({
  "signalKind": z.literal("AzureResourceMetric").describe(
    "Kind of the signal instance",
  ).nullish(),
  "name": z.string().describe("Unique name of the signal within the entity.")
    .nullish(),
  "signalDefinitionName": z.string().describe(
    "Optional reference to a signal definition that provides default values.",
  ).nullish(),
  "status": SignalStatus.describe("Current status of the signal.").nullish(),
  "metricNamespace": z.string().describe("Metric namespace").nullish(),
  "metricName": z.string().describe("Name of the metric").nullish(),
  "timeGrain": z.string().describe(
    "Time range of signal. ISO duration format like PT10M.",
  ).nullish(),
  "aggregationType": z.string().describe(
    "Type of aggregation to apply to the metric",
  ).nullish(),
  "dimension": z.string().describe("Optional: Dimension to split by").nullish(),
  "dimensionFilter": z.string().describe(
    "Optional: Dimension filter to apply to the dimension.",
  ).nullish(),
  "displayName": z.string().describe("Display name").nullish(),
  "refreshInterval": z.string().describe(
    "Interval in which the signal is being evaluated. Defaults to PT1M (1 minute).",
  ).nullish(),
  "dataUnit": z.string().describe(
    "Unit of the signal result (e.g. Bytes, MilliSeconds, Percent, Count))",
  ).nullish(),
  "evaluationRules": EvaluationRule.describe(
    "Evaluation rules for the signal definition",
  ).nullish(),
});

const AzureResourceHealthSignalStatus = z.looseObject({
  "healthState": z.string().describe("Health state of this signal").nullish(),
  "value": z.number().describe("Reported value of the signal").nullish(),
  "reportedAt": z.string().describe("Timestamp when the value was reported")
    .nullish(),
  "error": z.string().describe(
    "Error message if the signal status cannot be retrieved",
  ).nullish(),
  "additionalContext": z.string().describe(
    "Additional context as provided by the submitter",
  ).nullish(),
  "availabilityState": z.string().describe(
    "Availability state of the Azure resource as reported by Azure Resource Health.",
  ).nullish(),
  "category": z.string().describe(
    "Whether the status changing event was planned or unplanned.",
  ).nullish(),
  "detailedStatus": z.string().describe(
    "Detailed status of the Azure resource as reported by Azure Resource Health.",
  ).nullish(),
  "summary": z.string().describe(
    "Human-readable summary of the current availability state from Azure Resource Health.",
  ).nullish(),
  "reasonType": z.string().describe(
    "Reason type for the current availability state (e.g. 'Unplanned', 'Planned', 'UserInitiated').",
  ).nullish(),
  "reasonChronicity": z.string().describe(
    "Whether the current availability state is 'Persistent' or 'Transient'.",
  ).nullish(),
  "availabilityReportedTime": z.string().describe(
    "Timestamp when Azure Resource Health observed the current availability state.",
  ).nullish(),
});

const AzureResourceHealthSignal = z.looseObject({
  "enabled": z.string().describe(
    "Whether to automatically add a signal for the Azure resource's availability state from Azure Resource Health. Defaults to Enabled.",
  ).nullish(),
  "signalName": z.string().describe(
    "The unique name of the Azure resource health signal. System assigned.",
  ).nullish(),
  "status": AzureResourceHealthSignalStatus.describe(
    "Current status of the Azure resource health signal.",
  ).nullish(),
});

const AzureResourceSignals = z.looseObject({
  "authenticationSetting": z.string().describe(
    "Reference to the name of the authentication setting which is used for querying the data source.",
  ).nullish(),
  "azureResourceId": z.string().describe("Azure resource ID").nullish(),
  "azureResourceKind": z.string().describe(
    "Azure resource kind (e.g., 'functionapp'). Populated by the UI for icon rendering. Can be null if not populated.",
  ).nullish(),
  "signals": z.array(AzureResourceSignal).describe(
    "Signals assigned to this group.",
  ).nullish(),
  "resourceHealth": AzureResourceHealthSignal.describe(
    "Optional configuration for automatically adding a signal based on the resource's availability state in Azure Resource Health.",
  ).nullish(),
});

const LogAnalyticsSignal = z.looseObject({
  "signalKind": z.literal("LogAnalyticsQuery").describe(
    "Kind of the signal instance",
  ).nullish(),
  "name": z.string().describe("Unique name of the signal within the entity.")
    .nullish(),
  "signalDefinitionName": z.string().describe(
    "Optional reference to a signal definition that provides default values.",
  ).nullish(),
  "status": SignalStatus.describe("Current status of the signal.").nullish(),
  "queryText": z.string().describe("Query text in KQL syntax").nullish(),
  "timeGrain": z.string().describe(
    "Time range of signal. ISO duration format like PT10M. If not specified, the KQL query must define a time range.",
  ).nullish(),
  "valueColumnName": z.string().describe(
    "Name of the column in the result set to evaluate against the thresholds. Defaults to the first column in the result set if not specified. The column must be numeric.",
  ).nullish(),
  "displayName": z.string().describe("Display name").nullish(),
  "refreshInterval": z.string().describe(
    "Interval in which the signal is being evaluated. Defaults to PT1M (1 minute).",
  ).nullish(),
  "dataUnit": z.string().describe(
    "Unit of the signal result (e.g. Bytes, MilliSeconds, Percent, Count))",
  ).nullish(),
  "evaluationRules": EvaluationRule.describe(
    "Evaluation rules for the signal definition",
  ).nullish(),
});

const LogAnalyticsSignals = z.looseObject({
  "authenticationSetting": z.string().describe(
    "Reference to the name of the authentication setting which is used for querying the data source.",
  ).nullish(),
  "logAnalyticsWorkspaceResourceId": z.string().describe(
    "Log Analytics workspace resource ID.",
  ).nullish(),
  "signals": z.array(LogAnalyticsSignal).describe(
    "Signals assigned to this group.",
  ).nullish(),
});

const PrometheusMetricsSignal = z.looseObject({
  "signalKind": z.literal("PrometheusMetricsQuery").describe(
    "Kind of the signal instance",
  ).nullish(),
  "name": z.string().describe("Unique name of the signal within the entity.")
    .nullish(),
  "signalDefinitionName": z.string().describe(
    "Optional reference to a signal definition that provides default values.",
  ).nullish(),
  "status": SignalStatus.describe("Current status of the signal.").nullish(),
  "queryText": z.string().describe("Query text in PromQL syntax").nullish(),
  "timeGrain": z.string().describe(
    "Time range of signal. ISO duration format like PT10M.",
  ).nullish(),
  "displayName": z.string().describe("Display name").nullish(),
  "refreshInterval": z.string().describe(
    "Interval in which the signal is being evaluated. Defaults to PT1M (1 minute).",
  ).nullish(),
  "dataUnit": z.string().describe(
    "Unit of the signal result (e.g. Bytes, MilliSeconds, Percent, Count))",
  ).nullish(),
  "evaluationRules": EvaluationRule.describe(
    "Evaluation rules for the signal definition",
  ).nullish(),
});

const AzureMonitorWorkspaceSignals = z.looseObject({
  "authenticationSetting": z.string().describe(
    "Reference to the name of the authentication setting which is used for querying the data source.",
  ).nullish(),
  "azureMonitorWorkspaceResourceId": z.string().describe(
    "Azure Monitor workspace resource ID.",
  ).nullish(),
  "signals": z.array(PrometheusMetricsSignal).describe(
    "Signals assigned to this signal group.",
  ).nullish(),
});

const DependenciesSignalGroupV2 = z.looseObject({
  "aggregationType": z.string().describe(
    "Aggregation type for child dependencies.",
  ).nullish(),
  "degradedThreshold": z.number().describe(
    "Degraded threshold for aggregation. For MinHealthy: parent is degraded when healthy count/percentage falls to or below this value. For MaxNotHealthy: parent is degraded when not-healthy count/percentage reaches or exceeds this value. Optional — if not set, there is no degraded state (transitions directly from Healthy to Unhealthy).",
  ).nullish(),
  "unhealthyThreshold": z.number().describe(
    "Unhealthy threshold for aggregation. For MinHealthy: parent is unhealthy when healthy count/percentage falls to or below this value. For MaxNotHealthy: parent is unhealthy when not-healthy count/percentage reaches or exceeds this value. Required when aggregationType is MinHealthy or MaxNotHealthy.",
  ).nullish(),
  "unit": z.string().describe(
    "Unit type for the aggregation thresholds. Required when aggregationType is MinHealthy or MaxNotHealthy.",
  ).nullish(),
  "ignoreUnknown": z.boolean().describe(
    "If true, children with Unknown health state are excluded from aggregation calculations. Defaults to true.",
  ).nullish(),
});

const ExternalSignal = z.looseObject({
  "signalKind": z.literal("External").describe("Kind of the signal instance")
    .nullish(),
  "name": z.string().describe("Unique name of the signal within the entity.")
    .nullish(),
  "signalDefinitionName": z.string().describe(
    "Optional reference to a signal definition that provides default values.",
  ).nullish(),
  "status": SignalStatus.describe("Current status of the signal.").nullish(),
  "evaluationRules": EvaluationRule.describe(
    "Evaluation rules for the external signal as submitted.",
  ).nullish(),
});

const ExternalSignalGroup = z.looseObject({
  "signals": z.array(ExternalSignal).describe(
    "Signals assigned to this signal group.",
  ).nullish(),
});

const SignalGroups = z.looseObject({
  "azureResource": AzureResourceSignals.describe("Azure Resource Signal Group")
    .nullish(),
  "azureLogAnalytics": LogAnalyticsSignals.describe(
    "Log Analytics Signal Group",
  ).nullish(),
  "azureMonitorWorkspace": AzureMonitorWorkspaceSignals.describe(
    "Azure Monitor Workspace Signal Group",
  ).nullish(),
  "dependencies": DependenciesSignalGroupV2.describe(
    "Settings for dependency signals to control how the health state of child entities influences the health state of the parent entity.",
  ).nullish(),
  "external": ExternalSignalGroup.describe(
    "List of signals which have been externally submitted for this entity.",
  ).nullish(),
});

const SignalAggregationGroup = z.looseObject({
  "name": z.string().describe(
    "Name of the aggregation group. Unique within the entity.",
  ).nullish(),
  "displayName": z.string().describe("Display name").nullish(),
  "aggregationType": z.string().describe(
    "Aggregation strategy applied across the members of this group.",
  ).nullish(),
  "members": z.array(z.string()).describe(
    "Names of signals on this entity which are members of the group. Members are matched by name; references to signals that do not currently exist on the entity are accepted (typically for pre-declared external signals) and surfaced via 'unresolvedMembers'. A signal may be listed in multiple groups; no duplicates within this list.",
  ).nullish(),
  "degradedThreshold": z.number().describe(
    "Degraded threshold for threshold-bearing strategies (MinHealthy, MaxNotHealthy). For MinHealthy: group is degraded when the healthy member count/percentage falls to or below this value. For MaxNotHealthy: group is degraded when the not-healthy member count/percentage reaches or exceeds this value. Optional — if not set, the group transitions directly between Healthy and Unhealthy. MUST NOT be set when aggregationType is WorstOf or BestOf.",
  ).nullish(),
  "unhealthyThreshold": z.number().describe(
    "Unhealthy threshold for threshold-bearing strategies. Required when aggregationType is MinHealthy or MaxNotHealthy; MUST NOT be set otherwise.",
  ).nullish(),
  "unit": z.string().describe(
    "Unit type for the thresholds. Required when aggregationType is MinHealthy or MaxNotHealthy; MUST NOT be set otherwise.",
  ).nullish(),
  "ignoreUnknown": z.boolean().describe(
    "If true (default), members reporting Unknown are excluded from the aggregation. For MinHealthy and MaxNotHealthy this flag affects the denominator/count and is meaningful. For WorstOf and BestOf the flag has no observable effect: under WorstOf, Unknown=0 is the lowest severity and can never beat any non-Unknown member in a Max() so filtering it changes nothing observable; under BestOf, Unknown is unconditionally excluded by the strategy itself irrespective of the flag. The flag is retained on the contract for vocabulary symmetry across all four strategies.",
  ).nullish(),
  "aggregatedHealthState": z.string().describe(
    "Computed aggregated health state of the group as of the last entity evaluation. Unknown if no resolvable members or all members filtered out.",
  ).nullish(),
  "unresolvedMembers": z.array(z.string()).describe(
    "Members listed in 'members' that do not currently resolve to a signal on this entity at the time of the last entity evaluation. Treated as Unknown during aggregation. Empty/omitted when every member resolves.",
  ).nullish(),
});

const AlertConfiguration = z.looseObject({
  "severity": z.string().describe("The severity of triggered alert.").nullish(),
  "description": z.string().describe("The alert rule description.").nullish(),
  "actionGroupIds": z.array(z.string()).describe(
    "Optional list of action group resource IDs to be notified when the alert is triggered.",
  ).nullish(),
});

const EntityAlerts = z.looseObject({
  "unhealthy": AlertConfiguration.describe(
    "Alert to be triggered on state change to unhealthy",
  ).nullish(),
  "degraded": AlertConfiguration.describe(
    "Alert to be triggered on state change to degraded",
  ).nullish(),
});

const EntityProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Creating"),
    z.literal("Deleting"),
  ]).describe("The status of the last operation.").nullish(),
  "displayName": z.string().describe("Display name").nullish(),
  "canvasPosition": EntityCoordinates.describe(
    "Positioning of the entity on the model canvas",
  ).nullish(),
  "icon": IconDefinition.describe(
    "Visual icon definition. If not set, a default icon is used.",
  ).nullish(),
  "healthObjective": z.number().describe(
    "Health objective as a percentage of time the entity should be healthy.",
  ).nullish(),
  "impact": z.string().describe(
    "Impact of the entity in health state propagation",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Optional set of tags (key-value pairs)",
  ).nullish(),
  "signalGroups": SignalGroups.describe(
    "Signal groups which are assigned to this entity",
  ).nullish(),
  "signalAggregationGroups": z.array(SignalAggregationGroup).describe(
    "Logical aggregation groups over the signals on this entity. Overlap is allowed: the same signal may appear in more than one group's members. Each group is evaluated independently according to its strategy, and a shared signal can contribute to multiple group states and related per-group telemetry. Group states contribute alongside any ungrouped signals and the dependency-aggregated child health to the entity's overall worst-of composite.",
  ).nullish(),
  "discoveredBy": z.string().describe(
    "Discovered by which discovery rule. If set, the entity cannot be deleted manually.",
  ).nullish(),
  "healthState": z.string().describe("Health state of this entity").nullish(),
  "alerts": EntityAlerts.describe("Alert configuration for this entity")
    .nullish(),
});

const Entity = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the entity. Must be unique within a health model.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EntityProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EntityPropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "healthModelName": z.string().describe("Path parameter healthModelName.")
    .optional(),
  "name": z.string().describe(
    "Name of the healthmodel-entity (path parameter entityName).",
  ).optional(),
  "properties": EntityPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.CloudHealth/healthmodels/entities. Registered at `@swamp/azure/cloudhealth/healthmodel-entity`. */
export const model = {
  type: "@swamp/azure/cloudhealth/healthmodel-entity",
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
        "Microsoft.CloudHealth/healthmodels/entities as last read from Azure",
      schema: Entity,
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
      description: "A healthmodel-entity found by list, named from its ARM ID",
      schema: Entity,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the healthmodel-entity, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Entity",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the healthmodel-entity is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a Entity",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List healthmodel-entity resources; each is stored as an item named from its ARM ID. Operations: listByHealthModel.",
      arguments: z.object({
        listOperation: z.enum(["listByHealthModel"]).default(
          "listByHealthModel",
        )
          .describe("Which list operation to call"),
        "timestamp": z.string().describe(
          "Timestamp to use for the operation. When specified, the version of the resource at this point in time is retrieved. If not specified, the latest version is used.",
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
    "getHistory": {
      description: "Retrieve the health state transition history for an entity",
      arguments: z.object({
        "startAt": z.string().describe(
          "Start time for the history query. Defaults to 24 hours ago if not specified.",
        ).nullish(),
        "endAt": z.string().describe(
          "End time for the history query. Defaults to now if not specified.",
        ).nullish(),
        "top": z.number().int().describe(
          "Maximum number of health state transitions to return per page. Defaults to 1000.",
        ).nullish(),
        "nextMarker": z.string().describe(
          "An opaque string value that identifies the portion of the result set to be returned with the next operation. Must not be combined with startAt or endAt.",
        ).nullish(),
      }),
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
    "getSignalHistory": {
      description: "Retrieve the time series history for a signal on an entity",
      arguments: z.object({
        "signalName": z.string().describe(
          "Name of the signal to get history for",
        ).nullish(),
        "startAt": z.string().describe(
          "Start time for the history query. Defaults to 24 hours ago if not specified.",
        ).nullish(),
        "endAt": z.string().describe(
          "End time for the history query. Defaults to now if not specified.",
        ).nullish(),
        "top": z.number().int().describe(
          "Maximum number of data points to return per page. Defaults to 1000.",
        ).nullish(),
        "nextMarker": z.string().describe(
          "An opaque string value that identifies the portion of the result set to be returned with the next operation. Must not be combined with startAt or endAt.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getSignalHistory"],
          "getSignalHistory",
          args,
          false,
        ),
    },
    "ingestHealthReport": {
      description:
        "Ingest a health report for a specific signal on an entity (the entity must already exist)",
      arguments: z.object({
        "signalName": z.string().describe(
          "Name of the entity signal to report health for",
        ).nullish(),
        "healthState": z.string().describe(
          "Health state to report for the signal Known values: Healthy, Degraded, Unhealthy, Unknown, Deleted.",
        ).nullish(),
        "value": z.number().describe("Reported value of the signal").nullish(),
        "evaluationRules": HealthReportEvaluationRuleInput.describe(
          "Evaluation rules that were used to determine the reported health state",
        ).nullish(),
        "expiresInMinutes": z.number().int().describe(
          "Number of minutes until the health report expires. Defaults to 60 (1 hour) if not specified.",
        ).nullish(),
        "additionalContext": z.string().describe(
          "Optional additional context or description for the health report",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["ingestHealthReport"],
          "ingestHealthReport",
          args,
          true,
        ),
    },
    "addDataAnnotation": {
      description: "Add a data annotation to an entity",
      arguments: z.object({
        "annotationDetails": z.record(z.string(), z.string().nullable())
          .describe(
            "Annotation details as a dynamic key-value pair bag. Service-enforced limits: a maximum of 10 entries per annotation and a maximum value length of 256 characters. Requests exceeding these limits will be rejected with a 400 response.",
          ).nullish(),
        "description": z.string().describe(
          "Optional description of the annotation",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addDataAnnotation"],
          "addDataAnnotation",
          args,
          true,
        ),
    },
    "getDataAnnotations": {
      description: "Retrieve data annotations for an entity",
      arguments: z.object({
        "startAt": z.string().describe(
          "Start of UTC time range. Defaults to 24 hours ago if not specified.",
        ).nullish(),
        "endAt": z.string().describe(
          "End of UTC time range. Defaults to now if not specified.",
        ).nullish(),
        "top": z.number().int().describe(
          "Maximum number of annotations to return per page. Defaults to 100.",
        ).nullish(),
        "nextMarker": z.string().describe(
          "An opaque string value that identifies the portion of the result set to be returned with the next operation. Must not be combined with startAt or endAt.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getDataAnnotations"],
          "getDataAnnotations",
          args,
          false,
        ),
    },
    "getSignalRecommendations": {
      description:
        "Get recommended signal configurations for a given Entity (only applicable for Entities representing Azure resources)",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getSignalRecommendations"],
          "getSignalRecommendations",
          args,
          false,
        ),
    },
  },
};
