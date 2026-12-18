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

// Auto-generated extension model for @swamp/azure/azurestackhci/virtual-machine-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/virtualMachineInstances.
 *
 * The virtual machine instance resource definition.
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
      "/{resourceUri}/providers/Microsoft.AzureStackHCI/virtualMachineInstances/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.AzureStackHCI/virtualMachineInstances/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{resourceUri}/providers/Microsoft.AzureStackHCI/virtualMachineInstances/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceUri}/providers/Microsoft.AzureStackHCI/virtualMachineInstances/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.AzureStackHCI/virtualMachineInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.AzureStackHCI/virtualMachineInstances/default/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.AzureStackHCI/virtualMachineInstances/default/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.AzureStackHCI/virtualMachineInstances/default/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
    ],
  },
  "pause": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.AzureStackHCI/virtualMachineInstances/default/pause",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
    ],
  },
  "save": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.AzureStackHCI/virtualMachineInstances/default/save",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
    ],
  },
  "powerOff": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.AzureStackHCI/virtualMachineInstances/default/powerOff",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "skipShutdown",
        "wire": "skipShutdown",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "virtualMachineInstances",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.AzureStackHCI/virtualMachineInstances/default",
    "pathParams": {
      "resourceUri": "resourceUri",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties",
        "2024-01-01",
        null,
      ],
      [
        "properties.hardwareProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.hardwareProfile.vmSize",
        "2024-01-01",
        null,
      ],
      [
        "properties.hardwareProfile.processors",
        "2024-01-01",
        null,
      ],
      [
        "properties.hardwareProfile.memoryMB",
        "2024-01-01",
        null,
      ],
      [
        "properties.hardwareProfile.dynamicMemoryConfig",
        "2024-01-01",
        null,
      ],
      [
        "properties.hardwareProfile.dynamicMemoryConfig.maximumMemoryMB",
        "2024-01-01",
        null,
      ],
      [
        "properties.hardwareProfile.dynamicMemoryConfig.minimumMemoryMB",
        "2024-01-01",
        null,
      ],
      [
        "properties.hardwareProfile.dynamicMemoryConfig.targetMemoryBuffer",
        "2024-01-01",
        null,
      ],
      [
        "properties.hardwareProfile.dynamicMemoryConfig.enabled",
        "2026-07-01-preview",
        null,
      ],
      [
        "properties.hardwareProfile.virtualMachineGPUs",
        "2024-05-01-preview",
        null,
      ],
      [
        "properties.hardwareProfile.virtualMachineGPUs[].assignmentType",
        "2024-07-15-preview",
        null,
      ],
      [
        "properties.hardwareProfile.virtualMachineGPUs[].partitionSizeMB",
        "2024-07-15-preview",
        null,
      ],
      [
        "properties.hardwareProfile.virtualMachineGPUs[].gpuName",
        "2024-07-15-preview",
        null,
      ],
      [
        "properties.placementProfile",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.placementProfile.zone",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.placementProfile.strictPlacementPolicy",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.networkProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces",
        "2024-01-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].id",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.adminPassword",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.adminUsername",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.computerName",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.disablePasswordAuthentication",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.ssh",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.ssh.publicKeys",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.ssh.publicKeys[].path",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.ssh.publicKeys[].keyData",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.provisionVMAgent",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.provisionVMConfigAgent",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.enableAutomaticUpdates",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.ssh",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.ssh.publicKeys",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.ssh.publicKeys[].path",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.ssh.publicKeys[].keyData",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.timeZone",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.provisionVMAgent",
        "2024-01-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.provisionVMConfigAgent",
        "2024-01-01",
        null,
      ],
      [
        "properties.securityProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.securityProfile.enableTPM",
        "2024-01-01",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings",
        "2024-01-01",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.secureBootEnabled",
        "2024-01-01",
        null,
      ],
      [
        "properties.securityProfile.securityType",
        "2024-01-01",
        null,
      ],
      [
        "properties.storageProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks",
        "2024-01-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].id",
        "2024-01-01",
        null,
      ],
      [
        "properties.storageProfile.imageReference",
        "2024-01-01",
        null,
      ],
      [
        "properties.storageProfile.imageReference.id",
        "2024-01-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk",
        "2024-01-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.id",
        "2024-01-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.osType",
        "2024-01-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.securityProfile",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.securityProfile.securityEncryptionType",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.storageProfile.vmConfigStoragePathId",
        "2024-01-01",
        null,
      ],
      [
        "properties.httpProxyConfig",
        "2024-01-01",
        null,
      ],
      [
        "properties.httpProxyConfig.httpProxy",
        "2024-01-01",
        null,
      ],
      [
        "properties.httpProxyConfig.httpsProxy",
        "2024-01-01",
        null,
      ],
      [
        "properties.httpProxyConfig.noProxy",
        "2024-01-01",
        null,
      ],
      [
        "properties.httpProxyConfig.trustedCa",
        "2024-01-01",
        null,
      ],
      [
        "properties.createFromLocal",
        "2025-02-01-preview",
        null,
      ],
      [
        "properties.localVmName",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties.guestAgentInstallStatus",
        "2024-01-01",
        null,
      ],
      [
        "properties.resourceUid",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-01-01",
        null,
      ],
      [
        "identity",
        "2024-01-01",
        null,
      ],
      [
        "identity.type",
        "2024-01-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2024-07-15-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VirtualMachineInstancePropertiesHardwareProfileDynamicMemoryConfigInput:
  z.ZodType = z.object({
    "maximumMemoryMB": z.number().int().describe("Maximum memory in MB")
      .nullish(),
    "minimumMemoryMB": z.number().int().describe("Minimum memory in MB")
      .nullish(),
    "targetMemoryBuffer": z.number().int().describe(
      "Defines the amount of extra memory that should be reserved for a virtual machine instance at runtime, as a percentage of the total memory that the virtual machine instance is thought to need. This only applies to virtual systems with dynamic memory enabled. This property can be in the range of 5 to 2000.",
    ).nullish(),
    "enabled": z.boolean().describe(
      "Specifies whether dynamic memory is enabled for the virtual machine instance. When omitted, dynamic memory remains enabled; setting this to false converts the virtual machine instance to static memory.",
    ).nullish(),
  });

const VirtualMachineInstancePropertiesHardwareProfileVirtualMachineGPUInput:
  z.ZodType = z.object({
    "assignmentType": z.string().describe(
      "GPU assignment type Known values: GpuDDA, GpuP.",
    ),
    "partitionSizeMB": z.number().int().describe(
      "Size of gpu partition in MB for GPU-P",
    ).nullish(),
    "gpuName": z.string().describe("Name of the GPU").nullish(),
  });

const VirtualMachineInstancePropertiesHardwareProfileInput: z.ZodType = z
  .object({
    "vmSize": z.string().describe(
      "Enum of VM Sizes Known values: Default, Standard_A2_v2, Standard_A4_v2, Standard_D2s_v3, Standard_D4s_v3, Standard_D8s_v3, Standard_D16s_v3, Standard_D32s_v3, Standard_DS2_v2, Standard_DS3_v2, Standard_DS4_v2, Standard_DS5_v2, Standard_DS13_v2, Standard_K8S_v1, Standard_K8S2_v1, Standard_K8S3_v1, Standard_K8S4_v1, Standard_NK6, Standard_NK12, Standard_NV6, Standard_NV12, Standard_K8S5_v1, Custom.",
    ).nullish(),
    "processors": z.number().int().describe(
      "number of processors for the virtual machine instance",
    ).nullish(),
    "memoryMB": z.number().int().describe(
      "RAM in MB for the virtual machine instance",
    ).nullish(),
    "dynamicMemoryConfig":
      VirtualMachineInstancePropertiesHardwareProfileDynamicMemoryConfigInput
        .describe("Dynamic memory config").nullish(),
    "virtualMachineGPUs": z.array(
      VirtualMachineInstancePropertiesHardwareProfileVirtualMachineGPUInput,
    ).describe(
      "virtualMachineGPUs - list of gpus to be attached to the virtual machine instance",
    ).nullish(),
  });

const VirtualMachineInstancePropertiesPlacementProfileInput: z.ZodType = z
  .object({
    "zone": z.string().describe("The zone in which the VM should be placed in.")
      .nullish(),
    "strictPlacementPolicy": z.boolean().describe(
      "Specifies whether VM can only failover strictly within the zone it was placed in",
    ).nullish(),
  });

const NetworkInterfaceArmReferenceInput: z.ZodType = z.object({
  "id": z.string().describe("The Azure Resource ID for a Network Interface.")
    .nullish(),
});

const VirtualMachineInstancePropertiesNetworkProfileInput: z.ZodType = z.object(
  {
    "networkInterfaces": z.array(NetworkInterfaceArmReferenceInput).describe(
      "NetworkInterfaces - list of network interfaces to be attached to the virtual machine instance",
    ).nullish(),
  },
);

const SshPublicKeyInput: z.ZodType = z.object({
  "path": z.string().describe(
    "Specifies the full path on the created VM where ssh public key is stored. If the file already exists, the specified key is appended to the file. Example: /home/user/.ssh/authorized_keys",
  ).nullish(),
  "keyData": z.string().describe(
    "SSH public key certificate used to authenticate with the VM through ssh. The key needs to be at least 2048-bit and in ssh-rsa format. <br><br> For creating ssh keys, see [Create SSH keys on Linux and Mac for Linux VMs in Azure]https://learn.microsoft.com/azure/virtual-machines/linux/create-ssh-keys-detailed).",
  ).nullish(),
});

const SshConfigurationInput: z.ZodType = z.object({
  "publicKeys": z.array(SshPublicKeyInput).describe(
    "The list of SSH public keys used to authenticate with linux based VMs.",
  ).nullish(),
});

const VirtualMachineInstancePropertiesOsProfileLinuxConfigurationInput:
  z.ZodType = z.object({
    "disablePasswordAuthentication": z.boolean().describe(
      "DisablePasswordAuthentication - whether password authentication should be disabled",
    ).nullish(),
    "ssh": SshConfigurationInput.describe(
      "Specifies the ssh key configuration for a Linux OS.",
    ).nullish(),
    "provisionVMAgent": z.boolean().describe(
      "Used to indicate whether Arc for Servers agent onboarding should be triggered during the virtual machine instance creation process.",
    ).nullish(),
    "provisionVMConfigAgent": z.boolean().describe(
      "Used to indicate whether the VM Config Agent should be installed during the virtual machine creation process.",
    ).nullish(),
  });

const VirtualMachineInstancePropertiesOsProfileWindowsConfigurationInput:
  z.ZodType = z.object({
    "enableAutomaticUpdates": z.boolean().describe(
      "Whether to EnableAutomaticUpdates on the machine",
    ).nullish(),
    "ssh": SshConfigurationInput.describe(
      "Specifies the ssh key configuration for Windows OS.",
    ).nullish(),
    "timeZone": z.string().describe("TimeZone for the virtual machine instance")
      .nullish(),
    "provisionVMAgent": z.boolean().describe(
      "Used to indicate whether Arc for Servers agent onboarding should be triggered during the virtual machine instance creation process.",
    ).nullish(),
    "provisionVMConfigAgent": z.boolean().describe(
      "Used to indicate whether the VM Config Agent should be installed during the virtual machine creation process.",
    ).nullish(),
  });

const VirtualMachineInstancePropertiesOsProfileInput: z.ZodType = z.object({
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "AdminPassword - admin password Set at create; cannot change.",
  ).nullish(),
  "adminUsername": z.string().describe("AdminUsername - admin username")
    .nullish(),
  "computerName": z.string().describe("ComputerName - name of the compute")
    .nullish(),
  "linuxConfiguration":
    VirtualMachineInstancePropertiesOsProfileLinuxConfigurationInput.describe(
      "LinuxConfiguration - linux specific configuration values for the virtual machine instance",
    ).nullish(),
  "windowsConfiguration":
    VirtualMachineInstancePropertiesOsProfileWindowsConfigurationInput.describe(
      "Windows Configuration for the virtual machine instance",
    ).nullish(),
});

