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

// Auto-generated extension model for @swamp/azure/devtestlab/lab-schedule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevTestLab/labs/schedules.
 *
 * A schedule.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/schedules/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/schedules/{name}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/schedules/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/schedules/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/schedules",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "execute": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/schedules/{name}/execute",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "listApplicable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/schedules/{name}/listApplicable",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevTestLab",
    "resourceType": "labs/schedules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/schedules/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "labName": "labName",
      "name": "name",
    },
    "knownApiVersions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2018-09-15",
        null,
      ],
      [
        "properties",
        "2016-05-15",
        null,
      ],
      [
        "properties.status",
        "2016-05-15",
        null,
      ],
      [
        "properties.taskType",
        "2016-05-15",
        null,
      ],
      [
        "properties.weeklyRecurrence",
        "2016-05-15",
        null,
      ],
      [
        "properties.weeklyRecurrence.weekdays",
        "2016-05-15",
        null,
      ],
      [
        "properties.weeklyRecurrence.time",
        "2016-05-15",
        null,
      ],
      [
        "properties.dailyRecurrence",
        "2016-05-15",
        null,
      ],
      [
        "properties.dailyRecurrence.time",
        "2016-05-15",
        null,
      ],
      [
        "properties.hourlyRecurrence",
        "2016-05-15",
        null,
      ],
      [
        "properties.hourlyRecurrence.minute",
        "2016-05-15",
        null,
      ],
      [
        "properties.timeZoneId",
        "2016-05-15",
        null,
      ],
      [
        "properties.notificationSettings",
        "2016-05-15",
        null,
      ],
      [
        "properties.notificationSettings.status",
        "2016-05-15",
        null,
      ],
      [
        "properties.notificationSettings.timeInMinutes",
        "2016-05-15",
        null,
      ],
      [
        "properties.notificationSettings.webhookUrl",
        "2016-05-15",
        null,
      ],
      [
        "properties.notificationSettings.emailRecipient",
        "2018-09-15",
        null,
      ],
      [
        "properties.notificationSettings.notificationLocale",
        "2018-09-15",
        null,
      ],
      [
        "properties.targetResourceId",
        "2016-05-15",
        null,
      ],
      [
        "tags",
        "2016-05-15",
        null,
      ],
      [
        "location",
        "2016-05-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WeekDetailsInput = z.object({
  "weekdays": z.array(z.string()).describe(
    "The days of the week for which the schedule is set (e.g. Sunday, Monday, Tuesday, etc.).",
  ).nullish(),
  "time": z.string().describe("The time of the day the schedule will occur.")
    .nullish(),
});

const DayDetailsInput = z.object({
  "time": z.string().describe("The time of day the schedule will occur.")
    .nullish(),
});

const HourDetailsInput = z.object({
  "minute": z.number().int().describe(
    "Minutes of the hour the schedule will run.",
  ).nullish(),
});

const NotificationSettingsInput = z.object({
  "status": z.string().describe(
    "If notifications are enabled for this schedule (i.e. Enabled, Disabled). Known values: Enabled, Disabled.",
  ).nullish(),
  "timeInMinutes": z.number().int().describe(
    "Time in minutes before event at which notification will be sent.",
  ).nullish(),
  "webhookUrl": z.string().describe(
    "The webhook URL to which the notification will be sent.",
  ).nullish(),
  "emailRecipient": z.string().describe(
    "The email recipient to send notifications to (can be a list of semi-colon separated email addresses).",
  ).nullish(),
  "notificationLocale": z.string().describe(
    "The locale to use when sending a notification (fallback for unsupported languages is EN).",
  ).nullish(),
});

const SchedulePropertiesInput = z.object({
  "status": z.string().describe(
    "The status of the schedule (i.e. Enabled, Disabled) Known values: Enabled, Disabled.",
  ).nullish(),
  "taskType": z.string().describe(
    "The task type of the schedule (e.g. LabVmsShutdownTask, LabVmAutoStart).",
  ).nullish(),
  "weeklyRecurrence": WeekDetailsInput.describe(
    "If the schedule will occur only some days of the week, specify the weekly recurrence.",
  ).nullish(),
  "dailyRecurrence": DayDetailsInput.describe(
    "If the schedule will occur once each day of the week, specify the daily recurrence.",
  ).nullish(),
  "hourlyRecurrence": HourDetailsInput.describe(
    "If the schedule will occur multiple times a day, specify the hourly recurrence.",
  ).nullish(),
  "timeZoneId": z.string().describe(
    "The time zone ID (e.g. China Standard Time, Greenland Standard Time, Pacific Standard time, etc.). The possible values for this property can be found in `IReadOnlyCollection<string> TimeZoneConverter.TZConvert.KnownWindowsTimeZoneIds` (https://github.com/mattjohnsonpint/TimeZoneConverter/blob/main/README.md)",
  ).nullish(),
  "notificationSettings": NotificationSettingsInput.describe(
    "Notification settings.",
  ).nullish(),
  "targetResourceId": z.string().describe(
    "The resource ID to which the schedule belongs",
  ).nullish(),
});

const WeekDetailsCreate: z.ZodType = z.object({
  "weekdays": z.array(z.string()).nullish(),
  "time": z.string().nullish(),
});

const DayDetailsCreate: z.ZodType = z.object({
  "time": z.string().nullish(),
});

