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

// Auto-generated extension model for @swamp/azure/compute/restore-point-collection-restore-point
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/restorePointCollections/restorePoints.
 *
 * Restore Point details.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/restorePointCollections/{restorePointCollectionName}/restorePoints/{restorePointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/restorePointCollections/{restorePointCollectionName}/restorePoints/{restorePointName}",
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
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/restorePointCollections/{restorePointCollectionName}/restorePoints/{restorePointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "restorePointCollections/restorePoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/restorePointCollections/{restorePointCollectionName}/restorePoints/{restorePointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "restorePointCollectionName": "restorePointCollectionName",
      "restorePointName": "name",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.id",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.storageAccountType",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.diskEncryptionSet",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.diskEncryptionSet.id",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.securityProfile",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.securityProfile.securityEncryptionType",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.securityProfile.diskEncryptionSet",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.securityProfile.diskEncryptionSet.id",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.additionalDiskProperties",
        "2026-04-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.tier",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.burstingEnabled",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.performancePlus",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.optimizedForFrequentAttach",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.availabilityPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.availabilityPolicy.actionOnDiskDelay",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.maxShares",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.networkAccessPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.diskAccessId",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.diskIOPSReadOnly",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.diskMBpsReadOnly",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.logicalSectorSize",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.diskRestorePoint",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.diskRestorePoint.encryption",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.diskRestorePoint.encryption.diskEncryptionSet",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.diskRestorePoint.encryption.diskEncryptionSet.id",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.diskRestorePoint.encryption.type",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.diskRestorePoint.sourceDiskRestorePoint",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.osDisk.diskRestorePoint.sourceDiskRestorePoint.id",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.id",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.storageAccountType",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.diskEncryptionSet",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.diskEncryptionSet.id",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.securityProfile",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.securityProfile.securityEncryptionType",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.securityProfile.diskEncryptionSet",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.securityProfile.diskEncryptionSet.id",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.additionalDiskProperties",
        "2026-04-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.tier",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.burstingEnabled",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.performancePlus",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.optimizedForFrequentAttach",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.availabilityPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.availabilityPolicy.actionOnDiskDelay",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.maxShares",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.networkAccessPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.diskAccessId",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.diskIOPSReadOnly",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.diskMBpsReadOnly",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.logicalSectorSize",
        "2024-11-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].diskRestorePoint",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].diskRestorePoint.encryption",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].diskRestorePoint.encryption.diskEncryptionSet",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].diskRestorePoint.encryption.diskEncryptionSet.id",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].diskRestorePoint.encryption.type",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].diskRestorePoint.sourceDiskRestorePoint",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceMetadata.storageProfile.dataDisks[].diskRestorePoint.sourceDiskRestorePoint.id",
        "2023-03-01",
        null,
      ],
      [
        "properties.consistencyMode",
        "2022-03-01",
        null,
      ],
      [
        "properties.sourceRestorePoint",
        "2021-11-01",
        null,
      ],
      [
        "properties.sourceRestorePoint.id",
        "2021-11-01",
        null,
      ],
      [
        "properties.instantAccessDurationMinutes",
        "2025-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ApiEntityReferenceInput = z.object({
  "id": z.string().describe(
    "The ARM resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...",
  ).nullish(),
});

const DiskEncryptionSetParametersInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
});

const VMDiskSecurityProfileInput = z.object({
  "securityEncryptionType": z.string().describe(
    "Specifies the EncryptionType of the managed disk. It is set to DiskWithVMGuestState for encryption of the managed disk along with VMGuestState blob, VMGuestStateOnly for encryption of just the VMGuestState blob, and NonPersistedTPM for not persisting firmware state in the VMGuestState blob.. **Note:** It can be set for only Confidential VMs. Known values: VMGuestStateOnly, DiskWithVMGuestState, NonPersistedTPM.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersInput.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk that is used for Customer Managed Key encrypted ConfidentialVM OS Disk and VMGuest blob.",
  ).nullish(),
});

const DiskAvailabilityPolicyInput = z.object({
  "actionOnDiskDelay": z.string().describe(
    "Determines how to handle disks with slow I/O. Known values: None, AutomaticReattach.",
  ).nullish(),
});

const ManagedDiskPropertiesInput = z.object({
  "tier": z.string().describe(
    "Performance tier of the disk (e.g., P4, S10) as described here: https://azure.microsoft.com/en-us/pricing/details/managed-disks/. Does not apply to Ultra disks.",
  ).nullish(),
  "burstingEnabled": z.boolean().describe(
    "Set to true to enable bursting beyond the provisioned performance target of the disk. Bursting is disabled by default. Does not apply to Ultra disks.",
  ).nullish(),
  "performancePlus": z.boolean().describe(
    "Set this flag to true to get a boost on the performance target of the disk deployed. This flag can only be set on disk creation time and cannot be disabled after enabled.",
  ).nullish(),
  "optimizedForFrequentAttach": z.boolean().describe(
    "Setting this property to true improves reliability and performance of data disks that are frequently (more than 5 times a day) detached from one virtual machine and attached to another. This property should not be set for disks that are not detached and attached frequently as it causes the disks to not align with the fault domain of the virtual machine.",
  ).nullish(),
  "availabilityPolicy": DiskAvailabilityPolicyInput.describe(
    "In the case of an availability or connectivity issue with the disk, specify the behavior of your VM.",
  ).nullish(),
  "maxShares": z.number().int().describe(
    "The maximum number of VMs that can attach to the disk at the same time. Value greater than one indicates a disk that can be mounted on multiple VMs at the same time. Applies to data disks only.",
  ).nullish(),
  "networkAccessPolicy": z.string().describe(
    "Policy for accessing the disk via network. Known values: AllowAll, AllowPrivate, DenyAll.",
  ).nullish(),
  "diskAccessId": z.string().describe(
    "Azure resource Id of the DiskAccess resource for using private endpoints on disks.",
  ).nullish(),
  "diskIOPSReadOnly": z.number().int().describe(
    "The total number of IOPS that will be allowed across all VMs mounting the shared disk as ReadOnly. One operation can transfer between 4k and 256k bytes.",
  ).nullish(),
  "diskMBpsReadOnly": z.number().int().describe(
    "The total throughput (MBps) that will be allowed across all VMs mounting the shared disk as ReadOnly. MBps means millions of bytes per second - MB here uses the ISO notation, of powers of 10.",
  ).nullish(),
  "logicalSectorSize": z.number().int().describe(
    "Logical sector size in bytes for Ultra Disks. Supported values are 512 and 4096. 4096 is the default.",
  ).nullish(),
});

