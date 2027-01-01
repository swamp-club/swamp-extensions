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

// Auto-generated extension model for @swamp/azure/hybridcontainerservice/provisioned-cluster-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridContainerService/provisionedClusterInstances.
 *
 * The provisioned cluster resource definition.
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
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{connectedClusterResourceUri}/providers/Microsoft.HybridContainerService/provisionedClusterInstances/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{connectedClusterResourceUri}/providers/Microsoft.HybridContainerService/provisionedClusterInstances/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{connectedClusterResourceUri}/providers/Microsoft.HybridContainerService/provisionedClusterInstances/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{connectedClusterResourceUri}/providers/Microsoft.HybridContainerService/provisionedClusterInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
  },
  "listUserKubeconfig": {
    "verb": "POST",
    "path":
      "/{connectedClusterResourceUri}/providers/Microsoft.HybridContainerService/provisionedClusterInstances/default/listUserKubeconfig",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
  },
  "listAdminKubeconfig": {
    "verb": "POST",
    "path":
      "/{connectedClusterResourceUri}/providers/Microsoft.HybridContainerService/provisionedClusterInstances/default/listAdminKubeconfig",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridContainerService",
    "resourceType": "provisionedClusterInstances",
    "instancePath":
      "/{connectedClusterResourceUri}/providers/Microsoft.HybridContainerService/provisionedClusterInstances/default",
    "pathParams": {
      "connectedClusterResourceUri": "connectedClusterResourceUri",
    },
    "knownApiVersions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties",
        "2024-01-01",
        null,
      ],
      [
        "properties.linuxProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.linuxProfile.ssh",
        "2024-01-01",
        null,
      ],
      [
        "properties.linuxProfile.ssh.publicKeys",
        "2024-01-01",
        null,
      ],
      [
        "properties.linuxProfile.ssh.publicKeys[].keyData",
        "2024-01-01",
        null,
      ],
      [
        "properties.controlPlane",
        "2024-01-01",
        null,
      ],
      [
        "properties.controlPlane.count",
        "2024-01-01",
        null,
      ],
      [
        "properties.controlPlane.vmSize",
        "2024-01-01",
        null,
      ],
      [
        "properties.controlPlane.controlPlaneEndpoint",
        "2024-01-01",
        null,
      ],
      [
        "properties.controlPlane.controlPlaneEndpoint.hostIP",
        "2024-01-01",
        null,
      ],
      [
        "properties.kubernetesVersion",
        "2024-01-01",
        null,
      ],
      [
        "properties.networkProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile.count",
        "2024-01-01",
        null,
      ],
      [
        "properties.networkProfile.networkPolicy",
        "2024-01-01",
        null,
      ],
      [
        "properties.networkProfile.podCidr",
        "2024-01-01",
        null,
      ],
      [
        "properties.storageProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.storageProfile.smbCsiDriver",
        "2024-01-01",
        null,
      ],
      [
        "properties.storageProfile.smbCsiDriver.enabled",
        "2024-01-01",
        null,
      ],
      [
        "properties.storageProfile.nfsCsiDriver",
        "2024-01-01",
        null,
      ],
      [
        "properties.storageProfile.nfsCsiDriver.enabled",
        "2024-01-01",
        null,
      ],
      [
        "properties.securityProfile",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.securityProfile.customCATrustCertificates",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.securityProfile.fipsImage",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.securityProfile.fipsImage.enabled",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.clusterVMAccessProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.clusterVMAccessProfile.authorizedIPRanges",
        "2024-01-01",
        null,
      ],
      [
        "properties.agentPoolProfiles",
        "2024-01-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].osType",
        "2024-01-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].osSKU",
        "2024-01-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].nodeLabels",
        "2024-01-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].nodeTaints",
        "2024-01-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].maxCount",
        "2024-01-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].minCount",
        "2024-01-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].enableAutoScaling",
        "2024-01-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].maxPods",
        "2024-01-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].count",
        "2024-01-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].vmSize",
        "2024-01-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].gpuCountPerNode",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].name",
        "2024-01-01",
        null,
      ],
      [
        "properties.cloudProviderProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.cloudProviderProfile.infraNetworkProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.cloudProviderProfile.infraNetworkProfile.vnetSubnetIds",
        "2024-01-01",
        null,
      ],
      [
        "properties.licenseProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.licenseProfile.azureHybridBenefit",
        "2024-01-01",
        null,
      ],
      [
        "properties.autoScalerProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.autoScalerProfile.balanceSimilarNodeGroups",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.autoScalerProfile.expander",
        "2024-01-01",
        null,
      ],
      [
        "properties.autoScalerProfile.maxEmptyBulkDelete",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.autoScalerProfile.maxGracefulTerminationSec",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.autoScalerProfile.maxNodeProvisionTime",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.autoScalerProfile.maxTotalUnreadyPercentage",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.autoScalerProfile.newPodScaleUpDelay",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.autoScalerProfile.okTotalUnreadyCount",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.autoScalerProfile.scanInterval",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.autoScalerProfile.scaleDownDelayAfterAdd",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.autoScalerProfile.scaleDownDelayAfterDelete",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.autoScalerProfile.scaleDownDelayAfterFailure",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.autoScalerProfile.scaleDownUnneededTime",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.autoScalerProfile.scaleDownUnreadyTime",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.autoScalerProfile.scaleDownUtilizationThreshold",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.autoScalerProfile.skipNodesWithLocalStorage",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.autoScalerProfile.skipNodesWithSystemPods",
        "2026-04-01-preview",
        null,
      ],
      [
        "extendedLocation",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const LinuxProfilePropertiesSshPublicKeysItemInput = z.object({
  "keyData": z.string().describe(
    "Certificate public key used to authenticate with VMs through SSH. The certificate must be in PEM format with or without headers.",
  ).nullish(),
});

const LinuxProfilePropertiesSshInput = z.object({
  "publicKeys": z.array(LinuxProfilePropertiesSshPublicKeysItemInput).describe(
    "The list of SSH public keys used to authenticate with VMs. A maximum of 1 key may be specified.",
  ).nullish(),
});

const LinuxProfilePropertiesInput = z.object({
  "ssh": LinuxProfilePropertiesSshInput.describe(
    "SSH configuration for VMs of the provisioned cluster.",
  ).nullish(),
});

const ControlPlaneProfileControlPlaneEndpointInput = z.object({
  "hostIP": z.string().describe("IP address of the Kubernetes API server")
    .nullish(),
});

const ControlPlaneProfileInput = z.object({
  "count": z.number().int().describe(
    "Number of control plane nodes. The default value is 1, and the count can be either 2 or odd numbers.",
  ).nullish(),
  "vmSize": z.string().describe("VM sku size of the control plane nodes")
    .nullish(),
  "controlPlaneEndpoint": ControlPlaneProfileControlPlaneEndpointInput.describe(
    "IP Address of the Kubernetes API server",
  ).nullish(),
});

const NetworkProfileLoadBalancerProfileInput = z.object({
  "count": z.number().int().describe(
    "Number of HA Proxy load balancer VMs. The default value is 0.",
  ).nullish(),
});

const NetworkProfileInput = z.object({
  "loadBalancerProfile": NetworkProfileLoadBalancerProfileInput.describe(
    "Profile of the HA Proxy load balancer.",
  ).nullish(),
  "networkPolicy": z.string().describe(
    "Network policy used for building Kubernetes network. Possible values include: 'calico'. Known values: calico, cilium.",
  ).nullish(),
  "podCidr": z.string().describe(
    "A CIDR notation IP Address range from which to assign pod IPs.",
  ).nullish(),
});

const StorageProfileSmbCSIDriverInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether to enable SMB CSI Driver. The default value is true.",
  ).nullish(),
});

const StorageProfileNfsCSIDriverInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether to enable NFS CSI Driver. The default value is true.",
  ).nullish(),
});

const StorageProfileInput = z.object({
  "smbCsiDriver": StorageProfileSmbCSIDriverInput.describe(
    "SMB CSI Driver settings for the storage profile.",
  ).nullish(),
  "nfsCsiDriver": StorageProfileNfsCSIDriverInput.describe(
    "NFS CSI Driver settings for the storage profile.",
  ).nullish(),
});

const SecurityProfileFipsImageInput = z.object({
  "enabled": z.boolean().describe("Indicates whether to enable FIPS image.")
    .nullish(),
});

const SecurityProfileInput = z.object({
  "customCATrustCertificates": z.array(z.string()).describe(
    "The list of base64 encoded certificate strings that will be added to the node trust store. At most 10 certificates can be provided.",
  ).nullish(),
  "fipsImage": SecurityProfileFipsImageInput.describe(
    "FIPS image settings for the security profile.",
  ).nullish(),
});

const ClusterVMAccessProfileInput = z.object({
  "authorizedIPRanges": z.string().describe(
    "IP Address or CIDR for SSH access to VMs in the provisioned cluster",
  ).nullish(),
});

const NamedAgentPoolProfileInput = z.object({
  "osType": z.string().describe(
    "The particular KubernetesVersion Image OS Type (Linux, Windows) Known values: Windows, Linux.",
  ).nullish(),
  "osSKU": z.string().describe(
    "Specifies the OS SKU used by the agent pool. The default is CBLMariner if OSType is Linux. The default is Windows2019 when OSType is Windows. Known values: CBLMariner, Windows2019, Windows2022.",
  ).nullish(),
  "nodeLabels": z.record(z.string(), z.string().nullable()).describe(
    "The node labels to be persisted across all nodes in agent pool.",
  ).nullish(),
  "nodeTaints": z.array(z.string()).describe(
    "Taints added to new nodes during node pool create and scale. For example, key=value:NoSchedule.",
  ).nullish(),
  "maxCount": z.number().int().describe(
    "The maximum number of nodes for auto-scaling",
  ).nullish(),
  "minCount": z.number().int().describe(
    "The minimum number of nodes for auto-scaling",
  ).nullish(),
  "enableAutoScaling": z.boolean().describe(
    "Whether to enable auto-scaler. Default value is false",
  ).nullish(),
  "maxPods": z.number().int().describe(
    "The maximum number of pods that can run on a node.",
  ).nullish(),
  "count": z.number().int().describe(
    "Number of nodes in the agent pool. The default value is 1.",
  ).nullish(),
  "vmSize": z.string().describe("The VM sku size of the agent pool node VMs.")
    .nullish(),
  "gpuCountPerNode": z.number().int().describe(
    "The number of gpus attached to a node.",
  ).nullish(),
  "name": z.string().describe(
    "Unique name of the default agent pool in the context of the provisioned cluster. Default value is <clusterName>-nodepool1",
  ).nullish(),
});

