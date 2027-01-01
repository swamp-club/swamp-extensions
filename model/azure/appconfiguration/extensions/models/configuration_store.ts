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

// Auto-generated extension model for @swamp/azure/appconfiguration/configuration-store
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppConfiguration/configurationStores.
 *
 * The configuration store along with all resource properties. The Configuration Store will have all information to begin utilizing it.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-03-01",
      "2022-05-01",
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
      "2020-06-01",
      "2019-11-01-preview",
      "2019-10-01",
      "2019-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-03-01",
      "2022-05-01",
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
      "2020-06-01",
      "2019-11-01-preview",
      "2019-10-01",
      "2019-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-03-01",
      "2022-05-01",
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
      "2020-06-01",
      "2019-11-01-preview",
      "2019-10-01",
      "2019-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-03-01",
      "2022-05-01",
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
      "2020-06-01",
      "2019-11-01-preview",
      "2019-10-01",
      "2019-02-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores",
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
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-03-01",
      "2022-05-01",
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
      "2020-06-01",
      "2019-11-01-preview",
      "2019-10-01",
      "2019-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AppConfiguration/configurationStores",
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
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-03-01",
      "2022-05-01",
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
      "2020-06-01",
      "2019-11-01-preview",
      "2019-10-01",
      "2019-02-01-preview",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/listKeys",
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
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-03-01",
      "2022-05-01",
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
      "2020-06-01",
      "2019-11-01-preview",
      "2019-10-01",
      "2019-02-01-preview",
    ],
  },
  "regenerateKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/regenerateKey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-03-01",
      "2022-05-01",
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
      "2020-06-01",
      "2019-11-01-preview",
      "2019-10-01",
      "2019-02-01-preview",
    ],
  },
  "listKeyValue": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/listKeyValue",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "key",
        "wire": "key",
      },
      {
        "arg": "label",
        "wire": "label",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-06-01",
      "2019-11-01-preview",
      "2019-10-01",
      "2019-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppConfiguration",
    "resourceType": "configurationStores",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "configStoreName": "name",
    },
    "knownApiVersions": [
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-03-01",
      "2022-05-01",
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
      "2020-06-01",
      "2019-11-01-preview",
      "2019-10-01",
      "2019-02-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-02-01-preview",
        null,
      ],
      [
        "tags",
        "2019-10-01",
        null,
      ],
      [
        "location",
        "2019-10-01",
        null,
      ],
      [
        "properties",
        "2019-10-01",
        null,
      ],
      [
        "properties.encryption",
        "2020-06-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties",
        "2020-06-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.keyIdentifier",
        "2020-06-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.identityClientId",
        "2020-06-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2020-06-01",
        null,
      ],
      [
        "properties.disableLocalAuth",
        "2022-05-01",
        null,
      ],
      [
        "properties.softDeleteRetentionInDays",
        "2022-05-01",
        null,
      ],
      [
        "properties.defaultKeyValueRevisionRetentionPeriodInSeconds",
        "2024-06-01",
        null,
      ],
      [
        "properties.enablePurgeProtection",
        "2022-05-01",
        null,
      ],
      [
        "properties.dataPlaneProxy",
        "2024-05-01",
        null,
      ],
      [
        "properties.dataPlaneProxy.authenticationMode",
        "2024-05-01",
        null,
      ],
      [
        "properties.dataPlaneProxy.privateLinkDelegation",
        "2024-05-01",
        null,
      ],
      [
        "properties.createMode",
        "2022-05-01",
        null,
      ],
      [
        "properties.telemetry",
        "2023-09-01-preview",
        null,
      ],
      [
        "properties.telemetry.resourceId",
        "2023-09-01-preview",
        null,
      ],
      [
        "properties.azureFrontDoor",
        "2025-06-01-preview",
        null,
      ],
      [
        "properties.azureFrontDoor.resourceId",
        "2025-02-01-preview",
        null,
      ],
      [
        "identity",
        "2019-10-01",
        null,
      ],
      [
        "identity.type",
        "2019-10-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2019-10-01",
        null,
      ],
      [
        "sku",
        "2019-10-01",
        null,
      ],
      [
        "sku.name",
        "2019-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const KeyVaultPropertiesInput = z.object({
  "keyIdentifier": z.string().describe(
    "The URI of the key vault key used to encrypt data.",
  ).nullish(),
  "identityClientId": z.string().describe(
    "The client id of the identity which will be used to access key vault.",
  ).nullish(),
});

