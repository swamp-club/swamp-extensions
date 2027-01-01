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

// Auto-generated extension model for @swamp/azure/synapse/workspace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Synapse/workspaces.
 *
 * Gets a workspace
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Synapse/workspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "workspaceCheckDefaultStorageAccountStatusCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/checkDefaultStorageAccountStatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
    ],
  },
  "replaceAll": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/replaceAllIpFirewallRules",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "ipFirewallRules",
        "wire": "ipFirewallRules",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "scopePoolsListByWorkspaceGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/scopePools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
    ],
  },
  "workspaceManagedSqlServerUsagesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlUsages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "workspaceTrustedServiceByPassConfigurationCreateOrUpdate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/trustedServiceByPassConfiguration/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Synapse",
    "resourceType": "workspaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "name",
    },
    "knownApiVersions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
    "fieldVersions": [
      [
        "tags",
        "2020-12-01",
        null,
      ],
      [
        "location",
        "2020-12-01",
        null,
      ],
      [
        "properties",
        "2020-12-01",
        null,
      ],
      [
        "properties.defaultDataLakeStorage",
        "2020-12-01",
        null,
      ],
      [
        "properties.defaultDataLakeStorage.accountUrl",
        "2020-12-01",
        null,
      ],
      [
        "properties.defaultDataLakeStorage.filesystem",
        "2020-12-01",
        null,
      ],
      [
        "properties.defaultDataLakeStorage.resourceId",
        "2021-06-01",
        null,
      ],
      [
        "properties.defaultDataLakeStorage.createManagedPrivateEndpoint",
        "2021-06-01",
        null,
      ],
      [
        "properties.sqlAdministratorLoginPassword",
        "2020-12-01",
        null,
      ],
      [
        "properties.managedResourceGroupName",
        "2020-12-01",
        null,
      ],
      [
        "properties.sqlAdministratorLogin",
        "2020-12-01",
        null,
      ],
      [
        "properties.virtualNetworkProfile",
        "2020-12-01",
        null,
      ],
      [
        "properties.virtualNetworkProfile.computeSubnetId",
        "2020-12-01",
        null,
      ],
      [
        "properties.managedVirtualNetwork",
        "2020-12-01",
        null,
      ],
      [
        "properties.privateEndpointConnections",
        "2020-12-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties",
        "2020-12-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateEndpoint",
        "2020-12-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState",
        "2020-12-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.status",
        "2020-12-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.description",
        "2020-12-01",
        null,
      ],
      [
        "properties.encryption",
        "2020-12-01",
        null,
      ],
      [
        "properties.encryption.cmk",
        "2020-12-01",
        null,
      ],
      [
        "properties.encryption.cmk.key",
        "2020-12-01",
        null,
      ],
      [
        "properties.encryption.cmk.key.name",
        "2020-12-01",
        null,
      ],
      [
        "properties.encryption.cmk.key.keyVaultUrl",
        "2020-12-01",
        null,
      ],
      [
        "properties.encryption.cmk.kekIdentity",
        "2021-05-01",
        null,
      ],
      [
        "properties.encryption.cmk.kekIdentity.userAssignedIdentity",
        "2021-05-01",
        null,
      ],
      [
        "properties.encryption.cmk.kekIdentity.useSystemAssignedIdentity",
        "2021-05-01",
        null,
      ],
      [
        "properties.managedVirtualNetworkSettings",
        "2020-12-01",
        null,
      ],
      [
        "properties.managedVirtualNetworkSettings.preventDataExfiltration",
        "2020-12-01",
        null,
      ],
      [
        "properties.managedVirtualNetworkSettings.linkedAccessCheckOnTargetResource",
        "2020-12-01",
        null,
      ],
      [
        "properties.managedVirtualNetworkSettings.allowedAadTenantIdsForLinking",
        "2020-12-01",
        null,
      ],
      [
        "properties.workspaceRepositoryConfiguration",
        "2020-12-01",
        null,
      ],
      [
        "properties.workspaceRepositoryConfiguration.type",
        "2020-12-01",
        null,
      ],
      [
        "properties.workspaceRepositoryConfiguration.hostName",
        "2020-12-01",
        null,
      ],
      [
        "properties.workspaceRepositoryConfiguration.accountName",
        "2020-12-01",
        null,
      ],
      [
        "properties.workspaceRepositoryConfiguration.projectName",
        "2020-12-01",
        null,
      ],
      [
        "properties.workspaceRepositoryConfiguration.repositoryName",
        "2020-12-01",
        null,
      ],
      [
        "properties.workspaceRepositoryConfiguration.collaborationBranch",
        "2020-12-01",
        null,
      ],
      [
        "properties.workspaceRepositoryConfiguration.rootFolder",
        "2020-12-01",
        null,
      ],
      [
        "properties.workspaceRepositoryConfiguration.lastCommitId",
        "2020-12-01",
        null,
      ],
      [
        "properties.workspaceRepositoryConfiguration.tenantId",
        "2020-12-01",
        null,
      ],
      [
        "properties.purviewConfiguration",
        "2020-12-01",
        null,
      ],
      [
        "properties.purviewConfiguration.purviewResourceId",
        "2020-12-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-03-01",
        null,
      ],
      [
        "properties.cspWorkspaceAdminProperties",
        "2021-05-01",
        null,
      ],
      [
        "properties.cspWorkspaceAdminProperties.initialWorkspaceAdminObjectId",
        "2021-05-01",
        null,
      ],
      [
        "properties.azureADOnlyAuthentication",
        "2021-06-01",
        null,
      ],
      [
        "properties.trustedServiceBypassEnabled",
        "2021-06-01",
        null,
      ],
      [
        "identity",
        "2020-12-01",
        null,
      ],
      [
        "identity.type",
        "2020-12-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DataLakeStorageAccountDetailsInput = z.object({
  "accountUrl": z.string().describe("Account URL Set at create; cannot change.")
    .nullish(),
  "filesystem": z.string().describe(
    "Filesystem name Set at create; cannot change.",
  ).nullish(),
  "resourceId": z.string().describe("ARM resource Id of this storage account")
    .nullish(),
  "createManagedPrivateEndpoint": z.boolean().describe(
    "Create managed private endpoint to this storage account or not Set at create; cannot change.",
  ).nullish(),
});

