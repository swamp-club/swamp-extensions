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

// Auto-generated extension model for @swamp/azure/labservices/lab-schedule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.LabServices/labs/schedules.
 *
 * Returns the properties of a lab Schedule.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labs/{labName}/schedules/{scheduleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labs/{labName}/schedules/{scheduleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labs/{labName}/schedules/{scheduleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labs/{labName}/schedules/{scheduleName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
  "list:listByLab": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labs/{labName}/schedules",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.LabServices",
    "resourceType": "labs/schedules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labs/{labName}/schedules/{scheduleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "labName": "labName",
      "scheduleName": "name",
    },
    "knownApiVersions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2022-08-01",
        null,
      ],
      [
        "properties.startAt",
        "2022-08-01",
        null,
      ],
      [
        "properties.stopAt",
        "2022-08-01",
        null,
      ],
      [
        "properties.recurrencePattern",
        "2022-08-01",
        null,
      ],
      [
        "properties.recurrencePattern.frequency",
        "2022-08-01",
        null,
      ],
      [
        "properties.recurrencePattern.weekDays",
        "2022-08-01",
        null,
      ],
      [
        "properties.recurrencePattern.interval",
        "2022-08-01",
        null,
      ],
      [
        "properties.recurrencePattern.expirationDate",
        "2022-08-01",
        null,
      ],
      [
        "properties.timeZoneId",
        "2022-08-01",
        null,
      ],
      [
        "properties.notes",
        "2022-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RecurrencePatternInput = z.object({
  "frequency": z.enum(["Daily", "Weekly"]).describe(
    "The frequency of the recurrence.",
  ),
  "weekDays": z.array(
    z.enum([
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ]),
  ).describe(
    "The week days the schedule runs. Used for when the Frequency is set to Weekly.",
  ).nullish(),
  "interval": z.number().int().describe(
    "The interval to invoke the schedule on. For example, interval = 2 and RecurrenceFrequency.Daily will run every 2 days. When no interval is supplied, an interval of 1 is used.",
  ).nullish(),
  "expirationDate": z.string().describe(
    "When the recurrence will expire. This date is inclusive.",
  ),
});

const RecurrencePatternCreate: z.ZodType = z.object({
  "frequency": z.string().nullish(),
  "weekDays": z.array(z.string()).nullish(),
  "interval": z.number().int().nullish(),
  "expirationDate": z.string().nullish(),
});

const SchedulePropertiesCreate: z.ZodType = z.object({
  "startAt": z.string().nullish(),
  "stopAt": z.string().nullish(),
  "recurrencePattern": RecurrencePatternCreate.nullish(),
  "timeZoneId": z.string().nullish(),
  "notes": z.string().nullish(),
});

const RecurrencePatternUpdate: z.ZodType = z.object({
  "frequency": z.string().nullish(),
  "weekDays": z.array(z.string()).nullish(),
  "interval": z.number().int().nullish(),
  "expirationDate": z.string().nullish(),
});

const ScheduleUpdatePropertiesUpdate: z.ZodType = z.object({
  "startAt": z.string().nullish(),
  "stopAt": z.string().nullish(),
  "recurrencePattern": RecurrencePatternUpdate.nullish(),
  "timeZoneId": z.string().nullish(),
  "notes": z.string().nullish(),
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

const RecurrencePattern = z.looseObject({
  "frequency": z.string().describe("The frequency of the recurrence.")
    .nullish(),
  "weekDays": z.array(z.string()).describe(
    "The week days the schedule runs. Used for when the Frequency is set to Weekly.",
  ).nullish(),
  "interval": z.number().int().describe(
    "The interval to invoke the schedule on. For example, interval = 2 and RecurrenceFrequency.Daily will run every 2 days. When no interval is supplied, an interval of 1 is used.",
  ).nullish(),
  "expirationDate": z.string().describe(
    "When the recurrence will expire. This date is inclusive.",
  ).nullish(),
});

const ResourceOperationError = z.looseObject({
  "timestamp": z.string().describe("The datetime of when the error occured")
    .nullish(),
  "code": z.string().describe(
    "The code that corresponds to the type of operation failure",
  ).nullish(),
  "message": z.string().describe("The operation failure message").nullish(),
  "action": z.string().describe("The operation action that failed").nullish(),
});

const ScheduleProperties = z.looseObject({
  "startAt": z.string().describe(
    "When lab user virtual machines will be started. Timestamp offsets will be ignored and timeZoneId is used instead.",
  ).nullish(),
  "stopAt": z.string().describe(
    "When lab user virtual machines will be stopped. Timestamp offsets will be ignored and timeZoneId is used instead.",
  ).nullish(),
  "recurrencePattern": RecurrencePattern.describe(
    "The recurrence pattern of the scheduled actions.",
  ).nullish(),
  "timeZoneId": z.string().describe("The IANA timezone id for the schedule.")
    .nullish(),
  "notes": z.string().describe("Notes for this schedule.").nullish(),
  "provisioningState": z.string().describe(
    "Current provisioning state of the schedule.",
  ).nullish(),
  "resourceOperationError": ResourceOperationError.describe(
    "Error details of last operation done on schedule.",
  ).nullish(),
});

const Schedule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the schedule.",
  ).nullish(),
  "properties": ScheduleProperties.describe("Schedule resource properties")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SchedulePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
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
  "labName": z.string().describe("Path parameter labName.").optional(),
  "name": z.string().describe(
    "Name of the lab-schedule (path parameter scheduleName).",
  ).optional(),
  "properties": z.object({
    "startAt": z.string().describe(
      "When lab user virtual machines will be started. Timestamp offsets will be ignored and timeZoneId is used instead.",
    ).nullish(),
    "stopAt": z.string().describe(
      "When lab user virtual machines will be stopped. Timestamp offsets will be ignored and timeZoneId is used instead.",
    ).nullish(),
    "recurrencePattern": RecurrencePatternInput.describe(
      "The recurrence pattern of the scheduled actions.",
    ).nullish(),
    "timeZoneId": z.string().describe("The IANA timezone id for the schedule.")
      .nullish(),
    "notes": z.string().describe("Notes for this schedule.").nullish(),
  }).describe("Schedule resource properties").nullish(),
});

/** Swamp extension model for Microsoft.LabServices/labs/schedules. Registered at `@swamp/azure/labservices/lab-schedule`. */
export const model = {
  type: "@swamp/azure/labservices/lab-schedule",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, labName, name, properties",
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
        "Microsoft.LabServices/labs/schedules as last read from Azure",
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
      description: "Returns the properties of a lab Schedule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the lab-schedule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Operation to update a lab schedule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Operation to delete a schedule resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List lab-schedule resources; each is stored as an item named from its ARM ID. Operations: listByLab.",
      arguments: z.object({
        listOperation: z.enum(["listByLab"]).default("listByLab")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("The filter to apply to the operation.")
          .optional(),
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
