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

// Auto-generated extension model for @swamp/azure/compute/image
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/images.
 *
 * The source user image virtual hard disk. The virtual hard disk will be copied before being attached to the virtual machine. If SourceImage is provided, the destination virtual hard drive must not exist.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/images/{imageName}",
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
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/images/{imageName}",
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
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/images/{imageName}",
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
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/images/{imageName}",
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
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/images",
    "lro": false,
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
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/images",
    "lro": false,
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
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "images",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/images/{imageName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "imageName": "name",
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
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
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
        "properties.sourceVirtualMachine",
        "2017-03-30",
        null,
      ],
      [
        "properties.sourceVirtualMachine.id",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.osDisk",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.osDisk.snapshot",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.osDisk.snapshot.id",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.id",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.osDisk.blobUri",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.osDisk.caching",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.osDisk.diskSizeGB",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.osDisk.storageAccountType",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.osDisk.diskEncryptionSet",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.diskEncryptionSet.id",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.osType",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.osDisk.osState",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.dataDisks",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].snapshot",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].snapshot.id",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.id",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].blobUri",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].caching",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].diskSizeGB",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].storageAccountType",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].diskEncryptionSet",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].diskEncryptionSet.id",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].lun",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.zoneResilient",
        "2017-12-01",
        null,
      ],
      [
        "properties.hyperVGeneration",
        "2019-03-01",
        null,
      ],
      [
        "extendedLocation",
        "2020-12-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2020-12-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2020-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SubResourceInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
});

const DiskEncryptionSetParametersInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
});

const ImageOSDiskInput = z.object({
  "snapshot": SubResourceInput.describe("The snapshot.").nullish(),
  "managedDisk": SubResourceInput.describe("The managedDisk.").nullish(),
  "blobUri": z.string().describe("The Virtual Hard Disk.").nullish(),
  "caching": z.enum(["None", "ReadOnly", "ReadWrite"]).describe(
    "Specifies the caching requirements. Possible values are: **None,** **ReadOnly,** **ReadWrite.** The default values are: **None for Standard storage. ReadOnly for Premium storage.**",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of empty data disks in gigabytes. This element can be used to overwrite the name of the disk in a virtual machine image. This value cannot be larger than 1023 GB.",
  ).nullish(),
  "storageAccountType": z.string().describe(
    "Specifies the storage account type for the managed disk. NOTE: UltraSSD_LRS can only be used with data disks, it cannot be used with OS Disk. Known values: Standard_LRS, Premium_LRS, StandardSSD_LRS, UltraSSD_LRS, Premium_ZRS, StandardSSD_ZRS, PremiumV2_LRS.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersInput.describe(
    "Specifies the customer managed disk encryption set resource id for the managed image disk.",
  ).nullish(),
  "osType": z.enum(["Windows", "Linux"]).describe(
    "This property allows you to specify the type of the OS that is included in the disk if creating a VM from a custom image. Possible values are: **Windows,** **Linux.**",
  ),
  "osState": z.enum(["Generalized", "Specialized"]).describe(
    "The OS State. For managed images, use Generalized.",
  ),
});

const ImageDataDiskInput = z.object({
  "snapshot": SubResourceInput.describe("The snapshot.").nullish(),
  "managedDisk": SubResourceInput.describe("The managedDisk.").nullish(),
  "blobUri": z.string().describe("The Virtual Hard Disk.").nullish(),
  "caching": z.enum(["None", "ReadOnly", "ReadWrite"]).describe(
    "Specifies the caching requirements. Possible values are: **None,** **ReadOnly,** **ReadWrite.** The default values are: **None for Standard storage. ReadOnly for Premium storage.**",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of empty data disks in gigabytes. This element can be used to overwrite the name of the disk in a virtual machine image. This value cannot be larger than 1023 GB.",
  ).nullish(),
  "storageAccountType": z.string().describe(
    "Specifies the storage account type for the managed disk. NOTE: UltraSSD_LRS can only be used with data disks, it cannot be used with OS Disk. Known values: Standard_LRS, Premium_LRS, StandardSSD_LRS, UltraSSD_LRS, Premium_ZRS, StandardSSD_ZRS, PremiumV2_LRS.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersInput.describe(
    "Specifies the customer managed disk encryption set resource id for the managed image disk.",
  ).nullish(),
  "lun": z.number().int().describe(
    "Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM.",
  ),
});

