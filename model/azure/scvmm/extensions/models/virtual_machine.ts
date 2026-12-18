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

// Auto-generated extension model for @swamp/azure/scvmm/virtual-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ScVmm/virtualMachines.
 *
 * Implements VirtualMachine GET method.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/virtualMachines/{virtualMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/virtualMachines/{virtualMachineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/virtualMachines/{virtualMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/virtualMachines/{virtualMachineName}",
    "lro": true,
    "query": [
      {
        "arg": "retain",
        "wire": "retain",
      },
      {
        "arg": "force",
        "wire": "force",
      },
      {
        "arg": "deleteFromHost",
        "wire": "deleteFromHost",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/virtualMachines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ScVmm/virtualMachines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "createCheckpoint": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/virtualMachines/{virtualMachineName}/createCheckpoint",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "description",
        "wire": "description",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "deleteCheckpoint": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/virtualMachines/{virtualMachineName}/deleteCheckpoint",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/virtualMachines/{virtualMachineName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "restoreCheckpoint": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/virtualMachines/{virtualMachineName}/restoreCheckpoint",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/virtualMachines/{virtualMachineName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/virtualMachines/{virtualMachineName}/stop",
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
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ScVmm",
    "resourceType": "virtualMachines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/virtualMachines/{virtualMachineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualMachineName": "name",
    },
    "knownApiVersions": [
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
    "fieldVersions": [
      [
        "properties.guestAgentProfile",
        "2022-05-21-preview",
        null,
      ],
      [
        "properties.guestAgentProfile.clientPublicKey",
        "2022-05-21-preview",
        null,
      ],
      [
        "identity",
        "2022-05-21-preview",
        null,
      ],
      [
        "identity.type",
        "2022-05-21-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CheckpointInput: z.ZodType = z.object({
  "parentCheckpointID": z.string().describe(
    "Gets ID of parent of the checkpoint.",
  ).nullish(),
  "checkpointID": z.string().describe("Gets ID of the checkpoint.").nullish(),
  "name": z.string().describe("Gets name of the checkpoint.").nullish(),
  "description": z.string().describe("Gets description of the checkpoint.")
    .nullish(),
});

const OsProfileInput: z.ZodType = z.object({
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "Admin password of the virtual machine.",
  ).nullish(),
  "computerName": z.string().describe("Gets or sets computer name.").nullish(),
});

const HardwareProfileInput: z.ZodType = z.object({
  "memoryMB": z.number().int().describe(
    "MemoryMB is the size of a virtual machine's memory, in MB.",
  ).nullish(),
  "cpuCount": z.number().int().describe(
    "Gets or sets the number of vCPUs for the vm.",
  ).nullish(),
  "limitCpuForMigration": z.string().describe(
    "Gets or sets a value indicating whether to enable processor compatibility mode for live migration of VMs. Known values: false, true.",
  ).nullish(),
  "dynamicMemoryEnabled": z.string().describe(
    "Gets or sets a value indicating whether to enable dynamic memory or not. Known values: false, true.",
  ).nullish(),
  "dynamicMemoryMaxMB": z.number().int().describe(
    "Gets or sets the max dynamic memory for the vm.",
  ).nullish(),
  "dynamicMemoryMinMB": z.number().int().describe(
    "Gets or sets the min dynamic memory for the vm.",
  ).nullish(),
  "isHighlyAvailable": z.string().describe("Gets highly available property.")
    .nullish(),
});

const NetworkInterfacesInput: z.ZodType = z.object({
  "name": z.string().describe("Gets or sets the name of the network interface.")
    .nullish(),
  "macAddress": z.string().describe("Gets or sets the nic MAC address.")
    .nullish(),
  "virtualNetworkId": z.string().describe(
    "Gets or sets the ARM Id of the Microsoft.ScVmm/virtualNetwork resource to connect the nic.",
  ).nullish(),
  "ipv4AddressType": z.string().describe(
    "Gets or sets the ipv4 address type. Known values: Dynamic, Static.",
  ).nullish(),
  "ipv6AddressType": z.string().describe(
    "Gets or sets the ipv6 address type. Known values: Dynamic, Static.",
  ).nullish(),
  "macAddressType": z.string().describe(
    "Gets or sets the mac address type. Known values: Dynamic, Static.",
  ).nullish(),
  "nicId": z.string().describe("Gets or sets the nic id.").nullish(),
});

const NetworkProfileInput: z.ZodType = z.object({
  "networkInterfaces": z.array(NetworkInterfacesInput).describe(
    "Gets or sets the list of network interfaces associated with the virtual machine.",
  ).nullish(),
});

const StorageQoSPolicyDetailsInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the policy.").nullish(),
  "id": z.string().describe("The ID of the QoS policy.").nullish(),
});

const VirtualDiskInput: z.ZodType = z.object({
  "name": z.string().describe("Gets or sets the name of the disk.").nullish(),
  "diskId": z.string().describe("Gets or sets the disk id.").nullish(),
  "diskSizeGB": z.number().int().describe("Gets or sets the disk total size.")
    .nullish(),
  "bus": z.number().int().describe("Gets or sets the disk bus.").nullish(),
  "lun": z.number().int().describe("Gets or sets the disk lun.").nullish(),
  "busType": z.string().describe("Gets or sets the disk bus type.").nullish(),
  "vhdType": z.string().describe("Gets or sets the disk vhd type.").nullish(),
  "templateDiskId": z.string().describe(
    "Gets or sets the disk id in the template.",
  ).nullish(),
  "storageQoSPolicy": StorageQoSPolicyDetailsInput.describe(
    "The QoS policy for the disk.",
  ).nullish(),
  "createDiffDisk": z.string().describe(
    "Gets or sets a value indicating diff disk. Known values: false, true.",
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

const VirtualMachinePropertiesInput: z.ZodType = z.object({
  "inventoryItemId": z.string().describe(
    "Gets or sets the inventory Item ID for the resource.",
  ).nullish(),
  "vmmServerId": z.string().describe(
    "ARM Id of the vmmServer resource in which this resource resides.",
  ).nullish(),
  "cloudId": z.string().describe(
    "ARM Id of the cloud resource to use for deploying the vm.",
  ).nullish(),
  "templateId": z.string().describe(
    "ARM Id of the template resource to use for deploying the vm.",
  ).nullish(),
  "checkpointType": z.string().describe(
    "Type of checkpoint supported for the vm.",
  ).nullish(),
  "checkpoints": z.array(CheckpointInput).describe("Checkpoints in the vm.")
    .nullish(),
  "availabilitySets": z.array(z.object({
    "id": z.string().describe(
      "Gets the ARM Id of the microsoft.scvmm/availabilitySets resource.",
    ).nullish(),
    "name": z.string().describe(
      "Gets or sets the name of the availability set.",
    ).nullish(),
  })).describe("Availability Sets in vm.").nullish(),
  "osProfile": OsProfileInput.describe("OS properties.").nullish(),
  "hardwareProfile": HardwareProfileInput.describe("Hardware properties.")
    .nullish(),
  "networkProfile": NetworkProfileInput.describe("Network properties.")
    .nullish(),
  "storageProfile": StorageProfileInput.describe("Storage properties.")
    .nullish(),
  "vmName": z.string().describe("VMName is the name of VM on the SCVMM server.")
    .nullish(),
  "uuid": z.string().describe("Unique ID of the virtual machine.").nullish(),
  "generation": z.number().int().describe(
    "Gets or sets the generation for the vm.",
  ).nullish(),
  "guestAgentProfile": GuestAgentProfileInput.describe(
    "Guest agent status properties.",
  ).nullish(),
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

const NetworkInterfacesUpdateInput: z.ZodType = z.object({
  "name": z.string().describe("Gets or sets the name of the network interface.")
    .nullish(),
  "macAddress": z.string().describe("Gets or sets the nic MAC address.")
    .nullish(),
  "virtualNetworkId": z.string().describe(
    "Gets or sets the ARM Id of the Microsoft.ScVmm/virtualNetwork resource to connect the nic.",
  ).nullish(),
  "ipv4AddressType": z.string().describe(
    "Gets or sets the ipv4 address type. Known values: Dynamic, Static.",
  ).nullish(),
  "ipv6AddressType": z.string().describe(
    "Gets or sets the ipv6 address type. Known values: Dynamic, Static.",
  ).nullish(),
  "macAddressType": z.string().describe(
    "Gets or sets the mac address type. Known values: Dynamic, Static.",
  ).nullish(),
  "nicId": z.string().describe("Gets or sets the nic id.").nullish(),
});

const VirtualDiskUpdateInput: z.ZodType = z.object({
  "name": z.string().describe("Gets or sets the name of the disk.").nullish(),
  "diskId": z.string().describe("Gets or sets the disk id.").nullish(),
  "diskSizeGB": z.number().int().describe("Gets or sets the disk total size.")
    .nullish(),
  "bus": z.number().int().describe("Gets or sets the disk bus.").nullish(),
  "lun": z.number().int().describe("Gets or sets the disk lun.").nullish(),
  "busType": z.string().describe("Gets or sets the disk bus type.").nullish(),
  "vhdType": z.string().describe("Gets or sets the disk vhd type.").nullish(),
  "storageQoSPolicy": StorageQoSPolicyDetailsInput.describe(
    "The QoS policy for the disk.",
  ).nullish(),
});

const CheckpointCreate: z.ZodType = z.object({
  "parentCheckpointID": z.string().nullish(),
  "checkpointID": z.string().nullish(),
  "name": z.string().nullish(),
  "description": z.string().nullish(),
});

const OsProfileCreate: z.ZodType = z.object({
  "adminPassword": z.string().nullish(),
  "computerName": z.string().nullish(),
});

const HardwareProfileCreate: z.ZodType = z.object({
  "memoryMB": z.number().int().nullish(),
  "cpuCount": z.number().int().nullish(),
  "limitCpuForMigration": z.string().nullish(),
  "dynamicMemoryEnabled": z.string().nullish(),
  "dynamicMemoryMaxMB": z.number().int().nullish(),
  "dynamicMemoryMinMB": z.number().int().nullish(),
  "isHighlyAvailable": z.string().nullish(),
});

const NetworkInterfacesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "macAddress": z.string().nullish(),
  "virtualNetworkId": z.string().nullish(),
  "ipv4AddressType": z.string().nullish(),
  "ipv6AddressType": z.string().nullish(),
  "macAddressType": z.string().nullish(),
  "nicId": z.string().nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "networkInterfaces": z.array(NetworkInterfacesCreate).nullish(),
});

const StorageQoSPolicyDetailsCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "id": z.string().nullish(),
});

const VirtualDiskCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "diskId": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "bus": z.number().int().nullish(),
  "lun": z.number().int().nullish(),
  "busType": z.string().nullish(),
  "vhdType": z.string().nullish(),
  "templateDiskId": z.string().nullish(),
  "storageQoSPolicy": StorageQoSPolicyDetailsCreate.nullish(),
  "createDiffDisk": z.string().nullish(),
});

const StorageProfileCreate: z.ZodType = z.object({
  "disks": z.array(VirtualDiskCreate).nullish(),
});

const GuestAgentProfileCreate: z.ZodType = z.object({
  "clientPublicKey": z.string().nullish(),
});

const VirtualMachinePropertiesCreate: z.ZodType = z.object({
  "inventoryItemId": z.string().nullish(),
  "vmmServerId": z.string().nullish(),
  "cloudId": z.string().nullish(),
  "templateId": z.string().nullish(),
  "checkpointType": z.string().nullish(),
  "checkpoints": z.array(CheckpointCreate).nullish(),
  "availabilitySets": z.array(z.object({
    "id": z.string().nullish(),
    "name": z.string().nullish(),
  })).nullish(),
  "osProfile": OsProfileCreate.nullish(),
  "hardwareProfile": HardwareProfileCreate.nullish(),
  "networkProfile": NetworkProfileCreate.nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "vmName": z.string().nullish(),
  "uuid": z.string().nullish(),
  "generation": z.number().int().nullish(),
  "guestAgentProfile": GuestAgentProfileCreate.nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const HardwareProfileUpdateUpdate: z.ZodType = z.object({
  "memoryMB": z.number().int().nullish(),
  "cpuCount": z.number().int().nullish(),
  "limitCpuForMigration": z.string().nullish(),
  "dynamicMemoryEnabled": z.string().nullish(),
  "dynamicMemoryMaxMB": z.number().int().nullish(),
  "dynamicMemoryMinMB": z.number().int().nullish(),
});

const StorageQoSPolicyDetailsUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "id": z.string().nullish(),
});

const VirtualDiskUpdateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "diskId": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "bus": z.number().int().nullish(),
  "lun": z.number().int().nullish(),
  "busType": z.string().nullish(),
  "vhdType": z.string().nullish(),
  "storageQoSPolicy": StorageQoSPolicyDetailsUpdate.nullish(),
});

