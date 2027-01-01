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

// Auto-generated extension model for @swamp/azure/compute/gallery-application-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/galleries/applications/versions.
 *
 * Specifies information about the gallery Application Version that you want to create or update.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{galleryApplicationName}/versions/{galleryApplicationVersionName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{galleryApplicationName}/versions/{galleryApplicationVersionName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{galleryApplicationName}/versions/{galleryApplicationVersionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{galleryApplicationName}/versions/{galleryApplicationVersionName}",
    "lro": true,
    "query": [],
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
    ],
  },
  "list:listByGalleryApplication": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{galleryApplicationName}/versions",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "galleries/applications/versions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{galleryApplicationName}/versions/{galleryApplicationVersionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "galleryName": "galleryName",
      "galleryApplicationName": "galleryApplicationName",
      "galleryApplicationVersionName": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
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
        "properties.publishingProfile.settings",
        "2022-01-03",
        null,
      ],
      [
        "properties.publishingProfile.settings.packageFileName",
        "2022-01-03",
        null,
      ],
      [
        "properties.publishingProfile.settings.configFileName",
        "2022-01-03",
        null,
      ],
      [
        "properties.publishingProfile.settings.scriptBehaviorAfterReboot",
        "2024-03-03",
        null,
      ],
      [
        "properties.publishingProfile.advancedSettings",
        "2022-01-03",
        null,
      ],
      [
        "properties.publishingProfile.customActions",
        "2022-03-03",
        null,
      ],
      [
        "properties.publishingProfile.customActions[].name",
        "2022-03-03",
        null,
      ],
      [
        "properties.publishingProfile.customActions[].script",
        "2022-03-03",
        null,
      ],
      [
        "properties.publishingProfile.customActions[].description",
        "2022-03-03",
        null,
      ],
      [
        "properties.publishingProfile.customActions[].parameters",
        "2022-03-03",
        null,
      ],
      [
        "properties.publishingProfile.customActions[].parameters[].name",
        "2022-03-03",
        null,
      ],
      [
        "properties.publishingProfile.customActions[].parameters[].required",
        "2022-03-03",
        null,
      ],
      [
        "properties.publishingProfile.customActions[].parameters[].type",
        "2022-03-03",
        null,
      ],
      [
        "properties.publishingProfile.customActions[].parameters[].defaultValue",
        "2022-03-03",
        null,
      ],
      [
        "properties.publishingProfile.customActions[].parameters[].description",
        "2022-03-03",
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

const UserArtifactSourceInput = z.object({
  "mediaLink": z.string().describe(
    "Required. The mediaLink of the artifact, must be a readable storage page blob.",
  ),
  "defaultConfigurationLink": z.string().describe(
    "Optional. The defaultConfigurationLink of the artifact, must be a readable storage page blob.",
  ).nullish(),
});

const UserArtifactManageInput = z.object({
  "install": z.string().describe(
    "Required. The path and arguments to install the gallery application. This is limited to 4096 characters.",
  ),
  "remove": z.string().describe(
    "Required. The path and arguments to remove the gallery application. This is limited to 4096 characters.",
  ),
  "update": z.string().describe(
    "Optional. The path and arguments to update the gallery application. If not present, then update operation will invoke remove command on the previous version and install command on the current version of the gallery application. This is limited to 4096 characters.",
  ).nullish(),
});

const UserArtifactSettingsInput = z.object({
  "packageFileName": z.string().describe(
    "Optional. The name to assign the downloaded package file on the VM. This is limited to 4096 characters. If not specified, the package file will be named the same as the Gallery Application name.",
  ).nullish(),
  "configFileName": z.string().describe(
    'Optional. The name to assign the downloaded config file on the VM. This is limited to 4096 characters. If not specified, the config file will be named the Gallery Application name appended with "_config".',
  ).nullish(),
  "scriptBehaviorAfterReboot": z.string().describe(
    "Optional. The action to be taken with regards to install/update/remove of the gallery application in the event of a reboot. Known values: None, Rerun.",
  ).nullish(),
});

const GalleryApplicationCustomActionParameterInput = z.object({
  "name": z.string().describe(
    "The name of the custom action.  Must be unique within the Gallery Application Version.",
  ),
  "required": z.boolean().describe(
    "Indicates whether this parameter must be passed when running the custom action.",
  ).nullish(),
  "type": z.enum(["String", "ConfigurationDataBlob", "LogOutputBlob"]).describe(
    "Specifies the type of the custom action parameter. Possible values are: String, ConfigurationDataBlob or LogOutputBlob",
  ).nullish(),
  "defaultValue": z.string().describe(
    "The default value of the parameter.  Only applies to string types",
  ).nullish(),
  "description": z.string().describe(
    "A description to help users understand what this parameter means",
  ).nullish(),
});

const GalleryApplicationCustomActionInput = z.object({
  "name": z.string().describe(
    "The name of the custom action.  Must be unique within the Gallery Application Version.",
  ),
  "script": z.string().describe(
    "The script to run when executing this custom action.",
  ),
  "description": z.string().describe(
    "Description to help the users understand what this custom action does.",
  ).nullish(),
  "parameters": z.array(GalleryApplicationCustomActionParameterInput).describe(
    "The parameters that this custom action uses",
  ).nullish(),
});

const GalleryApplicationVersionPublishingProfileInput = z.object({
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
  "source": UserArtifactSourceInput.describe(
    "The source image from which the Image Version is going to be created.",
  ),
  "manageActions": UserArtifactManageInput.nullish(),
  "settings": UserArtifactSettingsInput.describe(
    "Additional settings for the VM app that contains the target package and config file name when it is deployed to target VM or VM scale set.",
  ).nullish(),
  "advancedSettings": z.record(z.string(), z.string().nullable()).describe(
    "Optional. Additional settings to pass to the vm-application-manager extension. For advanced use only.",
  ).nullish(),
  "enableHealthCheck": z.boolean().describe(
    "Optional. Whether or not this application reports health.",
  ).nullish(),
  "customActions": z.array(GalleryApplicationCustomActionInput).describe(
    "A list of custom actions that can be performed with this Gallery Application Version.",
  ).nullish(),
});

const GalleryApplicationVersionSafetyProfileInput = z.object({
  "allowDeletionOfReplicatedLocations": z.boolean().describe(
    "Indicates whether or not removing this Gallery Image Version from replicated regions is allowed.",
  ).nullish(),
});

const GalleryApplicationVersionPropertiesInput = z.object({
  "publishingProfile": GalleryApplicationVersionPublishingProfileInput.describe(
    "The publishing profile of a gallery image version.",
  ),
  "safetyProfile": GalleryApplicationVersionSafetyProfileInput.describe(
    "The safety profile of the Gallery Application Version.",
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

const UserArtifactSourceCreate: z.ZodType = z.object({
  "mediaLink": z.string().nullish(),
  "defaultConfigurationLink": z.string().nullish(),
});

const UserArtifactManageCreate: z.ZodType = z.object({
  "install": z.string().nullish(),
  "remove": z.string().nullish(),
  "update": z.string().nullish(),
});

const UserArtifactSettingsCreate: z.ZodType = z.object({
  "packageFileName": z.string().nullish(),
  "configFileName": z.string().nullish(),
  "scriptBehaviorAfterReboot": z.string().nullish(),
});

const GalleryApplicationCustomActionParameterCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "required": z.boolean().nullish(),
  "type": z.string().nullish(),
  "defaultValue": z.string().nullish(),
  "description": z.string().nullish(),
});

const GalleryApplicationCustomActionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "script": z.string().nullish(),
  "description": z.string().nullish(),
  "parameters": z.array(GalleryApplicationCustomActionParameterCreate)
    .nullish(),
});

const GalleryApplicationVersionPublishingProfileCreate: z.ZodType = z.object({
  "targetRegions": z.array(TargetRegionCreate).nullish(),
  "replicaCount": z.number().int().nullish(),
  "excludeFromLatest": z.boolean().nullish(),
  "endOfLifeDate": z.string().nullish(),
  "storageAccountType": z.string().nullish(),
  "replicationMode": z.string().nullish(),
  "targetExtendedLocations": z.array(GalleryTargetExtendedLocationCreate)
    .nullish(),
  "storageAccountStrategy": z.string().nullish(),
  "source": UserArtifactSourceCreate.nullish(),
  "manageActions": UserArtifactManageCreate.nullish(),
  "settings": UserArtifactSettingsCreate.nullish(),
  "advancedSettings": z.record(z.string(), z.string().nullable()).nullish(),
  "enableHealthCheck": z.boolean().nullish(),
  "customActions": z.array(GalleryApplicationCustomActionCreate).nullish(),
});

const GalleryApplicationVersionSafetyProfileCreate: z.ZodType = z.object({
  "allowDeletionOfReplicatedLocations": z.boolean().nullish(),
});

const GalleryApplicationVersionPropertiesCreate: z.ZodType = z.object({
  "publishingProfile": GalleryApplicationVersionPublishingProfileCreate
    .nullish(),
  "safetyProfile": GalleryApplicationVersionSafetyProfileCreate.nullish(),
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

const UserArtifactSourceUpdate: z.ZodType = z.object({
  "mediaLink": z.string().nullish(),
  "defaultConfigurationLink": z.string().nullish(),
});

const UserArtifactManageUpdate: z.ZodType = z.object({
  "install": z.string().nullish(),
  "remove": z.string().nullish(),
  "update": z.string().nullish(),
});

const UserArtifactSettingsUpdate: z.ZodType = z.object({
  "packageFileName": z.string().nullish(),
  "configFileName": z.string().nullish(),
  "scriptBehaviorAfterReboot": z.string().nullish(),
});

const GalleryApplicationCustomActionParameterUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "required": z.boolean().nullish(),
  "type": z.string().nullish(),
  "defaultValue": z.string().nullish(),
  "description": z.string().nullish(),
});

const GalleryApplicationCustomActionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "script": z.string().nullish(),
  "description": z.string().nullish(),
  "parameters": z.array(GalleryApplicationCustomActionParameterUpdate)
    .nullish(),
});

