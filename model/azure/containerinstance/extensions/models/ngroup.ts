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

// Auto-generated extension model for @swamp/azure/containerinstance/ngroup
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerInstance/ngroups.
 *
 * Describes the NGroups resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/ngroups/{ngroupsName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/ngroups/{ngroupsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/ngroups/{ngroupsName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/ngroups/{ngroupsName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-09-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/ngroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ContainerInstance/ngroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-09-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/ngroups/{ngroupsName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-09-01-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/ngroups/{ngroupsName}/stop",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-09-01-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/ngroups/{ngroupsName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-09-01-preview",
    ],
  },
  "nGroupsSkusGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/ngroups/{ngroupsName}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerInstance",
    "resourceType": "ngroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/ngroups/{ngroupsName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "ngroupsName": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties",
        "2025-09-01",
        null,
      ],
      [
        "properties.elasticProfile",
        "2025-09-01",
        null,
      ],
      [
        "properties.elasticProfile.desiredCount",
        "2025-09-01",
        null,
      ],
      [
        "properties.elasticProfile.maintainDesiredCount",
        "2025-09-01",
        null,
      ],
      [
        "properties.elasticProfile.containerGroupNamingPolicy",
        "2025-09-01",
        null,
      ],
      [
        "properties.elasticProfile.containerGroupNamingPolicy.guidNamingPolicy",
        "2025-09-01",
        null,
      ],
      [
        "properties.elasticProfile.containerGroupNamingPolicy.guidNamingPolicy.prefix",
        "2025-09-01",
        null,
      ],
      [
        "properties.placementProfile",
        "2025-09-01",
        null,
      ],
      [
        "properties.placementProfile.faultDomainCount",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].resource",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].resource.id",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].revision",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].networkProfile",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].networkProfile.loadBalancer",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].networkProfile.loadBalancer.backendAddressPools",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].networkProfile.loadBalancer.backendAddressPools[].resource",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].networkProfile.applicationGateway",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].networkProfile.applicationGateway.resource",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].networkProfile.applicationGateway.backendAddressPools",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].networkProfile.applicationGateway.backendAddressPools[].resource",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].storageProfile",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].storageProfile.fileShares",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].storageProfile.fileShares[].name",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].storageProfile.fileShares[].resourceGroupName",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].storageProfile.fileShares[].storageAccountName",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].storageProfile.fileShares[].properties",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].storageProfile.fileShares[].properties.shareAccessType",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].storageProfile.fileShares[].properties.shareAccessTier",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.subnetIds",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.subnetIds[].id",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.subnetIds[].name",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.volumes",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.volumes[].name",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.volumes[].azureFile",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.volumes[].azureFile.shareName",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.volumes[].azureFile.readOnly",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.volumes[].azureFile.storageAccountName",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.volumes[].azureFile.storageAccountKey",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.volumes[].azureFile.storageAccountKeyReference",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.volumes[].azureFile.userManagedIdentityClientId",
        "2026-07-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.containers",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.containers[].name",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.containers[].properties",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.containers[].properties.volumeMounts",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.containers[].properties.volumeMounts[].name",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.containers[].properties.volumeMounts[].mountPath",
        "2025-09-01",
        null,
      ],
      [
        "properties.containerGroupProfiles[].containerGroupProperties.containers[].properties.volumeMounts[].readOnly",
        "2025-09-01",
        null,
      ],
      [
        "properties.updateProfile",
        "2025-09-01",
        null,
      ],
      [
        "properties.updateProfile.updateMode",
        "2025-09-01",
        null,
      ],
      [
        "properties.updateProfile.rollingUpdateProfile",
        "2025-09-01",
        null,
      ],
      [
        "properties.updateProfile.rollingUpdateProfile.maxBatchPercent",
        "2025-09-01",
        null,
      ],
      [
        "properties.updateProfile.rollingUpdateProfile.maxUnhealthyPercent",
        "2025-09-01",
        null,
      ],
      [
        "properties.updateProfile.rollingUpdateProfile.pauseTimeBetweenBatches",
        "2025-09-01",
        null,
      ],
      [
        "properties.updateProfile.rollingUpdateProfile.inPlaceUpdate",
        "2025-09-01",
        null,
      ],
      [
        "tags",
        "2025-09-01",
        null,
      ],
      [
        "location",
        "2025-09-01",
        null,
      ],
      [
        "zones",
        "2025-09-01",
        null,
      ],
      [
        "identity",
        "2025-09-01",
        null,
      ],
      [
        "identity.type",
        "2025-09-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ElasticProfileContainerGroupNamingPolicyGuidNamingPolicyInput = z.object({
  "prefix": z.string().describe(
    "The prefix can be used when there are tooling limitations (e.g. on the Azure portal where CGs from multiple NGroups exist in the same RG). The prefix with the suffixed resource name must still follow Azure resource naming guidelines.",
  ).nullish(),
});

