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

// Auto-generated extension model for @swamp/azure/gcpconnector/container-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.GcpConnector/containerClusters.
 *
 * A Microsoft.GCPConnector resource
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{resourceUri}/providers/Microsoft.GcpConnector/containerClusters/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.GcpConnector/containerClusters/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceUri}/providers/Microsoft.GcpConnector/containerClusters/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{resourceUri}/providers/Microsoft.GcpConnector/containerClusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.GcpConnector",
    "resourceType": "containerClusters",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.GcpConnector/containerClusters/default",
    "pathParams": {
      "resourceUri": "resourceUri",
    },
    "knownApiVersions": [
      "2027-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const HttpLoadBalancingInput = z.object({
  "disabled": z.boolean().describe(
    "Whether the HTTP Load Balancing addon is disabled",
  ).nullish(),
});

const HorizontalPodAutoscalingInput = z.object({
  "disabled": z.boolean().describe(
    "Whether the Horizontal Pod Autoscaling addon is disabled",
  ).nullish(),
});

const KubernetesDashboardInput = z.object({
  "disabled": z.boolean().describe(
    "Whether the Kubernetes Dashboard addon is disabled",
  ).nullish(),
});

const NetworkPolicyConfigInput = z.object({
  "disabled": z.boolean().describe(
    "Whether the Network Policy addon is disabled",
  ).nullish(),
});

const CloudRunConfigInput = z.object({
  "disabled": z.boolean().describe("Whether the Cloud Run addon is disabled")
    .nullish(),
  "loadBalancerType": z.string().describe(
    "The load balancer type for Cloud Run Known values: LOAD_BALANCER_TYPE_UNSPECIFIED, LOAD_BALANCER_TYPE_EXTERNAL, LOAD_BALANCER_TYPE_INTERNAL.",
  ).nullish(),
});

const DnsCacheConfigInput = z.object({
  "enabled": z.boolean().describe("Whether the DNS Cache addon is enabled")
    .nullish(),
});

const ConfigConnectorConfigInput = z.object({
  "enabled": z.boolean().describe(
    "Whether the Config Connector addon is enabled",
  ).nullish(),
});

const GcePersistentDiskCsiDriverConfigInput = z.object({
  "enabled": z.boolean().describe(
    "Whether the GCE Persistent Disk CSI Driver addon is enabled",
  ).nullish(),
});

const GcpFilestoreCsiDriverConfigInput = z.object({
  "enabled": z.boolean().describe(
    "Whether the GCP Filestore CSI Driver addon is enabled",
  ).nullish(),
});

const GkeBackupAgentConfigInput = z.object({
  "enabled": z.boolean().describe(
    "Whether the GKE Backup Agent addon is enabled",
  ).nullish(),
});

const GcsFuseCsiDriverConfigInput = z.object({
  "enabled": z.boolean().describe(
    "Whether the GCS Fuse CSI Driver addon is enabled",
  ).nullish(),
});

const StatefulHaConfigInput = z.object({
  "enabled": z.boolean().describe("Whether the Stateful HA addon is enabled")
    .nullish(),
});

const ParallelstoreCsiDriverConfigInput = z.object({
  "enabled": z.boolean().describe(
    "Whether the Parallelstore CSI Driver addon is enabled",
  ).nullish(),
});

const RayClusterLoggingConfigInput = z.object({
  "enabled": z.boolean().describe("Whether Ray cluster logging is enabled")
    .nullish(),
});

const RayClusterMonitoringConfigInput = z.object({
  "enabled": z.boolean().describe("Whether Ray cluster monitoring is enabled")
    .nullish(),
});

const RayOperatorConfigInput = z.object({
  "enabled": z.boolean().describe("Whether the Ray Operator addon is enabled")
    .nullish(),
  "rayClusterLoggingConfig": RayClusterLoggingConfigInput.describe(
    "Configuration for Ray logging",
  ).nullish(),
  "rayClusterMonitoringConfig": RayClusterMonitoringConfigInput.describe(
    "Configuration for Ray monitoring",
  ).nullish(),
});

const HighScaleCheckpointingConfigInput = z.object({
  "enabled": z.boolean().describe(
    "Whether the High Scale Checkpointing addon is enabled",
  ).nullish(),
});

const LustreCsiDriverConfigInput = z.object({
  "enabled": z.boolean().describe(
    "Whether the Lustre CSI Driver addon is enabled",
  ).nullish(),
});

const AddonsConfigInput = z.object({
  "httpLoadBalancing": HttpLoadBalancingInput.describe(
    "Configuration for the HTTP Load Balancing addon",
  ).nullish(),
  "horizontalPodAutoscaling": HorizontalPodAutoscalingInput.describe(
    "Configuration for the Horizontal Pod Autoscaling addon",
  ).nullish(),
  "kubernetesDashboard": KubernetesDashboardInput.describe(
    "Configuration for the Kubernetes Dashboard addon",
  ).nullish(),
  "networkPolicyConfig": NetworkPolicyConfigInput.describe(
    "Configuration for the Network Policy addon",
  ).nullish(),
  "cloudRunConfig": CloudRunConfigInput.describe(
    "Configuration for the Cloud Run addon",
  ).nullish(),
  "dnsCacheConfig": DnsCacheConfigInput.describe(
    "Configuration for the DNS Cache addon",
  ).nullish(),
  "configConnectorConfig": ConfigConnectorConfigInput.describe(
    "Configuration for the Config Connector addon",
  ).nullish(),
  "gcePersistentDiskCsiDriverConfig": GcePersistentDiskCsiDriverConfigInput
    .describe("Configuration for the GCE Persistent Disk CSI Driver addon")
    .nullish(),
  "gcpFilestoreCsiDriverConfig": GcpFilestoreCsiDriverConfigInput.describe(
    "Configuration for the GCP Filestore CSI Driver addon",
  ).nullish(),
  "gkeBackupAgentConfig": GkeBackupAgentConfigInput.describe(
    "Configuration for the GKE Backup Agent addon",
  ).nullish(),
  "gcsFuseCsiDriverConfig": GcsFuseCsiDriverConfigInput.describe(
    "Configuration for the GCS Fuse CSI Driver addon",
  ).nullish(),
  "statefulHaConfig": StatefulHaConfigInput.describe(
    "Configuration for the Stateful HA addon",
  ).nullish(),
  "parallelstoreCsiDriverConfig": ParallelstoreCsiDriverConfigInput.describe(
    "Configuration for the Parallelstore CSI Driver addon",
  ).nullish(),
  "rayOperatorConfig": RayOperatorConfigInput.describe(
    "Configuration for the Ray Operator addon",
  ).nullish(),
  "highScaleCheckpointingConfig": HighScaleCheckpointingConfigInput.describe(
    "Configuration for the High Scale Checkpointing addon",
  ).nullish(),
  "lustreCsiDriverConfig": LustreCsiDriverConfigInput.describe(
    "Configuration for the Lustre CSI Driver addon",
  ).nullish(),
});

const AuthenticatorGroupsConfigInput = z.object({
  "enabled": z.boolean().describe(
    "Whether Google Groups for RBAC and IAM are enabled",
  ).nullish(),
  "securityGroup": z.string().describe(
    "The name of the security group for the cluster",
  ).nullish(),
});

const AutopilotInput = z.object({
  "enabled": z.boolean().describe("Whether the cluster is an Autopilot cluster")
    .nullish(),
});

const ResourceLimitInput = z.object({
  "resourceType": z.string().describe("The type of the resource").nullish(),
  "minimum": z.string().describe(
    "Minimum amount of the resource in the cluster",
  ).nullish(),
  "maximum": z.string().describe(
    "Maximum amount of the resource in the cluster",
  ).nullish(),
});

const StandardRolloutPolicyInput = z.object({
  "batchNodeCount": z.number().int().describe(
    "Number of blue nodes to drain in a batch.",
  ).nullish(),
  "batchPercentage": z.number().describe(
    "Percentage of the blue pool nodes to drain in a batch.",
  ).nullish(),
  "batchSoakDuration": z.string().describe(
    "Soak time after each batch gets drained.",
  ).nullish(),
});

const BlueGreenSettingsInput = z.object({
  "nodePoolSoakDuration": z.string().describe(
    "Time needed after draining entire blue pool. After this period, blue pool will be cleaned up.",
  ).nullish(),
  "standardRolloutPolicy": StandardRolloutPolicyInput.describe(
    "Standard policy for the blue-green upgrade.",
  ).nullish(),
});

const UpgradeSettingsInput = z.object({
  "maxSurge": z.number().int().describe(
    "The maximum number of nodes that can be created beyond the current size of the node pool during the upgrade process.",
  ).nullish(),
  "maxUnavailable": z.number().int().describe(
    "The maximum number of nodes that can be simultaneously unavailable during the upgrade process.",
  ).nullish(),
  "strategy": z.string().describe(
    "Update strategy of the node pool. Known values: NODE_POOL_UPDATE_STRATEGY_UNSPECIFIED, BLUE_GREEN, SURGE, SHORT_LIVED.",
  ).nullish(),
  "blueGreenSettings": BlueGreenSettingsInput.describe(
    "Settings for blue-green upgrade.",
  ).nullish(),
});

const NodeManagementInput = z.object({
  "autoUpgrade": z.boolean().describe(
    "A flag that specifies whether node auto-upgrade is enabled.",
  ).nullish(),
  "autoRepair": z.boolean().describe(
    "A flag that specifies whether the node auto-repair is enabled.",
  ).nullish(),
});

const ShieldedInstanceConfigInput = z.object({
  "enableSecureBoot": z.boolean().describe(
    "Defines whether the instance has Secure Boot enabled",
  ).nullish(),
  "enableIntegrityMonitoring": z.boolean().describe(
    "Defines whether the instance has integrity monitoring enabled",
  ).nullish(),
});

const ResourceManagerTagsInput = z.object({
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "TagKeyId is the namespaced and unique ID of the tag key",
  ).nullish(),
});

const AutoprovisioningNodePoolDefaultsInput = z.object({
  "oauthScopes": z.array(z.string()).describe(
    "Scopes that are used by NAP when creating node pools",
  ).nullish(),
  "serviceAccount": z.string().describe(
    "The Google Cloud Platform Service Account to be used by the node VMs",
  ).nullish(),
  "upgradeSettings": UpgradeSettingsInput.describe(
    "Upgrade settings for NAP created node pools",
  ).nullish(),
  "management": NodeManagementInput.describe(
    "The node management for NAP created node pools",
  ).nullish(),
  "minCpuPlatform": z.string().describe(
    "Minimum CPU platform for NAP created node pools",
  ).nullish(),
  "diskSizeGb": z.string().describe("Size of the disk attached to each node")
    .nullish(),
  "diskType": z.string().describe("Type of the disk attached to each node")
    .nullish(),
  "shieldedInstanceConfig": ShieldedInstanceConfigInput.describe(
    "Shielded Instance options for NAP created node pools",
  ).nullish(),
  "bootDiskKmsKey": z.string().describe(
    "Boot disk KMS key for NAP created node pools",
  ).nullish(),
  "imageType": z.string().describe(
    "The image type to use for NAP created node pools",
  ).nullish(),
  "insecureKubeletReadonlyPortEnabled": z.boolean().describe(
    "Whether the nodes are preemptible or not",
  ).nullish(),
  "enableSpotInstances": z.boolean().describe(
    "Whether the nodes are created as spot VM instances or not",
  ).nullish(),
  "resourceLabels": z.record(z.string(), z.string().nullable()).describe(
    "Resource labels for NAP created node pools",
  ).nullish(),
  "resourceManagerTags": ResourceManagerTagsInput.describe(
    "Resource manager tags for NAP created node pools",
  ).nullish(),
});

const DefaultComputeClassConfigInput = z.object({
  "computeClass": z.string().describe(
    "The compute class to use for NAP created node pools Known values: COMPUTE_CLASS_UNSPECIFIED, PERFORMANCE, BALANCED, ARM64, MEMORY_OPTIMIZED.",
  ).nullish(),
});

const ClusterAutoscalingInput = z.object({
  "enableNodeAutoprovisioning": z.boolean().describe(
    "Enables automatic node pool creation and deletion",
  ).nullish(),
  "resourceLimits": z.array(ResourceLimitInput).describe(
    "Contains global constraints regarding minimum and maximum amount of resources in the cluster",
  ).nullish(),
  "autoscalingProfile": z.string().describe(
    "Defines the autoscaling behavior Known values: PROFILE_UNSPECIFIED, OPTIMIZE_UTILIZATION, BALANCED.",
  ).nullish(),
  "autoprovisioningNodePoolDefaults": AutoprovisioningNodePoolDefaultsInput
    .describe(
      "AutoprovisioningNodePoolDefaults contains defaults for a node pool created by NAP",
    ).nullish(),
  "autoprovisioningLocations": z.array(z.string()).describe(
    "The list of Google Compute Engine zones in which the NodePool's nodes can be created by NAP",
  ).nullish(),
  "defaultComputeClassConfig": DefaultComputeClassConfigInput.describe(
    "Default configuration for the Compute Class of the node pool",
  ).nullish(),
});

const BinaryAuthorizationInput = z.object({
  "enabled": z.boolean().describe(
    "Whether Binary Authorization is enabled for this cluster",
  ).nullish(),
  "evaluationMode": z.string().describe(
    "Mode of operation for Binary Authorization policy evaluation Known values: EVALUATION_MODE_UNSPECIFIED, DISABLED, PROJECT_SINGLETON_POLICY_ENFORCE.",
  ).nullish(),
});

const StatusConditionInput = z.object({
  "code": z.string().describe(
    "Machine-readable code indicating the condition state Known values: UNKNOWN, GCE_STOCKOUT, GKE_SERVICE_ACCOUNT_DELETED, GCE_QUOTA_EXCEEDED, SET_BY_OPERATOR, CLOUD_KMS_KEY_ERROR, CA_EXPIRING, NODE_SERVICE_ACCOUNT_MISSING_PERMISSIONS, CLOUD_KMS_KEY_DESTROYED.",
  ).nullish(),
  "message": z.string().describe(
    "Human-readable message indicating details about the condition",
  ).nullish(),
  "canonicalCode": z.string().describe(
    "Canonical code of the condition. Known values: OK, CANCELLED, UNKNOWN, INVALID_ARGUMENT, DEADLINE_EXCEEDED, NOT_FOUND, ALREADY_EXISTS, PERMISSION_DENIED, UNAUTHENTICATED, RESOURCE_EXHAUSTED, FAILED_PRECONDITION, ABORTED, OUT_OF_RANGE, UNIMPLEMENTED, INTERNAL, UNAVAILABLE, DATA_LOSS.",
  ).nullish(),
});

const ConfidentialNodesInput = z.object({
  "enabled": z.boolean().describe(
    "Whether Confidential Nodes feature is enabled for this cluster",
  ).nullish(),
  "confidentialInstanceType": z.string().describe(
    "The type of Confidential Compute offering used by the node pool Known values: CONFIDENTIAL_INSTANCE_TYPE_UNSPECIFIED, SEV, SEV_SNP, TDX.",
  ).nullish(),
});

const CostManagementConfigInput = z.object({
  "enabled": z.boolean().describe(
    "Whether the cost management feature is enabled",
  ).nullish(),
});

const OperationErrorInput = z.object({
  "code": z.string().describe("Error code").nullish(),
  "message": z.string().describe("Error message").nullish(),
  "timestamp": z.string().describe("Timestamp when the error occurred")
    .nullish(),
  "details": z.record(z.string(), z.string().nullable()).describe(
    "Additional details about the error",
  ).nullish(),
});

const DatabaseEncryptionInput = z.object({
  "keyName": z.string().describe(
    "Name of CloudKMS key to use for the encryption of secrets",
  ).nullish(),
  "state": z.string().describe(
    "Encryption state Known values: UNKNOWN, ENCRYPTED, DECRYPTED, ALL_OBJECTS_ENCRYPTION_ENABLED.",
  ).nullish(),
  "decryptionKeys": z.array(z.string()).describe(
    "List of decryption keys used for encryption",
  ).nullish(),
  "lastOperationErrors": z.array(OperationErrorInput).describe(
    "Errors that occurred during the last operation",
  ).nullish(),
  "currentState": z.string().describe(
    "Current state of the database encryption Known values: CURRENT_STATE_UNSPECIFIED, CURRENT_STATE_ENCRYPTED, CURRENT_STATE_DECRYPTED, CURRENT_STATE_ENCRYPTION_PENDING, CURRENT_STATE_ENCRYPTION_ERROR, CURRENT_STATE_DECRYPTION_PENDING, CURRENT_STATE_DECRYPTION_ERROR, CURRENT_STATE_ALL_OBJECTS_ENCRYPTION_ENABLED, CURRENT_STATE_ALL_OBJECTS_ENCRYPTION_PENDING, CURRENT_STATE_ALL_OBJECTS_ENCRYPTION_ERROR.",
  ).nullish(),
});

const MaxPodsConstraintInput = z.object({
  "maxPodsPerNode": z.string().describe(
    "The maximum number of pods that can run on a node",
  ).nullish(),
});

const K8sBetaApiConfigInput = z.object({
  "enableBetaApis": z.boolean().describe("Whether Beta APIs are enabled")
    .nullish(),
  "allowedBetaApis": z.array(z.string()).describe("List of allowed Beta APIs")
    .nullish(),
});

const EnterpriseConfigInput = z.object({
  "enableEnterpriseFeatures": z.boolean().describe(
    "Whether enterprise features are enabled",
  ).nullish(),
  "enterpriseProjectId": z.string().describe(
    "The enterprise project ID associated with this cluster",
  ).nullish(),
  "enterpriseTier": z.string().describe(
    "The enterprise tier level Known values: CLUSTER_TIER_UNSPECIFIED, STANDARD, ENTERPRISE.",
  ).nullish(),
});

const FleetInput = z.object({
  "project": z.string().describe(
    "The project number for the fleet host project",
  ).nullish(),
});

const IdentityServiceConfigInput = z.object({
  "enabled": z.boolean().describe(
    "Whether Identity Service is enabled for this cluster",
  ).nullish(),
});

const RangeInfoInput = z.object({
  "rangeName": z.string().describe("The name of the range.").nullish(),
  "utilization": z.number().describe("The utilization of the range.").nullish(),
});

const AdditionalPodRangesConfigInput = z.object({
  "podRangeInfo": z.array(RangeInfoInput).describe(
    "Output only. [Output only] Information for additional pod range.",
  ).nullish(),
  "podRangeNames": z.array(z.string()).describe(
    "Name for pod secondary ipv4 range which has the actual range defined ahead.",
  ).nullish(),
});

const PodCidrOverprovisionConfigInput = z.object({
  "disable": z.boolean().describe("Whether to disable pod CIDR overprovision.")
    .nullish(),
});

