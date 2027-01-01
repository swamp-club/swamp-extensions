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

// Auto-generated extension model for @swamp/azure/redhatopenshift/hcp-open-shift-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RedHatOpenShift/hcpOpenShiftClusters.
 *
 * HCP cluster resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}",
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
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters",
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
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters",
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
  "requestAdminCredential": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}/requestAdminCredential",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "certificateSigningRequest",
        "wire": "certificateSigningRequest",
      },
    ],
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
  "revokeCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}/revokeCredentials",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RedHatOpenShift",
    "resourceType": "hcpOpenShiftClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "hcpOpenShiftClusterName": "name",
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
        "properties.ingress",
        "2026-10-01",
        null,
      ],
      [
        "properties.ingress.type",
        "2026-10-01",
        null,
      ],
      [
        "properties.platform.vnetIntegrationSubnetId",
        "2026-10-01",
        null,
      ],
      [
        "properties.platform.containerRegistry",
        "2026-10-01",
        null,
      ],
      [
        "properties.etcd.dataEncryption.customerManaged.kms.vaultName",
        "2026-10-01",
        null,
      ],
      [
        "properties.etcd.dataEncryption.customerManaged.kms.visibility",
        "2026-10-01",
        null,
      ],
      [
        "properties.etcd.dataEncryption.customerManaged.kms.activeKey.vaultName",
        null,
        "2026-10-01",
      ],
      [
        "properties.etcd.dataEncryption.customerManaged.kms.keyVaultType",
        "2026-10-01",
        null,
      ],
      [
        "properties.imageDigestMirrors",
        "2026-10-01",
        null,
      ],
      [
        "properties.cryptoRestrictions",
        "2026-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VersionProfileInput = z.object({
  "id": z.string().describe(
    "ID is the desired X.Y version of the cluster control plane.",
  ),
  "channelGroup": z.string().describe(
    "ChannelGroup is the name of the set to which this version belongs.\nEach version belongs to only a single set.\n\nIf not specified, the default value is 'stable'.\n\nThis property is intended to be updateable, but that support is not yet\ncomplete. Until then, changing this value after cluster creation is rejected.",
  ).nullish(),
});

const DnsProfileInput = z.object({
  "baseDomainPrefix": z.string().describe(
    'BaseDomainPrefix is the base domain prefix for the cluster ingress. It will be used to\nconfigure ingress in the cluster through the subdomain "BaseDomainPrefix.BaseDomain". Set at create; cannot change.',
  ).nullish(),
});

const NetworkProfileInput = z.object({
  "networkType": z.string().describe(
    "The main controller responsible for rendering the core networking components Known values: OVNKubernetes, Other. Set at create; cannot change.",
  ).nullish(),
  "podCidr": z.string().describe(
    "The CIDR of the pod IP addresses Set at create; cannot change.",
  ).nullish(),
  "serviceCidr": z.string().describe(
    "The CIDR block for assigned service IPs Set at create; cannot change.",
  ).nullish(),
  "machineCidr": z.string().describe(
    "The CIDR block from which to assign machine IP addresses Set at create; cannot change.",
  ).nullish(),
  "hostPrefix": z.number().int().describe(
    "Network host prefix Set at create; cannot change.",
  ).nullish(),
});

const ApiProfileInput = z.object({
  "visibility": z.string().describe(
    "The internet visibility of the OpenShift API server Known values: Public, Private. Set at create; cannot change.",
  ).nullish(),
  "authorizedCidrs": z.array(z.string()).describe(
    "The list of authorized IPv4 CIDR blocks allowed to access the API server. Maximum 500 entries.",
  ).nullish(),
});

const IngressProfileInput = z.object({
  "type": z.string().describe(
    "The type of the default cluster ingress. Known values: Public, Private, Disabled. Set at create; cannot change.",
  ).nullish(),
});

const UserAssignedIdentitiesProfileInput = z.object({
  "controlPlaneOperators": z.record(z.string(), z.string().nullable()).describe(
    "The set of Azure User-Assigned Managed Identities leveraged for the Control Plane\noperators of the cluster. The set of required managed identities is dependent on the\nCluster's OpenShift version.",
  ),
  "dataPlaneOperators": z.record(z.string(), z.string().nullable()).describe(
    "The set of Azure User-Assigned Managed Identities leveraged for the Data Plane\noperators of the cluster. The set of required managed identities is dependent on the\nCluster's OpenShift version.",
  ),
  "serviceManagedIdentity": z.string().describe(
    "Represents the information associated to an Azure User-Assigned Managed Identity whose\npurpose is to perform service level actions.",
  ),
});