const AdditionalDiskPropertiesInput = z.object({
  "managedDiskProperties": ManagedDiskPropertiesInput.describe(
    "Specifies the managed disk properties that can be set at the time of implicit creation of the disk.",
  ).nullish(),
});

const ManagedDiskParametersInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
  "storageAccountType": z.string().describe(
    "Specifies the storage account type for the managed disk. NOTE: UltraSSD_LRS can only be used with data disks, it cannot be used with OS Disk. Known values: Standard_LRS, Premium_LRS, StandardSSD_LRS, UltraSSD_LRS, Premium_ZRS, StandardSSD_ZRS, PremiumV2_LRS.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersInput.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk.",
  ).nullish(),
  "securityProfile": VMDiskSecurityProfileInput.describe(
    "Specifies the security profile for the managed disk.",
  ).nullish(),
  "additionalDiskProperties": AdditionalDiskPropertiesInput.describe(
    "Specifies additional properties for the managed disk that can be set at the time of implicit creation of the disk. This property is not captured for Restore Points.",
  ).nullish(),
});

const RestorePointEncryptionInput = z.object({
  "diskEncryptionSet": DiskEncryptionSetParametersInput.describe(
    "Describes the parameter of customer managed disk encryption set resource id that can be specified for disk. **Note:** The disk encryption set resource id can only be specified for managed disk. Please refer https://aka.ms/mdssewithcmkoverview for more details.",
  ).nullish(),
  "type": z.string().describe(
    "The type of key used to encrypt the data of the disk restore point. Known values: EncryptionAtRestWithPlatformKey, EncryptionAtRestWithCustomerKey, EncryptionAtRestWithPlatformAndCustomerKeys.",
  ).nullish(),
});

const DiskRestorePointAttributesInput = z.object({
  "encryption": RestorePointEncryptionInput.describe(
    "Encryption at rest settings for disk restore point. It is an optional property that can be specified in the input while creating a restore point.",
  ).nullish(),
  "sourceDiskRestorePoint": ApiEntityReferenceInput.describe(
    "Resource Id of the source disk restore point.",
  ).nullish(),
});

const RestorePointSourceVMOSDiskInput = z.object({
  "managedDisk": ManagedDiskParametersInput.describe(
    "Gets the managed disk details",
  ).nullish(),
  "diskRestorePoint": DiskRestorePointAttributesInput.describe(
    "Contains Disk Restore Point properties.",
  ).nullish(),
});

const RestorePointSourceVMDataDiskInput = z.object({
  "managedDisk": ManagedDiskParametersInput.describe(
    "Contains the managed disk details.",
  ).nullish(),
  "diskRestorePoint": DiskRestorePointAttributesInput.describe(
    "Contains Disk Restore Point properties.",
  ).nullish(),
});

const RestorePointSourceVMStorageProfileInput = z.object({
  "osDisk": RestorePointSourceVMOSDiskInput.describe(
    "Gets the OS disk of the VM captured at the time of the restore point creation.",
  ).nullish(),
  "dataDisks": z.array(RestorePointSourceVMDataDiskInput).describe(
    "Gets the data disks of the VM captured at the time of the restore point creation.",
  ).nullish(),
});

const RestorePointSourceMetadataInput = z.object({
  "storageProfile": RestorePointSourceVMStorageProfileInput.describe(
    "Gets the storage profile.",
  ).nullish(),
});

const RestorePointPropertiesInput = z.object({
  "excludeDisks": z.array(ApiEntityReferenceInput).describe(
    "List of disk resource ids that the customer wishes to exclude from the restore point. If no disks are specified, all disks will be included.",
  ).nullish(),
  "sourceMetadata": RestorePointSourceMetadataInput.describe(
    "Gets the details of the VM captured at the time of the restore point creation.",
  ).nullish(),
  "consistencyMode": z.string().describe(
    "ConsistencyMode of the RestorePoint. Can be specified in the input while creating a restore point. For now, only CrashConsistent is accepted as a valid input. Please refer to https://aka.ms/RestorePoints for more details. Known values: CrashConsistent, FileSystemConsistent, ApplicationConsistent.",
  ).nullish(),
  "timeCreated": z.string().describe(
    "Gets the creation time of the restore point.",
  ).nullish(),
  "sourceRestorePoint": ApiEntityReferenceInput.describe(
    "Resource Id of the source restore point from which a copy needs to be created.",
  ).nullish(),
  "instantAccessDurationMinutes": z.number().int().describe(
    "This property determines the time in minutes the snapshot is retained as instant access for restoring Premium SSD v2 or Ultra disk with fast restore performance in this restore point.",
  ).nullish(),
});

const ApiEntityReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const DiskEncryptionSetParametersCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VMDiskSecurityProfileCreate: z.ZodType = z.object({
  "securityEncryptionType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersCreate.nullish(),
});

const DiskAvailabilityPolicyCreate: z.ZodType = z.object({
  "actionOnDiskDelay": z.string().nullish(),
});

const ManagedDiskPropertiesCreate: z.ZodType = z.object({
  "tier": z.string().nullish(),
  "burstingEnabled": z.boolean().nullish(),
  "performancePlus": z.boolean().nullish(),
  "optimizedForFrequentAttach": z.boolean().nullish(),
  "availabilityPolicy": DiskAvailabilityPolicyCreate.nullish(),
  "maxShares": z.number().int().nullish(),
  "networkAccessPolicy": z.string().nullish(),
  "diskAccessId": z.string().nullish(),
  "diskIOPSReadOnly": z.number().int().nullish(),
  "diskMBpsReadOnly": z.number().int().nullish(),
  "logicalSectorSize": z.number().int().nullish(),
});