const IpAllocationPolicyInput = z.object({
  "additionalPodRangesConfig": AdditionalPodRangesConfigInput.describe(
    "Output only. [Output only] The additional pod ranges that are added to the cluster. These pod ranges can be used by new node pools to allocate pod IPs automatically. Once the range is removed it will not show up in IPAllocationPolicy.",
  ).nullish(),
  "clusterIpv4Cidr": z.string().describe(
    "This field is deprecated, use cluster_ipv4_cidr_block.",
  ).nullish(),
  "clusterIpv4CidrBlock": z.string().describe(
    "The IP address range for the cluster pod IPs. If this field is set, then `cluster.cluster_ipv4_cidr` must be left blank. This field is only applicable when `use_ip_aliases` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.",
  ).nullish(),
  "clusterSecondaryRangeName": z.string().describe(
    "The name of the secondary range to be used for the cluster CIDR block. The secondary range will be used for pod IP addresses. This must be an existing secondary range associated with the cluster subnetwork. This field is only applicable with use_ip_aliases is true and create_subnetwork is false.",
  ).nullish(),
  "createSubnetwork": z.boolean().describe(
    "Whether a new subnetwork will be created automatically for the cluster. This field is only applicable when `use_ip_aliases` is true.",
  ).nullish(),
  "defaultPodIpv4RangeUtilization": z.number().describe(
    "Output only. [Output only] The utilization of the cluster default IPv4 range for the pod. The ratio is Usage/[Total number of IPs in the secondary range], Usage=numNodes*numZones*podIPsPerNode.",
  ).nullish(),
  "ipv6AccessType": z.string().describe(
    "The ipv6 access type (internal or external) when create_subnetwork is true Known values: IPV6_ACCESS_TYPE_UNSPECIFIED, INTERNAL, EXTERNAL.",
  ).nullish(),
  "nodeIpv4Cidr": z.string().describe(
    "This field is deprecated, use node_ipv4_cidr_block.",
  ).nullish(),
  "nodeIpv4CidrBlock": z.string().describe(
    "The IP address range of the instance IPs in this cluster. This is applicable only if `create_subnetwork` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.",
  ).nullish(),
  "podCidrOverprovisionConfig": PodCidrOverprovisionConfigInput.describe(
    "[PRIVATE FIELD] Pod CIDR size overprovisioning config for the cluster. Pod CIDR size per node depends on max_pods_per_node. By default, the value of max_pods_per_node is doubled and then rounded off to next power of 2 to get the size of pod CIDR block per node. Example: max_pods_per_node of 30 would result in 64 IPs (/26). This config can disable the doubling of IPs (we still round off to next power of 2) Example: max_pods_per_node of 30 will result in 32 IPs (/27) when overprovisioning is disabled.",
  ).nullish(),
  "servicesIpv4Cidr": z.string().describe(
    "This field is deprecated, use services_ipv4_cidr_block.",
  ).nullish(),
  "servicesIpv4CidrBlock": z.string().describe(
    "The IP address range of the services IPs in this cluster. If blank, a range will be automatically chosen with the default size. This field is only applicable when `use_ip_aliases` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.",
  ).nullish(),
  "servicesIpv6CidrBlock": z.string().describe(
    "Output only. [Output only] The services IPv6 CIDR block for the cluster.",
  ).nullish(),
  "servicesSecondaryRangeName": z.string().describe(
    "The name of the secondary range to be used as for the services CIDR block. The secondary range will be used for service ClusterIPs. This must be an existing secondary range associated with the cluster subnetwork. This field is only applicable with use_ip_aliases is true and create_subnetwork is false.",
  ).nullish(),
  "stackType": z.string().describe(
    "The IP stack type of the cluster Known values: STACK_TYPE_UNSPECIFIED, IPV4, IPV4_IPV6.",
  ).nullish(),
  "subnetIpv6CidrBlock": z.string().describe(
    "Output only. [Output only] The subnet's IPv6 CIDR block used by nodes and pods.",
  ).nullish(),
  "subnetworkName": z.string().describe(
    "A custom subnetwork name to be used if `create_subnetwork` is true. If this field is empty, then an automatic name will be chosen for the new subnetwork.",
  ).nullish(),
  "tpuIpv4CidrBlock": z.string().describe(
    "The IP address range of the Cloud TPUs in this cluster. If unspecified, a range will be automatically chosen with the default size. This field is only applicable when `use_ip_aliases` is true. If unspecified, the range will use the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.",
  ).nullish(),
  "useIpAliases": z.boolean().describe(
    "Whether alias IPs will be used for pod IPs in the cluster. This is used in conjunction with use_routes. It cannot be true if use_routes is true. If both use_ip_aliases and use_routes are false, then the server picks the default IP allocation mode",
  ).nullish(),
  "useRoutes": z.boolean().describe(
    "Whether routes will be used for pod IPs in the cluster. This is used in conjunction with use_ip_aliases. It cannot be true if use_ip_aliases is true. If both use_ip_aliases and use_routes are false, then the server picks the default IP allocation mode",
  ).nullish(),
});

const LegacyAbacInput = z.object({
  "enabled": z.boolean().describe(
    "Whether the Legacy Authorization mode is enabled",
  ).nullish(),
  "provider": z.string().describe(
    "The provider of the legacy ABAC authorization mode",
  ).nullish(),
});

const LoggingComponentConfigInput = z.object({
  "enableComponents": z.array(z.string()).describe(
    "Select components to collect logs. An empty set would disable all logging.",
  ).nullish(),
});

const LoggingConfigInput = z.object({
  "componentConfig": LoggingComponentConfigInput.describe(
    "Logging components configuration",
  ).nullish(),
});

const DailyMaintenanceWindowInput = z.object({
  "startTime": z.string().describe("Time of day the maintenance window starts")
    .nullish(),
  "duration": z.string().describe("Duration of the maintenance window")
    .nullish(),
});

const TimeWindowInput = z.object({
  "startTime": z.string().describe("The start time of the time window")
    .nullish(),
  "endTime": z.string().describe("The end time of the time window").nullish(),
});

const RecurringTimeWindowInput = z.object({
  "window": TimeWindowInput.describe("The window of the first recurrence")
    .nullish(),
  "recurrence": z.string().describe("An RRULE for how this window recurs")
    .nullish(),
});

const MaintenanceExclusionOptionsInput = z.object({
  "scope": z.string().describe(
    "The scope of automatic upgrades to restrict Known values: NO_UPGRADES, NO_MINOR_UPGRADES, NO_MINOR_OR_NODE_UPGRADES.",
  ).nullish(),
});

const MaintenanceExclusionInput = z.object({
  "window": TimeWindowInput.describe(
    "The time window during which maintenance is excluded",
  ).nullish(),
  "exclusionOptions": MaintenanceExclusionOptionsInput.describe(
    "The scope of the exclusion",
  ).nullish(),
});

const MaintenanceWindowInput = z.object({
  "dailyMaintenanceWindow": DailyMaintenanceWindowInput.describe(
    "Daily maintenance window configuration",
  ).nullish(),
  "recurringWindow": RecurringTimeWindowInput.describe(
    "Recurring maintenance window configuration",
  ).nullish(),
  "maintenanceExclusions": z.record(
    z.string(),
    MaintenanceExclusionInput.nullable(),
  ).describe("Exceptions to maintenance window").nullish(),
});

const MaintenancePolicyInput = z.object({
  "window": MaintenanceWindowInput.describe(
    "Specifies the maintenance window for this cluster",
  ).nullish(),
  "resourceVersion": z.string().describe(
    "A hash identifying the version of this policy, so that updates to fields of the policy won't accidentally undo intermediate changes",
  ).nullish(),
});

const ClientCertificateConfigInput = z.object({
  "issueClientCertificate": z.boolean().describe("Issue a client certificate.")
    .nullish(),
});

const MasterAuthInput = z.object({
  "username": z.string().describe(
    "The username to use for HTTP basic authentication.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password to use for HTTP basic authentication.",
  ).nullish(),
  "clientCertificateConfig": ClientCertificateConfigInput.describe(
    "Configuration for client certificate authentication on the cluster.",
  ).nullish(),
  "clusterCaCertificate": z.string().describe(
    "Base64-encoded public certificate used as the root of trust for the cluster.",
  ).nullish(),
  "clientCertificate": z.string().describe(
    "Base64-encoded public certificate used by clients to authenticate to the cluster endpoint. Issued only if clientCertificateConfig is set.",
  ).nullish(),
  "clientKey": z.string().meta({ sensitive: true }).describe(
    "Base64-encoded private key used by clients to authenticate to the cluster endpoint.",
  ).nullish(),
});

const CidrBlockInput = z.object({
  "displayName": z.string().describe(
    "An optional field for users to identify CIDR blocks",
  ).nullish(),
  "cidrBlock": z.string().describe("The CIDR block in IPv4 or IPv6 format")
    .nullish(),
});

const MasterAuthorizedNetworksConfigInput = z.object({
  "enabled": z.boolean().describe(
    "Whether or not master authorized networks is enabled",
  ).nullish(),
  "cidrBlocks": z.array(CidrBlockInput).describe(
    "External networks that can access Kubernetes master through HTTPS",
  ).nullish(),
  "gcpPublicCidrsAccessEnabled": z.boolean().describe(
    "Whether access from Google Cloud public IP addresses is enabled",
  ).nullish(),
  "privateEndpointEnforcementEnabled": z.boolean().describe(
    "Whether private endpoint enforcement is enabled",
  ).nullish(),
});

const MeshCertificatesInput = z.object({
  "enableCertificates": z.boolean().describe(
    "Whether to enable certificates for service mesh",
  ).nullish(),
});

const MonitoringComponentConfigInput = z.object({
  "enableComponents": z.array(z.string()).describe(
    "Select components to collect metrics. An empty set would disable all monitoring.",
  ).nullish(),
});

const MonitoringConfigInput = z.object({
  "componentConfig": MonitoringComponentConfigInput.describe(
    "Monitoring components configuration",
  ).nullish(),
});

const DefaultSnatStatusInput = z.object({
  "disabled": z.boolean().describe("Whether SNAT is disabled").nullish(),
});

const DnsConfigInput = z.object({
  "dnsScope": z.string().describe(
    "DNS scope for the cluster Known values: DNS_SCOPE_UNSPECIFIED, CLUSTER_SCOPE, VPC_SCOPE.",
  ).nullish(),
  "customDnsEndpoint": z.string().describe(
    "Custom DNS endpoint for the cluster",
  ).nullish(),
  "additionalDnsSearchDomains": z.array(z.string()).describe(
    "Additional DNS search domains",
  ).nullish(),
});

const ServiceExternalIpsConfigInput = z.object({
  "enabled": z.boolean().describe(
    "Whether Services with ExternalIPs field are allowed or not.",
  ).nullish(),
});

const GatewayApiConfigInput = z.object({
  "channel": z.string().describe(
    "The Gateway API release channel to subscribe to Known values: CHANNEL_UNSPECIFIED, CHANNEL_DISABLED, CHANNEL_EXPERIMENTAL, CHANNEL_STANDARD.",
  ).nullish(),
});

const ClusterNetworkPerformanceConfigInput = z.object({
  "totalEgressBandwidthTier": z.string().describe(
    "Total egress bandwidth tier for the cluster Known values: TIER_UNSPECIFIED, TIER_1.",
  ).nullish(),
});

const NetworkConfigInput = z.object({
  "network": z.string().describe("Name of the Google Compute Engine network")
    .nullish(),
  "subnetwork": z.string().describe(
    "Name of the Google Compute Engine subnetwork",
  ).nullish(),
  "enableIntraNodeVisibility": z.boolean().describe(
    "Whether Intra-node visibility is enabled for this cluster",
  ).nullish(),
  "defaultSnatStatus": DefaultSnatStatusInput.describe(
    "Configuration for default SNAT status",
  ).nullish(),
  "enableL4ilbSubsetting": z.boolean().describe(
    "Whether L4ILB Subsetting is enabled for this cluster",
  ).nullish(),
  "datapathProvider": z.string().describe(
    "The datapath provider for this cluster Known values: DATAPATH_PROVIDER_UNSPECIFIED, LEGACY_DATAPATH, ADVANCED_DATAPATH.",
  ).nullish(),
  "privateIpv6GoogleAccess": z.string().describe(
    "Private IPv6 Google Access configuration Known values: PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED, PRIVATE_IPV6_GOOGLE_ACCESS_DISABLED, PRIVATE_IPV6_GOOGLE_ACCESS_TO_GOOGLE, PRIVATE_IPV6_GOOGLE_ACCESS_BIDIRECTIONAL.",
  ).nullish(),
  "dnsConfig": DnsConfigInput.describe("DNS configuration for the cluster")
    .nullish(),
  "serviceExternalIpsConfig": ServiceExternalIpsConfigInput.describe(
    "Configuration for external IPs on services",
  ).nullish(),
  "gatewayApiConfig": GatewayApiConfigInput.describe(
    "Gateway API configuration",
  ).nullish(),
  "enableMultiNetworking": z.boolean().describe(
    "Whether multi-networking is enabled for this cluster",
  ).nullish(),
  "networkPerformanceConfig": ClusterNetworkPerformanceConfigInput.describe(
    "Network performance configuration for the cluster",
  ).nullish(),
  "enableFqdnNetworkPolicy": z.boolean().describe(
    "Whether FQDN network policy is enabled",
  ).nullish(),
  "inTransitEncryptionConfig": z.string().describe(
    "In-transit encryption configuration Known values: IN_TRANSIT_ENCRYPTION_CONFIG_UNSPECIFIED, IN_TRANSIT_ENCRYPTION_DISABLED, IN_TRANSIT_ENCRYPTION_INTER_NODE_TRANSPARENT.",
  ).nullish(),
  "enableCiliumClusterwideNetworkPolicy": z.boolean().describe(
    "Whether Cilium cluster-wide network policy is enabled",
  ).nullish(),
  "defaultEnablePrivateNodes": z.boolean().describe(
    "Whether private nodes are enabled by default",
  ).nullish(),
  "disableL4LbFirewallReconciliation": z.boolean().describe(
    "Whether to disable L4 load balancer firewall reconciliation",
  ).nullish(),
});

const NetworkPolicyInput = z.object({
  "enabled": z.boolean().describe(
    "Whether network policy is enabled on the cluster",
  ).nullish(),
  "provider": z.string().describe(
    "The selected network policy provider Known values: PROVIDER_UNSPECIFIED, CALICO.",
  ).nullish(),
});

const GpuSharingConfigInput = z.object({
  "gpuSharingStrategy": z.string().describe(
    "The type of GPU sharing strategy to enable on the GPU node Known values: GPU_SHARING_STRATEGY_UNSPECIFIED, TIME_SHARING, MPS.",
  ).nullish(),
  "maxSharedClientsPerGpu": z.string().describe(
    "The max number of containers that can share a physical GPU",
  ).nullish(),
});

const GpuDriverInstallationConfigInput = z.object({
  "gpuDriverVersion": z.string().describe(
    "Mode for how the GPU driver is installed Known values: GPU_DRIVER_VERSION_UNSPECIFIED, INSTALLATION_DISABLED, DEFAULT, LATEST.",
  ).nullish(),
});

const AcceleratorConfigInput = z.object({
  "acceleratorCount": z.string().describe(
    "The number of the accelerator cards exposed to an instance",
  ).nullish(),
  "acceleratorType": z.string().describe("The accelerator type resource name")
    .nullish(),
  "gpuPartitionSize": z.string().describe(
    "Size of partitions to create on the GPU",
  ).nullish(),
  "gpuSharingConfig": GpuSharingConfigInput.describe(
    "The configuration for GPU sharing options",
  ).nullish(),
  "gpuDriverInstallationConfig": GpuDriverInstallationConfigInput.describe(
    "The configuration for auto-installing GPU driver",
  ).nullish(),
});

const AdvancedMachineFeaturesInput = z.object({
  "threadsPerCore": z.string().describe(
    "The number of threads per physical core",
  ).nullish(),
  "enableNestedVirtualization": z.boolean().describe(
    "Whether or not to enable nested virtualization",
  ).nullish(),
});

const EphemeralStorageLocalSsdConfigInput = z.object({
  "localSsdCount": z.number().int().describe(
    "Number of local SSD disks to use to back ephemeral storage",
  ).nullish(),
});

const FastSocketInput = z.object({
  "enabled": z.boolean().describe("Whether or not NCCL Fast Socket is enabled")
    .nullish(),
});

const GcfsConfigInput = z.object({
  "enabled": z.boolean().describe("Whether to use GCFS or not").nullish(),
});

const VirtualNicInput = z.object({
  "enabled": z.boolean().describe(
    "Whether gVNIC features are enabled in the node pool",
  ).nullish(),
});

const NodeKubeletConfigInput = z.object({
  "cpuManagerPolicy": z.string().describe(
    "Control the CPU management policy on the node",
  ).nullish(),
  "cpuCfsQuota": z.boolean().describe(
    "Enable CPU CFS quota enforcement for containers that specify CPU limits",
  ).nullish(),
  "cpuCfsQuotaPeriod": z.string().describe(
    "Set the CPU CFS quota period value 'cpu.cfs_period_us'",
  ).nullish(),
  "podPidsLimit": z.string().describe(
    "Set the verbosity level of the kubelet logs",
  ).nullish(),
  "insecureKubeletReadonlyPortEnabled": z.boolean().describe(
    "Set flag to enable/disable the logs verbosity for the node",
  ).nullish(),
});

const LinuxNodeConfigInput = z.object({
  "sysctls": z.record(z.string(), z.string().nullable()).describe(
    "The Linux kernel parameters to be applied to the nodes and all pods running on the nodes",
  ).nullish(),
  "cgroupMode": z.string().describe(
    "cgroup_mode specifies the cgroup mode to be used on the node Known values: CGROUP_MODE_UNSPECIFIED, CGROUP_MODE_V1, CGROUP_MODE_V2.",
  ).nullish(),
});

const LocalNvmeSsdBlockConfigInput = z.object({
  "localSsdCount": z.number().int().describe(
    "Number of raw-block local NVMe SSD disks to be attached to the node",
  ).nullish(),
});

const LoggingVariantConfigInput = z.object({
  "variant": z.string().describe(
    "Logging variant deployed on nodes Known values: VARIANT_UNSPECIFIED, DEFAULT, MAX_THROUGHPUT.",
  ).nullish(),
});

const NodePoolLoggingConfigInput = z.object({
  "variantConfig": LoggingVariantConfigInput.describe(
    "Logging variant configuration",
  ).nullish(),
});

const ReservationAffinityInput = z.object({
  "consumeReservationType": z.string().describe(
    "Corresponds to the type of reservation consumption Known values: UNSPECIFIED, NO_RESERVATION, ANY_RESERVATION, SPECIFIC_RESERVATION, ANY_RESERVATION_THEN_FAIL.",
  ).nullish(),
  "key": z.string().describe(
    "Corresponds to the label key of a reservation resource",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "Corresponds to the label value(s) of reservation resource(s)",
  ).nullish(),
});

const SandboxConfigInput = z.object({
  "type": z.string().describe(
    "Type of the sandbox to use for the node Known values: UNSPECIFIED, GVISOR.",
  ).nullish(),
});

const SecondaryBootDiskInput = z.object({
  "diskImage": z.string().describe(
    "Fully-qualified resource ID for an existing disk image",
  ).nullish(),
  "mode": z.string().describe(
    "Disk boot mode Known values: MODE_UNSPECIFIED, CONTAINER_IMAGE_CACHE.",
  ).nullish(),
});

const NodeAffinityInput = z.object({
  "key": z.string().describe("Key for NodeAffinity").nullish(),
  "operator": z.string().describe(
    "Operator for NodeAffinity Known values: OPERATOR_UNSPECIFIED, IN, NOT_IN.",
  ).nullish(),
  "values": z.array(z.string()).describe("Values for NodeAffinity").nullish(),
});

const SoleTenantConfigInput = z.object({
  "nodeAffinities": z.array(NodeAffinityInput).describe(
    "List of node affinities associated with the sole tenant node pool",
  ).nullish(),
});

const NodeTaintInput = z.object({
  "key": z.string().describe("Key for taint").nullish(),
  "value": z.string().describe("Value for taint").nullish(),
  "effect": z.string().describe(
    "Effect for taint Known values: EFFECT_UNSPECIFIED, NO_SCHEDULE, PREFER_NO_SCHEDULE, NO_EXECUTE.",
  ).nullish(),
});

const WindowsNodeConfigInput = z.object({
  "osVersion": z.string().describe(
    "OSVersion specifies the Windows node config to be used on the node Known values: OS_VERSION_UNSPECIFIED, OS_VERSION_LTSC2019, OS_VERSION_LTSC2022.",
  ).nullish(),
});

const WorkloadMetadataConfigInput = z.object({
  "mode": z.string().describe(
    "Mode is the configuration for how to expose metadata to workloads running on the node pool Known values: MODE_UNSPECIFIED, GCE_METADATA, GKE_METADATA.",
  ).nullish(),
});