const EncryptionPropertiesInput = z.object({
  "keyVaultProperties": KeyVaultPropertiesInput.describe(
    "Key vault properties.",
  ).nullish(),
});

const DataPlaneProxyPropertiesInput = z.object({
  "authenticationMode": z.string().describe(
    "The data plane proxy authentication mode. This property manages the authentication mode of request to the data plane resources. Known values: Local, Pass-through.",
  ).nullish(),
  "privateLinkDelegation": z.string().describe(
    "The data plane proxy private link delegation. This property manages if a request from delegated ARM private link is allowed when the data plane resource requires private link. Known values: Enabled, Disabled.",
  ).nullish(),
});

const TelemetryPropertiesInput = z.object({
  "resourceId": z.string().describe(
    "Resource ID of a resource enabling telemetry collection",
  ).nullish(),
});

const AzureFrontDoorPropertiesInput = z.object({
  "resourceId": z.string().describe(
    "Resource ID of an Azure Front Door profile",
  ).nullish(),
});

const UserIdentityInput = z.object({});

const ResourceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity used. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user-assigned identities. The type 'None' will remove any identities. Known values: None, SystemAssigned, UserAssigned, SystemAssigned, UserAssigned.",
  ).nullish(),
  "userAssignedIdentities": z.record(z.string(), UserIdentityInput.nullable())
    .describe(
      "The list of user-assigned identities associated with the resource. The user-assigned identity dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
    ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe("The SKU name of the configuration store."),
});

const KeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyIdentifier": z.string().nullish(),
  "identityClientId": z.string().nullish(),
});

const EncryptionPropertiesCreate: z.ZodType = z.object({
  "keyVaultProperties": KeyVaultPropertiesCreate.nullish(),
});

const DataPlaneProxyPropertiesCreate: z.ZodType = z.object({
  "authenticationMode": z.string().nullish(),
  "privateLinkDelegation": z.string().nullish(),
});

const TelemetryPropertiesCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const AzureFrontDoorPropertiesCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const ConfigurationStorePropertiesCreate: z.ZodType = z.object({
  "encryption": EncryptionPropertiesCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "softDeleteRetentionInDays": z.number().int().nullish(),
  "defaultKeyValueRevisionRetentionPeriodInSeconds": z.number().int().nullish(),
  "enablePurgeProtection": z.boolean().nullish(),
  "dataPlaneProxy": DataPlaneProxyPropertiesCreate.nullish(),
  "createMode": z.string().nullish(),
  "telemetry": TelemetryPropertiesCreate.nullish(),
  "azureFrontDoor": AzureFrontDoorPropertiesCreate.nullish(),
});

const UserIdentityCreate: z.ZodType = z.object({});

const ResourceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(z.string(), UserIdentityCreate.nullable())
    .nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const KeyVaultPropertiesUpdate: z.ZodType = z.object({
  "keyIdentifier": z.string().nullish(),
  "identityClientId": z.string().nullish(),
});

const EncryptionPropertiesUpdate: z.ZodType = z.object({
  "keyVaultProperties": KeyVaultPropertiesUpdate.nullish(),
});

const DataPlaneProxyPropertiesUpdate: z.ZodType = z.object({
  "authenticationMode": z.string().nullish(),
  "privateLinkDelegation": z.string().nullish(),
});

const TelemetryPropertiesUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const AzureFrontDoorPropertiesUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const ConfigurationStorePropertiesUpdateParametersUpdate: z.ZodType = z.object({
  "encryption": EncryptionPropertiesUpdate.nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "enablePurgeProtection": z.boolean().nullish(),
  "dataPlaneProxy": DataPlaneProxyPropertiesUpdate.nullish(),
  "defaultKeyValueRevisionRetentionPeriodInSeconds": z.number().int().nullish(),
  "telemetry": TelemetryPropertiesUpdate.nullish(),
  "azureFrontDoor": AzureFrontDoorPropertiesUpdate.nullish(),
});

const UserIdentityUpdate: z.ZodType = z.object({});

const ResourceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(z.string(), UserIdentityUpdate.nullable())
    .nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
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

const KeyVaultProperties = z.looseObject({
  "keyIdentifier": z.string().describe(
    "The URI of the key vault key used to encrypt data.",
  ).nullish(),
  "identityClientId": z.string().describe(
    "The client id of the identity which will be used to access key vault.",
  ).nullish(),
});