const StorageProfileUpdateUpdate: z.ZodType = z.object({
  "disks": z.array(VirtualDiskUpdateUpdate).nullish(),
});

const NetworkInterfacesUpdateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "macAddress": z.string().nullish(),
  "virtualNetworkId": z.string().nullish(),
  "ipv4AddressType": z.string().nullish(),
  "ipv6AddressType": z.string().nullish(),
  "macAddressType": z.string().nullish(),
  "nicId": z.string().nullish(),
});

const NetworkProfileUpdateUpdate: z.ZodType = z.object({
  "networkInterfaces": z.array(NetworkInterfacesUpdateUpdate).nullish(),
});

const VirtualMachineUpdatePropertiesUpdate: z.ZodType = z.object({
  "hardwareProfile": HardwareProfileUpdateUpdate.nullish(),
  "storageProfile": StorageProfileUpdateUpdate.nullish(),
  "networkProfile": NetworkProfileUpdateUpdate.nullish(),
  "availabilitySets": z.array(z.object({
    "id": z.string().nullish(),
    "name": z.string().nullish(),
  })).nullish(),
  "checkpointType": z.string().nullish(),
});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const Checkpoint: z.ZodType = z.looseObject({
  "parentCheckpointID": z.string().describe(
    "Gets ID of parent of the checkpoint.",
  ).nullish(),
  "checkpointID": z.string().describe("Gets ID of the checkpoint.").nullish(),
  "name": z.string().describe("Gets name of the checkpoint.").nullish(),
  "description": z.string().describe("Gets description of the checkpoint.")
    .nullish(),
});

