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

// Auto-generated extension model for @swamp/azure/alertsmanagement/tenant-activity-log-alert
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AlertsManagement/tenantActivityLogAlerts.
 *
 * A Tenant Activity Log Alert rule resource.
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
      "/providers/Microsoft.Management/managementGroups/{managementGroupName}/providers/Microsoft.AlertsManagement/tenantActivityLogAlerts/{alertRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupName}/providers/Microsoft.AlertsManagement/tenantActivityLogAlerts/{alertRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-04-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupName}/providers/Microsoft.AlertsManagement/tenantActivityLogAlerts/{alertRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupName}/providers/Microsoft.AlertsManagement/tenantActivityLogAlerts/{alertRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-04-01-preview",
    ],
  },
  "list:listByManagementGroup": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupName}/providers/Microsoft.AlertsManagement/tenantActivityLogAlerts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AlertsManagement",
    "resourceType": "tenantActivityLogAlerts",
    "instancePath":
      "/providers/Microsoft.Management/managementGroups/{managementGroupName}/providers/Microsoft.AlertsManagement/tenantActivityLogAlerts/{alertRuleName}",
    "pathParams": {
      "managementGroupName": "managementGroupName",
      "alertRuleName": "name",
    },
    "knownApiVersions": [
      "2023-04-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AlertRuleLeafConditionInput = z.object({
  "field": z.string().describe(
    "The name of the Activity Log event's field that this condition will examine.\nThe possible values for this field are (case-insensitive): 'resourceId', 'category', 'caller', 'level', 'operationName', 'resourceGroup', 'resourceProvider', 'status', 'subStatus', 'resourceType', or anything beginning with 'properties'.",
  ).nullish(),
  "equals": z.string().describe(
    "The value of the event's field will be compared to this value (case-insensitive) to determine if the condition is met.",
  ).nullish(),
  "containsAny": z.array(z.string()).describe(
    "The value of the event's field will be compared to the values in this array (case-insensitive) to determine if the condition is met.",
  ).nullish(),
});

const AlertRuleAnyOfOrLeafConditionInput = z.object({
  "field": z.string().describe(
    "The name of the Activity Log event's field that this condition will examine.\nThe possible values for this field are (case-insensitive): 'resourceId', 'category', 'caller', 'level', 'operationName', 'resourceGroup', 'resourceProvider', 'status', 'subStatus', 'resourceType', or anything beginning with 'properties'.",
  ).nullish(),
  "equals": z.string().describe(
    "The value of the event's field will be compared to this value (case-insensitive) to determine if the condition is met.",
  ).nullish(),
  "containsAny": z.array(z.string()).describe(
    "The value of the event's field will be compared to the values in this array (case-insensitive) to determine if the condition is met.",
  ).nullish(),
  "anyOf": z.array(AlertRuleLeafConditionInput).describe(
    "An Activity Log Alert rule condition that is met when at least one of its member leaf conditions are met.",
  ).nullish(),
});

const AlertRuleAllOfConditionInput = z.object({
  "allOf": z.array(AlertRuleAnyOfOrLeafConditionInput).describe(
    "The list of Activity Log Alert rule conditions.",
  ),
});

const ActionGroupInput = z.object({
  "actionGroupId": z.string().describe(
    "The resource ID of the Action Group. This cannot be null or empty.",
  ),
  "webhookProperties": z.record(z.string(), z.string().nullable()).describe(
    "the dictionary of custom properties to include with the post operation. These data are appended to the webhook payload.",
  ).nullish(),
  "actionProperties": z.record(z.string(), z.string().nullable()).describe(
    "Predefined list of properties and configuration items for the action group.",
  ).nullish(),
});

const ActionListInput = z.object({
  "actionGroups": z.array(ActionGroupInput).describe(
    "The list of the Action Groups.",
  ).nullish(),
});