const OperatorsAuthenticationProfileInput = z.object({
  "userAssignedIdentities": UserAssignedIdentitiesProfileInput.describe(
    "Represents the information related to Azure User-Assigned managed identities needed\nto perform Operators authentication based on Azure User-Assigned Managed Identities",
  ),
});

const ContainerRegistryProfileInput = z.object({
  "managedIdentity": z.string().describe(
    "The user-assigned managed identity used for container registry image pulls.",
  ).nullish(),
});

const PlatformProfileInput = z.object({
  "managedResourceGroup": z.string().describe(
    'The name of the resource group to put cluster resources in.\n\nIf not specified then a unique name is generated from the\nfollowing pattern\n\n"aro-hcp-" + clusterName + "-" + UUID\n\nwhere clusterName means the hcpOpenShiftClusters resource name\n(up to 45 characters) followed by a 16-byte universally unique\nidentifier per RFC 4122. Set at create; cannot change.',
  ).nullish(),
  "subnetId": z.string().describe(
    "The Azure resource ID of the worker subnet.\nNote that a subnet cannot be reused between ARO-HCP Clusters. Set at create; cannot change.",
  ),
  "vnetIntegrationSubnetId": z.string().describe(
    "The Azure resource ID of a subnet that enables direct,\nprivate network connectivity between the hosted control plane\nand your cluster's nodes. This subnet must be dedicated to ARO HCP\nand cannot be shared with the cluster subnet or any node pool subnets. Set at create; cannot change.",
  ),
  "outboundType": z.string().describe(
    "The core outgoing configuration Known values: LoadBalancer. Set at create; cannot change.",
  ).nullish(),
  "networkSecurityGroupId": z.string().describe(
    "ResourceId for the NSG (network security group) attached to the cluster subnet\n\nNote that NSGs cannot be reused for other ARO-HCP clusters. Set at create; cannot change.",
  ),
  "operatorsAuthentication": OperatorsAuthenticationProfileInput.describe(
    "The configuration that the operators of the cluster have to authenticate to Azure",
  ),
  "containerRegistry": ContainerRegistryProfileInput.describe(
    "Azure Container Registry configuration for authenticating image pulls\non the cluster's worker nodes.",
  ).nullish(),
});

const ClusterAutoscalingProfileInput = z.object({
  "maxNodesTotal": z.number().int().describe(
    "maxNodesTotal is the maximum allowable number of nodes. The autoscaler will not grow the cluster beyond this number.\nIf omitted, the autoscaler will not have a maximum limit.",
  ).nullish(),
  "maxPodGracePeriodSeconds": z.number().int().describe(
    "maxPodGracePeriodSeconds is the maximum amount of time in seconds to wait for graceful pod termination before scaling down a NodePool.\nThe default is 600 seconds.",
  ).nullish(),
  "maxNodeProvisionTimeSeconds": z.number().int().describe(
    "maxNodeProvisionTimeSeconds is the maximum time to wait for node provisioning before considering the\nprovisioning to be unsuccessful. The default is 900 seconds, or 15 minutes.",
  ).nullish(),
  "podPriorityThreshold": z.number().int().describe(
    'podPriorityThreshold enables users to schedule "best-effort" pods, which shouldn\'t trigger autoscaler actions,\nbut only run when there are spare resources available. The default is -10.\nSee the following for more details:\nhttps://github.com/kubernetes/autoscaler/blob/master/cluster-autoscaler/FAQ.md#how-does-cluster-autoscaler-work-with-pod-priority-and-preemption',
  ).nullish(),
});

const KmsKeyInput = z.object({
  "vaultName": z.string().describe(
    "vaultName is the name of the keyvault that contains the secret.",
  ),
  "name": z.string().describe(
    "name is the name of the keyvault key used for encryption/decryption. Set at create; cannot change.",
  ),
  "version": z.string().describe(
    "version contains the version of the key to use.",
  ),
});

const KmsEncryptionProfileInput = z.object({
  "vaultName": z.string().describe(
    "vaultName is the name of the keyvault that contains the secret. Set at create; cannot change.",
  ),
  "visibility": z.string().describe(
    "visibility of the keyvault that contains the secret. Known values: Public, Private. Set at create; cannot change.",
  ),
  "activeKey": KmsKeyInput.describe("The details of the active key."),
  "keyVaultType": z.string().describe(
    "The type of keyvault used for KMS encryption. Defaults to KeyVault when absent. Known values: KeyVault, ManagedHSM. Set at create; cannot change.",
  ).nullish(),
});

const CustomerManagedEncryptionProfileInput = z.object({
  "encryptionType": z.string().describe(
    'The encryption type used.\nBy default, "KMS" is used. Known values: KMS. Set at create; cannot change.',
  ).nullish(),
  "kms": KmsEncryptionProfileInput.describe(
    'The Key Management Service (KMS) encryption key details.\n\nRequired when encryptionType is "KMS".',
  ).nullish(),
});

