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

// Auto-generated extension model for @swamp/azure/purestorage-block/storage-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for PureStorage.Block/storagePools.
 *
 * Storage pool resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/PureStorage.Block/storagePools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
  },
  "getHealthStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/getHealthStatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
  },
  "getAvsConnection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/getAvsConnection",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
  },
  "getAvsStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/getAvsStatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
  },
  "enableAvsConnection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/enableAvsConnection",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "sddcResourceId",
        "wire": "sddcResourceId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
  },
  "disableAvsConnection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/disableAvsConnection",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
  },
  "finalizeAvsConnection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/finalizeAvsConnection",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "serviceInitializationDataEnc",
        "wire": "serviceInitializationDataEnc",
      },
      {
        "arg": "serviceInitializationData",
        "wire": "serviceInitializationData",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
  },
  "repairAvsConnection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/repairAvsConnection",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
  },
  "listPlatformConsoleActivationCode": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/listPlatformConsoleActivationCode",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
    ],
  },
  "configurePlatformConsoleAuth": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}/configurePlatformConsoleAuth",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "authType",
        "wire": "authType",
      },
      {
        "arg": "username",
        "wire": "username",
      },
      {
        "arg": "publicKey",
        "wire": "publicKey",
      },
      {
        "arg": "role",
        "wire": "role",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "PureStorage.Block",
    "resourceType": "storagePools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/storagePools/{storagePoolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "storagePoolName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
      "2024-10-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-10-01-preview",
        null,
      ],
      [
        "tags",
        "2024-11-01",
        null,
      ],
      [
        "location",
        "2024-11-01",
        null,
      ],
      [
        "properties",
        "2024-11-01",
        null,
      ],
      [
        "properties.availabilityZone",
        "2024-11-01",
        null,
      ],
      [
        "properties.vnetInjection",
        "2024-11-01",
        null,
      ],
      [
        "properties.vnetInjection.subnetId",
        "2024-11-01",
        null,
      ],
      [
        "properties.vnetInjection.vnetId",
        "2024-11-01",
        null,
      ],
      [
        "properties.provisionedBandwidthMbPerSec",
        "2024-11-01",
        null,
      ],
      [
        "properties.reservationResourceId",
        "2024-11-01",
        null,
      ],
      [
        "properties.platformConsoleSettings",
        "2026-10-01",
        null,
      ],
      [
        "properties.platformConsoleSettings.enabled",
        "2026-10-01",
        null,
      ],
      [
        "properties.platformConsoleSettings.gui",
        "2026-10-01",
        null,
      ],
      [
        "properties.platformConsoleSettings.gui.enabled",
        "2026-10-01",
        null,
      ],
      [
        "properties.platformConsoleSettings.api",
        "2026-10-01",
        null,
      ],
      [
        "properties.platformConsoleSettings.api.enabled",
        "2026-10-01",
        null,
      ],
      [
        "properties.platformConsoleSettings.cli",
        "2026-10-01",
        null,
      ],
      [
        "properties.platformConsoleSettings.cli.enabled",
        "2026-10-01",
        null,
      ],
      [
        "properties.platformConsoleSettings.subnets",
        "2026-10-01",
        null,
      ],
      [
        "properties.platformConsoleSettings.subnets[].id",
        "2026-10-01",
        null,
      ],
      [
        "properties.encryption",
        "2026-11-01-preview",
        null,
      ],
      [
        "properties.encryption.encryptionType",
        "2026-11-01-preview",
        null,
      ],
      [
        "properties.encryption.keyUrl",
        "2026-11-01-preview",
        null,
      ],
      [
        "identity",
        "2024-11-01",
        null,
      ],
      [
        "identity.type",
        "2024-11-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2024-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VnetInjectionInput = z.object({
  "subnetId": z.string().describe(
    "Azure resource ID of the Virtual Network subnet where the storage pool will be connected",
  ),
  "vnetId": z.string().describe(
    "Azure resource ID of the Virtual Network in which the subnet is located",
  ),
});

const PlatformConsoleAccessSettingsInput = z.object({
  "enabled": z.boolean().describe(
    "Whether this console interface access is enabled",
  ),
});

const PlatformConsoleSubnetInput = z.object({
  "id": z.string().describe("Azure resource ID of the subnet"),
});

const PlatformConsoleSettingsInput = z.object({
  "enabled": z.boolean().describe(
    "Whether platform console access is enabled for the storage pool or not.When enabled is false, all console access is disabled regardless of individual interface settings.",
  ).nullish(),
  "gui": PlatformConsoleAccessSettingsInput.describe("GUI access settings")
    .nullish(),
  "api": PlatformConsoleAccessSettingsInput.describe("API access settings")
    .nullish(),
  "cli": PlatformConsoleAccessSettingsInput.describe("CLI access settings")
    .nullish(),
  "subnets": z.array(PlatformConsoleSubnetInput).describe(
    "Subnets configured for platform console access",
  ).nullish(),
});