const AlertRuleLeafConditionCreate: z.ZodType = z.object({
  "field": z.string().nullish(),
  "equals": z.string().nullish(),
  "containsAny": z.array(z.string()).nullish(),
});

const AlertRuleAnyOfOrLeafConditionCreate: z.ZodType = z.object({
  "field": z.string().nullish(),
  "equals": z.string().nullish(),
  "containsAny": z.array(z.string()).nullish(),
  "anyOf": z.array(AlertRuleLeafConditionCreate).nullish(),
});

const AlertRuleAllOfConditionCreate: z.ZodType = z.object({
  "allOf": z.array(AlertRuleAnyOfOrLeafConditionCreate).nullish(),
});

const ActionGroupCreate: z.ZodType = z.object({
  "actionGroupId": z.string().nullish(),
  "webhookProperties": z.record(z.string(), z.string().nullable()).nullish(),
  "actionProperties": z.record(z.string(), z.string().nullable()).nullish(),
});

const ActionListCreate: z.ZodType = z.object({
  "actionGroups": z.array(ActionGroupCreate).nullish(),
});

const AlertRulePropertiesCreate: z.ZodType = z.object({
  "tenantScope": z.string().nullish(),
  "scopes": z.array(z.string()).nullish(),
  "condition": AlertRuleAllOfConditionCreate.nullish(),
  "actions": ActionListCreate.nullish(),
  "enabled": z.boolean().nullish(),
  "description": z.string().nullish(),
});

