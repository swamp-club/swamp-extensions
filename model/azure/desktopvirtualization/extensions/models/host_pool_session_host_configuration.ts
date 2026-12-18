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

// Auto-generated extension model for @swamp/azure/desktopvirtualization/host-pool-session-host-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DesktopVirtualization/hostPools/sessionHostConfigurations.
 *
 * Schema for SessionHostConfiguration properties.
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
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostConfigurations/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostConfigurations/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostConfigurations/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
    ],
  },
  "list:listByHostPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DesktopVirtualization",
    "resourceType": "hostPools/sessionHostConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostConfigurations/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "hostPoolName": "hostPoolName",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-04-16",
        null,
      ],
      [
        "properties",
        "2026-04-16",
        null,
      ],
      [
        "properties.friendlyName",
        "2026-04-16",
        null,
      ],
      [
        "properties.vmTags",
        "2026-04-16",
        null,
      ],
      [
        "properties.vmLocation",
        "2026-04-16",
        null,
      ],
      [
        "properties.vmResourceGroup",
        "2026-04-16",
        null,
      ],
      [
        "properties.vmNamePrefix",
        "2026-04-16",
        null,
      ],
      [
        "properties.availabilityZones",
        "2026-04-16",
        null,
      ],
      [
        "properties.networkInfo",
        "2026-04-16",
        null,
      ],
      [
        "properties.networkInfo.subnetId",
        "2026-04-16",
        null,
      ],
      [
        "properties.networkInfo.securityGroupId",
        "2026-04-16",
        null,
      ],
      [
        "properties.vmSizeId",
        "2026-04-16",
        null,
      ],
      [
        "properties.diskInfo",
        "2026-04-16",
        null,
      ],
      [
        "properties.diskInfo.type",
        "2026-04-16",
        "2026-09-01-preview",
      ],
      [
        "properties.diskInfo.managedDisk",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.diskInfo.managedDisk.type",
        "2026-04-16",
        null,
      ],
      [
        "properties.diskInfo.diffDiskSettings",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.diskInfo.diffDiskSettings.option",
        "2026-04-16",
        null,
      ],
      [
        "properties.diskInfo.diffDiskSettings.placement",
        "2026-04-16",
        null,
      ],
      [
        "properties.customConfigurationScriptUrl",
        "2026-04-16",
        null,
      ],
      [
        "properties.imageInfo",
        "2026-04-16",
        null,
      ],
      [
        "properties.imageInfo.type",
        "2026-04-16",
        null,
      ],
      [
        "properties.imageInfo.marketplaceInfo",
        "2026-04-16",
        null,
      ],
      [
        "properties.imageInfo.marketplaceInfo.offer",
        "2026-04-16",
        null,
      ],
      [
        "properties.imageInfo.marketplaceInfo.publisher",
        "2026-04-16",
        null,
      ],
      [
        "properties.imageInfo.marketplaceInfo.sku",
        "2026-04-16",
        null,
      ],
      [
        "properties.imageInfo.marketplaceInfo.exactVersion",
        "2026-04-16",
        null,
      ],
      [
        "properties.imageInfo.customInfo",
        "2026-04-16",
        null,
      ],
      [
        "properties.imageInfo.customInfo.resourceId",
        "2026-04-16",
        null,
      ],
      [
        "properties.domainInfo",
        "2026-04-16",
        null,
      ],
      [
        "properties.domainInfo.joinType",
        "2026-04-16",
        null,
      ],
      [
        "properties.domainInfo.activeDirectoryInfo",
        "2026-04-16",
        null,
      ],
      [
        "properties.domainInfo.activeDirectoryInfo.domainCredentials",
        "2026-04-16",
        null,
      ],
      [
        "properties.domainInfo.activeDirectoryInfo.domainCredentials.usernameKeyVaultSecretUri",
        "2026-04-16",
        null,
      ],
      [
        "properties.domainInfo.activeDirectoryInfo.domainCredentials.passwordKeyVaultSecretUri",
        "2026-04-16",
        null,
      ],
      [
        "properties.domainInfo.activeDirectoryInfo.ouPath",
        "2026-04-16",
        null,
      ],
      [
        "properties.domainInfo.activeDirectoryInfo.domainName",
        "2026-04-16",
        null,
      ],
      [
        "properties.domainInfo.azureActiveDirectoryInfo",
        "2026-04-16",
        null,
      ],
      [
        "properties.domainInfo.azureActiveDirectoryInfo.mdmProviderGuid",
        "2026-04-16",
        null,
      ],
      [
        "properties.securityInfo",
        "2026-04-16",
        null,
      ],
      [
        "properties.securityInfo.type",
        "2026-04-16",
        null,
      ],
      [
        "properties.securityInfo.secureBootEnabled",
        "2026-04-16",
        null,
      ],
      [
        "properties.securityInfo.vTpmEnabled",
        "2026-04-16",
        null,
      ],
      [
        "properties.vmAdminCredentials",
        "2026-04-16",
        null,
      ],
      [
        "properties.vmAdminCredentials.usernameKeyVaultSecretUri",
        "2026-04-16",
        null,
      ],
      [
        "properties.vmAdminCredentials.passwordKeyVaultSecretUri",
        "2026-04-16",
        null,
      ],
      [
        "properties.bootDiagnosticsInfo",
        "2026-04-16",
        null,
      ],
      [
        "properties.bootDiagnosticsInfo.enabled",
        "2026-04-16",
        null,
      ],
      [
        "properties.bootDiagnosticsInfo.storageUri",
        "2026-04-16",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NetworkInfoPropertiesInput = z.object({
  "subnetId": z.string().describe("The resource ID of the subnet."),
  "securityGroupId": z.string().describe(
    "The resource ID of the security group. Any allowable/open ports should be specified in the Network Security Group(NSG).",
  ).nullish(),
});

const ManagedDiskPropertiesInput = z.object({
  "type": z.string().describe(
    "Managed Disk information. Known values: Standard_LRS, Premium_LRS, StandardSSD_LRS.",
  ).nullish(),
});

const DiffDiskPropertiesInput = z.object({
  "option": z.string().describe(
    "Specifies the ephemeral disk settings for operating system disk. Known values: Local.",
  ).nullish(),
  "placement": z.string().describe(
    "Gets or sets specifies the ephemeral disk placement for operating system disk. The defaulting behavior is: CacheDisk if one is configured for the VM size otherwise TempDisk is used. Refer to the VM size documentation for Windows VM at https://docs.microsoft.com/azure/virtual-machines/windows/sizes and Linux VM at https://docs.microsoft.com/azure/virtual-machines/linux/sizes to check which VM sizes exposes a cache disk. Possible values include: 'CacheDisk', 'TempDisk', 'NvmeDisk'. Known values: CacheDisk, TempDisk, NvmeDisk.",
  ).nullish(),
});

const DiskInfoPropertiesInput = z.object({
  "type": z.string().describe(
    "The disk type used by virtual machine in hostpool session host. Known values: Standard_LRS, Premium_LRS, StandardSSD_LRS.",
  ),
  "managedDisk": ManagedDiskPropertiesInput.describe(
    "The managed disk parameters.",
  ).nullish(),
  "diffDiskSettings": DiffDiskPropertiesInput.describe(
    "Specifies the ephemeral disk settings for the operating system disk used by the virtual machine.",
  ).nullish(),
});

const MarketplaceInfoPropertiesInput = z.object({
  "offer": z.string().describe("The offer of the image."),
  "publisher": z.string().describe("The publisher of the image."),
  "sku": z.string().describe("The SKU of the image."),
  "exactVersion": z.string().describe("The version of the image."),
});

const CustomInfoPropertiesInput = z.object({
  "resourceId": z.string().describe("The resource ID of the image."),
});

const ImageInfoPropertiesInput = z.object({
  "type": z.string().describe(
    "The type of image session hosts use in the hostpool. Known values: Marketplace, Custom.",
  ),
  "marketplaceInfo": MarketplaceInfoPropertiesInput.describe(
    "The values to uniquely identify a marketplace image. Only one should be populated based on the image type.",
  ).nullish(),
  "customInfo": CustomInfoPropertiesInput.describe(
    "The values to uniquely identify a custom image. Only one should be populated based on the image type.",
  ).nullish(),
});

const KeyVaultCredentialsPropertiesInput = z.object({
  "usernameKeyVaultSecretUri": z.string().describe(
    "The uri to access the secret that the username is stored in.",
  ),
  "passwordKeyVaultSecretUri": z.string().describe(
    "The uri to access the secret that the password is stored in.",
  ),
});

const ActiveDirectoryInfoPropertiesInput = z.object({
  "domainCredentials": KeyVaultCredentialsPropertiesInput.describe(
    "Credentials needed to create the virtual machine.",
  ),
  "ouPath": z.string().describe("The organizational unit(OU) path."),
  "domainName": z.string().describe(
    "The domain a virtual machine connected to a hostpool will join.",
  ).nullish(),
});

const AzureActiveDirectoryInfoPropertiesInput = z.object({
  "mdmProviderGuid": z.string().describe(
    "The Mobile Device Management(MDM) guid.",
  ),
});

const DomainInfoPropertiesInput = z.object({
  "joinType": z.string().describe(
    "The type of domain join done by the virtual machine. Known values: ActiveDirectory, AzureActiveDirectory.",
  ),
  "activeDirectoryInfo": ActiveDirectoryInfoPropertiesInput.describe(
    "Active directory info. Only one should be populated based on the join type.",
  ).nullish(),
  "azureActiveDirectoryInfo": AzureActiveDirectoryInfoPropertiesInput.describe(
    "Azure active directory info. Only one should be populated based on the join type.",
  ).nullish(),
});

const SecurityInfoPropertiesInput = z.object({
  "type": z.string().describe(
    "The security type used by virtual machine in hostpool session host. Default is Standard. Known values: Standard, TrustedLaunch, ConfidentialVM.",
  ).nullish(),
  "secureBootEnabled": z.boolean().describe(
    "Whether to use secureBoot on the virtual machine.",
  ).nullish(),
  "vTpmEnabled": z.boolean().describe(
    "Whether to use vTpm on the virtual machine.",
  ).nullish(),
});

const BootDiagnosticsInfoPropertiesInput = z.object({
  "enabled": z.boolean().describe(
    "Whether boot diagnostics should be enabled on the Virtual Machine.",
  ).nullish(),
  "storageUri": z.string().describe(
    "Uri of the storage account to use for placing the console output and screenshot. <br><br>If storageUri is not specified while enabling boot diagnostics, managed storage will be used.",
  ).nullish(),
});

const SessionHostConfigurationPropertiesInput = z.object({
  "friendlyName": z.string().describe(
    "Friendly name to describe this version of the SessionHostConfiguration.",
  ).nullish(),
  "vmTags": z.record(z.string(), z.string().nullable()).describe(
    "Hashtable that lists key/value pair tags to apply to the VMs",
  ).nullish(),
  "vmLocation": z.string().describe(
    "The Location for the session host to be created in. It will default to the location of the hostpool if not provided",
  ).nullish(),
  "vmResourceGroup": z.string().describe(
    "The ResourceGroup for the session hosts to be created in. It will default to the ResourceGroup of the hostpool if not provided.",
  ).nullish(),
  "vmNamePrefix": z.string().describe(
    "The prefix that should be associated with session host names",
  ),
  "availabilityZones": z.array(z.number().int()).describe(
    "Value for availability zones to be used by the session host. Should be from [1,2,3].",
  ).nullish(),
  "networkInfo": NetworkInfoPropertiesInput.describe("Network information."),
  "vmSizeId": z.string().describe(
    "The id of the size of a virtual machine connected to a hostpool. Example: Standard_D2as_v6",
  ),
  "diskInfo": DiskInfoPropertiesInput.describe("Disk Information"),
  "customConfigurationScriptUrl": z.string().describe(
    "The uri to the storage blob containing the arm template to be run on the virtual machine after provisioning.",
  ).nullish(),
  "imageInfo": ImageInfoPropertiesInput.describe(
    "Image configurations of HostPool.",
  ),
  "domainInfo": DomainInfoPropertiesInput.describe(
    "Domain configurations of session hosts.",
  ),
  "securityInfo": SecurityInfoPropertiesInput.describe("Security Information")
    .nullish(),
  "vmAdminCredentials": KeyVaultCredentialsPropertiesInput.describe(
    'Local Admin credentials for session hosts."',
  ),
  "bootDiagnosticsInfo": BootDiagnosticsInfoPropertiesInput.describe(
    "Boot Diagnostics Information",
  ).nullish(),
});

const NetworkInfoPropertiesCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "securityGroupId": z.string().nullish(),
});

const ManagedDiskPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const DiffDiskPropertiesCreate: z.ZodType = z.object({
  "option": z.string().nullish(),
  "placement": z.string().nullish(),
});

const DiskInfoPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "managedDisk": ManagedDiskPropertiesCreate.nullish(),
  "diffDiskSettings": DiffDiskPropertiesCreate.nullish(),
});

const MarketplaceInfoPropertiesCreate: z.ZodType = z.object({
  "offer": z.string().nullish(),
  "publisher": z.string().nullish(),
  "sku": z.string().nullish(),
  "exactVersion": z.string().nullish(),
});

const CustomInfoPropertiesCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const ImageInfoPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "marketplaceInfo": MarketplaceInfoPropertiesCreate.nullish(),
  "customInfo": CustomInfoPropertiesCreate.nullish(),
});

const KeyVaultCredentialsPropertiesCreate: z.ZodType = z.object({
  "usernameKeyVaultSecretUri": z.string().nullish(),
  "passwordKeyVaultSecretUri": z.string().nullish(),
});

const ActiveDirectoryInfoPropertiesCreate: z.ZodType = z.object({
  "domainCredentials": KeyVaultCredentialsPropertiesCreate.nullish(),
  "ouPath": z.string().nullish(),
  "domainName": z.string().nullish(),
});