const CloudProviderProfileInfraNetworkProfileInput = z.object({
  "vnetSubnetIds": z.array(z.string()).describe(
    "List of ARM resource Ids (maximum 1) for the infrastructure network object e.g. /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/logicalNetworks/{logicalNetworkName}",
  ).nullish(),
});

const CloudProviderProfileInput = z.object({
  "infraNetworkProfile": CloudProviderProfileInfraNetworkProfileInput.describe(
    "The profile for the infrastructure networks used by the provisioned cluster",
  ).nullish(),
});

const ProvisionedClusterLicenseProfileInput = z.object({
  "azureHybridBenefit": z.string().describe(
    "Indicates whether Azure Hybrid Benefit is opted in. Default value is false Known values: True, False, NotApplicable.",
  ).nullish(),
});

const ProvisionedClusterPropertiesAutoScalerProfileInput = z.object({
  "balanceSimilarNodeGroups": z.string().describe(
    "Valid values are 'true' and 'false'",
  ).nullish(),
  "expander": z.string().describe(
    "If not specified, the default is 'random'. See [expanders](https://github.com/kubernetes/autoscaler/blob/master/cluster-autoscaler/FAQ.md#what-are-expanders) for more information. Known values: least-waste, most-pods, priority, random.",
  ).nullish(),
  "maxEmptyBulkDelete": z.string().describe("The default is 10.").nullish(),
  "maxGracefulTerminationSec": z.string().describe("The default is 600.")
    .nullish(),
  "maxNodeProvisionTime": z.string().describe(
    "The default is '15m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "maxTotalUnreadyPercentage": z.string().describe(
    "The default is 45. The maximum is 100 and the minimum is 0.",
  ).nullish(),
  "newPodScaleUpDelay": z.string().describe(
    "For scenarios like burst/batch scale where you don't want CA to act before the kubernetes scheduler could schedule all the pods, you can tell CA to ignore unscheduled pods before they're a certain age. The default is '0s'. Values must be an integer followed by a unit ('s' for seconds, 'm' for minutes, 'h' for hours, etc).",
  ).nullish(),
  "okTotalUnreadyCount": z.string().describe(
    "This must be an integer. The default is 3.",
  ).nullish(),
  "scanInterval": z.string().describe(
    "The default is '10'. Values must be an integer number of seconds.",
  ).nullish(),
  "scaleDownDelayAfterAdd": z.string().describe(
    "The default is '10m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scaleDownDelayAfterDelete": z.string().describe(
    "The default is the scan-interval. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scaleDownDelayAfterFailure": z.string().describe(
    "The default is '3m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scaleDownUnneededTime": z.string().describe(
    "The default is '10m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scaleDownUnreadyTime": z.string().describe(
    "The default is '20m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scaleDownUtilizationThreshold": z.string().describe("The default is '0.5'.")
    .nullish(),
  "skipNodesWithLocalStorage": z.string().describe("The default is true.")
    .nullish(),
  "skipNodesWithSystemPods": z.string().describe("The default is true.")
    .nullish(),
});

const ProvisionedClusterPropertiesInput = z.object({
  "linuxProfile": LinuxProfilePropertiesInput.describe(
    "The profile for Linux VMs in the provisioned cluster.",
  ).nullish(),
  "controlPlane": ControlPlaneProfileInput.describe(
    "The profile for control plane of the provisioned cluster.",
  ).nullish(),
  "kubernetesVersion": z.string().describe(
    "The version of Kubernetes in use by the provisioned cluster.",
  ).nullish(),
  "networkProfile": NetworkProfileInput.describe(
    "The network configuration profile for the provisioned cluster.",
  ).nullish(),
  "storageProfile": StorageProfileInput.describe(
    "The storage configuration profile for the provisioned cluster.",
  ).nullish(),
  "securityProfile": SecurityProfileInput.describe(
    "The security configuration profile for the provisioned cluster.",
  ).nullish(),
  "clusterVMAccessProfile": ClusterVMAccessProfileInput.describe(
    "The SSH restricted access profile for the VMs in the provisioned cluster.",
  ).nullish(),
  "agentPoolProfiles": z.array(NamedAgentPoolProfileInput).describe(
    "The agent pool properties for the provisioned cluster.",
  ).nullish(),
  "cloudProviderProfile": CloudProviderProfileInput.describe(
    "The profile for the underlying cloud infrastructure provider for the provisioned cluster.",
  ).nullish(),
  "licenseProfile": ProvisionedClusterLicenseProfileInput.describe(
    "The license profile of the provisioned cluster.",
  ).nullish(),
  "autoScalerProfile": ProvisionedClusterPropertiesAutoScalerProfileInput
    .describe(
      "Parameters to be applied to the cluster-autoscaler when auto scaling is enabled for the provisioned cluster.",
    ).nullish(),
});

const ExtendedLocationInput = z.object({
  "type": z.string().describe(
    "The extended location type. Allowed value: 'CustomLocation' Known values: CustomLocation.",
  ).nullish(),
  "name": z.string().describe("ARM Id of the extended location.").nullish(),
});

const LinuxProfilePropertiesSshPublicKeysItemCreate: z.ZodType = z.object({
  "keyData": z.string().nullish(),
});

const LinuxProfilePropertiesSshCreate: z.ZodType = z.object({
  "publicKeys": z.array(LinuxProfilePropertiesSshPublicKeysItemCreate)
    .nullish(),
});

const LinuxProfilePropertiesCreate: z.ZodType = z.object({
  "ssh": LinuxProfilePropertiesSshCreate.nullish(),
});

const ControlPlaneProfileControlPlaneEndpointCreate: z.ZodType = z.object({
  "hostIP": z.string().nullish(),
});

const ControlPlaneProfileCreate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
  "vmSize": z.string().nullish(),
  "controlPlaneEndpoint": ControlPlaneProfileControlPlaneEndpointCreate
    .nullish(),
});

const NetworkProfileLoadBalancerProfileCreate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "loadBalancerProfile": NetworkProfileLoadBalancerProfileCreate.nullish(),
  "networkPolicy": z.string().nullish(),
  "podCidr": z.string().nullish(),
});

const StorageProfileSmbCSIDriverCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const StorageProfileNfsCSIDriverCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const StorageProfileCreate: z.ZodType = z.object({
  "smbCsiDriver": StorageProfileSmbCSIDriverCreate.nullish(),
  "nfsCsiDriver": StorageProfileNfsCSIDriverCreate.nullish(),
});

const SecurityProfileFipsImageCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const SecurityProfileCreate: z.ZodType = z.object({
  "customCATrustCertificates": z.array(z.string()).nullish(),
  "fipsImage": SecurityProfileFipsImageCreate.nullish(),
});

const ClusterVMAccessProfileCreate: z.ZodType = z.object({
  "authorizedIPRanges": z.string().nullish(),
});

const NamedAgentPoolProfileCreate: z.ZodType = z.object({
  "osType": z.string().nullish(),
  "osSKU": z.string().nullish(),
  "nodeLabels": z.record(z.string(), z.string().nullable()).nullish(),
  "nodeTaints": z.array(z.string()).nullish(),
  "maxCount": z.number().int().nullish(),
  "minCount": z.number().int().nullish(),
  "enableAutoScaling": z.boolean().nullish(),
  "maxPods": z.number().int().nullish(),
  "count": z.number().int().nullish(),
  "vmSize": z.string().nullish(),
  "gpuCountPerNode": z.number().int().nullish(),
  "name": z.string().nullish(),
});

const CloudProviderProfileInfraNetworkProfileCreate: z.ZodType = z.object({
  "vnetSubnetIds": z.array(z.string()).nullish(),
});

const CloudProviderProfileCreate: z.ZodType = z.object({
  "infraNetworkProfile": CloudProviderProfileInfraNetworkProfileCreate
    .nullish(),
});

const ProvisionedClusterLicenseProfileCreate: z.ZodType = z.object({
  "azureHybridBenefit": z.string().nullish(),
});

const ProvisionedClusterPropertiesAutoScalerProfileCreate: z.ZodType = z.object(
  {
    "balanceSimilarNodeGroups": z.string().nullish(),
    "expander": z.string().nullish(),
    "maxEmptyBulkDelete": z.string().nullish(),
    "maxGracefulTerminationSec": z.string().nullish(),
    "maxNodeProvisionTime": z.string().nullish(),
    "maxTotalUnreadyPercentage": z.string().nullish(),
    "newPodScaleUpDelay": z.string().nullish(),
    "okTotalUnreadyCount": z.string().nullish(),
    "scanInterval": z.string().nullish(),
    "scaleDownDelayAfterAdd": z.string().nullish(),
    "scaleDownDelayAfterDelete": z.string().nullish(),
    "scaleDownDelayAfterFailure": z.string().nullish(),
    "scaleDownUnneededTime": z.string().nullish(),
    "scaleDownUnreadyTime": z.string().nullish(),
    "scaleDownUtilizationThreshold": z.string().nullish(),
    "skipNodesWithLocalStorage": z.string().nullish(),
    "skipNodesWithSystemPods": z.string().nullish(),
  },
);

const ProvisionedClusterPropertiesCreate: z.ZodType = z.object({
  "linuxProfile": LinuxProfilePropertiesCreate.nullish(),
  "controlPlane": ControlPlaneProfileCreate.nullish(),
  "kubernetesVersion": z.string().nullish(),
  "networkProfile": NetworkProfileCreate.nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "securityProfile": SecurityProfileCreate.nullish(),
  "clusterVMAccessProfile": ClusterVMAccessProfileCreate.nullish(),
  "agentPoolProfiles": z.array(NamedAgentPoolProfileCreate).nullish(),
  "cloudProviderProfile": CloudProviderProfileCreate.nullish(),
  "licenseProfile": ProvisionedClusterLicenseProfileCreate.nullish(),
  "autoScalerProfile": ProvisionedClusterPropertiesAutoScalerProfileCreate
    .nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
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

const LinuxProfilePropertiesSshPublicKeysItem = z.looseObject({
  "keyData": z.string().describe(
    "Certificate public key used to authenticate with VMs through SSH. The certificate must be in PEM format with or without headers.",
  ).nullish(),
});

const LinuxProfilePropertiesSsh = z.looseObject({
  "publicKeys": z.array(LinuxProfilePropertiesSshPublicKeysItem).describe(
    "The list of SSH public keys used to authenticate with VMs. A maximum of 1 key may be specified.",
  ).nullish(),
});

const LinuxProfileProperties = z.looseObject({
  "ssh": LinuxProfilePropertiesSsh.describe(
    "SSH configuration for VMs of the provisioned cluster.",
  ).nullish(),
});

const ControlPlaneProfileControlPlaneEndpoint = z.looseObject({
  "hostIP": z.string().describe("IP address of the Kubernetes API server")
    .nullish(),
});

const ControlPlaneProfile = z.looseObject({
  "count": z.number().int().describe(
    "Number of control plane nodes. The default value is 1, and the count can be either 2 or odd numbers.",
  ).nullish(),
  "vmSize": z.string().describe("VM sku size of the control plane nodes")
    .nullish(),
  "controlPlaneEndpoint": ControlPlaneProfileControlPlaneEndpoint.describe(
    "IP Address of the Kubernetes API server",
  ).nullish(),
});

const NetworkProfileLoadBalancerProfile = z.looseObject({
  "count": z.number().int().describe(
    "Number of HA Proxy load balancer VMs. The default value is 0.",
  ).nullish(),
});

const NetworkProfile = z.looseObject({
  "loadBalancerProfile": NetworkProfileLoadBalancerProfile.describe(
    "Profile of the HA Proxy load balancer.",
  ).nullish(),
  "networkPolicy": z.string().describe(
    "Network policy used for building Kubernetes network. Possible values include: 'calico'.",
  ).nullish(),
  "podCidr": z.string().describe(
    "A CIDR notation IP Address range from which to assign pod IPs.",
  ).nullish(),
});

const StorageProfileSmbCSIDriver = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether to enable SMB CSI Driver. The default value is true.",
  ).nullish(),
});

