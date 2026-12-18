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

// Auto-generated extension model for @swamp/azure/compute/scheduled-action
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/scheduledActions.
 *
 * A recurring bulk action that operates on specified compute resources.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/scheduledActions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "attachResources": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}/attachResources",
    "lro": true,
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
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "detachResources": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}/detachResources",
    "lro": true,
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
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "patchResources": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}/patchResources",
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
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "disable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}/disable",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "enable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}/enable",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "cancelNextOccurrence": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}/cancelNextOccurrence",
    "lro": true,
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
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "triggerManualOccurrence": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}/triggerManualOccurrence",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "scheduledActions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "scheduledActionName": "name",
    },
    "knownApiVersions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
    "fieldVersions": [
      [
        "properties.schedule.executionParameters.optimizationPreference",
        null,
        "2026-09-06-preview",
      ],
    ],
  },
  read: OPS.get,
};

const ScheduledActionsRetryPolicyInput = z.object({
  "retryCount": z.number().int().describe(
    "The maximum number of retry attempts.",
  ).nullish(),
  "retryWindowInMinutes": z.number().int().describe(
    "The time window, in minutes, during which retries can occur.",
  ).nullish(),
  "onFailureAction": z.string().describe(
    "The resource operation to retry after a failure. Known values: Unknown, Start, Deallocate, Hibernate, Create, Delete.",
  ).nullish(),
});

const ScheduledActionsExecutionParametersInput = z.object({
  "optimizationPreference": z.string().describe(
    "The preferred optimization goal. Known values: Cost, Availability, CostAvailabilityBalanced.",
  ).nullish(),
  "retryPolicy": ScheduledActionsRetryPolicyInput.describe(
    "The retry settings for failed resource operations.",
  ).nullish(),
});

const ScheduledActionsScheduleInput = z.object({
  "scheduledTime": z.string().describe(
    "The local time of day when the recurring bulk action runs.",
  ),
  "timeZone": z.string().describe(
    "The time zone used to interpret the scheduled time.",
  ),
  "requestedWeekDays": z.array(z.string()).describe(
    "The days of the week when the action runs. An empty array means every day of the week.",
  ).nullish(),
  "requestedMonths": z.array(z.string()).describe(
    "The months when the action runs. An empty array means every month.",
  ).nullish(),
  "requestedDaysOfTheMonth": z.array(z.number().int()).describe(
    "The calendar days when the action runs. An empty array means every day of the month.",
  ).nullish(),
  "executionParameters": ScheduledActionsExecutionParametersInput.describe(
    "Settings that control operation execution and retries.",
  ).nullish(),
  "deadlineType": z.string().describe(
    "How the scheduled time is interpreted. The default is `InitiateAt`. Known values: Unknown, InitiateAt, CompleteBy.",
  ).nullish(),
});

const NotificationPropertiesInput = z.object({
  "destination": z.string().describe(
    "The notification destination. For email notifications, specify a valid email address.",
  ),
  "type": z.string().describe(
    "The notification delivery method. Known values: Email.",
  ),
  "language": z.string().describe(
    "The language used for the notification. Known values: en-us.",
  ),
  "disabled": z.boolean().describe(
    "If true, notifications to this destination are disabled.",
  ).nullish(),
});

const ScheduledActionPropertiesInput = z.object({
  "resourceType": z.string().describe(
    "The type of compute resource targeted by the action. Known values: VirtualMachine, VirtualMachineScaleSet.",
  ),
  "actionType": z.string().describe(
    "The operation performed on the targeted resources. Known values: Start, Deallocate, Hibernate.",
  ),
  "startTime": z.string().describe(
    "The date and time, including UTC offset, when the schedule becomes active.",
  ),
  "endTime": z.string().describe(
    "The date and time, including UTC offset, after which no new occurrences are scheduled.",
  ).nullish(),
  "schedule": ScheduledActionsScheduleInput.describe("The recurring schedule."),
  "notificationSettings": z.array(NotificationPropertiesInput).describe(
    "Notification settings that apply to the recurring bulk action.",
  ),
  "disabled": z.boolean().describe(
    "Indicates whether new occurrences are disabled.",
  ).nullish(),
});

const ScheduledActionsRetryPolicyCreate: z.ZodType = z.object({
  "retryCount": z.number().int().nullish(),
  "retryWindowInMinutes": z.number().int().nullish(),
  "onFailureAction": z.string().nullish(),
});

