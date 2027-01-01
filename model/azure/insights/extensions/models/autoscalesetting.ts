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

// Auto-generated extension model for @swamp/azure/insights/autoscalesetting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/autoscalesettings.
 *
 * The autoscale setting resource.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/autoscalesettings/{autoscaleSettingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2022-10-01",
      "2021-05-01-preview",
      "2015-04-01",
      "2014-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/autoscalesettings/{autoscaleSettingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2022-10-01",
      "2021-05-01-preview",
      "2015-04-01",
      "2014-04-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/autoscalesettings/{autoscaleSettingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2022-10-01",
      "2021-05-01-preview",
      "2015-04-01",
      "2014-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/autoscalesettings/{autoscaleSettingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2022-10-01",
      "2021-05-01-preview",
      "2015-04-01",
      "2014-04-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/autoscalesettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2022-10-01",
      "2021-05-01-preview",
      "2015-04-01",
      "2014-04-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/autoscalesettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2022-10-01",
      "2021-05-01-preview",
      "2015-04-01",
      "2014-04-01",
    ],
  },
  "predictiveMetricGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/autoscalesettings/{autoscaleSettingName}/predictiveMetrics",
    "lro": false,
    "query": [
      {
        "arg": "timespan",
        "wire": "timespan",
      },
      {
        "arg": "interval",
        "wire": "interval",
      },
      {
        "arg": "metricNamespace",
        "wire": "metricNamespace",
      },
      {
        "arg": "metricName",
        "wire": "metricName",
      },
      {
        "arg": "aggregation",
        "wire": "aggregation",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2022-10-01",
      "2021-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "autoscalesettings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/autoscalesettings/{autoscaleSettingName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "autoscaleSettingName": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2022-10-01",
      "2021-05-01-preview",
      "2015-04-01",
      "2014-04-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2022-10-01",
        null,
      ],
      [
        "properties.predictiveAutoscalePolicy",
        "2022-10-01",
        null,
      ],
      [
        "properties.predictiveAutoscalePolicy.scaleMode",
        "2022-10-01",
        null,
      ],
      [
        "properties.predictiveAutoscalePolicy.scaleLookAheadTime",
        "2022-10-01",
        null,
      ],
      [
        "identity",
        "2025-09-01-preview",
        null,
      ],
      [
        "identity.type",
        "2022-10-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ScaleCapacityInput = z.object({
  "minimum": z.string().describe(
    "the minimum number of instances for the resource.",
  ),
  "maximum": z.string().describe(
    "the maximum number of instances for the resource. The actual maximum number of instances is limited by the cores that are available in the subscription.",
  ),
  "default": z.string().describe(
    "the number of instances that will be set if metrics are not available for evaluation. The default is only used if the current instance count is lower than the default.",
  ),
});

const ScaleRuleMetricDimensionInput = z.object({
  "DimensionName": z.string().describe("Name of the dimension."),
  "Operator": z.string().describe(
    "the dimension operator. Only 'Equals' and 'NotEquals' are supported. 'Equals' being equal to any of the values. 'NotEquals' being not equal to all of the values Known values: Equals, NotEquals.",
  ),
  "Values": z.array(z.string()).describe(
    'list of dimension values. For example: ["App1","App2"].',
  ),
});

const MetricTriggerInput = z.object({
  "metricName": z.string().describe(
    "the name of the metric that defines what the rule monitors.",
  ),
  "metricNamespace": z.string().describe(
    "the namespace of the metric that defines what the rule monitors.",
  ).nullish(),
  "metricResourceUri": z.string().describe(
    "the resource identifier of the resource the rule monitors.",
  ),
  "metricResourceLocation": z.string().describe(
    "the location of the resource the rule monitors.",
  ).nullish(),
  "timeGrain": z.string().describe(
    "the granularity of metrics the rule monitors. Must be one of the predefined values returned from metric definitions for the metric. Must be between 12 hours and 1 minute.",
  ),
  "statistic": z.enum(["Average", "Min", "Max", "Sum", "Count"]).describe(
    "the metric statistic type. How the metrics from multiple instances are combined.",
  ),
  "timeWindow": z.string().describe(
    "the range of time in which instance data is collected. This value must be greater than the delay in metric collection, which can vary from resource-to-resource. Must be between 12 hours and 5 minutes.",
  ),
  "timeAggregation": z.enum([
    "Average",
    "Minimum",
    "Maximum",
    "Total",
    "Count",
    "Last",
  ]).describe(
    "time aggregation type. How the data that is collected should be combined over time. The default value is Average.",
  ),
  "operator": z.enum([
    "Equals",
    "NotEquals",
    "GreaterThan",
    "GreaterThanOrEqual",
    "LessThan",
    "LessThanOrEqual",
  ]).describe(
    "the operator that is used to compare the metric data and the threshold.",
  ),
  "threshold": z.number().describe(
    "the threshold of the metric that triggers the scale action.",
  ),
  "dimensions": z.array(ScaleRuleMetricDimensionInput).describe(
    'List of dimension conditions. For example: [{"DimensionName":"AppName","Operator":"Equals","Values":["App1"]},{"DimensionName":"Deployment","Operator":"Equals","Values":["default"]}].',
  ).nullish(),
  "dividePerInstance": z.boolean().describe(
    "a value indicating whether metric should divide per instance.",
  ).nullish(),
});

const ScaleActionInput = z.object({
  "direction": z.enum(["None", "Increase", "Decrease"]).describe(
    "the scale direction. Whether the scaling action increases or decreases the number of instances.",
  ),
  "type": z.enum([
    "ChangeCount",
    "PercentChangeCount",
    "ExactCount",
    "ServiceAllowedNextValue",
  ]).describe(
    "the type of action that should occur when the scale rule fires.",
  ),
  "value": z.string().describe(
    "the number of instances that are involved in the scaling action. This value must be 1 or greater. The default value is 1.",
  ).nullish(),
  "cooldown": z.string().describe(
    "the amount of time to wait since the last scaling action before this action occurs. It must be between 1 week and 1 minute in ISO 8601 format.",
  ),
});

const ScaleRuleInput = z.object({
  "metricTrigger": MetricTriggerInput.describe(
    "the trigger that results in a scaling action.",
  ),
  "scaleAction": ScaleActionInput.describe(
    "the parameters for the scaling action.",
  ),
});

const TimeWindowInput = z.object({
  "timeZone": z.string().describe(
    "the timezone of the start and end times for the profile. Some examples of valid time zones are: Dateline Standard Time, UTC-11, Hawaiian Standard Time, Alaskan Standard Time, Pacific Standard Time (Mexico), Pacific Standard Time, US Mountain Standard Time, Mountain Standard Time (Mexico), Mountain Standard Time, Central America Standard Time, Central Standard Time, Central Standard Time (Mexico), Canada Central Standard Time, SA Pacific Standard Time, Eastern Standard Time, US Eastern Standard Time, Venezuela Standard Time, Paraguay Standard Time, Atlantic Standard Time, Central Brazilian Standard Time, SA Western Standard Time, Pacific SA Standard Time, Newfoundland Standard Time, E. South America Standard Time, Argentina Standard Time, SA Eastern Standard Time, Greenland Standard Time, Montevideo Standard Time, Bahia Standard Time, UTC-02, Mid-Atlantic Standard Time, Azores Standard Time, Cape Verde Standard Time, Morocco Standard Time, UTC, GMT Standard Time, Greenwich Standard Time, W. Europe Standard Time, Central Europe Standard Time, Romance Standard Time, Central European Standard Time, W. Central Africa Standard Time, Namibia Standard Time, Jordan Standard Time, GTB Standard Time, Middle East Standard Time, Egypt Standard Time, Syria Standard Time, E. Europe Standard Time, South Africa Standard Time, FLE Standard Time, Turkey Standard Time, Israel Standard Time, Kaliningrad Standard Time, Libya Standard Time, Arabic Standard Time, Arab Standard Time, Belarus Standard Time, Russian Standard Time, E. Africa Standard Time, Iran Standard Time, Arabian Standard Time, Azerbaijan Standard Time, Russia Time Zone 3, Mauritius Standard Time, Georgian Standard Time, Caucasus Standard Time, Afghanistan Standard Time, West Asia Standard Time, Ekaterinburg Standard Time, Pakistan Standard Time, India Standard Time, Sri Lanka Standard Time, Nepal Standard Time, Central Asia Standard Time, Bangladesh Standard Time, N. Central Asia Standard Time, Myanmar Standard Time, SE Asia Standard Time, North Asia Standard Time, China Standard Time, North Asia East Standard Time, Singapore Standard Time, W. Australia Standard Time, Taipei Standard Time, Ulaanbaatar Standard Time, Tokyo Standard Time, Korea Standard Time, Yakutsk Standard Time, Cen. Australia Standard Time, AUS Central Standard Time, E. Australia Standard Time, AUS Eastern Standard Time, West Pacific Standard Time, Tasmania Standard Time, Magadan Standard Time, Vladivostok Standard Time, Russia Time Zone 10, Central Pacific Standard Time, Russia Time Zone 11, New Zealand Standard Time, UTC+12, Fiji Standard Time, Kamchatka Standard Time, Tonga Standard Time, Samoa Standard Time, Line Islands Standard Time",
  ).nullish(),
  "start": z.string().describe(
    "the start time for the profile in ISO 8601 format.",
  ),
  "end": z.string().describe(
    "the end time for the profile in ISO 8601 format.",
  ),
});

const RecurrentScheduleInput = z.object({
  "timeZone": z.string().describe(
    "the timezone for the hours of the profile. Some examples of valid time zones are: Dateline Standard Time, UTC-11, Hawaiian Standard Time, Alaskan Standard Time, Pacific Standard Time (Mexico), Pacific Standard Time, US Mountain Standard Time, Mountain Standard Time (Mexico), Mountain Standard Time, Central America Standard Time, Central Standard Time, Central Standard Time (Mexico), Canada Central Standard Time, SA Pacific Standard Time, Eastern Standard Time, US Eastern Standard Time, Venezuela Standard Time, Paraguay Standard Time, Atlantic Standard Time, Central Brazilian Standard Time, SA Western Standard Time, Pacific SA Standard Time, Newfoundland Standard Time, E. South America Standard Time, Argentina Standard Time, SA Eastern Standard Time, Greenland Standard Time, Montevideo Standard Time, Bahia Standard Time, UTC-02, Mid-Atlantic Standard Time, Azores Standard Time, Cape Verde Standard Time, Morocco Standard Time, UTC, GMT Standard Time, Greenwich Standard Time, W. Europe Standard Time, Central Europe Standard Time, Romance Standard Time, Central European Standard Time, W. Central Africa Standard Time, Namibia Standard Time, Jordan Standard Time, GTB Standard Time, Middle East Standard Time, Egypt Standard Time, Syria Standard Time, E. Europe Standard Time, South Africa Standard Time, FLE Standard Time, Turkey Standard Time, Israel Standard Time, Kaliningrad Standard Time, Libya Standard Time, Arabic Standard Time, Arab Standard Time, Belarus Standard Time, Russian Standard Time, E. Africa Standard Time, Iran Standard Time, Arabian Standard Time, Azerbaijan Standard Time, Russia Time Zone 3, Mauritius Standard Time, Georgian Standard Time, Caucasus Standard Time, Afghanistan Standard Time, West Asia Standard Time, Ekaterinburg Standard Time, Pakistan Standard Time, India Standard Time, Sri Lanka Standard Time, Nepal Standard Time, Central Asia Standard Time, Bangladesh Standard Time, N. Central Asia Standard Time, Myanmar Standard Time, SE Asia Standard Time, North Asia Standard Time, China Standard Time, North Asia East Standard Time, Singapore Standard Time, W. Australia Standard Time, Taipei Standard Time, Ulaanbaatar Standard Time, Tokyo Standard Time, Korea Standard Time, Yakutsk Standard Time, Cen. Australia Standard Time, AUS Central Standard Time, E. Australia Standard Time, AUS Eastern Standard Time, West Pacific Standard Time, Tasmania Standard Time, Magadan Standard Time, Vladivostok Standard Time, Russia Time Zone 10, Central Pacific Standard Time, Russia Time Zone 11, New Zealand Standard Time, UTC+12, Fiji Standard Time, Kamchatka Standard Time, Tonga Standard Time, Samoa Standard Time, Line Islands Standard Time",
  ),
  "days": z.array(z.string()).describe(
    "the collection of days that the profile takes effect on. Possible values are Sunday through Saturday.",
  ),
  "hours": z.array(z.number().int()).describe(
    "A collection of hours that the profile takes effect on. Values supported are 0 to 23 on the 24-hour clock (AM/PM times are not supported).",
  ),
  "minutes": z.array(z.number().int()).describe(
    "A collection of minutes at which the profile takes effect at.",
  ),
});

const RecurrenceInput = z.object({
  "frequency": z.enum([
    "None",
    "Second",
    "Minute",
    "Hour",
    "Day",
    "Week",
    "Month",
    "Year",
  ]).describe(
    "the recurrence frequency. How often the schedule profile should take effect. This value must be Week, meaning each week will have the same set of profiles. For example, to set a daily schedule, set **schedule** to every day of the week. The frequency property specifies that the schedule is repeated weekly.",
  ),
  "schedule": RecurrentScheduleInput.describe(
    "the scheduling constraints for when the profile begins.",
  ),
});

const AutoscaleProfileInput = z.object({
  "name": z.string().describe("the name of the profile."),
  "capacity": ScaleCapacityInput.describe(
    "the number of instances that can be used during this profile.",
  ),
  "rules": z.array(ScaleRuleInput).describe(
    "the collection of rules that provide the triggers and parameters for the scaling action. A maximum of 10 rules can be specified.",
  ),
  "fixedDate": TimeWindowInput.describe(
    "the specific date-time for the profile. This element is not used if the Recurrence element is used.",
  ).nullish(),
  "recurrence": RecurrenceInput.describe(
    "the repeating times at which this profile begins. This element is not used if the FixedDate element is used.",
  ).nullish(),
});

const EmailNotificationInput = z.object({
  "sendToSubscriptionAdministrator": z.boolean().describe(
    "a value indicating whether to send email to subscription administrator.",
  ).nullish(),
  "sendToSubscriptionCoAdministrators": z.boolean().describe(
    "a value indicating whether to send email to subscription co-administrators.",
  ).nullish(),
  "customEmails": z.array(z.string()).describe(
    "the custom e-mails list. This value can be null or empty, in which case this attribute will be ignored.",
  ).nullish(),
});

const WebhookNotificationInput = z.object({
  "serviceUri": z.string().describe(
    "the service address to receive the notification.",
  ).nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "a property bag of settings. This value can be empty.",
  ).nullish(),
});

