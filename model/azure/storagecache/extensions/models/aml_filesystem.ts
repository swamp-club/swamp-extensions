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

// Auto-generated extension model for @swamp/azure/storagecache/aml-filesystem
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StorageCache/amlFilesystems.
 *
 * An AML file system instance. Follows Azure Resource Manager standards: https://github.com/Azure/azure-resource-manager-rpc/blob/master/v1.0/resource-api-reference.md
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StorageCache/amlFilesystems",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
    ],
  },
  "archive": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}/archive",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "filesystemPath",
        "wire": "filesystemPath",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
    ],
  },
  "cancelArchive": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}/cancelArchive",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StorageCache",
    "resourceType": "amlFilesystems",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "amlFilesystemName": "name",
    },
    "knownApiVersions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "tags",
        "2023-05-01",
        null,
      ],
      [
        "location",
        "2023-05-01",
        null,
      ],
      [
        "properties",
        "2023-05-01",
        null,
      ],
      [
        "properties.storageCapacityTiB",
        "2023-05-01",
        null,
      ],
      [
        "properties.filesystemSubnet",
        "2023-05-01",
        null,
      ],
      [
        "properties.encryptionSettings",
        "2023-05-01",
        null,
      ],
      [
        "properties.encryptionSettings.keyEncryptionKey",
        "2023-05-01",
        null,
      ],
      [
        "properties.encryptionSettings.keyEncryptionKey.keyUrl",
        "2023-05-01",
        null,
      ],
      [
        "properties.encryptionSettings.keyEncryptionKey.sourceVault",
        "2023-05-01",
        null,
      ],
      [
        "properties.encryptionSettings.keyEncryptionKey.sourceVault.id",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.dayOfWeek",
        "2023-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.timeOfDayUTC",
        "2023-05-01",
        null,
      ],
      [
        "properties.hsm",
        "2023-05-01",
        null,
      ],
      [
        "properties.hsm.settings",
        "2023-05-01",
        null,
      ],
      [
        "properties.hsm.settings.container",
        "2023-05-01",
        null,
      ],
      [
        "properties.hsm.settings.loggingContainer",
        "2023-05-01",
        null,
      ],
      [
        "properties.hsm.settings.importPrefix",
        "2023-05-01",
        null,
      ],
      [
        "properties.hsm.settings.importPrefixesInitial",
        "2024-03-01",
        null,
      ],
      [
        "properties.rootSquashSettings",
        "2024-03-01",
        null,
      ],
      [
        "properties.rootSquashSettings.mode",
        "2024-03-01",
        null,
      ],
      [
        "properties.rootSquashSettings.noSquashNidLists",
        "2024-03-01",
        null,
      ],
      [
        "properties.rootSquashSettings.squashUID",
        "2024-03-01",
        null,
      ],
      [
        "properties.rootSquashSettings.squashGID",
        "2024-03-01",
        null,
      ],
      [
        "identity",
        "2023-05-01",
        null,
      ],
      [
        "identity.type",
        "2023-05-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-05-01",
        null,
      ],
      [
        "sku",
        "2023-05-01",
        null,
      ],
      [
        "sku.name",
        "2023-05-01",
        null,
      ],
      [
        "zones",
        "2023-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const KeyVaultKeyReferenceSourceVaultInput = z.object({
  "id": z.string().describe("Resource Id.").nullish(),
});

const KeyVaultKeyReferenceInput = z.object({
  "keyUrl": z.string().describe(
    "The URL referencing a key encryption key in key vault.",
  ),
  "sourceVault": KeyVaultKeyReferenceSourceVaultInput.describe(
    "Describes a resource Id to source key vault.",
  ),
});

const AmlFilesystemEncryptionSettingsInput = z.object({
  "keyEncryptionKey": KeyVaultKeyReferenceInput.describe(
    "Specifies the location of the encryption key in Key Vault.",
  ).nullish(),
});

const AmlFilesystemPropertiesMaintenanceWindowInput = z.object({
  "dayOfWeek": z.enum([
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ]).describe("Day of the week on which the maintenance window will occur.")
    .nullish(),
  "timeOfDayUTC": z.string().describe(
    "The time of day (in UTC) to start the maintenance window.",
  ).nullish(),
});

