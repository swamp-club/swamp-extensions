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

// Auto-generated extension model for @swamp/azure/compute/disk
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/disks.
 *
 * Disk resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/disks/{diskName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02",
      "2025-01-02",
      "2024-03-02",
      "2023-10-02",
      "2023-04-02",
      "2023-01-02",
      "2022-07-02",
      "2022-03-02",
      "2021-12-01",
      "2021-08-01",
      "2021-04-01",
      "2020-12-01",
      "2020-09-30",
      "2020-06-30",
      "2020-05-01",
      "2019-11-01",
      "2019-07-01",
      "2019-03-01",
      "2018-09-30",
      "2018-06-01",
      "2018-04-01",
      "2017-03-30",
      "2016-04-30-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/disks/{diskName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02",
      "2025-01-02",
      "2024-03-02",
      "2023-10-02",
      "2023-04-02",
      "2023-01-02",
      "2022-07-02",
      "2022-03-02",
      "2021-12-01",
      "2021-08-01",
      "2021-04-01",
      "2020-12-01",
      "2020-09-30",
      "2020-06-30",
      "2020-05-01",
      "2019-11-01",
      "2019-07-01",
      "2019-03-01",
      "2018-09-30",
      "2018-06-01",
      "2018-04-01",
      "2017-03-30",
      "2016-04-30-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/disks/{diskName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02",
      "2025-01-02",
      "2024-03-02",
      "2023-10-02",
      "2023-04-02",
      "2023-01-02",
      "2022-07-02",
      "2022-03-02",
      "2021-12-01",
      "2021-08-01",
      "2021-04-01",
      "2020-12-01",
      "2020-09-30",
      "2020-06-30",
      "2020-05-01",
      "2019-11-01",
      "2019-07-01",
      "2019-03-01",
      "2018-09-30",
      "2018-06-01",
      "2018-04-01",
      "2017-03-30",
      "2016-04-30-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/disks/{diskName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-02",
      "2025-01-02",
      "2024-03-02",
      "2023-10-02",
      "2023-04-02",
      "2023-01-02",
      "2022-07-02",
      "2022-03-02",
      "2021-12-01",
      "2021-08-01",
      "2021-04-01",
      "2020-12-01",
      "2020-09-30",
      "2020-06-30",
      "2020-05-01",
      "2019-11-01",
      "2019-07-01",
      "2019-03-01",
      "2018-09-30",
      "2018-06-01",
      "2018-04-01",
      "2017-03-30",
      "2016-04-30-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/disks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02",
      "2025-01-02",
      "2024-03-02",
      "2023-10-02",
      "2023-04-02",
      "2023-01-02",
      "2022-07-02",
      "2022-03-02",
      "2021-12-01",
      "2021-08-01",
      "2021-04-01",
      "2020-12-01",
      "2020-09-30",
      "2020-06-30",
      "2020-05-01",
      "2019-11-01",
      "2019-07-01",
      "2019-03-01",
      "2018-09-30",
      "2018-06-01",
      "2018-04-01",
      "2017-03-30",
      "2016-04-30-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/disks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02",
      "2025-01-02",
      "2024-03-02",
      "2023-10-02",
      "2023-04-02",
      "2023-01-02",
      "2022-07-02",
      "2022-03-02",
      "2021-12-01",
      "2021-08-01",
      "2021-04-01",
      "2020-12-01",
      "2020-09-30",
      "2020-06-30",
      "2020-05-01",
      "2019-11-01",
      "2019-07-01",
      "2019-03-01",
      "2018-09-30",
      "2018-06-01",
      "2018-04-01",
      "2017-03-30",
      "2016-04-30-preview",
    ],
  },
  "grantAccess": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/disks/{diskName}/beginGetAccess",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "access",
        "wire": "access",
      },
      {
        "arg": "durationInSeconds",
        "wire": "durationInSeconds",
      },
      {
        "arg": "getSecureVMGuestStateSAS",
        "wire": "getSecureVMGuestStateSAS",
      },
      {
        "arg": "fileFormat",
        "wire": "fileFormat",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02",
      "2025-01-02",
      "2024-03-02",
      "2023-10-02",
      "2023-04-02",
      "2023-01-02",
      "2022-07-02",
      "2022-03-02",
      "2021-12-01",
      "2021-08-01",
      "2021-04-01",
      "2020-12-01",
      "2020-09-30",
      "2020-06-30",
      "2020-05-01",
      "2019-11-01",
      "2019-07-01",
      "2019-03-01",
      "2018-09-30",
      "2018-06-01",
      "2018-04-01",
      "2017-03-30",
      "2016-04-30-preview",
    ],
  },
  "revokeAccess": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/disks/{diskName}/endGetAccess",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-02",
      "2025-01-02",
      "2024-03-02",
      "2023-10-02",
      "2023-04-02",
      "2023-01-02",
      "2022-07-02",
      "2022-03-02",
      "2021-12-01",
      "2021-08-01",
      "2021-04-01",
      "2020-12-01",
      "2020-09-30",
      "2020-06-30",
      "2020-05-01",
      "2019-11-01",
      "2019-07-01",
      "2019-03-01",
      "2018-09-30",
      "2018-06-01",
      "2018-04-01",
      "2017-03-30",
      "2016-04-30-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "disks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/disks/{diskName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "diskName": "name",
    },
    "knownApiVersions": [
      "2026-03-02",
      "2025-01-02",
      "2024-03-02",
      "2023-10-02",
      "2023-04-02",
      "2023-01-02",
      "2022-07-02",
      "2022-03-02",
      "2021-12-01",
      "2021-08-01",
      "2021-04-01",
      "2020-12-01",
      "2020-09-30",
      "2020-06-30",
      "2020-05-01",
      "2019-11-01",
      "2019-07-01",
      "2019-03-01",
      "2018-09-30",
      "2018-06-01",
      "2018-04-01",
      "2017-03-30",
      "2016-04-30-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "tags",
        "2017-03-30",
        null,
      ],
      [
        "location",
        "2017-03-30",
        null,
      ],
      [
        "properties",
        "2017-03-30",
        null,
      ],
      [
        "properties.osType",
        "2017-03-30",
        null,
      ],
      [
        "properties.hyperVGeneration",
        "2018-09-30",
        null,
      ],
      [
        "properties.purchasePlan",
        "2020-09-30",
        null,
      ],
      [
        "properties.purchasePlan.name",
        "2020-09-30",
        null,
      ],
      [
        "properties.purchasePlan.publisher",
        "2020-09-30",
        null,
      ],
      [
        "properties.purchasePlan.product",
        "2020-09-30",
        null,
      ],
      [
        "properties.purchasePlan.promotionCode",
        "2020-09-30",
        null,
      ],
      [
        "properties.supportedCapabilities",
        "2021-04-01",
        null,
      ],
      [
        "properties.supportedCapabilities.diskControllerTypes",
        "2022-07-02",
        null,
      ],
      [
        "properties.supportedCapabilities.acceleratedNetwork",
        "2021-04-01",
        null,
      ],
      [
        "properties.supportedCapabilities.architecture",
        "2021-12-01",
        null,
      ],
      [
        "properties.supportedCapabilities.supportedSecurityOption",
        "2025-01-02",
        null,
      ],
      [
        "properties.creationData",
        "2017-03-30",
        null,
      ],
      [
        "properties.creationData.createOption",
        "2017-03-30",
        null,
      ],
      [
        "properties.creationData.storageAccountId",
        "2017-03-30",
        null,
      ],
      [
        "properties.creationData.imageReference",
        "2017-03-30",
        null,
      ],
      [
        "properties.creationData.imageReference.id",
        "2017-03-30",
        null,
      ],
      [
        "properties.creationData.imageReference.sharedGalleryImageId",
        "2022-03-02",
        null,
      ],
      [
        "properties.creationData.imageReference.communityGalleryImageId",
        "2022-03-02",
        null,
      ],
      [
        "properties.creationData.imageReference.lun",
        "2017-03-30",
        null,
      ],
      [
        "properties.creationData.galleryImageReference",
        "2019-11-01",
        null,
      ],
      [
        "properties.creationData.galleryImageReference.id",
        "2019-11-01",
        null,
      ],
      [
        "properties.creationData.galleryImageReference.sharedGalleryImageId",
        "2022-03-02",
        null,
      ],
      [
        "properties.creationData.galleryImageReference.communityGalleryImageId",
        "2022-03-02",
        null,
      ],
      [
        "properties.creationData.galleryImageReference.lun",
        "2019-11-01",
        null,
      ],
      [
        "properties.creationData.sourceUri",
        "2017-03-30",
        null,
      ],
      [
        "properties.creationData.sourceResourceId",
        "2017-03-30",
        null,
      ],
      [
        "properties.creationData.uploadSizeBytes",
        "2019-03-01",
        null,
      ],
      [
        "properties.creationData.logicalSectorSize",
        "2020-06-30",
        null,
      ],
      [
        "properties.creationData.securityDataUri",
        "2021-08-01",
        null,
      ],
      [
        "properties.creationData.securityMetadataUri",
        "2025-01-02",
        null,
      ],
      [
        "properties.creationData.performancePlus",
        "2022-07-02",
        null,
      ],
      [
        "properties.creationData.elasticSanResourceId",
        "2023-04-02",
        null,
      ],
      [
        "properties.creationData.provisionedBandwidthCopySpeed",
        "2023-10-02",
        null,
      ],
      [
        "properties.creationData.instantAccessDurationMinutes",
        "2025-01-02",
        null,
      ],
      [
        "properties.diskSizeGB",
        "2017-03-30",
        null,
      ],
      [
        "properties.encryptionSettingsCollection",
        "2018-09-30",
        null,
      ],
      [
        "properties.encryptionSettingsCollection.enabled",
        "2018-09-30",
        null,
      ],
      [
        "properties.encryptionSettingsCollection.encryptionSettings",
        "2018-09-30",
        null,
      ],
      [
        "properties.encryptionSettingsCollection.encryptionSettings[].diskEncryptionKey",
        "2018-09-30",
        null,
      ],
      [
        "properties.encryptionSettingsCollection.encryptionSettings[].diskEncryptionKey.sourceVault",
        "2018-09-30",
        null,
      ],
      [
        "properties.encryptionSettingsCollection.encryptionSettings[].diskEncryptionKey.sourceVault.id",
        "2018-09-30",
        null,
      ],
      [
        "properties.encryptionSettingsCollection.encryptionSettings[].diskEncryptionKey.secretUrl",
        "2018-09-30",
        null,
      ],
      [
        "properties.encryptionSettingsCollection.encryptionSettings[].keyEncryptionKey",
        "2018-09-30",
        null,
      ],
      [
        "properties.encryptionSettingsCollection.encryptionSettings[].keyEncryptionKey.sourceVault",
        "2018-09-30",
        null,
      ],
      [
        "properties.encryptionSettingsCollection.encryptionSettings[].keyEncryptionKey.sourceVault.id",
        "2018-09-30",
        null,
      ],
      [
        "properties.encryptionSettingsCollection.encryptionSettings[].keyEncryptionKey.keyUrl",
        "2018-09-30",
        null,
      ],
      [
        "properties.encryptionSettingsCollection.encryptionSettingsVersion",
        "2019-03-01",
        null,
      ],
      [
        "properties.diskIOPSReadWrite",
        "2018-06-01",
        null,
      ],
      [
        "properties.diskMBpsReadWrite",
        "2018-06-01",
        null,
      ],
      [
        "properties.diskIOPSReadOnly",
        "2019-11-01",
        null,
      ],
      [
        "properties.diskMBpsReadOnly",
        "2019-11-01",
        null,
      ],
      [
        "properties.encryption",
        "2019-07-01",
        null,
      ],
      [
        "properties.encryption.diskEncryptionSetId",
        "2019-07-01",
        null,
      ],
      [
        "properties.encryption.type",
        "2019-07-01",
        null,
      ],
      [
        "properties.maxShares",
        "2019-11-01",
        null,
      ],
      [
        "properties.networkAccessPolicy",
        "2020-05-01",
        null,
      ],
      [
        "properties.diskAccessId",
        "2020-05-01",
        null,
      ],
      [
        "properties.tier",
        "2020-06-30",
        null,
      ],
      [
        "properties.burstingEnabled",
        "2020-09-30",
        null,
      ],
      [
        "properties.supportsHibernation",
        "2020-12-01",
        null,
      ],
      [
        "properties.securityProfile",
        "2020-12-01",
        null,
      ],
      [
        "properties.securityProfile.securityType",
        "2020-12-01",
        null,
      ],
      [
        "properties.securityProfile.secureVMDiskEncryptionSetId",
        "2021-08-01",
        null,
      ],
      [
        "properties.completionPercent",
        "2021-04-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataAccessAuthMode",
        "2021-12-01",
        null,
      ],
      [
        "properties.optimizedForFrequentAttach",
        "2022-07-02",
        null,
      ],
      [
        "properties.availabilityPolicy",
        "2025-01-02",
        null,
      ],
      [
        "properties.availabilityPolicy.actionOnDiskDelay",
        "2025-01-02",
        null,
      ],
      [
        "sku",
        "2017-03-30",
        null,
      ],
      [
        "sku.name",
        "2017-03-30",
        null,
      ],
      [
        "zones",
        "2017-03-30",
        null,
      ],
      [
        "extendedLocation",
        "2020-09-30",
        null,
      ],
      [
        "extendedLocation.name",
        "2020-09-30",
        null,
      ],
      [
        "extendedLocation.type",
        "2020-09-30",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DiskPurchasePlanInput = z.object({
  "name": z.string().describe("The plan ID."),
  "publisher": z.string().describe("The publisher ID."),
  "product": z.string().describe(
    "Specifies the product of the image from the marketplace. This is the same value as Offer under the imageReference element.",
  ),
  "promotionCode": z.string().describe("The Offer Promotion Code.").nullish(),
});

const SupportedCapabilitiesInput = z.object({
  "diskControllerTypes": z.string().describe(
    "The disk controllers that an OS disk supports. If set it can be SCSI or SCSI, NVME or NVME, SCSI.",
  ).nullish(),
  "acceleratedNetwork": z.boolean().describe(
    "True if the image from which the OS disk is created supports accelerated networking.",
  ).nullish(),
  "architecture": z.string().describe(
    "CPU architecture supported by an OS disk. Known values: x64, Arm64.",
  ).nullish(),
  "supportedSecurityOption": z.string().describe(
    "Refers to the security capability of the disk supported to create a Trusted launch or Confidential VM Known values: TrustedLaunchSupported, TrustedLaunchAndConfidentialVMSupported.",
  ).nullish(),
});

const ImageDiskReferenceInput = z.object({
  "id": z.string().describe(
    "A relative uri containing either a Platform Image Repository, user image, or Azure Compute Gallery image reference.",
  ).nullish(),
  "sharedGalleryImageId": z.string().describe(
    "A relative uri containing a direct shared Azure Compute Gallery image reference.",
  ).nullish(),
  "communityGalleryImageId": z.string().describe(
    "A relative uri containing a community Azure Compute Gallery image reference.",
  ).nullish(),
  "lun": z.number().int().describe(
    "If the disk is created from an image's data disk, this is an index that indicates which of the data disks in the image to use. For OS disks, this field is null.",
  ).nullish(),
});

const CreationDataInput = z.object({
  "createOption": z.string().describe(
    "This enumerates the possible sources of a disk's creation. Known values: Empty, Attach, FromImage, Import, Copy, Restore, Upload, CopyStart, ImportSecure, UploadPreparedSecure, CopyFromSanSnapshot.",
  ),
  "storageAccountId": z.string().describe(
    "Required if createOption is Import. The Azure Resource Manager identifier of the storage account containing the blob to import as a disk.",
  ).nullish(),
  "imageReference": ImageDiskReferenceInput.describe(
    "Disk source information for PIR or user images.",
  ).nullish(),
  "galleryImageReference": ImageDiskReferenceInput.describe(
    "Required if creating from a Gallery Image. The id/sharedGalleryImageId/communityGalleryImageId of the ImageDiskReference will be the ARM id of the shared galley image version from which to create a disk.",
  ).nullish(),
  "sourceUri": z.string().describe(
    "If createOption is Import, this is the URI of a blob to be imported into a managed disk.",
  ).nullish(),
  "sourceResourceId": z.string().describe(
    "If createOption is Copy, this is the ARM id of the source snapshot or disk.",
  ).nullish(),
  "uploadSizeBytes": z.number().int().describe(
    "If createOption is Upload, this is the size of the contents of the upload including the VHD footer. This value should be between 20972032 (20 MiB + 512 bytes for the VHD footer) and 35183298347520 bytes (32 TiB + 512 bytes for the VHD footer).",
  ).nullish(),
  "logicalSectorSize": z.number().int().describe(
    "Logical sector size in bytes for Ultra disks. Supported values are 512 ad 4096. 4096 is the default.",
  ).nullish(),
  "securityDataUri": z.string().describe(
    "If createOption is ImportSecure, this is the URI of a blob to be imported into VM guest state.",
  ).nullish(),
  "securityMetadataUri": z.string().describe(
    "If createOption is ImportSecure, this is the URI of a blob to be imported into VM metadata for Confidential VM.",
  ).nullish(),
  "performancePlus": z.boolean().describe(
    "Set this flag to true to get a boost on the performance target of the disk deployed, see here on the respective performance target. This flag can only be set on disk creation time and cannot be disabled after enabled.",
  ).nullish(),
  "elasticSanResourceId": z.string().describe(
    "Required if createOption is CopyFromSanSnapshot. This is the ARM id of the source elastic san volume snapshot.",
  ).nullish(),
  "provisionedBandwidthCopySpeed": z.string().describe(
    "If this field is set on a snapshot and createOption is CopyStart, the snapshot will be copied at a quicker speed. Known values: None, Enhanced.",
  ).nullish(),
  "instantAccessDurationMinutes": z.number().int().describe(
    "For snapshots created from Premium SSD v2 or Ultra disk, this property determines the time in minutes the snapshot is retained for instant access to enable faster restore.",
  ).nullish(),
});

const SourceVaultInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
});