const NodeConfigInput = z.object({
  "accelerators": z.array(AcceleratorConfigInput).describe(
    "A list of hardware accelerators to be attached to each node. See https://cloud.google.com/compute/docs/gpus for more information about support for GPUs.",
  ).nullish(),
  "advancedMachineFeatures": AdvancedMachineFeaturesInput.describe(
    "Advanced features for the Compute Engine VM.",
  ).nullish(),
  "bootDiskKmsKey": z.string().describe(
    "The Customer Managed Encryption Key used to encrypt the boot disk attached to each node in the node pool. This should be of the form projects/[KEY_PROJECT_ID]/locations/[LOCATION]/keyRings/[RING_NAME]/cryptoKeys/[KEY_NAME]. For more information about protecting resources with Cloud KMS Keys please see: https://cloud.google.com/compute/docs/disks/customer-managed-encryption",
  ).nullish(),
  "confidentialNodes": ConfidentialNodesInput.describe(
    "Confidential nodes config. All the nodes in the node pool will be Confidential VM once enabled.",
  ).nullish(),
  "diskSizeGb": z.number().int().describe(
    "Size of the disk attached to each node, specified in GB. The smallest allowed disk size is 10GB. If unspecified, the default disk size is 100GB.",
  ).nullish(),
  "diskType": z.string().describe(
    "Type of the disk attached to each node (e.g. 'pd-standard', 'pd-ssd' or 'pd-balanced') If unspecified, the default disk type is 'pd-standard'",
  ).nullish(),
  "enableConfidentialStorage": z.boolean().describe(
    "Optional. Reserved for future use.",
  ).nullish(),
  "ephemeralStorageLocalSsdConfig": EphemeralStorageLocalSsdConfigInput
    .describe(
      "Parameters for the node ephemeral storage using Local SSDs. If unspecified, ephemeral storage is backed by the boot disk.",
    ).nullish(),
  "fastSocket": FastSocketInput.describe(
    "Enable or disable NCCL fast socket for the node pool.",
  ).nullish(),
  "gcfsConfig": GcfsConfigInput.describe(
    "Google Container File System (image streaming) configs.",
  ).nullish(),
  "gvnic": VirtualNicInput.describe("Enable or disable gvnic in the node pool.")
    .nullish(),
  "imageType": z.string().describe(
    "The image type to use for this node. Note that for a given image type, the latest version of it will be used. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.",
  ).nullish(),
  "kubeletConfig": NodeKubeletConfigInput.describe("Node kubelet configs.")
    .nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "The map of Kubernetes labels (key/value pairs) to be applied to each node. These will added in addition to any default label(s) that Kubernetes may apply to the node. In case of conflict in label keys, the applied set may differ depending on the Kubernetes version -- it's best to assume the behavior is undefined and conflicts should be avoided. For more information, including usage and the valid values, see: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/",
  ).nullish(),
  "linuxNodeConfig": LinuxNodeConfigInput.describe(
    "Parameters that can be configured on Linux nodes.",
  ).nullish(),
  "localNvmeSsdBlockConfig": LocalNvmeSsdBlockConfigInput.describe(
    "Parameters for using raw-block Local NVMe SSDs.",
  ).nullish(),
  "localSsdCount": z.number().int().describe(
    "The number of local SSD disks to be attached to the node. The limit for this value is dependent upon the maximum number of disks available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information.",
  ).nullish(),
  "loggingConfig": NodePoolLoggingConfigInput.describe("Logging configuration.")
    .nullish(),
  "machineType": z.string().describe(
    "The name of a Google Compute Engine [machine type](https://cloud.google.com/compute/docs/machine-types) If unspecified, the default machine type is `e2-medium`.",
  ).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    'The metadata key/value pairs assigned to instances in the cluster. Keys must conform to the regexp `[a-zA-Z0-9-_]+` and be less than 128 bytes in length. These are reflected as part of a URL in the metadata server. Additionally, to avoid ambiguity, keys must not conflict with any other metadata keys for the project or be one of the reserved keys: - \\"cluster-location\\" - \\"cluster-name\\" - \\"cluster-uid\\" - \\"configure-sh\\" - \\"containerd-configure-sh\\" - \\"enable-os-login\\" - \\"gci-ensure-gke-docker\\" - \\"gci-metrics-enabled\\" - \\"gci-update-strategy\\" - \\"instance-template\\" - \\"kube-env\\" - \\"startup-script\\" - \\"user-data\\" - \\"disable-address-manager\\" - \\"windows-startup-script-ps1\\" - \\"common-psm1\\" - \\"k8s-node-setup-psm1\\" - \\"install-ssh-psm1\\" - \\"user-profile-psm1\\" Values are free-form strings, and only have meaning as interpreted by the image running in the instance. The only restriction placed on them is that each value\'s size must be less than or equal to 32 KB. The total size of all keys and values must be less than 512 KB.',
  ).nullish(),
  "minCpuPlatform": z.string().describe(
    'Minimum CPU platform to be used by this instance. The instance may be scheduled on the specified or newer CPU platform. Applicable values are the friendly names of CPU platforms, such as `minCpuPlatform: "Intel Haswell"` or `minCpuPlatform: "Intel Sandy Bridge"`. For more information, read [how to specify min CPU platform](https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform)',
  ).nullish(),
  "nodeGroup": z.string().describe(
    "Setting this field will assign instances of this pool to run on the specified node group. This is useful for running workloads on [sole tenant nodes](https://cloud.google.com/compute/docs/nodes/sole-tenant-nodes).",
  ).nullish(),
  "oauthScopes": z.array(z.string()).describe(
    'The set of Google API scopes to be made available on all of the node VMs under the "default" service account. The following scopes are recommended, but not required, and by default are not included: * `https://www.googleapis.com/auth/compute` is required for mounting persistent storage on your nodes. * `https://www.googleapis.com/auth/devstorage.read_only` is required for communicating with **gcr.io** (the [Google Container Registry](https://cloud.google.com/container-registry/)). If unspecified, no scopes are added, unless Cloud Logging or Cloud Monitoring are enabled, in which case their required scopes will be added.',
  ).nullish(),
  "preemptible": z.boolean().describe(
    "Whether the nodes are created as preemptible VM instances. See: https://cloud.google.com/compute/docs/instances/preemptible for more information about preemptible VM instances.",
  ).nullish(),
  "reservationAffinity": ReservationAffinityInput.describe(
    "The optional reservation affinity. Setting this field will apply the specified [Zonal Compute Reservation](https://cloud.google.com/compute/docs/instances/reserving-zonal-resources) to this node pool.",
  ).nullish(),
  "resourceLabels": z.record(z.string(), z.string().nullable()).describe(
    "The resource labels for the node pool to use to annotate any related Google Compute Engine resources.",
  ).nullish(),
  "resourceManagerTags": ResourceManagerTagsInput.describe(
    "A map of resource manager tag keys and values to be attached to the nodes.",
  ).nullish(),
  "sandboxConfig": SandboxConfigInput.describe(
    "Sandbox configuration for this node.",
  ).nullish(),
  "secondaryBootDisks": z.array(SecondaryBootDiskInput).describe(
    "List of secondary boot disks attached to the nodes.",
  ).nullish(),
  "serviceAccount": z.string().describe(
    'The Google Cloud Platform Service Account to be used by the node VMs. Specify the email address of the Service Account; otherwise, if no Service Account is specified, the "default" service account is used.',
  ).nullish(),
  "shieldedInstanceConfig": ShieldedInstanceConfigInput.describe(
    "Shielded Instance options.",
  ).nullish(),
  "soleTenantConfig": SoleTenantConfigInput.describe(
    "Parameters for node pools to be backed by shared sole tenant node groups.",
  ).nullish(),
  "spot": z.boolean().describe(
    "Spot flag for enabling Spot VM, which is a rebrand of the existing preemptible flag.",
  ).nullish(),
  "tags": z.array(z.string()).describe(
    "The list of instance tags applied to all nodes. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during cluster or node pool creation. Each tag within the list must comply with RFC1035.",
  ).nullish(),
  "taints": z.array(NodeTaintInput).describe(
    "List of kubernetes taints to be applied to each node. For more information, including usage and the valid values, see: https://kubernetes.io/docs/concepts/configuration/taint-and-toleration/",
  ).nullish(),
  "windowsNodeConfig": WindowsNodeConfigInput.describe(
    "Parameters that can be configured on Windows nodes.",
  ).nullish(),
  "workloadMetadataConfig": WorkloadMetadataConfigInput.describe(
    "The workload metadata configuration for this node.",
  ).nullish(),
});

const NetworkTagsInput = z.object({
  "tags": z.array(z.string()).describe("List of network tags").nullish(),
});

const NodePoolAutoConfigInput = z.object({
  "networkTags": NetworkTagsInput.describe(
    "The list of instance tags applied to all nodes. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during cluster creation. Each tag within the list must comply with RFC1035.",
  ).nullish(),
  "resourceManagerTags": ResourceManagerTagsInput.describe(
    "Resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies.",
  ).nullish(),
});

const NodeConfigDefaultsInput = z.object({
  "gcfsConfig": GcfsConfigInput.describe(
    "GCFS (Google Container File System, also known as Riptide) options.",
  ).nullish(),
});

const NodePoolDefaultsInput = z.object({
  "nodeConfigDefaults": NodeConfigDefaultsInput.describe(
    "Subset of NodeConfig message that has defaults.",
  ).nullish(),
});

const NodePoolAutoscalingInput = z.object({
  "autoprovisioned": z.boolean().describe(
    "Can this node pool be deleted automatically.",
  ).nullish(),
  "enabled": z.boolean().describe("Is autoscaling enabled for this node pool.")
    .nullish(),
  "locationPolicy": z.string().describe(
    "Location policy used when scaling up a nodepool. Known values: LOCATION_POLICY_UNSPECIFIED, BALANCED, ANY.",
  ).nullish(),
  "maxNodeCount": z.number().int().describe(
    "Maximum number of nodes for one location in the NodePool. Must be >= min_node_count. There has to be enough quota to scale up the cluster.",
  ).nullish(),
  "minNodeCount": z.number().int().describe(
    "Minimum number of nodes for one location in the NodePool. Must be >= 1 and <= max_node_count.",
  ).nullish(),
  "totalMaxNodeCount": z.number().int().describe(
    "Maximum number of nodes in the node pool. Must be greater than total_min_node_count. There has to be enough quota to scale up the cluster. The total_*_node_count fields are mutually exclusive with the *_node_count fields.",
  ).nullish(),
  "totalMinNodeCount": z.number().int().describe(
    "Minimum number of nodes in the node pool. Must be greater than 1 less than total_max_node_count. The total_*_node_count fields are mutually exclusive with the *_node_count fields.",
  ).nullish(),
});

const BestEffortProvisioningInput = z.object({
  "enabled": z.boolean().describe(
    "When this is enabled, cluster/node pool creations will ignore non-fatal errors like stockout to best provision as many nodes as possible.",
  ).nullish(),
  "minProvisionNodes": z.number().int().describe(
    "Minimum number of nodes to be provisioned.",
  ).nullish(),
});

const AdditionalNodeNetworkConfigInput = z.object({
  "network": z.string().describe(
    "Name of the VPC where the additional interface belongs.",
  ).nullish(),
  "subnetwork": z.string().describe(
    "Name of the subnetwork where the additional interface belongs.",
  ).nullish(),
});

const AdditionalPodNetworkConfigInput = z.object({
  "subnetwork": z.string().describe(
    "Name of the subnetwork where the additional pod network belongs.",
  ).nullish(),
  "secondaryPodRange": z.string().describe(
    "Name of the secondary range on the subnetwork.",
  ).nullish(),
  "maxPodsPerNode": MaxPodsConstraintInput.describe(
    "The maximum number of pods per node which use this pod network.",
  ).nullish(),
});

const NodeNetworkConfigInput = z.object({
  "createPodRange": z.boolean().describe(
    "Whether to create a pod range for this node pool.",
  ).nullish(),
  "podRange": z.string().describe("The ID of the secondary range for pod IPs.")
    .nullish(),
  "podIpv4CidrBlock": z.string().describe(
    "The IP address range for pods in this node pool.",
  ).nullish(),
  "additionalNodeNetworkConfigs": z.array(AdditionalNodeNetworkConfigInput)
    .describe("Configuration of additional node network interfaces.").nullish(),
  "additionalPodNetworkConfigs": z.array(AdditionalPodNetworkConfigInput)
    .describe("Configuration of additional pod network interfaces.").nullish(),
  "podCidrOverprovisionConfig": PodCidrOverprovisionConfigInput.describe(
    "List of pod CIDR ranges to be used for the node pool.",
  ).nullish(),
  "enablePrivateNodes": z.boolean().describe("Whether to enable private nodes.")
    .nullish(),
});

const PlacementPolicyInput = z.object({
  "type": z.string().describe(
    "The type of placement. Known values: TYPE_UNSPECIFIED, COMPACT.",
  ).nullish(),
  "tpuTopology": z.string().describe(
    "TPU placement topology for pod slice node pool.",
  ).nullish(),
  "policyName": z.string().describe(
    "If set, refers to the name of a custom resource policy supplied by the user.",
  ).nullish(),
});

const QueuedProvisioningInput = z.object({
  "enabled": z.boolean().describe("Denotes that this nodepool is QRM specific.")
    .nullish(),
});

const BlueGreenInfoInput = z.object({
  "phase": z.string().describe(
    "Current blue-green upgrade phase. Known values: PHASE_UNSPECIFIED, UPDATE_STARTED, CREATING_GREEN_POOL, CORDONING_BLUE_POOL, DRAINING_BLUE_POOL, NODE_POOL_SOAKING, DELETING_BLUE_POOL, ROLLBACK_STARTED.",
  ).nullish(),
  "blueInstanceGroupUrls": z.array(z.string()).describe(
    "The resource URLs of the managed instance groups associated with blue pool.",
  ).nullish(),
  "greenInstanceGroupUrls": z.array(z.string()).describe(
    "The resource URLs of the managed instance groups associated with green pool.",
  ).nullish(),
  "bluePoolDeletionStartTime": z.string().describe(
    "Time to start deleting blue pool to complete blue-green upgrade.",
  ).nullish(),
  "greenPoolVersion": z.string().describe(
    "The resource name of the green pool.",
  ).nullish(),
});

const UpdateInfoInput = z.object({
  "blueGreenInfo": BlueGreenInfoInput.describe(
    "Information about a blue-green upgrade.",
  ).nullish(),
});

const NodePoolInput = z.object({
  "autoscaling": NodePoolAutoscalingInput.describe(
    "Autoscaler configuration for this NodePool. Autoscaler is enabled only if a valid configuration is present.",
  ).nullish(),
  "bestEffortProvisioning": BestEffortProvisioningInput.describe(
    "Enable best effort provisioning for nodes",
  ).nullish(),
  "conditions": z.array(StatusConditionInput).describe(
    "Which conditions caused the current node pool state.",
  ).nullish(),
  "config": NodeConfigInput.describe("The node configuration of the pool.")
    .nullish(),
  "etag": z.string().describe(
    "This checksum is computed by the server based on the value of node pool fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.",
  ).nullish(),
  "initialNodeCount": z.number().int().describe(
    "The initial node count for the pool. You must ensure that your Compute Engine [resource quota](https://cloud.google.com/compute/quotas) is sufficient for this number of instances. You must also have available firewall and routes quota.",
  ).nullish(),
  "instanceGroupUrls": z.array(z.string()).describe(
    "[Output only] The resource URLs of the [managed instance groups](https://cloud.google.com/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with this node pool. During the node pool blue-green upgrade operation, the URLs contain both blue and green resources.",
  ).nullish(),
  "locations": z.array(z.string()).describe(
    "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the NodePool's nodes should be located. If this value is unspecified during node pool creation, the [Cluster.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters#Cluster.FIELDS.locations) value will be used, instead. Warning: changing node pool locations will result in nodes being added and/or removed.",
  ).nullish(),
  "management": NodeManagementInput.describe(
    "NodeManagement configuration for this NodePool.",
  ).nullish(),
  "maxPodsConstraint": MaxPodsConstraintInput.describe(
    "The constraint on the maximum number of pods that can be run simultaneously on a node in the node pool.",
  ).nullish(),
  "name": z.string().describe("The name of the node pool.").nullish(),
  "networkConfig": NodeNetworkConfigInput.describe(
    "Networking configuration for this NodePool. If specified, it overrides the cluster-level defaults.",
  ).nullish(),
  "placementPolicy": PlacementPolicyInput.describe(
    "Specifies the node placement policy.",
  ).nullish(),
  "podIpv4CidrSize": z.number().int().describe(
    "[Output only] The pod CIDR block size per node in this node pool.",
  ).nullish(),
  "queuedProvisioning": QueuedProvisioningInput.describe(
    "Specifies the configuration of queued provisioning.",
  ).nullish(),
  "selfLink": z.string().describe(
    "[Output only] Server-defined URL for the resource.",
  ).nullish(),
  "status": z.string().describe(
    "[Output only] The status of the nodes in this pool instance. Known values: STATUS_UNSPECIFIED, PROVISIONING, RUNNING, RUNNING_WITH_ERROR, RECONCILING, STOPPING, ERROR.",
  ).nullish(),
  "statusMessage": z.string().describe(
    "[Output only] Deprecated. Use conditions instead. Additional information about the current status of this node pool instance, if available.",
  ).nullish(),
  "updateInfo": UpdateInfoInput.describe(
    "Output only. [Output only] Update info contains relevant information during a node pool update.",
  ).nullish(),
  "upgradeSettings": UpgradeSettingsInput.describe(
    "Upgrade settings control disruption and speed of the upgrade.",
  ).nullish(),
  "version": z.string().describe(
    "The version of Kubernetes running on this NodePool's nodes. If unspecified, it defaults as described [here](https://cloud.google.com/kubernetes-engine/versioning#specifying_node_version).",
  ).nullish(),
});

const FilterInput = z.object({
  "eventType": z.array(z.string()).describe(
    "Event types to include in the filter",
  ).nullish(),
});

const PubSubInput = z.object({
  "enabled": z.boolean().describe("Whether notifications are enabled")
    .nullish(),
  "topic": z.string().describe("The Pub/Sub topic for notifications").nullish(),
  "filter": FilterInput.describe("Filter configuration for notifications")
    .nullish(),
});

const NotificationConfigInput = z.object({
  "pubsub": PubSubInput.describe("Configuration for Pub/Sub notifications")
    .nullish(),
});

const ParentProductConfigInput = z.object({
  "productId": z.string().describe("The ID of the parent product").nullish(),
  "projectId": z.string().describe(
    "The project ID where the parent product is deployed",
  ).nullish(),
});

const PrivateClusterMasterGlobalAccessConfigInput = z.object({
  "enabled": z.boolean().describe(
    "Whether the cluster master is accessible globally or not",
  ).nullish(),
});

const PrivateClusterConfigInput = z.object({
  "enablePrivateNodes": z.boolean().describe(
    "Whether nodes have internal IP addresses only",
  ).nullish(),
  "enablePrivateEndpoint": z.boolean().describe(
    "Whether the master's internal IP address is used as the cluster endpoint",
  ).nullish(),
  "masterIpv4CidrBlock": z.string().describe(
    "The IP range in CIDR notation to use for the hosted master network",
  ).nullish(),
  "privateEndpoint": z.string().describe(
    "The internal IP address of this cluster's master endpoint",
  ).nullish(),
  "publicEndpoint": z.string().describe(
    "The external IP address of this cluster's master endpoint",
  ).nullish(),
  "peeringName": z.string().describe(
    "The name of the VPC Network peering connection",
  ).nullish(),
  "masterGlobalAccessConfig": PrivateClusterMasterGlobalAccessConfigInput
    .describe("Controls master global access settings").nullish(),
  "privateEndpointSubnetwork": z.string().describe(
    "Subnet to provision the master's private endpoint during cluster creation",
  ).nullish(),
});

const ReleaseChannelInput = z.object({
  "channel": z.string().describe(
    "The release channel the cluster is subscribed to Known values: UNSPECIFIED, RAPID, REGULAR, STABLE, EXTENDED.",
  ).nullish(),
});

const BigQueryDestinationInput = z.object({
  "datasetId": z.string().describe("The BigQuery dataset ID").nullish(),
});

const ConsumptionMeteringConfigInput = z.object({
  "enabled": z.boolean().describe("Whether consumption metering is enabled")
    .nullish(),
});

const ResourceUsageExportConfigInput = z.object({
  "bigqueryDestination": BigQueryDestinationInput.describe(
    "Configuration to use BigQuery as destination of resource usage export",
  ).nullish(),
  "enableNetworkEgressMetering": z.boolean().describe(
    "Whether to enable network egress metering for this cluster",
  ).nullish(),
  "consumptionMeteringConfig": ConsumptionMeteringConfigInput.describe(
    "Configuration to enable resource consumption metering",
  ).nullish(),
});

const SecurityPostureConfigInput = z.object({
  "mode": z.string().describe(
    "Mode of the security posture Known values: MODE_UNSPECIFIED, DISABLED, BASIC, ENTERPRISE.",
  ).nullish(),
});

const ShieldedNodesInput = z.object({
  "enabled": z.boolean().describe(
    "Whether Shielded Nodes features are enabled on all nodes in this cluster",
  ).nullish(),
});

const VerticalPodAutoscalingInput = z.object({
  "enabled": z.boolean().describe("Enables vertical pod autoscaling").nullish(),
});

const WorkloadIdentityConfigInput = z.object({
  "workloadPool": z.string().describe(
    "The workload pool to attach all Kubernetes service accounts to",
  ).nullish(),
});