const VirtualNetworkProfileInput = z.object({
  "computeSubnetId": z.string().describe(
    "Subnet ID used for computes in workspace",
  ).nullish(),
});

const PrivateEndpointInput = z.object({});

const PrivateLinkServiceConnectionStateInput = z.object({
  "status": z.string().describe("The private link service connection status.")
    .nullish(),
  "description": z.string().describe(
    "The private link service connection description.",
  ).nullish(),
});

const PrivateEndpointConnectionPropertiesInput = z.object({
  "privateEndpoint": PrivateEndpointInput.describe(
    "The private endpoint which the connection belongs to.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateInput
    .describe("Connection state of the private endpoint connection.").nullish(),
});

const PrivateEndpointConnectionInput = z.object({
  "properties": PrivateEndpointConnectionPropertiesInput.describe(
    "Private endpoint connection properties.",
  ).nullish(),
});

const WorkspaceKeyDetailsInput = z.object({
  "name": z.string().describe("Workspace Key sub-resource name").nullish(),
  "keyVaultUrl": z.string().describe("Workspace Key sub-resource key vault url")
    .nullish(),
});

const KekIdentityPropertiesInput = z.object({
  "userAssignedIdentity": z.string().describe(
    "User assigned identity resource Id",
  ).nullish(),
  "useSystemAssignedIdentity": z.unknown().describe(
    "Boolean specifying whether to use system assigned identity or not",
  ).nullish(),
});

const CustomerManagedKeyDetailsInput = z.object({
  "key": WorkspaceKeyDetailsInput.describe("The key object of the workspace")
    .nullish(),
  "kekIdentity": KekIdentityPropertiesInput.describe("Key encryption key")
    .nullish(),
});

const EncryptionDetailsInput = z.object({
  "cmk": CustomerManagedKeyDetailsInput.describe("Customer Managed Key Details")
    .nullish(),
});

const ManagedVirtualNetworkSettingsInput = z.object({
  "preventDataExfiltration": z.boolean().describe("Prevent Data Exfiltration")
    .nullish(),
  "linkedAccessCheckOnTargetResource": z.boolean().describe(
    "Linked Access Check On Target Resource",
  ).nullish(),
  "allowedAadTenantIdsForLinking": z.array(z.string()).describe(
    "Allowed Aad Tenant Ids For Linking",
  ).nullish(),
});

const WorkspaceRepositoryConfigurationInput = z.object({
  "type": z.string().describe(
    "Type of workspace repositoryID configuration. Example WorkspaceVSTSConfiguration, WorkspaceGitHubConfiguration",
  ).nullish(),
  "hostName": z.string().describe(
    "GitHub Enterprise host name. For example: `https://github.mydomain.com`",
  ).nullish(),
  "accountName": z.string().describe("Account name").nullish(),
  "projectName": z.string().describe("VSTS project name").nullish(),
  "repositoryName": z.string().describe("Repository name").nullish(),
  "collaborationBranch": z.string().describe("Collaboration branch").nullish(),
  "rootFolder": z.string().describe("Root folder to use in the repository")
    .nullish(),
  "lastCommitId": z.string().describe("The last commit ID").nullish(),
  "tenantId": z.string().describe("The VSTS tenant ID").nullish(),
});

const PurviewConfigurationInput = z.object({
  "purviewResourceId": z.string().describe("Purview Resource ID").nullish(),
});

const CspWorkspaceAdminPropertiesInput = z.object({
  "initialWorkspaceAdminObjectId": z.string().describe(
    "AAD object ID of initial workspace admin Set at create; cannot change.",
  ).nullish(),
});

const UserAssignedManagedIdentityInput = z.object({});

const ManagedIdentityInput = z.object({
  "type": z.enum(["None", "SystemAssigned", "SystemAssigned,UserAssigned"])
    .describe("The type of managed identity for the workspace").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedManagedIdentityInput.nullable(),
  ).describe("The user assigned managed identities.").nullish(),
});

