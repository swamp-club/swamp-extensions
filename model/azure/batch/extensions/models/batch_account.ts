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

// Auto-generated extension model for @swamp/azure/batch/batch-account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Batch/batchAccounts.
 *
 * Contains information about an Azure Batch account.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
      "2017-01-01",
      "2015-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
      "2017-01-01",
      "2015-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
      "2017-01-01",
      "2015-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
      "2017-01-01",
      "2015-12-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
      "2017-01-01",
      "2015-12-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Batch/batchAccounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
      "2017-01-01",
      "2015-12-01",
    ],
  },
  "synchronizeAutoStorageKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/syncAutoStorageKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
      "2017-01-01",
      "2015-12-01",
    ],
  },
  "regenerateKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/regenerateKeys",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyName",
        "wire": "keyName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
      "2017-01-01",
      "2015-12-01",
    ],
  },
  "getKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
      "2017-01-01",
      "2015-12-01",
    ],
  },
  "listOutboundNetworkDependenciesEndpoints": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/outboundNetworkDependenciesEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Batch",
    "resourceType": "batchAccounts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
      "2017-01-01",
      "2015-12-01",
    ],
    "fieldVersions": [
      [
        "properties.autoStorage.authenticationMode",
        "2021-06-01",
        null,
      ],
      [
        "properties.autoStorage.nodeIdentityReference",
        "2021-06-01",
        null,
      ],
      [
        "properties.autoStorage.nodeIdentityReference.resourceId",
        "2021-06-01",
        null,
      ],
      [
        "properties.poolAllocationMode",
        "2017-01-01",
        null,
      ],
      [
        "properties.keyVaultReference",
        "2017-01-01",
        null,
      ],
      [
        "properties.keyVaultReference.id",
        "2017-01-01",
        null,
      ],
      [
        "properties.keyVaultReference.url",
        "2017-01-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2020-03-01",
        null,
      ],
      [
        "properties.networkProfile",
        "2022-06-01",
        null,
      ],
      [
        "properties.networkProfile.accountAccess",
        "2022-06-01",
        null,
      ],
      [
        "properties.networkProfile.accountAccess.defaultAction",
        "2022-06-01",
        null,
      ],
      [
        "properties.networkProfile.accountAccess.ipRules",
        "2022-06-01",
        null,
      ],
      [
        "properties.networkProfile.accountAccess.ipRules[].action",
        "2022-06-01",
        null,
      ],
      [
        "properties.networkProfile.accountAccess.ipRules[].value",
        "2022-06-01",
        null,
      ],
      [
        "properties.networkProfile.nodeManagementAccess",
        "2022-06-01",
        null,
      ],
      [
        "properties.networkProfile.nodeManagementAccess.defaultAction",
        "2022-06-01",
        null,
      ],
      [
        "properties.networkProfile.nodeManagementAccess.ipRules",
        "2022-06-01",
        null,
      ],
      [
        "properties.networkProfile.nodeManagementAccess.ipRules[].action",
        "2022-06-01",
        null,
      ],
      [
        "properties.networkProfile.nodeManagementAccess.ipRules[].value",
        "2022-06-01",
        null,
      ],
      [
        "properties.encryption",
        "2020-03-01",
        null,
      ],
      [
        "properties.encryption.keySource",
        "2020-03-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties",
        "2020-03-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.keyIdentifier",
        "2020-03-01",
        null,
      ],
      [
        "properties.allowedAuthenticationModes",
        "2021-06-01",
        null,
      ],
      [
        "identity",
        "2020-05-01",
        null,
      ],
      [
        "identity.type",
        "2020-05-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ComputeNodeIdentityReferenceInput = z.object({
  "resourceId": z.string().describe(
    "The ARM resource id of the user assigned identity.",
  ).nullish(),
});

