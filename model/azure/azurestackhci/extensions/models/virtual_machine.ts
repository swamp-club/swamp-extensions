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

// Auto-generated extension model for @swamp/azure/azurestackhci/virtual-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/virtualMachines.
 *
 * Gets a virtual machine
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualMachines/{virtualMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualMachines/{virtualMachineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualMachines/{virtualMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualMachines/{virtualMachineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualMachines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureStackHCI/virtualMachines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualMachines/{virtualMachineName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualMachines/{virtualMachineName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualMachines/{virtualMachineName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "virtualMachines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualMachines/{virtualMachineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualMachineName": "name",
    },
    "knownApiVersions": [
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.hardwareProfile.memoryMB",
        "2022-12-15-preview",
        null,
      ],
      [
        "properties.hardwareProfile.dynamicMemoryConfig.maximumMemoryMB",
        "2022-12-15-preview",
        null,
      ],
      [
        "properties.hardwareProfile.dynamicMemoryConfig.minimumMemoryMB",
        "2022-12-15-preview",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.provisionVMAgent",
        "2021-09-01-preview",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.provisionVMAgent",
        "2021-09-01-preview",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings",
        "2021-09-01-preview",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.secureBootEnabled",
        "2021-09-01-preview",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].id",
        "2022-12-15-preview",
        null,
      ],
      [
        "properties.storageProfile.imageReference.id",
        "2022-12-15-preview",
        null,
      ],
      [
        "properties.storageProfile.osDisk",
        "2021-09-01-preview",
        null,
      ],
      [
        "properties.storageProfile.osDisk.id",
        "2021-09-01-preview",
        null,
      ],
      [
        "properties.storageProfile.vmConfigStoragePathId",
        "2022-12-15-preview",
        null,
      ],
      [
        "properties.guestAgentProfile",
        "2021-09-01-preview",
        null,
      ],
      [
        "identity",
        "2021-09-01-preview",
        null,
      ],
      [
        "identity.type",
        "2021-09-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const GuestAgentProfileInput: z.ZodType = z.object({});

const VirtualMachinePropertiesInput: z.ZodType = z.object({
  "hardwareProfile": z.object({
    "vmSize": z.string().describe(
      "Known values: Default, Standard_A2_v2, Standard_A4_v2, Standard_D2s_v3, Standard_D4s_v3, Standard_D8s_v3, Standard_D16s_v3, Standard_D32s_v3, Standard_DS2_v2, Standard_DS3_v2, Standard_DS4_v2, Standard_DS5_v2, Standard_DS13_v2, Standard_K8S_v1, Standard_K8S2_v1, Standard_K8S3_v1, Standard_K8S4_v1, Standard_NK6, Standard_NK12, Standard_NV6, Standard_NV12, Standard_K8S5_v1, Custom.",
    ).nullish(),
    "processors": z.number().int().describe(
      "number of processors for the virtual machine",
    ).nullish(),
    "memoryMB": z.number().int().describe("RAM in MB for the virtual machine")
      .nullish(),
    "dynamicMemoryConfig": z.object({
      "maximumMemoryMB": z.number().int().nullish(),
      "minimumMemoryMB": z.number().int().nullish(),
      "targetMemoryBuffer": z.number().int().describe(
        "Defines the amount of extra memory that should be reserved for a virtual machine at runtime, as a percentage of the total memory that the virtual machine is thought to need. This only applies to virtual systems with dynamic memory enabled. This property can be in the range of 5 to 2000.",
      ).nullish(),
    }).nullish(),
  }).describe(
    "HardwareProfile - Specifies the hardware settings for the virtual machine.",
  ).nullish(),
  "networkProfile": z.object({
    "networkInterfaces": z.array(z.object({
      "id": z.string().describe("ID - Resource Id of the network interface")
        .nullish(),
    })).describe(
      "NetworkInterfaces - list of network interfaces to be attached to the virtual machine",
    ).nullish(),
  }).describe(
    "NetworkProfile - describes the network configuration the virtual machine",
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
      "ssh": z.object({
        "publicKeys": z.array(z.object({
          "keyData": z.string().describe(
            "KeyData - SSH public key certificate used to authenticate with the VM through ssh. The key needs to be at least 2048-bit and in ssh-rsa format. <br><br> For creating ssh keys, see [Create SSH keys on Linux and Mac for Li      nux VMs in Azure](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-linux-mac-create-ssh-keys?toc=%2fazure%2fvirtual-machines%2flinux%2ftoc.json).",
          ).nullish(),
          "path": z.string().describe(
            "Path - Specifies the full path on the created VM where ssh public key is stored. If the file already exists, the specified key is appended to the file. Example: /home/user/.ssh/authorized_keys",
          ).nullish(),
        })).describe(
          "PublicKeys - The list of SSH public keys used to authenticate with linux based VMs.",
        ).nullish(),
      }).describe("SSH - contains settings related to ssh configuration")
        .nullish(),
      "provisionVMAgent": z.boolean().describe(
        "Used to indicate whether Arc for Servers agent onboarding should be triggered during the virtual machine creation process.",
      ).nullish(),
    }).describe(
      "LinuxConfiguration - linux specific configuration values for the virtual machine",
    ).nullish(),
    "osType": z.string().describe(
      "OsType - string specifying whether the OS is Linux or Windows Known values: Linux, Windows.",
    ).nullish(),
    "windowsConfiguration": z.object({
      "enableAutomaticUpdates": z.boolean().describe(
        "Whether to EnableAutomaticUpdates on the machine",
      ).nullish(),
      "ssh": z.object({
        "publicKeys": z.array(z.object({
          "keyData": z.string().describe(
            "KeyData - SSH public key certificate used to authenticate with the VM through ssh. The key needs to be at least 2048-bit and in ssh-rsa format. <br><br> For creating ssh keys, see [Create SSH keys on Linux and Mac for Li      nux VMs in Azure](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-linux-mac-create-ssh-keys?toc=%2fazure%2fvirtual-machines%2flinux%2ftoc.json).",
          ).nullish(),
          "path": z.string().describe(
            "Path - Specifies the full path on the created VM where ssh public key is stored. If the file already exists, the specified key is appended to the file. Example: /home/user/.ssh/authorized_keys",
          ).nullish(),
        })).describe(
          "PublicKeys - The list of SSH public keys used to authenticate with linux based VMs.",
        ).nullish(),
      }).describe("SSH Configuration").nullish(),
      "timeZone": z.string().describe("TimeZone for the virtual machine")
        .nullish(),
      "provisionVMAgent": z.boolean().describe(
        "Used to indicate whether Arc for Servers agent onboarding should be triggered during the virtual machine creation process.",
      ).nullish(),
    }).describe("Windows Configuration for the virtual machine ").nullish(),
  }).describe(
    "OsProfile - describes the configuration of the operating system and sets login data",
  ).nullish(),
  "securityProfile": z.object({
    "enableTPM": z.boolean().nullish(),
    "uefiSettings": z.object({
      "secureBootEnabled": z.boolean().describe(
        "Specifies whether secure boot should be enabled on the virtual machine.",
      ).nullish(),
    }).nullish(),
  }).describe(
    "SecurityProfile - Specifies the security settings for the virtual machine.",
  ).nullish(),
  "storageProfile": z.object({
    "dataDisks": z.array(z.object({
      "id": z.string().describe("Resource ID of the data disk").nullish(),
    })).describe("adds data disks to the virtual machine").nullish(),
    "imageReference": z.object({
      "id": z.string().describe(
        "Resource ID of the image Set at create; cannot change.",
      ).nullish(),
    }).describe("Which Image to use for the virtual machine").nullish(),
    "osDisk": z.object({
      "id": z.string().describe("Resource ID of the OS disk").nullish(),
    }).describe("VHD to attach as OS disk").nullish(),
    "vmConfigStoragePathId": z.string().describe(
      "Id of the storage container that hosts the VM configuration file",
    ).nullish(),
  }).describe(
    "StorageProfile - contains information about the disks and storage information for the virtual machine",
  ).nullish(),
  "guestAgentProfile": GuestAgentProfileInput.describe(
    "Guest agent status properties.",
  ).nullish(),
});

const ExtendedLocationInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: CustomLocation.",
  ).nullish(),
});