const ElasticProfileContainerGroupNamingPolicyInput = z.object({
  "guidNamingPolicy":
    ElasticProfileContainerGroupNamingPolicyGuidNamingPolicyInput.nullish(),
});

const ElasticProfileInput = z.object({
  "desiredCount": z.number().int().nullish(),
  "maintainDesiredCount": z.boolean().describe(
    "Flag that indicates whether desiredCount should be maintained when customer deletes SPECIFIC container groups (CGs) from the NGroups. In this case, new CGs will be created by NGroup to compensate for the specific deleted ones.",
  ).nullish(),
  "containerGroupNamingPolicy": ElasticProfileContainerGroupNamingPolicyInput
    .describe(
      "Container Groups are named on a generic guid based naming scheme/policy. Customer can modify naming policy to add prefix to CG names during scale out operation.",
    ).nullish(),
});

const PlacementProfileInput = z.object({
  "faultDomainCount": z.number().int().describe(
    "The number of fault domains to be used to spread CGs in the NGroups resource. This can only be specified during NGroup creation and is immutable after that.",
  ).nullish(),
});

const ApiEntityReferenceInput = z.object({
  "id": z.string().describe(
    "The ARM resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...",
  ).nullish(),
});

const LoadBalancerBackendAddressPoolInput = z.object({
  "resource": z.string().describe(
    "The Load Balancer backend address pool ARM resource Id.",
  ).nullish(),
});

const LoadBalancerInput = z.object({
  "backendAddressPools": z.array(LoadBalancerBackendAddressPoolInput).describe(
    "List of Load Balancer Backend Address Pools.",
  ).nullish(),
});

const ApplicationGatewayBackendAddressPoolInput = z.object({
  "resource": z.string().describe(
    "The application gateway backend address pool ARM resource Id.",
  ).nullish(),
});

const ApplicationGatewayInput = z.object({
  "resource": z.string().describe("The Application Gateway ARM resource Id.")
    .nullish(),
  "backendAddressPools": z.array(ApplicationGatewayBackendAddressPoolInput)
    .describe("List of Application Gateway Backend Address Pools.").nullish(),
});

const NetworkProfileInput = z.object({
  "loadBalancer": LoadBalancerInput.describe(
    "LoadBalancer the CG profile will use to interact with CGs in a backend pool",
  ).nullish(),
  "applicationGateway": ApplicationGatewayInput.describe(
    "Application Gateway the CG profile will use to interact with CGs in a backend pool",
  ).nullish(),
});

const FileSharePropertiesInput = z.object({
  "shareAccessType": z.enum(["Shared", "Exclusive"]).describe(
    "Specifies how Container Groups can access the Azure file share i.e. all CG will share same Azure file share or going to have exclusive file share.",
  ).nullish(),
  "shareAccessTier": z.enum(["Cool", "Hot", "Premium", "TransactionOptimized"])
    .describe(
      "Access tier for specific share. GpV2 account can choose between TransactionOptimized (default), Hot, and Cool. FileStorage account can choose Premium. Learn more at: https://learn.microsoft.com/en-us/rest/api/storagerp/file-shares/create?tabs=HTTP#shareaccesstier",
    ).nullish(),
});

const FileShareInput = z.object({
  "name": z.string().nullish(),
  "resourceGroupName": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "properties": FileSharePropertiesInput.nullish(),
});

const StorageProfileInput = z.object({
  "fileShares": z.array(FileShareInput).nullish(),
});

const ContainerGroupSubnetIdInput = z.object({
  "id": z.string().describe("Resource ID of virtual network and subnet."),
  "name": z.string().describe("Friendly name for the subnet.").nullish(),
});

