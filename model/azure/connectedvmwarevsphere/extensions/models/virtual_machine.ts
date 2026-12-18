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

// Auto-generated extension model for @swamp/azure/connectedvmwarevsphere/virtual-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ConnectedVMwarevSphere/virtualMachines.
 *
 * Implements virtual machine GET method.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines/{virtualMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines/{virtualMachineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines/{virtualMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines/{virtualMachineName}",
    "lro": true,
    "query": [
      {
        "arg": "deleteFromHost",
        "wire": "deleteFromHost",
      },
      {
        "arg": "force",
        "wire": "force",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "assessPatches": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines/{virtualMachineName}/assessPatches",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
    ],
  },
  "installPatches": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines/{virtualMachineName}/installPatches",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "maximumDuration",
        "wire": "maximumDuration",
      },
      {
        "arg": "rebootSetting",
        "wire": "rebootSetting",
      },
      {
        "arg": "windowsParameters",
        "wire": "windowsParameters",
      },
      {
        "arg": "linuxParameters",
        "wire": "linuxParameters",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines/{virtualMachineName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines/{virtualMachineName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines/{virtualMachineName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "skipShutdown",
        "wire": "skipShutdown",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "upgradeExtensions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines/{virtualMachineName}/upgradeExtensions",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "extensionTargets",
        "wire": "extensionTargets",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-03-01-preview",
      "2022-07-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ConnectedVMwarevSphere",
    "resourceType": "virtualMachines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines/{virtualMachineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualMachineName": "name",
    },
    "knownApiVersions": [
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.osProfile.guestId",
        "2022-01-10-preview",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration",
        "2022-01-10-preview",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.patchSettings",
        "2022-01-10-preview",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.patchSettings.assessmentMode",
        "2022-01-10-preview",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.patchSettings.patchMode",
        "2022-01-10-preview",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration",
        "2022-01-10-preview",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.patchSettings",
        "2022-01-10-preview",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.patchSettings.assessmentMode",
        "2022-01-10-preview",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.patchSettings.patchMode",
        "2022-01-10-preview",
        null,
      ],
      [
        "properties.guestAgentProfile.clientPublicKey",
        "2022-07-15-preview",
        null,
      ],
      [
        "properties.securityProfile",
        "2022-01-10-preview",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings",
        "2022-01-10-preview",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.secureBootEnabled",
        "2022-01-10-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PlacementProfileInput: z.ZodType = z.object({
  "resourcePoolId": z.string().describe(
    "Gets or sets the ARM Id of the resourcePool resource on which this virtual machine will deploy.",
  ).nullish(),
  "clusterId": z.string().describe(
    "Gets or sets the ARM Id of the cluster resource on which this virtual machine will deploy.",
  ).nullish(),
  "hostId": z.string().describe(
    "Gets or sets the ARM Id of the host resource on which this virtual machine will deploy.",
  ).nullish(),
  "datastoreId": z.string().describe(
    "Gets or sets the ARM Id of the datastore resource on which the data for the virtual machine will be kept.",
  ).nullish(),
});

const PatchSettingsInput: z.ZodType = z.object({
  "assessmentMode": z.string().describe("Specifies the assessment mode.")
    .nullish(),
  "patchMode": z.string().describe("Specifies the patch mode.").nullish(),
});

const OsProfileInput: z.ZodType = z.object({
  "computerName": z.string().describe("Gets or sets computer name.").nullish(),
  "adminUsername": z.string().describe("Gets or sets administrator username.")
    .nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "Gets or sets administrator password.",
  ).nullish(),
  "guestId": z.string().describe("Gets or sets the guestId.").nullish(),
  "osType": z.string().describe(
    "Gets or sets the type of the os. Known values: Windows, Linux, Other.",
  ).nullish(),
  "windowsConfiguration": z.object({
    "patchSettings": PatchSettingsInput.describe(
      "Specifies the patch settings.",
    ).nullish(),
  }).describe("Specifies the windows configuration for update management.")
    .nullish(),
  "linuxConfiguration": z.object({
    "patchSettings": PatchSettingsInput.describe(
      "Specifies the patch settings.",
    ).nullish(),
  }).describe("Specifies the linux configuration for update management.")
    .nullish(),
});

const HardwareProfileInput: z.ZodType = z.object({
  "memorySizeMB": z.number().int().describe(
    "Gets or sets memory size in MBs for the vm.",
  ).nullish(),
  "numCPUs": z.number().int().describe(
    "Gets or sets the number of vCPUs for the vm.",
  ).nullish(),
  "numCoresPerSocket": z.number().int().describe(
    "Gets or sets the number of cores per socket for the vm. Defaults to 1 if unspecified.",
  ).nullish(),
});

const NicIPSettingsInput: z.ZodType = z.object({
  "allocationMethod": z.string().describe(
    "Gets or sets the nic allocation method. Known values: unset, dynamic, static, linklayer, random, other.",
  ).nullish(),
  "dnsServers": z.array(z.string()).describe("Gets or sets the dns servers.")
    .nullish(),
  "gateway": z.array(z.string()).describe("Gets or sets the gateway.")
    .nullish(),
  "ipAddress": z.string().describe("Gets or sets the ip address for the nic.")
    .nullish(),
  "subnetMask": z.string().describe("Gets or sets the mask.").nullish(),
});

const NetworkInterfaceInput: z.ZodType = z.object({
  "name": z.string().describe("Gets or sets the name of the network interface.")
    .nullish(),
  "networkId": z.string().describe(
    "Gets or sets the ARM Id of the network resource to connect the virtual machine.",
  ).nullish(),
  "nicType": z.string().describe(
    "NIC type Known values: vmxnet3, vmxnet2, vmxnet, e1000, e1000e, pcnet32.",
  ).nullish(),
  "powerOnBoot": z.string().describe(
    "Gets or sets the power on boot. Known values: enabled, disabled.",
  ).nullish(),
  "deviceKey": z.number().int().describe("Gets or sets the device key value.")
    .nullish(),
  "ipSettings": NicIPSettingsInput.describe("Gets or sets the ipsettings.")
    .nullish(),
});

const NetworkProfileInput: z.ZodType = z.object({
  "networkInterfaces": z.array(NetworkInterfaceInput).describe(
    "Gets or sets the list of network interfaces associated with the virtual machine.",
  ).nullish(),
});

const VirtualDiskInput: z.ZodType = z.object({
  "name": z.string().describe("Gets or sets the name of the virtual disk.")
    .nullish(),
  "diskSizeGB": z.number().int().describe("Gets or sets the disk total size.")
    .nullish(),
  "deviceKey": z.number().int().describe("Gets or sets the device key value.")
    .nullish(),
  "diskMode": z.string().describe(
    "Gets or sets the disk mode. Known values: persistent, independent_persistent, independent_nonpersistent.",
  ).nullish(),
  "controllerKey": z.number().int().describe("Gets or sets the controller id.")
    .nullish(),
  "unitNumber": z.number().int().describe(
    "Gets or sets the unit number of the disk on the controller.",
  ).nullish(),
  "deviceName": z.string().describe("Gets or sets the device name.").nullish(),
  "diskType": z.string().describe(
    "Gets or sets the disk backing type. Known values: flat, pmem, rawphysical, rawvirtual, sparse, sesparse, unknown.",
  ).nullish(),
});

const StorageProfileInput: z.ZodType = z.object({
  "disks": z.array(VirtualDiskInput).describe(
    "Gets or sets the list of virtual disks associated with the virtual machine.",
  ).nullish(),
});

const GuestAgentProfileInput: z.ZodType = z.object({
  "clientPublicKey": z.string().describe(
    "Gets or sets the Public Key provided by the client for enabling guest management.",
  ).nullish(),
});

const UefiSettingsInput: z.ZodType = z.object({
  "secureBootEnabled": z.boolean().describe(
    "Specifies whether secure boot should be enabled on the virtual machine.",
  ).nullish(),
});

const SecurityProfileInput: z.ZodType = z.object({
  "uefiSettings": UefiSettingsInput.describe(
    "Specifies the security settings like secure boot used while creating the virtual machine.",
  ).nullish(),
});

const VirtualMachinePropertiesInput: z.ZodType = z.object({
  "resourcePoolId": z.string().describe(
    "Gets or sets the ARM Id of the resourcePool resource on which this virtual machine will\r\ndeploy.",
  ).nullish(),
  "templateId": z.string().describe(
    "Gets or sets the ARM Id of the template resource to deploy the virtual machine.",
  ).nullish(),
  "vCenterId": z.string().describe(
    "Gets or sets the ARM Id of the vCenter resource in which this resource pool resides.",
  ).nullish(),
  "placementProfile": PlacementProfileInput.describe("Placement properties.")
    .nullish(),
  "osProfile": OsProfileInput.describe("OS properties.").nullish(),
  "hardwareProfile": HardwareProfileInput.describe("Hardware properties.")
    .nullish(),
  "networkProfile": NetworkProfileInput.describe("Network properties.")
    .nullish(),
  "storageProfile": StorageProfileInput.describe("Storage properties.")
    .nullish(),
  "guestAgentProfile": GuestAgentProfileInput.describe(
    "Guest agent status properties.",
  ).nullish(),
  "securityProfile": SecurityProfileInput.describe("Gets the security profile.")
    .nullish(),
  "moRefId": z.string().describe(
    "Gets or sets the vCenter MoRef (Managed Object Reference) ID for the virtual machine.",
  ).nullish(),
  "inventoryItemId": z.string().describe(
    "Gets or sets the inventory Item ID for the virtual machine.",
  ).nullish(),
  "smbiosUuid": z.string().describe("Gets or sets the SMBIOS UUID of the vm.")
    .nullish(),
  "firmwareType": z.string().describe("Firmware type Known values: bios, efi.")
    .nullish(),
});

const ExtendedLocationInput: z.ZodType = z.object({
  "type": z.string().describe("The extended location type.").nullish(),
  "name": z.string().describe("The extended location name.").nullish(),
});

const IdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of managed service identity. Known values: None, SystemAssigned.",
  ),
});