const GcpContainerClusterPropertiesInput = z.object({
  "addonsConfig": AddonsConfigInput.describe(
    "Configurations for the various addons available to run in the cluster.",
  ).nullish(),
  "authenticatorGroupsConfig": AuthenticatorGroupsConfigInput.describe(
    "Configuration controlling RBAC group membership information.",
  ).nullish(),
  "autopilot": AutopilotInput.describe(
    "Autopilot configuration for the cluster.",
  ).nullish(),
  "autoscaling": ClusterAutoscalingInput.describe(
    "Cluster-level autoscaling configuration.",
  ).nullish(),
  "binaryAuthorization": BinaryAuthorizationInput.describe(
    "Configuration for Binary Authorization.",
  ).nullish(),
  "clusterIpv4Cidr": z.string().describe(
    "The IP address range of the container pods in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`). Leave blank to have one automatically chosen or specify a `/14` block in `10.0.0.0/8`.",
  ).nullish(),
  "conditions": z.array(StatusConditionInput).describe(
    "Which conditions caused the current cluster state.",
  ).nullish(),
  "confidentialNodes": ConfidentialNodesInput.describe(
    "Configuration of Confidential Nodes. All the nodes in the cluster will be Confidential VM once enabled.",
  ).nullish(),
  "costManagementConfig": CostManagementConfigInput.describe(
    "Configuration for the fine-grained cost management feature.",
  ).nullish(),
  "createTime": z.string().describe(
    "[Output only] The time the cluster was created, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.",
  ).nullish(),
  "currentMasterVersion": z.string().describe(
    "[Output only] The current software version of the master endpoint.",
  ).nullish(),
  "currentNodeCount": z.number().int().describe(
    "[Output only] The number of nodes currently in the cluster. Deprecated. Call Kubernetes API directly to retrieve node information.",
  ).nullish(),
  "currentNodeVersion": z.string().describe(
    "[Output only] Deprecated, use [NodePools.version](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools) instead. The current version of the node software components. If they are currently at multiple versions because they're in the process of being upgraded, this reflects the minimum version of all nodes.",
  ).nullish(),
  "databaseEncryption": DatabaseEncryptionInput.describe(
    "Configuration of etcd encryption.",
  ).nullish(),
  "defaultMaxPodsConstraint": MaxPodsConstraintInput.describe(
    "The default constraint on the maximum number of pods that can be run simultaneously on a node in the node pool of this cluster. Only honored if cluster created with IP Alias support.",
  ).nullish(),
  "description": z.string().describe("An optional description of this cluster.")
    .nullish(),
  "enableK8sBetaApis": K8sBetaApiConfigInput.describe("Beta APIs Config")
    .nullish(),
  "enableKubernetesAlpha": z.boolean().describe(
    "Kubernetes alpha features are enabled on this cluster. This includes alpha API groups (e.g. v1alpha1) and features that may not be production ready in the kubernetes version of the master and nodes. The cluster has no SLA for uptime and master/node upgrades are disabled. Alpha enabled clusters are automatically deleted thirty days after creation.",
  ).nullish(),
  "enableTpu": z.boolean().describe(
    "Enable the ability to use Cloud TPUs in this cluster.",
  ).nullish(),
  "endpoint": z.string().describe(
    "[Output only] The IP address of this cluster's master endpoint. The endpoint can be accessed from the internet at `https://username:password@endpoint/`. See the `masterAuth` property of this resource for username and password information.",
  ).nullish(),
  "enterpriseConfig": EnterpriseConfigInput.describe(
    "GKE Enterprise Configuration.",
  ).nullish(),
  "etag": z.string().describe(
    "This checksum is computed by the server based on the value of cluster fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.",
  ).nullish(),
  "expireTime": z.string().describe(
    "[Output only] The time the cluster will be automatically deleted in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.",
  ).nullish(),
  "fleet": FleetInput.describe("Fleet information for the cluster.").nullish(),
  "id": z.string().describe("Output only. Unique id for the cluster.")
    .nullish(),
  "identityServiceConfig": IdentityServiceConfigInput.describe(
    "Configuration for Identity Service component.",
  ).nullish(),
  "initialClusterVersion": z.string().describe(
    'The initial Kubernetes version for this cluster. Valid versions are those found in validMasterVersions returned by getServerConfig. The version can be upgraded over time; such upgrades are reflected in currentMasterVersion and currentNodeVersion. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "","-": picks the default Kubernetes version',
  ).nullish(),
  "initialNodeCount": z.number().int().describe(
    'The number of nodes to create in this cluster. You must ensure that your Compute Engine [resource quota](https://cloud.google.com/compute/quotas) is sufficient for this number of instances. You must also have available firewall and routes quota. For requests, this field should only be used in lieu of a "node_pool" object, since this configuration (along with the "node_config") will be used to create a "NodePool" object with an auto-generated name. Do not use this and a node_pool at the same time. This field is deprecated, use node_pool.initial_node_count instead.',
  ).nullish(),
  "instanceGroupUrls": z.array(z.string()).describe(
    "Deprecated. Use node_pools.instance_group_urls.",
  ).nullish(),
  "ipAllocationPolicy": IpAllocationPolicyInput.describe(
    "Configuration for cluster IP allocation.",
  ).nullish(),
  "labelFingerprint": z.string().describe(
    "The fingerprint of the set of labels for this cluster.",
  ).nullish(),
  "legacyAbac": LegacyAbacInput.describe(
    "Configuration for the legacy ABAC authorization mode.",
  ).nullish(),
  "location": z.string().describe(
    "[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) or [region](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) in which the cluster resides.",
  ).nullish(),
  "locations": z.array(z.string()).describe(
    "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. This field provides a default value if [NodePool.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools#NodePool.FIELDS.locations) are not specified during node pool creation. Warning: changing cluster locations will update the [NodePool.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools#NodePool.FIELDS.locations) of all node pools and will result in nodes being added and/or removed.",
  ).nullish(),
  "loggingConfig": LoggingConfigInput.describe(
    "Logging configuration for the cluster.",
  ).nullish(),
  "loggingService": z.string().describe(
    "The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.",
  ).nullish(),
  "maintenancePolicy": MaintenancePolicyInput.describe(
    "Configure the maintenance policy for this cluster.",
  ).nullish(),
  "masterAuth": MasterAuthInput.describe(
    'The authentication information for accessing the master endpoint. If unspecified, the defaults are used: For clusters before v1.12, if master_auth is unspecified, `username` will be set to "admin", a random password will be generated, and a client certificate will be issued.',
  ).nullish(),
  "masterAuthorizedNetworksConfig": MasterAuthorizedNetworksConfigInput
    .describe(
      "The configuration options for master authorized networks feature.",
    ).nullish(),
  "meshCertificates": MeshCertificatesInput.describe(
    "Configuration for issuance of mTLS keys and certificates to Kubernetes pods.",
  ).nullish(),
  "monitoringConfig": MonitoringConfigInput.describe(
    "Monitoring configuration for the cluster.",
  ).nullish(),
  "monitoringService": z.string().describe(
    'The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
  ).nullish(),
  "name": z.string().describe(
    "The name of this cluster. The name must be unique within this project and location (e.g. zone or region), and can be up to 40 characters with the following restrictions: * Lowercase letters, numbers, and hyphens only. * Must start with a letter. * Must end with a number or a letter.",
  ).nullish(),
  "network": z.string().describe(
    "The name of the Google Compute Engine [network](https://cloud.google.com/compute/docs/networks-and-firewalls#networks) to which the cluster is connected. If left unspecified, the `default` network will be used.",
  ).nullish(),
  "networkConfig": NetworkConfigInput.describe(
    "Configuration for cluster networking.",
  ).nullish(),
  "networkPolicy": NetworkPolicyInput.describe(
    "Configuration options for the NetworkPolicy feature.",
  ).nullish(),
  "nodeConfig": NodeConfigInput.describe(
    'Parameters used in creating the cluster\'s nodes. For requests, this field should only be used in lieu of a "node_pool" object, since this configuration (along with the "initial_node_count") will be used to create a "NodePool" object with an auto-generated name. Do not use this and a node_pool at the same time. For responses, this field will be populated with the node configuration of the first node pool. (For configuration of each node pool, see `node_pool.config`) If unspecified, the defaults are used. This field is deprecated, use node_pool.config instead.',
  ).nullish(),
  "nodeIpv4CidrSize": z.number().int().describe(
    "[Output only] The size of the address space on each node for hosting containers. This is provisioned from within the `container_ipv4_cidr` range. This field will only be set when cluster is in route-based network mode.",
  ).nullish(),
  "nodePoolAutoConfig": NodePoolAutoConfigInput.describe(
    "Node pool configs that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters.",
  ).nullish(),
  "nodePoolDefaults": NodePoolDefaultsInput.describe(
    "Default NodePool settings for the entire cluster. These settings are overridden if specified on the specific NodePool object.",
  ).nullish(),
  "nodePools": z.array(NodePoolInput).describe(
    'The node pools associated with this cluster. This field should not be set if "node_config" or "initial_node_count" are specified.',
  ).nullish(),
  "notificationConfig": NotificationConfigInput.describe(
    "Notification configuration of the cluster.",
  ).nullish(),
  "parentProductConfig": ParentProductConfigInput.describe(
    "The configuration of the parent product of the cluster. This field is used by Google internal products that are built on top of the GKE cluster and take the ownership of the cluster.",
  ).nullish(),
  "privateClusterConfig": PrivateClusterConfigInput.describe(
    "Configuration for private cluster.",
  ).nullish(),
  "releaseChannel": ReleaseChannelInput.describe(
    "Release channel configuration. If left unspecified on cluster creation and a version is specified, the cluster is enrolled in the most mature release channel where the version is available (first checking STABLE, then REGULAR, and finally RAPID). Otherwise, if no release channel configuration and no version is specified, the cluster is enrolled in the REGULAR channel with its default version.",
  ).nullish(),
  "resourceLabels": z.record(z.string(), z.string().nullable()).describe(
    "The resource labels for the cluster to use to annotate any related Google Compute Engine resources.",
  ).nullish(),
  "resourceUsageExportConfig": ResourceUsageExportConfigInput.describe(
    "Configuration for exporting resource usages. Resource usage export is disabled when this config is unspecified.",
  ).nullish(),
  "securityPostureConfig": SecurityPostureConfigInput.describe(
    "Enable/Disable Security Posture API features for the cluster.",
  ).nullish(),
  "selfLink": z.string().describe(
    "[Output only] Server-defined URL for the resource.",
  ).nullish(),
  "servicesIpv4Cidr": z.string().describe(
    "[Output only] The IP address range of the Kubernetes services in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `1.2.3.4/29`). Service addresses are typically put in the last `/16` from the container CIDR.",
  ).nullish(),
  "shieldedNodes": ShieldedNodesInput.describe("Shielded Nodes configuration.")
    .nullish(),
  "status": z.string().describe(
    "[Output only] The current status of this cluster. Known values: STATUS_UNSPECIFIED, PROVISIONING, RUNNING, RECONCILING, STOPPING, ERROR, DEGRADED.",
  ).nullish(),
  "statusMessage": z.string().describe(
    "[Output only] Deprecated. Use conditions instead. Additional information about the current status of this cluster, if available.",
  ).nullish(),
  "subnetwork": z.string().describe(
    "The name of the Google Compute Engine [subnetwork](https://cloud.google.com/compute/docs/subnetworks) to which the cluster is connected.",
  ).nullish(),
  "tpuIpv4CidrBlock": z.string().describe(
    "[Output only] The IP address range of the Cloud TPUs in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `1.2.3.4/29`).",
  ).nullish(),
  "verticalPodAutoscaling": VerticalPodAutoscalingInput.describe(
    "Cluster-level Vertical Pod Autoscaling configuration.",
  ).nullish(),
  "workloadIdentityConfig": WorkloadIdentityConfigInput.describe(
    "Configuration for the use of Kubernetes Service Accounts in GCP IAM policies.",
  ).nullish(),
  "zone": z.string().describe(
    "[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field is deprecated, use location instead.",
  ).nullish(),
});

const ClusterPropertiesInput = z.object({
  "gcpProperties": GcpContainerClusterPropertiesInput.describe("GCP Properties")
    .nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "gcpProjectNumber": z.string().describe("GCP Project Number").nullish(),
  "gcpProjectId": z.string().describe("GCP Project Id").nullish(),
  "resourceName": z.string().describe(
    "Fully qualified resource name of the GCP resource",
  ).nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "gcpSourceSchema": z.string().describe("GCP Source Schema").nullish(),
  "gcpRegion": z.string().describe("GCP Region").nullish(),
  "gcpTags": z.record(z.string(), z.string().nullable()).describe("GCP Tags")
    .nullish(),
});

const HttpLoadBalancingCreate: z.ZodType = z.object({
  "disabled": z.boolean().nullish(),
});

const HorizontalPodAutoscalingCreate: z.ZodType = z.object({
  "disabled": z.boolean().nullish(),
});

const KubernetesDashboardCreate: z.ZodType = z.object({
  "disabled": z.boolean().nullish(),
});

const NetworkPolicyConfigCreate: z.ZodType = z.object({
  "disabled": z.boolean().nullish(),
});

const CloudRunConfigCreate: z.ZodType = z.object({
  "disabled": z.boolean().nullish(),
  "loadBalancerType": z.string().nullish(),
});

const DnsCacheConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ConfigConnectorConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const GcePersistentDiskCsiDriverConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const GcpFilestoreCsiDriverConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const GkeBackupAgentConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const GcsFuseCsiDriverConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const StatefulHaConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ParallelstoreCsiDriverConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const RayClusterLoggingConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const RayClusterMonitoringConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const RayOperatorConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "rayClusterLoggingConfig": RayClusterLoggingConfigCreate.nullish(),
  "rayClusterMonitoringConfig": RayClusterMonitoringConfigCreate.nullish(),
});

const HighScaleCheckpointingConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const LustreCsiDriverConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const AddonsConfigCreate: z.ZodType = z.object({
  "httpLoadBalancing": HttpLoadBalancingCreate.nullish(),
  "horizontalPodAutoscaling": HorizontalPodAutoscalingCreate.nullish(),
  "kubernetesDashboard": KubernetesDashboardCreate.nullish(),
  "networkPolicyConfig": NetworkPolicyConfigCreate.nullish(),
  "cloudRunConfig": CloudRunConfigCreate.nullish(),
  "dnsCacheConfig": DnsCacheConfigCreate.nullish(),
  "configConnectorConfig": ConfigConnectorConfigCreate.nullish(),
  "gcePersistentDiskCsiDriverConfig": GcePersistentDiskCsiDriverConfigCreate
    .nullish(),
  "gcpFilestoreCsiDriverConfig": GcpFilestoreCsiDriverConfigCreate.nullish(),
  "gkeBackupAgentConfig": GkeBackupAgentConfigCreate.nullish(),
  "gcsFuseCsiDriverConfig": GcsFuseCsiDriverConfigCreate.nullish(),
  "statefulHaConfig": StatefulHaConfigCreate.nullish(),
  "parallelstoreCsiDriverConfig": ParallelstoreCsiDriverConfigCreate.nullish(),
  "rayOperatorConfig": RayOperatorConfigCreate.nullish(),
  "highScaleCheckpointingConfig": HighScaleCheckpointingConfigCreate.nullish(),
  "lustreCsiDriverConfig": LustreCsiDriverConfigCreate.nullish(),
});

const AuthenticatorGroupsConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "securityGroup": z.string().nullish(),
});

const AutopilotCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ResourceLimitCreate: z.ZodType = z.object({
  "resourceType": z.string().nullish(),
  "minimum": z.string().nullish(),
  "maximum": z.string().nullish(),
});

const StandardRolloutPolicyCreate: z.ZodType = z.object({
  "batchNodeCount": z.number().int().nullish(),
  "batchPercentage": z.number().nullish(),
  "batchSoakDuration": z.string().nullish(),
});

const BlueGreenSettingsCreate: z.ZodType = z.object({
  "nodePoolSoakDuration": z.string().nullish(),
  "standardRolloutPolicy": StandardRolloutPolicyCreate.nullish(),
});

const UpgradeSettingsCreate: z.ZodType = z.object({
  "maxSurge": z.number().int().nullish(),
  "maxUnavailable": z.number().int().nullish(),
  "strategy": z.string().nullish(),
  "blueGreenSettings": BlueGreenSettingsCreate.nullish(),
});

const NodeManagementCreate: z.ZodType = z.object({
  "autoUpgrade": z.boolean().nullish(),
  "autoRepair": z.boolean().nullish(),
});

const ShieldedInstanceConfigCreate: z.ZodType = z.object({
  "enableSecureBoot": z.boolean().nullish(),
  "enableIntegrityMonitoring": z.boolean().nullish(),
});

const ResourceManagerTagsCreate: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const AutoprovisioningNodePoolDefaultsCreate: z.ZodType = z.object({
  "oauthScopes": z.array(z.string()).nullish(),
  "serviceAccount": z.string().nullish(),
  "upgradeSettings": UpgradeSettingsCreate.nullish(),
  "management": NodeManagementCreate.nullish(),
  "minCpuPlatform": z.string().nullish(),
  "diskSizeGb": z.string().nullish(),
  "diskType": z.string().nullish(),
  "shieldedInstanceConfig": ShieldedInstanceConfigCreate.nullish(),
  "bootDiskKmsKey": z.string().nullish(),
  "imageType": z.string().nullish(),
  "insecureKubeletReadonlyPortEnabled": z.boolean().nullish(),
  "enableSpotInstances": z.boolean().nullish(),
  "resourceLabels": z.record(z.string(), z.string().nullable()).nullish(),
  "resourceManagerTags": ResourceManagerTagsCreate.nullish(),
});

const DefaultComputeClassConfigCreate: z.ZodType = z.object({
  "computeClass": z.string().nullish(),
});

const ClusterAutoscalingCreate: z.ZodType = z.object({
  "enableNodeAutoprovisioning": z.boolean().nullish(),
  "resourceLimits": z.array(ResourceLimitCreate).nullish(),
  "autoscalingProfile": z.string().nullish(),
  "autoprovisioningNodePoolDefaults": AutoprovisioningNodePoolDefaultsCreate
    .nullish(),
  "autoprovisioningLocations": z.array(z.string()).nullish(),
  "defaultComputeClassConfig": DefaultComputeClassConfigCreate.nullish(),
});

const BinaryAuthorizationCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "evaluationMode": z.string().nullish(),
});

const StatusConditionCreate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "message": z.string().nullish(),
  "canonicalCode": z.string().nullish(),
});

const ConfidentialNodesCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "confidentialInstanceType": z.string().nullish(),
});

const CostManagementConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const OperationErrorCreate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "message": z.string().nullish(),
  "timestamp": z.string().nullish(),
  "details": z.record(z.string(), z.string().nullable()).nullish(),
});

const DatabaseEncryptionCreate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "state": z.string().nullish(),
  "decryptionKeys": z.array(z.string()).nullish(),
  "lastOperationErrors": z.array(OperationErrorCreate).nullish(),
  "currentState": z.string().nullish(),
});

const MaxPodsConstraintCreate: z.ZodType = z.object({
  "maxPodsPerNode": z.string().nullish(),
});

const K8sBetaApiConfigCreate: z.ZodType = z.object({
  "enableBetaApis": z.boolean().nullish(),
  "allowedBetaApis": z.array(z.string()).nullish(),
});

const EnterpriseConfigCreate: z.ZodType = z.object({
  "enableEnterpriseFeatures": z.boolean().nullish(),
  "enterpriseProjectId": z.string().nullish(),
  "enterpriseTier": z.string().nullish(),
});

const FleetCreate: z.ZodType = z.object({
  "project": z.string().nullish(),
});

const IdentityServiceConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const RangeInfoCreate: z.ZodType = z.object({
  "rangeName": z.string().nullish(),
  "utilization": z.number().nullish(),
});

const AdditionalPodRangesConfigCreate: z.ZodType = z.object({
  "podRangeInfo": z.array(RangeInfoCreate).nullish(),
  "podRangeNames": z.array(z.string()).nullish(),
});

const PodCidrOverprovisionConfigCreate: z.ZodType = z.object({
  "disable": z.boolean().nullish(),
});

const IpAllocationPolicyCreate: z.ZodType = z.object({
  "additionalPodRangesConfig": AdditionalPodRangesConfigCreate.nullish(),
  "clusterIpv4Cidr": z.string().nullish(),
  "clusterIpv4CidrBlock": z.string().nullish(),
  "clusterSecondaryRangeName": z.string().nullish(),
  "createSubnetwork": z.boolean().nullish(),
  "defaultPodIpv4RangeUtilization": z.number().nullish(),
  "ipv6AccessType": z.string().nullish(),
  "nodeIpv4Cidr": z.string().nullish(),
  "nodeIpv4CidrBlock": z.string().nullish(),
  "podCidrOverprovisionConfig": PodCidrOverprovisionConfigCreate.nullish(),
  "servicesIpv4Cidr": z.string().nullish(),
  "servicesIpv4CidrBlock": z.string().nullish(),
  "servicesIpv6CidrBlock": z.string().nullish(),
  "servicesSecondaryRangeName": z.string().nullish(),
  "stackType": z.string().nullish(),
  "subnetIpv6CidrBlock": z.string().nullish(),
  "subnetworkName": z.string().nullish(),
  "tpuIpv4CidrBlock": z.string().nullish(),
  "useIpAliases": z.boolean().nullish(),
  "useRoutes": z.boolean().nullish(),
});

const LegacyAbacCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "provider": z.string().nullish(),
});

const LoggingComponentConfigCreate: z.ZodType = z.object({
  "enableComponents": z.array(z.string()).nullish(),
});

const LoggingConfigCreate: z.ZodType = z.object({
  "componentConfig": LoggingComponentConfigCreate.nullish(),
});

const DailyMaintenanceWindowCreate: z.ZodType = z.object({
  "startTime": z.string().nullish(),
  "duration": z.string().nullish(),
});

const TimeWindowCreate: z.ZodType = z.object({
  "startTime": z.string().nullish(),
  "endTime": z.string().nullish(),
});

const RecurringTimeWindowCreate: z.ZodType = z.object({
  "window": TimeWindowCreate.nullish(),
  "recurrence": z.string().nullish(),
});

const MaintenanceExclusionOptionsCreate: z.ZodType = z.object({
  "scope": z.string().nullish(),
});

const MaintenanceExclusionCreate: z.ZodType = z.object({
  "window": TimeWindowCreate.nullish(),
  "exclusionOptions": MaintenanceExclusionOptionsCreate.nullish(),
});

const MaintenanceWindowCreate: z.ZodType = z.object({
  "dailyMaintenanceWindow": DailyMaintenanceWindowCreate.nullish(),
  "recurringWindow": RecurringTimeWindowCreate.nullish(),
  "maintenanceExclusions": z.record(
    z.string(),
    MaintenanceExclusionCreate.nullable(),
  ).nullish(),
});

const MaintenancePolicyCreate: z.ZodType = z.object({
  "window": MaintenanceWindowCreate.nullish(),
  "resourceVersion": z.string().nullish(),
});

const ClientCertificateConfigCreate: z.ZodType = z.object({
  "issueClientCertificate": z.boolean().nullish(),
});