const AdditionalDiskPropertiesCreate: z.ZodType = z.object({
  "managedDiskProperties": ManagedDiskPropertiesCreate.nullish(),
});

const ManagedDiskParametersCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "storageAccountType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersCreate.nullish(),
  "securityProfile": VMDiskSecurityProfileCreate.nullish(),
  "additionalDiskProperties": AdditionalDiskPropertiesCreate.nullish(),
});

const RestorePointEncryptionCreate: z.ZodType = z.object({
  "diskEncryptionSet": DiskEncryptionSetParametersCreate.nullish(),
  "type": z.string().nullish(),
});

const DiskRestorePointAttributesCreate: z.ZodType = z.object({
  "encryption": RestorePointEncryptionCreate.nullish(),
  "sourceDiskRestorePoint": ApiEntityReferenceCreate.nullish(),
});

const RestorePointSourceVMOSDiskCreate: z.ZodType = z.object({
  "managedDisk": ManagedDiskParametersCreate.nullish(),
  "diskRestorePoint": DiskRestorePointAttributesCreate.nullish(),
});

const RestorePointSourceVMDataDiskCreate: z.ZodType = z.object({
  "managedDisk": ManagedDiskParametersCreate.nullish(),
  "diskRestorePoint": DiskRestorePointAttributesCreate.nullish(),
});

const RestorePointSourceVMStorageProfileCreate: z.ZodType = z.object({
  "osDisk": RestorePointSourceVMOSDiskCreate.nullish(),
  "dataDisks": z.array(RestorePointSourceVMDataDiskCreate).nullish(),
});

const RestorePointSourceMetadataCreate: z.ZodType = z.object({
  "storageProfile": RestorePointSourceVMStorageProfileCreate.nullish(),
});

const RestorePointPropertiesCreate: z.ZodType = z.object({
  "excludeDisks": z.array(ApiEntityReferenceCreate).nullish(),
  "sourceMetadata": RestorePointSourceMetadataCreate.nullish(),
  "consistencyMode": z.string().nullish(),
  "timeCreated": z.string().nullish(),
  "sourceRestorePoint": ApiEntityReferenceCreate.nullish(),
  "instantAccessDurationMinutes": z.number().int().nullish(),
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

const ApiEntityReference = z.looseObject({
  "id": z.string().describe(
    "The ARM resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...",
  ).nullish(),
});

const VMSizeProperties = z.looseObject({
  "vCPUsAvailable": z.number().int().describe(
    "Specifies the number of vCPUs available for the VM. When this property is not specified in the request body the default behavior is to set it to the value of vCPUs available for that VM size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list).",
  ).nullish(),
  "vCPUsPerCore": z.number().int().describe(
    "Specifies the vCPU to physical core ratio. When this property is not specified in the request body the default behavior is set to the value of vCPUsPerCore for the VM Size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list). **Setting this property to 1 also means that hyper-threading is disabled.**",
  ).nullish(),
});

const HardwareProfile = z.looseObject({
  "vmSize": z.string().describe(
    "Specifies the size of the virtual machine. The enum data type is currently deprecated and will be removed by December 23rd 2023. The recommended way to get the list of available sizes is using these APIs: [List all available virtual machine sizes in an availability set](https://docs.microsoft.com/rest/api/compute/availabilitysets/listavailablesizes), [List all available virtual machine sizes in a region]( https://docs.microsoft.com/rest/api/compute/resourceskus/list), [List all available virtual machine sizes for resizing](https://docs.microsoft.com/rest/api/compute/virtualmachines/listavailablesizes). For more information about virtual machine sizes, see [Sizes for virtual machines](https://docs.microsoft.com/azure/virtual-machines/sizes). The available VM sizes depend on region and availability set.",
  ).nullish(),
  "vmSizeProperties": VMSizeProperties.describe(
    "Specifies the properties for customizing the size of the virtual machine. Minimum api-version: 2021-07-01. This feature is still in preview mode and is not supported for VirtualMachineScaleSet. Please follow the instructions in [VM Customization](https://aka.ms/vmcustomization) for more details.",
  ).nullish(),
  "processorMode": z.string().describe(
    "Specifies the processor mode for the virtual machine or virtual machine scale set. Optional; if omitted, the platform default applies (currently Deterministic). This property can be updated on a running VM or VMSS without deallocation or reboot. Minimum api-version: 2026-04-01.",
  ).nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
});

const KeyVaultSecretReference = z.looseObject({
  "secretUrl": z.string().describe(
    "The URL referencing a secret in a Key Vault.",
  ).nullish(),
  "sourceVault": SubResource.describe(
    "The relative URL of the Key Vault containing the secret.",
  ).nullish(),
});

const KeyVaultKeyReference = z.looseObject({
  "keyUrl": z.string().describe(
    "The URL referencing a key encryption key in Key Vault.",
  ).nullish(),
  "sourceVault": SubResource.describe(
    "The relative URL of the Key Vault containing the key.",
  ).nullish(),
});

const DiskEncryptionSettings = z.looseObject({
  "diskEncryptionKey": KeyVaultSecretReference.describe(
    "Specifies the location of the disk encryption key, which is a Key Vault Secret.",
  ).nullish(),
  "keyEncryptionKey": KeyVaultKeyReference.describe(
    "Specifies the location of the key encryption key in Key Vault.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Specifies whether disk encryption should be enabled on the virtual machine.",
  ).nullish(),
});

const DiskEncryptionSetParameters = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
});

const VMDiskSecurityProfile = z.looseObject({
  "securityEncryptionType": z.string().describe(
    "Specifies the EncryptionType of the managed disk. It is set to DiskWithVMGuestState for encryption of the managed disk along with VMGuestState blob, VMGuestStateOnly for encryption of just the VMGuestState blob, and NonPersistedTPM for not persisting firmware state in the VMGuestState blob.. **Note:** It can be set for only Confidential VMs.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParameters.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk that is used for Customer Managed Key encrypted ConfidentialVM OS Disk and VMGuest blob.",
  ).nullish(),
});

