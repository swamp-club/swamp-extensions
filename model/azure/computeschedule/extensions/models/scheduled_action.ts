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

// Auto-generated extension model for @swamp/azure/computeschedule/scheduled-action
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ComputeSchedule/scheduledActions.
 *
 * The scheduled action resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ComputeSchedule/scheduledActions/{scheduledActionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-04-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ComputeSchedule/scheduledActions/{scheduledActionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-04-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ComputeSchedule/scheduledActions/{scheduledActionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-04-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ComputeSchedule/scheduledActions/{scheduledActionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-04-15-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ComputeSchedule/scheduledActions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-04-15-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeSchedule/scheduledActions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-04-15-preview",
    ],
  },
  "listResources": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ComputeSchedule/scheduledActions/{scheduledActionName}/resources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-04-15-preview",
    ],
  },
  "attachResources": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ComputeSchedule/scheduledActions/{scheduledActionName}/attachResources",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resources",
        "wire": "resources",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-04-15-preview",
    ],
  },
  "detachResources": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ComputeSchedule/scheduledActions/{scheduledActionName}/detachResources",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resources",
        "wire": "resources",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-04-15-preview",
    ],
  },
  "patchResources": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ComputeSchedule/scheduledActions/{scheduledActionName}/patchResources",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resources",
        "wire": "resources",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-04-15-preview",
    ],
  },
  "disable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ComputeSchedule/scheduledActions/{scheduledActionName}/disable",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-04-15-preview",
    ],
  },
  "enable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ComputeSchedule/scheduledActions/{scheduledActionName}/enable",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-04-15-preview",
    ],
  },
  "cancelNextOccurrence": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ComputeSchedule/scheduledActions/{scheduledActionName}/cancelNextOccurrence",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-04-15-preview",
    ],
  },
  "triggerManualOccurrence": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ComputeSchedule/scheduledActions/{scheduledActionName}/triggerManualOccurrence",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-04-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ComputeSchedule",
    "resourceType": "scheduledActions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ComputeSchedule/scheduledActions/{scheduledActionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "scheduledActionName": "name",
    },
    "knownApiVersions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-04-15-preview",
    ],
    "fieldVersions": [
      [
        "properties.schedule.executionParameters.retryPolicy.onFailureAction",
        "2026-01-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RetryPolicyInput = z.object({
  "retryCount": z.number().int().describe("Retry count for user request")
    .nullish(),
  "retryWindowInMinutes": z.number().int().describe(
    "Retry window in minutes for user request",
  ).nullish(),
  "onFailureAction": z.string().describe(
    "Action to take on failure Known values: Unknown, Start, Deallocate, Hibernate, Create, Delete.",
  ).nullish(),
});

const ExecutionParametersInput = z.object({
  "optimizationPreference": z.string().describe(
    "Details that could optimize the user's request Known values: Cost, Availability, CostAvailabilityBalanced.",
  ).nullish(),
  "retryPolicy": RetryPolicyInput.describe("Retry policy the user can pass")
    .nullish(),
});

const ScheduledActionsScheduleInput = z.object({
  "scheduledTime": z.string().describe(
    "The time the scheduled action is supposed to run on",
  ),
  "timeZone": z.string().describe(
    "The timezone the scheduled time is specified on",
  ),
  "requestedWeekDays": z.array(z.string()).describe(
    "The week days the scheduled action is supposed to run on",
  ),
  "requestedMonths": z.array(z.string()).describe(
    "The months the scheduled action is supposed to run on",
  ),
  "requestedDaysOfTheMonth": z.array(z.number().int()).describe(
    "The days of the month the scheduled action is supposed to run on. If empty, it means it will run on every day of the month.",
  ),
  "executionParameters": ExecutionParametersInput.describe(
    "The execution parameters the scheduled action is supposed to follow",
  ).nullish(),
  "deadlineType": z.string().describe(
    "The type of deadline the scheduled action is supposed to follow for the schedule. If no value is passed, it will default to InitiateAt. Known values: Unknown, InitiateAt, CompleteBy.",
  ).nullish(),
});

const NotificationPropertiesInput = z.object({
  "destination": z.string().describe(
    "Where the notification should be sent. For email, it should follow email format.",
  ),
  "type": z.string().describe(
    "Type of notification to be sent. Known values: Email.",
  ),
  "language": z.string().describe(
    "The language the notification should be sent on. Known values: en-us.",
  ),
  "disabled": z.boolean().describe(
    "Tells if the notification is enabled or not.",
  ).nullish(),
});

const RetryPolicyCreate: z.ZodType = z.object({
  "retryCount": z.number().int().nullish(),
  "retryWindowInMinutes": z.number().int().nullish(),
  "onFailureAction": z.string().nullish(),
});

