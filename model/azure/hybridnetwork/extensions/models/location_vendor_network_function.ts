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

// Auto-generated extension model for @swamp/azure/hybridnetwork/location-vendor-network-function
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridNetwork/locations/vendors/networkFunctions.
 *
 * Gets information about the specified vendor network function.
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
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridNetwork/locations/{locationName}/vendors/{vendorName}/networkFunctions/{serviceKey}",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridNetwork/locations/{locationName}/vendors/{vendorName}/networkFunctions/{serviceKey}",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridNetwork/locations/{locationName}/vendors/{vendorName}/networkFunctions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-01-01-preview",
      "2021-05-01",
      "2020-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridNetwork",
    "resourceType": "locations/vendors/networkFunctions",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridNetwork/locations/{locationName}/vendors/{vendorName}/networkFunctions/{serviceKey}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "locationName": "locationName",
      "vendorName": "vendorName",
      "serviceKey": "name",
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
        "properties.vendorProvisioningState",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].roleName",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].osProfile",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].osProfile.adminUsername",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].osProfile.linuxConfiguration",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].osProfile.linuxConfiguration.ssh",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].osProfile.linuxConfiguration.ssh.publicKeys",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].osProfile.linuxConfiguration.ssh.publicKeys[].path",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].osProfile.linuxConfiguration.ssh.publicKeys[].keyData",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].osProfile.customData",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].osProfile.customDataRequired",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].networkInterfaces",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].networkInterfaces[].networkInterfaceName",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].networkInterfaces[].macAddress",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].networkInterfaces[].ipConfigurations",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].networkInterfaces[].ipConfigurations[].ipAllocationMethod",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].networkInterfaces[].ipConfigurations[].ipAddress",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].networkInterfaces[].ipConfigurations[].subnet",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].networkInterfaces[].ipConfigurations[].gateway",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].networkInterfaces[].ipConfigurations[].ipVersion",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].networkInterfaces[].ipConfigurations[].dnsServers",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkFunctionVendorConfigurations[].networkInterfaces[].vmSwitchType",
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

const NetworkFunctionVendorConfigurationInput = z.object({
  "roleName": z.string().describe(
    "The name of the vendor network function role.",
  ).nullish(),
  "osProfile": OsProfileInput.describe(
    "Specifies the operating system settings for the role instance.",
  ).nullish(),
  "networkInterfaces": z.array(NetworkInterfaceInput).describe(
    "The network interface configurations.",
  ).nullish(),
});

const VendorNetworkFunctionPropertiesFormatInput = z.object({
  "vendorProvisioningState": z.string().describe(
    "The vendor controlled provisioning state of the vendor network function. Known values: Unknown, NotProvisioned, Provisioning, Provisioned, Deprovisioned, UserDataValidationFailed.",
  ).nullish(),
  "networkFunctionVendorConfigurations": z.array(
    NetworkFunctionVendorConfigurationInput,
  ).describe("An array of network function vendor configurations.").nullish(),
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

const NetworkFunctionVendorConfigurationCreate: z.ZodType = z.object({
  "roleName": z.string().nullish(),
  "osProfile": OsProfileCreate.nullish(),
  "networkInterfaces": z.array(NetworkInterfaceCreate).nullish(),
});

const VendorNetworkFunctionPropertiesFormatCreate: z.ZodType = z.object({
  "vendorProvisioningState": z.string().nullish(),
  "networkFunctionVendorConfigurations": z.array(
    NetworkFunctionVendorConfigurationCreate,
  ).nullish(),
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

const NetworkFunctionVendorConfiguration = z.looseObject({
  "roleName": z.string().describe(
    "The name of the vendor network function role.",
  ).nullish(),
  "osProfile": OsProfile.describe(
    "Specifies the operating system settings for the role instance.",
  ).nullish(),
  "userDataParameters": z.unknown().describe(
    "The user parameters from the customer.",
  ).nullish(),
  "networkInterfaces": z.array(NetworkInterface).describe(
    "The network interface configurations.",
  ).nullish(),
});

const VendorNetworkFunctionPropertiesFormat = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the vendor network function sub resource.",
  ).nullish(),
  "vendorProvisioningState": z.string().describe(
    "The vendor controlled provisioning state of the vendor network function.",
  ).nullish(),
  "skuName": z.string().describe(
    "The name of the sku. Once set, it cannot be updated.",
  ).nullish(),
  "skuType": z.string().describe("The sku type.").nullish(),
  "networkFunctionVendorConfigurations": z.array(
    NetworkFunctionVendorConfiguration,
  ).describe("An array of network function vendor configurations.").nullish(),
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

const VendorNetworkFunction = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "properties": VendorNetworkFunctionPropertiesFormat.describe(
    "Network function details.",
  ).nullish(),
  "systemData": SystemData.describe(
    "The system meta data relating to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": VendorNetworkFunctionPropertiesFormatCreate.nullish(),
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
  "locationName": z.string().describe("Path parameter locationName.")
    .optional(),
  "vendorName": z.string().describe("Path parameter vendorName.").optional(),
  "name": z.string().describe(
    "Name of the location-vendor-network-function (path parameter serviceKey).",
  ).optional(),
  "properties": VendorNetworkFunctionPropertiesFormatInput.describe(
    "Network function details.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HybridNetwork/locations/vendors/networkFunctions. Registered at `@swamp/azure/hybridnetwork/location-vendor-network-function`. */
export const model = {
  type: "@swamp/azure/hybridnetwork/location-vendor-network-function",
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
        "Microsoft.HybridNetwork/locations/vendors/networkFunctions as last read from Azure",
      schema: VendorNetworkFunction,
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
        "A location-vendor-network-function found by list, named from its ARM ID",
      schema: VendorNetworkFunction,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the location-vendor-network-function, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets information about the specified vendor network function.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-vendor-network-function is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-vendor-network-function resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the operation. The properties you can use for eq (equals) are: skuType, skuName and vendorProvisioningState.",
        ).optional(),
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