const KeyVaultAndSecretReferenceInput = z.object({
  "sourceVault": SourceVaultInput.describe(
    "Resource id of the KeyVault containing the key or secret",
  ),
  "secretUrl": z.string().describe(
    "Url pointing to a key or secret in KeyVault",
  ),
});

const KeyVaultAndKeyReferenceInput = z.object({
  "sourceVault": SourceVaultInput.describe(
    "Resource id of the KeyVault containing the key or secret",
  ),
  "keyUrl": z.string().describe("Url pointing to a key or secret in KeyVault"),
});

const EncryptionSettingsElementInput = z.object({
  "diskEncryptionKey": KeyVaultAndSecretReferenceInput.describe(
    "Key Vault Secret Url and vault id of the disk encryption key",
  ).nullish(),
  "keyEncryptionKey": KeyVaultAndKeyReferenceInput.describe(
    "Key Vault Key Url and vault id of the key encryption key. KeyEncryptionKey is optional and when provided is used to unwrap the disk encryption key.",
  ).nullish(),
});

const EncryptionSettingsCollectionInput = z.object({
  "enabled": z.boolean().describe(
    "Set this flag to true and provide DiskEncryptionKey and optional KeyEncryptionKey to enable encryption. Set this flag to false and remove DiskEncryptionKey and KeyEncryptionKey to disable encryption. If EncryptionSettings is null in the request object, the existing settings remain unchanged.",
  ),
  "encryptionSettings": z.array(EncryptionSettingsElementInput).describe(
    "A collection of encryption settings, one for each disk volume.",
  ).nullish(),
  "encryptionSettingsVersion": z.string().describe(
    "Describes what type of encryption is used for the disks. Once this field is set, it cannot be overwritten. '1.0' corresponds to Azure Disk Encryption with AAD app.'1.1' corresponds to Azure Disk Encryption.",
  ).nullish(),
});

