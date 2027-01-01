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

// Auto-generated extension model for @swamp/azure/monitor/account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Monitor/accounts.
 *
 * An Azure Monitor Workspace definition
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}",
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
      "2023-10-01-preview",
      "2023-04-03",
      "2021-06-03-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}",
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
      "2023-10-01-preview",
      "2023-04-03",
      "2021-06-03-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}",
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
      "2023-10-01-preview",
      "2023-04-03",
      "2021-06-03-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
      "2025-05-03-preview",
      "2023-10-01-preview",
      "2023-04-03",
      "2021-06-03-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts",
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
      "2023-10-01-preview",
      "2023-04-03",
      "2021-06-03-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Monitor/accounts",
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
      "2023-10-01-preview",
      "2023-04-03",
      "2021-06-03-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Monitor",
    "resourceType": "accounts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "azureMonitorWorkspaceName": "name",
    },
    "knownApiVersions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
      "2025-05-03-preview",
      "2023-10-01-preview",
      "2023-04-03",
      "2021-06-03-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-10-03",
        null,
      ],
      [
        "tags",
        "2023-04-03",
        null,
      ],
      [
        "location",
        "2023-04-03",
        null,
      ],
      [
        "properties",
        "2023-04-03",
        null,
      ],
      [
        "properties.metrics",
        "2025-10-03",
        null,
      ],
      [
        "properties.metrics.enableAccessUsingResourcePermissions",
        "2025-10-03",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2023-04-03",
        null,
      ],
      [
        "properties.actions",
        "2026-09-03-preview",
        null,
      ],
      [
        "properties.actions.defaultActionGroups",
        "2025-10-03",
        null,
      ],
      [
        "properties.actions.defaultActionGroups[].id",
        "2025-10-03",
        null,
      ],
      [
        "identity",
        "2025-10-03",
        null,
      ],
      [
        "identity.type",
        "2025-10-03",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-10-03",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AzureMonitorWorkspaceMetricsInput = z.object({
  "enableAccessUsingResourcePermissions": z.boolean().describe(
    "Flag that indicates whether to enable access using resource permissions.",
  ).nullish(),
});

const DefaultActionGroupResourceInput = z.object({
  "id": z.string().describe("The resource ID of the action group.").nullish(),
});

const AzureMonitorWorkspaceActionsInput = z.object({
  "defaultActionGroups": z.array(DefaultActionGroupResourceInput).describe(
    "The default action groups associated with the Azure Monitor Workspace.",
  ).nullish(),
});

