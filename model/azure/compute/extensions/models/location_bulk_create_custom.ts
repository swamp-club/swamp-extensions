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

// Auto-generated extension model for @swamp/azure/compute/location-bulk-create-custom
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/locations/bulkCreateCustom.
 *
 * Location based BulkCreateCustom resource. The location is part of the resource path.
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
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/bulkCreateCustom/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/bulkCreateCustom/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/bulkCreateCustom/{name}",
    "lro": true,
    "query": [
      {
        "arg": "deleteInstances",
        "wire": "deleteInstances",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/bulkCreateCustom",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/bulkCreateCustom",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/bulkCreateCustom/{name}/cancel",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "virtualMachinesGetOperationStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/bulkCreateCustom/{name}/virtualMachinesGetOperationStatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "locations/bulkCreateCustom",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/bulkCreateCustom/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "location": "location",
      "name": "name",
    },
    "knownApiVersions": [
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
    "fieldVersions": [
      [
        "properties.minCapacity",
        "2026-10-16",
        "2026-10-16",
      ],
      [
        "properties.partialFulfillmentPolicy",
        "2026-10-16",
        "2026-10-16",
      ],
      [
        "properties.priorityProfile",
        null,
        "2026-10-16",
      ],
      [
        "properties.priorityProfile.allocationStrategy",
        null,
        "2026-10-16",
      ],
      [
        "properties.vmSizesProfile",
        null,
        "2026-10-16",
      ],
      [
        "properties.vmSizesProfile[].override.virtualMachineProfile.priority",
        "2026-10-16",
        null,
      ],
      [
        "properties.vmSizesProfile[].override.virtualMachineProfile.billingProfile",
        "2026-10-16",
        null,
      ],
      [
        "properties.vmSizesProfile[].override.virtualMachineProfile.evictionPolicy",
        "2026-10-16",
        null,
      ],
      [
        "properties.computeProfile.virtualMachineProfile.priority",
        "2026-10-16",
        null,
      ],
      [
        "properties.computeProfile.virtualMachineProfile.billingProfile",
        "2026-10-16",
        null,
      ],
      [
        "properties.computeProfile.virtualMachineProfile.evictionPolicy",
        "2026-10-16",
        null,
      ],
      [
        "properties.zoneAllocationPolicy",
        null,
        "2026-10-16",
      ],
      [
        "properties.zoneAllocationPolicy.zonePreferences[].targetMaxCapacity",
        "2026-10-16",
        null,
      ],
      [
        "properties.overridesProfile.overrides[].zone",
        "2026-10-16",
        null,
      ],
      [
        "properties.overridesProfile.overrides[].extendedLocation",
        "2026-10-16",
        null,
      ],
      [
        "properties.overridesProfile.overrides[].placement",
        "2026-10-16",
        null,
      ],
      [
        "properties.overridesProfile.overrides[].virtualMachineProfile.priority",
        "2026-10-16",
        null,
      ],
      [
        "properties.overridesProfile.overrides[].virtualMachineProfile.billingProfile",
        "2026-10-16",
        null,
      ],
      [
        "properties.overridesProfile.overrides[].virtualMachineProfile.evictionPolicy",
        "2026-10-16",
        null,
      ],
      [
        "properties.executionParameters.optimizationPreference",
        "2026-10-16",
        "2026-10-16",
      ],
      [
        "properties.executionParameters.verifyVmAgentHealth",
        "2026-10-16",
        null,
      ],
      [
        "properties.executionParameters.capacityRecommendationParameters",
        "2026-10-16",
        null,
      ],
      [
        "properties.executionParameters.additionalCreateParameters",
        "2026-10-16",
        null,
      ],
      [
        "extendedLocation",
        "2026-10-16",
        null,
      ],
      [
        "placement",
        "2026-10-16",
        null,
      ],
      [
        "tags",
        null,
        "2026-10-16",
      ],
    ],
  },
  read: OPS.get,
};

const PartialFulfillmentPolicyInput = z.object({
  "mode": z.string().describe(
    "Specifies whether partial fulfillment is allowed. When Enabled, Azure creates as many VMs as it has high confidence can be successfully allocated. When Disabled, Azure attempts to create all requested VMs, which may result into allocation failures. Known values: Enabled, Disabled.",
  ).nullish(),
});

const BulkCreateCustomPriorityProfileInput = z.object({
  "type": z.string().describe(
    "The priority type for VM allocation Known values: Regular, Spot.",
  ).nullish(),
  "maxPricePerVM": z.number().describe(
    "Price per hour of each Spot VM will never exceed this.",
  ).nullish(),
  "evictionPolicy": z.string().describe(
    "Eviction Policy to follow when evicting Spot VMs. Known values: Delete, Deallocate.",
  ).nullish(),
  "allocationStrategy": z.string().describe(
    "The allocation strategy for VM size selection Known values: LowestPrice, Prioritized.",
  ).nullish(),
});

const UserInitiatedRedeployInput = z.object({
  "automaticallyApprove": z.boolean().describe(
    "Specifies Redeploy Scheduled Event related configurations.",
  ).nullish(),
});

const UserInitiatedRebootInput = z.object({
  "automaticallyApprove": z.boolean().describe(
    "Specifies Reboot Scheduled Event related configurations.",
  ).nullish(),
});

const EventGridAndResourceGraphInput = z.object({
  "enable": z.boolean().describe(
    "Specifies if event grid and resource graph is enabled for Scheduled event related configurations.",
  ).nullish(),
  "scheduledEventsApiVersion": z.string().describe(
    "Specifies the api-version to determine which Scheduled Events configuration schema version will be delivered.",
  ).nullish(),
});

const ScheduledEventsAdditionalPublishingTargetsInput = z.object({
  "eventGridAndResourceGraph": EventGridAndResourceGraphInput.describe(
    "The configuration parameters used while creating eventGridAndResourceGraph Scheduled Event setting.",
  ).nullish(),
});

const AllInstancesDownInput = z.object({
  "automaticallyApprove": z.boolean().describe(
    "Specifies if Scheduled Events should be auto-approved when all instances are down. Its default value is true.",
  ).nullish(),
});

const ScheduledEventsPolicyInput = z.object({
  "userInitiatedRedeploy": UserInitiatedRedeployInput.describe(
    "The configuration parameters used while creating userInitiatedRedeploy scheduled event setting creation.",
  ).nullish(),
  "userInitiatedReboot": UserInitiatedRebootInput.describe(
    "The configuration parameters used while creating userInitiatedReboot scheduled event setting creation.",
  ).nullish(),
  "scheduledEventsAdditionalPublishingTargets":
    ScheduledEventsAdditionalPublishingTargetsInput.describe(
      "The configuration parameters used while publishing scheduledEventsAdditionalPublishingTargets.",
    ).nullish(),
  "allInstancesDown": AllInstancesDownInput.describe(
    "The configuration parameters used while creating AllInstancesDown scheduled event setting creation.",
  ).nullish(),
});

const ImageReferenceInput = z.object({
  "id": z.string().describe("The Azure resource ID.").nullish(),
  "publisher": z.string().describe("The image publisher.").nullish(),
  "offer": z.string().describe(
    "Specifies the offer of the platform image or marketplace image used to create the virtual machine.",
  ).nullish(),
  "sku": z.string().describe("The image SKU.").nullish(),
  "version": z.string().describe(
    "Specifies the version of the platform image or marketplace image used to create the virtual machine. The allowed formats are Major.Minor.Build or 'latest'. Major, Minor, and Build are decimal numbers. Specify 'latest' to use the latest version of an image available at deploy time. Even if you use 'latest', the VM image will not automatically update after deploy time even if a new version becomes available. Please do not use field 'version' for gallery image deployment, gallery image should always use 'id' field for deployment, to use 'latest' version of gallery image, just set '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{imageName}' in the 'id' field without version input.",
  ).nullish(),
  "sharedGalleryImageId": z.string().describe(
    "Specified the shared gallery image unique id for vm deployment. This can be fetched from shared gallery image GET call.",
  ).nullish(),
  "communityGalleryImageId": z.string().describe(
    "Specified the community gallery image unique id for vm deployment. This can be fetched from community gallery image GET call.",
  ).nullish(),
});

const SubResourceInput = z.object({
  "id": z.string().describe("The Azure resource ID.").nullish(),
});

const KeyVaultSecretReferenceInput = z.object({
  "secretUrl": z.string().describe("The URL of the secret in Azure Key Vault."),
  "sourceVault": SubResourceInput.describe(
    "The Azure resource ID of the Key Vault that contains the secret.",
  ),
});

const KeyVaultKeyReferenceInput = z.object({
  "keyUrl": z.string().describe(
    "The URL referencing a key encryption key in Key Vault.",
  ),
  "sourceVault": SubResourceInput.describe(
    "The relative URL of the Key Vault containing the key.",
  ),
});

const DiskEncryptionSettingsInput = z.object({
  "diskEncryptionKey": KeyVaultSecretReferenceInput.describe(
    "Specifies the location of the disk encryption key, which is a Key Vault Secret.",
  ).nullish(),
  "keyEncryptionKey": KeyVaultKeyReferenceInput.describe(
    "Specifies the location of the key encryption key in Key Vault.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Specifies whether disk encryption should be enabled on the virtual machine.",
  ).nullish(),
});

const VirtualHardDiskInput = z.object({
  "uri": z.string().describe("Specifies the virtual hard disk's uri.")
    .nullish(),
});

const DiffDiskSettingsInput = z.object({
  "option": z.string().describe(
    "Specifies the ephemeral disk settings for operating system disk. Known values: Local.",
  ).nullish(),
  "placement": z.string().describe(
    "Specifies the ephemeral disk placement for operating system disk. Possible values are: CacheDisk, ResourceDisk, NvmeDisk. The defaulting behavior is: CacheDisk if one is configured for the VM size otherwise ResourceDisk or NvmeDisk is used. Minimum api-version for NvmeDisk: 2024-03-01. Known values: CacheDisk, ResourceDisk, NvmeDisk.",
  ).nullish(),
});

const DiskEncryptionSetParametersInput = z.object({
  "id": z.string().describe("The Azure resource ID.").nullish(),
});

const VMDiskSecurityProfileInput = z.object({
  "securityEncryptionType": z.string().describe(
    "Specifies the EncryptionType of the managed disk. It is set to DiskWithVMGuestState for encryption of the managed disk along with VMGuestState blob, VMGuestStateOnly for encryption of just the VMGuestState blob, and NonPersistedTPM for not persisting firmware state in the VMGuestState blob.. **Note:** It can be set for only Confidential VMs. Known values: VMGuestStateOnly, DiskWithVMGuestState, NonPersistedTPM.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersInput.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk that is used for Customer Managed Key encrypted ConfidentialVM OS Disk and VMGuest blob.",
  ).nullish(),
});

const ManagedDiskParametersInput = z.object({
  "id": z.string().describe("The Azure resource ID.").nullish(),
  "storageAccountType": z.string().describe(
    "Specifies the storage account type for the managed disk. NOTE: UltraSSD_LRS can only be used with data disks, it cannot be used with OS Disk. Known values: Standard_LRS, Premium_LRS, StandardSSD_LRS, UltraSSD_LRS, Premium_ZRS, StandardSSD_ZRS, PremiumV2_LRS.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersInput.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk.",
  ).nullish(),
  "securityProfile": VMDiskSecurityProfileInput.describe(
    "Specifies the security profile for the managed disk.",
  ).nullish(),
});

const OSDiskInput = z.object({
  "osType": z.string().describe(
    "This property allows you to specify the type of the OS that is included in the disk if creating a VM from user-image or a specialized VHD. Possible values are: Windows, Linux. Known values: Windows, Linux.",
  ).nullish(),
  "encryptionSettings": DiskEncryptionSettingsInput.describe(
    "Specifies the encryption settings for the OS Disk. Minimum compute api-version: 2015-06-15.",
  ).nullish(),
  "name": z.string().describe("The disk name.").nullish(),
  "vhd": VirtualHardDiskInput.describe("The virtual hard disk.").nullish(),
  "image": VirtualHardDiskInput.describe(
    "The source user image virtual hard disk. The virtual hard disk will be copied before being attached to the virtual machine. If SourceImage is provided, the destination virtual hard drive must not exist.",
  ).nullish(),
  "caching": z.string().describe(
    "Specifies the caching requirements. Possible values are: None, ReadOnly, ReadWrite. The defaulting behavior is: None for Standard storage. ReadOnly for Premium storage. Known values: None, ReadOnly, ReadWrite.",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
  "diffDiskSettings": DiffDiskSettingsInput.describe(
    "Specifies the ephemeral Disk Settings for the operating system disk used by the virtual machine.",
  ).nullish(),
  "createOption": z.string().describe(
    "Specifies how the virtual machine disk should be created. Possible values are Attach, FromImage. If you are using a platform image, you should also use the imageReference element described above. If you are using a marketplace image, you should also use the plan element previously described. Known values: FromImage, Empty, Attach, Copy, Restore.",
  ),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. The property 'diskSizeGB' is the number of bytes x 1024^3 for the disk and the value cannot be larger than 1023.",
  ).nullish(),
  "managedDisk": ManagedDiskParametersInput.describe(
    "The managed disk parameters.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether OS Disk should be deleted or detached upon VM deletion. Possible values are: Delete, Detach. The default value is set to Detach. For an ephemeral OS Disk, the default value is set to Delete. The user cannot change the delete option for an ephemeral OS Disk. Known values: Delete, Detach.",
  ).nullish(),
});

const ApiEntityReferenceInput = z.object({
  "id": z.string().describe(
    "The ARM resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...",
  ).nullish(),
});

const DataDiskInput = z.object({
  "lun": z.number().int().describe(
    "Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM.",
  ),
  "name": z.string().describe("The disk name.").nullish(),
  "vhd": VirtualHardDiskInput.describe("The virtual hard disk.").nullish(),
  "image": VirtualHardDiskInput.describe(
    "The source user image virtual hard disk. The virtual hard disk will be copied before being attached to the virtual machine. If SourceImage is provided, the destination virtual hard drive must not exist.",
  ).nullish(),
  "caching": z.string().describe(
    "Specifies the caching requirements. Possible values are: None, ReadOnly, ReadWrite. The defaulting behavior is: None for Standard storage. ReadOnly for Premium storage. Known values: None, ReadOnly, ReadWrite.",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
  "createOption": z.string().describe(
    "Specifies how the virtual machine disk should be created. Possible values are Attach, FromImage, Empty, Copy, Restore. Known values: FromImage, Empty, Attach, Copy, Restore.",
  ),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. The property 'diskSizeGB' is the number of bytes x 1024^3 for the disk and the value cannot be larger than 1023.",
  ).nullish(),
  "managedDisk": ManagedDiskParametersInput.describe(
    "The managed disk parameters.",
  ).nullish(),
  "sourceResource": ApiEntityReferenceInput.describe(
    "The source resource identifier. It can be a snapshot, or disk restore point from which to create a disk.",
  ).nullish(),
  "toBeDetached": z.boolean().describe(
    "Specifies whether the data disk is in process of detachment from the VirtualMachine/VirtualMachineScaleset.",
  ).nullish(),
  "detachOption": z.string().describe(
    "Specifies the detach behavior to be used while detaching a disk or which is already in the process of detachment from the virtual machine. Supported values: ForceDetach. This feature is still in preview. To force-detach a data disk update toBeDetached to 'true' along with setting detachOption: 'ForceDetach'. Known values: ForceDetach.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether data disk should be deleted or detached upon VM deletion. Possible values are: Delete, Detach. The default value is set to Detach. Known values: Delete, Detach.",
  ).nullish(),
});

const StorageProfileInput = z.object({
  "imageReference": ImageReferenceInput.describe(
    "Specifies information about the image to use. You can specify information about platform images, marketplace images, or virtual machine images. This element is required when you want to use a platform image, marketplace image, or virtual machine image, but is not used in other creation operations.",
  ).nullish(),
  "osDisk": OSDiskInput.describe(
    "Specifies information about the operating system disk used by the virtual machine. For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "dataDisks": z.array(DataDiskInput).describe(
    "Specifies the parameters that are used to add a data disk to a virtual machine. For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "diskControllerType": z.string().describe(
    "Specifies the disk controller type configured for the VM. **Note:** This property will be set to the default disk controller type if not specified provided virtual machine is being created with 'hyperVGeneration' set to V2 based on the capabilities of the operating system disk and VM size from the the specified minimum api version. You need to deallocate the VM before updating its disk controller type unless you are updating the VM size in the VM configuration which implicitly deallocates and reallocates the VM. Minimum api-version: 2022-08-01. Known values: SCSI, NVMe.",
  ).nullish(),
});