const NetworkInterfaceUpdateInput: z.ZodType = z.object({
  "name": z.string().describe("Gets or sets the name of the network interface.")
    .nullish(),
  "networkId": z.string().describe(
    "Gets or sets the ARM Id of the network resource to connect the virtual machine.",
  ).nullish(),
  "nicType": z.string().describe(
    "NIC type Known values: vmxnet3, vmxnet2, vmxnet, e1000, e1000e, pcnet32.",
  ).nullish(),
  "powerOnBoot": z.string().describe(
    "Gets or sets the power on boot. Known values: enabled, disabled.",
  ).nullish(),
  "deviceKey": z.number().int().describe("Gets or sets the device key value.")
    .nullish(),
});

const VirtualDiskUpdateInput: z.ZodType = z.object({
  "name": z.string().describe("Gets or sets the name of the virtual disk.")
    .nullish(),
  "diskSizeGB": z.number().int().describe("Gets or sets the disk total size.")
    .nullish(),
  "deviceKey": z.number().int().describe("Gets or sets the device key value.")
    .nullish(),
  "diskMode": z.string().describe(
    "Gets or sets the disk mode. Known values: persistent, independent_persistent, independent_nonpersistent.",
  ).nullish(),
  "controllerKey": z.number().int().describe("Gets or sets the controller id.")
    .nullish(),
  "unitNumber": z.number().int().describe(
    "Gets or sets the unit number of the disk on the controller.",
  ).nullish(),
  "deviceName": z.string().describe("Gets or sets the device name.").nullish(),
  "diskType": z.string().describe(
    "Gets or sets the disk backing type. Known values: flat, pmem, rawphysical, rawvirtual, sparse, sesparse, unknown.",
  ).nullish(),
});