const MasterAuthCreate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
  "clientCertificateConfig": ClientCertificateConfigCreate.nullish(),
  "clusterCaCertificate": z.string().nullish(),
  "clientCertificate": z.string().nullish(),
  "clientKey": z.string().nullish(),
});

const CidrBlockCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "cidrBlock": z.string().nullish(),
});

const MasterAuthorizedNetworksConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "cidrBlocks": z.array(CidrBlockCreate).nullish(),
  "gcpPublicCidrsAccessEnabled": z.boolean().nullish(),
  "privateEndpointEnforcementEnabled": z.boolean().nullish(),
});

const MeshCertificatesCreate: z.ZodType = z.object({
  "enableCertificates": z.boolean().nullish(),
});

const MonitoringComponentConfigCreate: z.ZodType = z.object({
  "enableComponents": z.array(z.string()).nullish(),
});

const MonitoringConfigCreate: z.ZodType = z.object({
  "componentConfig": MonitoringComponentConfigCreate.nullish(),
});

const DefaultSnatStatusCreate: z.ZodType = z.object({
  "disabled": z.boolean().nullish(),
});

const DnsConfigCreate: z.ZodType = z.object({
  "dnsScope": z.string().nullish(),
  "customDnsEndpoint": z.string().nullish(),
  "additionalDnsSearchDomains": z.array(z.string()).nullish(),
});

const ServiceExternalIpsConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const GatewayApiConfigCreate: z.ZodType = z.object({
  "channel": z.string().nullish(),
});

const ClusterNetworkPerformanceConfigCreate: z.ZodType = z.object({
  "totalEgressBandwidthTier": z.string().nullish(),
});

const NetworkConfigCreate: z.ZodType = z.object({
  "network": z.string().nullish(),
  "subnetwork": z.string().nullish(),
  "enableIntraNodeVisibility": z.boolean().nullish(),
  "defaultSnatStatus": DefaultSnatStatusCreate.nullish(),
  "enableL4ilbSubsetting": z.boolean().nullish(),
  "datapathProvider": z.string().nullish(),
  "privateIpv6GoogleAccess": z.string().nullish(),
  "dnsConfig": DnsConfigCreate.nullish(),
  "serviceExternalIpsConfig": ServiceExternalIpsConfigCreate.nullish(),
  "gatewayApiConfig": GatewayApiConfigCreate.nullish(),
  "enableMultiNetworking": z.boolean().nullish(),
  "networkPerformanceConfig": ClusterNetworkPerformanceConfigCreate.nullish(),
  "enableFqdnNetworkPolicy": z.boolean().nullish(),
  "inTransitEncryptionConfig": z.string().nullish(),
  "enableCiliumClusterwideNetworkPolicy": z.boolean().nullish(),
  "defaultEnablePrivateNodes": z.boolean().nullish(),
  "disableL4LbFirewallReconciliation": z.boolean().nullish(),
});

const NetworkPolicyCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "provider": z.string().nullish(),
});

const GpuSharingConfigCreate: z.ZodType = z.object({
  "gpuSharingStrategy": z.string().nullish(),
  "maxSharedClientsPerGpu": z.string().nullish(),
});

const GpuDriverInstallationConfigCreate: z.ZodType = z.object({
  "gpuDriverVersion": z.string().nullish(),
});

const AcceleratorConfigCreate: z.ZodType = z.object({
  "acceleratorCount": z.string().nullish(),
  "acceleratorType": z.string().nullish(),
  "gpuPartitionSize": z.string().nullish(),
  "gpuSharingConfig": GpuSharingConfigCreate.nullish(),
  "gpuDriverInstallationConfig": GpuDriverInstallationConfigCreate.nullish(),
});

const AdvancedMachineFeaturesCreate: z.ZodType = z.object({
  "threadsPerCore": z.string().nullish(),
  "enableNestedVirtualization": z.boolean().nullish(),
});

const EphemeralStorageLocalSsdConfigCreate: z.ZodType = z.object({
  "localSsdCount": z.number().int().nullish(),
});

const FastSocketCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const GcfsConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const VirtualNicCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const NodeKubeletConfigCreate: z.ZodType = z.object({
  "cpuManagerPolicy": z.string().nullish(),
  "cpuCfsQuota": z.boolean().nullish(),
  "cpuCfsQuotaPeriod": z.string().nullish(),
  "podPidsLimit": z.string().nullish(),
  "insecureKubeletReadonlyPortEnabled": z.boolean().nullish(),
});

const LinuxNodeConfigCreate: z.ZodType = z.object({
  "sysctls": z.record(z.string(), z.string().nullable()).nullish(),
  "cgroupMode": z.string().nullish(),
});

const LocalNvmeSsdBlockConfigCreate: z.ZodType = z.object({
  "localSsdCount": z.number().int().nullish(),
});

const LoggingVariantConfigCreate: z.ZodType = z.object({
  "variant": z.string().nullish(),
});

const NodePoolLoggingConfigCreate: z.ZodType = z.object({
  "variantConfig": LoggingVariantConfigCreate.nullish(),
});

const ReservationAffinityCreate: z.ZodType = z.object({
  "consumeReservationType": z.string().nullish(),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const SandboxConfigCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const SecondaryBootDiskCreate: z.ZodType = z.object({
  "diskImage": z.string().nullish(),
  "mode": z.string().nullish(),
});

const NodeAffinityCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const SoleTenantConfigCreate: z.ZodType = z.object({
  "nodeAffinities": z.array(NodeAffinityCreate).nullish(),
});

const NodeTaintCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
  "effect": z.string().nullish(),
});

const WindowsNodeConfigCreate: z.ZodType = z.object({
  "osVersion": z.string().nullish(),
});

const WorkloadMetadataConfigCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const NodeConfigCreate: z.ZodType = z.object({
  "accelerators": z.array(AcceleratorConfigCreate).nullish(),
  "advancedMachineFeatures": AdvancedMachineFeaturesCreate.nullish(),
  "bootDiskKmsKey": z.string().nullish(),
  "confidentialNodes": ConfidentialNodesCreate.nullish(),
  "diskSizeGb": z.number().int().nullish(),
  "diskType": z.string().nullish(),
  "enableConfidentialStorage": z.boolean().nullish(),
  "ephemeralStorageLocalSsdConfig": EphemeralStorageLocalSsdConfigCreate
    .nullish(),
  "fastSocket": FastSocketCreate.nullish(),
  "gcfsConfig": GcfsConfigCreate.nullish(),
  "gvnic": VirtualNicCreate.nullish(),
  "imageType": z.string().nullish(),
  "kubeletConfig": NodeKubeletConfigCreate.nullish(),
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
  "linuxNodeConfig": LinuxNodeConfigCreate.nullish(),
  "localNvmeSsdBlockConfig": LocalNvmeSsdBlockConfigCreate.nullish(),
  "localSsdCount": z.number().int().nullish(),
  "loggingConfig": NodePoolLoggingConfigCreate.nullish(),
  "machineType": z.string().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "minCpuPlatform": z.string().nullish(),
  "nodeGroup": z.string().nullish(),
  "oauthScopes": z.array(z.string()).nullish(),
  "preemptible": z.boolean().nullish(),
  "reservationAffinity": ReservationAffinityCreate.nullish(),
  "resourceLabels": z.record(z.string(), z.string().nullable()).nullish(),
  "resourceManagerTags": ResourceManagerTagsCreate.nullish(),
  "sandboxConfig": SandboxConfigCreate.nullish(),
  "secondaryBootDisks": z.array(SecondaryBootDiskCreate).nullish(),
  "serviceAccount": z.string().nullish(),
  "shieldedInstanceConfig": ShieldedInstanceConfigCreate.nullish(),
  "soleTenantConfig": SoleTenantConfigCreate.nullish(),
  "spot": z.boolean().nullish(),
  "tags": z.array(z.string()).nullish(),
  "taints": z.array(NodeTaintCreate).nullish(),
  "windowsNodeConfig": WindowsNodeConfigCreate.nullish(),
  "workloadMetadataConfig": WorkloadMetadataConfigCreate.nullish(),
});

const NetworkTagsCreate: z.ZodType = z.object({
  "tags": z.array(z.string()).nullish(),
});

const NodePoolAutoConfigCreate: z.ZodType = z.object({
  "networkTags": NetworkTagsCreate.nullish(),
  "resourceManagerTags": ResourceManagerTagsCreate.nullish(),
});

const NodeConfigDefaultsCreate: z.ZodType = z.object({
  "gcfsConfig": GcfsConfigCreate.nullish(),
});

const NodePoolDefaultsCreate: z.ZodType = z.object({
  "nodeConfigDefaults": NodeConfigDefaultsCreate.nullish(),
});

const NodePoolAutoscalingCreate: z.ZodType = z.object({
  "autoprovisioned": z.boolean().nullish(),
  "enabled": z.boolean().nullish(),
  "locationPolicy": z.string().nullish(),
  "maxNodeCount": z.number().int().nullish(),
  "minNodeCount": z.number().int().nullish(),
  "totalMaxNodeCount": z.number().int().nullish(),
  "totalMinNodeCount": z.number().int().nullish(),
});

const BestEffortProvisioningCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "minProvisionNodes": z.number().int().nullish(),
});

const AdditionalNodeNetworkConfigCreate: z.ZodType = z.object({
  "network": z.string().nullish(),
  "subnetwork": z.string().nullish(),
});

const AdditionalPodNetworkConfigCreate: z.ZodType = z.object({
  "subnetwork": z.string().nullish(),
  "secondaryPodRange": z.string().nullish(),
  "maxPodsPerNode": MaxPodsConstraintCreate.nullish(),
});

const NodeNetworkConfigCreate: z.ZodType = z.object({
  "createPodRange": z.boolean().nullish(),
  "podRange": z.string().nullish(),
  "podIpv4CidrBlock": z.string().nullish(),
  "additionalNodeNetworkConfigs": z.array(AdditionalNodeNetworkConfigCreate)
    .nullish(),
  "additionalPodNetworkConfigs": z.array(AdditionalPodNetworkConfigCreate)
    .nullish(),
  "podCidrOverprovisionConfig": PodCidrOverprovisionConfigCreate.nullish(),
  "enablePrivateNodes": z.boolean().nullish(),
});

const PlacementPolicyCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "tpuTopology": z.string().nullish(),
  "policyName": z.string().nullish(),
});

const QueuedProvisioningCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const BlueGreenInfoCreate: z.ZodType = z.object({
  "phase": z.string().nullish(),
  "blueInstanceGroupUrls": z.array(z.string()).nullish(),
  "greenInstanceGroupUrls": z.array(z.string()).nullish(),
  "bluePoolDeletionStartTime": z.string().nullish(),
  "greenPoolVersion": z.string().nullish(),
});

const UpdateInfoCreate: z.ZodType = z.object({
  "blueGreenInfo": BlueGreenInfoCreate.nullish(),
});

const NodePoolCreate: z.ZodType = z.object({
  "autoscaling": NodePoolAutoscalingCreate.nullish(),
  "bestEffortProvisioning": BestEffortProvisioningCreate.nullish(),
  "conditions": z.array(StatusConditionCreate).nullish(),
  "config": NodeConfigCreate.nullish(),
  "etag": z.string().nullish(),
  "initialNodeCount": z.number().int().nullish(),
  "instanceGroupUrls": z.array(z.string()).nullish(),
  "locations": z.array(z.string()).nullish(),
  "management": NodeManagementCreate.nullish(),
  "maxPodsConstraint": MaxPodsConstraintCreate.nullish(),
  "name": z.string().nullish(),
  "networkConfig": NodeNetworkConfigCreate.nullish(),
  "placementPolicy": PlacementPolicyCreate.nullish(),
  "podIpv4CidrSize": z.number().int().nullish(),
  "queuedProvisioning": QueuedProvisioningCreate.nullish(),
  "selfLink": z.string().nullish(),
  "status": z.string().nullish(),
  "statusMessage": z.string().nullish(),
  "updateInfo": UpdateInfoCreate.nullish(),
  "upgradeSettings": UpgradeSettingsCreate.nullish(),
  "version": z.string().nullish(),
});

const FilterCreate: z.ZodType = z.object({
  "eventType": z.array(z.string()).nullish(),
});

const PubSubCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "topic": z.string().nullish(),
  "filter": FilterCreate.nullish(),
});

const NotificationConfigCreate: z.ZodType = z.object({
  "pubsub": PubSubCreate.nullish(),
});

const ParentProductConfigCreate: z.ZodType = z.object({
  "productId": z.string().nullish(),
  "projectId": z.string().nullish(),
});

const PrivateClusterMasterGlobalAccessConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const PrivateClusterConfigCreate: z.ZodType = z.object({
  "enablePrivateNodes": z.boolean().nullish(),
  "enablePrivateEndpoint": z.boolean().nullish(),
  "masterIpv4CidrBlock": z.string().nullish(),
  "privateEndpoint": z.string().nullish(),
  "publicEndpoint": z.string().nullish(),
  "peeringName": z.string().nullish(),
  "masterGlobalAccessConfig": PrivateClusterMasterGlobalAccessConfigCreate
    .nullish(),
  "privateEndpointSubnetwork": z.string().nullish(),
});

const ReleaseChannelCreate: z.ZodType = z.object({
  "channel": z.string().nullish(),
});

const BigQueryDestinationCreate: z.ZodType = z.object({
  "datasetId": z.string().nullish(),
});

const ConsumptionMeteringConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ResourceUsageExportConfigCreate: z.ZodType = z.object({
  "bigqueryDestination": BigQueryDestinationCreate.nullish(),
  "enableNetworkEgressMetering": z.boolean().nullish(),
  "consumptionMeteringConfig": ConsumptionMeteringConfigCreate.nullish(),
});

const SecurityPostureConfigCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const ShieldedNodesCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const VerticalPodAutoscalingCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const WorkloadIdentityConfigCreate: z.ZodType = z.object({
  "workloadPool": z.string().nullish(),
});

const GcpContainerClusterPropertiesCreate: z.ZodType = z.object({
  "addonsConfig": AddonsConfigCreate.nullish(),
  "authenticatorGroupsConfig": AuthenticatorGroupsConfigCreate.nullish(),
  "autopilot": AutopilotCreate.nullish(),
  "autoscaling": ClusterAutoscalingCreate.nullish(),
  "binaryAuthorization": BinaryAuthorizationCreate.nullish(),
  "clusterIpv4Cidr": z.string().nullish(),
  "conditions": z.array(StatusConditionCreate).nullish(),
  "confidentialNodes": ConfidentialNodesCreate.nullish(),
  "costManagementConfig": CostManagementConfigCreate.nullish(),
  "createTime": z.string().nullish(),
  "currentMasterVersion": z.string().nullish(),
  "currentNodeCount": z.number().int().nullish(),
  "currentNodeVersion": z.string().nullish(),
  "databaseEncryption": DatabaseEncryptionCreate.nullish(),
  "defaultMaxPodsConstraint": MaxPodsConstraintCreate.nullish(),
  "description": z.string().nullish(),
  "enableK8sBetaApis": K8sBetaApiConfigCreate.nullish(),
  "enableKubernetesAlpha": z.boolean().nullish(),
  "enableTpu": z.boolean().nullish(),
  "endpoint": z.string().nullish(),
  "enterpriseConfig": EnterpriseConfigCreate.nullish(),
  "etag": z.string().nullish(),
  "expireTime": z.string().nullish(),
  "fleet": FleetCreate.nullish(),
  "id": z.string().nullish(),
  "identityServiceConfig": IdentityServiceConfigCreate.nullish(),
  "initialClusterVersion": z.string().nullish(),
  "initialNodeCount": z.number().int().nullish(),
  "instanceGroupUrls": z.array(z.string()).nullish(),
  "ipAllocationPolicy": IpAllocationPolicyCreate.nullish(),
  "labelFingerprint": z.string().nullish(),
  "legacyAbac": LegacyAbacCreate.nullish(),
  "location": z.string().nullish(),
  "locations": z.array(z.string()).nullish(),
  "loggingConfig": LoggingConfigCreate.nullish(),
  "loggingService": z.string().nullish(),
  "maintenancePolicy": MaintenancePolicyCreate.nullish(),
  "masterAuth": MasterAuthCreate.nullish(),
  "masterAuthorizedNetworksConfig": MasterAuthorizedNetworksConfigCreate
    .nullish(),
  "meshCertificates": MeshCertificatesCreate.nullish(),
  "monitoringConfig": MonitoringConfigCreate.nullish(),
  "monitoringService": z.string().nullish(),
  "name": z.string().nullish(),
  "network": z.string().nullish(),
  "networkConfig": NetworkConfigCreate.nullish(),
  "networkPolicy": NetworkPolicyCreate.nullish(),
  "nodeConfig": NodeConfigCreate.nullish(),
  "nodeIpv4CidrSize": z.number().int().nullish(),
  "nodePoolAutoConfig": NodePoolAutoConfigCreate.nullish(),
  "nodePoolDefaults": NodePoolDefaultsCreate.nullish(),
  "nodePools": z.array(NodePoolCreate).nullish(),
  "notificationConfig": NotificationConfigCreate.nullish(),
  "parentProductConfig": ParentProductConfigCreate.nullish(),
  "privateClusterConfig": PrivateClusterConfigCreate.nullish(),
  "releaseChannel": ReleaseChannelCreate.nullish(),
  "resourceLabels": z.record(z.string(), z.string().nullable()).nullish(),
  "resourceUsageExportConfig": ResourceUsageExportConfigCreate.nullish(),
  "securityPostureConfig": SecurityPostureConfigCreate.nullish(),
  "selfLink": z.string().nullish(),
  "servicesIpv4Cidr": z.string().nullish(),
  "shieldedNodes": ShieldedNodesCreate.nullish(),
  "status": z.string().nullish(),
  "statusMessage": z.string().nullish(),
  "subnetwork": z.string().nullish(),
  "tpuIpv4CidrBlock": z.string().nullish(),
  "verticalPodAutoscaling": VerticalPodAutoscalingCreate.nullish(),
  "workloadIdentityConfig": WorkloadIdentityConfigCreate.nullish(),
  "zone": z.string().nullish(),
});

const ClusterPropertiesCreate: z.ZodType = z.object({
  "gcpProperties": GcpContainerClusterPropertiesCreate.nullish(),
  "publicCloudConnectorsResourceId": z.string().nullish(),
  "gcpProjectNumber": z.string().nullish(),
  "gcpProjectId": z.string().nullish(),
  "resourceName": z.string().nullish(),
  "publicCloudResourceName": z.string().nullish(),
  "gcpSourceSchema": z.string().nullish(),
  "gcpRegion": z.string().nullish(),
  "gcpTags": z.record(z.string(), z.string().nullable()).nullish(),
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

const HttpLoadBalancing = z.looseObject({
  "disabled": z.boolean().describe(
    "Whether the HTTP Load Balancing addon is disabled",
  ).nullish(),
});

const HorizontalPodAutoscaling = z.looseObject({
  "disabled": z.boolean().describe(
    "Whether the Horizontal Pod Autoscaling addon is disabled",
  ).nullish(),
});

const KubernetesDashboard = z.looseObject({
  "disabled": z.boolean().describe(
    "Whether the Kubernetes Dashboard addon is disabled",
  ).nullish(),
});

const NetworkPolicyConfig = z.looseObject({
  "disabled": z.boolean().describe(
    "Whether the Network Policy addon is disabled",
  ).nullish(),
});

const CloudRunConfig = z.looseObject({
  "disabled": z.boolean().describe("Whether the Cloud Run addon is disabled")
    .nullish(),
  "loadBalancerType": z.string().describe(
    "The load balancer type for Cloud Run",
  ).nullish(),
});

const DnsCacheConfig = z.looseObject({
  "enabled": z.boolean().describe("Whether the DNS Cache addon is enabled")
    .nullish(),
});

const ConfigConnectorConfig = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether the Config Connector addon is enabled",
  ).nullish(),
});

const GcePersistentDiskCsiDriverConfig = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether the GCE Persistent Disk CSI Driver addon is enabled",
  ).nullish(),
});

const GcpFilestoreCsiDriverConfig = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether the GCP Filestore CSI Driver addon is enabled",
  ).nullish(),
});

const GkeBackupAgentConfig = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether the GKE Backup Agent addon is enabled",
  ).nullish(),
});

const GcsFuseCsiDriverConfig = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether the GCS Fuse CSI Driver addon is enabled",
  ).nullish(),
});

const StatefulHaConfig = z.looseObject({
  "enabled": z.boolean().describe("Whether the Stateful HA addon is enabled")
    .nullish(),
});

const ParallelstoreCsiDriverConfig = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether the Parallelstore CSI Driver addon is enabled",
  ).nullish(),
});

const RayClusterLoggingConfig = z.looseObject({
  "enabled": z.boolean().describe("Whether Ray cluster logging is enabled")
    .nullish(),
});

const RayClusterMonitoringConfig = z.looseObject({
  "enabled": z.boolean().describe("Whether Ray cluster monitoring is enabled")
    .nullish(),
});

const RayOperatorConfig = z.looseObject({
  "enabled": z.boolean().describe("Whether the Ray Operator addon is enabled")
    .nullish(),
  "rayClusterLoggingConfig": RayClusterLoggingConfig.describe(
    "Configuration for Ray logging",
  ).nullish(),
  "rayClusterMonitoringConfig": RayClusterMonitoringConfig.describe(
    "Configuration for Ray monitoring",
  ).nullish(),
});