const AzureActiveDirectoryInfoPropertiesCreate: z.ZodType = z.object({
  "mdmProviderGuid": z.string().nullish(),
});

const DomainInfoPropertiesCreate: z.ZodType = z.object({
  "joinType": z.string().nullish(),
  "activeDirectoryInfo": ActiveDirectoryInfoPropertiesCreate.nullish(),
  "azureActiveDirectoryInfo": AzureActiveDirectoryInfoPropertiesCreate
    .nullish(),
});

const SecurityInfoPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "secureBootEnabled": z.boolean().nullish(),
  "vTpmEnabled": z.boolean().nullish(),
});

const BootDiagnosticsInfoPropertiesCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "storageUri": z.string().nullish(),
});

const SessionHostConfigurationPropertiesCreate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "vmTags": z.record(z.string(), z.string().nullable()).nullish(),
  "vmLocation": z.string().nullish(),
  "vmResourceGroup": z.string().nullish(),
  "vmNamePrefix": z.string().nullish(),
  "availabilityZones": z.array(z.number().int()).nullish(),
  "networkInfo": NetworkInfoPropertiesCreate.nullish(),
  "vmSizeId": z.string().nullish(),
  "diskInfo": DiskInfoPropertiesCreate.nullish(),
  "customConfigurationScriptUrl": z.string().nullish(),
  "imageInfo": ImageInfoPropertiesCreate.nullish(),
  "domainInfo": DomainInfoPropertiesCreate.nullish(),
  "securityInfo": SecurityInfoPropertiesCreate.nullish(),
  "vmAdminCredentials": KeyVaultCredentialsPropertiesCreate.nullish(),
  "bootDiagnosticsInfo": BootDiagnosticsInfoPropertiesCreate.nullish(),
});