const VirtualMachineInstancePropertiesSecurityProfileUefiSettingsInput:
  z.ZodType = z.object({
    "secureBootEnabled": z.boolean().describe(
      "Specifies whether secure boot should be enabled on the virtual machine instance.",
    ).nullish(),
  });

const VirtualMachineInstancePropertiesSecurityProfileInput: z.ZodType = z
  .object({
    "enableTPM": z.boolean().describe("Enable TPM flag").nullish(),
    "uefiSettings":
      VirtualMachineInstancePropertiesSecurityProfileUefiSettingsInput.describe(
        "Uefi settings of the virtual machine instance",
      ).nullish(),
    "securityType": z.string().describe(
      "Specifies the SecurityType of the virtual machine. EnableTPM and SecureBootEnabled must be set to true for SecurityType to function. Known values: TrustedLaunch, ConfidentialVM.",
    ).nullish(),
  });

const VirtualHardDiskArmReferenceInput: z.ZodType = z.object({
  "id": z.string().describe("The Azure Resource ID for a Virtual Hard Disk.")
    .nullish(),
});

const ImageArmReferenceInput: z.ZodType = z.object({
  "id": z.string().describe(
    "The Azure Resource ID for an image resource used by the virtual machine instance. Set at create; cannot change.",
  ).nullish(),
});