const EtcdDataEncryptionProfileInput = z.object({
  "keyManagementMode": z.string().describe(
    "Specify the key management strategy used for the encryption key that encrypts the ETCD data. Known values: CustomerManaged, PlatformManaged. Set at create; cannot change.",
  ),
  "customerManaged": CustomerManagedEncryptionProfileInput.describe(
    'Specify customer managed encryption key details.\nRequired when keyManagementMode is "CustomerManaged".',
  ).nullish(),
});

const EtcdProfileInput = z.object({
  "dataEncryption": EtcdDataEncryptionProfileInput.describe(
    "ETCD Data Encryption settings.\nIf not specified platform managed keys are used.",
  ).nullish(),
});

const ImageDigestMirrorInput = z.object({
  "source": z.string().describe(
    "source matches the repository that users refer to, e.g. in image pull specifications.\nSetting source to a registry hostname, e.g. docker.io, quay.io, or registry.redhat.io,\nwill match the image pull specification of the corresponding registry.\n\nsource uses one of the following formats:\n* host[:port]\n* host[:port]/namespace[/namespace...]\n* host[:port]/namespace[/namespace...]/repo\n* [*.]host\n\nfor more information about the format, see:\nhttps://github.com/containers/image/blob/main/docs/containers-registries.conf.5.md#choosing-a-registry-toml-table",
  ),
  "mirrors": z.array(z.string()).describe(
    "mirrors is zero or more locations that may also contain the same images. No mirror will\nbe configured if not specified. Images can be pulled from these mirrors only if they are\nreferenced by their digests. The mirrored location is obtained by replacing the part of\nthe input reference that matches source by the mirrors entry, e.g. for\nregistry.redhat.io/product/repo reference, a (source, mirror) pair *.redhat.io,\nmirror.local/redhat causes a mirror.local/redhat/product/repo repository to be used.\n\nThe order of mirrors in this list is treated as the user's desired priority, while source\nis by default considered lower priority than all mirrors.\n\nIf no mirror is specified or all image pulls from the mirror list fail, the image will\ncontinue to be pulled from the repository in the pull spec.\n\nOther cluster configuration, including (but not limited to) other imageDigestMirrors\nobjects, may impact the exact order mirrors are contacted in, or some mirrors may be\ncontacted in parallel, so this should be considered a preference rather than a guarantee\nof ordering.\n\nmirrors uses one of the following formats:\n* host[:port]\n* host[:port]/namespace[/namespace...]\n* host[:port]/namespace[/namespace...]/repo\n\nfor more information about the format, see:\nhttps://github.com/containers/image/blob/main/docs/containers-registries.conf.5.md#choosing-a-registry-toml-table",
  ),
});

const ClusterImageRegistryProfileInput = z.object({
  "state": z.string().describe(
    "state indicates the desired ImageStream-backed cluster image registry installation mode.\nThis can only be set during cluster creation and cannot be changed after cluster creation.\nEnabled means the ImageStream-backed image registry will be run as pods on worker nodes in\nthe cluster. Disabled means the ImageStream-backed image registry will not be present in\nthe cluster. The default is Enabled. Known values: Enabled, Disabled. Set at create; cannot change.",
  ).nullish(),
});

