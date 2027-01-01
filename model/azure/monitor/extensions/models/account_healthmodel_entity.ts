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

// Auto-generated extension model for @swamp/azure/monitor/account-healthmodel-entity
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Monitor/accounts/healthmodels/entities.
 *
 * An entity (aka node) of a health model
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/healthmodels/{healthModelName}/entities/{entityName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-03-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/healthmodels/{healthModelName}/entities/{entityName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-03-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/healthmodels/{healthModelName}/entities/{entityName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-05-03-preview",
    ],
  },
  "list:listByHealthModel": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/healthmodels/{healthModelName}/entities",
    "lro": false,
    "query": [
      {
        "arg": "timestamp",
        "wire": "timestamp",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-03-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Monitor",
    "resourceType": "accounts/healthmodels/entities",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/healthmodels/{healthModelName}/entities/{entityName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "azureMonitorWorkspaceName": "azureMonitorWorkspaceName",
      "healthModelName": "healthModelName",
      "entityName": "name",
    },
    "knownApiVersions": [
      "2025-05-03-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const EntityCoordinatesInput = z.object({
  "x": z.number().describe("X Coordinate"),
  "y": z.number().describe("Y Coordinate"),
});

const IconDefinitionInput = z.object({
  "iconName": z.string().describe(
    "Name of the built-in icon, or 'Custom' to use customData",
  ),
  "customData": z.string().describe(
    "Custom data. Base64-encoded SVG data. If set, this overrides the built-in icon.",
  ).nullish(),
});

const SignalAssignmentInput = z.object({
  "signalDefinitions": z.array(z.string()).describe(
    "Signal definitions referenced by their names. All definitions are combined with an AND operator.",
  ),
});

const AzureResourceSignalGroupInput = z.object({
  "signalAssignments": z.array(SignalAssignmentInput).describe(
    "Signal definitions which are assigned to this signal group. All assignments are combined with an OR operator.",
  ).nullish(),
  "authenticationSetting": z.string().describe(
    "Reference to the name of the authentication setting which is used for querying the data source",
  ),
  "azureResourceId": z.string().describe("Azure resource ID"),
});

const LogAnalyticsSignalGroupInput = z.object({
  "signalAssignments": z.array(SignalAssignmentInput).describe(
    "Signal definitions which are assigned to this signal group. All assignments are combined with an OR operator.",
  ).nullish(),
  "authenticationSetting": z.string().describe(
    "Reference to the name of the authentication setting which is used for querying the data source",
  ),
  "logAnalyticsWorkspaceResourceId": z.string().describe(
    "Log Analytics Workspace resource ID",
  ),
});

const AzureMonitorWorkspaceSignalGroupInput = z.object({
  "signalAssignments": z.array(SignalAssignmentInput).describe(
    "Signal definitions which are assigned to this signal group. All assignments are combined with an OR operator.",
  ).nullish(),
  "authenticationSetting": z.string().describe(
    "Reference to the name of the authentication setting which is used for querying the data source",
  ),
  "azureMonitorWorkspaceResourceId": z.string().describe(
    "Azure Monitor workspace resource ID",
  ),
});

const DependenciesSignalGroupInput = z.object({
  "aggregationType": z.string().describe(
    "Aggregation type for child dependencies. Known values: WorstOf, Thresholds.",
  ),
  "degradedThreshold": z.string().describe(
    "Degraded threshold for aggregating the propagated health state of child dependencies. Can be either an absolute number that is greater than 0, or a percentage between 1-100%. The entity will be considered degraded when the number of not healthy child dependents (unhealthy, degraded, unknown) is equal to or above the threshold value. Must only be set when AggregationType is 'Thresholds'.",
  ).nullish(),
  "unhealthyThreshold": z.string().describe(
    "Unhealthy threshold for aggregating the propagated health state of child dependencies. Can be either an absolute number that is greater than 0, or a percentage between 1-100%. The entity will be considered unhealthy when the number of not healthy child dependents (unhealthy, degraded, unknown) is equal to or above the threshold value. Must only be set when AggregationType is 'Thresholds'.",
  ).nullish(),
});

const SignalGroupInput = z.object({
  "azureResource": AzureResourceSignalGroupInput.describe(
    "Azure Resource Signal Group",
  ).nullish(),
  "azureLogAnalytics": LogAnalyticsSignalGroupInput.describe(
    "Log Analytics Signal Group",
  ).nullish(),
  "azureMonitorWorkspace": AzureMonitorWorkspaceSignalGroupInput.describe(
    "Azure Monitor Workspace Signal Group",
  ).nullish(),
  "dependencies": DependenciesSignalGroupInput.describe(
    "Settings for dependency signals to control how the health state of child entities influences the health state of the parent entity.",
  ).nullish(),
});

const AlertConfigurationInput = z.object({
  "severity": z.string().describe(
    "The severity of triggered alert. Known values: Sev0, Sev1, Sev2, Sev3, Sev4.",
  ),
  "description": z.string().describe("The alert rule description.").nullish(),
  "actionGroupIds": z.array(z.string()).describe(
    "Optional list of action group resource IDs to be notified when the alert is triggered.",
  ).nullish(),
});

const EntityAlertsInput = z.object({
  "unhealthy": AlertConfigurationInput.describe(
    "Alert to be triggered on state change to unhealthy",
  ).nullish(),
  "degraded": AlertConfigurationInput.describe(
    "Alert to be triggered on state change to degraded",
  ).nullish(),
});

const EntityPropertiesInput = z.object({
  "displayName": z.string().describe("Display name").nullish(),
  "kind": z.string().describe("Entity kind").nullish(),
  "canvasPosition": EntityCoordinatesInput.describe(
    "Positioning of the entity on the model canvas",
  ).nullish(),
  "icon": IconDefinitionInput.describe(
    "Visual icon definition. If not set, a default icon is used.",
  ).nullish(),
  "healthObjective": z.number().describe(
    "Health objective as a percentage of time the entity should be healthy.",
  ).nullish(),
  "impact": z.string().describe(
    "Impact of the entity in health state propagation Known values: Standard, Limited, Suppressed.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Optional set of labels (key-value pairs)",
  ).nullish(),
  "signals": SignalGroupInput.describe(
    "Signal groups which are assigned to this entity",
  ).nullish(),
  "alerts": EntityAlertsInput.describe("Alert configuration for this entity")
    .nullish(),
});

const EntityCoordinatesCreate: z.ZodType = z.object({
  "x": z.number().nullish(),
  "y": z.number().nullish(),
});

const IconDefinitionCreate: z.ZodType = z.object({
  "iconName": z.string().nullish(),
  "customData": z.string().nullish(),
});

const SignalAssignmentCreate: z.ZodType = z.object({
  "signalDefinitions": z.array(z.string()).nullish(),
});

const AzureResourceSignalGroupCreate: z.ZodType = z.object({
  "signalAssignments": z.array(SignalAssignmentCreate).nullish(),
  "authenticationSetting": z.string().nullish(),
  "azureResourceId": z.string().nullish(),
});

const LogAnalyticsSignalGroupCreate: z.ZodType = z.object({
  "signalAssignments": z.array(SignalAssignmentCreate).nullish(),
  "authenticationSetting": z.string().nullish(),
  "logAnalyticsWorkspaceResourceId": z.string().nullish(),
});

const AzureMonitorWorkspaceSignalGroupCreate: z.ZodType = z.object({
  "signalAssignments": z.array(SignalAssignmentCreate).nullish(),
  "authenticationSetting": z.string().nullish(),
  "azureMonitorWorkspaceResourceId": z.string().nullish(),
});

const DependenciesSignalGroupCreate: z.ZodType = z.object({
  "aggregationType": z.string().nullish(),
  "degradedThreshold": z.string().nullish(),
  "unhealthyThreshold": z.string().nullish(),
});

const SignalGroupCreate: z.ZodType = z.object({
  "azureResource": AzureResourceSignalGroupCreate.nullish(),
  "azureLogAnalytics": LogAnalyticsSignalGroupCreate.nullish(),
  "azureMonitorWorkspace": AzureMonitorWorkspaceSignalGroupCreate.nullish(),
  "dependencies": DependenciesSignalGroupCreate.nullish(),
});

const AlertConfigurationCreate: z.ZodType = z.object({
  "severity": z.string().nullish(),
  "description": z.string().nullish(),
  "actionGroupIds": z.array(z.string()).nullish(),
});

const EntityAlertsCreate: z.ZodType = z.object({
  "unhealthy": AlertConfigurationCreate.nullish(),
  "degraded": AlertConfigurationCreate.nullish(),
});

const EntityPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "kind": z.string().nullish(),
  "canvasPosition": EntityCoordinatesCreate.nullish(),
  "icon": IconDefinitionCreate.nullish(),
  "healthObjective": z.number().nullish(),
  "impact": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "signals": SignalGroupCreate.nullish(),
  "alerts": EntityAlertsCreate.nullish(),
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

const EntityCoordinates = z.looseObject({
  "x": z.number().describe("X Coordinate").nullish(),
  "y": z.number().describe("Y Coordinate").nullish(),
});

const IconDefinition = z.looseObject({
  "iconName": z.string().describe(
    "Name of the built-in icon, or 'Custom' to use customData",
  ).nullish(),
  "customData": z.string().describe(
    "Custom data. Base64-encoded SVG data. If set, this overrides the built-in icon.",
  ).nullish(),
});

const SignalAssignment = z.looseObject({
  "signalDefinitions": z.array(z.string()).describe(
    "Signal definitions referenced by their names. All definitions are combined with an AND operator.",
  ).nullish(),
});

const AzureResourceSignalGroup = z.looseObject({
  "signalAssignments": z.array(SignalAssignment).describe(
    "Signal definitions which are assigned to this signal group. All assignments are combined with an OR operator.",
  ).nullish(),
  "authenticationSetting": z.string().describe(
    "Reference to the name of the authentication setting which is used for querying the data source",
  ).nullish(),
  "azureResourceId": z.string().describe("Azure resource ID").nullish(),
});

const LogAnalyticsSignalGroup = z.looseObject({
  "signalAssignments": z.array(SignalAssignment).describe(
    "Signal definitions which are assigned to this signal group. All assignments are combined with an OR operator.",
  ).nullish(),
  "authenticationSetting": z.string().describe(
    "Reference to the name of the authentication setting which is used for querying the data source",
  ).nullish(),
  "logAnalyticsWorkspaceResourceId": z.string().describe(
    "Log Analytics Workspace resource ID",
  ).nullish(),
});

const AzureMonitorWorkspaceSignalGroup = z.looseObject({
  "signalAssignments": z.array(SignalAssignment).describe(
    "Signal definitions which are assigned to this signal group. All assignments are combined with an OR operator.",
  ).nullish(),
  "authenticationSetting": z.string().describe(
    "Reference to the name of the authentication setting which is used for querying the data source",
  ).nullish(),
  "azureMonitorWorkspaceResourceId": z.string().describe(
    "Azure Monitor workspace resource ID",
  ).nullish(),
});

const DependenciesSignalGroup = z.looseObject({
  "aggregationType": z.string().describe(
    "Aggregation type for child dependencies.",
  ).nullish(),
  "degradedThreshold": z.string().describe(
    "Degraded threshold for aggregating the propagated health state of child dependencies. Can be either an absolute number that is greater than 0, or a percentage between 1-100%. The entity will be considered degraded when the number of not healthy child dependents (unhealthy, degraded, unknown) is equal to or above the threshold value. Must only be set when AggregationType is 'Thresholds'.",
  ).nullish(),
  "unhealthyThreshold": z.string().describe(
    "Unhealthy threshold for aggregating the propagated health state of child dependencies. Can be either an absolute number that is greater than 0, or a percentage between 1-100%. The entity will be considered unhealthy when the number of not healthy child dependents (unhealthy, degraded, unknown) is equal to or above the threshold value. Must only be set when AggregationType is 'Thresholds'.",
  ).nullish(),
});

const SignalGroup = z.looseObject({
  "azureResource": AzureResourceSignalGroup.describe(
    "Azure Resource Signal Group",
  ).nullish(),
  "azureLogAnalytics": LogAnalyticsSignalGroup.describe(
    "Log Analytics Signal Group",
  ).nullish(),
  "azureMonitorWorkspace": AzureMonitorWorkspaceSignalGroup.describe(
    "Azure Monitor Workspace Signal Group",
  ).nullish(),
  "dependencies": DependenciesSignalGroup.describe(
    "Settings for dependency signals to control how the health state of child entities influences the health state of the parent entity.",
  ).nullish(),
});

const AlertConfiguration = z.looseObject({
  "severity": z.string().describe("The severity of triggered alert.").nullish(),
  "description": z.string().describe("The alert rule description.").nullish(),
  "actionGroupIds": z.array(z.string()).describe(
    "Optional list of action group resource IDs to be notified when the alert is triggered.",
  ).nullish(),
});

const EntityAlerts = z.looseObject({
  "unhealthy": AlertConfiguration.describe(
    "Alert to be triggered on state change to unhealthy",
  ).nullish(),
  "degraded": AlertConfiguration.describe(
    "Alert to be triggered on state change to degraded",
  ).nullish(),
});

const EntityProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Creating"),
    z.literal("Deleting"),
  ]).describe("The status of the last operation.").nullish(),
  "displayName": z.string().describe("Display name").nullish(),
  "kind": z.string().describe("Entity kind").nullish(),
  "canvasPosition": EntityCoordinates.describe(
    "Positioning of the entity on the model canvas",
  ).nullish(),
  "icon": IconDefinition.describe(
    "Visual icon definition. If not set, a default icon is used.",
  ).nullish(),
  "healthObjective": z.number().describe(
    "Health objective as a percentage of time the entity should be healthy.",
  ).nullish(),
  "impact": z.string().describe(
    "Impact of the entity in health state propagation",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Optional set of labels (key-value pairs)",
  ).nullish(),
  "signals": SignalGroup.describe(
    "Signal groups which are assigned to this entity",
  ).nullish(),
  "discoveredBy": z.string().describe(
    "Discovered by which discovery rule. If set, the entity cannot be deleted manually.",
  ).nullish(),
  "deletionDate": z.string().describe("Date when the entity was (soft-)deleted")
    .nullish(),
  "healthState": z.string().describe("Health state of this entity").nullish(),
  "alerts": EntityAlerts.describe("Alert configuration for this entity")
    .nullish(),
});