const ImageStorageProfileInput = z.object({
  "osDisk": ImageOSDiskInput.describe(
    "Specifies information about the operating system disk used by the virtual machine. <br><br> For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "dataDisks": z.array(ImageDataDiskInput).describe(
    "Specifies the parameters that are used to add a data disk to a virtual machine. <br><br> For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "zoneResilient": z.boolean().describe(
    "Specifies whether an image is zone resilient or not. Default is false. Zone resilient images can be created only in regions that provide Zone Redundant Storage (ZRS).",
  ).nullish(),
});

const ImagePropertiesInput = z.object({
  "sourceVirtualMachine": SubResourceInput.describe(
    "The source virtual machine from which Image is created.",
  ).nullish(),
  "storageProfile": ImageStorageProfileInput.describe(
    "Specifies the storage settings for the virtual machine disks.",
  ).nullish(),
  "hyperVGeneration": z.string().describe(
    "Specifies the HyperVGenerationType of the VirtualMachine created from the image. From API Version 2019-03-01 if the image source is a blob, then we need the user to specify the value, if the source is managed resource like disk or snapshot, we may require the user to specify the property if we cannot deduce it from the source managed resource. Known values: V1, V2.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone.",
  ).nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const DiskEncryptionSetParametersCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ImageOSDiskCreate: z.ZodType = z.object({
  "snapshot": SubResourceCreate.nullish(),
  "managedDisk": SubResourceCreate.nullish(),
  "blobUri": z.string().nullish(),
  "caching": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "storageAccountType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersCreate.nullish(),
  "osType": z.string().nullish(),
  "osState": z.string().nullish(),
});

const ImageDataDiskCreate: z.ZodType = z.object({
  "snapshot": SubResourceCreate.nullish(),
  "managedDisk": SubResourceCreate.nullish(),
  "blobUri": z.string().nullish(),
  "caching": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "storageAccountType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersCreate.nullish(),
  "lun": z.number().int().nullish(),
});

const ImageStorageProfileCreate: z.ZodType = z.object({
  "osDisk": ImageOSDiskCreate.nullish(),
  "dataDisks": z.array(ImageDataDiskCreate).nullish(),
  "zoneResilient": z.boolean().nullish(),
});

const ImagePropertiesCreate: z.ZodType = z.object({
  "sourceVirtualMachine": SubResourceCreate.nullish(),
  "storageProfile": ImageStorageProfileCreate.nullish(),
  "hyperVGeneration": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const SubResourceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const DiskEncryptionSetParametersUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ImageOSDiskUpdate: z.ZodType = z.object({
  "snapshot": SubResourceUpdate.nullish(),
  "managedDisk": SubResourceUpdate.nullish(),
  "blobUri": z.string().nullish(),
  "caching": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "storageAccountType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersUpdate.nullish(),
  "osType": z.string().nullish(),
  "osState": z.string().nullish(),
});

const ImageDataDiskUpdate: z.ZodType = z.object({
  "snapshot": SubResourceUpdate.nullish(),
  "managedDisk": SubResourceUpdate.nullish(),
  "blobUri": z.string().nullish(),
  "caching": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "storageAccountType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersUpdate.nullish(),
  "lun": z.number().int().nullish(),
});

const ImageStorageProfileUpdate: z.ZodType = z.object({
  "osDisk": ImageOSDiskUpdate.nullish(),
  "dataDisks": z.array(ImageDataDiskUpdate).nullish(),
  "zoneResilient": z.boolean().nullish(),
});

const ImagePropertiesUpdate: z.ZodType = z.object({
  "sourceVirtualMachine": SubResourceUpdate.nullish(),
  "storageProfile": ImageStorageProfileUpdate.nullish(),
  "hyperVGeneration": z.string().nullish(),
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

const SubResource = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
});

const DiskEncryptionSetParameters = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
});

const ImageOSDisk = z.looseObject({
  "snapshot": SubResource.describe("The snapshot.").nullish(),
  "managedDisk": SubResource.describe("The managedDisk.").nullish(),
  "blobUri": z.string().describe("The Virtual Hard Disk.").nullish(),
  "caching": z.string().describe(
    "Specifies the caching requirements. Possible values are: **None,** **ReadOnly,** **ReadWrite.** The default values are: **None for Standard storage. ReadOnly for Premium storage.**",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of empty data disks in gigabytes. This element can be used to overwrite the name of the disk in a virtual machine image. This value cannot be larger than 1023 GB.",
  ).nullish(),
  "storageAccountType": z.string().describe(
    "Specifies the storage account type for the managed disk. NOTE: UltraSSD_LRS can only be used with data disks, it cannot be used with OS Disk.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParameters.describe(
    "Specifies the customer managed disk encryption set resource id for the managed image disk.",
  ).nullish(),
  "osType": z.string().describe(
    "This property allows you to specify the type of the OS that is included in the disk if creating a VM from a custom image. Possible values are: **Windows,** **Linux.**",
  ).nullish(),
  "osState": z.string().describe(
    "The OS State. For managed images, use Generalized.",
  ).nullish(),
});

const ImageDataDisk = z.looseObject({
  "snapshot": SubResource.describe("The snapshot.").nullish(),
  "managedDisk": SubResource.describe("The managedDisk.").nullish(),
  "blobUri": z.string().describe("The Virtual Hard Disk.").nullish(),
  "caching": z.string().describe(
    "Specifies the caching requirements. Possible values are: **None,** **ReadOnly,** **ReadWrite.** The default values are: **None for Standard storage. ReadOnly for Premium storage.**",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of empty data disks in gigabytes. This element can be used to overwrite the name of the disk in a virtual machine image. This value cannot be larger than 1023 GB.",
  ).nullish(),
  "storageAccountType": z.string().describe(
    "Specifies the storage account type for the managed disk. NOTE: UltraSSD_LRS can only be used with data disks, it cannot be used with OS Disk.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParameters.describe(
    "Specifies the customer managed disk encryption set resource id for the managed image disk.",
  ).nullish(),
  "lun": z.number().int().describe(
    "Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM.",
  ).nullish(),
});

const ImageStorageProfile = z.looseObject({
  "osDisk": ImageOSDisk.describe(
    "Specifies information about the operating system disk used by the virtual machine. <br><br> For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "dataDisks": z.array(ImageDataDisk).describe(
    "Specifies the parameters that are used to add a data disk to a virtual machine. <br><br> For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "zoneResilient": z.boolean().describe(
    "Specifies whether an image is zone resilient or not. Default is false. Zone resilient images can be created only in regions that provide Zone Redundant Storage (ZRS).",
  ).nullish(),
});

const ImageProperties = z.looseObject({
  "sourceVirtualMachine": SubResource.describe(
    "The source virtual machine from which Image is created.",
  ).nullish(),
  "storageProfile": ImageStorageProfile.describe(
    "Specifies the storage settings for the virtual machine disks.",
  ).nullish(),
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "hyperVGeneration": z.string().describe(
    "Specifies the HyperVGenerationType of the VirtualMachine created from the image. From API Version 2019-03-01 if the image source is a blob, then we need the user to specify the value, if the source is managed resource like disk or snapshot, we may require the user to specify the property if we cannot deduce it from the source managed resource.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const Image = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the image.").nullish(),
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
  "properties": ImageProperties.describe(
    "Describes the properties of an Image.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the Image.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ImagePropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ImagePropertiesUpdate.nullish(),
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
  "name": z.string().describe("Name of the image (path parameter imageName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ImagePropertiesInput.describe(
    "Describes the properties of an Image.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the Image.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/images. Registered at `@swamp/azure/compute/image`. */
export const model = {
  type: "@swamp/azure/compute/image",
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
      description: "Microsoft.Compute/images as last read from Azure",
      schema: Image,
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
      description: "A image found by list, named from its ARM ID",
      schema: Image,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the image, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an image.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The expand expression to apply on the operation.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the image is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The expand expression to apply on the operation.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an image.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an Image.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List image resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
  },
};