const HighScaleCheckpointingConfig = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether the High Scale Checkpointing addon is enabled",
  ).nullish(),
});

const LustreCsiDriverConfig = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether the Lustre CSI Driver addon is enabled",
  ).nullish(),
});

const AddonsConfig = z.looseObject({
  "httpLoadBalancing": HttpLoadBalancing.describe(
    "Configuration for the HTTP Load Balancing addon",
  ).nullish(),
  "horizontalPodAutoscaling": HorizontalPodAutoscaling.describe(
    "Configuration for the Horizontal Pod Autoscaling addon",
  ).nullish(),
  "kubernetesDashboard": KubernetesDashboard.describe(
    "Configuration for the Kubernetes Dashboard addon",
  ).nullish(),
  "networkPolicyConfig": NetworkPolicyConfig.describe(
    "Configuration for the Network Policy addon",
  ).nullish(),
  "cloudRunConfig": CloudRunConfig.describe(
    "Configuration for the Cloud Run addon",
  ).nullish(),
  "dnsCacheConfig": DnsCacheConfig.describe(
    "Configuration for the DNS Cache addon",
  ).nullish(),
  "configConnectorConfig": ConfigConnectorConfig.describe(
    "Configuration for the Config Connector addon",
  ).nullish(),
  "gcePersistentDiskCsiDriverConfig": GcePersistentDiskCsiDriverConfig.describe(
    "Configuration for the GCE Persistent Disk CSI Driver addon",
  ).nullish(),
  "gcpFilestoreCsiDriverConfig": GcpFilestoreCsiDriverConfig.describe(
    "Configuration for the GCP Filestore CSI Driver addon",
  ).nullish(),
  "gkeBackupAgentConfig": GkeBackupAgentConfig.describe(
    "Configuration for the GKE Backup Agent addon",
  ).nullish(),
  "gcsFuseCsiDriverConfig": GcsFuseCsiDriverConfig.describe(
    "Configuration for the GCS Fuse CSI Driver addon",
  ).nullish(),
  "statefulHaConfig": StatefulHaConfig.describe(
    "Configuration for the Stateful HA addon",
  ).nullish(),
  "parallelstoreCsiDriverConfig": ParallelstoreCsiDriverConfig.describe(
    "Configuration for the Parallelstore CSI Driver addon",
  ).nullish(),
  "rayOperatorConfig": RayOperatorConfig.describe(
    "Configuration for the Ray Operator addon",
  ).nullish(),
  "highScaleCheckpointingConfig": HighScaleCheckpointingConfig.describe(
    "Configuration for the High Scale Checkpointing addon",
  ).nullish(),
  "lustreCsiDriverConfig": LustreCsiDriverConfig.describe(
    "Configuration for the Lustre CSI Driver addon",
  ).nullish(),
});

const AuthenticatorGroupsConfig = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether Google Groups for RBAC and IAM are enabled",
  ).nullish(),
  "securityGroup": z.string().describe(
    "The name of the security group for the cluster",
  ).nullish(),
});

const Autopilot = z.looseObject({
  "enabled": z.boolean().describe("Whether the cluster is an Autopilot cluster")
    .nullish(),
});

const ResourceLimit = z.looseObject({
  "resourceType": z.string().describe("The type of the resource").nullish(),
  "minimum": z.string().describe(
    "Minimum amount of the resource in the cluster",
  ).nullish(),
  "maximum": z.string().describe(
    "Maximum amount of the resource in the cluster",
  ).nullish(),
});

const StandardRolloutPolicy = z.looseObject({
  "batchNodeCount": z.number().int().describe(
    "Number of blue nodes to drain in a batch.",
  ).nullish(),
  "batchPercentage": z.number().describe(
    "Percentage of the blue pool nodes to drain in a batch.",
  ).nullish(),
  "batchSoakDuration": z.string().describe(
    "Soak time after each batch gets drained.",
  ).nullish(),
});

const BlueGreenSettings = z.looseObject({
  "nodePoolSoakDuration": z.string().describe(
    "Time needed after draining entire blue pool. After this period, blue pool will be cleaned up.",
  ).nullish(),
  "standardRolloutPolicy": StandardRolloutPolicy.describe(
    "Standard policy for the blue-green upgrade.",
  ).nullish(),
});

const UpgradeSettings = z.looseObject({
  "maxSurge": z.number().int().describe(
    "The maximum number of nodes that can be created beyond the current size of the node pool during the upgrade process.",
  ).nullish(),
  "maxUnavailable": z.number().int().describe(
    "The maximum number of nodes that can be simultaneously unavailable during the upgrade process.",
  ).nullish(),
  "strategy": z.string().describe("Update strategy of the node pool.")
    .nullish(),
  "blueGreenSettings": BlueGreenSettings.describe(
    "Settings for blue-green upgrade.",
  ).nullish(),
});

const NodeManagement = z.looseObject({
  "autoUpgrade": z.boolean().describe(
    "A flag that specifies whether node auto-upgrade is enabled.",
  ).nullish(),
  "autoRepair": z.boolean().describe(
    "A flag that specifies whether the node auto-repair is enabled.",
  ).nullish(),
});

const ShieldedInstanceConfig = z.looseObject({
  "enableSecureBoot": z.boolean().describe(
    "Defines whether the instance has Secure Boot enabled",
  ).nullish(),
  "enableIntegrityMonitoring": z.boolean().describe(
    "Defines whether the instance has integrity monitoring enabled",
  ).nullish(),
});

const ResourceManagerTags = z.looseObject({
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "TagKeyId is the namespaced and unique ID of the tag key",
  ).nullish(),
});

const AutoprovisioningNodePoolDefaults = z.looseObject({
  "oauthScopes": z.array(z.string()).describe(
    "Scopes that are used by NAP when creating node pools",
  ).nullish(),
  "serviceAccount": z.string().describe(
    "The Google Cloud Platform Service Account to be used by the node VMs",
  ).nullish(),
  "upgradeSettings": UpgradeSettings.describe(
    "Upgrade settings for NAP created node pools",
  ).nullish(),
  "management": NodeManagement.describe(
    "The node management for NAP created node pools",
  ).nullish(),
  "minCpuPlatform": z.string().describe(
    "Minimum CPU platform for NAP created node pools",
  ).nullish(),
  "diskSizeGb": z.string().describe("Size of the disk attached to each node")
    .nullish(),
  "diskType": z.string().describe("Type of the disk attached to each node")
    .nullish(),
  "shieldedInstanceConfig": ShieldedInstanceConfig.describe(
    "Shielded Instance options for NAP created node pools",
  ).nullish(),
  "bootDiskKmsKey": z.string().describe(
    "Boot disk KMS key for NAP created node pools",
  ).nullish(),
  "imageType": z.string().describe(
    "The image type to use for NAP created node pools",
  ).nullish(),
  "insecureKubeletReadonlyPortEnabled": z.boolean().describe(
    "Whether the nodes are preemptible or not",
  ).nullish(),
  "enableSpotInstances": z.boolean().describe(
    "Whether the nodes are created as spot VM instances or not",
  ).nullish(),
  "resourceLabels": z.record(z.string(), z.string().nullable()).describe(
    "Resource labels for NAP created node pools",
  ).nullish(),
  "resourceManagerTags": ResourceManagerTags.describe(
    "Resource manager tags for NAP created node pools",
  ).nullish(),
});

const DefaultComputeClassConfig = z.looseObject({
  "computeClass": z.string().describe(
    "The compute class to use for NAP created node pools",
  ).nullish(),
});

const ClusterAutoscaling = z.looseObject({
  "enableNodeAutoprovisioning": z.boolean().describe(
    "Enables automatic node pool creation and deletion",
  ).nullish(),
  "resourceLimits": z.array(ResourceLimit).describe(
    "Contains global constraints regarding minimum and maximum amount of resources in the cluster",
  ).nullish(),
  "autoscalingProfile": z.string().describe("Defines the autoscaling behavior")
    .nullish(),
  "autoprovisioningNodePoolDefaults": AutoprovisioningNodePoolDefaults.describe(
    "AutoprovisioningNodePoolDefaults contains defaults for a node pool created by NAP",
  ).nullish(),
  "autoprovisioningLocations": z.array(z.string()).describe(
    "The list of Google Compute Engine zones in which the NodePool's nodes can be created by NAP",
  ).nullish(),
  "defaultComputeClassConfig": DefaultComputeClassConfig.describe(
    "Default configuration for the Compute Class of the node pool",
  ).nullish(),
});

const BinaryAuthorization = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether Binary Authorization is enabled for this cluster",
  ).nullish(),
  "evaluationMode": z.string().describe(
    "Mode of operation for Binary Authorization policy evaluation",
  ).nullish(),
});

const StatusCondition = z.looseObject({
  "code": z.string().describe(
    "Machine-readable code indicating the condition state",
  ).nullish(),
  "message": z.string().describe(
    "Human-readable message indicating details about the condition",
  ).nullish(),
  "canonicalCode": z.string().describe("Canonical code of the condition.")
    .nullish(),
});

const ConfidentialNodes = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether Confidential Nodes feature is enabled for this cluster",
  ).nullish(),
  "confidentialInstanceType": z.string().describe(
    "The type of Confidential Compute offering used by the node pool",
  ).nullish(),
});

const CostManagementConfig = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether the cost management feature is enabled",
  ).nullish(),
});

const OperationError = z.looseObject({
  "code": z.string().describe("Error code").nullish(),
  "message": z.string().describe("Error message").nullish(),
  "timestamp": z.string().describe("Timestamp when the error occurred")
    .nullish(),
  "details": z.record(z.string(), z.string().nullable()).describe(
    "Additional details about the error",
  ).nullish(),
});

const DatabaseEncryption = z.looseObject({
  "keyName": z.string().describe(
    "Name of CloudKMS key to use for the encryption of secrets",
  ).nullish(),
  "state": z.string().describe("Encryption state").nullish(),
  "decryptionKeys": z.array(z.string()).describe(
    "List of decryption keys used for encryption",
  ).nullish(),
  "lastOperationErrors": z.array(OperationError).describe(
    "Errors that occurred during the last operation",
  ).nullish(),
  "currentState": z.string().describe(
    "Current state of the database encryption",
  ).nullish(),
});

const MaxPodsConstraint = z.looseObject({
  "maxPodsPerNode": z.string().describe(
    "The maximum number of pods that can run on a node",
  ).nullish(),
});

const K8sBetaApiConfig = z.looseObject({
  "enableBetaApis": z.boolean().describe("Whether Beta APIs are enabled")
    .nullish(),
  "allowedBetaApis": z.array(z.string()).describe("List of allowed Beta APIs")
    .nullish(),
});

const EnterpriseConfig = z.looseObject({
  "enableEnterpriseFeatures": z.boolean().describe(
    "Whether enterprise features are enabled",
  ).nullish(),
  "enterpriseProjectId": z.string().describe(
    "The enterprise project ID associated with this cluster",
  ).nullish(),
  "enterpriseTier": z.string().describe("The enterprise tier level").nullish(),
});

const Fleet = z.looseObject({
  "project": z.string().describe(
    "The project number for the fleet host project",
  ).nullish(),
});

const IdentityServiceConfig = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether Identity Service is enabled for this cluster",
  ).nullish(),
});

const RangeInfo = z.looseObject({
  "rangeName": z.string().describe("The name of the range.").nullish(),
  "utilization": z.number().describe("The utilization of the range.").nullish(),
});

const AdditionalPodRangesConfig = z.looseObject({
  "podRangeInfo": z.array(RangeInfo).describe(
    "Output only. [Output only] Information for additional pod range.",
  ).nullish(),
  "podRangeNames": z.array(z.string()).describe(
    "Name for pod secondary ipv4 range which has the actual range defined ahead.",
  ).nullish(),
});

const PodCidrOverprovisionConfig = z.looseObject({
  "disable": z.boolean().describe("Whether to disable pod CIDR overprovision.")
    .nullish(),
});

const IpAllocationPolicy = z.looseObject({
  "additionalPodRangesConfig": AdditionalPodRangesConfig.describe(
    "Output only. [Output only] The additional pod ranges that are added to the cluster. These pod ranges can be used by new node pools to allocate pod IPs automatically. Once the range is removed it will not show up in IPAllocationPolicy.",
  ).nullish(),
  "clusterIpv4Cidr": z.string().describe(
    "This field is deprecated, use cluster_ipv4_cidr_block.",
  ).nullish(),
  "clusterIpv4CidrBlock": z.string().describe(
    "The IP address range for the cluster pod IPs. If this field is set, then `cluster.cluster_ipv4_cidr` must be left blank. This field is only applicable when `use_ip_aliases` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.",
  ).nullish(),
  "clusterSecondaryRangeName": z.string().describe(
    "The name of the secondary range to be used for the cluster CIDR block. The secondary range will be used for pod IP addresses. This must be an existing secondary range associated with the cluster subnetwork. This field is only applicable with use_ip_aliases is true and create_subnetwork is false.",
  ).nullish(),
  "createSubnetwork": z.boolean().describe(
    "Whether a new subnetwork will be created automatically for the cluster. This field is only applicable when `use_ip_aliases` is true.",
  ).nullish(),
  "defaultPodIpv4RangeUtilization": z.number().describe(
    "Output only. [Output only] The utilization of the cluster default IPv4 range for the pod. The ratio is Usage/[Total number of IPs in the secondary range], Usage=numNodes*numZones*podIPsPerNode.",
  ).nullish(),
  "ipv6AccessType": z.string().describe(
    "The ipv6 access type (internal or external) when create_subnetwork is true",
  ).nullish(),
  "nodeIpv4Cidr": z.string().describe(
    "This field is deprecated, use node_ipv4_cidr_block.",
  ).nullish(),
  "nodeIpv4CidrBlock": z.string().describe(
    "The IP address range of the instance IPs in this cluster. This is applicable only if `create_subnetwork` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.",
  ).nullish(),
  "podCidrOverprovisionConfig": PodCidrOverprovisionConfig.describe(
    "[PRIVATE FIELD] Pod CIDR size overprovisioning config for the cluster. Pod CIDR size per node depends on max_pods_per_node. By default, the value of max_pods_per_node is doubled and then rounded off to next power of 2 to get the size of pod CIDR block per node. Example: max_pods_per_node of 30 would result in 64 IPs (/26). This config can disable the doubling of IPs (we still round off to next power of 2) Example: max_pods_per_node of 30 will result in 32 IPs (/27) when overprovisioning is disabled.",
  ).nullish(),
  "servicesIpv4Cidr": z.string().describe(
    "This field is deprecated, use services_ipv4_cidr_block.",
  ).nullish(),
  "servicesIpv4CidrBlock": z.string().describe(
    "The IP address range of the services IPs in this cluster. If blank, a range will be automatically chosen with the default size. This field is only applicable when `use_ip_aliases` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.",
  ).nullish(),
  "servicesIpv6CidrBlock": z.string().describe(
    "Output only. [Output only] The services IPv6 CIDR block for the cluster.",
  ).nullish(),
  "servicesSecondaryRangeName": z.string().describe(
    "The name of the secondary range to be used as for the services CIDR block. The secondary range will be used for service ClusterIPs. This must be an existing secondary range associated with the cluster subnetwork. This field is only applicable with use_ip_aliases is true and create_subnetwork is false.",
  ).nullish(),
  "stackType": z.string().describe("The IP stack type of the cluster")
    .nullish(),
  "subnetIpv6CidrBlock": z.string().describe(
    "Output only. [Output only] The subnet's IPv6 CIDR block used by nodes and pods.",
  ).nullish(),
  "subnetworkName": z.string().describe(
    "A custom subnetwork name to be used if `create_subnetwork` is true. If this field is empty, then an automatic name will be chosen for the new subnetwork.",
  ).nullish(),
  "tpuIpv4CidrBlock": z.string().describe(
    "The IP address range of the Cloud TPUs in this cluster. If unspecified, a range will be automatically chosen with the default size. This field is only applicable when `use_ip_aliases` is true. If unspecified, the range will use the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.",
  ).nullish(),
  "useIpAliases": z.boolean().describe(
    "Whether alias IPs will be used for pod IPs in the cluster. This is used in conjunction with use_routes. It cannot be true if use_routes is true. If both use_ip_aliases and use_routes are false, then the server picks the default IP allocation mode",
  ).nullish(),
  "useRoutes": z.boolean().describe(
    "Whether routes will be used for pod IPs in the cluster. This is used in conjunction with use_ip_aliases. It cannot be true if use_ip_aliases is true. If both use_ip_aliases and use_routes are false, then the server picks the default IP allocation mode",
  ).nullish(),
});

const LegacyAbac = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether the Legacy Authorization mode is enabled",
  ).nullish(),
  "provider": z.string().describe(
    "The provider of the legacy ABAC authorization mode",
  ).nullish(),
});

const LoggingComponentConfig = z.looseObject({
  "enableComponents": z.array(z.string()).describe(
    "Select components to collect logs. An empty set would disable all logging.",
  ).nullish(),
});

const LoggingConfig = z.looseObject({
  "componentConfig": LoggingComponentConfig.describe(
    "Logging components configuration",
  ).nullish(),
});

const DailyMaintenanceWindow = z.looseObject({
  "startTime": z.string().describe("Time of day the maintenance window starts")
    .nullish(),
  "duration": z.string().describe("Duration of the maintenance window")
    .nullish(),
});

const TimeWindow = z.looseObject({
  "startTime": z.string().describe("The start time of the time window")
    .nullish(),
  "endTime": z.string().describe("The end time of the time window").nullish(),
});

const RecurringTimeWindow = z.looseObject({
  "window": TimeWindow.describe("The window of the first recurrence").nullish(),
  "recurrence": z.string().describe("An RRULE for how this window recurs")
    .nullish(),
});

const MaintenanceExclusionOptions = z.looseObject({
  "scope": z.string().describe("The scope of automatic upgrades to restrict")
    .nullish(),
});

const MaintenanceExclusion = z.looseObject({
  "window": TimeWindow.describe(
    "The time window during which maintenance is excluded",
  ).nullish(),
  "exclusionOptions": MaintenanceExclusionOptions.describe(
    "The scope of the exclusion",
  ).nullish(),
});

const MaintenanceWindow = z.looseObject({
  "dailyMaintenanceWindow": DailyMaintenanceWindow.describe(
    "Daily maintenance window configuration",
  ).nullish(),
  "recurringWindow": RecurringTimeWindow.describe(
    "Recurring maintenance window configuration",
  ).nullish(),
  "maintenanceExclusions": z.record(z.string(), MaintenanceExclusion.nullable())
    .describe("Exceptions to maintenance window").nullish(),
});

const MaintenancePolicy = z.looseObject({
  "window": MaintenanceWindow.describe(
    "Specifies the maintenance window for this cluster",
  ).nullish(),
  "resourceVersion": z.string().describe(
    "A hash identifying the version of this policy, so that updates to fields of the policy won't accidentally undo intermediate changes",
  ).nullish(),
});

const ClientCertificateConfig = z.looseObject({
  "issueClientCertificate": z.boolean().describe("Issue a client certificate.")
    .nullish(),
});

const MasterAuth = z.looseObject({
  "username": z.string().describe(
    "The username to use for HTTP basic authentication.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password to use for HTTP basic authentication.",
  ).nullish(),
  "clientCertificateConfig": ClientCertificateConfig.describe(
    "Configuration for client certificate authentication on the cluster.",
  ).nullish(),
  "clusterCaCertificate": z.string().describe(
    "Base64-encoded public certificate used as the root of trust for the cluster.",
  ).nullish(),
  "clientCertificate": z.string().describe(
    "Base64-encoded public certificate used by clients to authenticate to the cluster endpoint. Issued only if clientCertificateConfig is set.",
  ).nullish(),
  "clientKey": z.string().meta({ sensitive: true }).describe(
    "Base64-encoded private key used by clients to authenticate to the cluster endpoint.",
  ).nullish(),
});

const CidrBlock = z.looseObject({
  "displayName": z.string().describe(
    "An optional field for users to identify CIDR blocks",
  ).nullish(),
  "cidrBlock": z.string().describe("The CIDR block in IPv4 or IPv6 format")
    .nullish(),
});

const MasterAuthorizedNetworksConfig = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether or not master authorized networks is enabled",
  ).nullish(),
  "cidrBlocks": z.array(CidrBlock).describe(
    "External networks that can access Kubernetes master through HTTPS",
  ).nullish(),
  "gcpPublicCidrsAccessEnabled": z.boolean().describe(
    "Whether access from Google Cloud public IP addresses is enabled",
  ).nullish(),
  "privateEndpointEnforcementEnabled": z.boolean().describe(
    "Whether private endpoint enforcement is enabled",
  ).nullish(),
});

const MeshCertificates = z.looseObject({
  "enableCertificates": z.boolean().describe(
    "Whether to enable certificates for service mesh",
  ).nullish(),
});

const MonitoringComponentConfig = z.looseObject({
  "enableComponents": z.array(z.string()).describe(
    "Select components to collect metrics. An empty set would disable all monitoring.",
  ).nullish(),
});