const ExecutionParametersCreate: z.ZodType = z.object({
  "optimizationPreference": z.string().nullish(),
  "retryPolicy": RetryPolicyCreate.nullish(),
});

const ScheduledActionsScheduleCreate: z.ZodType = z.object({
  "scheduledTime": z.string().nullish(),
  "timeZone": z.string().nullish(),
  "requestedWeekDays": z.array(z.string()).nullish(),
  "requestedMonths": z.array(z.string()).nullish(),
  "requestedDaysOfTheMonth": z.array(z.number().int()).nullish(),
  "executionParameters": ExecutionParametersCreate.nullish(),
  "deadlineType": z.string().nullish(),
});

const NotificationPropertiesCreate: z.ZodType = z.object({
  "destination": z.string().nullish(),
  "type": z.string().nullish(),
  "language": z.string().nullish(),
  "disabled": z.boolean().nullish(),
});

const ScheduledActionPropertiesCreate: z.ZodType = z.object({
  "resourceType": z.string().nullish(),
  "actionType": z.string().nullish(),
  "startTime": z.string().nullish(),
  "endTime": z.string().nullish(),
  "schedule": ScheduledActionsScheduleCreate.nullish(),
  "notificationSettings": z.array(NotificationPropertiesCreate).nullish(),
  "disabled": z.boolean().nullish(),
});

const RetryPolicyUpdate: z.ZodType = z.object({
  "retryCount": z.number().int().nullish(),
  "retryWindowInMinutes": z.number().int().nullish(),
  "onFailureAction": z.string().nullish(),
});

const ExecutionParametersUpdate: z.ZodType = z.object({
  "optimizationPreference": z.string().nullish(),
  "retryPolicy": RetryPolicyUpdate.nullish(),
});

const ScheduledActionsScheduleUpdate: z.ZodType = z.object({
  "scheduledTime": z.string().nullish(),
  "timeZone": z.string().nullish(),
  "requestedWeekDays": z.array(z.string()).nullish(),
  "requestedMonths": z.array(z.string()).nullish(),
  "requestedDaysOfTheMonth": z.array(z.number().int()).nullish(),
  "executionParameters": ExecutionParametersUpdate.nullish(),
  "deadlineType": z.string().nullish(),
});

const NotificationPropertiesUpdate: z.ZodType = z.object({
  "destination": z.string().nullish(),
  "type": z.string().nullish(),
  "language": z.string().nullish(),
  "disabled": z.boolean().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "resourceType": z.string().nullish(),
  "actionType": z.string().nullish(),
  "startTime": z.string().nullish(),
  "endTime": z.string().nullish(),
  "schedule": ScheduledActionsScheduleUpdate.nullish(),
  "notificationSettings": z.array(NotificationPropertiesUpdate).nullish(),
  "disabled": z.boolean().nullish(),
});

