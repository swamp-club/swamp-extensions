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

// Auto-generated extension model for @swamp/azure/networkcloud/kubernetes-cluster-agent-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetworkCloud/kubernetesClusters/agentPools.
 *
 * AgentPool represents the agent pool of Kubernetes cluster.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters/{kubernetesClusterName}/agentPools/{agentPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters/{kubernetesClusterName}/agentPools/{agentPoolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters/{kubernetesClusterName}/agentPools/{agentPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters/{kubernetesClusterName}/agentPools/{agentPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "list:listByKubernetesCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters/{kubernetesClusterName}/agentPools",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetworkCloud",
    "resourceType": "kubernetesClusters/agentPools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters/{kubernetesClusterName}/agentPools/{agentPoolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "kubernetesClusterName": "kubernetesClusterName",
      "agentPoolName": "name",
    },
    "knownApiVersions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties.upgradeSettings.drainTimeout",
        "2024-07-01",
        null,
      ],
      [
        "properties.upgradeSettings.maxUnavailable",
        "2024-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SshPublicKeyInput = z.object({
  "keyData": z.string().describe("The SSH public key data."),
});

const AdministratorConfigurationInput = z.object({
  "adminUsername": z.string().describe(
    "The user name for the administrator that will be applied to the operating systems that run Kubernetes nodes. If not supplied, a user name will be chosen by the service. Set at create; cannot change.",
  ).nullish(),
  "sshPublicKeys": z.array(SshPublicKeyInput).describe(
    "The SSH configuration for the operating systems that run the nodes in the Kubernetes cluster. In some cases, specification of public keys may be required to produce a working environment. Set at create; cannot change.",
  ).nullish(),
});

const AgentOptionsInput = z.object({
  "hugepagesCount": z.number().int().describe(
    "The number of hugepages to allocate.",
  ),
  "hugepagesSize": z.string().describe(
    "The size of the hugepages to allocate. Known values: 2M, 1G. Set at create; cannot change.",
  ).nullish(),
});

const L2NetworkAttachmentConfigurationInput = z.object({
  "networkId": z.string().describe(
    "The resource ID of the network that is being configured for attachment. Set at create; cannot change.",
  ),
  "pluginType": z.string().describe(
    "The indicator of how this network will be utilized by the Kubernetes cluster. Known values: DPDK, SRIOV, OSDevice, MACVLAN, IPVLAN. Set at create; cannot change.",
  ).nullish(),
});

const L3NetworkAttachmentConfigurationInput = z.object({
  "ipamEnabled": z.string().describe(
    "The indication of whether this network will or will not perform IP address management and allocate IP addresses when attached. Known values: True, False. Set at create; cannot change.",
  ).nullish(),
  "networkId": z.string().describe(
    "The resource ID of the network that is being configured for attachment. Set at create; cannot change.",
  ),
  "pluginType": z.string().describe(
    "The indicator of how this network will be utilized by the Kubernetes cluster. Known values: DPDK, SRIOV, OSDevice, MACVLAN, IPVLAN. Set at create; cannot change.",
  ).nullish(),
});

const TrunkedNetworkAttachmentConfigurationInput = z.object({
  "networkId": z.string().describe(
    "The resource ID of the network that is being configured for attachment. Set at create; cannot change.",
  ),
  "pluginType": z.string().describe(
    "The indicator of how this network will be utilized by the Kubernetes cluster. Known values: DPDK, SRIOV, OSDevice, MACVLAN, IPVLAN. Set at create; cannot change.",
  ).nullish(),
});

const AttachedNetworkConfigurationInput = z.object({
  "l2Networks": z.array(L2NetworkAttachmentConfigurationInput).describe(
    "The list of Layer 2 Networks and related configuration for attachment. Set at create; cannot change.",
  ).nullish(),
  "l3Networks": z.array(L3NetworkAttachmentConfigurationInput).describe(
    "The list of Layer 3 Networks and related configuration for attachment. Set at create; cannot change.",
  ).nullish(),
  "trunkedNetworks": z.array(TrunkedNetworkAttachmentConfigurationInput)
    .describe(
      "The list of Trunked Networks and related configuration for attachment. Set at create; cannot change.",
    ).nullish(),
});

const KubernetesLabelInput = z.object({
  "key": z.string().describe(
    "The name of the label or taint. Set at create; cannot change.",
  ),
  "value": z.string().describe(
    "The value of the label or taint. Set at create; cannot change.",
  ),
});

const AgentPoolUpgradeSettingsInput = z.object({
  "drainTimeout": z.number().int().describe(
    "The maximum time in seconds that is allowed for a node drain to complete before proceeding with the upgrade of the agent pool. If not specified during creation, a value of 1800 seconds is used.",
  ).nullish(),
  "maxSurge": z.string().describe(
    "The maximum number or percentage of nodes that are surged during upgrade. This can either be set to an integer (e.g. '5') or a percentage (e.g. '50%'). If a percentage is specified, it is the percentage of the total agent pool size at the time of the upgrade. For percentages, fractional nodes are rounded up. If not specified during creation, a value of 1 is used. One of MaxSurge and MaxUnavailable must be greater than 0.",
  ).nullish(),
  "maxUnavailable": z.string().describe(
    "The maximum number or percentage of nodes that can be unavailable during upgrade. This can either be set to an integer (e.g. '5') or a percentage (e.g. '50%'). If a percentage is specified, it is the percentage of the total agent pool size at the time of the upgrade. For percentages, fractional nodes are rounded up. If not specified during creation, a value of 0 is used. One of MaxSurge and MaxUnavailable must be greater than 0.",
  ).nullish(),
});

const AgentPoolPropertiesInput = z.object({
  "administratorConfiguration": AdministratorConfigurationInput.describe(
    "The administrator credentials to be used for the nodes in this agent pool. Set at create; cannot change.",
  ).nullish(),
  "agentOptions": AgentOptionsInput.describe(
    "The configurations that will be applied to each agent in this agent pool. Set at create; cannot change.",
  ).nullish(),
  "attachedNetworkConfiguration": AttachedNetworkConfigurationInput.describe(
    "The configuration of networks being attached to the agent pool for use by the workloads that run on this Kubernetes cluster. Set at create; cannot change.",
  ).nullish(),
  "availabilityZones": z.array(z.string()).describe(
    "The list of availability zones of the Network Cloud cluster used for the provisioning of nodes in this agent pool. If not specified, all availability zones will be used. Set at create; cannot change.",
  ).nullish(),
  "count": z.number().int().describe(
    "The number of virtual machines that use this configuration.",
  ),
  "labels": z.array(KubernetesLabelInput).describe(
    "The labels applied to the nodes in this agent pool. Set at create; cannot change.",
  ).nullish(),
  "mode": z.string().describe(
    "The selection of how this agent pool is utilized, either as a system pool or a user pool. System pools run the features and critical services for the Kubernetes Cluster, while user pools are dedicated to user workloads. Every Kubernetes cluster must contain at least one system node pool with at least one node. Known values: System, User, NotApplicable. Set at create; cannot change.",
  ),
  "taints": z.array(KubernetesLabelInput).describe(
    "The taints applied to the nodes in this agent pool. Set at create; cannot change.",
  ).nullish(),
  "upgradeSettings": AgentPoolUpgradeSettingsInput.describe(
    "The configuration of the agent pool.",
  ).nullish(),
  "vmSkuName": z.string().describe(
    "The name of the VM SKU that determines the size of resources allocated for node VMs. Set at create; cannot change.",
  ),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone, CustomLocation.",
  ),
});

