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

// Auto-generated extension model for @swamp/azure/maps/account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Maps/accounts.
 *
 * An Azure resource which represents access to a suite of Maps REST APIs.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maps/accounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01",
      "2025-10-01-preview",
      "2024-07-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-08-01-preview",
      "2023-06-01",
      "2021-12-01-preview",
      "2021-07-01-preview",
      "2021-02-01",
      "2020-02-01-preview",
      "2018-05-01",
      "2017-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maps/accounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01",
      "2025-10-01-preview",
      "2024-07-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-08-01-preview",
      "2023-06-01",
      "2021-12-01-preview",
      "2021-07-01-preview",
      "2021-02-01",
      "2020-02-01-preview",
      "2018-05-01",
      "2017-01-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maps/accounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01",
      "2025-10-01-preview",
      "2024-07-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-08-01-preview",
      "2023-06-01",
      "2021-12-01-preview",
      "2021-07-01-preview",
      "2021-02-01",
      "2020-02-01-preview",
      "2018-05-01",
      "2017-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maps/accounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-01",
      "2025-10-01-preview",
      "2024-07-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-08-01-preview",
      "2023-06-01",
      "2021-12-01-preview",
      "2021-07-01-preview",
      "2021-02-01",
      "2020-02-01-preview",
      "2018-05-01",
      "2017-01-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maps/accounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01",
      "2025-10-01-preview",
      "2024-07-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-08-01-preview",
      "2023-06-01",
      "2021-12-01-preview",
      "2021-07-01-preview",
      "2021-02-01",
      "2020-02-01-preview",
      "2018-05-01",
      "2017-01-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path": "/subscriptions/{subscriptionId}/providers/Microsoft.Maps/accounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01",
      "2025-10-01-preview",
      "2024-07-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-08-01-preview",
      "2023-06-01",
      "2021-12-01-preview",
      "2021-07-01-preview",
      "2021-02-01",
      "2020-02-01-preview",
      "2018-05-01",
      "2017-01-01-preview",
    ],
  },
  "listSas": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maps/accounts/{accountName}/listSas",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "signingKey",
        "wire": "signingKey",
      },
      {
        "arg": "principalId",
        "wire": "principalId",
      },
      {
        "arg": "regions",
        "wire": "regions",
      },
      {
        "arg": "maxRatePerSecond",
        "wire": "maxRatePerSecond",
      },
      {
        "arg": "start",
        "wire": "start",
      },
      {
        "arg": "expiry",
        "wire": "expiry",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01",
      "2025-10-01-preview",
      "2024-07-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-08-01-preview",
      "2023-06-01",
      "2021-12-01-preview",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maps/accounts/{accountName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01",
      "2025-10-01-preview",
      "2024-07-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-08-01-preview",
      "2023-06-01",
      "2021-12-01-preview",
      "2021-07-01-preview",
      "2021-02-01",
      "2020-02-01-preview",
      "2018-05-01",
      "2017-01-01-preview",
    ],
  },
  "regenerateKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maps/accounts/{accountName}/regenerateKey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyType",
        "wire": "keyType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01",
      "2025-10-01-preview",
      "2024-07-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-08-01-preview",
      "2023-06-01",
      "2021-12-01-preview",
      "2021-07-01-preview",
      "2021-02-01",
      "2020-02-01-preview",
      "2018-05-01",
      "2017-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Maps",
    "resourceType": "accounts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maps/accounts/{accountName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "name",
    },
    "knownApiVersions": [
      "2026-12-01",
      "2025-10-01-preview",
      "2024-07-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-08-01-preview",
      "2023-06-01",
      "2021-12-01-preview",
      "2021-07-01-preview",
      "2021-02-01",
      "2020-02-01-preview",
      "2018-05-01",
      "2017-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-12-01",
        null,
      ],
      [
        "tags",
        "2018-05-01",
        null,
      ],
      [
        "location",
        "2018-05-01",
        null,
      ],
      [
        "properties",
        "2021-02-01",
        null,
      ],
      [
        "properties.disableLocalAuth",
        "2021-02-01",
        null,
      ],
      [
        "properties.linkedResources",
        "2023-06-01",
        null,
      ],
      [
        "properties.linkedResources[].uniqueName",
        "2023-06-01",
        null,
      ],
      [
        "properties.linkedResources[].id",
        "2023-06-01",
        null,
      ],
      [
        "properties.cors",
        "2023-06-01",
        null,
      ],
      [
        "properties.cors.corsRules",
        "2023-06-01",
        null,
      ],
      [
        "properties.cors.corsRules[].allowedOrigins",
        "2023-06-01",
        null,
      ],
      [
        "properties.encryption",
        "2023-06-01",
        null,
      ],
      [
        "properties.encryption.infrastructureEncryption",
        "2023-06-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption",
        "2023-06-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyIdentity",
        "2023-06-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyIdentity.identityType",
        "2023-06-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyIdentity.userAssignedIdentityResourceId",
        "2023-06-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyIdentity.federatedClientId",
        "2026-12-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyIdentity.delegatedIdentityClientId",
        "2023-06-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyUrl",
        "2023-06-01",
        null,
      ],
      [
        "properties.locations",
        "2026-12-01",
        null,
      ],
      [
        "properties.locations[].locationName",
        "2026-12-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2026-12-01",
        null,
      ],
      [
        "sku",
        "2018-05-01",
        null,
      ],
      [
        "sku.name",
        "2018-05-01",
        null,
      ],
      [
        "kind",
        "2021-02-01",
        null,
      ],
      [
        "identity",
        "2023-06-01",
        null,
      ],
      [
        "identity.type",
        "2023-06-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const LinkedResourceInput = z.object({
  "uniqueName": z.string().describe(
    "A provided name which uniquely identifies the linked resource.",
  ),
  "id": z.string().describe(
    "ARM resource id in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/accounts/{storageName}'.",
  ),
});