const ScheduledActionResourceInput = z.object({
  "resourceId": z.string().describe(
    'The ARM Id of the resource.\n"subscriptions/{subId}/resourceGroups/{rgName}/providers/Microsoft.Compute/virtualMachines/{vmName}"',
  ),
  "notificationSettings": z.array(NotificationPropertiesInput).describe(
    "The desired notification settings for the specified resource.",
  ).nullish(),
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

const RetryPolicy = z.looseObject({
  "retryCount": z.number().int().describe("Retry count for user request")
    .nullish(),
  "retryWindowInMinutes": z.number().int().describe(
    "Retry window in minutes for user request",
  ).nullish(),
  "onFailureAction": z.string().describe("Action to take on failure").nullish(),
});

const ExecutionParameters = z.looseObject({
  "optimizationPreference": z.string().describe(
    "Details that could optimize the user's request",
  ).nullish(),
  "retryPolicy": RetryPolicy.describe("Retry policy the user can pass")
    .nullish(),
});

const ScheduledActionsSchedule = z.looseObject({
  "scheduledTime": z.string().describe(
    "The time the scheduled action is supposed to run on",
  ).nullish(),
  "timeZone": z.string().describe(
    "The timezone the scheduled time is specified on",
  ).nullish(),
  "requestedWeekDays": z.array(z.string()).describe(
    "The week days the scheduled action is supposed to run on",
  ).nullish(),
  "requestedMonths": z.array(z.string()).describe(
    "The months the scheduled action is supposed to run on",
  ).nullish(),
  "requestedDaysOfTheMonth": z.array(z.number().int()).describe(
    "The days of the month the scheduled action is supposed to run on. If empty, it means it will run on every day of the month.",
  ).nullish(),
  "executionParameters": ExecutionParameters.describe(
    "The execution parameters the scheduled action is supposed to follow",
  ).nullish(),
  "deadlineType": z.string().describe(
    "The type of deadline the scheduled action is supposed to follow for the schedule. If no value is passed, it will default to InitiateAt.",
  ).nullish(),
});

const NotificationProperties = z.looseObject({
  "destination": z.string().describe(
    "Where the notification should be sent. For email, it should follow email format.",
  ).nullish(),
  "type": z.string().describe("Type of notification to be sent.").nullish(),
  "language": z.string().describe(
    "The language the notification should be sent on.",
  ).nullish(),
  "disabled": z.boolean().describe(
    "Tells if the notification is enabled or not.",
  ).nullish(),
});

const ScheduledActionProperties = z.looseObject({
  "resourceType": z.string().describe(
    "The type of resource the scheduled action is targeting",
  ).nullish(),
  "actionType": z.string().describe(
    "The action the scheduled action should perform in the resources",
  ).nullish(),
  "startTime": z.string().describe(
    "The time which the scheduled action is supposed to start running",
  ).nullish(),
  "endTime": z.string().describe(
    "The time when the scheduled action is supposed to stop scheduling",
  ).nullish(),
  "schedule": ScheduledActionsSchedule.describe(
    "The schedule the scheduled action is supposed to follow",
  ).nullish(),
  "notificationSettings": z.array(NotificationProperties).describe(
    "The notification settings for the scheduled action",
  ).nullish(),
  "disabled": z.boolean().describe(
    "Tell if the scheduled action is disabled or not",
  ).nullish(),
  "provisioningState": z.union([z.string(), z.literal("Deleting"), z.string()])
    .describe(
      "The status of the last provisioning operation performed on the resource.",
    ).nullish(),
});

const ScheduledAction = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ScheduledAction").nullish(),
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
  "properties": ScheduledActionProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ScheduledActionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
    "Name of the scheduled-action (path parameter scheduledActionName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "resourceType": z.string().describe(
      "The type of resource the scheduled action is targeting Known values: VirtualMachine, VirtualMachineScaleSet.",
    ).nullish(),
    "actionType": z.string().describe(
      "The action the scheduled action should perform in the resources Known values: Start, Deallocate, Hibernate.",
    ).nullish(),
    "startTime": z.string().describe(
      "The time which the scheduled action is supposed to start running",
    ).nullish(),
    "endTime": z.string().describe(
      "The time when the scheduled action is supposed to stop scheduling",
    ).nullish(),
    "schedule": ScheduledActionsScheduleInput.describe(
      "The schedule the scheduled action is supposed to follow",
    ).nullish(),
    "notificationSettings": z.array(NotificationPropertiesInput).describe(
      "The notification settings for the scheduled action",
    ).nullish(),
    "disabled": z.boolean().describe(
      "Tell if the scheduled action is disabled or not",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.ComputeSchedule/scheduledActions. Registered at `@swamp/azure/computeschedule/scheduled-action`. */
export const model = {
  type: "@swamp/azure/computeschedule/scheduled-action",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties",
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
        "Microsoft.ComputeSchedule/scheduledActions as last read from Azure",
      schema: ScheduledAction,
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
      description: "A scheduled-action found by list, named from its ARM ID",
      schema: ScheduledAction,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the scheduled-action, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ScheduledAction",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the scheduled-action is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a ScheduledAction",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a ScheduledAction",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List scheduled-action resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "listResources": {
      description: "List resources attached to Scheduled Actions",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listResources"],
          "listResources",
          args,
          false,
        ),
    },
    "attachResources": {
      description: "A synchronous resource action.",
      arguments: z.object({
        "resources": z.array(ScheduledActionResourceInput).describe(
          "List of resources to be attached/patched",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["attachResources"],
          "attachResources",
          args,
          true,
        ),
    },
    "detachResources": {
      description: "A synchronous resource action.",
      arguments: z.object({
        "resources": z.array(z.string()).describe(
          "List of resources to be detached",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["detachResources"],
          "detachResources",
          args,
          true,
        ),
    },
    "patchResources": {
      description: "A synchronous resource action.",
      arguments: z.object({
        "resources": z.array(ScheduledActionResourceInput).describe(
          "The list of resources we watch to patch",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["patchResources"],
          "patchResources",
          args,
          true,
        ),
    },
    "disable": {
      description: "A synchronous resource action.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["disable"], "disable", args, true),
    },
    "enable": {
      description: "A synchronous resource action.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["enable"], "enable", args, true),
    },
    "cancelNextOccurrence": {
      description: "A synchronous resource action.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "The resources the cancellation should act on. If no resource is passed in the list, Scheduled Action will cancel the occurrence for all resources.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cancelNextOccurrence"],
          "cancelNextOccurrence",
          args,
          true,
        ),
    },
    "triggerManualOccurrence": {
      description: "A synchronous resource action.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["triggerManualOccurrence"],
          "triggerManualOccurrence",
          args,
          true,
        ),
    },
  },
};
