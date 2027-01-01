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

// Auto-generated extension model for @swamp/azure/compute/gallery-image-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/galleries/images/versions.
 *
 * Specifies information about the gallery image version that you want to create or update.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{galleryImageName}/versions/{galleryImageVersionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{galleryImageName}/versions/{galleryImageVersionName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-06-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{galleryImageName}/versions/{galleryImageVersionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{galleryImageName}/versions/{galleryImageVersionName}",
    "lro": true,
    "query": [
      {
        "arg": "bypassSoftDelete",
        "wire": "bypassSoftDelete",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-06-01",
    ],
  },
  "list:listByGalleryImage": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{galleryImageName}/versions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "galleries/images/versions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{galleryImageName}/versions/{galleryImageVersionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "galleryName": "galleryName",
      "galleryImageName": "galleryImageName",
      "galleryImageVersionName": "name",
    },
    "knownApiVersions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-06-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties.publishingProfile.targetRegions[].storageAccountType",
        "2019-03-01",
        null,
      ],
      [
        "properties.publishingProfile.targetRegions[].encryption",
        "2019-12-01",
        null,
      ],
      [
        "properties.publishingProfile.targetRegions[].encryption.osDiskImage",
        "2019-12-01",
        null,
      ],
      [
        "properties.publishingProfile.targetRegions[].encryption.osDiskImage.diskEncryptionSetId",
        "2019-12-01",
        null,
      ],
      [
        "properties.publishingProfile.targetRegions[].encryption.osDiskImage.securityProfile",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.targetRegions[].encryption.osDiskImage.securityProfile.confidentialVMEncryptionType",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.targetRegions[].encryption.osDiskImage.securityProfile.secureVMDiskEncryptionSetId",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.targetRegions[].encryption.dataDiskImages",
        "2019-12-01",
        null,
      ],
      [
        "properties.publishingProfile.targetRegions[].encryption.dataDiskImages[].diskEncryptionSetId",
        "2019-12-01",
        null,
      ],
      [
        "properties.publishingProfile.targetRegions[].encryption.dataDiskImages[].securityProfile",
        "2026-03-03",
        null,
      ],
      [
        "properties.publishingProfile.targetRegions[].encryption.dataDiskImages[].securityProfile.confidentialVMEncryptionType",
        "2026-03-03",
        null,
      ],
      [
        "properties.publishingProfile.targetRegions[].encryption.dataDiskImages[].securityProfile.secureVMDiskEncryptionSetId",
        "2026-03-03",
        null,
      ],
      [
        "properties.publishingProfile.targetRegions[].encryption.dataDiskImages[].lun",
        "2019-12-01",
        null,
      ],
      [
        "properties.publishingProfile.targetRegions[].excludeFromLatest",
        "2022-03-03",
        null,
      ],
      [
        "properties.publishingProfile.targetRegions[].additionalReplicaSets",
        "2024-03-03",
        null,
      ],
      [
        "properties.publishingProfile.targetRegions[].additionalReplicaSets[].storageAccountType",
        "2024-03-03",
        null,
      ],
      [
        "properties.publishingProfile.targetRegions[].additionalReplicaSets[].regionalReplicaCount",
        "2024-03-03",
        null,
      ],
      [
        "properties.publishingProfile.storageAccountType",
        "2019-03-01",
        null,
      ],
      [
        "properties.publishingProfile.replicationMode",
        "2021-07-01",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations[].name",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations[].extendedLocation",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations[].extendedLocation.name",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations[].extendedLocation.type",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations[].extendedLocationReplicaCount",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations[].storageAccountType",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations[].encryption",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations[].encryption.osDiskImage",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations[].encryption.osDiskImage.diskEncryptionSetId",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations[].encryption.osDiskImage.securityProfile",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations[].encryption.osDiskImage.securityProfile.confidentialVMEncryptionType",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations[].encryption.osDiskImage.securityProfile.secureVMDiskEncryptionSetId",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations[].encryption.dataDiskImages",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations[].encryption.dataDiskImages[].diskEncryptionSetId",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations[].encryption.dataDiskImages[].securityProfile",
        "2026-03-03",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations[].encryption.dataDiskImages[].securityProfile.confidentialVMEncryptionType",
        "2026-03-03",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations[].encryption.dataDiskImages[].securityProfile.secureVMDiskEncryptionSetId",
        "2026-03-03",
        null,
      ],
      [
        "properties.publishingProfile.targetExtendedLocations[].encryption.dataDiskImages[].lun",
        "2021-10-01",
        null,
      ],
      [
        "properties.publishingProfile.storageAccountStrategy",
        "2025-03-03",
        null,
      ],
      [
        "properties.storageProfile",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.source",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.source.id",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.source.communityGalleryImageId",
        "2022-03-03",
        null,
      ],
      [
        "properties.storageProfile.source.virtualMachineId",
        "2023-07-03",
        null,
      ],
      [
        "properties.storageProfile.osDiskImage",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.osDiskImage.hostCaching",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.osDiskImage.source",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.osDiskImage.source.id",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.osDiskImage.source.uri",
        "2020-09-30",
        null,
      ],
      [
        "properties.storageProfile.osDiskImage.source.storageAccountId",
        "2022-03-03",
        null,
      ],
      [
        "properties.storageProfile.dataDiskImages",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.dataDiskImages[].hostCaching",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.dataDiskImages[].source",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.dataDiskImages[].source.id",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.dataDiskImages[].source.uri",
        "2020-09-30",
        null,
      ],
      [
        "properties.storageProfile.dataDiskImages[].source.storageAccountId",
        "2022-03-03",
        null,
      ],
      [
        "properties.storageProfile.dataDiskImages[].lun",
        "2019-07-01",
        null,
      ],
      [
        "properties.safetyProfile",
        "2022-03-03",
        null,
      ],
      [
        "properties.safetyProfile.allowDeletionOfReplicatedLocations",
        "2022-03-03",
        null,
      ],
      [
        "properties.safetyProfile.blockDeletionBeforeEndOfLife",
        "2024-03-03",
        null,
      ],
      [
        "properties.securityProfile",
        "2022-08-03",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings",
        "2022-08-03",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.signatureTemplateNames",
        "2022-08-03",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.additionalSignatures",
        "2022-08-03",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.additionalSignatures.pk",
        "2022-08-03",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.additionalSignatures.pk.type",
        "2022-08-03",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.additionalSignatures.pk.value",
        "2022-08-03",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.additionalSignatures.kek",
        "2022-08-03",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.additionalSignatures.kek[].type",
        "2022-08-03",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.additionalSignatures.kek[].value",
        "2022-08-03",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.additionalSignatures.db",
        "2022-08-03",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.additionalSignatures.db[].type",
        "2022-08-03",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.additionalSignatures.db[].value",
        "2022-08-03",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.additionalSignatures.dbx",
        "2022-08-03",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.additionalSignatures.dbx[].type",
        "2022-08-03",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.additionalSignatures.dbx[].value",
        "2022-08-03",
        null,
      ],
      [
        "properties.securityProfile.secretsProvisioningSettings",
        "2026-03-03",
        null,
      ],
      [
        "properties.securityProfile.secretsProvisioningSettings.isSupported",
        "2026-03-03",
        null,
      ],
      [
        "properties.securityProfile.secretsProvisioningSettings.osName",
        "2026-03-03",
        null,
      ],
      [
        "properties.securityProfile.secretsProvisioningSettings.components",
        "2026-03-03",
        null,
      ],
      [
        "properties.securityProfile.secretsProvisioningSettings.components[].name",
        "2026-03-03",
        null,
      ],
      [
        "properties.securityProfile.secretsProvisioningSettings.components[].version",
        "2026-03-03",
        null,
      ],
      [
        "properties.restore",
        "2024-03-03",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const OSDiskImageSecurityProfileInput = z.object({
  "confidentialVMEncryptionType": z.string().describe(
    "confidential VM encryption types Known values: EncryptedVMGuestStateOnlyWithPmk, EncryptedWithPmk, EncryptedWithCmk, NonPersistedTPM, DataDiskEncryptedWithCmk.",
  ).nullish(),
  "secureVMDiskEncryptionSetId": z.string().describe(
    "secure VM disk encryption set id",
  ).nullish(),
});

const OSDiskImageEncryptionInput = z.object({
  "diskEncryptionSetId": z.string().describe(
    "A relative URI containing the resource ID of the disk encryption set.",
  ).nullish(),
  "securityProfile": OSDiskImageSecurityProfileInput.describe(
    "This property specifies the security profile of an OS disk image.",
  ).nullish(),
});

const DataDiskImageSecurityProfileInput = z.object({
  "confidentialVMEncryptionType": z.string().describe(
    "confidential VM encryption types Known values: EncryptedVMGuestStateOnlyWithPmk, EncryptedWithPmk, EncryptedWithCmk, NonPersistedTPM, DataDiskEncryptedWithCmk.",
  ).nullish(),
  "secureVMDiskEncryptionSetId": z.string().describe(
    "secure VM disk encryption set id",
  ).nullish(),
});

const DataDiskImageEncryptionInput = z.object({
  "diskEncryptionSetId": z.string().describe(
    "A relative URI containing the resource ID of the disk encryption set.",
  ).nullish(),
  "securityProfile": DataDiskImageSecurityProfileInput.describe(
    "This property specifies the security profile of a data disk image.",
  ).nullish(),
  "lun": z.number().int().describe(
    "This property specifies the logical unit number of the data disk. This value is used to identify data disks within the Virtual Machine and therefore must be unique for each data disk attached to the Virtual Machine.",
  ),
});

const EncryptionImagesInput = z.object({
  "osDiskImage": OSDiskImageEncryptionInput.describe(
    "Contains encryption settings for an OS disk image.",
  ).nullish(),
  "dataDiskImages": z.array(DataDiskImageEncryptionInput).describe(
    "A list of encryption specifications for data disk images.",
  ).nullish(),
});

const AdditionalReplicaSetInput = z.object({
  "storageAccountType": z.string().describe(
    "Specifies the storage account type to be used to create the direct drive replicas Known values: Standard_LRS, Standard_ZRS, Premium_LRS, PremiumV2_LRS.",
  ).nullish(),
  "regionalReplicaCount": z.number().int().describe(
    "The number of direct drive replicas of the Image Version to be created.This Property is updatable",
  ).nullish(),
});

const TargetRegionInput = z.object({
  "name": z.string().describe("The name of the region."),
  "regionalReplicaCount": z.number().int().describe(
    "The number of replicas of the Image Version to be created per region. This property is updatable.",
  ).nullish(),
  "storageAccountType": z.string().describe(
    "Specifies the storage account type to be used to store the image. This property is not updatable. Known values: Standard_LRS, Standard_ZRS, Premium_LRS, PremiumV2_LRS.",
  ).nullish(),
  "encryption": EncryptionImagesInput.describe(
    "Optional. Allows users to provide customer managed keys for encrypting the OS and data disks in the gallery artifact.",
  ).nullish(),
  "excludeFromLatest": z.boolean().describe(
    "Contains the flag setting to hide an image when users specify version='latest'",
  ).nullish(),
  "additionalReplicaSets": z.array(AdditionalReplicaSetInput).describe(
    "List of storage sku with replica count to create direct drive replicas.",
  ).nullish(),
});

const GalleryExtendedLocationInput = z.object({
  "name": z.string().nullish(),
  "type": z.string().describe(
    "It is type of the extended location. Known values: EdgeZone, Unknown.",
  ).nullish(),
});

const GalleryTargetExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the region.").nullish(),
  "extendedLocation": GalleryExtendedLocationInput.describe(
    "The name of the extended location.",
  ).nullish(),
  "extendedLocationReplicaCount": z.number().int().describe(
    "The number of replicas of the Image Version to be created per extended location. This property is updatable.",
  ).nullish(),
  "storageAccountType": z.string().describe(
    "Specifies the storage account type to be used to store the image. This property is not updatable. Known values: Standard_LRS, Standard_ZRS, StandardSSD_LRS, Premium_LRS.",
  ).nullish(),
  "encryption": EncryptionImagesInput.describe(
    "Optional. Allows users to provide customer managed keys for encrypting the OS and data disks in the gallery artifact.",
  ).nullish(),
});

