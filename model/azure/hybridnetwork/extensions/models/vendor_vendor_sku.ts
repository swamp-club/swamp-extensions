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

// Auto-generated extension model for @swamp/azure/hybridnetwork/vendor-vendor-sku
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridNetwork/vendors/vendorSkus.
 *
 * Gets information about the specified sku.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridNetwork/vendors/{vendorName}/vendorSkus/{skuName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-01-01-preview",
      "2021-05-01",
      "2020-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridNetwork/vendors/{vendorName}/vendorSkus/{skuName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-01-01-preview",
      "2021-05-01",
      "2020-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridNetwork/vendors/{vendorName}/vendorSkus/{skuName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-01-01-preview",
      "2021-05-01",
      "2020-01-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridNetwork/vendors/{vendorName}/vendorSkus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-01-01-preview",
      "2021-05-01",
      "2020-01-01-preview",
    ],
  },
  "listCredential": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridNetwork/vendors/{vendorName}/vendorSkus/{skuName}/listCredential",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridNetwork",
    "resourceType": "vendors/vendorSkus",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridNetwork/vendors/{vendorName}/vendorSkus/{skuName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "vendorName": "vendorName",
      "skuName": "name",
    },
    "knownApiVersions": [
      "2022-01-01-preview",
      "2021-05-01",
      "2020-01-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2021-05-01",
        null,
      ],
      [
        "properties.skuType",
        "2021-05-01",
        null,
      ],
      [
        "properties.deploymentMode",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionType",
        "2021-05-01",
        null,
      ],
      [
        "properties.preview",
        "2021-05-01",
        null,
      ],
      [
        "properties.managedApplicationParameters",
        "2021-05-01",
        null,
      ],
      [
        "properties.managedApplicationTemplate",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].roleName",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].roleType",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].virtualMachineSize",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].osProfile",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].osProfile.adminUsername",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].osProfile.linuxConfiguration",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].osProfile.linuxConfiguration.ssh",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].osProfile.linuxConfiguration.ssh.publicKeys",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].osProfile.linuxConfiguration.ssh.publicKeys[].path",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].osProfile.linuxConfiguration.ssh.publicKeys[].keyData",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].osProfile.customData",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].osProfile.customDataRequired",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].userDataTemplate",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].userDataParameters",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].networkInterfaces",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].networkInterfaces[].networkInterfaceName",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].networkInterfaces[].macAddress",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].networkInterfaces[].ipConfigurations",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].networkInterfaces[].ipConfigurations[].ipAllocationMethod",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].networkInterfaces[].ipConfigurations[].ipAddress",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].networkInterfaces[].ipConfigurations[].subnet",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].networkInterfaces[].ipConfigurations[].gateway",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].networkInterfaces[].ipConfigurations[].ipVersion",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].networkInterfaces[].ipConfigurations[].dnsServers",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].networkInterfaces[].vmSwitchType",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].storageProfile",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].storageProfile.imageReference",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].storageProfile.imageReference.publisher",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].storageProfile.imageReference.offer",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].storageProfile.imageReference.sku",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].storageProfile.imageReference.version",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].storageProfile.imageReference.exactVersion",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].storageProfile.osDisk",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].storageProfile.osDisk.osType",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].storageProfile.osDisk.name",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].storageProfile.osDisk.vhd",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].storageProfile.osDisk.vhd.uri",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].storageProfile.osDisk.diskSizeGB",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].storageProfile.dataDisks",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].storageProfile.dataDisks[].createOption",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].storageProfile.dataDisks[].name",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].storageProfile.dataDisks[].diskSizeGB",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].customProfile",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionTemplate.networkFunctionRoleConfigurations[].customProfile.metadataConfigurationPath",
        "2021-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SshPublicKeyInput = z.object({
  "path": z.string().describe(
    "Specifies the full path on the created VM where ssh public key is stored. If the file already exists, the specified key is appended to the file. Example: /home/user/.ssh/authorized_keys",
  ).nullish(),
  "keyData": z.string().describe(
    "SSH public key certificate used to authenticate with the VM through ssh. The key needs to be at least 2048-bit and in ssh-rsa format. <br><br> For creating ssh keys, see [Create SSH keys on Linux and Mac for Linux VMs in Azure](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-linux-mac-create-ssh-keys?toc=%2fazure%2fvirtual-machines%2flinux%2ftoc.json).",
  ).nullish(),
});