const EncryptionProperties = z.looseObject({
  "keyVaultProperties": KeyVaultProperties.describe("Key vault properties.")
    .nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The resource Id for private endpoint").nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe("The private link service connection status.")
    .nullish(),
  "description": z.string().describe(
    "The private link service connection description.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "Any action that is required beyond basic workflow (approve/ reject/ disconnect)",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning status of the private endpoint connection.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe(
    "The resource of private endpoint.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
});

const PrivateEndpointConnectionReference = z.looseObject({
  "id": z.string().describe("The resource ID.").nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "The properties of a private endpoint connection.",
  ).nullish(),
});

const DataPlaneProxyProperties = z.looseObject({
  "authenticationMode": z.string().describe(
    "The data plane proxy authentication mode. This property manages the authentication mode of request to the data plane resources.",
  ).nullish(),
  "privateLinkDelegation": z.string().describe(
    "The data plane proxy private link delegation. This property manages if a request from delegated ARM private link is allowed when the data plane resource requires private link.",
  ).nullish(),
});

const TelemetryProperties = z.looseObject({
  "resourceId": z.string().describe(
    "Resource ID of a resource enabling telemetry collection",
  ).nullish(),
});

const MoboBrokerResource = z.looseObject({
  "id": z.string().describe(
    "Resource identifier of a Managed-On-Behalf-Of broker resource",
  ).nullish(),
});

const ManagedOnBehalfOfConfiguration = z.looseObject({
  "moboBrokerResources": z.array(MoboBrokerResource).describe(
    "Managed-On-Behalf-Of broker resources",
  ).nullish(),
});

const AzureFrontDoorProperties = z.looseObject({
  "resourceId": z.string().describe(
    "Resource ID of an Azure Front Door profile",
  ).nullish(),
});

const ConfigurationStoreProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the configuration store.",
  ).nullish(),
  "creationDate": z.string().describe(
    "The creation date of configuration store.",
  ).nullish(),
  "endpoint": z.string().describe(
    "The DNS endpoint where the configuration store API will be available.",
  ).nullish(),
  "encryption": EncryptionProperties.describe(
    "The encryption settings of the configuration store.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionReference)
    .describe(
      "The list of private endpoint connections that are set up for this resource.",
    ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Control permission for data plane traffic coming from public networks while private endpoint is enabled.",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "Disables all authentication methods other than AAD authentication.",
  ).nullish(),
  "softDeleteRetentionInDays": z.number().int().describe(
    "The amount of time in days that the configuration store will be retained when it is soft deleted.",
  ).nullish(),
  "defaultKeyValueRevisionRetentionPeriodInSeconds": z.number().int().describe(
    "The duration in seconds to retain new key value revisions. Defaults to 604800 (7 days) for Free SKU stores and 2592000 (30 days) for Standard SKU stores and Premium SKU stores.",
  ).nullish(),
  "enablePurgeProtection": z.boolean().describe(
    "Property specifying whether protection against purge is enabled for this configuration store.",
  ).nullish(),
  "dataPlaneProxy": DataPlaneProxyProperties.describe(
    "Property specifying the configuration of data plane proxy for Azure Resource Manager (ARM).",
  ).nullish(),
  "createMode": z.string().describe(
    "Indicates whether the configuration store need to be recovered.",
  ).nullish(),
  "telemetry": TelemetryProperties.describe(
    "Property specifying the configuration of telemetry for this configuration store",
  ).nullish(),
  "managedOnBehalfOfConfiguration": ManagedOnBehalfOfConfiguration.describe(
    "Managed On Behalf Of Configuration.",
  ).nullish(),
  "azureFrontDoor": AzureFrontDoorProperties.describe(
    "Property specifying the configuration of Azure Front Door for this configuration store",
  ).nullish(),
});

const UserIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the user-assigned identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "The client ID of the user-assigned identity.",
  ).nullish(),
});