const EncryptionInput = z.object({
  "diskEncryptionSetId": z.string().describe(
    "ResourceId of the disk encryption set to use for enabling encryption at rest.",
  ).nullish(),
  "type": z.string().describe(
    "The type of key used to encrypt the data of the disk. Known values: EncryptionAtRestWithPlatformKey, EncryptionAtRestWithCustomerKey, EncryptionAtRestWithPlatformAndCustomerKeys.",
  ).nullish(),
});

const DiskSecurityProfileInput = z.object({
  "securityType": z.string().describe(
    "Specifies the SecurityType of the VM. Applicable for OS disks only. Known values: TrustedLaunch, ConfidentialVM_VMGuestStateOnlyEncryptedWithPlatformKey, ConfidentialVM_DiskEncryptedWithPlatformKey, ConfidentialVM_DiskEncryptedWithCustomerKey, ConfidentialVM_NonPersistedTPM.",
  ).nullish(),
  "secureVMDiskEncryptionSetId": z.string().describe(
    "ResourceId of the disk encryption set associated to Confidential VM supported disk encrypted with customer managed key",
  ).nullish(),
});

const AvailabilityPolicyInput = z.object({
  "actionOnDiskDelay": z.string().describe(
    "Determines on how to handle disks with slow I/O. Known values: None, AutomaticReattach.",
  ).nullish(),
});