const VMDiskSecurityProfileInput: z.ZodType = z.object({
  "securityEncryptionType": z.string().describe(
    "Specifies the EncryptionType of the managed disk. It is set to NonPersistedTPM for not persisting firmware state in the VMGuestState blob. NOTE: It can be set for only Confidential VMs. Known values: NonPersistedTPM.",
  ).nullish(),
});

const VirtualMachineInstanceManagedDiskParametersInput: z.ZodType = z.object({
  "securityProfile": VMDiskSecurityProfileInput.describe(
    "Specifies the security profile for the managed disk.",
  ).nullish(),
});

const VirtualMachineInstancePropertiesStorageProfileOsDiskInput: z.ZodType = z
  .object({
    "id": z.string().describe("The Azure Resource ID for a Virtual Hard Disk.")
      .nullish(),
    "osType": z.string().describe(
      "This property allows you to specify the type of the OS that is included in the disk if creating a VM from user-image or a specialized VHD. Possible values are: Windows, Linux. Known values: Windows, Linux.",
    ).nullish(),
    "managedDisk": VirtualMachineInstanceManagedDiskParametersInput.describe(
      "The managed disk parameters.",
    ).nullish(),
  });

const VirtualMachineInstancePropertiesStorageProfileInput: z.ZodType = z.object(
  {
    "dataDisks": z.array(VirtualHardDiskArmReferenceInput).describe(
      "adds data disks to the virtual machine instance",
    ).nullish(),
    "imageReference": ImageArmReferenceInput.describe(
      "Which Image to use for the virtual machine instance Set at create; cannot change.",
    ).nullish(),
    "osDisk": VirtualMachineInstancePropertiesStorageProfileOsDiskInput
      .describe("VHD to attach as OS disk").nullish(),
    "vmConfigStoragePathId": z.string().describe(
      "Id of the storage container that hosts the VM configuration file",
    ).nullish(),
  },
);

const HttpProxyConfigurationInput: z.ZodType = z.object({
  "httpProxy": z.string().meta({ sensitive: true }).describe(
    "The HTTP proxy server endpoint to use.",
  ).nullish(),
  "httpsProxy": z.string().meta({ sensitive: true }).describe(
    "The HTTPS proxy server endpoint to use.",
  ).nullish(),
  "noProxy": z.array(z.string()).describe(
    "The endpoints that should not go through proxy.",
  ).nullish(),
  "trustedCa": z.string().describe(
    "Alternative CA cert to use for connecting to proxy servers.",
  ).nullish(),
});

const GuestAgentInstallStatusInput: z.ZodType = z.object({});

const VirtualMachineInstancePropertiesInput: z.ZodType = z.object({
  "hardwareProfile": VirtualMachineInstancePropertiesHardwareProfileInput
    .describe(
      "HardwareProfile - Specifies the hardware settings for the virtual machine instance.",
    ).nullish(),
  "placementProfile": VirtualMachineInstancePropertiesPlacementProfileInput
    .describe(
      "PlacementProfile - Specifies the placement related settings for the virtual machine.",
    ).nullish(),
  "networkProfile": VirtualMachineInstancePropertiesNetworkProfileInput
    .describe(
      "NetworkProfile - describes the network configuration the virtual machine instance",
    ).nullish(),
  "osProfile": VirtualMachineInstancePropertiesOsProfileInput.describe(
    "OsProfile - describes the configuration of the operating system and sets login data",
  ).nullish(),
  "securityProfile": VirtualMachineInstancePropertiesSecurityProfileInput
    .describe(
      "SecurityProfile - Specifies the security settings for the virtual machine instance.",
    ).nullish(),
  "storageProfile": VirtualMachineInstancePropertiesStorageProfileInput
    .describe(
      "StorageProfile - contains information about the disks and storage information for the virtual machine instance",
    ).nullish(),
  "httpProxyConfig": HttpProxyConfigurationInput.describe(
    "HTTP Proxy configuration for the VM.",
  ).nullish(),
  "createFromLocal": z.boolean().describe(
    "Boolean indicating whether this is an existing local virtual machine or if one should be created.",
  ).nullish(),
  "localVmName": z.string().describe(
    "HyperV name of the VM. This is only applicable when createFromLocal is true.",
  ).nullish(),
  "guestAgentInstallStatus": GuestAgentInstallStatusInput.describe(
    "Guest agent install status.",
  ).nullish(),
  "resourceUid": z.string().describe(
    "Unique identifier defined by ARC to identify the guest of the VM.",
  ).nullish(),
});

const ExtendedLocationInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: CustomLocation.",
  ).nullish(),
});

const UserAssignedIdentityInput: z.ZodType = z.object({});

const ManagedServiceIdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const VirtualMachineInstancePropertiesHardwareProfileDynamicMemoryConfigCreate:
  z.ZodType = z.object({
    "maximumMemoryMB": z.number().int().nullish(),
    "minimumMemoryMB": z.number().int().nullish(),
    "targetMemoryBuffer": z.number().int().nullish(),
    "enabled": z.boolean().nullish(),
  });