const DataLakeStorageAccountDetailsCreate: z.ZodType = z.object({
  "accountUrl": z.string().nullish(),
  "filesystem": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "createManagedPrivateEndpoint": z.boolean().nullish(),
});

const VirtualNetworkProfileCreate: z.ZodType = z.object({
  "computeSubnetId": z.string().nullish(),
});

const PrivateEndpointCreate: z.ZodType = z.object({});

const PrivateLinkServiceConnectionStateCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
});

const PrivateEndpointConnectionPropertiesCreate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointCreate.nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateCreate
    .nullish(),
});

const PrivateEndpointConnectionCreate: z.ZodType = z.object({
  "properties": PrivateEndpointConnectionPropertiesCreate.nullish(),
});

const WorkspaceKeyDetailsCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "keyVaultUrl": z.string().nullish(),
});

const KekIdentityPropertiesCreate: z.ZodType = z.object({
  "userAssignedIdentity": z.string().nullish(),
  "useSystemAssignedIdentity": z.unknown().nullish(),
});

const CustomerManagedKeyDetailsCreate: z.ZodType = z.object({
  "key": WorkspaceKeyDetailsCreate.nullish(),
  "kekIdentity": KekIdentityPropertiesCreate.nullish(),
});

const EncryptionDetailsCreate: z.ZodType = z.object({
  "cmk": CustomerManagedKeyDetailsCreate.nullish(),
});

const ManagedVirtualNetworkSettingsCreate: z.ZodType = z.object({
  "preventDataExfiltration": z.boolean().nullish(),
  "linkedAccessCheckOnTargetResource": z.boolean().nullish(),
  "allowedAadTenantIdsForLinking": z.array(z.string()).nullish(),
});

const WorkspaceRepositoryConfigurationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "hostName": z.string().nullish(),
  "accountName": z.string().nullish(),
  "projectName": z.string().nullish(),
  "repositoryName": z.string().nullish(),
  "collaborationBranch": z.string().nullish(),
  "rootFolder": z.string().nullish(),
  "lastCommitId": z.string().nullish(),
  "tenantId": z.string().nullish(),
});