const SshConfigurationInput = z.object({
  "publicKeys": z.array(SshPublicKeyInput).describe(
    "The list of SSH public keys used to authenticate with linux based VMs.",
  ).nullish(),
});

const LinuxConfigurationInput = z.object({
  "ssh": SshConfigurationInput.describe(
    "Specifies the ssh key configuration for a Linux OS.",
  ).nullish(),
});

const OsProfileInput = z.object({
  "adminUsername": z.string().describe(
    'Specifies the name of the administrator account. <br><br> **Windows-only restriction:** Cannot end in "." <br><br> **Disallowed values:** "administrator", "admin", "user", "user1", "test", "user2", "test1", "user3", "admin1", "1", "123", "a", "actuser", "adm", "admin2", "aspnet", "backup", "console", "david", "guest", "john", "owner", "root", "server", "sql", "support", "support_388945a0", "sys", "test2", "test3", "user4", "user5". <br><br> **Minimum-length (Linux):** 1  character <br><br> **Max-length (Linux):** 64 characters <br><br> **Max-length (Windows):** 20 characters  <br><br><li> For root access to the Linux VM, see [Using root privileges on Linux virtual machines in Azure](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-linux-use-root-privileges?toc=%2fazure%2fvirtual-machines%2flinux%2ftoc.json)<br><li> For a list of built-in system users on Linux that should not be used in this field, see [Selecting User Names for Linux on Azure](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-linux-usernames?toc=%2fazure%2fvirtual-machines%2flinux%2ftoc.json).',
  ).nullish(),
  "linuxConfiguration": LinuxConfigurationInput.describe(
    "Specifies the Linux operating system settings on the virtual machine. <br><br>For a list of supported Linux distributions, see [Linux on Azure-Endorsed Distributions](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-linux-endorsed-distros?toc=%2fazure%2fvirtual-machines%2flinux%2ftoc.json) <br><br> For running non-endorsed distributions, see [Information for Non-Endorsed Distributions](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-linux-create-upload-generic?toc=%2fazure%2fvirtual-machines%2flinux%2ftoc.json).",
  ).nullish(),
  "customData": z.string().describe(
    "Specifies a base-64 encoded string of custom data. The base-64 encoded string is decoded to a binary array that is saved as a file on the virtual machine. The maximum length of the binary array is 65535 bytes. <br><br> **Note: Do not pass any secrets or passwords in customData property** <br><br> This property cannot be updated after the VM is created. <br><br> customData is passed to the VM to be saved as a file. For more information see [Custom Data on Azure VMs](https://azure.microsoft.com/en-us/blog/custom-data-and-cloud-init-on-windows-azure/) <br><br> For using cloud-init for your Linux VM, see [Using cloud-init to customize a Linux VM during creation](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-linux-using-cloud-init?toc=%2fazure%2fvirtual-machines%2flinux%2ftoc.json)",
  ).nullish(),
  "customDataRequired": z.boolean().describe(
    "Indicates if custom data is required to deploy this role.",
  ).nullish(),
});

const NetworkInterfaceIPConfigurationInput = z.object({
  "ipAllocationMethod": z.string().describe(
    "IP address allocation method. Known values: Unknown, Static, Dynamic.",
  ).nullish(),
  "ipAddress": z.string().describe("The value of the IP address.").nullish(),
  "subnet": z.string().describe("The value of the subnet.").nullish(),
  "gateway": z.string().describe("The value of the gateway.").nullish(),
  "ipVersion": z.string().describe(
    "IP address version. Known values: Unknown, IPv4.",
  ).nullish(),
  "dnsServers": z.array(z.string()).describe(
    "The list of DNS servers IP addresses.",
  ).nullish(),
});

