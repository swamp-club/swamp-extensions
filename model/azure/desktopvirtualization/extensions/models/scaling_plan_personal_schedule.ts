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

// Auto-generated extension model for @swamp/azure/desktopvirtualization/scaling-plan-personal-schedule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DesktopVirtualization/scalingPlans/personalSchedules.
 *
 * Represents a ScalingPlanPersonalSchedule definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/scalingPlans/{scalingPlanName}/personalSchedules/{scalingPlanScheduleName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/scalingPlans/{scalingPlanName}/personalSchedules/{scalingPlanScheduleName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/scalingPlans/{scalingPlanName}/personalSchedules/{scalingPlanScheduleName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/scalingPlans/{scalingPlanName}/personalSchedules/{scalingPlanScheduleName}",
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/scalingPlans/{scalingPlanName}/personalSchedules",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DesktopVirtualization",
    "resourceType": "scalingPlans/personalSchedules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/scalingPlans/{scalingPlanName}/personalSchedules/{scalingPlanScheduleName}",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2026-04-16",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TimeInput = z.object({
  "hour": z.number().int().describe("The hour."),
  "minute": z.number().int().describe("The minute."),
});

const ScalingPlanPersonalSchedulePropertiesInput = z.object({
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
  "rampUpStartTime": TimeInput.describe("Starting time for ramp up period.")
    .nullish(),
  "rampUpAutoStartHosts": z.string().describe(
    "The desired startup behavior during the ramp up period for personal vms in the hostpool. Known values: None, WithAssignedUser, All.",
  ).nullish(),
  "rampUpStartVMOnConnect": z.string().describe(
    "The desired configuration of Start VM On Connect for the hostpool during the ramp up phase. If this is disabled, session hosts must be turned on using rampUpAutoStartHosts or by turning them on manually. Known values: Enable, Disable.",
  ).nullish(),
  "rampUpActionOnDisconnect": z.string().describe(
    "Action to be taken after a user disconnect during the ramp up period. Known values: None, Deallocate, Hibernate.",
  ).nullish(),
  "rampUpMinutesToWaitOnDisconnect": z.number().int().describe(
    "The time in minutes to wait before performing the desired session handling action when a user disconnects during the ramp up period.",
  ).nullish(),
  "rampUpActionOnLogoff": z.string().describe(
    "Action to be taken after a logoff during the ramp up period. Known values: None, Deallocate, Hibernate.",
  ).nullish(),
  "rampUpMinutesToWaitOnLogoff": z.number().int().describe(
    "The time in minutes to wait before performing the desired session handling action when a user logs off during the ramp up period.",
  ).nullish(),
  "peakStartTime": TimeInput.describe("Starting time for peak period.")
    .nullish(),
  "peakStartVMOnConnect": z.string().describe(
    "The desired configuration of Start VM On Connect for the hostpool during the peak phase. Known values: Enable, Disable.",
  ).nullish(),
  "peakActionOnDisconnect": z.string().describe(
    "Action to be taken after a user disconnect during the peak period. Known values: None, Deallocate, Hibernate.",
  ).nullish(),
  "peakMinutesToWaitOnDisconnect": z.number().int().describe(
    "The time in minutes to wait before performing the desired session handling action when a user disconnects during the peak period.",
  ).nullish(),
  "peakActionOnLogoff": z.string().describe(
    "Action to be taken after a logoff during the peak period. Known values: None, Deallocate, Hibernate.",
  ).nullish(),
  "peakMinutesToWaitOnLogoff": z.number().int().describe(
    "The time in minutes to wait before performing the desired session handling action when a user logs off during the peak period.",
  ).nullish(),
  "rampDownStartTime": TimeInput.describe("Starting time for ramp down period.")
    .nullish(),
  "rampDownStartVMOnConnect": z.string().describe(
    "The desired configuration of Start VM On Connect for the hostpool during the ramp down phase. Known values: Enable, Disable.",
  ).nullish(),
  "rampDownActionOnDisconnect": z.string().describe(
    "Action to be taken after a user disconnect during the ramp down period. Known values: None, Deallocate, Hibernate.",
  ).nullish(),
  "rampDownMinutesToWaitOnDisconnect": z.number().int().describe(
    "The time in minutes to wait before performing the desired session handling action when a user disconnects during the ramp down period.",
  ).nullish(),
  "rampDownActionOnLogoff": z.string().describe(
    "Action to be taken after a logoff during the ramp down period. Known values: None, Deallocate, Hibernate.",
  ).nullish(),
  "rampDownMinutesToWaitOnLogoff": z.number().int().describe(
    "The time in minutes to wait before performing the desired session handling action when a user logs off during the ramp down period.",
  ).nullish(),
  "offPeakStartTime": TimeInput.describe("Starting time for off-peak period.")
    .nullish(),
  "offPeakStartVMOnConnect": z.string().describe(
    "The desired configuration of Start VM On Connect for the hostpool during the off-peak phase. Known values: Enable, Disable.",
  ).nullish(),
  "offPeakActionOnDisconnect": z.string().describe(
    "Action to be taken after a user disconnect during the off-peak period. Known values: None, Deallocate, Hibernate.",
  ).nullish(),
  "offPeakMinutesToWaitOnDisconnect": z.number().int().describe(
    "The time in minutes to wait before performing the desired session handling action when a user disconnects during the off-peak period.",
  ).nullish(),
  "offPeakActionOnLogoff": z.string().describe(
    "Action to be taken after a logoff during the off-peak period. Known values: None, Deallocate, Hibernate.",
  ).nullish(),
  "offPeakMinutesToWaitOnLogoff": z.number().int().describe(
    "The time in minutes to wait before performing the desired session handling action when a user logs off during the off-peak period.",
  ).nullish(),
});

const TimeCreate: z.ZodType = z.object({
  "hour": z.number().int().nullish(),
  "minute": z.number().int().nullish(),
});

const ScalingPlanPersonalSchedulePropertiesCreate: z.ZodType = z.object({
  "daysOfWeek": z.array(z.string()).nullish(),
  "rampUpStartTime": TimeCreate.nullish(),
  "rampUpAutoStartHosts": z.string().nullish(),
  "rampUpStartVMOnConnect": z.string().nullish(),
  "rampUpActionOnDisconnect": z.string().nullish(),
  "rampUpMinutesToWaitOnDisconnect": z.number().int().nullish(),
  "rampUpActionOnLogoff": z.string().nullish(),
  "rampUpMinutesToWaitOnLogoff": z.number().int().nullish(),
  "peakStartTime": TimeCreate.nullish(),
  "peakStartVMOnConnect": z.string().nullish(),
  "peakActionOnDisconnect": z.string().nullish(),
  "peakMinutesToWaitOnDisconnect": z.number().int().nullish(),
  "peakActionOnLogoff": z.string().nullish(),
  "peakMinutesToWaitOnLogoff": z.number().int().nullish(),
  "rampDownStartTime": TimeCreate.nullish(),
  "rampDownStartVMOnConnect": z.string().nullish(),
  "rampDownActionOnDisconnect": z.string().nullish(),
  "rampDownMinutesToWaitOnDisconnect": z.number().int().nullish(),
  "rampDownActionOnLogoff": z.string().nullish(),
  "rampDownMinutesToWaitOnLogoff": z.number().int().nullish(),
  "offPeakStartTime": TimeCreate.nullish(),
  "offPeakStartVMOnConnect": z.string().nullish(),
  "offPeakActionOnDisconnect": z.string().nullish(),
  "offPeakMinutesToWaitOnDisconnect": z.number().int().nullish(),
  "offPeakActionOnLogoff": z.string().nullish(),
  "offPeakMinutesToWaitOnLogoff": z.number().int().nullish(),
});

const TimeUpdate: z.ZodType = z.object({
  "hour": z.number().int().nullish(),
  "minute": z.number().int().nullish(),
});

const ScalingPlanPersonalSchedulePatchPropertiesUpdate: z.ZodType = z.object({
  "daysOfWeek": z.array(z.string()).nullish(),
  "rampUpStartTime": TimeUpdate.nullish(),
  "rampUpAutoStartHosts": z.string().nullish(),
  "rampUpStartVMOnConnect": z.string().nullish(),
  "rampUpActionOnDisconnect": z.string().nullish(),
  "rampUpMinutesToWaitOnDisconnect": z.number().int().nullish(),
  "rampUpActionOnLogoff": z.string().nullish(),
  "rampUpMinutesToWaitOnLogoff": z.number().int().nullish(),
  "peakStartTime": TimeUpdate.nullish(),
  "peakStartVMOnConnect": z.string().nullish(),
  "peakActionOnDisconnect": z.string().nullish(),
  "peakMinutesToWaitOnDisconnect": z.number().int().nullish(),
  "peakActionOnLogoff": z.string().nullish(),
  "peakMinutesToWaitOnLogoff": z.number().int().nullish(),
  "rampDownStartTime": TimeUpdate.nullish(),
  "rampDownStartVMOnConnect": z.string().nullish(),
  "rampDownActionOnDisconnect": z.string().nullish(),
  "rampDownMinutesToWaitOnDisconnect": z.number().int().nullish(),
  "rampDownActionOnLogoff": z.string().nullish(),
  "rampDownMinutesToWaitOnLogoff": z.number().int().nullish(),
  "offPeakStartTime": TimeUpdate.nullish(),
  "offPeakStartVMOnConnect": z.string().nullish(),
  "offPeakActionOnDisconnect": z.string().nullish(),
  "offPeakMinutesToWaitOnDisconnect": z.number().int().nullish(),
  "offPeakActionOnLogoff": z.string().nullish(),
  "offPeakMinutesToWaitOnLogoff": z.number().int().nullish(),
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

const Time = z.looseObject({
  "hour": z.number().int().describe("The hour.").nullish(),
  "minute": z.number().int().describe("The minute.").nullish(),
});

const ScalingPlanPersonalScheduleProperties = z.looseObject({
  "daysOfWeek": z.array(z.string()).describe(
    "Set of days of the week on which this schedule is active.",
  ).nullish(),
  "rampUpStartTime": Time.describe("Starting time for ramp up period.")
    .nullish(),
  "rampUpAutoStartHosts": z.string().describe(
    "The desired startup behavior during the ramp up period for personal vms in the hostpool.",
  ).nullish(),
  "rampUpStartVMOnConnect": z.string().describe(
    "The desired configuration of Start VM On Connect for the hostpool during the ramp up phase. If this is disabled, session hosts must be turned on using rampUpAutoStartHosts or by turning them on manually.",
  ).nullish(),
  "rampUpActionOnDisconnect": z.string().describe(
    "Action to be taken after a user disconnect during the ramp up period.",
  ).nullish(),
  "rampUpMinutesToWaitOnDisconnect": z.number().int().describe(
    "The time in minutes to wait before performing the desired session handling action when a user disconnects during the ramp up period.",
  ).nullish(),
  "rampUpActionOnLogoff": z.string().describe(
    "Action to be taken after a logoff during the ramp up period.",
  ).nullish(),
  "rampUpMinutesToWaitOnLogoff": z.number().int().describe(
    "The time in minutes to wait before performing the desired session handling action when a user logs off during the ramp up period.",
  ).nullish(),
  "peakStartTime": Time.describe("Starting time for peak period.").nullish(),
  "peakStartVMOnConnect": z.string().describe(
    "The desired configuration of Start VM On Connect for the hostpool during the peak phase.",
  ).nullish(),
  "peakActionOnDisconnect": z.string().describe(
    "Action to be taken after a user disconnect during the peak period.",
  ).nullish(),
  "peakMinutesToWaitOnDisconnect": z.number().int().describe(
    "The time in minutes to wait before performing the desired session handling action when a user disconnects during the peak period.",
  ).nullish(),
  "peakActionOnLogoff": z.string().describe(
    "Action to be taken after a logoff during the peak period.",
  ).nullish(),
  "peakMinutesToWaitOnLogoff": z.number().int().describe(
    "The time in minutes to wait before performing the desired session handling action when a user logs off during the peak period.",
  ).nullish(),
  "rampDownStartTime": Time.describe("Starting time for ramp down period.")
    .nullish(),
  "rampDownStartVMOnConnect": z.string().describe(
    "The desired configuration of Start VM On Connect for the hostpool during the ramp down phase.",
  ).nullish(),
  "rampDownActionOnDisconnect": z.string().describe(
    "Action to be taken after a user disconnect during the ramp down period.",
  ).nullish(),
  "rampDownMinutesToWaitOnDisconnect": z.number().int().describe(
    "The time in minutes to wait before performing the desired session handling action when a user disconnects during the ramp down period.",
  ).nullish(),
  "rampDownActionOnLogoff": z.string().describe(
    "Action to be taken after a logoff during the ramp down period.",
  ).nullish(),
  "rampDownMinutesToWaitOnLogoff": z.number().int().describe(
    "The time in minutes to wait before performing the desired session handling action when a user logs off during the ramp down period.",
  ).nullish(),
  "offPeakStartTime": Time.describe("Starting time for off-peak period.")
    .nullish(),
  "offPeakStartVMOnConnect": z.string().describe(
    "The desired configuration of Start VM On Connect for the hostpool during the off-peak phase.",
  ).nullish(),
  "offPeakActionOnDisconnect": z.string().describe(
    "Action to be taken after a user disconnect during the off-peak period.",
  ).nullish(),
  "offPeakMinutesToWaitOnDisconnect": z.number().int().describe(
    "The time in minutes to wait before performing the desired session handling action when a user disconnects during the off-peak period.",
  ).nullish(),
  "offPeakActionOnLogoff": z.string().describe(
    "Action to be taken after a logoff during the off-peak period.",
  ).nullish(),
  "offPeakMinutesToWaitOnLogoff": z.number().int().describe(
    "The time in minutes to wait before performing the desired session handling action when a user logs off during the off-peak period.",
  ).nullish(),
});

const ScalingPlanPersonalSchedule = z.looseObject({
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
  "properties": ScalingPlanPersonalScheduleProperties.describe(
    "Detailed properties for ScalingPlanPersonalSchedule",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ScalingPlanPersonalSchedulePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ScalingPlanPersonalSchedulePatchPropertiesUpdate.nullish(),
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
    "Name of the scaling-plan-personal-schedule (path parameter scalingPlanScheduleName).",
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
    "rampUpStartTime": TimeInput.describe("Starting time for ramp up period.")
      .nullish(),
    "rampUpAutoStartHosts": z.string().describe(
      "The desired startup behavior during the ramp up period for personal vms in the hostpool. Known values: None, WithAssignedUser, All.",
    ).nullish(),
    "rampUpStartVMOnConnect": z.string().describe(
      "The desired configuration of Start VM On Connect for the hostpool during the ramp up phase. If this is disabled, session hosts must be turned on using rampUpAutoStartHosts or by turning them on manually. Known values: Enable, Disable.",
    ).nullish(),
    "rampUpActionOnDisconnect": z.string().describe(
      "Action to be taken after a user disconnect during the ramp up period. Known values: None, Deallocate, Hibernate.",
    ).nullish(),
    "rampUpMinutesToWaitOnDisconnect": z.number().int().describe(
      "The time in minutes to wait before performing the desired session handling action when a user disconnects during the ramp up period.",
    ).nullish(),
    "rampUpActionOnLogoff": z.string().describe(
      "Action to be taken after a logoff during the ramp up period. Known values: None, Deallocate, Hibernate.",
    ).nullish(),
    "rampUpMinutesToWaitOnLogoff": z.number().int().describe(
      "The time in minutes to wait before performing the desired session handling action when a user logs off during the ramp up period.",
    ).nullish(),
    "peakStartTime": TimeInput.describe("Starting time for peak period.")
      .nullish(),
    "peakStartVMOnConnect": z.string().describe(
      "The desired configuration of Start VM On Connect for the hostpool during the peak phase. Known values: Enable, Disable.",
    ).nullish(),
    "peakActionOnDisconnect": z.string().describe(
      "Action to be taken after a user disconnect during the peak period. Known values: None, Deallocate, Hibernate.",
    ).nullish(),
    "peakMinutesToWaitOnDisconnect": z.number().int().describe(
      "The time in minutes to wait before performing the desired session handling action when a user disconnects during the peak period.",
    ).nullish(),
    "peakActionOnLogoff": z.string().describe(
      "Action to be taken after a logoff during the peak period. Known values: None, Deallocate, Hibernate.",
    ).nullish(),
    "peakMinutesToWaitOnLogoff": z.number().int().describe(
      "The time in minutes to wait before performing the desired session handling action when a user logs off during the peak period.",
    ).nullish(),
    "rampDownStartTime": TimeInput.describe(
      "Starting time for ramp down period.",
    ).nullish(),
    "rampDownStartVMOnConnect": z.string().describe(
      "The desired configuration of Start VM On Connect for the hostpool during the ramp down phase. Known values: Enable, Disable.",
    ).nullish(),
    "rampDownActionOnDisconnect": z.string().describe(
      "Action to be taken after a user disconnect during the ramp down period. Known values: None, Deallocate, Hibernate.",
    ).nullish(),
    "rampDownMinutesToWaitOnDisconnect": z.number().int().describe(
      "The time in minutes to wait before performing the desired session handling action when a user disconnects during the ramp down period.",
    ).nullish(),
    "rampDownActionOnLogoff": z.string().describe(
      "Action to be taken after a logoff during the ramp down period. Known values: None, Deallocate, Hibernate.",
    ).nullish(),
    "rampDownMinutesToWaitOnLogoff": z.number().int().describe(
      "The time in minutes to wait before performing the desired session handling action when a user logs off during the ramp down period.",
    ).nullish(),
    "offPeakStartTime": TimeInput.describe("Starting time for off-peak period.")
      .nullish(),
    "offPeakStartVMOnConnect": z.string().describe(
      "The desired configuration of Start VM On Connect for the hostpool during the off-peak phase. Known values: Enable, Disable.",
    ).nullish(),
    "offPeakActionOnDisconnect": z.string().describe(
      "Action to be taken after a user disconnect during the off-peak period. Known values: None, Deallocate, Hibernate.",
    ).nullish(),
    "offPeakMinutesToWaitOnDisconnect": z.number().int().describe(
      "The time in minutes to wait before performing the desired session handling action when a user disconnects during the off-peak period.",
    ).nullish(),
    "offPeakActionOnLogoff": z.string().describe(
      "Action to be taken after a logoff during the off-peak period. Known values: None, Deallocate, Hibernate.",
    ).nullish(),
    "offPeakMinutesToWaitOnLogoff": z.number().int().describe(
      "The time in minutes to wait before performing the desired session handling action when a user logs off during the off-peak period.",
    ).nullish(),
  }).describe("Detailed properties for ScalingPlanPersonalSchedule").nullish(),
});

/** Swamp extension model for Microsoft.DesktopVirtualization/scalingPlans/personalSchedules. Registered at `@swamp/azure/desktopvirtualization/scaling-plan-personal-schedule`. */
export const model = {
  type: "@swamp/azure/desktopvirtualization/scaling-plan-personal-schedule",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DesktopVirtualization/scalingPlans/personalSchedules as last read from Azure",
      schema: ScalingPlanPersonalSchedule,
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
        "A scaling-plan-personal-schedule found by list, named from its ARM ID",
      schema: ScalingPlanPersonalSchedule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the scaling-plan-personal-schedule, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ScalingPlanPersonalSchedule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the scaling-plan-personal-schedule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a ScalingPlanPersonalSchedule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Remove a ScalingPlanPersonalSchedule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List scaling-plan-personal-schedule resources; each is stored as an item named from its ARM ID. Operations: list.",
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
