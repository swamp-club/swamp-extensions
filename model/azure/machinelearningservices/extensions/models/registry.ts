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

// Auto-generated extension model for @swamp/azure/machinelearningservices/registry
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/registries.
 *
 * Concrete tracked resource types can be created by aliasing this type using a specific property type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/registries/{registryName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/registries/{registryName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/registries/{registryName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/registries/{registryName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/registries",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.MachineLearningServices/registries",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
    ],
  },
  "removeRegions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/registries/{registryName}/removeRegions",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "tagsArg",
        "wire": "tags",
      },
      {
        "arg": "locationArg",
        "wire": "location",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
      {
        "arg": "identityArg",
        "wire": "identity",
      },
      {
        "arg": "kindArg",
        "wire": "kind",
      },
      {
        "arg": "skuArg",
        "wire": "sku",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
    ],
  },
  "getBlobReferenceSAS": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/registries/{registryName}/datareferences/{name}/versions/{version}",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "assetId",
        "wire": "assetId",
      },
      {
        "arg": "blobUri",
        "wire": "blobUri",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
    ],
    "pathArgs": {
      "name": "nameArg",
      "version": "version",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "registries",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/registries/{registryName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "registryName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-12-01",
        null,
      ],
      [
        "tags",
        "2023-04-01",
        null,
      ],
      [
        "location",
        "2023-04-01",
        null,
      ],
      [
        "properties",
        "2023-04-01",
        null,
      ],
      [
        "properties.discoveryUrl",
        "2023-04-01",
        null,
      ],
      [
        "properties.intellectualPropertyPublisher",
        "2023-04-01",
        null,
      ],
      [
        "properties.managedResourceGroup",
        "2023-04-01",
        null,
      ],
      [
        "properties.managedResourceGroupSettings",
        "2025-04-01",
        null,
      ],
      [
        "properties.mlFlowRegistryUri",
        "2023-04-01",
        null,
      ],
      [
        "properties.registryPrivateEndpointConnections",
        "2023-10-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2023-04-01",
        null,
      ],
      [
        "properties.regionDetails",
        "2023-04-01",
        null,
      ],
      [
        "identity",
        "2023-04-01",
        null,
      ],
      [
        "identity.type",
        "2023-04-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-04-01",
        null,
      ],
      [
        "kind",
        "2023-04-01",
        null,
      ],
      [
        "sku",
        "2023-04-01",
        null,
      ],
      [
        "sku.name",
        "2023-04-01",
        null,
      ],
      [
        "sku.tier",
        "2023-04-01",
        null,
      ],
      [
        "sku.size",
        "2023-04-01",
        null,
      ],
      [
        "sku.family",
        "2023-04-01",
        null,
      ],
      [
        "sku.capacity",
        "2023-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ArmResourceIdInput = z.object({
  "resourceId": z.string().nullable().describe(
    'Arm ResourceId is in the format "/subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Storage/storageAccounts/{StorageAccountName}"\nor "/subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{AcrName}"',
  ).nullish(),
});

const ManagedResourceGroupAssignedIdentitiesInput = z.object({
  "principalId": z.string().describe("Identity principal Id").nullish(),
});

const ManagedResourceGroupSettingsInput = z.object({
  "assignedIdentities": z.array(ManagedResourceGroupAssignedIdentitiesInput)
    .nullable().describe(
      "List of assigned identities for the managed resource group",
    ).nullish(),
});

const PrivateEndpointResourceInput = z.object({
  "subnetArmId": z.string().nullable().describe(
    "The subnetId that the private endpoint is connected to.",
  ).nullish(),
});

const RegistryPrivateLinkServiceConnectionStateInput = z.object({
  "actionsRequired": z.string().nullable().describe(
    'Some RP chose "None". Other RPs use this for region expansion.',
  ).nullish(),
  "description": z.string().nullable().describe(
    "User-defined message that, per NRP doc, may be used for approval-related message.",
  ).nullish(),
  "status": z.string().describe(
    "Connection status of the service consumer with the service provider Known values: Approved, Pending, Rejected, Disconnected, Timeout.",
  ).nullish(),
});

const RegistryPrivateEndpointConnectionPropertiesInput = z.object({
  "groupIds": z.array(z.string()).nullable().describe("The group ids")
    .nullish(),
  "privateEndpoint": PrivateEndpointResourceInput.nullable().describe(
    "The PE network resource that is linked to this PE connection.",
  ).nullish(),
  "registryPrivateLinkServiceConnectionState":
    RegistryPrivateLinkServiceConnectionStateInput.nullable().describe(
      "The connection state.",
    ).nullish(),
});