const PlacementProfileCreate: z.ZodType = z.object({
  "resourcePoolId": z.string().nullish(),
  "clusterId": z.string().nullish(),
  "hostId": z.string().nullish(),
  "datastoreId": z.string().nullish(),
});

const PatchSettingsCreate: z.ZodType = z.object({
  "assessmentMode": z.string().nullish(),
  "patchMode": z.string().nullish(),
});

const OsProfileCreate: z.ZodType = z.object({
  "computerName": z.string().nullish(),
  "adminUsername": z.string().nullish(),
  "adminPassword": z.string().nullish(),
  "guestId": z.string().nullish(),
  "osType": z.string().nullish(),
  "windowsConfiguration": z.object({
    "patchSettings": PatchSettingsCreate.nullish(),
  }).nullish(),
  "linuxConfiguration": z.object({
    "patchSettings": PatchSettingsCreate.nullish(),
  }).nullish(),
});

const HardwareProfileCreate: z.ZodType = z.object({
  "memorySizeMB": z.number().int().nullish(),
  "numCPUs": z.number().int().nullish(),
  "numCoresPerSocket": z.number().int().nullish(),
});

const NicIPSettingsCreate: z.ZodType = z.object({
  "allocationMethod": z.string().nullish(),
  "dnsServers": z.array(z.string()).nullish(),
  "gateway": z.array(z.string()).nullish(),
  "ipAddress": z.string().nullish(),
  "subnetMask": z.string().nullish(),
});

const NetworkInterfaceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "networkId": z.string().nullish(),
  "nicType": z.string().nullish(),
  "powerOnBoot": z.string().nullish(),
  "deviceKey": z.number().int().nullish(),
  "ipSettings": NicIPSettingsCreate.nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "networkInterfaces": z.array(NetworkInterfaceCreate).nullish(),
});

const VirtualDiskCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "deviceKey": z.number().int().nullish(),
  "diskMode": z.string().nullish(),
  "controllerKey": z.number().int().nullish(),
  "unitNumber": z.number().int().nullish(),
  "deviceName": z.string().nullish(),
  "diskType": z.string().nullish(),
});

const StorageProfileCreate: z.ZodType = z.object({
  "disks": z.array(VirtualDiskCreate).nullish(),
});

const GuestAgentProfileCreate: z.ZodType = z.object({
  "clientPublicKey": z.string().nullish(),
});

const UefiSettingsCreate: z.ZodType = z.object({
  "secureBootEnabled": z.boolean().nullish(),
});

const SecurityProfileCreate: z.ZodType = z.object({
  "uefiSettings": UefiSettingsCreate.nullish(),
});

