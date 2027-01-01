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

// Auto-generated extension model for @swamp/azure/devopsinfrastructure/pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevOpsInfrastructure/pools.
 *
 * Concrete tracked resource types can be created by aliasing this type using a specific property type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevOpsInfrastructure/pools/{poolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-03-preview",
      "2026-06-02",
      "2026-04-17-preview",
      "2025-09-20",
      "2025-01-21",
      "2024-10-19",
      "2024-04-04-preview",
      "2024-03-26-preview",
      "2023-12-13-preview",
      "2023-10-30-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevOpsInfrastructure/pools/{poolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-03-preview",
      "2026-06-02",
      "2026-04-17-preview",
      "2025-09-20",
      "2025-01-21",
      "2024-10-19",
      "2024-04-04-preview",
      "2024-03-26-preview",
      "2023-12-13-preview",
      "2023-10-30-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevOpsInfrastructure/pools/{poolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-03-preview",
      "2026-06-02",
      "2026-04-17-preview",
      "2025-09-20",
      "2025-01-21",
      "2024-10-19",
      "2024-04-04-preview",
      "2024-03-26-preview",
      "2023-12-13-preview",
      "2023-10-30-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevOpsInfrastructure/pools/{poolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-03-preview",
      "2026-06-02",
      "2026-04-17-preview",
      "2025-09-20",
      "2025-01-21",
      "2024-10-19",
      "2024-04-04-preview",
      "2024-03-26-preview",
      "2023-12-13-preview",
      "2023-10-30-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevOpsInfrastructure/pools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-03-preview",
      "2026-06-02",
      "2026-04-17-preview",
      "2025-09-20",
      "2025-01-21",
      "2024-10-19",
      "2024-04-04-preview",
      "2024-03-26-preview",
      "2023-12-13-preview",
      "2023-10-30-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevOpsInfrastructure/pools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-03-preview",
      "2026-06-02",
      "2026-04-17-preview",
      "2025-09-20",
      "2025-01-21",
      "2024-10-19",
      "2024-04-04-preview",
      "2024-03-26-preview",
      "2023-12-13-preview",
      "2023-10-30-preview",
    ],
  },
  "deleteResources": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevOpsInfrastructure/pools/{poolName}/resources",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-03-preview",
      "2026-06-02",
      "2026-04-17-preview",
      "2025-09-20",
    ],
  },
  "listByPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevOpsInfrastructure/pools/{poolName}/resources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-19",
      "2024-04-04-preview",
      "2024-03-26-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevOpsInfrastructure",
    "resourceType": "pools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevOpsInfrastructure/pools/{poolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "poolName": "name",
    },
    "knownApiVersions": [
      "2026-07-03-preview",
      "2026-06-02",
      "2026-04-17-preview",
      "2025-09-20",
      "2025-01-21",
      "2024-10-19",
      "2024-04-04-preview",
      "2024-03-26-preview",
      "2023-12-13-preview",
      "2023-10-30-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-21",
        null,
      ],
      [
        "tags",
        "2024-10-19",
        null,
      ],
      [
        "location",
        "2024-10-19",
        null,
      ],
      [
        "properties",
        "2024-10-19",
        null,
      ],
      [
        "properties.provisioningState",
        "2024-10-19",
        null,
      ],
      [
        "properties.maximumConcurrency",
        "2024-10-19",
        null,
      ],
      [
        "properties.organizationProfile",
        "2024-10-19",
        null,
      ],
      [
        "properties.agentProfile",
        "2024-10-19",
        null,
      ],
      [
        "properties.agentProfile.resourcePredictions",
        "2024-10-19",
        null,
      ],
      [
        "properties.agentProfile.resourcePredictionsProfile",
        "2024-10-19",
        null,
      ],
      [
        "properties.agentProfile.resourcePredictionsProfile.kind",
        "2024-10-19",
        null,
      ],
      [
        "properties.fabricProfile",
        "2024-10-19",
        null,
      ],
      [
        "properties.devCenterProjectResourceId",
        "2024-10-19",
        null,
      ],
      [
        "properties.runtimeConfiguration",
        "2025-09-20",
        null,
      ],
      [
        "properties.runtimeConfiguration.workFolder",
        "2025-01-21",
        null,
      ],
      [
        "identity",
        "2024-10-19",
        null,
      ],
      [
        "identity.type",
        "2024-10-19",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2024-10-19",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const GitHubOrganizationInput = z.object({
  "url": z.string().describe(
    "The GitHub organization URL in which the pool should be created.",
  ),
  "repositories": z.array(z.string()).describe(
    "Optional list of repositories in which the pool should be created.",
  ).nullish(),
});