const GalleryImageVersionPublishingProfileInput = z.object({
  "targetRegions": z.array(TargetRegionInput).describe(
    "The target regions where the Image Version is going to be replicated to. This property is updatable.",
  ).nullish(),
  "replicaCount": z.number().int().describe(
    "The number of replicas of the Image Version to be created per region. This property would take effect for a region when regionalReplicaCount is not specified. This property is updatable.",
  ).nullish(),
  "excludeFromLatest": z.boolean().describe(
    "If set to true, Virtual Machines deployed from the latest version of the Image Definition won't use this Image Version.",
  ).nullish(),
  "endOfLifeDate": z.string().describe(
    "The end of life date of the gallery image version. This property can be used for decommissioning purposes. This property is updatable.",
  ).nullish(),
  "storageAccountType": z.string().describe(
    "Specifies the storage account type to be used to store the image. Cannot be specified along with storageAccountStrategy. This property is not updatable. Known values: Standard_LRS, Standard_ZRS, Premium_LRS, PremiumV2_LRS.",
  ).nullish(),
  "replicationMode": z.string().describe(
    "Optional parameter which specifies the mode to be used for replication. This property is not updatable. Known values: Full, Shallow.",
  ).nullish(),
  "targetExtendedLocations": z.array(GalleryTargetExtendedLocationInput)
    .describe(
      "The target extended locations where the Image Version is going to be replicated to. This property is updatable.",
    ).nullish(),
  "storageAccountStrategy": z.string().describe(
    "Specifies the strategy to be used when selecting the storage account type. Cannot be specified along with storageAccountType, but can be overridden per region by specifying targetRegions[].storageAccountType. This property is not updatable. Known values: PreferStandard_ZRS, DefaultStandard_LRS.",
  ).nullish(),
});