const AutoscaleNotificationInput = z.object({
  "operation": z.enum(["Scale"]).describe(
    'the operation associated with the notification and its value must be "scale"',
  ),
  "email": EmailNotificationInput.describe("the email notification.").nullish(),
  "webhooks": z.array(WebhookNotificationInput).describe(
    "the collection of webhook notifications.",
  ).nullish(),
});

const PredictiveAutoscalePolicyInput = z.object({
  "scaleMode": z.enum(["Disabled", "ForecastOnly", "Enabled"]).describe(
    "the predictive autoscale mode",
  ),
  "scaleLookAheadTime": z.string().describe(
    "the amount of time to specify by which instances are launched in advance. It must be between 1 minute and 60 minutes in ISO 8601 format.",
  ).nullish(),
});

const AutoscaleSettingInput = z.object({
  "profiles": z.array(AutoscaleProfileInput).describe(
    "the collection of automatic scaling profiles that specify different scaling parameters for different time periods. A maximum of 20 profiles can be specified.",
  ),
  "notifications": z.array(AutoscaleNotificationInput).describe(
    "the collection of notifications.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "the enabled flag. Specifies whether automatic scaling is enabled for the resource. The default value is 'false'.",
  ).nullish(),
  "predictiveAutoscalePolicy": PredictiveAutoscalePolicyInput.describe(
    "the predictive autoscale policy mode.",
  ).nullish(),
  "name": z.string().describe("the name of the autoscale setting.").nullish(),
  "targetResourceUri": z.string().describe(
    "the resource identifier of the resource that the autoscale setting should be added to.",
  ).nullish(),
  "targetResourceLocation": z.string().describe(
    "the location of the resource that the autoscale setting should be added to.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const ScaleCapacityCreate: z.ZodType = z.object({
  "minimum": z.string().nullish(),
  "maximum": z.string().nullish(),
  "default": z.string().nullish(),
});

const ScaleRuleMetricDimensionCreate: z.ZodType = z.object({
  "DimensionName": z.string().nullish(),
  "Operator": z.string().nullish(),
  "Values": z.array(z.string()).nullish(),
});

const MetricTriggerCreate: z.ZodType = z.object({
  "metricName": z.string().nullish(),
  "metricNamespace": z.string().nullish(),
  "metricResourceUri": z.string().nullish(),
  "metricResourceLocation": z.string().nullish(),
  "timeGrain": z.string().nullish(),
  "statistic": z.string().nullish(),
  "timeWindow": z.string().nullish(),
  "timeAggregation": z.string().nullish(),
  "operator": z.string().nullish(),
  "threshold": z.number().nullish(),
  "dimensions": z.array(ScaleRuleMetricDimensionCreate).nullish(),
  "dividePerInstance": z.boolean().nullish(),
});

const ScaleActionCreate: z.ZodType = z.object({
  "direction": z.string().nullish(),
  "type": z.string().nullish(),
  "value": z.string().nullish(),
  "cooldown": z.string().nullish(),
});

const ScaleRuleCreate: z.ZodType = z.object({
  "metricTrigger": MetricTriggerCreate.nullish(),
  "scaleAction": ScaleActionCreate.nullish(),
});

const TimeWindowCreate: z.ZodType = z.object({
  "timeZone": z.string().nullish(),
  "start": z.string().nullish(),
  "end": z.string().nullish(),
});

const RecurrentScheduleCreate: z.ZodType = z.object({
  "timeZone": z.string().nullish(),
  "days": z.array(z.string()).nullish(),
  "hours": z.array(z.number().int()).nullish(),
  "minutes": z.array(z.number().int()).nullish(),
});

const RecurrenceCreate: z.ZodType = z.object({
  "frequency": z.string().nullish(),
  "schedule": RecurrentScheduleCreate.nullish(),
});

const AutoscaleProfileCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": ScaleCapacityCreate.nullish(),
  "rules": z.array(ScaleRuleCreate).nullish(),
  "fixedDate": TimeWindowCreate.nullish(),
  "recurrence": RecurrenceCreate.nullish(),
});