const VirtualMachineInstancePropertiesHardwareProfileVirtualMachineGPUCreate:
  z.ZodType = z.object({
    "assignmentType": z.string().nullish(),
    "partitionSizeMB": z.number().int().nullish(),
    "gpuName": z.string().nullish(),
  });

const VirtualMachineInstancePropertiesHardwareProfileCreate: z.ZodType = z
  .object({
    "vmSize": z.string().nullish(),
    "processors": z.number().int().nullish(),
    "memoryMB": z.number().int().nullish(),
    "dynamicMemoryConfig":
      VirtualMachineInstancePropertiesHardwareProfileDynamicMemoryConfigCreate
        .nullish(),
    "virtualMachineGPUs": z.array(
      VirtualMachineInstancePropertiesHardwareProfileVirtualMachineGPUCreate,
    ).nullish(),
  });

const VirtualMachineInstancePropertiesPlacementProfileCreate: z.ZodType = z
  .object({
    "zone": z.string().nullish(),
    "strictPlacementPolicy": z.boolean().nullish(),
  });

const NetworkInterfaceArmReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VirtualMachineInstancePropertiesNetworkProfileCreate: z.ZodType = z
  .object({
    "networkInterfaces": z.array(NetworkInterfaceArmReferenceCreate).nullish(),
  });

const SshPublicKeyCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "keyData": z.string().nullish(),
});

const SshConfigurationCreate: z.ZodType = z.object({
  "publicKeys": z.array(SshPublicKeyCreate).nullish(),
});

const VirtualMachineInstancePropertiesOsProfileLinuxConfigurationCreate:
  z.ZodType = z.object({
    "disablePasswordAuthentication": z.boolean().nullish(),
    "ssh": SshConfigurationCreate.nullish(),
    "provisionVMAgent": z.boolean().nullish(),
    "provisionVMConfigAgent": z.boolean().nullish(),
  });

const VirtualMachineInstancePropertiesOsProfileWindowsConfigurationCreate:
  z.ZodType = z.object({
    "enableAutomaticUpdates": z.boolean().nullish(),
    "ssh": SshConfigurationCreate.nullish(),
    "timeZone": z.string().nullish(),
    "provisionVMAgent": z.boolean().nullish(),
    "provisionVMConfigAgent": z.boolean().nullish(),
  });

const VirtualMachineInstancePropertiesOsProfileCreate: z.ZodType = z.object({
  "adminPassword": z.string().nullish(),
  "adminUsername": z.string().nullish(),
  "computerName": z.string().nullish(),
  "linuxConfiguration":
    VirtualMachineInstancePropertiesOsProfileLinuxConfigurationCreate.nullish(),
  "windowsConfiguration":
    VirtualMachineInstancePropertiesOsProfileWindowsConfigurationCreate
      .nullish(),
});

const VirtualMachineInstancePropertiesSecurityProfileUefiSettingsCreate:
  z.ZodType = z.object({
    "secureBootEnabled": z.boolean().nullish(),
  });

const VirtualMachineInstancePropertiesSecurityProfileCreate: z.ZodType = z
  .object({
    "enableTPM": z.boolean().nullish(),
    "uefiSettings":
      VirtualMachineInstancePropertiesSecurityProfileUefiSettingsCreate
        .nullish(),
    "securityType": z.string().nullish(),
  });

const VirtualHardDiskArmReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ImageArmReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VMDiskSecurityProfileCreate: z.ZodType = z.object({
  "securityEncryptionType": z.string().nullish(),
});

const VirtualMachineInstanceManagedDiskParametersCreate: z.ZodType = z.object({
  "securityProfile": VMDiskSecurityProfileCreate.nullish(),
});

const VirtualMachineInstancePropertiesStorageProfileOsDiskCreate: z.ZodType = z
  .object({
    "id": z.string().nullish(),
    "osType": z.string().nullish(),
    "managedDisk": VirtualMachineInstanceManagedDiskParametersCreate.nullish(),
  });

const VirtualMachineInstancePropertiesStorageProfileCreate: z.ZodType = z
  .object({
    "dataDisks": z.array(VirtualHardDiskArmReferenceCreate).nullish(),
    "imageReference": ImageArmReferenceCreate.nullish(),
    "osDisk": VirtualMachineInstancePropertiesStorageProfileOsDiskCreate
      .nullish(),
    "vmConfigStoragePathId": z.string().nullish(),
  });

const HttpProxyConfigurationCreate: z.ZodType = z.object({
  "httpProxy": z.string().nullish(),
  "httpsProxy": z.string().nullish(),
  "noProxy": z.array(z.string()).nullish(),
  "trustedCa": z.string().nullish(),
});

const GuestAgentInstallStatusCreate: z.ZodType = z.object({});