const DiskAvailabilityPolicy = z.looseObject({
  "actionOnDiskDelay": z.string().describe(
    "Determines how to handle disks with slow I/O.",
  ).nullish(),
});

const ManagedDiskProperties = z.looseObject({
  "tier": z.string().describe(
    "Performance tier of the disk (e.g., P4, S10) as described here: https://azure.microsoft.com/en-us/pricing/details/managed-disks/. Does not apply to Ultra disks.",
  ).nullish(),
  "burstingEnabled": z.boolean().describe(
    "Set to true to enable bursting beyond the provisioned performance target of the disk. Bursting is disabled by default. Does not apply to Ultra disks.",
  ).nullish(),
  "performancePlus": z.boolean().describe(
    "Set this flag to true to get a boost on the performance target of the disk deployed. This flag can only be set on disk creation time and cannot be disabled after enabled.",
  ).nullish(),
  "optimizedForFrequentAttach": z.boolean().describe(
    "Setting this property to true improves reliability and performance of data disks that are frequently (more than 5 times a day) detached from one virtual machine and attached to another. This property should not be set for disks that are not detached and attached frequently as it causes the disks to not align with the fault domain of the virtual machine.",
  ).nullish(),
  "availabilityPolicy": DiskAvailabilityPolicy.describe(
    "In the case of an availability or connectivity issue with the disk, specify the behavior of your VM.",
  ).nullish(),
  "maxShares": z.number().int().describe(
    "The maximum number of VMs that can attach to the disk at the same time. Value greater than one indicates a disk that can be mounted on multiple VMs at the same time. Applies to data disks only.",
  ).nullish(),
  "networkAccessPolicy": z.string().describe(
    "Policy for accessing the disk via network.",
  ).nullish(),
  "diskAccessId": z.string().describe(
    "Azure resource Id of the DiskAccess resource for using private endpoints on disks.",
  ).nullish(),
  "diskIOPSReadOnly": z.number().int().describe(
    "The total number of IOPS that will be allowed across all VMs mounting the shared disk as ReadOnly. One operation can transfer between 4k and 256k bytes.",
  ).nullish(),
  "diskMBpsReadOnly": z.number().int().describe(
    "The total throughput (MBps) that will be allowed across all VMs mounting the shared disk as ReadOnly. MBps means millions of bytes per second - MB here uses the ISO notation, of powers of 10.",
  ).nullish(),
  "logicalSectorSize": z.number().int().describe(
    "Logical sector size in bytes for Ultra Disks. Supported values are 512 and 4096. 4096 is the default.",
  ).nullish(),
});

const AdditionalDiskProperties = z.looseObject({
  "managedDiskProperties": ManagedDiskProperties.describe(
    "Specifies the managed disk properties that can be set at the time of implicit creation of the disk.",
  ).nullish(),
});

const ManagedDiskParameters = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "storageAccountType": z.string().describe(
    "Specifies the storage account type for the managed disk. NOTE: UltraSSD_LRS can only be used with data disks, it cannot be used with OS Disk.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParameters.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk.",
  ).nullish(),
  "securityProfile": VMDiskSecurityProfile.describe(
    "Specifies the security profile for the managed disk.",
  ).nullish(),
  "additionalDiskProperties": AdditionalDiskProperties.describe(
    "Specifies additional properties for the managed disk that can be set at the time of implicit creation of the disk. This property is not captured for Restore Points.",
  ).nullish(),
});

const RestorePointEncryption = z.looseObject({
  "diskEncryptionSet": DiskEncryptionSetParameters.describe(
    "Describes the parameter of customer managed disk encryption set resource id that can be specified for disk. **Note:** The disk encryption set resource id can only be specified for managed disk. Please refer https://aka.ms/mdssewithcmkoverview for more details.",
  ).nullish(),
  "type": z.string().describe(
    "The type of key used to encrypt the data of the disk restore point.",
  ).nullish(),
});

const DiskRestorePointAttributes = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "encryption": RestorePointEncryption.describe(
    "Encryption at rest settings for disk restore point. It is an optional property that can be specified in the input while creating a restore point.",
  ).nullish(),
  "sourceDiskRestorePoint": ApiEntityReference.describe(
    "Resource Id of the source disk restore point.",
  ).nullish(),
});

const RestorePointSourceVMOSDisk = z.looseObject({
  "osType": z.string().describe("Gets the Operating System type.").nullish(),
  "encryptionSettings": DiskEncryptionSettings.describe(
    "Gets the disk encryption settings.",
  ).nullish(),
  "name": z.string().describe("Gets the disk name.").nullish(),
  "caching": z.string().describe("Gets the caching type.").nullish(),
  "diskSizeGB": z.number().int().describe("Gets the disk size in GB.")
    .nullish(),
  "managedDisk": ManagedDiskParameters.describe("Gets the managed disk details")
    .nullish(),
  "diskRestorePoint": DiskRestorePointAttributes.describe(
    "Contains Disk Restore Point properties.",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Shows true if the disk is write-accelerator enabled.",
  ).nullish(),
});

const RestorePointSourceVMDataDisk = z.looseObject({
  "lun": z.number().int().describe("Gets the logical unit number.").nullish(),
  "name": z.string().describe("Gets the disk name.").nullish(),
  "caching": z.string().describe("Gets the caching type.").nullish(),
  "diskSizeGB": z.number().int().describe(
    "Gets the initial disk size in GB for blank data disks, and the new desired size for existing OS and Data disks.",
  ).nullish(),
  "managedDisk": ManagedDiskParameters.describe(
    "Contains the managed disk details.",
  ).nullish(),
  "diskRestorePoint": DiskRestorePointAttributes.describe(
    "Contains Disk Restore Point properties.",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Shows true if the disk is write-accelerator enabled.",
  ).nullish(),
});

