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

// Auto-generated extension model for @swamp/azure/discovery/workspace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Discovery/workspaces.
 *
 * Get a Workspace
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Discovery/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Discovery/workspaces/{workspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Discovery/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Discovery/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Discovery/workspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Discovery/workspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Discovery",
    "resourceType": "workspaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Discovery/workspaces/{workspaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
    "fieldVersions": [
      [
        "tags",
        "2026-06-01",
        null,
      ],
      [
        "location",
        "2026-06-01",
        null,
      ],
      [
        "properties",
        "2026-06-01",
        null,
      ],
      [
        "properties.supercomputerIds",
        "2026-06-01",
        null,
      ],
      [
        "properties.workspaceIdentity",
        "2026-06-01",
        null,
      ],
      [
        "properties.workspaceIdentity.id",
        "2026-06-01",
        null,
      ],
      [
        "properties.customerManagedKeys",
        "2026-06-01",
        null,
      ],
      [
        "properties.keyVaultProperties",
        "2026-06-01",
        null,
      ],
      [
        "properties.keyVaultProperties.keyVaultUri",
        "2026-06-01",
        null,
      ],
      [
        "properties.keyVaultProperties.keyName",
        "2026-06-01",
        null,
      ],
      [
        "properties.keyVaultProperties.keyVersion",
        "2026-06-01",
        null,
      ],
      [
        "properties.logAnalyticsClusterId",
        "2026-06-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2026-06-01",
        null,
      ],
      [
        "properties.agentSubnetId",
        "2026-06-01",
        null,
      ],
      [
        "properties.privateEndpointSubnetId",
        "2026-06-01",
        null,
      ],
      [
        "properties.workspaceSubnetId",
        "2026-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IdentityInput = z.object({
  "id": z.string().describe("The resource ID of the user assigned identity."),
});

const KeyVaultPropertiesInput = z.object({
  "keyVaultUri": z.string().describe(
    "The Key Vault URI Set at create; cannot change.",
  ),
  "keyName": z.string().describe("The Key Name in Key Vault"),
  "keyVersion": z.string().describe("The Key Version in Key Vault").nullish(),
});

const WorkspacePropertiesInput = z.object({
  "supercomputerIds": z.array(z.string()).describe(
    "List of linked SuperComputers.",
  ).nullish(),
  "workspaceIdentity": IdentityInput.describe(
    "Identity IDs used for leveraging Workspace resources. Set at create; cannot change.",
  ),
  "customerManagedKeys": z.string().describe(
    "Whether or not to use a customer managed key when encrypting data at rest Known values: Enabled, Disabled. Set at create; cannot change.",
  ).nullish(),
  "keyVaultProperties": KeyVaultPropertiesInput.describe(
    "The key to use for encrypting data at rest when customer managed keys are enabled.",
  ).nullish(),
  "logAnalyticsClusterId": z.string().describe(
    "The Log Analytics Cluster to use for debug logs. This is required when Customer Managed Keys are enabled. Set at create; cannot change.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether or not public network access is allowed for this resource. For security reasons, it is recommended to disable it whenever possible. Known values: Enabled, Disabled.",
  ).nullish(),
  "agentSubnetId": z.string().describe(
    "Agent Subnet ID for agent resources. Set at create; cannot change.",
  ).nullish(),
  "privateEndpointSubnetId": z.string().describe(
    "Private Endpoint Subnet ID for private endpoint connections. Set at create; cannot change.",
  ).nullish(),
  "workspaceSubnetId": z.string().describe(
    "Function Subnet ID for workspace resources. Set at create; cannot change.",
  ).nullish(),
});

const IdentityCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const KeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyVaultUri": z.string().nullish(),
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
});

const WorkspacePropertiesCreate: z.ZodType = z.object({
  "supercomputerIds": z.array(z.string()).nullish(),
  "workspaceIdentity": IdentityCreate.nullish(),
  "customerManagedKeys": z.string().nullish(),
  "keyVaultProperties": KeyVaultPropertiesCreate.nullish(),
  "logAnalyticsClusterId": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "agentSubnetId": z.string().nullish(),
  "privateEndpointSubnetId": z.string().nullish(),
  "workspaceSubnetId": z.string().nullish(),
});

const KeyVaultPropertiesUpdateUpdate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
});

