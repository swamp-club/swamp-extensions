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

// Auto-generated extension model for @swamp/azure/containerservice/managed-cluster-maintenance-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/managedClusters/maintenanceConfigurations.
 *
 * Planned maintenance configuration, used to configure when updates can be deployed to a Managed Cluster. See [planned maintenance](https://docs.microsoft.com/azure/aks/planned-maintenance) for more information about planned maintenance.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/maintenanceConfigurations/{configName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/maintenanceConfigurations/{configName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/maintenanceConfigurations/{configName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
    ],
  },
  "list:listByManagedCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/maintenanceConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "managedClusters/maintenanceConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/maintenanceConfigurations/{configName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "configName": "name",
    },
    "knownApiVersions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-10-01",
        null,
      ],
      [
        "properties.maintenanceWindowId",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.maintenanceWindow",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.schedule",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.schedule.daily",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.schedule.daily.intervalDays",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.schedule.weekly",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.schedule.weekly.intervalWeeks",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.schedule.weekly.dayOfWeek",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.schedule.absoluteMonthly",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.schedule.absoluteMonthly.intervalMonths",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.schedule.absoluteMonthly.dayOfMonth",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.schedule.relativeMonthly",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.schedule.relativeMonthly.intervalMonths",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.schedule.relativeMonthly.weekIndex",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.schedule.relativeMonthly.dayOfWeek",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.durationHours",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.utcOffset",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.startDate",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.startTime",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.notAllowedDates",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.notAllowedDates[].start",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.notAllowedDates[].end",
        "2023-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TimeInWeekInput = z.object({
  "day": z.string().describe(
    "The day of the week. Known values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.",
  ).nullish(),
  "hourSlots": z.array(z.number().int()).describe(
    "A list of hours in the day used to identify a time range. Each integer hour represents a time range beginning at 0m after the hour ending at the next hour (non-inclusive). 0 corresponds to 00:00 UTC, 23 corresponds to 23:00 UTC. Specifying [0, 1] means the 00:00 - 02:00 UTC time range.",
  ).nullish(),
});

const TimeSpanInput = z.object({
  "start": z.string().describe("The start of a time span").nullish(),
  "end": z.string().describe("The end of a time span").nullish(),
});

const DailyScheduleInput = z.object({
  "intervalDays": z.number().int().describe(
    "Specifies the number of days between each set of occurrences.",
  ),
});

const WeeklyScheduleInput = z.object({
  "intervalWeeks": z.number().int().describe(
    "Specifies the number of weeks between each set of occurrences.",
  ),
  "dayOfWeek": z.string().describe(
    "Specifies on which day of the week the maintenance occurs. Known values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.",
  ),
});

const AbsoluteMonthlyScheduleInput = z.object({
  "intervalMonths": z.number().int().describe(
    "Specifies the number of months between each set of occurrences.",
  ),
  "dayOfMonth": z.number().int().describe("The date of the month."),
});

const RelativeMonthlyScheduleInput = z.object({
  "intervalMonths": z.number().int().describe(
    "Specifies the number of months between each set of occurrences.",
  ),
  "weekIndex": z.string().describe(
    "The week index. Specifies on which week of the month the dayOfWeek applies. Known values: First, Second, Third, Fourth, Last.",
  ),
  "dayOfWeek": z.string().describe(
    "Specifies on which day of the week the maintenance occurs. Known values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.",
  ),
});

const ScheduleInput = z.object({
  "daily": DailyScheduleInput.describe(
    "For schedules like: 'recur every day' or 'recur every 3 days'.",
  ).nullish(),
  "weekly": WeeklyScheduleInput.describe(
    "For schedules like: 'recur every Monday' or 'recur every 3 weeks on Wednesday'.",
  ).nullish(),
  "absoluteMonthly": AbsoluteMonthlyScheduleInput.describe(
    "For schedules like: 'recur every month on the 15th' or 'recur every 3 months on the 20th'.",
  ).nullish(),
  "relativeMonthly": RelativeMonthlyScheduleInput.describe(
    "For schedules like: 'recur every month on the first Monday' or 'recur every 3 months on last Friday'.",
  ).nullish(),
});

const DateSpanInput = z.object({
  "start": z.string().describe("The start date of the date span."),
  "end": z.string().describe("The end date of the date span."),
});

const MaintenanceWindowInput = z.object({
  "schedule": ScheduleInput.describe(
    "Recurrence schedule for the maintenance window.",
  ),
  "durationHours": z.number().int().describe(
    "Length of maintenance window range from 4 to 24 hours.",
  ),
  "utcOffset": z.string().describe(
    "The UTC offset in format +/-HH:mm. For example, '+05:30' for IST and '-07:00' for PST. If not specified, the default is '+00:00'.",
  ).nullish(),
  "startDate": z.string().describe(
    "The date the maintenance window activates. If the current date is before this date, the maintenance window is inactive and will not be used for upgrades. If not specified, the maintenance window will be active right away.",
  ).nullish(),
  "startTime": z.string().describe(
    "The start time of the maintenance window. Accepted values are from '00:00' to '23:59'. 'utcOffset' applies to this field. For example: '02:00' with 'utcOffset: +02:00' means UTC time '00:00'.",
  ),
  "notAllowedDates": z.array(DateSpanInput).describe(
    "Date ranges on which upgrade is not allowed. 'utcOffset' applies to this field. For example, with 'utcOffset: +02:00' and 'dateSpan' being '2022-12-23' to '2023-01-03', maintenance will be blocked from '2022-12-22 22:00' to '2023-01-03 22:00' in UTC time.",
  ).nullish(),
});

