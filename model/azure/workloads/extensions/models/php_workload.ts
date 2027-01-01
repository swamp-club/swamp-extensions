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

// Auto-generated extension model for @swamp/azure/workloads/php-workload
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Workloads/phpWorkloads.
 *
 * Gets the PHP workload resource.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/phpWorkloads/{phpWorkloadName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/phpWorkloads/{phpWorkloadName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-12-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/phpWorkloads/{phpWorkloadName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/phpWorkloads/{phpWorkloadName}",
    "lro": true,
    "query": [
      {
        "arg": "delete-infra",
        "wire": "delete-infra",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-12-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/phpWorkloads",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-12-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Workloads/phpWorkloads",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Workloads",
    "resourceType": "phpWorkloads",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/phpWorkloads/{phpWorkloadName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "phpWorkloadName": "name",
    },
    "knownApiVersions": [
      "2021-12-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ManagedRGConfigurationInput = z.object({
  "name": z.string().describe("Managed resource group name").nullish(),
});

const UserProfileInput = z.object({
  "userName": z.string().describe("User name"),
  "sshPublicKey": z.string().describe("SSH public key data"),
});

const OsImageProfileInput = z.object({
  "publisher": z.string().describe(
    "OS image publisher Known values: Canonical.",
  ).nullish(),
  "offer": z.string().describe("OS image offer Known values: UbuntuServer.")
    .nullish(),
  "sku": z.string().describe("OS image sku Known values: 18.04-LTS, 16.04-LTS.")
    .nullish(),
  "version": z.string().describe("OS image version Known values: latest.")
    .nullish(),
});

const DiskInfoInput = z.object({
  "storageType": z.enum(["Premium_LRS", "Standard_LRS", "StandardSSD_LRS"])
    .describe("Storage type Set at create; cannot change."),
  "sizeInGB": z.number().int().describe("Disk size in GB").nullish(),
});

const VmssNodesProfileInput = z.object({
  "name": z.string().describe("VM or VMSS name").nullish(),
  "nodeSku": z.string().describe("VM SKU for node(s)"),
  "osImage": OsImageProfileInput.describe(
    "OS image used for creating the nodes Set at create; cannot change.",
  ),
  "osDisk": DiskInfoInput.describe("OS disk details"),
  "dataDisks": z.array(DiskInfoInput).describe(
    "Data disks details. This property is not in use right now",
  ).nullish(),
  "autoScaleMinCount": z.number().int().describe(
    "Minimum number of nodes for autoscale",
  ).nullish(),
  "autoScaleMaxCount": z.number().int().describe(
    "Maximum number of nodes for autoscale",
  ).nullish(),
});

const NodeProfileInput = z.object({
  "name": z.string().describe("VM or VMSS name").nullish(),
  "nodeSku": z.string().describe("VM SKU for node(s)"),
  "osImage": OsImageProfileInput.describe(
    "OS image used for creating the nodes Set at create; cannot change.",
  ),
  "osDisk": DiskInfoInput.describe("OS disk details"),
  "dataDisks": z.array(DiskInfoInput).describe(
    "Data disks details. This property is not in use right now",
  ).nullish(),
});

const NetworkProfileInput = z.object({
  "loadBalancerType": z.string().describe(
    "Load balancer type Known values: ApplicationGateway, LoadBalancer. Set at create; cannot change.",
  ),
  "loadBalancerSku": z.string().describe("Load balancer SKU").nullish(),
  "loadBalancerTier": z.string().describe("Load balancer tier").nullish(),
  "capacity": z.number().int().describe(
    "Capacity, applicable only for Application Gateway",
  ).nullish(),
  "azureFrontDoorEnabled": z.string().describe(
    "Whether to enable Azure front door Known values: Enabled, Disabled. Set at create; cannot change.",
  ).nullish(),
});

const DatabaseProfileInput = z.object({
  "type": z.string().describe(
    "Database type Known values: MySql. Set at create; cannot change.",
  ),
  "serverName": z.string().describe(
    "Database server name Set at create; cannot change.",
  ).nullish(),
  "version": z.string().describe("Database version").nullish(),
  "sku": z.string().describe(
    "The name of the server SKU, e.g. Standard_D32s_v4",
  ),
  "tier": z.enum(["Burstable", "GeneralPurpose", "MemoryOptimized"]).describe(
    "Tier of the server SKU",
  ),
  "haEnabled": z.string().describe(
    "Whether to enable HA for the server Known values: Enabled, Disabled.",
  ).nullish(),
  "storageSku": z.string().describe("SKU name for database storage").nullish(),
  "storageInGB": z.number().int().describe("Database storage size in GB")
    .nullish(),
  "storageIops": z.number().int().describe("Storage IOPS for the server")
    .nullish(),
  "backupRetentionDays": z.number().int().describe(
    "Backup retention days for the server",
  ).nullish(),
  "sslEnforcementEnabled": z.string().describe(
    "Whether to enable SSL enforcement on the database Known values: Enabled, Disabled.",
  ).nullish(),
});

const SiteProfileInput = z.object({
  "domainName": z.string().describe(
    "Domain name for the application site URL Set at create; cannot change.",
  ).nullish(),
});

const FileshareProfileInput = z.object({
  "shareType": z.string().describe(
    "Share type Known values: NfsOnController, AzureFiles. Set at create; cannot change.",
  ),
  "storageType": z.string().describe(
    "File share backing storage type Known values: Standard_LRS, Standard_GRS, Standard_ZRS, Premium_LRS. Set at create; cannot change.",
  ),
  "shareSizeInGB": z.number().int().describe("File share size in GB").nullish(),
});

const PhpProfileInput = z.object({
  "version": z.string().describe("PHP version Known values: 7.2, 7.3, 7.4."),
});

const SearchProfileInput = z.object({
  "name": z.string().describe("VM or VMSS name").nullish(),
  "nodeSku": z.string().describe("VM SKU for node(s)"),
  "osImage": OsImageProfileInput.describe(
    "OS image used for creating the nodes Set at create; cannot change.",
  ),
  "osDisk": DiskInfoInput.describe("OS disk details"),
  "dataDisks": z.array(DiskInfoInput).describe(
    "Data disks details. This property is not in use right now",
  ).nullish(),
  "searchType": z.string().describe("Search type Known values: Elastic."),
});

const CacheProfileInput = z.object({
  "name": z.string().describe("Cache name Set at create; cannot change.")
    .nullish(),
  "skuName": z.string().describe(
    "Cache SKU name Set at create; cannot change.",
  ),
  "family": z.string().describe(
    "Cache family Known values: C, P. Set at create; cannot change.",
  ),
  "capacity": z.number().int().describe(
    "Cache capacity Set at create; cannot change.",
  ),
});

const BackupProfileInput = z.object({
  "backupEnabled": z.string().describe(
    "Whether to enable Azure backup for the workload Known values: Enabled, Disabled.",
  ),
});

const PhpWorkloadResourcePropertiesInput = z.object({
  "appLocation": z.string().describe(
    "The infra resources for PHP workload will be created in this location",
  ),
  "managedResourceGroupConfiguration": ManagedRGConfigurationInput.describe(
    "Managed resource group configuration of the workload",
  ).nullish(),
  "adminUserProfile": UserProfileInput.describe(
    "Admin user profile used for VM and VMSS",
  ),
  "webNodesProfile": VmssNodesProfileInput.describe("VMSS web nodes profile"),
  "controllerProfile": NodeProfileInput.describe("Controller VM profile"),
  "networkProfile": NetworkProfileInput.describe("Network profile").nullish(),
  "databaseProfile": DatabaseProfileInput.describe("Database profile"),
  "siteProfile": SiteProfileInput.describe("Site profile").nullish(),
  "fileshareProfile": FileshareProfileInput.describe("File share profile")
    .nullish(),
  "phpProfile": PhpProfileInput.describe("PHP profile").nullish(),
  "searchProfile": SearchProfileInput.describe("Search profile").nullish(),
  "cacheProfile": CacheProfileInput.describe("Cache profile").nullish(),
  "backupProfile": BackupProfileInput.describe("Backup profile").nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ),
  "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code. ",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedRGConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const UserProfileCreate: z.ZodType = z.object({
  "userName": z.string().nullish(),
  "sshPublicKey": z.string().nullish(),
});

const OsImageProfileCreate: z.ZodType = z.object({
  "publisher": z.string().nullish(),
  "offer": z.string().nullish(),
  "sku": z.string().nullish(),
  "version": z.string().nullish(),
});

const DiskInfoCreate: z.ZodType = z.object({
  "storageType": z.string().nullish(),
  "sizeInGB": z.number().int().nullish(),
});

const VmssNodesProfileCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "nodeSku": z.string().nullish(),
  "osImage": OsImageProfileCreate.nullish(),
  "osDisk": DiskInfoCreate.nullish(),
  "dataDisks": z.array(DiskInfoCreate).nullish(),
  "autoScaleMinCount": z.number().int().nullish(),
  "autoScaleMaxCount": z.number().int().nullish(),
});

const NodeProfileCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "nodeSku": z.string().nullish(),
  "osImage": OsImageProfileCreate.nullish(),
  "osDisk": DiskInfoCreate.nullish(),
  "dataDisks": z.array(DiskInfoCreate).nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "loadBalancerType": z.string().nullish(),
  "loadBalancerSku": z.string().nullish(),
  "loadBalancerTier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
  "azureFrontDoorEnabled": z.string().nullish(),
});

const DatabaseProfileCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "serverName": z.string().nullish(),
  "version": z.string().nullish(),
  "sku": z.string().nullish(),
  "tier": z.string().nullish(),
  "haEnabled": z.string().nullish(),
  "storageSku": z.string().nullish(),
  "storageInGB": z.number().int().nullish(),
  "storageIops": z.number().int().nullish(),
  "backupRetentionDays": z.number().int().nullish(),
  "sslEnforcementEnabled": z.string().nullish(),
});