const AzureFileVolumeInput = z.object({
  "shareName": z.string().describe(
    "The name of the Azure File share to be mounted as a volume.",
  ),
  "readOnly": z.boolean().describe(
    "The flag indicating whether the Azure File shared mounted as a volume is read-only.",
  ).nullish(),
  "storageAccountName": z.string().describe(
    "The name of the storage account that contains the Azure File share.",
  ),
  "storageAccountKey": z.string().meta({ sensitive: true }).describe(
    "The storage account access key used to access the Azure File share.",
  ).nullish(),
  "storageAccountKeyReference": z.string().describe(
    "The reference to the storage account access key used to access the Azure File share.",
  ).nullish(),
  "userManagedIdentityClientId": z.string().describe(
    "The client id of the user-assigned managed identity that has access to the Azure File share.",
  ).nullish(),
});

const NGroupCGPropertyVolumeInput = z.object({
  "name": z.string().describe("The name of the volume."),
  "azureFile": AzureFileVolumeInput.describe("The Azure File volume.")
    .nullish(),
});

const VolumeMountInput = z.object({
  "name": z.string().describe("The name of the volume mount."),
  "mountPath": z.string().describe(
    "The path within the container where the volume should be mounted. Must not contain colon (:).",
  ),
  "readOnly": z.boolean().describe(
    "The flag indicating whether the volume mount is read-only.",
  ).nullish(),
});

const NGroupCGPropertyContainerPropertiesInput = z.object({
  "volumeMounts": z.array(VolumeMountInput).nullish(),
});

const NGroupCGPropertyContainerInput = z.object({
  "name": z.string().describe("container name").nullish(),
  "properties": NGroupCGPropertyContainerPropertiesInput.describe(
    "container properties",
  ).nullish(),
});

const NGroupContainerGroupPropertiesInput = z.object({
  "subnetIds": z.array(ContainerGroupSubnetIdInput).describe(
    "Contains information about Virtual Network Subnet ARM Resource",
  ).nullish(),
  "volumes": z.array(NGroupCGPropertyVolumeInput).describe(
    "Contains information about the volumes that can be mounted by Containers in the Container Groups.",
  ).nullish(),
  "containers": z.array(NGroupCGPropertyContainerInput).describe(
    "Contains information about Container which can be set while creating or updating the NGroups.",
  ).nullish(),
});

const ContainerGroupProfileStubInput = z.object({
  "resource": ApiEntityReferenceInput.describe(
    "A reference to the container group profile ARM resource hosted in ACI RP.",
  ).nullish(),
  "revision": z.number().int().describe(
    "The revision of the CG profile is an optional property. If customer does not to provide a revision then NGroups will pickup the latest revision of CGProfile.",
  ).nullish(),
  "networkProfile": NetworkProfileInput.describe(
    "A network profile for network settings of a ContainerGroupProfile.",
  ).nullish(),
  "storageProfile": StorageProfileInput.describe(
    "Storage profile for storage related settings of a container group profile.",
  ).nullish(),
  "containerGroupProperties": NGroupContainerGroupPropertiesInput.describe(
    "Container Group properties which can be set while creating or updating the NGroups.",
  ).nullish(),
});

const UpdateProfileRollingUpdateProfileInput = z.object({
  "maxBatchPercent": z.number().int().describe(
    "Maximum percentage of total Container Groups which can be updated simultaneously by rolling update in one batch.",
  ).nullish(),
  "maxUnhealthyPercent": z.number().int().describe(
    "Maximum percentage of the updated Container Groups which can be in unhealthy state after each batch is updated.",
  ).nullish(),
  "pauseTimeBetweenBatches": z.string().describe(
    "The wait time between batches after completing the one batch of the rolling update and starting the next batch. The time duration should be specified in ISO 8601 format for duration.",
  ).nullish(),
  "inPlaceUpdate": z.boolean().describe(
    "Default is false. If set to true, the CGs will be updated in-place instead of creating new CG and deleting old ones.",
  ).nullish(),
});

const UpdateProfileInput = z.object({
  "updateMode": z.string().describe("Known values: Manual, Rolling.").nullish(),
  "rollingUpdateProfile": UpdateProfileRollingUpdateProfileInput.describe(
    "This profile allows the customers to customize the rolling update.",
  ).nullish(),
});