const VmSizePropertiesInput = z.object({
  "vCpusAvailable": z.number().int().describe(
    "Specifies the number of vCPUs available for the VM. When this property is not specified in the request body the default behavior is to set it to the value of vCPUs available for that VM size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list).",
  ).nullish(),
  "vCpusPerCore": z.number().int().describe(
    "Specifies the vCPU to physical core ratio. When this property is not specified in the request body the default behavior is set to the value of vCPUsPerCore for the VM Size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list). **Setting this property to 1 also means that hyper-threading is disabled.**",
  ).nullish(),
});

const HardwareProfileInput = z.object({
  "vmSize": z.string().describe(
    "Specifies the size of the virtual machine. The enum data type is currently deprecated and will be removed by December 23rd 2023. The recommended way to get the list of available sizes is using these APIs: [List all available virtual machine sizes in an availability set](https://docs.microsoft.com/rest/api/compute/availabilitysets/listavailablesizes), [List all available virtual machine sizes in a region]( https://docs.microsoft.com/rest/api/compute/resourceskus/list), [List all available virtual machine sizes for resizing](https://docs.microsoft.com/rest/api/compute/virtualmachines/listavailablesizes). For more information about virtual machine sizes, see [Sizes for virtual machines](https://docs.microsoft.com/azure/virtual-machines/sizes). The available VM sizes depend on region and availability set.",
  ).nullish(),
  "vmSizeProperties": VmSizePropertiesInput.describe(
    "Specifies the properties for customizing the size of the virtual machine. Minimum api-version: 2021-07-01. This feature is still in preview mode and is not supported for VirtualMachineScaleSet. Please follow the instructions in [VM Customization](https://aka.ms/vmcustomization) for more details.",
  ).nullish(),
});

const AdditionalCapabilitiesInput = z.object({
  "ultraSSDEnabled": z.boolean().describe(
    "The flag that enables or disables a capability to have one or more managed data disks with UltraSSD_LRS storage account type on the VM or VMSS. Managed disks with storage account type UltraSSD_LRS can be added to a virtual machine or virtual machine scale set only if this property is enabled.",
  ).nullish(),
  "hibernationEnabled": z.boolean().describe(
    "The flag that enables or disables hibernation capability on the VM.",
  ).nullish(),
});

const AdditionalUnattendContentInput = z.object({
  "passName": z.literal("OobeSystem").describe(
    "The pass name. Currently, the only allowable value is OobeSystem.",
  ).nullish(),
  "componentName": z.literal("Microsoft-Windows-Shell-Setup").describe(
    "The component name. Currently, the only allowable value is Microsoft-Windows-Shell-Setup.",
  ).nullish(),
  "settingName": z.string().describe(
    "Specifies the name of the setting to which the content applies. Possible values are: FirstLogonCommands and AutoLogon. Known values: AutoLogon, FirstLogonCommands.",
  ).nullish(),
  "content": z.string().describe(
    "Specifies the XML formatted content that is added to the unattend.xml file for the specified path and component. The XML must be less than 4KB and must include the root element for the setting or feature that is being inserted.",
  ).nullish(),
});

const WindowsVMGuestPatchAutomaticByPlatformSettingsInput = z.object({
  "rebootSetting": z.string().describe(
    "Specifies the reboot setting for all AutomaticByPlatform patch installation operations. Known values: Unknown, IfRequired, Never, Always.",
  ).nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().describe(
    "Enables customer to schedule patching without accidental upgrades",
  ).nullish(),
});

const PatchSettingsInput = z.object({
  "patchMode": z.string().describe(
    "Specifies the mode of VM Guest Patching to IaaS virtual machine or virtual machines associated to virtual machine scale set with OrchestrationMode as Flexible.<br /><br /> Possible values are:<br /><br /> **Manual** - You  control the application of patches to a virtual machine. You do this by applying patches manually inside the VM. In this mode, automatic updates are disabled; the property WindowsConfiguration.enableAutomaticUpdates must be false<br /><br /> **AutomaticByOS** - The virtual machine will automatically be updated by the OS. The property WindowsConfiguration.enableAutomaticUpdates must be true. <br /><br /> **AutomaticByPlatform** - the virtual machine will automatically updated by the platform. The properties provisionVMAgent and WindowsConfiguration.enableAutomaticUpdates must be true Known values: Manual, AutomaticByOS, AutomaticByPlatform.",
  ).nullish(),
  "enableHotpatching": z.boolean().describe(
    "Enables customers to patch their Azure VMs without requiring a reboot. For enableHotpatching, the 'provisionVMAgent' must be set to true and 'patchMode' must be set to 'AutomaticByPlatform'.",
  ).nullish(),
  "assessmentMode": z.string().describe(
    "Specifies the mode of VM Guest patch assessment for the IaaS virtual machine.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - You control the timing of patch assessments on a virtual machine.<br /><br /> **AutomaticByPlatform** - The platform will trigger periodic patch assessments. The property provisionVMAgent must be true. Known values: ImageDefault, AutomaticByPlatform.",
  ).nullish(),
  "automaticByPlatformSettings":
    WindowsVMGuestPatchAutomaticByPlatformSettingsInput.describe(
      "Specifies additional settings for patch mode AutomaticByPlatform in VM Guest Patching on Windows.",
    ).nullish(),
});

const WinRMListenerInput = z.object({
  "protocol": z.string().describe(
    "Specifies the protocol of WinRM listener. Possible values are: **http,** **https.** Known values: Http, Https.",
  ).nullish(),
  "certificateUrl": z.string().describe(
    'This is the URL of a certificate that has been uploaded to Key Vault as a secret. For adding a secret to the Key Vault, see [Add a key or secret to the key vault](https://docs.microsoft.com/azure/key-vault/key-vault-get-started/#add). In this case, your certificate needs to be the Base64 encoding of the following JSON Object which is encoded in UTF-8: <br><br> {<br>  "data":"<Base64-encoded-certificate>",<br>  "dataType":"pfx",<br>  "password":"<pfx-file-password>"<br>} <br> To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).',
  ).nullish(),
});

const WinRMConfigurationInput = z.object({
  "listeners": z.array(WinRMListenerInput).describe(
    "The list of Windows Remote Management listeners",
  ).nullish(),
});

const WindowsConfigurationInput = z.object({
  "provisionVMAgent": z.boolean().describe(
    "Indicates whether virtual machine agent should be provisioned on the virtual machine. When this property is not specified in the request body, it is set to true by default. This will ensure that VM Agent is installed on the VM so that extensions can be added to the VM later.",
  ).nullish(),
  "enableAutomaticUpdates": z.boolean().describe(
    "Indicates whether Automatic Updates is enabled for the Windows virtual machine. Default value is true. For virtual machine scale sets, this property can be updated and updates will take effect on OS reprovisioning.",
  ).nullish(),
  "timeZone": z.string().describe(
    'Specifies the time zone of the virtual machine. e.g. "Pacific Standard Time". Possible values can be [TimeZoneInfo.Id](https://docs.microsoft.com/dotnet/api/system.timezoneinfo.id?#System_TimeZoneInfo_Id) value from time zones returned by [TimeZoneInfo.GetSystemTimeZones](https://docs.microsoft.com/dotnet/api/system.timezoneinfo.getsystemtimezones).',
  ).nullish(),
  "additionalUnattendContent": z.array(AdditionalUnattendContentInput).describe(
    "Specifies additional base-64 encoded XML formatted information that can be included in the Unattend.xml file, which is used by Windows Setup.",
  ).nullish(),
  "patchSettings": PatchSettingsInput.describe(
    "[Preview Feature] Specifies settings related to VM Guest Patching on Windows.",
  ).nullish(),
  "winRM": WinRMConfigurationInput.describe(
    "Specifies the Windows Remote Management listeners. This enables remote Windows PowerShell.",
  ).nullish(),
});

const SshPublicKeyInput = z.object({
  "path": z.string().describe(
    "Specifies the full path on the created VM where ssh public key is stored. If the file already exists, the specified key is appended to the file. Example: /home/user/.ssh/authorized_keys",
  ).nullish(),
  "keyData": z.string().describe(
    "SSH public key certificate used to authenticate with the VM through ssh. The key needs to be at least 2048-bit and in ssh-rsa format. For creating ssh keys, see [Create SSH keys on Linux and Mac for Linux VMs in Azure]https://docs.microsoft.com/azure/virtual-machines/linux/create-ssh-keys-detailed).",
  ).nullish(),
});

const SshConfigurationInput = z.object({
  "publicKeys": z.array(SshPublicKeyInput).describe(
    "The list of SSH public keys used to authenticate with linux based VMs.",
  ).nullish(),
});

const LinuxVMGuestPatchAutomaticByPlatformSettingsInput = z.object({
  "rebootSetting": z.string().describe(
    "Specifies the reboot setting for all AutomaticByPlatform patch installation operations. Known values: Unknown, IfRequired, Never, Always.",
  ).nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().describe(
    "Enables customer to schedule patching without accidental upgrades",
  ).nullish(),
});

const LinuxPatchSettingsInput = z.object({
  "patchMode": z.string().describe(
    "Specifies the mode of VM Guest Patching to IaaS virtual machine or virtual machines associated to virtual machine scale set with OrchestrationMode as Flexible.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - The virtual machine's default patching configuration is used. <br /><br /> **AutomaticByPlatform** - The virtual machine will be automatically updated by the platform. The property provisionVMAgent must be true Known values: ImageDefault, AutomaticByPlatform.",
  ).nullish(),
  "assessmentMode": z.string().describe(
    "Specifies the mode of VM Guest Patch Assessment for the IaaS virtual machine.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - You control the timing of patch assessments on a virtual machine. <br /><br /> **AutomaticByPlatform** - The platform will trigger periodic patch assessments. The property provisionVMAgent must be true. Known values: ImageDefault, AutomaticByPlatform.",
  ).nullish(),
  "automaticByPlatformSettings":
    LinuxVMGuestPatchAutomaticByPlatformSettingsInput.describe(
      "Specifies additional settings for patch mode AutomaticByPlatform in VM Guest Patching on Linux.",
    ).nullish(),
});

const LinuxConfigurationInput = z.object({
  "disablePasswordAuthentication": z.boolean().describe(
    "Specifies whether password authentication should be disabled.",
  ).nullish(),
  "ssh": SshConfigurationInput.describe(
    "Specifies the ssh key configuration for a Linux OS.",
  ).nullish(),
  "provisionVMAgent": z.boolean().describe(
    "Indicates whether virtual machine agent should be provisioned on the virtual machine. When this property is not specified in the request body, default behavior is to set it to true. This will ensure that VM Agent is installed on the VM so that extensions can be added to the VM later.",
  ).nullish(),
  "patchSettings": LinuxPatchSettingsInput.describe(
    "[Preview Feature] Specifies settings related to VM Guest Patching on Linux.",
  ).nullish(),
  "enableVMAgentPlatformUpdates": z.boolean().describe(
    "Indicates whether VMAgent Platform Updates is enabled for the Linux virtual machine. Default value is false.",
  ).nullish(),
});

const VaultCertificateInput = z.object({
  "certificateUrl": z.string().describe(
    "This is the URL of a certificate that has been uploaded to Key Vault as a secret. For adding a secret to the Key Vault, see [Add a key or secret to the key vault](https://docs.microsoft.com/azure/key-vault/key-vault-get-started/#add). In this case, your certificate needs to be It is the Base64 encoding of the following JSON Object which is encoded in UTF-8: <br><br> {<br>  'data':'<Base64-encoded-certificate>',<br>  'dataType':'pfx',<br>  'password':'<pfx-file-password>'<br>} <br> To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).",
  ).nullish(),
  "certificateStore": z.string().describe(
    "For Windows VMs, specifies the certificate store on the Virtual Machine to which the certificate should be added. The specified certificate store is implicitly in the LocalMachine account. For Linux VMs, the certificate file is placed under the /var/lib/waagent directory, with the file name <UppercaseThumbprint>.crt for the X509 certificate file and <UppercaseThumbprint>.prv for private key. Both of these files are .pem formatted.",
  ).nullish(),
});

const VaultSecretGroupInput = z.object({
  "sourceVault": SubResourceInput.describe(
    "The relative URL of the Key Vault containing all of the certificates in VaultCertificates.",
  ).nullish(),
  "vaultCertificates": z.array(VaultCertificateInput).describe(
    "The list of key vault references in SourceVault which contain certificates.",
  ).nullish(),
});

const OSProfileInput = z.object({
  "computerName": z.string().describe(
    "Specifies the host OS name of the virtual machine. This name cannot be updated after the VM is created. **Max-length (Windows):** 15 characters. **Max-length (Linux):** 64 characters. For naming conventions and restrictions see [Azure infrastructure services implementation guidelines](https://docs.microsoft.com/azure/azure-resource-manager/management/resource-name-rules).",
  ).nullish(),
  "adminUsername": z.string().describe(
    'Specifies the name of the administrator account. <br><br> This property cannot be updated after the VM is created. <br><br> **Windows-only restriction:** Cannot end in "." <br><br> **Disallowed values:** "administrator", "admin", "user", "user1", "test", "user2", "test1", "user3", "admin1", "1", "123", "a", "actuser", "adm", "admin2", "aspnet", "backup", "console", "david", "guest", "john", "owner", "root", "server", "sql", "support", "support_388945a0", "sys", "test2", "test3", "user4", "user5". <br><br> **Minimum-length (Linux):** 1  character <br><br> **Max-length (Linux):** 64 characters <br><br> **Max-length (Windows):** 20 characters.',
  ).nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    'Specifies the password of the administrator account. <br><br> **Minimum-length (Windows):** 8 characters <br><br> **Minimum-length (Linux):** 6 characters <br><br> **Max-length (Windows):** 123 characters <br><br> **Max-length (Linux):** 72 characters <br><br> **Complexity requirements:** 3 out of 4 conditions below need to be fulfilled <br> Has lower characters <br>Has upper characters <br> Has a digit <br> Has a special character (Regex match [\\W_]) <br><br> **Disallowed values:** "abc@123", "P@$$w0rd", "P@ssw0rd", "P@ssword123", "Pa$$word", "pass@word1", "Password!", "Password1", "Password22", "iloveyou!" <br><br> For resetting the password, see [How to reset the Remote Desktop service or its login password in a Windows VM](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/reset-rdp) <br><br> For resetting root password, see [Manage users, SSH, and check or repair disks on Azure Linux VMs using the VMAccess Extension](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/troubleshoot-ssh-connection) Set at create; cannot change.',
  ).nullish(),
  "customData": z.string().describe(
    "Specifies a base-64 encoded string of custom data. The base-64 encoded string is decoded to a binary array that is saved as a file on the Virtual Machine. The maximum length of the binary array is 65535 bytes. **Note: Do not pass any secrets or passwords in customData property.** This property cannot be updated after the VM is created. The property 'customData' is passed to the VM to be saved as a file, for more information see [Custom Data on Azure VMs](https://azure.microsoft.com/blog/custom-data-and-cloud-init-on-windows-azure/). For using cloud-init for your Linux VM, see [Using cloud-init to customize a Linux VM during creation](https://docs.microsoft.com/azure/virtual-machines/linux/using-cloud-init).",
  ).nullish(),
  "windowsConfiguration": WindowsConfigurationInput.describe(
    "Specifies Windows operating system settings on the virtual machine.",
  ).nullish(),
  "linuxConfiguration": LinuxConfigurationInput.describe(
    "Specifies the Linux operating system settings on the virtual machine. For a list of supported Linux distributions, see [Linux on Azure-Endorsed Distributions](https://docs.microsoft.com/azure/virtual-machines/linux/endorsed-distros).",
  ).nullish(),
  "secrets": z.array(VaultSecretGroupInput).describe(
    "Specifies set of certificates that should be installed onto the virtual machine. To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).",
  ).nullish(),
  "allowExtensionOperations": z.boolean().describe(
    "Specifies whether extension operations should be allowed on the virtual machine. This may only be set to False when no extensions are present on the virtual machine.",
  ).nullish(),
  "requireGuestProvisionSignal": z.boolean().describe(
    "Optional property which must either be set to True or omitted.",
  ).nullish(),
});

