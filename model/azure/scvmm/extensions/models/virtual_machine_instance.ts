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

// Auto-generated extension model for @swamp/azure/scvmm/virtual-machine-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ScVmm/virtualMachineInstances.
 *
 * Define the virtualMachineInstance.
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
      "/{resourceUri}/providers/Microsoft.ScVmm/virtualMachineInstances/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.ScVmm/virtualMachineInstances/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{resourceUri}/providers/Microsoft.ScVmm/virtualMachineInstances/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceUri}/providers/Microsoft.ScVmm/virtualMachineInstances/default",
    "lro": true,
    "query": [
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
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{resourceUri}/providers/Microsoft.ScVmm/virtualMachineInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.ScVmm/virtualMachineInstances/default/stop",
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
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.ScVmm/virtualMachineInstances/default/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.ScVmm/virtualMachineInstances/default/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
    ],
  },
  "createCheckpoint": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.ScVmm/virtualMachineInstances/default/createCheckpoint",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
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
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
    ],
  },
  "deleteCheckpoint": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.ScVmm/virtualMachineInstances/default/deleteCheckpoint",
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
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
    ],
  },
  "restoreCheckpoint": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.ScVmm/virtualMachineInstances/default/restoreCheckpoint",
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
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ScVmm",
    "resourceType": "virtualMachineInstances",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.ScVmm/virtualMachineInstances/default",
    "pathParams": {
      "resourceUri": "resourceUri",
    },
    "knownApiVersions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-10-07",
        null,
      ],
      [
        "properties",
        "2023-10-07",
        null,
      ],
      [
        "properties.availabilitySets",
        "2023-10-07",
        null,
      ],
      [
        "properties.availabilitySets[].id",
        "2023-10-07",
        null,
      ],
      [
        "properties.availabilitySets[].name",
        "2023-10-07",
        null,
      ],
      [
        "properties.osProfile",
        "2023-10-07",
        null,
      ],
      [
        "properties.osProfile.adminUsername",
        "2025-03-13",
        null,
      ],
      [
        "properties.osProfile.adminPassword",
        "2023-10-07",
        null,
      ],
      [
        "properties.osProfile.computerName",
        "2023-10-07",
        null,
      ],
      [
        "properties.osProfile.domainName",
        "2024-06-01",
        null,
      ],
      [
        "properties.osProfile.domainUsername",
        "2024-06-01",
        null,
      ],
      [
        "properties.osProfile.domainPassword",
        "2024-06-01",
        null,
      ],
      [
        "properties.osProfile.workgroup",
        "2024-06-01",
        null,
      ],
      [
        "properties.osProfile.productKey",
        "2024-06-01",
        null,
      ],
      [
        "properties.osProfile.timezone",
        "2024-06-01",
        null,
      ],
      [
        "properties.osProfile.runOnceCommands",
        "2024-06-01",
        null,
      ],
      [
        "properties.hardwareProfile",
        "2023-10-07",
        null,
      ],
      [
        "properties.hardwareProfile.memoryMB",
        "2023-10-07",
        null,
      ],
      [
        "properties.hardwareProfile.cpuCount",
        "2023-10-07",
        null,
      ],
      [
        "properties.hardwareProfile.limitCpuForMigration",
        "2023-10-07",
        null,
      ],
      [
        "properties.hardwareProfile.dynamicMemoryEnabled",
        "2023-10-07",
        null,
      ],
      [
        "properties.hardwareProfile.dynamicMemoryMaxMB",
        "2023-10-07",
        null,
      ],
      [
        "properties.hardwareProfile.dynamicMemoryMinMB",
        "2023-10-07",
        null,
      ],
      [
        "properties.networkProfile",
        "2023-10-07",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces",
        "2023-10-07",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].name",
        "2023-10-07",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].macAddress",
        "2023-10-07",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].virtualNetworkId",
        "2023-10-07",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].ipv4AddressType",
        "2023-10-07",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].ipv6AddressType",
        "2023-10-07",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].macAddressType",
        "2023-10-07",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].nicId",
        "2023-10-07",
        null,
      ],
      [
        "properties.storageProfile",
        "2023-10-07",
        null,
      ],
      [
        "properties.storageProfile.disks",
        "2023-10-07",
        null,
      ],
      [
        "properties.storageProfile.disks[].name",
        "2023-10-07",
        null,
      ],
      [
        "properties.storageProfile.disks[].diskId",
        "2023-10-07",
        null,
      ],
      [
        "properties.storageProfile.disks[].diskSizeGB",
        "2023-10-07",
        null,
      ],
      [
        "properties.storageProfile.disks[].bus",
        "2023-10-07",
        null,
      ],
      [
        "properties.storageProfile.disks[].lun",
        "2023-10-07",
        null,
      ],
      [
        "properties.storageProfile.disks[].busType",
        "2023-10-07",
        null,
      ],
      [
        "properties.storageProfile.disks[].vhdType",
        "2023-10-07",
        null,
      ],
      [
        "properties.storageProfile.disks[].templateDiskId",
        "2023-10-07",
        null,
      ],
      [
        "properties.storageProfile.disks[].storageQosPolicy",
        "2023-10-07",
        null,
      ],
      [
        "properties.storageProfile.disks[].storageQosPolicy.name",
        "2023-10-07",
        null,
      ],
      [
        "properties.storageProfile.disks[].storageQosPolicy.id",
        "2023-10-07",
        null,
      ],
      [
        "properties.storageProfile.disks[].createDiffDisk",
        "2023-10-07",
        null,
      ],
      [
        "properties.infrastructureProfile",
        "2023-10-07",
        null,
      ],
      [
        "properties.infrastructureProfile.inventoryItemId",
        "2023-10-07",
        null,
      ],
      [
        "properties.infrastructureProfile.vmmServerId",
        "2023-10-07",
        null,
      ],
      [
        "properties.infrastructureProfile.cloudId",
        "2023-10-07",
        null,
      ],
      [
        "properties.infrastructureProfile.templateId",
        "2023-10-07",
        null,
      ],
      [
        "properties.infrastructureProfile.vmName",
        "2023-10-07",
        null,
      ],
      [
        "properties.infrastructureProfile.uuid",
        "2023-10-07",
        null,
      ],
      [
        "properties.infrastructureProfile.checkpointType",
        "2023-10-07",
        null,
      ],
      [
        "properties.infrastructureProfile.generation",
        "2023-10-07",
        null,
      ],
      [
        "properties.infrastructureProfile.biosGuid",
        "2023-10-07",
        null,
      ],
      [
        "extendedLocation",
        "2023-10-07",
        null,
      ],
      [
        "extendedLocation.type",
        "2023-10-07",
        null,
      ],
      [
        "extendedLocation.name",
        "2023-10-07",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AvailabilitySetListItemInput = z.object({
  "id": z.string().describe(
    "Gets the ARM Id of the microsoft.scvmm/availabilitySets resource.",
  ).nullish(),
  "name": z.string().describe("Gets or sets the name of the availability set.")
    .nullish(),
});

const OsProfileForVmInstanceInput = z.object({
  "adminUsername": z.string().describe("Gets or sets the admin username.")
    .nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "Admin password of the virtual machine.",
  ).nullish(),
  "computerName": z.string().describe("Gets or sets computer name.").nullish(),
  "domainName": z.string().describe("Gets or sets the domain name.").nullish(),
  "domainUsername": z.string().describe("Gets or sets the domain username.")
    .nullish(),
  "domainPassword": z.string().meta({ sensitive: true }).describe(
    "Password of the domain the VM has to join.",
  ).nullish(),
  "workgroup": z.string().describe("Gets or sets the workgroup.").nullish(),
  "productKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the product key.Input format xxxxx-xxxxx-xxxxx-xxxxx-xxxxx Set at create; cannot change.",
  ).nullish(),
  "timezone": z.number().int().describe(
    "Gets or sets the index value of the timezone.",
  ).nullish(),
  "runOnceCommands": z.string().describe(
    "Get or sets the commands to be run once at the time of creation separated by semicolons.",
  ).nullish(),
});