const TenantAlertRulePatchPropertiesUpdate: z.ZodType = z.object({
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

const AlertRuleLeafCondition = z.looseObject({
  "field": z.string().describe(
    "The name of the Activity Log event's field that this condition will examine.\nThe possible values for this field are (case-insensitive): 'resourceId', 'category', 'caller', 'level', 'operationName', 'resourceGroup', 'resourceProvider', 'status', 'subStatus', 'resourceType', or anything beginning with 'properties'.",
  ).nullish(),
  "equals": z.string().describe(
    "The value of the event's field will be compared to this value (case-insensitive) to determine if the condition is met.",
  ).nullish(),
  "containsAny": z.array(z.string()).describe(
    "The value of the event's field will be compared to the values in this array (case-insensitive) to determine if the condition is met.",
  ).nullish(),
});

const AlertRuleAnyOfOrLeafCondition = z.looseObject({
  "field": z.string().describe(
    "The name of the Activity Log event's field that this condition will examine.\nThe possible values for this field are (case-insensitive): 'resourceId', 'category', 'caller', 'level', 'operationName', 'resourceGroup', 'resourceProvider', 'status', 'subStatus', 'resourceType', or anything beginning with 'properties'.",
  ).nullish(),
  "equals": z.string().describe(
    "The value of the event's field will be compared to this value (case-insensitive) to determine if the condition is met.",
  ).nullish(),
  "containsAny": z.array(z.string()).describe(
    "The value of the event's field will be compared to the values in this array (case-insensitive) to determine if the condition is met.",
  ).nullish(),
  "anyOf": z.array(AlertRuleLeafCondition).describe(
    "An Activity Log Alert rule condition that is met when at least one of its member leaf conditions are met.",
  ).nullish(),
});

const AlertRuleAllOfCondition = z.looseObject({
  "allOf": z.array(AlertRuleAnyOfOrLeafCondition).describe(
    "The list of Activity Log Alert rule conditions.",
  ).nullish(),
});

const ActionGroup = z.looseObject({
  "actionGroupId": z.string().describe(
    "The resource ID of the Action Group. This cannot be null or empty.",
  ).nullish(),
  "webhookProperties": z.record(z.string(), z.string().nullable()).describe(
    "the dictionary of custom properties to include with the post operation. These data are appended to the webhook payload.",
  ).nullish(),
  "actionProperties": z.record(z.string(), z.string().nullable()).describe(
    "Predefined list of properties and configuration items for the action group.",
  ).nullish(),
});

const ActionList = z.looseObject({
  "actionGroups": z.array(ActionGroup).describe(
    "The list of the Action Groups.",
  ).nullish(),
});

const AlertRuleProperties = z.looseObject({
  "tenantScope": z.string().describe(
    "The tenant GUID. Must be provided for tenant-level and management group events rules.",
  ).nullish(),
  "scopes": z.array(z.string()).describe(
    "A list of resource IDs that will be used as prefixes. The alert will only apply to Activity Log events with resource IDs that fall under one of these prefixes. This list must include at least one item.",
  ).nullish(),
  "condition": AlertRuleAllOfCondition.describe(
    "The condition that will cause this alert to activate.",
  ).nullish(),
  "actions": ActionList.describe(
    "The actions that will activate when the condition is met.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Indicates whether this Activity Log Alert rule is enabled. If an Activity Log Alert rule is not enabled, then none of its actions will be activated.",
  ).nullish(),
  "description": z.string().describe(
    "A description of this Activity Log Alert rule.",
  ).nullish(),
});

const TenantActivityLogAlertResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Tenant Activity Log Alert rule.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AlertRuleProperties.describe(
    "The Activity Log Alert rule properties of the resource.",
  ).nullish(),
  "location": z.string().describe(
    "The location of the resource. Since Azure Activity Log Alerts is a global service, the location of the rules should always be 'global'.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AlertRulePropertiesCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": TenantAlertRulePatchPropertiesUpdate.nullish(),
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
  "managementGroupName": z.string().describe(
    "Path parameter managementGroupName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the tenant-activity-log-alert (path parameter alertRuleName).",
  ).optional(),
  "properties": z.object({
    "tenantScope": z.string().describe(
      "The tenant GUID. Must be provided for tenant-level and management group events rules.",
    ).nullish(),
    "scopes": z.array(z.string()).describe(
      "A list of resource IDs that will be used as prefixes. The alert will only apply to Activity Log events with resource IDs that fall under one of these prefixes. This list must include at least one item.",
    ).nullish(),
    "condition": AlertRuleAllOfConditionInput.describe(
      "The condition that will cause this alert to activate.",
    ).nullish(),
    "actions": ActionListInput.describe(
      "The actions that will activate when the condition is met.",
    ).nullish(),
    "enabled": z.boolean().describe(
      "Indicates whether this Activity Log Alert rule is enabled. If an Activity Log Alert rule is not enabled, then none of its actions will be activated.",
    ).nullish(),
    "description": z.string().describe(
      "A description of this Activity Log Alert rule.",
    ).nullish(),
  }).describe("The Activity Log Alert rule properties of the resource.")
    .nullish(),
  "location": z.string().describe(
    "The location of the resource. Since Azure Activity Log Alerts is a global service, the location of the rules should always be 'global'. Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AlertsManagement/tenantActivityLogAlerts. Registered at `@swamp/azure/alertsmanagement/tenant-activity-log-alert`. */
export const model = {
  type: "@swamp/azure/alertsmanagement/tenant-activity-log-alert",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: managementGroupName, name, properties, location, tags",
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
        "Microsoft.AlertsManagement/tenantActivityLogAlerts as last read from Azure",
      schema: TenantActivityLogAlertResource,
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
        "A tenant-activity-log-alert found by list, named from its ARM ID",
      schema: TenantActivityLogAlertResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the tenant-activity-log-alert, or converge it to the definition (PUT is idempotent).",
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
      description: "Get Tenant Activity Log Alert rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the tenant-activity-log-alert is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates 'tags' and 'enabled' fields in an existing Tenant Alert rule. This method is used to update the Alert rule tags, and to enable or disable the Alert rule. To update other fields use CreateOrUpdate operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Tenant Activity Log Alert rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List tenant-activity-log-alert resources; each is stored as an item named from its ARM ID. Operations: listByManagementGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByManagementGroup"]).default(
          "listByManagementGroup",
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
