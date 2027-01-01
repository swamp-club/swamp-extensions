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

// Auto-generated extension model for @swamp/azure/redhatopenshift/hcp-open-shift-cluster-node-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RedHatOpenShift/hcpOpenShiftClusters/nodePools.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}/nodePools/{nodePoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-06-30-preview",
      "2025-12-23-preview",
      "2024-06-10-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}/nodePools/{nodePoolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-06-30-preview",
      "2025-12-23-preview",
      "2024-06-10-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}/nodePools/{nodePoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-06-30-preview",
      "2025-12-23-preview",
      "2024-06-10-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}/nodePools/{nodePoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-06-30-preview",
      "2025-12-23-preview",
      "2024-06-10-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}/nodePools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-06-30-preview",
      "2025-12-23-preview",
      "2024-06-10-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RedHatOpenShift",
    "resourceType": "hcpOpenShiftClusters/nodePools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}/nodePools/{nodePoolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "hcpOpenShiftClusterName": "hcpOpenShiftClusterName",
      "nodePoolName": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-06-30-preview",
      "2025-12-23-preview",
      "2024-06-10-preview",
    ],
    "fieldVersions": [
      [
        "properties.platform.osDisk.diskType",
        "2026-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NodePoolVersionProfileInput = z.object({
  "id": z.string().describe("ID is the unique identifier of the version."),
  "channelGroup": z.string().describe(
    "ChannelGroup is the name of the set to which this version belongs.\nEach version belongs to only a single set.\n\nIf not specified, the default value is 'stable'.\n\nThis property is intended to be updateable, but that support is not yet\ncomplete. Until then, changing this value after node pool creation is rejected.",
  ).nullish(),
});

const OsDiskProfileInput = z.object({
  "sizeGiB": z.number().int().describe(
    "The OS disk size in GiB. Maximum is 4095 GiB for Managed disks. For Ephemeral disks,\nthe maximum is 2040 GiB; Azure may enforce a lower effective limit based on the\nselected VM size's local cache, temp, or NVMe capacity. Set at create; cannot change.",
  ).nullish(),
  "diskStorageAccountType": z.string().describe(
    "The type of the disk storage account\n- https://learn.microsoft.com/en-us/azure/virtual-machines/disks-types Known values: Premium_LRS, StandardSSD_LRS, Standard_LRS. Set at create; cannot change.",
  ).nullish(),
  "encryptionSetId": z.string().describe(
    "The ID of the DiskEncryptionSet resource to use to encrypt the OS disks for the VMs.\nThis needs to exist in the same subscription id listed in the Hosted Cluster, HostedCluster.Spec.Platform.Azure.SubscriptionID.\nDiskEncryptionSetID should also exist in a resource group under the same subscription id and the same location\nlisted in the Hosted Cluster, HostedCluster.Spec.Platform.Azure.Location.\n\nDetails on how to create a Disk Encryption Set can be found here:\nhttps://learn.microsoft.com/en-us/azure/virtual-machines/disks-enable-customer-managed-keys-portal#set-up-your-disk-encryption-set Set at create; cannot change.",
  ).nullish(),
  "diskType": z.string().describe(
    "The type of the OS disk.\n- https://learn.microsoft.com/en-us/azure/virtual-machines/ephemeral-os-disks Known values: Managed, Ephemeral. Set at create; cannot change.",
  ).nullish(),
});

const NodePoolPlatformProfileInput = z.object({
  "subnetId": z.string().describe(
    "The Azure resource ID of the worker subnet.\nNote that a subnet cannot be reused between ARO-HCP Clusters, however the\nsame subnet can be used for NodePools of the same cluster. Set at create; cannot change.",
  ).nullish(),
  "vmSize": z.string().describe(
    "The VM size according to the documentation:\n- https://learn.microsoft.com/en-us/azure/virtual-machines/sizes Set at create; cannot change.",
  ),
  "enableEncryptionAtHost": z.boolean().describe(
    "Whether to enable host based OS and data drive encryption.\n- https://learn.microsoft.com/en-us/azure/virtual-machines/disk-encryption#encryption-at-host---end-to-end-encryption-for-your-vm-data Set at create; cannot change.",
  ).nullish(),
  "osDisk": OsDiskProfileInput.describe(
    "The settings and configuration options for OSDisk Set at create; cannot change.",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "The availability zone for the node pool.\nPlease read the documentation to see which regions support availability zones\n- https://learn.microsoft.com/en-us/azure/availability-zones/az-overview Set at create; cannot change.",
  ).nullish(),
});