const AutoStorageBasePropertiesInput = z.object({
  "storageAccountId": z.string().describe(
    "The resource ID of the storage account to be used for auto-storage account.",
  ),
  "authenticationMode": z.enum(["StorageKeys", "BatchAccountManagedIdentity"])
    .describe(
      "The authentication mode which the Batch service will use to manage the auto-storage account.",
    ).nullish(),
  "nodeIdentityReference": ComputeNodeIdentityReferenceInput.describe(
    "The identity referenced here must be assigned to pools which have compute nodes that need access to auto-storage.",
  ).nullish(),
});

const KeyVaultReferenceInput = z.object({
  "id": z.string().describe(
    "The resource ID of the Azure key vault associated with the Batch account.",
  ),
  "url": z.string().describe(
    "The URL of the Azure key vault associated with the Batch account.",
  ),
});

const IPRuleInput = z.object({
  "action": z.enum(["Allow"]).describe(
    "Action when client IP address is matched.",
  ),
  "value": z.string().describe(
    "IPv4 address, or IPv4 address range in CIDR format.",
  ),
});

const EndpointAccessProfileInput = z.object({
  "defaultAction": z.enum(["Allow", "Deny"]).describe(
    "Default action for endpoint access. It is only applicable when publicNetworkAccess is enabled.",
  ),
  "ipRules": z.array(IPRuleInput).describe(
    "Array of IP ranges to filter client IP address.",
  ).nullish(),
});

const NetworkProfileInput = z.object({
  "accountAccess": EndpointAccessProfileInput.describe(
    "Network access profile for batchAccount endpoint (Batch account data plane API).",
  ).nullish(),
  "nodeManagementAccess": EndpointAccessProfileInput.describe(
    "Network access profile for nodeManagement endpoint (Batch service managing compute nodes for Batch pools).",
  ).nullish(),
});

const KeyVaultPropertiesInput = z.object({
  "keyIdentifier": z.string().describe(
    "Full path to the secret with or without version. Example https://mykeyvault.vault.azure.net/keys/testkey/6e34a81fef704045975661e297a4c053. or https://mykeyvault.vault.azure.net/keys/testkey. To be usable the following prerequisites must be met:\n\nThe Batch Account has a System Assigned identity\nThe account identity has been granted Key/Get, Key/Unwrap and Key/Wrap permissions\nThe KeyVault has soft-delete and purge protection enabled",
  ).nullish(),
});

const EncryptionPropertiesInput = z.object({
  "keySource": z.enum(["Microsoft.Batch", "Microsoft.KeyVault"]).describe(
    "Type of the key source.",
  ).nullish(),
  "keyVaultProperties": KeyVaultPropertiesInput.describe(
    "Additional details when using Microsoft.KeyVault",
  ).nullish(),
});

const BatchAccountCreatePropertiesInput = z.object({
  "autoStorage": AutoStorageBasePropertiesInput.describe(
    "The properties related to the auto-storage account.",
  ).nullish(),
  "poolAllocationMode": z.enum(["BatchService", "UserSubscription"]).describe(
    "The pool allocation mode also affects how clients may authenticate to the Batch Service API. If the mode is BatchService, clients may authenticate using access keys or Microsoft Entra ID. If the mode is UserSubscription, clients must use Microsoft Entra ID. The default is BatchService.",
  ).nullish(),
  "keyVaultReference": KeyVaultReferenceInput.describe(
    "A reference to the Azure key vault associated with the Batch account.",
  ).nullish(),
  "publicNetworkAccess": z.enum(["Enabled", "Disabled", "SecuredByPerimeter"])
    .describe(
      "The network access type for operating on the resources in the Batch account.",
    ).nullish(),
  "networkProfile": NetworkProfileInput.describe(
    "The network profile only takes effect when publicNetworkAccess is enabled.",
  ).nullish(),
  "encryption": EncryptionPropertiesInput.describe(
    "Configures how customer data is encrypted inside the Batch account. By default, accounts are encrypted using a Microsoft managed key. For additional control, a customer-managed key can be used instead.",
  ).nullish(),
  "allowedAuthenticationModes": z.array(
    z.enum(["SharedKey", "AAD", "TaskAuthenticationToken"]),
  ).nullable().describe(
    "List of allowed authentication modes for the Batch account that can be used to authenticate with the data plane. This does not affect authentication with the control plane.",
  ).nullish(),
});