const NetworkInterfaceReferencePropertiesInput = z.object({
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the network interface when the VM is deleted Known values: Delete, Detach.",
  ).nullish(),
});

const NetworkInterfaceReferenceInput = z.object({
  "id": z.string().describe("The Azure resource ID.").nullish(),
  "properties": NetworkInterfaceReferencePropertiesInput.describe(
    "Describes a network interface reference properties.",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceDnsSettingsConfigurationInput = z.object({
  "dnsServers": z.array(z.string()).describe("List of DNS servers IP addresses")
    .nullish(),
});

const VirtualMachinePublicIPAddressDnsSettingsConfigurationInput = z.object({
  "domainNameLabel": z.string().describe(
    "The Domain name label prefix of the PublicIPAddress resources that will be created. The generated name label is the concatenation of the domain name label and vm network profile unique ID.",
  ),
  "domainNameLabelScope": z.string().describe(
    "The Domain name label scope of the PublicIPAddress resources that will be created. The generated name label is the concatenation of the hashed domain name label with policy according to the domain name label scope and vm network profile unique ID. Known values: TenantReuse, SubscriptionReuse, ResourceGroupReuse, NoReuse.",
  ).nullish(),
});

const VirtualMachineIpTagInput = z.object({
  "ipTagType": z.string().describe("IP tag type. Example: FirstPartyUsage.")
    .nullish(),
  "tag": z.string().describe(
    "IP tag associated with the public IP. Example: SQL, Storage etc.",
  ).nullish(),
});

const VirtualMachinePublicIPAddressConfigurationPropertiesInput = z.object({
  "idleTimeoutInMinutes": z.number().int().describe(
    "The idle timeout of the public IP address.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the public IP address when the VM is deleted Known values: Delete, Detach.",
  ).nullish(),
  "dnsSettings": VirtualMachinePublicIPAddressDnsSettingsConfigurationInput
    .describe("The dns settings to be applied on the publicIP addresses .")
    .nullish(),
  "ipTags": z.array(VirtualMachineIpTagInput).describe(
    "The list of IP tags associated with the public IP address.",
  ).nullish(),
  "publicIPPrefix": SubResourceInput.describe(
    "The PublicIPPrefix from which to allocate publicIP addresses.",
  ).nullish(),
  "publicIPAddressVersion": z.string().describe(
    "Available from Api-Version 2019-07-01 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4. Possible values are: 'IPv4' and 'IPv6'. Known values: IPv4, IPv6.",
  ).nullish(),
  "publicIPAllocationMethod": z.string().describe(
    "Specify the public IP allocation type Known values: Dynamic, Static.",
  ).nullish(),
});

const PublicIPAddressSkuInput = z.object({
  "name": z.string().describe(
    "Specify public IP sku name Known values: Basic, Standard.",
  ).nullish(),
  "tier": z.string().describe(
    "Specify public IP sku tier Known values: Regional, Global.",
  ).nullish(),
});

const VirtualMachinePublicIPAddressConfigurationInput = z.object({
  "name": z.string().describe("The publicIP address configuration name."),
  "properties": VirtualMachinePublicIPAddressConfigurationPropertiesInput
    .describe(
      "Describes a virtual machines IP Configuration's PublicIPAddress configuration",
    ).nullish(),
  "sku": PublicIPAddressSkuInput.describe(
    "Describes the public IP Sku. It can only be set with OrchestrationMode as Flexible.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Resource tags applied to the publicIP address created by this PublicIPAddressConfiguration",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceIPConfigurationPropertiesInput = z.object({
  "subnet": SubResourceInput.describe("Specifies the identifier of the subnet.")
    .nullish(),
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
  ).nullish(),
  "publicIPAddressConfiguration":
    VirtualMachinePublicIPAddressConfigurationInput.describe(
      "The publicIPAddressConfiguration.",
    ).nullish(),
  "privateIPAddressVersion": z.string().describe(
    "Available from Api-Version 2017-03-30 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4.  Possible values are: 'IPv4' and 'IPv6'. Known values: IPv4, IPv6.",
  ).nullish(),
  "applicationSecurityGroups": z.array(SubResourceInput).describe(
    "Specifies an array of references to application security group.",
  ).nullish(),
  "applicationGatewayBackendAddressPools": z.array(SubResourceInput).describe(
    "Specifies an array of references to backend address pools of application gateways. A virtual machine can reference backend address pools of multiple application gateways. Multiple virtual machines cannot use the same application gateway.",
  ).nullish(),
  "loadBalancerBackendAddressPools": z.array(SubResourceInput).describe(
    "Specifies an array of references to backend address pools of load balancers. A virtual machine can reference backend address pools of one public and one internal load balancer. [Multiple virtual machines cannot use the same basic sku load balancer].",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceIPConfigurationInput = z.object({
  "name": z.string().describe("The IP configuration name."),
  "properties": VirtualMachineNetworkInterfaceIPConfigurationPropertiesInput
    .describe(
      "Describes a virtual machine network interface IP configuration properties.",
    ).nullish(),
});

const VirtualMachineNetworkInterfaceConfigurationPropertiesInput = z.object({
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the network interface when the VM is deleted Known values: Delete, Detach.",
  ).nullish(),
  "enableAcceleratedNetworking": z.boolean().describe(
    "Specifies whether the network interface is accelerated networking-enabled.",
  ).nullish(),
  "disableTcpStateTracking": z.boolean().describe(
    "Specifies whether the network interface is disabled for tcp state tracking.",
  ).nullish(),
  "enableFpga": z.boolean().describe(
    "Specifies whether the network interface is FPGA networking-enabled.",
  ).nullish(),
  "enableIPForwarding": z.boolean().describe(
    "Whether IP forwarding enabled on this NIC.",
  ).nullish(),
  "networkSecurityGroup": SubResourceInput.describe(
    "The network security group.",
  ).nullish(),
  "dnsSettings": VirtualMachineNetworkInterfaceDnsSettingsConfigurationInput
    .describe("The dns settings to be applied on the network interfaces.")
    .nullish(),
  "ipConfigurations": z.array(
    VirtualMachineNetworkInterfaceIPConfigurationInput,
  ).describe("Specifies the IP configurations of the network interface."),
  "dscpConfiguration": SubResourceInput.describe(
    "The DSCP configuration for the network interface.",
  ).nullish(),
  "auxiliaryMode": z.string().describe(
    "Specifies whether the Auxiliary mode is enabled for the Network Interface resource. Known values: None, AcceleratedConnections, Floating.",
  ).nullish(),
  "auxiliarySku": z.string().describe(
    "Specifies whether the Auxiliary sku is enabled for the Network Interface resource. Known values: None, A1, A2, A4, A8.",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceConfigurationInput = z.object({
  "name": z.string().describe("The network interface configuration name."),
  "properties": VirtualMachineNetworkInterfaceConfigurationPropertiesInput
    .describe("Describes a virtual machine network profile's IP configuration.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Resource tags applied to the networkInterface address created by this NetworkInterfaceConfiguration",
  ).nullish(),
});

const NetworkProfileInput = z.object({
  "networkInterfaces": z.array(NetworkInterfaceReferenceInput).describe(
    "Specifies the list of resource Ids for the network interfaces associated with the virtual machine.",
  ).nullish(),
  "networkApiVersion": z.string().describe(
    "specifies the Microsoft.Network API version used when creating networking resources in the Network Interface Configurations Known values: 2020-11-01, 2022-11-01.",
  ).nullish(),
  "networkInterfaceConfigurations": z.array(
    VirtualMachineNetworkInterfaceConfigurationInput,
  ).describe(
    "Specifies the networking configurations that will be used to create the virtual machine networking resources.",
  ).nullish(),
});

const UefiSettingsInput = z.object({
  "secureBootEnabled": z.boolean().describe(
    "Specifies whether secure boot should be enabled on the virtual machine. Minimum compute api-version: 2020-12-01.",
  ).nullish(),
  "vTpmEnabled": z.boolean().describe(
    "Specifies whether vTPM should be enabled on the virtual machine. Minimum compute api-version: 2020-12-01.",
  ).nullish(),
});

const EncryptionIdentityInput = z.object({
  "userAssignedIdentityResourceId": z.string().describe(
    "Specifies ARM Resource ID of one of the user identities associated with the VM.",
  ).nullish(),
});

const HostEndpointSettingsInput = z.object({
  "mode": z.string().describe(
    "Specifies the execution mode. In Audit mode, the system acts as if it is enforcing the access control policy, including emitting access denial entries in the logs but it does not actually deny any requests to host endpoints. In Enforce mode, the system will enforce the access control and it is the recommended mode of operation. Known values: Audit, Enforce, Disabled.",
  ).nullish(),
  "inVMAccessControlProfileReferenceId": z.string().describe(
    "Specifies the InVMAccessControlProfileVersion resource id in the format of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/inVMAccessControlProfiles/{profile}/versions/{version}",
  ).nullish(),
});

const ProxyAgentSettingsInput = z.object({
  "enabled": z.boolean().describe(
    "Specifies whether ProxyAgent feature should be enabled on the virtual machine or virtual machine scale set.",
  ).nullish(),
  "mode": z.string().describe(
    "Specifies the mode that ProxyAgent will execute on. Warning: this property has been deprecated, please specify 'mode' under particular hostendpoint setting. Known values: Audit, Enforce.",
  ).nullish(),
  "keyIncarnationId": z.number().int().describe(
    "Increase the value of this property allows users to reset the key used for securing communication channel between guest and host.",
  ).nullish(),
  "wireServer": HostEndpointSettingsInput.describe(
    "Specifies the Wire Server endpoint settings while creating the virtual machine or virtual machine scale set. Minimum api-version: 2024-03-01.",
  ).nullish(),
  "imds": HostEndpointSettingsInput.describe(
    "Specifies the IMDS endpoint settings while creating the virtual machine or virtual machine scale set. Minimum api-version: 2024-03-01.",
  ).nullish(),
  "addProxyAgentExtension": z.boolean().describe(
    "Specify whether to implicitly install the ProxyAgent Extension. This option is currently applicable only for Linux Os.",
  ).nullish(),
});

const SecurityProfileInput = z.object({
  "uefiSettings": UefiSettingsInput.describe(
    "Specifies the security settings like secure boot and vTPM used while creating the virtual machine. Minimum compute api-version: 2020-12-01.",
  ).nullish(),
  "encryptionAtHost": z.boolean().describe(
    "This property can be used by user in the request to enable or disable the Host Encryption for the virtual machine or virtual machine scale set. This will enable the encryption for all the disks including Resource/Temp disk at host itself. The default behavior is: The Encryption at host will be disabled unless this property is set to true for the resource.",
  ).nullish(),
  "securityType": z.string().describe(
    "Specifies the SecurityType of the virtual machine. It has to be set to any specified value to enable UefiSettings. The default behavior is: UefiSettings will not be enabled unless this property is set. Known values: TrustedLaunch, ConfidentialVM.",
  ).nullish(),
  "encryptionIdentity": EncryptionIdentityInput.describe(
    "Specifies the Managed Identity used by ADE to get access token for keyvault operations.",
  ).nullish(),
  "proxyAgentSettings": ProxyAgentSettingsInput.describe(
    "Specifies ProxyAgent settings while creating the virtual machine. Minimum compute api-version: 2023-09-01.",
  ).nullish(),
});

const BootDiagnosticsInput = z.object({
  "enabled": z.boolean().describe(
    "Whether boot diagnostics should be enabled on the Virtual Machine.",
  ).nullish(),
  "storageUri": z.string().describe(
    "Uri of the storage account to use for placing the console output and screenshot. If storageUri is not specified while enabling boot diagnostics, managed storage will be used.",
  ).nullish(),
});

const DiagnosticsProfileInput = z.object({
  "bootDiagnostics": BootDiagnosticsInput.describe(
    "Boot Diagnostics is a debugging feature which allows you to view Console Output and Screenshot to diagnose VM status. **NOTE**: If storageUri is being specified then ensure that the storage account is in the same region and subscription as the VM. You can easily view the output of your console log. Azure also enables you to see a screenshot of the VM from the hypervisor.",
  ).nullish(),
});

const TerminateNotificationProfileInput = z.object({
  "notBeforeTimeout": z.string().describe(
    "Configurable length of time a Virtual Machine being deleted will have to potentially approve the Terminate Scheduled Event before the event is auto approved (timed out). The configuration must be specified in ISO 8601 format, the default value is 5 minutes (PT5M)",
  ).nullish(),
  "enable": z.boolean().describe(
    "Specifies whether the Terminate Scheduled event is enabled or disabled.",
  ).nullish(),
});

const OSImageNotificationProfileInput = z.object({
  "notBeforeTimeout": z.string().describe(
    "Length of time a Virtual Machine being reimaged or having its OS upgraded will have to potentially approve the OS Image Scheduled Event before the event is auto approved (timed out). The configuration is specified in ISO 8601 format, and the value must be 15 minutes (PT15M)",
  ).nullish(),
  "enable": z.boolean().describe(
    "Specifies whether the OS Image Scheduled event is enabled or disabled.",
  ).nullish(),
});

const ScheduledEventsProfileInput = z.object({
  "terminateNotificationProfile": TerminateNotificationProfileInput.describe(
    "Specifies Terminate Scheduled Event related configurations.",
  ).nullish(),
  "osImageNotificationProfile": OSImageNotificationProfileInput.describe(
    "Specifies OS Image Scheduled Event related configurations.",
  ).nullish(),
});

const CapacityReservationProfileInput = z.object({
  "capacityReservationGroup": SubResourceInput.describe(
    "Specifies the capacity reservation group resource id that should be used for allocating the virtual machine provided enough capacity has been reserved. Please refer to https://aka.ms/CapacityReservation for more details.",
  ).nullish(),
});

const VMGalleryApplicationInput = z.object({
  "tags": z.string().describe(
    "Optional, Specifies a passthrough value for more generic context.",
  ).nullish(),
  "order": z.number().int().describe(
    "Optional, Specifies the order in which the packages have to be installed",
  ).nullish(),
  "packageReferenceId": z.string().describe(
    "Specifies the GalleryApplicationVersion resource id on the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{application}/versions/{version}",
  ),
  "configurationReference": z.string().describe(
    "Optional, Specifies the uri to an azure blob that will replace the default configuration for the package if provided",
  ).nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().describe(
    "Optional, If true, any failure for any operation in the VmApplication will fail the deployment",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "If set to true, when a new Gallery Application version is available in PIR/SIG, it will be automatically updated for the VM/VMSS",
  ).nullish(),
});

const ApplicationProfileInput = z.object({
  "galleryApplications": z.array(VMGalleryApplicationInput).describe(
    "Specifies the gallery applications that should be made available to the VM",
  ).nullish(),
});

const BulkActionVmExtensionPropertiesInput = z.object({
  "forceUpdateTag": z.string().describe(
    "How the extension handler should be forced to update even if the extension configuration has not changed.",
  ).nullish(),
  "publisher": z.string().describe(
    "The name of the extension handler publisher.",
  ).nullish(),
  "type": z.string().describe(
    "Specifies the type of the extension; an example is 'CustomScriptExtension'.",
  ).nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the version of the script handler.",
  ).nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Indicates whether the extension should be automatically upgraded by the platform if there is a newer version of the extension available.",
  ).nullish(),
  "settings": z.record(z.string(), z.unknown().nullable()).describe(
    "JSON formatted public settings for the extension.",
  ).nullish(),
  "protectedSettings": z.record(z.string(), z.unknown().nullable()).meta({
    sensitive: true,
  }).describe(
    "The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all. Set at create; cannot change.",
  ).nullish(),
  "suppressFailures": z.boolean().describe(
    "Indicates whether failures stemming from the extension will be suppressed (Operational failures such as not connecting to the VM will not be suppressed regardless of this value). The default is false.",
  ).nullish(),
  "protectedSettingsFromKeyVault": KeyVaultSecretReferenceInput.meta({
    sensitive: true,
  }).describe(
    "The extensions protected settings that are passed by reference, and consumed from key vault Set at create; cannot change.",
  ).nullish(),
  "provisionAfterExtensions": z.array(z.string()).describe(
    "Collection of extension names after which this extension needs to be provisioned.",
  ).nullish(),
});

const BulkactionVMExtensionInput = z.object({
  "name": z.string().describe("The name of the virtual machine extension."),
  "properties": BulkActionVmExtensionPropertiesInput.describe(
    "Properties of the virtual machine extension.",
  ),
});

const BillingProfileInput = z.object({
  "maxPrice": z.number().describe(
    "Specifies the maximum price, in US Dollars, you are willing to pay per hour for each Azure Spot virtual machine. This price is compared with the current Azure Spot price for the virtual machine size at create time, and the operation only succeeds if maxPrice is greater than the current Azure Spot price. It is also used to evict a virtual machine if the current Azure Spot price rises above it after creation. Possible values are any decimal value greater than zero, or -1 to indicate the default price is up-to on-demand and the virtual machine should not be evicted for price reasons. The default is -1 when not provided.",
  ).nullish(),
});

const BulkactionVMPropertiesInput = z.object({
  "scheduledEventsPolicy": ScheduledEventsPolicyInput.describe(
    "Specifies Redeploy, Reboot and ScheduledEventsAdditionalPublishingTargets Scheduled Event related configurations for the virtual machine.",
  ).nullish(),
  "storageProfile": StorageProfileInput.describe(
    "Specifies the storage settings for the virtual machine disks.",
  ).nullish(),
  "hardwareProfile": HardwareProfileInput.describe(
    "Specifies the hardware profile for the virtual machine.",
  ).nullish(),
  "additionalCapabilities": AdditionalCapabilitiesInput.describe(
    "Specifies additional capabilities enabled or disabled on the virtual machine.",
  ).nullish(),
  "osProfile": OSProfileInput.describe(
    "Specifies the operating system settings used while creating the virtual machine. Some of the settings cannot be changed once VM is provisioned.",
  ).nullish(),
  "networkProfile": NetworkProfileInput.describe(
    "Specifies the network interfaces of the virtual machine.",
  ).nullish(),
  "securityProfile": SecurityProfileInput.describe(
    "Specifies the Security related profile settings for the virtual machine.",
  ).nullish(),
  "diagnosticsProfile": DiagnosticsProfileInput.describe(
    "Specifies the boot diagnostic settings state. Minimum compute api-version: 2015-06-15.",
  ).nullish(),
  "licenseType": z.string().describe(
    "Specifies that the image or disk that is being used was licensed on-premises. <br><br> Possible values for Windows Server operating system are: <br><br> Windows_Client <br><br> Windows_Server <br><br> Possible values for Linux Server operating system are: <br><br> RHEL_BYOS (for RHEL) <br><br> SLES_BYOS (for SUSE) <br><br> For more information, see [Azure Hybrid Use Benefit for Windows Server](https://docs.microsoft.com/azure/virtual-machines/windows/hybrid-use-benefit-licensing) <br><br> [Azure Hybrid Use Benefit for Linux Server](https://docs.microsoft.com/azure/virtual-machines/linux/azure-hybrid-benefit-linux) <br><br> Minimum api-version: 2015-06-15",
  ).nullish(),
  "extensionsTimeBudget": z.string().describe(
    "Specifies the time alloted for all extensions to start. The time duration should be between 15 minutes and 120 minutes (inclusive) and should be specified in ISO 8601 format. The default value is 90 minutes (PT1H30M). Minimum compute api-version: 2020-06-01.",
  ).nullish(),
  "scheduledEventsProfile": ScheduledEventsProfileInput.describe(
    "Specifies Scheduled Event related configurations.",
  ).nullish(),
  "userData": z.string().describe(
    "UserData for the VM, which must be base-64 encoded. Customer should not pass any secrets in here. Minimum compute api-version: 2021-03-01.",
  ).nullish(),
  "capacityReservation": CapacityReservationProfileInput.describe(
    "Specifies information about the capacity reservation that is used to allocate virtual machine. Minimum compute api-version: 2021-04-01.",
  ).nullish(),
  "applicationProfile": ApplicationProfileInput.describe(
    "Specifies the gallery applications that should be made available to the VM.",
  ).nullish(),
  "vmExtensions": z.array(BulkactionVMExtensionInput).describe(
    "Virtual Machine Extensions Array to be applied to the Virtual Machines.",
  ).nullish(),
  "priority": z.string().describe(
    "Specifies the priority for the virtual machines. Mirrors the priority property on Microsoft.Compute/virtualMachines. Known values: Regular, Spot.",
  ).nullish(),
  "billingProfile": BillingProfileInput.describe(
    "Specifies the billing related details of the Azure Spot virtual machines. Mirrors the billingProfile property on Microsoft.Compute/virtualMachines. Only applies when priority is Spot.",
  ).nullish(),
  "evictionPolicy": z.string().describe(
    "Specifies the eviction policy for the Azure Spot virtual machines. Both Deallocate and Delete are supported. Mirrors the evictionPolicy property on Microsoft.Compute/virtualMachines. Only applies when priority is Spot. Known values: Delete, Deallocate.",
  ).nullish(),
});

const UserAssignedIdentitiesValueInput = z.object({});

const VirtualMachineIdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe(
    "The type of identity used for the virtual machine. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueInput.nullable(),
  ).describe(
    "The list of user identities associated with the Virtual Machine. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const PlanInput = z.object({
  "name": z.string().describe(
    "A user defined name of the 3rd Party Artifact that is being procured.",
  ),
  "publisher": z.string().describe(
    "The publisher of the 3rd Party Artifact that is being bought. E.g. NewRelic",
  ),
  "product": z.string().describe(
    "The 3rd Party artifact that is being procured. E.g. NewRelic. Product maps to the OfferID specified for the artifact at the time of Data Market onboarding.",
  ),
  "promotionCode": z.string().describe(
    "A publisher provided promotion code as provisioned in Data Market for the said product/artifact.",
  ).nullish(),
  "version": z.string().describe("The version of the desired product/artifact.")
    .nullish(),
});

const BulkCreateCustomOverrideBaseInput = z.object({
  "virtualMachineProfile": BulkactionVMPropertiesInput.describe(
    "VM profile, the same shape as operation-level ComputeProfile.virtualMachineProfile. Overrides the operation-level VM profile.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags overriding the operation-level tags.",
  ).nullish(),
  "identity": VirtualMachineIdentityInput.describe(
    "Identity overriding the operation-level identity.",
  ).nullish(),
  "plan": PlanInput.describe("Plan overriding the operation-level plan.")
    .nullish(),
  "extensions": z.array(BulkactionVMExtensionInput).describe(
    "Extensions. When non-empty they replace the operation-level extensions; when omitted the operation-level extensions are inherited.",
  ).nullish(),
});

const BulkCreateCustomVmSizeProfileInput = z.object({
  "name": z.string().describe(
    "The virtual machine SKU, for example `Standard_D2ads_v5`.",
  ),
  "rank": z.number().int().describe(
    "The customer-defined priority rank for this virtual machine size.",
  ),
  "override": BulkCreateCustomOverrideBaseInput.describe(
    "Optional per-VM-size profile override applied to every VM the service assigns to this size. A size maps to many VMs, so virtualMachineName is not part of this shape. virtualMachineProfile is layered beneath any per-VM override; tags, identity, and plan are merged with the per-VM override, with the per-VM value winning.",
  ).nullish(),
});

const ComputeProfileInput = z.object({
  "virtualMachineProfile": BulkactionVMPropertiesInput.describe(
    "Base Virtual Machine Profile Properties to be specified according to specification/compute/resource-manager/Microsoft.Compute/ComputeRP/stable/{computeApiVersion}/virtualMachine.json#/definitions/VirtualMachineProperties",
  ),
  "extensions": z.array(BulkactionVMExtensionInput).describe(
    "Virtual Machine Extensions Array to be specified according to specification/compute/resource-manager/Microsoft.Compute/ComputeRP/stable/{computeApiVersion}/virtualMachine.json#/definitions/VirtualMachineExtension",
  ).nullish(),
  "computeApiVersion": z.string().describe(
    "Specifies the Microsoft.Compute API version to use when creating underlying Virtual Machines. The default value will be the latest supported computeApiVersion by LaunchBulkInstancesOperation.",
  ).nullish(),
});

const ZonePreferenceInput = z.object({
  "zone": z.string().describe("The availability zone identifier."),
  "rank": z.number().int().describe(
    "The customer-defined priority rank for this availability zone.",
  ),
  "targetMaxCapacity": z.number().int().describe(
    "The maximum capacity to place in this zone. The sum across capped zones must not exceed the requested capacity, and when every zone preference is capped the sum must equal the requested capacity.",
  ).nullish(),
});

const BulkCreateCustomZoneAllocationPolicyInput = z.object({
  "distributionStrategy": z.string().describe(
    "The distribution strategy for zone allocation. Defaults to BestEffortBalanced. Known values: BestEffortSingleZone, Prioritized, BestEffortBalanced.",
  ).nullish(),
  "zonePreferences": z.array(ZonePreferenceInput).describe(
    "The zone preferences for allocation priority",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone, CustomLocation.",
  ),
});

const PlacementInput = z.object({
  "zonePlacementPolicy": z.string().describe(
    "The policy used to select an availability zone. Known values: Any, Auto.",
  ).nullish(),
  "includeZones": z.array(z.string()).describe(
    "The availability zones that Bulk Actions can select. When omitted, Bulk Actions can consider any supported zone in the region.",
  ).nullish(),
  "excludeZones": z.array(z.string()).describe(
    "The availability zones that Bulk Actions must not select.",
  ).nullish(),
});

const BulkCreateCustomOverrideInput = z.object({
  "virtualMachineName": z.string().describe(
    "ARM VM name for this VM. Optional; when omitted the name is generated from the prefix as {prefix}_{index}.",
  ).nullish(),
  "zone": z.string().describe(
    "The availability zone this VM is created in. Overrides the operation-level zones for this VM only. A null value does not override, so the VM is placed using the operation-level zones; an empty value does override and deploys this VM as a regional (non-zonal) VM.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location this VM is created in. Overrides the operation-level extendedLocation for this VM only; when omitted the VM inherits the operation-level extendedLocation.",
  ).nullish(),
  "placement": PlacementInput.describe(
    "The placement constraints applied to this VM. Overrides the operation-level placement for this VM only; when omitted the VM inherits the operation-level placement.",
  ).nullish(),
  "virtualMachineProfile": BulkactionVMPropertiesInput.describe(
    "VM profile, the same shape as operation-level ComputeProfile.virtualMachineProfile. Overrides the operation-level VM profile.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags overriding the operation-level tags.",
  ).nullish(),
  "identity": VirtualMachineIdentityInput.describe(
    "Identity overriding the operation-level identity.",
  ).nullish(),
  "plan": PlanInput.describe("Plan overriding the operation-level plan.")
    .nullish(),
  "extensions": z.array(BulkactionVMExtensionInput).describe(
    "Extensions. When non-empty they replace the operation-level extensions; when omitted the operation-level extensions are inherited.",
  ).nullish(),
});

const BulkCreateCustomOverridesProfileInput = z.object({
  "virtualMachineNamePrefix": z.string().describe(
    "Prefix used to build the ARM VM name ({prefix}_{index}) for overrides that omit a virtualMachineName. Required when any override is unnamed and rejected when every override is named.",
  ).nullish(),
  "overrides": z.array(BulkCreateCustomOverrideInput).describe(
    "Per-VM overrides. The count is the VM count and must equal capacity. Each override maps to VM index i.",
  ).nullish(),
});

const RetryPolicyInput = z.object({
  "retryCount": z.number().int().describe(
    "The maximum number of retry attempts.",
  ).nullish(),
  "retryWindowInMinutes": z.number().int().describe(
    "The period, in minutes, during which Bulk Actions can retry the operation.",
  ).nullish(),
  "onFailureAction": z.string().describe(
    "The operation that Bulk Actions attempts when the requested operation fails. Known values: Unknown, Start, Deallocate, Hibernate, Create, Delete, GetInstanceView.",
  ).nullish(),
});

const CapacityRecommendationParametersInput = z.object({
  "desiredLocations": z.array(z.string()).describe(
    "The list of desired Azure regions to be considered for the capacity recommendation",
  ).nullish(),
  "desiredSizes": z.array(z.string()).describe(
    "The list of desired VM sizes (SKUs) to be considered for the capacity recommendation",
  ).nullish(),
  "availabilityZones": z.boolean().describe(
    "Whether the capacity recommendation should be computed per availability zone",
  ).nullish(),
});

const ExecutionParametersInput = z.object({
  "optimizationPreference": z.string().describe(
    "The preference used to optimize execution of the bulk action. Known values: Cost, Availability, CostAvailabilityBalanced.",
  ).nullish(),
  "retryPolicy": RetryPolicyInput.describe(
    "The retry settings for the bulk action.",
  ).nullish(),
  "verifyVmAgentHealth": z.boolean().describe(
    "If true, Bulk Actions verifies the virtual machine guest agent health after a start operation. Setting this property to true for any other operation causes the request to fail.",
  ).nullish(),
  "capacityRecommendationParameters": CapacityRecommendationParametersInput
    .describe(
      "Capacity recommendation parameters for the request. When provided on an executeStart request, the service computes placement recommendations only if the VM fails to start due to an allocation failure; the recommendations for the desired sizes and locations are then surfaced in the operation's capacityRecommendation response.",
    ).nullish(),
  "additionalCreateParameters": z.record(z.string(), z.unknown().nullable())
    .describe("Additional configuration for Create.").nullish(),
});

const BulkCreateCustomPropertiesInput = z.object({
  "capacity": z.number().int().describe(
    "Total capacity to achieve. It can be in terms of VMs or vCPUs.",
  ),
  "capacityType": z.string().describe(
    "Specifies capacity type for launching instances. It can be in terms of VMs or vCPUs. Known values: VM, VCpu.",
  ).nullish(),
  "minCapacity": z.number().int().describe(
    "The minimum capacity, expressed in units specified by capacityType, that Azure must be able to allocate for the request to proceed. If Azure cannot allocate at least this capacity with high confidence, the request is rejected with 409 Conflict (InsufficientCapacity) and no VMs are created. Otherwise, Azure allocates as much capacity as possible, up to the requested capacity. Must be greater than 0, less than capacity, and requires partialFulfillmentPolicy.mode to be Enabled.",
  ).nullish(),
  "partialFulfillmentPolicy": PartialFulfillmentPolicyInput.describe(
    "Controls how partial fulfillment is handled for a BulkCreateCustom request. When enabled, Azure creates only the VMs or vCPUs it has high confidence can be successfully allocated, instead of attempting the entire request and potentially returning allocation failures.",
  ).nullish(),
  "priorityProfile": BulkCreateCustomPriorityProfileInput.describe(
    "Configuration Options for Regular or Spot instances in BulkCreateCustom.",
  ),
  "vmSizesProfile": z.array(BulkCreateCustomVmSizeProfileInput).describe(
    "List of VM sizes supported for BulkCreateCustom",
  ).nullish(),
  "computeProfile": ComputeProfileInput.describe(
    "Compute Profile to configure the Virtual Machines.",
  ),
  "zoneAllocationPolicy": BulkCreateCustomZoneAllocationPolicyInput.describe(
    "Zone Allocation Policy for launching instances.",
  ).nullish(),
  "overridesProfile": BulkCreateCustomOverridesProfileInput.describe(
    "Per-VM overrides and the shared name prefix, specified when the operation is created.",
  ).nullish(),
  "executionParameters": ExecutionParametersInput.describe(
    "Extra parameters that control how the request is executed, including the retry policy.",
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

const PartialFulfillmentPolicyCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const BulkCreateCustomPriorityProfileCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "maxPricePerVM": z.number().nullish(),
  "evictionPolicy": z.string().nullish(),
  "allocationStrategy": z.string().nullish(),
});

const UserInitiatedRedeployCreate: z.ZodType = z.object({
  "automaticallyApprove": z.boolean().nullish(),
});

const UserInitiatedRebootCreate: z.ZodType = z.object({
  "automaticallyApprove": z.boolean().nullish(),
});

const EventGridAndResourceGraphCreate: z.ZodType = z.object({
  "enable": z.boolean().nullish(),
  "scheduledEventsApiVersion": z.string().nullish(),
});

const ScheduledEventsAdditionalPublishingTargetsCreate: z.ZodType = z.object({
  "eventGridAndResourceGraph": EventGridAndResourceGraphCreate.nullish(),
});

const AllInstancesDownCreate: z.ZodType = z.object({
  "automaticallyApprove": z.boolean().nullish(),
});

const ScheduledEventsPolicyCreate: z.ZodType = z.object({
  "userInitiatedRedeploy": UserInitiatedRedeployCreate.nullish(),
  "userInitiatedReboot": UserInitiatedRebootCreate.nullish(),
  "scheduledEventsAdditionalPublishingTargets":
    ScheduledEventsAdditionalPublishingTargetsCreate.nullish(),
  "allInstancesDown": AllInstancesDownCreate.nullish(),
});

const ImageReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "publisher": z.string().nullish(),
  "offer": z.string().nullish(),
  "sku": z.string().nullish(),
  "version": z.string().nullish(),
  "sharedGalleryImageId": z.string().nullish(),
  "communityGalleryImageId": z.string().nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const KeyVaultSecretReferenceCreate: z.ZodType = z.object({
  "secretUrl": z.string().nullish(),
  "sourceVault": SubResourceCreate.nullish(),
});

const KeyVaultKeyReferenceCreate: z.ZodType = z.object({
  "keyUrl": z.string().nullish(),
  "sourceVault": SubResourceCreate.nullish(),
});

const DiskEncryptionSettingsCreate: z.ZodType = z.object({
  "diskEncryptionKey": KeyVaultSecretReferenceCreate.nullish(),
  "keyEncryptionKey": KeyVaultKeyReferenceCreate.nullish(),
  "enabled": z.boolean().nullish(),
});

const VirtualHardDiskCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
});

const DiffDiskSettingsCreate: z.ZodType = z.object({
  "option": z.string().nullish(),
  "placement": z.string().nullish(),
});

const DiskEncryptionSetParametersCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VMDiskSecurityProfileCreate: z.ZodType = z.object({
  "securityEncryptionType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersCreate.nullish(),
});

const ManagedDiskParametersCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "storageAccountType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersCreate.nullish(),
  "securityProfile": VMDiskSecurityProfileCreate.nullish(),
});

const OSDiskCreate: z.ZodType = z.object({
  "osType": z.string().nullish(),
  "encryptionSettings": DiskEncryptionSettingsCreate.nullish(),
  "name": z.string().nullish(),
  "vhd": VirtualHardDiskCreate.nullish(),
  "image": VirtualHardDiskCreate.nullish(),
  "caching": z.string().nullish(),
  "writeAcceleratorEnabled": z.boolean().nullish(),
  "diffDiskSettings": DiffDiskSettingsCreate.nullish(),
  "createOption": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "managedDisk": ManagedDiskParametersCreate.nullish(),
  "deleteOption": z.string().nullish(),
});

const ApiEntityReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const DataDiskCreate: z.ZodType = z.object({
  "lun": z.number().int().nullish(),
  "name": z.string().nullish(),
  "vhd": VirtualHardDiskCreate.nullish(),
  "image": VirtualHardDiskCreate.nullish(),
  "caching": z.string().nullish(),
  "writeAcceleratorEnabled": z.boolean().nullish(),
  "createOption": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "managedDisk": ManagedDiskParametersCreate.nullish(),
  "sourceResource": ApiEntityReferenceCreate.nullish(),
  "toBeDetached": z.boolean().nullish(),
  "detachOption": z.string().nullish(),
  "deleteOption": z.string().nullish(),
});

const StorageProfileCreate: z.ZodType = z.object({
  "imageReference": ImageReferenceCreate.nullish(),
  "osDisk": OSDiskCreate.nullish(),
  "dataDisks": z.array(DataDiskCreate).nullish(),
  "diskControllerType": z.string().nullish(),
});

const VmSizePropertiesCreate: z.ZodType = z.object({
  "vCpusAvailable": z.number().int().nullish(),
  "vCpusPerCore": z.number().int().nullish(),
});

const HardwareProfileCreate: z.ZodType = z.object({
  "vmSize": z.string().nullish(),
  "vmSizeProperties": VmSizePropertiesCreate.nullish(),
});

const AdditionalCapabilitiesCreate: z.ZodType = z.object({
  "ultraSSDEnabled": z.boolean().nullish(),
  "hibernationEnabled": z.boolean().nullish(),
});

const AdditionalUnattendContentCreate: z.ZodType = z.object({
  "passName": z.literal("OobeSystem").nullish(),
  "componentName": z.literal("Microsoft-Windows-Shell-Setup").nullish(),
  "settingName": z.string().nullish(),
  "content": z.string().nullish(),
});

const WindowsVMGuestPatchAutomaticByPlatformSettingsCreate: z.ZodType = z
  .object({
    "rebootSetting": z.string().nullish(),
    "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().nullish(),
  });

const PatchSettingsCreate: z.ZodType = z.object({
  "patchMode": z.string().nullish(),
  "enableHotpatching": z.boolean().nullish(),
  "assessmentMode": z.string().nullish(),
  "automaticByPlatformSettings":
    WindowsVMGuestPatchAutomaticByPlatformSettingsCreate.nullish(),
});

const WinRMListenerCreate: z.ZodType = z.object({
  "protocol": z.string().nullish(),
  "certificateUrl": z.string().nullish(),
});

const WinRMConfigurationCreate: z.ZodType = z.object({
  "listeners": z.array(WinRMListenerCreate).nullish(),
});

const WindowsConfigurationCreate: z.ZodType = z.object({
  "provisionVMAgent": z.boolean().nullish(),
  "enableAutomaticUpdates": z.boolean().nullish(),
  "timeZone": z.string().nullish(),
  "additionalUnattendContent": z.array(AdditionalUnattendContentCreate)
    .nullish(),
  "patchSettings": PatchSettingsCreate.nullish(),
  "winRM": WinRMConfigurationCreate.nullish(),
});

const SshPublicKeyCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "keyData": z.string().nullish(),
});

const SshConfigurationCreate: z.ZodType = z.object({
  "publicKeys": z.array(SshPublicKeyCreate).nullish(),
});

const LinuxVMGuestPatchAutomaticByPlatformSettingsCreate: z.ZodType = z.object({
  "rebootSetting": z.string().nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().nullish(),
});

const LinuxPatchSettingsCreate: z.ZodType = z.object({
  "patchMode": z.string().nullish(),
  "assessmentMode": z.string().nullish(),
  "automaticByPlatformSettings":
    LinuxVMGuestPatchAutomaticByPlatformSettingsCreate.nullish(),
});

const LinuxConfigurationCreate: z.ZodType = z.object({
  "disablePasswordAuthentication": z.boolean().nullish(),
  "ssh": SshConfigurationCreate.nullish(),
  "provisionVMAgent": z.boolean().nullish(),
  "patchSettings": LinuxPatchSettingsCreate.nullish(),
  "enableVMAgentPlatformUpdates": z.boolean().nullish(),
});

const VaultCertificateCreate: z.ZodType = z.object({
  "certificateUrl": z.string().nullish(),
  "certificateStore": z.string().nullish(),
});

const VaultSecretGroupCreate: z.ZodType = z.object({
  "sourceVault": SubResourceCreate.nullish(),
  "vaultCertificates": z.array(VaultCertificateCreate).nullish(),
});

const OSProfileCreate: z.ZodType = z.object({
  "computerName": z.string().nullish(),
  "adminUsername": z.string().nullish(),
  "adminPassword": z.string().nullish(),
  "customData": z.string().nullish(),
  "windowsConfiguration": WindowsConfigurationCreate.nullish(),
  "linuxConfiguration": LinuxConfigurationCreate.nullish(),
  "secrets": z.array(VaultSecretGroupCreate).nullish(),
  "allowExtensionOperations": z.boolean().nullish(),
  "requireGuestProvisionSignal": z.boolean().nullish(),
});

const NetworkInterfaceReferencePropertiesCreate: z.ZodType = z.object({
  "primary": z.boolean().nullish(),
  "deleteOption": z.string().nullish(),
});

const NetworkInterfaceReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": NetworkInterfaceReferencePropertiesCreate.nullish(),
});