const AmlFilesystemHsmSettingsInput = z.object({
  "container": z.string().describe(
    "Resource ID of storage container used for hydrating the namespace and archiving from the namespace. The resource provider must have permission to create SAS tokens on the storage account.",
  ),
  "loggingContainer": z.string().describe(
    "Resource ID of storage container used for logging events and errors.  Must be a separate container in the same storage account as the hydration and archive container. The resource provider must have permission to create SAS tokens on the storage account.",
  ),
  "importPrefix": z.string().describe(
    "Only blobs in the non-logging container that start with this path/prefix get imported into the cluster namespace. This is only used during initial creation of the AML file system. It automatically creates an import job resource that can be deleted.",
  ).nullish(),
  "importPrefixesInitial": z.array(z.string()).describe(
    "Only blobs in the non-logging container that start with one of the paths/prefixes in this array get imported into the cluster namespace. This is only used during initial creation of the AML file system and has '/' as the default value. It automatically creates an import job resource that can be deleted.",
  ).nullish(),
});

const AmlFilesystemPropertiesHsmInput = z.object({
  "settings": AmlFilesystemHsmSettingsInput.describe(
    "Specifies HSM settings of the AML file system.",
  ).nullish(),
});

const AmlFilesystemRootSquashSettingsInput = z.object({
  "mode": z.string().describe(
    "Squash mode of the AML file system. 'All': User and Group IDs on files will be squashed to the provided values for all users on non-trusted systems. 'RootOnly': User and Group IDs on files will be squashed to provided values for solely the root user on non-trusted systems. 'None': No squashing of User and Group IDs is performed for any users on any systems. Known values: None, RootOnly, All.",
  ).nullish(),
  "noSquashNidLists": z.string().describe(
    "Semicolon separated NID IP Address list(s) to be added to the TrustedSystems.",
  ).nullish(),
  "squashUID": z.number().int().describe("User ID to squash to.").nullish(),
  "squashGID": z.number().int().describe("Group ID to squash to.").nullish(),
});

const AmlFilesystemPropertiesInput = z.object({
  "storageCapacityTiB": z.number().describe(
    "The size of the AML file system, in TiB. This might be rounded up. Set at create; cannot change.",
  ),
  "filesystemSubnet": z.string().describe(
    "Subnet used for managing the AML file system and for client-facing operations. This subnet should have at least a /24 subnet mask within the VNET's address space. Set at create; cannot change.",
  ),
  "encryptionSettings": AmlFilesystemEncryptionSettingsInput.describe(
    "Specifies encryption settings of the AML file system.",
  ).nullish(),
  "maintenanceWindow": AmlFilesystemPropertiesMaintenanceWindowInput.describe(
    "Start time of a 30-minute weekly maintenance window.",
  ),
  "hsm": AmlFilesystemPropertiesHsmInput.describe(
    "Hydration and archive settings and status",
  ).nullish(),
  "rootSquashSettings": AmlFilesystemRootSquashSettingsInput.describe(
    "Specifies root squash settings of the AML file system.",
  ).nullish(),
});

const UserAssignedIdentitiesValueInput = z.object({});

const AmlFilesystemIdentityInput = z.object({
  "type": z.enum(["UserAssigned", "None"]).describe(
    "The type of identity used for the resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueInput.nullable(),
  ).describe(
    "A dictionary where each key is a user assigned identity resource ID, and each key's value is an empty dictionary.",
  ).nullish(),
});

const SkuNameInput = z.object({
  "name": z.string().describe(
    "SKU name for this resource. Set at create; cannot change.",
  ).nullish(),
});

const KeyVaultKeyReferenceSourceVaultCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const KeyVaultKeyReferenceCreate: z.ZodType = z.object({
  "keyUrl": z.string().nullish(),
  "sourceVault": KeyVaultKeyReferenceSourceVaultCreate.nullish(),
});

const AmlFilesystemEncryptionSettingsCreate: z.ZodType = z.object({
  "keyEncryptionKey": KeyVaultKeyReferenceCreate.nullish(),
});

const AmlFilesystemPropertiesMaintenanceWindowCreate: z.ZodType = z.object({
  "dayOfWeek": z.string().nullish(),
  "timeOfDayUTC": z.string().nullish(),
});

const AmlFilesystemHsmSettingsCreate: z.ZodType = z.object({
  "container": z.string().nullish(),
  "loggingContainer": z.string().nullish(),
  "importPrefix": z.string().nullish(),
  "importPrefixesInitial": z.array(z.string()).nullish(),
});

const AmlFilesystemPropertiesHsmCreate: z.ZodType = z.object({
  "settings": AmlFilesystemHsmSettingsCreate.nullish(),
});

const AmlFilesystemRootSquashSettingsCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "noSquashNidLists": z.string().nullish(),
  "squashUID": z.number().int().nullish(),
  "squashGID": z.number().int().nullish(),
});

const AmlFilesystemPropertiesCreate: z.ZodType = z.object({
  "storageCapacityTiB": z.number().nullish(),
  "filesystemSubnet": z.string().nullish(),
  "encryptionSettings": AmlFilesystemEncryptionSettingsCreate.nullish(),
  "maintenanceWindow": AmlFilesystemPropertiesMaintenanceWindowCreate.nullish(),
  "hsm": AmlFilesystemPropertiesHsmCreate.nullish(),
  "rootSquashSettings": AmlFilesystemRootSquashSettingsCreate.nullish(),
});

const UserAssignedIdentitiesValueCreate: z.ZodType = z.object({});

const AmlFilesystemIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueCreate.nullable(),
  ).nullish(),
});

const SkuNameCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const KeyVaultKeyReferenceSourceVaultUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const KeyVaultKeyReferenceUpdate: z.ZodType = z.object({
  "keyUrl": z.string().nullish(),
  "sourceVault": KeyVaultKeyReferenceSourceVaultUpdate.nullish(),
});

const AmlFilesystemEncryptionSettingsUpdate: z.ZodType = z.object({
  "keyEncryptionKey": KeyVaultKeyReferenceUpdate.nullish(),
});

const AmlFilesystemUpdatePropertiesMaintenanceWindowUpdate: z.ZodType = z
  .object({
    "dayOfWeek": z.string().nullish(),
    "timeOfDayUTC": z.string().nullish(),
  });

const AmlFilesystemRootSquashSettingsUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "noSquashNidLists": z.string().nullish(),
  "squashUID": z.number().int().nullish(),
  "squashGID": z.number().int().nullish(),
});

const AmlFilesystemUpdatePropertiesUpdate: z.ZodType = z.object({
  "encryptionSettings": AmlFilesystemEncryptionSettingsUpdate.nullish(),
  "maintenanceWindow": AmlFilesystemUpdatePropertiesMaintenanceWindowUpdate
    .nullish(),
  "rootSquashSettings": AmlFilesystemRootSquashSettingsUpdate.nullish(),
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

const AmlFilesystemHealth = z.looseObject({
  "state": z.string().describe("List of AML file system health states.")
    .nullish(),
  "statusCode": z.string().describe(
    "Server-defined error code for the AML file system health",
  ).nullish(),
  "statusDescription": z.string().describe("Describes the health state.")
    .nullish(),
});

const AmlFilesystemContainerStorageInterface = z.looseObject({
  "persistentVolumeClaim": z.string().describe(
    "Recommended AKS Persistent Volume Claim for the CSI driver, in Base64 encoded YAML",
  ).nullish(),
  "persistentVolume": z.string().describe(
    "Recommended AKS Persistent Volume for the CSI driver, in Base64 encoded YAML",
  ).nullish(),
  "storageClass": z.string().describe(
    "Recommended AKS Storage Class for the CSI driver, in Base64 encoded YAML",
  ).nullish(),
});

const AmlFilesystemClientInfo = z.looseObject({
  "mgsAddress": z.string().describe(
    "The IPv4 address used by clients to mount the AML file system's Lustre Management Service (MGS).",
  ).nullish(),
  "mountCommand": z.string().describe(
    "Recommended command to mount the AML file system",
  ).nullish(),
  "lustreVersion": z.string().describe(
    "The version of Lustre running in the AML file system",
  ).nullish(),
  "containerStorageInterface": AmlFilesystemContainerStorageInterface.describe(
    "Container Storage Interface information for the AML file system.",
  ).nullish(),
});

const KeyVaultKeyReferenceSourceVault = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
});

const KeyVaultKeyReference = z.looseObject({
  "keyUrl": z.string().describe(
    "The URL referencing a key encryption key in key vault.",
  ).nullish(),
  "sourceVault": KeyVaultKeyReferenceSourceVault.describe(
    "Describes a resource Id to source key vault.",
  ).nullish(),
});

const AmlFilesystemEncryptionSettings = z.looseObject({
  "keyEncryptionKey": KeyVaultKeyReference.describe(
    "Specifies the location of the encryption key in Key Vault.",
  ).nullish(),
});

const AmlFilesystemPropertiesMaintenanceWindow = z.looseObject({
  "dayOfWeek": z.string().describe(
    "Day of the week on which the maintenance window will occur.",
  ).nullish(),
  "timeOfDayUTC": z.string().describe(
    "The time of day (in UTC) to start the maintenance window.",
  ).nullish(),
});