const UserAssignedIdentitiesInput = z.object({});

const BatchAccountIdentityInput = z.object({
  "type": z.enum(["SystemAssigned", "UserAssigned", "None"]).describe(
    "The type of identity used for the Batch account.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesInput.nullable(),
  ).describe("The list of user identities associated with the Batch account.")
    .nullish(),
});

const ComputeNodeIdentityReferenceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const AutoStorageBasePropertiesCreate: z.ZodType = z.object({
  "storageAccountId": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
  "nodeIdentityReference": ComputeNodeIdentityReferenceCreate.nullish(),
});

const KeyVaultReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "url": z.string().nullish(),
});

const IPRuleCreate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "value": z.string().nullish(),
});

const EndpointAccessProfileCreate: z.ZodType = z.object({
  "defaultAction": z.string().nullish(),
  "ipRules": z.array(IPRuleCreate).nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "accountAccess": EndpointAccessProfileCreate.nullish(),
  "nodeManagementAccess": EndpointAccessProfileCreate.nullish(),
});

const KeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyIdentifier": z.string().nullish(),
});

const EncryptionPropertiesCreate: z.ZodType = z.object({
  "keySource": z.string().nullish(),
  "keyVaultProperties": KeyVaultPropertiesCreate.nullish(),
});

const BatchAccountCreatePropertiesCreate: z.ZodType = z.object({
  "autoStorage": AutoStorageBasePropertiesCreate.nullish(),
  "poolAllocationMode": z.string().nullish(),
  "keyVaultReference": KeyVaultReferenceCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "networkProfile": NetworkProfileCreate.nullish(),
  "encryption": EncryptionPropertiesCreate.nullish(),
  "allowedAuthenticationModes": z.array(z.string()).nullable().nullish(),
});

const UserAssignedIdentitiesCreate: z.ZodType = z.object({});

const BatchAccountIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesCreate.nullable(),
  ).nullish(),
});

const ComputeNodeIdentityReferenceUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const AutoStorageBasePropertiesUpdate: z.ZodType = z.object({
  "storageAccountId": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
  "nodeIdentityReference": ComputeNodeIdentityReferenceUpdate.nullish(),
});

const KeyVaultPropertiesUpdate: z.ZodType = z.object({
  "keyIdentifier": z.string().nullish(),
});

const EncryptionPropertiesUpdate: z.ZodType = z.object({
  "keySource": z.string().nullish(),
  "keyVaultProperties": KeyVaultPropertiesUpdate.nullish(),
});

const IPRuleUpdate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "value": z.string().nullish(),
});

const EndpointAccessProfileUpdate: z.ZodType = z.object({
  "defaultAction": z.string().nullish(),
  "ipRules": z.array(IPRuleUpdate).nullish(),
});

const NetworkProfileUpdate: z.ZodType = z.object({
  "accountAccess": EndpointAccessProfileUpdate.nullish(),
  "nodeManagementAccess": EndpointAccessProfileUpdate.nullish(),
});

const BatchAccountUpdatePropertiesUpdate: z.ZodType = z.object({
  "autoStorage": AutoStorageBasePropertiesUpdate.nullish(),
  "encryption": EncryptionPropertiesUpdate.nullish(),
  "allowedAuthenticationModes": z.array(z.string()).nullable().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "networkProfile": NetworkProfileUpdate.nullish(),
});

const UserAssignedIdentitiesUpdate: z.ZodType = z.object({});

const BatchAccountIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesUpdate.nullable(),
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

const KeyVaultReference = z.looseObject({
  "id": z.string().describe(
    "The resource ID of the Azure key vault associated with the Batch account.",
  ).nullish(),
  "url": z.string().describe(
    "The URL of the Azure key vault associated with the Batch account.",
  ).nullish(),
});