const MaintenanceConfigurationPropertiesInput = z.object({
  "timeInWeek": z.array(TimeInWeekInput).describe(
    "Time slots during the week when planned maintenance is allowed to proceed. If two array entries specify the same day of the week, the applied configuration is the union of times in both entries.",
  ).nullish(),
  "notAllowedTime": z.array(TimeSpanInput).describe(
    "Time slots on which upgrade is not allowed.",
  ).nullish(),
  "maintenanceWindowId": z.string().describe(
    "The fully qualified resource ID of the maintenance window that this maintenance configuration is linked to. When set, the schedule is derived read-only from the linked maintenance window — maintenanceWindow becomes a computed field. When absent (the default), the schedule is defined inline via the maintenanceWindow property. The caller must have read access to the target maintenance window.",
  ).nullish(),
  "maintenanceWindow": MaintenanceWindowInput.describe(
    "Maintenance window for the maintenance configuration.",
  ).nullish(),
});

const TimeInWeekCreate: z.ZodType = z.object({
  "day": z.string().nullish(),
  "hourSlots": z.array(z.number().int()).nullish(),
});

const TimeSpanCreate: z.ZodType = z.object({
  "start": z.string().nullish(),
  "end": z.string().nullish(),
});

const DailyScheduleCreate: z.ZodType = z.object({
  "intervalDays": z.number().int().nullish(),
});

const WeeklyScheduleCreate: z.ZodType = z.object({
  "intervalWeeks": z.number().int().nullish(),
  "dayOfWeek": z.string().nullish(),
});

const AbsoluteMonthlyScheduleCreate: z.ZodType = z.object({
  "intervalMonths": z.number().int().nullish(),
  "dayOfMonth": z.number().int().nullish(),
});

const RelativeMonthlyScheduleCreate: z.ZodType = z.object({
  "intervalMonths": z.number().int().nullish(),
  "weekIndex": z.string().nullish(),
  "dayOfWeek": z.string().nullish(),
});

const ScheduleCreate: z.ZodType = z.object({
  "daily": DailyScheduleCreate.nullish(),
  "weekly": WeeklyScheduleCreate.nullish(),
  "absoluteMonthly": AbsoluteMonthlyScheduleCreate.nullish(),
  "relativeMonthly": RelativeMonthlyScheduleCreate.nullish(),
});

const DateSpanCreate: z.ZodType = z.object({
  "start": z.string().nullish(),
  "end": z.string().nullish(),
});

const MaintenanceWindowCreate: z.ZodType = z.object({
  "schedule": ScheduleCreate.nullish(),
  "durationHours": z.number().int().nullish(),
  "utcOffset": z.string().nullish(),
  "startDate": z.string().nullish(),
  "startTime": z.string().nullish(),
  "notAllowedDates": z.array(DateSpanCreate).nullish(),
});

