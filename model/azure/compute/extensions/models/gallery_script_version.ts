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

// Auto-generated extension model for @swamp/azure/compute/gallery-script-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/galleries/scripts/versions.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/scripts/{galleryScriptName}/versions/{galleryScriptVersionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/scripts/{galleryScriptName}/versions/{galleryScriptVersionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/scripts/{galleryScriptName}/versions/{galleryScriptVersionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/scripts/{galleryScriptName}/versions/{galleryScriptVersionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
    ],
  },
  "list:listByGalleryScript": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/scripts/{galleryScriptName}/versions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "galleries/scripts/versions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/scripts/{galleryScriptName}/versions/{galleryScriptVersionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "galleryName": "galleryName",
      "galleryScriptName": "galleryScriptName",
      "galleryScriptVersionName": "name",
    },
    "knownApiVersions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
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

const GalleryScriptParameterInput = z.object({
  "name": z.string().describe("The name of the parameter."),
  "required": z.boolean().describe(
    "Indicates whether this parameter must be passed.",
  ).nullish(),
  "defaultValue": z.string().describe(
    "The default value of the parameter, only applies to string types.",
  ).nullish(),
  "description": z.string().describe(
    "A description to help users understand what this parameter means",
  ).nullish(),
  "type": z.string().describe(
    "Specifies the type of the Gallery Script parameter. Possible values are: String, Int, Double, Boolean, Enum Known values: String, Int, Double, Boolean, Enum.",
  ).nullish(),
  "minValue": z.string().describe("The minimum value of parameter.").nullish(),
  "maxValue": z.string().describe("The minimum value of parameter.").nullish(),
  "enumValues": z.array(z.string()).describe(
    "A list of permissible values. Only applicable values are from 'enum' values defined in 'GalleryScriptParameter'.",
  ).nullish(),
});

const ScriptSourceInput = z.object({
  "scriptLink": z.string().describe(
    "Required. The link of the source script, it must be a readable storage blob with SAS URI or publicly accessible URI or managed identity enabled.",
  ),
  "parameters": z.array(GalleryScriptParameterInput).describe(
    "Optional. Any input parameters that needs to passed to the script and are accessed within the script for its execution.",
  ).nullish(),
});

const GalleryScriptVersionPublishingProfileInput = z.object({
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
  "source": ScriptSourceInput.describe(
    "The source script from which the Script Version is going to be created.",
  ),
});

const GalleryScriptVersionSafetyProfileInput = z.object({
  "allowDeletionOfReplicatedLocations": z.boolean().describe(
    "Indicates whether or not removing this Gallery Image Version from replicated regions is allowed.",
  ).nullish(),
});