const SshPublicKeyCreate: z.ZodType = z.object({
  "keyData": z.string().nullish(),
});

const AdministratorConfigurationCreate: z.ZodType = z.object({
  "adminUsername": z.string().nullish(),
  "sshPublicKeys": z.array(SshPublicKeyCreate).nullish(),
});

const AgentOptionsCreate: z.ZodType = z.object({
  "hugepagesCount": z.number().int().nullish(),
  "hugepagesSize": z.string().nullish(),
});

const L2NetworkAttachmentConfigurationCreate: z.ZodType = z.object({
  "networkId": z.string().nullish(),
  "pluginType": z.string().nullish(),
});

const L3NetworkAttachmentConfigurationCreate: z.ZodType = z.object({
  "ipamEnabled": z.string().nullish(),
  "networkId": z.string().nullish(),
  "pluginType": z.string().nullish(),
});

const TrunkedNetworkAttachmentConfigurationCreate: z.ZodType = z.object({
  "networkId": z.string().nullish(),
  "pluginType": z.string().nullish(),
});

const AttachedNetworkConfigurationCreate: z.ZodType = z.object({
  "l2Networks": z.array(L2NetworkAttachmentConfigurationCreate).nullish(),
  "l3Networks": z.array(L3NetworkAttachmentConfigurationCreate).nullish(),
  "trunkedNetworks": z.array(TrunkedNetworkAttachmentConfigurationCreate)
    .nullish(),
});

const KubernetesLabelCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const AgentPoolUpgradeSettingsCreate: z.ZodType = z.object({
  "drainTimeout": z.number().int().nullish(),
  "maxSurge": z.string().nullish(),
  "maxUnavailable": z.string().nullish(),
});

const AgentPoolPropertiesCreate: z.ZodType = z.object({
  "administratorConfiguration": AdministratorConfigurationCreate.nullish(),
  "agentOptions": AgentOptionsCreate.nullish(),
  "attachedNetworkConfiguration": AttachedNetworkConfigurationCreate.nullish(),
  "availabilityZones": z.array(z.string()).nullish(),
  "count": z.number().int().nullish(),
  "labels": z.array(KubernetesLabelCreate).nullish(),
  "mode": z.string().nullish(),
  "taints": z.array(KubernetesLabelCreate).nullish(),
  "upgradeSettings": AgentPoolUpgradeSettingsCreate.nullish(),
  "vmSkuName": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const SshPublicKeyUpdate: z.ZodType = z.object({
  "keyData": z.string().nullish(),
});

const NodePoolAdministratorConfigurationPatchUpdate: z.ZodType = z.object({
  "sshPublicKeys": z.array(SshPublicKeyUpdate).nullish(),
});

const AgentPoolUpgradeSettingsUpdate: z.ZodType = z.object({
  "drainTimeout": z.number().int().nullish(),
  "maxSurge": z.string().nullish(),
  "maxUnavailable": z.string().nullish(),
});

const AgentPoolPatchPropertiesUpdate: z.ZodType = z.object({
  "administratorConfiguration": NodePoolAdministratorConfigurationPatchUpdate
    .nullish(),
  "count": z.number().int().nullish(),
  "upgradeSettings": AgentPoolUpgradeSettingsUpdate.nullish(),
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

const SshPublicKey = z.looseObject({
  "keyData": z.string().describe("The SSH public key data.").nullish(),
});

const AdministratorConfiguration = z.looseObject({
  "adminUsername": z.string().describe(
    "The user name for the administrator that will be applied to the operating systems that run Kubernetes nodes. If not supplied, a user name will be chosen by the service.",
  ).nullish(),
  "sshPublicKeys": z.array(SshPublicKey).describe(
    "The SSH configuration for the operating systems that run the nodes in the Kubernetes cluster. In some cases, specification of public keys may be required to produce a working environment.",
  ).nullish(),
});

const AgentOptions = z.looseObject({
  "hugepagesCount": z.number().int().describe(
    "The number of hugepages to allocate.",
  ).nullish(),
  "hugepagesSize": z.string().describe("The size of the hugepages to allocate.")
    .nullish(),
});

const L2NetworkAttachmentConfiguration = z.looseObject({
  "networkId": z.string().describe(
    "The resource ID of the network that is being configured for attachment.",
  ).nullish(),
  "pluginType": z.string().describe(
    "The indicator of how this network will be utilized by the Kubernetes cluster.",
  ).nullish(),
});

const L3NetworkAttachmentConfiguration = z.looseObject({
  "ipamEnabled": z.string().describe(
    "The indication of whether this network will or will not perform IP address management and allocate IP addresses when attached.",
  ).nullish(),
  "networkId": z.string().describe(
    "The resource ID of the network that is being configured for attachment.",
  ).nullish(),
  "pluginType": z.string().describe(
    "The indicator of how this network will be utilized by the Kubernetes cluster.",
  ).nullish(),
});

const TrunkedNetworkAttachmentConfiguration = z.looseObject({
  "networkId": z.string().describe(
    "The resource ID of the network that is being configured for attachment.",
  ).nullish(),
  "pluginType": z.string().describe(
    "The indicator of how this network will be utilized by the Kubernetes cluster.",
  ).nullish(),
});

const AttachedNetworkConfiguration = z.looseObject({
  "l2Networks": z.array(L2NetworkAttachmentConfiguration).describe(
    "The list of Layer 2 Networks and related configuration for attachment.",
  ).nullish(),
  "l3Networks": z.array(L3NetworkAttachmentConfiguration).describe(
    "The list of Layer 3 Networks and related configuration for attachment.",
  ).nullish(),
  "trunkedNetworks": z.array(TrunkedNetworkAttachmentConfiguration).describe(
    "The list of Trunked Networks and related configuration for attachment.",
  ).nullish(),
});

const KubernetesLabel = z.looseObject({
  "key": z.string().describe("The name of the label or taint.").nullish(),
  "value": z.string().describe("The value of the label or taint.").nullish(),
});

const AgentPoolUpgradeSettings = z.looseObject({
  "drainTimeout": z.number().int().describe(
    "The maximum time in seconds that is allowed for a node drain to complete before proceeding with the upgrade of the agent pool. If not specified during creation, a value of 1800 seconds is used.",
  ).nullish(),
  "maxSurge": z.string().describe(
    "The maximum number or percentage of nodes that are surged during upgrade. This can either be set to an integer (e.g. '5') or a percentage (e.g. '50%'). If a percentage is specified, it is the percentage of the total agent pool size at the time of the upgrade. For percentages, fractional nodes are rounded up. If not specified during creation, a value of 1 is used. One of MaxSurge and MaxUnavailable must be greater than 0.",
  ).nullish(),
  "maxUnavailable": z.string().describe(
    "The maximum number or percentage of nodes that can be unavailable during upgrade. This can either be set to an integer (e.g. '5') or a percentage (e.g. '50%'). If a percentage is specified, it is the percentage of the total agent pool size at the time of the upgrade. For percentages, fractional nodes are rounded up. If not specified during creation, a value of 0 is used. One of MaxSurge and MaxUnavailable must be greater than 0.",
  ).nullish(),
});

const AgentPoolProperties = z.looseObject({
  "administratorConfiguration": AdministratorConfiguration.describe(
    "The administrator credentials to be used for the nodes in this agent pool.",
  ).nullish(),
  "agentOptions": AgentOptions.describe(
    "The configurations that will be applied to each agent in this agent pool.",
  ).nullish(),
  "attachedNetworkConfiguration": AttachedNetworkConfiguration.describe(
    "The configuration of networks being attached to the agent pool for use by the workloads that run on this Kubernetes cluster.",
  ).nullish(),
  "availabilityZones": z.array(z.string()).describe(
    "The list of availability zones of the Network Cloud cluster used for the provisioning of nodes in this agent pool. If not specified, all availability zones will be used.",
  ).nullish(),
  "count": z.number().int().describe(
    "The number of virtual machines that use this configuration.",
  ).nullish(),
  "labels": z.array(KubernetesLabel).describe(
    "The labels applied to the nodes in this agent pool.",
  ).nullish(),
  "mode": z.string().describe(
    "The selection of how this agent pool is utilized, either as a system pool or a user pool. System pools run the features and critical services for the Kubernetes Cluster, while user pools are dedicated to user workloads. Every Kubernetes cluster must contain at least one system node pool with at least one node.",
  ).nullish(),
  "taints": z.array(KubernetesLabel).describe(
    "The taints applied to the nodes in this agent pool.",
  ).nullish(),
  "upgradeSettings": AgentPoolUpgradeSettings.describe(
    "The configuration of the agent pool.",
  ).nullish(),
  "vmSkuName": z.string().describe(
    "The name of the VM SKU that determines the size of resources allocated for node VMs.",
  ).nullish(),
  "detailedStatus": z.string().describe("The current status of the agent pool.")
    .nullish(),
  "detailedStatusMessage": z.string().describe(
    "The descriptive message about the current detailed status.",
  ).nullish(),
  "kubernetesVersion": z.string().describe(
    "The Kubernetes version running in this agent pool.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the agent pool.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const AgentPool = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Kubernetes cluster agent pool.")
    .nullish(),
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
  "properties": AgentPoolProperties.describe(
    "The list of the resource properties.",
  ).nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AgentPoolPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AgentPoolPatchPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
  "kubernetesClusterName": z.string().describe(
    "Path parameter kubernetesClusterName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the kubernetes-cluster-agent-pool (path parameter agentPoolName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "administratorConfiguration": z.object({
      "adminUsername": z.string().describe(
        "The user name for the administrator that will be applied to the operating systems that run Kubernetes nodes. If not supplied, a user name will be chosen by the service. Set at create; cannot change.",
      ).nullish(),
      "sshPublicKeys": z.array(SshPublicKeyInput).describe(
        "The SSH configuration for the operating systems that run the nodes in the Kubernetes cluster. In some cases, specification of public keys may be required to produce a working environment. Set at create; cannot change.",
      ).nullish(),
    }).describe(
      "The administrator credentials to be used for the nodes in this agent pool. Set at create; cannot change.",
    ).nullish(),
    "agentOptions": AgentOptionsInput.describe(
      "The configurations that will be applied to each agent in this agent pool. Set at create; cannot change.",
    ).nullish(),
    "attachedNetworkConfiguration": AttachedNetworkConfigurationInput.describe(
      "The configuration of networks being attached to the agent pool for use by the workloads that run on this Kubernetes cluster. Set at create; cannot change.",
    ).nullish(),
    "availabilityZones": z.array(z.string()).describe(
      "The list of availability zones of the Network Cloud cluster used for the provisioning of nodes in this agent pool. If not specified, all availability zones will be used. Set at create; cannot change.",
    ).nullish(),
    "count": z.number().int().describe(
      "The number of virtual machines that use this configuration.",
    ).nullish(),
    "labels": z.array(KubernetesLabelInput).describe(
      "The labels applied to the nodes in this agent pool. Set at create; cannot change.",
    ).nullish(),
    "mode": z.string().describe(
      "The selection of how this agent pool is utilized, either as a system pool or a user pool. System pools run the features and critical services for the Kubernetes Cluster, while user pools are dedicated to user workloads. Every Kubernetes cluster must contain at least one system node pool with at least one node. Known values: System, User, NotApplicable. Set at create; cannot change.",
    ).nullish(),
    "taints": z.array(KubernetesLabelInput).describe(
      "The taints applied to the nodes in this agent pool. Set at create; cannot change.",
    ).nullish(),
    "upgradeSettings": AgentPoolUpgradeSettingsInput.describe(
      "The configuration of the agent pool.",
    ).nullish(),
    "vmSkuName": z.string().describe(
      "The name of the VM SKU that determines the size of resources allocated for node VMs. Set at create; cannot change.",
    ).nullish(),
  }).describe("The list of the resource properties.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetworkCloud/kubernetesClusters/agentPools. Registered at `@swamp/azure/networkcloud/kubernetes-cluster-agent-pool`. */
export const model = {
  type: "@swamp/azure/networkcloud/kubernetes-cluster-agent-pool",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.NetworkCloud/kubernetesClusters/agentPools as last read from Azure",
      schema: AgentPool,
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
        "A kubernetes-cluster-agent-pool found by list, named from its ARM ID",
      schema: AgentPool,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the kubernetes-cluster-agent-pool, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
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
        "Get properties of the provided Kubernetes cluster agent pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the kubernetes-cluster-agent-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Patch the properties of the provided Kubernetes cluster agent pool, or update the tags associated with the Kubernetes cluster agent pool. Properties and tag updates can be done independently.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the provided Kubernetes cluster agent pool.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List kubernetes-cluster-agent-pool resources; each is stored as an item named from its ARM ID. Operations: listByKubernetesCluster.",
      arguments: z.object({
        listOperation: z.enum(["listByKubernetesCluster"]).default(
          "listByKubernetesCluster",
        )
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The opaque token that the server returns to indicate where to continue listing resources from. This is used for paging through large result sets.",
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