const RegistryPrivateEndpointConnectionInput = z.object({
  "id": z.string().nullable().describe(
    "This is the private endpoint connection name created on SRP\nFull resource id: /subscriptions/{subId}/resourceGroups/{rgName}/providers/Microsoft.MachineLearningServices/{resourceType}/{resourceName}/registryPrivateEndpointConnections/{peConnectionName}",
  ).nullish(),
  "location": z.string().nullable().describe(
    "Same as workspace location. Set at create; cannot change.",
  ).nullish(),
  "properties": RegistryPrivateEndpointConnectionPropertiesInput.nullable()
    .describe("Properties of the Private Endpoint Connection").nullish(),
});

const SystemCreatedAcrAccountInput = z.object({
  "acrAccountName": z.string().nullable().describe("Name of the ACR account")
    .nullish(),
  "acrAccountSku": z.string().nullable().describe("SKU of the ACR account")
    .nullish(),
  "armResourceId": ArmResourceIdInput.nullable().describe(
    "This is populated once the ACR account is created.",
  ).nullish(),
});

const AcrDetailsInput = z.object({
  "systemCreatedAcrAccount": SystemCreatedAcrAccountInput.nullable().describe(
    "Details of system created ACR account to be used for the Registry",
  ).nullish(),
});

const SystemCreatedStorageAccountInput = z.object({
  "allowBlobPublicAccess": z.boolean().describe("Public blob access allowed")
    .nullish(),
  "armResourceId": ArmResourceIdInput.nullable().describe(
    "This is populated once the storage account is created.",
  ).nullish(),
  "storageAccountHnsEnabled": z.boolean().describe(
    "HNS enabled for storage account",
  ).nullish(),
  "storageAccountName": z.string().nullable().describe(
    "Name of the storage account",
  ).nullish(),
  "storageAccountType": z.string().nullable().describe(
    'Allowed values:\n"Standard_LRS",\n"Standard_GRS",\n"Standard_RAGRS",\n"Standard_ZRS",\n"Standard_GZRS",\n"Standard_RAGZRS",\n"Premium_LRS",\n"Premium_ZRS"',
  ).nullish(),
});

const StorageAccountDetailsInput = z.object({
  "systemCreatedStorageAccount": SystemCreatedStorageAccountInput.nullable()
    .describe(
      "Details of system created storage account to be used for the registry",
    ).nullish(),
});

const RegistryRegionArmDetailsInput = z.object({
  "acrDetails": z.array(AcrDetailsInput).nullable().describe(
    "List of ACR accounts",
  ).nullish(),
  "location": z.string().nullable().describe(
    "The location where the registry exists",
  ).nullish(),
  "storageAccountDetails": z.array(StorageAccountDetailsInput).nullable()
    .describe("List of storage accounts").nullish(),
});