const NGroupPropertiesInput = z.object({
  "elasticProfile": ElasticProfileInput.describe("The elastic profile.")
    .nullish(),
  "placementProfile": PlacementProfileInput.describe(
    "Provides options w.r.t allocation and management w.r.t certain placement policies. These utilize capabilities provided by the underlying Azure infrastructure. They are typically used for high availability scenarios. E.g., distributing CGs across fault domains.",
  ).nullish(),
  "containerGroupProfiles": z.array(ContainerGroupProfileStubInput).describe(
    "The Container Group Profiles that could be used in the NGroups resource.",
  ).nullish(),
  "updateProfile": UpdateProfileInput.describe(
    "Used by the customer to specify the way to update the Container Groups in NGroup.",
  ).nullish(),
});

const UserAssignedIdentitiesInput = z.object({});

const NGroupIdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe(
    "The type of identity used for the NGroup. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the NGroup.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesInput.nullable(),
  ).describe("The list of user identities associated with the NGroup.")
    .nullish(),
});

const ElasticProfileContainerGroupNamingPolicyGuidNamingPolicyCreate:
  z.ZodType = z.object({
    "prefix": z.string().nullish(),
  });

const ElasticProfileContainerGroupNamingPolicyCreate: z.ZodType = z.object({
  "guidNamingPolicy":
    ElasticProfileContainerGroupNamingPolicyGuidNamingPolicyCreate.nullish(),
});

const ElasticProfileCreate: z.ZodType = z.object({
  "desiredCount": z.number().int().nullish(),
  "maintainDesiredCount": z.boolean().nullish(),
  "containerGroupNamingPolicy": ElasticProfileContainerGroupNamingPolicyCreate
    .nullish(),
});

const PlacementProfileCreate: z.ZodType = z.object({
  "faultDomainCount": z.number().int().nullish(),
});

const ApiEntityReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const LoadBalancerBackendAddressPoolCreate: z.ZodType = z.object({
  "resource": z.string().nullish(),
});

const LoadBalancerCreate: z.ZodType = z.object({
  "backendAddressPools": z.array(LoadBalancerBackendAddressPoolCreate)
    .nullish(),
});

const ApplicationGatewayBackendAddressPoolCreate: z.ZodType = z.object({
  "resource": z.string().nullish(),
});

const ApplicationGatewayCreate: z.ZodType = z.object({
  "resource": z.string().nullish(),
  "backendAddressPools": z.array(ApplicationGatewayBackendAddressPoolCreate)
    .nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "loadBalancer": LoadBalancerCreate.nullish(),
  "applicationGateway": ApplicationGatewayCreate.nullish(),
});

const FileSharePropertiesCreate: z.ZodType = z.object({
  "shareAccessType": z.string().nullish(),
  "shareAccessTier": z.string().nullish(),
});

const FileShareCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "resourceGroupName": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "properties": FileSharePropertiesCreate.nullish(),
});

const StorageProfileCreate: z.ZodType = z.object({
  "fileShares": z.array(FileShareCreate).nullish(),
});

const ContainerGroupSubnetIdCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
});

const AzureFileVolumeCreate: z.ZodType = z.object({
  "shareName": z.string().nullish(),
  "readOnly": z.boolean().nullish(),
  "storageAccountName": z.string().nullish(),
  "storageAccountKey": z.string().nullish(),
  "storageAccountKeyReference": z.string().nullish(),
  "userManagedIdentityClientId": z.string().nullish(),
});

const NGroupCGPropertyVolumeCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "azureFile": AzureFileVolumeCreate.nullish(),
});

const VolumeMountCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "mountPath": z.string().nullish(),
  "readOnly": z.boolean().nullish(),
});

const NGroupCGPropertyContainerPropertiesCreate: z.ZodType = z.object({
  "volumeMounts": z.array(VolumeMountCreate).nullish(),
});

const NGroupCGPropertyContainerCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": NGroupCGPropertyContainerPropertiesCreate.nullish(),
});

const NGroupContainerGroupPropertiesCreate: z.ZodType = z.object({
  "subnetIds": z.array(ContainerGroupSubnetIdCreate).nullish(),
  "volumes": z.array(NGroupCGPropertyVolumeCreate).nullish(),
  "containers": z.array(NGroupCGPropertyContainerCreate).nullish(),
});