const StoragePoolEncryptionInput = z.object({
  "encryptionType": z.string().describe(
    "The type of key management used to encrypt the storage pool. In PATCH requests for a pool already using CustomerManaged encryption, omit this property to retain the existing encryption type when updating keyUrl. Changing CustomerManaged to MicrosoftManaged is not supported. Known values: MicrosoftManaged, CustomerManaged.",
  ),
  "keyUrl": z.string().describe(
    "Versioned Azure Key Vault key URL. Required when creating a storage pool with CustomerManaged encryption. In PATCH requests for a pool already using CustomerManaged encryption, omit this property to retain the existing key. A keyUrl-only PATCH updates the key without changing the encryption type or managed identity.",
  ).nullish(),
});

const StoragePoolPropertiesInput = z.object({
  "availabilityZone": z.string().describe(
    "Azure Availability Zone the Pool is located in Set at create; cannot change.",
  ),
  "vnetInjection": VnetInjectionInput.describe(
    "Network properties of the storage pool Set at create; cannot change.",
  ),
  "provisionedBandwidthMbPerSec": z.number().int().describe(
    "Total bandwidth provisioned for the pool, in MB/s",
  ),
  "reservationResourceId": z.string().describe(
    "Azure resource ID of the Pure Storage Cloud service (reservation resource) this storage pool belongs to Set at create; cannot change.",
  ),
  "platformConsoleSettings": PlatformConsoleSettingsInput.describe(
    "Platform console access settings for the storage pool",
  ).nullish(),
  "encryption": StoragePoolEncryptionInput.describe(
    "Encryption settings for the storage pool. On creation (PUT), omit this property to use MicrosoftManaged keys. Creating a pool with CustomerManaged encryption requires keyUrl and exactly one user-assigned managed identity on the storage pool with permission to access the key. PUT requests targeting an existing storage pool are rejected; use PATCH to update it. In PATCH requests, omitting encryption or identity preserves its existing configuration. For a pool already using CustomerManaged encryption, keyUrl and the managed identity can be updated separately or together. Requests to change CustomerManaged encryption to MicrosoftManaged or remove the managed identity while CustomerManaged encryption is configured are rejected.",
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

const VnetInjectionCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "vnetId": z.string().nullish(),
});

const PlatformConsoleAccessSettingsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const PlatformConsoleSubnetCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const PlatformConsoleSettingsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "gui": PlatformConsoleAccessSettingsCreate.nullish(),
  "api": PlatformConsoleAccessSettingsCreate.nullish(),
  "cli": PlatformConsoleAccessSettingsCreate.nullish(),
  "subnets": z.array(PlatformConsoleSubnetCreate).nullish(),
});

const StoragePoolEncryptionCreate: z.ZodType = z.object({
  "encryptionType": z.string().nullish(),
  "keyUrl": z.string().nullish(),
});

const StoragePoolPropertiesCreate: z.ZodType = z.object({
  "availabilityZone": z.string().nullish(),
  "vnetInjection": VnetInjectionCreate.nullish(),
  "provisionedBandwidthMbPerSec": z.number().int().nullish(),
  "reservationResourceId": z.string().nullish(),
  "platformConsoleSettings": PlatformConsoleSettingsCreate.nullish(),
  "encryption": StoragePoolEncryptionCreate.nullish(),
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

const PlatformConsoleAccessSettingsUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const PlatformConsoleSubnetUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const PlatformConsoleSettingsUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "gui": PlatformConsoleAccessSettingsUpdate.nullish(),
  "api": PlatformConsoleAccessSettingsUpdate.nullish(),
  "cli": PlatformConsoleAccessSettingsUpdate.nullish(),
  "subnets": z.array(PlatformConsoleSubnetUpdate).nullish(),
});

const StoragePoolEncryptionUpdate: z.ZodType = z.object({
  "encryptionType": z.string().nullish(),
  "keyUrl": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "provisionedBandwidthMbPerSec": z.number().int().nullish(),
  "platformConsoleSettings": PlatformConsoleSettingsUpdate.nullish(),
  "encryption": StoragePoolEncryptionUpdate.nullish(),
});