const MonitoringConfig = z.looseObject({
  "componentConfig": MonitoringComponentConfig.describe(
    "Monitoring components configuration",
  ).nullish(),
});

const DefaultSnatStatus = z.looseObject({
  "disabled": z.boolean().describe("Whether SNAT is disabled").nullish(),
});

const DnsConfig = z.looseObject({
  "dnsScope": z.string().describe("DNS scope for the cluster").nullish(),
  "customDnsEndpoint": z.string().describe(
    "Custom DNS endpoint for the cluster",
  ).nullish(),
  "additionalDnsSearchDomains": z.array(z.string()).describe(
    "Additional DNS search domains",
  ).nullish(),
});

const ServiceExternalIpsConfig = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether Services with ExternalIPs field are allowed or not.",
  ).nullish(),
});

const GatewayApiConfig = z.looseObject({
  "channel": z.string().describe(
    "The Gateway API release channel to subscribe to",
  ).nullish(),
});

const ClusterNetworkPerformanceConfig = z.looseObject({
  "totalEgressBandwidthTier": z.string().describe(
    "Total egress bandwidth tier for the cluster",
  ).nullish(),
});

const NetworkConfig = z.looseObject({
  "network": z.string().describe("Name of the Google Compute Engine network")
    .nullish(),
  "subnetwork": z.string().describe(
    "Name of the Google Compute Engine subnetwork",
  ).nullish(),
  "enableIntraNodeVisibility": z.boolean().describe(
    "Whether Intra-node visibility is enabled for this cluster",
  ).nullish(),
  "defaultSnatStatus": DefaultSnatStatus.describe(
    "Configuration for default SNAT status",
  ).nullish(),
  "enableL4ilbSubsetting": z.boolean().describe(
    "Whether L4ILB Subsetting is enabled for this cluster",
  ).nullish(),
  "datapathProvider": z.string().describe(
    "The datapath provider for this cluster",
  ).nullish(),
  "privateIpv6GoogleAccess": z.string().describe(
    "Private IPv6 Google Access configuration",
  ).nullish(),
  "dnsConfig": DnsConfig.describe("DNS configuration for the cluster")
    .nullish(),
  "serviceExternalIpsConfig": ServiceExternalIpsConfig.describe(
    "Configuration for external IPs on services",
  ).nullish(),
  "gatewayApiConfig": GatewayApiConfig.describe("Gateway API configuration")
    .nullish(),
  "enableMultiNetworking": z.boolean().describe(
    "Whether multi-networking is enabled for this cluster",
  ).nullish(),
  "networkPerformanceConfig": ClusterNetworkPerformanceConfig.describe(
    "Network performance configuration for the cluster",
  ).nullish(),
  "enableFqdnNetworkPolicy": z.boolean().describe(
    "Whether FQDN network policy is enabled",
  ).nullish(),
  "inTransitEncryptionConfig": z.string().describe(
    "In-transit encryption configuration",
  ).nullish(),
  "enableCiliumClusterwideNetworkPolicy": z.boolean().describe(
    "Whether Cilium cluster-wide network policy is enabled",
  ).nullish(),
  "defaultEnablePrivateNodes": z.boolean().describe(
    "Whether private nodes are enabled by default",
  ).nullish(),
  "disableL4LbFirewallReconciliation": z.boolean().describe(
    "Whether to disable L4 load balancer firewall reconciliation",
  ).nullish(),
});

const NetworkPolicy = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether network policy is enabled on the cluster",
  ).nullish(),
  "provider": z.string().describe("The selected network policy provider")
    .nullish(),
});

const GpuSharingConfig = z.looseObject({
  "gpuSharingStrategy": z.string().describe(
    "The type of GPU sharing strategy to enable on the GPU node",
  ).nullish(),
  "maxSharedClientsPerGpu": z.string().describe(
    "The max number of containers that can share a physical GPU",
  ).nullish(),
});

const GpuDriverInstallationConfig = z.looseObject({
  "gpuDriverVersion": z.string().describe(
    "Mode for how the GPU driver is installed",
  ).nullish(),
});

const AcceleratorConfig = z.looseObject({
  "acceleratorCount": z.string().describe(
    "The number of the accelerator cards exposed to an instance",
  ).nullish(),
  "acceleratorType": z.string().describe("The accelerator type resource name")
    .nullish(),
  "gpuPartitionSize": z.string().describe(
    "Size of partitions to create on the GPU",
  ).nullish(),
  "gpuSharingConfig": GpuSharingConfig.describe(
    "The configuration for GPU sharing options",
  ).nullish(),
  "gpuDriverInstallationConfig": GpuDriverInstallationConfig.describe(
    "The configuration for auto-installing GPU driver",
  ).nullish(),
});

const AdvancedMachineFeatures = z.looseObject({
  "threadsPerCore": z.string().describe(
    "The number of threads per physical core",
  ).nullish(),
  "enableNestedVirtualization": z.boolean().describe(
    "Whether or not to enable nested virtualization",
  ).nullish(),
});

const EphemeralStorageLocalSsdConfig = z.looseObject({
  "localSsdCount": z.number().int().describe(
    "Number of local SSD disks to use to back ephemeral storage",
  ).nullish(),
});

const FastSocket = z.looseObject({
  "enabled": z.boolean().describe("Whether or not NCCL Fast Socket is enabled")
    .nullish(),
});

const GcfsConfig = z.looseObject({
  "enabled": z.boolean().describe("Whether to use GCFS or not").nullish(),
});

const VirtualNic = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether gVNIC features are enabled in the node pool",
  ).nullish(),
});

const NodeKubeletConfig = z.looseObject({
  "cpuManagerPolicy": z.string().describe(
    "Control the CPU management policy on the node",
  ).nullish(),
  "cpuCfsQuota": z.boolean().describe(
    "Enable CPU CFS quota enforcement for containers that specify CPU limits",
  ).nullish(),
  "cpuCfsQuotaPeriod": z.string().describe(
    "Set the CPU CFS quota period value 'cpu.cfs_period_us'",
  ).nullish(),
  "podPidsLimit": z.string().describe(
    "Set the verbosity level of the kubelet logs",
  ).nullish(),
  "insecureKubeletReadonlyPortEnabled": z.boolean().describe(
    "Set flag to enable/disable the logs verbosity for the node",
  ).nullish(),
});

const LinuxNodeConfig = z.looseObject({
  "sysctls": z.record(z.string(), z.string().nullable()).describe(
    "The Linux kernel parameters to be applied to the nodes and all pods running on the nodes",
  ).nullish(),
  "cgroupMode": z.string().describe(
    "cgroup_mode specifies the cgroup mode to be used on the node",
  ).nullish(),
});

const LocalNvmeSsdBlockConfig = z.looseObject({
  "localSsdCount": z.number().int().describe(
    "Number of raw-block local NVMe SSD disks to be attached to the node",
  ).nullish(),
});

const LoggingVariantConfig = z.looseObject({
  "variant": z.string().describe("Logging variant deployed on nodes").nullish(),
});

const NodePoolLoggingConfig = z.looseObject({
  "variantConfig": LoggingVariantConfig.describe(
    "Logging variant configuration",
  ).nullish(),
});

const ReservationAffinity = z.looseObject({
  "consumeReservationType": z.string().describe(
    "Corresponds to the type of reservation consumption",
  ).nullish(),
  "key": z.string().describe(
    "Corresponds to the label key of a reservation resource",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "Corresponds to the label value(s) of reservation resource(s)",
  ).nullish(),
});

const SandboxConfig = z.looseObject({
  "type": z.string().describe("Type of the sandbox to use for the node")
    .nullish(),
});

const SecondaryBootDisk = z.looseObject({
  "diskImage": z.string().describe(
    "Fully-qualified resource ID for an existing disk image",
  ).nullish(),
  "mode": z.string().describe("Disk boot mode").nullish(),
});

const NodeAffinity = z.looseObject({
  "key": z.string().describe("Key for NodeAffinity").nullish(),
  "operator": z.string().describe("Operator for NodeAffinity").nullish(),
  "values": z.array(z.string()).describe("Values for NodeAffinity").nullish(),
});

const SoleTenantConfig = z.looseObject({
  "nodeAffinities": z.array(NodeAffinity).describe(
    "List of node affinities associated with the sole tenant node pool",
  ).nullish(),
});

const NodeTaint = z.looseObject({
  "key": z.string().describe("Key for taint").nullish(),
  "value": z.string().describe("Value for taint").nullish(),
  "effect": z.string().describe("Effect for taint").nullish(),
});

const WindowsNodeConfig = z.looseObject({
  "osVersion": z.string().describe(
    "OSVersion specifies the Windows node config to be used on the node",
  ).nullish(),
});

const WorkloadMetadataConfig = z.looseObject({
  "mode": z.string().describe(
    "Mode is the configuration for how to expose metadata to workloads running on the node pool",
  ).nullish(),
});

const NodeConfig = z.looseObject({
  "accelerators": z.array(AcceleratorConfig).describe(
    "A list of hardware accelerators to be attached to each node. See https://cloud.google.com/compute/docs/gpus for more information about support for GPUs.",
  ).nullish(),
  "advancedMachineFeatures": AdvancedMachineFeatures.describe(
    "Advanced features for the Compute Engine VM.",
  ).nullish(),
  "bootDiskKmsKey": z.string().describe(
    "The Customer Managed Encryption Key used to encrypt the boot disk attached to each node in the node pool. This should be of the form projects/[KEY_PROJECT_ID]/locations/[LOCATION]/keyRings/[RING_NAME]/cryptoKeys/[KEY_NAME]. For more information about protecting resources with Cloud KMS Keys please see: https://cloud.google.com/compute/docs/disks/customer-managed-encryption",
  ).nullish(),
  "confidentialNodes": ConfidentialNodes.describe(
    "Confidential nodes config. All the nodes in the node pool will be Confidential VM once enabled.",
  ).nullish(),
  "diskSizeGb": z.number().int().describe(
    "Size of the disk attached to each node, specified in GB. The smallest allowed disk size is 10GB. If unspecified, the default disk size is 100GB.",
  ).nullish(),
  "diskType": z.string().describe(
    "Type of the disk attached to each node (e.g. 'pd-standard', 'pd-ssd' or 'pd-balanced') If unspecified, the default disk type is 'pd-standard'",
  ).nullish(),
  "enableConfidentialStorage": z.boolean().describe(
    "Optional. Reserved for future use.",
  ).nullish(),
  "ephemeralStorageLocalSsdConfig": EphemeralStorageLocalSsdConfig.describe(
    "Parameters for the node ephemeral storage using Local SSDs. If unspecified, ephemeral storage is backed by the boot disk.",
  ).nullish(),
  "fastSocket": FastSocket.describe(
    "Enable or disable NCCL fast socket for the node pool.",
  ).nullish(),
  "gcfsConfig": GcfsConfig.describe(
    "Google Container File System (image streaming) configs.",
  ).nullish(),
  "gvnic": VirtualNic.describe("Enable or disable gvnic in the node pool.")
    .nullish(),
  "imageType": z.string().describe(
    "The image type to use for this node. Note that for a given image type, the latest version of it will be used. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.",
  ).nullish(),
  "kubeletConfig": NodeKubeletConfig.describe("Node kubelet configs.")
    .nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "The map of Kubernetes labels (key/value pairs) to be applied to each node. These will added in addition to any default label(s) that Kubernetes may apply to the node. In case of conflict in label keys, the applied set may differ depending on the Kubernetes version -- it's best to assume the behavior is undefined and conflicts should be avoided. For more information, including usage and the valid values, see: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/",
  ).nullish(),
  "linuxNodeConfig": LinuxNodeConfig.describe(
    "Parameters that can be configured on Linux nodes.",
  ).nullish(),
  "localNvmeSsdBlockConfig": LocalNvmeSsdBlockConfig.describe(
    "Parameters for using raw-block Local NVMe SSDs.",
  ).nullish(),
  "localSsdCount": z.number().int().describe(
    "The number of local SSD disks to be attached to the node. The limit for this value is dependent upon the maximum number of disks available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information.",
  ).nullish(),
  "loggingConfig": NodePoolLoggingConfig.describe("Logging configuration.")
    .nullish(),
  "machineType": z.string().describe(
    "The name of a Google Compute Engine [machine type](https://cloud.google.com/compute/docs/machine-types) If unspecified, the default machine type is `e2-medium`.",
  ).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    'The metadata key/value pairs assigned to instances in the cluster. Keys must conform to the regexp `[a-zA-Z0-9-_]+` and be less than 128 bytes in length. These are reflected as part of a URL in the metadata server. Additionally, to avoid ambiguity, keys must not conflict with any other metadata keys for the project or be one of the reserved keys: - \\"cluster-location\\" - \\"cluster-name\\" - \\"cluster-uid\\" - \\"configure-sh\\" - \\"containerd-configure-sh\\" - \\"enable-os-login\\" - \\"gci-ensure-gke-docker\\" - \\"gci-metrics-enabled\\" - \\"gci-update-strategy\\" - \\"instance-template\\" - \\"kube-env\\" - \\"startup-script\\" - \\"user-data\\" - \\"disable-address-manager\\" - \\"windows-startup-script-ps1\\" - \\"common-psm1\\" - \\"k8s-node-setup-psm1\\" - \\"install-ssh-psm1\\" - \\"user-profile-psm1\\" Values are free-form strings, and only have meaning as interpreted by the image running in the instance. The only restriction placed on them is that each value\'s size must be less than or equal to 32 KB. The total size of all keys and values must be less than 512 KB.',
  ).nullish(),
  "minCpuPlatform": z.string().describe(
    'Minimum CPU platform to be used by this instance. The instance may be scheduled on the specified or newer CPU platform. Applicable values are the friendly names of CPU platforms, such as `minCpuPlatform: "Intel Haswell"` or `minCpuPlatform: "Intel Sandy Bridge"`. For more information, read [how to specify min CPU platform](https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform)',
  ).nullish(),
  "nodeGroup": z.string().describe(
    "Setting this field will assign instances of this pool to run on the specified node group. This is useful for running workloads on [sole tenant nodes](https://cloud.google.com/compute/docs/nodes/sole-tenant-nodes).",
  ).nullish(),
  "oauthScopes": z.array(z.string()).describe(
    'The set of Google API scopes to be made available on all of the node VMs under the "default" service account. The following scopes are recommended, but not required, and by default are not included: * `https://www.googleapis.com/auth/compute` is required for mounting persistent storage on your nodes. * `https://www.googleapis.com/auth/devstorage.read_only` is required for communicating with **gcr.io** (the [Google Container Registry](https://cloud.google.com/container-registry/)). If unspecified, no scopes are added, unless Cloud Logging or Cloud Monitoring are enabled, in which case their required scopes will be added.',
  ).nullish(),
  "preemptible": z.boolean().describe(
    "Whether the nodes are created as preemptible VM instances. See: https://cloud.google.com/compute/docs/instances/preemptible for more information about preemptible VM instances.",
  ).nullish(),
  "reservationAffinity": ReservationAffinity.describe(
    "The optional reservation affinity. Setting this field will apply the specified [Zonal Compute Reservation](https://cloud.google.com/compute/docs/instances/reserving-zonal-resources) to this node pool.",
  ).nullish(),
  "resourceLabels": z.record(z.string(), z.string().nullable()).describe(
    "The resource labels for the node pool to use to annotate any related Google Compute Engine resources.",
  ).nullish(),
  "resourceManagerTags": ResourceManagerTags.describe(
    "A map of resource manager tag keys and values to be attached to the nodes.",
  ).nullish(),
  "sandboxConfig": SandboxConfig.describe(
    "Sandbox configuration for this node.",
  ).nullish(),
  "secondaryBootDisks": z.array(SecondaryBootDisk).describe(
    "List of secondary boot disks attached to the nodes.",
  ).nullish(),
  "serviceAccount": z.string().describe(
    'The Google Cloud Platform Service Account to be used by the node VMs. Specify the email address of the Service Account; otherwise, if no Service Account is specified, the "default" service account is used.',
  ).nullish(),
  "shieldedInstanceConfig": ShieldedInstanceConfig.describe(
    "Shielded Instance options.",
  ).nullish(),
  "soleTenantConfig": SoleTenantConfig.describe(
    "Parameters for node pools to be backed by shared sole tenant node groups.",
  ).nullish(),
  "spot": z.boolean().describe(
    "Spot flag for enabling Spot VM, which is a rebrand of the existing preemptible flag.",
  ).nullish(),
  "tags": z.array(z.string()).describe(
    "The list of instance tags applied to all nodes. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during cluster or node pool creation. Each tag within the list must comply with RFC1035.",
  ).nullish(),
  "taints": z.array(NodeTaint).describe(
    "List of kubernetes taints to be applied to each node. For more information, including usage and the valid values, see: https://kubernetes.io/docs/concepts/configuration/taint-and-toleration/",
  ).nullish(),
  "windowsNodeConfig": WindowsNodeConfig.describe(
    "Parameters that can be configured on Windows nodes.",
  ).nullish(),
  "workloadMetadataConfig": WorkloadMetadataConfig.describe(
    "The workload metadata configuration for this node.",
  ).nullish(),
});

const NetworkTags = z.looseObject({
  "tags": z.array(z.string()).describe("List of network tags").nullish(),
});

const NodePoolAutoConfig = z.looseObject({
  "networkTags": NetworkTags.describe(
    "The list of instance tags applied to all nodes. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during cluster creation. Each tag within the list must comply with RFC1035.",
  ).nullish(),
  "resourceManagerTags": ResourceManagerTags.describe(
    "Resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies.",
  ).nullish(),
});

const NodeConfigDefaults = z.looseObject({
  "gcfsConfig": GcfsConfig.describe(
    "GCFS (Google Container File System, also known as Riptide) options.",
  ).nullish(),
});

const NodePoolDefaults = z.looseObject({
  "nodeConfigDefaults": NodeConfigDefaults.describe(
    "Subset of NodeConfig message that has defaults.",
  ).nullish(),
});

const NodePoolAutoscaling = z.looseObject({
  "autoprovisioned": z.boolean().describe(
    "Can this node pool be deleted automatically.",
  ).nullish(),
  "enabled": z.boolean().describe("Is autoscaling enabled for this node pool.")
    .nullish(),
  "locationPolicy": z.string().describe(
    "Location policy used when scaling up a nodepool.",
  ).nullish(),
  "maxNodeCount": z.number().int().describe(
    "Maximum number of nodes for one location in the NodePool. Must be >= min_node_count. There has to be enough quota to scale up the cluster.",
  ).nullish(),
  "minNodeCount": z.number().int().describe(
    "Minimum number of nodes for one location in the NodePool. Must be >= 1 and <= max_node_count.",
  ).nullish(),
  "totalMaxNodeCount": z.number().int().describe(
    "Maximum number of nodes in the node pool. Must be greater than total_min_node_count. There has to be enough quota to scale up the cluster. The total_*_node_count fields are mutually exclusive with the *_node_count fields.",
  ).nullish(),
  "totalMinNodeCount": z.number().int().describe(
    "Minimum number of nodes in the node pool. Must be greater than 1 less than total_max_node_count. The total_*_node_count fields are mutually exclusive with the *_node_count fields.",
  ).nullish(),
});

const BestEffortProvisioning = z.looseObject({
  "enabled": z.boolean().describe(
    "When this is enabled, cluster/node pool creations will ignore non-fatal errors like stockout to best provision as many nodes as possible.",
  ).nullish(),
  "minProvisionNodes": z.number().int().describe(
    "Minimum number of nodes to be provisioned.",
  ).nullish(),
});

const AdditionalNodeNetworkConfig = z.looseObject({
  "network": z.string().describe(
    "Name of the VPC where the additional interface belongs.",
  ).nullish(),
  "subnetwork": z.string().describe(
    "Name of the subnetwork where the additional interface belongs.",
  ).nullish(),
});

const AdditionalPodNetworkConfig = z.looseObject({
  "subnetwork": z.string().describe(
    "Name of the subnetwork where the additional pod network belongs.",
  ).nullish(),
  "secondaryPodRange": z.string().describe(
    "Name of the secondary range on the subnetwork.",
  ).nullish(),
  "maxPodsPerNode": MaxPodsConstraint.describe(
    "The maximum number of pods per node which use this pod network.",
  ).nullish(),
});

const NodeNetworkConfig = z.looseObject({
  "createPodRange": z.boolean().describe(
    "Whether to create a pod range for this node pool.",
  ).nullish(),
  "podRange": z.string().describe("The ID of the secondary range for pod IPs.")
    .nullish(),
  "podIpv4CidrBlock": z.string().describe(
    "The IP address range for pods in this node pool.",
  ).nullish(),
  "additionalNodeNetworkConfigs": z.array(AdditionalNodeNetworkConfig).describe(
    "Configuration of additional node network interfaces.",
  ).nullish(),
  "additionalPodNetworkConfigs": z.array(AdditionalPodNetworkConfig).describe(
    "Configuration of additional pod network interfaces.",
  ).nullish(),
  "podCidrOverprovisionConfig": PodCidrOverprovisionConfig.describe(
    "List of pod CIDR ranges to be used for the node pool.",
  ).nullish(),
  "enablePrivateNodes": z.boolean().describe("Whether to enable private nodes.")
    .nullish(),
});