const GalleryArtifactVersionFullSourceInput = z.object({
  "id": z.string().describe("The id of the gallery artifact version source.")
    .nullish(),
  "communityGalleryImageId": z.string().describe(
    "The resource Id of the source Community Gallery Image.  Only required when using Community Gallery Image as a source.",
  ).nullish(),
  "virtualMachineId": z.string().describe(
    "The resource Id of the source virtual machine.  Only required when capturing a virtual machine to source this Gallery Image Version.",
  ).nullish(),
});

const GalleryDiskImageSourceInput = z.object({
  "id": z.string().describe("The id of the gallery artifact version source.")
    .nullish(),
  "uri": z.string().describe(
    "The uri of the gallery artifact version source. Currently used to specify vhd/blob source.",
  ).nullish(),
  "storageAccountId": z.string().describe(
    "The Storage Account Id that contains the vhd blob being used as a source for this artifact version.",
  ).nullish(),
});

const GalleryOSDiskImageInput = z.object({
  "hostCaching": z.enum(["None", "ReadOnly", "ReadWrite"]).describe(
    "The host caching of the disk. Valid values are 'None', 'ReadOnly', and 'ReadWrite'",
  ).nullish(),
  "source": GalleryDiskImageSourceInput.describe(
    "The source for the disk image.",
  ).nullish(),
});

const GalleryDataDiskImageInput = z.object({
  "hostCaching": z.enum(["None", "ReadOnly", "ReadWrite"]).describe(
    "The host caching of the disk. Valid values are 'None', 'ReadOnly', and 'ReadWrite'",
  ).nullish(),
  "source": GalleryDiskImageSourceInput.describe(
    "The source for the disk image.",
  ).nullish(),
  "lun": z.number().int().describe(
    "This property specifies the logical unit number of the data disk. This value is used to identify data disks within the Virtual Machine and therefore must be unique for each data disk attached to the Virtual Machine.",
  ),
});

const GalleryImageVersionStorageProfileInput = z.object({
  "source": GalleryArtifactVersionFullSourceInput.describe(
    "The source of the gallery artifact version.",
  ).nullish(),
  "osDiskImage": GalleryOSDiskImageInput.describe("This is the OS disk image.")
    .nullish(),
  "dataDiskImages": z.array(GalleryDataDiskImageInput).describe(
    "A list of data disk images.",
  ).nullish(),
});

const GalleryImageVersionSafetyProfileInput = z.object({
  "allowDeletionOfReplicatedLocations": z.boolean().describe(
    "Indicates whether or not removing this Gallery Image Version from replicated regions is allowed.",
  ).nullish(),
  "blockDeletionBeforeEndOfLife": z.boolean().describe(
    "Indicates whether or not the deletion is blocked for this Gallery Image Version if its End Of Life has not expired.",
  ).nullish(),
});

const UefiKeyInput = z.object({
  "type": z.string().describe(
    "The type of key signature. Known values: sha256, x509.",
  ).nullish(),
  "value": z.array(z.string()).describe("The value of the key signature.")
    .nullish(),
});

const UefiKeySignaturesInput = z.object({
  "pk": UefiKeyInput.describe("The Platform Key of this image version.")
    .nullish(),
  "kek": z.array(UefiKeyInput).describe(
    "The Key Encryption Keys of this image version.",
  ).nullish(),
  "db": z.array(UefiKeyInput).describe(
    "The database of UEFI keys for this image version.",
  ).nullish(),
  "dbx": z.array(UefiKeyInput).describe(
    "The database of revoked UEFI keys for this image version.",
  ).nullish(),
});

const GalleryImageVersionUefiSettingsInput = z.object({
  "signatureTemplateNames": z.array(z.string()).describe(
    "The name of the template(s) that contains default UEFI key signatures that will be added to the image.",
  ).nullish(),
  "additionalSignatures": UefiKeySignaturesInput.describe(
    "Additional UEFI key signatures that will be added to the image in addition to the signature templates",
  ).nullish(),
});

