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

// Auto-generated extension model for @swamp/azure/operationalinsights/workspace-summary-log
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OperationalInsights/workspaces/summaryLogs.
 *
 * Workspace data summary rules definition.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/summaryLogs/{summaryLogsName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/summaryLogs/{summaryLogsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/summaryLogs/{summaryLogsName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-07-01",
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/summaryLogs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/summaryLogs/{summaryLogsName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-07-01",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/summaryLogs/{summaryLogsName}/stop",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-07-01",
    ],
  },
  "retryBin": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/summaryLogs/{summaryLogsName}/retrybin",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OperationalInsights",
    "resourceType": "workspaces/summaryLogs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/summaryLogs/{summaryLogsName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "summaryLogsName": "name",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-07-01",
    ],
    "fieldVersions": [
      [
        "identity",
        "2026-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RuleDefinitionInput = z.object({
  "query": z.string().describe("Summary rule query.").nullish(),
  "binSize": z.number().int().describe(
    "Scheduled window in minutes. Allowed values: 20, 30, 60, 120, 180, 360, 720, 1440.",
  ).nullish(),
  "binDelay": z.number().int().describe(
    "The minimum delay in seconds before bin processing.",
  ).nullish(),
  "binStartTime": z.string().describe(
    "The start time (UTC) when Summary rule execution starts.",
  ).nullish(),
  "timeSelector": z.string().describe(
    "The time cursor used in Summary rules bins processing, e.g. TimeGenerated. Known values: TimeGenerated.",
  ).nullish(),
  "destinationTable": z.string().describe(
    "The destination table used for the Summary rule results.",
  ).nullish(),
});

const SummaryLogsPropertiesInput = z.object({
  "ruleType": z.string().describe(
    "SummaryRules rule type: User. Known values: User.",
  ).nullish(),
  "displayName": z.string().describe("The display name of the Summary rule.")
    .nullish(),
  "description": z.string().describe("The description of the Summary rule.")
    .nullish(),
  "ruleDefinition": RuleDefinitionInput.describe("Rule definition parameters.")
    .nullish(),
});

const SummaryLogsUserIdentityPropertiesInput = z.object({});

const SummaryLogsIdentityInput = z.object({
  "type": z.string().describe(
    "Type of managed service identity. Known values: None, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    SummaryLogsUserIdentityPropertiesInput.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const RuleDefinitionCreate: z.ZodType = z.object({
  "query": z.string().nullish(),
  "binSize": z.number().int().nullish(),
  "binDelay": z.number().int().nullish(),
  "binStartTime": z.string().nullish(),
  "timeSelector": z.string().nullish(),
  "destinationTable": z.string().nullish(),
});

const SummaryLogsPropertiesCreate: z.ZodType = z.object({
  "ruleType": z.string().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "ruleDefinition": RuleDefinitionCreate.nullish(),
});

const SummaryLogsUserIdentityPropertiesCreate: z.ZodType = z.object({});

const SummaryLogsIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    SummaryLogsUserIdentityPropertiesCreate.nullable(),
  ).nullish(),
});

const SummaryLogsRetryBinPropertiesInput = z.object({
  "retryBinStartTime": z.string().describe(
    "The time (UTC) of the bin to retry.",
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

const RuleDefinition = z.looseObject({
  "query": z.string().describe("Summary rule query.").nullish(),
  "binSize": z.number().int().describe(
    "Scheduled window in minutes. Allowed values: 20, 30, 60, 120, 180, 360, 720, 1440.",
  ).nullish(),
  "binDelay": z.number().int().describe(
    "The minimum delay in seconds before bin processing.",
  ).nullish(),
  "binStartTime": z.string().describe(
    "The start time (UTC) when Summary rule execution starts.",
  ).nullish(),
  "timeSelector": z.string().describe(
    "The time cursor used in Summary rules bins processing, e.g. TimeGenerated.",
  ).nullish(),
  "destinationTable": z.string().describe(
    "The destination table used for the Summary rule results.",
  ).nullish(),
});

const SummaryLogsProperties = z.looseObject({
  "ruleType": z.string().describe("SummaryRules rule type: User.").nullish(),
  "displayName": z.string().describe("The display name of the Summary rule.")
    .nullish(),
  "description": z.string().describe("The description of the Summary rule.")
    .nullish(),
  "isActive": z.boolean().describe(
    "Indicates if Summary rule is active. If not, Summary rule execution stops.",
  ).nullish(),
  "statusCode": z.string().describe(
    "Indicates the reason for rule deactivation.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Summary rule is in provisioning state. If set to 'updating' or 'deleting', indicates a resource lock due to an ongoing operation, preventing any update to the Summary rule until the operation is complete.",
  ).nullish(),
  "ruleDefinition": RuleDefinition.describe("Rule definition parameters.")
    .nullish(),
});

const SummaryLogsUserIdentityProperties = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const SummaryLogsIdentity = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("Type of managed service identity.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    SummaryLogsUserIdentityProperties.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const SummaryLogs = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the summary logs. Must not contain '/'.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SummaryLogsProperties.describe("Summary rule properties.")
    .nullish(),
  "identity": SummaryLogsIdentity.describe(
    "The managed identity of the summary logs resource. Only user-assigned identity is supported.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SummaryLogsPropertiesCreate.nullish(),
  "identity": SummaryLogsIdentityCreate.nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-summary-log (path parameter summaryLogsName).",
  ).optional(),
  "properties": SummaryLogsPropertiesInput.describe("Summary rule properties.")
    .nullish(),
  "identity": SummaryLogsIdentityInput.describe(
    "The managed identity of the summary logs resource. Only user-assigned identity is supported.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.OperationalInsights/workspaces/summaryLogs. Registered at `@swamp/azure/operationalinsights/workspace-summary-log`. */
export const model = {
  type: "@swamp/azure/operationalinsights/workspace-summary-log",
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
        "Microsoft.OperationalInsights/workspaces/summaryLogs as last read from Azure",
      schema: SummaryLogs,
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
        "A workspace-summary-log found by list, named from its ARM ID",
      schema: SummaryLogs,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-summary-log, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets Log Analytics workspace Summary rules.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-summary-log is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes Log Analytics workspace Summary rules.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-summary-log resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
      arguments: z.object({
        listOperation: z.enum(["listByWorkspace"]).default("listByWorkspace")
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
    "start": {
      description: "Starts an inactive Summary rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Stops an active Summary rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "retryBin": {
      description: "Retries a failed Summary rule bin.",
      arguments: z.object({
        "propertiesArg": SummaryLogsRetryBinPropertiesInput.describe(
          "Retry bin properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["retryBin"], "retryBin", args, true),
    },
  },
};