const EmailNotificationCreate: z.ZodType = z.object({
  "sendToSubscriptionAdministrator": z.boolean().nullish(),
  "sendToSubscriptionCoAdministrators": z.boolean().nullish(),
  "customEmails": z.array(z.string()).nullish(),
});

const WebhookNotificationCreate: z.ZodType = z.object({
  "serviceUri": z.string().nullish(),
  "properties": z.record(z.string(), z.string().nullable()).nullish(),
});

const AutoscaleNotificationCreate: z.ZodType = z.object({
  "operation": z.string().nullish(),
  "email": EmailNotificationCreate.nullish(),
  "webhooks": z.array(WebhookNotificationCreate).nullish(),
});

const PredictiveAutoscalePolicyCreate: z.ZodType = z.object({
  "scaleMode": z.string().nullish(),
  "scaleLookAheadTime": z.string().nullish(),
});

const AutoscaleSettingCreate: z.ZodType = z.object({
  "profiles": z.array(AutoscaleProfileCreate).nullish(),
  "notifications": z.array(AutoscaleNotificationCreate).nullish(),
  "enabled": z.boolean().nullish(),
  "predictiveAutoscalePolicy": PredictiveAutoscalePolicyCreate.nullish(),
  "name": z.string().nullish(),
  "targetResourceUri": z.string().nullish(),
  "targetResourceLocation": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const ScaleCapacityUpdate: z.ZodType = z.object({
  "minimum": z.string().nullish(),
  "maximum": z.string().nullish(),
  "default": z.string().nullish(),
});

const ScaleRuleMetricDimensionUpdate: z.ZodType = z.object({
  "DimensionName": z.string().nullish(),
  "Operator": z.string().nullish(),
  "Values": z.array(z.string()).nullish(),
});

const MetricTriggerUpdate: z.ZodType = z.object({
  "metricName": z.string().nullish(),
  "metricNamespace": z.string().nullish(),
  "metricResourceUri": z.string().nullish(),
  "metricResourceLocation": z.string().nullish(),
  "timeGrain": z.string().nullish(),
  "statistic": z.string().nullish(),
  "timeWindow": z.string().nullish(),
  "timeAggregation": z.string().nullish(),
  "operator": z.string().nullish(),
  "threshold": z.number().nullish(),
  "dimensions": z.array(ScaleRuleMetricDimensionUpdate).nullish(),
  "dividePerInstance": z.boolean().nullish(),
});

const ScaleActionUpdate: z.ZodType = z.object({
  "direction": z.string().nullish(),
  "type": z.string().nullish(),
  "value": z.string().nullish(),
  "cooldown": z.string().nullish(),
});

const ScaleRuleUpdate: z.ZodType = z.object({
  "metricTrigger": MetricTriggerUpdate.nullish(),
  "scaleAction": ScaleActionUpdate.nullish(),
});

const TimeWindowUpdate: z.ZodType = z.object({
  "timeZone": z.string().nullish(),
  "start": z.string().nullish(),
  "end": z.string().nullish(),
});

const RecurrentScheduleUpdate: z.ZodType = z.object({
  "timeZone": z.string().nullish(),
  "days": z.array(z.string()).nullish(),
  "hours": z.array(z.number().int()).nullish(),
  "minutes": z.array(z.number().int()).nullish(),
});

const RecurrenceUpdate: z.ZodType = z.object({
  "frequency": z.string().nullish(),
  "schedule": RecurrentScheduleUpdate.nullish(),
});

const AutoscaleProfileUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": ScaleCapacityUpdate.nullish(),
  "rules": z.array(ScaleRuleUpdate).nullish(),
  "fixedDate": TimeWindowUpdate.nullish(),
  "recurrence": RecurrenceUpdate.nullish(),
});

