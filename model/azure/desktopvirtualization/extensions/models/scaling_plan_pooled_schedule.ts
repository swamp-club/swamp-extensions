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

// Auto-generated extension model for @swamp/azure/desktopvirtualization/scaling-plan-pooled-schedule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DesktopVirtualization/scalingPlans/pooledSchedules.
 *
 * Represents a ScalingPlanPooledSchedule definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/scalingPlans/{scalingPlanName}/pooledSchedules/{scalingPlanScheduleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/scalingPlans/{scalingPlanName}/pooledSchedules/{scalingPlanScheduleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/scalingPlans/{scalingPlanName}/pooledSchedules/{scalingPlanScheduleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/scalingPlans/{scalingPlanName}/pooledSchedules/{scalingPlanScheduleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/scalingPlans/{scalingPlanName}/pooledSchedules",
    "lro": false,
    "query": [
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
      {
        "arg": "isDescending",
        "wire": "isDescending",
      },
      {
        "arg": "initialSkip",
        "wire": "initialSkip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DesktopVirtualization",
    "resourceType": "scalingPlans/pooledSchedules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/scalingPlans/{scalingPlanName}/pooledSchedules/{scalingPlanScheduleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "scalingPlanName": "scalingPlanName",
      "scalingPlanScheduleName": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-04-16",
        null,
      ],
      [
        "properties",
        "2022-09-09",
        null,
      ],
      [
        "properties.daysOfWeek",
        "2022-09-09",
        null,
      ],
      [
        "properties.scalingMethod",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.createDelete",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.rampUpStartTime",
        "2022-09-09",
        null,
      ],
      [
        "properties.rampUpStartTime.hour",
        "2022-09-09",
        null,
      ],
      [
        "properties.rampUpStartTime.minute",
        "2022-09-09",
        null,
      ],
      [
        "properties.rampUpLoadBalancingAlgorithm",
        "2022-09-09",
        null,
      ],
      [
        "properties.rampUpMinimumHostsPct",
        "2022-09-09",
        null,
      ],
      [
        "properties.rampUpCapacityThresholdPct",
        "2022-09-09",
        null,
      ],
      [
        "properties.peakStartTime",
        "2022-09-09",
        null,
      ],
      [
        "properties.peakStartTime.hour",
        "2022-09-09",
        null,
      ],
      [
        "properties.peakStartTime.minute",
        "2022-09-09",
        null,
      ],
      [
        "properties.peakLoadBalancingAlgorithm",
        "2022-09-09",
        null,
      ],
      [
        "properties.rampDownStartTime",
        "2022-09-09",
        null,
      ],
      [
        "properties.rampDownStartTime.hour",
        "2022-09-09",
        null,
      ],
      [
        "properties.rampDownStartTime.minute",
        "2022-09-09",
        null,
      ],
      [
        "properties.rampDownLoadBalancingAlgorithm",
        "2022-09-09",
        null,
      ],
      [
        "properties.rampDownMinimumHostsPct",
        "2022-09-09",
        null,
      ],
      [
        "properties.rampDownCapacityThresholdPct",
        "2022-09-09",
        null,
      ],
      [
        "properties.rampDownForceLogoffUsers",
        "2022-09-09",
        null,
      ],
      [
        "properties.rampDownStopHostsWhen",
        "2022-09-09",
        null,
      ],
      [
        "properties.rampDownWaitTimeMinutes",
        "2022-09-09",
        null,
      ],
      [
        "properties.rampDownNotificationMessage",
        "2022-09-09",
        null,
      ],
      [
        "properties.offPeakStartTime",
        "2022-09-09",
        null,
      ],
      [
        "properties.offPeakStartTime.hour",
        "2022-09-09",
        null,
      ],
      [
        "properties.offPeakStartTime.minute",
        "2022-09-09",
        null,
      ],
      [
        "properties.offPeakLoadBalancingAlgorithm",
        "2022-09-09",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CreateDeletePropertiesInput = z.object({
  "rampUpMaximumHostPoolSize": z.number().int().nullable().describe(
    "Maximum number of session hosts that may be created by the Scaling Service. This requires the assigned hostpool to have a session host config property.",
  ).nullish(),
  "rampUpMinimumHostPoolSize": z.number().int().nullable().describe(
    "Minimum number of session hosts that will be be created by the Scaling Service. Scaling will not delete any hosts when this limit is met. This requires the assigned hostpool to have a session host config property.",
  ).nullish(),
  "rampDownMaximumHostPoolSize": z.number().int().nullable().describe(
    "Maximum number of session hosts that may be created by the Scaling Service. This requires the assigned hostpool to have a session host config property.",
  ).nullish(),
  "rampDownMinimumHostPoolSize": z.number().int().nullable().describe(
    "Minimum number of session hosts that will be be created by the Scaling Service. Scaling will not delete any hosts when this limit is met. This requires the assigned hostpool to have a session host config property.",
  ).nullish(),
});

const TimeInput = z.object({
  "hour": z.number().int().describe("The hour."),
  "minute": z.number().int().describe("The minute."),
});

const ScalingPlanPooledSchedulePropertiesInput = z.object({
  "daysOfWeek": z.array(
    z.enum([
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ]),
  ).describe("Set of days of the week on which this schedule is active.")
    .nullish(),
  "scalingMethod": z.string().describe(
    "The desired scaling method to be used to scale the hosts in the assigned host pool. Known values: PowerManage, CreateDeletePowerManage.",
  ).nullish(),
  "createDelete": CreateDeletePropertiesInput.nullable().describe(
    "The properties that control how Scaling will manage the size of the hostpool by creating and deleting hosts.",
  ).nullish(),
  "rampUpStartTime": TimeInput.describe("Starting time for ramp up period.")
    .nullish(),
  "rampUpLoadBalancingAlgorithm": z.string().describe(
    "Load balancing algorithm for ramp up period. Known values: BreadthFirst, DepthFirst.",
  ).nullish(),
  "rampUpMinimumHostsPct": z.number().int().describe(
    "Minimum host percentage for ramp up period.",
  ).nullish(),
  "rampUpCapacityThresholdPct": z.number().int().describe(
    "Capacity threshold for ramp up period.",
  ).nullish(),
  "peakStartTime": TimeInput.describe("Starting time for peak period.")
    .nullish(),
  "peakLoadBalancingAlgorithm": z.string().describe(
    "Load balancing algorithm for peak period. Known values: BreadthFirst, DepthFirst.",
  ).nullish(),
  "rampDownStartTime": TimeInput.describe("Starting time for ramp down period.")
    .nullish(),
  "rampDownLoadBalancingAlgorithm": z.string().describe(
    "Load balancing algorithm for ramp down period. Known values: BreadthFirst, DepthFirst.",
  ).nullish(),
  "rampDownMinimumHostsPct": z.number().int().describe(
    "Minimum host percentage for ramp down period.",
  ).nullish(),
  "rampDownCapacityThresholdPct": z.number().int().describe(
    "Capacity threshold for ramp down period.",
  ).nullish(),
  "rampDownForceLogoffUsers": z.boolean().describe(
    "Should users be logged off forcefully from hosts.",
  ).nullish(),
  "rampDownStopHostsWhen": z.string().describe(
    "Specifies when to stop hosts during ramp down period. Known values: ZeroSessions, ZeroActiveSessions.",
  ).nullish(),
  "rampDownWaitTimeMinutes": z.number().int().describe(
    "Number of minutes to wait to stop hosts during ramp down period.",
  ).nullish(),
  "rampDownNotificationMessage": z.string().describe(
    "Notification message for users during ramp down period.",
  ).nullish(),
  "offPeakStartTime": TimeInput.describe("Starting time for off-peak period.")
    .nullish(),
  "offPeakLoadBalancingAlgorithm": z.string().describe(
    "Load balancing algorithm for off-peak period. Known values: BreadthFirst, DepthFirst.",
  ).nullish(),
});

const CreateDeletePropertiesCreate: z.ZodType = z.object({
  "rampUpMaximumHostPoolSize": z.number().int().nullable().nullish(),
  "rampUpMinimumHostPoolSize": z.number().int().nullable().nullish(),
  "rampDownMaximumHostPoolSize": z.number().int().nullable().nullish(),
  "rampDownMinimumHostPoolSize": z.number().int().nullable().nullish(),
});

const TimeCreate: z.ZodType = z.object({
  "hour": z.number().int().nullish(),
  "minute": z.number().int().nullish(),
});

const ScalingPlanPooledSchedulePropertiesCreate: z.ZodType = z.object({
  "daysOfWeek": z.array(z.string()).nullish(),
  "scalingMethod": z.string().nullish(),
  "createDelete": CreateDeletePropertiesCreate.nullable().nullish(),
  "rampUpStartTime": TimeCreate.nullish(),
  "rampUpLoadBalancingAlgorithm": z.string().nullish(),
  "rampUpMinimumHostsPct": z.number().int().nullish(),
  "rampUpCapacityThresholdPct": z.number().int().nullish(),
  "peakStartTime": TimeCreate.nullish(),
  "peakLoadBalancingAlgorithm": z.string().nullish(),
  "rampDownStartTime": TimeCreate.nullish(),
  "rampDownLoadBalancingAlgorithm": z.string().nullish(),
  "rampDownMinimumHostsPct": z.number().int().nullish(),
  "rampDownCapacityThresholdPct": z.number().int().nullish(),
  "rampDownForceLogoffUsers": z.boolean().nullish(),
  "rampDownStopHostsWhen": z.string().nullish(),
  "rampDownWaitTimeMinutes": z.number().int().nullish(),
  "rampDownNotificationMessage": z.string().nullish(),
  "offPeakStartTime": TimeCreate.nullish(),
  "offPeakLoadBalancingAlgorithm": z.string().nullish(),
});

const CreateDeletePropertiesUpdate: z.ZodType = z.object({
  "rampUpMaximumHostPoolSize": z.number().int().nullable().nullish(),
  "rampUpMinimumHostPoolSize": z.number().int().nullable().nullish(),
  "rampDownMaximumHostPoolSize": z.number().int().nullable().nullish(),
  "rampDownMinimumHostPoolSize": z.number().int().nullable().nullish(),
});

const TimeUpdate: z.ZodType = z.object({
  "hour": z.number().int().nullish(),
  "minute": z.number().int().nullish(),
});

const ScalingPlanPooledSchedulePatchPropertiesUpdate: z.ZodType = z.object({
  "daysOfWeek": z.array(z.string()).nullish(),
  "scalingMethod": z.string().nullish(),
  "createDelete": CreateDeletePropertiesUpdate.nullable().nullish(),
  "rampUpStartTime": TimeUpdate.nullish(),
  "rampUpLoadBalancingAlgorithm": z.string().nullish(),
  "rampUpMinimumHostsPct": z.number().int().nullish(),
  "rampUpCapacityThresholdPct": z.number().int().nullish(),
  "peakStartTime": TimeUpdate.nullish(),
  "peakLoadBalancingAlgorithm": z.string().nullish(),
  "rampDownStartTime": TimeUpdate.nullish(),
  "rampDownLoadBalancingAlgorithm": z.string().nullish(),
  "rampDownMinimumHostsPct": z.number().int().nullish(),
  "rampDownCapacityThresholdPct": z.number().int().nullish(),
  "rampDownForceLogoffUsers": z.boolean().nullish(),
  "rampDownStopHostsWhen": z.string().nullish(),
  "rampDownWaitTimeMinutes": z.number().int().nullish(),
  "rampDownNotificationMessage": z.string().nullish(),
  "offPeakStartTime": TimeUpdate.nullish(),
  "offPeakLoadBalancingAlgorithm": z.string().nullish(),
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

const CreateDeleteProperties = z.looseObject({
  "rampUpMaximumHostPoolSize": z.number().int().nullable().describe(
    "Maximum number of session hosts that may be created by the Scaling Service. This requires the assigned hostpool to have a session host config property.",
  ).nullish(),
  "rampUpMinimumHostPoolSize": z.number().int().nullable().describe(
    "Minimum number of session hosts that will be be created by the Scaling Service. Scaling will not delete any hosts when this limit is met. This requires the assigned hostpool to have a session host config property.",
  ).nullish(),
  "rampDownMaximumHostPoolSize": z.number().int().nullable().describe(
    "Maximum number of session hosts that may be created by the Scaling Service. This requires the assigned hostpool to have a session host config property.",
  ).nullish(),
  "rampDownMinimumHostPoolSize": z.number().int().nullable().describe(
    "Minimum number of session hosts that will be be created by the Scaling Service. Scaling will not delete any hosts when this limit is met. This requires the assigned hostpool to have a session host config property.",
  ).nullish(),
});

const Time = z.looseObject({
  "hour": z.number().int().describe("The hour.").nullish(),
  "minute": z.number().int().describe("The minute.").nullish(),
});

const ScalingPlanPooledScheduleProperties = z.looseObject({
  "name": z.string().describe("Name of the ScalingPlanPooledSchedule")
    .nullish(),
  "daysOfWeek": z.array(z.string()).describe(
    "Set of days of the week on which this schedule is active.",
  ).nullish(),
  "scalingMethod": z.string().describe(
    "The desired scaling method to be used to scale the hosts in the assigned host pool.",
  ).nullish(),
  "createDelete": CreateDeleteProperties.nullable().describe(
    "The properties that control how Scaling will manage the size of the hostpool by creating and deleting hosts.",
  ).nullish(),
  "rampUpStartTime": Time.describe("Starting time for ramp up period.")
    .nullish(),
  "rampUpLoadBalancingAlgorithm": z.string().describe(
    "Load balancing algorithm for ramp up period.",
  ).nullish(),
  "rampUpMinimumHostsPct": z.number().int().describe(
    "Minimum host percentage for ramp up period.",
  ).nullish(),
  "rampUpCapacityThresholdPct": z.number().int().describe(
    "Capacity threshold for ramp up period.",
  ).nullish(),
  "peakStartTime": Time.describe("Starting time for peak period.").nullish(),
  "peakLoadBalancingAlgorithm": z.string().describe(
    "Load balancing algorithm for peak period.",
  ).nullish(),
  "rampDownStartTime": Time.describe("Starting time for ramp down period.")
    .nullish(),
  "rampDownLoadBalancingAlgorithm": z.string().describe(
    "Load balancing algorithm for ramp down period.",
  ).nullish(),
  "rampDownMinimumHostsPct": z.number().int().describe(
    "Minimum host percentage for ramp down period.",
  ).nullish(),
  "rampDownCapacityThresholdPct": z.number().int().describe(
    "Capacity threshold for ramp down period.",
  ).nullish(),
  "rampDownForceLogoffUsers": z.boolean().describe(
    "Should users be logged off forcefully from hosts.",
  ).nullish(),
  "rampDownStopHostsWhen": z.string().describe(
    "Specifies when to stop hosts during ramp down period.",
  ).nullish(),
  "rampDownWaitTimeMinutes": z.number().int().describe(
    "Number of minutes to wait to stop hosts during ramp down period.",
  ).nullish(),
  "rampDownNotificationMessage": z.string().describe(
    "Notification message for users during ramp down period.",
  ).nullish(),
  "offPeakStartTime": Time.describe("Starting time for off-peak period.")
    .nullish(),
  "offPeakLoadBalancingAlgorithm": z.string().describe(
    "Load balancing algorithm for off-peak period.",
  ).nullish(),
});

const ScalingPlanPooledSchedule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ScalingPlanSchedule").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ScalingPlanPooledScheduleProperties.describe(
    "Detailed properties for ScalingPlanPooledSchedule",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ScalingPlanPooledSchedulePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ScalingPlanPooledSchedulePatchPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "scalingPlanName": z.string().describe("Path parameter scalingPlanName.")
    .optional(),
  "name": z.string().describe(
    "Name of the scaling-plan-pooled-schedule (path parameter scalingPlanScheduleName).",
  ).optional(),
  "properties": z.object({
    "daysOfWeek": z.array(
      z.enum([
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ]),
    ).describe("Set of days of the week on which this schedule is active.")
      .nullish(),
    "scalingMethod": z.string().describe(
      "The desired scaling method to be used to scale the hosts in the assigned host pool. Known values: PowerManage, CreateDeletePowerManage.",
    ).nullish(),
    "createDelete": CreateDeletePropertiesInput.nullable().describe(
      "The properties that control how Scaling will manage the size of the hostpool by creating and deleting hosts.",
    ).nullish(),
    "rampUpStartTime": TimeInput.describe("Starting time for ramp up period.")
      .nullish(),
    "rampUpLoadBalancingAlgorithm": z.string().describe(
      "Load balancing algorithm for ramp up period. Known values: BreadthFirst, DepthFirst.",
    ).nullish(),
    "rampUpMinimumHostsPct": z.number().int().describe(
      "Minimum host percentage for ramp up period.",
    ).nullish(),
    "rampUpCapacityThresholdPct": z.number().int().describe(
      "Capacity threshold for ramp up period.",
    ).nullish(),
    "peakStartTime": TimeInput.describe("Starting time for peak period.")
      .nullish(),
    "peakLoadBalancingAlgorithm": z.string().describe(
      "Load balancing algorithm for peak period. Known values: BreadthFirst, DepthFirst.",
    ).nullish(),
    "rampDownStartTime": TimeInput.describe(
      "Starting time for ramp down period.",
    ).nullish(),
    "rampDownLoadBalancingAlgorithm": z.string().describe(
      "Load balancing algorithm for ramp down period. Known values: BreadthFirst, DepthFirst.",
    ).nullish(),
    "rampDownMinimumHostsPct": z.number().int().describe(
      "Minimum host percentage for ramp down period.",
    ).nullish(),
    "rampDownCapacityThresholdPct": z.number().int().describe(
      "Capacity threshold for ramp down period.",
    ).nullish(),
    "rampDownForceLogoffUsers": z.boolean().describe(
      "Should users be logged off forcefully from hosts.",
    ).nullish(),
    "rampDownStopHostsWhen": z.string().describe(
      "Specifies when to stop hosts during ramp down period. Known values: ZeroSessions, ZeroActiveSessions.",
    ).nullish(),
    "rampDownWaitTimeMinutes": z.number().int().describe(
      "Number of minutes to wait to stop hosts during ramp down period.",
    ).nullish(),
    "rampDownNotificationMessage": z.string().describe(
      "Notification message for users during ramp down period.",
    ).nullish(),
    "offPeakStartTime": TimeInput.describe("Starting time for off-peak period.")
      .nullish(),
    "offPeakLoadBalancingAlgorithm": z.string().describe(
      "Load balancing algorithm for off-peak period. Known values: BreadthFirst, DepthFirst.",
    ).nullish(),
  }).describe("Detailed properties for ScalingPlanPooledSchedule").nullish(),
});

/** Swamp extension model for Microsoft.DesktopVirtualization/scalingPlans/pooledSchedules. Registered at `@swamp/azure/desktopvirtualization/scaling-plan-pooled-schedule`. */
export const model = {
  type: "@swamp/azure/desktopvirtualization/scaling-plan-pooled-schedule",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DesktopVirtualization/scalingPlans/pooledSchedules as last read from Azure",
      schema: ScalingPlanPooledSchedule,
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
        "A scaling-plan-pooled-schedule found by list, named from its ARM ID",
      schema: ScalingPlanPooledSchedule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the scaling-plan-pooled-schedule, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ScalingPlanPooledSchedule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the scaling-plan-pooled-schedule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a ScalingPlanPooledSchedule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Remove a ScalingPlanPooledSchedule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List scaling-plan-pooled-schedule resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "pageSize": z.number().int().describe("Number of items per page.")
          .optional(),
        "isDescending": z.boolean().describe(
          "Indicates whether the collection is descending.",
        ).optional(),
        "initialSkip": z.number().int().describe(
          "Initial number of items to skip.",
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
  },
};