const VirtualMachineNetworkInterfaceDnsSettingsConfigurationCreate: z.ZodType =
  z.object({
    "dnsServers": z.array(z.string()).nullish(),
  });

const VirtualMachinePublicIPAddressDnsSettingsConfigurationCreate: z.ZodType = z
  .object({
    "domainNameLabel": z.string().nullish(),
    "domainNameLabelScope": z.string().nullish(),
  });

const VirtualMachineIpTagCreate: z.ZodType = z.object({
  "ipTagType": z.string().nullish(),
  "tag": z.string().nullish(),
});

const VirtualMachinePublicIPAddressConfigurationPropertiesCreate: z.ZodType = z
  .object({
    "idleTimeoutInMinutes": z.number().int().nullish(),
    "deleteOption": z.string().nullish(),
    "dnsSettings": VirtualMachinePublicIPAddressDnsSettingsConfigurationCreate
      .nullish(),
    "ipTags": z.array(VirtualMachineIpTagCreate).nullish(),
    "publicIPPrefix": SubResourceCreate.nullish(),
    "publicIPAddressVersion": z.string().nullish(),
    "publicIPAllocationMethod": z.string().nullish(),
  });

const PublicIPAddressSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const VirtualMachinePublicIPAddressConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VirtualMachinePublicIPAddressConfigurationPropertiesCreate
    .nullish(),
  "sku": PublicIPAddressSkuCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const VirtualMachineNetworkInterfaceIPConfigurationPropertiesCreate: z.ZodType =
  z.object({
    "subnet": SubResourceCreate.nullish(),
    "primary": z.boolean().nullish(),
    "publicIPAddressConfiguration":
      VirtualMachinePublicIPAddressConfigurationCreate.nullish(),
    "privateIPAddressVersion": z.string().nullish(),
    "applicationSecurityGroups": z.array(SubResourceCreate).nullish(),
    "applicationGatewayBackendAddressPools": z.array(SubResourceCreate)
      .nullish(),
    "loadBalancerBackendAddressPools": z.array(SubResourceCreate).nullish(),
  });

