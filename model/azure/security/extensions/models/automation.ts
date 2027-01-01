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

// Auto-generated extension model for @swamp/azure/security/automation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/automations.
 *
 * The security automation resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations/{automationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2019-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations/{automationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2019-01-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations/{automationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations/{automationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-12-01-preview",
      "2019-01-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2019-01-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/automations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2019-01-01-preview",
    ],
  },
  "validate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations/{automationName}/validate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
      {
        "arg": "tagsArg",
        "wire": "tags",
      },
      {
        "arg": "locationArg",
        "wire": "location",
      },
      {
        "arg": "kindArg",
        "wire": "kind",
      },
      {
        "arg": "etagArg",
        "wire": "etag",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2019-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "automations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations/{automationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "automationName": "name",
    },
    "knownApiVersions": [
      "2023-12-01-preview",
      "2019-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-12-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AutomationScopeInput = z.object({
  "description": z.string().describe("The resources scope description.")
    .nullish(),
  "scopePath": z.string().describe(
    "The resources scope path. Can be the subscription on which the automation is defined on or a resource group under that subscription (fully qualified Azure resource IDs).",
  ).nullish(),
});

const AutomationTriggeringRuleInput = z.object({
  "propertyJPath": z.string().describe(
    "The JPath of the entity model property that should be checked.",
  ).nullish(),
  "propertyType": z.string().describe(
    "The data type of the compared operands (string, integer, floating point number or a boolean [true/false]] Known values: String, Integer, Number, Boolean.",
  ).nullish(),
  "expectedValue": z.string().describe("The expected value.").nullish(),
  "operator": z.string().describe(
    "A valid comparer operator to use. A case-insensitive comparison will be applied for String PropertyType. Known values: Equals, GreaterThan, GreaterThanOrEqualTo, LesserThan, LesserThanOrEqualTo, NotEquals, Contains, StartsWith, EndsWith.",
  ).nullish(),
});

const AutomationRuleSetInput = z.object({
  "rules": z.array(AutomationTriggeringRuleInput).nullish(),
});

const AutomationSourceInput = z.object({
  "eventSource": z.string().describe(
    "A valid event source type. Known values: Assessments, AssessmentsSnapshot, SubAssessments, SubAssessmentsSnapshot, Alerts, SecureScores, SecureScoresSnapshot, SecureScoreControls, SecureScoreControlsSnapshot, RegulatoryComplianceAssessment, RegulatoryComplianceAssessmentSnapshot, AttackPaths, AttackPathsSnapshot.",
  ).nullish(),
  "ruleSets": z.array(AutomationRuleSetInput).describe(
    "A set of rules which evaluate upon event interception. A logical disjunction is applied between defined rule sets (logical 'or').",
  ).nullish(),
});

const AutomationActionInput = z.looseObject({
  "actionType": z.string().describe(
    "The type of the action that will be triggered by the Automation Known values: LogicApp, EventHub, Workspace, Internal.",
  ),
});

const AutomationPropertiesInput = z.object({
  "description": z.string().describe("The security automation description.")
    .nullish(),
  "isEnabled": z.boolean().describe(
    "Indicates whether the security automation is enabled.",
  ).nullish(),
  "scopes": z.array(AutomationScopeInput).describe(
    "A collection of scopes on which the security automations logic is applied. Supported scopes are the subscription itself or a resource group under that subscription. The automation will only apply on defined scopes.",
  ).nullish(),
  "sources": z.array(AutomationSourceInput).describe(
    "A collection of the source event types which evaluate the security automation set of rules.",
  ).nullish(),
  "actions": z.array(AutomationActionInput).describe(
    "A collection of the actions which are triggered if all the configured rules evaluations, within at least one rule set, are true.",
  ).nullish(),
});

const AutomationScopeCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "scopePath": z.string().nullish(),
});

const AutomationTriggeringRuleCreate: z.ZodType = z.object({
  "propertyJPath": z.string().nullish(),
  "propertyType": z.string().nullish(),
  "expectedValue": z.string().nullish(),
  "operator": z.string().nullish(),
});

const AutomationRuleSetCreate: z.ZodType = z.object({
  "rules": z.array(AutomationTriggeringRuleCreate).nullish(),
});

const AutomationSourceCreate: z.ZodType = z.object({
  "eventSource": z.string().nullish(),
  "ruleSets": z.array(AutomationRuleSetCreate).nullish(),
});

const AutomationActionLogicAppCreate: z.ZodType = z.object({
  "actionType": z.literal("LogicApp"),
  "logicAppResourceId": z.string().nullish(),
  "uri": z.string().nullish(),
});

const AutomationActionEventHubCreate: z.ZodType = z.object({
  "actionType": z.literal("EventHub"),
  "eventHubResourceId": z.string().nullish(),
  "connectionString": z.string().nullish(),
  "isTrustedServiceEnabled": z.boolean().nullish(),
});

const AutomationActionWorkspaceCreate: z.ZodType = z.object({
  "actionType": z.literal("Workspace"),
  "workspaceResourceId": z.string().nullish(),
});

const AutomationActionCreate: z.ZodType = z.union([
  AutomationActionLogicAppCreate,
  AutomationActionEventHubCreate,
  AutomationActionWorkspaceCreate,
  z.object({
    "actionType": z.string().nullish(),
  }),
]);

const AutomationPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
  "scopes": z.array(AutomationScopeCreate).nullish(),
  "sources": z.array(AutomationSourceCreate).nullish(),
  "actions": z.array(AutomationActionCreate).nullish(),
});

const AutomationScopeUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "scopePath": z.string().nullish(),
});