const ScheduledActionsExecutionParametersCreate: z.ZodType = z.object({
  "optimizationPreference": z.string().nullish(),
  "retryPolicy": ScheduledActionsRetryPolicyCreate.nullish(),
});

const ScheduledActionsScheduleCreate: z.ZodType = z.object({
  "scheduledTime": z.string().nullish(),
  "timeZone": z.string().nullish(),
  "requestedWeekDays": z.array(z.string()).nullish(),
  "requestedMonths": z.array(z.string()).nullish(),
  "requestedDaysOfTheMonth": z.array(z.number().int()).nullish(),
  "executionParameters": ScheduledActionsExecutionParametersCreate.nullish(),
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

const ScheduledActionsRetryPolicyUpdate: z.ZodType = z.object({
  "retryCount": z.number().int().nullish(),
  "retryWindowInMinutes": z.number().int().nullish(),
  "onFailureAction": z.string().nullish(),
});

const ScheduledActionsExecutionParametersUpdate: z.ZodType = z.object({
  "optimizationPreference": z.string().nullish(),
  "retryPolicy": ScheduledActionsRetryPolicyUpdate.nullish(),
});

const ScheduledActionsScheduleUpdateUpdate: z.ZodType = z.object({
  "scheduledTime": z.string().nullish(),
  "timeZone": z.string().nullish(),
  "requestedWeekDays": z.array(z.string()).nullish(),
  "requestedMonths": z.array(z.string()).nullish(),
  "requestedDaysOfTheMonth": z.array(z.number().int()).nullish(),
  "executionParameters": ScheduledActionsExecutionParametersUpdate.nullish(),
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
  "schedule": ScheduledActionsScheduleUpdateUpdate.nullish(),
  "notificationSettings": z.array(NotificationPropertiesUpdate).nullish(),
  "disabled": z.boolean().nullish(),
});

const ScheduledActionResourceInputInput = z.object({
  "resourceId": z.string().describe(
    "The Azure resource ID of the targeted virtual machine.",
  ),
  "notificationSettings": z.array(NotificationPropertiesInput).describe(
    "Notification settings that apply only to this resource.",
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

const ScheduledActionsRetryPolicy = z.looseObject({
  "retryCount": z.number().int().describe(
    "The maximum number of retry attempts.",
  ).nullish(),
  "retryWindowInMinutes": z.number().int().describe(
    "The time window, in minutes, during which retries can occur.",
  ).nullish(),
  "onFailureAction": z.string().describe(
    "The resource operation to retry after a failure.",
  ).nullish(),
});

const ScheduledActionsExecutionParameters = z.looseObject({
  "optimizationPreference": z.string().describe(
    "The preferred optimization goal.",
  ).nullish(),
  "retryPolicy": ScheduledActionsRetryPolicy.describe(
    "The retry settings for failed resource operations.",
  ).nullish(),
});

const ScheduledActionsSchedule = z.looseObject({
  "scheduledTime": z.string().describe(
    "The local time of day when the recurring bulk action runs.",
  ).nullish(),
  "timeZone": z.string().describe(
    "The time zone used to interpret the scheduled time.",
  ).nullish(),
  "requestedWeekDays": z.array(z.string()).describe(
    "The days of the week when the action runs. An empty array means every day of the week.",
  ).nullish(),
  "requestedMonths": z.array(z.string()).describe(
    "The months when the action runs. An empty array means every month.",
  ).nullish(),
  "requestedDaysOfTheMonth": z.array(z.number().int()).describe(
    "The calendar days when the action runs. An empty array means every day of the month.",
  ).nullish(),
  "executionParameters": ScheduledActionsExecutionParameters.describe(
    "Settings that control operation execution and retries.",
  ).nullish(),
  "deadlineType": z.string().describe(
    "How the scheduled time is interpreted. The default is `InitiateAt`.",
  ).nullish(),
});

const NotificationProperties = z.looseObject({
  "destination": z.string().describe(
    "The notification destination. For email notifications, specify a valid email address.",
  ).nullish(),
  "type": z.string().describe("The notification delivery method.").nullish(),
  "language": z.string().describe("The language used for the notification.")
    .nullish(),
  "disabled": z.boolean().describe(
    "If true, notifications to this destination are disabled.",
  ).nullish(),
});

const ScheduledActionProperties = z.looseObject({
  "resourceType": z.string().describe(
    "The type of compute resource targeted by the action.",
  ).nullish(),
  "actionType": z.string().describe(
    "The operation performed on the targeted resources.",
  ).nullish(),
  "startTime": z.string().describe(
    "The date and time, including UTC offset, when the schedule becomes active.",
  ).nullish(),
  "endTime": z.string().describe(
    "The date and time, including UTC offset, after which no new occurrences are scheduled.",
  ).nullish(),
  "schedule": ScheduledActionsSchedule.describe("The recurring schedule.")
    .nullish(),
  "notificationSettings": z.array(NotificationProperties).describe(
    "Notification settings that apply to the recurring bulk action.",
  ).nullish(),
  "disabled": z.boolean().describe(
    "Indicates whether new occurrences are disabled.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Deleting"),
    z.literal("Updating"),
    z.string(),
  ]).describe("Read-only. The provisioning state of the recurring bulk action.")
    .nullish(),
});

const ScheduledAction = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the recurring bulk action. It must be 3 to 24 characters and can contain only letters, numbers, and hyphens.",
  ).nullish(),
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
      "The type of compute resource targeted by the action. Known values: VirtualMachine, VirtualMachineScaleSet.",
    ).nullish(),
    "actionType": z.string().describe(
      "The operation performed on the targeted resources. Known values: Start, Deallocate, Hibernate.",
    ).nullish(),
    "startTime": z.string().describe(
      "The date and time, including UTC offset, when the schedule becomes active.",
    ).nullish(),
    "endTime": z.string().describe(
      "The date and time, including UTC offset, after which no new occurrences are scheduled.",
    ).nullish(),
    "schedule": z.object({
      "scheduledTime": z.string().describe(
        "The local time of day when the recurring bulk action runs.",
      ).nullish(),
      "timeZone": z.string().describe(
        "The time zone used to interpret the scheduled time.",
      ).nullish(),
      "requestedWeekDays": z.array(z.string()).describe(
        "The days of the week when the action runs. An empty array means every day of the week.",
      ).nullish(),
      "requestedMonths": z.array(z.string()).describe(
        "The months when the action runs. An empty array means every month.",
      ).nullish(),
      "requestedDaysOfTheMonth": z.array(z.number().int()).describe(
        "The calendar days when the action runs. An empty array means every day of the month.",
      ).nullish(),
      "executionParameters": ScheduledActionsExecutionParametersInput.describe(
        "Settings that control operation execution and retries.",
      ).nullish(),
      "deadlineType": z.string().describe(
        "How the scheduled time is interpreted. The default is `InitiateAt`. Known values: Unknown, InitiateAt, CompleteBy.",
      ).nullish(),
    }).describe("The recurring schedule.").nullish(),
    "notificationSettings": z.array(NotificationPropertiesInput).describe(
      "Notification settings that apply to the recurring bulk action.",
    ).nullish(),
    "disabled": z.boolean().describe(
      "Indicates whether new occurrences are disabled.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.Compute/scheduledActions. Registered at `@swamp/azure/compute/scheduled-action`. */
export const model = {
  type: "@swamp/azure/compute/scheduled-action",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Compute/scheduledActions as last read from Azure",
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
      description: "Gets the specified recurring bulk action.",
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
      description: "Updates the specified recurring bulk action.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified recurring bulk action.",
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
    "attachResources": {
      description: "Adds resources to the specified recurring bulk action.",
      arguments: z.object({
        "resources": z.array(ScheduledActionResourceInputInput).describe(
          "The list of resources to attach to the recurring bulk action.",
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
      description:
        "Removes resources from the specified recurring bulk action.",
      arguments: z.object({
        "resources": z.array(z.string()).describe(
          "The Azure resource IDs of the resources to remove.",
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
      description:
        "Updates resource-specific settings for the specified recurring bulk action.",
      arguments: z.object({
        "resources": z.array(ScheduledActionResourceInputInput).describe(
          "The resources and notification settings to update.",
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
      description:
        "Disables the specified recurring bulk action so future occurrences do not run.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["disable"], "disable", args, true),
    },
    "enable": {
      description:
        "Enables the specified recurring bulk action so new occurrences run.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["enable"], "enable", args, true),
    },
    "cancelNextOccurrence": {
      description:
        "Cancels the next occurrence of the specified recurring bulk action.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "The resources for which operations should be canceled. An empty array cancels all operations for all resources for the occurrence.",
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
      description: "Runs the specified recurring bulk action immediately.",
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