const IPRule = z.looseObject({
  "action": z.string().describe("Action when client IP address is matched.")
    .nullish(),
  "value": z.string().describe(
    "IPv4 address, or IPv4 address range in CIDR format.",
  ).nullish(),
});

const EndpointAccessProfile = z.looseObject({
  "defaultAction": z.string().describe(
    "Default action for endpoint access. It is only applicable when publicNetworkAccess is enabled.",
  ).nullish(),
  "ipRules": z.array(IPRule).describe(
    "Array of IP ranges to filter client IP address.",
  ).nullish(),
});

const NetworkProfile = z.looseObject({
  "accountAccess": EndpointAccessProfile.describe(
    "Network access profile for batchAccount endpoint (Batch account data plane API).",
  ).nullish(),
  "nodeManagementAccess": EndpointAccessProfile.describe(
    "Network access profile for nodeManagement endpoint (Batch service managing compute nodes for Batch pools).",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe(
    "The ARM resource identifier of the private endpoint. This is of the form /subscriptions/{subscription}/resourceGroups/{group}/providers/Microsoft.Network/privateEndpoints/{privateEndpoint}.",
  ).nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe(
    "The status of the Batch private endpoint connection",
  ).nullish(),
  "description": z.string().describe(
    "Description of the private Connection state",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "Action required on the private connection state",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe(
    "The private endpoint of the private endpoint connection.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe(
    "The value has one and only one group id.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "The private link service connection state of the private endpoint connection.",
    ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The private endpoint connection name. This must be unique within the account.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "The properties associated with the private endpoint connection.",
  ).nullish(),
  "etag": z.string().describe(
    "The ETag of the resource, used for concurrency statements.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
});

const ComputeNodeIdentityReference = z.looseObject({
  "resourceId": z.string().describe(
    "The ARM resource id of the user assigned identity.",
  ).nullish(),
});

const AutoStorageProperties = z.looseObject({
  "storageAccountId": z.string().describe(
    "The resource ID of the storage account to be used for auto-storage account.",
  ).nullish(),
  "authenticationMode": z.string().describe(
    "The authentication mode which the Batch service will use to manage the auto-storage account.",
  ).nullish(),
  "nodeIdentityReference": ComputeNodeIdentityReference.describe(
    "The identity referenced here must be assigned to pools which have compute nodes that need access to auto-storage.",
  ).nullish(),
  "lastKeySync": z.string().describe(
    "The UTC time at which storage keys were last synchronized with the Batch account.",
  ).nullish(),
});

const KeyVaultProperties = z.looseObject({
  "keyIdentifier": z.string().describe(
    "Full path to the secret with or without version. Example https://mykeyvault.vault.azure.net/keys/testkey/6e34a81fef704045975661e297a4c053. or https://mykeyvault.vault.azure.net/keys/testkey. To be usable the following prerequisites must be met:\n\nThe Batch Account has a System Assigned identity\nThe account identity has been granted Key/Get, Key/Unwrap and Key/Wrap permissions\nThe KeyVault has soft-delete and purge protection enabled",
  ).nullish(),
});

const EncryptionProperties = z.looseObject({
  "keySource": z.string().describe("Type of the key source.").nullish(),
  "keyVaultProperties": KeyVaultProperties.describe(
    "Additional details when using Microsoft.KeyVault",
  ).nullish(),
});

const VirtualMachineFamilyCoreQuota = z.looseObject({
  "name": z.string().describe("The Virtual Machine family name.").nullish(),
  "coreQuota": z.number().int().describe(
    "The core quota for the VM family for the Batch account.",
  ).nullish(),
});

const BatchAccountProperties = z.looseObject({
  "accountEndpoint": z.string().describe(
    "The account endpoint used to interact with the Batch service.",
  ).nullish(),
  "nodeManagementEndpoint": z.string().describe(
    "The endpoint used by compute node to connect to the Batch node management service.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioned state of the resource",
  ).nullish(),
  "poolAllocationMode": z.string().describe(
    "The allocation mode for creating pools in the Batch account.",
  ).nullish(),
  "keyVaultReference": KeyVaultReference.describe(
    "Identifies the Azure key vault associated with a Batch account.",
  ).nullish(),
  "publicNetworkAccess": z.string().nullable().describe(
    "The network access type for operating on the resources in the Batch account.",
  ).nullish(),
  "networkProfile": NetworkProfile.nullable().describe(
    "The network profile only takes effect when publicNetworkAccess is enabled.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).nullable()
    .describe(
      "List of private endpoint connections associated with the Batch account",
    ).nullish(),
  "autoStorage": AutoStorageProperties.describe(
    "Contains information about the auto-storage account associated with a Batch account.",
  ).nullish(),
  "encryption": EncryptionProperties.describe(
    "Configures how customer data is encrypted inside the Batch account. By default, accounts are encrypted using a Microsoft managed key. For additional control, a customer-managed key can be used instead.",
  ).nullish(),
  "dedicatedCoreQuota": z.number().int().nullable().describe(
    "For accounts with PoolAllocationMode set to UserSubscription, quota is managed on the subscription so this value is not returned.",
  ).nullish(),
  "lowPriorityCoreQuota": z.number().int().nullable().describe(
    "For accounts with PoolAllocationMode set to UserSubscription, quota is managed on the subscription so this value is not returned.",
  ).nullish(),
  "dedicatedCoreQuotaPerVMFamily": z.array(VirtualMachineFamilyCoreQuota)
    .nullable().describe(
      "A list of the dedicated core quota per Virtual Machine family for the Batch account. For accounts with PoolAllocationMode set to UserSubscription, quota is managed on the subscription so this value is not returned.",
    ).nullish(),
  "dedicatedCoreQuotaPerVMFamilyEnforced": z.boolean().describe(
    "If this flag is true, dedicated core quota is enforced via both the dedicatedCoreQuotaPerVMFamily and dedicatedCoreQuota properties on the account. If this flag is false, dedicated core quota is enforced only via the dedicatedCoreQuota property on the account and does not consider Virtual Machine family.",
  ).nullish(),
  "poolQuota": z.number().int().describe(
    "The pool quota for the Batch account.",
  ).nullish(),
  "activeJobAndJobScheduleQuota": z.number().int().describe(
    "The active job and job schedule quota for the Batch account.",
  ).nullish(),
  "allowedAuthenticationModes": z.array(z.string()).nullable().describe(
    "List of allowed authentication modes for the Batch account that can be used to authenticate with the data plane. This does not affect authentication with the control plane.",
  ).nullish(),
});

const UserAssignedIdentities = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const BatchAccountIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of the Batch account. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id associated with the Batch account. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the Batch account.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentities.nullable(),
  ).describe("The list of user identities associated with the Batch account.")
    .nullish(),
});

const BatchAccount = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "A name for the Batch account which must be unique within the region. Batch account names must be between 3 and 24 characters in length and must use only numbers and lowercase letters. This name is used as part of the DNS name that is used to access the Batch service in the region in which the account is created. For example: http://accountname.region.batch.azure.com/.",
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
  "properties": BatchAccountProperties.describe(
    "The properties associated with the account.",
  ).nullish(),
  "identity": BatchAccountIdentity.describe(
    "The identity of the Batch account.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": BatchAccountCreatePropertiesCreate.nullish(),
  "identity": BatchAccountIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": BatchAccountUpdatePropertiesUpdate.nullish(),
  "identity": BatchAccountIdentityUpdate.nullish(),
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
    "Name of the batch-account (path parameter accountName).",
  ).optional(),
  "location": z.string().describe("The region in which to create the account.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The user-specified tags associated with the account.",
  ).nullish(),
  "properties": z.object({
    "autoStorage": AutoStorageBasePropertiesInput.describe(
      "The properties related to the auto-storage account.",
    ).nullish(),
    "poolAllocationMode": z.enum(["BatchService", "UserSubscription"]).describe(
      "The pool allocation mode also affects how clients may authenticate to the Batch Service API. If the mode is BatchService, clients may authenticate using access keys or Microsoft Entra ID. If the mode is UserSubscription, clients must use Microsoft Entra ID. The default is BatchService.",
    ).nullish(),
    "keyVaultReference": KeyVaultReferenceInput.describe(
      "A reference to the Azure key vault associated with the Batch account.",
    ).nullish(),
    "publicNetworkAccess": z.enum(["Enabled", "Disabled", "SecuredByPerimeter"])
      .describe(
        "The network access type for operating on the resources in the Batch account.",
      ).nullish(),
    "networkProfile": NetworkProfileInput.describe(
      "The network profile only takes effect when publicNetworkAccess is enabled.",
    ).nullish(),
    "encryption": EncryptionPropertiesInput.describe(
      "Configures how customer data is encrypted inside the Batch account. By default, accounts are encrypted using a Microsoft managed key. For additional control, a customer-managed key can be used instead.",
    ).nullish(),
    "allowedAuthenticationModes": z.array(
      z.enum(["SharedKey", "AAD", "TaskAuthenticationToken"]),
    ).nullable().describe(
      "List of allowed authentication modes for the Batch account that can be used to authenticate with the data plane. This does not affect authentication with the control plane.",
    ).nullish(),
  }).describe("The properties of the Batch account.").nullish(),
  "identity": BatchAccountIdentityInput.describe(
    "The identity of the Batch account.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Batch/batchAccounts. Registered at `@swamp/azure/batch/batch-account`. */
export const model = {
  type: "@swamp/azure/batch/batch-account",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Batch/batchAccounts as last read from Azure",
      schema: BatchAccount,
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
      description: "A batch-account found by list, named from its ARM ID",
      schema: BatchAccount,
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
        "Create the batch-account, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about the specified Batch account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the batch-account is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the properties of an existing Batch account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified Batch account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List batch-account resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "synchronizeAutoStorageKeys": {
      description:
        "Synchronizes access keys for the auto-storage account configured for the specified Batch account, only if storage key authentication is being used.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["synchronizeAutoStorageKeys"],
          "synchronizeAutoStorageKeys",
          args,
          true,
        ),
    },
    "regenerateKey": {
      description:
        "This operation applies only to Batch accounts with allowedAuthenticationModes containing 'SharedKey'. If the Batch account doesn't contain 'SharedKey' in its allowedAuthenticationMode, clients cannot use shared keys to authenticate, and must use another allowedAuthenticationModes instead. In this case, regenerating the keys will fail.",
      arguments: z.object({
        "keyName": z.enum(["Primary", "Secondary"]).describe(
          "The type of account key to regenerate.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateKey"],
          "regenerateKey",
          args,
          true,
          "secretResult",
        ),
    },
    "getKeys": {
      description:
        "This operation applies only to Batch accounts with allowedAuthenticationModes containing 'SharedKey'. If the Batch account doesn't contain 'SharedKey' in its allowedAuthenticationMode, clients cannot use shared keys to authenticate, and must use another allowedAuthenticationModes instead. In this case, getting the keys will fail.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getKeys"],
          "getKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "listOutboundNetworkDependenciesEndpoints": {
      description:
        "Lists the endpoints that a Batch Compute Node under this Batch Account may call as part of Batch service administration. If you are deploying a Pool inside of a virtual network that you specify, you must make sure your network allows outbound access to these endpoints. Failure to allow access to these endpoints may cause Batch to mark the affected nodes as unusable. For more information about creating a pool inside of a virtual network, see https://learn.microsoft.com/azure/batch/batch-virtual-network.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listOutboundNetworkDependenciesEndpoints"],
          "listOutboundNetworkDependenciesEndpoints",
          args,
          false,
        ),
    },
  },
};