const RegistryPropertiesInput = z.object({
  "discoveryUrl": z.string().nullable().describe(
    "Discovery URL for the Registry",
  ).nullish(),
  "intellectualPropertyPublisher": z.string().nullable().describe(
    "IntellectualPropertyPublisher for the registry",
  ).nullish(),
  "managedResourceGroup": ArmResourceIdInput.nullable().describe(
    "ResourceId of the managed RG if the registry has system created resources",
  ).nullish(),
  "managedResourceGroupSettings": ManagedResourceGroupSettingsInput.nullable()
    .describe("Managed resource group specific settings").nullish(),
  "mlFlowRegistryUri": z.string().nullable().describe(
    "MLFlow Registry URI for the Registry",
  ).nullish(),
  "registryPrivateEndpointConnections": z.array(
    RegistryPrivateEndpointConnectionInput,
  ).nullable().describe(
    "Private endpoint connections info used for pending connections in private link portal",
  ).nullish(),
  "publicNetworkAccess": z.string().nullable().describe(
    'Is the Registry accessible from the internet?\nPossible values: "Enabled" or "Disabled"',
  ).nullish(),
  "regionDetails": z.array(RegistryRegionArmDetailsInput).nullable().describe(
    "Details of each region the registry is in",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ArmResourceIdCreate: z.ZodType = z.object({
  "resourceId": z.string().nullable().nullish(),
});

const ManagedResourceGroupAssignedIdentitiesCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
});

const ManagedResourceGroupSettingsCreate: z.ZodType = z.object({
  "assignedIdentities": z.array(ManagedResourceGroupAssignedIdentitiesCreate)
    .nullable().nullish(),
});

const PrivateEndpointResourceCreate: z.ZodType = z.object({
  "subnetArmId": z.string().nullable().nullish(),
});

const RegistryPrivateLinkServiceConnectionStateCreate: z.ZodType = z.object({
  "actionsRequired": z.string().nullable().nullish(),
  "description": z.string().nullable().nullish(),
  "status": z.string().nullish(),
});

const RegistryPrivateEndpointConnectionPropertiesCreate: z.ZodType = z.object({
  "groupIds": z.array(z.string()).nullable().nullish(),
  "privateEndpoint": PrivateEndpointResourceCreate.nullable().nullish(),
  "registryPrivateLinkServiceConnectionState":
    RegistryPrivateLinkServiceConnectionStateCreate.nullable().nullish(),
});

const RegistryPrivateEndpointConnectionCreate: z.ZodType = z.object({
  "id": z.string().nullable().nullish(),
  "location": z.string().nullable().nullish(),
  "properties": RegistryPrivateEndpointConnectionPropertiesCreate.nullable()
    .nullish(),
});

const SystemCreatedAcrAccountCreate: z.ZodType = z.object({
  "acrAccountName": z.string().nullable().nullish(),
  "acrAccountSku": z.string().nullable().nullish(),
  "armResourceId": ArmResourceIdCreate.nullable().nullish(),
});

const AcrDetailsCreate: z.ZodType = z.object({
  "systemCreatedAcrAccount": SystemCreatedAcrAccountCreate.nullable().nullish(),
});

const SystemCreatedStorageAccountCreate: z.ZodType = z.object({
  "allowBlobPublicAccess": z.boolean().nullish(),
  "armResourceId": ArmResourceIdCreate.nullable().nullish(),
  "storageAccountHnsEnabled": z.boolean().nullish(),
  "storageAccountName": z.string().nullable().nullish(),
  "storageAccountType": z.string().nullable().nullish(),
});

const StorageAccountDetailsCreate: z.ZodType = z.object({
  "systemCreatedStorageAccount": SystemCreatedStorageAccountCreate.nullable()
    .nullish(),
});

const RegistryRegionArmDetailsCreate: z.ZodType = z.object({
  "acrDetails": z.array(AcrDetailsCreate).nullable().nullish(),
  "location": z.string().nullable().nullish(),
  "storageAccountDetails": z.array(StorageAccountDetailsCreate).nullable()
    .nullish(),
});

const RegistryPropertiesCreate: z.ZodType = z.object({
  "discoveryUrl": z.string().nullable().nullish(),
  "intellectualPropertyPublisher": z.string().nullable().nullish(),
  "managedResourceGroup": ArmResourceIdCreate.nullable().nullish(),
  "managedResourceGroupSettings": ManagedResourceGroupSettingsCreate.nullable()
    .nullish(),
  "mlFlowRegistryUri": z.string().nullable().nullish(),
  "registryPrivateEndpointConnections": z.array(
    RegistryPrivateEndpointConnectionCreate,
  ).nullable().nullish(),
  "publicNetworkAccess": z.string().nullable().nullish(),
  "regionDetails": z.array(RegistryRegionArmDetailsCreate).nullable().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const RegistryPartialManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const PartialSkuUpdate: z.ZodType = z.object({
  "capacity": z.number().int().nullish(),
  "family": z.string().nullish(),
  "name": z.string().nullish(),
  "size": z.string().nullish(),
  "tier": z.string().nullish(),
});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ),
  "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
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

const ArmResourceId = z.looseObject({
  "resourceId": z.string().nullable().describe(
    'Arm ResourceId is in the format "/subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Storage/storageAccounts/{StorageAccountName}"\nor "/subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{AcrName}"',
  ).nullish(),
});

const ManagedResourceGroupAssignedIdentities = z.looseObject({
  "principalId": z.string().describe("Identity principal Id").nullish(),
});

const ManagedResourceGroupSettings = z.looseObject({
  "assignedIdentities": z.array(ManagedResourceGroupAssignedIdentities)
    .nullable().describe(
      "List of assigned identities for the managed resource group",
    ).nullish(),
});

const PrivateEndpointResource = z.looseObject({
  "id": z.string().describe("The resource identifier of the private endpoint")
    .nullish(),
  "subnetArmId": z.string().nullable().describe(
    "The subnetId that the private endpoint is connected to.",
  ).nullish(),
});

const RegistryPrivateLinkServiceConnectionState = z.looseObject({
  "actionsRequired": z.string().nullable().describe(
    'Some RP chose "None". Other RPs use this for region expansion.',
  ).nullish(),
  "description": z.string().nullable().describe(
    "User-defined message that, per NRP doc, may be used for approval-related message.",
  ).nullish(),
  "status": z.string().describe(
    "Connection status of the service consumer with the service provider",
  ).nullish(),
});

const RegistryPrivateEndpointConnectionProperties = z.looseObject({
  "groupIds": z.array(z.string()).nullable().describe("The group ids")
    .nullish(),
  "privateEndpoint": PrivateEndpointResource.nullable().describe(
    "The PE network resource that is linked to this PE connection.",
  ).nullish(),
  "registryPrivateLinkServiceConnectionState":
    RegistryPrivateLinkServiceConnectionState.nullable().describe(
      "The connection state.",
    ).nullish(),
  "provisioningState": z.string().nullable().describe(
    'One of null, "Succeeded", "Provisioning", "Failed". While not approved, it\'s null.',
  ).nullish(),
});

const RegistryPrivateEndpointConnection = z.looseObject({
  "id": z.string().nullable().describe(
    "This is the private endpoint connection name created on SRP\nFull resource id: /subscriptions/{subId}/resourceGroups/{rgName}/providers/Microsoft.MachineLearningServices/{resourceType}/{resourceName}/registryPrivateEndpointConnections/{peConnectionName}",
  ).nullish(),
  "location": z.string().nullable().describe("Same as workspace location.")
    .nullish(),
  "properties": RegistryPrivateEndpointConnectionProperties.nullable().describe(
    "Properties of the Private Endpoint Connection",
  ).nullish(),
});

const SystemCreatedAcrAccount = z.looseObject({
  "acrAccountName": z.string().nullable().describe("Name of the ACR account")
    .nullish(),
  "acrAccountSku": z.string().nullable().describe("SKU of the ACR account")
    .nullish(),
  "armResourceId": ArmResourceId.nullable().describe(
    "This is populated once the ACR account is created.",
  ).nullish(),
});

const AcrDetails = z.looseObject({
  "systemCreatedAcrAccount": SystemCreatedAcrAccount.nullable().describe(
    "Details of system created ACR account to be used for the Registry",
  ).nullish(),
});

const SystemCreatedStorageAccount = z.looseObject({
  "allowBlobPublicAccess": z.boolean().describe("Public blob access allowed")
    .nullish(),
  "armResourceId": ArmResourceId.nullable().describe(
    "This is populated once the storage account is created.",
  ).nullish(),
  "storageAccountHnsEnabled": z.boolean().describe(
    "HNS enabled for storage account",
  ).nullish(),
  "storageAccountName": z.string().nullable().describe(
    "Name of the storage account",
  ).nullish(),
  "storageAccountType": z.string().nullable().describe(
    'Allowed values:\n"Standard_LRS",\n"Standard_GRS",\n"Standard_RAGRS",\n"Standard_ZRS",\n"Standard_GZRS",\n"Standard_RAGZRS",\n"Premium_LRS",\n"Premium_ZRS"',
  ).nullish(),
});

const StorageAccountDetails = z.looseObject({
  "systemCreatedStorageAccount": SystemCreatedStorageAccount.nullable()
    .describe(
      "Details of system created storage account to be used for the registry",
    ).nullish(),
});

const RegistryRegionArmDetails = z.looseObject({
  "acrDetails": z.array(AcrDetails).nullable().describe("List of ACR accounts")
    .nullish(),
  "location": z.string().nullable().describe(
    "The location where the registry exists",
  ).nullish(),
  "storageAccountDetails": z.array(StorageAccountDetails).nullable().describe(
    "List of storage accounts",
  ).nullish(),
});

const RegistryProperties = z.looseObject({
  "discoveryUrl": z.string().nullable().describe(
    "Discovery URL for the Registry",
  ).nullish(),
  "intellectualPropertyPublisher": z.string().nullable().describe(
    "IntellectualPropertyPublisher for the registry",
  ).nullish(),
  "managedResourceGroup": ArmResourceId.nullable().describe(
    "ResourceId of the managed RG if the registry has system created resources",
  ).nullish(),
  "managedResourceGroupSettings": ManagedResourceGroupSettings.nullable()
    .describe("Managed resource group specific settings").nullish(),
  "mlFlowRegistryUri": z.string().nullable().describe(
    "MLFlow Registry URI for the Registry",
  ).nullish(),
  "registryPrivateEndpointConnections": z.array(
    RegistryPrivateEndpointConnection,
  ).nullable().describe(
    "Private endpoint connections info used for pending connections in private link portal",
  ).nullish(),
  "publicNetworkAccess": z.string().nullable().describe(
    'Is the Registry accessible from the internet?\nPossible values: "Enabled" or "Disabled"',
  ).nullish(),
  "regionDetails": z.array(RegistryRegionArmDetails).nullable().describe(
    "Details of each region the registry is in",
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

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const Registry = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of Azure Machine Learning registry. This is case-insensitive",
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
  "properties": RegistryProperties.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "Managed service identity (system assigned and/or user assigned identities)",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type.",
  ).nullish(),
  "sku": Sku.describe("Sku details required for ARM contract for Autoscaling.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": RegistryPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "kind": z.string().nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": RegistryPartialManagedServiceIdentityUpdate.nullish(),
  "sku": PartialSkuUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the registry (path parameter registryName).",
  ).optional(),
  "tags": z.union([
    z.record(z.string(), z.string().nullable()),
    z.record(z.string(), z.string().nullable().nullable()),
  ]).describe("Resource tags.").nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": RegistryPropertiesInput.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
    ).nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityInput.nullable().nullable(),
    ).describe("The identities assigned to this resource by the user.")
      .nullish(),
  }).describe(
    "Managed service identity (system assigned and/or user assigned identities)",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type.",
  ).nullish(),
  "sku": z.object({
    "name": z.string().describe(
      "The name of the SKU. Ex - P3. It is typically a letter+number code",
    ).nullish(),
    "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
      "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
    ).nullish(),
    "size": z.string().describe(
      "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
    ).nullish(),
    "family": z.string().describe(
      "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
    ).nullish(),
    "capacity": z.number().int().describe(
      "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
    ).nullish(),
  }).describe("Sku details required for ARM contract for Autoscaling.")
    .nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/registries. Registered at `@swamp/azure/machinelearningservices/registry`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/registry",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity, kind, sku",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: getBlobReferenceSAS",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.22.1",
      description: "API versions added: 2026-11-01",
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
        "Microsoft.MachineLearningServices/registries as last read from Azure",
      schema: Registry,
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
      description: "A registry found by list, named from its ARM ID",
      schema: Registry,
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
        "Create the registry, or converge it to the definition (PUT is idempotent).",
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
      description: "Get registry",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the registry is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update tags",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete registry",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List registry resources; each is stored as an item named from its ARM ID. Operations: list, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["list", "listBySubscription"]).default("list")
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
    "removeRegions": {
      description: "Remove regions from registry",
      arguments: z.object({
        "nameArg": z.string().describe(
          "Name of Azure Machine Learning registry. This is case-insensitive",
        ).nullish(),
        "tagsArg": z.record(z.string(), z.string().nullable()).describe(
          "Resource tags.",
        ).nullish(),
        "locationArg": z.string().describe(
          "The geo-location where the resource lives Set at create; cannot change.",
        ).nullish(),
        "propertiesArg": RegistryPropertiesInput.describe(
          "[Required] Additional attributes of the entity.",
        ).nullish(),
        "identityArg": ManagedServiceIdentityInput.describe(
          "Managed service identity (system assigned and/or user assigned identities)",
        ).nullish(),
        "kindArg": z.string().describe(
          "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type.",
        ).nullish(),
        "skuArg": SkuInput.describe(
          "Sku details required for ARM contract for Autoscaling.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["removeRegions"],
          "removeRegions",
          args,
          true,
        ),
    },
    "getBlobReferenceSAS": {
      description: "Get blob reference SAS Uri.",
      arguments: z.object({
        "nameArg": z.string().describe("Path parameter name."),
        "version": z.string().describe("Path parameter version."),
        "assetId": z.string().nullable().describe(
          "Id of the asset to be accessed",
        ).nullish(),
        "blobUri": z.string().nullable().describe(
          "Blob uri of the asset to be accessed",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getBlobReferenceSAS"],
          "getBlobReferenceSAS",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