const Entity = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the entity. Must be unique within a health model.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EntityProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EntityPropertiesCreate.nullish(),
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
  "azureMonitorWorkspaceName": z.string().describe(
    "Path parameter azureMonitorWorkspaceName.",
  ).optional(),
  "healthModelName": z.string().describe("Path parameter healthModelName.")
    .optional(),
  "name": z.string().describe(
    "Name of the account-healthmodel-entity (path parameter entityName).",
  ).optional(),
  "properties": EntityPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Monitor/accounts/healthmodels/entities. Registered at `@swamp/azure/monitor/account-healthmodel-entity`. */
export const model = {
  type: "@swamp/azure/monitor/account-healthmodel-entity",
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
        "Microsoft.Monitor/accounts/healthmodels/entities as last read from Azure",
      schema: Entity,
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
        "A account-healthmodel-entity found by list, named from its ARM ID",
      schema: Entity,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-healthmodel-entity, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Entity",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-healthmodel-entity is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a Entity",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-healthmodel-entity resources; each is stored as an item named from its ARM ID. Operations: listByHealthModel.",
      arguments: z.object({
        listOperation: z.enum(["listByHealthModel"]).default(
          "listByHealthModel",
        )
          .describe("Which list operation to call"),
        "timestamp": z.string().describe(
          "Timestamp to use for the operation. When specified, the version of the resource at this point in time is retrieved. If not specified, the latest version is used.",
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
  },
};
