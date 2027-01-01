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

// Auto-generated extension model for @swamp/azure/purview/account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Purview/accounts.
 *
 * Account resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Purview/accounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
      "2021-07-01",
      "2020-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Purview/accounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
      "2021-07-01",
      "2020-12-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Purview/accounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
      "2021-07-01",
      "2020-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Purview/accounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
      "2021-07-01",
      "2020-12-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Purview/accounts",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
      "2021-07-01",
      "2020-12-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Purview/accounts",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
      "2021-07-01",
      "2020-12-01-preview",
    ],
  },
  "addRootCollectionAdmin": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Purview/accounts/{accountName}/addRootCollectionAdmin",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "objectId",
        "wire": "objectId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
      "2021-07-01",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Purview/accounts/{accountName}/listkeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
      "2021-07-01",
      "2020-12-01-preview",
    ],
  },
  "accountGet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Purview/accounts/{accountName}/listFeatures",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "features",
        "wire": "features",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
    ],
  },
  "accountsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Purview/accounts/{accountName}/ingestionPrivateEndpointConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
    ],
  },
  "updateStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Purview/accounts/{accountName}/ingestionPrivateEndpointConnectionStatus",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "privateEndpointId",
        "wire": "privateEndpointId",
      },
      {
        "arg": "status",
        "wire": "status",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Purview",
    "resourceType": "accounts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Purview/accounts/{accountName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "name",
    },
    "knownApiVersions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
      "2021-07-01",
      "2020-12-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties",
        "2021-07-01",
        null,
      ],
      [
        "properties.cloudConnectors",
        "2021-07-01",
        null,
      ],
      [
        "properties.ingestionStorage",
        "2023-05-01-preview",
        null,
      ],
      [
        "properties.ingestionStorage.publicNetworkAccess",
        "2023-05-01-preview",
        null,
      ],
      [
        "properties.managedEventHubState",
        "2021-12-01",
        null,
      ],
      [
        "properties.managedResourceGroupName",
        "2021-07-01",
        null,
      ],
      [
        "properties.managedResourcesPublicNetworkAccess",
        "2021-12-01",
        null,
      ],
      [
        "properties.mergeInfo",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-07-01",
        null,
      ],
      [
        "properties.tenantEndpointState",
        "2024-04-01-preview",
        null,
      ],
      [
        "tags",
        "2021-07-01",
        null,
      ],
      [
        "location",
        "2021-07-01",
        null,
      ],
      [
        "identity",
        "2021-07-01",
        null,
      ],
      [
        "identity.type",
        "2021-07-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-07-01",
        null,
      ],
      [
        "sku",
        "2024-04-01-preview",
        null,
      ],
      [
        "sku.capacity",
        "2024-04-01-preview",
        null,
      ],
      [
        "sku.name",
        "2024-04-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CloudConnectorsInput: z.ZodType = z.object({});

const IngestionStorageInput: z.ZodType = z.object({
  "publicNetworkAccess": z.string().describe(
    "Gets or sets the public network access setting Known values: NotSpecified, Enabled, Disabled.",
  ).nullish(),
});

const AccountMergeInfoInput: z.ZodType = z.object({});

const AccountPropertiesInput: z.ZodType = z.object({
  "cloudConnectors": CloudConnectorsInput.describe(
    "External Cloud Service connectors",
  ).nullish(),
  "ingestionStorage": IngestionStorageInput.describe(
    "Ingestion Storage Account Info",
  ).nullish(),
  "managedEventHubState": z.string().describe(
    "Gets or sets the state of managed eventhub. If enabled managed eventhub will be created, if disabled the managed eventhub will be removed. Known values: NotSpecified, Disabled, Enabled.",
  ).nullish(),
  "managedResourceGroupName": z.string().describe(
    "Gets or sets the managed resource group name Set at create; cannot change.",
  ).nullish(),
  "managedResourcesPublicNetworkAccess": z.string().describe(
    "Gets or sets the public network access for managed resources. Known values: NotSpecified, Enabled, Disabled.",
  ).nullish(),
  "mergeInfo": AccountMergeInfoInput.describe("Gets or sets the Merge Info.")
    .nullish(),
  "publicNetworkAccess": z.string().describe(
    "Gets or sets the public network access. Known values: NotSpecified, Enabled, Disabled.",
  ).nullish(),
  "tenantEndpointState": z.string().describe(
    "Gets or sets the state of tenant endpoint. Known values: NotSpecified, Disabled, Enabled.",
  ).nullish(),
});

const UserAssignedIdentityInput: z.ZodType = z.object({});

const IdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "Identity Type Known values: None, SystemAssigned, SystemAssigned,UserAssigned.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe("User Assigned Identities").nullish(),
});

const AccountSkuInput: z.ZodType = z.object({
  "capacity": z.number().int().describe("Gets or sets the sku capacity.")
    .nullish(),
  "name": z.string().describe(
    "Gets or sets the sku name. Known values: Standard, Free.",
  ).nullish(),
});

const CloudConnectorsCreate: z.ZodType = z.object({});