const HardwareProfileInput = z.object({
  "memoryMB": z.number().int().describe(
    "MemoryMB is the size of a virtual machine's memory, in MB.",
  ).nullish(),
  "cpuCount": z.number().int().describe(
    "Gets or sets the number of vCPUs for the vm.",
  ).nullish(),
  "limitCpuForMigration": z.string().describe(
    "Gets or sets a value indicating whether to enable processor compatibility mode for live migration of VMs. Known values: true, false.",
  ).nullish(),
  "dynamicMemoryEnabled": z.string().describe(
    "Gets or sets a value indicating whether to enable dynamic memory or not. Known values: true, false.",
  ).nullish(),
  "dynamicMemoryMaxMB": z.number().int().describe(
    "Gets or sets the max dynamic memory for the vm.",
  ).nullish(),
  "dynamicMemoryMinMB": z.number().int().describe(
    "Gets or sets the min dynamic memory for the vm.",
  ).nullish(),
});

const NetworkInterfaceInput = z.object({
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

const NetworkProfileInput = z.object({
  "networkInterfaces": z.array(NetworkInterfaceInput).describe(
    "Gets or sets the list of network interfaces associated with the virtual machine.",
  ).nullish(),
});

const StorageQosPolicyDetailsInput = z.object({
  "name": z.string().describe("The name of the policy.").nullish(),
  "id": z.string().describe("The ID of the QoS policy.").nullish(),
});

const VirtualDiskInput = z.object({
  "name": z.string().describe("Gets or sets the name of the disk.").nullish(),
  "diskId": z.string().describe("Gets or sets the disk id.").nullish(),
  "diskSizeGB": z.number().int().describe("Gets or sets the disk total size.")
    .nullish(),
  "bus": z.number().int().describe("Gets or sets the disk bus.").nullish(),
  "lun": z.number().int().describe("Gets or sets the disk lun.").nullish(),
  "busType": z.string().describe("Gets or sets the disk bus type.").nullish(),
  "vhdType": z.string().describe("Gets or sets the disk vhd type.").nullish(),
  "templateDiskId": z.string().describe(
    "Gets or sets the disk id in the template. Set at create; cannot change.",
  ).nullish(),
  "storageQosPolicy": StorageQosPolicyDetailsInput.describe(
    "The QoS policy for the disk.",
  ).nullish(),
  "createDiffDisk": z.string().describe(
    "Gets or sets a value indicating diff disk. Known values: true, false. Set at create; cannot change.",
  ).nullish(),
});

const StorageProfileInput = z.object({
  "disks": z.array(VirtualDiskInput).describe(
    "Gets or sets the list of virtual disks associated with the virtual machine.",
  ).nullish(),
});

const InfrastructureProfileInput = z.object({
  "inventoryItemId": z.string().describe(
    "Gets or sets the inventory Item ID for the resource. Set at create; cannot change.",
  ).nullish(),
  "vmmServerId": z.string().describe(
    "ARM Id of the vmmServer resource in which this resource resides. Set at create; cannot change.",
  ).nullish(),
  "cloudId": z.string().describe(
    "ARM Id of the cloud resource to use for deploying the vm. Set at create; cannot change.",
  ).nullish(),
  "templateId": z.string().describe(
    "ARM Id of the template resource to use for deploying the vm. Set at create; cannot change.",
  ).nullish(),
  "vmName": z.string().describe(
    "VMName is the name of VM on the SCVmm server. Set at create; cannot change.",
  ).nullish(),
  "uuid": z.string().describe(
    "Unique ID of the virtual machine. Set at create; cannot change.",
  ).nullish(),
  "checkpointType": z.string().describe(
    "Type of checkpoint supported for the vm.",
  ).nullish(),
  "generation": z.number().int().describe(
    "Gets or sets the generation for the vm. Set at create; cannot change.",
  ).nullish(),
  "biosGuid": z.string().describe(
    "Gets or sets the bios guid for the vm. Set at create; cannot change.",
  ).nullish(),
});

const VirtualMachineInstancePropertiesInput = z.object({
  "availabilitySets": z.array(AvailabilitySetListItemInput).describe(
    "Availability Sets in vm.",
  ).nullish(),
  "osProfile": OsProfileForVmInstanceInput.describe(
    "OS properties. Set at create; cannot change.",
  ).nullish(),
  "hardwareProfile": HardwareProfileInput.describe("Hardware properties.")
    .nullish(),
  "networkProfile": NetworkProfileInput.describe("Network properties.")
    .nullish(),
  "storageProfile": StorageProfileInput.describe("Storage properties.")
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

const VirtualDiskUpdateInput = z.object({
  "name": z.string().describe("Gets or sets the name of the disk.").nullish(),
  "diskId": z.string().describe("Gets or sets the disk id.").nullish(),
  "diskSizeGB": z.number().int().describe("Gets or sets the disk total size.")
    .nullish(),
  "bus": z.number().int().describe("Gets or sets the disk bus.").nullish(),
  "lun": z.number().int().describe("Gets or sets the disk lun.").nullish(),
  "busType": z.string().describe("Gets or sets the disk bus type.").nullish(),
  "vhdType": z.string().describe("Gets or sets the disk vhd type.").nullish(),
  "storageQosPolicy": StorageQosPolicyDetailsInput.describe(
    "The QoS policy for the disk.",
  ).nullish(),
});

const AvailabilitySetListItemCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
});

const OsProfileForVmInstanceCreate: z.ZodType = z.object({
  "adminUsername": z.string().nullish(),
  "adminPassword": z.string().nullish(),
  "computerName": z.string().nullish(),
  "domainName": z.string().nullish(),
  "domainUsername": z.string().nullish(),
  "domainPassword": z.string().nullish(),
  "workgroup": z.string().nullish(),
  "productKey": z.string().nullish(),
  "timezone": z.number().int().nullish(),
  "runOnceCommands": z.string().nullish(),
});

const HardwareProfileCreate: z.ZodType = z.object({
  "memoryMB": z.number().int().nullish(),
  "cpuCount": z.number().int().nullish(),
  "limitCpuForMigration": z.string().nullish(),
  "dynamicMemoryEnabled": z.string().nullish(),
  "dynamicMemoryMaxMB": z.number().int().nullish(),
  "dynamicMemoryMinMB": z.number().int().nullish(),
});

const NetworkInterfaceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "macAddress": z.string().nullish(),
  "virtualNetworkId": z.string().nullish(),
  "ipv4AddressType": z.string().nullish(),
  "ipv6AddressType": z.string().nullish(),
  "macAddressType": z.string().nullish(),
  "nicId": z.string().nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "networkInterfaces": z.array(NetworkInterfaceCreate).nullish(),
});

