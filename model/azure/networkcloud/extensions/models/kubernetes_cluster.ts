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

// Auto-generated extension model for @swamp/azure/networkcloud/kubernetes-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetworkCloud/kubernetesClusters.
 *
 * KubernetesCluster represents the Kubernetes cluster hosted on Network Cloud.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters/{kubernetesClusterName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters/{kubernetesClusterName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters/{kubernetesClusterName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters/{kubernetesClusterName}",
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
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters",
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
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.NetworkCloud/kubernetesClusters",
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
  "restartNode": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters/{kubernetesClusterName}/restartNode",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "nodeName",
        "wire": "nodeName",
      },
    ],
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
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetworkCloud",
    "resourceType": "kubernetesClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters/{kubernetesClusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "kubernetesClusterName": "name",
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
        "properties.initialAgentPoolConfigurations[].upgradeSettings.drainTimeout",
        "2024-07-01",
        null,
      ],
      [
        "properties.initialAgentPoolConfigurations[].upgradeSettings.maxUnavailable",
        "2024-07-01",
        null,
      ],
      [
        "properties.networkConfiguration.l2ServiceLoadBalancerConfiguration",
        "2024-07-01",
        null,
      ],
      [
        "properties.networkConfiguration.l2ServiceLoadBalancerConfiguration.ipAddressPools",
        "2024-07-01",
        null,
      ],
      [
        "properties.networkConfiguration.l2ServiceLoadBalancerConfiguration.ipAddressPools[].addresses",
        "2024-07-01",
        null,
      ],
      [
        "properties.networkConfiguration.l2ServiceLoadBalancerConfiguration.ipAddressPools[].autoAssign",
        "2024-07-01",
        null,
      ],
      [
        "properties.networkConfiguration.l2ServiceLoadBalancerConfiguration.ipAddressPools[].name",
        "2024-07-01",
        null,
      ],
      [
        "properties.networkConfiguration.l2ServiceLoadBalancerConfiguration.ipAddressPools[].onlyUseHostIps",
        "2024-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AadConfigurationInput = z.object({
  "adminGroupObjectIds": z.array(z.string()).describe(
    "The list of Azure Active Directory group object IDs that will have an administrative role on the Kubernetes cluster. Set at create; cannot change.",
  ),
});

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