const PurviewConfigurationCreate: z.ZodType = z.object({
  "purviewResourceId": z.string().nullish(),
});

const CspWorkspaceAdminPropertiesCreate: z.ZodType = z.object({
  "initialWorkspaceAdminObjectId": z.string().nullish(),
});

const WorkspacePropertiesCreate: z.ZodType = z.object({
  "defaultDataLakeStorage": DataLakeStorageAccountDetailsCreate.nullish(),
  "sqlAdministratorLoginPassword": z.string().nullish(),
  "managedResourceGroupName": z.string().nullish(),
  "sqlAdministratorLogin": z.string().nullish(),
  "virtualNetworkProfile": VirtualNetworkProfileCreate.nullish(),
  "managedVirtualNetwork": z.string().nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionCreate)
    .nullish(),
  "encryption": EncryptionDetailsCreate.nullish(),
  "managedVirtualNetworkSettings": ManagedVirtualNetworkSettingsCreate
    .nullish(),
  "workspaceRepositoryConfiguration": WorkspaceRepositoryConfigurationCreate
    .nullish(),
  "purviewConfiguration": PurviewConfigurationCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "cspWorkspaceAdminProperties": CspWorkspaceAdminPropertiesCreate.nullish(),
  "azureADOnlyAuthentication": z.boolean().nullish(),
  "trustedServiceBypassEnabled": z.boolean().nullish(),
});

const UserAssignedManagedIdentityCreate: z.ZodType = z.object({});

const ManagedIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedManagedIdentityCreate.nullable(),
  ).nullish(),
});

const UserAssignedManagedIdentityUpdate: z.ZodType = z.object({});

const ManagedIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedManagedIdentityUpdate.nullable(),
  ).nullish(),
});

const ManagedVirtualNetworkSettingsUpdate: z.ZodType = z.object({
  "preventDataExfiltration": z.boolean().nullish(),
  "linkedAccessCheckOnTargetResource": z.boolean().nullish(),
  "allowedAadTenantIdsForLinking": z.array(z.string()).nullish(),
});

const WorkspaceRepositoryConfigurationUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "hostName": z.string().nullish(),
  "accountName": z.string().nullish(),
  "projectName": z.string().nullish(),
  "repositoryName": z.string().nullish(),
  "collaborationBranch": z.string().nullish(),
  "rootFolder": z.string().nullish(),
  "lastCommitId": z.string().nullish(),
  "tenantId": z.string().nullish(),
});

const PurviewConfigurationUpdate: z.ZodType = z.object({
  "purviewResourceId": z.string().nullish(),
});

const WorkspaceKeyDetailsUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "keyVaultUrl": z.string().nullish(),
});

const KekIdentityPropertiesUpdate: z.ZodType = z.object({
  "userAssignedIdentity": z.string().nullish(),
  "useSystemAssignedIdentity": z.unknown().nullish(),
});

const CustomerManagedKeyDetailsUpdate: z.ZodType = z.object({
  "key": WorkspaceKeyDetailsUpdate.nullish(),
  "kekIdentity": KekIdentityPropertiesUpdate.nullish(),
});

const EncryptionDetailsUpdate: z.ZodType = z.object({
  "cmk": CustomerManagedKeyDetailsUpdate.nullish(),
});