const AmlFilesystemHsmSettings = z.looseObject({
  "container": z.string().describe(
    "Resource ID of storage container used for hydrating the namespace and archiving from the namespace. The resource provider must have permission to create SAS tokens on the storage account.",
  ).nullish(),
  "loggingContainer": z.string().describe(
    "Resource ID of storage container used for logging events and errors.  Must be a separate container in the same storage account as the hydration and archive container. The resource provider must have permission to create SAS tokens on the storage account.",
  ).nullish(),
  "importPrefix": z.string().describe(
    "Only blobs in the non-logging container that start with this path/prefix get imported into the cluster namespace. This is only used during initial creation of the AML file system. It automatically creates an import job resource that can be deleted.",
  ).nullish(),
  "importPrefixesInitial": z.array(z.string()).describe(
    "Only blobs in the non-logging container that start with one of the paths/prefixes in this array get imported into the cluster namespace. This is only used during initial creation of the AML file system and has '/' as the default value. It automatically creates an import job resource that can be deleted.",
  ).nullish(),
});

const AmlFilesystemArchiveStatus = z.looseObject({
  "state": z.string().describe("The state of the archive operation").nullish(),
  "lastCompletionTime": z.string().describe(
    "The time of the last completed archive operation",
  ).nullish(),
  "lastStartedTime": z.string().describe(
    "The time the latest archive operation started",
  ).nullish(),
  "percentComplete": z.number().int().describe(
    "The completion percentage of the archive operation",
  ).nullish(),
  "errorCode": z.string().describe(
    "Server-defined error code for the archive operation",
  ).nullish(),
  "errorMessage": z.string().describe(
    "Server-defined error message for the archive operation",
  ).nullish(),
});

const AmlFilesystemArchive = z.looseObject({
  "filesystemPath": z.string().describe(
    "Lustre file system path to archive relative to the file system root.  Specify '/' to archive all modified data.",
  ).nullish(),
  "status": AmlFilesystemArchiveStatus.describe("The status of the archive")
    .nullish(),
});

const AmlFilesystemPropertiesHsm = z.looseObject({
  "settings": AmlFilesystemHsmSettings.describe(
    "Specifies HSM settings of the AML file system.",
  ).nullish(),
  "archiveStatus": z.array(AmlFilesystemArchive).describe("Archive status")
    .nullish(),
});

const AmlFilesystemRootSquashSettings = z.looseObject({
  "mode": z.string().describe(
    "Squash mode of the AML file system. 'All': User and Group IDs on files will be squashed to the provided values for all users on non-trusted systems. 'RootOnly': User and Group IDs on files will be squashed to provided values for solely the root user on non-trusted systems. 'None': No squashing of User and Group IDs is performed for any users on any systems.",
  ).nullish(),
  "noSquashNidLists": z.string().describe(
    "Semicolon separated NID IP Address list(s) to be added to the TrustedSystems.",
  ).nullish(),
  "squashUID": z.number().int().describe("User ID to squash to.").nullish(),
  "squashGID": z.number().int().describe("Group ID to squash to.").nullish(),
  "status": z.string().describe("AML file system squash status.").nullish(),
});

const AmlFilesystemProperties = z.looseObject({
  "storageCapacityTiB": z.number().describe(
    "The size of the AML file system, in TiB. This might be rounded up.",
  ).nullish(),
  "currentStorageCapacityTiB": z.number().describe(
    "The current storage capacity of the AML file system, in TiB. This reflects the actual capacity including any expansions.",
  ).nullish(),
  "clusterUuid": z.string().describe(
    "The unique identifier of the AML file system cluster.",
  ).nullish(),
  "health": AmlFilesystemHealth.describe("Health of the AML file system.")
    .nullish(),
  "provisioningState": z.string().describe("ARM provisioning state.").nullish(),
  "filesystemSubnet": z.string().describe(
    "Subnet used for managing the AML file system and for client-facing operations. This subnet should have at least a /24 subnet mask within the VNET's address space.",
  ).nullish(),
  "clientInfo": AmlFilesystemClientInfo.describe(
    "Client information for the AML file system.",
  ).nullish(),
  "throughputProvisionedMBps": z.number().int().describe(
    "Throughput provisioned in MB per sec, calculated as storageCapacityTiB * per-unit storage throughput",
  ).nullish(),
  "encryptionSettings": AmlFilesystemEncryptionSettings.describe(
    "Specifies encryption settings of the AML file system.",
  ).nullish(),
  "maintenanceWindow": AmlFilesystemPropertiesMaintenanceWindow.describe(
    "Start time of a 30-minute weekly maintenance window.",
  ).nullish(),
  "hsm": AmlFilesystemPropertiesHsm.describe(
    "Hydration and archive settings and status",
  ).nullish(),
  "rootSquashSettings": AmlFilesystemRootSquashSettings.describe(
    "Specifies root squash settings of the AML file system.",
  ).nullish(),
});