const SecretsProvisioningComponentInput = z.object({
  "name": z.string().describe(
    "The name of the component. Known values: OS, CloudInit, AzureGuestAgent, SecretsProvisioningLibrary.",
  ).nullish(),
  "version": z.string().describe("The version of the component.").nullish(),
});

const SecretsProvisioningSettingsInput = z.object({
  "isSupported": z.boolean().describe(
    "Specifies whether the image version supports secrets provisioning.",
  ).nullish(),
  "osName": z.string().describe(
    'The name of the operating system (e.g., "mariner").',
  ).nullish(),
  "components": z.array(SecretsProvisioningComponentInput).describe(
    "The list of component versions involved in secrets provisioning.",
  ).nullish(),
});

const ImageVersionSecurityProfileInput = z.object({
  "uefiSettings": GalleryImageVersionUefiSettingsInput.describe(
    "Contains UEFI settings for the image version.",
  ).nullish(),
  "secretsProvisioningSettings": SecretsProvisioningSettingsInput.describe(
    "Specifies the secrets provisioning settings for the gallery image version. Used on create or update to configure secrets provisioning.",
  ).nullish(),
});

const GalleryImageVersionPropertiesInput = z.object({
  "publishingProfile": GalleryImageVersionPublishingProfileInput.describe(
    "The publishing profile of a gallery image Version.",
  ).nullish(),
  "storageProfile": GalleryImageVersionStorageProfileInput.describe(
    "This is the storage profile of a Gallery Image Version.",
  ),
  "safetyProfile": GalleryImageVersionSafetyProfileInput.describe(
    "This is the safety profile of the Gallery Image Version.",
  ).nullish(),
  "securityProfile": ImageVersionSecurityProfileInput.describe(
    "The security profile of a gallery image version",
  ).nullish(),
  "restore": z.boolean().describe(
    "Indicates if this is a soft-delete resource restoration request.",
  ).nullish(),
});

const OSDiskImageSecurityProfileCreate: z.ZodType = z.object({
  "confidentialVMEncryptionType": z.string().nullish(),
  "secureVMDiskEncryptionSetId": z.string().nullish(),
});

const OSDiskImageEncryptionCreate: z.ZodType = z.object({
  "diskEncryptionSetId": z.string().nullish(),
  "securityProfile": OSDiskImageSecurityProfileCreate.nullish(),
});

const DataDiskImageSecurityProfileCreate: z.ZodType = z.object({
  "confidentialVMEncryptionType": z.string().nullish(),
  "secureVMDiskEncryptionSetId": z.string().nullish(),
});

const DataDiskImageEncryptionCreate: z.ZodType = z.object({
  "diskEncryptionSetId": z.string().nullish(),
  "securityProfile": DataDiskImageSecurityProfileCreate.nullish(),
  "lun": z.number().int().nullish(),
});

const EncryptionImagesCreate: z.ZodType = z.object({
  "osDiskImage": OSDiskImageEncryptionCreate.nullish(),
  "dataDiskImages": z.array(DataDiskImageEncryptionCreate).nullish(),
});

const AdditionalReplicaSetCreate: z.ZodType = z.object({
  "storageAccountType": z.string().nullish(),
  "regionalReplicaCount": z.number().int().nullish(),
});

const TargetRegionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "regionalReplicaCount": z.number().int().nullish(),
  "storageAccountType": z.string().nullish(),
  "encryption": EncryptionImagesCreate.nullish(),
  "excludeFromLatest": z.boolean().nullish(),
  "additionalReplicaSets": z.array(AdditionalReplicaSetCreate).nullish(),
});

const GalleryExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const GalleryTargetExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "extendedLocation": GalleryExtendedLocationCreate.nullish(),
  "extendedLocationReplicaCount": z.number().int().nullish(),
  "storageAccountType": z.string().nullish(),
  "encryption": EncryptionImagesCreate.nullish(),
});

const GalleryImageVersionPublishingProfileCreate: z.ZodType = z.object({
  "targetRegions": z.array(TargetRegionCreate).nullish(),
  "replicaCount": z.number().int().nullish(),
  "excludeFromLatest": z.boolean().nullish(),
  "endOfLifeDate": z.string().nullish(),
  "storageAccountType": z.string().nullish(),
  "replicationMode": z.string().nullish(),
  "targetExtendedLocations": z.array(GalleryTargetExtendedLocationCreate)
    .nullish(),
  "storageAccountStrategy": z.string().nullish(),
});

const GalleryArtifactVersionFullSourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "communityGalleryImageId": z.string().nullish(),
  "virtualMachineId": z.string().nullish(),
});

const GalleryDiskImageSourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "uri": z.string().nullish(),
  "storageAccountId": z.string().nullish(),
});

const GalleryOSDiskImageCreate: z.ZodType = z.object({
  "hostCaching": z.string().nullish(),
  "source": GalleryDiskImageSourceCreate.nullish(),
});

const GalleryDataDiskImageCreate: z.ZodType = z.object({
  "hostCaching": z.string().nullish(),
  "source": GalleryDiskImageSourceCreate.nullish(),
  "lun": z.number().int().nullish(),
});

const GalleryImageVersionStorageProfileCreate: z.ZodType = z.object({
  "source": GalleryArtifactVersionFullSourceCreate.nullish(),
  "osDiskImage": GalleryOSDiskImageCreate.nullish(),
  "dataDiskImages": z.array(GalleryDataDiskImageCreate).nullish(),
});

const GalleryImageVersionSafetyProfileCreate: z.ZodType = z.object({
  "allowDeletionOfReplicatedLocations": z.boolean().nullish(),
  "blockDeletionBeforeEndOfLife": z.boolean().nullish(),
});

const UefiKeyCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "value": z.array(z.string()).nullish(),
});

const UefiKeySignaturesCreate: z.ZodType = z.object({
  "pk": UefiKeyCreate.nullish(),
  "kek": z.array(UefiKeyCreate).nullish(),
  "db": z.array(UefiKeyCreate).nullish(),
  "dbx": z.array(UefiKeyCreate).nullish(),
});