const ServiceInitializationDataInput = z.object({
  "serviceAccountUsername": z.string().describe("Service account username")
    .nullish(),
  "serviceAccountPassword": z.string().meta({ sensitive: true }).describe(
    "Service account password",
  ).nullish(),
  "vSphereIp": z.string().describe("AVS instance's vSphere IP address")
    .nullish(),
  "vSphereCertificate": z.string().describe(
    "AVS instance's vSphere certificate",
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

const VnetInjection = z.looseObject({
  "subnetId": z.string().describe(
    "Azure resource ID of the Virtual Network subnet where the storage pool will be connected",
  ).nullish(),
  "vnetId": z.string().describe(
    "Azure resource ID of the Virtual Network in which the subnet is located",
  ).nullish(),
});

const AzureVmwareService = z.looseObject({
  "avsEnabled": z.boolean().describe(
    "If true, an AVS SDDC is successfully connected to the storage pool",
  ).nullish(),
  "sddcResourceId": z.string().describe(
    "Azure resource ID of the AVS SDDC the storage pool is connected to",
  ).nullish(),
  "vSpherePluginKey": z.string().describe(
    "Immutable identifier for the vSpherePlugin provided by Pure Storage. The value is available if the vSpherePlugin has been enabled for the storage pool.",
  ).nullish(),
});

const PlatformConsoleAccessSettings = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether this console interface access is enabled",
  ).nullish(),
});

const PlatformConsoleSubnet = z.looseObject({
  "id": z.string().describe("Azure resource ID of the subnet").nullish(),
  "managementIpAddress": z.string().describe(
    "Management IP address assigned to the subnet (system-populated)",
  ).nullish(),
  "serviceBackendIps": z.array(z.string()).describe(
    "Service backend IP addresses assigned to the subnet (system-populated)",
  ).nullish(),
});

const PlatformConsoleSettings = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether platform console access is enabled for the storage pool or not.When enabled is false, all console access is disabled regardless of individual interface settings.",
  ).nullish(),
  "gui": PlatformConsoleAccessSettings.describe("GUI access settings")
    .nullish(),
  "api": PlatformConsoleAccessSettings.describe("API access settings")
    .nullish(),
  "cli": PlatformConsoleAccessSettings.describe("CLI access settings")
    .nullish(),
  "subnets": z.array(PlatformConsoleSubnet).describe(
    "Subnets configured for platform console access",
  ).nullish(),
  "defaultUsername": z.string().describe(
    "Default username for console access (system-populated)",
  ).nullish(),
});

const StoragePoolEncryption = z.looseObject({
  "encryptionType": z.string().describe(
    "The type of key management used to encrypt the storage pool. In PATCH requests for a pool already using CustomerManaged encryption, omit this property to retain the existing encryption type when updating keyUrl. Changing CustomerManaged to MicrosoftManaged is not supported.",
  ).nullish(),
  "keyUrl": z.string().describe(
    "Versioned Azure Key Vault key URL. Required when creating a storage pool with CustomerManaged encryption. In PATCH requests for a pool already using CustomerManaged encryption, omit this property to retain the existing key. A keyUrl-only PATCH updates the key without changing the encryption type or managed identity.",
  ).nullish(),
});

