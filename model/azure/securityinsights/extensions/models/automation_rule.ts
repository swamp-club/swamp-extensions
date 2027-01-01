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

// Auto-generated extension model for @swamp/azure/securityinsights/automation-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SecurityInsights/automationRules.
 *
 * Concrete proxy resource types can be created by aliasing this type using a specific property type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/automationRules/{automationRuleId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/automationRules/{automationRuleId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/automationRules/{automationRuleId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/automationRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "automationRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/automationRules/{automationRuleId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "automationRuleId": "name",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties",
        "2021-10-01",
        null,
      ],
      [
        "properties.displayName",
        "2021-10-01",
        null,
      ],
      [
        "properties.order",
        "2021-10-01",
        null,
      ],
      [
        "properties.triggeringLogic",
        "2021-10-01",
        null,
      ],
      [
        "properties.triggeringLogic.isEnabled",
        "2021-10-01",
        null,
      ],
      [
        "properties.triggeringLogic.expirationTimeUtc",
        "2021-10-01",
        null,
      ],
      [
        "properties.triggeringLogic.triggersOn",
        "2021-10-01",
        null,
      ],
      [
        "properties.triggeringLogic.triggersWhen",
        "2021-10-01",
        null,
      ],
      [
        "properties.triggeringLogic.conditions",
        "2021-10-01",
        null,
      ],
      [
        "properties.triggeringLogic.conditions[].conditionType",
        "2021-10-01",
        null,
      ],
      [
        "properties.actions",
        "2021-10-01",
        null,
      ],
      [
        "properties.actions[].order",
        "2021-10-01",
        null,
      ],
      [
        "properties.actions[].actionType",
        "2021-10-01",
        null,
      ],
      [
        "etag",
        "2021-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AutomationRuleConditionInput: z.ZodType = z.looseObject({
  "conditionType": z.string().describe(
    "Known values: Property, PropertyArray, PropertyChanged, PropertyArrayChanged, Boolean.",
  ),
});

const AutomationRuleTriggeringLogicInput: z.ZodType = z.object({
  "isEnabled": z.boolean().describe(
    "Determines whether the automation rule is enabled or disabled.",
  ),
  "expirationTimeUtc": z.string().describe(
    "Determines when the automation rule should automatically expire and be disabled.",
  ).nullish(),
  "triggersOn": z.string().describe("Known values: Incidents, Alerts."),
  "triggersWhen": z.string().describe("Known values: Created, Updated."),
  "conditions": z.array(AutomationRuleConditionInput).describe(
    "The conditions to evaluate to determine if the automation rule should be triggered on a given object.",
  ).nullish(),
});

const AutomationRuleActionInput: z.ZodType = z.looseObject({
  "order": z.number().int(),
  "actionType": z.string().describe(
    "The type of the automation rule action. Known values: ModifyProperties, RunPlaybook, AddIncidentTask.",
  ),
});

const AutomationRulePropertiesInput: z.ZodType = z.object({
  "displayName": z.string().describe(
    "The display name of the automation rule.",
  ),
  "order": z.number().int().describe(
    "The order of execution of the automation rule.",
  ),
  "triggeringLogic": AutomationRuleTriggeringLogicInput.describe(
    "Describes automation rule triggering logic.",
  ),
  "actions": z.array(AutomationRuleActionInput).describe(
    "The actions to execute when the automation rule is triggered.",
  ),
});

const AutomationRuleBooleanConditionCreate: z.ZodType = z.object({
  "operator": z.string().nullish(),
  "innerConditions": z.array(z.lazy(() => AutomationRuleConditionCreate))
    .nullish(),
});

const BooleanConditionPropertiesCreate: z.ZodType = z.object({
  "conditionType": z.literal("Boolean"),
  "conditionProperties": AutomationRuleBooleanConditionCreate.nullish(),
});

const AutomationRulePropertyArrayChangedValuesConditionCreate: z.ZodType = z
  .object({
    "arrayType": z.string().nullish(),
    "changeType": z.string().nullish(),
  });

const PropertyArrayChangedConditionPropertiesCreate: z.ZodType = z.object({
  "conditionType": z.literal("PropertyArrayChanged"),
  "conditionProperties": AutomationRulePropertyArrayChangedValuesConditionCreate
    .nullish(),
});

const AutomationRulePropertyArrayValuesConditionCreate: z.ZodType = z.object({
  "arrayType": z.string().nullish(),
  "arrayConditionType": z.string().nullish(),
  "itemConditions": z.array(z.lazy(() => AutomationRuleConditionCreate))
    .nullish(),
});

const PropertyArrayConditionPropertiesCreate: z.ZodType = z.object({
  "conditionType": z.literal("PropertyArray"),
  "conditionProperties": AutomationRulePropertyArrayValuesConditionCreate
    .nullish(),
});

const AutomationRulePropertyValuesChangedConditionCreate: z.ZodType = z.object({
  "propertyName": z.string().nullish(),
  "changeType": z.string().nullish(),
  "operator": z.string().nullish(),
  "propertyValues": z.array(z.string()).nullish(),
});

const PropertyChangedConditionPropertiesCreate: z.ZodType = z.object({
  "conditionType": z.literal("PropertyChanged"),
  "conditionProperties": AutomationRulePropertyValuesChangedConditionCreate
    .nullish(),
});

const AutomationRulePropertyValuesConditionCreate: z.ZodType = z.object({
  "propertyName": z.string().nullish(),
  "operator": z.string().nullish(),
  "propertyValues": z.array(z.string()).nullish(),
});

const PropertyConditionPropertiesCreate: z.ZodType = z.object({
  "conditionType": z.literal("Property"),
  "conditionProperties": AutomationRulePropertyValuesConditionCreate.nullish(),
});

const AutomationRuleConditionCreate: z.ZodType = z.union([
  BooleanConditionPropertiesCreate,
  PropertyArrayChangedConditionPropertiesCreate,
  PropertyArrayConditionPropertiesCreate,
  PropertyChangedConditionPropertiesCreate,
  PropertyConditionPropertiesCreate,
  z.object({
    "conditionType": z.string().nullish(),
  }),
]);

const AutomationRuleTriggeringLogicCreate: z.ZodType = z.object({
  "isEnabled": z.boolean().nullish(),
  "expirationTimeUtc": z.string().nullish(),
  "triggersOn": z.string().nullish(),
  "triggersWhen": z.string().nullish(),
  "conditions": z.array(AutomationRuleConditionCreate).nullish(),
});

const AddIncidentTaskActionPropertiesCreate: z.ZodType = z.object({
  "title": z.string().nullish(),
  "description": z.string().nullish(),
});

const AutomationRuleAddIncidentTaskActionCreate: z.ZodType = z.object({
  "order": z.number().int().nullish(),
  "actionType": z.literal("AddIncidentTask"),
  "actionConfiguration": AddIncidentTaskActionPropertiesCreate.nullish(),
});

const IncidentOwnerInfoCreate: z.ZodType = z.object({
  "email": z.string().nullish(),
  "assignedTo": z.string().nullish(),
  "objectId": z.string().nullish(),
  "userPrincipalName": z.string().nullish(),
  "ownerType": z.string().nullish(),
});

const IncidentLabelCreate: z.ZodType = z.object({
  "labelName": z.string().nullish(),
});

const IncidentPropertiesActionCreate: z.ZodType = z.object({
  "severity": z.string().nullish(),
  "status": z.string().nullish(),
  "classification": z.string().nullish(),
  "classificationReason": z.string().nullish(),
  "classificationComment": z.string().nullish(),
  "owner": IncidentOwnerInfoCreate.nullish(),
  "labels": z.array(IncidentLabelCreate).nullish(),
});

const AutomationRuleModifyPropertiesActionCreate: z.ZodType = z.object({
  "order": z.number().int().nullish(),
  "actionType": z.literal("ModifyProperties"),
  "actionConfiguration": IncidentPropertiesActionCreate.nullish(),
});

const PlaybookActionPropertiesCreate: z.ZodType = z.object({
  "logicAppResourceId": z.string().nullish(),
  "tenantId": z.string().nullish(),
});

const AutomationRuleRunPlaybookActionCreate: z.ZodType = z.object({
  "order": z.number().int().nullish(),
  "actionType": z.literal("RunPlaybook"),
  "actionConfiguration": PlaybookActionPropertiesCreate.nullish(),
});

const AutomationRuleActionCreate: z.ZodType = z.union([
  AutomationRuleAddIncidentTaskActionCreate,
  AutomationRuleModifyPropertiesActionCreate,
  AutomationRuleRunPlaybookActionCreate,
  z.object({
    "order": z.number().int().nullish(),
    "actionType": z.string().nullish(),
  }),
]);

const AutomationRulePropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "order": z.number().int().nullish(),
  "triggeringLogic": AutomationRuleTriggeringLogicCreate.nullish(),
  "actions": z.array(AutomationRuleActionCreate).nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const AutomationRuleCondition: z.ZodType = z.looseObject({
  "conditionType": z.string().nullish(),
});

const AutomationRuleTriggeringLogic: z.ZodType = z.looseObject({
  "isEnabled": z.boolean().describe(
    "Determines whether the automation rule is enabled or disabled.",
  ).nullish(),
  "expirationTimeUtc": z.string().describe(
    "Determines when the automation rule should automatically expire and be disabled.",
  ).nullish(),
  "triggersOn": z.string().nullish(),
  "triggersWhen": z.string().nullish(),
  "conditions": z.array(AutomationRuleCondition).describe(
    "The conditions to evaluate to determine if the automation rule should be triggered on a given object.",
  ).nullish(),
});

const AutomationRuleAction: z.ZodType = z.looseObject({
  "order": z.number().int().nullish(),
  "actionType": z.string().describe("The type of the automation rule action.")
    .nullish(),
});

const ClientInfo: z.ZodType = z.looseObject({
  "email": z.string().describe("The email of the client.").nullish(),
  "name": z.string().describe("The name of the client.").nullish(),
  "objectId": z.string().describe("The object id of the client.").nullish(),
  "userPrincipalName": z.string().describe(
    "The user principal name of the client.",
  ).nullish(),
});

const AutomationRuleProperties: z.ZodType = z.looseObject({
  "displayName": z.string().describe("The display name of the automation rule.")
    .nullish(),
  "order": z.number().int().describe(
    "The order of execution of the automation rule.",
  ).nullish(),
  "triggeringLogic": AutomationRuleTriggeringLogic.describe(
    "Describes automation rule triggering logic.",
  ).nullish(),
  "actions": z.array(AutomationRuleAction).describe(
    "The actions to execute when the automation rule is triggered.",
  ).nullish(),
  "lastModifiedTimeUtc": z.string().describe(
    "The last time the automation rule was updated.",
  ).nullish(),
  "createdTimeUtc": z.string().describe(
    "The time the automation rule was created.",
  ).nullish(),
  "lastModifiedBy": ClientInfo.describe(
    "Information on the client (user or application) that made some action",
  ).nullish(),
  "createdBy": ClientInfo.describe(
    "Information on the client (user or application) that made some action",
  ).nullish(),
});

const AutomationRule: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Automation rule ID").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AutomationRuleProperties.describe("Automation rule properties")
    .nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AutomationRulePropertiesCreate.nullish(),
  "etag": z.string().nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the automation-rule (path parameter automationRuleId).",
  ).optional(),
  "properties": AutomationRulePropertiesInput.describe(
    "Automation rule properties",
  ).nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
});

/** Swamp extension model for Microsoft.SecurityInsights/automationRules. Registered at `@swamp/azure/securityinsights/automation-rule`. */
export const model = {
  type: "@swamp/azure/securityinsights/automation-rule",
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
        "Microsoft.SecurityInsights/automationRules as last read from Azure",
      schema: AutomationRule,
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
      description: "A automation-rule found by list, named from its ARM ID",
      schema: AutomationRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the automation-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the automation rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the automation-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete the automation rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List automation-rule resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