const GalleryApplicationVersionPublishingProfileUpdate: z.ZodType = z.object({
  "targetRegions": z.array(TargetRegionUpdate).nullish(),
  "replicaCount": z.number().int().nullish(),
  "excludeFromLatest": z.boolean().nullish(),
  "endOfLifeDate": z.string().nullish(),
  "storageAccountType": z.string().nullish(),
  "replicationMode": z.string().nullish(),
  "targetExtendedLocations": z.array(GalleryTargetExtendedLocationUpdate)
    .nullish(),
  "storageAccountStrategy": z.string().nullish(),
  "source": UserArtifactSourceUpdate.nullish(),
  "manageActions": UserArtifactManageUpdate.nullish(),
  "settings": UserArtifactSettingsUpdate.nullish(),
  "advancedSettings": z.record(z.string(), z.string().nullable()).nullish(),
  "enableHealthCheck": z.boolean().nullish(),
  "customActions": z.array(GalleryApplicationCustomActionUpdate).nullish(),
});

const GalleryApplicationVersionSafetyProfileUpdate: z.ZodType = z.object({
  "allowDeletionOfReplicatedLocations": z.boolean().nullish(),
});

const GalleryApplicationVersionPropertiesUpdate: z.ZodType = z.object({
  "publishingProfile": GalleryApplicationVersionPublishingProfileUpdate
    .nullish(),
  "safetyProfile": GalleryApplicationVersionSafetyProfileUpdate.nullish(),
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

const UserArtifactSource = z.looseObject({
  "mediaLink": z.string().describe(
    "Required. The mediaLink of the artifact, must be a readable storage page blob.",
  ).nullish(),
  "defaultConfigurationLink": z.string().describe(
    "Optional. The defaultConfigurationLink of the artifact, must be a readable storage page blob.",
  ).nullish(),
});

const UserArtifactManage = z.looseObject({
  "install": z.string().describe(
    "Required. The path and arguments to install the gallery application. This is limited to 4096 characters.",
  ).nullish(),
  "remove": z.string().describe(
    "Required. The path and arguments to remove the gallery application. This is limited to 4096 characters.",
  ).nullish(),
  "update": z.string().describe(
    "Optional. The path and arguments to update the gallery application. If not present, then update operation will invoke remove command on the previous version and install command on the current version of the gallery application. This is limited to 4096 characters.",
  ).nullish(),
});

const UserArtifactSettings = z.looseObject({
  "packageFileName": z.string().describe(
    "Optional. The name to assign the downloaded package file on the VM. This is limited to 4096 characters. If not specified, the package file will be named the same as the Gallery Application name.",
  ).nullish(),
  "configFileName": z.string().describe(
    'Optional. The name to assign the downloaded config file on the VM. This is limited to 4096 characters. If not specified, the config file will be named the Gallery Application name appended with "_config".',
  ).nullish(),
  "scriptBehaviorAfterReboot": z.string().describe(
    "Optional. The action to be taken with regards to install/update/remove of the gallery application in the event of a reboot.",
  ).nullish(),
});

const GalleryApplicationCustomActionParameter = z.looseObject({
  "name": z.string().describe(
    "The name of the custom action.  Must be unique within the Gallery Application Version.",
  ).nullish(),
  "required": z.boolean().describe(
    "Indicates whether this parameter must be passed when running the custom action.",
  ).nullish(),
  "type": z.string().describe(
    "Specifies the type of the custom action parameter. Possible values are: String, ConfigurationDataBlob or LogOutputBlob",
  ).nullish(),
  "defaultValue": z.string().describe(
    "The default value of the parameter.  Only applies to string types",
  ).nullish(),
  "description": z.string().describe(
    "A description to help users understand what this parameter means",
  ).nullish(),
});

const GalleryApplicationCustomAction = z.looseObject({
  "name": z.string().describe(
    "The name of the custom action.  Must be unique within the Gallery Application Version.",
  ).nullish(),
  "script": z.string().describe(
    "The script to run when executing this custom action.",
  ).nullish(),
  "description": z.string().describe(
    "Description to help the users understand what this custom action does.",
  ).nullish(),
  "parameters": z.array(GalleryApplicationCustomActionParameter).describe(
    "The parameters that this custom action uses",
  ).nullish(),
});

const GalleryApplicationVersionPublishingProfile = z.looseObject({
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
  "source": UserArtifactSource.describe(
    "The source image from which the Image Version is going to be created.",
  ).nullish(),
  "manageActions": UserArtifactManage.nullish(),
  "settings": UserArtifactSettings.describe(
    "Additional settings for the VM app that contains the target package and config file name when it is deployed to target VM or VM scale set.",
  ).nullish(),
  "advancedSettings": z.record(z.string(), z.string().nullable()).describe(
    "Optional. Additional settings to pass to the vm-application-manager extension. For advanced use only.",
  ).nullish(),
  "enableHealthCheck": z.boolean().describe(
    "Optional. Whether or not this application reports health.",
  ).nullish(),
  "customActions": z.array(GalleryApplicationCustomAction).describe(
    "A list of custom actions that can be performed with this Gallery Application Version.",
  ).nullish(),
});

const GalleryApplicationVersionSafetyProfile = z.looseObject({
  "allowDeletionOfReplicatedLocations": z.boolean().describe(
    "Indicates whether or not removing this Gallery Image Version from replicated regions is allowed.",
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

const GalleryApplicationVersionProperties = z.looseObject({
  "publishingProfile": GalleryApplicationVersionPublishingProfile.describe(
    "The publishing profile of a gallery image version.",
  ).nullish(),
  "safetyProfile": GalleryApplicationVersionSafetyProfile.describe(
    "The safety profile of the Gallery Application Version.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "replicationStatus": ReplicationStatus.describe(
    "This is the replication status of the gallery image version.",
  ).nullish(),
});

const GalleryApplicationVersion = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the gallery Application Version to be retrieved.",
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
  "properties": GalleryApplicationVersionProperties.describe(
    "Describes the properties of a gallery image version.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": GalleryApplicationVersionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": GalleryApplicationVersionPropertiesUpdate.nullish(),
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
  "galleryApplicationName": z.string().describe(
    "Path parameter galleryApplicationName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the gallery-application-version (path parameter galleryApplicationVersionName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": GalleryApplicationVersionPropertiesInput.describe(
    "Describes the properties of a gallery image version.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/galleries/applications/versions. Registered at `@swamp/azure/compute/gallery-application-version`. */
export const model = {
  type: "@swamp/azure/compute/gallery-application-version",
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
        "Microsoft.Compute/galleries/applications/versions as last read from Azure",
      schema: GalleryApplicationVersion,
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
        "A gallery-application-version found by list, named from its ARM ID",
      schema: GalleryApplicationVersion,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the gallery-application-version, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves information about a gallery Application Version.",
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
        "Refresh stored state from Azure; records notFound when the gallery-application-version is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The expand expression to apply on the operation. Known values: ReplicationStatus, UefiSettings.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a gallery Application Version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a gallery Application Version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List gallery-application-version resources; each is stored as an item named from its ARM ID. Operations: listByGalleryApplication.",
      arguments: z.object({
        listOperation: z.enum(["listByGalleryApplication"]).default(
          "listByGalleryApplication",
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