const RestorePointSourceVMStorageProfile = z.looseObject({
  "osDisk": RestorePointSourceVMOSDisk.describe(
    "Gets the OS disk of the VM captured at the time of the restore point creation.",
  ).nullish(),
  "dataDisks": z.array(RestorePointSourceVMDataDisk).describe(
    "Gets the data disks of the VM captured at the time of the restore point creation.",
  ).nullish(),
  "diskControllerType": z.string().describe(
    "Gets the disk controller type of the VM captured at the time of the restore point creation.",
  ).nullish(),
});

const AdditionalUnattendContent = z.looseObject({
  "passName": z.string().describe(
    "The pass name. Currently, the only allowable value is OobeSystem.",
  ).nullish(),
  "componentName": z.string().describe(
    "The component name. Currently, the only allowable value is Microsoft-Windows-Shell-Setup.",
  ).nullish(),
  "settingName": z.string().describe(
    "Specifies the name of the setting to which the content applies. Possible values are: FirstLogonCommands and AutoLogon.",
  ).nullish(),
  "content": z.string().describe(
    "Specifies the XML formatted content that is added to the unattend.xml file for the specified path and component. The XML must be less than 4KB and must include the root element for the setting or feature that is being inserted.",
  ).nullish(),
});

const WindowsVMGuestPatchAutomaticByPlatformSettings = z.looseObject({
  "rebootSetting": z.string().describe(
    "Specifies the reboot setting for all AutomaticByPlatform patch installation operations.",
  ).nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().describe(
    "Enables customer to schedule patching without accidental upgrades",
  ).nullish(),
});

const PatchSettings = z.looseObject({
  "patchMode": z.string().describe(
    "Specifies the mode of VM Guest Patching to IaaS virtual machine or virtual machines associated to virtual machine scale set with OrchestrationMode as Flexible.<br /><br /> Possible values are:<br /><br /> **Manual** - You  control the application of patches to a virtual machine. You do this by applying patches manually inside the VM. In this mode, automatic updates are disabled; the property WindowsConfiguration.enableAutomaticUpdates must be false<br /><br /> **AutomaticByOS** - The virtual machine will automatically be updated by the OS. The property WindowsConfiguration.enableAutomaticUpdates must be true. <br /><br /> **AutomaticByPlatform** - the virtual machine will automatically updated by the platform. The properties provisionVMAgent and WindowsConfiguration.enableAutomaticUpdates must be true",
  ).nullish(),
  "enableHotpatching": z.boolean().describe(
    "Enables customers to patch their Azure VMs without requiring a reboot. For enableHotpatching, the 'provisionVMAgent' must be set to true and 'patchMode' must be set to 'AutomaticByPlatform'.",
  ).nullish(),
  "assessmentMode": z.string().describe(
    "Specifies the mode of VM Guest patch assessment for the IaaS virtual machine.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - You control the timing of patch assessments on a virtual machine.<br /><br /> **AutomaticByPlatform** - The platform will trigger periodic patch assessments. The property provisionVMAgent must be true.",
  ).nullish(),
  "automaticByPlatformSettings": WindowsVMGuestPatchAutomaticByPlatformSettings
    .describe(
      "Specifies additional settings for patch mode AutomaticByPlatform in VM Guest Patching on Windows.",
    ).nullish(),
});

const WinRMListener = z.looseObject({
  "protocol": z.string().describe(
    "Specifies the protocol of WinRM listener. Possible values are: **http,** **https.**",
  ).nullish(),
  "certificateUrl": z.string().describe(
    'This is the URL of a certificate that has been uploaded to Key Vault as a secret. For adding a secret to the Key Vault, see [Add a key or secret to the key vault](https://docs.microsoft.com/azure/key-vault/key-vault-get-started/#add). In this case, your certificate needs to be the Base64 encoding of the following JSON Object which is encoded in UTF-8: <br><br> {<br>  "data":"<Base64-encoded-certificate>",<br>  "dataType":"pfx",<br>  "password":"<pfx-file-password>"<br>} <br> To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).',
  ).nullish(),
});

const WinRMConfiguration = z.looseObject({
  "listeners": z.array(WinRMListener).describe(
    "The list of Windows Remote Management listeners",
  ).nullish(),
});

const WindowsConfiguration = z.looseObject({
  "provisionVMAgent": z.boolean().describe(
    "Indicates whether virtual machine agent should be provisioned on the virtual machine. When this property is not specified in the request body, it is set to true by default. This will ensure that VM Agent is installed on the VM so that extensions can be added to the VM later.",
  ).nullish(),
  "enableAutomaticUpdates": z.boolean().describe(
    "Indicates whether Automatic Updates is enabled for the Windows virtual machine. Default value is true. For virtual machine scale sets, this property can be updated and updates will take effect on OS reprovisioning.",
  ).nullish(),
  "timeZone": z.string().describe(
    'Specifies the time zone of the virtual machine. e.g. "Pacific Standard Time". Possible values can be [TimeZoneInfo.Id](https://docs.microsoft.com/dotnet/api/system.timezoneinfo.id?#System_TimeZoneInfo_Id) value from time zones returned by [TimeZoneInfo.GetSystemTimeZones](https://docs.microsoft.com/dotnet/api/system.timezoneinfo.getsystemtimezones).',
  ).nullish(),
  "additionalUnattendContent": z.array(AdditionalUnattendContent).describe(
    "Specifies additional base-64 encoded XML formatted information that can be included in the Unattend.xml file, which is used by Windows Setup.",
  ).nullish(),
  "patchSettings": PatchSettings.describe(
    "[Preview Feature] Specifies settings related to VM Guest Patching on Windows.",
  ).nullish(),
  "winRM": WinRMConfiguration.describe(
    "Specifies the Windows Remote Management listeners. This enables remote Windows PowerShell.",
  ).nullish(),
  "enableVMAgentPlatformUpdates": z.boolean().describe(
    "Indicates whether VMAgent Platform Updates are enabled for the Windows Virtual Machine.\nThis property is planned for deprecation and is managed by the platform. Customers cannot modify it through the API.",
  ).nullish(),
});