const HourDetailsCreate: z.ZodType = z.object({
  "minute": z.number().int().nullish(),
});

const NotificationSettingsCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "timeInMinutes": z.number().int().nullish(),
  "webhookUrl": z.string().nullish(),
  "emailRecipient": z.string().nullish(),
  "notificationLocale": z.string().nullish(),
});

const SchedulePropertiesCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "taskType": z.string().nullish(),
  "weeklyRecurrence": WeekDetailsCreate.nullish(),
  "dailyRecurrence": DayDetailsCreate.nullish(),
  "hourlyRecurrence": HourDetailsCreate.nullish(),
  "timeZoneId": z.string().nullish(),
  "notificationSettings": NotificationSettingsCreate.nullish(),
  "targetResourceId": z.string().nullish(),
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

const WeekDetails = z.looseObject({
  "weekdays": z.array(z.string()).describe(
    "The days of the week for which the schedule is set (e.g. Sunday, Monday, Tuesday, etc.).",
  ).nullish(),
  "time": z.string().describe("The time of the day the schedule will occur.")
    .nullish(),
});

const DayDetails = z.looseObject({
  "time": z.string().describe("The time of day the schedule will occur.")
    .nullish(),
});

const HourDetails = z.looseObject({
  "minute": z.number().int().describe(
    "Minutes of the hour the schedule will run.",
  ).nullish(),
});

const NotificationSettings = z.looseObject({
  "status": z.string().describe(
    "If notifications are enabled for this schedule (i.e. Enabled, Disabled).",
  ).nullish(),
  "timeInMinutes": z.number().int().describe(
    "Time in minutes before event at which notification will be sent.",
  ).nullish(),
  "webhookUrl": z.string().describe(
    "The webhook URL to which the notification will be sent.",
  ).nullish(),
  "emailRecipient": z.string().describe(
    "The email recipient to send notifications to (can be a list of semi-colon separated email addresses).",
  ).nullish(),
  "notificationLocale": z.string().describe(
    "The locale to use when sending a notification (fallback for unsupported languages is EN).",
  ).nullish(),
});

const ScheduleProperties = z.looseObject({
  "status": z.string().describe(
    "The status of the schedule (i.e. Enabled, Disabled)",
  ).nullish(),
  "taskType": z.string().describe(
    "The task type of the schedule (e.g. LabVmsShutdownTask, LabVmAutoStart).",
  ).nullish(),
  "weeklyRecurrence": WeekDetails.describe(
    "If the schedule will occur only some days of the week, specify the weekly recurrence.",
  ).nullish(),
  "dailyRecurrence": DayDetails.describe(
    "If the schedule will occur once each day of the week, specify the daily recurrence.",
  ).nullish(),
  "hourlyRecurrence": HourDetails.describe(
    "If the schedule will occur multiple times a day, specify the hourly recurrence.",
  ).nullish(),
  "timeZoneId": z.string().describe(
    "The time zone ID (e.g. China Standard Time, Greenland Standard Time, Pacific Standard time, etc.). The possible values for this property can be found in `IReadOnlyCollection<string> TimeZoneConverter.TZConvert.KnownWindowsTimeZoneIds` (https://github.com/mattjohnsonpint/TimeZoneConverter/blob/main/README.md)",
  ).nullish(),
  "notificationSettings": NotificationSettings.describe(
    "Notification settings.",
  ).nullish(),
  "createdDate": z.string().describe("The creation date of the schedule.")
    .nullish(),
  "targetResourceId": z.string().describe(
    "The resource ID to which the schedule belongs",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning status of the resource.",
  ).nullish(),
  "uniqueIdentifier": z.string().describe(
    "The unique immutable identifier of a resource (Guid).",
  ).nullish(),
});

const Schedule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the schedule.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ScheduleProperties.describe("The properties of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SchedulePropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "labName": z.string().describe("Path parameter labName.").optional(),
  "name": z.string().describe("Name of the lab-schedule (path parameter name).")
    .optional(),
  "properties": SchedulePropertiesInput.describe(
    "The properties of the resource.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DevTestLab/labs/schedules. Registered at `@swamp/azure/devtestlab/lab-schedule`. */
export const model = {
  type: "@swamp/azure/devtestlab/lab-schedule",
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
        "Microsoft.DevTestLab/labs/schedules as last read from Azure",
      schema: Schedule,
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
      description: "A lab-schedule found by list, named from its ARM ID",
      schema: Schedule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the lab-schedule, or converge it to the definition (PUT is idempotent).",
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
      description: "Get schedule.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=status)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the lab-schedule is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=status)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Allows modifying tags of schedules. All other properties will be ignored.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete schedule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List lab-schedule resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=status)'",
        ).optional(),
        "$filter": z.string().describe(
          "The filter to apply to the operation. Example: '$filter=contains(name,'myName')",
        ).optional(),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'",
        ).optional(),
        "$orderby": z.string().describe(
          "The ordering expression for the results, using OData notation. Example: '$orderby=name desc'",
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
    "execute": {
      description:
        "Execute a schedule. This operation can take a while to complete.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["execute"], "execute", args, true),
    },
    "listApplicable": {
      description: "Lists all applicable schedules",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listApplicable"],
          "listApplicable",
          args,
          false,
        ),
    },
  },
};
