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

// Auto-generated extension model for @swamp/azure/azurestackhci/edge-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/edgeMachines.
 *
 * EdgeMachine details.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2025-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2025-12-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2025-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2025-12-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2025-12-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureStackHCI/edgeMachines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2025-12-01-preview",
    ],
  },
  "validate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/validate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "edgeMachineIds",
        "wire": "edgeMachineIds",
      },
      {
        "arg": "additionalInfo",
        "wire": "additionalInfo",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
    ],
  },
  "issueSshCertificateForAdmin": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/issueSshCertificateForAdmin",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "userPublicKey",
        "wire": "userPublicKey",
      },
      {
        "arg": "username",
        "wire": "username",
      },
      {
        "arg": "durationInHours",
        "wire": "durationInHours",
      },
      {
        "arg": "validFrom",
        "wire": "validFrom",
      },
      {
        "arg": "validTo",
        "wire": "validTo",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
    ],
  },
  "issueSshCertificateForContributor": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/issueSshCertificateForContributor",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "userPublicKey",
        "wire": "userPublicKey",
      },
      {
        "arg": "username",
        "wire": "username",
      },
      {
        "arg": "durationInHours",
        "wire": "durationInHours",
      },
      {
        "arg": "validFrom",
        "wire": "validFrom",
      },
      {
        "arg": "validTo",
        "wire": "validTo",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
    ],
  },
  "getSshTrustAnchor": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/getSshTrustAnchor",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
    ],
  },
  "refreshSecuritySettings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/refreshSecuritySettings",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
    ],
  },
  "refreshApplicableUpdates": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/refreshApplicableUpdates",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "edgeMachines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "edgeMachineName": "name",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2025-12-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-02-01",
        null,
      ],
      [
        "tags",
        "2026-02-01",
        null,
      ],
      [
        "location",
        "2026-02-01",
        null,
      ],
      [
        "properties",
        "2026-02-01",
        null,
      ],
      [
        "properties.edgeMachineKind",
        "2026-02-01",
        null,
      ],
      [
        "properties.arcMachineResourceGroupId",
        "2026-02-01",
        null,
      ],
      [
        "properties.arcMachineResourceId",
        "2026-02-01",
        null,
      ],
      [
        "properties.arcGatewayResourceId",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.siteResourceId",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.network",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.network.networkAdapters",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.network.networkAdapters[].ipAssignmentType",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.network.networkAdapters[].ipAddress",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.network.networkAdapters[].adapterName",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.network.networkAdapters[].macAddress",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.network.networkAdapters[].ipAddressRange",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.network.networkAdapters[].ipAddressRange.startIp",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.network.networkAdapters[].ipAddressRange.endIp",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.network.networkAdapters[].gateway",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.network.networkAdapters[].subnetMask",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.network.networkAdapters[].dnsAddressArray",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.network.networkAdapters[].vlanId",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.hostName",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.webProxy",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.webProxy.connectionUri",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.webProxy.port",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.webProxy.bypassList",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.time",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.time.primaryTimeServer",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.time.secondaryTimeServer",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.time.timeZone",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.storage",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.storage.partitionSize",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.volume",
        "2027-01-15-preview",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.volume.configuration",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.volume.configuration[].sizeInBytes",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.volume.configuration[].path",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.volume.configuration[].fileSystem",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.volume.configuration[].name",
        "2026-02-01",
        null,
      ],
      [
        "properties.siteDetails.deviceConfiguration.volume.configuration[].diskName",
        "2026-02-01",
        null,
      ],
      [
        "properties.ownershipVoucherDetails",
        "2026-02-01",
        null,
      ],
      [
        "properties.ownershipVoucherDetails.ownershipVoucher",
        "2026-02-01",
        null,
      ],
      [
        "properties.ownershipVoucherDetails.ownerKeyType",
        "2026-02-01",
        null,
      ],
      [
        "properties.provisioningDetails",
        "2026-02-01",
        null,
      ],
      [
        "properties.provisioningDetails.osProfile",
        "2026-02-01",
        null,
      ],
      [
        "properties.provisioningDetails.osProfile.osName",
        "2026-02-01",
        null,
      ],
      [
        "properties.provisioningDetails.osProfile.osType",
        "2026-02-01",
        null,
      ],
      [
        "properties.provisioningDetails.osProfile.osVersion",
        "2026-02-01",
        null,
      ],
      [
        "properties.provisioningDetails.osProfile.osImageLocation",
        "2026-02-01",
        null,
      ],
      [
        "properties.provisioningDetails.osProfile.vsrVersion",
        "2026-02-01",
        null,
      ],
      [
        "properties.provisioningDetails.osProfile.imageHash",
        "2026-02-01",
        null,
      ],
      [
        "properties.provisioningDetails.osProfile.gpgPubKey",
        "2026-02-01",
        null,
      ],
      [
        "properties.provisioningDetails.osProfile.operationType",
        "2026-02-01",
        null,
      ],
      [
        "properties.provisioningDetails.userDetails",
        "2026-02-01",
        null,
      ],
      [
        "properties.provisioningDetails.userDetails[].userName",
        "2026-02-01",
        null,
      ],
      [
        "properties.provisioningDetails.userDetails[].secretType",
        "2026-02-01",
        null,
      ],
      [
        "properties.provisioningDetails.userDetails[].secretLocation",
        "2026-02-01",
        null,
      ],
      [
        "properties.provisioningDetails.userDetails[].sshPubKey",
        "2026-02-01",
        null,
      ],
      [
        "identity",
        "2026-02-01",
        null,
      ],
      [
        "identity.type",
        "2026-02-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2026-02-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IpAddressRangeInput: z.ZodType = z.object({
  "startIp": z.string().describe("Start IP address."),
  "endIp": z.string().describe("End IP address."),
});