const OrganizationInput = z.object({
  "url": z.string().describe(
    "The Azure DevOps organization URL in which the pool should be created.",
  ),
  "projects": z.array(z.string()).describe(
    "Optional list of projects in which the pool should be created.",
  ).nullish(),
  "parallelism": z.number().int().describe(
    "How many machines can be created at maximum in this organization out of the maximumConcurrency of the pool.",
  ).nullish(),
  "openAccess": z.boolean().describe(
    "Determines if the pool should have open access to all projects in this organization.",
  ).nullish(),
  "alias": z.string().describe(
    "An alias to reference the Azure DevOps pool name.",
  ).nullish(),
});

const AzureDevOpsPermissionProfileInput = z.object({
  "kind": z.string().describe(
    "Determines who has admin permissions to the Azure DevOps pool. Known values: Inherit, CreatorOnly, SpecificAccounts.",
  ),
  "users": z.array(z.string()).describe("User email addresses").nullish(),
  "groups": z.array(z.string()).describe("Group email addresses").nullish(),
});

const VmSizeInput = z.object({
  "name": z.string().describe("Specifies the name of the VM Size.").nullish(),
});

const DevOpsAzureSkuInput = z.object({
  "name": z.string().describe(
    "The Azure SKU name of the machines in the pool.",
  ),
  "windowsNvmeDrive": z.string().describe(
    "The drive letter for the NVMe striped volume on Windows (e.g., 'N'). Defaults to 'N' when not specified.",
  ).nullish(),
  "linuxNvmePath": z.string().describe(
    "The mount path for the NVMe striped volume on Linux (e.g., '/mnt/azure_nvme_temp'). Defaults to '/mnt/azure_nvme_temp' when not specified.",
  ).nullish(),
  "vmSizes": z.array(VmSizeInput).describe(
    "Specifies VM sizes for instance-mix allocation.",
  ).nullish(),
});

const PoolImageInput = z.object({
  "resourceId": z.string().describe("The resource id of the image.").nullish(),
  "wellKnownImageName": z.string().describe(
    "The image to use from a well-known set of images made available to customers.",
  ).nullish(),
  "aliases": z.array(z.string()).describe(
    "List of aliases to reference the image by.",
  ).nullish(),
  "buffer": z.string().describe(
    "The percentage of the buffer to be allocated to this image.",
  ).nullish(),
  "ephemeralType": z.string().describe(
    "The ephemeral type of the image. Known values: Automatic, CacheDisk, ResourceDisk, NVMeDisk.",
  ).nullish(),
  "provisioningScriptStorageAccountResourceId": z.string().describe(
    "The ARM resource ID of the storage account hosting provisioning scripts for this image.",
  ).nullish(),
  "provisioningScriptManagedIdentityClientId": z.string().describe(
    "The managed identity client ID used to access provisioning script content for this image.",
  ).nullish(),
  "provisioningScriptShouldRestart": z.boolean().describe(
    "Determines whether the machine should be restarted after provisioning script execution for this image.",
  ).nullish(),
  "provisioningScriptEntryPoint": z.string().describe(
    "The provisioning script entry point for this image.",
  ).nullish(),
});