const VirtualMachineInstancePropertiesCreate: z.ZodType = z.object({
  "hardwareProfile": VirtualMachineInstancePropertiesHardwareProfileCreate
    .nullish(),
  "placementProfile": VirtualMachineInstancePropertiesPlacementProfileCreate
    .nullish(),
  "networkProfile": VirtualMachineInstancePropertiesNetworkProfileCreate
    .nullish(),
  "osProfile": VirtualMachineInstancePropertiesOsProfileCreate.nullish(),
  "securityProfile": VirtualMachineInstancePropertiesSecurityProfileCreate
    .nullish(),
  "storageProfile": VirtualMachineInstancePropertiesStorageProfileCreate
    .nullish(),
  "httpProxyConfig": HttpProxyConfigurationCreate.nullish(),
  "createFromLocal": z.boolean().nullish(),
  "localVmName": z.string().nullish(),
  "guestAgentInstallStatus": GuestAgentInstallStatusCreate.nullish(),
  "resourceUid": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const VirtualMachineInstancePropertiesHardwareProfileVirtualMachineGPUUpdate:
  z.ZodType = z.object({
    "assignmentType": z.string().nullish(),
    "partitionSizeMB": z.number().int().nullish(),
    "gpuName": z.string().nullish(),
  });

const VirtualMachineInstancePropertiesHardwareProfileDynamicMemoryConfigUpdate:
  z.ZodType = z.object({
    "maximumMemoryMB": z.number().int().nullish(),
    "minimumMemoryMB": z.number().int().nullish(),
    "targetMemoryBuffer": z.number().int().nullish(),
    "enabled": z.boolean().nullish(),
  });

const HardwareProfileUpdateUpdate: z.ZodType = z.object({
  "vmSize": z.string().nullish(),
  "processors": z.number().int().nullish(),
  "memoryMB": z.number().int().nullish(),
  "virtualMachineGPUs": z.array(
    VirtualMachineInstancePropertiesHardwareProfileVirtualMachineGPUUpdate,
  ).nullish(),
  "dynamicMemoryConfig":
    VirtualMachineInstancePropertiesHardwareProfileDynamicMemoryConfigUpdate
      .nullish(),
});

const VirtualHardDiskArmReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const StorageProfileUpdateUpdate: z.ZodType = z.object({
  "dataDisks": z.array(VirtualHardDiskArmReferenceUpdate).nullish(),
});

const NetworkInterfaceArmReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const NetworkProfileUpdateUpdate: z.ZodType = z.object({
  "networkInterfaces": z.array(NetworkInterfaceArmReferenceUpdate).nullish(),
});

const OsProfileUpdateLinuxConfigurationUpdate: z.ZodType = z.object({
  "provisionVMAgent": z.boolean().nullish(),
  "provisionVMConfigAgent": z.boolean().nullish(),
});

const OsProfileUpdateWindowsConfigurationUpdate: z.ZodType = z.object({
  "provisionVMAgent": z.boolean().nullish(),
  "provisionVMConfigAgent": z.boolean().nullish(),
});

const OsProfileUpdateUpdate: z.ZodType = z.object({
  "computerName": z.string().nullish(),
  "linuxConfiguration": OsProfileUpdateLinuxConfigurationUpdate.nullish(),
  "windowsConfiguration": OsProfileUpdateWindowsConfigurationUpdate.nullish(),
});

const VirtualMachineInstanceUpdatePropertiesUpdate: z.ZodType = z.object({
  "hardwareProfile": HardwareProfileUpdateUpdate.nullish(),
  "storageProfile": StorageProfileUpdateUpdate.nullish(),
  "networkProfile": NetworkProfileUpdateUpdate.nullish(),
  "osProfile": OsProfileUpdateUpdate.nullish(),
});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.literal("SystemAssigned").nullish(),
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

const VirtualMachineInstancePropertiesHardwareProfileDynamicMemoryConfig:
  z.ZodType = z.looseObject({
    "maximumMemoryMB": z.number().int().describe("Maximum memory in MB")
      .nullish(),
    "minimumMemoryMB": z.number().int().describe("Minimum memory in MB")
      .nullish(),
    "targetMemoryBuffer": z.number().int().describe(
      "Defines the amount of extra memory that should be reserved for a virtual machine instance at runtime, as a percentage of the total memory that the virtual machine instance is thought to need. This only applies to virtual systems with dynamic memory enabled. This property can be in the range of 5 to 2000.",
    ).nullish(),
    "enabled": z.boolean().describe(
      "Specifies whether dynamic memory is enabled for the virtual machine instance. When omitted, dynamic memory remains enabled; setting this to false converts the virtual machine instance to static memory.",
    ).nullish(),
  });

const VirtualMachineInstancePropertiesHardwareProfileVirtualMachineGPU:
  z.ZodType = z.looseObject({
    "assignmentType": z.string().describe("GPU assignment type").nullish(),
    "partitionSizeMB": z.number().int().describe(
      "Size of gpu partition in MB for GPU-P",
    ).nullish(),
    "gpuName": z.string().describe("Name of the GPU").nullish(),
  });

const VirtualMachineInstancePropertiesHardwareProfile: z.ZodType = z
  .looseObject({
    "vmSize": z.string().describe("Enum of VM Sizes").nullish(),
    "processors": z.number().int().describe(
      "number of processors for the virtual machine instance",
    ).nullish(),
    "memoryMB": z.number().int().describe(
      "RAM in MB for the virtual machine instance",
    ).nullish(),
    "dynamicMemoryConfig":
      VirtualMachineInstancePropertiesHardwareProfileDynamicMemoryConfig
        .describe("Dynamic memory config").nullish(),
    "virtualMachineGPUs": z.array(
      VirtualMachineInstancePropertiesHardwareProfileVirtualMachineGPU,
    ).describe(
      "virtualMachineGPUs - list of gpus to be attached to the virtual machine instance",
    ).nullish(),
  });

const VirtualMachineInstancePropertiesPlacementProfile: z.ZodType = z
  .looseObject({
    "zone": z.string().describe("The zone in which the VM should be placed in.")
      .nullish(),
    "strictPlacementPolicy": z.boolean().describe(
      "Specifies whether VM can only failover strictly within the zone it was placed in",
    ).nullish(),
  });

const NetworkInterfaceArmReference: z.ZodType = z.looseObject({
  "id": z.string().describe("The Azure Resource ID for a Network Interface.")
    .nullish(),
});

const VirtualMachineInstancePropertiesNetworkProfile: z.ZodType = z.looseObject(
  {
    "networkInterfaces": z.array(NetworkInterfaceArmReference).describe(
      "NetworkInterfaces - list of network interfaces to be attached to the virtual machine instance",
    ).nullish(),
  },
);

const SshPublicKey: z.ZodType = z.looseObject({
  "path": z.string().describe(
    "Specifies the full path on the created VM where ssh public key is stored. If the file already exists, the specified key is appended to the file. Example: /home/user/.ssh/authorized_keys",
  ).nullish(),
  "keyData": z.string().describe(
    "SSH public key certificate used to authenticate with the VM through ssh. The key needs to be at least 2048-bit and in ssh-rsa format. <br><br> For creating ssh keys, see [Create SSH keys on Linux and Mac for Linux VMs in Azure]https://learn.microsoft.com/azure/virtual-machines/linux/create-ssh-keys-detailed).",
  ).nullish(),
});

const SshConfiguration: z.ZodType = z.looseObject({
  "publicKeys": z.array(SshPublicKey).describe(
    "The list of SSH public keys used to authenticate with linux based VMs.",
  ).nullish(),
});

const VirtualMachineInstancePropertiesOsProfileLinuxConfiguration: z.ZodType = z
  .looseObject({
    "disablePasswordAuthentication": z.boolean().describe(
      "DisablePasswordAuthentication - whether password authentication should be disabled",
    ).nullish(),
    "ssh": SshConfiguration.describe(
      "Specifies the ssh key configuration for a Linux OS.",
    ).nullish(),
    "provisionVMAgent": z.boolean().describe(
      "Used to indicate whether Arc for Servers agent onboarding should be triggered during the virtual machine instance creation process.",
    ).nullish(),
    "provisionVMConfigAgent": z.boolean().describe(
      "Used to indicate whether the VM Config Agent should be installed during the virtual machine creation process.",
    ).nullish(),
  });

const VirtualMachineInstancePropertiesOsProfileWindowsConfiguration: z.ZodType =
  z.looseObject({
    "enableAutomaticUpdates": z.boolean().describe(
      "Whether to EnableAutomaticUpdates on the machine",
    ).nullish(),
    "ssh": SshConfiguration.describe(
      "Specifies the ssh key configuration for Windows OS.",
    ).nullish(),
    "timeZone": z.string().describe("TimeZone for the virtual machine instance")
      .nullish(),
    "provisionVMAgent": z.boolean().describe(
      "Used to indicate whether Arc for Servers agent onboarding should be triggered during the virtual machine instance creation process.",
    ).nullish(),
    "provisionVMConfigAgent": z.boolean().describe(
      "Used to indicate whether the VM Config Agent should be installed during the virtual machine creation process.",
    ).nullish(),
  });

const VirtualMachineInstancePropertiesOsProfile: z.ZodType = z.looseObject({
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "AdminPassword - admin password",
  ).nullish(),
  "adminUsername": z.string().describe("AdminUsername - admin username")
    .nullish(),
  "computerName": z.string().describe("ComputerName - name of the compute")
    .nullish(),
  "linuxConfiguration":
    VirtualMachineInstancePropertiesOsProfileLinuxConfiguration.describe(
      "LinuxConfiguration - linux specific configuration values for the virtual machine instance",
    ).nullish(),
  "windowsConfiguration":
    VirtualMachineInstancePropertiesOsProfileWindowsConfiguration.describe(
      "Windows Configuration for the virtual machine instance",
    ).nullish(),
});

const VirtualMachineInstancePropertiesSecurityProfileUefiSettings: z.ZodType = z
  .looseObject({
    "secureBootEnabled": z.boolean().describe(
      "Specifies whether secure boot should be enabled on the virtual machine instance.",
    ).nullish(),
  });

const VirtualMachineInstancePropertiesSecurityProfile: z.ZodType = z
  .looseObject({
    "enableTPM": z.boolean().describe("Enable TPM flag").nullish(),
    "uefiSettings": VirtualMachineInstancePropertiesSecurityProfileUefiSettings
      .describe("Uefi settings of the virtual machine instance").nullish(),
    "securityType": z.string().describe(
      "Specifies the SecurityType of the virtual machine. EnableTPM and SecureBootEnabled must be set to true for SecurityType to function.",
    ).nullish(),
  });

const VirtualHardDiskArmReference: z.ZodType = z.looseObject({
  "id": z.string().describe("The Azure Resource ID for a Virtual Hard Disk.")
    .nullish(),
});

const ImageArmReference: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "The Azure Resource ID for an image resource used by the virtual machine instance.",
  ).nullish(),
});