const StorageQosPolicyDetailsCreate: z.ZodType = z.object({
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
  "storageQosPolicy": StorageQosPolicyDetailsCreate.nullish(),
  "createDiffDisk": z.string().nullish(),
});

const StorageProfileCreate: z.ZodType = z.object({
  "disks": z.array(VirtualDiskCreate).nullish(),
});

const InfrastructureProfileCreate: z.ZodType = z.object({
  "inventoryItemId": z.string().nullish(),
  "vmmServerId": z.string().nullish(),
  "cloudId": z.string().nullish(),
  "templateId": z.string().nullish(),
  "vmName": z.string().nullish(),
  "uuid": z.string().nullish(),
  "checkpointType": z.string().nullish(),
  "generation": z.number().int().nullish(),
  "biosGuid": z.string().nullish(),
});

const VirtualMachineInstancePropertiesCreate: z.ZodType = z.object({
  "availabilitySets": z.array(AvailabilitySetListItemCreate).nullish(),
  "osProfile": OsProfileForVmInstanceCreate.nullish(),
  "hardwareProfile": HardwareProfileCreate.nullish(),
  "networkProfile": NetworkProfileCreate.nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "infrastructureProfile": InfrastructureProfileCreate.nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
});

const AvailabilitySetListItemUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
});

