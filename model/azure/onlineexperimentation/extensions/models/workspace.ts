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

// Auto-generated extension model for @swamp/azure/onlineexperimentation/workspace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OnlineExperimentation/workspaces.
 *
 * An online experimentation workspace resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OnlineExperimentation/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2025-05-31-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OnlineExperimentation/workspaces/{workspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2025-05-31-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OnlineExperimentation/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2025-05-31-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OnlineExperimentation/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-08-01-preview",
      "2025-05-31-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OnlineExperimentation/workspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2025-05-31-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.OnlineExperimentation/workspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2025-05-31-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OnlineExperimentation",
    "resourceType": "workspaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OnlineExperimentation/workspaces/{workspaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "name",
    },
    "knownApiVersions": [
      "2025-08-01-preview",
      "2025-05-31-preview",
    ],
    "fieldVersions": [
      [
        "properties.publicNetworkAccess",
        "2025-08-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const KeyEncryptionKeyIdentityInput = z.object({
  "identityType": z.string().describe(
    "The type of identity to use. Values can be systemAssignedIdentity, userAssignedIdentity, or delegatedResourceIdentity. Known values: SystemAssignedIdentity, UserAssignedIdentity.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "User assigned identity to use for accessing key encryption key Url. Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identityType systemAssignedIdentity.",
  ).nullish(),
  "federatedClientId": z.string().describe(
    "application client identity to use for accessing key encryption key Url in a different tenant. Ex: f83c6b1b-4d34-47e4-bb34-9d83df58b540",
  ).nullish(),
});

const CustomerManagedKeyEncryptionInput = z.object({
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentityInput.describe(
    "All identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault.",
  ).nullish(),
  "keyEncryptionKeyUrl": z.string().describe(
    "key encryption key Url, versioned or non-versioned. Ex: https://contosovault.vault.azure.net/keys/contosokek/562a4bb76b524a1493a6afe8e536ee78 or https://contosovault.vault.azure.net/keys/contosokek.",
  ).nullish(),
});

const ResourceEncryptionConfigurationInput = z.object({
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionInput.describe(
    "All Customer-managed key encryption properties for the resource.",
  ).nullish(),
});

const OnlineExperimentationWorkspacePropertiesInput = z.object({
  "logAnalyticsWorkspaceResourceId": z.string().describe(
    "The resource identifier of the Log Analytics workspace which online experimentation workspace uses for generating experiment analysis results.",
  ),
  "logsExporterStorageAccountResourceId": z.string().describe(
    "The resource identifier of storage account where logs are exported from Log Analytics workspace. online experimentation workspace uses it generating experiment analysis results.",
  ),
  "appConfigurationResourceId": z.string().describe(
    "The resource identifier of App Configuration with which this online experimentation workspace is tied for experimentation. This is a required field for creating an online experimentation workspace. Set at create; cannot change.",
  ),
  "encryption": ResourceEncryptionConfigurationInput.describe(
    "The encryption configuration for the online experimentation workspace resource.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Public Network Access Control for the online experimentation resource. Defaults to Enabled if not set.\n- Enabled: The resource can be accessed from the public internet.\n- Disabled: The resource can only be accessed from a private endpoint. Known values: Enabled, Disabled.",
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

const OnlineExperimentationWorkspaceSkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Ex - F0, P0. It is typically a letter+number code Known values: F0, S0, P0, D0.",
  ),
});

const KeyEncryptionKeyIdentityCreate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
  "federatedClientId": z.string().nullish(),
});

const CustomerManagedKeyEncryptionCreate: z.ZodType = z.object({
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentityCreate.nullish(),
  "keyEncryptionKeyUrl": z.string().nullish(),
});

const ResourceEncryptionConfigurationCreate: z.ZodType = z.object({
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionCreate.nullish(),
});

const OnlineExperimentationWorkspacePropertiesCreate: z.ZodType = z.object({
  "logAnalyticsWorkspaceResourceId": z.string().nullish(),
  "logsExporterStorageAccountResourceId": z.string().nullish(),
  "appConfigurationResourceId": z.string().nullish(),
  "encryption": ResourceEncryptionConfigurationCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const OnlineExperimentationWorkspaceSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const OnlineExperimentationWorkspaceSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const KeyEncryptionKeyIdentityUpdate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
  "federatedClientId": z.string().nullish(),
});

const CustomerManagedKeyEncryptionUpdate: z.ZodType = z.object({
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentityUpdate.nullish(),
  "keyEncryptionKeyUrl": z.string().nullish(),
});