const VMDiskSecurityProfile: z.ZodType = z.looseObject({
  "securityEncryptionType": z.string().describe(
    "Specifies the EncryptionType of the managed disk. It is set to NonPersistedTPM for not persisting firmware state in the VMGuestState blob. NOTE: It can be set for only Confidential VMs.",
  ).nullish(),
});

const VirtualMachineInstanceManagedDiskParameters: z.ZodType = z.looseObject({
  "securityProfile": VMDiskSecurityProfile.describe(
    "Specifies the security profile for the managed disk.",
  ).nullish(),
});

const VirtualMachineInstancePropertiesStorageProfileOsDisk: z.ZodType = z
  .looseObject({
    "id": z.string().describe("The Azure Resource ID for a Virtual Hard Disk.")
      .nullish(),
    "osType": z.string().describe(
      "This property allows you to specify the type of the OS that is included in the disk if creating a VM from user-image or a specialized VHD. Possible values are: Windows, Linux.",
    ).nullish(),
    "managedDisk": VirtualMachineInstanceManagedDiskParameters.describe(
      "The managed disk parameters.",
    ).nullish(),
  });

const VirtualMachineInstancePropertiesStorageProfile: z.ZodType = z.looseObject(
  {
    "dataDisks": z.array(VirtualHardDiskArmReference).describe(
      "adds data disks to the virtual machine instance",
    ).nullish(),
    "imageReference": ImageArmReference.describe(
      "Which Image to use for the virtual machine instance",
    ).nullish(),
    "osDisk": VirtualMachineInstancePropertiesStorageProfileOsDisk.describe(
      "VHD to attach as OS disk",
    ).nullish(),
    "vmConfigStoragePathId": z.string().describe(
      "Id of the storage container that hosts the VM configuration file",
    ).nullish(),
  },
);

const HttpProxyConfiguration: z.ZodType = z.looseObject({
  "httpProxy": z.string().meta({ sensitive: true }).describe(
    "The HTTP proxy server endpoint to use.",
  ).nullish(),
  "httpsProxy": z.string().meta({ sensitive: true }).describe(
    "The HTTPS proxy server endpoint to use.",
  ).nullish(),
  "noProxy": z.array(z.string()).describe(
    "The endpoints that should not go through proxy.",
  ).nullish(),
  "trustedCa": z.string().describe(
    "Alternative CA cert to use for connecting to proxy servers.",
  ).nullish(),
});