const HcpOpenShiftClusterPropertiesInput = z.object({
  "version": VersionProfileInput.describe(
    "Version of the control plane components",
  ),
  "dns": DnsProfileInput.describe(
    "Cluster DNS configuration Set at create; cannot change.",
  ).nullish(),
  "network": NetworkProfileInput.describe(
    "Cluster network configuration Set at create; cannot change.",
  ).nullish(),
  "api": ApiProfileInput.describe("Shows the cluster API server profile")
    .nullish(),
  "ingress": IngressProfileInput.describe(
    "The cluster ingress configuration Set at create; cannot change.",
  ).nullish(),
  "platform": PlatformProfileInput.describe("Azure platform configuration"),
  "autoscaling": ClusterAutoscalingProfileInput.describe(
    "Configure ClusterAutoscaling .",
  ).nullish(),
  "etcd": EtcdProfileInput.describe("Configure ETCD.").nullish(),
  "imageDigestMirrors": z.array(ImageDigestMirrorInput).describe(
    "imageDigestMirrors is a set of rules to allow pulling images from a\nmirrored registry by using digest specifications.\n\nWARNING: Updating this array will redeploy all node pools in the cluster.",
  ).nullish(),
  "nodeDrainTimeoutMinutes": z.number().int().describe(
    "nodeDrainTimeoutMinutes is the grace period for how long Pod Disruption Budget-protected workloads will be\nrespected during any node draining operation. After this grace period, any workloads protected by Pod Disruption\nBudgets that have not been successfully drained from a node will be forcibly evicted. This is\nespecially relevant to cluster upgrades.\n\nValid values are in minutes and from 0 to 10080 minutes (1 week).\n0 means that the MachinePool can be drained without any time limitation.\n\nThis value is used as a default for all NodePools. It can be overridden\nby specifying nodeDrainTimeoutMinutes for a given NodePool",
  ).nullish(),
  "clusterImageRegistry": ClusterImageRegistryProfileInput.describe(
    "OpenShift internal image registry Set at create; cannot change.",
  ).nullish(),
  "cryptoRestrictions": z.string().describe(
    "Cryptographic restrictions for kernel and userspace libraries Known values: None, FIPS. Set at create; cannot change.",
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

const VersionProfileCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "channelGroup": z.string().nullish(),
});

const DnsProfileCreate: z.ZodType = z.object({
  "baseDomainPrefix": z.string().nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "networkType": z.string().nullish(),
  "podCidr": z.string().nullish(),
  "serviceCidr": z.string().nullish(),
  "machineCidr": z.string().nullish(),
  "hostPrefix": z.number().int().nullish(),
});

const ApiProfileCreate: z.ZodType = z.object({
  "visibility": z.string().nullish(),
  "authorizedCidrs": z.array(z.string()).nullish(),
});

const IngressProfileCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const UserAssignedIdentitiesProfileCreate: z.ZodType = z.object({
  "controlPlaneOperators": z.record(z.string(), z.string().nullable())
    .nullish(),
  "dataPlaneOperators": z.record(z.string(), z.string().nullable()).nullish(),
  "serviceManagedIdentity": z.string().nullish(),
});

const OperatorsAuthenticationProfileCreate: z.ZodType = z.object({
  "userAssignedIdentities": UserAssignedIdentitiesProfileCreate.nullish(),
});

const ContainerRegistryProfileCreate: z.ZodType = z.object({
  "managedIdentity": z.string().nullish(),
});

const PlatformProfileCreate: z.ZodType = z.object({
  "managedResourceGroup": z.string().nullish(),
  "subnetId": z.string().nullish(),
  "vnetIntegrationSubnetId": z.string().nullish(),
  "outboundType": z.string().nullish(),
  "networkSecurityGroupId": z.string().nullish(),
  "operatorsAuthentication": OperatorsAuthenticationProfileCreate.nullish(),
  "containerRegistry": ContainerRegistryProfileCreate.nullish(),
});

const ClusterAutoscalingProfileCreate: z.ZodType = z.object({
  "maxNodesTotal": z.number().int().nullish(),
  "maxPodGracePeriodSeconds": z.number().int().nullish(),
  "maxNodeProvisionTimeSeconds": z.number().int().nullish(),
  "podPriorityThreshold": z.number().int().nullish(),
});

const KmsKeyCreate: z.ZodType = z.object({
  "vaultName": z.string().nullish(),
  "name": z.string().nullish(),
  "version": z.string().nullish(),
});

const KmsEncryptionProfileCreate: z.ZodType = z.object({
  "vaultName": z.string().nullish(),
  "visibility": z.string().nullish(),
  "activeKey": KmsKeyCreate.nullish(),
  "keyVaultType": z.string().nullish(),
});

const CustomerManagedEncryptionProfileCreate: z.ZodType = z.object({
  "encryptionType": z.string().nullish(),
  "kms": KmsEncryptionProfileCreate.nullish(),
});

const EtcdDataEncryptionProfileCreate: z.ZodType = z.object({
  "keyManagementMode": z.string().nullish(),
  "customerManaged": CustomerManagedEncryptionProfileCreate.nullish(),
});

const EtcdProfileCreate: z.ZodType = z.object({
  "dataEncryption": EtcdDataEncryptionProfileCreate.nullish(),
});

const ImageDigestMirrorCreate: z.ZodType = z.object({
  "source": z.string().nullish(),
  "mirrors": z.array(z.string()).nullish(),
});

const ClusterImageRegistryProfileCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const HcpOpenShiftClusterPropertiesCreate: z.ZodType = z.object({
  "version": VersionProfileCreate.nullish(),
  "dns": DnsProfileCreate.nullish(),
  "network": NetworkProfileCreate.nullish(),
  "api": ApiProfileCreate.nullish(),
  "ingress": IngressProfileCreate.nullish(),
  "platform": PlatformProfileCreate.nullish(),
  "autoscaling": ClusterAutoscalingProfileCreate.nullish(),
  "etcd": EtcdProfileCreate.nullish(),
  "imageDigestMirrors": z.array(ImageDigestMirrorCreate).nullish(),
  "nodeDrainTimeoutMinutes": z.number().int().nullish(),
  "clusterImageRegistry": ClusterImageRegistryProfileCreate.nullish(),
  "cryptoRestrictions": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const VersionProfileUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "channelGroup": z.string().nullish(),
});

const ApiProfileUpdate: z.ZodType = z.object({
  "authorizedCidrs": z.array(z.string()).nullish(),
});

const UserAssignedIdentitiesProfileUpdate: z.ZodType = z.object({
  "controlPlaneOperators": z.record(z.string(), z.string().nullable())
    .nullish(),
  "dataPlaneOperators": z.record(z.string(), z.string().nullable()).nullish(),
  "serviceManagedIdentity": z.string().nullish(),
});

const OperatorsAuthenticationProfileUpdate: z.ZodType = z.object({
  "userAssignedIdentities": UserAssignedIdentitiesProfileUpdate.nullish(),
});

const ContainerRegistryProfileUpdate: z.ZodType = z.object({
  "managedIdentity": z.string().nullish(),
});

const PlatformProfileUpdate: z.ZodType = z.object({
  "operatorsAuthentication": OperatorsAuthenticationProfileUpdate.nullish(),
  "containerRegistry": ContainerRegistryProfileUpdate.nullish(),
});

const ClusterAutoscalingProfileUpdate: z.ZodType = z.object({
  "maxNodesTotal": z.number().int().nullish(),
  "maxPodGracePeriodSeconds": z.number().int().nullish(),
  "maxNodeProvisionTimeSeconds": z.number().int().nullish(),
  "podPriorityThreshold": z.number().int().nullish(),
});

const KmsKeyUpdate: z.ZodType = z.object({
  "vaultName": z.string().nullish(),
  "version": z.string().nullish(),
});

const KmsEncryptionProfileUpdate: z.ZodType = z.object({
  "activeKey": KmsKeyUpdate.nullish(),
});

const CustomerManagedEncryptionProfileUpdate: z.ZodType = z.object({
  "kms": KmsEncryptionProfileUpdate.nullish(),
});

const EtcdDataEncryptionProfileUpdate: z.ZodType = z.object({
  "customerManaged": CustomerManagedEncryptionProfileUpdate.nullish(),
});

const EtcdProfileUpdate: z.ZodType = z.object({
  "dataEncryption": EtcdDataEncryptionProfileUpdate.nullish(),
});

const ImageDigestMirrorUpdate: z.ZodType = z.object({
  "source": z.string().nullish(),
  "mirrors": z.array(z.string()).nullish(),
});

const HcpOpenShiftClusterPropertiesUpdate: z.ZodType = z.object({
  "version": VersionProfileUpdate.nullish(),
  "api": ApiProfileUpdate.nullish(),
  "platform": PlatformProfileUpdate.nullish(),
  "autoscaling": ClusterAutoscalingProfileUpdate.nullish(),
  "etcd": EtcdProfileUpdate.nullish(),
  "imageDigestMirrors": z.array(ImageDigestMirrorUpdate).nullish(),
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

const VersionProfile = z.looseObject({
  "id": z.string().describe(
    "ID is the desired X.Y version of the cluster control plane.",
  ).nullish(),
  "channelGroup": z.string().describe(
    "ChannelGroup is the name of the set to which this version belongs.\nEach version belongs to only a single set.\n\nIf not specified, the default value is 'stable'.\n\nThis property is intended to be updateable, but that support is not yet\ncomplete. Until then, changing this value after cluster creation is rejected.",
  ).nullish(),
});

const DnsProfile = z.looseObject({
  "baseDomain": z.string().describe(
    "BaseDomain is the base DNS domain of the cluster.",
  ).nullish(),
  "baseDomainPrefix": z.string().describe(
    'BaseDomainPrefix is the base domain prefix for the cluster ingress. It will be used to\nconfigure ingress in the cluster through the subdomain "BaseDomainPrefix.BaseDomain".',
  ).nullish(),
});

const NetworkProfile = z.looseObject({
  "networkType": z.string().describe(
    "The main controller responsible for rendering the core networking components",
  ).nullish(),
  "podCidr": z.string().describe("The CIDR of the pod IP addresses").nullish(),
  "serviceCidr": z.string().describe("The CIDR block for assigned service IPs")
    .nullish(),
  "machineCidr": z.string().describe(
    "The CIDR block from which to assign machine IP addresses",
  ).nullish(),
  "hostPrefix": z.number().int().describe("Network host prefix").nullish(),
});

const ConsoleProfile = z.looseObject({
  "url": z.string().describe("The cluster web console URL endpoint").nullish(),
});

const ApiProfile = z.looseObject({
  "url": z.string().describe("URL endpoint for the API server").nullish(),
  "visibility": z.string().describe(
    "The internet visibility of the OpenShift API server",
  ).nullish(),
  "authorizedCidrs": z.array(z.string()).describe(
    "The list of authorized IPv4 CIDR blocks allowed to access the API server. Maximum 500 entries.",
  ).nullish(),
});

const IngressProfile = z.looseObject({
  "type": z.string().describe("The type of the default cluster ingress.")
    .nullish(),
});

const UserAssignedIdentitiesProfile = z.looseObject({
  "controlPlaneOperators": z.record(z.string(), z.string().nullable()).describe(
    "The set of Azure User-Assigned Managed Identities leveraged for the Control Plane\noperators of the cluster. The set of required managed identities is dependent on the\nCluster's OpenShift version.",
  ).nullish(),
  "dataPlaneOperators": z.record(z.string(), z.string().nullable()).describe(
    "The set of Azure User-Assigned Managed Identities leveraged for the Data Plane\noperators of the cluster. The set of required managed identities is dependent on the\nCluster's OpenShift version.",
  ).nullish(),
  "serviceManagedIdentity": z.string().describe(
    "Represents the information associated to an Azure User-Assigned Managed Identity whose\npurpose is to perform service level actions.",
  ).nullish(),
});

const OperatorsAuthenticationProfile = z.looseObject({
  "userAssignedIdentities": UserAssignedIdentitiesProfile.describe(
    "Represents the information related to Azure User-Assigned managed identities needed\nto perform Operators authentication based on Azure User-Assigned Managed Identities",
  ).nullish(),
});

const ContainerRegistryProfile = z.looseObject({
  "managedIdentity": z.string().describe(
    "The user-assigned managed identity used for container registry image pulls.",
  ).nullish(),
});

const PlatformProfile = z.looseObject({
  "managedResourceGroup": z.string().describe(
    'The name of the resource group to put cluster resources in.\n\nIf not specified then a unique name is generated from the\nfollowing pattern\n\n"aro-hcp-" + clusterName + "-" + UUID\n\nwhere clusterName means the hcpOpenShiftClusters resource name\n(up to 45 characters) followed by a 16-byte universally unique\nidentifier per RFC 4122.',
  ).nullish(),
  "subnetId": z.string().describe(
    "The Azure resource ID of the worker subnet.\nNote that a subnet cannot be reused between ARO-HCP Clusters.",
  ).nullish(),
  "vnetIntegrationSubnetId": z.string().describe(
    "The Azure resource ID of a subnet that enables direct,\nprivate network connectivity between the hosted control plane\nand your cluster's nodes. This subnet must be dedicated to ARO HCP\nand cannot be shared with the cluster subnet or any node pool subnets.",
  ).nullish(),
  "outboundType": z.string().describe("The core outgoing configuration")
    .nullish(),
  "networkSecurityGroupId": z.string().describe(
    "ResourceId for the NSG (network security group) attached to the cluster subnet\n\nNote that NSGs cannot be reused for other ARO-HCP clusters.",
  ).nullish(),
  "operatorsAuthentication": OperatorsAuthenticationProfile.describe(
    "The configuration that the operators of the cluster have to authenticate to Azure",
  ).nullish(),
  "containerRegistry": ContainerRegistryProfile.describe(
    "Azure Container Registry configuration for authenticating image pulls\non the cluster's worker nodes.",
  ).nullish(),
  "issuerUrl": z.string().describe(
    "URL for the OIDC provider to be used for authentication\nto authenticate against user Azure cloud account",
  ).nullish(),
});

const ClusterAutoscalingProfile = z.looseObject({
  "maxNodesTotal": z.number().int().describe(
    "maxNodesTotal is the maximum allowable number of nodes. The autoscaler will not grow the cluster beyond this number.\nIf omitted, the autoscaler will not have a maximum limit.",
  ).nullish(),
  "maxPodGracePeriodSeconds": z.number().int().describe(
    "maxPodGracePeriodSeconds is the maximum amount of time in seconds to wait for graceful pod termination before scaling down a NodePool.\nThe default is 600 seconds.",
  ).nullish(),
  "maxNodeProvisionTimeSeconds": z.number().int().describe(
    "maxNodeProvisionTimeSeconds is the maximum time to wait for node provisioning before considering the\nprovisioning to be unsuccessful. The default is 900 seconds, or 15 minutes.",
  ).nullish(),
  "podPriorityThreshold": z.number().int().describe(
    'podPriorityThreshold enables users to schedule "best-effort" pods, which shouldn\'t trigger autoscaler actions,\nbut only run when there are spare resources available. The default is -10.\nSee the following for more details:\nhttps://github.com/kubernetes/autoscaler/blob/master/cluster-autoscaler/FAQ.md#how-does-cluster-autoscaler-work-with-pod-priority-and-preemption',
  ).nullish(),
});

const KmsKey = z.looseObject({
  "vaultName": z.string().describe(
    "vaultName is the name of the keyvault that contains the secret.",
  ).nullish(),
  "name": z.string().describe(
    "name is the name of the keyvault key used for encryption/decryption.",
  ).nullish(),
  "version": z.string().describe(
    "version contains the version of the key to use.",
  ).nullish(),
});

const KmsEncryptionProfile = z.looseObject({
  "vaultName": z.string().describe(
    "vaultName is the name of the keyvault that contains the secret.",
  ).nullish(),
  "visibility": z.string().describe(
    "visibility of the keyvault that contains the secret.",
  ).nullish(),
  "activeKey": KmsKey.describe("The details of the active key.").nullish(),
  "keyVaultType": z.string().describe(
    "The type of keyvault used for KMS encryption. Defaults to KeyVault when absent.",
  ).nullish(),
});

const CustomerManagedEncryptionProfile = z.looseObject({
  "encryptionType": z.string().describe(
    'The encryption type used.\nBy default, "KMS" is used.',
  ).nullish(),
  "kms": KmsEncryptionProfile.describe(
    'The Key Management Service (KMS) encryption key details.\n\nRequired when encryptionType is "KMS".',
  ).nullish(),
});

const EtcdDataEncryptionProfile = z.looseObject({
  "keyManagementMode": z.string().describe(
    "Specify the key management strategy used for the encryption key that encrypts the ETCD data.",
  ).nullish(),
  "customerManaged": CustomerManagedEncryptionProfile.describe(
    'Specify customer managed encryption key details.\nRequired when keyManagementMode is "CustomerManaged".',
  ).nullish(),
});

const EtcdProfile = z.looseObject({
  "dataEncryption": EtcdDataEncryptionProfile.describe(
    "ETCD Data Encryption settings.\nIf not specified platform managed keys are used.",
  ).nullish(),
});

const ImageDigestMirror = z.looseObject({
  "source": z.string().describe(
    "source matches the repository that users refer to, e.g. in image pull specifications.\nSetting source to a registry hostname, e.g. docker.io, quay.io, or registry.redhat.io,\nwill match the image pull specification of the corresponding registry.\n\nsource uses one of the following formats:\n* host[:port]\n* host[:port]/namespace[/namespace...]\n* host[:port]/namespace[/namespace...]/repo\n* [*.]host\n\nfor more information about the format, see:\nhttps://github.com/containers/image/blob/main/docs/containers-registries.conf.5.md#choosing-a-registry-toml-table",
  ).nullish(),
  "mirrors": z.array(z.string()).describe(
    "mirrors is zero or more locations that may also contain the same images. No mirror will\nbe configured if not specified. Images can be pulled from these mirrors only if they are\nreferenced by their digests. The mirrored location is obtained by replacing the part of\nthe input reference that matches source by the mirrors entry, e.g. for\nregistry.redhat.io/product/repo reference, a (source, mirror) pair *.redhat.io,\nmirror.local/redhat causes a mirror.local/redhat/product/repo repository to be used.\n\nThe order of mirrors in this list is treated as the user's desired priority, while source\nis by default considered lower priority than all mirrors.\n\nIf no mirror is specified or all image pulls from the mirror list fail, the image will\ncontinue to be pulled from the repository in the pull spec.\n\nOther cluster configuration, including (but not limited to) other imageDigestMirrors\nobjects, may impact the exact order mirrors are contacted in, or some mirrors may be\ncontacted in parallel, so this should be considered a preference rather than a guarantee\nof ordering.\n\nmirrors uses one of the following formats:\n* host[:port]\n* host[:port]/namespace[/namespace...]\n* host[:port]/namespace[/namespace...]/repo\n\nfor more information about the format, see:\nhttps://github.com/containers/image/blob/main/docs/containers-registries.conf.5.md#choosing-a-registry-toml-table",
  ).nullish(),
});

const ClusterImageRegistryProfile = z.looseObject({
  "state": z.string().describe(
    "state indicates the desired ImageStream-backed cluster image registry installation mode.\nThis can only be set during cluster creation and cannot be changed after cluster creation.\nEnabled means the ImageStream-backed image registry will be run as pods on worker nodes in\nthe cluster. Disabled means the ImageStream-backed image registry will not be present in\nthe cluster. The default is Enabled.",
  ).nullish(),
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

const ClusterActiveVersion = z.looseObject({
  "version": z.string().describe(
    "The version of the resource. Specified in major.minor, same as the input",
  ).nullish(),
});

const ClusterResourceStatus = z.looseObject({
  "conditions": z.array(Condition).describe("The conditions on the resource")
    .nullish(),
  "activeVersions": z.array(ClusterActiveVersion).describe(
    "The observed active versions of the cluster.\nDuring upgrades, both the previous and target versions may be\nactive simultaneously until the rollout completes, so this\narray can contain more than one entry. The ordering of entries\nhas no meaning.",
  ).nullish(),
});

const HcpOpenShiftClusterProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Accepted"),
    z.literal("Deleting"),
    z.literal("Provisioning"),
    z.literal("Updating"),
  ]).describe("The status of the last operation.").nullish(),
  "version": VersionProfile.describe("Version of the control plane components")
    .nullish(),
  "dns": DnsProfile.describe("Cluster DNS configuration").nullish(),
  "network": NetworkProfile.describe("Cluster network configuration").nullish(),
  "console": ConsoleProfile.describe(
    "Shows the cluster web console information",
  ).nullish(),
  "api": ApiProfile.describe("Shows the cluster API server profile").nullish(),
  "ingress": IngressProfile.describe("The cluster ingress configuration")
    .nullish(),
  "platform": PlatformProfile.describe("Azure platform configuration")
    .nullish(),
  "autoscaling": ClusterAutoscalingProfile.describe(
    "Configure ClusterAutoscaling .",
  ).nullish(),
  "etcd": EtcdProfile.describe("Configure ETCD.").nullish(),
  "imageDigestMirrors": z.array(ImageDigestMirror).describe(
    "imageDigestMirrors is a set of rules to allow pulling images from a\nmirrored registry by using digest specifications.\n\nWARNING: Updating this array will redeploy all node pools in the cluster.",
  ).nullish(),
  "nodeDrainTimeoutMinutes": z.number().int().describe(
    "nodeDrainTimeoutMinutes is the grace period for how long Pod Disruption Budget-protected workloads will be\nrespected during any node draining operation. After this grace period, any workloads protected by Pod Disruption\nBudgets that have not been successfully drained from a node will be forcibly evicted. This is\nespecially relevant to cluster upgrades.\n\nValid values are in minutes and from 0 to 10080 minutes (1 week).\n0 means that the MachinePool can be drained without any time limitation.\n\nThis value is used as a default for all NodePools. It can be overridden\nby specifying nodeDrainTimeoutMinutes for a given NodePool",
  ).nullish(),
  "clusterImageRegistry": ClusterImageRegistryProfile.describe(
    "OpenShift internal image registry",
  ).nullish(),
  "status": ClusterResourceStatus.describe("Status of the cluster resource")
    .nullish(),
  "cryptoRestrictions": z.string().describe(
    "Cryptographic restrictions for kernel and userspace libraries",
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

const HcpOpenShiftCluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the HcpOpenShiftCluster").nullish(),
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
  "properties": HcpOpenShiftClusterProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": HcpOpenShiftClusterPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": HcpOpenShiftClusterPropertiesUpdate.nullish(),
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
    "Name of the hcp-open-shift-cluster (path parameter hcpOpenShiftClusterName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": HcpOpenShiftClusterPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.RedHatOpenShift/hcpOpenShiftClusters. Registered at `@swamp/azure/redhatopenshift/hcp-open-shift-cluster`. */
export const model = {
  type: "@swamp/azure/redhatopenshift/hcp-open-shift-cluster",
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
        "Microsoft.RedHatOpenShift/hcpOpenShiftClusters as last read from Azure",
      schema: HcpOpenShiftCluster,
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
        "A hcp-open-shift-cluster found by list, named from its ARM ID",
      schema: HcpOpenShiftCluster,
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
        "Create the hcp-open-shift-cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a HcpOpenShiftCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the hcp-open-shift-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a HcpOpenShiftCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a HcpOpenShiftCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List hcp-open-shift-cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "requestAdminCredential": {
      description: "Request a temporary admin kubeconfig for the cluster",
      arguments: z.object({
        "certificateSigningRequest": z.string().describe(
          "PEM encoded certificate request",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["requestAdminCredential"],
          "requestAdminCredential",
          args,
          true,
          "secretResult",
        ),
    },
    "revokeCredentials": {
      description: "Revoke all credentials issued by requestAdminCredential",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["revokeCredentials"],
          "revokeCredentials",
          args,
          true,
        ),
    },
  },
};