const WorkspacePropertiesUpdateUpdate: z.ZodType = z.object({
  "supercomputerIds": z.array(z.string()).nullish(),
  "keyVaultProperties": KeyVaultPropertiesUpdateUpdate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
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

const Identity = z.looseObject({
  "id": z.string().describe("The resource ID of the user assigned identity.")
    .nullish(),
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const KeyVaultProperties = z.looseObject({
  "keyVaultUri": z.string().describe("The Key Vault URI").nullish(),
  "keyName": z.string().describe("The Key Name in Key Vault").nullish(),
  "keyVersion": z.string().describe("The Key Version in Key Vault").nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The ARM identifier for private endpoint.")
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
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const MoboBrokerResource = z.looseObject({
  "id": z.string().describe(
    "Resource identifier of a Managed-On-Behalf-Of broker resource",
  ).nullish(),
});

const WithMoboBrokerResources = z.looseObject({
  "moboBrokerResources": z.array(MoboBrokerResource).describe(
    "Managed-On-Behalf-Of broker resources",
  ).nullish(),
});

const WorkspaceProperties = z.looseObject({
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "supercomputerIds": z.array(z.string()).describe(
    "List of linked SuperComputers.",
  ).nullish(),
  "workspaceApiUri": z.string().describe("workspace API endpoint Uri.")
    .nullish(),
  "workspaceUiUri": z.string().describe("workspace User Interface Uri.")
    .nullish(),
  "workspaceIdentity": Identity.describe(
    "Identity IDs used for leveraging Workspace resources.",
  ).nullish(),
  "customerManagedKeys": z.string().describe(
    "Whether or not to use a customer managed key when encrypting data at rest",
  ).nullish(),
  "keyVaultProperties": KeyVaultProperties.describe(
    "The key to use for encrypting data at rest when customer managed keys are enabled.",
  ).nullish(),
  "logAnalyticsClusterId": z.string().describe(
    "The Log Analytics Cluster to use for debug logs. This is required when Customer Managed Keys are enabled.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connections.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether or not public network access is allowed for this resource. For security reasons, it is recommended to disable it whenever possible.",
  ).nullish(),
  "agentSubnetId": z.string().describe("Agent Subnet ID for agent resources.")
    .nullish(),
  "privateEndpointSubnetId": z.string().describe(
    "Private Endpoint Subnet ID for private endpoint connections.",
  ).nullish(),
  "workspaceSubnetId": z.string().describe(
    "Function Subnet ID for workspace resources.",
  ).nullish(),
  "managedResourceGroup": z.string().describe(
    "The resource group for resources managed on behalf of customer.",
  ).nullish(),
  "managedOnBehalfOfConfiguration": WithMoboBrokerResources.describe(
    "Managed-On-Behalf-Of configuration properties. This configuration exists for the resources where a resource provider manages those resources on behalf of the resource owner.",
  ).nullish(),
});

const Workspace = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "properties": WorkspaceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": WorkspacePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": WorkspacePropertiesUpdateUpdate.nullish(),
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
    "Name of the workspace (path parameter workspaceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "supercomputerIds": z.array(z.string()).describe(
      "List of linked SuperComputers.",
    ).nullish(),
    "workspaceIdentity": IdentityInput.describe(
      "Identity IDs used for leveraging Workspace resources. Set at create; cannot change.",
    ).nullish(),
    "customerManagedKeys": z.string().describe(
      "Whether or not to use a customer managed key when encrypting data at rest Known values: Enabled, Disabled. Set at create; cannot change.",
    ).nullish(),
    "keyVaultProperties": z.object({
      "keyVaultUri": z.string().describe(
        "The Key Vault URI Set at create; cannot change.",
      ).nullish(),
      "keyName": z.string().describe("The Key Name in Key Vault").nullish(),
      "keyVersion": z.string().describe("The Key Version in Key Vault")
        .nullish(),
    }).describe(
      "The key to use for encrypting data at rest when customer managed keys are enabled.",
    ).nullish(),
    "logAnalyticsClusterId": z.string().describe(
      "The Log Analytics Cluster to use for debug logs. This is required when Customer Managed Keys are enabled. Set at create; cannot change.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Whether or not public network access is allowed for this resource. For security reasons, it is recommended to disable it whenever possible. Known values: Enabled, Disabled.",
    ).nullish(),
    "agentSubnetId": z.string().describe(
      "Agent Subnet ID for agent resources. Set at create; cannot change.",
    ).nullish(),
    "privateEndpointSubnetId": z.string().describe(
      "Private Endpoint Subnet ID for private endpoint connections. Set at create; cannot change.",
    ).nullish(),
    "workspaceSubnetId": z.string().describe(
      "Function Subnet ID for workspace resources. Set at create; cannot change.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.Discovery/workspaces. Registered at `@swamp/azure/discovery/workspace`. */
export const model = {
  type: "@swamp/azure/discovery/workspace",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Discovery/workspaces as last read from Azure",
      schema: Workspace,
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
      description: "A workspace found by list, named from its ARM ID",
      schema: Workspace,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Workspace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Workspace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Workspace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