const ContainerGroupProfileStubCreate: z.ZodType = z.object({
  "resource": ApiEntityReferenceCreate.nullish(),
  "revision": z.number().int().nullish(),
  "networkProfile": NetworkProfileCreate.nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "containerGroupProperties": NGroupContainerGroupPropertiesCreate.nullish(),
});

const UpdateProfileRollingUpdateProfileCreate: z.ZodType = z.object({
  "maxBatchPercent": z.number().int().nullish(),
  "maxUnhealthyPercent": z.number().int().nullish(),
  "pauseTimeBetweenBatches": z.string().nullish(),
  "inPlaceUpdate": z.boolean().nullish(),
});

const UpdateProfileCreate: z.ZodType = z.object({
  "updateMode": z.string().nullish(),
  "rollingUpdateProfile": UpdateProfileRollingUpdateProfileCreate.nullish(),
});

const NGroupPropertiesCreate: z.ZodType = z.object({
  "elasticProfile": ElasticProfileCreate.nullish(),
  "placementProfile": PlacementProfileCreate.nullish(),
  "containerGroupProfiles": z.array(ContainerGroupProfileStubCreate).nullish(),
  "updateProfile": UpdateProfileCreate.nullish(),
});

const UserAssignedIdentitiesCreate: z.ZodType = z.object({});

const NGroupIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesCreate.nullable(),
  ).nullish(),
});

const ElasticProfileContainerGroupNamingPolicyGuidNamingPolicyUpdate:
  z.ZodType = z.object({
    "prefix": z.string().nullish(),
  });

const ElasticProfileContainerGroupNamingPolicyUpdate: z.ZodType = z.object({
  "guidNamingPolicy":
    ElasticProfileContainerGroupNamingPolicyGuidNamingPolicyUpdate.nullish(),
});

const ElasticProfileUpdate: z.ZodType = z.object({
  "desiredCount": z.number().int().nullish(),
  "maintainDesiredCount": z.boolean().nullish(),
  "containerGroupNamingPolicy": ElasticProfileContainerGroupNamingPolicyUpdate
    .nullish(),
});

const PlacementProfileUpdate: z.ZodType = z.object({
  "faultDomainCount": z.number().int().nullish(),
});

const ApiEntityReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const LoadBalancerBackendAddressPoolUpdate: z.ZodType = z.object({
  "resource": z.string().nullish(),
});

const LoadBalancerUpdate: z.ZodType = z.object({
  "backendAddressPools": z.array(LoadBalancerBackendAddressPoolUpdate)
    .nullish(),
});

const ApplicationGatewayBackendAddressPoolUpdate: z.ZodType = z.object({
  "resource": z.string().nullish(),
});

const ApplicationGatewayUpdate: z.ZodType = z.object({
  "resource": z.string().nullish(),
  "backendAddressPools": z.array(ApplicationGatewayBackendAddressPoolUpdate)
    .nullish(),
});

const NetworkProfileUpdate: z.ZodType = z.object({
  "loadBalancer": LoadBalancerUpdate.nullish(),
  "applicationGateway": ApplicationGatewayUpdate.nullish(),
});

const FileSharePropertiesUpdate: z.ZodType = z.object({
  "shareAccessType": z.string().nullish(),
  "shareAccessTier": z.string().nullish(),
});

const FileShareUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "resourceGroupName": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "properties": FileSharePropertiesUpdate.nullish(),
});

const StorageProfileUpdate: z.ZodType = z.object({
  "fileShares": z.array(FileShareUpdate).nullish(),
});

const ContainerGroupSubnetIdUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
});

const AzureFileVolumeUpdate: z.ZodType = z.object({
  "shareName": z.string().nullish(),
  "readOnly": z.boolean().nullish(),
  "storageAccountName": z.string().nullish(),
  "storageAccountKey": z.string().nullish(),
  "storageAccountKeyReference": z.string().nullish(),
  "userManagedIdentityClientId": z.string().nullish(),
});

const NGroupCGPropertyVolumeUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "azureFile": AzureFileVolumeUpdate.nullish(),
});

const VolumeMountUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "mountPath": z.string().nullish(),
  "readOnly": z.boolean().nullish(),
});

const NGroupCGPropertyContainerPropertiesUpdate: z.ZodType = z.object({
  "volumeMounts": z.array(VolumeMountUpdate).nullish(),
});

const NGroupCGPropertyContainerUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": NGroupCGPropertyContainerPropertiesUpdate.nullish(),
});

const NGroupContainerGroupPropertiesUpdate: z.ZodType = z.object({
  "subnetIds": z.array(ContainerGroupSubnetIdUpdate).nullish(),
  "volumes": z.array(NGroupCGPropertyVolumeUpdate).nullish(),
  "containers": z.array(NGroupCGPropertyContainerUpdate).nullish(),
});

const ContainerGroupProfileStubUpdate: z.ZodType = z.object({
  "resource": ApiEntityReferenceUpdate.nullish(),
  "revision": z.number().int().nullish(),
  "networkProfile": NetworkProfileUpdate.nullish(),
  "storageProfile": StorageProfileUpdate.nullish(),
  "containerGroupProperties": NGroupContainerGroupPropertiesUpdate.nullish(),
});

const UpdateProfileRollingUpdateProfileUpdate: z.ZodType = z.object({
  "maxBatchPercent": z.number().int().nullish(),
  "maxUnhealthyPercent": z.number().int().nullish(),
  "pauseTimeBetweenBatches": z.string().nullish(),
  "inPlaceUpdate": z.boolean().nullish(),
});

const UpdateProfileUpdate: z.ZodType = z.object({
  "updateMode": z.string().nullish(),
  "rollingUpdateProfile": UpdateProfileRollingUpdateProfileUpdate.nullish(),
});

const NGroupPropertiesUpdate: z.ZodType = z.object({
  "elasticProfile": ElasticProfileUpdate.nullish(),
  "placementProfile": PlacementProfileUpdate.nullish(),
  "containerGroupProfiles": z.array(ContainerGroupProfileStubUpdate).nullish(),
  "updateProfile": UpdateProfileUpdate.nullish(),
});

const UserAssignedIdentitiesUpdate: z.ZodType = z.object({});

const NGroupIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesUpdate.nullable(),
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

const ElasticProfileContainerGroupNamingPolicyGuidNamingPolicy = z.looseObject({
  "prefix": z.string().describe(
    "The prefix can be used when there are tooling limitations (e.g. on the Azure portal where CGs from multiple NGroups exist in the same RG). The prefix with the suffixed resource name must still follow Azure resource naming guidelines.",
  ).nullish(),
});

const ElasticProfileContainerGroupNamingPolicy = z.looseObject({
  "guidNamingPolicy": ElasticProfileContainerGroupNamingPolicyGuidNamingPolicy
    .nullish(),
});

const ElasticProfile = z.looseObject({
  "desiredCount": z.number().int().nullish(),
  "maintainDesiredCount": z.boolean().describe(
    "Flag that indicates whether desiredCount should be maintained when customer deletes SPECIFIC container groups (CGs) from the NGroups. In this case, new CGs will be created by NGroup to compensate for the specific deleted ones.",
  ).nullish(),
  "containerGroupNamingPolicy": ElasticProfileContainerGroupNamingPolicy
    .describe(
      "Container Groups are named on a generic guid based naming scheme/policy. Customer can modify naming policy to add prefix to CG names during scale out operation.",
    ).nullish(),
});

const PlacementProfile = z.looseObject({
  "faultDomainCount": z.number().int().describe(
    "The number of fault domains to be used to spread CGs in the NGroups resource. This can only be specified during NGroup creation and is immutable after that.",
  ).nullish(),
});

const ApiEntityReference = z.looseObject({
  "id": z.string().describe(
    "The ARM resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...",
  ).nullish(),
});

const LoadBalancerBackendAddressPool = z.looseObject({
  "resource": z.string().describe(
    "The Load Balancer backend address pool ARM resource Id.",
  ).nullish(),
});

const LoadBalancer = z.looseObject({
  "backendAddressPools": z.array(LoadBalancerBackendAddressPool).describe(
    "List of Load Balancer Backend Address Pools.",
  ).nullish(),
});

const ApplicationGatewayBackendAddressPool = z.looseObject({
  "resource": z.string().describe(
    "The application gateway backend address pool ARM resource Id.",
  ).nullish(),
});