const SecretsManagementSettingsInput = z.object({
  "certificateStoreLocation": z.string().describe(
    "Where to store certificates on the machine.",
  ).nullish(),
  "certificateStoreName": z.string().describe(
    "Name of the certificate store to use on the machine, currently 'My' and 'Root' are supported. Known values: My, Root.",
  ).nullish(),
  "observedCertificates": z.array(z.string()).describe(
    "The list of certificates to install on all machines in the pool.",
  ),
  "keyExportable": z.boolean().describe(
    "Defines if the key of the certificates should be exportable.",
  ),
});

const OsProfileInput = z.object({
  "secretsManagementSettings": SecretsManagementSettingsInput.describe(
    "The secret management settings of the machines in the pool.",
  ).nullish(),
  "logonType": z.string().describe(
    "Determines how the service should be run. By default, this will be set to Service. Known values: Service, Interactive.",
  ).nullish(),
});

const DataDiskInput = z.object({
  "caching": z.string().describe(
    "The type of caching to be enabled for the data disks. The default value for caching is readwrite. For information about the caching options see: https://blogs.msdn.microsoft.com/windowsazurestorage/2012/06/27/exploring-windows-azure-drives-disks-and-images/. Known values: None, ReadOnly, ReadWrite.",
  ).nullish(),
  "diskSizeGiB": z.number().int().describe(
    "The initial disk size in gigabytes.",
  ).nullish(),
  "storageAccountType": z.string().describe(
    'The storage Account type to be used for the data disk. If omitted, the default is "standard_lrs". Known values: Standard_LRS, Premium_LRS, StandardSSD_LRS, Premium_ZRS, StandardSSD_ZRS.',
  ).nullish(),
  "driveLetter": z.string().describe(
    "The drive letter for the empty data disk. If not specified, it will be the first available letter.",
  ).nullish(),
});

const StorageProfileInput = z.object({
  "osDiskStorageAccountType": z.string().describe(
    "The Azure SKU name of the machines in the pool. Known values: Standard, Premium, StandardSSD.",
  ).nullish(),
  "dataDisks": z.array(DataDiskInput).describe(
    "A list of empty data disks to attach.",
  ).nullish(),
});

const NetworkProfileInput = z.object({
  "subnetId": z.string().describe(
    "The subnet id on which to put all machines created in the pool.",
  ).nullish(),
  "staticIpAddressCount": z.number().int().describe(
    "The number of static public IP addresses for outgoing connections assigned to the pool.",
  ).nullish(),
});

const RuntimeConfigurationInput = z.object({
  "workFolder": z.string().describe(
    "The target work folder of the task agent on the machine.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const GitHubOrganizationCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "repositories": z.array(z.string()).nullish(),
});

const GitHubOrganizationProfileCreate: z.ZodType = z.object({
  "kind": z.literal("GitHub"),
  "organizations": z.array(GitHubOrganizationCreate).nullish(),
});

const OrganizationCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "projects": z.array(z.string()).nullish(),
  "parallelism": z.number().int().nullish(),
  "openAccess": z.boolean().nullish(),
  "alias": z.string().nullish(),
});

const AzureDevOpsPermissionProfileCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "users": z.array(z.string()).nullish(),
  "groups": z.array(z.string()).nullish(),
});

const AzureDevOpsOrganizationProfileCreate: z.ZodType = z.object({
  "kind": z.literal("AzureDevOps"),
  "description": z.string().nullish(),
  "updateDescription": z.boolean().nullish(),
  "organizations": z.array(OrganizationCreate).nullish(),
  "permissionProfile": AzureDevOpsPermissionProfileCreate.nullish(),
  "alias": z.string().nullish(),
});

const OrganizationProfileCreate: z.ZodType = z.union([
  GitHubOrganizationProfileCreate,
  AzureDevOpsOrganizationProfileCreate,
  z.object({}),
]);

const ManualResourcePredictionsProfileCreate: z.ZodType = z.object({
  "kind": z.literal("Manual"),
});

const AutomaticResourcePredictionsProfileCreate: z.ZodType = z.object({
  "kind": z.literal("Automatic"),
  "predictionPreference": z.string().nullish(),
});

