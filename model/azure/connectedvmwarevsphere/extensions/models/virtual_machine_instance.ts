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

// Auto-generated extension model for @swamp/azure/connectedvmwarevsphere/virtual-machine-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ConnectedVMwarevSphere/virtualMachineInstances.
 *
 * Retrieves information about a virtual machine instance.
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
      "/{resourceUri}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachineInstances/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachineInstances/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{resourceUri}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachineInstances/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceUri}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachineInstances/default",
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
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachineInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
    ],
  },
  "vmInstanceHybridIdentityMetadataList": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachineInstances/default/hybridIdentityMetadata",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachineInstances/default/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachineInstances/default/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachineInstances/default/stop",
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
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ConnectedVMwarevSphere",
    "resourceType": "virtualMachineInstances",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachineInstances/default",
    "pathParams": {
      "resourceUri": "resourceUri",
    },
    "knownApiVersions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2023-10-01",
        null,
      ],
      [
        "properties.placementProfile",
        "2023-10-01",
        null,
      ],
      [
        "properties.placementProfile.resourcePoolId",
        "2023-10-01",
        null,
      ],
      [
        "properties.placementProfile.clusterId",
        "2023-10-01",
        null,
      ],
      [
        "properties.placementProfile.hostId",
        "2023-10-01",
        null,
      ],
      [
        "properties.placementProfile.datastoreId",
        "2023-10-01",
        null,
      ],
      [
        "properties.osProfile",
        "2023-10-01",
        null,
      ],
      [
        "properties.osProfile.computerName",
        "2023-10-01",
        null,
      ],
      [
        "properties.osProfile.adminUsername",
        "2023-10-01",
        null,
      ],
      [
        "properties.osProfile.adminPassword",
        "2023-10-01",
        null,
      ],
      [
        "properties.osProfile.guestId",
        "2023-10-01",
        null,
      ],
      [
        "properties.osProfile.osType",
        "2023-10-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration",
        "2023-12-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.fullName",
        "2023-12-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.orgName",
        "2023-12-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.domainName",
        "2023-12-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.domainUsername",
        "2023-12-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.domainUserPassword",
        "2023-12-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.workGroupName",
        "2023-12-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.productId",
        "2023-12-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.autoLogon",
        "2023-12-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.autoLogonCount",
        "2023-12-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.timeZone",
        "2023-12-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.firstLogonCommands",
        "2023-12-01",
        null,
      ],
      [
        "properties.hardwareProfile",
        "2023-10-01",
        null,
      ],
      [
        "properties.hardwareProfile.memorySizeMB",
        "2023-10-01",
        null,
      ],
      [
        "properties.hardwareProfile.numCPUs",
        "2023-10-01",
        null,
      ],
      [
        "properties.hardwareProfile.numCoresPerSocket",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].name",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].networkId",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].nicType",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].powerOnBoot",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].deviceKey",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].ipSettings",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].ipSettings.allocationMethod",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].ipSettings.dnsServers",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].ipSettings.gateway",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].ipSettings.ipAddress",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].ipSettings.subnetMask",
        "2023-10-01",
        null,
      ],
      [
        "properties.storageProfile",
        "2023-10-01",
        null,
      ],
      [
        "properties.storageProfile.disks",
        "2023-10-01",
        null,
      ],
      [
        "properties.storageProfile.disks[].name",
        "2023-10-01",
        null,
      ],
      [
        "properties.storageProfile.disks[].diskSizeGB",
        "2023-10-01",
        null,
      ],
      [
        "properties.storageProfile.disks[].deviceKey",
        "2023-10-01",
        null,
      ],
      [
        "properties.storageProfile.disks[].diskMode",
        "2023-10-01",
        null,
      ],
      [
        "properties.storageProfile.disks[].controllerKey",
        "2023-10-01",
        null,
      ],
      [
        "properties.storageProfile.disks[].unitNumber",
        "2023-10-01",
        null,
      ],
      [
        "properties.storageProfile.disks[].deviceName",
        "2023-10-01",
        null,
      ],
      [
        "properties.storageProfile.disks[].diskType",
        "2023-10-01",
        null,
      ],
      [
        "properties.securityProfile",
        "2023-10-01",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings",
        "2023-10-01",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.secureBootEnabled",
        "2023-10-01",
        null,
      ],
      [
        "properties.infrastructureProfile",
        "2023-10-01",
        null,
      ],
      [
        "properties.infrastructureProfile.templateId",
        "2023-10-01",
        null,
      ],
      [
        "properties.infrastructureProfile.vCenterId",
        "2023-10-01",
        null,
      ],
      [
        "properties.infrastructureProfile.inventoryItemId",
        "2023-10-01",
        null,
      ],
      [
        "properties.infrastructureProfile.smbiosUuid",
        "2023-10-01",
        null,
      ],
      [
        "properties.infrastructureProfile.firmwareType",
        "2023-10-01",
        null,
      ],
      [
        "extendedLocation",
        "2023-10-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2023-10-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2023-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PlacementProfileInput = z.object({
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

const WindowsConfigurationInput = z.object({
  "fullName": z.string().describe("Sets full name of the owner of the vm.")
    .nullish(),
  "orgName": z.string().describe(
    "Sets org name to which the owner of the vm belongs.",
  ).nullish(),
  "domainName": z.string().describe("Sets domain name that vm should join.")
    .nullish(),
  "domainUsername": z.string().describe("Sets domain username.").nullish(),
  "domainUserPassword": z.string().meta({ sensitive: true }).describe(
    "Sets domain user password.",
  ).nullish(),
  "workGroupName": z.string().describe(
    "Sets work group name that vm should join.",
  ).nullish(),
  "productId": z.string().describe("Sets product id of the vm.").nullish(),
  "autoLogon": z.boolean().describe(
    "Sets a value indicating whether auto logon is enabled.",
  ).nullish(),
  "autoLogonCount": z.number().int().describe("Sets auto logon count.")
    .nullish(),
  "timeZone": z.string().describe(
    'Specifies the time zone of the virtual machine. e.g. "Pacific Standard Time". Time zone name correspond to time zones listed at Microsoft Time Zone name values(https://learn.microsoft.com/en-us/previous-versions/windows/embedded/ms912391(v=winembedded.11)).',
  ).nullish(),
  "firstLogonCommands": z.array(z.string()).describe(
    "Sets first logon commands",
  ).nullish(),
});

const OsProfileForVMInstanceInput = z.object({
  "computerName": z.string().describe("Gets or sets computer name.").nullish(),
  "adminUsername": z.string().describe("Gets or sets administrator username.")
    .nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "Sets administrator password.",
  ).nullish(),
  "guestId": z.string().describe("Gets or sets the guestId.").nullish(),
  "osType": z.string().describe(
    "Gets or sets the type of the os. Known values: Windows, Linux, Other.",
  ).nullish(),
  "windowsConfiguration": WindowsConfigurationInput.describe(
    "Windows Configuration.",
  ).nullish(),
});