const NetworkInterfaceInput = z.object({
  "networkInterfaceName": z.string().describe(
    "The name of the network interface.",
  ).nullish(),
  "macAddress": z.string().describe("The MAC address of the network interface.")
    .nullish(),
  "ipConfigurations": z.array(NetworkInterfaceIPConfigurationInput).describe(
    "A list of IP configurations of the network interface.",
  ).nullish(),
  "vmSwitchType": z.string().describe(
    "The type of the VM switch. Known values: Unknown, Management, Wan, Lan.",
  ).nullish(),
});

const ImageReferenceInput = z.object({
  "publisher": z.string().describe("The image publisher.").nullish(),
  "offer": z.string().describe(
    "Specifies the offer of the image used to create the virtual machine.",
  ).nullish(),
  "sku": z.string().describe("The image SKU.").nullish(),
  "version": z.string().describe(
    "Specifies the version of the image used to create the virtual machine. The allowed formats are Major.Minor.Build or 'latest'. Major, Minor, and Build are decimal numbers. Specify 'latest' to use the latest version of an image available at deploy time. Even if you use 'latest', the VM image will not automatically update after deploy time even if a new version becomes available.",
  ).nullish(),
  "exactVersion": z.string().describe(
    "Specifies in decimal numbers, the exact version of image used to create the virtual machine.",
  ).nullish(),
});

const VirtualHardDiskInput = z.object({
  "uri": z.string().meta({ sensitive: true }).describe(
    "Specifies the virtual hard disk's uri.",
  ).nullish(),
});

const OsDiskInput = z.object({
  "osType": z.string().describe(
    "The OS type. Known values: Unknown, Windows, Linux.",
  ).nullish(),
  "name": z.string().describe("The VHD name.").nullish(),
  "vhd": VirtualHardDiskInput.describe("The virtual hard disk.").nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of os disk in gigabytes. This is the fully expanded disk size needed of the VHD image on the ASE. This disk size should be greater than the size of the VHD provided in vhdUri.",
  ).nullish(),
});

const DataDiskInput = z.object({
  "createOption": z.string().describe(
    "Specifies how the virtual machine should be created. Known values: Unknown, Empty.",
  ).nullish(),
  "name": z.string().describe("The name of data disk.").nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image.",
  ).nullish(),
});

const StorageProfileInput = z.object({
  "imageReference": ImageReferenceInput.describe(
    "The image reference properties.",
  ).nullish(),
  "osDisk": OsDiskInput.describe(
    "Specifies information about the operating system disk used by the virtual machine.",
  ).nullish(),
  "dataDisks": z.array(DataDiskInput).describe(
    "Specifies the parameters that are used to add a data disk to a virtual machine.",
  ).nullish(),
});

const CustomProfileInput = z.object({
  "metadataConfigurationPath": z.string().describe(
    "Path for metadata configuration.",
  ).nullish(),
});

const NetworkFunctionRoleConfigurationInput = z.object({
  "roleName": z.string().describe("The name of the network function role.")
    .nullish(),
  "roleType": z.string().describe(
    "Role type. Known values: Unknown, VirtualMachine.",
  ).nullish(),
  "virtualMachineSize": z.string().describe(
    "The size of the virtual machine. Known values: Unknown, Standard_D1_v2, Standard_D2_v2, Standard_D3_v2, Standard_D4_v2, Standard_D5_v2, Standard_D11_v2, Standard_D12_v2, Standard_D13_v2, Standard_DS1_v2, Standard_DS2_v2, Standard_DS3_v2, Standard_DS4_v2, Standard_DS5_v2, Standard_DS11_v2, Standard_DS12_v2, Standard_DS13_v2, Standard_F1, Standard_F2, Standard_F4, Standard_F8, Standard_F16, Standard_F1s, Standard_F2s, Standard_F4s, Standard_F8s, Standard_F16s.",
  ).nullish(),
  "osProfile": OsProfileInput.describe(
    "Specifies the operating system settings for the role instance. This value can be updated during the deployment of network function.",
  ).nullish(),
  "userDataTemplate": z.unknown().describe(
    "The user data template for customers. This is a json schema template describing the format and data type of user data parameters.",
  ).nullish(),
  "userDataParameters": z.unknown().describe(
    "The user parameters for customers. The format of user data parameters has to be matched with the provided user data template.",
  ).nullish(),
  "networkInterfaces": z.array(NetworkInterfaceInput).describe(
    "The network interface configurations.",
  ).nullish(),
  "storageProfile": StorageProfileInput.describe(
    "Specifies the storage settings for the virtual machine disks.",
  ).nullish(),
  "customProfile": CustomProfileInput.describe(
    "Specifies the custom settings for the virtual machine.",
  ).nullish(),
});