const DiskPropertiesInput = z.object({
  "osType": z.enum(["Windows", "Linux"]).describe("The Operating System type.")
    .nullish(),
  "hyperVGeneration": z.string().describe(
    "The hypervisor generation of the Virtual Machine. Applicable to OS disks only. Known values: V1, V2.",
  ).nullish(),
  "purchasePlan": DiskPurchasePlanInput.describe(
    "Purchase plan information for the the image from which the OS disk was created. E.g. - {name: 2019-Datacenter, publisher: MicrosoftWindowsServer, product: WindowsServer}",
  ).nullish(),
  "supportedCapabilities": SupportedCapabilitiesInput.describe(
    "List of supported capabilities for the image from which the OS disk was created.",
  ).nullish(),
  "creationData": CreationDataInput.describe(
    "Disk source information. CreationData information cannot be changed after the disk has been created.",
  ),
  "diskSizeGB": z.number().int().describe(
    "If creationData.createOption is Empty, this field is mandatory and it indicates the size of the disk to create. If this field is present for updates or creation with other options, it indicates a resize. Resizes are only allowed if the disk is not attached to a running VM, and can only increase the disk's size.",
  ).nullish(),
  "encryptionSettingsCollection": EncryptionSettingsCollectionInput.describe(
    "Encryption settings collection used for Azure Disk Encryption, can contain multiple encryption settings per disk or snapshot.",
  ).nullish(),
  "diskIOPSReadWrite": z.number().int().describe(
    "The number of IOPS allowed for this disk; only settable for UltraSSD disks. One operation can transfer between 4k and 256k bytes.",
  ).nullish(),
  "diskMBpsReadWrite": z.number().int().describe(
    "The bandwidth allowed for this disk; only settable for UltraSSD disks. MBps means millions of bytes per second - MB here uses the ISO notation, of powers of 10.",
  ).nullish(),
  "diskIOPSReadOnly": z.number().int().describe(
    "The total number of IOPS that will be allowed across all VMs mounting the shared disk as ReadOnly. One operation can transfer between 4k and 256k bytes.",
  ).nullish(),
  "diskMBpsReadOnly": z.number().int().describe(
    "The total throughput (MBps) that will be allowed across all VMs mounting the shared disk as ReadOnly. MBps means millions of bytes per second - MB here uses the ISO notation, of powers of 10.",
  ).nullish(),
  "encryption": EncryptionInput.describe(
    "Encryption property can be used to encrypt data at rest with customer managed keys or platform managed keys.",
  ).nullish(),
  "maxShares": z.number().int().describe(
    "The maximum number of VMs that can attach to the disk at the same time. Value greater than one indicates a disk that can be mounted on multiple VMs at the same time.",
  ).nullish(),
  "networkAccessPolicy": z.string().describe(
    "Policy for accessing the disk via network. Known values: AllowAll, AllowPrivate, DenyAll.",
  ).nullish(),
  "diskAccessId": z.string().describe(
    "ARM id of the DiskAccess resource for using private endpoints on disks.",
  ).nullish(),
  "tier": z.string().describe(
    "Performance tier of the disk (e.g, P4, S10) as described here: https://azure.microsoft.com/en-us/pricing/details/managed-disks/. Does not apply to Ultra disks.",
  ).nullish(),
  "burstingEnabled": z.boolean().describe(
    "Set to true to enable bursting beyond the provisioned performance target of the disk. Bursting is disabled by default. Does not apply to Ultra disks.",
  ).nullish(),
  "supportsHibernation": z.boolean().describe(
    "Indicates the OS on a disk supports hibernation.",
  ).nullish(),
  "securityProfile": DiskSecurityProfileInput.describe(
    "Contains the security related information for the resource.",
  ).nullish(),
  "completionPercent": z.number().describe(
    "Percentage complete for the background copy when a resource is created via the CopyStart operation.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Policy for controlling export on the disk. Known values: Enabled, Disabled.",
  ).nullish(),
  "dataAccessAuthMode": z.string().describe(
    "Additional authentication requirements when exporting or uploading to a disk or snapshot. Known values: AzureActiveDirectory, None.",
  ).nullish(),
  "optimizedForFrequentAttach": z.boolean().describe(
    "Setting this property to true improves reliability and performance of data disks that are frequently (more than 5 times a day) by detached from one virtual machine and attached to another. This property should not be set for disks that are not detached and attached frequently as it causes the disks to not align with the fault domain of the virtual machine.",
  ).nullish(),
  "availabilityPolicy": AvailabilityPolicyInput.describe(
    "Determines how platform treats disk failures",
  ).nullish(),
});

const DiskSkuInput = z.object({
  "name": z.string().describe(
    "The sku name. Known values: Standard_LRS, Premium_LRS, StandardSSD_LRS, UltraSSD_LRS, Premium_ZRS, StandardSSD_ZRS, PremiumV2_LRS.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone.",
  ).nullish(),
});

const DiskPurchasePlanCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
});

const SupportedCapabilitiesCreate: z.ZodType = z.object({
  "diskControllerTypes": z.string().nullish(),
  "acceleratedNetwork": z.boolean().nullish(),
  "architecture": z.string().nullish(),
  "supportedSecurityOption": z.string().nullish(),
});

const ImageDiskReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "sharedGalleryImageId": z.string().nullish(),
  "communityGalleryImageId": z.string().nullish(),
  "lun": z.number().int().nullish(),
});

