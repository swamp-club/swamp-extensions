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

// Auto-generated extension model for @swamp/azure/videoindexer/account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.VideoIndexer/accounts.
 *
 * Gets the properties of an Azure Video Indexer account.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VideoIndexer/accounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2025-01-01",
      "2024-09-23-preview",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2024-01-01",
      "2022-08-01",
      "2022-07-20-preview",
      "2022-04-13-preview",
      "2021-11-10-preview",
      "2021-10-27-preview",
      "2021-10-18-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VideoIndexer/accounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2025-01-01",
      "2024-09-23-preview",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2024-01-01",
      "2022-08-01",
      "2022-07-20-preview",
      "2022-04-13-preview",
      "2021-11-10-preview",
      "2021-10-27-preview",
      "2021-10-18-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VideoIndexer/accounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2025-01-01",
      "2024-09-23-preview",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2024-01-01",
      "2022-08-01",
      "2022-07-20-preview",
      "2022-04-13-preview",
      "2021-11-10-preview",
      "2021-10-27-preview",
      "2021-10-18-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VideoIndexer/accounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2025-01-01",
      "2024-09-23-preview",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2024-01-01",
      "2022-08-01",
      "2022-07-20-preview",
      "2022-04-13-preview",
      "2021-11-10-preview",
      "2021-10-27-preview",
      "2021-10-18-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VideoIndexer/accounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2025-01-01",
      "2024-09-23-preview",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2024-01-01",
      "2022-08-01",
      "2022-07-20-preview",
      "2022-04-13-preview",
      "2021-11-10-preview",
      "2021-10-27-preview",
      "2021-10-18-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.VideoIndexer/accounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2025-01-01",
      "2024-09-23-preview",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2024-01-01",
      "2022-08-01",
      "2022-07-20-preview",
      "2022-04-13-preview",
      "2021-11-10-preview",
      "2021-10-27-preview",
      "2021-10-18-preview",
    ],
  },
  "accessToken": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VideoIndexer/accounts/{accountName}/generateAccessToken",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "permissionType",
        "wire": "permissionType",
      },
      {
        "arg": "scope",
        "wire": "scope",
      },
      {
        "arg": "videoId",
        "wire": "videoId",
      },
      {
        "arg": "projectId",
        "wire": "projectId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2025-01-01",
      "2024-09-23-preview",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2024-01-01",
      "2022-08-01",
      "2022-07-20-preview",
      "2022-04-13-preview",
      "2021-11-10-preview",
      "2021-10-27-preview",
      "2021-10-18-preview",
    ],
  },
  "extensionAccessToken": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VideoIndexer/accounts/{accountName}/generateExtensionAccessToken",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "permissionType",
        "wire": "permissionType",
      },
      {
        "arg": "scope",
        "wire": "scope",
      },
      {
        "arg": "extensionId",
        "wire": "extensionId",
      },
      {
        "arg": "videoId",
        "wire": "videoId",
      },
      {
        "arg": "tokenLifetimeInSeconds",
        "wire": "tokenLifetimeInSeconds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2025-03-01",
    ],
  },
  "extensionRestrictedViewerAccessToken": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VideoIndexer/accounts/{accountName}/generateExtensionRestrictedViewerAccessToken",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "scope",
        "wire": "scope",
      },
      {
        "arg": "extensionId",
        "wire": "extensionId",
      },
      {
        "arg": "videoId",
        "wire": "videoId",
      },
      {
        "arg": "tokenLifetimeInSeconds",
        "wire": "tokenLifetimeInSeconds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2025-03-01",
    ],
  },
  "restrictedViewerAccessToken": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VideoIndexer/accounts/{accountName}/generateRestrictedViewerAccessToken",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "scope",
        "wire": "scope",
      },
      {
        "arg": "videoId",
        "wire": "videoId",
      },
      {
        "arg": "projectId",
        "wire": "projectId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2025-01-01",
      "2024-09-23-preview",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2024-01-01",
      "2022-07-20-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.VideoIndexer",
    "resourceType": "accounts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VideoIndexer/accounts/{accountName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "name",
    },
    "knownApiVersions": [
      "2025-04-01",
      "2025-03-01",
      "2025-01-01",
      "2024-09-23-preview",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2024-01-01",
      "2022-08-01",
      "2022-07-20-preview",
      "2022-04-13-preview",
      "2021-11-10-preview",
      "2021-10-27-preview",
      "2021-10-18-preview",
    ],
    "fieldVersions": [
      [
        "tags",
        "2022-08-01",
        null,
      ],
      [
        "location",
        "2022-08-01",
        null,
      ],
      [
        "properties",
        "2022-08-01",
        null,
      ],
      [
        "properties.accountId",
        "2022-08-01",
        null,
      ],
      [
        "properties.storageServices",
        "2024-01-01",
        null,
      ],
      [
        "properties.storageServices.resourceId",
        "2024-01-01",
        null,
      ],
      [
        "properties.storageServices.userAssignedIdentity",
        "2024-01-01",
        null,
      ],
      [
        "properties.openAiServices",
        "2025-01-01",
        null,
      ],
      [
        "properties.openAiServices.resourceId",
        "2025-01-01",
        null,
      ],
      [
        "properties.openAiServices.userAssignedIdentity",
        "2025-01-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2025-04-01",
        null,
      ],
      [
        "properties.privateEndpointConnections",
        "2025-04-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties",
        "2025-04-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateEndpoint",
        "2025-04-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState",
        "2025-04-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.status",
        "2025-04-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.description",
        "2025-04-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.actionsRequired",
        "2025-04-01",
        null,
      ],
      [
        "identity",
        "2022-08-01",
        null,
      ],
      [
        "identity.type",
        "2022-08-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const StorageServicesForPutRequestInput = z.object({
  "resourceId": z.string().describe("The storage services resource id")
    .nullish(),
  "userAssignedIdentity": z.string().describe(
    "The user assigned identity to be used to grant permissions",
  ).nullish(),
});