const IngestionStorageCreate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
});

const AccountMergeInfoCreate: z.ZodType = z.object({});

const AccountPropertiesCreate: z.ZodType = z.object({
  "cloudConnectors": CloudConnectorsCreate.nullish(),
  "ingestionStorage": IngestionStorageCreate.nullish(),
  "managedEventHubState": z.string().nullish(),
  "managedResourceGroupName": z.string().nullish(),
  "managedResourcesPublicNetworkAccess": z.string().nullish(),
  "mergeInfo": AccountMergeInfoCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "tenantEndpointState": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const AccountSkuCreate: z.ZodType = z.object({
  "capacity": z.number().int().nullish(),
  "name": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
});

const CloudConnectorsUpdate: z.ZodType = z.object({});

const IngestionStorageUpdate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
});

const AccountMergeInfoUpdate: z.ZodType = z.object({});

const AccountPropertiesUpdate: z.ZodType = z.object({
  "cloudConnectors": CloudConnectorsUpdate.nullish(),
  "ingestionStorage": IngestionStorageUpdate.nullish(),
  "managedEventHubState": z.string().nullish(),
  "managedResourcesPublicNetworkAccess": z.string().nullish(),
  "mergeInfo": AccountMergeInfoUpdate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "tenantEndpointState": z.string().nullish(),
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

const ErrorModel: z.ZodType = z.looseObject({
  "code": z.string().describe("Gets or sets the code.").nullish(),
  "details": z.array(z.lazy(() => ErrorModel)).describe(
    "Gets or sets the details.",
  ).nullish(),
  "message": z.string().describe("Gets or sets the messages.").nullish(),
  "target": z.string().describe("Gets or sets the target.").nullish(),
});

const AccountStatusErrorDetails: z.ZodType = z.looseObject({
  "code": z.string().describe("Gets or sets the code.").nullish(),
  "details": z.array(ErrorModel).describe("Gets or sets the details.")
    .nullish(),
  "message": z.string().describe("Gets or sets the messages.").nullish(),
  "target": z.string().describe("Gets or sets the target.").nullish(),
});

const AccountPropertiesAccountStatus: z.ZodType = z.looseObject({
  "accountProvisioningState": z.string().describe(
    "Gets the account status code.",
  ).nullish(),
  "errorDetails": AccountStatusErrorDetails.describe(
    "Gets the account error details.",
  ).nullish(),
});

const CloudConnectors: z.ZodType = z.looseObject({
  "awsExternalId": z.string().describe(
    "AWS external identifier.\nConfigured in AWS to allow use of the role arn used for scanning",
  ).nullish(),
});

const AccountPropertiesEndpoints: z.ZodType = z.looseObject({
  "catalog": z.string().describe("Gets the catalog endpoint.").nullish(),
  "scan": z.string().describe("Gets the scan endpoint.").nullish(),
});

const IngestionStorage: z.ZodType = z.looseObject({
  "id": z.string().describe("Gets or sets the Id.").nullish(),
  "primaryEndpoint": z.string().describe("Gets or sets the primary endpoint.")
    .nullish(),
  "publicNetworkAccess": z.string().describe(
    "Gets or sets the public network access setting",
  ).nullish(),
});

const AccountPropertiesManagedResources: z.ZodType = z.looseObject({
  "eventHubNamespace": z.string().describe(
    "Gets the managed event hub namespace resource identifier.",
  ).nullish(),
  "resourceGroup": z.string().describe(
    "Gets the managed resource group resource identifier. This resource group will host resource dependencies for the account.",
  ).nullish(),
  "storageAccount": z.string().describe(
    "Gets the managed storage account resource identifier.",
  ).nullish(),
});

const AccountMergeInfo: z.ZodType = z.looseObject({
  "accountLocation": z.string().describe(
    "The account location of the *other* account in the merge operation.",
  ).nullish(),
  "accountName": z.string().describe(
    "The account name of the *other* account in the merge operation.",
  ).nullish(),
  "accountResourceGroupName": z.string().describe(
    "The resource group name of the *other* account in the merge operation.",
  ).nullish(),
  "accountSubscriptionId": z.string().describe(
    "The subscription id of the *other* account in the merge operation.",
  ).nullish(),
  "deprovisioned": z.boolean().describe(
    "The deprovisioned status of the account.\nOnly applicable for the secondary account.",
  ).nullish(),
  "mergeStatus": z.string().describe("The status of the merge operation.")
    .nullish(),
  "typeOfAccount": z.string().describe(
    "The account's type for the merge operation.",
  ).nullish(),
});

const PrivateEndpoint: z.ZodType = z.looseObject({
  "id": z.string().describe("The private endpoint identifier.").nullish(),
});

const PrivateLinkServiceConnectionState: z.ZodType = z.looseObject({
  "actionsRequired": z.string().describe("The required actions.").nullish(),
  "description": z.string().describe("The description.").nullish(),
  "status": z.string().describe("The status.").nullish(),
});

const PrivateEndpointConnectionProperties: z.ZodType = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe(
    "The private endpoint information.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("The private link service connection state.").nullish(),
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
});

const PrivateEndpointConnection: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the private endpoint connection.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "The connection identifier.",
  ).nullish(),
});

