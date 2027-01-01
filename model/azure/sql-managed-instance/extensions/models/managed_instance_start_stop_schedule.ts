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

// Auto-generated extension model for @swamp/azure/sql-managed-instance/managed-instance-start-stop-schedule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/managedInstances/startStopSchedules.
 *
 * Managed instance's Start/Stop schedule.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/startStopSchedules/{startStopScheduleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/startStopSchedules/{startStopScheduleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/startStopSchedules/{startStopScheduleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
    ],
  },
  "list:listByInstance": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/startStopSchedules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "managedInstances/startStopSchedules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/startStopSchedules/{startStopScheduleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "managedInstanceName": "managedInstanceName",
      "startStopScheduleName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01",
        null,
      ],
      [
        "properties",
        "2023-08-01",
        null,
      ],
      [
        "properties.description",
        "2023-08-01",
        null,
      ],
      [
        "properties.timeZoneId",
        "2023-08-01",
        null,
      ],
      [
        "properties.scheduleList",
        "2023-08-01",
        null,
      ],
      [
        "properties.scheduleList[].startDay",
        "2023-08-01",
        null,
      ],
      [
        "properties.scheduleList[].startTime",
        "2023-08-01",
        null,
      ],
      [
        "properties.scheduleList[].stopDay",
        "2023-08-01",
        null,
      ],
      [
        "properties.scheduleList[].stopTime",
        "2023-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ScheduleItemInput = z.object({
  "startDay": z.string().describe(
    "Start day. Known values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.",
  ),
  "startTime": z.string().describe("Start time."),
  "stopDay": z.string().describe(
    "Stop day. Known values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.",
  ),
  "stopTime": z.string().describe("Stop time."),
});

const StartStopManagedInstanceSchedulePropertiesInput = z.object({
  "description": z.string().describe("The description of the schedule.")
    .nullish(),
  "timeZoneId": z.string().describe("The time zone of the schedule.").nullish(),
  "scheduleList": z.array(ScheduleItemInput).describe("Schedule list."),
});

const ScheduleItemCreate: z.ZodType = z.object({
  "startDay": z.string().nullish(),
  "startTime": z.string().nullish(),
  "stopDay": z.string().nullish(),
  "stopTime": z.string().nullish(),
});

const StartStopManagedInstanceSchedulePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "timeZoneId": z.string().nullish(),
  "scheduleList": z.array(ScheduleItemCreate).nullish(),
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

const ScheduleItem = z.looseObject({
  "startDay": z.string().describe("Start day.").nullish(),
  "startTime": z.string().describe("Start time.").nullish(),
  "stopDay": z.string().describe("Stop day.").nullish(),
  "stopTime": z.string().describe("Stop time.").nullish(),
});

const StartStopManagedInstanceScheduleProperties = z.looseObject({
  "description": z.string().describe("The description of the schedule.")
    .nullish(),
  "timeZoneId": z.string().describe("The time zone of the schedule.").nullish(),
  "scheduleList": z.array(ScheduleItem).describe("Schedule list.").nullish(),
  "nextRunAction": z.string().describe(
    "Next action to be executed (Start or Stop)",
  ).nullish(),
  "nextExecutionTime": z.string().describe(
    "Timestamp when the next action will be executed in the corresponding schedule time zone.",
  ).nullish(),
});

const StartStopManagedInstanceSchedule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the managed instance Start/Stop schedule.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": StartStopManagedInstanceScheduleProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": StartStopManagedInstanceSchedulePropertiesCreate.nullish(),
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
  "managedInstanceName": z.string().describe(
    "Path parameter managedInstanceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the managed-instance-start-stop-schedule (path parameter startStopScheduleName).",
  ).optional(),
  "properties": StartStopManagedInstanceSchedulePropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Sql/managedInstances/startStopSchedules. Registered at `@swamp/azure/sql-managed-instance/managed-instance-start-stop-schedule`. */
export const model = {
  type:
    "@swamp/azure/sql-managed-instance/managed-instance-start-stop-schedule",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Sql/managedInstances/startStopSchedules as last read from Azure",
      schema: StartStopManagedInstanceSchedule,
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
        "A managed-instance-start-stop-schedule found by list, named from its ARM ID",
      schema: StartStopManagedInstanceSchedule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-instance-start-stop-schedule, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the managed instance's Start/Stop schedule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-instance-start-stop-schedule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the managed instance's Start/Stop schedule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-instance-start-stop-schedule resources; each is stored as an item named from its ARM ID. Operations: listByInstance.",
      arguments: z.object({
        listOperation: z.enum(["listByInstance"]).default("listByInstance")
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