const GalleryScriptVersionPropertiesInput = z.object({
  "publishingProfile": GalleryScriptVersionPublishingProfileInput.describe(
    "The publishing profile of a gallery image version.",
  ),
  "safetyProfile": GalleryScriptVersionSafetyProfileInput.describe(
    "The safety profile of the Gallery Script Version.",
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

const GalleryScriptParameterCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "required": z.boolean().nullish(),
  "defaultValue": z.string().nullish(),
  "description": z.string().nullish(),
  "type": z.string().nullish(),
  "minValue": z.string().nullish(),
  "maxValue": z.string().nullish(),
  "enumValues": z.array(z.string()).nullish(),
});

const ScriptSourceCreate: z.ZodType = z.object({
  "scriptLink": z.string().nullish(),
  "parameters": z.array(GalleryScriptParameterCreate).nullish(),
});

const GalleryScriptVersionPublishingProfileCreate: z.ZodType = z.object({
  "targetRegions": z.array(TargetRegionCreate).nullish(),
  "replicaCount": z.number().int().nullish(),
  "excludeFromLatest": z.boolean().nullish(),
  "endOfLifeDate": z.string().nullish(),
  "storageAccountType": z.string().nullish(),
  "replicationMode": z.string().nullish(),
  "targetExtendedLocations": z.array(GalleryTargetExtendedLocationCreate)
    .nullish(),
  "storageAccountStrategy": z.string().nullish(),
  "source": ScriptSourceCreate.nullish(),
});

const GalleryScriptVersionSafetyProfileCreate: z.ZodType = z.object({
  "allowDeletionOfReplicatedLocations": z.boolean().nullish(),
});

const GalleryScriptVersionPropertiesCreate: z.ZodType = z.object({
  "publishingProfile": GalleryScriptVersionPublishingProfileCreate.nullish(),
  "safetyProfile": GalleryScriptVersionSafetyProfileCreate.nullish(),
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

const GalleryScriptParameterUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "required": z.boolean().nullish(),
  "defaultValue": z.string().nullish(),
  "description": z.string().nullish(),
  "type": z.string().nullish(),
  "minValue": z.string().nullish(),
  "maxValue": z.string().nullish(),
  "enumValues": z.array(z.string()).nullish(),
});

const ScriptSourceUpdate: z.ZodType = z.object({
  "scriptLink": z.string().nullish(),
  "parameters": z.array(GalleryScriptParameterUpdate).nullish(),
});

const GalleryScriptVersionPublishingProfileUpdate: z.ZodType = z.object({
  "targetRegions": z.array(TargetRegionUpdate).nullish(),
  "replicaCount": z.number().int().nullish(),
  "excludeFromLatest": z.boolean().nullish(),
  "endOfLifeDate": z.string().nullish(),
  "storageAccountType": z.string().nullish(),
  "replicationMode": z.string().nullish(),
  "targetExtendedLocations": z.array(GalleryTargetExtendedLocationUpdate)
    .nullish(),
  "storageAccountStrategy": z.string().nullish(),
  "source": ScriptSourceUpdate.nullish(),
});

const GalleryScriptVersionSafetyProfileUpdate: z.ZodType = z.object({
  "allowDeletionOfReplicatedLocations": z.boolean().nullish(),
});

const GalleryScriptVersionPropertiesUpdate: z.ZodType = z.object({
  "publishingProfile": GalleryScriptVersionPublishingProfileUpdate.nullish(),
  "safetyProfile": GalleryScriptVersionSafetyProfileUpdate.nullish(),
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

const GalleryScriptParameter = z.looseObject({
  "name": z.string().describe("The name of the parameter.").nullish(),
  "required": z.boolean().describe(
    "Indicates whether this parameter must be passed.",
  ).nullish(),
  "defaultValue": z.string().describe(
    "The default value of the parameter, only applies to string types.",
  ).nullish(),
  "description": z.string().describe(
    "A description to help users understand what this parameter means",
  ).nullish(),
  "type": z.string().describe(
    "Specifies the type of the Gallery Script parameter. Possible values are: String, Int, Double, Boolean, Enum",
  ).nullish(),
  "minValue": z.string().describe("The minimum value of parameter.").nullish(),
  "maxValue": z.string().describe("The minimum value of parameter.").nullish(),
  "enumValues": z.array(z.string()).describe(
    "A list of permissible values. Only applicable values are from 'enum' values defined in 'GalleryScriptParameter'.",
  ).nullish(),
});

const ScriptSource = z.looseObject({
  "scriptLink": z.string().describe(
    "Required. The link of the source script, it must be a readable storage blob with SAS URI or publicly accessible URI or managed identity enabled.",
  ).nullish(),
  "parameters": z.array(GalleryScriptParameter).describe(
    "Optional. Any input parameters that needs to passed to the script and are accessed within the script for its execution.",
  ).nullish(),
});

const GalleryScriptVersionPublishingProfile = z.looseObject({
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
  "source": ScriptSource.describe(
    "The source script from which the Script Version is going to be created.",
  ).nullish(),
});

const GalleryScriptVersionSafetyProfile = z.looseObject({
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

const GalleryScriptVersionProperties = z.looseObject({
  "publishingProfile": GalleryScriptVersionPublishingProfile.describe(
    "The publishing profile of a gallery image version.",
  ).nullish(),
  "safetyProfile": GalleryScriptVersionSafetyProfile.describe(
    "The safety profile of the Gallery Script Version.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "replicationStatus": ReplicationStatus.describe(
    "This is the replication status of the gallery image version.",
  ).nullish(),
});

const GalleryScriptVersion = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the gallery Script Version to be retrieved.",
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
  "properties": GalleryScriptVersionProperties.describe(
    "Describes the properties of a gallery Script Version.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": GalleryScriptVersionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": GalleryScriptVersionPropertiesUpdate.nullish(),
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
  "galleryScriptName": z.string().describe("Path parameter galleryScriptName.")
    .optional(),
  "name": z.string().describe(
    "Name of the gallery-script-version (path parameter galleryScriptVersionName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": GalleryScriptVersionPropertiesInput.describe(
    "Describes the properties of a gallery Script Version.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/galleries/scripts/versions. Registered at `@swamp/azure/compute/gallery-script-version`. */
export const model = {
  type: "@swamp/azure/compute/gallery-script-version",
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
        "Microsoft.Compute/galleries/scripts/versions as last read from Azure",
      schema: GalleryScriptVersion,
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
        "A gallery-script-version found by list, named from its ARM ID",
      schema: GalleryScriptVersion,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the gallery-script-version, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Custom ArmResourceRead operation template with CloudError as Error",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the gallery-script-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a gallery Script Version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a gallery Script Version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List gallery-script-version resources; each is stored as an item named from its ARM ID. Operations: listByGalleryScript.",
      arguments: z.object({
        listOperation: z.enum(["listByGalleryScript"]).default(
          "listByGalleryScript",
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