const GalleryImageVersionUefiSettingsCreate: z.ZodType = z.object({
  "signatureTemplateNames": z.array(z.string()).nullish(),
  "additionalSignatures": UefiKeySignaturesCreate.nullish(),
});

const SecretsProvisioningComponentCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "version": z.string().nullish(),
});

const SecretsProvisioningSettingsCreate: z.ZodType = z.object({
  "isSupported": z.boolean().nullish(),
  "osName": z.string().nullish(),
  "components": z.array(SecretsProvisioningComponentCreate).nullish(),
});

const ImageVersionSecurityProfileCreate: z.ZodType = z.object({
  "uefiSettings": GalleryImageVersionUefiSettingsCreate.nullish(),
  "secretsProvisioningSettings": SecretsProvisioningSettingsCreate.nullish(),
});

const GalleryImageVersionPropertiesCreate: z.ZodType = z.object({
  "publishingProfile": GalleryImageVersionPublishingProfileCreate.nullish(),
  "storageProfile": GalleryImageVersionStorageProfileCreate.nullish(),
  "safetyProfile": GalleryImageVersionSafetyProfileCreate.nullish(),
  "securityProfile": ImageVersionSecurityProfileCreate.nullish(),
  "restore": z.boolean().nullish(),
});

const OSDiskImageSecurityProfileUpdate: z.ZodType = z.object({
  "confidentialVMEncryptionType": z.string().nullish(),
  "secureVMDiskEncryptionSetId": z.string().nullish(),
});

const OSDiskImageEncryptionUpdate: z.ZodType = z.object({
  "diskEncryptionSetId": z.string().nullish(),
  "securityProfile": OSDiskImageSecurityProfileUpdate.nullish(),
});

const DataDiskImageSecurityProfileUpdate: z.ZodType = z.object({
  "confidentialVMEncryptionType": z.string().nullish(),
  "secureVMDiskEncryptionSetId": z.string().nullish(),
});

const DataDiskImageEncryptionUpdate: z.ZodType = z.object({
  "diskEncryptionSetId": z.string().nullish(),
  "securityProfile": DataDiskImageSecurityProfileUpdate.nullish(),
  "lun": z.number().int().nullish(),
});

const EncryptionImagesUpdate: z.ZodType = z.object({
  "osDiskImage": OSDiskImageEncryptionUpdate.nullish(),
  "dataDiskImages": z.array(DataDiskImageEncryptionUpdate).nullish(),
});

const AdditionalReplicaSetUpdate: z.ZodType = z.object({
  "storageAccountType": z.string().nullish(),
  "regionalReplicaCount": z.number().int().nullish(),
});

const TargetRegionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "regionalReplicaCount": z.number().int().nullish(),
  "storageAccountType": z.string().nullish(),
  "encryption": EncryptionImagesUpdate.nullish(),
  "excludeFromLatest": z.boolean().nullish(),
  "additionalReplicaSets": z.array(AdditionalReplicaSetUpdate).nullish(),
});

const GalleryExtendedLocationUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const GalleryTargetExtendedLocationUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "extendedLocation": GalleryExtendedLocationUpdate.nullish(),
  "extendedLocationReplicaCount": z.number().int().nullish(),
  "storageAccountType": z.string().nullish(),
  "encryption": EncryptionImagesUpdate.nullish(),
});

const GalleryImageVersionPublishingProfileUpdate: z.ZodType = z.object({
  "targetRegions": z.array(TargetRegionUpdate).nullish(),
  "replicaCount": z.number().int().nullish(),
  "excludeFromLatest": z.boolean().nullish(),
  "endOfLifeDate": z.string().nullish(),
  "storageAccountType": z.string().nullish(),
  "replicationMode": z.string().nullish(),
  "targetExtendedLocations": z.array(GalleryTargetExtendedLocationUpdate)
    .nullish(),
  "storageAccountStrategy": z.string().nullish(),
});

const GalleryArtifactVersionFullSourceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "communityGalleryImageId": z.string().nullish(),
  "virtualMachineId": z.string().nullish(),
});

const GalleryDiskImageSourceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "uri": z.string().nullish(),
  "storageAccountId": z.string().nullish(),
});

const GalleryOSDiskImageUpdate: z.ZodType = z.object({
  "hostCaching": z.string().nullish(),
  "source": GalleryDiskImageSourceUpdate.nullish(),
});

const GalleryDataDiskImageUpdate: z.ZodType = z.object({
  "hostCaching": z.string().nullish(),
  "source": GalleryDiskImageSourceUpdate.nullish(),
  "lun": z.number().int().nullish(),
});

const GalleryImageVersionStorageProfileUpdate: z.ZodType = z.object({
  "source": GalleryArtifactVersionFullSourceUpdate.nullish(),
  "osDiskImage": GalleryOSDiskImageUpdate.nullish(),
  "dataDiskImages": z.array(GalleryDataDiskImageUpdate).nullish(),
});

const GalleryImageVersionSafetyProfileUpdate: z.ZodType = z.object({
  "allowDeletionOfReplicatedLocations": z.boolean().nullish(),
  "blockDeletionBeforeEndOfLife": z.boolean().nullish(),
});

const UefiKeyUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "value": z.array(z.string()).nullish(),
});

const UefiKeySignaturesUpdate: z.ZodType = z.object({
  "pk": UefiKeyUpdate.nullish(),
  "kek": z.array(UefiKeyUpdate).nullish(),
  "db": z.array(UefiKeyUpdate).nullish(),
  "dbx": z.array(UefiKeyUpdate).nullish(),
});

const GalleryImageVersionUefiSettingsUpdate: z.ZodType = z.object({
  "signatureTemplateNames": z.array(z.string()).nullish(),
  "additionalSignatures": UefiKeySignaturesUpdate.nullish(),
});

const SecretsProvisioningComponentUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "version": z.string().nullish(),
});