const CreationDataCreate: z.ZodType = z.object({
  "createOption": z.string().nullish(),
  "storageAccountId": z.string().nullish(),
  "imageReference": ImageDiskReferenceCreate.nullish(),
  "galleryImageReference": ImageDiskReferenceCreate.nullish(),
  "sourceUri": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "uploadSizeBytes": z.number().int().nullish(),
  "logicalSectorSize": z.number().int().nullish(),
  "securityDataUri": z.string().nullish(),
  "securityMetadataUri": z.string().nullish(),
  "performancePlus": z.boolean().nullish(),
  "elasticSanResourceId": z.string().nullish(),
  "provisionedBandwidthCopySpeed": z.string().nullish(),
  "instantAccessDurationMinutes": z.number().int().nullish(),
});

const SourceVaultCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const KeyVaultAndSecretReferenceCreate: z.ZodType = z.object({
  "sourceVault": SourceVaultCreate.nullish(),
  "secretUrl": z.string().nullish(),
});

const KeyVaultAndKeyReferenceCreate: z.ZodType = z.object({
  "sourceVault": SourceVaultCreate.nullish(),
  "keyUrl": z.string().nullish(),
});

const EncryptionSettingsElementCreate: z.ZodType = z.object({
  "diskEncryptionKey": KeyVaultAndSecretReferenceCreate.nullish(),
  "keyEncryptionKey": KeyVaultAndKeyReferenceCreate.nullish(),
});

const EncryptionSettingsCollectionCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "encryptionSettings": z.array(EncryptionSettingsElementCreate).nullish(),
  "encryptionSettingsVersion": z.string().nullish(),
});

const EncryptionCreate: z.ZodType = z.object({
  "diskEncryptionSetId": z.string().nullish(),
  "type": z.string().nullish(),
});

const DiskSecurityProfileCreate: z.ZodType = z.object({
  "securityType": z.string().nullish(),
  "secureVMDiskEncryptionSetId": z.string().nullish(),
});

const AvailabilityPolicyCreate: z.ZodType = z.object({
  "actionOnDiskDelay": z.string().nullish(),
});

const DiskPropertiesCreate: z.ZodType = z.object({
  "osType": z.string().nullish(),
  "hyperVGeneration": z.string().nullish(),
  "purchasePlan": DiskPurchasePlanCreate.nullish(),
  "supportedCapabilities": SupportedCapabilitiesCreate.nullish(),
  "creationData": CreationDataCreate.nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "encryptionSettingsCollection": EncryptionSettingsCollectionCreate.nullish(),
  "diskIOPSReadWrite": z.number().int().nullish(),
  "diskMBpsReadWrite": z.number().int().nullish(),
  "diskIOPSReadOnly": z.number().int().nullish(),
  "diskMBpsReadOnly": z.number().int().nullish(),
  "encryption": EncryptionCreate.nullish(),
  "maxShares": z.number().int().nullish(),
  "networkAccessPolicy": z.string().nullish(),
  "diskAccessId": z.string().nullish(),
  "tier": z.string().nullish(),
  "burstingEnabled": z.boolean().nullish(),
  "supportsHibernation": z.boolean().nullish(),
  "securityProfile": DiskSecurityProfileCreate.nullish(),
  "completionPercent": z.number().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "dataAccessAuthMode": z.string().nullish(),
  "optimizedForFrequentAttach": z.boolean().nullish(),
  "availabilityPolicy": AvailabilityPolicyCreate.nullish(),
});

const DiskSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const SourceVaultUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const KeyVaultAndSecretReferenceUpdate: z.ZodType = z.object({
  "sourceVault": SourceVaultUpdate.nullish(),
  "secretUrl": z.string().nullish(),
});

const KeyVaultAndKeyReferenceUpdate: z.ZodType = z.object({
  "sourceVault": SourceVaultUpdate.nullish(),
  "keyUrl": z.string().nullish(),
});

const EncryptionSettingsElementUpdate: z.ZodType = z.object({
  "diskEncryptionKey": KeyVaultAndSecretReferenceUpdate.nullish(),
  "keyEncryptionKey": KeyVaultAndKeyReferenceUpdate.nullish(),
});

const EncryptionSettingsCollectionUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "encryptionSettings": z.array(EncryptionSettingsElementUpdate).nullish(),
  "encryptionSettingsVersion": z.string().nullish(),
});

const EncryptionUpdate: z.ZodType = z.object({
  "diskEncryptionSetId": z.string().nullish(),
  "type": z.string().nullish(),
});

const DiskPurchasePlanUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
});

const SupportedCapabilitiesUpdate: z.ZodType = z.object({
  "diskControllerTypes": z.string().nullish(),
  "acceleratedNetwork": z.boolean().nullish(),
  "architecture": z.string().nullish(),
  "supportedSecurityOption": z.string().nullish(),
});

const AvailabilityPolicyUpdate: z.ZodType = z.object({
  "actionOnDiskDelay": z.string().nullish(),
});

const DiskUpdatePropertiesUpdate: z.ZodType = z.object({
  "osType": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "encryptionSettingsCollection": EncryptionSettingsCollectionUpdate.nullish(),
  "diskIOPSReadWrite": z.number().int().nullish(),
  "diskMBpsReadWrite": z.number().int().nullish(),
  "diskIOPSReadOnly": z.number().int().nullish(),
  "diskMBpsReadOnly": z.number().int().nullish(),
  "maxShares": z.number().int().nullish(),
  "encryption": EncryptionUpdate.nullish(),
  "networkAccessPolicy": z.string().nullish(),
  "diskAccessId": z.string().nullish(),
  "tier": z.string().nullish(),
  "burstingEnabled": z.boolean().nullish(),
  "purchasePlan": DiskPurchasePlanUpdate.nullish(),
  "supportedCapabilities": SupportedCapabilitiesUpdate.nullish(),
  "supportsHibernation": z.boolean().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "dataAccessAuthMode": z.string().nullish(),
  "optimizedForFrequentAttach": z.boolean().nullish(),
  "availabilityPolicy": AvailabilityPolicyUpdate.nullish(),
});