const NetworkFunctionTemplateInput = z.object({
  "networkFunctionRoleConfigurations": z.array(
    NetworkFunctionRoleConfigurationInput,
  ).describe("An array of network function role definitions.").nullish(),
});

const VendorSkuPropertiesFormatInput = z.object({
  "skuType": z.string().describe(
    "The sku type. Known values: Unknown, EvolvedPacketCore, SDWAN, Firewall.",
  ).nullish(),
  "deploymentMode": z.string().describe(
    "The sku deployment mode. Known values: Unknown, Azure, PrivateEdgeZone.",
  ).nullish(),
  "networkFunctionType": z.string().describe(
    "The network function type. Known values: Unknown, VirtualNetworkFunction, ContainerizedNetworkFunction.",
  ).nullish(),
  "preview": z.boolean().describe(
    "Indicates if the vendor sku is in preview mode.",
  ).nullish(),
  "managedApplicationParameters": z.unknown().describe(
    "The parameters for the managed application to be supplied by the vendor.",
  ).nullish(),
  "managedApplicationTemplate": z.unknown().describe(
    "The template for the managed application deployment.",
  ).nullish(),
  "networkFunctionTemplate": NetworkFunctionTemplateInput.describe(
    "The template definition of the network function.",
  ).nullish(),
});

const SshPublicKeyCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "keyData": z.string().nullish(),
});

const SshConfigurationCreate: z.ZodType = z.object({
  "publicKeys": z.array(SshPublicKeyCreate).nullish(),
});

const LinuxConfigurationCreate: z.ZodType = z.object({
  "ssh": SshConfigurationCreate.nullish(),
});

const OsProfileCreate: z.ZodType = z.object({
  "adminUsername": z.string().nullish(),
  "linuxConfiguration": LinuxConfigurationCreate.nullish(),
  "customData": z.string().nullish(),
  "customDataRequired": z.boolean().nullish(),
});

const NetworkInterfaceIPConfigurationCreate: z.ZodType = z.object({
  "ipAllocationMethod": z.string().nullish(),
  "ipAddress": z.string().nullish(),
  "subnet": z.string().nullish(),
  "gateway": z.string().nullish(),
  "ipVersion": z.string().nullish(),
  "dnsServers": z.array(z.string()).nullish(),
});

const NetworkInterfaceCreate: z.ZodType = z.object({
  "networkInterfaceName": z.string().nullish(),
  "macAddress": z.string().nullish(),
  "ipConfigurations": z.array(NetworkInterfaceIPConfigurationCreate).nullish(),
  "vmSwitchType": z.string().nullish(),
});

const ImageReferenceCreate: z.ZodType = z.object({
  "publisher": z.string().nullish(),
  "offer": z.string().nullish(),
  "sku": z.string().nullish(),
  "version": z.string().nullish(),
  "exactVersion": z.string().nullish(),
});

const VirtualHardDiskCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
});

const OsDiskCreate: z.ZodType = z.object({
  "osType": z.string().nullish(),
  "name": z.string().nullish(),
  "vhd": VirtualHardDiskCreate.nullish(),
  "diskSizeGB": z.number().int().nullish(),
});

const DataDiskCreate: z.ZodType = z.object({
  "createOption": z.string().nullish(),
  "name": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
});