const CorsRuleInput = z.object({
  "allowedOrigins": z.array(z.string()).describe(
    'Required if CorsRule element is present. A list of origin domains that will be allowed via CORS, or "*" to allow all domains',
  ),
});

const CorsRulesInput = z.object({
  "corsRules": z.array(CorsRuleInput).describe(
    "The list of CORS rules. You can include up to five CorsRule elements in the request.",
  ).nullish(),
});

const KeyEncryptionKeyIdentityInput = z.object({
  "identityType": z.string().describe(
    "The type of identity to use. Values can be systemAssignedIdentity, userAssignedIdentity, or delegatedResourceIdentity. Known values: systemAssignedIdentity, userAssignedIdentity, delegatedResourceIdentity.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "User assigned identity to use for accessing key encryption key Url. Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identityType systemAssignedIdentity.",
  ).nullish(),
  "federatedClientId": z.string().describe(
    "application client identity to use for accessing key encryption key Url in a different tenant. Ex: f83c6b1b-4d34-47e4-bb34-9d83df58b540",
  ).nullish(),
  "delegatedIdentityClientId": z.string().describe(
    "delegated identity to use for accessing key encryption key Url. Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identityType systemAssignedIdentity and userAssignedIdentity - internal use only.",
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

const EncryptionInput = z.object({
  "infrastructureEncryption": z.string().describe(
    "Values are enabled and disabled. Known values: enabled, disabled.",
  ).nullish(),
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionInput.describe(
    "All Customer-managed key encryption properties for the resource.",
  ).nullish(),
});

const LocationsItemInput = z.object({
  "locationName": z.string().describe("The location name."),
});

const MapsAccountPropertiesInput = z.object({
  "disableLocalAuth": z.boolean().describe(
    "Allows toggle functionality on Azure Policy to disable Azure Maps local authentication support. This will disable Shared Keys and Shared Access Signature Token authentication from any usage.",
  ).nullish(),
  "linkedResources": z.array(LinkedResourceInput).describe(
    "The array of associated resources to the Maps account. Linked resource in the array cannot individually update, you must update all linked resources in the array together. These resources may be used on operations on the Azure Maps REST API. Access is controlled by the Maps Account Managed Identity(s) permissions to those resource(s).",
  ).nullish(),
  "cors": CorsRulesInput.describe(
    "Specifies CORS rules for the Blob service. You can include up to five CorsRule elements in the request. If no CorsRule elements are included in the request body, all CORS rules will be deleted, and CORS will be disabled for the Blob service.",
  ).nullish(),
  "encryption": EncryptionInput.describe(
    "All encryption configuration for a resource.",
  ).nullish(),
  "locations": z.array(LocationsItemInput).describe(
    "List of additional data processing regions for the Maps Account, which may result in requests being processed in another geography. Some features or results may be restricted to specific regions. By default, Maps REST APIs process requests according to the account location or the [geographic scope](https://learn.microsoft.com/azure/azure-maps/geographic-scope).",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Property to specify whether the Maps Account will accept traffic from public internet. If set to 'disabled' all traffic except private endpoint traffic and that that originates from trusted services will be blocked. Known values: enabled, disabled.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU, in standard format (such as G2). Known values: G2.",
  ),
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

const LinkedResourceCreate: z.ZodType = z.object({
  "uniqueName": z.string().nullish(),
  "id": z.string().nullish(),
});

const CorsRuleCreate: z.ZodType = z.object({
  "allowedOrigins": z.array(z.string()).nullish(),
});

const CorsRulesCreate: z.ZodType = z.object({
  "corsRules": z.array(CorsRuleCreate).nullish(),
});

const KeyEncryptionKeyIdentityCreate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
  "federatedClientId": z.string().nullish(),
  "delegatedIdentityClientId": z.string().nullish(),
});

const CustomerManagedKeyEncryptionCreate: z.ZodType = z.object({
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentityCreate.nullish(),
  "keyEncryptionKeyUrl": z.string().nullish(),
});

const EncryptionCreate: z.ZodType = z.object({
  "infrastructureEncryption": z.string().nullish(),
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionCreate.nullish(),
});

const LocationsItemCreate: z.ZodType = z.object({
  "locationName": z.string().nullish(),
});

const MapsAccountPropertiesCreate: z.ZodType = z.object({
  "disableLocalAuth": z.boolean().nullish(),
  "linkedResources": z.array(LinkedResourceCreate).nullish(),
  "cors": CorsRulesCreate.nullish(),
  "encryption": EncryptionCreate.nullish(),
  "locations": z.array(LocationsItemCreate).nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const SkuUpdate: z.ZodType = z.object({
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

const LinkedResourceUpdate: z.ZodType = z.object({
  "uniqueName": z.string().nullish(),
  "id": z.string().nullish(),
});

const CorsRuleUpdate: z.ZodType = z.object({
  "allowedOrigins": z.array(z.string()).nullish(),
});

const CorsRulesUpdate: z.ZodType = z.object({
  "corsRules": z.array(CorsRuleUpdate).nullish(),
});

const KeyEncryptionKeyIdentityUpdate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
  "federatedClientId": z.string().nullish(),
  "delegatedIdentityClientId": z.string().nullish(),
});

const CustomerManagedKeyEncryptionUpdate: z.ZodType = z.object({
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentityUpdate.nullish(),
  "keyEncryptionKeyUrl": z.string().nullish(),
});

const EncryptionUpdate: z.ZodType = z.object({
  "infrastructureEncryption": z.string().nullish(),
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionUpdate.nullish(),
});

const LocationsItemUpdate: z.ZodType = z.object({
  "locationName": z.string().nullish(),
});

const MapsAccountPropertiesUpdate: z.ZodType = z.object({
  "disableLocalAuth": z.boolean().nullish(),
  "linkedResources": z.array(LinkedResourceUpdate).nullish(),
  "cors": CorsRulesUpdate.nullish(),
  "encryption": EncryptionUpdate.nullish(),
  "locations": z.array(LocationsItemUpdate).nullish(),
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

const LinkedResource = z.looseObject({
  "uniqueName": z.string().describe(
    "A provided name which uniquely identifies the linked resource.",
  ).nullish(),
  "id": z.string().describe(
    "ARM resource id in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/accounts/{storageName}'.",
  ).nullish(),
});

const CorsRule = z.looseObject({
  "allowedOrigins": z.array(z.string()).describe(
    'Required if CorsRule element is present. A list of origin domains that will be allowed via CORS, or "*" to allow all domains',
  ).nullish(),
});

const CorsRules = z.looseObject({
  "corsRules": z.array(CorsRule).describe(
    "The list of CORS rules. You can include up to five CorsRule elements in the request.",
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
  "delegatedIdentityClientId": z.string().describe(
    "delegated identity to use for accessing key encryption key Url. Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identityType systemAssignedIdentity and userAssignedIdentity - internal use only.",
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

const Encryption = z.looseObject({
  "infrastructureEncryption": z.string().describe(
    "Values are enabled and disabled.",
  ).nullish(),
  "customerManagedKeyEncryption": CustomerManagedKeyEncryption.describe(
    "All Customer-managed key encryption properties for the resource.",
  ).nullish(),
});

const LocationsItem = z.looseObject({
  "locationName": z.string().describe("The location name.").nullish(),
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
    "Resource properties.",
  ).nullish(),
});

const MapsAccountProperties = z.looseObject({
  "uniqueId": z.string().describe("A unique identifier for the Maps Account")
    .nullish(),
  "disableLocalAuth": z.boolean().describe(
    "Allows toggle functionality on Azure Policy to disable Azure Maps local authentication support. This will disable Shared Keys and Shared Access Signature Token authentication from any usage.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the Maps account resource, Account updates can only be performed on terminal states. Terminal states: `Succeeded` and `Failed`",
  ).nullish(),
  "linkedResources": z.array(LinkedResource).describe(
    "The array of associated resources to the Maps account. Linked resource in the array cannot individually update, you must update all linked resources in the array together. These resources may be used on operations on the Azure Maps REST API. Access is controlled by the Maps Account Managed Identity(s) permissions to those resource(s).",
  ).nullish(),
  "cors": CorsRules.describe(
    "Specifies CORS rules for the Blob service. You can include up to five CorsRule elements in the request. If no CorsRule elements are included in the request body, all CORS rules will be deleted, and CORS will be disabled for the Blob service.",
  ).nullish(),
  "encryption": Encryption.describe(
    "All encryption configuration for a resource.",
  ).nullish(),
  "locations": z.array(LocationsItem).describe(
    "List of additional data processing regions for the Maps Account, which may result in requests being processed in another geography. Some features or results may be restricted to specific regions. By default, Maps REST APIs process requests according to the account location or the [geographic scope](https://learn.microsoft.com/azure/azure-maps/geographic-scope).",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connections associated with the Maps Account.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Property to specify whether the Maps Account will accept traffic from public internet. If set to 'disabled' all traffic except private endpoint traffic and that that originates from trusted services will be blocked.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU, in standard format (such as G2).",
  ).nullish(),
  "tier": z.string().describe(
    "Gets the sku tier. This is based on the SKU name.",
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

const MapsAccount = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Maps Account.").nullish(),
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
  "properties": MapsAccountProperties.describe("The map account properties.")
    .nullish(),
  "sku": Sku.describe("The SKU of this account.").nullish(),
  "kind": z.string().describe("Get or Set Kind property.").nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": MapsAccountPropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "kind": z.string().nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "kind": z.string().nullish(),
  "sku": SkuUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "properties": MapsAccountPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "sku"];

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
  "properties": MapsAccountPropertiesInput.describe(
    "The map account properties.",
  ).nullish(),
  "sku": SkuInput.describe("The SKU of this account.").nullish(),
  "kind": z.string().describe("Get or Set Kind property. Known values: Gen2.")
    .nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Maps/accounts. Registered at `@swamp/azure/maps/account`. */
export const model = {
  type: "@swamp/azure/maps/account",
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
      description: "Microsoft.Maps/accounts as last read from Azure",
      schema: MapsAccount,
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
      schema: MapsAccount,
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
      description: "Get a Maps Account.",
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
        "Updates a Maps Account. Only a subset of the parameters may be updated after creation, such as Sku, Tags, Properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Maps Account.",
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
    "listSas": {
      description:
        "Create and list an account shared access signature token. Use this SAS token for authentication to Azure Maps REST APIs through various Azure Maps SDKs. As prerequisite to create a SAS Token.",
      arguments: z.object({
        "signingKey": z.string().describe(
          "The Maps account key to use for signing. Picking `primaryKey` or `secondaryKey` will use the Maps account Shared Keys, and using `managedIdentity` will use the auto-renewed private key to sign the SAS. Known values: primaryKey, secondaryKey, managedIdentity.",
        ).nullish(),
        "principalId": z.string().describe(
          "The principal Id also known as the object Id of a User Assigned Managed Identity currently assigned to the Maps Account. To assign a Managed Identity of the account, use operation Create or Update an assign a User Assigned Identity resource Id.",
        ).nullish(),
        "regions": z.array(z.string()).describe(
          'Optional, allows control of which region locations are permitted access to Azure Maps REST APIs with the SAS token. Example: "eastus", "westus2". Omitting this parameter will allow all region locations to be accessible.',
        ).nullish(),
        "maxRatePerSecond": z.number().int().describe(
          "Required parameter which represents the desired maximum request per second to allowed for the given SAS token. This does not guarantee perfect accuracy in measurements but provides application safe guards of abuse with eventual enforcement.",
        ).nullish(),
        "start": z.string().describe(
          'The date time offset of when the token validity begins. For example "2017-05-24T10:42:03.1567373Z". Maximum duration allowed is 24 hours between `start` and `expiry`.',
        ).nullish(),
        "expiry": z.string().describe(
          'The date time offset of when the token validity expires. For example "2017-05-24T10:42:03.1567373Z". Maximum duration allowed is 24 hours between `start` and `expiry`.',
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSas"],
          "listSas",
          args,
          false,
          "secretResult",
        ),
    },
    "listKeys": {
      description:
        "Get the keys to use with the Maps APIs. A key is used to authenticate and authorize access to the Maps REST APIs. Only one key is needed at a time; two are given to provide seamless key regeneration.",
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
    "regenerateKeys": {
      description:
        "Regenerate either the primary or secondary key for use with the Maps APIs. The old key will stop working immediately.",
      arguments: z.object({
        "keyType": z.string().describe(
          "Whether the operation refers to the primary or secondary key. Known values: primary, secondary.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateKeys"],
          "regenerateKeys",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
