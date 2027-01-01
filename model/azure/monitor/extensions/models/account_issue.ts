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

// Auto-generated extension model for @swamp/azure/monitor/account-issue
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Monitor/accounts/issues.
 *
 * The Issue resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/issues/{issueName}",
    "lro": false,
    "query": [
      {
        "arg": "related",
        "wire": "related",
      },
      {
        "arg": "startInvestigation",
        "wire": "startInvestigation",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
      "2025-05-03-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/issues/{issueName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
      "2025-05-03-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/issues/{issueName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
      "2025-05-03-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/issues/{issueName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
      "2025-05-03-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/issues",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
      "2025-05-03-preview",
    ],
  },
  "startInvestigation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/issues/{issueName}/startInvestigation",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "impactTime",
        "wire": "impactTime",
      },
      {
        "arg": "investigationScopes",
        "wire": "investigationScopes",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-03-preview",
    ],
  },
  "addInvestigationResult": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/issues/{issueName}/addInvestigationResult",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "origin",
        "wire": "origin",
      },
      {
        "arg": "createdAt",
        "wire": "createdAt",
      },
      {
        "arg": "lastModifiedAt",
        "wire": "lastModifiedAt",
      },
      {
        "arg": "execution",
        "wire": "execution",
      },
      {
        "arg": "runParameters",
        "wire": "runParameters",
      },
      {
        "arg": "result",
        "wire": "result",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
    ],
  },
  "fetchInvestigationResult": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/issues/{issueName}/fetchInvestigationResult",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "investigationId",
        "wire": "investigationId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
      "2025-05-03-preview",
    ],
  },
  "listAlerts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/issues/{issueName}/listAlerts",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "filter",
        "wire": "filter",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
      "2025-05-03-preview",
    ],
  },
  "addOrUpdateAlerts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/issues/{issueName}/addOrUpdateAlerts",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "value",
        "wire": "value",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
      "2025-05-03-preview",
    ],
  },
  "listResources": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/issues/{issueName}/listResources",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "filter",
        "wire": "filter",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
      "2025-05-03-preview",
    ],
  },
  "addOrUpdateResources": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/issues/{issueName}/addOrUpdateResources",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "value",
        "wire": "value",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
      "2025-05-03-preview",
    ],
  },
  "fetchBackgroundVisualization": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/issues/{issueName}/fetchBackgroundVisualization",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
    ],
  },
  "setBackgroundVisualization": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/issues/{issueName}/setBackgroundVisualization",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "visualization",
        "wire": "visualization",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Monitor",
    "resourceType": "accounts/issues",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/issues/{issueName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "azureMonitorWorkspaceName": "azureMonitorWorkspaceName",
      "issueName": "name",
    },
    "knownApiVersions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
      "2025-05-03-preview",
    ],
    "fieldVersions": [
      [
        "properties.background",
        "2025-10-03",
        null,
      ],
      [
        "properties.notifications",
        "2025-10-03",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BackgroundDetailsInput = z.object({
  "name": z.string().describe("The background details name"),
  "value": z.string().describe("The background details value"),
});

const BackgroundInput = z.object({
  "type": z.string().describe("The background type").nullish(),
  "text": z.string().describe("The background text").nullish(),
  "details": z.array(BackgroundDetailsInput).describe("The background details")
    .nullish(),
});

const IssueNotificationTypeInput = z.looseObject({
  "updateType": z.string().describe(
    "The type of update that triggers the notification Known values: IssueCreation, TimeBased, OnChange.",
  ),
});

const NotificationsInput = z.object({
  "updateTypes": z.array(IssueNotificationTypeInput).describe(
    "The types of updates that trigger notifications",
  ).nullish(),
  "actionGroupIds": z.array(z.string()).describe(
    "The action group IDs to notify",
  ).nullish(),
  "excludeDefaultActionGroups": z.boolean().describe(
    "Whether to exclude default action groups from notifications",
  ).nullish(),
});

const BackgroundDetailsCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const BackgroundCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "text": z.string().nullish(),
  "details": z.array(BackgroundDetailsCreate).nullish(),
});

const IssueCreationNotificationTypeCreate: z.ZodType = z.object({
  "updateType": z.literal("IssueCreation"),
});

const OnChangeNotificationTypeCreate: z.ZodType = z.object({
  "updateType": z.literal("OnChange"),
});