const NetworkAdapterInput: z.ZodType = z.object({
  "ipAssignmentType": z.string().describe(
    "Type of IP assignment. Known values: Automatic, Manual.",
  ),
  "ipAddress": z.string().describe("IP address.").nullish(),
  "adapterName": z.string().describe("Adapter Name.").nullish(),
  "macAddress": z.string().describe("MAC address.").nullish(),
  "ipAddressRange": IpAddressRangeInput.describe("IP address range.").nullish(),
  "gateway": z.string().describe("Gateway id.").nullish(),
  "subnetMask": z.string().describe("Subnet mask.").nullish(),
  "dnsAddressArray": z.array(z.string()).describe("Array of DNS addresses.")
    .nullish(),
  "vlanId": z.string().describe("VLAN ID for the network setup.").nullish(),
});

const NetworkConfigurationInput: z.ZodType = z.object({
  "networkAdapters": z.array(NetworkAdapterInput).describe(
    "List of network adapters.",
  ).nullish(),
});

const WebProxyConfigurationInput: z.ZodType = z.object({
  "connectionUri": z.string().describe("Connection URI of the web proxy.")
    .nullish(),
  "port": z.string().describe("Port of the web proxy.").nullish(),
  "bypassList": z.array(z.string()).describe("Bypass list for the web proxy.")
    .nullish(),
});

const TimeConfigurationInput: z.ZodType = z.object({
  "primaryTimeServer": z.string().describe("Primary NTP server.").nullish(),
  "secondaryTimeServer": z.string().describe("Secondary NTP server.").nullish(),
  "timeZone": z.string().describe("Time zone.").nullish(),
});

const StorageConfigurationInput: z.ZodType = z.object({
  "partitionSize": z.string().describe("Partition size.").nullish(),
});

const VolumeDetailsInput: z.ZodType = z.object({
  "sizeInBytes": z.string().describe("Size of the volume in bytes.").nullish(),
  "path": z.string().describe("Mount path for the volume.").nullish(),
  "fileSystem": z.string().describe(
    "File system type to format the volume with. Known values: ext4, xfs, NTFS, ReFS, vfat, fat32, fat.",
  ).nullish(),
  "name": z.string().describe("Name of the volume.").nullish(),
  "diskName": z.string().describe(
    "Name of the disk on which the volume resides.",
  ).nullish(),
});

const ProvisionOsVolumeConfigurationInput: z.ZodType = z.object({
  "configuration": z.array(VolumeDetailsInput).describe(
    "List of volume details.",
  ).nullish(),
});

const TargetDeviceConfigurationInput: z.ZodType = z.object({
  "network": NetworkConfigurationInput.describe("Network configuration.")
    .nullish(),
  "hostName": z.string().describe("Hostname of the device.").nullish(),
  "webProxy": WebProxyConfigurationInput.describe("Web proxy configuration.")
    .nullish(),
  "time": TimeConfigurationInput.describe("Time configuration.").nullish(),
  "storage": StorageConfigurationInput.describe("Storage configuration.")
    .nullish(),
  "volume": ProvisionOsVolumeConfigurationInput.describe(
    "Volume configuration.",
  ).nullish(),
});

const SiteDetailsInput: z.ZodType = z.object({
  "siteResourceId": z.string().describe(
    "Site resource Id to be set during Edge Machine resource creation.",
  ),
  "deviceConfiguration": TargetDeviceConfigurationInput.describe(
    "Edge Device configuration received from site common configuration.",
  ).nullish(),
});

const OwnershipVoucherDetailsInput: z.ZodType = z.object({
  "ownershipVoucher": z.string().meta({ sensitive: true }).describe(
    "Ownership voucher in base64 encoded format",
  ),
  "ownerKeyType": z.string().describe(
    "Owner key type Known values: MicrosoftManaged.",
  ),
});

const OsProvisionProfileInput: z.ZodType = z.object({
  "osName": z.string().describe("Name of the operating system.").nullish(),
  "osType": z.string().describe("Type of the operating system.").nullish(),
  "osVersion": z.string().describe("Version of the operating system.")
    .nullish(),
  "osImageLocation": z.string().describe(
    "Location of the operating system image.",
  ).nullish(),
  "vsrVersion": z.string().describe(
    "Validated Solution Recipe version to be used for the job",
  ).nullish(),
  "imageHash": z.string().describe("Hash of the OS package downloaded")
    .nullish(),
  "gpgPubKey": z.string().describe(
    "GPG Public Key used for package verification",
  ).nullish(),
  "operationType": z.string().describe(
    "Operation sub type of OS Provisioning Known values: Provision, Update, ReImage, Reset.",
  ).nullish(),
});

const UserDetailsInput: z.ZodType = z.object({
  "userName": z.string().describe("Name of the user."),
  "secretType": z.string().describe(
    "Type of the secret used for authentication. Known values: KeyVault, SshPubKey.",
  ),
  "secretLocation": z.string().describe(
    "Location of the secret used for authentication.",
  ).nullish(),
  "sshPubKey": z.array(z.string()).describe("SSH Public Key for the user.")
    .nullish(),
});

const ProvisioningDetailsInput: z.ZodType = z.object({
  "osProfile": OsProvisionProfileInput.describe("Operating system profile."),
  "userDetails": z.array(UserDetailsInput).describe("User configuration.")
    .nullish(),
});