const WorkspacePatchPropertiesUpdate: z.ZodType = z.object({
  "sqlAdministratorLoginPassword": z.string().nullish(),
  "managedVirtualNetworkSettings": ManagedVirtualNetworkSettingsUpdate
    .nullish(),
  "workspaceRepositoryConfiguration": WorkspaceRepositoryConfigurationUpdate
    .nullish(),
  "purviewConfiguration": PurviewConfigurationUpdate.nullish(),
  "encryption": EncryptionDetailsUpdate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const IpFirewallRulePropertiesInput = z.object({
  "endIpAddress": z.string().describe(
    "The end IP address of the firewall rule. Must be IPv4 format. Must be greater than or equal to startIpAddress",
  ).nullish(),
  "startIpAddress": z.string().describe(
    "The start IP address of the firewall rule. Must be IPv4 format",
  ).nullish(),
});

const DataLakeStorageAccountDetails = z.looseObject({
  "accountUrl": z.string().describe("Account URL").nullish(),
  "filesystem": z.string().describe("Filesystem name").nullish(),
  "resourceId": z.string().describe("ARM resource Id of this storage account")
    .nullish(),
  "createManagedPrivateEndpoint": z.boolean().describe(
    "Create managed private endpoint to this storage account or not",
  ).nullish(),
});

const VirtualNetworkProfile = z.looseObject({
  "computeSubnetId": z.string().describe(
    "Subnet ID used for computes in workspace",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("Resource id of the private endpoint.").nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe("The private link service connection status.")
    .nullish(),
  "description": z.string().describe(
    "The private link service connection description.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "The actions required for private link service connection.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe(
    "The private endpoint which the connection belongs to.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("Connection state of the private endpoint connection.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the private endpoint connection.",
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
  "properties": PrivateEndpointConnectionProperties.describe(
    "Private endpoint connection properties.",
  ).nullish(),
});

const WorkspaceKeyDetails = z.looseObject({
  "name": z.string().describe("Workspace Key sub-resource name").nullish(),
  "keyVaultUrl": z.string().describe("Workspace Key sub-resource key vault url")
    .nullish(),
});

const KekIdentityProperties = z.looseObject({
  "userAssignedIdentity": z.string().describe(
    "User assigned identity resource Id",
  ).nullish(),
  "useSystemAssignedIdentity": z.unknown().describe(
    "Boolean specifying whether to use system assigned identity or not",
  ).nullish(),
});

const CustomerManagedKeyDetails = z.looseObject({
  "status": z.string().describe(
    "The customer managed key status on the workspace",
  ).nullish(),
  "key": WorkspaceKeyDetails.describe("The key object of the workspace")
    .nullish(),
  "kekIdentity": KekIdentityProperties.describe("Key encryption key").nullish(),
});

const EncryptionDetails = z.looseObject({
  "doubleEncryptionEnabled": z.boolean().describe("Double Encryption enabled")
    .nullish(),
  "cmk": CustomerManagedKeyDetails.describe("Customer Managed Key Details")
    .nullish(),
});

const ManagedVirtualNetworkSettings = z.looseObject({
  "preventDataExfiltration": z.boolean().describe("Prevent Data Exfiltration")
    .nullish(),
  "linkedAccessCheckOnTargetResource": z.boolean().describe(
    "Linked Access Check On Target Resource",
  ).nullish(),
  "allowedAadTenantIdsForLinking": z.array(z.string()).describe(
    "Allowed Aad Tenant Ids For Linking",
  ).nullish(),
});

const WorkspaceRepositoryConfiguration = z.looseObject({
  "type": z.string().describe(
    "Type of workspace repositoryID configuration. Example WorkspaceVSTSConfiguration, WorkspaceGitHubConfiguration",
  ).nullish(),
  "hostName": z.string().describe(
    "GitHub Enterprise host name. For example: `https://github.mydomain.com`",
  ).nullish(),
  "accountName": z.string().describe("Account name").nullish(),
  "projectName": z.string().describe("VSTS project name").nullish(),
  "repositoryName": z.string().describe("Repository name").nullish(),
  "collaborationBranch": z.string().describe("Collaboration branch").nullish(),
  "rootFolder": z.string().describe("Root folder to use in the repository")
    .nullish(),
  "lastCommitId": z.string().describe("The last commit ID").nullish(),
  "tenantId": z.string().describe("The VSTS tenant ID").nullish(),
});

const PurviewConfiguration = z.looseObject({
  "purviewResourceId": z.string().describe("Purview Resource ID").nullish(),
});

const CspWorkspaceAdminProperties = z.looseObject({
  "initialWorkspaceAdminObjectId": z.string().describe(
    "AAD object ID of initial workspace admin",
  ).nullish(),
});

const WorkspaceProperties = z.looseObject({
  "defaultDataLakeStorage": DataLakeStorageAccountDetails.describe(
    "Workspace default data lake storage account details",
  ).nullish(),
  "sqlAdministratorLoginPassword": z.string().meta({ sensitive: true })
    .describe("SQL administrator login password").nullish(),
  "managedResourceGroupName": z.string().describe(
    "Workspace managed resource group. The resource group name uniquely identifies the resource group within the user subscriptionId. The resource group name must be no longer than 90 characters long, and must be alphanumeric characters (Char.IsLetterOrDigit()) and '-', '_', '(', ')' and'.'. Note that the name cannot end with '.'",
  ).nullish(),
  "provisioningState": z.string().describe("Resource provisioning state")
    .nullish(),
  "sqlAdministratorLogin": z.string().describe(
    "Login for workspace SQL active directory administrator",
  ).nullish(),
  "virtualNetworkProfile": VirtualNetworkProfile.describe(
    "Virtual Network profile",
  ).nullish(),
  "connectivityEndpoints": z.record(z.string(), z.string().nullable()).describe(
    "Connectivity endpoints",
  ).nullish(),
  "managedVirtualNetwork": z.string().describe(
    "Setting this to 'default' will ensure that all compute for this workspace is in a virtual network managed on behalf of the user.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "Private endpoint connections to the workspace",
  ).nullish(),
  "encryption": EncryptionDetails.describe(
    "The encryption details of the workspace",
  ).nullish(),
  "workspaceUID": z.string().describe("The workspace unique identifier")
    .nullish(),
  "extraProperties": z.unknown().describe(
    "Workspace level configs and feature flags",
  ).nullish(),
  "managedVirtualNetworkSettings": ManagedVirtualNetworkSettings.describe(
    "Managed Virtual Network Settings",
  ).nullish(),
  "workspaceRepositoryConfiguration": WorkspaceRepositoryConfiguration.describe(
    "Git integration settings",
  ).nullish(),
  "purviewConfiguration": PurviewConfiguration.describe("Purview Configuration")
    .nullish(),
  "adlaResourceId": z.string().describe("The ADLA resource ID.").nullish(),
  "publicNetworkAccess": z.string().describe(
    "Enable or Disable public network access to workspace",
  ).nullish(),
  "cspWorkspaceAdminProperties": CspWorkspaceAdminProperties.describe(
    "Initial workspace AAD admin properties for a CSP subscription",
  ).nullish(),
  "settings": z.record(z.string(), z.unknown().nullable()).describe(
    "Workspace settings",
  ).nullish(),
  "azureADOnlyAuthentication": z.boolean().describe(
    "Enable or Disable AzureADOnlyAuthentication on All Workspace subresource",
  ).nullish(),
  "trustedServiceBypassEnabled": z.boolean().describe(
    "Is trustedServiceBypassEnabled for the workspace",
  ).nullish(),
});

const UserAssignedManagedIdentity = z.looseObject({
  "clientId": z.string().describe("The client ID.").nullish(),
  "principalId": z.string().describe("The principal ID.").nullish(),
});

const ManagedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the workspace managed identity",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the workspace managed identity",
  ).nullish(),
  "type": z.string().describe("The type of managed identity for the workspace")
    .nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedManagedIdentity.nullable(),
  ).describe("The user assigned managed identities.").nullish(),
});

const Workspace = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": WorkspaceProperties.describe("Workspace resource properties")
    .nullish(),
  "identity": ManagedIdentity.describe("Identity of the workspace").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": WorkspacePropertiesCreate.nullish(),
  "identity": ManagedIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedIdentityUpdate.nullish(),
  "properties": WorkspacePatchPropertiesUpdate.nullish(),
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
    "defaultDataLakeStorage": DataLakeStorageAccountDetailsInput.describe(
      "Workspace default data lake storage account details",
    ).nullish(),
    "sqlAdministratorLoginPassword": z.string().meta({ sensitive: true })
      .describe("SQL administrator login password").nullish(),
    "managedResourceGroupName": z.string().describe(
      "Workspace managed resource group. The resource group name uniquely identifies the resource group within the user subscriptionId. The resource group name must be no longer than 90 characters long, and must be alphanumeric characters (Char.IsLetterOrDigit()) and '-', '_', '(', ')' and'.'. Note that the name cannot end with '.' Set at create; cannot change.",
    ).nullish(),
    "sqlAdministratorLogin": z.string().describe(
      "Login for workspace SQL active directory administrator",
    ).nullish(),
    "virtualNetworkProfile": VirtualNetworkProfileInput.describe(
      "Virtual Network profile",
    ).nullish(),
    "managedVirtualNetwork": z.string().describe(
      "Setting this to 'default' will ensure that all compute for this workspace is in a virtual network managed on behalf of the user.",
    ).nullish(),
    "privateEndpointConnections": z.array(PrivateEndpointConnectionInput)
      .describe("Private endpoint connections to the workspace").nullish(),
    "encryption": EncryptionDetailsInput.describe(
      "The encryption details of the workspace",
    ).nullish(),
    "managedVirtualNetworkSettings": ManagedVirtualNetworkSettingsInput
      .describe("Managed Virtual Network Settings").nullish(),
    "workspaceRepositoryConfiguration": WorkspaceRepositoryConfigurationInput
      .describe("Git integration settings").nullish(),
    "purviewConfiguration": PurviewConfigurationInput.describe(
      "Purview Configuration",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Enable or Disable public network access to workspace Known values: Enabled, Disabled.",
    ).nullish(),
    "cspWorkspaceAdminProperties": CspWorkspaceAdminPropertiesInput.describe(
      "Initial workspace AAD admin properties for a CSP subscription",
    ).nullish(),
    "azureADOnlyAuthentication": z.boolean().describe(
      "Enable or Disable AzureADOnlyAuthentication on All Workspace subresource",
    ).nullish(),
    "trustedServiceBypassEnabled": z.boolean().describe(
      "Is trustedServiceBypassEnabled for the workspace",
    ).nullish(),
  }).describe("Workspace resource properties").nullish(),
  "identity": ManagedIdentityInput.describe("Identity of the workspace")
    .nullish(),
});