const TimeBasedUpdatesNotificationTypeCreate: z.ZodType = z.object({
  "updateType": z.literal("TimeBased"),
  "updateInterval": z.string().nullish(),
});

const IssueNotificationTypeCreate: z.ZodType = z.union([
  IssueCreationNotificationTypeCreate,
  OnChangeNotificationTypeCreate,
  TimeBasedUpdatesNotificationTypeCreate,
  z.object({
    "updateType": z.string().nullish(),
  }),
]);

const NotificationsCreate: z.ZodType = z.object({
  "updateTypes": z.array(IssueNotificationTypeCreate).nullish(),
  "actionGroupIds": z.array(z.string()).nullish(),
  "excludeDefaultActionGroups": z.boolean().nullish(),
});

const IssuePropertiesCreate: z.ZodType = z.object({
  "title": z.string().nullish(),
  "status": z.string().nullish(),
  "severity": z.string().nullish(),
  "impactTime": z.string().nullish(),
  "background": BackgroundCreate.nullish(),
  "notifications": NotificationsCreate.nullish(),
});

const BackgroundDetailsUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const BackgroundUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "text": z.string().nullish(),
  "details": z.array(BackgroundDetailsUpdate).nullish(),
});

const IssueCreationNotificationTypeUpdate: z.ZodType = z.object({
  "updateType": z.literal("IssueCreation"),
});

const OnChangeNotificationTypeUpdate: z.ZodType = z.object({
  "updateType": z.literal("OnChange"),
});

const TimeBasedUpdatesNotificationTypeUpdate: z.ZodType = z.object({
  "updateType": z.literal("TimeBased"),
  "updateInterval": z.string().nullish(),
});

const IssueNotificationTypeUpdate: z.ZodType = z.union([
  IssueCreationNotificationTypeUpdate,
  OnChangeNotificationTypeUpdate,
  TimeBasedUpdatesNotificationTypeUpdate,
  z.object({
    "updateType": z.string().nullish(),
  }),
]);

const NotificationsUpdate: z.ZodType = z.object({
  "updateTypes": z.array(IssueNotificationTypeUpdate).nullish(),
  "actionGroupIds": z.array(z.string()).nullish(),
  "excludeDefaultActionGroups": z.boolean().nullish(),
});

const IssuePropertiesUpdateUpdate: z.ZodType = z.object({
  "title": z.string().nullish(),
  "status": z.string().nullish(),
  "severity": z.string().nullish(),
  "impactTime": z.string().nullish(),
  "background": BackgroundUpdate.nullish(),
  "notifications": NotificationsUpdate.nullish(),
});

const OriginInput = z.object({
  "addedBy": z.string().describe(
    "The ID of the origin - for example, in case of 'Manual', the user ID/app ID, and in case of 'Automatic', the name of the automatic system",
  ),
  "addedByType": z.string().describe(
    "The source of the origin - Manual or Automatic Known values: Manual, Automatic.",
  ),
});

const InvestigationScopeInput = z.object({
  "id": z.string().describe(
    "The ID of the scope of the investigation - either an Azure alert ID or an Azure resource ID",
  ),
  "origin": OriginInput.describe("The origin of the scope"),
  "relevance": z.string().describe(
    "The relevance of the scope Known values: None, Relevant, Irrelevant.",
  ).nullish(),
});

const InvestigationExecutionInput = z.object({
  "runState": z.string().describe(
    "The state of the investigation execution Known values: None, InProgress, Succeeded, Failed, Canceled.",
  ),
  "completedAt": z.string().describe(
    "The time at which the investigation execution completed (in UTC)",
  ).nullish(),
});

const RunParametersInput = z.object({
  "impactTime": z.string().describe("The impact time to investigate (in UTC)"),
  "alerts": z.array(InvestigationScopeInput).describe(
    "The alerts used to run the investigation",
  ),
  "resources": z.array(InvestigationScopeInput).describe(
    "The resources used to run the investigation",
  ),
});

const RelatedAlertInput = z.object({
  "id": z.string().describe("The alert ID"),
  "relevance": z.string().describe(
    "The alerts's relevance status Known values: None, Relevant, Irrelevant.",
  ),
});