const StoragePoolProperties = z.looseObject({
  "storagePoolInternalId": z.string().describe(
    "Pure Storage's internal ID of the storage pool",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "Azure Availability Zone the Pool is located in",
  ).nullish(),
  "vnetInjection": VnetInjection.describe(
    "Network properties of the storage pool",
  ).nullish(),
  "dataRetentionPeriod": z.number().int().describe(
    "How long a destroyed object is kept before being eradicated, in seconds",
  ).nullish(),
  "provisionedBandwidthMbPerSec": z.number().int().describe(
    "Total bandwidth provisioned for the pool, in MB/s",
  ).nullish(),
  "provisionedIops": z.number().int().describe(
    "Total I/O operations per second (IOPS) provisioned for the pool",
  ).nullish(),
  "avs": AzureVmwareService.describe("AVS connection state summary").nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.string(),
  ]).describe("Provisioning state of the resource").nullish(),
  "reservationResourceId": z.string().describe(
    "Azure resource ID of the Pure Storage Cloud service (reservation resource) this storage pool belongs to",
  ).nullish(),
  "platformConsoleSettings": PlatformConsoleSettings.describe(
    "Platform console access settings for the storage pool",
  ).nullish(),
  "encryption": StoragePoolEncryption.describe(
    "Encryption settings for the storage pool. On creation (PUT), omit this property to use MicrosoftManaged keys. Creating a pool with CustomerManaged encryption requires keyUrl and exactly one user-assigned managed identity on the storage pool with permission to access the key. PUT requests targeting an existing storage pool are rejected; use PATCH to update it. In PATCH requests, omitting encryption or identity preserves its existing configuration. For a pool already using CustomerManaged encryption, keyUrl and the managed identity can be updated separately or together. Requests to change CustomerManaged encryption to MicrosoftManaged or remove the managed identity while CustomerManaged encryption is configured are rejected.",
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

const StoragePool = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the storage pool").nullish(),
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
  "properties": StoragePoolProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": StoragePoolPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
    "Name of the storage-pool (path parameter storagePoolName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "availabilityZone": z.string().describe(
      "Azure Availability Zone the Pool is located in Set at create; cannot change.",
    ).nullish(),
    "vnetInjection": VnetInjectionInput.describe(
      "Network properties of the storage pool Set at create; cannot change.",
    ).nullish(),
    "provisionedBandwidthMbPerSec": z.number().int().describe(
      "Total bandwidth provisioned for the pool, in MB/s",
    ).nullish(),
    "reservationResourceId": z.string().describe(
      "Azure resource ID of the Pure Storage Cloud service (reservation resource) this storage pool belongs to Set at create; cannot change.",
    ).nullish(),
    "platformConsoleSettings": PlatformConsoleSettingsInput.describe(
      "Platform console access settings for the storage pool",
    ).nullish(),
    "encryption": StoragePoolEncryptionInput.describe(
      "Encryption settings for the storage pool. On creation (PUT), omit this property to use MicrosoftManaged keys. Creating a pool with CustomerManaged encryption requires keyUrl and exactly one user-assigned managed identity on the storage pool with permission to access the key. PUT requests targeting an existing storage pool are rejected; use PATCH to update it. In PATCH requests, omitting encryption or identity preserves its existing configuration. For a pool already using CustomerManaged encryption, keyUrl and the managed identity can be updated separately or together. Requests to change CustomerManaged encryption to MicrosoftManaged or remove the managed identity while CustomerManaged encryption is configured are rejected.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for PureStorage.Block/storagePools. Registered at `@swamp/azure/purestorage-block/storage-pool`. */
export const model = {
  type: "@swamp/azure/purestorage-block/storage-pool",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "PureStorage.Block/storagePools as last read from Azure",
      schema: StoragePool,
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
      description: "A storage-pool found by list, named from its ARM ID",
      schema: StoragePool,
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
        "Create the storage-pool, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a storage pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a storage pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a storage pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-pool resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "getHealthStatus": {
      description: "Retrieve health metrics of a storage pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getHealthStatus"],
          "getHealthStatus",
          args,
          false,
        ),
    },
    "getAvsConnection": {
      description:
        "Returns current information about an on-going connection to an AVS instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getAvsConnection"],
          "getAvsConnection",
          args,
          false,
          "secretResult",
        ),
    },
    "getAvsStatus": {
      description: "Returns the status of the storage pool connection to AVS",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getAvsStatus"],
          "getAvsStatus",
          args,
          false,
        ),
    },
    "enableAvsConnection": {
      description:
        "Initiate a connection between the storage pool and a specified AVS SDDC resource",
      arguments: z.object({
        "sddcResourceId": z.string().describe(
          "Azure resource ID of the AVS SDDC to connect to",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["enableAvsConnection"],
          "enableAvsConnection",
          args,
          true,
        ),
    },
    "disableAvsConnection": {
      description: "Disable the existing AVS connection",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disableAvsConnection"],
          "disableAvsConnection",
          args,
          true,
        ),
    },
    "finalizeAvsConnection": {
      description:
        "Finalize an already started AVS connection to a specific AVS SDDC",
      arguments: z.object({
        "serviceInitializationDataEnc": z.string().describe(
          "Encoded AVS connection information",
        ).nullish(),
        "serviceInitializationData": ServiceInitializationDataInput.describe(
          "Explicit AVS connection information",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["finalizeAvsConnection"],
          "finalizeAvsConnection",
          args,
          true,
        ),
    },
    "repairAvsConnection": {
      description:
        "Test and repair, if needed, all configuration elements of the storage pool connection to the AVS instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["repairAvsConnection"],
          "repairAvsConnection",
          args,
          true,
        ),
    },
    "listPlatformConsoleActivationCode": {
      description:
        "Returns a one-time activation code for platform console access to the storage pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPlatformConsoleActivationCode"],
          "listPlatformConsoleActivationCode",
          args,
          false,
          "secretResult",
        ),
    },
    "configurePlatformConsoleAuth": {
      description:
        "Configure authentication settings for platform console access to the storage pool",
      arguments: z.object({
        "authType": z.union([z.string(), z.literal("ssh")]).describe(
          "Authentication type discriminator Known values: ssh.",
        ).nullish(),
        "username": z.string().describe(
          "Username to associate with the SSH public key",
        ).nullish(),
        "publicKey": z.string().describe(
          "SSH public key in OpenSSH authorized_keys format",
        ).nullish(),
        "role": z.string().describe(
          "Role to assign to the user on the platform console Known values: array_admin, storage_admin, read_only.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["configurePlatformConsoleAuth"],
          "configurePlatformConsoleAuth",
          args,
          true,
        ),
    },
  },
};