/** Swamp extension model for Microsoft.Synapse/workspaces. Registered at `@swamp/azure/synapse/workspace`. */
export const model = {
  type: "@swamp/azure/synapse/workspace",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: listByWorkspace, workspaceTrustedServiceByPassConfigurationCreateOrUpdate",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
      description: "Microsoft.Synapse/workspaces as last read from Azure",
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
      description: "Gets a workspace",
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
      description: "Updates a workspace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a workspace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "workspaceCheckDefaultStorageAccountStatusCreate": {
      description: "Check Default Storage Account Status",
      arguments: z.object({
        "body": z.unknown().describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["workspaceCheckDefaultStorageAccountStatusCreate"],
          "workspaceCheckDefaultStorageAccountStatusCreate",
          args,
          true,
        ),
    },
    "replaceAll": {
      description: "Replaces firewall rules",
      arguments: z.object({
        "ipFirewallRules": z.record(
          z.string(),
          IpFirewallRulePropertiesInput.nullable(),
        ).describe("IP firewall rule properties").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replaceAll"],
          "replaceAll",
          args,
          true,
        ),
    },
    "scopePoolsListByWorkspaceGet": {
      description: "Gets a list of scope pools",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["scopePoolsListByWorkspaceGet"],
          "scopePoolsListByWorkspaceGet",
          args,
          false,
        ),
    },
    "workspaceManagedSqlServerUsagesList": {
      description:
        "Get list of server usages metric for workspace managed sql server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["workspaceManagedSqlServerUsagesList"],
          "workspaceManagedSqlServerUsagesList",
          args,
          false,
        ),
    },
    "listByWorkspace": {
      description: "List all Kusto pools",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByWorkspace"],
          "listByWorkspace",
          args,
          false,
        ),
    },
    "workspaceTrustedServiceByPassConfigurationCreateOrUpdate": {
      description: "Create or update Trusted Service By Pass Configuration",
      arguments: z.object({
        "body": z.unknown().describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["workspaceTrustedServiceByPassConfigurationCreateOrUpdate"],
          "workspaceTrustedServiceByPassConfigurationCreateOrUpdate",
          args,
          true,
        ),
    },
  },
};