const ApplicationGateway = z.looseObject({
  "resource": z.string().describe("The Application Gateway ARM resource Id.")
    .nullish(),
  "backendAddressPools": z.array(ApplicationGatewayBackendAddressPool).describe(
    "List of Application Gateway Backend Address Pools.",
  ).nullish(),
});

const NetworkProfile = z.looseObject({
  "loadBalancer": LoadBalancer.describe(
    "LoadBalancer the CG profile will use to interact with CGs in a backend pool",
  ).nullish(),
  "applicationGateway": ApplicationGateway.describe(
    "Application Gateway the CG profile will use to interact with CGs in a backend pool",
  ).nullish(),
});

const FileShareProperties = z.looseObject({
  "shareAccessType": z.string().describe(
    "Specifies how Container Groups can access the Azure file share i.e. all CG will share same Azure file share or going to have exclusive file share.",
  ).nullish(),
  "shareAccessTier": z.string().describe(
    "Access tier for specific share. GpV2 account can choose between TransactionOptimized (default), Hot, and Cool. FileStorage account can choose Premium. Learn more at: https://learn.microsoft.com/en-us/rest/api/storagerp/file-shares/create?tabs=HTTP#shareaccesstier",
  ).nullish(),
});

const FileShare = z.looseObject({
  "name": z.string().nullish(),
  "resourceGroupName": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "properties": FileShareProperties.nullish(),
});

const StorageProfile = z.looseObject({
  "fileShares": z.array(FileShare).nullish(),
});

const ContainerGroupSubnetId = z.looseObject({
  "id": z.string().describe("Resource ID of virtual network and subnet.")
    .nullish(),
  "name": z.string().describe("Friendly name for the subnet.").nullish(),
});

const AzureFileVolume = z.looseObject({
  "shareName": z.string().describe(
    "The name of the Azure File share to be mounted as a volume.",
  ).nullish(),
  "readOnly": z.boolean().describe(
    "The flag indicating whether the Azure File shared mounted as a volume is read-only.",
  ).nullish(),
  "storageAccountName": z.string().describe(
    "The name of the storage account that contains the Azure File share.",
  ).nullish(),
  "storageAccountKey": z.string().meta({ sensitive: true }).describe(
    "The storage account access key used to access the Azure File share.",
  ).nullish(),
  "storageAccountKeyReference": z.string().describe(
    "The reference to the storage account access key used to access the Azure File share.",
  ).nullish(),
  "userManagedIdentityClientId": z.string().describe(
    "The client id of the user-assigned managed identity that has access to the Azure File share.",
  ).nullish(),
});

const NGroupCGPropertyVolume = z.looseObject({
  "name": z.string().describe("The name of the volume.").nullish(),
  "azureFile": AzureFileVolume.describe("The Azure File volume.").nullish(),
});

const VolumeMount = z.looseObject({
  "name": z.string().describe("The name of the volume mount.").nullish(),
  "mountPath": z.string().describe(
    "The path within the container where the volume should be mounted. Must not contain colon (:).",
  ).nullish(),
  "readOnly": z.boolean().describe(
    "The flag indicating whether the volume mount is read-only.",
  ).nullish(),
});

const NGroupCGPropertyContainerProperties = z.looseObject({
  "volumeMounts": z.array(VolumeMount).nullish(),
});

const NGroupCGPropertyContainer = z.looseObject({
  "name": z.string().describe("container name").nullish(),
  "properties": NGroupCGPropertyContainerProperties.describe(
    "container properties",
  ).nullish(),
});

const NGroupContainerGroupProperties = z.looseObject({
  "subnetIds": z.array(ContainerGroupSubnetId).describe(
    "Contains information about Virtual Network Subnet ARM Resource",
  ).nullish(),
  "volumes": z.array(NGroupCGPropertyVolume).describe(
    "Contains information about the volumes that can be mounted by Containers in the Container Groups.",
  ).nullish(),
  "containers": z.array(NGroupCGPropertyContainer).describe(
    "Contains information about Container which can be set while creating or updating the NGroups.",
  ).nullish(),
});