const ResourcePredictionsProfileCreate: z.ZodType = z.union([
  ManualResourcePredictionsProfileCreate,
  AutomaticResourcePredictionsProfileCreate,
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const StatelessAgentProfileCreate: z.ZodType = z.object({
  "resourcePredictions": z.unknown().nullish(),
  "resourcePredictionsProfile": ResourcePredictionsProfileCreate.nullish(),
  "kind": z.literal("Stateless"),
});

const StatefulCreate: z.ZodType = z.object({
  "resourcePredictions": z.unknown().nullish(),
  "resourcePredictionsProfile": ResourcePredictionsProfileCreate.nullish(),
  "kind": z.literal("Stateful"),
  "maxAgentLifetime": z.string().nullish(),
  "gracePeriodTimeSpan": z.string().nullish(),
});

const AgentProfileCreate: z.ZodType = z.union([
  StatelessAgentProfileCreate,
  StatefulCreate,
  z.object({
    "resourcePredictions": z.unknown().nullish(),
    "resourcePredictionsProfile": ResourcePredictionsProfileCreate.nullish(),
  }),
]);

const VmSizeCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const DevOpsAzureSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "windowsNvmeDrive": z.string().nullish(),
  "linuxNvmePath": z.string().nullish(),
  "vmSizes": z.array(VmSizeCreate).nullish(),
});

const PoolImageCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "wellKnownImageName": z.string().nullish(),
  "aliases": z.array(z.string()).nullish(),
  "buffer": z.string().nullish(),
  "ephemeralType": z.string().nullish(),
  "provisioningScriptStorageAccountResourceId": z.string().nullish(),
  "provisioningScriptManagedIdentityClientId": z.string().nullish(),
  "provisioningScriptShouldRestart": z.boolean().nullish(),
  "provisioningScriptEntryPoint": z.string().nullish(),
});

const SecretsManagementSettingsCreate: z.ZodType = z.object({
  "certificateStoreLocation": z.string().nullish(),
  "certificateStoreName": z.string().nullish(),
  "observedCertificates": z.array(z.string()).nullish(),
  "keyExportable": z.boolean().nullish(),
});

const OsProfileCreate: z.ZodType = z.object({
  "secretsManagementSettings": SecretsManagementSettingsCreate.nullish(),
  "logonType": z.string().nullish(),
});

const DataDiskCreate: z.ZodType = z.object({
  "caching": z.string().nullish(),
  "diskSizeGiB": z.number().int().nullish(),
  "storageAccountType": z.string().nullish(),
  "driveLetter": z.string().nullish(),
});

const StorageProfileCreate: z.ZodType = z.object({
  "osDiskStorageAccountType": z.string().nullish(),
  "dataDisks": z.array(DataDiskCreate).nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "staticIpAddressCount": z.number().int().nullish(),
});

const VmssFabricProfileCreate: z.ZodType = z.object({
  "kind": z.literal("Vmss"),
  "sku": DevOpsAzureSkuCreate.nullish(),
  "images": z.array(PoolImageCreate).nullish(),
  "osProfile": OsProfileCreate.nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "networkProfile": NetworkProfileCreate.nullish(),
});

const FabricProfileCreate: z.ZodType = z.union([
  VmssFabricProfileCreate,
  z.object({}),
]);

const RuntimeConfigurationCreate: z.ZodType = z.object({
  "workFolder": z.string().nullish(),
});

const PoolPropertiesCreate: z.ZodType = z.object({
  "provisioningState": z.string().nullish(),
  "maximumConcurrency": z.number().int().nullish(),
  "organizationProfile": OrganizationProfileCreate.nullish(),
  "agentProfile": AgentProfileCreate.nullish(),
  "fabricProfile": FabricProfileCreate.nullish(),
  "devCenterProjectResourceId": z.string().nullish(),
  "runtimeConfiguration": RuntimeConfigurationCreate.nullish(),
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

const GitHubOrganizationUpdate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "repositories": z.array(z.string()).nullish(),
});