const HardwareProfileUpdateUpdate: z.ZodType = z.object({
  "memoryMB": z.number().int().nullish(),
  "cpuCount": z.number().int().nullish(),
  "limitCpuForMigration": z.string().nullish(),
  "dynamicMemoryEnabled": z.string().nullish(),
  "dynamicMemoryMaxMB": z.number().int().nullish(),
  "dynamicMemoryMinMB": z.number().int().nullish(),
});

const NetworkInterfaceUpdateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "macAddress": z.string().nullish(),
  "virtualNetworkId": z.string().nullish(),
  "ipv4AddressType": z.string().nullish(),
  "ipv6AddressType": z.string().nullish(),
  "macAddressType": z.string().nullish(),
  "nicId": z.string().nullish(),
});

const NetworkProfileUpdateUpdate: z.ZodType = z.object({
  "networkInterfaces": z.array(NetworkInterfaceUpdateUpdate).nullish(),
});

const StorageQosPolicyDetailsUpdate: z.ZodType = z.object({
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
  "storageQosPolicy": StorageQosPolicyDetailsUpdate.nullish(),
});

const StorageProfileUpdateUpdate: z.ZodType = z.object({
  "disks": z.array(VirtualDiskUpdateUpdate).nullish(),
});

const InfrastructureProfileUpdateUpdate: z.ZodType = z.object({
  "checkpointType": z.string().nullish(),
});

