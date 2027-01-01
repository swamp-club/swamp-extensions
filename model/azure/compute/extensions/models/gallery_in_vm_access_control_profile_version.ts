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

// Auto-generated extension model for @swamp/azure/compute/gallery-in-vm-access-control-profile-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/galleries/inVMAccessControlProfiles/versions.
 *
 * Specifies information about the gallery inVMAccessControlProfile version that you want to create or update.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/inVMAccessControlProfiles/{inVMAccessControlProfileName}/versions/{inVMAccessControlProfileVersionName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/inVMAccessControlProfiles/{inVMAccessControlProfileName}/versions/{inVMAccessControlProfileVersionName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/inVMAccessControlProfiles/{inVMAccessControlProfileName}/versions/{inVMAccessControlProfileVersionName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/inVMAccessControlProfiles/{inVMAccessControlProfileName}/versions/{inVMAccessControlProfileVersionName}",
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
    ],
  },
  "list:listByGalleryInVMAccessControlProfile": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/inVMAccessControlProfiles/{inVMAccessControlProfileName}/versions",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "galleries/inVMAccessControlProfiles/versions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/inVMAccessControlProfiles/{inVMAccessControlProfileName}/versions/{inVMAccessControlProfileVersionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "galleryName": "galleryName",
      "inVMAccessControlProfileName": "inVMAccessControlProfileName",
      "inVMAccessControlProfileVersionName": "name",
    },
    "knownApiVersions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties.targetLocations[].encryption.dataDiskImages[].securityProfile",
        "2026-03-03",
        null,
      ],
      [
        "properties.targetLocations[].encryption.dataDiskImages[].securityProfile.confidentialVMEncryptionType",
        "2026-03-03",
        null,
      ],
      [
        "properties.targetLocations[].encryption.dataDiskImages[].securityProfile.secureVMDiskEncryptionSetId",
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

const AccessControlRulesPrivilegeInput = z.object({
  "name": z.string().describe("The name of the privilege."),
  "path": z.string().describe("The HTTP path corresponding to the privilege."),
  "queryParameters": z.record(z.string(), z.string().nullable()).describe(
    "The query parameters to match in the path.",
  ).nullish(),
});

const AccessControlRulesRoleInput = z.object({
  "name": z.string().describe("The name of the role."),
  "privileges": z.array(z.string()).describe(
    "A list of privileges needed by this role.",
  ),
});

const AccessControlRulesIdentityInput = z.object({
  "name": z.string().describe("The name of the identity."),
  "userName": z.string().describe(
    "The username corresponding to this identity.",
  ).nullish(),
  "groupName": z.string().describe(
    "The groupName corresponding to this identity.",
  ).nullish(),
  "exePath": z.string().describe("The path to the executable.").nullish(),
  "processName": z.string().describe("The process name of the executable.")
    .nullish(),
});

const AccessControlRulesRoleAssignmentInput = z.object({
  "role": z.string().describe("The name of the role."),
  "identities": z.array(z.string()).describe(
    "A list of identities that can access the privileges defined by the role.",
  ),
});

const AccessControlRulesInput = z.object({
  "privileges": z.array(AccessControlRulesPrivilegeInput).describe(
    "A list of privileges.",
  ).nullish(),
  "roles": z.array(AccessControlRulesRoleInput).describe("A list of roles.")
    .nullish(),
  "identities": z.array(AccessControlRulesIdentityInput).describe(
    "A list of identities.",
  ).nullish(),
  "roleAssignments": z.array(AccessControlRulesRoleAssignmentInput).describe(
    "A list of role assignments.",
  ).nullish(),
});

const GalleryInVMAccessControlProfileVersionPropertiesInput = z.object({
  "targetLocations": z.array(TargetRegionInput).describe(
    "The target regions where the Resource Profile version is going to be replicated to. This property is updatable.",
  ).nullish(),
  "excludeFromLatest": z.boolean().describe(
    "If set to true, Virtual Machines deployed from the latest version of the Resource Profile won't use this Profile version.",
  ).nullish(),
  "mode": z.string().describe(
    "This property allows you to specify whether the access control rules are in Audit mode, in Enforce mode or Disabled. Possible values are: 'Audit', 'Enforce' or 'Disabled'. Known values: Audit, Enforce, Disabled.",
  ),
  "defaultAccess": z.string().describe(
    "This property allows you to specify if the requests will be allowed to access the host endpoints. Possible values are: 'Allow', 'Deny'. Known values: Allow, Deny.",
  ),
  "rules": AccessControlRulesInput.describe(
    "This is the Access Control Rules specification for an inVMAccessControlProfile version.",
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

const AccessControlRulesPrivilegeCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "path": z.string().nullish(),
  "queryParameters": z.record(z.string(), z.string().nullable()).nullish(),
});

const AccessControlRulesRoleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "privileges": z.array(z.string()).nullish(),
});

const AccessControlRulesIdentityCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "userName": z.string().nullish(),
  "groupName": z.string().nullish(),
  "exePath": z.string().nullish(),
  "processName": z.string().nullish(),
});

const AccessControlRulesRoleAssignmentCreate: z.ZodType = z.object({
  "role": z.string().nullish(),
  "identities": z.array(z.string()).nullish(),
});

const AccessControlRulesCreate: z.ZodType = z.object({
  "privileges": z.array(AccessControlRulesPrivilegeCreate).nullish(),
  "roles": z.array(AccessControlRulesRoleCreate).nullish(),
  "identities": z.array(AccessControlRulesIdentityCreate).nullish(),
  "roleAssignments": z.array(AccessControlRulesRoleAssignmentCreate).nullish(),
});

const GalleryInVMAccessControlProfileVersionPropertiesCreate: z.ZodType = z
  .object({
    "targetLocations": z.array(TargetRegionCreate).nullish(),
    "excludeFromLatest": z.boolean().nullish(),
    "mode": z.string().nullish(),
    "defaultAccess": z.string().nullish(),
    "rules": AccessControlRulesCreate.nullish(),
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

const AccessControlRulesPrivilegeUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "path": z.string().nullish(),
  "queryParameters": z.record(z.string(), z.string().nullable()).nullish(),
});

const AccessControlRulesRoleUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "privileges": z.array(z.string()).nullish(),
});

const AccessControlRulesIdentityUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "userName": z.string().nullish(),
  "groupName": z.string().nullish(),
  "exePath": z.string().nullish(),
  "processName": z.string().nullish(),
});

const AccessControlRulesRoleAssignmentUpdate: z.ZodType = z.object({
  "role": z.string().nullish(),
  "identities": z.array(z.string()).nullish(),
});

const AccessControlRulesUpdate: z.ZodType = z.object({
  "privileges": z.array(AccessControlRulesPrivilegeUpdate).nullish(),
  "roles": z.array(AccessControlRulesRoleUpdate).nullish(),
  "identities": z.array(AccessControlRulesIdentityUpdate).nullish(),
  "roleAssignments": z.array(AccessControlRulesRoleAssignmentUpdate).nullish(),
});