const UserAssignedIdentitiesValue = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the user-assigned identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "The client ID of the user-assigned identity.",
  ).nullish(),
});

const AmlFilesystemIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID for the user-assigned identity of the resource.",
  ).nullish(),
  "tenantId": z.string().describe("The tenant ID associated with the resource.")
    .nullish(),
  "type": z.string().describe("The type of identity used for the resource.")
    .nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValue.nullable(),
  ).describe(
    "A dictionary where each key is a user assigned identity resource ID, and each key's value is an empty dictionary.",
  ).nullish(),
});

const SkuName = z.looseObject({
  "name": z.string().describe("SKU name for this resource.").nullish(),
});

const AmlFilesystem = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name for the AML file system. Allows alphanumerics, underscores, and hyphens. Start and end with alphanumeric.",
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
  "properties": AmlFilesystemProperties.describe(
    "Properties of the AML file system.",
  ).nullish(),
  "identity": AmlFilesystemIdentity.describe(
    "The managed identity used by the AML file system, if configured.",
  ).nullish(),
  "sku": SkuName.describe("SKU for the resource.").nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AmlFilesystemPropertiesCreate.nullish(),
  "identity": AmlFilesystemIdentityCreate.nullish(),
  "sku": SkuNameCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AmlFilesystemUpdatePropertiesUpdate.nullish(),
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
    "Name of the aml-filesystem (path parameter amlFilesystemName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "storageCapacityTiB": z.number().describe(
      "The size of the AML file system, in TiB. This might be rounded up. Set at create; cannot change.",
    ).nullish(),
    "filesystemSubnet": z.string().describe(
      "Subnet used for managing the AML file system and for client-facing operations. This subnet should have at least a /24 subnet mask within the VNET's address space. Set at create; cannot change.",
    ).nullish(),
    "encryptionSettings": AmlFilesystemEncryptionSettingsInput.describe(
      "Specifies encryption settings of the AML file system.",
    ).nullish(),
    "maintenanceWindow": z.object({
      "dayOfWeek": z.enum([
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ]).describe("Day of the week on which the maintenance window will occur.")
        .nullish(),
      "timeOfDayUTC": z.string().describe(
        "The time of day (in UTC) to start the maintenance window.",
      ).nullish(),
    }).describe("Start time of a 30-minute weekly maintenance window.")
      .nullish(),
    "hsm": AmlFilesystemPropertiesHsmInput.describe(
      "Hydration and archive settings and status",
    ).nullish(),
    "rootSquashSettings": AmlFilesystemRootSquashSettingsInput.describe(
      "Specifies root squash settings of the AML file system.",
    ).nullish(),
  }).describe("Properties of the AML file system.").nullish(),
  "identity": AmlFilesystemIdentityInput.describe(
    "The managed identity used by the AML file system, if configured.",
  ).nullish(),
  "sku": SkuNameInput.describe("SKU for the resource.").nullish(),
  "zones": z.array(z.string()).describe(
    "The availability zones. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.StorageCache/amlFilesystems. Registered at `@swamp/azure/storagecache/aml-filesystem`. */
export const model = {
  type: "@swamp/azure/storagecache/aml-filesystem",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.StorageCache/amlFilesystems as last read from Azure",
      schema: AmlFilesystem,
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
      description: "A aml-filesystem found by list, named from its ARM ID",
      schema: AmlFilesystem,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the aml-filesystem, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns an AML file system.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the aml-filesystem is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an AML file system instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Schedules an AML file system for deletion.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List aml-filesystem resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "archive": {
      description: "Archive data from the AML file system.",
      arguments: z.object({
        "filesystemPath": z.string().describe(
          "Lustre file system path to archive relative to the file system root.  Specify '/' to archive all modified data.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["archive"], "archive", args, true),
    },
    "cancelArchive": {
      description: "Cancel archiving data from the AML file system.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cancelArchive"],
          "cancelArchive",
          args,
          true,
        ),
    },
  },
};