const SecretsProvisioningSettingsUpdate: z.ZodType = z.object({
  "isSupported": z.boolean().nullish(),
  "osName": z.string().nullish(),
  "components": z.array(SecretsProvisioningComponentUpdate).nullish(),
});

const ImageVersionSecurityProfileUpdate: z.ZodType = z.object({
  "uefiSettings": GalleryImageVersionUefiSettingsUpdate.nullish(),
  "secretsProvisioningSettings": SecretsProvisioningSettingsUpdate.nullish(),
});

const GalleryImageVersionPropertiesUpdate: z.ZodType = z.object({
  "publishingProfile": GalleryImageVersionPublishingProfileUpdate.nullish(),
  "storageProfile": GalleryImageVersionStorageProfileUpdate.nullish(),
  "safetyProfile": GalleryImageVersionSafetyProfileUpdate.nullish(),
  "securityProfile": ImageVersionSecurityProfileUpdate.nullish(),
  "restore": z.boolean().nullish(),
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

const OSDiskImageSecurityProfile = z.looseObject({
  "confidentialVMEncryptionType": z.string().describe(
    "confidential VM encryption types",
  ).nullish(),
  "secureVMDiskEncryptionSetId": z.string().describe(
    "secure VM disk encryption set id",
  ).nullish(),
});

const OSDiskImageEncryption = z.looseObject({
  "diskEncryptionSetId": z.string().describe(
    "A relative URI containing the resource ID of the disk encryption set.",
  ).nullish(),
  "securityProfile": OSDiskImageSecurityProfile.describe(
    "This property specifies the security profile of an OS disk image.",
  ).nullish(),
});

const DataDiskImageSecurityProfile = z.looseObject({
  "confidentialVMEncryptionType": z.string().describe(
    "confidential VM encryption types",
  ).nullish(),
  "secureVMDiskEncryptionSetId": z.string().describe(
    "secure VM disk encryption set id",
  ).nullish(),
});

const DataDiskImageEncryption = z.looseObject({
  "diskEncryptionSetId": z.string().describe(
    "A relative URI containing the resource ID of the disk encryption set.",
  ).nullish(),
  "securityProfile": DataDiskImageSecurityProfile.describe(
    "This property specifies the security profile of a data disk image.",
  ).nullish(),
  "lun": z.number().int().describe(
    "This property specifies the logical unit number of the data disk. This value is used to identify data disks within the Virtual Machine and therefore must be unique for each data disk attached to the Virtual Machine.",
  ).nullish(),
});

const EncryptionImages = z.looseObject({
  "osDiskImage": OSDiskImageEncryption.describe(
    "Contains encryption settings for an OS disk image.",
  ).nullish(),
  "dataDiskImages": z.array(DataDiskImageEncryption).describe(
    "A list of encryption specifications for data disk images.",
  ).nullish(),
});

const AdditionalReplicaSet = z.looseObject({
  "storageAccountType": z.string().describe(
    "Specifies the storage account type to be used to create the direct drive replicas",
  ).nullish(),
  "regionalReplicaCount": z.number().int().describe(
    "The number of direct drive replicas of the Image Version to be created.This Property is updatable",
  ).nullish(),
});

const TargetRegion = z.looseObject({
  "name": z.string().describe("The name of the region.").nullish(),
  "regionalReplicaCount": z.number().int().describe(
    "The number of replicas of the Image Version to be created per region. This property is updatable.",
  ).nullish(),
  "storageAccountType": z.string().describe(
    "Specifies the storage account type to be used to store the image. This property is not updatable.",
  ).nullish(),
  "encryption": EncryptionImages.describe(
    "Optional. Allows users to provide customer managed keys for encrypting the OS and data disks in the gallery artifact.",
  ).nullish(),
  "excludeFromLatest": z.boolean().describe(
    "Contains the flag setting to hide an image when users specify version='latest'",
  ).nullish(),
  "additionalReplicaSets": z.array(AdditionalReplicaSet).describe(
    "List of storage sku with replica count to create direct drive replicas.",
  ).nullish(),
});

const GalleryExtendedLocation = z.looseObject({
  "name": z.string().nullish(),
  "type": z.string().describe("It is type of the extended location.").nullish(),
});

const GalleryTargetExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the region.").nullish(),
  "extendedLocation": GalleryExtendedLocation.describe(
    "The name of the extended location.",
  ).nullish(),
  "extendedLocationReplicaCount": z.number().int().describe(
    "The number of replicas of the Image Version to be created per extended location. This property is updatable.",
  ).nullish(),
  "storageAccountType": z.string().describe(
    "Specifies the storage account type to be used to store the image. This property is not updatable.",
  ).nullish(),
  "encryption": EncryptionImages.describe(
    "Optional. Allows users to provide customer managed keys for encrypting the OS and data disks in the gallery artifact.",
  ).nullish(),
});

const GalleryImageVersionPublishingProfile = z.looseObject({
  "targetRegions": z.array(TargetRegion).describe(
    "The target regions where the Image Version is going to be replicated to. This property is updatable.",
  ).nullish(),
  "replicaCount": z.number().int().describe(
    "The number of replicas of the Image Version to be created per region. This property would take effect for a region when regionalReplicaCount is not specified. This property is updatable.",
  ).nullish(),
  "excludeFromLatest": z.boolean().describe(
    "If set to true, Virtual Machines deployed from the latest version of the Image Definition won't use this Image Version.",
  ).nullish(),
  "publishedDate": z.string().describe(
    "The timestamp for when the gallery image version is published.",
  ).nullish(),
  "endOfLifeDate": z.string().describe(
    "The end of life date of the gallery image version. This property can be used for decommissioning purposes. This property is updatable.",
  ).nullish(),
  "storageAccountType": z.string().describe(
    "Specifies the storage account type to be used to store the image. Cannot be specified along with storageAccountStrategy. This property is not updatable.",
  ).nullish(),
  "replicationMode": z.string().describe(
    "Optional parameter which specifies the mode to be used for replication. This property is not updatable.",
  ).nullish(),
  "targetExtendedLocations": z.array(GalleryTargetExtendedLocation).describe(
    "The target extended locations where the Image Version is going to be replicated to. This property is updatable.",
  ).nullish(),
  "storageAccountStrategy": z.string().describe(
    "Specifies the strategy to be used when selecting the storage account type. Cannot be specified along with storageAccountType, but can be overridden per region by specifying targetRegions[].storageAccountType. This property is not updatable.",
  ).nullish(),
});