const VirtualMachinePropertiesCreate: z.ZodType = z.object({
  "resourcePoolId": z.string().nullish(),
  "templateId": z.string().nullish(),
  "vCenterId": z.string().nullish(),
  "placementProfile": PlacementProfileCreate.nullish(),
  "osProfile": OsProfileCreate.nullish(),
  "hardwareProfile": HardwareProfileCreate.nullish(),
  "networkProfile": NetworkProfileCreate.nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "guestAgentProfile": GuestAgentProfileCreate.nullish(),
  "securityProfile": SecurityProfileCreate.nullish(),
  "moRefId": z.string().nullish(),
  "inventoryItemId": z.string().nullish(),
  "smbiosUuid": z.string().nullish(),
  "firmwareType": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const HardwareProfileUpdate: z.ZodType = z.object({
  "memorySizeMB": z.number().int().nullish(),
  "numCPUs": z.number().int().nullish(),
  "numCoresPerSocket": z.number().int().nullish(),
});

const PatchSettingsUpdate: z.ZodType = z.object({
  "assessmentMode": z.string().nullish(),
  "patchMode": z.string().nullish(),
});

const OsProfileUpdateUpdate: z.ZodType = z.object({
  "windowsConfiguration": z.object({
    "patchSettings": PatchSettingsUpdate.nullish(),
  }).nullish(),
  "linuxConfiguration": z.object({
    "patchSettings": PatchSettingsUpdate.nullish(),
  }).nullish(),
});

const VirtualDiskUpdateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "deviceKey": z.number().int().nullish(),
  "diskMode": z.string().nullish(),
  "controllerKey": z.number().int().nullish(),
  "unitNumber": z.number().int().nullish(),
  "deviceName": z.string().nullish(),
  "diskType": z.string().nullish(),
});

const StorageProfileUpdateUpdate: z.ZodType = z.object({
  "disks": z.array(VirtualDiskUpdateUpdate).nullish(),
});

const NetworkInterfaceUpdateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "networkId": z.string().nullish(),
  "nicType": z.string().nullish(),
  "powerOnBoot": z.string().nullish(),
  "deviceKey": z.number().int().nullish(),
});

const NetworkProfileUpdateUpdate: z.ZodType = z.object({
  "networkInterfaces": z.array(NetworkInterfaceUpdateUpdate).nullish(),
});

const GuestAgentProfileUpdateUpdate: z.ZodType = z.object({
  "clientPublicKey": z.string().nullish(),
});

const VirtualMachineUpdatePropertiesUpdate: z.ZodType = z.object({
  "hardwareProfile": HardwareProfileUpdate.nullish(),
  "osProfile": OsProfileUpdateUpdate.nullish(),
  "storageProfile": StorageProfileUpdateUpdate.nullish(),
  "networkProfile": NetworkProfileUpdateUpdate.nullish(),
  "guestAgentProfile": GuestAgentProfileUpdateUpdate.nullish(),
});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const WindowsParametersInput: z.ZodType = z.object({
  "classificationsToInclude": z.array(z.string()).describe(
    "The update classifications to select when installing patches for Windows.",
  ).nullish(),
  "kbNumbersToInclude": z.array(z.string()).describe(
    "Kbs to include in the patch operation",
  ).nullish(),
  "kbNumbersToExclude": z.array(z.string()).describe(
    "Kbs to exclude in the patch operation",
  ).nullish(),
  "excludeKbsRequiringReboot": z.boolean().describe(
    "Filters out Kbs that don't have an InstallationRebootBehavior of 'NeverReboots' when this is set to true.",
  ).nullish(),
  "maxPatchPublishDate": z.string().describe(
    "This is used to install patches that were published on or before this given max published date.",
  ).nullish(),
});

const LinuxParametersInput: z.ZodType = z.object({
  "classificationsToInclude": z.array(z.string()).describe(
    "The update classifications to select when installing patches for Linux.",
  ).nullish(),
  "packageNameMasksToInclude": z.array(z.string()).describe(
    "packages to include in the patch operation. Format: packageName_packageVersion",
  ).nullish(),
  "packageNameMasksToExclude": z.array(z.string()).describe(
    "packages to exclude in the patch operation. Format: packageName_packageVersion",
  ).nullish(),
});

const ExtensionTargetPropertiesInput: z.ZodType = z.object({
  "targetVersion": z.string().describe(
    "Properties for the specified Extension to Upgrade.",
  ).nullish(),
});

const PlacementProfile: z.ZodType = z.looseObject({
  "resourcePoolId": z.string().describe(
    "Gets or sets the ARM Id of the resourcePool resource on which this virtual machine will deploy.",
  ).nullish(),
  "clusterId": z.string().describe(
    "Gets or sets the ARM Id of the cluster resource on which this virtual machine will deploy.",
  ).nullish(),
  "hostId": z.string().describe(
    "Gets or sets the ARM Id of the host resource on which this virtual machine will deploy.",
  ).nullish(),
  "datastoreId": z.string().describe(
    "Gets or sets the ARM Id of the datastore resource on which the data for the virtual machine will be kept.",
  ).nullish(),
});