const StorageProfileNfsCSIDriver = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether to enable NFS CSI Driver. The default value is true.",
  ).nullish(),
});

const StorageProfile = z.looseObject({
  "smbCsiDriver": StorageProfileSmbCSIDriver.describe(
    "SMB CSI Driver settings for the storage profile.",
  ).nullish(),
  "nfsCsiDriver": StorageProfileNfsCSIDriver.describe(
    "NFS CSI Driver settings for the storage profile.",
  ).nullish(),
});

const SecurityProfileFipsImage = z.looseObject({
  "enabled": z.boolean().describe("Indicates whether to enable FIPS image.")
    .nullish(),
});

const SecurityProfile = z.looseObject({
  "customCATrustCertificates": z.array(z.string()).describe(
    "The list of base64 encoded certificate strings that will be added to the node trust store. At most 10 certificates can be provided.",
  ).nullish(),
  "fipsImage": SecurityProfileFipsImage.describe(
    "FIPS image settings for the security profile.",
  ).nullish(),
});

const ClusterVMAccessProfile = z.looseObject({
  "authorizedIPRanges": z.string().describe(
    "IP Address or CIDR for SSH access to VMs in the provisioned cluster",
  ).nullish(),
});

const NamedAgentPoolProfile = z.looseObject({
  "osType": z.string().describe(
    "The particular KubernetesVersion Image OS Type (Linux, Windows)",
  ).nullish(),
  "osSKU": z.string().describe(
    "Specifies the OS SKU used by the agent pool. The default is CBLMariner if OSType is Linux. The default is Windows2019 when OSType is Windows.",
  ).nullish(),
  "nodeLabels": z.record(z.string(), z.string().nullable()).describe(
    "The node labels to be persisted across all nodes in agent pool.",
  ).nullish(),
  "nodeTaints": z.array(z.string()).describe(
    "Taints added to new nodes during node pool create and scale. For example, key=value:NoSchedule.",
  ).nullish(),
  "maxCount": z.number().int().describe(
    "The maximum number of nodes for auto-scaling",
  ).nullish(),
  "minCount": z.number().int().describe(
    "The minimum number of nodes for auto-scaling",
  ).nullish(),
  "enableAutoScaling": z.boolean().describe(
    "Whether to enable auto-scaler. Default value is false",
  ).nullish(),
  "maxPods": z.number().int().describe(
    "The maximum number of pods that can run on a node.",
  ).nullish(),
  "count": z.number().int().describe(
    "Number of nodes in the agent pool. The default value is 1.",
  ).nullish(),
  "vmSize": z.string().describe("The VM sku size of the agent pool node VMs.")
    .nullish(),
  "kubernetesVersion": z.string().describe(
    "Version of Kubernetes in use by the agent pool. This is inherited from the kubernetesVersion of the provisioned cluster.",
  ).nullish(),
  "gpuCountPerNode": z.number().int().describe(
    "The number of gpus attached to a node.",
  ).nullish(),
  "name": z.string().describe(
    "Unique name of the default agent pool in the context of the provisioned cluster. Default value is <clusterName>-nodepool1",
  ).nullish(),
});