const GitHubOrganizationProfileUpdate: z.ZodType = z.object({
  "kind": z.literal("GitHub"),
  "organizations": z.array(GitHubOrganizationUpdate).nullish(),
});

const OrganizationUpdate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "projects": z.array(z.string()).nullish(),
  "parallelism": z.number().int().nullish(),
  "openAccess": z.boolean().nullish(),
  "alias": z.string().nullish(),
});

const AzureDevOpsPermissionProfileUpdate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "users": z.array(z.string()).nullish(),
  "groups": z.array(z.string()).nullish(),
});

const AzureDevOpsOrganizationProfileUpdate: z.ZodType = z.object({
  "kind": z.literal("AzureDevOps"),
  "description": z.string().nullish(),
  "updateDescription": z.boolean().nullish(),
  "organizations": z.array(OrganizationUpdate).nullish(),
  "permissionProfile": AzureDevOpsPermissionProfileUpdate.nullish(),
  "alias": z.string().nullish(),
});

const OrganizationProfileUpdate: z.ZodType = z.union([
  GitHubOrganizationProfileUpdate,
  AzureDevOpsOrganizationProfileUpdate,
  z.object({}),
]);

const ManualResourcePredictionsProfileUpdate: z.ZodType = z.object({
  "kind": z.literal("Manual"),
});

const AutomaticResourcePredictionsProfileUpdate: z.ZodType = z.object({
  "kind": z.literal("Automatic"),
  "predictionPreference": z.string().nullish(),
});

const ResourcePredictionsProfileUpdate: z.ZodType = z.union([
  ManualResourcePredictionsProfileUpdate,
  AutomaticResourcePredictionsProfileUpdate,
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const StatelessAgentProfileUpdate: z.ZodType = z.object({
  "resourcePredictions": z.unknown().nullish(),
  "resourcePredictionsProfile": ResourcePredictionsProfileUpdate.nullish(),
  "kind": z.literal("Stateless"),
});

const StatefulUpdate: z.ZodType = z.object({
  "resourcePredictions": z.unknown().nullish(),
  "resourcePredictionsProfile": ResourcePredictionsProfileUpdate.nullish(),
  "kind": z.literal("Stateful"),
  "maxAgentLifetime": z.string().nullish(),
  "gracePeriodTimeSpan": z.string().nullish(),
});

const AgentProfileUpdate: z.ZodType = z.union([
  StatelessAgentProfileUpdate,
  StatefulUpdate,
  z.object({
    "resourcePredictions": z.unknown().nullish(),
    "resourcePredictionsProfile": ResourcePredictionsProfileUpdate.nullish(),
  }),
]);

const VmSizeUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const DevOpsAzureSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "windowsNvmeDrive": z.string().nullish(),
  "linuxNvmePath": z.string().nullish(),
  "vmSizes": z.array(VmSizeUpdate).nullish(),
});

const PoolImageUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "wellKnownImageName": z.string().nullish(),
  "aliases": z.array(z.string()).nullish(),
  "buffer": z.string().nullish(),
  "ephemeralType": z.string().nullish(),
  "provisioningScriptStorageAccountResourceId": z.string().nullish(),
  "provisioningScriptManagedIdentityClientId": z.string().nullish(),
  "provisioningScriptShouldRestart": z.boolean().nullish(),
  "provisioningScriptEntryPoint": z.string().nullish(),
});

const SecretsManagementSettingsUpdate: z.ZodType = z.object({
  "certificateStoreLocation": z.string().nullish(),
  "certificateStoreName": z.string().nullish(),
  "observedCertificates": z.array(z.string()).nullish(),
  "keyExportable": z.boolean().nullish(),
});

const OsProfileUpdate: z.ZodType = z.object({
  "secretsManagementSettings": SecretsManagementSettingsUpdate.nullish(),
  "logonType": z.string().nullish(),
});