const NetworkInfoPatchPropertiesUpdate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "securityGroupId": z.string().nullish(),
});

const ManagedDiskPropertiesUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const DiffDiskPropertiesUpdate: z.ZodType = z.object({
  "option": z.string().nullish(),
  "placement": z.string().nullish(),
});

const DiskInfoPropertiesUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "managedDisk": ManagedDiskPropertiesUpdate.nullish(),
  "diffDiskSettings": DiffDiskPropertiesUpdate.nullish(),
});

const MarketplaceInfoPatchPropertiesUpdate: z.ZodType = z.object({
  "offer": z.string().nullish(),
  "publisher": z.string().nullish(),
  "sku": z.string().nullish(),
  "exactVersion": z.string().nullish(),
});

const CustomInfoPatchPropertiesUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const ImageInfoPatchPropertiesUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "marketplaceInfo": MarketplaceInfoPatchPropertiesUpdate.nullish(),
  "customInfo": CustomInfoPatchPropertiesUpdate.nullish(),
});

const KeyVaultCredentialsPatchPropertiesUpdate: z.ZodType = z.object({
  "usernameKeyVaultSecretUri": z.string().nullish(),
  "passwordKeyVaultSecretUri": z.string().nullish(),
});

const ActiveDirectoryInfoPatchPropertiesUpdate: z.ZodType = z.object({
  "domainCredentials": KeyVaultCredentialsPatchPropertiesUpdate.nullish(),
});