const CloudProviderProfileInfraNetworkProfile = z.looseObject({
  "vnetSubnetIds": z.array(z.string()).describe(
    "List of ARM resource Ids (maximum 1) for the infrastructure network object e.g. /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/logicalNetworks/{logicalNetworkName}",
  ).nullish(),
});

const CloudProviderProfile = z.looseObject({
  "infraNetworkProfile": CloudProviderProfileInfraNetworkProfile.describe(
    "The profile for the infrastructure networks used by the provisioned cluster",
  ).nullish(),
});

const AddonStatusProfile = z.looseObject({
  "name": z.string().describe("Name of the addon or component").nullish(),
  "phase": z.string().describe(
    "Observed phase of the addon or component on the provisioned cluster. Possible values include: 'pending', 'provisioning', 'provisioning {HelmChartInstalled}', 'provisioning {MSICertificateDownloaded}', 'provisioned', 'deleting', 'failed', 'upgrading'",
  ).nullish(),
  "ready": z.boolean().describe(
    "Indicates whether the addon or component is ready",
  ).nullish(),
  "errorMessage": z.string().describe(
    "Observed error message from the addon or component",
  ).nullish(),
});

const KeyRotationStatus = z.looseObject({
  "keyAdditionAt": z.string().describe(
    "Timestamp when the new key was added to the system.",
  ).nullish(),
  "nextScheduledRotation": z.string().describe(
    "Timestamp when the next scheduled key rotation will occur.",
  ).nullish(),
  "previousKeyExpiresAt": z.string().describe(
    "Timestamp for when old public key is rotated out. This breaks static tokens, which must be rotated before this deadline.",
  ).nullish(),
  "newKeyActivatedAt": z.string().describe(
    "Timestamp when the new key is activated and becomes the primary key.",
  ).nullish(),
  "state": z.string().describe(
    "The current state of the key rotation operation. Possible values include: 'Pending', 'Failed', 'Success'.",
  ).nullish(),
});