const SshPublicKey = z.looseObject({
  "path": z.string().describe(
    "Specifies the full path on the created VM where ssh public key is stored. If the file already exists, the specified key is appended to the file. Example: /home/user/.ssh/authorized_keys",
  ).nullish(),
  "keyData": z.string().describe(
    "SSH public key certificate used to authenticate with the VM through ssh. The key needs to be at least 2048-bit and in ssh-rsa format. For creating ssh keys, see [Create SSH keys on Linux and Mac for Linux VMs in Azure]https://docs.microsoft.com/azure/virtual-machines/linux/create-ssh-keys-detailed).",
  ).nullish(),
});

const SshConfiguration = z.looseObject({
  "publicKeys": z.array(SshPublicKey).describe(
    "The list of SSH public keys used to authenticate with linux based VMs.",
  ).nullish(),
});

const LinuxVMGuestPatchAutomaticByPlatformSettings = z.looseObject({
  "rebootSetting": z.string().describe(
    "Specifies the reboot setting for all AutomaticByPlatform patch installation operations.",
  ).nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().describe(
    "Enables customer to schedule patching without accidental upgrades",
  ).nullish(),
});

const LinuxPatchSettings = z.looseObject({
  "patchMode": z.string().describe(
    "Specifies the mode of VM Guest Patching to IaaS virtual machine or virtual machines associated to virtual machine scale set with OrchestrationMode as Flexible.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - The virtual machine's default patching configuration is used. <br /><br /> **AutomaticByPlatform** - The virtual machine will be automatically updated by the platform. The property provisionVMAgent must be true",
  ).nullish(),
  "assessmentMode": z.string().describe(
    "Specifies the mode of VM Guest Patch Assessment for the IaaS virtual machine.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - You control the timing of patch assessments on a virtual machine. <br /><br /> **AutomaticByPlatform** - The platform will trigger periodic patch assessments. The property provisionVMAgent must be true.",
  ).nullish(),
  "automaticByPlatformSettings": LinuxVMGuestPatchAutomaticByPlatformSettings
    .describe(
      "Specifies additional settings for patch mode AutomaticByPlatform in VM Guest Patching on Linux.",
    ).nullish(),
});

const LinuxConfiguration = z.looseObject({
  "disablePasswordAuthentication": z.boolean().describe(
    "Specifies whether password authentication should be disabled.",
  ).nullish(),
  "ssh": SshConfiguration.describe(
    "Specifies the ssh key configuration for a Linux OS.",
  ).nullish(),
  "provisionVMAgent": z.boolean().describe(
    "Indicates whether virtual machine agent should be provisioned on the virtual machine. When this property is not specified in the request body, default behavior is to set it to true. This will ensure that VM Agent is installed on the VM so that extensions can be added to the VM later.",
  ).nullish(),
  "patchSettings": LinuxPatchSettings.describe(
    "[Preview Feature] Specifies settings related to VM Guest Patching on Linux.",
  ).nullish(),
  "enableVMAgentPlatformUpdates": z.boolean().describe(
    "Indicates whether VMAgent Platform Updates is enabled for the Linux virtual machine. Default value is false.\nThis property is planned for deprecation and is managed by the platform. Customers cannot modify it through the API.",
  ).nullish(),
});

const VaultCertificate = z.looseObject({
  "certificateUrl": z.string().describe(
    'This is the URL of a certificate that has been uploaded to Key Vault as a secret. For adding a secret to the Key Vault, see [Add a key or secret to the key vault](https://docs.microsoft.com/azure/key-vault/key-vault-get-started/#add). In this case, your certificate needs to be It is the Base64 encoding of the following JSON Object which is encoded in UTF-8: <br><br> {<br>  "data":"<Base64-encoded-certificate>",<br>  "dataType":"pfx",<br>  "password":"<pfx-file-password>"<br>} <br> To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).',
  ).nullish(),
  "certificateStore": z.string().describe(
    "For Windows VMs, specifies the certificate store on the Virtual Machine to which the certificate should be added. The specified certificate store is implicitly in the LocalMachine account. For Linux VMs, the certificate file is placed under the /var/lib/waagent directory, with the file name &lt;UppercaseThumbprint&gt;.crt for the X509 certificate file and &lt;UppercaseThumbprint&gt;.prv for private key. Both of these files are .pem formatted.",
  ).nullish(),
});

const VaultSecretGroup = z.looseObject({
  "sourceVault": SubResource.describe(
    "The relative URL of the Key Vault containing all of the certificates in VaultCertificates.",
  ).nullish(),
  "vaultCertificates": z.array(VaultCertificate).describe(
    "The list of key vault references in SourceVault which contain certificates.",
  ).nullish(),
});