const PlacementPolicy = z.looseObject({
  "type": z.string().describe("The type of placement.").nullish(),
  "tpuTopology": z.string().describe(
    "TPU placement topology for pod slice node pool.",
  ).nullish(),
  "policyName": z.string().describe(
    "If set, refers to the name of a custom resource policy supplied by the user.",
  ).nullish(),
});

const QueuedProvisioning = z.looseObject({
  "enabled": z.boolean().describe("Denotes that this nodepool is QRM specific.")
    .nullish(),
});

const BlueGreenInfo = z.looseObject({
  "phase": z.string().describe("Current blue-green upgrade phase.").nullish(),
  "blueInstanceGroupUrls": z.array(z.string()).describe(
    "The resource URLs of the managed instance groups associated with blue pool.",
  ).nullish(),
  "greenInstanceGroupUrls": z.array(z.string()).describe(
    "The resource URLs of the managed instance groups associated with green pool.",
  ).nullish(),
  "bluePoolDeletionStartTime": z.string().describe(
    "Time to start deleting blue pool to complete blue-green upgrade.",
  ).nullish(),
  "greenPoolVersion": z.string().describe(
    "The resource name of the green pool.",
  ).nullish(),
});

const UpdateInfo = z.looseObject({
  "blueGreenInfo": BlueGreenInfo.describe(
    "Information about a blue-green upgrade.",
  ).nullish(),
});

const NodePool = z.looseObject({
  "autoscaling": NodePoolAutoscaling.describe(
    "Autoscaler configuration for this NodePool. Autoscaler is enabled only if a valid configuration is present.",
  ).nullish(),
  "bestEffortProvisioning": BestEffortProvisioning.describe(
    "Enable best effort provisioning for nodes",
  ).nullish(),
  "conditions": z.array(StatusCondition).describe(
    "Which conditions caused the current node pool state.",
  ).nullish(),
  "config": NodeConfig.describe("The node configuration of the pool.")
    .nullish(),
  "etag": z.string().describe(
    "This checksum is computed by the server based on the value of node pool fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.",
  ).nullish(),
  "initialNodeCount": z.number().int().describe(
    "The initial node count for the pool. You must ensure that your Compute Engine [resource quota](https://cloud.google.com/compute/quotas) is sufficient for this number of instances. You must also have available firewall and routes quota.",
  ).nullish(),
  "instanceGroupUrls": z.array(z.string()).describe(
    "[Output only] The resource URLs of the [managed instance groups](https://cloud.google.com/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with this node pool. During the node pool blue-green upgrade operation, the URLs contain both blue and green resources.",
  ).nullish(),
  "locations": z.array(z.string()).describe(
    "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the NodePool's nodes should be located. If this value is unspecified during node pool creation, the [Cluster.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters#Cluster.FIELDS.locations) value will be used, instead. Warning: changing node pool locations will result in nodes being added and/or removed.",
  ).nullish(),
  "management": NodeManagement.describe(
    "NodeManagement configuration for this NodePool.",
  ).nullish(),
  "maxPodsConstraint": MaxPodsConstraint.describe(
    "The constraint on the maximum number of pods that can be run simultaneously on a node in the node pool.",
  ).nullish(),
  "name": z.string().describe("The name of the node pool.").nullish(),
  "networkConfig": NodeNetworkConfig.describe(
    "Networking configuration for this NodePool. If specified, it overrides the cluster-level defaults.",
  ).nullish(),
  "placementPolicy": PlacementPolicy.describe(
    "Specifies the node placement policy.",
  ).nullish(),
  "podIpv4CidrSize": z.number().int().describe(
    "[Output only] The pod CIDR block size per node in this node pool.",
  ).nullish(),
  "queuedProvisioning": QueuedProvisioning.describe(
    "Specifies the configuration of queued provisioning.",
  ).nullish(),
  "selfLink": z.string().describe(
    "[Output only] Server-defined URL for the resource.",
  ).nullish(),
  "status": z.string().describe(
    "[Output only] The status of the nodes in this pool instance.",
  ).nullish(),
  "statusMessage": z.string().describe(
    "[Output only] Deprecated. Use conditions instead. Additional information about the current status of this node pool instance, if available.",
  ).nullish(),
  "updateInfo": UpdateInfo.describe(
    "Output only. [Output only] Update info contains relevant information during a node pool update.",
  ).nullish(),
  "upgradeSettings": UpgradeSettings.describe(
    "Upgrade settings control disruption and speed of the upgrade.",
  ).nullish(),
  "version": z.string().describe(
    "The version of Kubernetes running on this NodePool's nodes. If unspecified, it defaults as described [here](https://cloud.google.com/kubernetes-engine/versioning#specifying_node_version).",
  ).nullish(),
});

const Filter = z.looseObject({
  "eventType": z.array(z.string()).describe(
    "Event types to include in the filter",
  ).nullish(),
});

const PubSub = z.looseObject({
  "enabled": z.boolean().describe("Whether notifications are enabled")
    .nullish(),
  "topic": z.string().describe("The Pub/Sub topic for notifications").nullish(),
  "filter": Filter.describe("Filter configuration for notifications").nullish(),
});

const NotificationConfig = z.looseObject({
  "pubsub": PubSub.describe("Configuration for Pub/Sub notifications")
    .nullish(),
});

const ParentProductConfig = z.looseObject({
  "productId": z.string().describe("The ID of the parent product").nullish(),
  "projectId": z.string().describe(
    "The project ID where the parent product is deployed",
  ).nullish(),
});

const PrivateClusterMasterGlobalAccessConfig = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether the cluster master is accessible globally or not",
  ).nullish(),
});

const PrivateClusterConfig = z.looseObject({
  "enablePrivateNodes": z.boolean().describe(
    "Whether nodes have internal IP addresses only",
  ).nullish(),
  "enablePrivateEndpoint": z.boolean().describe(
    "Whether the master's internal IP address is used as the cluster endpoint",
  ).nullish(),
  "masterIpv4CidrBlock": z.string().describe(
    "The IP range in CIDR notation to use for the hosted master network",
  ).nullish(),
  "privateEndpoint": z.string().describe(
    "The internal IP address of this cluster's master endpoint",
  ).nullish(),
  "publicEndpoint": z.string().describe(
    "The external IP address of this cluster's master endpoint",
  ).nullish(),
  "peeringName": z.string().describe(
    "The name of the VPC Network peering connection",
  ).nullish(),
  "masterGlobalAccessConfig": PrivateClusterMasterGlobalAccessConfig.describe(
    "Controls master global access settings",
  ).nullish(),
  "privateEndpointSubnetwork": z.string().describe(
    "Subnet to provision the master's private endpoint during cluster creation",
  ).nullish(),
});

const ReleaseChannel = z.looseObject({
  "channel": z.string().describe(
    "The release channel the cluster is subscribed to",
  ).nullish(),
});

const BigQueryDestination = z.looseObject({
  "datasetId": z.string().describe("The BigQuery dataset ID").nullish(),
});

const ConsumptionMeteringConfig = z.looseObject({
  "enabled": z.boolean().describe("Whether consumption metering is enabled")
    .nullish(),
});

const ResourceUsageExportConfig = z.looseObject({
  "bigqueryDestination": BigQueryDestination.describe(
    "Configuration to use BigQuery as destination of resource usage export",
  ).nullish(),
  "enableNetworkEgressMetering": z.boolean().describe(
    "Whether to enable network egress metering for this cluster",
  ).nullish(),
  "consumptionMeteringConfig": ConsumptionMeteringConfig.describe(
    "Configuration to enable resource consumption metering",
  ).nullish(),
});

const SecurityPostureConfig = z.looseObject({
  "mode": z.string().describe("Mode of the security posture").nullish(),
});

const ShieldedNodes = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether Shielded Nodes features are enabled on all nodes in this cluster",
  ).nullish(),
});

const VerticalPodAutoscaling = z.looseObject({
  "enabled": z.boolean().describe("Enables vertical pod autoscaling").nullish(),
});

const WorkloadIdentityConfig = z.looseObject({
  "workloadPool": z.string().describe(
    "The workload pool to attach all Kubernetes service accounts to",
  ).nullish(),
});

const GcpContainerClusterProperties = z.looseObject({
  "addonsConfig": AddonsConfig.describe(
    "Configurations for the various addons available to run in the cluster.",
  ).nullish(),
  "authenticatorGroupsConfig": AuthenticatorGroupsConfig.describe(
    "Configuration controlling RBAC group membership information.",
  ).nullish(),
  "autopilot": Autopilot.describe("Autopilot configuration for the cluster.")
    .nullish(),
  "autoscaling": ClusterAutoscaling.describe(
    "Cluster-level autoscaling configuration.",
  ).nullish(),
  "binaryAuthorization": BinaryAuthorization.describe(
    "Configuration for Binary Authorization.",
  ).nullish(),
  "clusterIpv4Cidr": z.string().describe(
    "The IP address range of the container pods in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`). Leave blank to have one automatically chosen or specify a `/14` block in `10.0.0.0/8`.",
  ).nullish(),
  "conditions": z.array(StatusCondition).describe(
    "Which conditions caused the current cluster state.",
  ).nullish(),
  "confidentialNodes": ConfidentialNodes.describe(
    "Configuration of Confidential Nodes. All the nodes in the cluster will be Confidential VM once enabled.",
  ).nullish(),
  "costManagementConfig": CostManagementConfig.describe(
    "Configuration for the fine-grained cost management feature.",
  ).nullish(),
  "createTime": z.string().describe(
    "[Output only] The time the cluster was created, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.",
  ).nullish(),
  "currentMasterVersion": z.string().describe(
    "[Output only] The current software version of the master endpoint.",
  ).nullish(),
  "currentNodeCount": z.number().int().describe(
    "[Output only] The number of nodes currently in the cluster. Deprecated. Call Kubernetes API directly to retrieve node information.",
  ).nullish(),
  "currentNodeVersion": z.string().describe(
    "[Output only] Deprecated, use [NodePools.version](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools) instead. The current version of the node software components. If they are currently at multiple versions because they're in the process of being upgraded, this reflects the minimum version of all nodes.",
  ).nullish(),
  "databaseEncryption": DatabaseEncryption.describe(
    "Configuration of etcd encryption.",
  ).nullish(),
  "defaultMaxPodsConstraint": MaxPodsConstraint.describe(
    "The default constraint on the maximum number of pods that can be run simultaneously on a node in the node pool of this cluster. Only honored if cluster created with IP Alias support.",
  ).nullish(),
  "description": z.string().describe("An optional description of this cluster.")
    .nullish(),
  "enableK8sBetaApis": K8sBetaApiConfig.describe("Beta APIs Config").nullish(),
  "enableKubernetesAlpha": z.boolean().describe(
    "Kubernetes alpha features are enabled on this cluster. This includes alpha API groups (e.g. v1alpha1) and features that may not be production ready in the kubernetes version of the master and nodes. The cluster has no SLA for uptime and master/node upgrades are disabled. Alpha enabled clusters are automatically deleted thirty days after creation.",
  ).nullish(),
  "enableTpu": z.boolean().describe(
    "Enable the ability to use Cloud TPUs in this cluster.",
  ).nullish(),
  "endpoint": z.string().describe(
    "[Output only] The IP address of this cluster's master endpoint. The endpoint can be accessed from the internet at `https://username:password@endpoint/`. See the `masterAuth` property of this resource for username and password information.",
  ).nullish(),
  "enterpriseConfig": EnterpriseConfig.describe("GKE Enterprise Configuration.")
    .nullish(),
  "etag": z.string().describe(
    "This checksum is computed by the server based on the value of cluster fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.",
  ).nullish(),
  "expireTime": z.string().describe(
    "[Output only] The time the cluster will be automatically deleted in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.",
  ).nullish(),
  "fleet": Fleet.describe("Fleet information for the cluster.").nullish(),
  "id": z.string().describe("Output only. Unique id for the cluster.")
    .nullish(),
  "identityServiceConfig": IdentityServiceConfig.describe(
    "Configuration for Identity Service component.",
  ).nullish(),
  "initialClusterVersion": z.string().describe(
    'The initial Kubernetes version for this cluster. Valid versions are those found in validMasterVersions returned by getServerConfig. The version can be upgraded over time; such upgrades are reflected in currentMasterVersion and currentNodeVersion. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "","-": picks the default Kubernetes version',
  ).nullish(),
  "initialNodeCount": z.number().int().describe(
    'The number of nodes to create in this cluster. You must ensure that your Compute Engine [resource quota](https://cloud.google.com/compute/quotas) is sufficient for this number of instances. You must also have available firewall and routes quota. For requests, this field should only be used in lieu of a "node_pool" object, since this configuration (along with the "node_config") will be used to create a "NodePool" object with an auto-generated name. Do not use this and a node_pool at the same time. This field is deprecated, use node_pool.initial_node_count instead.',
  ).nullish(),
  "instanceGroupUrls": z.array(z.string()).describe(
    "Deprecated. Use node_pools.instance_group_urls.",
  ).nullish(),
  "ipAllocationPolicy": IpAllocationPolicy.describe(
    "Configuration for cluster IP allocation.",
  ).nullish(),
  "labelFingerprint": z.string().describe(
    "The fingerprint of the set of labels for this cluster.",
  ).nullish(),
  "legacyAbac": LegacyAbac.describe(
    "Configuration for the legacy ABAC authorization mode.",
  ).nullish(),
  "location": z.string().describe(
    "[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) or [region](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) in which the cluster resides.",
  ).nullish(),
  "locations": z.array(z.string()).describe(
    "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. This field provides a default value if [NodePool.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools#NodePool.FIELDS.locations) are not specified during node pool creation. Warning: changing cluster locations will update the [NodePool.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools#NodePool.FIELDS.locations) of all node pools and will result in nodes being added and/or removed.",
  ).nullish(),
  "loggingConfig": LoggingConfig.describe(
    "Logging configuration for the cluster.",
  ).nullish(),
  "loggingService": z.string().describe(
    "The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.",
  ).nullish(),
  "maintenancePolicy": MaintenancePolicy.describe(
    "Configure the maintenance policy for this cluster.",
  ).nullish(),
  "masterAuth": MasterAuth.describe(
    'The authentication information for accessing the master endpoint. If unspecified, the defaults are used: For clusters before v1.12, if master_auth is unspecified, `username` will be set to "admin", a random password will be generated, and a client certificate will be issued.',
  ).nullish(),
  "masterAuthorizedNetworksConfig": MasterAuthorizedNetworksConfig.describe(
    "The configuration options for master authorized networks feature.",
  ).nullish(),
  "meshCertificates": MeshCertificates.describe(
    "Configuration for issuance of mTLS keys and certificates to Kubernetes pods.",
  ).nullish(),
  "monitoringConfig": MonitoringConfig.describe(
    "Monitoring configuration for the cluster.",
  ).nullish(),
  "monitoringService": z.string().describe(
    'The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
  ).nullish(),
  "name": z.string().describe(
    "The name of this cluster. The name must be unique within this project and location (e.g. zone or region), and can be up to 40 characters with the following restrictions: * Lowercase letters, numbers, and hyphens only. * Must start with a letter. * Must end with a number or a letter.",
  ).nullish(),
  "network": z.string().describe(
    "The name of the Google Compute Engine [network](https://cloud.google.com/compute/docs/networks-and-firewalls#networks) to which the cluster is connected. If left unspecified, the `default` network will be used.",
  ).nullish(),
  "networkConfig": NetworkConfig.describe(
    "Configuration for cluster networking.",
  ).nullish(),
  "networkPolicy": NetworkPolicy.describe(
    "Configuration options for the NetworkPolicy feature.",
  ).nullish(),
  "nodeConfig": NodeConfig.describe(
    'Parameters used in creating the cluster\'s nodes. For requests, this field should only be used in lieu of a "node_pool" object, since this configuration (along with the "initial_node_count") will be used to create a "NodePool" object with an auto-generated name. Do not use this and a node_pool at the same time. For responses, this field will be populated with the node configuration of the first node pool. (For configuration of each node pool, see `node_pool.config`) If unspecified, the defaults are used. This field is deprecated, use node_pool.config instead.',
  ).nullish(),
  "nodeIpv4CidrSize": z.number().int().describe(
    "[Output only] The size of the address space on each node for hosting containers. This is provisioned from within the `container_ipv4_cidr` range. This field will only be set when cluster is in route-based network mode.",
  ).nullish(),
  "nodePoolAutoConfig": NodePoolAutoConfig.describe(
    "Node pool configs that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters.",
  ).nullish(),
  "nodePoolDefaults": NodePoolDefaults.describe(
    "Default NodePool settings for the entire cluster. These settings are overridden if specified on the specific NodePool object.",
  ).nullish(),
  "nodePools": z.array(NodePool).describe(
    'The node pools associated with this cluster. This field should not be set if "node_config" or "initial_node_count" are specified.',
  ).nullish(),
  "notificationConfig": NotificationConfig.describe(
    "Notification configuration of the cluster.",
  ).nullish(),
  "parentProductConfig": ParentProductConfig.describe(
    "The configuration of the parent product of the cluster. This field is used by Google internal products that are built on top of the GKE cluster and take the ownership of the cluster.",
  ).nullish(),
  "privateClusterConfig": PrivateClusterConfig.describe(
    "Configuration for private cluster.",
  ).nullish(),
  "releaseChannel": ReleaseChannel.describe(
    "Release channel configuration. If left unspecified on cluster creation and a version is specified, the cluster is enrolled in the most mature release channel where the version is available (first checking STABLE, then REGULAR, and finally RAPID). Otherwise, if no release channel configuration and no version is specified, the cluster is enrolled in the REGULAR channel with its default version.",
  ).nullish(),
  "resourceLabels": z.record(z.string(), z.string().nullable()).describe(
    "The resource labels for the cluster to use to annotate any related Google Compute Engine resources.",
  ).nullish(),
  "resourceUsageExportConfig": ResourceUsageExportConfig.describe(
    "Configuration for exporting resource usages. Resource usage export is disabled when this config is unspecified.",
  ).nullish(),
  "securityPostureConfig": SecurityPostureConfig.describe(
    "Enable/Disable Security Posture API features for the cluster.",
  ).nullish(),
  "selfLink": z.string().describe(
    "[Output only] Server-defined URL for the resource.",
  ).nullish(),
  "servicesIpv4Cidr": z.string().describe(
    "[Output only] The IP address range of the Kubernetes services in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `1.2.3.4/29`). Service addresses are typically put in the last `/16` from the container CIDR.",
  ).nullish(),
  "shieldedNodes": ShieldedNodes.describe("Shielded Nodes configuration.")
    .nullish(),
  "status": z.string().describe(
    "[Output only] The current status of this cluster.",
  ).nullish(),
  "statusMessage": z.string().describe(
    "[Output only] Deprecated. Use conditions instead. Additional information about the current status of this cluster, if available.",
  ).nullish(),
  "subnetwork": z.string().describe(
    "The name of the Google Compute Engine [subnetwork](https://cloud.google.com/compute/docs/subnetworks) to which the cluster is connected.",
  ).nullish(),
  "tpuIpv4CidrBlock": z.string().describe(
    "[Output only] The IP address range of the Cloud TPUs in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `1.2.3.4/29`).",
  ).nullish(),
  "verticalPodAutoscaling": VerticalPodAutoscaling.describe(
    "Cluster-level Vertical Pod Autoscaling configuration.",
  ).nullish(),
  "workloadIdentityConfig": WorkloadIdentityConfig.describe(
    "Configuration for the use of Kubernetes Service Accounts in GCP IAM policies.",
  ).nullish(),
  "zone": z.string().describe(
    "[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field is deprecated, use location instead.",
  ).nullish(),
});

const ClusterProperties = z.looseObject({
  "gcpProperties": GcpContainerClusterProperties.describe("GCP Properties")
    .nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "gcpProjectNumber": z.string().describe("GCP Project Number").nullish(),
  "gcpProjectId": z.string().describe("GCP Project Id").nullish(),
  "resourceName": z.string().describe(
    "Fully qualified resource name of the GCP resource",
  ).nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "gcpSourceSchema": z.string().describe("GCP Source Schema").nullish(),
  "gcpRegion": z.string().describe("GCP Region").nullish(),
  "gcpTags": z.record(z.string(), z.string().nullable()).describe("GCP Tags")
    .nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.string(),
  ]).describe("The status of the last operation.").nullish(),
});

const ContainerCluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of ContainerCluster").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ClusterProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ClusterPropertiesCreate.nullish(),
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
  "resourceUri": z.string().describe(
    "Resource ID this container-cluster applies to (path parameter resourceUri).",
  ).optional(),
  "properties": ClusterPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.GcpConnector/containerClusters. Registered at `@swamp/azure/gcpconnector/container-cluster`. */
export const model = {
  type: "@swamp/azure/gcpconnector/container-cluster",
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
        "Microsoft.GcpConnector/containerClusters as last read from Azure",
      schema: ContainerCluster,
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
      description: "A container-cluster found by list, named from its ARM ID",
      schema: ContainerCluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the container-cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ContainerCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the container-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a ContainerCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List container-cluster resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