const IdentityInput: z.ZodType = z.object({
  "type": z.enum(["SystemAssigned"]).describe("The identity type.").nullish(),
});

const GuestAgentProfileCreate: z.ZodType = z.object({});

const VirtualMachinePropertiesCreate: z.ZodType = z.object({
  "hardwareProfile": z.object({
    "vmSize": z.string().nullish(),
    "processors": z.number().int().nullish(),
    "memoryMB": z.number().int().nullish(),
    "dynamicMemoryConfig": z.object({
      "maximumMemoryMB": z.number().int().nullish(),
      "minimumMemoryMB": z.number().int().nullish(),
      "targetMemoryBuffer": z.number().int().nullish(),
    }).nullish(),
  }).nullish(),
  "networkProfile": z.object({
    "networkInterfaces": z.array(z.object({
      "id": z.string().nullish(),
    })).nullish(),
  }).nullish(),
  "osProfile": z.object({
    "adminPassword": z.string().nullish(),
    "adminUsername": z.string().nullish(),
    "computerName": z.string().nullish(),
    "linuxConfiguration": z.object({
      "disablePasswordAuthentication": z.boolean().nullish(),
      "ssh": z.object({
        "publicKeys": z.array(z.object({
          "keyData": z.string().nullish(),
          "path": z.string().nullish(),
        })).nullish(),
      }).nullish(),
      "provisionVMAgent": z.boolean().nullish(),
    }).nullish(),
    "osType": z.string().nullish(),
    "windowsConfiguration": z.object({
      "enableAutomaticUpdates": z.boolean().nullish(),
      "ssh": z.object({
        "publicKeys": z.array(z.object({
          "keyData": z.string().nullish(),
          "path": z.string().nullish(),
        })).nullish(),
      }).nullish(),
      "timeZone": z.string().nullish(),
      "provisionVMAgent": z.boolean().nullish(),
    }).nullish(),
  }).nullish(),
  "securityProfile": z.object({
    "enableTPM": z.boolean().nullish(),
    "uefiSettings": z.object({
      "secureBootEnabled": z.boolean().nullish(),
    }).nullish(),
  }).nullish(),
  "storageProfile": z.object({
    "dataDisks": z.array(z.object({
      "id": z.string().nullish(),
    })).nullish(),
    "imageReference": z.object({
      "id": z.string().nullish(),
    }).nullish(),
    "osDisk": z.object({
      "id": z.string().nullish(),
    }).nullish(),
    "vmConfigStoragePathId": z.string().nullish(),
  }).nullish(),
  "guestAgentProfile": GuestAgentProfileCreate.nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const HardwareProfileUpdateUpdate: z.ZodType = z.object({
  "vmSize": z.string().nullish(),
  "processors": z.number().int().nullish(),
  "memoryMB": z.number().int().nullish(),
});

const StorageProfileUpdateUpdate: z.ZodType = z.object({
  "dataDisks": z.array(z.object({
    "id": z.string().nullish(),
  })).nullish(),
});

const NetworkProfileUpdateUpdate: z.ZodType = z.object({
  "networkInterfaces": z.array(z.object({
    "id": z.string().nullish(),
  })).nullish(),
});

const VirtualMachineUpdatePropertiesUpdate: z.ZodType = z.object({
  "hardwareProfile": HardwareProfileUpdateUpdate.nullish(),
  "storageProfile": StorageProfileUpdateUpdate.nullish(),
  "networkProfile": NetworkProfileUpdateUpdate.nullish(),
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

const VirtualMachineStatus: z.ZodType = z.looseObject({
  "errorCode": z.string().describe("VirtualMachine provisioning error code")
    .nullish(),
  "errorMessage": z.string().describe("Descriptive error message").nullish(),
  "powerState": z.string().describe("The power state of the virtual machine")
    .nullish(),
  "provisioningStatus": z.looseObject({
    "operationId": z.string().describe(
      "The ID of the operation performed on the virtual machine",
    ).nullish(),
    "status": z.string().describe(
      "The status of the operation performed on the virtual machine [Succeeded, Failed, InProgress]",
    ).nullish(),
  }).nullish(),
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
  "agentVersion": z.string().describe("The hybrid machine agent full version.")
    .nullish(),
  "errorDetails": z.array(ErrorDetail).describe(
    "Details about the error state.",
  ).nullish(),
});

const VirtualMachineProperties: z.ZodType = z.looseObject({
  "hardwareProfile": z.looseObject({
    "vmSize": z.string().nullish(),
    "processors": z.number().int().describe(
      "number of processors for the virtual machine",
    ).nullish(),
    "memoryMB": z.number().int().describe("RAM in MB for the virtual machine")
      .nullish(),
    "dynamicMemoryConfig": z.looseObject({
      "maximumMemoryMB": z.number().int().nullish(),
      "minimumMemoryMB": z.number().int().nullish(),
      "targetMemoryBuffer": z.number().int().describe(
        "Defines the amount of extra memory that should be reserved for a virtual machine at runtime, as a percentage of the total memory that the virtual machine is thought to need. This only applies to virtual systems with dynamic memory enabled. This property can be in the range of 5 to 2000.",
      ).nullish(),
    }).nullish(),
  }).describe(
    "HardwareProfile - Specifies the hardware settings for the virtual machine.",
  ).nullish(),
  "networkProfile": z.looseObject({
    "networkInterfaces": z.array(z.looseObject({
      "id": z.string().describe("ID - Resource Id of the network interface")
        .nullish(),
    })).describe(
      "NetworkInterfaces - list of network interfaces to be attached to the virtual machine",
    ).nullish(),
  }).describe(
    "NetworkProfile - describes the network configuration the virtual machine",
  ).nullish(),
  "osProfile": z.looseObject({
    "adminPassword": z.string().meta({ sensitive: true }).describe(
      "AdminPassword - admin password",
    ).nullish(),
    "adminUsername": z.string().describe("AdminUsername - admin username")
      .nullish(),
    "computerName": z.string().describe("ComputerName - name of the compute")
      .nullish(),
    "linuxConfiguration": z.looseObject({
      "disablePasswordAuthentication": z.boolean().describe(
        "DisablePasswordAuthentication - whether password authentication should be disabled",
      ).nullish(),
      "ssh": z.looseObject({
        "publicKeys": z.array(z.looseObject({
          "keyData": z.string().describe(
            "KeyData - SSH public key certificate used to authenticate with the VM through ssh. The key needs to be at least 2048-bit and in ssh-rsa format. <br><br> For creating ssh keys, see [Create SSH keys on Linux and Mac for Li      nux VMs in Azure](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-linux-mac-create-ssh-keys?toc=%2fazure%2fvirtual-machines%2flinux%2ftoc.json).",
          ).nullish(),
          "path": z.string().describe(
            "Path - Specifies the full path on the created VM where ssh public key is stored. If the file already exists, the specified key is appended to the file. Example: /home/user/.ssh/authorized_keys",
          ).nullish(),
        })).describe(
          "PublicKeys - The list of SSH public keys used to authenticate with linux based VMs.",
        ).nullish(),
      }).describe("SSH - contains settings related to ssh configuration")
        .nullish(),
      "provisionVMAgent": z.boolean().describe(
        "Used to indicate whether Arc for Servers agent onboarding should be triggered during the virtual machine creation process.",
      ).nullish(),
    }).describe(
      "LinuxConfiguration - linux specific configuration values for the virtual machine",
    ).nullish(),
    "osType": z.string().describe(
      "OsType - string specifying whether the OS is Linux or Windows",
    ).nullish(),
    "windowsConfiguration": z.looseObject({
      "enableAutomaticUpdates": z.boolean().describe(
        "Whether to EnableAutomaticUpdates on the machine",
      ).nullish(),
      "ssh": z.looseObject({
        "publicKeys": z.array(z.looseObject({
          "keyData": z.string().describe(
            "KeyData - SSH public key certificate used to authenticate with the VM through ssh. The key needs to be at least 2048-bit and in ssh-rsa format. <br><br> For creating ssh keys, see [Create SSH keys on Linux and Mac for Li      nux VMs in Azure](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-linux-mac-create-ssh-keys?toc=%2fazure%2fvirtual-machines%2flinux%2ftoc.json).",
          ).nullish(),
          "path": z.string().describe(
            "Path - Specifies the full path on the created VM where ssh public key is stored. If the file already exists, the specified key is appended to the file. Example: /home/user/.ssh/authorized_keys",
          ).nullish(),
        })).describe(
          "PublicKeys - The list of SSH public keys used to authenticate with linux based VMs.",
        ).nullish(),
      }).describe("SSH Configuration").nullish(),
      "timeZone": z.string().describe("TimeZone for the virtual machine")
        .nullish(),
      "provisionVMAgent": z.boolean().describe(
        "Used to indicate whether Arc for Servers agent onboarding should be triggered during the virtual machine creation process.",
      ).nullish(),
    }).describe("Windows Configuration for the virtual machine ").nullish(),
  }).describe(
    "OsProfile - describes the configuration of the operating system and sets login data",
  ).nullish(),
  "securityProfile": z.looseObject({
    "enableTPM": z.boolean().nullish(),
    "uefiSettings": z.looseObject({
      "secureBootEnabled": z.boolean().describe(
        "Specifies whether secure boot should be enabled on the virtual machine.",
      ).nullish(),
    }).nullish(),
  }).describe(
    "SecurityProfile - Specifies the security settings for the virtual machine.",
  ).nullish(),
  "storageProfile": z.looseObject({
    "dataDisks": z.array(z.looseObject({
      "id": z.string().describe("Resource ID of the data disk").nullish(),
    })).describe("adds data disks to the virtual machine").nullish(),
    "imageReference": z.looseObject({
      "id": z.string().describe("Resource ID of the image").nullish(),
    }).describe("Which Image to use for the virtual machine").nullish(),
    "osDisk": z.looseObject({
      "id": z.string().describe("Resource ID of the OS disk").nullish(),
    }).describe("VHD to attach as OS disk").nullish(),
    "vmConfigStoragePathId": z.string().describe(
      "Id of the storage container that hosts the VM configuration file",
    ).nullish(),
  }).describe(
    "StorageProfile - contains information about the disks and storage information for the virtual machine",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the virtual machine.",
  ).nullish(),
  "status": VirtualMachineStatus.describe(
    "The observed state of virtual machines",
  ).nullish(),
  "guestAgentProfile": GuestAgentProfile.describe(
    "Guest agent status properties.",
  ).nullish(),
  "vmId": z.string().describe("Unique identifier for the vm resource.")
    .nullish(),
});

const ExtendedLocation: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const Identity: z.ZodType = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("The identity type.").nullish(),
});

const VirtualMachines: z.ZodType = z.looseObject({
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
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": VirtualMachineProperties.describe(
    "Properties under the virtual machine resource",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
  "identity": Identity.describe("Identity for the resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": VirtualMachinePropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "identity": IdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": VirtualMachineUpdatePropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "name": z.string().describe(
    "Name of the virtual-machine (path parameter virtualMachineName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "hardwareProfile": z.object({
      "vmSize": z.string().describe(
        "Known values: Default, Standard_A2_v2, Standard_A4_v2, Standard_D2s_v3, Standard_D4s_v3, Standard_D8s_v3, Standard_D16s_v3, Standard_D32s_v3, Standard_DS2_v2, Standard_DS3_v2, Standard_DS4_v2, Standard_DS5_v2, Standard_DS13_v2, Standard_K8S_v1, Standard_K8S2_v1, Standard_K8S3_v1, Standard_K8S4_v1, Standard_NK6, Standard_NK12, Standard_NV6, Standard_NV12, Standard_K8S5_v1, Custom.",
      ).nullish(),
      "processors": z.number().int().describe(
        "number of processors for the virtual machine",
      ).nullish(),
      "memoryMB": z.number().int().describe("RAM in MB for the virtual machine")
        .nullish(),
      "dynamicMemoryConfig": z.object({
        "maximumMemoryMB": z.number().int().nullish(),
        "minimumMemoryMB": z.number().int().nullish(),
        "targetMemoryBuffer": z.number().int().describe(
          "Defines the amount of extra memory that should be reserved for a virtual machine at runtime, as a percentage of the total memory that the virtual machine is thought to need. This only applies to virtual systems with dynamic memory enabled. This property can be in the range of 5 to 2000.",
        ).nullish(),
      }).nullish(),
    }).describe(
      "HardwareProfile - Specifies the hardware settings for the virtual machine.",
    ).nullish(),
    "networkProfile": z.object({
      "networkInterfaces": z.union([
        z.array(z.object({
          "id": z.string().describe("ID - Resource Id of the network interface")
            .nullish(),
        })),
        z.array(z.object({
          "id": z.string().describe("ID - Resource ID of the network interface")
            .nullish(),
        })),
      ]).describe(
        "NetworkInterfaces - list of network interfaces to be attached to the virtual machine",
      ).nullish(),
    }).describe(
      "NetworkProfile - describes the network configuration the virtual machine",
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
        "ssh": z.object({
          "publicKeys": z.array(z.object({
            "keyData": z.string().describe(
              "KeyData - SSH public key certificate used to authenticate with the VM through ssh. The key needs to be at least 2048-bit and in ssh-rsa format. <br><br> For creating ssh keys, see [Create SSH keys on Linux and Mac for Li      nux VMs in Azure](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-linux-mac-create-ssh-keys?toc=%2fazure%2fvirtual-machines%2flinux%2ftoc.json).",
            ).nullish(),
            "path": z.string().describe(
              "Path - Specifies the full path on the created VM where ssh public key is stored. If the file already exists, the specified key is appended to the file. Example: /home/user/.ssh/authorized_keys",
            ).nullish(),
          })).describe(
            "PublicKeys - The list of SSH public keys used to authenticate with linux based VMs.",
          ).nullish(),
        }).describe("SSH - contains settings related to ssh configuration")
          .nullish(),
        "provisionVMAgent": z.boolean().describe(
          "Used to indicate whether Arc for Servers agent onboarding should be triggered during the virtual machine creation process.",
        ).nullish(),
      }).describe(
        "LinuxConfiguration - linux specific configuration values for the virtual machine",
      ).nullish(),
      "osType": z.string().describe(
        "OsType - string specifying whether the OS is Linux or Windows Known values: Linux, Windows.",
      ).nullish(),
      "windowsConfiguration": z.object({
        "enableAutomaticUpdates": z.boolean().describe(
          "Whether to EnableAutomaticUpdates on the machine",
        ).nullish(),
        "ssh": z.object({
          "publicKeys": z.array(z.object({
            "keyData": z.string().describe(
              "KeyData - SSH public key certificate used to authenticate with the VM through ssh. The key needs to be at least 2048-bit and in ssh-rsa format. <br><br> For creating ssh keys, see [Create SSH keys on Linux and Mac for Li      nux VMs in Azure](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-linux-mac-create-ssh-keys?toc=%2fazure%2fvirtual-machines%2flinux%2ftoc.json).",
            ).nullish(),
            "path": z.string().describe(
              "Path - Specifies the full path on the created VM where ssh public key is stored. If the file already exists, the specified key is appended to the file. Example: /home/user/.ssh/authorized_keys",
            ).nullish(),
          })).describe(
            "PublicKeys - The list of SSH public keys used to authenticate with linux based VMs.",
          ).nullish(),
        }).describe("SSH Configuration").nullish(),
        "timeZone": z.string().describe("TimeZone for the virtual machine")
          .nullish(),
        "provisionVMAgent": z.boolean().describe(
          "Used to indicate whether Arc for Servers agent onboarding should be triggered during the virtual machine creation process.",
        ).nullish(),
      }).describe("Windows Configuration for the virtual machine ").nullish(),
    }).describe(
      "OsProfile - describes the configuration of the operating system and sets login data",
    ).nullish(),
    "securityProfile": z.object({
      "enableTPM": z.boolean().nullish(),
      "uefiSettings": z.object({
        "secureBootEnabled": z.boolean().describe(
          "Specifies whether secure boot should be enabled on the virtual machine.",
        ).nullish(),
      }).nullish(),
    }).describe(
      "SecurityProfile - Specifies the security settings for the virtual machine.",
    ).nullish(),
    "storageProfile": z.object({
      "dataDisks": z.union([
        z.array(z.object({
          "id": z.string().describe("Resource ID of the data disk").nullish(),
        })),
        z.array(z.object({
          "id": z.string().nullish(),
        })),
      ]).describe("adds data disks to the virtual machine").nullish(),
      "imageReference": z.object({
        "id": z.string().describe(
          "Resource ID of the image Set at create; cannot change.",
        ).nullish(),
      }).describe("Which Image to use for the virtual machine").nullish(),
      "osDisk": z.object({
        "id": z.string().describe("Resource ID of the OS disk").nullish(),
      }).describe("VHD to attach as OS disk").nullish(),
      "vmConfigStoragePathId": z.string().describe(
        "Id of the storage container that hosts the VM configuration file",
      ).nullish(),
    }).describe(
      "StorageProfile - contains information about the disks and storage information for the virtual machine",
    ).nullish(),
    "guestAgentProfile": GuestAgentProfileInput.describe(
      "Guest agent status properties.",
    ).nullish(),
  }).describe("Properties under the virtual machine resource").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
  "identity": IdentityInput.describe("Identity for the resource.").nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/virtualMachines. Registered at `@swamp/azure/azurestackhci/virtual-machine`. */
export const model = {
  type: "@swamp/azure/azurestackhci/virtual-machine",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.AzureStackHCI/virtualMachines as last read from Azure",
      schema: VirtualMachines,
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
      schema: VirtualMachines,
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
      description: "Gets a virtual machine",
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
      description: "The operation to update a virtual machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete a virtual machine.",
      arguments: z.object({}),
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
    "restart": {
      description: "The operation to restart a virtual machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "start": {
      description: "The operation to start a virtual machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "The operation to stop a virtual machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
  },
};