const VirtualMachineInstanceUpdatePropertiesUpdate: z.ZodType = z.object({
  "availabilitySets": z.array(AvailabilitySetListItemUpdate).nullish(),
  "hardwareProfile": HardwareProfileUpdateUpdate.nullish(),
  "networkProfile": NetworkProfileUpdateUpdate.nullish(),
  "storageProfile": StorageProfileUpdateUpdate.nullish(),
  "infrastructureProfile": InfrastructureProfileUpdateUpdate.nullish(),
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

const AvailabilitySetListItem = z.looseObject({
  "id": z.string().describe(
    "Gets the ARM Id of the microsoft.scvmm/availabilitySets resource.",
  ).nullish(),
  "name": z.string().describe("Gets or sets the name of the availability set.")
    .nullish(),
});

const OsProfileForVmInstance = z.looseObject({
  "adminUsername": z.string().describe("Gets or sets the admin username.")
    .nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "Admin password of the virtual machine.",
  ).nullish(),
  "computerName": z.string().describe("Gets or sets computer name.").nullish(),
  "osType": z.string().describe("Gets the type of the os.").nullish(),
  "osSku": z.string().describe("Gets os sku.").nullish(),
  "osVersion": z.string().describe("Gets os version.").nullish(),
  "domainName": z.string().describe("Gets or sets the domain name.").nullish(),
  "domainUsername": z.string().describe("Gets or sets the domain username.")
    .nullish(),
  "domainPassword": z.string().meta({ sensitive: true }).describe(
    "Password of the domain the VM has to join.",
  ).nullish(),
  "workgroup": z.string().describe("Gets or sets the workgroup.").nullish(),
  "productKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the product key.Input format xxxxx-xxxxx-xxxxx-xxxxx-xxxxx",
  ).nullish(),
  "timezone": z.number().int().describe(
    "Gets or sets the index value of the timezone.",
  ).nullish(),
  "runOnceCommands": z.string().describe(
    "Get or sets the commands to be run once at the time of creation separated by semicolons.",
  ).nullish(),
});

const HardwareProfile = z.looseObject({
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

const NetworkInterface = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the network interface.")
    .nullish(),
  "displayName": z.string().describe(
    "Gets the display name of the network interface as shown in the vmmServer. This is the fallback label for a NIC when the name is not set.",
  ).nullish(),
  "ipv4Addresses": z.array(z.string()).describe("Gets the nic ipv4 addresses.")
    .nullish(),
  "ipv6Addresses": z.array(z.string()).describe("Gets the nic ipv6 addresses.")
    .nullish(),
  "macAddress": z.string().describe("Gets or sets the nic MAC address.")
    .nullish(),
  "virtualNetworkId": z.string().describe(
    "Gets or sets the ARM Id of the Microsoft.ScVmm/virtualNetwork resource to connect the nic.",
  ).nullish(),
  "networkName": z.string().describe(
    "Gets the name of the virtual network in vmmServer that the nic is connected to.",
  ).nullish(),
  "ipv4AddressType": z.string().describe("Gets or sets the ipv4 address type.")
    .nullish(),
  "ipv6AddressType": z.string().describe("Gets or sets the ipv6 address type.")
    .nullish(),
  "macAddressType": z.string().describe("Gets or sets the mac address type.")
    .nullish(),
  "nicId": z.string().describe("Gets or sets the nic id.").nullish(),
});