const OpenAiServicesForPutRequestInput = z.object({
  "resourceId": z.string().describe("The openAi services resource id")
    .nullish(),
  "userAssignedIdentity": z.string().describe(
    "The user assigned identity to be used to grant permissions",
  ).nullish(),
});

const PrivateEndpointInput = z.object({});

const PrivateLinkServiceConnectionStateInput = z.object({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service. Known values: Pending, Approved, Rejected.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionPropertiesInput = z.object({
  "privateEndpoint": PrivateEndpointInput.describe(
    "The private endpoint resource.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateInput
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ),
});

const PrivateEndpointConnectionInput = z.object({
  "properties": PrivateEndpointConnectionPropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
});

const AccountPropertiesForPutRequestInput = z.object({
  "accountId": z.string().describe(
    "The account's data-plane ID. This can be set only when connecting an existing classic account",
  ).nullish(),
  "storageServices": StorageServicesForPutRequestInput.describe(
    "The storage services details",
  ).nullish(),
  "openAiServices": OpenAiServicesForPutRequestInput.describe(
    "The openAi services details",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether or not public network access is allowed for the account. Known values: Enabled, Disabled.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionInput)
    .describe(
      "List of private endpoint connections associated with the account.",
    ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed). Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const StorageServicesForPutRequestCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const OpenAiServicesForPutRequestCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const PrivateEndpointCreate: z.ZodType = z.object({});

const PrivateLinkServiceConnectionStateCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
  "actionsRequired": z.string().nullish(),
});

const PrivateEndpointConnectionPropertiesCreate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointCreate.nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateCreate
    .nullish(),
});

const PrivateEndpointConnectionCreate: z.ZodType = z.object({
  "properties": PrivateEndpointConnectionPropertiesCreate.nullish(),
});

const AccountPropertiesForPutRequestCreate: z.ZodType = z.object({
  "accountId": z.string().nullish(),
  "storageServices": StorageServicesForPutRequestCreate.nullish(),
  "openAiServices": OpenAiServicesForPutRequestCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionCreate)
    .nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const StorageServicesForPatchRequestUpdate: z.ZodType = z.object({
  "userAssignedIdentity": z.string().nullish(),
});

const OpenAiServicesForPatchRequestUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const PrivateEndpointUpdate: z.ZodType = z.object({});

const PrivateLinkServiceConnectionStateUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
  "actionsRequired": z.string().nullish(),
});

const PrivateEndpointConnectionPropertiesUpdate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointUpdate.nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateUpdate
    .nullish(),
});

const PrivateEndpointConnectionUpdate: z.ZodType = z.object({
  "properties": PrivateEndpointConnectionPropertiesUpdate.nullish(),
});