const DomainInfoPatchPropertiesUpdate: z.ZodType = z.object({
  "activeDirectoryInfo": ActiveDirectoryInfoPatchPropertiesUpdate.nullish(),
});

const SecurityInfoPatchPropertiesUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "secureBootEnabled": z.boolean().nullish(),
  "vTpmEnabled": z.boolean().nullish(),
});

const BootDiagnosticsInfoPatchPropertiesUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "storageUri": z.string().nullish(),
});

const SessionHostConfigurationPatchPropertiesUpdate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "vmTags": z.record(z.string(), z.string().nullable()).nullish(),
  "vmLocation": z.string().nullish(),
  "vmResourceGroup": z.string().nullish(),
  "vmNamePrefix": z.string().nullish(),
  "availabilityZones": z.array(z.number().int()).nullish(),
  "networkInfo": NetworkInfoPatchPropertiesUpdate.nullish(),
  "vmSizeId": z.string().nullish(),
  "diskInfo": DiskInfoPropertiesUpdate.nullish(),
  "customConfigurationScriptUrl": z.string().nullish(),
  "imageInfo": ImageInfoPatchPropertiesUpdate.nullish(),
  "domainInfo": DomainInfoPatchPropertiesUpdate.nullish(),
  "securityInfo": SecurityInfoPatchPropertiesUpdate.nullish(),
  "vmAdminCredentials": KeyVaultCredentialsPatchPropertiesUpdate.nullish(),
  "bootDiagnosticsInfo": BootDiagnosticsInfoPatchPropertiesUpdate.nullish(),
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

const NetworkInfoProperties = z.looseObject({
  "subnetId": z.string().describe("The resource ID of the subnet.").nullish(),
  "securityGroupId": z.string().describe(
    "The resource ID of the security group. Any allowable/open ports should be specified in the Network Security Group(NSG).",
  ).nullish(),
});

const ManagedDiskProperties = z.looseObject({
  "type": z.string().describe("Managed Disk information.").nullish(),
});

const DiffDiskProperties = z.looseObject({
  "option": z.string().describe(
    "Specifies the ephemeral disk settings for operating system disk.",
  ).nullish(),
  "placement": z.string().describe(
    "Gets or sets specifies the ephemeral disk placement for operating system disk. The defaulting behavior is: CacheDisk if one is configured for the VM size otherwise TempDisk is used. Refer to the VM size documentation for Windows VM at https://docs.microsoft.com/azure/virtual-machines/windows/sizes and Linux VM at https://docs.microsoft.com/azure/virtual-machines/linux/sizes to check which VM sizes exposes a cache disk. Possible values include: 'CacheDisk', 'TempDisk', 'NvmeDisk'.",
  ).nullish(),
});