const AccountProperties: z.ZodType = z.looseObject({
  "accountStatus": AccountPropertiesAccountStatus.describe(
    "Gets or sets the status of the account.",
  ).nullish(),
  "cloudConnectors": CloudConnectors.describe(
    "External Cloud Service connectors",
  ).nullish(),
  "createdAt": z.string().describe(
    "Gets the time at which the entity was created.",
  ).nullish(),
  "createdBy": z.string().describe("Gets the creator of the entity.").nullish(),
  "createdByObjectId": z.string().describe(
    "Gets the creators of the entity's object id.",
  ).nullish(),
  "defaultDomain": z.string().describe(
    "Gets the default domain in the account.",
  ).nullish(),
  "endpoints": AccountPropertiesEndpoints.describe(
    "The URIs that are the public endpoints of the account.",
  ).nullish(),
  "friendlyName": z.string().describe("Gets or sets the friendly name.")
    .nullish(),
  "ingestionStorage": IngestionStorage.describe(
    "Ingestion Storage Account Info",
  ).nullish(),
  "managedEventHubState": z.string().describe(
    "Gets or sets the state of managed eventhub. If enabled managed eventhub will be created, if disabled the managed eventhub will be removed.",
  ).nullish(),
  "managedResourceGroupName": z.string().describe(
    "Gets or sets the managed resource group name",
  ).nullish(),
  "managedResources": AccountPropertiesManagedResources.describe(
    "Gets the resource identifiers of the managed resources.",
  ).nullish(),
  "managedResourcesPublicNetworkAccess": z.string().describe(
    "Gets or sets the public network access for managed resources.",
  ).nullish(),
  "mergeInfo": AccountMergeInfo.describe("Gets or sets the Merge Info.")
    .nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "Gets the private endpoint connections information.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Gets or sets the state of the provisioning.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Gets or sets the public network access.",
  ).nullish(),
  "tenantEndpointState": z.string().describe(
    "Gets or sets the state of tenant endpoint.",
  ).nullish(),
});

const UserAssignedIdentity: z.ZodType = z.looseObject({
  "clientId": z.string().describe("Gets or Sets Client ID").nullish(),
  "principalId": z.string().describe("Gets or Sets Principal ID").nullish(),
});

const Identity: z.ZodType = z.looseObject({
  "principalId": z.string().describe("Service principal object Id").nullish(),
  "tenantId": z.string().describe("Tenant Id").nullish(),
  "type": z.string().describe("Identity Type").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe("User Assigned Identities").nullish(),
});

const AccountSku: z.ZodType = z.looseObject({
  "capacity": z.number().int().describe("Gets or sets the sku capacity.")
    .nullish(),
  "name": z.string().describe("Gets or sets the sku name.").nullish(),
});

const Account: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the account.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AccountProperties.describe("The account properties").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "identity": Identity.describe("The Managed Identity of the resource")
    .nullish(),
  "sku": AccountSku.describe("Gets or sets the Sku.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AccountPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "identity": IdentityCreate.nullish(),
  "sku": AccountSkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": IdentityUpdate.nullish(),
  "properties": AccountPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the account (path parameter accountName).",
  ).optional(),
  "properties": AccountPropertiesInput.describe("The account properties")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "identity": IdentityInput.describe("The Managed Identity of the resource")
    .nullish(),
  "sku": AccountSkuInput.describe("Gets or sets the Sku.").nullish(),
});

/** Swamp extension model for Microsoft.Purview/accounts. Registered at `@swamp/azure/purview/account`. */
export const model = {
  type: "@swamp/azure/purview/account",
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
      description: "Microsoft.Purview/accounts as last read from Azure",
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
      description: "Get an account",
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
      description: "Updates an account",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an account resource",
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
        "$skipToken": z.string().describe("The skip token.").optional(),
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
    "addRootCollectionAdmin": {
      description:
        "Add the administrator for root collection associated with this account.",
      arguments: z.object({
        "objectId": z.string().describe(
          "Gets or sets the object identifier of the admin.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addRootCollectionAdmin"],
          "addRootCollectionAdmin",
          args,
          true,
        ),
    },
    "listKeys": {
      description: "List the authorization keys associated with this account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listKeys"],
          "listKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "accountGet": {
      description: "Gets details from a list of feature names.",
      arguments: z.object({
        "features": z.array(z.string()).describe("Set of features").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["accountGet"],
          "accountGet",
          args,
          true,
        ),
    },
    "accountsList": {
      description: "Lists all ingestion private endpoint connections",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["accountsList"],
          "accountsList",
          args,
          false,
        ),
    },
    "updateStatus": {
      description: "Update ingestion private endpoint connection status",
      arguments: z.object({
        "privateEndpointId": z.string().describe(
          "The private endpoint resource identifier.",
        ).nullish(),
        "status": z.string().describe("The private endpoint connection status.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateStatus"],
          "updateStatus",
          args,
          true,
        ),
    },
  },
};