const StorageProfileCreate: z.ZodType = z.object({
  "imageReference": ImageReferenceCreate.nullish(),
  "osDisk": OsDiskCreate.nullish(),
  "dataDisks": z.array(DataDiskCreate).nullish(),
});

const CustomProfileCreate: z.ZodType = z.object({
  "metadataConfigurationPath": z.string().nullish(),
});

const NetworkFunctionRoleConfigurationCreate: z.ZodType = z.object({
  "roleName": z.string().nullish(),
  "roleType": z.string().nullish(),
  "virtualMachineSize": z.string().nullish(),
  "osProfile": OsProfileCreate.nullish(),
  "userDataTemplate": z.unknown().nullish(),
  "userDataParameters": z.unknown().nullish(),
  "networkInterfaces": z.array(NetworkInterfaceCreate).nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "customProfile": CustomProfileCreate.nullish(),
});

const NetworkFunctionTemplateCreate: z.ZodType = z.object({
  "networkFunctionRoleConfigurations": z.array(
    NetworkFunctionRoleConfigurationCreate,
  ).nullish(),
});

const VendorSkuPropertiesFormatCreate: z.ZodType = z.object({
  "skuType": z.string().nullish(),
  "deploymentMode": z.string().nullish(),
  "networkFunctionType": z.string().nullish(),
  "preview": z.boolean().nullish(),
  "managedApplicationParameters": z.unknown().nullish(),
  "managedApplicationTemplate": z.unknown().nullish(),
  "networkFunctionTemplate": NetworkFunctionTemplateCreate.nullish(),
});

const SshPublicKey = z.looseObject({
  "path": z.string().describe(
    "Specifies the full path on the created VM where ssh public key is stored. If the file already exists, the specified key is appended to the file. Example: /home/user/.ssh/authorized_keys",
  ).nullish(),
  "keyData": z.string().describe(
    "SSH public key certificate used to authenticate with the VM through ssh. The key needs to be at least 2048-bit and in ssh-rsa format. <br><br> For creating ssh keys, see [Create SSH keys on Linux and Mac for Linux VMs in Azure](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-linux-mac-create-ssh-keys?toc=%2fazure%2fvirtual-machines%2flinux%2ftoc.json).",
  ).nullish(),
});

const SshConfiguration = z.looseObject({
  "publicKeys": z.array(SshPublicKey).describe(
    "The list of SSH public keys used to authenticate with linux based VMs.",
  ).nullish(),
});

const LinuxConfiguration = z.looseObject({
  "ssh": SshConfiguration.describe(
    "Specifies the ssh key configuration for a Linux OS.",
  ).nullish(),
});

const OsProfile = z.looseObject({
  "adminUsername": z.string().describe(
    'Specifies the name of the administrator account. <br><br> **Windows-only restriction:** Cannot end in "." <br><br> **Disallowed values:** "administrator", "admin", "user", "user1", "test", "user2", "test1", "user3", "admin1", "1", "123", "a", "actuser", "adm", "admin2", "aspnet", "backup", "console", "david", "guest", "john", "owner", "root", "server", "sql", "support", "support_388945a0", "sys", "test2", "test3", "user4", "user5". <br><br> **Minimum-length (Linux):** 1  character <br><br> **Max-length (Linux):** 64 characters <br><br> **Max-length (Windows):** 20 characters  <br><br><li> For root access to the Linux VM, see [Using root privileges on Linux virtual machines in Azure](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-linux-use-root-privileges?toc=%2fazure%2fvirtual-machines%2flinux%2ftoc.json)<br><li> For a list of built-in system users on Linux that should not be used in this field, see [Selecting User Names for Linux on Azure](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-linux-usernames?toc=%2fazure%2fvirtual-machines%2flinux%2ftoc.json).',
  ).nullish(),
  "linuxConfiguration": LinuxConfiguration.describe(
    "Specifies the Linux operating system settings on the virtual machine. <br><br>For a list of supported Linux distributions, see [Linux on Azure-Endorsed Distributions](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-linux-endorsed-distros?toc=%2fazure%2fvirtual-machines%2flinux%2ftoc.json) <br><br> For running non-endorsed distributions, see [Information for Non-Endorsed Distributions](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-linux-create-upload-generic?toc=%2fazure%2fvirtual-machines%2flinux%2ftoc.json).",
  ).nullish(),
  "customData": z.string().describe(
    "Specifies a base-64 encoded string of custom data. The base-64 encoded string is decoded to a binary array that is saved as a file on the virtual machine. The maximum length of the binary array is 65535 bytes. <br><br> **Note: Do not pass any secrets or passwords in customData property** <br><br> This property cannot be updated after the VM is created. <br><br> customData is passed to the VM to be saved as a file. For more information see [Custom Data on Azure VMs](https://azure.microsoft.com/en-us/blog/custom-data-and-cloud-init-on-windows-azure/) <br><br> For using cloud-init for your Linux VM, see [Using cloud-init to customize a Linux VM during creation](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-linux-using-cloud-init?toc=%2fazure%2fvirtual-machines%2flinux%2ftoc.json)",
  ).nullish(),
  "customDataRequired": z.boolean().describe(
    "Indicates if custom data is required to deploy this role.",
  ).nullish(),
});