const ResourceIdentity = z.looseObject({
  "type": z.string().describe(
    "The type of managed identity used. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user-assigned identities. The type 'None' will remove any identities.",
  ).nullish(),
  "userAssignedIdentities": z.record(z.string(), UserIdentity.nullable())
    .describe(
      "The list of user-assigned identities associated with the resource. The user-assigned identity dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
    ).nullish(),
  "principalId": z.string().describe(
    "The principal id of the identity. This property will only be provided for a system-assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id associated with the resource's identity. This property will only be provided for a system-assigned identity.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("The SKU name of the configuration store.")
    .nullish(),
});

const ConfigurationStore = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the configuration store.").nullish(),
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
  "properties": ConfigurationStoreProperties.describe(
    "The properties of a configuration store.",
  ).nullish(),
  "identity": ResourceIdentity.describe(
    "The managed identity information, if configured.",
  ).nullish(),
  "sku": Sku.describe("The sku of the configuration store.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ConfigurationStorePropertiesCreate.nullish(),
  "identity": ResourceIdentityCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ConfigurationStorePropertiesUpdateParametersUpdate.nullish(),
  "identity": ResourceIdentityUpdate.nullish(),
  "sku": SkuUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the configuration-store (path parameter configStoreName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "encryption": EncryptionPropertiesInput.describe(
      "The encryption settings of the configuration store.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Control permission for data plane traffic coming from public networks while private endpoint is enabled. Known values: Enabled, Disabled, SecuredByPerimeter.",
    ).nullish(),
    "disableLocalAuth": z.boolean().describe(
      "Disables all authentication methods other than AAD authentication.",
    ).nullish(),
    "softDeleteRetentionInDays": z.number().int().describe(
      "The amount of time in days that the configuration store will be retained when it is soft deleted.",
    ).nullish(),
    "defaultKeyValueRevisionRetentionPeriodInSeconds": z.number().int()
      .describe(
        "The duration in seconds to retain new key value revisions. Defaults to 604800 (7 days) for Free SKU stores and 2592000 (30 days) for Standard SKU stores and Premium SKU stores.",
      ).nullish(),
    "enablePurgeProtection": z.boolean().describe(
      "Property specifying whether protection against purge is enabled for this configuration store.",
    ).nullish(),
    "dataPlaneProxy": DataPlaneProxyPropertiesInput.describe(
      "Property specifying the configuration of data plane proxy for Azure Resource Manager (ARM).",
    ).nullish(),
    "createMode": z.enum(["Recover", "Default"]).describe(
      "Indicates whether the configuration store need to be recovered. Set at create; cannot change.",
    ).nullish(),
    "telemetry": TelemetryPropertiesInput.describe(
      "Property specifying the configuration of telemetry for this configuration store",
    ).nullish(),
    "azureFrontDoor": AzureFrontDoorPropertiesInput.describe(
      "Property specifying the configuration of Azure Front Door for this configuration store",
    ).nullish(),
  }).describe("The properties of a configuration store.").nullish(),
  "identity": ResourceIdentityInput.describe(
    "The managed identity information, if configured.",
  ).nullish(),
  "sku": SkuInput.describe("The sku of the configuration store.").nullish(),
});

/** Swamp extension model for Microsoft.AppConfiguration/configurationStores. Registered at `@swamp/azure/appconfiguration/configuration-store`. */
export const model = {
  type: "@swamp/azure/appconfiguration/configuration-store",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity, sku",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: listKeyValue",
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
        "Microsoft.AppConfiguration/configurationStores as last read from Azure",
      schema: ConfigurationStore,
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
      description: "A configuration-store found by list, named from its ARM ID",
      schema: ConfigurationStore,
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
        "Create the configuration-store, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the properties of the specified configuration store.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the configuration-store is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates a configuration store with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a configuration store.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List configuration-store resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
          .describe("Which list operation to call"),
        "$skipToken": z.string().describe(
          "A skip token is used to continue retrieving items after an operation returns a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skipToken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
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
    "listKeys": {
      description:
        "Lists the access key for the specified configuration store.",
      arguments: z.object({
        "$skipToken": z.string().describe(
          "A skip token is used to continue retrieving items after an operation returns a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skipToken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
      }),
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
    "regenerateKey": {
      description:
        "Regenerates an access key for the specified configuration store.",
      arguments: z.object({
        "id": z.string().describe("The id of the key to regenerate.").nullish(),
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
    "listKeyValue": {
      description: "Lists a configuration store key-value.",
      arguments: z.object({
        "key": z.string().describe("The key to retrieve.").nullish(),
        "label": z.string().describe("The label of the key.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listKeyValue"],
          "listKeyValue",
          args,
          false,
        ),
    },
  },
};