const GalleryArtifactVersionFullSource = z.looseObject({
  "id": z.string().describe("The id of the gallery artifact version source.")
    .nullish(),
  "communityGalleryImageId": z.string().describe(
    "The resource Id of the source Community Gallery Image.  Only required when using Community Gallery Image as a source.",
  ).nullish(),
  "virtualMachineId": z.string().describe(
    "The resource Id of the source virtual machine.  Only required when capturing a virtual machine to source this Gallery Image Version.",
  ).nullish(),
});

const GalleryDiskImageSource = z.looseObject({
  "id": z.string().describe("The id of the gallery artifact version source.")
    .nullish(),
  "uri": z.string().describe(
    "The uri of the gallery artifact version source. Currently used to specify vhd/blob source.",
  ).nullish(),
  "storageAccountId": z.string().describe(
    "The Storage Account Id that contains the vhd blob being used as a source for this artifact version.",
  ).nullish(),
});

const GalleryOSDiskImage = z.looseObject({
  "sizeInGB": z.number().int().describe(
    "This property indicates the size of the VHD to be created.",
  ).nullish(),
  "hostCaching": z.string().describe(
    "The host caching of the disk. Valid values are 'None', 'ReadOnly', and 'ReadWrite'",
  ).nullish(),
  "source": GalleryDiskImageSource.describe("The source for the disk image.")
    .nullish(),
});

const GalleryDataDiskImage = z.looseObject({
  "sizeInGB": z.number().int().describe(
    "This property indicates the size of the VHD to be created.",
  ).nullish(),
  "hostCaching": z.string().describe(
    "The host caching of the disk. Valid values are 'None', 'ReadOnly', and 'ReadWrite'",
  ).nullish(),
  "source": GalleryDiskImageSource.describe("The source for the disk image.")
    .nullish(),
  "lun": z.number().int().describe(
    "This property specifies the logical unit number of the data disk. This value is used to identify data disks within the Virtual Machine and therefore must be unique for each data disk attached to the Virtual Machine.",
  ).nullish(),
});

const GalleryImageVersionStorageProfile = z.looseObject({
  "source": GalleryArtifactVersionFullSource.describe(
    "The source of the gallery artifact version.",
  ).nullish(),
  "osDiskImage": GalleryOSDiskImage.describe("This is the OS disk image.")
    .nullish(),
  "dataDiskImages": z.array(GalleryDataDiskImage).describe(
    "A list of data disk images.",
  ).nullish(),
});

const PolicyViolation = z.looseObject({
  "category": z.string().describe(
    "Describes the nature of the policy violation.",
  ).nullish(),
  "details": z.string().describe(
    "Describes specific details about why this policy violation was reported.",
  ).nullish(),
});

const GalleryImageVersionSafetyProfile = z.looseObject({
  "allowDeletionOfReplicatedLocations": z.boolean().describe(
    "Indicates whether or not removing this Gallery Image Version from replicated regions is allowed.",
  ).nullish(),
  "reportedForPolicyViolation": z.boolean().describe(
    "Indicates whether this image has been reported as violating Microsoft's policies.",
  ).nullish(),
  "policyViolations": z.array(PolicyViolation).describe(
    "A list of Policy Violations that have been reported for this Gallery Image Version.",
  ).nullish(),
  "blockDeletionBeforeEndOfLife": z.boolean().describe(
    "Indicates whether or not the deletion is blocked for this Gallery Image Version if its End Of Life has not expired.",
  ).nullish(),
});

const RegionalReplicationStatus = z.looseObject({
  "region": z.string().describe(
    "The region to which the gallery image version is being replicated to.",
  ).nullish(),
  "state": z.string().describe("This is the regional replication state.")
    .nullish(),
  "details": z.string().describe("The details of the replication status.")
    .nullish(),
  "progress": z.number().int().describe(
    "It indicates progress of the replication job.",
  ).nullish(),
});

const ReplicationStatus = z.looseObject({
  "aggregatedState": z.string().describe(
    "This is the aggregated replication status based on all the regional replication status flags.",
  ).nullish(),
  "summary": z.array(RegionalReplicationStatus).describe(
    "This is a summary of replication status for each region.",
  ).nullish(),
});

const UefiKey = z.looseObject({
  "type": z.string().describe("The type of key signature.").nullish(),
  "value": z.array(z.string()).describe("The value of the key signature.")
    .nullish(),
});

const UefiKeySignatures = z.looseObject({
  "pk": UefiKey.describe("The Platform Key of this image version.").nullish(),
  "kek": z.array(UefiKey).describe(
    "The Key Encryption Keys of this image version.",
  ).nullish(),
  "db": z.array(UefiKey).describe(
    "The database of UEFI keys for this image version.",
  ).nullish(),
  "dbx": z.array(UefiKey).describe(
    "The database of revoked UEFI keys for this image version.",
  ).nullish(),
});

const GalleryImageVersionUefiSettings = z.looseObject({
  "signatureTemplateNames": z.array(z.string()).describe(
    "The name of the template(s) that contains default UEFI key signatures that will be added to the image.",
  ).nullish(),
  "additionalSignatures": UefiKeySignatures.describe(
    "Additional UEFI key signatures that will be added to the image in addition to the signature templates",
  ).nullish(),
});

const SecretsProvisioningComponent = z.looseObject({
  "name": z.string().describe("The name of the component.").nullish(),
  "version": z.string().describe("The version of the component.").nullish(),
});

const SecretsProvisioningSettings = z.looseObject({
  "isSupported": z.boolean().describe(
    "Specifies whether the image version supports secrets provisioning.",
  ).nullish(),
  "osName": z.string().describe(
    'The name of the operating system (e.g., "mariner").',
  ).nullish(),
  "components": z.array(SecretsProvisioningComponent).describe(
    "The list of component versions involved in secrets provisioning.",
  ).nullish(),
});