const GalleryInVMAccessControlProfileVersionPropertiesUpdate: z.ZodType = z
  .object({
    "targetLocations": z.array(TargetRegionUpdate).nullish(),
    "excludeFromLatest": z.boolean().nullish(),
    "mode": z.string().nullish(),
    "defaultAccess": z.string().nullish(),
    "rules": AccessControlRulesUpdate.nullish(),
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

const AccessControlRulesPrivilege = z.looseObject({
  "name": z.string().describe("The name of the privilege.").nullish(),
  "path": z.string().describe("The HTTP path corresponding to the privilege.")
    .nullish(),
  "queryParameters": z.record(z.string(), z.string().nullable()).describe(
    "The query parameters to match in the path.",
  ).nullish(),
});

const AccessControlRulesRole = z.looseObject({
  "name": z.string().describe("The name of the role.").nullish(),
  "privileges": z.array(z.string()).describe(
    "A list of privileges needed by this role.",
  ).nullish(),
});

const AccessControlRulesIdentity = z.looseObject({
  "name": z.string().describe("The name of the identity.").nullish(),
  "userName": z.string().describe(
    "The username corresponding to this identity.",
  ).nullish(),
  "groupName": z.string().describe(
    "The groupName corresponding to this identity.",
  ).nullish(),
  "exePath": z.string().describe("The path to the executable.").nullish(),
  "processName": z.string().describe("The process name of the executable.")
    .nullish(),
});

const AccessControlRulesRoleAssignment = z.looseObject({
  "role": z.string().describe("The name of the role.").nullish(),
  "identities": z.array(z.string()).describe(
    "A list of identities that can access the privileges defined by the role.",
  ).nullish(),
});

const AccessControlRules = z.looseObject({
  "privileges": z.array(AccessControlRulesPrivilege).describe(
    "A list of privileges.",
  ).nullish(),
  "roles": z.array(AccessControlRulesRole).describe("A list of roles.")
    .nullish(),
  "identities": z.array(AccessControlRulesIdentity).describe(
    "A list of identities.",
  ).nullish(),
  "roleAssignments": z.array(AccessControlRulesRoleAssignment).describe(
    "A list of role assignments.",
  ).nullish(),
});

const GalleryInVMAccessControlProfileVersionProperties = z.looseObject({
  "targetLocations": z.array(TargetRegion).describe(
    "The target regions where the Resource Profile version is going to be replicated to. This property is updatable.",
  ).nullish(),
  "excludeFromLatest": z.boolean().describe(
    "If set to true, Virtual Machines deployed from the latest version of the Resource Profile won't use this Profile version.",
  ).nullish(),
  "publishedDate": z.string().describe(
    "The timestamp for when the Resource Profile Version is published.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "replicationStatus": ReplicationStatus.describe(
    "This is the replication status of the gallery image version.",
  ).nullish(),
  "mode": z.string().describe(
    "This property allows you to specify whether the access control rules are in Audit mode, in Enforce mode or Disabled. Possible values are: 'Audit', 'Enforce' or 'Disabled'.",
  ).nullish(),
  "defaultAccess": z.string().describe(
    "This property allows you to specify if the requests will be allowed to access the host endpoints. Possible values are: 'Allow', 'Deny'.",
  ).nullish(),
  "rules": AccessControlRules.describe(
    "This is the Access Control Rules specification for an inVMAccessControlProfile version.",
  ).nullish(),
});

const GalleryInVMAccessControlProfileVersion = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the gallery inVMAccessControlProfile version to be retrieved.",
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
  "properties": GalleryInVMAccessControlProfileVersionProperties.describe(
    "Describes the properties of an inVMAccessControlProfile version.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": GalleryInVMAccessControlProfileVersionPropertiesCreate
    .nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": GalleryInVMAccessControlProfileVersionPropertiesUpdate
    .nullish(),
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
  "inVMAccessControlProfileName": z.string().describe(
    "Path parameter inVMAccessControlProfileName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the gallery-in-vm-access-control-profile-version (path parameter inVMAccessControlProfileVersionName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": GalleryInVMAccessControlProfileVersionPropertiesInput.describe(
    "Describes the properties of an inVMAccessControlProfile version.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/galleries/inVMAccessControlProfiles/versions. Registered at `@swamp/azure/compute/gallery-in-vm-access-control-profile-version`. */
export const model = {
  type: "@swamp/azure/compute/gallery-in-vm-access-control-profile-version",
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
        "Microsoft.Compute/galleries/inVMAccessControlProfiles/versions as last read from Azure",
      schema: GalleryInVMAccessControlProfileVersion,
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
        "A gallery-in-vm-access-control-profile-version found by list, named from its ARM ID",
      schema: GalleryInVMAccessControlProfileVersion,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the gallery-in-vm-access-control-profile-version, or converge it to the definition (PUT is idempotent).",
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
        "Retrieves information about a gallery inVMAccessControlProfile version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the gallery-in-vm-access-control-profile-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a gallery inVMAccessControlProfile version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a gallery inVMAccessControlProfile version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List gallery-in-vm-access-control-profile-version resources; each is stored as an item named from its ARM ID. Operations: listByGalleryInVMAccessControlProfile.",
      arguments: z.object({
        listOperation: z.enum(["listByGalleryInVMAccessControlProfile"])
          .default("listByGalleryInVMAccessControlProfile")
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