const DiskInfoProperties = z.looseObject({
  "type": z.string().describe(
    "The disk type used by virtual machine in hostpool session host.",
  ).nullish(),
  "managedDisk": ManagedDiskProperties.describe("The managed disk parameters.")
    .nullish(),
  "diffDiskSettings": DiffDiskProperties.describe(
    "Specifies the ephemeral disk settings for the operating system disk used by the virtual machine.",
  ).nullish(),
});

const MarketplaceInfoProperties = z.looseObject({
  "offer": z.string().describe("The offer of the image.").nullish(),
  "publisher": z.string().describe("The publisher of the image.").nullish(),
  "sku": z.string().describe("The SKU of the image.").nullish(),
  "exactVersion": z.string().describe("The version of the image.").nullish(),
});

const CustomInfoProperties = z.looseObject({
  "resourceId": z.string().describe("The resource ID of the image.").nullish(),
});

const ImageInfoProperties = z.looseObject({
  "type": z.string().describe(
    "The type of image session hosts use in the hostpool.",
  ).nullish(),
  "marketplaceInfo": MarketplaceInfoProperties.describe(
    "The values to uniquely identify a marketplace image. Only one should be populated based on the image type.",
  ).nullish(),
  "customInfo": CustomInfoProperties.describe(
    "The values to uniquely identify a custom image. Only one should be populated based on the image type.",
  ).nullish(),
});

const KeyVaultCredentialsProperties = z.looseObject({
  "usernameKeyVaultSecretUri": z.string().describe(
    "The uri to access the secret that the username is stored in.",
  ).nullish(),
  "passwordKeyVaultSecretUri": z.string().describe(
    "The uri to access the secret that the password is stored in.",
  ).nullish(),
});

const ActiveDirectoryInfoProperties = z.looseObject({
  "domainCredentials": KeyVaultCredentialsProperties.describe(
    "Credentials needed to create the virtual machine.",
  ).nullish(),
  "ouPath": z.string().describe("The organizational unit(OU) path.").nullish(),
  "domainName": z.string().describe(
    "The domain a virtual machine connected to a hostpool will join.",
  ).nullish(),
});

const AzureActiveDirectoryInfoProperties = z.looseObject({
  "mdmProviderGuid": z.string().describe(
    "The Mobile Device Management(MDM) guid.",
  ).nullish(),
});

const DomainInfoProperties = z.looseObject({
  "joinType": z.string().describe(
    "The type of domain join done by the virtual machine.",
  ).nullish(),
  "activeDirectoryInfo": ActiveDirectoryInfoProperties.describe(
    "Active directory info. Only one should be populated based on the join type.",
  ).nullish(),
  "azureActiveDirectoryInfo": AzureActiveDirectoryInfoProperties.describe(
    "Azure active directory info. Only one should be populated based on the join type.",
  ).nullish(),
});

const SecurityInfoProperties = z.looseObject({
  "type": z.string().describe(
    "The security type used by virtual machine in hostpool session host. Default is Standard.",
  ).nullish(),
  "secureBootEnabled": z.boolean().describe(
    "Whether to use secureBoot on the virtual machine.",
  ).nullish(),
  "vTpmEnabled": z.boolean().describe(
    "Whether to use vTpm on the virtual machine.",
  ).nullish(),
});

const BootDiagnosticsInfoProperties = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether boot diagnostics should be enabled on the Virtual Machine.",
  ).nullish(),
  "storageUri": z.string().describe(
    "Uri of the storage account to use for placing the console output and screenshot. <br><br>If storageUri is not specified while enabling boot diagnostics, managed storage will be used.",
  ).nullish(),
});