const PatchSettings: z.ZodType = z.looseObject({
  "assessmentMode": z.string().describe("Specifies the assessment mode.")
    .nullish(),
  "patchMode": z.string().describe("Specifies the patch mode.").nullish(),
});

const OsProfile: z.ZodType = z.looseObject({
  "computerName": z.string().describe("Gets or sets computer name.").nullish(),
  "adminUsername": z.string().describe("Gets or sets administrator username.")
    .nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "Gets or sets administrator password.",
  ).nullish(),
  "guestId": z.string().describe("Gets or sets the guestId.").nullish(),
  "allowExtensionOperations": z.boolean().describe(
    "Gets or sets a value indicating whether the VM is ready for extension operations.",
  ).nullish(),
  "osType": z.string().describe("Gets or sets the type of the os.").nullish(),
  "osName": z.string().describe("Gets or sets os name.").nullish(),
  "toolsRunningStatus": z.string().describe(
    "Gets or sets the current running status of VMware Tools running in the guest operating system.",
  ).nullish(),
  "toolsVersionStatus": z.string().describe(
    "Gets or sets the current version status of VMware Tools installed in the guest operating system.",
  ).nullish(),
  "toolsVersion": z.string().describe(
    "Gets or sets the current version of VMware Tools.",
  ).nullish(),
  "windowsConfiguration": z.looseObject({
    "patchSettings": PatchSettings.describe("Specifies the patch settings.")
      .nullish(),
  }).describe("Specifies the windows configuration for update management.")
    .nullish(),
  "linuxConfiguration": z.looseObject({
    "patchSettings": PatchSettings.describe("Specifies the patch settings.")
      .nullish(),
  }).describe("Specifies the linux configuration for update management.")
    .nullish(),
});

const HardwareProfile: z.ZodType = z.looseObject({
  "memorySizeMB": z.number().int().describe(
    "Gets or sets memory size in MBs for the vm.",
  ).nullish(),
  "numCPUs": z.number().int().describe(
    "Gets or sets the number of vCPUs for the vm.",
  ).nullish(),
  "numCoresPerSocket": z.number().int().describe(
    "Gets or sets the number of cores per socket for the vm. Defaults to 1 if unspecified.",
  ).nullish(),
  "cpuHotAddEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether virtual processors can be added while this virtual machine is running.",
  ).nullish(),
  "cpuHotRemoveEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether virtual processors can be removed while this virtual machine is running.",
  ).nullish(),
  "memoryHotAddEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether memory can be added while this virtual machine is running.",
  ).nullish(),
});

const NicIPAddressSettings: z.ZodType = z.looseObject({
  "allocationMethod": z.string().describe(
    "Gets the ip address allocation method.",
  ).nullish(),
  "ipAddress": z.string().describe("Gets the ip address for the nic.")
    .nullish(),
  "subnetMask": z.string().describe("Gets the mask.").nullish(),
});

const NicIPSettings: z.ZodType = z.looseObject({
  "allocationMethod": z.string().describe(
    "Gets or sets the nic allocation method.",
  ).nullish(),
  "dnsServers": z.array(z.string()).describe("Gets or sets the dns servers.")
    .nullish(),
  "gateway": z.array(z.string()).describe("Gets or sets the gateway.")
    .nullish(),
  "ipAddress": z.string().describe("Gets or sets the ip address for the nic.")
    .nullish(),
  "subnetMask": z.string().describe("Gets or sets the mask.").nullish(),
  "primaryWinsServer": z.string().describe("Gets or sets the primary server.")
    .nullish(),
  "secondaryWinsServer": z.string().describe(
    "Gets or sets the secondary server.",
  ).nullish(),
  "ipAddressInfo": z.array(NicIPAddressSettings).describe(
    "Gets or sets the IP address information being reported for this NIC. This contains the same IPv4 information above plus IPV6 information.",
  ).nullish(),
});

const NetworkInterface: z.ZodType = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the network interface.")
    .nullish(),
  "label": z.string().describe(
    "Gets or sets the label of the virtual network in vCenter that the nic is connected to.",
  ).nullish(),
  "ipAddresses": z.array(z.string()).describe(
    "Gets or sets the nic ip addresses.",
  ).nullish(),
  "macAddress": z.string().describe("Gets or sets the NIC MAC address.")
    .nullish(),
  "networkId": z.string().describe(
    "Gets or sets the ARM Id of the network resource to connect the virtual machine.",
  ).nullish(),
  "nicType": z.string().describe("NIC type").nullish(),
  "powerOnBoot": z.string().describe("Gets or sets the power on boot.")
    .nullish(),
  "networkMoRefId": z.string().describe(
    "Gets or sets the vCenter MoRef (Managed Object Reference) ID of the virtual network\r\nthat the nic is connected to.",
  ).nullish(),
  "networkMoName": z.string().describe(
    "Gets or sets the name of the virtual network in vCenter that the nic is connected to.",
  ).nullish(),
  "deviceKey": z.number().int().describe("Gets or sets the device key value.")
    .nullish(),
  "ipSettings": NicIPSettings.describe("Gets or sets the ipsettings.")
    .nullish(),
});