const MaintenanceConfigurationPropertiesCreate: z.ZodType = z.object({
  "timeInWeek": z.array(TimeInWeekCreate).nullish(),
  "notAllowedTime": z.array(TimeSpanCreate).nullish(),
  "maintenanceWindowId": z.string().nullish(),
  "maintenanceWindow": MaintenanceWindowCreate.nullish(),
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

const TimeInWeek = z.looseObject({
  "day": z.string().describe("The day of the week.").nullish(),
  "hourSlots": z.array(z.number().int()).describe(
    "A list of hours in the day used to identify a time range. Each integer hour represents a time range beginning at 0m after the hour ending at the next hour (non-inclusive). 0 corresponds to 00:00 UTC, 23 corresponds to 23:00 UTC. Specifying [0, 1] means the 00:00 - 02:00 UTC time range.",
  ).nullish(),
});

const TimeSpan = z.looseObject({
  "start": z.string().describe("The start of a time span").nullish(),
  "end": z.string().describe("The end of a time span").nullish(),
});

const DailySchedule = z.looseObject({
  "intervalDays": z.number().int().describe(
    "Specifies the number of days between each set of occurrences.",
  ).nullish(),
});

const WeeklySchedule = z.looseObject({
  "intervalWeeks": z.number().int().describe(
    "Specifies the number of weeks between each set of occurrences.",
  ).nullish(),
  "dayOfWeek": z.string().describe(
    "Specifies on which day of the week the maintenance occurs.",
  ).nullish(),
});

const AbsoluteMonthlySchedule = z.looseObject({
  "intervalMonths": z.number().int().describe(
    "Specifies the number of months between each set of occurrences.",
  ).nullish(),
  "dayOfMonth": z.number().int().describe("The date of the month.").nullish(),
});

const RelativeMonthlySchedule = z.looseObject({
  "intervalMonths": z.number().int().describe(
    "Specifies the number of months between each set of occurrences.",
  ).nullish(),
  "weekIndex": z.string().describe(
    "The week index. Specifies on which week of the month the dayOfWeek applies.",
  ).nullish(),
  "dayOfWeek": z.string().describe(
    "Specifies on which day of the week the maintenance occurs.",
  ).nullish(),
});

const Schedule = z.looseObject({
  "daily": DailySchedule.describe(
    "For schedules like: 'recur every day' or 'recur every 3 days'.",
  ).nullish(),
  "weekly": WeeklySchedule.describe(
    "For schedules like: 'recur every Monday' or 'recur every 3 weeks on Wednesday'.",
  ).nullish(),
  "absoluteMonthly": AbsoluteMonthlySchedule.describe(
    "For schedules like: 'recur every month on the 15th' or 'recur every 3 months on the 20th'.",
  ).nullish(),
  "relativeMonthly": RelativeMonthlySchedule.describe(
    "For schedules like: 'recur every month on the first Monday' or 'recur every 3 months on last Friday'.",
  ).nullish(),
});

const DateSpan = z.looseObject({
  "start": z.string().describe("The start date of the date span.").nullish(),
  "end": z.string().describe("The end date of the date span.").nullish(),
});

const MaintenanceWindow = z.looseObject({
  "schedule": Schedule.describe(
    "Recurrence schedule for the maintenance window.",
  ).nullish(),
  "durationHours": z.number().int().describe(
    "Length of maintenance window range from 4 to 24 hours.",
  ).nullish(),
  "utcOffset": z.string().describe(
    "The UTC offset in format +/-HH:mm. For example, '+05:30' for IST and '-07:00' for PST. If not specified, the default is '+00:00'.",
  ).nullish(),
  "startDate": z.string().describe(
    "The date the maintenance window activates. If the current date is before this date, the maintenance window is inactive and will not be used for upgrades. If not specified, the maintenance window will be active right away.",
  ).nullish(),
  "startTime": z.string().describe(
    "The start time of the maintenance window. Accepted values are from '00:00' to '23:59'. 'utcOffset' applies to this field. For example: '02:00' with 'utcOffset: +02:00' means UTC time '00:00'.",
  ).nullish(),
  "notAllowedDates": z.array(DateSpan).describe(
    "Date ranges on which upgrade is not allowed. 'utcOffset' applies to this field. For example, with 'utcOffset: +02:00' and 'dateSpan' being '2022-12-23' to '2023-01-03', maintenance will be blocked from '2022-12-22 22:00' to '2023-01-03 22:00' in UTC time.",
  ).nullish(),
});

const MaintenanceConfigurationProperties = z.looseObject({
  "timeInWeek": z.array(TimeInWeek).describe(
    "Time slots during the week when planned maintenance is allowed to proceed. If two array entries specify the same day of the week, the applied configuration is the union of times in both entries.",
  ).nullish(),
  "notAllowedTime": z.array(TimeSpan).describe(
    "Time slots on which upgrade is not allowed.",
  ).nullish(),
  "maintenanceWindowId": z.string().describe(
    "The fully qualified resource ID of the maintenance window that this maintenance configuration is linked to. When set, the schedule is derived read-only from the linked maintenance window — maintenanceWindow becomes a computed field. When absent (the default), the schedule is defined inline via the maintenanceWindow property. The caller must have read access to the target maintenance window.",
  ).nullish(),
  "maintenanceWindow": MaintenanceWindow.describe(
    "Maintenance window for the maintenance configuration.",
  ).nullish(),
});

const MaintenanceConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the maintenance configuration. Supported values are 'default', 'aksManagedAutoUpgradeSchedule', or 'aksManagedNodeOSUpgradeSchedule'.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MaintenanceConfigurationProperties.describe(
    "Properties of a default maintenance configuration.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MaintenanceConfigurationPropertiesCreate.nullish(),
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the managed-cluster-maintenance-configuration (path parameter configName).",
  ).optional(),
  "properties": MaintenanceConfigurationPropertiesInput.describe(
    "Properties of a default maintenance configuration.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/managedClusters/maintenanceConfigurations. Registered at `@swamp/azure/containerservice/managed-cluster-maintenance-configuration`. */
export const model = {
  type:
    "@swamp/azure/containerservice/managed-cluster-maintenance-configuration",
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
      toVersion: "2026.12.22.1",
      description: "API versions added: 2026-10-02-preview, 2026-10-01",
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
        "Microsoft.ContainerService/managedClusters/maintenanceConfigurations as last read from Azure",
      schema: MaintenanceConfiguration,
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
        "A managed-cluster-maintenance-configuration found by list, named from its ARM ID",
      schema: MaintenanceConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-cluster-maintenance-configuration, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets the specified maintenance configuration of a managed cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-cluster-maintenance-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a maintenance configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-cluster-maintenance-configuration resources; each is stored as an item named from its ARM ID. Operations: listByManagedCluster.",
      arguments: z.object({
        listOperation: z.enum(["listByManagedCluster"]).default(
          "listByManagedCluster",
        )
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