const ContainerGroupProfileStub = z.looseObject({
  "resource": ApiEntityReference.describe(
    "A reference to the container group profile ARM resource hosted in ACI RP.",
  ).nullish(),
  "revision": z.number().int().describe(
    "The revision of the CG profile is an optional property. If customer does not to provide a revision then NGroups will pickup the latest revision of CGProfile.",
  ).nullish(),
  "networkProfile": NetworkProfile.describe(
    "A network profile for network settings of a ContainerGroupProfile.",
  ).nullish(),
  "storageProfile": StorageProfile.describe(
    "Storage profile for storage related settings of a container group profile.",
  ).nullish(),
  "containerGroupProperties": NGroupContainerGroupProperties.describe(
    "Container Group properties which can be set while creating or updating the NGroups.",
  ).nullish(),
});

const UpdateProfileRollingUpdateProfile = z.looseObject({
  "maxBatchPercent": z.number().int().describe(
    "Maximum percentage of total Container Groups which can be updated simultaneously by rolling update in one batch.",
  ).nullish(),
  "maxUnhealthyPercent": z.number().int().describe(
    "Maximum percentage of the updated Container Groups which can be in unhealthy state after each batch is updated.",
  ).nullish(),
  "pauseTimeBetweenBatches": z.string().describe(
    "The wait time between batches after completing the one batch of the rolling update and starting the next batch. The time duration should be specified in ISO 8601 format for duration.",
  ).nullish(),
  "inPlaceUpdate": z.boolean().describe(
    "Default is false. If set to true, the CGs will be updated in-place instead of creating new CG and deleting old ones.",
  ).nullish(),
});

const UpdateProfile = z.looseObject({
  "updateMode": z.string().nullish(),
  "rollingUpdateProfile": UpdateProfileRollingUpdateProfile.describe(
    "This profile allows the customers to customize the rolling update.",
  ).nullish(),
});

const NGroupProperties = z.looseObject({
  "elasticProfile": ElasticProfile.describe("The elastic profile.").nullish(),
  "placementProfile": PlacementProfile.describe(
    "Provides options w.r.t allocation and management w.r.t certain placement policies. These utilize capabilities provided by the underlying Azure infrastructure. They are typically used for high availability scenarios. E.g., distributing CGs across fault domains.",
  ).nullish(),
  "containerGroupProfiles": z.array(ContainerGroupProfileStub).describe(
    "The Container Group Profiles that could be used in the NGroups resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "updateProfile": UpdateProfile.describe(
    "Used by the customer to specify the way to update the Container Groups in NGroup.",
  ).nullish(),
});

const UserAssignedIdentities = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const NGroupIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of the NGroup identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id associated with the NGroup. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the NGroup. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the NGroup.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentities.nullable(),
  ).describe("The list of user identities associated with the NGroup.")
    .nullish(),
});

const NGroup = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The NGroups name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": NGroupProperties.describe(
    "Describes the properties of the NGroups resource.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
  "identity": NGroupIdentity.describe(
    "The identity of the NGroup, if configured.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": NGroupPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "zones": z.array(z.string()).nullish(),
  "identity": NGroupIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": NGroupPropertiesUpdate.nullish(),
  "identity": NGroupIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "zones": z.array(z.string()).nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the ngroup (path parameter ngroupsName).",
  ).optional(),
  "properties": NGroupPropertiesInput.describe(
    "Describes the properties of the NGroups resource.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
  "identity": NGroupIdentityInput.describe(
    "The identity of the NGroup, if configured.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerInstance/ngroups. Registered at `@swamp/azure/containerinstance/ngroup`. */
export const model = {
  type: "@swamp/azure/containerinstance/ngroup",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: nGroupsSkusGet",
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
        "Microsoft.ContainerInstance/ngroups as last read from Azure",
      schema: NGroup,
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
      description: "A ngroup found by list, named from its ARM ID",
      schema: NGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the ngroup, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the properties of the specified NGroups resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the ngroup is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a specified NGroups resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the NGroups resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List ngroup resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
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
      description:
        "Starts all container groups in the specified NGroups resource. Compute resources will be allocated and billing will start.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description:
        "Stops all container groups in the specified NGroups resource. Compute resources will be deallocated and billing will stop.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "restart": {
      description:
        "Restarts all container groups in the specified NGroups resource in place. If container image has updates, new image will be downloaded.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "nGroupsSkusGet": {
      description:
        "Get the resource sku, resource type, and sku capacity of the n groups.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["nGroupsSkusGet"],
          "nGroupsSkusGet",
          args,
          false,
        ),
    },
  },
};