const NetworkProfile: z.ZodType = z.looseObject({
  "networkInterfaces": z.array(NetworkInterface).describe(
    "Gets or sets the list of network interfaces associated with the virtual machine.",
  ).nullish(),
});

const VirtualDisk: z.ZodType = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the virtual disk.")
    .nullish(),
  "label": z.string().describe(
    "Gets or sets the label of the virtual disk in vCenter.",
  ).nullish(),
  "diskObjectId": z.string().describe("Gets or sets the disk object id.")
    .nullish(),
  "diskSizeGB": z.number().int().describe("Gets or sets the disk total size.")
    .nullish(),
  "deviceKey": z.number().int().describe("Gets or sets the device key value.")
    .nullish(),
  "diskMode": z.string().describe("Gets or sets the disk mode.").nullish(),
  "controllerKey": z.number().int().describe("Gets or sets the controller id.")
    .nullish(),
  "unitNumber": z.number().int().describe(
    "Gets or sets the unit number of the disk on the controller.",
  ).nullish(),
  "deviceName": z.string().describe("Gets or sets the device name.").nullish(),
  "diskType": z.string().describe("Gets or sets the disk backing type.")
    .nullish(),
});

const VirtualSCSIController: z.ZodType = z.looseObject({
  "type": z.string().describe("Gets or sets the controller type.").nullish(),
  "controllerKey": z.number().int().describe(
    "Gets or sets the key of the controller.",
  ).nullish(),
  "busNumber": z.number().int().describe(
    "Gets or sets the bus number of the controller.",
  ).nullish(),
  "scsiCtlrUnitNumber": z.number().int().describe(
    "Gets or sets the SCSI controller unit number.",
  ).nullish(),
  "sharing": z.string().describe("Gets or sets the sharing mode.").nullish(),
});

