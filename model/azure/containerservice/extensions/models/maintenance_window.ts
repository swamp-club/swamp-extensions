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

// Auto-generated extension model for @swamp/azure/containerservice/maintenance-window
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/maintenanceWindows.
 *
 * A maintenance window is a resource-group-scoped resource that defines a reusable maintenance schedule which can be linked to maintenance configurations on one or more managed clusters. For more information, see https://aka.ms/aks/maintenance-windows.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/maintenanceWindows/{maintenanceWindowName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/maintenanceWindows/{maintenanceWindowName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/maintenanceWindows/{maintenanceWindowName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/maintenanceWindows/{maintenanceWindowName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/maintenanceWindows",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ContainerService/maintenanceWindows",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "maintenanceWindows",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/maintenanceWindows/{maintenanceWindowName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "maintenanceWindowName": "name",
    },
    "knownApiVersions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-10-01",
        null,
      ],
      [
        "tags",
        "2025-10-01",
        null,
      ],
      [
        "location",
        "2025-10-01",
        null,
      ],
      [
        "properties",
        "2025-10-01",
        null,
      ],
      [
        "properties.schedule",
        "2025-10-01",
        null,
      ],
      [
        "properties.schedule.daily",
        "2025-10-01",
        null,
      ],
      [
        "properties.schedule.daily.intervalDays",
        "2025-10-01",
        null,
      ],
      [
        "properties.schedule.weekly",
        "2025-10-01",
        null,
      ],
      [
        "properties.schedule.weekly.intervalWeeks",
        "2025-10-01",
        null,
      ],
      [
        "properties.schedule.weekly.dayOfWeek",
        "2025-10-01",
        null,
      ],
      [
        "properties.schedule.absoluteMonthly",
        "2025-10-01",
        null,
      ],
      [
        "properties.schedule.absoluteMonthly.intervalMonths",
        "2025-10-01",
        null,
      ],
      [
        "properties.schedule.absoluteMonthly.dayOfMonth",
        "2025-10-01",
        null,
      ],
      [
        "properties.schedule.relativeMonthly",
        "2025-10-01",
        null,
      ],
      [
        "properties.schedule.relativeMonthly.intervalMonths",
        "2025-10-01",
        null,
      ],
      [
        "properties.schedule.relativeMonthly.weekIndex",
        "2025-10-01",
        null,
      ],
      [
        "properties.schedule.relativeMonthly.dayOfWeek",
        "2025-10-01",
        null,
      ],
      [
        "properties.startDate",
        "2025-10-01",
        null,
      ],
      [
        "properties.startTime",
        "2025-10-01",
        null,
      ],
      [
        "properties.durationHours",
        "2025-10-01",
        null,
      ],
      [
        "properties.utcOffset",
        "2025-10-01",
        null,
      ],
      [
        "properties.notAllowedDates",
        "2025-10-01",
        null,
      ],
      [
        "properties.notAllowedDates[].start",
        "2025-10-01",
        null,
      ],
      [
        "properties.notAllowedDates[].end",
        "2025-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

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

const MaintenanceWindowResourcePropertiesInput = z.object({
  "schedule": ScheduleInput.describe(
    "Recurrence schedule for the maintenance window. One and only one of the schedule\ntypes should be specified: 'daily', 'weekly', 'absoluteMonthly', or 'relativeMonthly'.",
  ),
  "startDate": z.string().describe(
    "The date the maintenance window activates. If the current date is before this\ndate, the maintenance window is inactive and will not be used. If not specified,\nthe maintenance window will be active right away.",
  ).nullish(),
  "startTime": z.string().describe(
    "The start time of the maintenance window. Accepted values are from '00:00' to\n'23:59'. 'utcOffset' applies to this field. For example: '02:00' with\n'utcOffset: +02:00' means UTC time '00:00'.",
  ),
  "durationHours": z.number().int().describe(
    "Length of the maintenance window in hours.",
  ),
  "utcOffset": z.string().describe(
    "The UTC offset in format +/-HH:mm. For example, '+05:30' for IST and '-07:00'\nfor PST. If not specified, the default is '+00:00'.\nNote: this is a static offset and does not adjust for Daylight Saving Time.\nCustomers in DST-observing regions should pick the offset that matches their\npreferred wall-clock time year-round; the maintenance window will shift by one\nhour relative to local time when DST starts or ends.",
  ).nullish(),
  "notAllowedDates": z.array(DateSpanInput).describe(
    "Date ranges during which maintenance is not allowed. 'utcOffset' applies to\nthese dates. For example, with 'utcOffset: +02:00' and a date span of\n'2026-12-23' to '2027-01-03', maintenance will be blocked from\n'2026-12-22 22:00' to '2027-01-03 22:00' in UTC time.",
  ).nullish(),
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

const MaintenanceWindowResourcePropertiesCreate: z.ZodType = z.object({
  "schedule": ScheduleCreate.nullish(),
  "startDate": z.string().nullish(),
  "startTime": z.string().nullish(),
  "durationHours": z.number().int().nullish(),
  "utcOffset": z.string().nullish(),
  "notAllowedDates": z.array(DateSpanCreate).nullish(),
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

const MaintenanceWindowResourceProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the maintenance window.",
  ).nullish(),
  "schedule": Schedule.describe(
    "Recurrence schedule for the maintenance window. One and only one of the schedule\ntypes should be specified: 'daily', 'weekly', 'absoluteMonthly', or 'relativeMonthly'.",
  ).nullish(),
  "startDate": z.string().describe(
    "The date the maintenance window activates. If the current date is before this\ndate, the maintenance window is inactive and will not be used. If not specified,\nthe maintenance window will be active right away.",
  ).nullish(),
  "startTime": z.string().describe(
    "The start time of the maintenance window. Accepted values are from '00:00' to\n'23:59'. 'utcOffset' applies to this field. For example: '02:00' with\n'utcOffset: +02:00' means UTC time '00:00'.",
  ).nullish(),
  "durationHours": z.number().int().describe(
    "Length of the maintenance window in hours.",
  ).nullish(),
  "utcOffset": z.string().describe(
    "The UTC offset in format +/-HH:mm. For example, '+05:30' for IST and '-07:00'\nfor PST. If not specified, the default is '+00:00'.\nNote: this is a static offset and does not adjust for Daylight Saving Time.\nCustomers in DST-observing regions should pick the offset that matches their\npreferred wall-clock time year-round; the maintenance window will shift by one\nhour relative to local time when DST starts or ends.",
  ).nullish(),
  "notAllowedDates": z.array(DateSpan).describe(
    "Date ranges during which maintenance is not allowed. 'utcOffset' applies to\nthese dates. For example, with 'utcOffset: +02:00' and a date span of\n'2026-12-23' to '2027-01-03', maintenance will be blocked from\n'2026-12-22 22:00' to '2027-01-03 22:00' in UTC time.",
  ).nullish(),
});

const MaintenanceWindowResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the maintenance window.").nullish(),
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
  "properties": MaintenanceWindowResourceProperties.describe(
    "Properties of a maintenance window.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": MaintenanceWindowResourcePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
    "Name of the maintenance-window (path parameter maintenanceWindowName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": MaintenanceWindowResourcePropertiesInput.describe(
    "Properties of a maintenance window.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/maintenanceWindows. Registered at `@swamp/azure/containerservice/maintenance-window`. */
export const model = {
  type: "@swamp/azure/containerservice/maintenance-window",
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
      description: "API versions added: 2026-10-02-preview",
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
        "Microsoft.ContainerService/maintenanceWindows as last read from Azure",
      schema: MaintenanceWindowResource,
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
      description: "A maintenance-window found by list, named from its ARM ID",
      schema: MaintenanceWindowResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the maintenance-window, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified maintenance window.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the maintenance-window is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates tags on a maintenance window.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a maintenance window.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List maintenance-window resources; each is stored as an item named from its ARM ID. Operations: list, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["list", "listBySubscription"]).default("list")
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