const AccountPropertiesForPatchRequestUpdate: z.ZodType = z.object({
  "storageServices": StorageServicesForPatchRequestUpdate.nullish(),
  "openAiServices": OpenAiServicesForPatchRequestUpdate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionUpdate)
    .nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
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

const StorageServicesForPutRequest = z.looseObject({
  "resourceId": z.string().describe("The storage services resource id")
    .nullish(),
  "userAssignedIdentity": z.string().describe(
    "The user assigned identity to be used to grant permissions",
  ).nullish(),
});

const OpenAiServicesForPutRequest = z.looseObject({
  "resourceId": z.string().describe("The openAi services resource id")
    .nullish(),
  "userAssignedIdentity": z.string().describe(
    "The user assigned identity to be used to grant permissions",
  ).nullish(),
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

const AccountPropertiesForPutRequest = z.looseObject({
  "tenantId": z.string().describe("The account's tenant id").nullish(),
  "accountId": z.string().describe(
    "The account's data-plane ID. This can be set only when connecting an existing classic account",
  ).nullish(),
  "accountName": z.string().describe("The account's name").nullish(),
  "storageServices": StorageServicesForPutRequest.describe(
    "The storage services details",
  ).nullish(),
  "openAiServices": OpenAiServicesForPutRequest.describe(
    "The openAi services details",
  ).nullish(),
  "totalSecondsIndexed": z.number().int().describe(
    "An integer representing the total seconds that have been indexed on the account",
  ).nullish(),
  "totalMinutesIndexed": z.number().int().describe(
    "An integer representing the total minutes that have been indexed on the account",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether or not public network access is allowed for the account.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connections associated with the account.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Gets the status of the account at the time the operation was called.",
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
    "Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed).",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const Account = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "The system meta data relating to this resource.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": AccountPropertiesForPutRequest.describe(
    "List of account properties",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "Managed service identity (system assigned and/or user assigned identities)",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AccountPropertiesForPutRequestCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AccountPropertiesForPatchRequestUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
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
    "Name of the account (path parameter accountName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "accountId": z.string().describe(
      "The account's data-plane ID. This can be set only when connecting an existing classic account",
    ).nullish(),
    "storageServices": z.object({
      "resourceId": z.string().describe("The storage services resource id")
        .nullish(),
      "userAssignedIdentity": z.string().describe(
        "The user assigned identity to be used to grant permissions",
      ).nullish(),
    }).describe("The storage services details").nullish(),
    "openAiServices": z.object({
      "resourceId": z.string().describe("The openAi services resource id")
        .nullish(),
      "userAssignedIdentity": z.string().describe(
        "The user assigned identity to be used to grant permissions",
      ).nullish(),
    }).describe("The openAi services details").nullish(),
    "publicNetworkAccess": z.string().describe(
      "Whether or not public network access is allowed for the account. Known values: Enabled, Disabled.",
    ).nullish(),
    "privateEndpointConnections": z.array(PrivateEndpointConnectionInput)
      .describe(
        "List of private endpoint connections associated with the account.",
      ).nullish(),
  }).describe("List of account properties").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "Managed service identity (system assigned and/or user assigned identities)",
  ).nullish(),
});

/** Swamp extension model for Microsoft.VideoIndexer/accounts. Registered at `@swamp/azure/videoindexer/account`. */
export const model = {
  type: "@swamp/azure/videoindexer/account",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.VideoIndexer/accounts as last read from Azure",
      schema: Account,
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
      schema: Account,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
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
      description: "Gets the properties of an Azure Video Indexer account.",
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
      description:
        "Updates the properties of an existing Azure Video Indexer account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an Azure Video Indexer account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "accessToken": {
      description: "Generate an Azure Video Indexer access token.",
      arguments: z.object({
        "permissionType": z.string().describe(
          "The requested permission Known values: Contributor, Reader.",
        ).nullish(),
        "scope": z.string().describe(
          "The requested media type Known values: Video, Account, Project.",
        ).nullish(),
        "videoId": z.string().describe("The video ID").nullish(),
        "projectId": z.string().describe("The project ID").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["accessToken"],
          "accessToken",
          args,
          true,
          "secretResult",
        ),
    },
    "extensionAccessToken": {
      description: "Generate an Azure Video Indexer access token.",
      arguments: z.object({
        "permissionType": z.string().describe(
          "The requested permission Known values: Contributor, Reader.",
        ).nullish(),
        "scope": z.string().describe(
          "The requested media type Known values: Video, Account, Project.",
        ).nullish(),
        "extensionId": z.string().describe("The extension's resource ID")
          .nullish(),
        "videoId": z.string().describe("The video ID").nullish(),
        "tokenLifetimeInSeconds": z.number().int().describe(
          "Lifetime of the access token (in seconds). Default value: 3600 (1 hour), Max value: 43200 (12 hours). Setting this value is enabled for tokens in 'Video' scope.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["extensionAccessToken"],
          "extensionAccessToken",
          args,
          true,
          "secretResult",
        ),
    },
    "extensionRestrictedViewerAccessToken": {
      description:
        "Generate an Azure Video Indexer restricted viewer access token.",
      arguments: z.object({
        "scope": z.string().describe(
          "The requested media type Known values: Video, Account, Project.",
        ).nullish(),
        "extensionId": z.string().describe("The extension's resource ID")
          .nullish(),
        "videoId": z.string().describe("The video ID").nullish(),
        "tokenLifetimeInSeconds": z.number().int().describe(
          "Lifetime of the access token (in seconds). Default value: 3600 (1 hour), Max value: 43200 (12 hours). Setting this value is enabled for tokens in 'Video' scope.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["extensionRestrictedViewerAccessToken"],
          "extensionRestrictedViewerAccessToken",
          args,
          true,
          "secretResult",
        ),
    },
    "restrictedViewerAccessToken": {
      description:
        "Generate an Azure Video Indexer restricted viewer access token.",
      arguments: z.object({
        "scope": z.string().describe(
          "The requested media type Known values: Video, Account, Project.",
        ).nullish(),
        "videoId": z.string().describe("The video ID").nullish(),
        "projectId": z.string().describe("The project ID").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restrictedViewerAccessToken"],
          "restrictedViewerAccessToken",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
