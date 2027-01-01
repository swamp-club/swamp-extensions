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

// Auto-generated extension model for @swamp/azure/alertsmanagement/action-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AlertsManagement/actionRules.
 *
 * Alert processing rule object containing target scopes, conditions and scheduling logic.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AlertsManagement/actionRules/{alertProcessingRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-08-preview",
      "2021-08-08",
      "2019-05-05-preview",
      "2018-11-02-privatepreview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AlertsManagement/actionRules/{alertProcessingRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-08-preview",
      "2021-08-08",
      "2019-05-05-preview",
      "2018-11-02-privatepreview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AlertsManagement/actionRules/{alertProcessingRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-08-preview",
      "2021-08-08",
      "2019-05-05-preview",
      "2018-11-02-privatepreview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AlertsManagement/actionRules/{alertProcessingRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-08-08-preview",
      "2021-08-08",
      "2019-05-05-preview",
      "2018-11-02-privatepreview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AlertsManagement/actionRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-08-preview",
      "2021-08-08",
      "2019-05-05-preview",
      "2018-11-02-privatepreview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AlertsManagement/actionRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-08-preview",
      "2021-08-08",
      "2019-05-05-preview",
      "2018-11-02-privatepreview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AlertsManagement",
    "resourceType": "actionRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AlertsManagement/actionRules/{alertProcessingRuleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "alertProcessingRuleName": "name",
    },
    "knownApiVersions": [
      "2021-08-08-preview",
      "2021-08-08",
      "2019-05-05-preview",
      "2018-11-02-privatepreview",
    ],
    "fieldVersions": [
      [
        "name",
        "2021-08-08",
        null,
      ],
      [
        "tags",
        "2021-08-08",
        null,
      ],
      [
        "location",
        "2021-08-08",
        null,
      ],
      [
        "properties",
        "2021-08-08",
        null,
      ],
      [
        "properties.scopes",
        "2021-08-08",
        null,
      ],
      [
        "properties.conditions",
        "2021-08-08",
        null,
      ],
      [
        "properties.conditions[].field",
        "2021-08-08",
        null,
      ],
      [
        "properties.conditions[].operator",
        "2021-08-08",
        null,
      ],
      [
        "properties.conditions[].values",
        "2021-08-08",
        null,
      ],
      [
        "properties.schedule",
        "2021-08-08",
        null,
      ],
      [
        "properties.schedule.effectiveFrom",
        "2021-08-08",
        null,
      ],
      [
        "properties.schedule.effectiveUntil",
        "2021-08-08",
        null,
      ],
      [
        "properties.schedule.timeZone",
        "2021-08-08",
        null,
      ],
      [
        "properties.schedule.recurrences",
        "2021-08-08",
        null,
      ],
      [
        "properties.schedule.recurrences[].recurrenceType",
        "2021-08-08",
        null,
      ],
      [
        "properties.schedule.recurrences[].startTime",
        "2021-08-08",
        null,
      ],
      [
        "properties.schedule.recurrences[].endTime",
        "2021-08-08",
        null,
      ],
      [
        "properties.actions",
        "2021-08-08",
        null,
      ],
      [
        "properties.actions[].actionType",
        "2021-08-08",
        null,
      ],
      [
        "properties.description",
        "2021-08-08",
        null,
      ],
      [
        "properties.enabled",
        "2021-08-08",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ConditionInput = z.object({
  "field": z.string().describe(
    "Field for a given condition. Known values: Severity, MonitorService, MonitorCondition, SignalType, TargetResourceType, TargetResource, TargetResourceGroup, AlertRuleId, AlertRuleName, Description, AlertContext.",
  ).nullish(),
  "operator": z.string().describe(
    "Operator for a given condition. Known values: Equals, NotEquals, Contains, DoesNotContain.",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "List of values to match for a given condition.",
  ).nullish(),
});

const RecurrenceInput = z.looseObject({
  "recurrenceType": z.string().describe(
    "Specifies when the recurrence should be applied. Known values: Daily, Weekly, Monthly.",
  ),
  "startTime": z.string().describe("Start time for recurrence.").nullish(),
  "endTime": z.string().describe("End time for recurrence.").nullish(),
});

const ScheduleInput = z.object({
  "effectiveFrom": z.string().describe(
    "Scheduling effective from time. Date-Time in ISO-8601 format without timezone suffix.",
  ).nullish(),
  "effectiveUntil": z.string().describe(
    "Scheduling effective until time. Date-Time in ISO-8601 format without timezone suffix.",
  ).nullish(),
  "timeZone": z.string().describe("Scheduling time zone.").nullish(),
  "recurrences": z.array(RecurrenceInput).describe("List of recurrences.")
    .nullish(),
});

const ActionInput = z.looseObject({
  "actionType": z.string().describe(
    "Action that should be applied. Known values: AddActionGroups, RemoveAllActionGroups.",
  ),
});

const ConditionCreate: z.ZodType = z.object({
  "field": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const DailyRecurrenceCreate: z.ZodType = z.object({
  "recurrenceType": z.literal("Daily"),
  "startTime": z.string().nullish(),
  "endTime": z.string().nullish(),
});

const WeeklyRecurrenceCreate: z.ZodType = z.object({
  "recurrenceType": z.literal("Weekly"),
  "startTime": z.string().nullish(),
  "endTime": z.string().nullish(),
  "daysOfWeek": z.array(z.string()).nullish(),
});

const MonthlyRecurrenceCreate: z.ZodType = z.object({
  "recurrenceType": z.literal("Monthly"),
  "startTime": z.string().nullish(),
  "endTime": z.string().nullish(),
  "daysOfMonth": z.array(z.number().int()).nullish(),
});

const RecurrenceCreate: z.ZodType = z.union([
  DailyRecurrenceCreate,
  WeeklyRecurrenceCreate,
  MonthlyRecurrenceCreate,
  z.object({
    "recurrenceType": z.string().nullish(),
    "startTime": z.string().nullish(),
    "endTime": z.string().nullish(),
  }),
]);

const ScheduleCreate: z.ZodType = z.object({
  "effectiveFrom": z.string().nullish(),
  "effectiveUntil": z.string().nullish(),
  "timeZone": z.string().nullish(),
  "recurrences": z.array(RecurrenceCreate).nullish(),
});

const AddActionGroupsCreate: z.ZodType = z.object({
  "actionType": z.literal("AddActionGroups"),
  "actionGroupIds": z.array(z.string()).nullish(),
});

const RemoveAllActionGroupsCreate: z.ZodType = z.object({
  "actionType": z.literal("RemoveAllActionGroups"),
});

const ActionCreate: z.ZodType = z.union([
  AddActionGroupsCreate,
  RemoveAllActionGroupsCreate,
  z.object({
    "actionType": z.string().nullish(),
  }),
]);

const AlertProcessingRulePropertiesCreate: z.ZodType = z.object({
  "scopes": z.array(z.string()).nullish(),
  "conditions": z.array(ConditionCreate).nullish(),
  "schedule": ScheduleCreate.nullish(),
  "actions": z.array(ActionCreate).nullish(),
  "description": z.string().nullish(),
  "enabled": z.boolean().nullish(),
});

const PatchPropertiesUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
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

const Condition = z.looseObject({
  "field": z.string().describe("Field for a given condition.").nullish(),
  "operator": z.string().describe("Operator for a given condition.").nullish(),
  "values": z.array(z.string()).describe(
    "List of values to match for a given condition.",
  ).nullish(),
});

const Recurrence = z.looseObject({
  "recurrenceType": z.string().describe(
    "Specifies when the recurrence should be applied.",
  ).nullish(),
  "startTime": z.string().describe("Start time for recurrence.").nullish(),
  "endTime": z.string().describe("End time for recurrence.").nullish(),
});

const Schedule = z.looseObject({
  "effectiveFrom": z.string().describe(
    "Scheduling effective from time. Date-Time in ISO-8601 format without timezone suffix.",
  ).nullish(),
  "effectiveUntil": z.string().describe(
    "Scheduling effective until time. Date-Time in ISO-8601 format without timezone suffix.",
  ).nullish(),
  "timeZone": z.string().describe("Scheduling time zone.").nullish(),
  "recurrences": z.array(Recurrence).describe("List of recurrences.").nullish(),
});

const Action = z.looseObject({
  "actionType": z.string().describe("Action that should be applied.").nullish(),
});

const AlertProcessingRuleProperties = z.looseObject({
  "scopes": z.array(z.string()).describe(
    "Scopes on which alert processing rule will apply.",
  ).nullish(),
  "conditions": z.array(Condition).describe(
    "Conditions on which alerts will be filtered.",
  ).nullish(),
  "schedule": Schedule.describe("Scheduling for alert processing rule.")
    .nullish(),
  "actions": z.array(Action).describe("Actions to be applied.").nullish(),
  "description": z.string().describe(
    "Actions to be applied.Description of alert processing rule.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Indicates if the given alert processing rule is enabled or disabled.",
  ).nullish(),
});

const AlertProcessingRule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the alert processing rule that needs to be fetched.",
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
  "properties": AlertProcessingRuleProperties.describe(
    "Alert processing rule properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AlertProcessingRulePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": PatchPropertiesUpdate.nullish(),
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
    "Name of the action-rule (path parameter alertProcessingRuleName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "scopes": z.array(z.string()).describe(
      "Scopes on which alert processing rule will apply.",
    ).nullish(),
    "conditions": z.array(ConditionInput).describe(
      "Conditions on which alerts will be filtered.",
    ).nullish(),
    "schedule": ScheduleInput.describe("Scheduling for alert processing rule.")
      .nullish(),
    "actions": z.array(ActionInput).describe("Actions to be applied.")
      .nullish(),
    "description": z.string().describe(
      "Actions to be applied.Description of alert processing rule.",
    ).nullish(),
    "enabled": z.boolean().describe(
      "Indicates if the given alert processing rule is enabled or disabled.",
    ).nullish(),
  }).describe("Alert processing rule properties.").nullish(),
});

/** Swamp extension model for Microsoft.AlertsManagement/actionRules. Registered at `@swamp/azure/alertsmanagement/action-rule`. */
export const model = {
  type: "@swamp/azure/alertsmanagement/action-rule",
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
        "Microsoft.AlertsManagement/actionRules as last read from Azure",
      schema: AlertProcessingRule,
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
      description: "A action-rule found by list, named from its ARM ID",
      schema: AlertProcessingRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the action-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Get an alert processing rule by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the action-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Enable, disable, or update tags for an alert processing rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an alert processing rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List action-rule resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