const OsProfile: z.ZodType = z.looseObject({
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "Admin password of the virtual machine.",
  ).nullish(),
  "computerName": z.string().describe("Gets or sets computer name.").nullish(),
  "osType": z.string().describe("Gets or sets the type of the os.").nullish(),
  "osName": z.string().describe("Gets or sets os name.").nullish(),
});

const HardwareProfile: z.ZodType = z.looseObject({
  "memoryMB": z.number().int().describe(
    "MemoryMB is the size of a virtual machine's memory, in MB.",
  ).nullish(),
  "cpuCount": z.number().int().describe(
    "Gets or sets the number of vCPUs for the vm.",
  ).nullish(),
  "limitCpuForMigration": z.string().describe(
    "Gets or sets a value indicating whether to enable processor compatibility mode for live migration of VMs.",
  ).nullish(),
  "dynamicMemoryEnabled": z.string().describe(
    "Gets or sets a value indicating whether to enable dynamic memory or not.",
  ).nullish(),
  "dynamicMemoryMaxMB": z.number().int().describe(
    "Gets or sets the max dynamic memory for the vm.",
  ).nullish(),
  "dynamicMemoryMinMB": z.number().int().describe(
    "Gets or sets the min dynamic memory for the vm.",
  ).nullish(),
  "isHighlyAvailable": z.string().describe("Gets highly available property.")
    .nullish(),
});