const OSProfile = z.looseObject({
  "computerName": z.string().describe(
    "Specifies the host OS name of the virtual machine. This name cannot be updated after the VM is created. **Max-length (Windows):** 15 characters. **Max-length (Linux):** 64 characters. For naming conventions and restrictions see [Azure infrastructure services implementation guidelines](https://docs.microsoft.com/azure/azure-resource-manager/management/resource-name-rules).",
  ).nullish(),
  "adminUsername": z.string().describe(
    'Specifies the name of the administrator account. <br><br> This property cannot be updated after the VM is created. <br><br> **Windows-only restriction:** Cannot end in "." <br><br> **Disallowed values:** "administrator", "admin", "user", "user1", "test", "user2", "test1", "user3", "admin1", "1", "123", "a", "actuser", "adm", "admin2", "aspnet", "backup", "console", "david", "guest", "john", "owner", "root", "server", "sql", "support", "support_388945a0", "sys", "test2", "test3", "user4", "user5". <br><br> **Minimum-length (Linux):** 1  character <br><br> **Max-length (Linux):** 64 characters <br><br> **Max-length (Windows):** 20 characters.',
  ).nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    'Specifies the password of the administrator account. <br><br> **Minimum-length (Windows):** 8 characters <br><br> **Minimum-length (Linux):** 6 characters <br><br> **Max-length (Windows):** 123 characters <br><br> **Max-length (Linux):** 72 characters <br><br> **Complexity requirements:** 3 out of 4 conditions below need to be fulfilled <br> Has lower characters <br>Has upper characters <br> Has a digit <br> Has a special character (Regex match [\\W_]) <br><br> **Disallowed values:** "abc@123", "P@$$w0rd", "P@ssw0rd", "P@ssword123", "Pa$$word", "pass@word1", "Password!", "Password1", "Password22", "iloveyou!" <br><br> For resetting the password, see [How to reset the Remote Desktop service or its login password in a Windows VM](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/reset-rdp) <br><br> For resetting root password, see [Manage users, SSH, and check or repair disks on Azure Linux VMs using the VMAccess Extension](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/troubleshoot-ssh-connection)',
  ).nullish(),
  "customData": z.string().describe(
    "Specifies a base-64 encoded string of custom data. The base-64 encoded string is decoded to a binary array that is saved as a file on the Virtual Machine. The maximum length of the binary array is 65535 bytes. **Note: Do not pass any secrets or passwords in customData property.** This property cannot be updated after the VM is created. The property 'customData' is passed to the VM to be saved as a file, for more information see [Custom Data on Azure VMs](https://azure.microsoft.com/blog/custom-data-and-cloud-init-on-windows-azure/). For using cloud-init for your Linux VM, see [Using cloud-init to customize a Linux VM during creation](https://docs.microsoft.com/azure/virtual-machines/linux/using-cloud-init).",
  ).nullish(),
  "windowsConfiguration": WindowsConfiguration.describe(
    "Specifies Windows operating system settings on the virtual machine.",
  ).nullish(),
  "linuxConfiguration": LinuxConfiguration.describe(
    "Specifies the Linux operating system settings on the virtual machine. For a list of supported Linux distributions, see [Linux on Azure-Endorsed Distributions](https://docs.microsoft.com/azure/virtual-machines/linux/endorsed-distros).",
  ).nullish(),
  "secrets": z.array(VaultSecretGroup).describe(
    "Specifies set of certificates that should be installed onto the virtual machine. To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).",
  ).nullish(),
  "allowExtensionOperations": z.boolean().describe(
    "Specifies whether extension operations should be allowed on the virtual machine. This may only be set to False when no extensions are present on the virtual machine.",
  ).nullish(),
  "requireGuestProvisionSignal": z.boolean().describe(
    "Optional property which must either be set to True or omitted.",
  ).nullish(),
});

const BootDiagnostics = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether boot diagnostics should be enabled on the Virtual Machine.",
  ).nullish(),
  "storageUri": z.string().describe(
    "Uri of the storage account to use for placing the console output and screenshot. If storageUri is not specified while enabling boot diagnostics, managed storage will be used.",
  ).nullish(),
});

const DiagnosticsProfile = z.looseObject({
  "bootDiagnostics": BootDiagnostics.describe(
    "Boot Diagnostics is a debugging feature which allows you to view Console Output and Screenshot to diagnose VM status. **NOTE**: If storageUri is being specified then ensure that the storage account is in the same region and subscription as the VM. You can easily view the output of your console log. Azure also enables you to see a screenshot of the VM from the hypervisor.",
  ).nullish(),
});

const UefiSettings = z.looseObject({
  "secureBootEnabled": z.boolean().describe(
    "Specifies whether secure boot should be enabled on the virtual machine. Minimum api-version: 2020-12-01.",
  ).nullish(),
  "vTpmEnabled": z.boolean().describe(
    "Specifies whether vTPM should be enabled on the virtual machine. Minimum api-version: 2020-12-01.",
  ).nullish(),
});

const EncryptionIdentity = z.looseObject({
  "userAssignedIdentityResourceId": z.string().describe(
    "Specifies ARM Resource ID of one of the user identities associated with the VM.",
  ).nullish(),
});

const HostEndpointSettings = z.looseObject({
  "mode": z.string().describe(
    "Specifies the execution mode. In Audit mode, the system acts as if it is enforcing the access control policy, including emitting access denial entries in the logs but it does not actually deny any requests to host endpoints. In Enforce mode, the system will enforce the access control and it is the recommended mode of operation.",
  ).nullish(),
  "inVMAccessControlProfileReferenceId": z.string().describe(
    "Specifies the InVMAccessControlProfileVersion resource id in the format of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/inVMAccessControlProfiles/{profile}/versions/{version}",
  ).nullish(),
  "useLocalFileRules": z.boolean().describe(
    "When set to true, instructs the GuestProxyAgent inside the VM to load additional access control rules defined in a local file on the VM.",
  ).nullish(),
});

const ProxyAgentSettings = z.looseObject({
  "enabled": z.boolean().describe(
    "Specifies whether ProxyAgent feature should be enabled on the virtual machine or virtual machine scale set.",
  ).nullish(),
  "mode": z.string().describe(
    "Specifies the mode that ProxyAgent will execute on. Warning: this property has been deprecated, please specify 'mode' under particular hostendpoint setting.",
  ).nullish(),
  "keyIncarnationId": z.number().int().describe(
    "Increase the value of this property allows users to reset the key used for securing communication channel between guest and host.",
  ).nullish(),
  "wireServer": HostEndpointSettings.describe(
    "Specifies the Wire Server endpoint settings while creating the virtual machine or virtual machine scale set. Minimum api-version: 2024-03-01.",
  ).nullish(),
  "imds": HostEndpointSettings.describe(
    "Specifies the IMDS endpoint settings while creating the virtual machine or virtual machine scale set. Minimum api-version: 2024-03-01.",
  ).nullish(),
  "addProxyAgentExtension": z.boolean().describe(
    "Specify whether to implicitly install the ProxyAgent Extension. This option is currently applicable only for Linux Os.",
  ).nullish(),
});