const SessionHostConfigurationProperties = z.looseObject({
  "version": z.string().describe("The timestamp of the last update.").nullish(),
  "friendlyName": z.string().describe(
    "Friendly name to describe this version of the SessionHostConfiguration.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Session Host Configuration.",
  ).nullish(),
  "vmTags": z.record(z.string(), z.string().nullable()).describe(
    "Hashtable that lists key/value pair tags to apply to the VMs",
  ).nullish(),
  "vmLocation": z.string().describe(
    "The Location for the session host to be created in. It will default to the location of the hostpool if not provided",
  ).nullish(),
  "vmResourceGroup": z.string().describe(
    "The ResourceGroup for the session hosts to be created in. It will default to the ResourceGroup of the hostpool if not provided.",
  ).nullish(),
  "vmNamePrefix": z.string().describe(
    "The prefix that should be associated with session host names",
  ).nullish(),
  "availabilityZones": z.array(z.number().int()).describe(
    "Value for availability zones to be used by the session host. Should be from [1,2,3].",
  ).nullish(),
  "networkInfo": NetworkInfoProperties.describe("Network information.")
    .nullish(),
  "vmSizeId": z.string().describe(
    "The id of the size of a virtual machine connected to a hostpool. Example: Standard_D2as_v6",
  ).nullish(),
  "diskInfo": DiskInfoProperties.describe("Disk Information").nullish(),
  "customConfigurationScriptUrl": z.string().describe(
    "The uri to the storage blob containing the arm template to be run on the virtual machine after provisioning.",
  ).nullish(),
  "imageInfo": ImageInfoProperties.describe("Image configurations of HostPool.")
    .nullish(),
  "domainInfo": DomainInfoProperties.describe(
    "Domain configurations of session hosts.",
  ).nullish(),
  "securityInfo": SecurityInfoProperties.describe("Security Information")
    .nullish(),
  "vmAdminCredentials": KeyVaultCredentialsProperties.describe(
    'Local Admin credentials for session hosts."',
  ).nullish(),
  "bootDiagnosticsInfo": BootDiagnosticsInfoProperties.describe(
    "Boot Diagnostics Information",
  ).nullish(),
});

const SessionHostConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the SessionHostConfiguration")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SessionHostConfigurationProperties.describe(
    "Detailed properties for SessionHostConfiguration",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SessionHostConfigurationPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SessionHostConfigurationPatchPropertiesUpdate.nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "hostPoolName": z.string().describe("Path parameter hostPoolName.")
    .optional(),
  "properties": z.object({
    "friendlyName": z.string().describe(
      "Friendly name to describe this version of the SessionHostConfiguration.",
    ).nullish(),
    "vmTags": z.record(z.string(), z.string().nullable()).describe(
      "Hashtable that lists key/value pair tags to apply to the VMs",
    ).nullish(),
    "vmLocation": z.string().describe(
      "The Location for the session host to be created in. It will default to the location of the hostpool if not provided",
    ).nullish(),
    "vmResourceGroup": z.string().describe(
      "The ResourceGroup for the session hosts to be created in. It will default to the ResourceGroup of the hostpool if not provided.",
    ).nullish(),
    "vmNamePrefix": z.string().describe(
      "The prefix that should be associated with session host names",
    ).nullish(),
    "availabilityZones": z.array(z.number().int()).describe(
      "Value for availability zones to be used by the session host. Should be from [1,2,3].",
    ).nullish(),
    "networkInfo": z.object({
      "subnetId": z.string().describe("The resource ID of the subnet.")
        .nullish(),
      "securityGroupId": z.string().describe(
        "The resource ID of the security group. Any allowable/open ports should be specified in the Network Security Group(NSG).",
      ).nullish(),
    }).describe("Network information.").nullish(),
    "vmSizeId": z.string().describe(
      "The id of the size of a virtual machine connected to a hostpool. Example: Standard_D2as_v6",
    ).nullish(),
    "diskInfo": DiskInfoPropertiesInput.describe("Disk Information").nullish(),
    "customConfigurationScriptUrl": z.string().describe(
      "The uri to the storage blob containing the arm template to be run on the virtual machine after provisioning.",
    ).nullish(),
    "imageInfo": z.object({
      "type": z.string().describe(
        "The type of image session hosts use in the hostpool. Known values: Marketplace, Custom.",
      ).nullish(),
      "marketplaceInfo": z.object({
        "offer": z.string().describe("The offer of the image.").nullish(),
        "publisher": z.string().describe("The publisher of the image.")
          .nullish(),
        "sku": z.string().describe("The SKU of the image.").nullish(),
        "exactVersion": z.string().describe("The version of the image.")
          .nullish(),
      }).describe(
        "The values to uniquely identify a marketplace image. Only one should be populated based on the image type.",
      ).nullish(),
      "customInfo": z.object({
        "resourceId": z.string().describe("The resource ID of the image.")
          .nullish(),
      }).describe(
        "The values to uniquely identify a custom image. Only one should be populated based on the image type.",
      ).nullish(),
    }).describe("Image configurations of HostPool.").nullish(),
    "domainInfo": z.object({
      "joinType": z.string().describe(
        "The type of domain join done by the virtual machine. Known values: ActiveDirectory, AzureActiveDirectory.",
      ).nullish(),
      "activeDirectoryInfo": z.object({
        "domainCredentials": z.object({
          "usernameKeyVaultSecretUri": z.string().describe(
            "The uri to access the secret that the username is stored in.",
          ).nullish(),
          "passwordKeyVaultSecretUri": z.string().describe(
            "The uri to access the secret that the password is stored in.",
          ).nullish(),
        }).describe("Credentials needed to create the virtual machine.")
          .nullish(),
        "ouPath": z.string().describe("The organizational unit(OU) path.")
          .nullish(),
        "domainName": z.string().describe(
          "The domain a virtual machine connected to a hostpool will join.",
        ).nullish(),
      }).describe(
        "Active directory info. Only one should be populated based on the join type.",
      ).nullish(),
      "azureActiveDirectoryInfo": AzureActiveDirectoryInfoPropertiesInput
        .describe(
          "Azure active directory info. Only one should be populated based on the join type.",
        ).nullish(),
    }).describe("Domain configurations of session hosts.").nullish(),
    "securityInfo": z.object({
      "type": z.string().describe(
        "The security type used by virtual machine in hostpool session host. Default is Standard. Known values: Standard, TrustedLaunch, ConfidentialVM.",
      ).nullish(),
      "secureBootEnabled": z.boolean().describe(
        "Whether to use secureBoot on the virtual machine.",
      ).nullish(),
      "vTpmEnabled": z.boolean().describe(
        "Whether to use vTpm on the virtual machine.",
      ).nullish(),
    }).describe("Security Information").nullish(),
    "vmAdminCredentials": z.object({
      "usernameKeyVaultSecretUri": z.string().describe(
        "The uri to access the secret that the username is stored in.",
      ).nullish(),
      "passwordKeyVaultSecretUri": z.string().describe(
        "The uri to access the secret that the password is stored in.",
      ).nullish(),
    }).describe('Local Admin credentials for session hosts."').nullish(),
    "bootDiagnosticsInfo": z.object({
      "enabled": z.boolean().describe(
        "Whether boot diagnostics should be enabled on the Virtual Machine.",
      ).nullish(),
      "storageUri": z.string().describe(
        "Uri of the storage account to use for placing the console output and screenshot. <br><br>If storageUri is not specified while enabling boot diagnostics, managed storage will be used.",
      ).nullish(),
    }).describe("Boot Diagnostics Information").nullish(),
  }).describe("Detailed properties for SessionHostConfiguration").nullish(),
});

/** Swamp extension model for Microsoft.DesktopVirtualization/hostPools/sessionHostConfigurations. Registered at `@swamp/azure/desktopvirtualization/host-pool-session-host-configuration`. */
export const model = {
  type:
    "@swamp/azure/desktopvirtualization/host-pool-session-host-configuration",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DesktopVirtualization/hostPools/sessionHostConfigurations as last read from Azure",
      schema: SessionHostConfiguration,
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
        "A host-pool-session-host-configuration found by list, named from its ARM ID",
      schema: SessionHostConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the host-pool-session-host-configuration, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a SessionHostConfiguration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the host-pool-session-host-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a SessionHostConfiguration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List host-pool-session-host-configuration resources; each is stored as an item named from its ARM ID. Operations: listByHostPool.",
      arguments: z.object({
        listOperation: z.enum(["listByHostPool"]).default("listByHostPool")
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
  },
};
