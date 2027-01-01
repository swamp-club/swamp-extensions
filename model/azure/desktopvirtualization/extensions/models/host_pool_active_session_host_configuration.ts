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

// Auto-generated extension model for @swamp/azure/desktopvirtualization/host-pool-active-session-host-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DesktopVirtualization/hostPools/activeSessionHostConfigurations.
 *
 * Schema for ActiveSessionHostConfiguration properties.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/activeSessionHostConfigurations/default",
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
    "resourceType": "hostPools/activeSessionHostConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/activeSessionHostConfigurations/default",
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
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const ActiveSessionHostConfigurationProperties = z.looseObject({
  "version": z.string().describe("The timestamp of the last update.").nullish(),
  "friendlyName": z.string().describe(
    "Friendly name to describe this version of the SessionHostConfiguration",
  ).nullish(),
  "vmTags": z.record(z.string(), z.string().nullable()).describe(
    "Hashtable that lists key/value pair tags to apply to the VMs",
  ).nullish(),
  "vmLocation": z.string().describe(
    "The Location for the session host to be created in. It will default to the location of the hostpool if not provided.",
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
  "diskInfo": DiskInfoProperties.describe("Disk information.").nullish(),
  "customConfigurationScriptUrl": z.string().describe(
    "The uri to the storage blob containing the arm template to be run on the virtual machine after provisioning.",
  ).nullish(),
  "imageInfo": ImageInfoProperties.describe(
    "Image configurations of the HostPool.",
  ).nullish(),
  "domainInfo": DomainInfoProperties.describe(
    "Domain configurations of session hosts.",
  ).nullish(),
  "securityInfo": SecurityInfoProperties.describe("Security information.")
    .nullish(),
  "vmAdminCredentials": KeyVaultCredentialsProperties.describe(
    "Local Admin credentials for session hosts.",
  ).nullish(),
  "bootDiagnosticsInfo": BootDiagnosticsInfoProperties.describe(
    "Boot Diagnostics information.",
  ).nullish(),
});

const ActiveSessionHostConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the ActiveSessionHostConfiguration within the specified ActiveSessionHostConfiguration group",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ActiveSessionHostConfigurationProperties.describe(
    "Detailed properties for ActiveSessionHostConfiguration",
  ).nullish(),
});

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
});

/** Swamp extension model for Microsoft.DesktopVirtualization/hostPools/activeSessionHostConfigurations. Registered at `@swamp/azure/desktopvirtualization/host-pool-active-session-host-configuration`. */
export const model = {
  type:
    "@swamp/azure/desktopvirtualization/host-pool-active-session-host-configuration",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, hostPoolName",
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
        "Microsoft.DesktopVirtualization/hostPools/activeSessionHostConfigurations as last read from Azure",
      schema: ActiveSessionHostConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a ActiveSessionHostConfiguration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the host-pool-active-session-host-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