const NetworkInterfaces: z.ZodType = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the network interface.")
    .nullish(),
  "displayName": z.string().describe(
    "Gets the display name of the network interface as shown in the vmmServer. This is the fallback label for a NIC when the name is not set.",
  ).nullish(),
  "ipv4Addresses": z.array(z.string()).describe(
    "Gets or sets the nic ipv4 addresses.",
  ).nullish(),
  "ipv6Addresses": z.array(z.string()).describe(
    "Gets or sets the nic ipv6 addresses.",
  ).nullish(),
  "macAddress": z.string().describe("Gets or sets the nic MAC address.")
    .nullish(),
  "virtualNetworkId": z.string().describe(
    "Gets or sets the ARM Id of the Microsoft.ScVmm/virtualNetwork resource to connect the nic.",
  ).nullish(),
  "networkName": z.string().describe(
    "Gets or sets the name of the virtual network in vmmServer that the nic is connected to.",
  ).nullish(),
  "ipv4AddressType": z.string().describe("Gets or sets the ipv4 address type.")
    .nullish(),
  "ipv6AddressType": z.string().describe("Gets or sets the ipv6 address type.")
    .nullish(),
  "macAddressType": z.string().describe("Gets or sets the mac address type.")
    .nullish(),
  "nicId": z.string().describe("Gets or sets the nic id.").nullish(),
});