const StorageProfile: z.ZodType = z.looseObject({
  "disks": z.array(VirtualDisk).describe(
    "Gets or sets the list of virtual disks associated with the virtual machine.",
  ).nullish(),
  "scsiControllers": z.array(VirtualSCSIController).describe(
    "Gets or sets the list of virtual SCSI controllers associated with the virtual machine.",
  ).nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const GuestAgentProfile: z.ZodType = z.looseObject({
  "vmUuid": z.string().describe("Specifies the VM's unique SMBIOS ID.")
    .nullish(),
  "status": z.string().describe("The status of the hybrid machine agent.")
    .nullish(),
  "lastStatusChange": z.string().describe("The time of the last status change.")
    .nullish(),
  "clientPublicKey": z.string().describe(
    "Gets or sets the Public Key provided by the client for enabling guest management.",
  ).nullish(),
  "mssqlDiscovered": z.string().describe(
    "Specifies whether any MS SQL instance is discovered on the machine.",
  ).nullish(),
  "agentVersion": z.string().describe("The hybrid machine agent full version.")
    .nullish(),
  "errorDetails": z.array(ErrorDetail).describe(
    "Details about the error state.",
  ).nullish(),
});

const UefiSettings: z.ZodType = z.looseObject({
  "secureBootEnabled": z.boolean().describe(
    "Specifies whether secure boot should be enabled on the virtual machine.",
  ).nullish(),
});

const SecurityProfile: z.ZodType = z.looseObject({
  "uefiSettings": UefiSettings.describe(
    "Specifies the security settings like secure boot used while creating the virtual machine.",
  ).nullish(),
});

const ResourceStatus: z.ZodType = z.looseObject({
  "type": z.string().describe("The type of the condition.").nullish(),
  "status": z.string().describe("Status of the condition.").nullish(),
  "reason": z.string().describe("The reason for the condition's status.")
    .nullish(),
  "message": z.string().describe(
    "A human readable message indicating details about the status.",
  ).nullish(),
  "severity": z.string().describe(
    "Severity with which to treat failures of this type of condition.",
  ).nullish(),
  "lastUpdatedAt": z.string().describe(
    "The last update time for this condition.",
  ).nullish(),
});

const VirtualMachineProperties: z.ZodType = z.looseObject({
  "resourcePoolId": z.string().describe(
    "Gets or sets the ARM Id of the resourcePool resource on which this virtual machine will\r\ndeploy.",
  ).nullish(),
  "templateId": z.string().describe(
    "Gets or sets the ARM Id of the template resource to deploy the virtual machine.",
  ).nullish(),
  "vCenterId": z.string().describe(
    "Gets or sets the ARM Id of the vCenter resource in which this resource pool resides.",
  ).nullish(),
  "placementProfile": PlacementProfile.describe("Placement properties.")
    .nullish(),
  "osProfile": OsProfile.describe("OS properties.").nullish(),
  "hardwareProfile": HardwareProfile.describe("Hardware properties.").nullish(),
  "networkProfile": NetworkProfile.describe("Network properties.").nullish(),
  "storageProfile": StorageProfile.describe("Storage properties.").nullish(),
  "guestAgentProfile": GuestAgentProfile.describe(
    "Guest agent status properties.",
  ).nullish(),
  "securityProfile": SecurityProfile.describe("Gets the security profile.")
    .nullish(),
  "moRefId": z.string().describe(
    "Gets or sets the vCenter MoRef (Managed Object Reference) ID for the virtual machine.",
  ).nullish(),
  "inventoryItemId": z.string().describe(
    "Gets or sets the inventory Item ID for the virtual machine.",
  ).nullish(),
  "moName": z.string().describe(
    "Gets or sets the vCenter Managed Object name for the virtual machine.",
  ).nullish(),
  "folderPath": z.string().describe("Gets or sets the folder path of the vm.")
    .nullish(),
  "instanceUuid": z.string().describe(
    "Gets or sets the instance uuid of the vm.",
  ).nullish(),
  "smbiosUuid": z.string().describe("Gets or sets the SMBIOS UUID of the vm.")
    .nullish(),
  "firmwareType": z.string().describe("Firmware type").nullish(),
  "powerState": z.string().describe(
    "Gets the power state of the virtual machine.",
  ).nullish(),
  "customResourceName": z.string().describe(
    "Gets the name of the corresponding resource in Kubernetes.",
  ).nullish(),
  "uuid": z.string().describe(
    "Gets or sets a unique identifier for this resource.",
  ).nullish(),
  "statuses": z.array(ResourceStatus).describe(
    "The resource status information.",
  ).nullish(),
  "provisioningState": z.string().describe("Gets the provisioning state.")
    .nullish(),
  "vmId": z.string().describe(
    "Gets or sets a unique identifier for the vm resource.",
  ).nullish(),
});

const ExtendedLocation: z.ZodType = z.looseObject({
  "type": z.string().describe("The extended location type.").nullish(),
  "name": z.string().describe("The extended location name.").nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const Identity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of managed service identity.",
  ).nullish(),
  "tenantId": z.string().describe("The tenant of managed service identity.")
    .nullish(),
  "type": z.string().describe("The type of managed service identity.")
    .nullish(),
});

const VirtualMachine: z.ZodType = z.looseObject({
  "properties": VirtualMachineProperties.describe("Resource properties.")
    .nullish(),
  "location": z.string().describe("Gets or sets the location.").nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Gets or sets the extended location.",
  ).nullish(),
  "systemData": SystemData.describe("The system data.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the Resource tags.",
  ).nullish(),
  "name": z.string().describe("Gets or sets the name.").nullish(),
  "id": z.string().describe("Gets or sets the Id.").nullish(),
  "type": z.string().describe("Gets or sets the type of the resource.")
    .nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value.",
  ).nullish(),
  "identity": Identity.describe("The identity of the resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": VirtualMachinePropertiesCreate.nullish(),
  "location": z.string().nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "kind": z.string().nullish(),
  "identity": IdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": VirtualMachineUpdatePropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": IdentityUpdate.nullish(),
});