const InstanceViewStatus: z.ZodType = z.looseObject({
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

const VirtualMachineConfigAgentInstanceView: z.ZodType = z.looseObject({
  "vmConfigAgentVersion": z.string().describe(
    "The VM Config Agent full version.",
  ).nullish(),
  "statuses": z.array(InstanceViewStatus).describe(
    "The resource status information.",
  ).nullish(),
});

const VirtualMachineInstanceView: z.ZodType = z.looseObject({
  "vmAgent": VirtualMachineConfigAgentInstanceView.describe(
    "The VM Config Agent running on the virtual machine.",
  ).nullish(),
});

const VirtualMachineInstanceStatusProvisioningStatus: z.ZodType = z.looseObject(
  {
    "operationId": z.string().describe(
      "The ID of the operation performed on the virtual machine instance",
    ).nullish(),
    "status": z.string().describe(
      "The status of the operation performed on the virtual machine instance [Succeeded, Failed, InProgress]",
    ).nullish(),
  },
);

const OperationStepResult: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "The stable identifier of the step, unique within the operation.",
  ).nullish(),
  "status": z.string().describe("The current status of the step.").nullish(),
  "message": z.string().describe(
    "Additional information about the step, such as the reason for a failure.",
  ).nullish(),
  "completedTime": z.string().describe(
    "The time the step completed, in UTC. Omitted while the step is in progress.",
  ).nullish(),
});