const DiskSkuUpdate: z.ZodType = z.object({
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

const DiskPurchasePlan = z.looseObject({
  "name": z.string().describe("The plan ID.").nullish(),
  "publisher": z.string().describe("The publisher ID.").nullish(),
  "product": z.string().describe(
    "Specifies the product of the image from the marketplace. This is the same value as Offer under the imageReference element.",
  ).nullish(),
  "promotionCode": z.string().describe("The Offer Promotion Code.").nullish(),
});

const SupportedCapabilities = z.looseObject({
  "diskControllerTypes": z.string().describe(
    "The disk controllers that an OS disk supports. If set it can be SCSI or SCSI, NVME or NVME, SCSI.",
  ).nullish(),
  "acceleratedNetwork": z.boolean().describe(
    "True if the image from which the OS disk is created supports accelerated networking.",
  ).nullish(),
  "architecture": z.string().describe(
    "CPU architecture supported by an OS disk.",
  ).nullish(),
  "supportedSecurityOption": z.string().describe(
    "Refers to the security capability of the disk supported to create a Trusted launch or Confidential VM",
  ).nullish(),
});

const ImageDiskReference = z.looseObject({
  "id": z.string().describe(
    "A relative uri containing either a Platform Image Repository, user image, or Azure Compute Gallery image reference.",
  ).nullish(),
  "sharedGalleryImageId": z.string().describe(
    "A relative uri containing a direct shared Azure Compute Gallery image reference.",
  ).nullish(),
  "communityGalleryImageId": z.string().describe(
    "A relative uri containing a community Azure Compute Gallery image reference.",
  ).nullish(),
  "lun": z.number().int().describe(
    "If the disk is created from an image's data disk, this is an index that indicates which of the data disks in the image to use. For OS disks, this field is null.",
  ).nullish(),
});

const CreationData = z.looseObject({
  "createOption": z.string().describe(
    "This enumerates the possible sources of a disk's creation.",
  ).nullish(),
  "storageAccountId": z.string().describe(
    "Required if createOption is Import. The Azure Resource Manager identifier of the storage account containing the blob to import as a disk.",
  ).nullish(),
  "imageReference": ImageDiskReference.describe(
    "Disk source information for PIR or user images.",
  ).nullish(),
  "galleryImageReference": ImageDiskReference.describe(
    "Required if creating from a Gallery Image. The id/sharedGalleryImageId/communityGalleryImageId of the ImageDiskReference will be the ARM id of the shared galley image version from which to create a disk.",
  ).nullish(),
  "sourceUri": z.string().describe(
    "If createOption is Import, this is the URI of a blob to be imported into a managed disk.",
  ).nullish(),
  "sourceResourceId": z.string().describe(
    "If createOption is Copy, this is the ARM id of the source snapshot or disk.",
  ).nullish(),
  "sourceUniqueId": z.string().describe(
    "If this field is set, this is the unique id identifying the source of this resource.",
  ).nullish(),
  "uploadSizeBytes": z.number().int().describe(
    "If createOption is Upload, this is the size of the contents of the upload including the VHD footer. This value should be between 20972032 (20 MiB + 512 bytes for the VHD footer) and 35183298347520 bytes (32 TiB + 512 bytes for the VHD footer).",
  ).nullish(),
  "logicalSectorSize": z.number().int().describe(
    "Logical sector size in bytes for Ultra disks. Supported values are 512 ad 4096. 4096 is the default.",
  ).nullish(),
  "securityDataUri": z.string().describe(
    "If createOption is ImportSecure, this is the URI of a blob to be imported into VM guest state.",
  ).nullish(),
  "securityMetadataUri": z.string().describe(
    "If createOption is ImportSecure, this is the URI of a blob to be imported into VM metadata for Confidential VM.",
  ).nullish(),
  "performancePlus": z.boolean().describe(
    "Set this flag to true to get a boost on the performance target of the disk deployed, see here on the respective performance target. This flag can only be set on disk creation time and cannot be disabled after enabled.",
  ).nullish(),
  "elasticSanResourceId": z.string().describe(
    "Required if createOption is CopyFromSanSnapshot. This is the ARM id of the source elastic san volume snapshot.",
  ).nullish(),
  "provisionedBandwidthCopySpeed": z.string().describe(
    "If this field is set on a snapshot and createOption is CopyStart, the snapshot will be copied at a quicker speed.",
  ).nullish(),
  "instantAccessDurationMinutes": z.number().int().describe(
    "For snapshots created from Premium SSD v2 or Ultra disk, this property determines the time in minutes the snapshot is retained for instant access to enable faster restore.",
  ).nullish(),
});

const SourceVault = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
});

const KeyVaultAndSecretReference = z.looseObject({
  "sourceVault": SourceVault.describe(
    "Resource id of the KeyVault containing the key or secret",
  ).nullish(),
  "secretUrl": z.string().describe(
    "Url pointing to a key or secret in KeyVault",
  ).nullish(),
});

const KeyVaultAndKeyReference = z.looseObject({
  "sourceVault": SourceVault.describe(
    "Resource id of the KeyVault containing the key or secret",
  ).nullish(),
  "keyUrl": z.string().describe("Url pointing to a key or secret in KeyVault")
    .nullish(),
});

const EncryptionSettingsElement = z.looseObject({
  "diskEncryptionKey": KeyVaultAndSecretReference.describe(
    "Key Vault Secret Url and vault id of the disk encryption key",
  ).nullish(),
  "keyEncryptionKey": KeyVaultAndKeyReference.describe(
    "Key Vault Key Url and vault id of the key encryption key. KeyEncryptionKey is optional and when provided is used to unwrap the disk encryption key.",
  ).nullish(),
});

const EncryptionSettingsCollection = z.looseObject({
  "enabled": z.boolean().describe(
    "Set this flag to true and provide DiskEncryptionKey and optional KeyEncryptionKey to enable encryption. Set this flag to false and remove DiskEncryptionKey and KeyEncryptionKey to disable encryption. If EncryptionSettings is null in the request object, the existing settings remain unchanged.",
  ).nullish(),
  "encryptionSettings": z.array(EncryptionSettingsElement).describe(
    "A collection of encryption settings, one for each disk volume.",
  ).nullish(),
  "encryptionSettingsVersion": z.string().describe(
    "Describes what type of encryption is used for the disks. Once this field is set, it cannot be overwritten. '1.0' corresponds to Azure Disk Encryption with AAD app.'1.1' corresponds to Azure Disk Encryption.",
  ).nullish(),
});

const Encryption = z.looseObject({
  "diskEncryptionSetId": z.string().describe(
    "ResourceId of the disk encryption set to use for enabling encryption at rest.",
  ).nullish(),
  "type": z.string().describe(
    "The type of key used to encrypt the data of the disk.",
  ).nullish(),
});

const ShareInfoElement = z.looseObject({
  "vmUri": z.string().describe(
    "A relative URI containing the ID of the VM that has the disk attached.",
  ).nullish(),
});

const PropertyUpdatesInProgress = z.looseObject({
  "targetTier": z.string().describe(
    "The target performance tier of the disk if a tier change operation is in progress.",
  ).nullish(),
});