const EdgeMachinePropertiesInput: z.ZodType = z.object({
  "edgeMachineKind": z.string().describe(
    "Edge Machine type. Known values: Standard, Dedicated. Set at create; cannot change.",
  ).nullish(),
  "arcMachineResourceGroupId": z.string().describe(
    "Optional property to create arc machine in custom resource group. Set at create; cannot change.",
  ).nullish(),
  "arcMachineResourceId": z.string().describe(
    "Arc machine instance resource id.",
  ).nullish(),
  "arcGatewayResourceId": z.string().describe(
    "Link to Arc Gateway ARM resource Id Set at create; cannot change.",
  ).nullish(),
  "siteDetails": SiteDetailsInput.describe(
    "Service fetches common configuration from site. Set at create; cannot change.",
  ).nullish(),
  "ownershipVoucherDetails": OwnershipVoucherDetailsInput.describe(
    "Ownership voucher details for provisioned machine. Set at create; cannot change.",
  ).nullish(),
  "provisioningDetails": ProvisioningDetailsInput.describe(
    "Details for device provisioning. Set at create; cannot change.",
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

const IpAddressRangeCreate: z.ZodType = z.object({
  "startIp": z.string().nullish(),
  "endIp": z.string().nullish(),
});

const NetworkAdapterCreate: z.ZodType = z.object({
  "ipAssignmentType": z.string().nullish(),
  "ipAddress": z.string().nullish(),
  "adapterName": z.string().nullish(),
  "macAddress": z.string().nullish(),
  "ipAddressRange": IpAddressRangeCreate.nullish(),
  "gateway": z.string().nullish(),
  "subnetMask": z.string().nullish(),
  "dnsAddressArray": z.array(z.string()).nullish(),
  "vlanId": z.string().nullish(),
});

const NetworkConfigurationCreate: z.ZodType = z.object({
  "networkAdapters": z.array(NetworkAdapterCreate).nullish(),
});

const WebProxyConfigurationCreate: z.ZodType = z.object({
  "connectionUri": z.string().nullish(),
  "port": z.string().nullish(),
  "bypassList": z.array(z.string()).nullish(),
});

const TimeConfigurationCreate: z.ZodType = z.object({
  "primaryTimeServer": z.string().nullish(),
  "secondaryTimeServer": z.string().nullish(),
  "timeZone": z.string().nullish(),
});

const StorageConfigurationCreate: z.ZodType = z.object({
  "partitionSize": z.string().nullish(),
});

const VolumeDetailsCreate: z.ZodType = z.object({
  "sizeInBytes": z.string().nullish(),
  "path": z.string().nullish(),
  "fileSystem": z.string().nullish(),
  "name": z.string().nullish(),
  "diskName": z.string().nullish(),
});

const ProvisionOsVolumeConfigurationCreate: z.ZodType = z.object({
  "configuration": z.array(VolumeDetailsCreate).nullish(),
});

const TargetDeviceConfigurationCreate: z.ZodType = z.object({
  "network": NetworkConfigurationCreate.nullish(),
  "hostName": z.string().nullish(),
  "webProxy": WebProxyConfigurationCreate.nullish(),
  "time": TimeConfigurationCreate.nullish(),
  "storage": StorageConfigurationCreate.nullish(),
  "volume": ProvisionOsVolumeConfigurationCreate.nullish(),
});

const SiteDetailsCreate: z.ZodType = z.object({
  "siteResourceId": z.string().nullish(),
  "deviceConfiguration": TargetDeviceConfigurationCreate.nullish(),
});

const OwnershipVoucherDetailsCreate: z.ZodType = z.object({
  "ownershipVoucher": z.string().nullish(),
  "ownerKeyType": z.string().nullish(),
});

const OsProvisionProfileCreate: z.ZodType = z.object({
  "osName": z.string().nullish(),
  "osType": z.string().nullish(),
  "osVersion": z.string().nullish(),
  "osImageLocation": z.string().nullish(),
  "vsrVersion": z.string().nullish(),
  "imageHash": z.string().nullish(),
  "gpgPubKey": z.string().nullish(),
  "operationType": z.string().nullish(),
});

const UserDetailsCreate: z.ZodType = z.object({
  "userName": z.string().nullish(),
  "secretType": z.string().nullish(),
  "secretLocation": z.string().nullish(),
  "sshPubKey": z.array(z.string()).nullish(),
});

const ProvisioningDetailsCreate: z.ZodType = z.object({
  "osProfile": OsProvisionProfileCreate.nullish(),
  "userDetails": z.array(UserDetailsCreate).nullish(),
});

const EdgeMachinePropertiesCreate: z.ZodType = z.object({
  "edgeMachineKind": z.string().nullish(),
  "arcMachineResourceGroupId": z.string().nullish(),
  "arcMachineResourceId": z.string().nullish(),
  "arcGatewayResourceId": z.string().nullish(),
  "siteDetails": SiteDetailsCreate.nullish(),
  "ownershipVoucherDetails": OwnershipVoucherDetailsCreate.nullish(),
  "provisioningDetails": ProvisioningDetailsCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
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

const LifecycleStatus: z.ZodType = z.looseObject({
  "status": z.string().describe("Overall lifecycle status of the edge machine.")
    .nullish(),
  "stage": z.string().describe("Depicts what is the current ongoing stage.")
    .nullish(),
  "lastUpdatedUtc": z.string().describe(
    "Last time the lifecycle status was updated.",
  ).nullish(),
  "message": z.string().describe(
    "Message to provide more details on lifecycle status, especially in case of failures.",
  ).nullish(),
  "recommendedSteps": z.array(z.string()).describe(
    "Recommended steps to resolve failures.",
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

const LifecycleStage: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of the stage.").nullish(),
  "description": z.string().describe("Description of the stage.").nullish(),
  "status": z.string().describe("Status of the stage.").nullish(),
  "startTimeUtc": z.string().describe("Start time of the stage.").nullish(),
  "endTimeUtc": z.string().describe("End time of the stage.").nullish(),
  "lastUpdatedUtc": z.string().describe("Last time the stage was updated.")
    .nullish(),
  "error": ErrorDetail.describe("Error details.").nullish(),
  "subStages": z.array(z.lazy(() => LifecycleStage)).describe(
    "Sub-stages for this stage.",
  ).nullish(),
});

const LifecycleDetails: z.ZodType = z.looseObject({
  "lifecycleStatus": LifecycleStatus.describe(
    "Overall lifecycle status of the edge machine.",
  ).nullish(),
  "lifecycleStages": z.array(LifecycleStage).describe(
    "List of lifecycle stages for the edge machine.",
  ).nullish(),
});

const IpAddressRange: z.ZodType = z.looseObject({
  "startIp": z.string().describe("Start IP address.").nullish(),
  "endIp": z.string().describe("End IP address.").nullish(),
});

const NetworkAdapter: z.ZodType = z.looseObject({
  "ipAssignmentType": z.string().describe("Type of IP assignment.").nullish(),
  "ipAddress": z.string().describe("IP address.").nullish(),
  "adapterName": z.string().describe("Adapter Name.").nullish(),
  "macAddress": z.string().describe("MAC address.").nullish(),
  "ipAddressRange": IpAddressRange.describe("IP address range.").nullish(),
  "gateway": z.string().describe("Gateway id.").nullish(),
  "subnetMask": z.string().describe("Subnet mask.").nullish(),
  "dnsAddressArray": z.array(z.string()).describe("Array of DNS addresses.")
    .nullish(),
  "vlanId": z.string().describe("VLAN ID for the network setup.").nullish(),
});

const NetworkConfiguration: z.ZodType = z.looseObject({
  "networkAdapters": z.array(NetworkAdapter).describe(
    "List of network adapters.",
  ).nullish(),
});

const WebProxyConfiguration: z.ZodType = z.looseObject({
  "connectionUri": z.string().describe("Connection URI of the web proxy.")
    .nullish(),
  "port": z.string().describe("Port of the web proxy.").nullish(),
  "bypassList": z.array(z.string()).describe("Bypass list for the web proxy.")
    .nullish(),
});

const TimeConfiguration: z.ZodType = z.looseObject({
  "primaryTimeServer": z.string().describe("Primary NTP server.").nullish(),
  "secondaryTimeServer": z.string().describe("Secondary NTP server.").nullish(),
  "timeZone": z.string().describe("Time zone.").nullish(),
});

const StorageConfiguration: z.ZodType = z.looseObject({
  "partitionSize": z.string().describe("Partition size.").nullish(),
});

const VolumeDetails: z.ZodType = z.looseObject({
  "sizeInBytes": z.string().describe("Size of the volume in bytes.").nullish(),
  "path": z.string().describe("Mount path for the volume.").nullish(),
  "fileSystem": z.string().describe(
    "File system type to format the volume with.",
  ).nullish(),
  "name": z.string().describe("Name of the volume.").nullish(),
  "diskName": z.string().describe(
    "Name of the disk on which the volume resides.",
  ).nullish(),
});

const ProvisionOsVolumeConfiguration: z.ZodType = z.looseObject({
  "configuration": z.array(VolumeDetails).describe("List of volume details.")
    .nullish(),
});

const TargetDeviceConfiguration: z.ZodType = z.looseObject({
  "network": NetworkConfiguration.describe("Network configuration.").nullish(),
  "hostName": z.string().describe("Hostname of the device.").nullish(),
  "webProxy": WebProxyConfiguration.describe("Web proxy configuration.")
    .nullish(),
  "time": TimeConfiguration.describe("Time configuration.").nullish(),
  "storage": StorageConfiguration.describe("Storage configuration.").nullish(),
  "volume": ProvisionOsVolumeConfiguration.describe("Volume configuration.")
    .nullish(),
});

const SiteDetails: z.ZodType = z.looseObject({
  "siteResourceId": z.string().describe(
    "Site resource Id to be set during Edge Machine resource creation.",
  ).nullish(),
  "deviceConfiguration": TargetDeviceConfiguration.describe(
    "Edge Device configuration received from site common configuration.",
  ).nullish(),
});

const OwnershipVoucherValidationDetails: z.ZodType = z.looseObject({
  "validationStatus": z.string().describe(
    "The ownership voucher validation status.",
  ).nullish(),
  "serialNumber": z.string().describe("Serial number of the device.").nullish(),
  "id": z.string().describe("FDO guid of the Ownership Voucher.").nullish(),
  "manufacturer": z.string().describe("Name of the manufacturer.").nullish(),
  "modelName": z.string().describe("Name of the model.").nullish(),
  "version": z.string().describe("Version of the Ownership Voucher format")
    .nullish(),
  "azureMachineId": z.string().describe(
    "Azure Machine Id of the Ownership voucher",
  ).nullish(),
  "architecture": z.string().describe(
    "CPU architecture of the device, for example amd64 or arm64.",
  ).nullish(),
  "error": ErrorDetail.describe("Error details if the validation failed.")
    .nullish(),
});

const OwnershipVoucherDetails: z.ZodType = z.looseObject({
  "ownershipVoucher": z.string().meta({ sensitive: true }).describe(
    "Ownership voucher in base64 encoded format",
  ).nullish(),
  "ownerKeyType": z.string().describe("Owner key type").nullish(),
  "validationDetails": OwnershipVoucherValidationDetails.describe(
    "Ownership Voucher Validation Details",
  ).nullish(),
});

const OsProvisionProfile: z.ZodType = z.looseObject({
  "osName": z.string().describe("Name of the operating system.").nullish(),
  "osType": z.string().describe("Type of the operating system.").nullish(),
  "osVersion": z.string().describe("Version of the operating system.")
    .nullish(),
  "osImageLocation": z.string().describe(
    "Location of the operating system image.",
  ).nullish(),
  "vsrVersion": z.string().describe(
    "Validated Solution Recipe version to be used for the job",
  ).nullish(),
  "imageHash": z.string().describe("Hash of the OS package downloaded")
    .nullish(),
  "gpgPubKey": z.string().describe(
    "GPG Public Key used for package verification",
  ).nullish(),
  "operationType": z.string().describe("Operation sub type of OS Provisioning")
    .nullish(),
});

const UserDetails: z.ZodType = z.looseObject({
  "userName": z.string().describe("Name of the user.").nullish(),
  "secretType": z.string().describe(
    "Type of the secret used for authentication.",
  ).nullish(),
  "secretLocation": z.string().describe(
    "Location of the secret used for authentication.",
  ).nullish(),
  "sshPubKey": z.array(z.string()).describe("SSH Public Key for the user.")
    .nullish(),
});

const ProvisioningDetails: z.ZodType = z.looseObject({
  "osProfile": OsProvisionProfile.describe("Operating system profile.")
    .nullish(),
  "userDetails": z.array(UserDetails).describe("User configuration.").nullish(),
});

const EdgeMachineNicDetail: z.ZodType = z.looseObject({
  "adapterName": z.string().describe("Adapter Name of NIC").nullish(),
  "interfaceDescription": z.string().describe("Interface Description of NIC")
    .nullish(),
  "componentId": z.string().describe("Component Id of NIC").nullish(),
  "driverVersion": z.string().describe("Driver Version of NIC").nullish(),
  "ip4Address": z.string().describe("Subnet Mask of NIC").nullish(),
  "subnetMask": z.string().describe("Subnet Mask of NIC").nullish(),
  "defaultGateway": z.string().describe("Default Gateway of NIC").nullish(),
  "dnsServers": z.array(z.string()).describe("DNS Servers for NIC").nullish(),
  "defaultIsolationId": z.string().describe(
    "Default Isolation of Management NIC",
  ).nullish(),
  "macAddress": z.string().describe("MAC address information of NIC.")
    .nullish(),
  "slot": z.string().describe("The slot attached to the NIC.").nullish(),
  "switchName": z.string().describe("The switch attached to the NIC, if any.")
    .nullish(),
  "nicType": z.string().describe(
    "The type of NIC, physical, virtual, management.",
  ).nullish(),
  "vlanId": z.string().describe("The VLAN ID of the physical NIC.").nullish(),
  "nicStatus": z.string().describe("The status of NIC, up, disconnected.")
    .nullish(),
  "rdmaCapability": z.string().describe(
    "Describes the RDMA capability of the network adapter.",
  ).nullish(),
});

const SwitchExtension: z.ZodType = z.looseObject({
  "switchId": z.string().describe("Unique identifier for virtualSwitch.")
    .nullish(),
  "extensionName": z.string().describe(
    "This will show extension name for virtualSwitch.",
  ).nullish(),
  "extensionEnabled": z.boolean().describe(
    "This represents whether extension is enabled on virtualSwitch.",
  ).nullish(),
});

const SwitchDetail: z.ZodType = z.looseObject({
  "switchName": z.string().describe("The name of the switch.").nullish(),
  "switchType": z.string().describe(
    "The type of the switch. e.g. external, internal.",
  ).nullish(),
  "extensions": z.array(SwitchExtension).describe(
    "This represents extensions installed on virtualSwitch.",
  ).nullish(),
});

const EdgeMachineVirtualSwitchConfigurationOverrides: z.ZodType = z.looseObject(
  {
    "enableIov": z.string().describe("Enable IoV for Virtual Switch").nullish(),
    "loadBalancingAlgorithm": z.string().describe(
      "Load Balancing Algorithm for Virtual Switch",
    ).nullish(),
  },
);

const QosPolicyOverrides: z.ZodType = z.looseObject({
  "priorityValue8021Action_Cluster": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "priorityValue8021Action_SMB": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "bandwidthPercentage_SMB": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
});

const EdgeMachineAdapterPropertyOverrides: z.ZodType = z.looseObject({
  "jumboPacket": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "networkDirect": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "networkDirectTechnology": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation. Expected values are 'iWARP', 'RoCEv2', 'RoCE'",
  ).nullish(),
});

const EdgeMachineHostNetworkIntent: z.ZodType = z.looseObject({
  "scope": z.number().int().describe("Scope for host network intent.")
    .nullish(),
  "intentType": z.number().int().describe("IntentType for host network intent.")
    .nullish(),
  "isComputeIntentSet": z.boolean().describe(
    "IsComputeIntentSet for host network intent.",
  ).nullish(),
  "isStorageIntentSet": z.boolean().describe(
    "IsStorageIntentSet for host network intent.",
  ).nullish(),
  "isOnlyStorage": z.boolean().describe("IntentType for host network intent.")
    .nullish(),
  "isManagementIntentSet": z.boolean().describe(
    "IsManagementIntentSet for host network intent.",
  ).nullish(),
  "isStretchIntentSet": z.boolean().describe(
    "IsStretchIntentSet for host network intent.",
  ).nullish(),
  "isOnlyStretch": z.boolean().describe(
    "IsOnlyStretch for host network intent.",
  ).nullish(),
  "isNetworkIntentType": z.boolean().describe(
    "IsNetworkIntentType for host network intent.",
  ).nullish(),
  "intentName": z.string().describe(
    "Name of the network intent you wish to create.",
  ).nullish(),
  "intentAdapters": z.array(z.string()).describe(
    "Array of adapters used for the network intent.",
  ).nullish(),
  "overrideVirtualSwitchConfiguration": z.boolean().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "virtualSwitchConfigurationOverrides":
    EdgeMachineVirtualSwitchConfigurationOverrides.describe(
      "Set virtualSwitch ConfigurationOverrides for cluster.",
    ).nullish(),
  "overrideQosPolicy": z.boolean().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "qosPolicyOverrides": QosPolicyOverrides.describe(
    "Set QoS PolicyOverrides for cluster.",
  ).nullish(),
  "overrideAdapterProperty": z.boolean().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "adapterPropertyOverrides": EdgeMachineAdapterPropertyOverrides.describe(
    "Set Adapter PropertyOverrides for cluster.",
  ).nullish(),
});

const EdgeMachineStorageAdapterIpInfo: z.ZodType = z.looseObject({
  "physicalNode": z.string().describe("storage adapter physical node name.")
    .nullish(),
  "ipv4Address": z.string().describe(
    "The IPv4 address assigned to each storage adapter physical node on your Azure Stack HCI cluster.",
  ).nullish(),
  "subnetMask": z.string().describe(
    "The SubnetMask address assigned to each storage adapter physical node on your Azure Stack HCI cluster.",
  ).nullish(),
});

const EdgeMachineStorageNetwork: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of the storage network.").nullish(),
  "networkAdapterName": z.string().describe(
    "Name of the storage network adapter.",
  ).nullish(),
  "storageVlanId": z.string().describe(
    "ID specified for the VLAN storage network. This setting is applied to the network interfaces that route the storage and VM migration traffic.",
  ).nullish(),
  "storageAdapterIPInfo": z.array(EdgeMachineStorageAdapterIpInfo).describe(
    "List of Storage adapter physical nodes config to deploy AzureStackHCI Cluster.",
  ).nullish(),
});

const EdgeMachineHostNetwork: z.ZodType = z.looseObject({
  "intents": z.array(EdgeMachineHostNetworkIntent).describe(
    "The network intents assigned to the network reference pattern used for the deployment. Each intent will define its own name, traffic type, adapter names, and overrides as recommended by your OEM.",
  ).nullish(),
  "storageNetworks": z.array(EdgeMachineStorageNetwork).describe(
    "List of StorageNetworks config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "storageConnectivitySwitchless": z.boolean().describe(
    "Defines how the storage adapters between nodes are connected either switch or switch less.",
  ).nullish(),
  "enableStorageAutoIp": z.boolean().describe(
    "Optional parameter required only for 3 Nodes Switchless deployments. This allows users to specify IPs and Mask for Storage NICs when Network ATC is not assigning the IPs for storage automatically.",
  ).nullish(),
});

const SdnProperties: z.ZodType = z.looseObject({
  "sdnStatus": z.string().describe(
    "Indicates the current Software Defined Networking (SDN) status of the resource, which may be an individual device or a cluster.",
  ).nullish(),
  "sdnDomainName": z.string().describe(
    "The fully qualified domain name (FQDN) associated with the SDN deployment. This value is propagated from the Device Management Extension to the cluster resource. It is typically in the format `<sdnPrefix>-nc.<domain>` when SDN is enabled. May be null or absent in unsupported or disabled states.",
  ).nullish(),
  "sdnApiAddress": z.string().describe(
    "Represents the API address for the SDN deployment.",
  ).nullish(),
});

const EdgeMachineNetworkProfile: z.ZodType = z.looseObject({
  "nicDetails": z.array(EdgeMachineNicDetail).describe(
    "List of Network Interface Card (NIC) Details of edge machine.",
  ).nullish(),
  "switchDetails": z.array(SwitchDetail).describe(
    "List of switch Details of edge machine.",
  ).nullish(),
  "hostNetwork": EdgeMachineHostNetwork.describe(
    "HostNetwork configuration reported for the edge machine.",
  ).nullish(),
  "sdnProperties": SdnProperties.describe(
    "Software Defined Networking (SDN) properties reported for the edge machine.",
  ).nullish(),
});

const OsProfile: z.ZodType = z.looseObject({
  "bootType": z.string().describe(
    "The boot type of the device. e.g. UEFI, Legacy etc",
  ).nullish(),
  "assemblyVersion": z.string().describe(
    "Version of assembly present on device",
  ).nullish(),
  "osType": z.string().describe('OS type (“windows", “linux”)').nullish(),
  "osSku": z.string().describe(
    'OS SKU (e.g., “ Microsoft Azure Linux ROE“, “Azure Stack HCI", "Microsoft Azure Linux 3.0")',
  ).nullish(),
  "osVersion": z.string().describe("OS Version").nullish(),
  "buildNumber": z.string().describe("OS Build Number").nullish(),
  "baseImageVersion": z.string().describe("OS Base Image Version").nullish(),
  "imageVersion": z.string().describe("OS Image Version").nullish(),
});

const HardwareProfile: z.ZodType = z.looseObject({
  "cpuCores": z.number().int().describe("Number of cpu cores in the machine")
    .nullish(),
  "cpuSockets": z.number().int().describe(
    "Number of cpu sockets in the machine",
  ).nullish(),
  "memoryCapacityInGb": z.number().int().describe(
    "Memory capacity of the machine",
  ).nullish(),
  "model": z.string().describe("Model info of the machine").nullish(),
  "manufacturer": z.string().describe("manufacturer info of the machine")
    .nullish(),
  "serialNumber": z.string().describe("Serial number of the machine").nullish(),
  "processorType": z.string().describe("Process type of the machine").nullish(),
  "architecture": z.string().describe(
    "CPU architecture of the machine, for example amd64 or arm64.",
  ).nullish(),
  "logicalCoreCount": z.number().int().describe(
    "Number of logical (SMT/hyper-threaded) cores in the machine, synchronized from Arc Machine DetectedProperties.",
  ).nullish(),
});

const StorageProfile: z.ZodType = z.looseObject({
  "poolableDisksCount": z.number().int().describe(
    "Number of storage disks in the device with $CanPool as true.",
  ).nullish(),
  "localAvailabilityZoneName": z.string().describe(
    "Local availability zone name assigned to this edge machine after a ConfigureLocalAvailabilityZone job succeeds.",
  ).nullish(),
});

const SbeDeploymentPackageInfo: z.ZodType = z.looseObject({
  "code": z.string().describe("SBE deployment validation code.").nullish(),
  "message": z.string().describe(
    "A detailed message that explains the SBE package validation result.",
  ).nullish(),
  "sbeManifest": z.string().describe(
    "This represents discovered update results for matching updates and store it as SBE manifest.",
  ).nullish(),
});

const HciValidationFailureDetail: z.ZodType = z.looseObject({
  "exception": z.string().describe(
    "Exception details while installing extension.",
  ).nullish(),
});

const HciEdgeDeviceArcExtension: z.ZodType = z.looseObject({
  "extensionName": z.string().describe(
    "Arc extension name installed on edge device.",
  ).nullish(),
  "state": z.string().describe(
    "Arc extension state from arc machine extension.",
  ).nullish(),
  "errorDetails": z.array(HciValidationFailureDetail).describe(
    "Error details while installing Arc extension.",
  ).nullish(),
  "extensionResourceId": z.string().describe("Arc Extension Azure resource id.")
    .nullish(),
  "typeHandlerVersion": z.string().describe("Extension version installed.")
    .nullish(),
  "managedBy": z.string().describe(
    "Indicates whether the extension is managed by the user or by Azure.",
  ).nullish(),
});

const ExtensionProfile: z.ZodType = z.looseObject({
  "extensions": z.array(HciEdgeDeviceArcExtension).describe(
    "List of Arc extensions installed on edge device.",
  ).nullish(),
});

const IgvmStatusDetail: z.ZodType = z.looseObject({
  "code": z.string().describe(
    "A machine-readable status code indicating the result or condition of a specific IGVM-related check or operation.",
  ).nullish(),
  "message": z.string().describe(
    "A human-readable message providing context or explanation for the associated status code.",
  ).nullish(),
});

const ConfidentialVmProfile: z.ZodType = z.looseObject({
  "igvmStatus": z.string().describe(
    "Indicates whether Independent Guest Virtual Machine (IGVM) support is available on the device. This will be 'Enabled' if the device supports CVMs, 'Disabled' if not, and 'Unknown' if the status cannot be determined.",
  ).nullish(),
  "statusDetails": z.array(IgvmStatusDetail).describe(
    "Provides detailed status entries for IGVM-related components, including deployment status, compatibility checks, and error diagnostics.",
  ).nullish(),
});

const EdgeMachineWorkloadInventoryItem: z.ZodType = z.looseObject({
  "workloadId": z.string().describe(
    "Stable device-reported workload identifier, such as the Hyper-V VM ID when available.",
  ).nullish(),
  "name": z.string().describe("Hyper-V VM name.").nullish(),
  "resourceId": z.string().describe(
    "Optional ARM resource ID when the service can map the local VM to an ARM resource.",
  ).nullish(),
  "workloadType": z.string().describe(
    "Workload type. For v1 this should be VirtualMachine.",
  ).nullish(),
  "state": z.string().describe("Hyper-V VM state reported by the node.")
    .nullish(),
  "virtualProcessorCount": z.string().describe(
    "Configured virtual processor count from Hyper-V.",
  ).nullish(),
  "memoryInBytes": z.string().describe(
    "Maximum memory the VM can consume, in bytes.",
  ).nullish(),
});

const StorageInitiator: z.ZodType = z.looseObject({
  "initiatorType": z.string().describe("Transport type of the initiator port.")
    .nullish(),
  "initiatorIdentifier": z.string().describe(
    "Node identifier of the initiator. IQN for iSCSI or node WWN (WWNN) for Fibre Channel. Corresponds to the NodeAddress reported by Get-InitiatorPort.",
  ).nullish(),
  "portWorldWideName": z.string().describe(
    "Fibre Channel port World Wide Name (WWPN). Populated for FibreChannel initiators only; corresponds to the PortAddress reported by Get-InitiatorPort.",
  ).nullish(),
  "ethernetAdapterName": z.string().describe(
    "Name of the Ethernet adapter the iSCSI initiator is bound to. Populated for iSCSI initiators only; matches EdgeMachineNicDetail.adapterName.",
  ).nullish(),
  "ethernetAdapterMacAddress": z.string().describe(
    "MAC address of the Ethernet adapter the iSCSI initiator is bound to. Populated for iSCSI initiators only; matches EdgeMachineNicDetail.macAddress.",
  ).nullish(),
  "operationalStatus": z.string().describe(
    "Operational status of the initiator port as reported by the host. Corresponds to OperationalStatus from Get-InitiatorPort.",
  ).nullish(),
});

const EdgeMachineReportedProperties: z.ZodType = z.looseObject({
  "lastUpdated": z.string().describe("Last time data reported.").nullish(),
  "networkProfile": EdgeMachineNetworkProfile.describe(
    "Network details for edge machine.",
  ).nullish(),
  "osProfile": OsProfile.describe("OS Properties for edge machine.").nullish(),
  "hardwareProfile": HardwareProfile.describe(
    "Hardware related information for edge machine.",
  ).nullish(),
  "storageProfile": StorageProfile.describe(
    "Storage related information for edge machine.",
  ).nullish(),
  "sbeDeploymentPackageInfo": SbeDeploymentPackageInfo.describe(
    "Solution builder extension (SBE) deployment package information.",
  ).nullish(),
  "extensionProfile": ExtensionProfile.describe(
    "Extension details for edge machine.",
  ).nullish(),
  "confidentialVmProfile": ConfidentialVmProfile.describe(
    "CVM (Confidential VM) support details for the edge machine.",
  ).nullish(),
  "workloadInventory": z.array(EdgeMachineWorkloadInventoryItem).describe(
    "Read-only Hyper-V VM inventory reported by the device management extension for VMs visible on this node.",
  ).nullish(),
  "workloadInventoryLastUpdated": z.string().describe(
    "Last time the device management extension refreshed the local Hyper-V workload inventory.",
  ).nullish(),
  "storageInitiators": z.array(StorageInitiator).describe(
    "Storage fabric initiator ports (iSCSI or Fibre Channel) discovered on the edge machine.",
  ).nullish(),
});

const OperationDetail: z.ZodType = z.looseObject({
  "name": z.string().describe("operation name.").nullish(),
  "id": z.string().describe("operation id.").nullish(),
  "type": z.string().describe("operation type.").nullish(),
  "resourceId": z.string().describe("operation resource id.").nullish(),
  "description": z.string().describe("operation description.").nullish(),
  "status": z.string().describe("operation status.").nullish(),
  "error": ErrorDetail.describe("error details.").nullish(),
});

const EdgeMachineProperties: z.ZodType = z.looseObject({
  "edgeMachineKind": z.string().describe("Edge Machine type.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of a resource.",
  ).nullish(),
  "cloudId": z.string().describe("Unique, immutable resource id.").nullish(),
  "arcMachineResourceGroupId": z.string().describe(
    "Optional property to create arc machine in custom resource group.",
  ).nullish(),
  "arcMachineResourceId": z.string().describe(
    "Arc machine instance resource id.",
  ).nullish(),
  "lifecycleDetails": LifecycleDetails.describe(
    "Lifecycle details of the resource",
  ).nullish(),
  "arcGatewayResourceId": z.string().describe(
    "Link to Arc Gateway ARM resource Id",
  ).nullish(),
  "siteDetails": SiteDetails.describe(
    "Service fetches common configuration from site.",
  ).nullish(),
  "ownershipVoucherDetails": OwnershipVoucherDetails.describe(
    "Ownership voucher details for provisioned machine.",
  ).nullish(),
  "provisioningDetails": ProvisioningDetails.describe(
    "Details for device provisioning.",
  ).nullish(),
  "devicePoolResourceId": z.string().describe(
    "A machine can only be assigned to single device pool",
  ).nullish(),
  "machineState": z.string().describe("OS configuration status details")
    .nullish(),
  "connectivityStatus": z.string().describe("machine connectivity status")
    .nullish(),
  "claimedBy": z.string().describe(
    "Tracks the ID of the consuming resource, setting the machine as in-use.",
  ).nullish(),
  "reportedProperties": EdgeMachineReportedProperties.describe(
    "Reported properties for edge machine.",
  ).nullish(),
  "operationDetails": z.array(OperationDetail).describe(
    "operation status details for edge machine.",
  ).nullish(),
  "lastSyncTimestamp": z.string().describe("Last time data updated to service.")
    .nullish(),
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

const EdgeMachine: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of Device").nullish(),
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
  "properties": EdgeMachineProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": EdgeMachinePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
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
    "Name of the edge-machine (path parameter edgeMachineName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": EdgeMachinePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/edgeMachines. Registered at `@swamp/azure/azurestackhci/edge-machine`. */
export const model = {
  type: "@swamp/azure/azurestackhci/edge-machine",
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
        "Microsoft.AzureStackHCI/edgeMachines as last read from Azure",
      schema: EdgeMachine,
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
      description: "A edge-machine found by list, named from its ARM ID",
      schema: EdgeMachine,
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
        "Create the edge-machine, or converge it to the definition (PUT is idempotent).",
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
      description: "Get an edge machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the edge-machine is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an edge machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an edge machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List edge-machine resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "validate": {
      description:
        "A long-running resource action to validate the edge machine.",
      arguments: z.object({
        "edgeMachineIds": z.array(z.string()).describe(
          "Machine Ids against which, current machine has to be validated.",
        ).nullish(),
        "additionalInfo": z.string().describe(
          "Additional info required for validation.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["validate"], "validate", args, true),
    },
    "issueSshCertificateForAdmin": {
      description:
        "Request an SSH authorization proof with the Administrator role selected by the endpoint.",
      arguments: z.object({
        "userPublicKey": z.string().describe(
          "Required nonblank SSH public key in OpenSSH format.",
        ).nullish(),
        "username": z.string().describe(
          "Requested SSH username. Intended to be derived from the public-key comment\nwhen omitted; derivation is not implemented in the placeholder endpoints.",
        ).nullish(),
        "durationInHours": z.number().int().describe(
          "Requested validity duration in hours.",
        ).nullish(),
        "validFrom": z.string().describe(
          "Requested validity start. Intended to default to current UTC time when omitted;\nthis default is not implemented in the placeholder endpoints.",
        ).nullish(),
        "validTo": z.string().describe(
          "Requested expiry. Intended to be derived from durationInHours when omitted;\nthis default is not implemented in the placeholder endpoints.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["issueSshCertificateForAdmin"],
          "issueSshCertificateForAdmin",
          args,
          true,
          "secretResult",
        ),
    },
    "issueSshCertificateForContributor": {
      description:
        "Request an SSH authorization proof with the Contributor role selected by the endpoint.",
      arguments: z.object({
        "userPublicKey": z.string().describe(
          "Required nonblank SSH public key in OpenSSH format.",
        ).nullish(),
        "username": z.string().describe(
          "Requested SSH username. Intended to be derived from the public-key comment\nwhen omitted; derivation is not implemented in the placeholder endpoints.",
        ).nullish(),
        "durationInHours": z.number().int().describe(
          "Requested validity duration in hours.",
        ).nullish(),
        "validFrom": z.string().describe(
          "Requested validity start. Intended to default to current UTC time when omitted;\nthis default is not implemented in the placeholder endpoints.",
        ).nullish(),
        "validTo": z.string().describe(
          "Requested expiry. Intended to be derived from durationInHours when omitted;\nthis default is not implemented in the placeholder endpoints.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["issueSshCertificateForContributor"],
          "issueSshCertificateForContributor",
          args,
          true,
          "secretResult",
        ),
    },
    "getSshTrustAnchor": {
      description:
        "Retrieve the SSH trust anchor public keys for an edge machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getSshTrustAnchor"],
          "getSshTrustAnchor",
          args,
          false,
        ),
    },
    "refreshSecuritySettings": {
      description:
        "Trigger an on-demand sync of edge machine security settings from Guest Configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshSecuritySettings"],
          "refreshSecuritySettings",
          args,
          true,
        ),
    },
    "refreshApplicableUpdates": {
      description:
        "Trigger an on-demand refresh of applicable updates for the edge machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshApplicableUpdates"],
          "refreshApplicableUpdates",
          args,
          true,
        ),
    },
  },
};