const SiteProfileCreate: z.ZodType = z.object({
  "domainName": z.string().nullish(),
});

const FileshareProfileCreate: z.ZodType = z.object({
  "shareType": z.string().nullish(),
  "storageType": z.string().nullish(),
  "shareSizeInGB": z.number().int().nullish(),
});

const PhpProfileCreate: z.ZodType = z.object({
  "version": z.string().nullish(),
});

const SearchProfileCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "nodeSku": z.string().nullish(),
  "osImage": OsImageProfileCreate.nullish(),
  "osDisk": DiskInfoCreate.nullish(),
  "dataDisks": z.array(DiskInfoCreate).nullish(),
  "searchType": z.string().nullish(),
});

const CacheProfileCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "skuName": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const BackupProfileCreate: z.ZodType = z.object({
  "backupEnabled": z.string().nullish(),
});

const PhpWorkloadResourcePropertiesCreate: z.ZodType = z.object({
  "appLocation": z.string().nullish(),
  "managedResourceGroupConfiguration": ManagedRGConfigurationCreate.nullish(),
  "adminUserProfile": UserProfileCreate.nullish(),
  "webNodesProfile": VmssNodesProfileCreate.nullish(),
  "controllerProfile": NodeProfileCreate.nullish(),
  "networkProfile": NetworkProfileCreate.nullish(),
  "databaseProfile": DatabaseProfileCreate.nullish(),
  "siteProfile": SiteProfileCreate.nullish(),
  "fileshareProfile": FileshareProfileCreate.nullish(),
  "phpProfile": PhpProfileCreate.nullish(),
  "searchProfile": SearchProfileCreate.nullish(),
  "cacheProfile": CacheProfileCreate.nullish(),
  "backupProfile": BackupProfileCreate.nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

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

const ManagedRGConfiguration = z.looseObject({
  "name": z.string().describe("Managed resource group name").nullish(),
});

const UserProfile = z.looseObject({
  "userName": z.string().describe("User name").nullish(),
  "sshPublicKey": z.string().describe("SSH public key data").nullish(),
});

const OsImageProfile = z.looseObject({
  "publisher": z.string().describe("OS image publisher").nullish(),
  "offer": z.string().describe("OS image offer").nullish(),
  "sku": z.string().describe("OS image sku").nullish(),
  "version": z.string().describe("OS image version").nullish(),
});

const DiskInfo = z.looseObject({
  "storageType": z.string().describe("Storage type").nullish(),
  "sizeInGB": z.number().int().describe("Disk size in GB").nullish(),
});

const VmssNodesProfile = z.looseObject({
  "name": z.string().describe("VM or VMSS name").nullish(),
  "nodeSku": z.string().describe("VM SKU for node(s)").nullish(),
  "osImage": OsImageProfile.describe("OS image used for creating the nodes")
    .nullish(),
  "osDisk": DiskInfo.describe("OS disk details").nullish(),
  "dataDisks": z.array(DiskInfo).describe(
    "Data disks details. This property is not in use right now",
  ).nullish(),
  "nodeResourceIds": z.array(z.string()).describe("VM/VMSS resource ARM Ids")
    .nullish(),
  "autoScaleMinCount": z.number().int().describe(
    "Minimum number of nodes for autoscale",
  ).nullish(),
  "autoScaleMaxCount": z.number().int().describe(
    "Maximum number of nodes for autoscale",
  ).nullish(),
});

const NodeProfile = z.looseObject({
  "name": z.string().describe("VM or VMSS name").nullish(),
  "nodeSku": z.string().describe("VM SKU for node(s)").nullish(),
  "osImage": OsImageProfile.describe("OS image used for creating the nodes")
    .nullish(),
  "osDisk": DiskInfo.describe("OS disk details").nullish(),
  "dataDisks": z.array(DiskInfo).describe(
    "Data disks details. This property is not in use right now",
  ).nullish(),
  "nodeResourceIds": z.array(z.string()).describe("VM/VMSS resource ARM Ids")
    .nullish(),
});

const NetworkProfile = z.looseObject({
  "loadBalancerType": z.string().describe("Load balancer type").nullish(),
  "loadBalancerSku": z.string().describe("Load balancer SKU").nullish(),
  "loadBalancerTier": z.string().describe("Load balancer tier").nullish(),
  "capacity": z.number().int().describe(
    "Capacity, applicable only for Application Gateway",
  ).nullish(),
  "azureFrontDoorEnabled": z.string().describe(
    "Whether to enable Azure front door",
  ).nullish(),
  "vNetResourceId": z.string().describe("Virtual network resource Id")
    .nullish(),
  "loadBalancerResourceId": z.string().describe(
    "Azure Loadbalancer or ApplicationGateway resource Id",
  ).nullish(),
  "azureFrontDoorResourceId": z.string().describe(
    "Azure front door resource id",
  ).nullish(),
  "frontEndPublicIpResourceId": z.string().describe(
    "Loadbalancer front-end IP address resource Id",
  ).nullish(),
  "outboundPublicIpResourceIds": z.array(z.string()).describe(
    "List of outbound public IP resource IDs",
  ).nullish(),
});

const DatabaseProfile = z.looseObject({
  "type": z.string().describe("Database type").nullish(),
  "serverName": z.string().describe("Database server name").nullish(),
  "version": z.string().describe("Database version").nullish(),
  "sku": z.string().describe(
    "The name of the server SKU, e.g. Standard_D32s_v4",
  ).nullish(),
  "tier": z.string().describe("Tier of the server SKU").nullish(),
  "haEnabled": z.string().describe("Whether to enable HA for the server")
    .nullish(),
  "storageSku": z.string().describe("SKU name for database storage").nullish(),
  "storageInGB": z.number().int().describe("Database storage size in GB")
    .nullish(),
  "storageIops": z.number().int().describe("Storage IOPS for the server")
    .nullish(),
  "backupRetentionDays": z.number().int().describe(
    "Backup retention days for the server",
  ).nullish(),
  "sslEnforcementEnabled": z.string().describe(
    "Whether to enable SSL enforcement on the database",
  ).nullish(),
  "serverResourceId": z.string().describe("Azure Database Server resource Id")
    .nullish(),
});

const SiteProfile = z.looseObject({
  "domainName": z.string().describe("Domain name for the application site URL")
    .nullish(),
});

const FileshareProfile = z.looseObject({
  "shareType": z.string().describe("Share type").nullish(),
  "storageType": z.string().describe("File share backing storage type")
    .nullish(),
  "shareSizeInGB": z.number().int().describe("File share size in GB").nullish(),
  "storageResourceId": z.string().describe("File share storage resource id")
    .nullish(),
  "shareName": z.string().describe("File share name").nullish(),
});

const PhpProfile = z.looseObject({
  "version": z.string().describe("PHP version").nullish(),
});

const SearchProfile = z.looseObject({
  "name": z.string().describe("VM or VMSS name").nullish(),
  "nodeSku": z.string().describe("VM SKU for node(s)").nullish(),
  "osImage": OsImageProfile.describe("OS image used for creating the nodes")
    .nullish(),
  "osDisk": DiskInfo.describe("OS disk details").nullish(),
  "dataDisks": z.array(DiskInfo).describe(
    "Data disks details. This property is not in use right now",
  ).nullish(),
  "nodeResourceIds": z.array(z.string()).describe("VM/VMSS resource ARM Ids")
    .nullish(),
  "searchType": z.string().describe("Search type").nullish(),
});

const CacheProfile = z.looseObject({
  "name": z.string().describe("Cache name").nullish(),
  "skuName": z.string().describe("Cache SKU name").nullish(),
  "family": z.string().describe("Cache family").nullish(),
  "capacity": z.number().int().describe("Cache capacity").nullish(),
  "cacheResourceId": z.string().describe("Cache resource Id").nullish(),
});

const BackupProfile = z.looseObject({
  "backupEnabled": z.string().describe(
    "Whether to enable Azure backup for the workload",
  ).nullish(),
  "vaultResourceId": z.string().describe("Backup vault resource Id").nullish(),
});

const PhpWorkloadResourceProperties = z.looseObject({
  "appLocation": z.string().describe(
    "The infra resources for PHP workload will be created in this location",
  ).nullish(),
  "managedResourceGroupConfiguration": ManagedRGConfiguration.describe(
    "Managed resource group configuration of the workload",
  ).nullish(),
  "adminUserProfile": UserProfile.describe(
    "Admin user profile used for VM and VMSS",
  ).nullish(),
  "webNodesProfile": VmssNodesProfile.describe("VMSS web nodes profile")
    .nullish(),
  "controllerProfile": NodeProfile.describe("Controller VM profile").nullish(),
  "networkProfile": NetworkProfile.describe("Network profile").nullish(),
  "databaseProfile": DatabaseProfile.describe("Database profile").nullish(),
  "siteProfile": SiteProfile.describe("Site profile").nullish(),
  "fileshareProfile": FileshareProfile.describe("File share profile").nullish(),
  "phpProfile": PhpProfile.describe("PHP profile").nullish(),
  "searchProfile": SearchProfile.describe("Search profile").nullish(),
  "cacheProfile": CacheProfile.describe("Cache profile").nullish(),
  "backupProfile": BackupProfile.describe("Backup profile").nullish(),
  "provisioningState": z.string().describe(
    "Php workload resource provisioning state",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code. ",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const PhpWorkloadResource = z.looseObject({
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
  "properties": PhpWorkloadResourceProperties.describe("Resource properties")
    .nullish(),
  "kind": z.string().describe(
    "Indicates which kind of php workload this resource represent e.g WordPress",
  ).nullish(),
  "sku": Sku.describe("Php workloads SKU").nullish(),
  "identity": z.looseObject({
    "type": z.string().describe("Type of manage identity").nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentity.nullable(),
    ).describe("User assigned identities dictionary").nullish(),
  }).describe("Identity for the resource. Currently not supported").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": PhpWorkloadResourcePropertiesCreate.nullish(),
  "kind": z.string().nullish(),
  "sku": SkuCreate.nullish(),
  "identity": z.object({
    "type": z.string().nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityCreate.nullable(),
    ).nullish(),
  }).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": z.object({
    "type": z.string().nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityUpdate.nullable(),
    ).nullish(),
  }).nullish(),
});