const NetworkInterfaceIPConfiguration = z.looseObject({
  "ipAllocationMethod": z.string().describe("IP address allocation method.")
    .nullish(),
  "ipAddress": z.string().describe("The value of the IP address.").nullish(),
  "subnet": z.string().describe("The value of the subnet.").nullish(),
  "gateway": z.string().describe("The value of the gateway.").nullish(),
  "ipVersion": z.string().describe("IP address version.").nullish(),
  "dnsServers": z.array(z.string()).describe(
    "The list of DNS servers IP addresses.",
  ).nullish(),
});

const NetworkInterface = z.looseObject({
  "networkInterfaceName": z.string().describe(
    "The name of the network interface.",
  ).nullish(),
  "macAddress": z.string().describe("The MAC address of the network interface.")
    .nullish(),
  "ipConfigurations": z.array(NetworkInterfaceIPConfiguration).describe(
    "A list of IP configurations of the network interface.",
  ).nullish(),
  "vmSwitchType": z.string().describe("The type of the VM switch.").nullish(),
});

const ImageReference = z.looseObject({
  "publisher": z.string().describe("The image publisher.").nullish(),
  "offer": z.string().describe(
    "Specifies the offer of the image used to create the virtual machine.",
  ).nullish(),
  "sku": z.string().describe("The image SKU.").nullish(),
  "version": z.string().describe(
    "Specifies the version of the image used to create the virtual machine. The allowed formats are Major.Minor.Build or 'latest'. Major, Minor, and Build are decimal numbers. Specify 'latest' to use the latest version of an image available at deploy time. Even if you use 'latest', the VM image will not automatically update after deploy time even if a new version becomes available.",
  ).nullish(),
  "exactVersion": z.string().describe(
    "Specifies in decimal numbers, the exact version of image used to create the virtual machine.",
  ).nullish(),
});

const VirtualHardDisk = z.looseObject({
  "uri": z.string().meta({ sensitive: true }).describe(
    "Specifies the virtual hard disk's uri.",
  ).nullish(),
});

const OsDisk = z.looseObject({
  "osType": z.string().describe("The OS type.").nullish(),
  "name": z.string().describe("The VHD name.").nullish(),
  "vhd": VirtualHardDisk.describe("The virtual hard disk.").nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of os disk in gigabytes. This is the fully expanded disk size needed of the VHD image on the ASE. This disk size should be greater than the size of the VHD provided in vhdUri.",
  ).nullish(),
});

const DataDisk = z.looseObject({
  "createOption": z.string().describe(
    "Specifies how the virtual machine should be created.",
  ).nullish(),
  "name": z.string().describe("The name of data disk.").nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image.",
  ).nullish(),
});