const AutomationTriggeringRuleUpdate: z.ZodType = z.object({
  "propertyJPath": z.string().nullish(),
  "propertyType": z.string().nullish(),
  "expectedValue": z.string().nullish(),
  "operator": z.string().nullish(),
});

const AutomationRuleSetUpdate: z.ZodType = z.object({
  "rules": z.array(AutomationTriggeringRuleUpdate).nullish(),
});

const AutomationSourceUpdate: z.ZodType = z.object({
  "eventSource": z.string().nullish(),
  "ruleSets": z.array(AutomationRuleSetUpdate).nullish(),
});

const AutomationActionLogicAppUpdate: z.ZodType = z.object({
  "actionType": z.literal("LogicApp"),
  "logicAppResourceId": z.string().nullish(),
  "uri": z.string().nullish(),
});

const AutomationActionEventHubUpdate: z.ZodType = z.object({
  "actionType": z.literal("EventHub"),
  "eventHubResourceId": z.string().nullish(),
  "connectionString": z.string().nullish(),
  "isTrustedServiceEnabled": z.boolean().nullish(),
});

const AutomationActionWorkspaceUpdate: z.ZodType = z.object({
  "actionType": z.literal("Workspace"),
  "workspaceResourceId": z.string().nullish(),
});

const AutomationActionUpdate: z.ZodType = z.union([
  AutomationActionLogicAppUpdate,
  AutomationActionEventHubUpdate,
  AutomationActionWorkspaceUpdate,
  z.object({
    "actionType": z.string().nullish(),
  }),
]);

const AutomationPropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
  "scopes": z.array(AutomationScopeUpdate).nullish(),
  "sources": z.array(AutomationSourceUpdate).nullish(),
  "actions": z.array(AutomationActionUpdate).nullish(),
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

const AutomationScope = z.looseObject({
  "description": z.string().describe("The resources scope description.")
    .nullish(),
  "scopePath": z.string().describe(
    "The resources scope path. Can be the subscription on which the automation is defined on or a resource group under that subscription (fully qualified Azure resource IDs).",
  ).nullish(),
});

const AutomationTriggeringRule = z.looseObject({
  "propertyJPath": z.string().describe(
    "The JPath of the entity model property that should be checked.",
  ).nullish(),
  "propertyType": z.string().describe(
    "The data type of the compared operands (string, integer, floating point number or a boolean [true/false]]",
  ).nullish(),
  "expectedValue": z.string().describe("The expected value.").nullish(),
  "operator": z.string().describe(
    "A valid comparer operator to use. A case-insensitive comparison will be applied for String PropertyType.",
  ).nullish(),
});

const AutomationRuleSet = z.looseObject({
  "rules": z.array(AutomationTriggeringRule).nullish(),
});

const AutomationSource = z.looseObject({
  "eventSource": z.string().describe("A valid event source type.").nullish(),
  "ruleSets": z.array(AutomationRuleSet).describe(
    "A set of rules which evaluate upon event interception. A logical disjunction is applied between defined rule sets (logical 'or').",
  ).nullish(),
});

const AutomationAction = z.looseObject({
  "actionType": z.string().describe(
    "The type of the action that will be triggered by the Automation",
  ).nullish(),
});

const AutomationProperties = z.looseObject({
  "description": z.string().describe("The security automation description.")
    .nullish(),
  "isEnabled": z.boolean().describe(
    "Indicates whether the security automation is enabled.",
  ).nullish(),
  "scopes": z.array(AutomationScope).describe(
    "A collection of scopes on which the security automations logic is applied. Supported scopes are the subscription itself or a resource group under that subscription. The automation will only apply on defined scopes.",
  ).nullish(),
  "sources": z.array(AutomationSource).describe(
    "A collection of the source event types which evaluate the security automation set of rules.",
  ).nullish(),
  "actions": z.array(AutomationAction).describe(
    "A collection of the actions which are triggered if all the configured rules evaluations, within at least one rule set, are true.",
  ).nullish(),
});

const Automation = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The security automation name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AutomationProperties.describe("Security automation data")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "kind": z.string().describe("Kind of the resource").nullish(),
  "etag": z.string().describe(
    "Entity tag is used for comparing two or more entities from the same requested resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AutomationPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "kind": z.string().nullish(),
  "etag": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AutomationPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
    "Name of the automation (path parameter automationName).",
  ).optional(),
  "properties": AutomationPropertiesInput.describe("Security automation data")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "kind": z.string().describe("Kind of the resource").nullish(),
  "etag": z.string().describe(
    "Entity tag is used for comparing two or more entities from the same requested resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Security/automations. Registered at `@swamp/azure/security/automation`. */
export const model = {
  type: "@swamp/azure/security/automation",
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
      description: "Microsoft.Security/automations as last read from Azure",
      schema: Automation,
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
      description: "A automation found by list, named from its ARM ID",
      schema: Automation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the automation, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Retrieves information about the model of a security automation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the automation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a security automation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a security automation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List automation resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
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
    "validate": {
      description:
        "Validates the security automation model before create or update. Any validation errors are returned to the client.",
      arguments: z.object({
        "nameArg": z.string().describe("The security automation name.")
          .nullish(),
        "propertiesArg": AutomationPropertiesInput.describe(
          "Security automation data",
        ).nullish(),
        "tagsArg": z.record(z.string(), z.string().nullable()).describe(
          "Resource tags.",
        ).nullish(),
        "locationArg": z.string().describe(
          "The geo-location where the resource lives",
        ).nullish(),
        "kindArg": z.string().describe("Kind of the resource").nullish(),
        "etagArg": z.string().describe(
          "Entity tag is used for comparing two or more entities from the same requested resource.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["validate"], "validate", args, true),
    },
  },
};