const NetworkProfile = z.looseObject({
  "networkInterfaces": z.array(NetworkInterface).describe(
    "Gets or sets the list of network interfaces associated with the virtual machine.",
  ).nullish(),
});

const StorageQosPolicyDetails = z.looseObject({
  "name": z.string().describe("The name of the policy.").nullish(),
  "id": z.string().describe("The ID of the QoS policy.").nullish(),
});

const VirtualDisk = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the disk.").nullish(),
  "displayName": z.string().describe(
    "Gets the display name of the virtual disk as shown in the vmmServer. This is the fallback label for a disk when the name is not set.",
  ).nullish(),
  "diskId": z.string().describe("Gets or sets the disk id.").nullish(),
  "diskSizeGB": z.number().int().describe("Gets or sets the disk total size.")
    .nullish(),
  "maxDiskSizeGB": z.number().int().describe("Gets the max disk size.")
    .nullish(),
  "bus": z.number().int().describe("Gets or sets the disk bus.").nullish(),
  "lun": z.number().int().describe("Gets or sets the disk lun.").nullish(),
  "busType": z.string().describe("Gets or sets the disk bus type.").nullish(),
  "vhdType": z.string().describe("Gets or sets the disk vhd type.").nullish(),
  "volumeType": z.string().describe("Gets the disk volume type.").nullish(),
  "vhdFormatType": z.string().describe("Gets the disk vhd format type.")
    .nullish(),
  "templateDiskId": z.string().describe(
    "Gets or sets the disk id in the template.",
  ).nullish(),
  "storageQosPolicy": StorageQosPolicyDetails.describe(
    "The QoS policy for the disk.",
  ).nullish(),
  "createDiffDisk": z.string().describe(
    "Gets or sets a value indicating diff disk.",
  ).nullish(),
});

const StorageProfile = z.looseObject({
  "disks": z.array(VirtualDisk).describe(
    "Gets or sets the list of virtual disks associated with the virtual machine.",
  ).nullish(),
});

const Checkpoint = z.looseObject({
  "parentCheckpointId": z.string().describe(
    "Gets ID of parent of the checkpoint.",
  ).nullish(),
  "checkpointId": z.string().describe("Gets ID of the checkpoint.").nullish(),
  "name": z.string().describe("Gets name of the checkpoint.").nullish(),
  "description": z.string().describe("Gets description of the checkpoint.")
    .nullish(),
});

const InfrastructureProfile = z.looseObject({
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
  "vmName": z.string().describe("VMName is the name of VM on the SCVmm server.")
    .nullish(),
  "uuid": z.string().describe("Unique ID of the virtual machine.").nullish(),
  "lastRestoredVmCheckpoint": Checkpoint.describe(
    "Last restored checkpoint in the vm.",
  ).nullish(),
  "checkpoints": z.array(Checkpoint).describe("Checkpoints in the vm.")
    .nullish(),
  "checkpointType": z.string().describe(
    "Type of checkpoint supported for the vm.",
  ).nullish(),
  "generation": z.number().int().describe(
    "Gets or sets the generation for the vm.",
  ).nullish(),
  "biosGuid": z.string().describe("Gets or sets the bios guid for the vm.")
    .nullish(),
});

const VirtualMachineInstanceProperties = z.looseObject({
  "availabilitySets": z.array(AvailabilitySetListItem).describe(
    "Availability Sets in vm.",
  ).nullish(),
  "osProfile": OsProfileForVmInstance.describe("OS properties.").nullish(),
  "hardwareProfile": HardwareProfile.describe("Hardware properties.").nullish(),
  "networkProfile": NetworkProfile.describe("Network properties.").nullish(),
  "storageProfile": StorageProfile.describe("Storage properties.").nullish(),
  "infrastructureProfile": InfrastructureProfile.describe(
    "Gets the infrastructure profile.",
  ).nullish(),
  "powerState": z.string().describe(
    "Gets the power state of the virtual machine.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.literal("Created"),
  ]).describe("Provisioning state of the resource.").nullish(),
});

const ExtendedLocation = z.looseObject({
  "type": z.string().describe("The extended location type.").nullish(),
  "name": z.string().describe("The extended location name.").nullish(),
});