const FeaturesStatus = z.looseObject({
  "keyRotationStatus": KeyRotationStatus.describe(
    "The status of workload identity key rotation",
  ).nullish(),
});

const ProvisionedClusterPropertiesStatus = z.looseObject({
  "controlPlaneStatus": z.array(AddonStatusProfile).describe(
    "The detailed status of the provisioned cluster components including addons.",
  ).nullish(),
  "currentState": z.union([
    z.string(),
    z.string(),
    z.literal("Pending"),
    z.literal("Creating"),
    z.literal("Deleting"),
    z.literal("Updating"),
    z.literal("Upgrading"),
    z.literal("Accepted"),
  ]).describe("The current state of the provisioned cluster.").nullish(),
  "featuresStatus": FeaturesStatus.describe("The status of cluster features.")
    .nullish(),
  "errorMessage": z.string().describe(
    "Error messages during a provisioned cluster operation or steady state.",
  ).nullish(),
});

const ProvisionedClusterLicenseProfile = z.looseObject({
  "azureHybridBenefit": z.string().describe(
    "Indicates whether Azure Hybrid Benefit is opted in. Default value is false",
  ).nullish(),
});

const ProvisionedClusterPropertiesAutoScalerProfile = z.looseObject({
  "balanceSimilarNodeGroups": z.string().describe(
    "Valid values are 'true' and 'false'",
  ).nullish(),
  "expander": z.string().describe(
    "If not specified, the default is 'random'. See [expanders](https://github.com/kubernetes/autoscaler/blob/master/cluster-autoscaler/FAQ.md#what-are-expanders) for more information.",
  ).nullish(),
  "maxEmptyBulkDelete": z.string().describe("The default is 10.").nullish(),
  "maxGracefulTerminationSec": z.string().describe("The default is 600.")
    .nullish(),
  "maxNodeProvisionTime": z.string().describe(
    "The default is '15m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "maxTotalUnreadyPercentage": z.string().describe(
    "The default is 45. The maximum is 100 and the minimum is 0.",
  ).nullish(),
  "newPodScaleUpDelay": z.string().describe(
    "For scenarios like burst/batch scale where you don't want CA to act before the kubernetes scheduler could schedule all the pods, you can tell CA to ignore unscheduled pods before they're a certain age. The default is '0s'. Values must be an integer followed by a unit ('s' for seconds, 'm' for minutes, 'h' for hours, etc).",
  ).nullish(),
  "okTotalUnreadyCount": z.string().describe(
    "This must be an integer. The default is 3.",
  ).nullish(),
  "scanInterval": z.string().describe(
    "The default is '10'. Values must be an integer number of seconds.",
  ).nullish(),
  "scaleDownDelayAfterAdd": z.string().describe(
    "The default is '10m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scaleDownDelayAfterDelete": z.string().describe(
    "The default is the scan-interval. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scaleDownDelayAfterFailure": z.string().describe(
    "The default is '3m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scaleDownUnneededTime": z.string().describe(
    "The default is '10m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scaleDownUnreadyTime": z.string().describe(
    "The default is '20m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scaleDownUtilizationThreshold": z.string().describe("The default is '0.5'.")
    .nullish(),
  "skipNodesWithLocalStorage": z.string().describe("The default is true.")
    .nullish(),
  "skipNodesWithSystemPods": z.string().describe("The default is true.")
    .nullish(),
});

const ProvisionedClusterProperties = z.looseObject({
  "linuxProfile": LinuxProfileProperties.describe(
    "The profile for Linux VMs in the provisioned cluster.",
  ).nullish(),
  "controlPlane": ControlPlaneProfile.describe(
    "The profile for control plane of the provisioned cluster.",
  ).nullish(),
  "kubernetesVersion": z.string().describe(
    "The version of Kubernetes in use by the provisioned cluster.",
  ).nullish(),
  "networkProfile": NetworkProfile.describe(
    "The network configuration profile for the provisioned cluster.",
  ).nullish(),
  "storageProfile": StorageProfile.describe(
    "The storage configuration profile for the provisioned cluster.",
  ).nullish(),
  "securityProfile": SecurityProfile.describe(
    "The security configuration profile for the provisioned cluster.",
  ).nullish(),
  "clusterVMAccessProfile": ClusterVMAccessProfile.describe(
    "The SSH restricted access profile for the VMs in the provisioned cluster.",
  ).nullish(),
  "agentPoolProfiles": z.array(NamedAgentPoolProfile).describe(
    "The agent pool properties for the provisioned cluster.",
  ).nullish(),
  "cloudProviderProfile": CloudProviderProfile.describe(
    "The profile for the underlying cloud infrastructure provider for the provisioned cluster.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Pending"),
    z.literal("Creating"),
    z.literal("Deleting"),
    z.literal("Updating"),
    z.literal("Upgrading"),
    z.literal("Accepted"),
  ]).describe(
    "The status of the latest long running operation for the provisioned cluster.",
  ).nullish(),
  "status": ProvisionedClusterPropertiesStatus.describe(
    "The observed status of the provisioned cluster.",
  ).nullish(),
  "licenseProfile": ProvisionedClusterLicenseProfile.describe(
    "The license profile of the provisioned cluster.",
  ).nullish(),
  "autoScalerProfile": ProvisionedClusterPropertiesAutoScalerProfile.describe(
    "Parameters to be applied to the cluster-autoscaler when auto scaling is enabled for the provisioned cluster.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "type": z.string().describe(
    "The extended location type. Allowed value: 'CustomLocation'",
  ).nullish(),
  "name": z.string().describe("ARM Id of the extended location.").nullish(),
});

const ProvisionedCluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ProvisionedCluster").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ProvisionedClusterProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Extended location pointing to the underlying infrastructure",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ProvisionedClusterPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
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
  "connectedClusterResourceUri": z.string().describe(
    "Resource ID this provisioned-cluster-instance applies to (path parameter connectedClusterResourceUri).",
  ).optional(),
  "properties": ProvisionedClusterPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Extended location pointing to the underlying infrastructure",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HybridContainerService/provisionedClusterInstances. Registered at `@swamp/azure/hybridcontainerservice/provisioned-cluster-instance`. */
export const model = {
  type: "@swamp/azure/hybridcontainerservice/provisioned-cluster-instance",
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
        "Microsoft.HybridContainerService/provisionedClusterInstances as last read from Azure",
      schema: ProvisionedCluster,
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
        "A provisioned-cluster-instance found by list, named from its ARM ID",
      schema: ProvisionedCluster,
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
        "Create the provisioned-cluster-instance, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the provisioned cluster instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the provisioned-cluster-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the provisioned cluster instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List provisioned-cluster-instance resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "listUserKubeconfig": {
      description:
        "Lists the user credentials of the provisioned cluster (can only be used within private network)",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listUserKubeconfig"],
          "listUserKubeconfig",
          args,
          false,
          "secretResult",
        ),
    },
    "listAdminKubeconfig": {
      description:
        "Lists the admin credentials of the provisioned cluster (can only be used within private network)",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAdminKubeconfig"],
          "listAdminKubeconfig",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