const NodePoolAutoScalingInput = z.object({
  "min": z.number().int().describe(
    "The minimum number of nodes in the node pool.\nValidation:\n- Minimum: 0\n- Maximum: 200 (only when availabilityZone is not specified)\n- No maximum when availabilityZone is specified",
  ).nullish(),
  "max": z.number().int().describe(
    "The maximum number of nodes in the node pool.\nValidation:\n- Minimum: 0 (must be >= min)\n- Maximum: 200 (only when availabilityZone is not specified)\n- No maximum when availabilityZone is specified",
  ).nullish(),
});

const LabelInput = z.object({
  "key": z.string().describe("The key of the label"),
  "value": z.string().describe("The value of the label").nullish(),
});

const TaintInput = z.object({
  "key": z.string().describe("The key of the taint"),
  "value": z.string().describe("The value of the taint").nullish(),
  "effect": z.string().describe(
    "The effect of the taint Known values: NoSchedule, PreferNoSchedule, NoExecute.",
  ),
});

const NodePoolPropertiesInput = z.object({
  "version": NodePoolVersionProfileInput.describe(
    "OpenShift version for the nodepool",
  ).nullish(),
  "platform": NodePoolPlatformProfileInput.describe(
    "Azure node pool platform configuration Set at create; cannot change.",
  ),
  "replicas": z.number().int().describe(
    "The number of worker nodes, it cannot be used together with autoscaling.\nValidation:\n- Minimum: 0\n- Maximum: 200 (only when availabilityZone is not specified)\n- No maximum when availabilityZone is specified",
  ).nullish(),
  "autoRepair": z.boolean().describe(
    "autoRepair specifies whether health checks should be enabled for machines\nin the NodePool. Enabling this feature will cause the controller to\nautomatically delete unhealthy machines. The unhealthy criteria are\ndetermined by checking the Node Ready condition and a timeout that might\nvary depending on the platform provider. autoRepair will not take action\nwhen more than 2 Nodes are unhealthy at the same time, giving time for\nthe cluster to stabilize or for the user to manually intervene. Set at create; cannot change.",
  ).nullish(),
  "autoScaling": NodePoolAutoScalingInput.describe(
    "Representation of a autoscaling in a node pool.",
  ).nullish(),
  "labels": z.array(LabelInput).describe(
    "Kubernetes labels to propagate to the NodePool Nodes.\nNote that when the labels are updated this is only applied to newly\ncreated nodes in the NodePool, existing node labels remain unchanged.",
  ).nullish(),
  "taints": z.array(TaintInput).describe("Taints for the nodes.").nullish(),
  "nodeDrainTimeoutMinutes": z.number().int().describe(
    "nodeDrainTimeoutMinutes is the grace period for how long Pod Disruption Budget-protected workloads will be\nrespected during any node draining operation. After this grace period, any workloads protected by Pod Disruption\nBudgets that have not been successfully drained from a node will be forcibly evicted. This is\nespecially relevant to cluster upgrades.\n\nValid values are from 0 to 10080 minutes (1 week) .\n0 means that the NodePool can be drained without any time limitation.\n\nIf unset the cluster nodeDrainTimeoutMinutes value is used as a default.",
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

const NodePoolVersionProfileCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "channelGroup": z.string().nullish(),
});

const OsDiskProfileCreate: z.ZodType = z.object({
  "sizeGiB": z.number().int().nullish(),
  "diskStorageAccountType": z.string().nullish(),
  "encryptionSetId": z.string().nullish(),
  "diskType": z.string().nullish(),
});

const NodePoolPlatformProfileCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "vmSize": z.string().nullish(),
  "enableEncryptionAtHost": z.boolean().nullish(),
  "osDisk": OsDiskProfileCreate.nullish(),
  "availabilityZone": z.string().nullish(),
});

const NodePoolAutoScalingCreate: z.ZodType = z.object({
  "min": z.number().int().nullish(),
  "max": z.number().int().nullish(),
});

const LabelCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const TaintCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
  "effect": z.string().nullish(),
});

const NodePoolPropertiesCreate: z.ZodType = z.object({
  "version": NodePoolVersionProfileCreate.nullish(),
  "platform": NodePoolPlatformProfileCreate.nullish(),
  "replicas": z.number().int().nullish(),
  "autoRepair": z.boolean().nullish(),
  "autoScaling": NodePoolAutoScalingCreate.nullish(),
  "labels": z.array(LabelCreate).nullish(),
  "taints": z.array(TaintCreate).nullish(),
  "nodeDrainTimeoutMinutes": z.number().int().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const NodePoolVersionProfileUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "channelGroup": z.string().nullish(),
});

const NodePoolAutoScalingUpdate: z.ZodType = z.object({
  "min": z.number().int().nullish(),
  "max": z.number().int().nullish(),
});

const LabelUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const TaintUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
  "effect": z.string().nullish(),
});

const NodePoolPropertiesUpdate: z.ZodType = z.object({
  "version": NodePoolVersionProfileUpdate.nullish(),
  "replicas": z.number().int().nullish(),
  "autoScaling": NodePoolAutoScalingUpdate.nullish(),
  "labels": z.array(LabelUpdate).nullish(),
  "taints": z.array(TaintUpdate).nullish(),
  "nodeDrainTimeoutMinutes": z.number().int().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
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

const NodePoolVersionProfile = z.looseObject({
  "id": z.string().describe("ID is the unique identifier of the version.")
    .nullish(),
  "channelGroup": z.string().describe(
    "ChannelGroup is the name of the set to which this version belongs.\nEach version belongs to only a single set.\n\nIf not specified, the default value is 'stable'.\n\nThis property is intended to be updateable, but that support is not yet\ncomplete. Until then, changing this value after node pool creation is rejected.",
  ).nullish(),
});

const OsDiskProfile = z.looseObject({
  "sizeGiB": z.number().int().describe(
    "The OS disk size in GiB. Maximum is 4095 GiB for Managed disks. For Ephemeral disks,\nthe maximum is 2040 GiB; Azure may enforce a lower effective limit based on the\nselected VM size's local cache, temp, or NVMe capacity.",
  ).nullish(),
  "diskStorageAccountType": z.string().describe(
    "The type of the disk storage account\n- https://learn.microsoft.com/en-us/azure/virtual-machines/disks-types",
  ).nullish(),
  "encryptionSetId": z.string().describe(
    "The ID of the DiskEncryptionSet resource to use to encrypt the OS disks for the VMs.\nThis needs to exist in the same subscription id listed in the Hosted Cluster, HostedCluster.Spec.Platform.Azure.SubscriptionID.\nDiskEncryptionSetID should also exist in a resource group under the same subscription id and the same location\nlisted in the Hosted Cluster, HostedCluster.Spec.Platform.Azure.Location.\n\nDetails on how to create a Disk Encryption Set can be found here:\nhttps://learn.microsoft.com/en-us/azure/virtual-machines/disks-enable-customer-managed-keys-portal#set-up-your-disk-encryption-set",
  ).nullish(),
  "diskType": z.string().describe(
    "The type of the OS disk.\n- https://learn.microsoft.com/en-us/azure/virtual-machines/ephemeral-os-disks",
  ).nullish(),
});

const NodePoolPlatformProfile = z.looseObject({
  "subnetId": z.string().describe(
    "The Azure resource ID of the worker subnet.\nNote that a subnet cannot be reused between ARO-HCP Clusters, however the\nsame subnet can be used for NodePools of the same cluster.",
  ).nullish(),
  "vmSize": z.string().describe(
    "The VM size according to the documentation:\n- https://learn.microsoft.com/en-us/azure/virtual-machines/sizes",
  ).nullish(),
  "enableEncryptionAtHost": z.boolean().describe(
    "Whether to enable host based OS and data drive encryption.\n- https://learn.microsoft.com/en-us/azure/virtual-machines/disk-encryption#encryption-at-host---end-to-end-encryption-for-your-vm-data",
  ).nullish(),
  "osDisk": OsDiskProfile.describe(
    "The settings and configuration options for OSDisk",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "The availability zone for the node pool.\nPlease read the documentation to see which regions support availability zones\n- https://learn.microsoft.com/en-us/azure/availability-zones/az-overview",
  ).nullish(),
});

const NodePoolAutoScaling = z.looseObject({
  "min": z.number().int().describe(
    "The minimum number of nodes in the node pool.\nValidation:\n- Minimum: 0\n- Maximum: 200 (only when availabilityZone is not specified)\n- No maximum when availabilityZone is specified",
  ).nullish(),
  "max": z.number().int().describe(
    "The maximum number of nodes in the node pool.\nValidation:\n- Minimum: 0 (must be >= min)\n- Maximum: 200 (only when availabilityZone is not specified)\n- No maximum when availabilityZone is specified",
  ).nullish(),
});

const Label = z.looseObject({
  "key": z.string().describe("The key of the label").nullish(),
  "value": z.string().describe("The value of the label").nullish(),
});

const Taint = z.looseObject({
  "key": z.string().describe("The key of the taint").nullish(),
  "value": z.string().describe("The value of the taint").nullish(),
  "effect": z.string().describe("The effect of the taint").nullish(),
});

const Condition = z.looseObject({
  "type": z.string().describe(
    "Type of the condition.\nThis is a PascalCase identifier representing the type of the condition.",
  ).nullish(),
  "status": z.string().describe("The status of the condition.").nullish(),
  "lastTransitionTime": z.string().describe(
    "The last time the condition transitioned from one status to another.",
  ).nullish(),
  "reason": z.string().describe(
    "A programmatic identifier indicating the reason for the condition's last transition.\nThis value should be a CamelCase string.",
  ).nullish(),
  "message": z.string().describe(
    "A human readable message indicating details about the transition.\nThis may be an empty string.",
  ).nullish(),
});

const NodePoolActiveVersion = z.looseObject({
  "version": z.string().describe(
    "The version of the resource. Specified in major.minor.patch, same as the input",
  ).nullish(),
});

const NodePoolResourceStatus = z.looseObject({
  "conditions": z.array(Condition).describe("The conditions on the resource")
    .nullish(),
  "activeVersions": z.array(NodePoolActiveVersion).describe(
    "The observed active versions of the node pool.\nDuring upgrades, it is common for multiple versions to be active at the same time\nwhile old nodes are drained and replaced. The ordering of entries has no meaning.",
  ).nullish(),
});

const NodePoolProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Accepted"),
    z.literal("Deleting"),
    z.literal("Provisioning"),
    z.literal("Updating"),
  ]).describe("Provisioning state").nullish(),
  "version": NodePoolVersionProfile.describe(
    "OpenShift version for the nodepool",
  ).nullish(),
  "platform": NodePoolPlatformProfile.describe(
    "Azure node pool platform configuration",
  ).nullish(),
  "replicas": z.number().int().describe(
    "The number of worker nodes, it cannot be used together with autoscaling.\nValidation:\n- Minimum: 0\n- Maximum: 200 (only when availabilityZone is not specified)\n- No maximum when availabilityZone is specified",
  ).nullish(),
  "autoRepair": z.boolean().describe(
    "autoRepair specifies whether health checks should be enabled for machines\nin the NodePool. Enabling this feature will cause the controller to\nautomatically delete unhealthy machines. The unhealthy criteria are\ndetermined by checking the Node Ready condition and a timeout that might\nvary depending on the platform provider. autoRepair will not take action\nwhen more than 2 Nodes are unhealthy at the same time, giving time for\nthe cluster to stabilize or for the user to manually intervene.",
  ).nullish(),
  "autoScaling": NodePoolAutoScaling.describe(
    "Representation of a autoscaling in a node pool.",
  ).nullish(),
  "labels": z.array(Label).describe(
    "Kubernetes labels to propagate to the NodePool Nodes.\nNote that when the labels are updated this is only applied to newly\ncreated nodes in the NodePool, existing node labels remain unchanged.",
  ).nullish(),
  "taints": z.array(Taint).describe("Taints for the nodes.").nullish(),
  "nodeDrainTimeoutMinutes": z.number().int().describe(
    "nodeDrainTimeoutMinutes is the grace period for how long Pod Disruption Budget-protected workloads will be\nrespected during any node draining operation. After this grace period, any workloads protected by Pod Disruption\nBudgets that have not been successfully drained from a node will be forcibly evicted. This is\nespecially relevant to cluster upgrades.\n\nValid values are from 0 to 10080 minutes (1 week) .\n0 means that the NodePool can be drained without any time limitation.\n\nIf unset the cluster nodeDrainTimeoutMinutes value is used as a default.",
  ).nullish(),
  "status": NodePoolResourceStatus.describe("Status of the node pool resource")
    .nullish(),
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

const NodePool = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the NodePool").nullish(),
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
  "properties": NodePoolProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NodePoolPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": NodePoolPropertiesUpdate.nullish(),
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
  "hcpOpenShiftClusterName": z.string().describe(
    "Path parameter hcpOpenShiftClusterName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the hcp-open-shift-cluster-node-pool (path parameter nodePoolName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": NodePoolPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.RedHatOpenShift/hcpOpenShiftClusters/nodePools. Registered at `@swamp/azure/redhatopenshift/hcp-open-shift-cluster-node-pool`. */
export const model = {
  type: "@swamp/azure/redhatopenshift/hcp-open-shift-cluster-node-pool",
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
        "Microsoft.RedHatOpenShift/hcpOpenShiftClusters/nodePools as last read from Azure",
      schema: NodePool,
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
        "A hcp-open-shift-cluster-node-pool found by list, named from its ARM ID",
      schema: NodePool,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the hcp-open-shift-cluster-node-pool, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a NodePool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the hcp-open-shift-cluster-node-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a NodePool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a NodePool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List hcp-open-shift-cluster-node-pool resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
      arguments: z.object({
        listOperation: z.enum(["listByParent"]).default("listByParent")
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