const StorageProfile = z.looseObject({
  "imageReference": ImageReference.describe("The image reference properties.")
    .nullish(),
  "osDisk": OsDisk.describe(
    "Specifies information about the operating system disk used by the virtual machine.",
  ).nullish(),
  "dataDisks": z.array(DataDisk).describe(
    "Specifies the parameters that are used to add a data disk to a virtual machine.",
  ).nullish(),
});

const CustomProfile = z.looseObject({
  "metadataConfigurationPath": z.string().describe(
    "Path for metadata configuration.",
  ).nullish(),
});

const NetworkFunctionRoleConfiguration = z.looseObject({
  "roleName": z.string().describe("The name of the network function role.")
    .nullish(),
  "roleType": z.string().describe("Role type.").nullish(),
  "virtualMachineSize": z.string().describe("The size of the virtual machine.")
    .nullish(),
  "osProfile": OsProfile.describe(
    "Specifies the operating system settings for the role instance. This value can be updated during the deployment of network function.",
  ).nullish(),
  "userDataTemplate": z.unknown().describe(
    "The user data template for customers. This is a json schema template describing the format and data type of user data parameters.",
  ).nullish(),
  "userDataParameters": z.unknown().describe(
    "The user parameters for customers. The format of user data parameters has to be matched with the provided user data template.",
  ).nullish(),
  "networkInterfaces": z.array(NetworkInterface).describe(
    "The network interface configurations.",
  ).nullish(),
  "storageProfile": StorageProfile.describe(
    "Specifies the storage settings for the virtual machine disks.",
  ).nullish(),
  "customProfile": CustomProfile.describe(
    "Specifies the custom settings for the virtual machine.",
  ).nullish(),
});

const NetworkFunctionTemplate = z.looseObject({
  "networkFunctionRoleConfigurations": z.array(NetworkFunctionRoleConfiguration)
    .describe("An array of network function role definitions.").nullish(),
});

const VendorSkuPropertiesFormat = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the vendor sku sub resource.",
  ).nullish(),
  "skuType": z.string().describe("The sku type.").nullish(),
  "deploymentMode": z.string().describe("The sku deployment mode.").nullish(),
  "networkFunctionType": z.string().describe("The network function type.")
    .nullish(),
  "preview": z.boolean().describe(
    "Indicates if the vendor sku is in preview mode.",
  ).nullish(),
  "managedApplicationParameters": z.unknown().describe(
    "The parameters for the managed application to be supplied by the vendor.",
  ).nullish(),
  "managedApplicationTemplate": z.unknown().describe(
    "The template for the managed application deployment.",
  ).nullish(),
  "networkFunctionTemplate": NetworkFunctionTemplate.describe(
    "The template definition of the network function.",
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

const VendorSku = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "properties": VendorSkuPropertiesFormat.describe("Vendor sku details.")
    .nullish(),
  "systemData": SystemData.describe(
    "The system meta data relating to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": VendorSkuPropertiesFormatCreate.nullish(),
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
  "vendorName": z.string().describe("Path parameter vendorName.").optional(),
  "name": z.string().describe(
    "Name of the vendor-vendor-sku (path parameter skuName).",
  ).optional(),
  "properties": VendorSkuPropertiesFormatInput.describe("Vendor sku details.")
    .nullish(),
});

/** Swamp extension model for Microsoft.HybridNetwork/vendors/vendorSkus. Registered at `@swamp/azure/hybridnetwork/vendor-vendor-sku`. */
export const model = {
  type: "@swamp/azure/hybridnetwork/vendor-vendor-sku",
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
        "Microsoft.HybridNetwork/vendors/vendorSkus as last read from Azure",
      schema: VendorSku,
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
      description: "A vendor-vendor-sku found by list, named from its ARM ID",
      schema: VendorSku,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vendor-vendor-sku, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about the specified sku.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vendor-vendor-sku is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the specified sku. This operation can take up to 2 hours to complete. This is expected service behavior.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List vendor-vendor-sku resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "listCredential": {
      description: "Generate credentials for publishing SKU images.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCredential"],
          "listCredential",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