const ResourceEncryptionConfigurationUpdate: z.ZodType = z.object({
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionUpdate.nullish(),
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

const KeyEncryptionKeyIdentity = z.looseObject({
  "identityType": z.string().describe(
    "The type of identity to use. Values can be systemAssignedIdentity, userAssignedIdentity, or delegatedResourceIdentity.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "User assigned identity to use for accessing key encryption key Url. Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identityType systemAssignedIdentity.",
  ).nullish(),
  "federatedClientId": z.string().describe(
    "application client identity to use for accessing key encryption key Url in a different tenant. Ex: f83c6b1b-4d34-47e4-bb34-9d83df58b540",
  ).nullish(),
});

const CustomerManagedKeyEncryption = z.looseObject({
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentity.describe(
    "All identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault.",
  ).nullish(),
  "keyEncryptionKeyUrl": z.string().describe(
    "key encryption key Url, versioned or non-versioned. Ex: https://contosovault.vault.azure.net/keys/contosokek/562a4bb76b524a1493a6afe8e536ee78 or https://contosovault.vault.azure.net/keys/contosokek.",
  ).nullish(),
});

const ResourceEncryptionConfiguration = z.looseObject({
  "customerManagedKeyEncryption": CustomerManagedKeyEncryption.describe(
    "All Customer-managed key encryption properties for the resource.",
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
  "name": z.string().describe("The name of the PrivateEndpointConnection")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const OnlineExperimentationWorkspaceProperties = z.looseObject({
  "workspaceId": z.string().describe("The Id of the workspace.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state for the resource",
  ).nullish(),
  "logAnalyticsWorkspaceResourceId": z.string().describe(
    "The resource identifier of the Log Analytics workspace which online experimentation workspace uses for generating experiment analysis results.",
  ).nullish(),
  "logsExporterStorageAccountResourceId": z.string().describe(
    "The resource identifier of storage account where logs are exported from Log Analytics workspace. online experimentation workspace uses it generating experiment analysis results.",
  ).nullish(),
  "appConfigurationResourceId": z.string().describe(
    "The resource identifier of App Configuration with which this online experimentation workspace is tied for experimentation. This is a required field for creating an online experimentation workspace.",
  ).nullish(),
  "encryption": ResourceEncryptionConfiguration.describe(
    "The encryption configuration for the online experimentation workspace resource.",
  ).nullish(),
  "endpoint": z.string().describe(
    "The data plane endpoint for the online experimentation workspace resource.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Public Network Access Control for the online experimentation resource. Defaults to Enabled if not set.\n- Enabled: The resource can be accessed from the public internet.\n- Disabled: The resource can only be accessed from a private endpoint.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "The private endpoint connections associated with the online experimentation workspace resource.",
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

const OnlineExperimentationWorkspaceSku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Ex - F0, P0. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe("The name of the SKU tier").nullish(),
});

const OnlineExperimentationWorkspace = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the OnlineExperimentationWorkspace")
    .nullish(),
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
  "properties": OnlineExperimentationWorkspaceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "sku": OnlineExperimentationWorkspaceSku.describe(
    "The SKU (Stock Keeping Unit) assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": OnlineExperimentationWorkspacePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "sku": OnlineExperimentationWorkspaceSkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": OnlineExperimentationWorkspaceSkuUpdate.nullish(),
  "properties": z.object({
    "logAnalyticsWorkspaceResourceId": z.string().nullish(),
    "logsExporterStorageAccountResourceId": z.string().nullish(),
    "encryption": ResourceEncryptionConfigurationUpdate.nullish(),
    "publicNetworkAccess": z.string().nullish(),
  }).nullish(),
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
    "logAnalyticsWorkspaceResourceId": z.string().describe(
      "The resource identifier of the Log Analytics workspace which online experimentation workspace uses for generating experiment analysis results.",
    ).nullish(),
    "logsExporterStorageAccountResourceId": z.string().describe(
      "The resource identifier of storage account where logs are exported from Log Analytics workspace. online experimentation workspace uses it generating experiment analysis results.",
    ).nullish(),
    "appConfigurationResourceId": z.string().describe(
      "The resource identifier of App Configuration with which this online experimentation workspace is tied for experimentation. This is a required field for creating an online experimentation workspace. Set at create; cannot change.",
    ).nullish(),
    "encryption": ResourceEncryptionConfigurationInput.describe(
      "The encryption configuration for the online experimentation workspace resource.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Public Network Access Control for the online experimentation resource. Defaults to Enabled if not set.\n- Enabled: The resource can be accessed from the public internet.\n- Disabled: The resource can only be accessed from a private endpoint. Known values: Enabled, Disabled.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "sku": OnlineExperimentationWorkspaceSkuInput.describe(
    "The SKU (Stock Keeping Unit) assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.OnlineExperimentation/workspaces. Registered at `@swamp/azure/onlineexperimentation/workspace`. */
export const model = {
  type: "@swamp/azure/onlineexperimentation/workspace",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.OnlineExperimentation/workspaces as last read from Azure",
      schema: OnlineExperimentationWorkspace,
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
      schema: OnlineExperimentationWorkspace,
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
      description: "Gets an online experimentation workspace.",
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
      description: "Patch an online experimentation workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an online experimentation workspace.",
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