const NetworkProfile: z.ZodType = z.looseObject({
  "networkInterfaces": z.array(NetworkInterfaces).describe(
    "Gets or sets the list of network interfaces associated with the virtual machine.",
  ).nullish(),
});

const StorageQoSPolicyDetails: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the policy.").nullish(),
  "id": z.string().describe("The ID of the QoS policy.").nullish(),
});

const VirtualDisk: z.ZodType = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the disk.").nullish(),
  "displayName": z.string().describe(
    "Gets the display name of the virtual disk as shown in the vmmServer. This is the fallback label for a disk when the name is not set.",
  ).nullish(),
  "diskId": z.string().describe("Gets or sets the disk id.").nullish(),
  "diskSizeGB": z.number().int().describe("Gets or sets the disk total size.")
    .nullish(),
  "maxDiskSizeGB": z.number().int().describe("Gets or sets the max disk size.")
    .nullish(),
  "bus": z.number().int().describe("Gets or sets the disk bus.").nullish(),
  "lun": z.number().int().describe("Gets or sets the disk lun.").nullish(),
  "busType": z.string().describe("Gets or sets the disk bus type.").nullish(),
  "vhdType": z.string().describe("Gets or sets the disk vhd type.").nullish(),
  "volumeType": z.string().describe("Gets or sets the disk volume type.")
    .nullish(),
  "vhdFormatType": z.string().describe("Gets the disk vhd format type.")
    .nullish(),
  "templateDiskId": z.string().describe(
    "Gets or sets the disk id in the template.",
  ).nullish(),
  "storageQoSPolicy": StorageQoSPolicyDetails.describe(
    "The QoS policy for the disk.",
  ).nullish(),
  "createDiffDisk": z.string().describe(
    "Gets or sets a value indicating diff disk.",
  ).nullish(),
});

