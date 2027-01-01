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

// Auto-generated extension model for @swamp/azure/automation/automation-account-schedule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Automation/automationAccounts/schedules.
 *
 * Definition of the schedule.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/schedules/{scheduleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/schedules/{scheduleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/schedules/{scheduleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/schedules/{scheduleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "list:listByAutomationAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/schedules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2015-10-31",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Automation",
    "resourceType": "automationAccounts/schedules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/schedules/{scheduleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "automationAccountName": "automationAccountName",
      "scheduleName": "name",
    },
    "knownApiVersions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2015-10-31",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AdvancedScheduleMonthlyOccurrenceInput = z.object({
  "occurrence": z.number().int().describe(
    "Occurrence of the week within the month. Must be between 1 and 5",
  ).nullish(),
  "day": z.string().describe(
    "Day of the occurrence. Must be one of monday, tuesday, wednesday, thursday, friday, saturday, sunday. Known values: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.",
  ).nullish(),
});

const AdvancedScheduleInput = z.object({
  "weekDays": z.array(z.string()).describe(
    "Days of the week that the job should execute on.",
  ).nullish(),
  "monthDays": z.array(z.number().int()).describe(
    "Days of the month that the job should execute on. Must be between 1 and 31.",
  ).nullish(),
  "monthlyOccurrences": z.array(AdvancedScheduleMonthlyOccurrenceInput)
    .describe("Occurrences of days within a month.").nullish(),
});

const AdvancedScheduleMonthlyOccurrenceCreate: z.ZodType = z.object({
  "occurrence": z.number().int().nullish(),
  "day": z.string().nullish(),
});

const AdvancedScheduleCreate: z.ZodType = z.object({
  "weekDays": z.array(z.string()).nullish(),
  "monthDays": z.array(z.number().int()).nullish(),
  "monthlyOccurrences": z.array(AdvancedScheduleMonthlyOccurrenceCreate)
    .nullish(),
});

const ScheduleCreateOrUpdatePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "startTime": z.string().nullish(),
  "expiryTime": z.string().nullable().nullish(),
  "interval": z.unknown().nullish(),
  "frequency": z.string().nullish(),
  "timeZone": z.string().nullish(),
  "advancedSchedule": AdvancedScheduleCreate.nullish(),
});

const ScheduleUpdatePropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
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

const AdvancedScheduleMonthlyOccurrence = z.looseObject({
  "occurrence": z.number().int().describe(
    "Occurrence of the week within the month. Must be between 1 and 5",
  ).nullish(),
  "day": z.string().describe(
    "Day of the occurrence. Must be one of monday, tuesday, wednesday, thursday, friday, saturday, sunday.",
  ).nullish(),
});

const AdvancedSchedule = z.looseObject({
  "weekDays": z.array(z.string()).describe(
    "Days of the week that the job should execute on.",
  ).nullish(),
  "monthDays": z.array(z.number().int()).describe(
    "Days of the month that the job should execute on. Must be between 1 and 31.",
  ).nullish(),
  "monthlyOccurrences": z.array(AdvancedScheduleMonthlyOccurrence).describe(
    "Occurrences of days within a month.",
  ).nullish(),
});

const ScheduleProperties = z.looseObject({
  "startTime": z.string().describe(
    "Gets or sets the start time of the schedule.",
  ).nullish(),
  "startTimeOffsetMinutes": z.number().describe(
    "Gets the start time's offset in minutes.",
  ).nullish(),
  "expiryTime": z.string().nullable().describe(
    "Gets or sets the end time of the schedule.",
  ).nullish(),
  "expiryTimeOffsetMinutes": z.number().describe(
    "Gets or sets the expiry time's offset in minutes.",
  ).nullish(),
  "isEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether this schedule is enabled.",
  ).nullish(),
  "nextRun": z.string().nullable().describe(
    "Gets or sets the next run time of the schedule.",
  ).nullish(),
  "nextRunOffsetMinutes": z.number().describe(
    "Gets or sets the next run time's offset in minutes.",
  ).nullish(),
  "interval": z.unknown().describe("Gets or sets the interval of the schedule.")
    .nullish(),
  "frequency": z.string().describe(
    "Gets or sets the frequency of the schedule.",
  ).nullish(),
  "timeZone": z.string().describe("Gets or sets the time zone of the schedule.")
    .nullish(),
  "advancedSchedule": AdvancedSchedule.describe(
    "Gets or sets the advanced schedule.",
  ).nullish(),
  "creationTime": z.string().describe("Gets or sets the creation time.")
    .nullish(),
  "lastModifiedTime": z.string().describe(
    "Gets or sets the last modified time.",
  ).nullish(),
  "description": z.string().describe("Gets or sets the description.").nullish(),
});

const Schedule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The schedule name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ScheduleProperties.describe(
    "Gets or sets the properties of the schedule.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": ScheduleCreateOrUpdatePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": ScheduleUpdatePropertiesUpdate.nullish(),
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
  "automationAccountName": z.string().describe(
    "Path parameter automationAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the automation-account-schedule (path parameter scheduleName).",
  ).optional(),
  "properties": z.object({
    "description": z.string().describe(
      "Gets or sets the description of the schedule.",
    ).nullish(),
    "startTime": z.string().describe(
      "Gets or sets the start time of the schedule.",
    ).nullish(),
    "expiryTime": z.string().nullable().describe(
      "Gets or sets the end time of the schedule.",
    ).nullish(),
    "interval": z.unknown().describe(
      "Gets or sets the interval of the schedule.",
    ).nullish(),
    "frequency": z.string().describe(
      "Gets or sets the frequency of the schedule. Known values: OneTime, Day, Hour, Week, Month, Minute.",
    ).nullish(),
    "timeZone": z.string().describe(
      "Gets or sets the time zone of the schedule.",
    ).nullish(),
    "advancedSchedule": AdvancedScheduleInput.describe(
      "Gets or sets the AdvancedSchedule.",
    ).nullish(),
    "isEnabled": z.boolean().describe(
      "Gets or sets a value indicating whether this schedule is enabled.",
    ).nullish(),
  }).describe("Gets or sets the list of schedule properties.").nullish(),
});

/** Swamp extension model for Microsoft.Automation/automationAccounts/schedules. Registered at `@swamp/azure/automation/automation-account-schedule`. */
export const model = {
  type: "@swamp/azure/automation/automation-account-schedule",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, automationAccountName, name, properties",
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
        "Microsoft.Automation/automationAccounts/schedules as last read from Azure",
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
      description:
        "A automation-account-schedule found by list, named from its ARM ID",
      schema: Schedule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the automation-account-schedule, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieve the schedule identified by schedule name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the automation-account-schedule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the schedule identified by schedule name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the schedule identified by schedule name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List automation-account-schedule resources; each is stored as an item named from its ARM ID. Operations: listByAutomationAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByAutomationAccount"]).default(
          "listByAutomationAccount",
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