const DataDiskUpdate: z.ZodType = z.object({
  "caching": z.string().nullish(),
  "diskSizeGiB": z.number().int().nullish(),
  "storageAccountType": z.string().nullish(),
  "driveLetter": z.string().nullish(),
});

const StorageProfileUpdate: z.ZodType = z.object({
  "osDiskStorageAccountType": z.string().nullish(),
  "dataDisks": z.array(DataDiskUpdate).nullish(),
});

const NetworkProfileUpdate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "staticIpAddressCount": z.number().int().nullish(),
});

const VmssFabricProfileUpdate: z.ZodType = z.object({
  "kind": z.literal("Vmss"),
  "sku": DevOpsAzureSkuUpdate.nullish(),
  "images": z.array(PoolImageUpdate).nullish(),
  "osProfile": OsProfileUpdate.nullish(),
  "storageProfile": StorageProfileUpdate.nullish(),
  "networkProfile": NetworkProfileUpdate.nullish(),
});

const FabricProfileUpdate: z.ZodType = z.union([
  VmssFabricProfileUpdate,
  z.object({}),
]);

const RuntimeConfigurationUpdate: z.ZodType = z.object({
  "workFolder": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "provisioningState": z.string().nullish(),
  "maximumConcurrency": z.number().int().nullish(),
  "organizationProfile": OrganizationProfileUpdate.nullish(),
  "agentProfile": AgentProfileUpdate.nullish(),
  "fabricProfile": FabricProfileUpdate.nullish(),
  "devCenterProjectResourceId": z.string().nullish(),
  "runtimeConfiguration": RuntimeConfigurationUpdate.nullish(),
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

const OrganizationProfile = z.looseObject({});

const ResourcePredictionsProfile = z.looseObject({
  "kind": z.string().describe(
    "Determines how the stand-by scheme should be provided.",
  ).nullish(),
});

const AgentProfile = z.looseObject({
  "resourcePredictions": z.unknown().describe(
    "Defines pool buffer/stand-by agents.",
  ).nullish(),
  "resourcePredictionsProfile": ResourcePredictionsProfile.describe(
    "Defines how the pool buffer/stand-by agents is provided.",
  ).nullish(),
});

const FabricProfile = z.looseObject({});

const RuntimeConfiguration = z.looseObject({
  "workFolder": z.string().describe(
    "The target work folder of the task agent on the machine.",
  ).nullish(),
});

const PoolProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The status of the current operation.",
  ).nullish(),
  "maximumConcurrency": z.number().int().describe(
    "Defines how many resources can there be created at any given time.",
  ).nullish(),
  "organizationProfile": OrganizationProfile.describe(
    "Defines the organization in which the pool will be used.",
  ).nullish(),
  "agentProfile": AgentProfile.describe(
    "Defines how the machine will be handled once it executed a job.",
  ).nullish(),
  "fabricProfile": FabricProfile.describe(
    "Defines the type of fabric the agent will run on.",
  ).nullish(),
  "devCenterProjectResourceId": z.string().describe(
    "The resource id of the DevCenter Project the pool belongs to.",
  ).nullish(),
  "runtimeConfiguration": RuntimeConfiguration.describe(
    "The runtime configuration of the pool.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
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

const Pool = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the pool. It needs to be globally unique.",
  ).nullish(),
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
  "properties": PoolProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": PoolPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
  "name": z.string().describe("Name of the pool (path parameter poolName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "provisioningState": z.string().describe(
      "The status of the current operation. Known values: Succeeded, Failed, Canceled, Provisioning, Updating, Deleting, Accepted.",
    ).nullish(),
    "maximumConcurrency": z.number().int().describe(
      "Defines how many resources can there be created at any given time.",
    ).nullish(),
    "organizationProfile": z.looseObject({
      "kind": z.union([z.literal("GitHub"), z.literal("AzureDevOps")]).describe(
        "GitHub organization profile",
      ).nullish(),
      "organizations": z.union([
        z.array(GitHubOrganizationInput),
        z.array(OrganizationInput),
      ]).describe(
        "The list of GitHub organizations/repositories the pool should be present in.",
      ).nullish(),
      "description": z.string().describe(
        "An extra description to add to the Azure DevOps pool.",
      ).nullish(),
      "updateDescription": z.boolean().describe(
        "Determines whether the service updates the Azure DevOps pool description.",
      ).nullish(),
      "permissionProfile": AzureDevOpsPermissionProfileInput.describe(
        "The type of permission which determines which accounts are admins on the Azure DevOps pool.",
      ).nullish(),
      "alias": z.string().describe(
        "An alias to reference the Azure DevOps pool name.",
      ).nullish(),
    }).describe("Defines the organization in which the pool will be used.")
      .nullish(),
    "agentProfile": z.looseObject({
      "resourcePredictions": z.unknown().describe(
        "Defines pool buffer/stand-by agents.",
      ).nullish(),
      "resourcePredictionsProfile": z.looseObject({
        "kind": z.union([
          z.string(),
          z.literal("Manual"),
          z.literal("Automatic"),
        ]).describe(
          "Determines how the stand-by scheme should be provided. Known values: Manual, Automatic.",
        ).nullish(),
        "predictionPreference": z.string().describe(
          "Determines the balance between cost and performance. Known values: Balanced, MostCostEffective, MoreCostEffective, MorePerformance, BestPerformance.",
        ).nullish(),
      }).describe("Defines how the pool buffer/stand-by agents is provided.")
        .nullish(),
      "kind": z.union([z.literal("Stateless"), z.literal("Stateful")]).describe(
        "Stateless profile meaning that the machines will be cleaned up after running a job.",
      ).nullish(),
      "maxAgentLifetime": z.string().describe(
        "How long should stateful machines be kept around. The maximum is one week.",
      ).nullish(),
      "gracePeriodTimeSpan": z.string().describe(
        "How long should the machine be kept around after it ran a workload when there are no stand-by agents. The maximum is one week.",
      ).nullish(),
    }).describe(
      "Defines how the machine will be handled once it executed a job.",
    ).nullish(),
    "fabricProfile": z.looseObject({
      "kind": z.literal("Vmss").describe("Virtual Machine Scale Sets")
        .nullish(),
      "sku": DevOpsAzureSkuInput.describe(
        "The Azure SKU of the machines in the pool.",
      ).nullish(),
      "images": z.array(PoolImageInput).describe(
        "The VM images of the machines in the pool.",
      ).nullish(),
      "osProfile": OsProfileInput.describe(
        "The OS profile of the machines in the pool.",
      ).nullish(),
      "storageProfile": StorageProfileInput.describe(
        "The storage profile of the machines in the pool.",
      ).nullish(),
      "networkProfile": NetworkProfileInput.describe(
        "The network profile of the machines in the pool.",
      ).nullish(),
    }).describe("Defines the type of fabric the agent will run on.").nullish(),
    "devCenterProjectResourceId": z.string().describe(
      "The resource id of the DevCenter Project the pool belongs to.",
    ).nullish(),
    "runtimeConfiguration": RuntimeConfigurationInput.describe(
      "The runtime configuration of the pool.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DevOpsInfrastructure/pools. Registered at `@swamp/azure/devopsinfrastructure/pool`. */
export const model = {
  type: "@swamp/azure/devopsinfrastructure/pool",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: listByPool",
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
        "Microsoft.DevOpsInfrastructure/pools as last read from Azure",
      schema: Pool,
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
      description: "A pool found by list, named from its ARM ID",
      schema: Pool,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the pool, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List pool resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "deleteResources": {
      description: "A synchronous resource action.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "List of resource IDs to delete.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteResources"],
          "deleteResources",
          args,
          true,
        ),
    },
    "listByPool": {
      description: "List ResourceDetailsObject resources by Pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByPool"],
          "listByPool",
          args,
          false,
        ),
    },
  },
};