const AzureMonitorWorkspaceInput = z.object({
  "metrics": AzureMonitorWorkspaceMetricsInput.describe(
    "Properties related to the metrics container in the Azure Monitor Workspace",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Gets or sets allow or disallow public network access to Azure Monitor Workspace Known values: Enabled, Disabled.",
  ).nullish(),
  "actions": AzureMonitorWorkspaceActionsInput.describe(
    "Action configuration for the Azure Monitor Workspace.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const AzureMonitorWorkspaceMetricsCreate: z.ZodType = z.object({
  "enableAccessUsingResourcePermissions": z.boolean().nullish(),
});

const DefaultActionGroupResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const AzureMonitorWorkspaceActionsCreate: z.ZodType = z.object({
  "defaultActionGroups": z.array(DefaultActionGroupResourceCreate).nullish(),
});

const AzureMonitorWorkspaceCreate: z.ZodType = z.object({
  "metrics": AzureMonitorWorkspaceMetricsCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "actions": AzureMonitorWorkspaceActionsCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const AzureMonitorWorkspaceMetricsUpdate: z.ZodType = z.object({
  "enableAccessUsingResourcePermissions": z.boolean().nullish(),
});

const DefaultActionGroupResourceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const AzureMonitorWorkspaceActionsUpdate: z.ZodType = z.object({
  "defaultActionGroups": z.array(DefaultActionGroupResourceUpdate).nullish(),
});

const AzureMonitorWorkspaceUpdate: z.ZodType = z.object({
  "metrics": AzureMonitorWorkspaceMetricsUpdate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "actions": AzureMonitorWorkspaceActionsUpdate.nullish(),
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

const AzureMonitorWorkspaceMetrics = z.looseObject({
  "prometheusQueryEndpoint": z.string().describe(
    "The Prometheus query endpoint for the Azure Monitor Workspace",
  ).nullish(),
  "internalId": z.string().describe(
    "An internal identifier for the metrics container. Only to be used by the system.",
  ).nullish(),
  "enableAccessUsingResourcePermissions": z.boolean().describe(
    "Flag that indicates whether to enable access using resource permissions.",
  ).nullish(),
});

const IngestionEndpoints = z.looseObject({
  "metrics": z.string().describe(
    "The metrics ingestion endpoint for this Azure Monitor Workspace.",
  ).nullish(),
});

const AzureMonitorWorkspaceDefaultIngestionSettings = z.looseObject({
  "dataCollectionRuleResourceId": z.string().describe(
    "The Azure resource Id of the default data collection rule for this Azure Monitor Workspace.",
  ).nullish(),
  "dataCollectionEndpointResourceId": z.string().describe(
    "The Azure resource Id of the default data collection endpoint for this Azure Monitor Workspace.",
  ).nullish(),
  "dataCollectionRuleImmutableId": z.string().describe(
    "The immutable Id of the default data collection rule for this Azure Monitor Workspace.",
  ).nullish(),
  "ingestionEndpoints": IngestionEndpoints.describe(
    "The ingestion endpoints for this Azure Monitor Workspace.",
  ).nullish(),
});

const AzureMonitorWorkspaceEndpoints = z.looseObject({
  "query": z.string().describe(
    "The query endpoint for the Azure Monitor Workspace.",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The resource identifier of the private endpoint")
    .nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "groupIds": z.array(z.string()).describe(
    "The group ids for the private endpoint resource.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe("The private endpoint resource.")
    .nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "The private endpoint connection properties",
  ).nullish(),
});

const DefaultActionGroupResource = z.looseObject({
  "id": z.string().describe("The resource ID of the action group.").nullish(),
});

const AzureMonitorWorkspaceActions = z.looseObject({
  "defaultActionGroups": z.array(DefaultActionGroupResource).describe(
    "The default action groups associated with the Azure Monitor Workspace.",
  ).nullish(),
});

const AzureMonitorWorkspace = z.looseObject({
  "accountId": z.string().describe(
    "The immutable Id of the Azure Monitor Workspace. This property is read-only.",
  ).nullish(),
  "metrics": AzureMonitorWorkspaceMetrics.describe(
    "Properties related to the metrics container in the Azure Monitor Workspace",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the Azure Monitor Workspace. Set to Succeeded if everything is healthy.",
  ).nullish(),
  "defaultIngestionSettings": AzureMonitorWorkspaceDefaultIngestionSettings
    .describe(
      "The Data Collection Rule and Endpoint used for ingestion by default.",
    ).nullish(),
  "endpoints": AzureMonitorWorkspaceEndpoints.describe(
    "Query endpoints for the Azure Monitor Workspace.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connections",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Gets or sets allow or disallow public network access to Azure Monitor Workspace",
  ).nullish(),
  "actions": AzureMonitorWorkspaceActions.describe(
    "Action configuration for the Azure Monitor Workspace.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const AzureMonitorWorkspaceResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the Azure Monitor Workspace. The name is case insensitive",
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
  "properties": AzureMonitorWorkspace.describe("Resource properties").nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AzureMonitorWorkspaceCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "properties": AzureMonitorWorkspaceUpdate.nullish(),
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
    "Name of the account (path parameter azureMonitorWorkspaceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": AzureMonitorWorkspaceInput.describe("Resource properties")
    .nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Monitor/accounts. Registered at `@swamp/azure/monitor/account`. */
export const model = {
  type: "@swamp/azure/monitor/account",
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
      description: "Microsoft.Monitor/accounts as last read from Azure",
      schema: AzureMonitorWorkspaceResource,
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
      description: "A account found by list, named from its ARM ID",
      schema: AzureMonitorWorkspaceResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns the specified Azure Monitor Workspace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates part of an Azure Monitor Workspace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an Azure Monitor Workspace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