const EmailNotificationUpdate: z.ZodType = z.object({
  "sendToSubscriptionAdministrator": z.boolean().nullish(),
  "sendToSubscriptionCoAdministrators": z.boolean().nullish(),
  "customEmails": z.array(z.string()).nullish(),
});

const WebhookNotificationUpdate: z.ZodType = z.object({
  "serviceUri": z.string().nullish(),
  "properties": z.record(z.string(), z.string().nullable()).nullish(),
});

const AutoscaleNotificationUpdate: z.ZodType = z.object({
  "operation": z.string().nullish(),
  "email": EmailNotificationUpdate.nullish(),
  "webhooks": z.array(WebhookNotificationUpdate).nullish(),
});

const PredictiveAutoscalePolicyUpdate: z.ZodType = z.object({
  "scaleMode": z.string().nullish(),
  "scaleLookAheadTime": z.string().nullish(),
});

const AutoscaleSettingUpdate: z.ZodType = z.object({
  "profiles": z.array(AutoscaleProfileUpdate).nullish(),
  "notifications": z.array(AutoscaleNotificationUpdate).nullish(),
  "enabled": z.boolean().nullish(),
  "predictiveAutoscalePolicy": PredictiveAutoscalePolicyUpdate.nullish(),
  "name": z.string().nullish(),
  "targetResourceUri": z.string().nullish(),
  "targetResourceLocation": z.string().nullish(),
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

const ScaleCapacity = z.looseObject({
  "minimum": z.string().describe(
    "the minimum number of instances for the resource.",
  ).nullish(),
  "maximum": z.string().describe(
    "the maximum number of instances for the resource. The actual maximum number of instances is limited by the cores that are available in the subscription.",
  ).nullish(),
  "default": z.string().describe(
    "the number of instances that will be set if metrics are not available for evaluation. The default is only used if the current instance count is lower than the default.",
  ).nullish(),
});

const ScaleRuleMetricDimension = z.looseObject({
  "DimensionName": z.string().describe("Name of the dimension.").nullish(),
  "Operator": z.string().describe(
    "the dimension operator. Only 'Equals' and 'NotEquals' are supported. 'Equals' being equal to any of the values. 'NotEquals' being not equal to all of the values",
  ).nullish(),
  "Values": z.array(z.string()).describe(
    'list of dimension values. For example: ["App1","App2"].',
  ).nullish(),
});

const MetricTrigger = z.looseObject({
  "metricName": z.string().describe(
    "the name of the metric that defines what the rule monitors.",
  ).nullish(),
  "metricNamespace": z.string().describe(
    "the namespace of the metric that defines what the rule monitors.",
  ).nullish(),
  "metricResourceUri": z.string().describe(
    "the resource identifier of the resource the rule monitors.",
  ).nullish(),
  "metricResourceLocation": z.string().describe(
    "the location of the resource the rule monitors.",
  ).nullish(),
  "timeGrain": z.string().describe(
    "the granularity of metrics the rule monitors. Must be one of the predefined values returned from metric definitions for the metric. Must be between 12 hours and 1 minute.",
  ).nullish(),
  "statistic": z.string().describe(
    "the metric statistic type. How the metrics from multiple instances are combined.",
  ).nullish(),
  "timeWindow": z.string().describe(
    "the range of time in which instance data is collected. This value must be greater than the delay in metric collection, which can vary from resource-to-resource. Must be between 12 hours and 5 minutes.",
  ).nullish(),
  "timeAggregation": z.string().describe(
    "time aggregation type. How the data that is collected should be combined over time. The default value is Average.",
  ).nullish(),
  "operator": z.string().describe(
    "the operator that is used to compare the metric data and the threshold.",
  ).nullish(),
  "threshold": z.number().describe(
    "the threshold of the metric that triggers the scale action.",
  ).nullish(),
  "dimensions": z.array(ScaleRuleMetricDimension).describe(
    'List of dimension conditions. For example: [{"DimensionName":"AppName","Operator":"Equals","Values":["App1"]},{"DimensionName":"Deployment","Operator":"Equals","Values":["default"]}].',
  ).nullish(),
  "dividePerInstance": z.boolean().describe(
    "a value indicating whether metric should divide per instance.",
  ).nullish(),
});

const ScaleAction = z.looseObject({
  "direction": z.string().describe(
    "the scale direction. Whether the scaling action increases or decreases the number of instances.",
  ).nullish(),
  "type": z.string().describe(
    "the type of action that should occur when the scale rule fires.",
  ).nullish(),
  "value": z.string().describe(
    "the number of instances that are involved in the scaling action. This value must be 1 or greater. The default value is 1.",
  ).nullish(),
  "cooldown": z.string().describe(
    "the amount of time to wait since the last scaling action before this action occurs. It must be between 1 week and 1 minute in ISO 8601 format.",
  ).nullish(),
});

const ScaleRule = z.looseObject({
  "metricTrigger": MetricTrigger.describe(
    "the trigger that results in a scaling action.",
  ).nullish(),
  "scaleAction": ScaleAction.describe("the parameters for the scaling action.")
    .nullish(),
});

const TimeWindow = z.looseObject({
  "timeZone": z.string().describe(
    "the timezone of the start and end times for the profile. Some examples of valid time zones are: Dateline Standard Time, UTC-11, Hawaiian Standard Time, Alaskan Standard Time, Pacific Standard Time (Mexico), Pacific Standard Time, US Mountain Standard Time, Mountain Standard Time (Mexico), Mountain Standard Time, Central America Standard Time, Central Standard Time, Central Standard Time (Mexico), Canada Central Standard Time, SA Pacific Standard Time, Eastern Standard Time, US Eastern Standard Time, Venezuela Standard Time, Paraguay Standard Time, Atlantic Standard Time, Central Brazilian Standard Time, SA Western Standard Time, Pacific SA Standard Time, Newfoundland Standard Time, E. South America Standard Time, Argentina Standard Time, SA Eastern Standard Time, Greenland Standard Time, Montevideo Standard Time, Bahia Standard Time, UTC-02, Mid-Atlantic Standard Time, Azores Standard Time, Cape Verde Standard Time, Morocco Standard Time, UTC, GMT Standard Time, Greenwich Standard Time, W. Europe Standard Time, Central Europe Standard Time, Romance Standard Time, Central European Standard Time, W. Central Africa Standard Time, Namibia Standard Time, Jordan Standard Time, GTB Standard Time, Middle East Standard Time, Egypt Standard Time, Syria Standard Time, E. Europe Standard Time, South Africa Standard Time, FLE Standard Time, Turkey Standard Time, Israel Standard Time, Kaliningrad Standard Time, Libya Standard Time, Arabic Standard Time, Arab Standard Time, Belarus Standard Time, Russian Standard Time, E. Africa Standard Time, Iran Standard Time, Arabian Standard Time, Azerbaijan Standard Time, Russia Time Zone 3, Mauritius Standard Time, Georgian Standard Time, Caucasus Standard Time, Afghanistan Standard Time, West Asia Standard Time, Ekaterinburg Standard Time, Pakistan Standard Time, India Standard Time, Sri Lanka Standard Time, Nepal Standard Time, Central Asia Standard Time, Bangladesh Standard Time, N. Central Asia Standard Time, Myanmar Standard Time, SE Asia Standard Time, North Asia Standard Time, China Standard Time, North Asia East Standard Time, Singapore Standard Time, W. Australia Standard Time, Taipei Standard Time, Ulaanbaatar Standard Time, Tokyo Standard Time, Korea Standard Time, Yakutsk Standard Time, Cen. Australia Standard Time, AUS Central Standard Time, E. Australia Standard Time, AUS Eastern Standard Time, West Pacific Standard Time, Tasmania Standard Time, Magadan Standard Time, Vladivostok Standard Time, Russia Time Zone 10, Central Pacific Standard Time, Russia Time Zone 11, New Zealand Standard Time, UTC+12, Fiji Standard Time, Kamchatka Standard Time, Tonga Standard Time, Samoa Standard Time, Line Islands Standard Time",
  ).nullish(),
  "start": z.string().describe(
    "the start time for the profile in ISO 8601 format.",
  ).nullish(),
  "end": z.string().describe("the end time for the profile in ISO 8601 format.")
    .nullish(),
});

const RecurrentSchedule = z.looseObject({
  "timeZone": z.string().describe(
    "the timezone for the hours of the profile. Some examples of valid time zones are: Dateline Standard Time, UTC-11, Hawaiian Standard Time, Alaskan Standard Time, Pacific Standard Time (Mexico), Pacific Standard Time, US Mountain Standard Time, Mountain Standard Time (Mexico), Mountain Standard Time, Central America Standard Time, Central Standard Time, Central Standard Time (Mexico), Canada Central Standard Time, SA Pacific Standard Time, Eastern Standard Time, US Eastern Standard Time, Venezuela Standard Time, Paraguay Standard Time, Atlantic Standard Time, Central Brazilian Standard Time, SA Western Standard Time, Pacific SA Standard Time, Newfoundland Standard Time, E. South America Standard Time, Argentina Standard Time, SA Eastern Standard Time, Greenland Standard Time, Montevideo Standard Time, Bahia Standard Time, UTC-02, Mid-Atlantic Standard Time, Azores Standard Time, Cape Verde Standard Time, Morocco Standard Time, UTC, GMT Standard Time, Greenwich Standard Time, W. Europe Standard Time, Central Europe Standard Time, Romance Standard Time, Central European Standard Time, W. Central Africa Standard Time, Namibia Standard Time, Jordan Standard Time, GTB Standard Time, Middle East Standard Time, Egypt Standard Time, Syria Standard Time, E. Europe Standard Time, South Africa Standard Time, FLE Standard Time, Turkey Standard Time, Israel Standard Time, Kaliningrad Standard Time, Libya Standard Time, Arabic Standard Time, Arab Standard Time, Belarus Standard Time, Russian Standard Time, E. Africa Standard Time, Iran Standard Time, Arabian Standard Time, Azerbaijan Standard Time, Russia Time Zone 3, Mauritius Standard Time, Georgian Standard Time, Caucasus Standard Time, Afghanistan Standard Time, West Asia Standard Time, Ekaterinburg Standard Time, Pakistan Standard Time, India Standard Time, Sri Lanka Standard Time, Nepal Standard Time, Central Asia Standard Time, Bangladesh Standard Time, N. Central Asia Standard Time, Myanmar Standard Time, SE Asia Standard Time, North Asia Standard Time, China Standard Time, North Asia East Standard Time, Singapore Standard Time, W. Australia Standard Time, Taipei Standard Time, Ulaanbaatar Standard Time, Tokyo Standard Time, Korea Standard Time, Yakutsk Standard Time, Cen. Australia Standard Time, AUS Central Standard Time, E. Australia Standard Time, AUS Eastern Standard Time, West Pacific Standard Time, Tasmania Standard Time, Magadan Standard Time, Vladivostok Standard Time, Russia Time Zone 10, Central Pacific Standard Time, Russia Time Zone 11, New Zealand Standard Time, UTC+12, Fiji Standard Time, Kamchatka Standard Time, Tonga Standard Time, Samoa Standard Time, Line Islands Standard Time",
  ).nullish(),
  "days": z.array(z.string()).describe(
    "the collection of days that the profile takes effect on. Possible values are Sunday through Saturday.",
  ).nullish(),
  "hours": z.array(z.number().int()).describe(
    "A collection of hours that the profile takes effect on. Values supported are 0 to 23 on the 24-hour clock (AM/PM times are not supported).",
  ).nullish(),
  "minutes": z.array(z.number().int()).describe(
    "A collection of minutes at which the profile takes effect at.",
  ).nullish(),
});

const Recurrence = z.looseObject({
  "frequency": z.string().describe(
    "the recurrence frequency. How often the schedule profile should take effect. This value must be Week, meaning each week will have the same set of profiles. For example, to set a daily schedule, set **schedule** to every day of the week. The frequency property specifies that the schedule is repeated weekly.",
  ).nullish(),
  "schedule": RecurrentSchedule.describe(
    "the scheduling constraints for when the profile begins.",
  ).nullish(),
});

const AutoscaleProfile = z.looseObject({
  "name": z.string().describe("the name of the profile.").nullish(),
  "capacity": ScaleCapacity.describe(
    "the number of instances that can be used during this profile.",
  ).nullish(),
  "rules": z.array(ScaleRule).describe(
    "the collection of rules that provide the triggers and parameters for the scaling action. A maximum of 10 rules can be specified.",
  ).nullish(),
  "fixedDate": TimeWindow.describe(
    "the specific date-time for the profile. This element is not used if the Recurrence element is used.",
  ).nullish(),
  "recurrence": Recurrence.describe(
    "the repeating times at which this profile begins. This element is not used if the FixedDate element is used.",
  ).nullish(),
});

const EmailNotification = z.looseObject({
  "sendToSubscriptionAdministrator": z.boolean().describe(
    "a value indicating whether to send email to subscription administrator.",
  ).nullish(),
  "sendToSubscriptionCoAdministrators": z.boolean().describe(
    "a value indicating whether to send email to subscription co-administrators.",
  ).nullish(),
  "customEmails": z.array(z.string()).describe(
    "the custom e-mails list. This value can be null or empty, in which case this attribute will be ignored.",
  ).nullish(),
});

const WebhookNotification = z.looseObject({
  "serviceUri": z.string().describe(
    "the service address to receive the notification.",
  ).nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "a property bag of settings. This value can be empty.",
  ).nullish(),
});

const AutoscaleNotification = z.looseObject({
  "operation": z.string().describe(
    'the operation associated with the notification and its value must be "scale"',
  ).nullish(),
  "email": EmailNotification.describe("the email notification.").nullish(),
  "webhooks": z.array(WebhookNotification).describe(
    "the collection of webhook notifications.",
  ).nullish(),
});

const PredictiveAutoscalePolicy = z.looseObject({
  "scaleMode": z.string().describe("the predictive autoscale mode").nullish(),
  "scaleLookAheadTime": z.string().describe(
    "the amount of time to specify by which instances are launched in advance. It must be between 1 minute and 60 minutes in ISO 8601 format.",
  ).nullish(),
});

const AutoscaleSetting = z.looseObject({
  "profiles": z.array(AutoscaleProfile).describe(
    "the collection of automatic scaling profiles that specify different scaling parameters for different time periods. A maximum of 20 profiles can be specified.",
  ).nullish(),
  "notifications": z.array(AutoscaleNotification).describe(
    "the collection of notifications.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "the enabled flag. Specifies whether automatic scaling is enabled for the resource. The default value is 'false'.",
  ).nullish(),
  "predictiveAutoscalePolicy": PredictiveAutoscalePolicy.describe(
    "the predictive autoscale policy mode.",
  ).nullish(),
  "name": z.string().describe("the name of the autoscale setting.").nullish(),
  "targetResourceUri": z.string().describe(
    "the resource identifier of the resource that the autoscale setting should be added to.",
  ).nullish(),
  "targetResourceLocation": z.string().describe(
    "the location of the resource that the autoscale setting should be added to.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const AutoscaleSettingResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The autoscale setting name.").nullish(),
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
  "properties": AutoscaleSetting.describe(
    "The autoscale setting of the resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource. Only user-assigned identities are supported; 'SystemAssigned' and 'SystemAssigned,UserAssigned' are rejected. At most one user-assigned managed identity may be assigned to an autoscale setting. To remove the assigned identity, send 'type' as 'None'.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AutoscaleSettingCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "properties": AutoscaleSettingUpdate.nullish(),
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
    "Name of the autoscalesetting (path parameter autoscaleSettingName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": AutoscaleSettingInput.describe(
    "The autoscale setting of the resource.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource. Only user-assigned identities are supported; 'SystemAssigned' and 'SystemAssigned,UserAssigned' are rejected. At most one user-assigned managed identity may be assigned to an autoscale setting. To remove the assigned identity, send 'type' as 'None'.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Insights/autoscalesettings. Registered at `@swamp/azure/insights/autoscalesetting`. */
export const model = {
  type: "@swamp/azure/insights/autoscalesetting",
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
        "Microsoft.Insights/autoscalesettings as last read from Azure",
      schema: AutoscaleSettingResource,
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
      description: "A autoscalesetting found by list, named from its ARM ID",
      schema: AutoscaleSettingResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the autoscalesetting, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an autoscale setting",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the autoscalesetting is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing AutoscaleSettingsResource. To update other fields use the CreateOrUpdate method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes and autoscale setting",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List autoscalesetting resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "predictiveMetricGet": {
      description: "get predictive autoscale metric future data",
      arguments: z.object({
        "timespan": z.string().describe(
          "The timespan of the query. It is a string with the following format 'startDateTime_ISO/endDateTime_ISO'.",
        ),
        "interval": z.string().describe(
          "The interval (i.e. timegrain) of the query.",
        ),
        "metricNamespace": z.string().describe(
          "Metric namespace to query metric definitions for.",
        ),
        "metricName": z.string().describe(
          "The names of the metrics (comma separated) to retrieve. Special case: If a metricname itself has a comma in it then use %2 to indicate it. Eg: 'Metric,Name1' should be **'Metric%2Name1'**",
        ),
        "aggregation": z.string().describe(
          "The list of aggregation types (comma separated) to retrieve.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["predictiveMetricGet"],
          "predictiveMetricGet",
          args,
          false,
        ),
    },
  },
};