const HardwareProfileInput = z.object({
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

const NicIPSettingsInput = z.object({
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

const NetworkInterfaceInput = z.object({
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

const NetworkProfileInput = z.object({
  "networkInterfaces": z.array(NetworkInterfaceInput).describe(
    "Gets or sets the list of network interfaces associated with the virtual machine.",
  ).nullish(),
});

const VirtualDiskInput = z.object({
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

const StorageProfileInput = z.object({
  "disks": z.array(VirtualDiskInput).describe(
    "Gets or sets the list of virtual disks associated with the virtual machine.",
  ).nullish(),
});

const UefiSettingsInput = z.object({
  "secureBootEnabled": z.boolean().describe(
    "Specifies whether secure boot should be enabled on the virtual machine.",
  ).nullish(),
});

const SecurityProfileInput = z.object({
  "uefiSettings": UefiSettingsInput.describe(
    "Specifies the security settings like secure boot used while creating the virtual machine.",
  ).nullish(),
});

const InfrastructureProfileInput = z.object({
  "templateId": z.string().describe(
    "Gets or sets the ARM Id of the template resource to deploy the virtual machine.",
  ).nullish(),
  "vCenterId": z.string().describe(
    "Gets or sets the ARM Id of the vCenter resource in which this resource pool resides.",
  ).nullish(),
  "inventoryItemId": z.string().describe(
    "Gets or sets the inventory Item ID for the virtual machine.",
  ).nullish(),
  "smbiosUuid": z.string().describe("Gets or sets the SMBIOS UUID of the vm.")
    .nullish(),
  "firmwareType": z.string().describe("Firmware type Known values: bios, efi.")
    .nullish(),
});

const VirtualMachineInstancePropertiesInput = z.object({
  "placementProfile": PlacementProfileInput.describe("Placement properties.")
    .nullish(),
  "osProfile": OsProfileForVMInstanceInput.describe("OS properties.").nullish(),
  "hardwareProfile": HardwareProfileInput.describe("Hardware properties.")
    .nullish(),
  "networkProfile": NetworkProfileInput.describe("Network properties.")
    .nullish(),
  "storageProfile": StorageProfileInput.describe("Storage properties.")
    .nullish(),
  "securityProfile": SecurityProfileInput.describe("Gets the security profile.")
    .nullish(),
  "infrastructureProfile": InfrastructureProfileInput.describe(
    "Gets the infrastructure profile.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "type": z.string().describe("The extended location type.").nullish(),
  "name": z.string().describe("The extended location name.").nullish(),
});

const NetworkInterfaceUpdateInput = z.object({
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

const VirtualDiskUpdateInput = z.object({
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

const WindowsConfigurationCreate: z.ZodType = z.object({
  "fullName": z.string().nullish(),
  "orgName": z.string().nullish(),
  "domainName": z.string().nullish(),
  "domainUsername": z.string().nullish(),
  "domainUserPassword": z.string().nullish(),
  "workGroupName": z.string().nullish(),
  "productId": z.string().nullish(),
  "autoLogon": z.boolean().nullish(),
  "autoLogonCount": z.number().int().nullish(),
  "timeZone": z.string().nullish(),
  "firstLogonCommands": z.array(z.string()).nullish(),
});

const OsProfileForVMInstanceCreate: z.ZodType = z.object({
  "computerName": z.string().nullish(),
  "adminUsername": z.string().nullish(),
  "adminPassword": z.string().nullish(),
  "guestId": z.string().nullish(),
  "osType": z.string().nullish(),
  "windowsConfiguration": WindowsConfigurationCreate.nullish(),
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

const UefiSettingsCreate: z.ZodType = z.object({
  "secureBootEnabled": z.boolean().nullish(),
});

const SecurityProfileCreate: z.ZodType = z.object({
  "uefiSettings": UefiSettingsCreate.nullish(),
});

const InfrastructureProfileCreate: z.ZodType = z.object({
  "templateId": z.string().nullish(),
  "vCenterId": z.string().nullish(),
  "inventoryItemId": z.string().nullish(),
  "smbiosUuid": z.string().nullish(),
  "firmwareType": z.string().nullish(),
});

const VirtualMachineInstancePropertiesCreate: z.ZodType = z.object({
  "placementProfile": PlacementProfileCreate.nullish(),
  "osProfile": OsProfileForVMInstanceCreate.nullish(),
  "hardwareProfile": HardwareProfileCreate.nullish(),
  "networkProfile": NetworkProfileCreate.nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "securityProfile": SecurityProfileCreate.nullish(),
  "infrastructureProfile": InfrastructureProfileCreate.nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
});

const HardwareProfileUpdate: z.ZodType = z.object({
  "memorySizeMB": z.number().int().nullish(),
  "numCPUs": z.number().int().nullish(),
  "numCoresPerSocket": z.number().int().nullish(),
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

const VirtualMachineInstanceUpdatePropertiesUpdate: z.ZodType = z.object({
  "hardwareProfile": HardwareProfileUpdate.nullish(),
  "storageProfile": StorageProfileUpdateUpdate.nullish(),
  "networkProfile": NetworkProfileUpdateUpdate.nullish(),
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

const PlacementProfile = z.looseObject({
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

const WindowsConfiguration = z.looseObject({
  "fullName": z.string().describe("Sets full name of the owner of the vm.")
    .nullish(),
  "orgName": z.string().describe(
    "Sets org name to which the owner of the vm belongs.",
  ).nullish(),
  "domainName": z.string().describe("Sets domain name that vm should join.")
    .nullish(),
  "domainUsername": z.string().describe("Sets domain username.").nullish(),
  "domainUserPassword": z.string().meta({ sensitive: true }).describe(
    "Sets domain user password.",
  ).nullish(),
  "workGroupName": z.string().describe(
    "Sets work group name that vm should join.",
  ).nullish(),
  "productId": z.string().describe("Sets product id of the vm.").nullish(),
  "autoLogon": z.boolean().describe(
    "Sets a value indicating whether auto logon is enabled.",
  ).nullish(),
  "autoLogonCount": z.number().int().describe("Sets auto logon count.")
    .nullish(),
  "timeZone": z.string().describe(
    'Specifies the time zone of the virtual machine. e.g. "Pacific Standard Time". Time zone name correspond to time zones listed at Microsoft Time Zone name values(https://learn.microsoft.com/en-us/previous-versions/windows/embedded/ms912391(v=winembedded.11)).',
  ).nullish(),
  "firstLogonCommands": z.array(z.string()).describe(
    "Sets first logon commands",
  ).nullish(),
});

const OsProfileForVMInstance = z.looseObject({
  "computerName": z.string().describe("Gets or sets computer name.").nullish(),
  "adminUsername": z.string().describe("Gets or sets administrator username.")
    .nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "Sets administrator password.",
  ).nullish(),
  "guestId": z.string().describe("Gets or sets the guestId.").nullish(),
  "osType": z.string().describe("Gets or sets the type of the os.").nullish(),
  "osSku": z.string().describe("Gets or sets os sku.").nullish(),
  "toolsRunningStatus": z.string().describe(
    "Gets or sets the current running status of VMware Tools running in the guest operating system.",
  ).nullish(),
  "toolsVersionStatus": z.string().describe(
    "Gets or sets the current version status of VMware Tools installed in the guest operating system.",
  ).nullish(),
  "toolsVersion": z.string().describe(
    "Gets or sets the current version of VMware Tools.",
  ).nullish(),
  "windowsConfiguration": WindowsConfiguration.describe(
    "Windows Configuration.",
  ).nullish(),
});

const HardwareProfile = z.looseObject({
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

const NicIPAddressSettings = z.looseObject({
  "allocationMethod": z.string().describe(
    "Gets the ip address allocation method.",
  ).nullish(),
  "ipAddress": z.string().describe("Gets the ip address for the nic.")
    .nullish(),
  "subnetMask": z.string().describe("Gets the mask.").nullish(),
});

const NicIPSettings = z.looseObject({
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

const NetworkInterface = z.looseObject({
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

const NetworkProfile = z.looseObject({
  "networkInterfaces": z.array(NetworkInterface).describe(
    "Gets or sets the list of network interfaces associated with the virtual machine.",
  ).nullish(),
});

const VirtualDisk = z.looseObject({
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

const VirtualSCSIController = z.looseObject({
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

const StorageProfile = z.looseObject({
  "disks": z.array(VirtualDisk).describe(
    "Gets or sets the list of virtual disks associated with the virtual machine.",
  ).nullish(),
  "scsiControllers": z.array(VirtualSCSIController).describe(
    "Gets or sets the list of virtual SCSI controllers associated with the virtual machine.",
  ).nullish(),
});

const UefiSettings = z.looseObject({
  "secureBootEnabled": z.boolean().describe(
    "Specifies whether secure boot should be enabled on the virtual machine.",
  ).nullish(),
});

const SecurityProfile = z.looseObject({
  "uefiSettings": UefiSettings.describe(
    "Specifies the security settings like secure boot used while creating the virtual machine.",
  ).nullish(),
});

const InfrastructureProfile = z.looseObject({
  "templateId": z.string().describe(
    "Gets or sets the ARM Id of the template resource to deploy the virtual machine.",
  ).nullish(),
  "vCenterId": z.string().describe(
    "Gets or sets the ARM Id of the vCenter resource in which this resource pool resides.",
  ).nullish(),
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
  "customResourceName": z.string().describe(
    "Gets the name of the corresponding resource in Kubernetes.",
  ).nullish(),
});

const ResourceStatus = z.looseObject({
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

const VirtualMachineInstanceProperties = z.looseObject({
  "placementProfile": PlacementProfile.describe("Placement properties.")
    .nullish(),
  "osProfile": OsProfileForVMInstance.describe("OS properties.").nullish(),
  "hardwareProfile": HardwareProfile.describe("Hardware properties.").nullish(),
  "networkProfile": NetworkProfile.describe("Network properties.").nullish(),
  "storageProfile": StorageProfile.describe("Storage properties.").nullish(),
  "securityProfile": SecurityProfile.describe("Gets the security profile.")
    .nullish(),
  "infrastructureProfile": InfrastructureProfile.describe(
    "Gets the infrastructure profile.",
  ).nullish(),
  "powerState": z.string().describe(
    "Gets the power state of the virtual machine.",
  ).nullish(),
  "statuses": z.array(ResourceStatus).describe(
    "The resource status information.",
  ).nullish(),
  "provisioningState": z.string().describe("Gets the provisioning state.")
    .nullish(),
  "resourceUid": z.string().describe(
    "Gets or sets a unique identifier for the vm resource.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "type": z.string().describe("The extended location type.").nullish(),
  "name": z.string().describe("The extended location name.").nullish(),
});

const VirtualMachineInstance = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": VirtualMachineInstanceProperties.describe(
    "Resource properties.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Gets or sets the extended location.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": VirtualMachineInstancePropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": VirtualMachineInstanceUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "resourceUri": z.string().describe(
    "Resource ID this virtual-machine-instance applies to (path parameter resourceUri).",
  ).optional(),
  "properties": z.object({
    "placementProfile": PlacementProfileInput.describe("Placement properties.")
      .nullish(),
    "osProfile": OsProfileForVMInstanceInput.describe("OS properties.")
      .nullish(),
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
    "securityProfile": SecurityProfileInput.describe(
      "Gets the security profile.",
    ).nullish(),
    "infrastructureProfile": InfrastructureProfileInput.describe(
      "Gets the infrastructure profile.",
    ).nullish(),
  }).describe("Resource properties.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Gets or sets the extended location.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ConnectedVMwarevSphere/virtualMachineInstances. Registered at `@swamp/azure/connectedvmwarevsphere/virtual-machine-instance`. */
export const model = {
  type: "@swamp/azure/connectedvmwarevsphere/virtual-machine-instance",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ConnectedVMwarevSphere/virtualMachineInstances as last read from Azure",
      schema: VirtualMachineInstance,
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
        "A virtual-machine-instance found by list, named from its ARM ID",
      schema: VirtualMachineInstance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-machine-instance, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves information about a virtual machine instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-machine-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation to update a virtual machine instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete a virtual machine instance.",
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
        "List virtual-machine-instance resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "vmInstanceHybridIdentityMetadataList": {
      description:
        "Returns the list of HybridIdentityMetadata of the given vm.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["vmInstanceHybridIdentityMetadataList"],
          "vmInstanceHybridIdentityMetadataList",
          args,
          false,
        ),
    },
    "restart": {
      description: "The operation to restart a virtual machine instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "start": {
      description: "The operation to start a virtual machine instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description:
        "The operation to power off (stop) a virtual machine instance.",
      arguments: z.object({
        "skipShutdown": z.boolean().describe(
          "Gets or sets a value indicating whether to request non-graceful VM shutdown. True value for this flag indicates non-graceful shutdown whereas false indicates otherwise. Defaults to false.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
  },
};