const ImageVersionSecurityProfile = z.looseObject({
  "uefiSettings": GalleryImageVersionUefiSettings.describe(
    "Contains UEFI settings for the image version.",
  ).nullish(),
  "secretsProvisioningSettings": SecretsProvisioningSettings.describe(
    "Specifies the secrets provisioning settings for the gallery image version. Used on create or update to configure secrets provisioning.",
  ).nullish(),
});

const ExecutedValidation = z.looseObject({
  "type": z.string().describe(
    "This property specifies the type of image version validation.",
  ).nullish(),
  "status": z.string().describe(
    "This property specifies the status of the validationProfile of the image version.",
  ).nullish(),
  "version": z.string().describe(
    "This property specifies the valid version of the validation.",
  ).nullish(),
  "executionTime": z.string().describe(
    "This property specifies the starting timestamp.",
  ).nullish(),
});

const PlatformAttribute = z.looseObject({
  "name": z.string().describe(
    "This property specifies the name of the platformAttribute. It is read-only.",
  ).nullish(),
  "value": z.string().describe(
    "This property specifies the value of the corresponding name property. It is read-only.",
  ).nullish(),
});

const ValidationsProfile = z.looseObject({
  "validationEtag": z.string().describe(
    "The published time of the image version",
  ).nullish(),
  "executedValidations": z.array(ExecutedValidation).nullish(),
  "platformAttributes": z.array(PlatformAttribute).describe(
    "This specifies the pub, offer, sku and version of the image version metadata",
  ).nullish(),
});

const MetadataKeyValue = z.looseObject({
  "metadataKey": z.string().describe(
    "The metadata key. Known keys emitted by the service include 'Linux.AzureSecretsProvisioning.Enabled', 'OS.Name', and '{componentName}.Version' (e.g., 'AzureGuestAgent.Version'). All values are non-sensitive configuration; no secrets, credentials, or cryptographic material transit this field.",
  ).nullish(),
  "metadataValue": z.string().describe(
    "The metadata value. Contains non-sensitive configuration such as capability flags ('true'/'false'), OS names ('Linux', 'Windows'), and version strings (e.g., '1.0.0').",
  ).nullish(),
});

const ImageMetadataProfile = z.looseObject({
  "type": z.string().describe("The type of metadata.").nullish(),
  "publicMetadataList": z.array(MetadataKeyValue).describe(
    "The list of public metadata key-value pairs. Contains non-sensitive image capability metadata such as supported OS, component names, and versions. No secret material is emitted in this list.",
  ).nullish(),
  "internalMetadataList": z.array(MetadataKeyValue).describe(
    "The list of internal metadata key-value pairs. Contains non-sensitive service-internal metadata for diagnostics and tracking. No secret material is emitted in this list.",
  ).nullish(),
});

const GalleryImageVersionProperties = z.looseObject({
  "publishingProfile": GalleryImageVersionPublishingProfile.describe(
    "The publishing profile of a gallery image Version.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "storageProfile": GalleryImageVersionStorageProfile.describe(
    "This is the storage profile of a Gallery Image Version.",
  ).nullish(),
  "safetyProfile": GalleryImageVersionSafetyProfile.describe(
    "This is the safety profile of the Gallery Image Version.",
  ).nullish(),
  "replicationStatus": ReplicationStatus.describe(
    "This is the replication status of the gallery image version.",
  ).nullish(),
  "securityProfile": ImageVersionSecurityProfile.describe(
    "The security profile of a gallery image version",
  ).nullish(),
  "restore": z.boolean().describe(
    "Indicates if this is a soft-delete resource restoration request.",
  ).nullish(),
  "validationsProfile": ValidationsProfile.describe(
    "This is the validations profile of a Gallery Image Version.",
  ).nullish(),
  "imageMetadataProfiles": z.array(ImageMetadataProfile).describe(
    "The image metadata profiles associated with the gallery image version.",
  ).nullish(),
});

const GalleryImageVersion = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the gallery image version to be retrieved.",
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
  "properties": GalleryImageVersionProperties.describe(
    "Describes the properties of a gallery image version.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": GalleryImageVersionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": GalleryImageVersionPropertiesUpdate.nullish(),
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
  "galleryName": z.string().describe("Path parameter galleryName.").optional(),
  "galleryImageName": z.string().describe("Path parameter galleryImageName.")
    .optional(),
  "name": z.string().describe(
    "Name of the gallery-image-version (path parameter galleryImageVersionName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": GalleryImageVersionPropertiesInput.describe(
    "Describes the properties of a gallery image version.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/galleries/images/versions. Registered at `@swamp/azure/compute/gallery-image-version`. */
export const model = {
  type: "@swamp/azure/compute/gallery-image-version",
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
      description:
        "Microsoft.Compute/galleries/images/versions as last read from Azure",
      schema: GalleryImageVersion,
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
      description:
        "A gallery-image-version found by list, named from its ARM ID",
      schema: GalleryImageVersion,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the gallery-image-version, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves information about a gallery image version.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The expand expression to apply on the operation. Known values: ReplicationStatus, UefiSettings.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the gallery-image-version is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The expand expression to apply on the operation. Known values: ReplicationStatus, UefiSettings.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a gallery image version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a gallery image version.",
      arguments: z.object({
        "bypassSoftDelete": z.boolean().describe(
          "Specifies whether to bypass the gallery's soft-delete policy and permanently delete the gallery image version. If true, the version is not retained in the recycle bin and cannot be restored. If false or omitted, the version is soft-deleted when the gallery's soft-delete policy is enabled and permanently deleted when the policy is disabled.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List gallery-image-version resources; each is stored as an item named from its ARM ID. Operations: listByGalleryImage.",
      arguments: z.object({
        listOperation: z.enum(["listByGalleryImage"]).default(
          "listByGalleryImage",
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
  },
};
