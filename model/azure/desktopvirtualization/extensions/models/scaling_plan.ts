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

// Auto-generated extension model for @swamp/azure/desktopvirtualization/scaling-plan
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DesktopVirtualization/scalingPlans.
 *
 * Represents a scaling plan definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/scalingPlans/{scalingPlanName}",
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
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/scalingPlans/{scalingPlanName}",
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
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/scalingPlans/{scalingPlanName}",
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
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/scalingPlans/{scalingPlanName}",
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
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/scalingPlans",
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
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DesktopVirtualization/scalingPlans",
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
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DesktopVirtualization",
    "resourceType": "scalingPlans",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/scalingPlans/{scalingPlanName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "scalingPlanName": "name",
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
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-04-16",
        null,
      ],
      [
        "tags",
        "2021-07-12",
        null,
      ],
      [
        "location",
        "2021-07-12",
        null,
      ],
      [
        "properties",
        "2021-07-12",
        null,
      ],
      [
        "properties.description",
        "2021-07-12",
        null,
      ],
      [
        "properties.friendlyName",
        "2021-07-12",
        null,
      ],
      [
        "properties.timeZone",
        "2021-07-12",
        null,
      ],
      [
        "properties.hostPoolType",
        "2021-07-12",
        null,
      ],
      [
        "properties.exclusionTag",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules[].name",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules[].daysOfWeek",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules[].scalingMethod",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.schedules[].createDelete",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.schedules[].rampUpStartTime",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules[].rampUpStartTime.hour",
        "2022-09-09",
        null,
      ],
      [
        "properties.schedules[].rampUpStartTime.minute",
        "2022-09-09",
        null,
      ],
      [
        "properties.schedules[].rampUpLoadBalancingAlgorithm",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules[].rampUpMinimumHostsPct",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules[].rampUpCapacityThresholdPct",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules[].peakStartTime",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules[].peakStartTime.hour",
        "2022-09-09",
        null,
      ],
      [
        "properties.schedules[].peakStartTime.minute",
        "2022-09-09",
        null,
      ],
      [
        "properties.schedules[].peakLoadBalancingAlgorithm",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules[].rampDownStartTime",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules[].rampDownStartTime.hour",
        "2022-09-09",
        null,
      ],
      [
        "properties.schedules[].rampDownStartTime.minute",
        "2022-09-09",
        null,
      ],
      [
        "properties.schedules[].rampDownLoadBalancingAlgorithm",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules[].rampDownMinimumHostsPct",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules[].rampDownCapacityThresholdPct",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules[].rampDownForceLogoffUsers",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules[].rampDownStopHostsWhen",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules[].rampDownWaitTimeMinutes",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules[].rampDownNotificationMessage",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules[].offPeakStartTime",
        "2021-07-12",
        null,
      ],
      [
        "properties.schedules[].offPeakStartTime.hour",
        "2022-09-09",
        null,
      ],
      [
        "properties.schedules[].offPeakStartTime.minute",
        "2022-09-09",
        null,
      ],
      [
        "properties.schedules[].offPeakLoadBalancingAlgorithm",
        "2021-07-12",
        null,
      ],
      [
        "properties.hostPoolReferences",
        "2021-07-12",
        null,
      ],
      [
        "properties.hostPoolReferences[].hostPoolArmPath",
        "2021-07-12",
        null,
      ],
      [
        "properties.hostPoolReferences[].scalingPlanEnabled",
        "2021-07-12",
        null,
      ],
      [
        "identity",
        "2021-07-12",
        null,
      ],
      [
        "identity.type",
        "2021-07-12",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2026-04-16",
        null,
      ],
      [
        "kind",
        "2021-07-12",
        null,
      ],
      [
        "managedBy",
        "2021-07-12",
        null,
      ],
      [
        "plan",
        "2021-07-12",
        null,
      ],
      [
        "plan.name",
        "2021-07-12",
        null,
      ],
      [
        "plan.publisher",
        "2021-07-12",
        null,
      ],
      [
        "plan.product",
        "2021-07-12",
        null,
      ],
      [
        "plan.promotionCode",
        "2021-07-12",
        null,
      ],
      [
        "plan.version",
        "2021-07-12",
        null,
      ],
      [
        "sku",
        "2021-07-12",
        null,
      ],
      [
        "sku.name",
        "2021-07-12",
        null,
      ],
      [
        "sku.tier",
        "2021-07-12",
        null,
      ],
      [
        "sku.size",
        "2021-07-12",
        null,
      ],
      [
        "sku.family",
        "2021-07-12",
        null,
      ],
      [
        "sku.capacity",
        "2021-07-12",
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

const ScalingScheduleInput = z.object({
  "name": z.string().describe("Name of the ScalingPlanPooledSchedule.")
    .nullish(),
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

const ScalingHostPoolReferenceInput = z.object({
  "hostPoolArmPath": z.string().describe("Arm path of referenced hostpool.")
    .nullish(),
  "scalingPlanEnabled": z.boolean().describe(
    "Is the scaling plan enabled for this hostpool.",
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

const PlanInput = z.object({
  "name": z.string().describe(
    "A user defined name of the 3rd Party Artifact that is being procured.",
  ),
  "publisher": z.string().describe(
    "The publisher of the 3rd Party Artifact that is being bought. E.g. NewRelic",
  ),
  "product": z.string().describe(
    "The 3rd Party artifact that is being procured. E.g. NewRelic. Product maps to the OfferID specified for the artifact at the time of Data Market onboarding.",
  ),
  "promotionCode": z.string().describe(
    "A publisher provided promotion code as provisioned in Data Market for the said product/artifact.",
  ).nullish(),
  "version": z.string().describe("The version of the desired product/artifact.")
    .nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ),
  "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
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

const ScalingScheduleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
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

const ScalingHostPoolReferenceCreate: z.ZodType = z.object({
  "hostPoolArmPath": z.string().nullish(),
  "scalingPlanEnabled": z.boolean().nullish(),
});

const ScalingPlanPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "friendlyName": z.string().nullish(),
  "timeZone": z.string().nullish(),
  "hostPoolType": z.string().nullish(),
  "exclusionTag": z.string().nullish(),
  "schedules": z.array(ScalingScheduleCreate).nullish(),
  "hostPoolReferences": z.array(ScalingHostPoolReferenceCreate).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const PlanCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
  "version": z.string().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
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

const ScalingScheduleUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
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

const ScalingHostPoolReferenceUpdate: z.ZodType = z.object({
  "hostPoolArmPath": z.string().nullish(),
  "scalingPlanEnabled": z.boolean().nullish(),
});

const ScalingPlanPatchPropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "friendlyName": z.string().nullish(),
  "timeZone": z.string().nullish(),
  "exclusionTag": z.string().nullish(),
  "schedules": z.array(ScalingScheduleUpdate).nullish(),
  "hostPoolReferences": z.array(ScalingHostPoolReferenceUpdate).nullish(),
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

const ScalingSchedule = z.looseObject({
  "name": z.string().describe("Name of the ScalingPlanPooledSchedule.")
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

const ScalingHostPoolReference = z.looseObject({
  "hostPoolArmPath": z.string().describe("Arm path of referenced hostpool.")
    .nullish(),
  "scalingPlanEnabled": z.boolean().describe(
    "Is the scaling plan enabled for this hostpool.",
  ).nullish(),
});

const ScalingPlanProperties = z.looseObject({
  "objectId": z.string().describe("ObjectId of scaling plan. (internal use)")
    .nullish(),
  "description": z.string().describe("Description of scaling plan.").nullish(),
  "friendlyName": z.string().describe("User friendly name of scaling plan.")
    .nullish(),
  "timeZone": z.string().describe("Timezone of the scaling plan.").nullish(),
  "hostPoolType": z.string().describe("HostPool type for desktop.").nullish(),
  "exclusionTag": z.string().describe("Exclusion tag for scaling plan.")
    .nullish(),
  "schedules": z.array(ScalingSchedule).describe(
    "List of ScalingPlanPooledSchedule definitions.",
  ).nullish(),
  "hostPoolReferences": z.array(ScalingHostPoolReference).describe(
    "List of ScalingHostPoolReference definitions.",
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

const Plan = z.looseObject({
  "name": z.string().describe(
    "A user defined name of the 3rd Party Artifact that is being procured.",
  ).nullish(),
  "publisher": z.string().describe(
    "The publisher of the 3rd Party Artifact that is being bought. E.g. NewRelic",
  ).nullish(),
  "product": z.string().describe(
    "The 3rd Party artifact that is being procured. E.g. NewRelic. Product maps to the OfferID specified for the artifact at the time of Data Market onboarding.",
  ).nullish(),
  "promotionCode": z.string().describe(
    "A publisher provided promotion code as provisioned in Data Market for the said product/artifact.",
  ).nullish(),
  "version": z.string().describe("The version of the desired product/artifact.")
    .nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const ScalingPlan = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the scaling plan.").nullish(),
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
  "properties": ScalingPlanProperties.describe(
    "Detailed properties for scaling plan.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "etag": z.string().describe(
    "If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value.",
  ).nullish(),
  "managedBy": z.string().describe(
    "The fully qualified resource ID of the resource that manages this resource. Indicates if this resource is managed by another Azure resource. If this is present, complete mode deployment will not delete the resource if it is removed from the template since it is managed by another resource.",
  ).nullish(),
  "plan": Plan.describe("Details of the resource plan.").nullish(),
  "sku": Sku.describe("The SKU (Stock Keeping Unit) assigned to this resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ScalingPlanPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "kind": z.string().nullish(),
  "managedBy": z.string().nullish(),
  "plan": PlanCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ScalingPlanPatchPropertiesUpdate.nullish(),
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
    "Name of the scaling-plan (path parameter scalingPlanName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "description": z.string().describe("Description of scaling plan.")
      .nullish(),
    "friendlyName": z.string().describe("User friendly name of scaling plan.")
      .nullish(),
    "timeZone": z.string().describe("Timezone of the scaling plan.").nullish(),
    "hostPoolType": z.string().describe(
      "HostPool type for desktop. Known values: Pooled, Personal.",
    ).nullish(),
    "exclusionTag": z.string().describe("Exclusion tag for scaling plan.")
      .nullish(),
    "schedules": z.array(ScalingScheduleInput).describe(
      "List of ScalingPlanPooledSchedule definitions.",
    ).nullish(),
    "hostPoolReferences": z.array(ScalingHostPoolReferenceInput).describe(
      "List of ScalingHostPoolReference definitions.",
    ).nullish(),
  }).describe("Detailed properties for scaling plan.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value. Set at create; cannot change.",
  ).nullish(),
  "managedBy": z.string().describe(
    "The fully qualified resource ID of the resource that manages this resource. Indicates if this resource is managed by another Azure resource. If this is present, complete mode deployment will not delete the resource if it is removed from the template since it is managed by another resource.",
  ).nullish(),
  "plan": PlanInput.describe("Details of the resource plan.").nullish(),
  "sku": SkuInput.describe(
    "The SKU (Stock Keeping Unit) assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DesktopVirtualization/scalingPlans. Registered at `@swamp/azure/desktopvirtualization/scaling-plan`. */
export const model = {
  type: "@swamp/azure/desktopvirtualization/scaling-plan",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity, kind, managedBy, plan, sku",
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
        "Microsoft.DesktopVirtualization/scalingPlans as last read from Azure",
      schema: ScalingPlan,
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
      description: "A scaling-plan found by list, named from its ARM ID",
      schema: ScalingPlan,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the scaling-plan, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a scaling plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the scaling-plan is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a scaling plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Remove a scaling plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List scaling-plan resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