const VirtualMachineInstanceStatus: z.ZodType = z.looseObject({
  "errorCode": z.string().describe("VirtualMachine provisioning error code")
    .nullish(),
  "errorMessage": z.string().describe("Descriptive error message").nullish(),
  "powerState": z.string().describe(
    "The power state of the virtual machine instance",
  ).nullish(),
  "provisioningStatus": VirtualMachineInstanceStatusProvisioningStatus.describe(
    "Provisioning status of the virtual machine instance",
  ).nullish(),
  "operationDetails": z.array(OperationStepResult).describe(
    "Ordered steps of the current operation on the virtual machine instance. Steps are replaced when a new operation begins and are omitted when no step details are available.",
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

const GuestAgentInstallStatus: z.ZodType = z.looseObject({
  "vmUuid": z.string().describe("Specifies the VM's unique SMBIOS ID.")
    .nullish(),
  "status": z.string().describe(
    "The installation status of the hybrid machine agent installation.",
  ).nullish(),
  "lastStatusChange": z.string().describe("The time of the last status change.")
    .nullish(),
  "agentVersion": z.string().describe("The hybrid machine agent full version.")
    .nullish(),
  "errorDetails": z.array(ErrorDetail).describe(
    "Details about the error state.",
  ).nullish(),
});

const VirtualMachineInstanceProperties: z.ZodType = z.looseObject({
  "hardwareProfile": VirtualMachineInstancePropertiesHardwareProfile.describe(
    "HardwareProfile - Specifies the hardware settings for the virtual machine instance.",
  ).nullish(),
  "placementProfile": VirtualMachineInstancePropertiesPlacementProfile.describe(
    "PlacementProfile - Specifies the placement related settings for the virtual machine.",
  ).nullish(),
  "networkProfile": VirtualMachineInstancePropertiesNetworkProfile.describe(
    "NetworkProfile - describes the network configuration the virtual machine instance",
  ).nullish(),
  "osProfile": VirtualMachineInstancePropertiesOsProfile.describe(
    "OsProfile - describes the configuration of the operating system and sets login data",
  ).nullish(),
  "securityProfile": VirtualMachineInstancePropertiesSecurityProfile.describe(
    "SecurityProfile - Specifies the security settings for the virtual machine instance.",
  ).nullish(),
  "storageProfile": VirtualMachineInstancePropertiesStorageProfile.describe(
    "StorageProfile - contains information about the disks and storage information for the virtual machine instance",
  ).nullish(),
  "httpProxyConfig": HttpProxyConfiguration.describe(
    "HTTP Proxy configuration for the VM.",
  ).nullish(),
  "createFromLocal": z.boolean().describe(
    "Boolean indicating whether this is an existing local virtual machine or if one should be created.",
  ).nullish(),
  "localVmName": z.string().describe(
    "HyperV name of the VM. This is only applicable when createFromLocal is true.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the virtual machine instance.",
  ).nullish(),
  "instanceView": VirtualMachineInstanceView.describe(
    "The virtual machine instance view.",
  ).nullish(),
  "status": VirtualMachineInstanceStatus.describe(
    "The observed state of virtual machine instances",
  ).nullish(),
  "guestAgentInstallStatus": GuestAgentInstallStatus.describe(
    "Guest agent install status.",
  ).nullish(),
  "vmId": z.string().describe(
    "The SMBIOS GUID of the VM (hybrid compute identity). This is null for non-secure VMs and is populated for TrustedLaunch and ConfidentialVM VMs.",
  ).nullish(),
  "resourceUid": z.string().describe(
    "Unique identifier defined by ARC to identify the guest of the VM.",
  ).nullish(),
  "hyperVVmId": z.string().describe(
    "Unique identifier for the Hyper-V VM resource.",
  ).nullish(),
  "hostNodeName": z.string().describe(
    "Name of the host node that the VM is on.",
  ).nullish(),
  "hostNodeIpAddress": z.string().describe(
    "Name of the host node that the VM is on.",
  ).nullish(),
});

const ExtendedLocation: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const UserAssignedIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity: z.ZodType = z.looseObject({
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

const VirtualMachineInstance: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("name of virtual machine").nullish(),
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
    "The extendedLocation of the resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": VirtualMachineInstancePropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": VirtualMachineInstanceUpdatePropertiesUpdate.nullish(),
  "identity": IdentityUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
    "hardwareProfile": z.object({
      "vmSize": z.string().describe(
        "Enum of VM Sizes Known values: Default, Standard_A2_v2, Standard_A4_v2, Standard_D2s_v3, Standard_D4s_v3, Standard_D8s_v3, Standard_D16s_v3, Standard_D32s_v3, Standard_DS2_v2, Standard_DS3_v2, Standard_DS4_v2, Standard_DS5_v2, Standard_DS13_v2, Standard_K8S_v1, Standard_K8S2_v1, Standard_K8S3_v1, Standard_K8S4_v1, Standard_NK6, Standard_NK12, Standard_NV6, Standard_NV12, Standard_K8S5_v1, Custom.",
      ).nullish(),
      "processors": z.number().int().describe(
        "number of processors for the virtual machine instance",
      ).nullish(),
      "memoryMB": z.number().int().describe(
        "RAM in MB for the virtual machine instance",
      ).nullish(),
      "dynamicMemoryConfig":
        VirtualMachineInstancePropertiesHardwareProfileDynamicMemoryConfigInput
          .describe("Dynamic memory config").nullish(),
      "virtualMachineGPUs": z.array(
        VirtualMachineInstancePropertiesHardwareProfileVirtualMachineGPUInput,
      ).describe(
        "virtualMachineGPUs - list of gpus to be attached to the virtual machine instance",
      ).nullish(),
    }).describe(
      "HardwareProfile - Specifies the hardware settings for the virtual machine instance.",
    ).nullish(),
    "placementProfile": VirtualMachineInstancePropertiesPlacementProfileInput
      .describe(
        "PlacementProfile - Specifies the placement related settings for the virtual machine.",
      ).nullish(),
    "networkProfile": z.object({
      "networkInterfaces": z.array(NetworkInterfaceArmReferenceInput).describe(
        "NetworkInterfaces - list of network interfaces to be attached to the virtual machine instance",
      ).nullish(),
    }).describe(
      "NetworkProfile - describes the network configuration the virtual machine instance",
    ).nullish(),
    "osProfile": z.object({
      "adminPassword": z.string().meta({ sensitive: true }).describe(
        "AdminPassword - admin password Set at create; cannot change.",
      ).nullish(),
      "adminUsername": z.string().describe("AdminUsername - admin username")
        .nullish(),
      "computerName": z.string().describe("ComputerName - name of the compute")
        .nullish(),
      "linuxConfiguration": z.object({
        "disablePasswordAuthentication": z.boolean().describe(
          "DisablePasswordAuthentication - whether password authentication should be disabled",
        ).nullish(),
        "ssh": SshConfigurationInput.describe(
          "Specifies the ssh key configuration for a Linux OS.",
        ).nullish(),
        "provisionVMAgent": z.boolean().describe(
          "Used to indicate whether Arc for Servers agent onboarding should be triggered during the virtual machine instance creation process.",
        ).nullish(),
        "provisionVMConfigAgent": z.boolean().describe(
          "Used to indicate whether the VM Config Agent should be installed during the virtual machine creation process.",
        ).nullish(),
      }).describe(
        "LinuxConfiguration - linux specific configuration values for the virtual machine instance",
      ).nullish(),
      "windowsConfiguration": z.object({
        "enableAutomaticUpdates": z.boolean().describe(
          "Whether to EnableAutomaticUpdates on the machine",
        ).nullish(),
        "ssh": SshConfigurationInput.describe(
          "Specifies the ssh key configuration for Windows OS.",
        ).nullish(),
        "timeZone": z.string().describe(
          "TimeZone for the virtual machine instance",
        ).nullish(),
        "provisionVMAgent": z.boolean().describe(
          "Used to indicate whether Arc for Servers agent onboarding should be triggered during the virtual machine instance creation process.",
        ).nullish(),
        "provisionVMConfigAgent": z.boolean().describe(
          "Used to indicate whether the VM Config Agent should be installed during the virtual machine creation process.",
        ).nullish(),
      }).describe("Windows Configuration for the virtual machine instance")
        .nullish(),
    }).describe(
      "OsProfile - describes the configuration of the operating system and sets login data",
    ).nullish(),
    "securityProfile": VirtualMachineInstancePropertiesSecurityProfileInput
      .describe(
        "SecurityProfile - Specifies the security settings for the virtual machine instance.",
      ).nullish(),
    "storageProfile": z.object({
      "dataDisks": z.array(VirtualHardDiskArmReferenceInput).describe(
        "adds data disks to the virtual machine instance",
      ).nullish(),
      "imageReference": ImageArmReferenceInput.describe(
        "Which Image to use for the virtual machine instance Set at create; cannot change.",
      ).nullish(),
      "osDisk": VirtualMachineInstancePropertiesStorageProfileOsDiskInput
        .describe("VHD to attach as OS disk").nullish(),
      "vmConfigStoragePathId": z.string().describe(
        "Id of the storage container that hosts the VM configuration file",
      ).nullish(),
    }).describe(
      "StorageProfile - contains information about the disks and storage information for the virtual machine instance",
    ).nullish(),
    "httpProxyConfig": HttpProxyConfigurationInput.describe(
      "HTTP Proxy configuration for the VM.",
    ).nullish(),
    "createFromLocal": z.boolean().describe(
      "Boolean indicating whether this is an existing local virtual machine or if one should be created.",
    ).nullish(),
    "localVmName": z.string().describe(
      "HyperV name of the VM. This is only applicable when createFromLocal is true.",
    ).nullish(),
    "guestAgentInstallStatus": GuestAgentInstallStatusInput.describe(
      "Guest agent install status.",
    ).nullish(),
    "resourceUid": z.string().describe(
      "Unique identifier defined by ARC to identify the guest of the VM.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
  "identity": z.object({
    "type": z.union([z.string(), z.literal("SystemAssigned")]).describe(
      "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
    ).nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityInput.nullable().nullable(),
    ).describe("The identities assigned to this resource by the user.")
      .nullish(),
  }).describe("The managed service identities assigned to this resource.")
    .nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/virtualMachineInstances. Registered at `@swamp/azure/azurestackhci/virtual-machine-instance`. */
export const model = {
  type: "@swamp/azure/azurestackhci/virtual-machine-instance",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.AzureStackHCI/virtualMachineInstances as last read from Azure",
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
      description: "Gets a virtual machine instance",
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
      arguments: z.object({}),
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
    "start": {
      description: "The operation to start a virtual machine instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "The operation to stop a virtual machine instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "restart": {
      description: "The operation to restart a virtual machine instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "pause": {
      description: "The operation to pause a virtual machine instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["pause"], "pause", args, true),
    },
    "save": {
      description: "The operation to save a virtual machine instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["save"], "save", args, true),
    },
    "powerOff": {
      description: "The operation to power off a virtual machine instance.",
      arguments: z.object({
        "skipShutdown": z.boolean().describe(
          "Indicates whether to perform an immediate shut down. When set to true, the VM is forcefully shut down. If not specified, the default value is false, and the operation attempts a graceful shut down of the VM.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["powerOff"], "powerOff", args, true),
    },
  },
};