const StorageProfile: z.ZodType = z.looseObject({
  "disks": z.array(VirtualDisk).describe(
    "Gets or sets the list of virtual disks associated with the virtual machine.",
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
  "agentVersion": z.string().describe("The hybrid machine agent full version.")
    .nullish(),
  "errorDetails": z.array(ErrorDetail).describe(
    "Details about the error state.",
  ).nullish(),
});

const VirtualMachineProperties: z.ZodType = z.looseObject({
  "inventoryItemId": z.string().describe(
    "Gets or sets the inventory Item ID for the resource.",
  ).nullish(),
  "vmmServerId": z.string().describe(
    "ARM Id of the vmmServer resource in which this resource resides.",
  ).nullish(),
  "cloudId": z.string().describe(
    "ARM Id of the cloud resource to use for deploying the vm.",
  ).nullish(),
  "templateId": z.string().describe(
    "ARM Id of the template resource to use for deploying the vm.",
  ).nullish(),
  "checkpointType": z.string().describe(
    "Type of checkpoint supported for the vm.",
  ).nullish(),
  "lastRestoredVMCheckpoint": Checkpoint.describe(
    "Last restored checkpoint in the vm.",
  ).nullish(),
  "checkpoints": z.array(Checkpoint).describe("Checkpoints in the vm.")
    .nullish(),
  "availabilitySets": z.array(z.looseObject({
    "id": z.string().describe(
      "Gets the ARM Id of the microsoft.scvmm/availabilitySets resource.",
    ).nullish(),
    "name": z.string().describe(
      "Gets or sets the name of the availability set.",
    ).nullish(),
  })).describe("Availability Sets in vm.").nullish(),
  "osProfile": OsProfile.describe("OS properties.").nullish(),
  "hardwareProfile": HardwareProfile.describe("Hardware properties.").nullish(),
  "networkProfile": NetworkProfile.describe("Network properties.").nullish(),
  "storageProfile": StorageProfile.describe("Storage properties.").nullish(),
  "vmName": z.string().describe("VMName is the name of VM on the SCVMM server.")
    .nullish(),
  "uuid": z.string().describe("Unique ID of the virtual machine.").nullish(),
  "generation": z.number().int().describe(
    "Gets or sets the generation for the vm.",
  ).nullish(),
  "powerState": z.string().describe(
    "Gets the power state of the virtual machine.",
  ).nullish(),
  "guestAgentProfile": GuestAgentProfile.describe(
    "Guest agent status properties.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Gets or sets the provisioning state.",
  ).nullish(),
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

const ExtendedLocation: z.ZodType = z.looseObject({
  "type": z.string().describe("The extended location type.").nullish(),
  "name": z.string().describe("The extended location name.").nullish(),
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
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource Name").nullish(),
  "type": z.string().describe("Resource Type").nullish(),
  "location": z.string().describe("Gets or sets the location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "systemData": SystemData.describe("The system data.").nullish(),
  "extendedLocation": ExtendedLocation.describe("The extended location.")
    .nullish(),
  "identity": Identity.describe("The identity of the resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": VirtualMachinePropertiesCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "identity": IdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": VirtualMachineUpdatePropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": IdentityUpdate.nullish(),
});

const REQUIRED: string[] = ["properties", "location", "extendedLocation"];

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
    "inventoryItemId": z.string().describe(
      "Gets or sets the inventory Item ID for the resource.",
    ).nullish(),
    "vmmServerId": z.string().describe(
      "ARM Id of the vmmServer resource in which this resource resides.",
    ).nullish(),
    "cloudId": z.string().describe(
      "ARM Id of the cloud resource to use for deploying the vm.",
    ).nullish(),
    "templateId": z.string().describe(
      "ARM Id of the template resource to use for deploying the vm.",
    ).nullish(),
    "checkpointType": z.string().describe(
      "Type of checkpoint supported for the vm.",
    ).nullish(),
    "checkpoints": z.array(CheckpointInput).describe("Checkpoints in the vm.")
      .nullish(),
    "availabilitySets": z.array(z.object({
      "id": z.string().describe(
        "Gets the ARM Id of the microsoft.scvmm/availabilitySets resource.",
      ).nullish(),
      "name": z.string().describe(
        "Gets or sets the name of the availability set.",
      ).nullish(),
    })).describe("Availability Sets in vm.").nullish(),
    "osProfile": OsProfileInput.describe("OS properties.").nullish(),
    "hardwareProfile": z.object({
      "memoryMB": z.number().int().describe(
        "MemoryMB is the size of a virtual machine's memory, in MB.",
      ).nullish(),
      "cpuCount": z.number().int().describe(
        "Gets or sets the number of vCPUs for the vm.",
      ).nullish(),
      "limitCpuForMigration": z.string().describe(
        "Gets or sets a value indicating whether to enable processor compatibility mode for live migration of VMs. Known values: false, true.",
      ).nullish(),
      "dynamicMemoryEnabled": z.string().describe(
        "Gets or sets a value indicating whether to enable dynamic memory or not. Known values: false, true.",
      ).nullish(),
      "dynamicMemoryMaxMB": z.number().int().describe(
        "Gets or sets the max dynamic memory for the vm.",
      ).nullish(),
      "dynamicMemoryMinMB": z.number().int().describe(
        "Gets or sets the min dynamic memory for the vm.",
      ).nullish(),
      "isHighlyAvailable": z.string().describe(
        "Gets highly available property.",
      ).nullish(),
    }).describe("Hardware properties.").nullish(),
    "networkProfile": z.object({
      "networkInterfaces": z.union([
        z.array(NetworkInterfacesInput),
        z.array(NetworkInterfacesUpdateInput),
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
    "vmName": z.string().describe(
      "VMName is the name of VM on the SCVMM server.",
    ).nullish(),
    "uuid": z.string().describe("Unique ID of the virtual machine.").nullish(),
    "generation": z.number().int().describe(
      "Gets or sets the generation for the vm.",
    ).nullish(),
    "guestAgentProfile": GuestAgentProfileInput.describe(
      "Guest agent status properties.",
    ).nullish(),
  }).describe("Resource properties.").nullish(),
  "location": z.string().describe(
    "Gets or sets the location. Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "extendedLocation": ExtendedLocationInput.describe("The extended location.")
    .nullish(),
  "identity": IdentityInput.describe("The identity of the resource.").nullish(),
});

/** Swamp extension model for Microsoft.ScVmm/virtualMachines. Registered at `@swamp/azure/scvmm/virtual-machine`. */
export const model = {
  type: "@swamp/azure/scvmm/virtual-machine",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.ScVmm/virtualMachines as last read from Azure",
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
      description: "Implements VirtualMachine GET method.",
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
      description: "Updates the VirtualMachines resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a VirtualMachine deployed on ScVmm fabric.",
      arguments: z.object({
        "retain": z.boolean().describe(
          "Whether to just disable the VM from azure and retain the VM in the VMM.",
        ).optional(),
        "force": z.boolean().describe(
          "Forces the resource to be deleted from azure. The corresponding CR would be attempted to be deleted too.",
        ).optional(),
        "deleteFromHost": z.boolean().describe(
          "Whether to disable the VM from azure and also delete it from VMM.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-machine resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "createCheckpoint": {
      description: "Creates a checkpoint in virtual machine.",
      arguments: z.object({
        "nameArg": z.string().describe("Name of the checkpoint.").nullish(),
        "description": z.string().describe("Description of the checkpoint.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createCheckpoint"],
          "createCheckpoint",
          args,
          true,
        ),
    },
    "deleteCheckpoint": {
      description: "Deletes a checkpoint in virtual machine.",
      arguments: z.object({
        "id": z.string().describe("ID of the checkpoint to be deleted.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteCheckpoint"],
          "deleteCheckpoint",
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
    "restoreCheckpoint": {
      description: "Restores to a checkpoint in virtual machine.",
      arguments: z.object({
        "id": z.string().describe("ID of the checkpoint to be restored to.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restoreCheckpoint"],
          "restoreCheckpoint",
          args,
          true,
        ),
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
  },
};