const DiskSecurityProfile = z.looseObject({
  "securityType": z.string().describe(
    "Specifies the SecurityType of the VM. Applicable for OS disks only.",
  ).nullish(),
  "secureVMDiskEncryptionSetId": z.string().describe(
    "ResourceId of the disk encryption set associated to Confidential VM supported disk encrypted with customer managed key",
  ).nullish(),
  "confidentialVMVersion": z.string().describe(
    "Indicates the version of Confidential VM for the resource.",
  ).nullish(),
});

const AvailabilityPolicy = z.looseObject({
  "actionOnDiskDelay": z.string().describe(
    "Determines on how to handle disks with slow I/O.",
  ).nullish(),
});

const DiskProperties = z.looseObject({
  "timeCreated": z.string().describe("The time when the disk was created.")
    .nullish(),
  "osType": z.string().describe("The Operating System type.").nullish(),
  "hyperVGeneration": z.string().describe(
    "The hypervisor generation of the Virtual Machine. Applicable to OS disks only.",
  ).nullish(),
  "purchasePlan": DiskPurchasePlan.describe(
    "Purchase plan information for the the image from which the OS disk was created. E.g. - {name: 2019-Datacenter, publisher: MicrosoftWindowsServer, product: WindowsServer}",
  ).nullish(),
  "supportedCapabilities": SupportedCapabilities.describe(
    "List of supported capabilities for the image from which the OS disk was created.",
  ).nullish(),
  "creationData": CreationData.describe(
    "Disk source information. CreationData information cannot be changed after the disk has been created.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "If creationData.createOption is Empty, this field is mandatory and it indicates the size of the disk to create. If this field is present for updates or creation with other options, it indicates a resize. Resizes are only allowed if the disk is not attached to a running VM, and can only increase the disk's size.",
  ).nullish(),
  "diskSizeBytes": z.number().int().describe(
    "The size of the disk in bytes. This field is read only.",
  ).nullish(),
  "uniqueId": z.string().describe("Unique Guid identifying the resource.")
    .nullish(),
  "encryptionSettingsCollection": EncryptionSettingsCollection.describe(
    "Encryption settings collection used for Azure Disk Encryption, can contain multiple encryption settings per disk or snapshot.",
  ).nullish(),
  "provisioningState": z.string().describe("The disk provisioning state.")
    .nullish(),
  "diskIOPSReadWrite": z.number().int().describe(
    "The number of IOPS allowed for this disk; only settable for UltraSSD disks. One operation can transfer between 4k and 256k bytes.",
  ).nullish(),
  "diskMBpsReadWrite": z.number().int().describe(
    "The bandwidth allowed for this disk; only settable for UltraSSD disks. MBps means millions of bytes per second - MB here uses the ISO notation, of powers of 10.",
  ).nullish(),
  "diskIOPSReadOnly": z.number().int().describe(
    "The total number of IOPS that will be allowed across all VMs mounting the shared disk as ReadOnly. One operation can transfer between 4k and 256k bytes.",
  ).nullish(),
  "diskMBpsReadOnly": z.number().int().describe(
    "The total throughput (MBps) that will be allowed across all VMs mounting the shared disk as ReadOnly. MBps means millions of bytes per second - MB here uses the ISO notation, of powers of 10.",
  ).nullish(),
  "diskState": z.string().describe("The state of the disk.").nullish(),
  "encryption": Encryption.describe(
    "Encryption property can be used to encrypt data at rest with customer managed keys or platform managed keys.",
  ).nullish(),
  "maxShares": z.number().int().describe(
    "The maximum number of VMs that can attach to the disk at the same time. Value greater than one indicates a disk that can be mounted on multiple VMs at the same time.",
  ).nullish(),
  "shareInfo": z.array(ShareInfoElement).describe(
    "Details of the list of all VMs that have the disk attached. maxShares should be set to a value greater than one for disks to allow attaching them to multiple VMs.",
  ).nullish(),
  "networkAccessPolicy": z.string().describe(
    "Policy for accessing the disk via network.",
  ).nullish(),
  "diskAccessId": z.string().describe(
    "ARM id of the DiskAccess resource for using private endpoints on disks.",
  ).nullish(),
  "burstingEnabledTime": z.string().describe(
    "Latest time when bursting was last enabled on a disk.",
  ).nullish(),
  "tier": z.string().describe(
    "Performance tier of the disk (e.g, P4, S10) as described here: https://azure.microsoft.com/en-us/pricing/details/managed-disks/. Does not apply to Ultra disks.",
  ).nullish(),
  "burstingEnabled": z.boolean().describe(
    "Set to true to enable bursting beyond the provisioned performance target of the disk. Bursting is disabled by default. Does not apply to Ultra disks.",
  ).nullish(),
  "propertyUpdatesInProgress": PropertyUpdatesInProgress.describe(
    "Properties of the disk for which update is pending.",
  ).nullish(),
  "supportsHibernation": z.boolean().describe(
    "Indicates the OS on a disk supports hibernation.",
  ).nullish(),
  "securityProfile": DiskSecurityProfile.describe(
    "Contains the security related information for the resource.",
  ).nullish(),
  "completionPercent": z.number().describe(
    "Percentage complete for the background copy when a resource is created via the CopyStart operation.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Policy for controlling export on the disk.",
  ).nullish(),
  "dataAccessAuthMode": z.string().describe(
    "Additional authentication requirements when exporting or uploading to a disk or snapshot.",
  ).nullish(),
  "optimizedForFrequentAttach": z.boolean().describe(
    "Setting this property to true improves reliability and performance of data disks that are frequently (more than 5 times a day) by detached from one virtual machine and attached to another. This property should not be set for disks that are not detached and attached frequently as it causes the disks to not align with the fault domain of the virtual machine.",
  ).nullish(),
  "lastOwnershipUpdateTime": z.string().describe(
    "The UTC time when the ownership state of the disk was last changed i.e., the time the disk was last attached or detached from a VM or the time when the VM to which the disk was attached was deallocated or started.",
  ).nullish(),
  "availabilityPolicy": AvailabilityPolicy.describe(
    "Determines how platform treats disk failures",
  ).nullish(),
});