const RelatedResourceInput = z.object({
  "id": z.string().describe("The resource ID"),
  "relevance": z.string().describe(
    "The resource's relevance status Known values: None, Relevant, Irrelevant.",
  ),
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

const InvestigationExecution = z.looseObject({
  "runState": z.string().describe("The state of the investigation execution")
    .nullish(),
  "completedAt": z.string().describe(
    "The time at which the investigation execution completed (in UTC)",
  ).nullish(),
});

const Origin = z.looseObject({
  "addedBy": z.string().describe(
    "The ID of the origin - for example, in case of 'Manual', the user ID/app ID, and in case of 'Automatic', the name of the automatic system",
  ).nullish(),
  "addedByType": z.string().describe(
    "The source of the origin - Manual or Automatic",
  ).nullish(),
});

const InvestigationScope = z.looseObject({
  "id": z.string().describe(
    "The ID of the scope of the investigation - either an Azure alert ID or an Azure resource ID",
  ).nullish(),
  "origin": Origin.describe("The origin of the scope").nullish(),
  "relevance": z.string().describe("The relevance of the scope").nullish(),
});

const RunParameters = z.looseObject({
  "impactTime": z.string().describe("The impact time to investigate (in UTC)")
    .nullish(),
  "alerts": z.array(InvestigationScope).describe(
    "The alerts used to run the investigation",
  ).nullish(),
  "resources": z.array(InvestigationScope).describe(
    "The resources used to run the investigation",
  ).nullish(),
});

const InvestigationMetadata = z.looseObject({
  "id": z.string().describe("The unique identifier of the investigation")
    .nullish(),
  "execution": InvestigationExecution.describe(
    "The execution details of the investigation",
  ).nullish(),
  "createdAt": z.string().describe(
    "The creation time of the investigation (in UTC)",
  ).nullish(),
  "runParameters": RunParameters.describe(
    "The parameters that were used to start the investigation",
  ).nullish(),
});

const BackgroundDetails = z.looseObject({
  "name": z.string().describe("The background details name").nullish(),
  "value": z.string().describe("The background details value").nullish(),
});

const Background = z.looseObject({
  "type": z.string().describe("The background type").nullish(),
  "text": z.string().describe("The background text").nullish(),
  "details": z.array(BackgroundDetails).describe("The background details")
    .nullish(),
});

const IssueNotificationType = z.looseObject({
  "updateType": z.string().describe(
    "The type of update that triggers the notification",
  ).nullish(),
});

const Notifications = z.looseObject({
  "updateTypes": z.array(IssueNotificationType).describe(
    "The types of updates that trigger notifications",
  ).nullish(),
  "actionGroupIds": z.array(z.string()).describe(
    "The action group IDs to notify",
  ).nullish(),
  "excludeDefaultActionGroups": z.boolean().describe(
    "Whether to exclude default action groups from notifications",
  ).nullish(),
});

const IssueProperties = z.looseObject({
  "title": z.string().describe("The issue title").nullish(),
  "status": z.string().describe("The issue status").nullish(),
  "severity": z.string().describe("The issue severity").nullish(),
  "investigations": z.array(InvestigationMetadata).describe(
    "The list of investigations in the issue",
  ).nullish(),
  "impactTime": z.string().describe("The issue impact time (in UTC)").nullish(),
  "investigationsCount": z.number().int().describe(
    "The number of investigations in the issue",
  ).nullish(),
  "background": Background.describe("The issue background information")
    .nullish(),
  "notifications": Notifications.describe("The issue notification settings")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
});

const IssueResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the IssueResource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": IssueProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": IssuePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": IssuePropertiesUpdateUpdate.nullish(),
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
  "azureMonitorWorkspaceName": z.string().describe(
    "Path parameter azureMonitorWorkspaceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the account-issue (path parameter issueName).",
  ).optional(),
  "properties": z.object({
    "title": z.string().describe("The issue title").nullish(),
    "status": z.string().describe(
      "The issue status Known values: New, InProgress, Mitigated, Closed, Canceled.",
    ).nullish(),
    "severity": z.string().describe("The issue severity").nullish(),
    "impactTime": z.string().describe("The issue impact time (in UTC)")
      .nullish(),
    "background": BackgroundInput.describe("The issue background information")
      .nullish(),
    "notifications": NotificationsInput.describe(
      "The issue notification settings",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.Monitor/accounts/issues. Registered at `@swamp/azure/monitor/account-issue`. */
export const model = {
  type: "@swamp/azure/monitor/account-issue",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, azureMonitorWorkspaceName, name, properties",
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
      description: "Microsoft.Monitor/accounts/issues as last read from Azure",
      schema: IssueResource,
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
      description: "A account-issue found by list, named from its ARM ID",
      schema: IssueResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-issue, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "related": z.string().describe(
          "Related resource or alert that is to be added to the issue (default: empty - the issue will be created without any related resources or alerts)",
        ).optional(),
        "startInvestigation": z.boolean().describe(
          "Whether to automatically start an investigation once the issue is created (default: false)",
        ).optional(),
      }),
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
      description: "Get issue properties",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-issue is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an issue",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an issue",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-issue resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "startInvestigation": {
      description: "Start a new investigation",
      arguments: z.object({
        "impactTime": z.string().describe(
          "The impact time to use for this investigation - by default, the impact time from the issue is used (in UTC)",
        ).nullish(),
        "investigationScopes": z.array(InvestigationScopeInput).describe(
          "The scope of the investigation (resources and alerts) - by default, the resources and alerts related to the issue are used. Note: this property is currently a placeholder and is not in use.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startInvestigation"],
          "startInvestigation",
          args,
          true,
        ),
    },
    "addInvestigationResult": {
      description: "Adds investigation result",
      arguments: z.object({
        "id": z.string().describe("The identifier of the investigation")
          .nullish(),
        "origin": OriginInput.describe("The origin of the investigation")
          .nullish(),
        "createdAt": z.string().describe(
          "The creation time of the investigation (in UTC)",
        ).nullish(),
        "lastModifiedAt": z.string().describe(
          "The last update time of the investigation (in UTC)",
        ).nullish(),
        "execution": InvestigationExecutionInput.describe(
          "The execution details of the investigation",
        ).nullish(),
        "runParameters": RunParametersInput.describe(
          "The parameters used to run the investigation",
        ).nullish(),
        "result": z.string().describe("The result of this investigation")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addInvestigationResult"],
          "addInvestigationResult",
          args,
          true,
        ),
    },
    "fetchInvestigationResult": {
      description: "Fetch investigation result",
      arguments: z.object({
        "investigationId": z.string().describe(
          "The unique identifier of the investigation",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["fetchInvestigationResult"],
          "fetchInvestigationResult",
          args,
          true,
        ),
    },
    "listAlerts": {
      description:
        "List all alerts in the issue - this method uses pagination to return all alerts",
      arguments: z.object({
        "filter": z.string().describe(
          "The filter to apply on the operation. For example, to filter by relevance, use \"$filter=relevance eq 'Relevant'\". Note: this property is currently a placeholder and is not in use.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAlerts"],
          "listAlerts",
          args,
          false,
        ),
    },
    "addOrUpdateAlerts": {
      description: "Add or update alerts associated with an issue",
      arguments: z.object({
        "value": z.array(RelatedAlertInput).describe("A list of related alerts")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addOrUpdateAlerts"],
          "addOrUpdateAlerts",
          args,
          true,
        ),
    },
    "listResources": {
      description:
        "List all resources in the issue - this method uses pagination to return all resources",
      arguments: z.object({
        "filter": z.string().describe(
          "The filter to apply on the operation. For example, to filter by relevance, use \"$filter=relevance eq 'Relevant'\". Note: this property is currently a placeholder and is not in use.",
        ).nullish(),
      }),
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
    "addOrUpdateResources": {
      description: "Add or update resources associated with an issue",
      arguments: z.object({
        "value": z.array(RelatedResourceInput).describe(
          "A list of related resources",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addOrUpdateResources"],
          "addOrUpdateResources",
          args,
          true,
        ),
    },
    "fetchBackgroundVisualization": {
      description: "Fetch the background visualization of the issue",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["fetchBackgroundVisualization"],
          "fetchBackgroundVisualization",
          args,
          true,
        ),
    },
    "setBackgroundVisualization": {
      description: "Set the background visualization for the issue",
      arguments: z.object({
        "visualization": z.string().describe(
          "The background visualization content, in Adaptive Card format",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["setBackgroundVisualization"],
          "setBackgroundVisualization",
          args,
          true,
        ),
    },
  },
};