const REQUIRED: string[] = ["location", "kind"];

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
    "Name of the php-workload (path parameter phpWorkloadName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": PhpWorkloadResourcePropertiesInput.describe(
    "Resource properties",
  ).nullish(),
  "kind": z.string().describe(
    "Indicates which kind of php workload this resource represent e.g WordPress Known values: WordPress. Set at create; cannot change.",
  ).nullish(),
  "sku": SkuInput.describe("Php workloads SKU").nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "Type of manage identity Known values: None, UserAssigned.",
    ).nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityInput.nullable(),
    ).describe("User assigned identities dictionary").nullish(),
  }).describe("Identity for the resource. Currently not supported").nullish(),
});

/** Swamp extension model for Microsoft.Workloads/phpWorkloads. Registered at `@swamp/azure/workloads/php-workload`. */
export const model = {
  type: "@swamp/azure/workloads/php-workload",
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
      description: "Microsoft.Workloads/phpWorkloads as last read from Azure",
      schema: PhpWorkloadResource,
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
      description: "A php-workload found by list, named from its ARM ID",
      schema: PhpWorkloadResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the php-workload, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the PHP workload resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the php-workload is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update PHP workload resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete PHP workload resource.",
      arguments: z.object({
        "delete-infra": z.string().describe(
          "Whether to delete infra along with workload resource.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List php-workload resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