const VirtualMachineInstance = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the virtual machine instance.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": VirtualMachineInstanceProperties.describe(
    "The resource-specific properties for this resource.",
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

const REQUIRED: string[] = ["extendedLocation"];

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
    "availabilitySets": z.array(AvailabilitySetListItemInput).describe(
      "Availability Sets in vm.",
    ).nullish(),
    "osProfile": OsProfileForVmInstanceInput.describe(
      "OS properties. Set at create; cannot change.",
    ).nullish(),
    "hardwareProfile": z.object({
      "memoryMB": z.number().int().describe(
        "MemoryMB is the size of a virtual machine's memory, in MB.",
      ).nullish(),
      "cpuCount": z.number().int().describe(
        "Gets or sets the number of vCPUs for the vm.",
      ).nullish(),
      "limitCpuForMigration": z.string().describe(
        "Gets or sets a value indicating whether to enable processor compatibility mode for live migration of VMs. Known values: true, false.",
      ).nullish(),
      "dynamicMemoryEnabled": z.string().describe(
        "Gets or sets a value indicating whether to enable dynamic memory or not. Known values: true, false.",
      ).nullish(),
      "dynamicMemoryMaxMB": z.number().int().describe(
        "Gets or sets the max dynamic memory for the vm.",
      ).nullish(),
      "dynamicMemoryMinMB": z.number().int().describe(
        "Gets or sets the min dynamic memory for the vm.",
      ).nullish(),
    }).describe("Hardware properties.").nullish(),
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
    "infrastructureProfile": z.object({
      "inventoryItemId": z.string().describe(
        "Gets or sets the inventory Item ID for the resource. Set at create; cannot change.",
      ).nullish(),
      "vmmServerId": z.string().describe(
        "ARM Id of the vmmServer resource in which this resource resides. Set at create; cannot change.",
      ).nullish(),
      "cloudId": z.string().describe(
        "ARM Id of the cloud resource to use for deploying the vm. Set at create; cannot change.",
      ).nullish(),
      "templateId": z.string().describe(
        "ARM Id of the template resource to use for deploying the vm. Set at create; cannot change.",
      ).nullish(),
      "vmName": z.string().describe(
        "VMName is the name of VM on the SCVmm server. Set at create; cannot change.",
      ).nullish(),
      "uuid": z.string().describe(
        "Unique ID of the virtual machine. Set at create; cannot change.",
      ).nullish(),
      "checkpointType": z.string().describe(
        "Type of checkpoint supported for the vm.",
      ).nullish(),
      "generation": z.number().int().describe(
        "Gets or sets the generation for the vm. Set at create; cannot change.",
      ).nullish(),
      "biosGuid": z.string().describe(
        "Gets or sets the bios guid for the vm. Set at create; cannot change.",
      ).nullish(),
    }).describe("Gets the infrastructure profile.").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Gets or sets the extended location. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ScVmm/virtualMachineInstances. Registered at `@swamp/azure/scvmm/virtual-machine-instance`. */
export const model = {
  type: "@swamp/azure/scvmm/virtual-machine-instance",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ScVmm/virtualMachineInstances as last read from Azure",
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
        "force": z.string().describe(
          "Forces the resource to be deleted. Known values: true, false.",
        ).optional(),
        "deleteFromHost": z.string().describe(
          "Whether to disable the VM from azure and also delete it from Vmm. Known values: true, false.",
        ).optional(),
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
    "stop": {
      description:
        "The operation to power off (stop) a virtual machine instance.",
      arguments: z.object({
        "skipShutdown": z.string().describe(
          "Gets or sets a value indicating whether to request non-graceful VM shutdown. True value for this flag indicates non-graceful shutdown whereas false indicates otherwise. Defaults to false. Known values: true, false.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "start": {
      description: "The operation to start a virtual machine instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "restart": {
      description: "The operation to restart a virtual machine instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "createCheckpoint": {
      description: "Creates a checkpoint in virtual machine instance.",
      arguments: z.object({
        "name": z.string().describe("Name of the checkpoint.").nullish(),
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
      description: "Deletes a checkpoint in virtual machine instance.",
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
    "restoreCheckpoint": {
      description: "Restores to a checkpoint in virtual machine instance.",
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
  },
};