const DiskSku = z.looseObject({
  "name": z.string().describe("The sku name.").nullish(),
  "tier": z.string().describe("The sku tier.").nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const Disk = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the managed disk that is being created. The name can't be changed after the disk is created. Supported characters for the name are a-z, A-Z, 0-9, _ and -. The maximum name length is 80 characters.",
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
  "properties": DiskProperties.describe("Disk resource properties.").nullish(),
  "managedBy": z.string().describe(
    "A relative URI containing the ID of the VM that has the disk attached.",
  ).nullish(),
  "managedByExtended": z.array(z.string()).describe(
    "List of relative URIs containing the IDs of the VMs that have the disk attached. maxShares should be set to a value greater than one for disks to allow attaching them to multiple VMs.",
  ).nullish(),
  "sku": DiskSku.describe(
    "The disks sku name. Can be Standard_LRS, Premium_LRS, StandardSSD_LRS, UltraSSD_LRS, Premium_ZRS, StandardSSD_ZRS, or PremiumV2_LRS.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The Logical zone list for Disk.")
    .nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location where the disk will be created. Extended location cannot be changed.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DiskPropertiesCreate.nullish(),
  "sku": DiskSkuCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": DiskUpdatePropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": DiskSkuUpdate.nullish(),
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
  "name": z.string().describe("Name of the disk (path parameter diskName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "osType": z.enum(["Windows", "Linux"]).describe(
      "The Operating System type.",
    ).nullish(),
    "hyperVGeneration": z.string().describe(
      "The hypervisor generation of the Virtual Machine. Applicable to OS disks only. Known values: V1, V2.",
    ).nullish(),
    "purchasePlan": DiskPurchasePlanInput.describe(
      "Purchase plan information for the the image from which the OS disk was created. E.g. - {name: 2019-Datacenter, publisher: MicrosoftWindowsServer, product: WindowsServer}",
    ).nullish(),
    "supportedCapabilities": SupportedCapabilitiesInput.describe(
      "List of supported capabilities for the image from which the OS disk was created.",
    ).nullish(),
    "creationData": CreationDataInput.describe(
      "Disk source information. CreationData information cannot be changed after the disk has been created.",
    ).nullish(),
    "diskSizeGB": z.number().int().describe(
      "If creationData.createOption is Empty, this field is mandatory and it indicates the size of the disk to create. If this field is present for updates or creation with other options, it indicates a resize. Resizes are only allowed if the disk is not attached to a running VM, and can only increase the disk's size.",
    ).nullish(),
    "encryptionSettingsCollection": EncryptionSettingsCollectionInput.describe(
      "Encryption settings collection used for Azure Disk Encryption, can contain multiple encryption settings per disk or snapshot.",
    ).nullish(),
    "diskIOPSReadWrite": z.number().int().describe(
      "The number of IOPS allowed for this disk; only settable for UltraSSD disks. One operation can transfer between 4k and 256k bytes.",
    ).nullish(),
    "diskMBpsReadWrite": z.number().int().describe(
      "The bandwidth allowed for this disk; only settable for UltraSSD disks. MBps means millions of bytes per second - MB here uses the ISO notation, of powers of 10.",
    ).nullish(),
    "diskIOPSReadOnly": z.number().int().describe(
      "The total number of IOPS that will be allowed across all VMs mounting the shared disk as ReadOnly. One operation can transfer between 4k and 256k bytes.",
    ).nullish(),
    "diskMBpsReadOnly": z.number().int().describe(
      "The total throughput (MBps) that will be allowed across all VMs mounting the shared disk as ReadOnly. MBps means millions of bytes per second - MB here uses the ISO notation, of powers of 10.",
    ).nullish(),
    "encryption": EncryptionInput.describe(
      "Encryption property can be used to encrypt data at rest with customer managed keys or platform managed keys.",
    ).nullish(),
    "maxShares": z.number().int().describe(
      "The maximum number of VMs that can attach to the disk at the same time. Value greater than one indicates a disk that can be mounted on multiple VMs at the same time.",
    ).nullish(),
    "networkAccessPolicy": z.string().describe(
      "Policy for accessing the disk via network. Known values: AllowAll, AllowPrivate, DenyAll.",
    ).nullish(),
    "diskAccessId": z.string().describe(
      "ARM id of the DiskAccess resource for using private endpoints on disks.",
    ).nullish(),
    "tier": z.string().describe(
      "Performance tier of the disk (e.g, P4, S10) as described here: https://azure.microsoft.com/en-us/pricing/details/managed-disks/. Does not apply to Ultra disks.",
    ).nullish(),
    "burstingEnabled": z.boolean().describe(
      "Set to true to enable bursting beyond the provisioned performance target of the disk. Bursting is disabled by default. Does not apply to Ultra disks.",
    ).nullish(),
    "supportsHibernation": z.boolean().describe(
      "Indicates the OS on a disk supports hibernation.",
    ).nullish(),
    "securityProfile": DiskSecurityProfileInput.describe(
      "Contains the security related information for the resource.",
    ).nullish(),
    "completionPercent": z.number().describe(
      "Percentage complete for the background copy when a resource is created via the CopyStart operation.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Policy for controlling export on the disk. Known values: Enabled, Disabled.",
    ).nullish(),
    "dataAccessAuthMode": z.string().describe(
      "Additional authentication requirements when exporting or uploading to a disk or snapshot. Known values: AzureActiveDirectory, None.",
    ).nullish(),
    "optimizedForFrequentAttach": z.boolean().describe(
      "Setting this property to true improves reliability and performance of data disks that are frequently (more than 5 times a day) by detached from one virtual machine and attached to another. This property should not be set for disks that are not detached and attached frequently as it causes the disks to not align with the fault domain of the virtual machine.",
    ).nullish(),
    "availabilityPolicy": AvailabilityPolicyInput.describe(
      "Determines how platform treats disk failures",
    ).nullish(),
  }).describe("Disk resource properties.").nullish(),
  "sku": DiskSkuInput.describe(
    "The disks sku name. Can be Standard_LRS, Premium_LRS, StandardSSD_LRS, UltraSSD_LRS, Premium_ZRS, StandardSSD_ZRS, or PremiumV2_LRS.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The Logical zone list for Disk.")
    .nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location where the disk will be created. Extended location cannot be changed.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/disks. Registered at `@swamp/azure/compute/disk`. */
export const model = {
  type: "@swamp/azure/compute/disk",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Compute/disks as last read from Azure",
      schema: Disk,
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
      description: "A disk found by list, named from its ARM ID",
      schema: Disk,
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
        "Create the disk, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about a disk.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the disk is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates (patches) a disk.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a disk.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List disk resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "grantAccess": {
      description: "Grants access to a disk.",
      arguments: z.object({
        "access": z.string().describe(
          "The Access Level, accepted values include None, Read, Write. Known values: None, Read, Write.",
        ).nullish(),
        "durationInSeconds": z.number().int().describe(
          "Time duration in seconds until the SAS access expires.",
        ).nullish(),
        "getSecureVMGuestStateSAS": z.boolean().describe(
          "Set this flag to true to get additional SAS for VM guest state",
        ).nullish(),
        "fileFormat": z.string().describe(
          "Used to specify the file format when making request for SAS on a VHDX file format snapshot Known values: VHD, VHDX.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["grantAccess"],
          "grantAccess",
          args,
          true,
          "secretResult",
        ),
    },
    "revokeAccess": {
      description: "Revokes access to a disk.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["revokeAccess"],
          "revokeAccess",
          args,
          true,
        ),
    },
  },
};