const VirtualMachineNetworkInterfaceIPConfigurationCreate: z.ZodType = z.object(
  {
    "name": z.string().nullish(),
    "properties": VirtualMachineNetworkInterfaceIPConfigurationPropertiesCreate
      .nullish(),
  },
);

const VirtualMachineNetworkInterfaceConfigurationPropertiesCreate: z.ZodType = z
  .object({
    "primary": z.boolean().nullish(),
    "deleteOption": z.string().nullish(),
    "enableAcceleratedNetworking": z.boolean().nullish(),
    "disableTcpStateTracking": z.boolean().nullish(),
    "enableFpga": z.boolean().nullish(),
    "enableIPForwarding": z.boolean().nullish(),
    "networkSecurityGroup": SubResourceCreate.nullish(),
    "dnsSettings": VirtualMachineNetworkInterfaceDnsSettingsConfigurationCreate
      .nullish(),
    "ipConfigurations": z.array(
      VirtualMachineNetworkInterfaceIPConfigurationCreate,
    ).nullish(),
    "dscpConfiguration": SubResourceCreate.nullish(),
    "auxiliaryMode": z.string().nullish(),
    "auxiliarySku": z.string().nullish(),
  });

const VirtualMachineNetworkInterfaceConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VirtualMachineNetworkInterfaceConfigurationPropertiesCreate
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "networkInterfaces": z.array(NetworkInterfaceReferenceCreate).nullish(),
  "networkApiVersion": z.string().nullish(),
  "networkInterfaceConfigurations": z.array(
    VirtualMachineNetworkInterfaceConfigurationCreate,
  ).nullish(),
});

const UefiSettingsCreate: z.ZodType = z.object({
  "secureBootEnabled": z.boolean().nullish(),
  "vTpmEnabled": z.boolean().nullish(),
});

const EncryptionIdentityCreate: z.ZodType = z.object({
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const HostEndpointSettingsCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "inVMAccessControlProfileReferenceId": z.string().nullish(),
});

const ProxyAgentSettingsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "mode": z.string().nullish(),
  "keyIncarnationId": z.number().int().nullish(),
  "wireServer": HostEndpointSettingsCreate.nullish(),
  "imds": HostEndpointSettingsCreate.nullish(),
  "addProxyAgentExtension": z.boolean().nullish(),
});

const SecurityProfileCreate: z.ZodType = z.object({
  "uefiSettings": UefiSettingsCreate.nullish(),
  "encryptionAtHost": z.boolean().nullish(),
  "securityType": z.string().nullish(),
  "encryptionIdentity": EncryptionIdentityCreate.nullish(),
  "proxyAgentSettings": ProxyAgentSettingsCreate.nullish(),
});

const BootDiagnosticsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "storageUri": z.string().nullish(),
});

const DiagnosticsProfileCreate: z.ZodType = z.object({
  "bootDiagnostics": BootDiagnosticsCreate.nullish(),
});

const TerminateNotificationProfileCreate: z.ZodType = z.object({
  "notBeforeTimeout": z.string().nullish(),
  "enable": z.boolean().nullish(),
});

const OSImageNotificationProfileCreate: z.ZodType = z.object({
  "notBeforeTimeout": z.string().nullish(),
  "enable": z.boolean().nullish(),
});

const ScheduledEventsProfileCreate: z.ZodType = z.object({
  "terminateNotificationProfile": TerminateNotificationProfileCreate.nullish(),
  "osImageNotificationProfile": OSImageNotificationProfileCreate.nullish(),
});

const CapacityReservationProfileCreate: z.ZodType = z.object({
  "capacityReservationGroup": SubResourceCreate.nullish(),
});

const VMGalleryApplicationCreate: z.ZodType = z.object({
  "tags": z.string().nullish(),
  "order": z.number().int().nullish(),
  "packageReferenceId": z.string().nullish(),
  "configurationReference": z.string().nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
});

const ApplicationProfileCreate: z.ZodType = z.object({
  "galleryApplications": z.array(VMGalleryApplicationCreate).nullish(),
});

const BulkActionVmExtensionPropertiesCreate: z.ZodType = z.object({
  "forceUpdateTag": z.string().nullish(),
  "publisher": z.string().nullish(),
  "type": z.string().nullish(),
  "typeHandlerVersion": z.string().nullish(),
  "autoUpgradeMinorVersion": z.boolean().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
  "settings": z.record(z.string(), z.unknown().nullable()).nullish(),
  "protectedSettings": z.record(z.string(), z.unknown().nullable()).nullish(),
  "suppressFailures": z.boolean().nullish(),
  "protectedSettingsFromKeyVault": KeyVaultSecretReferenceCreate.nullish(),
  "provisionAfterExtensions": z.array(z.string()).nullish(),
});

const BulkactionVMExtensionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": BulkActionVmExtensionPropertiesCreate.nullish(),
});

const BillingProfileCreate: z.ZodType = z.object({
  "maxPrice": z.number().nullish(),
});

const BulkactionVMPropertiesCreate: z.ZodType = z.object({
  "scheduledEventsPolicy": ScheduledEventsPolicyCreate.nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "hardwareProfile": HardwareProfileCreate.nullish(),
  "additionalCapabilities": AdditionalCapabilitiesCreate.nullish(),
  "osProfile": OSProfileCreate.nullish(),
  "networkProfile": NetworkProfileCreate.nullish(),
  "securityProfile": SecurityProfileCreate.nullish(),
  "diagnosticsProfile": DiagnosticsProfileCreate.nullish(),
  "licenseType": z.string().nullish(),
  "extensionsTimeBudget": z.string().nullish(),
  "scheduledEventsProfile": ScheduledEventsProfileCreate.nullish(),
  "userData": z.string().nullish(),
  "capacityReservation": CapacityReservationProfileCreate.nullish(),
  "applicationProfile": ApplicationProfileCreate.nullish(),
  "vmExtensions": z.array(BulkactionVMExtensionCreate).nullish(),
  "priority": z.string().nullish(),
  "billingProfile": BillingProfileCreate.nullish(),
  "evictionPolicy": z.string().nullish(),
});

const UserAssignedIdentitiesValueCreate: z.ZodType = z.object({});

const VirtualMachineIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueCreate.nullable(),
  ).nullish(),
});

const PlanCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
  "version": z.string().nullish(),
});

const BulkCreateCustomOverrideBaseCreate: z.ZodType = z.object({
  "virtualMachineProfile": BulkactionVMPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": VirtualMachineIdentityCreate.nullish(),
  "plan": PlanCreate.nullish(),
  "extensions": z.array(BulkactionVMExtensionCreate).nullish(),
});

const BulkCreateCustomVmSizeProfileCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "rank": z.number().int().nullish(),
  "override": BulkCreateCustomOverrideBaseCreate.nullish(),
});

const ComputeProfileCreate: z.ZodType = z.object({
  "virtualMachineProfile": BulkactionVMPropertiesCreate.nullish(),
  "extensions": z.array(BulkactionVMExtensionCreate).nullish(),
  "computeApiVersion": z.string().nullish(),
});

const ZonePreferenceCreate: z.ZodType = z.object({
  "zone": z.string().nullish(),
  "rank": z.number().int().nullish(),
  "targetMaxCapacity": z.number().int().nullish(),
});

const BulkCreateCustomZoneAllocationPolicyCreate: z.ZodType = z.object({
  "distributionStrategy": z.string().nullish(),
  "zonePreferences": z.array(ZonePreferenceCreate).nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const PlacementCreate: z.ZodType = z.object({
  "zonePlacementPolicy": z.string().nullish(),
  "includeZones": z.array(z.string()).nullish(),
  "excludeZones": z.array(z.string()).nullish(),
});

const BulkCreateCustomOverrideCreate: z.ZodType = z.object({
  "virtualMachineName": z.string().nullish(),
  "zone": z.string().nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "placement": PlacementCreate.nullish(),
  "virtualMachineProfile": BulkactionVMPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": VirtualMachineIdentityCreate.nullish(),
  "plan": PlanCreate.nullish(),
  "extensions": z.array(BulkactionVMExtensionCreate).nullish(),
});

const BulkCreateCustomOverridesProfileCreate: z.ZodType = z.object({
  "virtualMachineNamePrefix": z.string().nullish(),
  "overrides": z.array(BulkCreateCustomOverrideCreate).nullish(),
});

const RetryPolicyCreate: z.ZodType = z.object({
  "retryCount": z.number().int().nullish(),
  "retryWindowInMinutes": z.number().int().nullish(),
  "onFailureAction": z.string().nullish(),
});

const CapacityRecommendationParametersCreate: z.ZodType = z.object({
  "desiredLocations": z.array(z.string()).nullish(),
  "desiredSizes": z.array(z.string()).nullish(),
  "availabilityZones": z.boolean().nullish(),
});

const ExecutionParametersCreate: z.ZodType = z.object({
  "optimizationPreference": z.string().nullish(),
  "retryPolicy": RetryPolicyCreate.nullish(),
  "verifyVmAgentHealth": z.boolean().nullish(),
  "capacityRecommendationParameters": CapacityRecommendationParametersCreate
    .nullish(),
  "additionalCreateParameters": z.record(z.string(), z.unknown().nullable())
    .nullish(),
});

const BulkCreateCustomPropertiesCreate: z.ZodType = z.object({
  "capacity": z.number().int().nullish(),
  "capacityType": z.string().nullish(),
  "minCapacity": z.number().int().nullish(),
  "partialFulfillmentPolicy": PartialFulfillmentPolicyCreate.nullish(),
  "priorityProfile": BulkCreateCustomPriorityProfileCreate.nullish(),
  "vmSizesProfile": z.array(BulkCreateCustomVmSizeProfileCreate).nullish(),
  "computeProfile": ComputeProfileCreate.nullish(),
  "zoneAllocationPolicy": BulkCreateCustomZoneAllocationPolicyCreate.nullish(),
  "overridesProfile": BulkCreateCustomOverridesProfileCreate.nullish(),
  "executionParameters": ExecutionParametersCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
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

const PartialFulfillmentPolicy = z.looseObject({
  "fulfilledCapacity": z.number().int().describe(
    "The amount of capacity that was actually attempted, expressed in the units specified by capacityType. When partial fulfillment is enabled, this value can be less than the requested capacity.",
  ).nullish(),
  "mode": z.string().describe(
    "Specifies whether partial fulfillment is allowed. When Enabled, Azure creates as many VMs as it has high confidence can be successfully allocated. When Disabled, Azure attempts to create all requested VMs, which may result into allocation failures.",
  ).nullish(),
  "reason": z.string().describe(
    "Indicates why the fulfilled capacity is less than the requested capacity. Possible values include InsufficientCapacity and InsufficientQuota. Returned only in the create response when partial fulfillment is enabled and the request cannot be fully satisfied.",
  ).nullish(),
});

const BulkCreateCustomVirtualMachineInfo = z.looseObject({
  "name": z.string().describe("The resolved Azure virtual machine name.")
    .nullish(),
  "vmSize": z.string().describe(
    "The virtual machine size selected for the virtual machine.",
  ).nullish(),
  "zone": z.string().describe(
    "The subscription-relative logical availability zone selected for the virtual machine.",
  ).nullish(),
});

const BulkCreateCustomResource = z.looseObject({
  "virtualMachineInfo": BulkCreateCustomVirtualMachineInfo.describe(
    "Information about the resolved virtual machine.",
  ).nullish(),
});

const BulkCreateCustomPriorityProfile = z.looseObject({
  "type": z.string().describe("The priority type for VM allocation").nullish(),
  "maxPricePerVM": z.number().describe(
    "Price per hour of each Spot VM will never exceed this.",
  ).nullish(),
  "evictionPolicy": z.string().describe(
    "Eviction Policy to follow when evicting Spot VMs.",
  ).nullish(),
  "allocationStrategy": z.string().describe(
    "The allocation strategy for VM size selection",
  ).nullish(),
});

const UserInitiatedRedeploy = z.looseObject({
  "automaticallyApprove": z.boolean().describe(
    "Specifies Redeploy Scheduled Event related configurations.",
  ).nullish(),
});

const UserInitiatedReboot = z.looseObject({
  "automaticallyApprove": z.boolean().describe(
    "Specifies Reboot Scheduled Event related configurations.",
  ).nullish(),
});

const EventGridAndResourceGraph = z.looseObject({
  "enable": z.boolean().describe(
    "Specifies if event grid and resource graph is enabled for Scheduled event related configurations.",
  ).nullish(),
  "scheduledEventsApiVersion": z.string().describe(
    "Specifies the api-version to determine which Scheduled Events configuration schema version will be delivered.",
  ).nullish(),
});

const ScheduledEventsAdditionalPublishingTargets = z.looseObject({
  "eventGridAndResourceGraph": EventGridAndResourceGraph.describe(
    "The configuration parameters used while creating eventGridAndResourceGraph Scheduled Event setting.",
  ).nullish(),
});

const AllInstancesDown = z.looseObject({
  "automaticallyApprove": z.boolean().describe(
    "Specifies if Scheduled Events should be auto-approved when all instances are down. Its default value is true.",
  ).nullish(),
});

const ScheduledEventsPolicy = z.looseObject({
  "userInitiatedRedeploy": UserInitiatedRedeploy.describe(
    "The configuration parameters used while creating userInitiatedRedeploy scheduled event setting creation.",
  ).nullish(),
  "userInitiatedReboot": UserInitiatedReboot.describe(
    "The configuration parameters used while creating userInitiatedReboot scheduled event setting creation.",
  ).nullish(),
  "scheduledEventsAdditionalPublishingTargets":
    ScheduledEventsAdditionalPublishingTargets.describe(
      "The configuration parameters used while publishing scheduledEventsAdditionalPublishingTargets.",
    ).nullish(),
  "allInstancesDown": AllInstancesDown.describe(
    "The configuration parameters used while creating AllInstancesDown scheduled event setting creation.",
  ).nullish(),
});

const ImageReference = z.looseObject({
  "id": z.string().describe("The Azure resource ID.").nullish(),
  "publisher": z.string().describe("The image publisher.").nullish(),
  "offer": z.string().describe(
    "Specifies the offer of the platform image or marketplace image used to create the virtual machine.",
  ).nullish(),
  "sku": z.string().describe("The image SKU.").nullish(),
  "version": z.string().describe(
    "Specifies the version of the platform image or marketplace image used to create the virtual machine. The allowed formats are Major.Minor.Build or 'latest'. Major, Minor, and Build are decimal numbers. Specify 'latest' to use the latest version of an image available at deploy time. Even if you use 'latest', the VM image will not automatically update after deploy time even if a new version becomes available. Please do not use field 'version' for gallery image deployment, gallery image should always use 'id' field for deployment, to use 'latest' version of gallery image, just set '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{imageName}' in the 'id' field without version input.",
  ).nullish(),
  "sharedGalleryImageId": z.string().describe(
    "Specified the shared gallery image unique id for vm deployment. This can be fetched from shared gallery image GET call.",
  ).nullish(),
  "communityGalleryImageId": z.string().describe(
    "Specified the community gallery image unique id for vm deployment. This can be fetched from community gallery image GET call.",
  ).nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("The Azure resource ID.").nullish(),
});

const KeyVaultSecretReference = z.looseObject({
  "secretUrl": z.string().describe("The URL of the secret in Azure Key Vault.")
    .nullish(),
  "sourceVault": SubResource.describe(
    "The Azure resource ID of the Key Vault that contains the secret.",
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

const VirtualHardDisk = z.looseObject({
  "uri": z.string().describe("Specifies the virtual hard disk's uri.")
    .nullish(),
});

const DiffDiskSettings = z.looseObject({
  "option": z.string().describe(
    "Specifies the ephemeral disk settings for operating system disk.",
  ).nullish(),
  "placement": z.string().describe(
    "Specifies the ephemeral disk placement for operating system disk. Possible values are: CacheDisk, ResourceDisk, NvmeDisk. The defaulting behavior is: CacheDisk if one is configured for the VM size otherwise ResourceDisk or NvmeDisk is used. Minimum api-version for NvmeDisk: 2024-03-01.",
  ).nullish(),
});

const DiskEncryptionSetParameters = z.looseObject({
  "id": z.string().describe("The Azure resource ID.").nullish(),
});

const VMDiskSecurityProfile = z.looseObject({
  "securityEncryptionType": z.string().describe(
    "Specifies the EncryptionType of the managed disk. It is set to DiskWithVMGuestState for encryption of the managed disk along with VMGuestState blob, VMGuestStateOnly for encryption of just the VMGuestState blob, and NonPersistedTPM for not persisting firmware state in the VMGuestState blob.. **Note:** It can be set for only Confidential VMs.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParameters.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk that is used for Customer Managed Key encrypted ConfidentialVM OS Disk and VMGuest blob.",
  ).nullish(),
});

const ManagedDiskParameters = z.looseObject({
  "id": z.string().describe("The Azure resource ID.").nullish(),
  "storageAccountType": z.string().describe(
    "Specifies the storage account type for the managed disk. NOTE: UltraSSD_LRS can only be used with data disks, it cannot be used with OS Disk.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParameters.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk.",
  ).nullish(),
  "securityProfile": VMDiskSecurityProfile.describe(
    "Specifies the security profile for the managed disk.",
  ).nullish(),
});

const OSDisk = z.looseObject({
  "osType": z.string().describe(
    "This property allows you to specify the type of the OS that is included in the disk if creating a VM from user-image or a specialized VHD. Possible values are: Windows, Linux.",
  ).nullish(),
  "encryptionSettings": DiskEncryptionSettings.describe(
    "Specifies the encryption settings for the OS Disk. Minimum compute api-version: 2015-06-15.",
  ).nullish(),
  "name": z.string().describe("The disk name.").nullish(),
  "vhd": VirtualHardDisk.describe("The virtual hard disk.").nullish(),
  "image": VirtualHardDisk.describe(
    "The source user image virtual hard disk. The virtual hard disk will be copied before being attached to the virtual machine. If SourceImage is provided, the destination virtual hard drive must not exist.",
  ).nullish(),
  "caching": z.string().describe(
    "Specifies the caching requirements. Possible values are: None, ReadOnly, ReadWrite. The defaulting behavior is: None for Standard storage. ReadOnly for Premium storage.",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
  "diffDiskSettings": DiffDiskSettings.describe(
    "Specifies the ephemeral Disk Settings for the operating system disk used by the virtual machine.",
  ).nullish(),
  "createOption": z.string().describe(
    "Specifies how the virtual machine disk should be created. Possible values are Attach, FromImage. If you are using a platform image, you should also use the imageReference element described above. If you are using a marketplace image, you should also use the plan element previously described.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. The property 'diskSizeGB' is the number of bytes x 1024^3 for the disk and the value cannot be larger than 1023.",
  ).nullish(),
  "managedDisk": ManagedDiskParameters.describe("The managed disk parameters.")
    .nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether OS Disk should be deleted or detached upon VM deletion. Possible values are: Delete, Detach. The default value is set to Detach. For an ephemeral OS Disk, the default value is set to Delete. The user cannot change the delete option for an ephemeral OS Disk.",
  ).nullish(),
});

const ApiEntityReference = z.looseObject({
  "id": z.string().describe(
    "The ARM resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...",
  ).nullish(),
});

const DataDisk = z.looseObject({
  "lun": z.number().int().describe(
    "Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM.",
  ).nullish(),
  "name": z.string().describe("The disk name.").nullish(),
  "vhd": VirtualHardDisk.describe("The virtual hard disk.").nullish(),
  "image": VirtualHardDisk.describe(
    "The source user image virtual hard disk. The virtual hard disk will be copied before being attached to the virtual machine. If SourceImage is provided, the destination virtual hard drive must not exist.",
  ).nullish(),
  "caching": z.string().describe(
    "Specifies the caching requirements. Possible values are: None, ReadOnly, ReadWrite. The defaulting behavior is: None for Standard storage. ReadOnly for Premium storage.",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
  "createOption": z.string().describe(
    "Specifies how the virtual machine disk should be created. Possible values are Attach, FromImage, Empty, Copy, Restore.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. The property 'diskSizeGB' is the number of bytes x 1024^3 for the disk and the value cannot be larger than 1023.",
  ).nullish(),
  "managedDisk": ManagedDiskParameters.describe("The managed disk parameters.")
    .nullish(),
  "sourceResource": ApiEntityReference.describe(
    "The source resource identifier. It can be a snapshot, or disk restore point from which to create a disk.",
  ).nullish(),
  "toBeDetached": z.boolean().describe(
    "Specifies whether the data disk is in process of detachment from the VirtualMachine/VirtualMachineScaleset.",
  ).nullish(),
  "detachOption": z.string().describe(
    "Specifies the detach behavior to be used while detaching a disk or which is already in the process of detachment from the virtual machine. Supported values: ForceDetach. This feature is still in preview. To force-detach a data disk update toBeDetached to 'true' along with setting detachOption: 'ForceDetach'.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether data disk should be deleted or detached upon VM deletion. Possible values are: Delete, Detach. The default value is set to Detach.",
  ).nullish(),
});

const StorageProfile = z.looseObject({
  "imageReference": ImageReference.describe(
    "Specifies information about the image to use. You can specify information about platform images, marketplace images, or virtual machine images. This element is required when you want to use a platform image, marketplace image, or virtual machine image, but is not used in other creation operations.",
  ).nullish(),
  "osDisk": OSDisk.describe(
    "Specifies information about the operating system disk used by the virtual machine. For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "dataDisks": z.array(DataDisk).describe(
    "Specifies the parameters that are used to add a data disk to a virtual machine. For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "diskControllerType": z.string().describe(
    "Specifies the disk controller type configured for the VM. **Note:** This property will be set to the default disk controller type if not specified provided virtual machine is being created with 'hyperVGeneration' set to V2 based on the capabilities of the operating system disk and VM size from the the specified minimum api version. You need to deallocate the VM before updating its disk controller type unless you are updating the VM size in the VM configuration which implicitly deallocates and reallocates the VM. Minimum api-version: 2022-08-01.",
  ).nullish(),
});

const VmSizeProperties = z.looseObject({
  "vCpusAvailable": z.number().int().describe(
    "Specifies the number of vCPUs available for the VM. When this property is not specified in the request body the default behavior is to set it to the value of vCPUs available for that VM size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list).",
  ).nullish(),
  "vCpusPerCore": z.number().int().describe(
    "Specifies the vCPU to physical core ratio. When this property is not specified in the request body the default behavior is set to the value of vCPUsPerCore for the VM Size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list). **Setting this property to 1 also means that hyper-threading is disabled.**",
  ).nullish(),
});

const HardwareProfile = z.looseObject({
  "vmSize": z.string().describe(
    "Specifies the size of the virtual machine. The enum data type is currently deprecated and will be removed by December 23rd 2023. The recommended way to get the list of available sizes is using these APIs: [List all available virtual machine sizes in an availability set](https://docs.microsoft.com/rest/api/compute/availabilitysets/listavailablesizes), [List all available virtual machine sizes in a region]( https://docs.microsoft.com/rest/api/compute/resourceskus/list), [List all available virtual machine sizes for resizing](https://docs.microsoft.com/rest/api/compute/virtualmachines/listavailablesizes). For more information about virtual machine sizes, see [Sizes for virtual machines](https://docs.microsoft.com/azure/virtual-machines/sizes). The available VM sizes depend on region and availability set.",
  ).nullish(),
  "vmSizeProperties": VmSizeProperties.describe(
    "Specifies the properties for customizing the size of the virtual machine. Minimum api-version: 2021-07-01. This feature is still in preview mode and is not supported for VirtualMachineScaleSet. Please follow the instructions in [VM Customization](https://aka.ms/vmcustomization) for more details.",
  ).nullish(),
});

const AdditionalCapabilities = z.looseObject({
  "ultraSSDEnabled": z.boolean().describe(
    "The flag that enables or disables a capability to have one or more managed data disks with UltraSSD_LRS storage account type on the VM or VMSS. Managed disks with storage account type UltraSSD_LRS can be added to a virtual machine or virtual machine scale set only if this property is enabled.",
  ).nullish(),
  "hibernationEnabled": z.boolean().describe(
    "The flag that enables or disables hibernation capability on the VM.",
  ).nullish(),
});

const AdditionalUnattendContent = z.looseObject({
  "passName": z.literal("OobeSystem").describe(
    "The pass name. Currently, the only allowable value is OobeSystem.",
  ).nullish(),
  "componentName": z.literal("Microsoft-Windows-Shell-Setup").describe(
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
    "Indicates whether VMAgent Platform Updates is enabled for the Linux virtual machine. Default value is false.",
  ).nullish(),
});

const VaultCertificate = z.looseObject({
  "certificateUrl": z.string().describe(
    "This is the URL of a certificate that has been uploaded to Key Vault as a secret. For adding a secret to the Key Vault, see [Add a key or secret to the key vault](https://docs.microsoft.com/azure/key-vault/key-vault-get-started/#add). In this case, your certificate needs to be It is the Base64 encoding of the following JSON Object which is encoded in UTF-8: <br><br> {<br>  'data':'<Base64-encoded-certificate>',<br>  'dataType':'pfx',<br>  'password':'<pfx-file-password>'<br>} <br> To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).",
  ).nullish(),
  "certificateStore": z.string().describe(
    "For Windows VMs, specifies the certificate store on the Virtual Machine to which the certificate should be added. The specified certificate store is implicitly in the LocalMachine account. For Linux VMs, the certificate file is placed under the /var/lib/waagent directory, with the file name <UppercaseThumbprint>.crt for the X509 certificate file and <UppercaseThumbprint>.prv for private key. Both of these files are .pem formatted.",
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

const NetworkInterfaceReferenceProperties = z.looseObject({
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the network interface when the VM is deleted",
  ).nullish(),
});

const NetworkInterfaceReference = z.looseObject({
  "id": z.string().describe("The Azure resource ID.").nullish(),
  "properties": NetworkInterfaceReferenceProperties.describe(
    "Describes a network interface reference properties.",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceDnsSettingsConfiguration = z.looseObject({
  "dnsServers": z.array(z.string()).describe("List of DNS servers IP addresses")
    .nullish(),
});

const VirtualMachinePublicIPAddressDnsSettingsConfiguration = z.looseObject({
  "domainNameLabel": z.string().describe(
    "The Domain name label prefix of the PublicIPAddress resources that will be created. The generated name label is the concatenation of the domain name label and vm network profile unique ID.",
  ).nullish(),
  "domainNameLabelScope": z.string().describe(
    "The Domain name label scope of the PublicIPAddress resources that will be created. The generated name label is the concatenation of the hashed domain name label with policy according to the domain name label scope and vm network profile unique ID.",
  ).nullish(),
});

const VirtualMachineIpTag = z.looseObject({
  "ipTagType": z.string().describe("IP tag type. Example: FirstPartyUsage.")
    .nullish(),
  "tag": z.string().describe(
    "IP tag associated with the public IP. Example: SQL, Storage etc.",
  ).nullish(),
});

const VirtualMachinePublicIPAddressConfigurationProperties = z.looseObject({
  "idleTimeoutInMinutes": z.number().int().describe(
    "The idle timeout of the public IP address.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the public IP address when the VM is deleted",
  ).nullish(),
  "dnsSettings": VirtualMachinePublicIPAddressDnsSettingsConfiguration.describe(
    "The dns settings to be applied on the publicIP addresses .",
  ).nullish(),
  "ipTags": z.array(VirtualMachineIpTag).describe(
    "The list of IP tags associated with the public IP address.",
  ).nullish(),
  "publicIPPrefix": SubResource.describe(
    "The PublicIPPrefix from which to allocate publicIP addresses.",
  ).nullish(),
  "publicIPAddressVersion": z.string().describe(
    "Available from Api-Version 2019-07-01 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4. Possible values are: 'IPv4' and 'IPv6'.",
  ).nullish(),
  "publicIPAllocationMethod": z.string().describe(
    "Specify the public IP allocation type",
  ).nullish(),
});

const PublicIPAddressSku = z.looseObject({
  "name": z.string().describe("Specify public IP sku name").nullish(),
  "tier": z.string().describe("Specify public IP sku tier").nullish(),
});

const VirtualMachinePublicIPAddressConfiguration = z.looseObject({
  "name": z.string().describe("The publicIP address configuration name.")
    .nullish(),
  "properties": VirtualMachinePublicIPAddressConfigurationProperties.describe(
    "Describes a virtual machines IP Configuration's PublicIPAddress configuration",
  ).nullish(),
  "sku": PublicIPAddressSku.describe(
    "Describes the public IP Sku. It can only be set with OrchestrationMode as Flexible.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Resource tags applied to the publicIP address created by this PublicIPAddressConfiguration",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceIPConfigurationProperties = z.looseObject({
  "subnet": SubResource.describe("Specifies the identifier of the subnet.")
    .nullish(),
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
  ).nullish(),
  "publicIPAddressConfiguration": VirtualMachinePublicIPAddressConfiguration
    .describe("The publicIPAddressConfiguration.").nullish(),
  "privateIPAddressVersion": z.string().describe(
    "Available from Api-Version 2017-03-30 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4.  Possible values are: 'IPv4' and 'IPv6'.",
  ).nullish(),
  "applicationSecurityGroups": z.array(SubResource).describe(
    "Specifies an array of references to application security group.",
  ).nullish(),
  "applicationGatewayBackendAddressPools": z.array(SubResource).describe(
    "Specifies an array of references to backend address pools of application gateways. A virtual machine can reference backend address pools of multiple application gateways. Multiple virtual machines cannot use the same application gateway.",
  ).nullish(),
  "loadBalancerBackendAddressPools": z.array(SubResource).describe(
    "Specifies an array of references to backend address pools of load balancers. A virtual machine can reference backend address pools of one public and one internal load balancer. [Multiple virtual machines cannot use the same basic sku load balancer].",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceIPConfiguration = z.looseObject({
  "name": z.string().describe("The IP configuration name.").nullish(),
  "properties": VirtualMachineNetworkInterfaceIPConfigurationProperties
    .describe(
      "Describes a virtual machine network interface IP configuration properties.",
    ).nullish(),
});

const VirtualMachineNetworkInterfaceConfigurationProperties = z.looseObject({
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the network interface when the VM is deleted",
  ).nullish(),
  "enableAcceleratedNetworking": z.boolean().describe(
    "Specifies whether the network interface is accelerated networking-enabled.",
  ).nullish(),
  "disableTcpStateTracking": z.boolean().describe(
    "Specifies whether the network interface is disabled for tcp state tracking.",
  ).nullish(),
  "enableFpga": z.boolean().describe(
    "Specifies whether the network interface is FPGA networking-enabled.",
  ).nullish(),
  "enableIPForwarding": z.boolean().describe(
    "Whether IP forwarding enabled on this NIC.",
  ).nullish(),
  "networkSecurityGroup": SubResource.describe("The network security group.")
    .nullish(),
  "dnsSettings": VirtualMachineNetworkInterfaceDnsSettingsConfiguration
    .describe("The dns settings to be applied on the network interfaces.")
    .nullish(),
  "ipConfigurations": z.array(VirtualMachineNetworkInterfaceIPConfiguration)
    .describe("Specifies the IP configurations of the network interface.")
    .nullish(),
  "dscpConfiguration": SubResource.describe(
    "The DSCP configuration for the network interface.",
  ).nullish(),
  "auxiliaryMode": z.string().describe(
    "Specifies whether the Auxiliary mode is enabled for the Network Interface resource.",
  ).nullish(),
  "auxiliarySku": z.string().describe(
    "Specifies whether the Auxiliary sku is enabled for the Network Interface resource.",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceConfiguration = z.looseObject({
  "name": z.string().describe("The network interface configuration name.")
    .nullish(),
  "properties": VirtualMachineNetworkInterfaceConfigurationProperties.describe(
    "Describes a virtual machine network profile's IP configuration.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Resource tags applied to the networkInterface address created by this NetworkInterfaceConfiguration",
  ).nullish(),
});

const NetworkProfile = z.looseObject({
  "networkInterfaces": z.array(NetworkInterfaceReference).describe(
    "Specifies the list of resource Ids for the network interfaces associated with the virtual machine.",
  ).nullish(),
  "networkApiVersion": z.string().describe(
    "specifies the Microsoft.Network API version used when creating networking resources in the Network Interface Configurations",
  ).nullish(),
  "networkInterfaceConfigurations": z.array(
    VirtualMachineNetworkInterfaceConfiguration,
  ).describe(
    "Specifies the networking configurations that will be used to create the virtual machine networking resources.",
  ).nullish(),
});

const UefiSettings = z.looseObject({
  "secureBootEnabled": z.boolean().describe(
    "Specifies whether secure boot should be enabled on the virtual machine. Minimum compute api-version: 2020-12-01.",
  ).nullish(),
  "vTpmEnabled": z.boolean().describe(
    "Specifies whether vTPM should be enabled on the virtual machine. Minimum compute api-version: 2020-12-01.",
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
    "Specifies the security settings like secure boot and vTPM used while creating the virtual machine. Minimum compute api-version: 2020-12-01.",
  ).nullish(),
  "encryptionAtHost": z.boolean().describe(
    "This property can be used by user in the request to enable or disable the Host Encryption for the virtual machine or virtual machine scale set. This will enable the encryption for all the disks including Resource/Temp disk at host itself. The default behavior is: The Encryption at host will be disabled unless this property is set to true for the resource.",
  ).nullish(),
  "securityType": z.string().describe(
    "Specifies the SecurityType of the virtual machine. It has to be set to any specified value to enable UefiSettings. The default behavior is: UefiSettings will not be enabled unless this property is set.",
  ).nullish(),
  "encryptionIdentity": EncryptionIdentity.describe(
    "Specifies the Managed Identity used by ADE to get access token for keyvault operations.",
  ).nullish(),
  "proxyAgentSettings": ProxyAgentSettings.describe(
    "Specifies ProxyAgent settings while creating the virtual machine. Minimum compute api-version: 2023-09-01.",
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

const TerminateNotificationProfile = z.looseObject({
  "notBeforeTimeout": z.string().describe(
    "Configurable length of time a Virtual Machine being deleted will have to potentially approve the Terminate Scheduled Event before the event is auto approved (timed out). The configuration must be specified in ISO 8601 format, the default value is 5 minutes (PT5M)",
  ).nullish(),
  "enable": z.boolean().describe(
    "Specifies whether the Terminate Scheduled event is enabled or disabled.",
  ).nullish(),
});

const OSImageNotificationProfile = z.looseObject({
  "notBeforeTimeout": z.string().describe(
    "Length of time a Virtual Machine being reimaged or having its OS upgraded will have to potentially approve the OS Image Scheduled Event before the event is auto approved (timed out). The configuration is specified in ISO 8601 format, and the value must be 15 minutes (PT15M)",
  ).nullish(),
  "enable": z.boolean().describe(
    "Specifies whether the OS Image Scheduled event is enabled or disabled.",
  ).nullish(),
});

const ScheduledEventsProfile = z.looseObject({
  "terminateNotificationProfile": TerminateNotificationProfile.describe(
    "Specifies Terminate Scheduled Event related configurations.",
  ).nullish(),
  "osImageNotificationProfile": OSImageNotificationProfile.describe(
    "Specifies OS Image Scheduled Event related configurations.",
  ).nullish(),
});

const CapacityReservationProfile = z.looseObject({
  "capacityReservationGroup": SubResource.describe(
    "Specifies the capacity reservation group resource id that should be used for allocating the virtual machine provided enough capacity has been reserved. Please refer to https://aka.ms/CapacityReservation for more details.",
  ).nullish(),
});

const VMGalleryApplication = z.looseObject({
  "tags": z.string().describe(
    "Optional, Specifies a passthrough value for more generic context.",
  ).nullish(),
  "order": z.number().int().describe(
    "Optional, Specifies the order in which the packages have to be installed",
  ).nullish(),
  "packageReferenceId": z.string().describe(
    "Specifies the GalleryApplicationVersion resource id on the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{application}/versions/{version}",
  ).nullish(),
  "configurationReference": z.string().describe(
    "Optional, Specifies the uri to an azure blob that will replace the default configuration for the package if provided",
  ).nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().describe(
    "Optional, If true, any failure for any operation in the VmApplication will fail the deployment",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "If set to true, when a new Gallery Application version is available in PIR/SIG, it will be automatically updated for the VM/VMSS",
  ).nullish(),
});

const ApplicationProfile = z.looseObject({
  "galleryApplications": z.array(VMGalleryApplication).describe(
    "Specifies the gallery applications that should be made available to the VM",
  ).nullish(),
});

const BulkActionVmExtensionProperties = z.looseObject({
  "forceUpdateTag": z.string().describe(
    "How the extension handler should be forced to update even if the extension configuration has not changed.",
  ).nullish(),
  "publisher": z.string().describe(
    "The name of the extension handler publisher.",
  ).nullish(),
  "type": z.string().describe(
    "Specifies the type of the extension; an example is 'CustomScriptExtension'.",
  ).nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the version of the script handler.",
  ).nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Indicates whether the extension should be automatically upgraded by the platform if there is a newer version of the extension available.",
  ).nullish(),
  "settings": z.record(z.string(), z.unknown().nullable()).describe(
    "JSON formatted public settings for the extension.",
  ).nullish(),
  "protectedSettings": z.record(z.string(), z.unknown().nullable()).meta({
    sensitive: true,
  }).describe(
    "The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.",
  ).nullish(),
  "suppressFailures": z.boolean().describe(
    "Indicates whether failures stemming from the extension will be suppressed (Operational failures such as not connecting to the VM will not be suppressed regardless of this value). The default is false.",
  ).nullish(),
  "protectedSettingsFromKeyVault": KeyVaultSecretReference.meta({
    sensitive: true,
  }).describe(
    "The extensions protected settings that are passed by reference, and consumed from key vault",
  ).nullish(),
  "provisionAfterExtensions": z.array(z.string()).describe(
    "Collection of extension names after which this extension needs to be provisioned.",
  ).nullish(),
});

const BulkactionVMExtension = z.looseObject({
  "name": z.string().describe("The name of the virtual machine extension.")
    .nullish(),
  "properties": BulkActionVmExtensionProperties.describe(
    "Properties of the virtual machine extension.",
  ).nullish(),
});

const BillingProfile = z.looseObject({
  "maxPrice": z.number().describe(
    "Specifies the maximum price, in US Dollars, you are willing to pay per hour for each Azure Spot virtual machine. This price is compared with the current Azure Spot price for the virtual machine size at create time, and the operation only succeeds if maxPrice is greater than the current Azure Spot price. It is also used to evict a virtual machine if the current Azure Spot price rises above it after creation. Possible values are any decimal value greater than zero, or -1 to indicate the default price is up-to on-demand and the virtual machine should not be evicted for price reasons. The default is -1 when not provided.",
  ).nullish(),
});

const BulkactionVMProperties = z.looseObject({
  "scheduledEventsPolicy": ScheduledEventsPolicy.describe(
    "Specifies Redeploy, Reboot and ScheduledEventsAdditionalPublishingTargets Scheduled Event related configurations for the virtual machine.",
  ).nullish(),
  "storageProfile": StorageProfile.describe(
    "Specifies the storage settings for the virtual machine disks.",
  ).nullish(),
  "hardwareProfile": HardwareProfile.describe(
    "Specifies the hardware profile for the virtual machine.",
  ).nullish(),
  "additionalCapabilities": AdditionalCapabilities.describe(
    "Specifies additional capabilities enabled or disabled on the virtual machine.",
  ).nullish(),
  "osProfile": OSProfile.describe(
    "Specifies the operating system settings used while creating the virtual machine. Some of the settings cannot be changed once VM is provisioned.",
  ).nullish(),
  "networkProfile": NetworkProfile.describe(
    "Specifies the network interfaces of the virtual machine.",
  ).nullish(),
  "securityProfile": SecurityProfile.describe(
    "Specifies the Security related profile settings for the virtual machine.",
  ).nullish(),
  "diagnosticsProfile": DiagnosticsProfile.describe(
    "Specifies the boot diagnostic settings state. Minimum compute api-version: 2015-06-15.",
  ).nullish(),
  "licenseType": z.string().describe(
    "Specifies that the image or disk that is being used was licensed on-premises. <br><br> Possible values for Windows Server operating system are: <br><br> Windows_Client <br><br> Windows_Server <br><br> Possible values for Linux Server operating system are: <br><br> RHEL_BYOS (for RHEL) <br><br> SLES_BYOS (for SUSE) <br><br> For more information, see [Azure Hybrid Use Benefit for Windows Server](https://docs.microsoft.com/azure/virtual-machines/windows/hybrid-use-benefit-licensing) <br><br> [Azure Hybrid Use Benefit for Linux Server](https://docs.microsoft.com/azure/virtual-machines/linux/azure-hybrid-benefit-linux) <br><br> Minimum api-version: 2015-06-15",
  ).nullish(),
  "extensionsTimeBudget": z.string().describe(
    "Specifies the time alloted for all extensions to start. The time duration should be between 15 minutes and 120 minutes (inclusive) and should be specified in ISO 8601 format. The default value is 90 minutes (PT1H30M). Minimum compute api-version: 2020-06-01.",
  ).nullish(),
  "scheduledEventsProfile": ScheduledEventsProfile.describe(
    "Specifies Scheduled Event related configurations.",
  ).nullish(),
  "userData": z.string().describe(
    "UserData for the VM, which must be base-64 encoded. Customer should not pass any secrets in here. Minimum compute api-version: 2021-03-01.",
  ).nullish(),
  "capacityReservation": CapacityReservationProfile.describe(
    "Specifies information about the capacity reservation that is used to allocate virtual machine. Minimum compute api-version: 2021-04-01.",
  ).nullish(),
  "applicationProfile": ApplicationProfile.describe(
    "Specifies the gallery applications that should be made available to the VM.",
  ).nullish(),
  "vmExtensions": z.array(BulkactionVMExtension).describe(
    "Virtual Machine Extensions Array to be applied to the Virtual Machines.",
  ).nullish(),
  "priority": z.string().describe(
    "Specifies the priority for the virtual machines. Mirrors the priority property on Microsoft.Compute/virtualMachines.",
  ).nullish(),
  "billingProfile": BillingProfile.describe(
    "Specifies the billing related details of the Azure Spot virtual machines. Mirrors the billingProfile property on Microsoft.Compute/virtualMachines. Only applies when priority is Spot.",
  ).nullish(),
  "evictionPolicy": z.string().describe(
    "Specifies the eviction policy for the Azure Spot virtual machines. Both Deallocate and Delete are supported. Mirrors the evictionPolicy property on Microsoft.Compute/virtualMachines. Only applies when priority is Spot.",
  ).nullish(),
});

const UserAssignedIdentitiesValue = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const VirtualMachineIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of virtual machine identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id associated with the virtual machine. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the virtual machine. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValue.nullable(),
  ).describe(
    "The list of user identities associated with the Virtual Machine. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const Plan = z.looseObject({
  "name": z.string().describe(
    "A user defined name of the 3rd Party Artifact that is being procured.",
  ).nullish(),
  "publisher": z.string().describe(
    "The publisher of the 3rd Party Artifact that is being bought. E.g. NewRelic",
  ).nullish(),
  "product": z.string().describe(
    "The 3rd Party artifact that is being procured. E.g. NewRelic. Product maps to the OfferID specified for the artifact at the time of Data Market onboarding.",
  ).nullish(),
  "promotionCode": z.string().describe(
    "A publisher provided promotion code as provisioned in Data Market for the said product/artifact.",
  ).nullish(),
  "version": z.string().describe("The version of the desired product/artifact.")
    .nullish(),
});

const BulkCreateCustomOverrideBase = z.looseObject({
  "virtualMachineProfile": BulkactionVMProperties.describe(
    "VM profile, the same shape as operation-level ComputeProfile.virtualMachineProfile. Overrides the operation-level VM profile.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags overriding the operation-level tags.",
  ).nullish(),
  "identity": VirtualMachineIdentity.describe(
    "Identity overriding the operation-level identity.",
  ).nullish(),
  "plan": Plan.describe("Plan overriding the operation-level plan.").nullish(),
  "extensions": z.array(BulkactionVMExtension).describe(
    "Extensions. When non-empty they replace the operation-level extensions; when omitted the operation-level extensions are inherited.",
  ).nullish(),
});

const BulkCreateCustomVmSizeProfile = z.looseObject({
  "name": z.string().describe(
    "The virtual machine SKU, for example `Standard_D2ads_v5`.",
  ).nullish(),
  "rank": z.number().int().describe(
    "The customer-defined priority rank for this virtual machine size.",
  ).nullish(),
  "override": BulkCreateCustomOverrideBase.describe(
    "Optional per-VM-size profile override applied to every VM the service assigns to this size. A size maps to many VMs, so virtualMachineName is not part of this shape. virtualMachineProfile is layered beneath any per-VM override; tags, identity, and plan are merged with the per-VM override, with the per-VM value winning.",
  ).nullish(),
});

const ComputeProfile = z.looseObject({
  "virtualMachineProfile": BulkactionVMProperties.describe(
    "Base Virtual Machine Profile Properties to be specified according to specification/compute/resource-manager/Microsoft.Compute/ComputeRP/stable/{computeApiVersion}/virtualMachine.json#/definitions/VirtualMachineProperties",
  ).nullish(),
  "extensions": z.array(BulkactionVMExtension).describe(
    "Virtual Machine Extensions Array to be specified according to specification/compute/resource-manager/Microsoft.Compute/ComputeRP/stable/{computeApiVersion}/virtualMachine.json#/definitions/VirtualMachineExtension",
  ).nullish(),
  "computeApiVersion": z.string().describe(
    "Specifies the Microsoft.Compute API version to use when creating underlying Virtual Machines. The default value will be the latest supported computeApiVersion by LaunchBulkInstancesOperation.",
  ).nullish(),
});

const ZonePreference = z.looseObject({
  "zone": z.string().describe("The availability zone identifier.").nullish(),
  "rank": z.number().int().describe(
    "The customer-defined priority rank for this availability zone.",
  ).nullish(),
  "targetMaxCapacity": z.number().int().describe(
    "The maximum capacity to place in this zone. The sum across capped zones must not exceed the requested capacity, and when every zone preference is capped the sum must equal the requested capacity.",
  ).nullish(),
});

const BulkCreateCustomZoneAllocationPolicy = z.looseObject({
  "distributionStrategy": z.string().describe(
    "The distribution strategy for zone allocation. Defaults to BestEffortBalanced.",
  ).nullish(),
  "zonePreferences": z.array(ZonePreference).describe(
    "The zone preferences for allocation priority",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const Placement = z.looseObject({
  "zonePlacementPolicy": z.string().describe(
    "The policy used to select an availability zone.",
  ).nullish(),
  "includeZones": z.array(z.string()).describe(
    "The availability zones that Bulk Actions can select. When omitted, Bulk Actions can consider any supported zone in the region.",
  ).nullish(),
  "excludeZones": z.array(z.string()).describe(
    "The availability zones that Bulk Actions must not select.",
  ).nullish(),
});

const BulkCreateCustomOverride = z.looseObject({
  "virtualMachineName": z.string().describe(
    "ARM VM name for this VM. Optional; when omitted the name is generated from the prefix as {prefix}_{index}.",
  ).nullish(),
  "zone": z.string().describe(
    "The availability zone this VM is created in. Overrides the operation-level zones for this VM only. A null value does not override, so the VM is placed using the operation-level zones; an empty value does override and deploys this VM as a regional (non-zonal) VM.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location this VM is created in. Overrides the operation-level extendedLocation for this VM only; when omitted the VM inherits the operation-level extendedLocation.",
  ).nullish(),
  "placement": Placement.describe(
    "The placement constraints applied to this VM. Overrides the operation-level placement for this VM only; when omitted the VM inherits the operation-level placement.",
  ).nullish(),
  "virtualMachineProfile": BulkactionVMProperties.describe(
    "VM profile, the same shape as operation-level ComputeProfile.virtualMachineProfile. Overrides the operation-level VM profile.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags overriding the operation-level tags.",
  ).nullish(),
  "identity": VirtualMachineIdentity.describe(
    "Identity overriding the operation-level identity.",
  ).nullish(),
  "plan": Plan.describe("Plan overriding the operation-level plan.").nullish(),
  "extensions": z.array(BulkactionVMExtension).describe(
    "Extensions. When non-empty they replace the operation-level extensions; when omitted the operation-level extensions are inherited.",
  ).nullish(),
});

const BulkCreateCustomOverridesProfile = z.looseObject({
  "virtualMachineNamePrefix": z.string().describe(
    "Prefix used to build the ARM VM name ({prefix}_{index}) for overrides that omit a virtualMachineName. Required when any override is unnamed and rejected when every override is named.",
  ).nullish(),
  "overrides": z.array(BulkCreateCustomOverride).describe(
    "Per-VM overrides. The count is the VM count and must equal capacity. Each override maps to VM index i.",
  ).nullish(),
});

const RetryPolicy = z.looseObject({
  "retryCount": z.number().int().describe(
    "The maximum number of retry attempts.",
  ).nullish(),
  "retryWindowInMinutes": z.number().int().describe(
    "The period, in minutes, during which Bulk Actions can retry the operation.",
  ).nullish(),
  "onFailureAction": z.string().describe(
    "The operation that Bulk Actions attempts when the requested operation fails.",
  ).nullish(),
});

const CapacityRecommendationParameters = z.looseObject({
  "desiredLocations": z.array(z.string()).describe(
    "The list of desired Azure regions to be considered for the capacity recommendation",
  ).nullish(),
  "desiredSizes": z.array(z.string()).describe(
    "The list of desired VM sizes (SKUs) to be considered for the capacity recommendation",
  ).nullish(),
  "availabilityZones": z.boolean().describe(
    "Whether the capacity recommendation should be computed per availability zone",
  ).nullish(),
});

const ExecutionParameters = z.looseObject({
  "optimizationPreference": z.string().describe(
    "The preference used to optimize execution of the bulk action.",
  ).nullish(),
  "retryPolicy": RetryPolicy.describe("The retry settings for the bulk action.")
    .nullish(),
  "verifyVmAgentHealth": z.boolean().describe(
    "If true, Bulk Actions verifies the virtual machine guest agent health after a start operation. Setting this property to true for any other operation causes the request to fail.",
  ).nullish(),
  "capacityRecommendationParameters": CapacityRecommendationParameters.describe(
    "Capacity recommendation parameters for the request. When provided on an executeStart request, the service computes placement recommendations only if the VM fails to start due to an allocation failure; the recommendations for the desired sizes and locations are then surfaced in the operation's capacityRecommendation response.",
  ).nullish(),
  "additionalCreateParameters": z.record(z.string(), z.unknown().nullable())
    .describe("Additional configuration for Create.").nullish(),
});

const BulkCreateCustomProperties = z.looseObject({
  "createdTime": z.string().describe(
    "The UTC time the BulkCreateCustom resource was created.",
  ).nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "capacity": z.number().int().describe(
    "Total capacity to achieve. It can be in terms of VMs or vCPUs.",
  ).nullish(),
  "capacityType": z.string().describe(
    "Specifies capacity type for launching instances. It can be in terms of VMs or vCPUs.",
  ).nullish(),
  "minCapacity": z.number().int().describe(
    "The minimum capacity, expressed in units specified by capacityType, that Azure must be able to allocate for the request to proceed. If Azure cannot allocate at least this capacity with high confidence, the request is rejected with 409 Conflict (InsufficientCapacity) and no VMs are created. Otherwise, Azure allocates as much capacity as possible, up to the requested capacity. Must be greater than 0, less than capacity, and requires partialFulfillmentPolicy.mode to be Enabled.",
  ).nullish(),
  "partialFulfillmentPolicy": PartialFulfillmentPolicy.describe(
    "Controls how partial fulfillment is handled for a BulkCreateCustom request. When enabled, Azure creates only the VMs or vCPUs it has high confidence can be successfully allocated, instead of attempting the entire request and potentially returning allocation failures.",
  ).nullish(),
  "resources": z.array(BulkCreateCustomResource).describe(
    "The virtual machine resources resolved for the operation.",
  ).nullish(),
  "priorityProfile": BulkCreateCustomPriorityProfile.describe(
    "Configuration Options for Regular or Spot instances in BulkCreateCustom.",
  ).nullish(),
  "vmSizesProfile": z.array(BulkCreateCustomVmSizeProfile).describe(
    "List of VM sizes supported for BulkCreateCustom",
  ).nullish(),
  "computeProfile": ComputeProfile.describe(
    "Compute Profile to configure the Virtual Machines.",
  ).nullish(),
  "zoneAllocationPolicy": BulkCreateCustomZoneAllocationPolicy.describe(
    "Zone Allocation Policy for launching instances.",
  ).nullish(),
  "overridesProfile": BulkCreateCustomOverridesProfile.describe(
    "Per-VM overrides and the shared name prefix, specified when the operation is created.",
  ).nullish(),
  "executionParameters": ExecutionParameters.describe(
    "Extra parameters that control how the request is executed, including the retry policy.",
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

const LocationBasedBulkCreateCustom = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BulkCreateCustomProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "location": z.string().describe("The location name.").nullish(),
  "zones": z.array(z.string()).describe(
    "Zones in which the BulkCreateCustom is available",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the virtual machines created by the BulkCreateCustom operation.",
  ).nullish(),
  "placement": Placement.describe(
    "The availability zone placement constraints applied to the virtual machines created by the BulkCreateCustom operation.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "plan": Plan.describe("Details of the resource plan.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BulkCreateCustomPropertiesCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "placement": PlacementCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "plan": PlanCreate.nullish(),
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
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the location-bulk-create-custom (path parameter name).",
  ).optional(),
  "properties": BulkCreateCustomPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "Zones in which the BulkCreateCustom is available Set at create; cannot change.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the virtual machines created by the BulkCreateCustom operation. Set at create; cannot change.",
  ).nullish(),
  "placement": PlacementInput.describe(
    "The availability zone placement constraints applied to the virtual machines created by the BulkCreateCustom operation. Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "plan": PlanInput.describe("Details of the resource plan.").nullish(),
});

/** Swamp extension model for Microsoft.Compute/locations/bulkCreateCustom. Registered at `@swamp/azure/compute/location-bulk-create-custom`. */
export const model = {
  type: "@swamp/azure/compute/location-bulk-create-custom",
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
        "Microsoft.Compute/locations/bulkCreateCustom as last read from Azure",
      schema: LocationBasedBulkCreateCustom,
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
        "A location-bulk-create-custom found by list, named from its ARM ID",
      schema: LocationBasedBulkCreateCustom,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the location-bulk-create-custom, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an instance of BulkCreateCustoms.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-bulk-create-custom is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes BulkCreateCustoms.",
      arguments: z.object({
        "deleteInstances": z.boolean().describe(
          "When true, deletes all virtual machines created by this BulkAction Operation.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List location-bulk-create-custom resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "cancel": {
      description:
        "Cancels BulkCreateCustom instances that have not yet launched.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "virtualMachinesGetOperationStatus": {
      description:
        "Gets the operation status for virtual machines in a BulkCreateCustom operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["virtualMachinesGetOperationStatus"],
          "virtualMachinesGetOperationStatus",
          args,
          true,
        ),
    },
  },
};