const SecurityProfile = z.looseObject({
  "uefiSettings": UefiSettings.describe(
    "Specifies the security settings like secure boot and vTPM used while creating the virtual machine. Minimum api-version: 2020-12-01.",
  ).nullish(),
  "encryptionAtHost": z.boolean().describe(
    "This property can be used by user in the request to enable or disable the Host Encryption for the virtual machine or virtual machine scale set. This will enable the encryption for all the disks including Resource/Temp disk at host itself. The default behavior is: The Encryption at host will be disabled unless this property is set to true for the resource.",
  ).nullish(),
  "securityType": z.string().describe(
    "Specifies the SecurityType of the virtual machine. It has to be set to any specified value to enable UefiSettings. The default behavior is: UefiSettings will not be enabled unless this property is set and is not Standard. If not specified, Standard will be returned starting api version 2025-11-01.",
  ).nullish(),
  "encryptionIdentity": EncryptionIdentity.describe(
    "Specifies the Managed Identity used by ADE to get access token for keyvault operations.",
  ).nullish(),
  "proxyAgentSettings": ProxyAgentSettings.describe(
    "Specifies ProxyAgent settings while creating the virtual machine. Minimum api-version: 2023-09-01.",
  ).nullish(),
});

const RestorePointSourceMetadata = z.looseObject({
  "hardwareProfile": HardwareProfile.describe("Gets the hardware profile.")
    .nullish(),
  "storageProfile": RestorePointSourceVMStorageProfile.describe(
    "Gets the storage profile.",
  ).nullish(),
  "osProfile": OSProfile.describe("Gets the OS profile.").nullish(),
  "diagnosticsProfile": DiagnosticsProfile.describe(
    "Gets the diagnostics profile.",
  ).nullish(),
  "licenseType": z.string().describe(
    "Gets the license type, which is for bring your own license scenario.",
  ).nullish(),
  "vmId": z.string().describe("Gets the virtual machine unique id.").nullish(),
  "securityProfile": SecurityProfile.describe("Gets the security profile.")
    .nullish(),
  "location": z.string().describe(
    "Location of the VM from which the restore point was created.",
  ).nullish(),
  "userData": z.string().describe(
    "UserData associated with the source VM for which restore point is captured, which is a base-64 encoded value.",
  ).nullish(),
  "hyperVGeneration": z.string().describe(
    "HyperVGeneration of the source VM for which restore point is captured.",
  ).nullish(),
});

const InstanceViewStatus = z.looseObject({
  "code": z.string().describe("The status code.").nullish(),
  "level": z.string().describe("The level code.").nullish(),
  "displayStatus": z.string().describe(
    "The short localizable label for the status.",
  ).nullish(),
  "message": z.string().describe(
    "The detailed status message, including for alerts and error messages.",
  ).nullish(),
  "time": z.string().describe("The time of the status.").nullish(),
});

const DiskRestorePointReplicationStatus = z.looseObject({
  "status": InstanceViewStatus.describe("The resource status information.")
    .nullish(),
  "completionPercent": z.number().int().describe(
    "Replication completion percentage.",
  ).nullish(),
});

const DiskRestorePointInstanceView = z.looseObject({
  "id": z.string().describe("Disk restore point Id.").nullish(),
  "snapshotAccessState": z.string().describe(
    "The state of snapshot which determines the access availability of the snapshot.",
  ).nullish(),
  "replicationStatus": DiskRestorePointReplicationStatus.describe(
    "The disk restore point replication status information.",
  ).nullish(),
});

const RestorePointInstanceView = z.looseObject({
  "diskRestorePoints": z.array(DiskRestorePointInstanceView).describe(
    "The disk restore points information.",
  ).nullish(),
  "statuses": z.array(InstanceViewStatus).describe(
    "The aggregate status information for the restore point. The list may include separate aggregate entries for replication and, in supported API versions, Instant Access, as applicable. For more information about Instant Access, see [Use virtual machine restore points](https://learn.microsoft.com/azure/virtual-machines/virtual-machines-create-restore-points#instant-access).",
  ).nullish(),
});

const RestorePointProperties = z.looseObject({
  "excludeDisks": z.array(ApiEntityReference).describe(
    "List of disk resource ids that the customer wishes to exclude from the restore point. If no disks are specified, all disks will be included.",
  ).nullish(),
  "sourceMetadata": RestorePointSourceMetadata.describe(
    "Gets the details of the VM captured at the time of the restore point creation.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Gets the provisioning state of the restore point.",
  ).nullish(),
  "consistencyMode": z.string().describe(
    "ConsistencyMode of the RestorePoint. Can be specified in the input while creating a restore point. For now, only CrashConsistent is accepted as a valid input. Please refer to https://aka.ms/RestorePoints for more details.",
  ).nullish(),
  "timeCreated": z.string().describe(
    "Gets the creation time of the restore point.",
  ).nullish(),
  "sourceRestorePoint": ApiEntityReference.describe(
    "Resource Id of the source restore point from which a copy needs to be created.",
  ).nullish(),
  "instanceView": RestorePointInstanceView.describe(
    "The restore point instance view.",
  ).nullish(),
  "instantAccessDurationMinutes": z.number().int().describe(
    "This property determines the time in minutes the snapshot is retained as instant access for restoring Premium SSD v2 or Ultra disk with fast restore performance in this restore point.",
  ).nullish(),
});

const RestorePoint = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the restore point.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RestorePointProperties.describe("The restore point properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RestorePointPropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "restorePointCollectionName": z.string().describe(
    "Path parameter restorePointCollectionName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the restore-point-collection-restore-point (path parameter restorePointName).",
  ).optional(),
  "properties": RestorePointPropertiesInput.describe(
    "The restore point properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/restorePointCollections/restorePoints. Registered at `@swamp/azure/compute/restore-point-collection-restore-point`. */
export const model = {
  type: "@swamp/azure/compute/restore-point-collection-restore-point",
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
        "Microsoft.Compute/restorePointCollections/restorePoints as last read from Azure",
      schema: RestorePoint,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the restore-point-collection-restore-point, or converge it to the definition (PUT is idempotent).",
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
      description: "The operation to get the restore point.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The expand expression to apply on the operation. 'InstanceView' retrieves information about the run-time state of a restore point. Known values: instanceView.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the restore-point-collection-restore-point is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The expand expression to apply on the operation. 'InstanceView' retrieves information about the run-time state of a restore point. Known values: instanceView.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "The operation to delete the restore point.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