const REQUIRED: string[] = ["properties", "location"];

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
    "Name of the virtual-machine (path parameter virtualMachineName).",
  ).optional(),
  "properties": z.object({
    "resourcePoolId": z.string().describe(
      "Gets or sets the ARM Id of the resourcePool resource on which this virtual machine will\r\ndeploy.",
    ).nullish(),
    "templateId": z.string().describe(
      "Gets or sets the ARM Id of the template resource to deploy the virtual machine.",
    ).nullish(),
    "vCenterId": z.string().describe(
      "Gets or sets the ARM Id of the vCenter resource in which this resource pool resides.",
    ).nullish(),
    "placementProfile": PlacementProfileInput.describe("Placement properties.")
      .nullish(),
    "osProfile": z.object({
      "computerName": z.string().describe("Gets or sets computer name.")
        .nullish(),
      "adminUsername": z.string().describe(
        "Gets or sets administrator username.",
      ).nullish(),
      "adminPassword": z.string().meta({ sensitive: true }).describe(
        "Gets or sets administrator password.",
      ).nullish(),
      "guestId": z.string().describe("Gets or sets the guestId.").nullish(),
      "osType": z.string().describe(
        "Gets or sets the type of the os. Known values: Windows, Linux, Other.",
      ).nullish(),
      "windowsConfiguration": z.object({
        "patchSettings": PatchSettingsInput.describe(
          "Specifies the patch settings.",
        ).nullish(),
      }).describe("Specifies the windows configuration for update management.")
        .nullish(),
      "linuxConfiguration": z.object({
        "patchSettings": PatchSettingsInput.describe(
          "Specifies the patch settings.",
        ).nullish(),
      }).describe("Specifies the linux configuration for update management.")
        .nullish(),
    }).describe("OS properties.").nullish(),
    "hardwareProfile": HardwareProfileInput.describe("Hardware properties.")
      .nullish(),
    "networkProfile": z.object({
      "networkInterfaces": z.union([
        z.array(NetworkInterfaceInput),
        z.array(NetworkInterfaceUpdateInput),
      ]).describe(
        "Gets or sets the list of network interfaces associated with the virtual machine.",
      ).nullish(),
    }).describe("Network properties.").nullish(),
    "storageProfile": z.object({
      "disks": z.union([
        z.array(VirtualDiskInput),
        z.array(VirtualDiskUpdateInput),
      ]).describe(
        "Gets or sets the list of virtual disks associated with the virtual machine.",
      ).nullish(),
    }).describe("Storage properties.").nullish(),
    "guestAgentProfile": z.object({
      "clientPublicKey": z.string().describe(
        "Gets or sets the Public Key provided by the client for enabling guest management.",
      ).nullish(),
    }).describe("Guest agent status properties.").nullish(),
    "securityProfile": SecurityProfileInput.describe(
      "Gets the security profile.",
    ).nullish(),
    "moRefId": z.string().describe(
      "Gets or sets the vCenter MoRef (Managed Object Reference) ID for the virtual machine.",
    ).nullish(),
    "inventoryItemId": z.string().describe(
      "Gets or sets the inventory Item ID for the virtual machine.",
    ).nullish(),
    "smbiosUuid": z.string().describe("Gets or sets the SMBIOS UUID of the vm.")
      .nullish(),
    "firmwareType": z.string().describe(
      "Firmware type Known values: bios, efi.",
    ).nullish(),
  }).describe("Resource properties.").nullish(),
  "location": z.string().describe(
    "Gets or sets the location. Set at create; cannot change.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Gets or sets the extended location.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the Resource tags.",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value.",
  ).nullish(),
  "identity": IdentityInput.describe("The identity of the resource.").nullish(),
});

/** Swamp extension model for Microsoft.ConnectedVMwarevSphere/virtualMachines. Registered at `@swamp/azure/connectedvmwarevsphere/virtual-machine`. */
export const model = {
  type: "@swamp/azure/connectedvmwarevsphere/virtual-machine",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ConnectedVMwarevSphere/virtualMachines as last read from Azure",
      schema: VirtualMachine,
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
      description: "A virtual-machine found by list, named from its ARM ID",
      schema: VirtualMachine,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-machine, or converge it to the definition (PUT is idempotent).",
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
      description: "Implements virtual machine GET method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-machine is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "API to update certain properties of the virtual machine resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Implements virtual machine DELETE method.",
      arguments: z.object({
        "deleteFromHost": z.boolean().describe(
          "Whether to delete the VM from the vCenter.",
        ).optional(),
        "force": z.boolean().describe("Whether force delete was specified.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-machine resources; each is stored as an item named from its ARM ID. Operations: list, listAll.",
      arguments: z.object({
        listOperation: z.enum(["list", "listAll"]).default("list")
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
    "assessPatches": {
      description:
        "The operation to assess patches on a vSphere VMware machine identity in Azure.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["assessPatches"],
          "assessPatches",
          args,
          true,
        ),
    },
    "installPatches": {
      description:
        "The operation to install patches on a vSphere VMware machine identity in Azure.",
      arguments: z.object({
        "maximumDuration": z.string().describe(
          "Specifies the maximum amount of time that the operation will run. It must be an ISO 8601-compliant duration string such as PT4H (4 hours)",
        ).nullish(),
        "rebootSetting": z.string().describe(
          "Defines when it is acceptable to reboot a VM during a software update operation. Known values: IfRequired, Never, Always.",
        ).nullish(),
        "windowsParameters": WindowsParametersInput.describe(
          "Input for InstallPatches on a Windows VM, as directly received by the API",
        ).nullish(),
        "linuxParameters": LinuxParametersInput.describe(
          "Input for InstallPatches on a Linux VM, as directly received by the API",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["installPatches"],
          "installPatches",
          args,
          true,
        ),
    },
    "restart": {
      description: "Restart virtual machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "start": {
      description: "Start virtual machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Stop virtual machine.",
      arguments: z.object({
        "skipShutdown": z.boolean().describe(
          "Gets or sets a value indicating whether to request non-graceful VM shutdown. True value for this flag indicates non-graceful shutdown whereas false indicates otherwise. Defaults to false.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "upgradeExtensions": {
      description: "The operation to Upgrade Machine Extensions.",
      arguments: z.object({
        "extensionTargets": z.record(
          z.string(),
          ExtensionTargetPropertiesInput.nullable(),
        ).describe("Describes the Extension Target Properties.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["upgradeExtensions"],
          "upgradeExtensions",
          args,
          true,
        ),
    },
  },
};