const ControlPlaneNodeConfigurationInput = z.object({
  "administratorConfiguration": AdministratorConfigurationInput.describe(
    "The administrator credentials to be used for the nodes in the control plane. Set at create; cannot change.",
  ).nullish(),
  "availabilityZones": z.array(z.string()).describe(
    "The list of availability zones of the Network Cloud cluster to be used for the provisioning of nodes in the control plane. If not specified, all availability zones will be used. Set at create; cannot change.",
  ).nullish(),
  "count": z.number().int().describe(
    "The number of virtual machines that use this configuration.",
  ),
  "vmSkuName": z.string().describe(
    "The name of the VM SKU supplied during creation. Set at create; cannot change.",
  ),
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

const InitialAgentPoolConfigurationInput = z.object({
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
  "name": z.string().describe(
    "The name that will be used for the agent pool resource representing this agent pool. Set at create; cannot change.",
  ),
});

const ManagedResourceGroupConfigurationInput = z.object({
  "location": z.string().describe(
    "The location of the managed resource group. If not specified, the location of the parent resource is chosen. Set at create; cannot change.",
  ).nullish(),
  "name": z.string().describe(
    "The name for the managed resource group. If not specified, the unique name is automatically generated. Set at create; cannot change.",
  ).nullish(),
});

const BgpAdvertisementInput = z.object({
  "advertiseToFabric": z.string().describe(
    "The indicator of if this advertisement is also made to the network fabric associated with the Network Cloud Cluster. This field is ignored if fabricPeeringEnabled is set to False. Known values: True, False. Set at create; cannot change.",
  ).nullish(),
  "communities": z.array(z.string()).describe(
    "The names of the BGP communities to be associated with the announcement, utilizing a BGP community string in 1234:1234 format. Set at create; cannot change.",
  ).nullish(),
  "ipAddressPools": z.array(z.string()).describe(
    "The names of the IP address pools associated with this announcement. Set at create; cannot change.",
  ),
  "peers": z.array(z.string()).describe(
    "The names of the BGP peers to limit this advertisement to. If no values are specified, all BGP peers will receive this advertisement. Set at create; cannot change.",
  ).nullish(),
});

const ServiceLoadBalancerBgpPeerInput = z.object({
  "bfdEnabled": z.string().describe(
    "The indicator of BFD enablement for this BgpPeer. Known values: True, False. Set at create; cannot change.",
  ).nullish(),
  "bgpMultiHop": z.string().describe(
    "The indicator to enable multi-hop peering support. Known values: True, False. Set at create; cannot change.",
  ).nullish(),
  "holdTime": z.string().describe(
    "Field Deprecated. The field was previously optional, now it will have no defined behavior and will be ignored. The requested BGP hold time value. This field uses ISO 8601 duration format, for example P1H. Set at create; cannot change.",
  ).nullish(),
  "keepAliveTime": z.string().describe(
    "Field Deprecated. The field was previously optional, now it will have no defined behavior and will be ignored. The requested BGP keepalive time value. This field uses ISO 8601 duration format, for example P1H. Set at create; cannot change.",
  ).nullish(),
  "myAsn": z.number().int().describe(
    "The autonomous system number used for the local end of the BGP session. Set at create; cannot change.",
  ).nullish(),
  "name": z.string().describe(
    "The name used to identify this BGP peer for association with a BGP advertisement. Set at create; cannot change.",
  ),
  "password": z.string().meta({ sensitive: true }).describe(
    "The authentication password for routers enforcing TCP MD5 authenticated sessions. Set at create; cannot change.",
  ).nullish(),
  "peerAddress": z.string().describe(
    "The IPv4 or IPv6 address used to connect this BGP session. Set at create; cannot change.",
  ),
  "peerAsn": z.number().int().describe(
    "The autonomous system number expected from the remote end of the BGP session. Set at create; cannot change.",
  ),
  "peerPort": z.number().int().describe(
    "The port used to connect this BGP session. Set at create; cannot change.",
  ).nullish(),
});

const IpAddressPoolInput = z.object({
  "addresses": z.array(z.string()).describe(
    "The list of IP address ranges. Each range can be a either a subnet in CIDR format or an explicit start-end range of IP addresses. For a BGP service load balancer configuration, only CIDR format is supported and excludes /32 (IPv4) and /128 (IPv6) prefixes. Set at create; cannot change.",
  ),
  "autoAssign": z.string().describe(
    "The indicator to determine if automatic allocation from the pool should occur. Known values: True, False. Set at create; cannot change.",
  ).nullish(),
  "name": z.string().describe(
    "The name used to identify this IP address pool for association with a BGP advertisement. Set at create; cannot change.",
  ),
  "onlyUseHostIps": z.string().describe(
    "The indicator to prevent the use of IP addresses ending with .0 and .255 for this pool. Enabling this option will only use IP addresses between .1 and .254 inclusive. Known values: True, False. Set at create; cannot change.",
  ).nullish(),
});

const BgpServiceLoadBalancerConfigurationInput = z.object({
  "bgpAdvertisements": z.array(BgpAdvertisementInput).describe(
    "The association of IP address pools to the communities and peers, allowing for announcement of IPs. Set at create; cannot change.",
  ).nullish(),
  "bgpPeers": z.array(ServiceLoadBalancerBgpPeerInput).describe(
    "The list of additional BgpPeer entities that the Kubernetes cluster will peer with. All peering must be explicitly defined. Set at create; cannot change.",
  ).nullish(),
  "fabricPeeringEnabled": z.string().describe(
    "The indicator to specify if the load balancer peers with the network fabric. Known values: True, False. Set at create; cannot change.",
  ).nullish(),
  "ipAddressPools": z.array(IpAddressPoolInput).describe(
    "The list of pools of IP addresses that can be allocated to load balancer services. Set at create; cannot change.",
  ).nullish(),
});

const L2ServiceLoadBalancerConfigurationInput = z.object({
  "ipAddressPools": z.array(IpAddressPoolInput).describe(
    "The list of pools of IP addresses that can be allocated to load balancer services. Set at create; cannot change.",
  ).nullish(),
});

const NetworkConfigurationInput = z.object({
  "attachedNetworkConfiguration": AttachedNetworkConfigurationInput.describe(
    "The configuration of networks being attached to the cluster for use by the workloads that run on this Kubernetes cluster. Set at create; cannot change.",
  ).nullish(),
  "bgpServiceLoadBalancerConfiguration":
    BgpServiceLoadBalancerConfigurationInput.describe(
      "The configuration of the BGP service load balancer for this Kubernetes cluster. A maximum of one service load balancer may be specified, either Layer 2 or BGP. Set at create; cannot change.",
    ).nullish(),
  "cloudServicesNetworkId": z.string().describe(
    "The resource ID of the associated Cloud Services network. Set at create; cannot change.",
  ),
  "cniNetworkId": z.string().describe(
    "The resource ID of the Layer 3 network that is used for creation of the Container Networking Interface network. Set at create; cannot change.",
  ),
  "dnsServiceIp": z.string().describe(
    "The IP address assigned to the Kubernetes DNS service. It must be within the Kubernetes service address range specified in service CIDR. Set at create; cannot change.",
  ).nullish(),
  "l2ServiceLoadBalancerConfiguration": L2ServiceLoadBalancerConfigurationInput
    .describe(
      "The configuration of the Layer 2 service load balancer for this Kubernetes cluster. A maximum of one service load balancer may be specified, either Layer 2 or BGP. Set at create; cannot change.",
    ).nullish(),
  "podCidrs": z.array(z.string()).describe(
    "The CIDR notation IP ranges from which to assign pod IPs. One IPv4 CIDR is expected for single-stack networking. Two CIDRs, one for each IP family (IPv4/IPv6), is expected for dual-stack networking. Set at create; cannot change.",
  ).nullish(),
  "serviceCidrs": z.array(z.string()).describe(
    "The CIDR notation IP ranges from which to assign service IPs. One IPv4 CIDR is expected for single-stack networking. Two CIDRs, one for each IP family (IPv4/IPv6), is expected for dual-stack networking. Set at create; cannot change.",
  ).nullish(),
});

const KubernetesClusterPropertiesInput = z.object({
  "aadConfiguration": AadConfigurationInput.describe(
    "The Azure Active Directory Integration properties. Set at create; cannot change.",
  ).nullish(),
  "administratorConfiguration": AdministratorConfigurationInput.describe(
    "The administrative credentials that will be applied to the control plane and agent pool nodes that do not specify their own values.",
  ).nullish(),
  "controlPlaneNodeConfiguration": ControlPlaneNodeConfigurationInput.describe(
    "The defining characteristics of the control plane for this Kubernetes Cluster.",
  ),
  "initialAgentPoolConfigurations": z.array(InitialAgentPoolConfigurationInput)
    .describe(
      "The agent pools that are created with this Kubernetes cluster for running critical system services and workloads. This data in this field is only used during creation, and the field will be empty following the creation of the Kubernetes Cluster. After creation, the management of agent pools is done using the agentPools sub-resource. Set at create; cannot change.",
    ),
  "kubernetesVersion": z.string().describe(
    "The Kubernetes version for this cluster.",
  ),
  "managedResourceGroupConfiguration": ManagedResourceGroupConfigurationInput
    .describe(
      "The configuration of the managed resource group associated with the resource.",
    ).nullish(),
  "networkConfiguration": NetworkConfigurationInput.describe(
    "The configuration of the Kubernetes cluster networking, including the attachment of networks that span the cluster. Set at create; cannot change.",
  ),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone, CustomLocation.",
  ),
});

const AadConfigurationCreate: z.ZodType = z.object({
  "adminGroupObjectIds": z.array(z.string()).nullish(),
});

const SshPublicKeyCreate: z.ZodType = z.object({
  "keyData": z.string().nullish(),
});

const AdministratorConfigurationCreate: z.ZodType = z.object({
  "adminUsername": z.string().nullish(),
  "sshPublicKeys": z.array(SshPublicKeyCreate).nullish(),
});

const ControlPlaneNodeConfigurationCreate: z.ZodType = z.object({
  "administratorConfiguration": AdministratorConfigurationCreate.nullish(),
  "availabilityZones": z.array(z.string()).nullish(),
  "count": z.number().int().nullish(),
  "vmSkuName": z.string().nullish(),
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

const InitialAgentPoolConfigurationCreate: z.ZodType = z.object({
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
  "name": z.string().nullish(),
});

const ManagedResourceGroupConfigurationCreate: z.ZodType = z.object({
  "location": z.string().nullish(),
  "name": z.string().nullish(),
});

const BgpAdvertisementCreate: z.ZodType = z.object({
  "advertiseToFabric": z.string().nullish(),
  "communities": z.array(z.string()).nullish(),
  "ipAddressPools": z.array(z.string()).nullish(),
  "peers": z.array(z.string()).nullish(),
});

const ServiceLoadBalancerBgpPeerCreate: z.ZodType = z.object({
  "bfdEnabled": z.string().nullish(),
  "bgpMultiHop": z.string().nullish(),
  "holdTime": z.string().nullish(),
  "keepAliveTime": z.string().nullish(),
  "myAsn": z.number().int().nullish(),
  "name": z.string().nullish(),
  "password": z.string().nullish(),
  "peerAddress": z.string().nullish(),
  "peerAsn": z.number().int().nullish(),
  "peerPort": z.number().int().nullish(),
});

const IpAddressPoolCreate: z.ZodType = z.object({
  "addresses": z.array(z.string()).nullish(),
  "autoAssign": z.string().nullish(),
  "name": z.string().nullish(),
  "onlyUseHostIps": z.string().nullish(),
});

const BgpServiceLoadBalancerConfigurationCreate: z.ZodType = z.object({
  "bgpAdvertisements": z.array(BgpAdvertisementCreate).nullish(),
  "bgpPeers": z.array(ServiceLoadBalancerBgpPeerCreate).nullish(),
  "fabricPeeringEnabled": z.string().nullish(),
  "ipAddressPools": z.array(IpAddressPoolCreate).nullish(),
});

const L2ServiceLoadBalancerConfigurationCreate: z.ZodType = z.object({
  "ipAddressPools": z.array(IpAddressPoolCreate).nullish(),
});

const NetworkConfigurationCreate: z.ZodType = z.object({
  "attachedNetworkConfiguration": AttachedNetworkConfigurationCreate.nullish(),
  "bgpServiceLoadBalancerConfiguration":
    BgpServiceLoadBalancerConfigurationCreate.nullish(),
  "cloudServicesNetworkId": z.string().nullish(),
  "cniNetworkId": z.string().nullish(),
  "dnsServiceIp": z.string().nullish(),
  "l2ServiceLoadBalancerConfiguration": L2ServiceLoadBalancerConfigurationCreate
    .nullish(),
  "podCidrs": z.array(z.string()).nullish(),
  "serviceCidrs": z.array(z.string()).nullish(),
});

const KubernetesClusterPropertiesCreate: z.ZodType = z.object({
  "aadConfiguration": AadConfigurationCreate.nullish(),
  "administratorConfiguration": AdministratorConfigurationCreate.nullish(),
  "controlPlaneNodeConfiguration": ControlPlaneNodeConfigurationCreate
    .nullish(),
  "initialAgentPoolConfigurations": z.array(InitialAgentPoolConfigurationCreate)
    .nullish(),
  "kubernetesVersion": z.string().nullish(),
  "managedResourceGroupConfiguration": ManagedResourceGroupConfigurationCreate
    .nullish(),
  "networkConfiguration": NetworkConfigurationCreate.nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const SshPublicKeyUpdate: z.ZodType = z.object({
  "keyData": z.string().nullish(),
});

const AdministratorConfigurationPatchUpdate: z.ZodType = z.object({
  "sshPublicKeys": z.array(SshPublicKeyUpdate).nullish(),
});

const ControlPlaneNodePatchConfigurationUpdate: z.ZodType = z.object({
  "administratorConfiguration": AdministratorConfigurationPatchUpdate.nullish(),
  "count": z.number().int().nullish(),
});

const KubernetesClusterPatchPropertiesUpdate: z.ZodType = z.object({
  "administratorConfiguration": AdministratorConfigurationPatchUpdate.nullish(),
  "controlPlaneNodeConfiguration": ControlPlaneNodePatchConfigurationUpdate
    .nullish(),
  "kubernetesVersion": z.string().nullish(),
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

const AadConfiguration = z.looseObject({
  "adminGroupObjectIds": z.array(z.string()).describe(
    "The list of Azure Active Directory group object IDs that will have an administrative role on the Kubernetes cluster.",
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

const ControlPlaneNodeConfiguration = z.looseObject({
  "administratorConfiguration": AdministratorConfiguration.describe(
    "The administrator credentials to be used for the nodes in the control plane.",
  ).nullish(),
  "availabilityZones": z.array(z.string()).describe(
    "The list of availability zones of the Network Cloud cluster to be used for the provisioning of nodes in the control plane. If not specified, all availability zones will be used.",
  ).nullish(),
  "count": z.number().int().describe(
    "The number of virtual machines that use this configuration.",
  ).nullish(),
  "vmSkuName": z.string().describe(
    "The name of the VM SKU supplied during creation.",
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

const InitialAgentPoolConfiguration = z.looseObject({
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
  "name": z.string().describe(
    "The name that will be used for the agent pool resource representing this agent pool.",
  ).nullish(),
});

const ManagedResourceGroupConfiguration = z.looseObject({
  "location": z.string().describe(
    "The location of the managed resource group. If not specified, the location of the parent resource is chosen.",
  ).nullish(),
  "name": z.string().describe(
    "The name for the managed resource group. If not specified, the unique name is automatically generated.",
  ).nullish(),
});

const BgpAdvertisement = z.looseObject({
  "advertiseToFabric": z.string().describe(
    "The indicator of if this advertisement is also made to the network fabric associated with the Network Cloud Cluster. This field is ignored if fabricPeeringEnabled is set to False.",
  ).nullish(),
  "communities": z.array(z.string()).describe(
    "The names of the BGP communities to be associated with the announcement, utilizing a BGP community string in 1234:1234 format.",
  ).nullish(),
  "ipAddressPools": z.array(z.string()).describe(
    "The names of the IP address pools associated with this announcement.",
  ).nullish(),
  "peers": z.array(z.string()).describe(
    "The names of the BGP peers to limit this advertisement to. If no values are specified, all BGP peers will receive this advertisement.",
  ).nullish(),
});

const ServiceLoadBalancerBgpPeer = z.looseObject({
  "bfdEnabled": z.string().describe(
    "The indicator of BFD enablement for this BgpPeer.",
  ).nullish(),
  "bgpMultiHop": z.string().describe(
    "The indicator to enable multi-hop peering support.",
  ).nullish(),
  "holdTime": z.string().describe(
    "Field Deprecated. The field was previously optional, now it will have no defined behavior and will be ignored. The requested BGP hold time value. This field uses ISO 8601 duration format, for example P1H.",
  ).nullish(),
  "keepAliveTime": z.string().describe(
    "Field Deprecated. The field was previously optional, now it will have no defined behavior and will be ignored. The requested BGP keepalive time value. This field uses ISO 8601 duration format, for example P1H.",
  ).nullish(),
  "myAsn": z.number().int().describe(
    "The autonomous system number used for the local end of the BGP session.",
  ).nullish(),
  "name": z.string().describe(
    "The name used to identify this BGP peer for association with a BGP advertisement.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The authentication password for routers enforcing TCP MD5 authenticated sessions.",
  ).nullish(),
  "peerAddress": z.string().describe(
    "The IPv4 or IPv6 address used to connect this BGP session.",
  ).nullish(),
  "peerAsn": z.number().int().describe(
    "The autonomous system number expected from the remote end of the BGP session.",
  ).nullish(),
  "peerPort": z.number().int().describe(
    "The port used to connect this BGP session.",
  ).nullish(),
});

const IpAddressPool = z.looseObject({
  "addresses": z.array(z.string()).describe(
    "The list of IP address ranges. Each range can be a either a subnet in CIDR format or an explicit start-end range of IP addresses. For a BGP service load balancer configuration, only CIDR format is supported and excludes /32 (IPv4) and /128 (IPv6) prefixes.",
  ).nullish(),
  "autoAssign": z.string().describe(
    "The indicator to determine if automatic allocation from the pool should occur.",
  ).nullish(),
  "name": z.string().describe(
    "The name used to identify this IP address pool for association with a BGP advertisement.",
  ).nullish(),
  "onlyUseHostIps": z.string().describe(
    "The indicator to prevent the use of IP addresses ending with .0 and .255 for this pool. Enabling this option will only use IP addresses between .1 and .254 inclusive.",
  ).nullish(),
});

const BgpServiceLoadBalancerConfiguration = z.looseObject({
  "bgpAdvertisements": z.array(BgpAdvertisement).describe(
    "The association of IP address pools to the communities and peers, allowing for announcement of IPs.",
  ).nullish(),
  "bgpPeers": z.array(ServiceLoadBalancerBgpPeer).describe(
    "The list of additional BgpPeer entities that the Kubernetes cluster will peer with. All peering must be explicitly defined.",
  ).nullish(),
  "fabricPeeringEnabled": z.string().describe(
    "The indicator to specify if the load balancer peers with the network fabric.",
  ).nullish(),
  "ipAddressPools": z.array(IpAddressPool).describe(
    "The list of pools of IP addresses that can be allocated to load balancer services.",
  ).nullish(),
});

const L2ServiceLoadBalancerConfiguration = z.looseObject({
  "ipAddressPools": z.array(IpAddressPool).describe(
    "The list of pools of IP addresses that can be allocated to load balancer services.",
  ).nullish(),
});

const NetworkConfiguration = z.looseObject({
  "attachedNetworkConfiguration": AttachedNetworkConfiguration.describe(
    "The configuration of networks being attached to the cluster for use by the workloads that run on this Kubernetes cluster.",
  ).nullish(),
  "bgpServiceLoadBalancerConfiguration": BgpServiceLoadBalancerConfiguration
    .describe(
      "The configuration of the BGP service load balancer for this Kubernetes cluster. A maximum of one service load balancer may be specified, either Layer 2 or BGP.",
    ).nullish(),
  "cloudServicesNetworkId": z.string().describe(
    "The resource ID of the associated Cloud Services network.",
  ).nullish(),
  "cniNetworkId": z.string().describe(
    "The resource ID of the Layer 3 network that is used for creation of the Container Networking Interface network.",
  ).nullish(),
  "dnsServiceIp": z.string().describe(
    "The IP address assigned to the Kubernetes DNS service. It must be within the Kubernetes service address range specified in service CIDR.",
  ).nullish(),
  "l2ServiceLoadBalancerConfiguration": L2ServiceLoadBalancerConfiguration
    .describe(
      "The configuration of the Layer 2 service load balancer for this Kubernetes cluster. A maximum of one service load balancer may be specified, either Layer 2 or BGP.",
    ).nullish(),
  "podCidrs": z.array(z.string()).describe(
    "The CIDR notation IP ranges from which to assign pod IPs. One IPv4 CIDR is expected for single-stack networking. Two CIDRs, one for each IP family (IPv4/IPv6), is expected for dual-stack networking.",
  ).nullish(),
  "serviceCidrs": z.array(z.string()).describe(
    "The CIDR notation IP ranges from which to assign service IPs. One IPv4 CIDR is expected for single-stack networking. Two CIDRs, one for each IP family (IPv4/IPv6), is expected for dual-stack networking.",
  ).nullish(),
});

const AvailableUpgrade = z.looseObject({
  "availabilityLifecycle": z.string().describe(
    "The version lifecycle indicator.",
  ).nullish(),
  "version": z.string().describe("The version available for upgrading.")
    .nullish(),
});

const FeatureStatus = z.looseObject({
  "detailedStatus": z.string().describe(
    "The status representing the state of this feature.",
  ).nullish(),
  "detailedStatusMessage": z.string().describe(
    "The descriptive message about the current detailed status.",
  ).nullish(),
  "name": z.string().describe("The name of the feature.").nullish(),
  "version": z.string().describe("The version of the feature.").nullish(),
});

const NetworkAttachment = z.looseObject({
  "attachedNetworkId": z.string().describe(
    "The resource ID of the associated network attached to the virtual machine. It can be one of cloudServicesNetwork, l3Network, l2Network or trunkedNetwork resources.",
  ).nullish(),
  "defaultGateway": z.string().describe(
    "The indicator of whether this is the default gateway. Only one of the attached networks (including the CloudServicesNetwork attachment) for a single machine may be specified as True.",
  ).nullish(),
  "ipAllocationMethod": z.string().describe(
    "The IP allocation mechanism for the virtual machine. Dynamic and Static are only valid for l3Network which may also specify Disabled. Otherwise, Disabled is the only permitted value.",
  ).nullish(),
  "ipv4Address": z.string().describe(
    "The IPv4 address of the virtual machine.  This field is used only if the attached network has IPAllocationType of IPV4 or DualStack.  If IPAllocationMethod is: Static - this field must contain a user specified IPv4 address from within the subnet specified in the attached network. Dynamic - this field is read-only, but will be populated with an address from within the subnet specified in the attached network. Disabled - this field will be empty.",
  ).nullish(),
  "ipv6Address": z.string().describe(
    "The IPv6 address of the virtual machine.  This field is used only if the attached network has IPAllocationType of IPV6 or DualStack.  If IPAllocationMethod is: Static - this field must contain an IPv6 address range from within the range specified in the attached network. Dynamic - this field is read-only, but will be populated with an range from within the subnet specified in the attached network. Disabled - this field will be empty.",
  ).nullish(),
  "macAddress": z.string().describe(
    "The MAC address of the interface for the virtual machine that corresponds to this network attachment.",
  ).nullish(),
  "networkAttachmentName": z.string().describe(
    "The associated network's interface name. If specified, the network attachment name has a maximum length of 15 characters and must be unique to this virtual machine. If the user doesn’t specify this value, the default interface name of the network resource will be used. For a CloudServicesNetwork resource, this name will be ignored.",
  ).nullish(),
});

const KubernetesClusterNode = z.looseObject({
  "agentPoolId": z.string().describe(
    "The resource ID of the agent pool that this node belongs to. This value is not represented on control plane nodes.",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "The availability zone this node is running within.",
  ).nullish(),
  "bareMetalMachineId": z.string().describe(
    "The resource ID of the bare metal machine that hosts this node.",
  ).nullish(),
  "cpuCores": z.number().int().describe(
    "The number of CPU cores configured for this node, derived from the VM SKU specified.",
  ).nullish(),
  "detailedStatus": z.string().describe("The detailed state of this node.")
    .nullish(),
  "detailedStatusMessage": z.string().describe(
    "The descriptive message about the current detailed status.",
  ).nullish(),
  "diskSizeGb": z.number().int().describe(
    "The size of the disk configured for this node. Allocations are measured in gibibytes.",
  ).nullish(),
  "image": z.string().describe("The machine image used to deploy this node.")
    .nullish(),
  "kubernetesVersion": z.string().describe(
    "The currently running version of Kubernetes and bundled features running on this node.",
  ).nullish(),
  "labels": z.array(KubernetesLabel).describe(
    "The list of labels on this node that have been assigned to the agent pool containing this node.",
  ).nullish(),
  "memorySizeGb": z.number().int().describe(
    "The amount of memory configured for this node, derived from the vm SKU specified. Allocations are measured in gibibytes.",
  ).nullish(),
  "mode": z.string().describe(
    "The mode of the agent pool containing this node. Not applicable for control plane nodes.",
  ).nullish(),
  "name": z.string().describe(
    "The name of this node, as realized in the Kubernetes cluster.",
  ).nullish(),
  "networkAttachments": z.array(NetworkAttachment).describe(
    "The NetworkAttachments made to this node.",
  ).nullish(),
  "powerState": z.string().describe("The power state of this node.").nullish(),
  "role": z.string().describe("The role of this node in the cluster.")
    .nullish(),
  "taints": z.array(KubernetesLabel).describe(
    "The list of taints that have been assigned to the agent pool containing this node.",
  ).nullish(),
  "vmSkuName": z.string().describe(
    "The VM SKU name that was used to create this cluster node.",
  ).nullish(),
});

const KubernetesClusterProperties = z.looseObject({
  "aadConfiguration": AadConfiguration.describe(
    "The Azure Active Directory Integration properties.",
  ).nullish(),
  "administratorConfiguration": AdministratorConfiguration.describe(
    "The administrative credentials that will be applied to the control plane and agent pool nodes that do not specify their own values.",
  ).nullish(),
  "controlPlaneNodeConfiguration": ControlPlaneNodeConfiguration.describe(
    "The defining characteristics of the control plane for this Kubernetes Cluster.",
  ).nullish(),
  "initialAgentPoolConfigurations": z.array(InitialAgentPoolConfiguration)
    .describe(
      "The agent pools that are created with this Kubernetes cluster for running critical system services and workloads. This data in this field is only used during creation, and the field will be empty following the creation of the Kubernetes Cluster. After creation, the management of agent pools is done using the agentPools sub-resource.",
    ).nullish(),
  "kubernetesVersion": z.string().describe(
    "The Kubernetes version for this cluster.",
  ).nullish(),
  "managedResourceGroupConfiguration": ManagedResourceGroupConfiguration
    .describe(
      "The configuration of the managed resource group associated with the resource.",
    ).nullish(),
  "networkConfiguration": NetworkConfiguration.describe(
    "The configuration of the Kubernetes cluster networking, including the attachment of networks that span the cluster.",
  ).nullish(),
  "attachedNetworkIds": z.array(z.string()).describe(
    "The full list of network resource IDs that are attached to this cluster, including those attached only to specific agent pools.",
  ).nullish(),
  "availableUpgrades": z.array(AvailableUpgrade).describe(
    "The list of versions that this Kubernetes cluster can be upgraded to.",
  ).nullish(),
  "clusterId": z.string().describe(
    "The resource ID of the Network Cloud cluster.",
  ).nullish(),
  "connectedClusterId": z.string().describe(
    "The resource ID of the connected cluster set up when this Kubernetes cluster is created.",
  ).nullish(),
  "controlPlaneKubernetesVersion": z.string().describe(
    "The current running version of Kubernetes on the control plane.",
  ).nullish(),
  "detailedStatus": z.string().describe(
    "The current status of the Kubernetes cluster.",
  ).nullish(),
  "detailedStatusMessage": z.string().describe(
    "The descriptive message about the current detailed status.",
  ).nullish(),
  "featureStatuses": z.array(FeatureStatus).describe(
    "The current feature settings.",
  ).nullish(),
  "nodes": z.array(KubernetesClusterNode).describe(
    "The details of the nodes in this cluster.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the Kubernetes cluster resource.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const KubernetesCluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Kubernetes cluster.").nullish(),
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
  "properties": KubernetesClusterProperties.describe(
    "The list of the resource properties.",
  ).nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the resource. This property is required when creating the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": KubernetesClusterPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": KubernetesClusterPatchPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties", "extendedLocation"];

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
    "Name of the kubernetes-cluster (path parameter kubernetesClusterName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "aadConfiguration": AadConfigurationInput.describe(
      "The Azure Active Directory Integration properties. Set at create; cannot change.",
    ).nullish(),
    "administratorConfiguration": z.object({
      "adminUsername": z.string().describe(
        "The user name for the administrator that will be applied to the operating systems that run Kubernetes nodes. If not supplied, a user name will be chosen by the service. Set at create; cannot change.",
      ).nullish(),
      "sshPublicKeys": z.array(SshPublicKeyInput).describe(
        "The SSH configuration for the operating systems that run the nodes in the Kubernetes cluster. In some cases, specification of public keys may be required to produce a working environment. Set at create; cannot change.",
      ).nullish(),
    }).describe(
      "The administrative credentials that will be applied to the control plane and agent pool nodes that do not specify their own values.",
    ).nullish(),
    "controlPlaneNodeConfiguration": z.object({
      "administratorConfiguration": z.object({
        "adminUsername": z.string().describe(
          "The user name for the administrator that will be applied to the operating systems that run Kubernetes nodes. If not supplied, a user name will be chosen by the service. Set at create; cannot change.",
        ).nullish(),
        "sshPublicKeys": z.array(SshPublicKeyInput).describe(
          "The SSH configuration for the operating systems that run the nodes in the Kubernetes cluster. In some cases, specification of public keys may be required to produce a working environment. Set at create; cannot change.",
        ).nullish(),
      }).describe(
        "The administrator credentials to be used for the nodes in the control plane. Set at create; cannot change.",
      ).nullish(),
      "availabilityZones": z.array(z.string()).describe(
        "The list of availability zones of the Network Cloud cluster to be used for the provisioning of nodes in the control plane. If not specified, all availability zones will be used. Set at create; cannot change.",
      ).nullish(),
      "count": z.number().int().describe(
        "The number of virtual machines that use this configuration.",
      ).nullish(),
      "vmSkuName": z.string().describe(
        "The name of the VM SKU supplied during creation. Set at create; cannot change.",
      ).nullish(),
    }).describe(
      "The defining characteristics of the control plane for this Kubernetes Cluster.",
    ).nullish(),
    "initialAgentPoolConfigurations": z.array(
      InitialAgentPoolConfigurationInput,
    ).describe(
      "The agent pools that are created with this Kubernetes cluster for running critical system services and workloads. This data in this field is only used during creation, and the field will be empty following the creation of the Kubernetes Cluster. After creation, the management of agent pools is done using the agentPools sub-resource. Set at create; cannot change.",
    ).nullish(),
    "kubernetesVersion": z.string().describe(
      "The Kubernetes version for this cluster.",
    ).nullish(),
    "managedResourceGroupConfiguration": ManagedResourceGroupConfigurationInput
      .describe(
        "The configuration of the managed resource group associated with the resource.",
      ).nullish(),
    "networkConfiguration": NetworkConfigurationInput.describe(
      "The configuration of the Kubernetes cluster networking, including the attachment of networks that span the cluster. Set at create; cannot change.",
    ).nullish(),
  }).describe("The list of the resource properties.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the resource. This property is required when creating the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetworkCloud/kubernetesClusters. Registered at `@swamp/azure/networkcloud/kubernetes-cluster`. */
export const model = {
  type: "@swamp/azure/networkcloud/kubernetes-cluster",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.NetworkCloud/kubernetesClusters as last read from Azure",
      schema: KubernetesCluster,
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
      description: "A kubernetes-cluster found by list, named from its ARM ID",
      schema: KubernetesCluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the kubernetes-cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Get properties of the provided the Kubernetes cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the kubernetes-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Patch the properties of the provided Kubernetes cluster, or update the tags associated with the Kubernetes cluster. Properties and tag updates can be done independently.",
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
      description: "Delete the provided Kubernetes cluster.",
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
        "List kubernetes-cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "restartNode": {
      description: "Restart a targeted node of a Kubernetes cluster.",
      arguments: z.object({
        "nodeName": z.string().describe("The name of the node to restart.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restartNode"],
          "restartNode",
          args,
          true,
        ),
    },
  },
};
