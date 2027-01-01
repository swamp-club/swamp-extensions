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

// Auto-generated extension model for @swamp/azure/azurestackhci/cluster-capacity-setting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/clusters/capacitySettings.
 *
 * Capacity Settings singleton child resource of a cluster. Exposes placement-oriented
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/capacitySettings/{capacitySettingsName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/capacitySettings/{capacitySettingsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/capacitySettings/{capacitySettingsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/capacitySettings/{capacitySettingsName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
    ],
  },
  "list:listByClusters": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/capacitySettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "clusters/capacitySettings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/capacitySettings/{capacitySettingsName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "capacitySettingsName": "name",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-02-01",
        null,
      ],
      [
        "properties",
        "2026-02-01",
        null,
      ],
      [
        "properties.appliedPolicy",
        "2026-02-01",
        null,
      ],
      [
        "properties.appliedPolicy.cpuOvercommitRatio",
        "2026-02-01",
        null,
      ],
      [
        "properties.appliedPolicy.systemReservationRatio",
        "2026-02-01",
        null,
      ],
      [
        "properties.appliedPolicy.failureDomainReservationCount",
        "2026-02-01",
        null,
      ],
      [
        "properties.appliedPolicy.reservedNodes",
        "2026-02-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AppliedCapacityPolicyInput = z.object({
  "cpuOvercommitRatio": z.number().describe(
    "Cluster-wide CPU overcommit ratio used to calculate effective vCPU capacity. Default: 1.0.",
  ).nullish(),
  "systemReservationRatio": z.number().describe(
    "Cluster-wide system reservation ratio that holds back a fraction of effective\ncapacity for platform and system overhead. Default: 0.05.",
  ).nullish(),
  "failureDomainReservationCount": z.number().int().describe(
    "Number of failure domains to reserve for n+1/n+2 style placement planning. Default: 0.",
  ).nullish(),
  "reservedNodes": z.array(z.string()).describe(
    "Explicit node names or machine references held back from placement for upgrade or\nmaintenance. Empty by default.",
  ).nullish(),
});

const AppliedCapacityPolicyCreate: z.ZodType = z.object({
  "cpuOvercommitRatio": z.number().nullish(),
  "systemReservationRatio": z.number().nullish(),
  "failureDomainReservationCount": z.number().int().nullish(),
  "reservedNodes": z.array(z.string()).nullish(),
});

const CapacitySettingPropertiesCreate: z.ZodType = z.object({
  "appliedPolicy": AppliedCapacityPolicyCreate.nullish(),
});

const AppliedCapacityPolicyUpdate: z.ZodType = z.object({
  "cpuOvercommitRatio": z.number().nullish(),
  "systemReservationRatio": z.number().nullish(),
  "failureDomainReservationCount": z.number().int().nullish(),
  "reservedNodes": z.array(z.string()).nullish(),
});

const CapacitySettingPatchPropertiesUpdate: z.ZodType = z.object({
  "appliedPolicy": AppliedCapacityPolicyUpdate.nullish(),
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

const AppliedCapacityPolicy = z.looseObject({
  "cpuOvercommitRatio": z.number().describe(
    "Cluster-wide CPU overcommit ratio used to calculate effective vCPU capacity. Default: 1.0.",
  ).nullish(),
  "systemReservationRatio": z.number().describe(
    "Cluster-wide system reservation ratio that holds back a fraction of effective\ncapacity for platform and system overhead. Default: 0.05.",
  ).nullish(),
  "failureDomainReservationCount": z.number().int().describe(
    "Number of failure domains to reserve for n+1/n+2 style placement planning. Default: 0.",
  ).nullish(),
  "reservedNodes": z.array(z.string()).describe(
    "Explicit node names or machine references held back from placement for upgrade or\nmaintenance. Empty by default.",
  ).nullish(),
});

const CapacityVolumeSnapshot = z.looseObject({
  "id": z.string().describe("Unique identifier of the volume.").nullish(),
  "path": z.string().describe("Path of the volume.").nullish(),
  "sizeInBytes": z.string().describe(
    "Total size of the volume in bytes, represented as a decimal string.",
  ).nullish(),
  "sizeRemainingInBytes": z.string().describe(
    "Remaining size of the volume in bytes, represented as a decimal string.",
  ).nullish(),
  "sizeConsumedInBytes": z.string().describe(
    "Consumed size of the volume in bytes, represented as a decimal string.",
  ).nullish(),
});

const CapacityStorageSnapshot = z.looseObject({
  "totalBytes": z.number().int().describe(
    "Sum of reportedProperties.sizeInBytes across user volumes.",
  ).nullish(),
  "consumedBytes": z.number().int().describe(
    "Sum of sizeInBytes minus sizeRemainingInBytes across user volumes.",
  ).nullish(),
  "effectiveAvailableBytes": z.number().int().describe(
    "Sum of reportedProperties.sizeRemainingInBytes across user volumes.",
  ).nullish(),
  "volumes": z.array(CapacityVolumeSnapshot).describe(
    "Capacity details for volumes reported by the cluster.",
  ).nullish(),
  "lastUpdated": z.string().describe("Last storage update time.").nullish(),
});

const CapacityCpuSnapshot = z.looseObject({
  "physicalCoreCount": z.number().int().describe(
    "Physical CPU core count (P-core count) aggregated across cluster machines.",
  ).nullish(),
  "logicalCoreCount": z.number().int().describe(
    "Logical CPU core count (L-core count) aggregated across cluster machines.",
  ).nullish(),
  "processorCount": z.number().int().describe(
    "Processor package count aggregated across cluster machines.",
  ).nullish(),
  "socketCount": z.number().int().describe(
    "CPU socket count aggregated across cluster machines.",
  ).nullish(),
  "cpuOvercommitRatio": z.number().describe(
    "Effective cluster policy value mirrored from appliedPolicy.cpuOvercommitRatio.",
  ).nullish(),
  "totalEffectiveVirtualCpuCapacity": z.number().int().describe(
    "Total cluster vCPU supply after applying cpuOvercommitRatio, before allocation\nand reservation. For v1 this is calculated from logicalCoreCount * cpuOvercommitRatio.",
  ).nullish(),
  "workloadAllocatedVirtualCpu": z.number().int().describe(
    "vCPU already allocated to workloads. This is not runtime CPU utilization.",
  ).nullish(),
  "policyReservedVirtualCpu": z.number().int().describe(
    "vCPU withheld by reserved nodes, failure-domain reservation policy, upgrade, or\nmaintenance policy.",
  ).nullish(),
  "systemReservedVirtualCpu": z.number().int().describe(
    "vCPU reserved at the machine level for the host OS and Azure Local platform\nservices before workload allocation and policy reservation.",
  ).nullish(),
  "aggregateAvailableVirtualCpu": z.number().int().describe(
    "Total remaining vCPU across nodes, derived from node-level availability after\nmachine-level system reserve, workload allocation, and policy reservation. This\nis a summed value and must not be treated as the largest VM that can fit.",
  ).nullish(),
  "lastUpdated": z.string().describe(
    "Last CPU inventory or consumption update.",
  ).nullish(),
});

const CapacityMemorySnapshot = z.looseObject({
  "totalBytes": z.number().int().describe(
    "Total memory across cluster machines, in bytes.",
  ).nullish(),
  "workloadAllocatedBytes": z.number().int().describe(
    "Memory allocated to workloads across the cluster. This is not runtime memory pressure.",
  ).nullish(),
  "policyReservedBytes": z.number().int().describe(
    "Memory withheld for host OS, Azure Local platform services, reserved nodes,\nfailure-domain reservation policy, upgrade, or maintenance policy.",
  ).nullish(),
  "systemReservedBytes": z.number().int().describe(
    "Memory reserved at the machine level for the host OS and Azure Local platform\nservices before workload allocation as well as policy reservation, in bytes.",
  ).nullish(),
  "aggregateAvailableBytes": z.number().int().describe(
    "Total remaining memory across nodes after workload allocation and\npolicy/platform reservation. Summed value; not a per-node fit guarantee.",
  ).nullish(),
  "lastUpdated": z.string().describe("Last memory update time.").nullish(),
});

const CapacityGpuGroup = z.looseObject({
  "type": z.string().describe("GPU type represented by the group.").nullish(),
  "mode": z.string().describe("GPU assignment mode represented by the group.")
    .nullish(),
  "partitionSizeInMB": z.string().describe(
    "Partition size in megabytes, represented as a decimal string.",
  ).nullish(),
  "totalAssignableGpuCount": z.string().describe(
    "Total number of assignable GPUs, represented as a decimal string.",
  ).nullish(),
  "reservedAssignableGpuCount": z.string().describe(
    "Number of assignable GPUs reserved by policy, represented as a decimal string.",
  ).nullish(),
  "consumedAssignableGpuCount": z.string().describe(
    "Number of assignable GPUs consumed by workloads, represented as a decimal string.",
  ).nullish(),
  "totalPartitionableGpuCount": z.string().describe(
    "Total number of partitionable GPUs, represented as a decimal string.",
  ).nullish(),
  "reservedPartitionableGpuCount": z.string().describe(
    "Number of partitionable GPUs reserved by policy, represented as a decimal string.",
  ).nullish(),
  "consumedPartitionableGpuCount": z.string().describe(
    "Number of partitionable GPUs consumed by workloads, represented as a decimal string.",
  ).nullish(),
});

const CapacityGpuSnapshot = z.looseObject({
  "totalGpuCount": z.number().int().describe(
    "Total GPU resources discovered across edge machines.",
  ).nullish(),
  "assignableGpuCount": z.number().int().describe(
    "Count of GPUs where properties.assignable is true.",
  ).nullish(),
  "consumedGpuCount": z.number().int().describe(
    "Count of GPUs assigned in DDA mode or otherwise consumed by workloads.",
  ).nullish(),
  "totalPartitionCount": z.number().int().describe(
    "Sum of GPU-P partitionDetails.totalPartitions across GPUs in partitioned mode.",
  ).nullish(),
  "consumedPartitionCount": z.number().int().describe(
    "Sum of GPU-P partitionDetails.assignedPartitions across GPUs in partitioned mode.",
  ).nullish(),
  "effectiveAvailablePartitionCount": z.number().int().describe(
    "GPU-P partitions available for placement after assignments and reservation policy.",
  ).nullish(),
  "groups": z.array(CapacityGpuGroup).describe(
    "GPU capacity grouped by type, mode, and partition size.",
  ).nullish(),
  "lastUpdated": z.string().describe("Last GPU inventory update time.")
    .nullish(),
});

const CapacityNetworkingSnapshot = z.looseObject({
  "totalLogicalNetworkCount": z.number().int().describe(
    "Count of workload logical networks known to the cluster. Infrastructure logical\nnetworks are excluded.",
  ).nullish(),
  "availableLogicalNetworkCount": z.number().int().describe(
    "Count of workload logical networks that can accept new VM network interfaces.\nFor static IP networks, this requires at least one available static IP address.",
  ).nullish(),
  "staticLogicalNetworkCount": z.number().int().describe(
    "Count of workload logical networks using static IP address pools.",
  ).nullish(),
  "dhcpLogicalNetworkCount": z.number().int().describe(
    "Count of workload logical networks using DHCP address assignment. DHCP IP pool\ncapacity is not calculated in v1.",
  ).nullish(),
  "totalStaticIpAddressCount": z.number().int().describe(
    "Total allocatable static IP addresses across workload logical network IP pools.",
  ).nullish(),
  "allocatedStaticIpAddressCount": z.number().int().describe(
    "Static IP addresses already assigned or reserved for VM network interfaces across\nworkload logical networks.",
  ).nullish(),
  "effectiveAvailableStaticIpAddressCount": z.number().int().describe(
    "Remaining allocatable static IP addresses across workload logical networks after\nassignments and reservations.",
  ).nullish(),
  "lastUpdated": z.string().describe(
    "Last logical network or IP pool capacity update time.",
  ).nullish(),
});

const MachineCpuCapacity = z.looseObject({
  "physicalCoreCount": z.number().int().describe(
    "Physical CPU core count on the machine.",
  ).nullish(),
  "logicalCoreCount": z.number().int().describe(
    "Logical CPU core count on the machine.",
  ).nullish(),
  "processorCount": z.number().int().describe(
    "Processor package count on the machine.",
  ).nullish(),
  "socketCount": z.number().int().describe("CPU socket count on the machine.")
    .nullish(),
  "effectiveVirtualCpuCapacity": z.number().int().describe(
    "Node-local vCPU supply after applying the cluster-level CPU overcommit policy.",
  ).nullish(),
  "systemReservedVirtualCpu": z.number().int().describe(
    "Service-computed vCPU-equivalent host and platform reserve on this machine. The\ninitial implementation may compute this as a percentage of the machine's effective\nvCPU capacity; later implementations can replace the rule with CPU model-aware\ncalculation while preserving this field.",
  ).nullish(),
  "workloadAllocatedVirtualCpu": z.number().int().describe(
    "vCPU already allocated to workloads on this machine.",
  ).nullish(),
  "policyReservedVirtualCpu": z.number().int().describe(
    "vCPU withheld from this machine because the node or its failure domain is reserved.",
  ).nullish(),
  "availableVirtualCpu": z.number().int().describe(
    "Node-local vCPU available for placement after system reserve, workload allocation,\nand policy reservation. Upper-layer systems should use this value with memory and\nother constraints to evaluate VM fit.",
  ).nullish(),
});

const MachineMemoryCapacity = z.looseObject({
  "totalBytes": z.number().int().describe(
    "Total memory on the machine, in bytes.",
  ).nullish(),
  "systemReservedBytes": z.number().int().describe(
    "Memory withheld for host OS and Azure Local platform services on this machine.",
  ).nullish(),
  "workloadAllocatedBytes": z.number().int().describe(
    "Memory allocated to workloads on this machine.",
  ).nullish(),
  "policyReservedBytes": z.number().int().describe(
    "Memory withheld from this machine because the node or its failure domain is reserved.",
  ).nullish(),
  "availableBytes": z.number().int().describe(
    "Node-local memory available for placement after system reserve, workload allocation,\nand policy reservation.",
  ).nullish(),
});

const MachineGpuCapacity = z.looseObject({
  "totalGpuCount": z.number().int().describe("Total GPUs on this machine.")
    .nullish(),
  "assignableGpuCount": z.number().int().describe(
    "Count of GPUs on this machine where properties.assignable is true.",
  ).nullish(),
  "consumedGpuCount": z.number().int().describe(
    "Count of GPUs on this machine assigned in DDA mode or otherwise consumed by workloads.",
  ).nullish(),
  "totalPartitionCount": z.number().int().describe(
    "Sum of GPU-P partitionDetails.totalPartitions across GPUs on this machine in\npartitioned mode.",
  ).nullish(),
  "consumedPartitionCount": z.number().int().describe(
    "Sum of GPU-P partitionDetails.assignedPartitions across GPUs on this machine in\npartitioned mode.",
  ).nullish(),
  "effectiveAvailablePartitionCount": z.number().int().describe(
    "GPU-P partitions available for placement on this machine after assignments and\nreservation policy.",
  ).nullish(),
  "groups": z.array(CapacityGpuGroup).describe(
    "GPU capacity on this machine grouped by type, mode, and partition size.",
  ).nullish(),
});

const CapacityMachineSnapshot = z.looseObject({
  "machineName": z.string().describe(
    "Cluster node name as reported by Arc (properties.displayName).",
  ).nullish(),
  "edgeMachineResourceId": z.string().describe(
    "ARM resource ID of the corresponding EdgeMachine resource when available.",
  ).nullish(),
  "arcMachineResourceId": z.string().describe(
    "ARM resource ID of the corresponding Arc for Server machine resource when available.",
  ).nullish(),
  "machineState": z.string().describe(
    "Cluster-perspective state of the machine, such as whether it is active, reserved,\ndraining, or excluded from placement.",
  ).nullish(),
  "connectivityStatus": z.string().describe(
    "Connectivity status reported by Arc for the underlying machine.",
  ).nullish(),
  "cpu": MachineCpuCapacity.describe("Node-local CPU capacity breakdown.")
    .nullish(),
  "memory": MachineMemoryCapacity.describe(
    "Node-local memory capacity breakdown.",
  ).nullish(),
  "gpu": MachineGpuCapacity.describe("Node-local GPU capacity breakdown.")
    .nullish(),
});

const CapacityWorkloadConsumption = z.looseObject({
  "workloadId": z.string().describe(
    "Stable device-reported workload identifier, such as the Hyper-V VM ID when available.",
  ).nullish(),
  "workloadName": z.string().describe("Hyper-V VM name reported by the node.")
    .nullish(),
  "resourceId": z.string().describe(
    "Optional ARM resource ID when the service can map the local VM to an ARM resource.",
  ).nullish(),
  "workloadType": z.string().describe(
    "Workload type. For v1 this should be VirtualMachine.",
  ).nullish(),
  "machineName": z.string().describe(
    "Cluster node name that currently hosts the workload.",
  ).nullish(),
  "workloadState": z.string().describe("Hyper-V VM state reported by the node.")
    .nullish(),
  "virtualCpu": z.number().int().describe(
    "Configured virtual processor count from Hyper-V used for vCPU allocation accounting.",
  ).nullish(),
  "memoryBytes": z.number().int().describe(
    "Maximum memory the VM can consume, in bytes, used for memory allocation accounting.\nFor a dynamic memory VM this is the Hyper-V maximum memory value; for a fixed\nmemory VM this is the configured startup memory.",
  ).nullish(),
});

const ReportedCapacitySnapshot = z.looseObject({
  "lastUpdated": z.string().describe(
    "Last time the aggregate snapshot was updated.",
  ).nullish(),
  "storage": CapacityStorageSnapshot.describe(
    "Storage capacity aggregated from eligible user Cluster Volume resources.\nInfrastructure volumes are excluded.",
  ).nullish(),
  "cpu": CapacityCpuSnapshot.describe(
    "CPU capacity summary including P-core, L-core, policy-adjusted vCPU, and consumption.",
  ).nullish(),
  "memory": CapacityMemorySnapshot.describe(
    "Memory capacity summary including supply, allocation, and policy reservation.",
  ).nullish(),
  "gpu": CapacityGpuSnapshot.describe(
    "GPU capacity summary including device, mode, partition, and assignment data.",
  ).nullish(),
  "networking": CapacityNetworkingSnapshot.describe(
    "Workload networking capacity summary covering workload logical networks and\nstatic IP address pools. Infrastructure logical networks are excluded.",
  ).nullish(),
  "machines": z.array(CapacityMachineSnapshot).describe(
    "Per-machine capacity breakdown for cluster nodes. Upper-layer placement systems\nshould use this list, with workload-specific constraints, to evaluate VM fit.",
  ).nullish(),
  "workloads": z.array(CapacityWorkloadConsumption).describe(
    "Placement-relevant workload allocation records collated from EdgeMachine\nworkload inventory across the cluster.",
  ).nullish(),
});

const CapacitySettingProperties = z.looseObject({
  "appliedPolicy": AppliedCapacityPolicy.describe(
    "Placement settings currently applied to capacity calculations. Service-hydrated\nduring cluster deployment and updatable through PATCH for Day N edits.",
  ).nullish(),
  "reportedCapacity": ReportedCapacitySnapshot.describe(
    "The latest aggregate capacity snapshot reported by the cluster, with effective\navailability already adjusted by the applied policy. Read-only.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Capacity Settings resource.",
  ).nullish(),
  "lastUpdated": z.string().describe(
    "Last time the top-level Capacity Settings projection was refreshed by the service.",
  ).nullish(),
});

const CapacitySetting = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the Capacity Settings singleton. Always `default` in v1.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CapacitySettingProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CapacitySettingPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": CapacitySettingPatchPropertiesUpdate.nullish(),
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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the cluster-capacity-setting (path parameter capacitySettingsName).",
  ).optional(),
  "properties": z.object({
    "appliedPolicy": AppliedCapacityPolicyInput.describe(
      "Placement settings currently applied to capacity calculations. Service-hydrated\nduring cluster deployment and updatable through PATCH for Day N edits.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/clusters/capacitySettings. Registered at `@swamp/azure/azurestackhci/cluster-capacity-setting`. */
export const model = {
  type: "@swamp/azure/azurestackhci/cluster-capacity-setting",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, clusterName, name, properties",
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
        "Microsoft.AzureStackHCI/clusters/capacitySettings as last read from Azure",
      schema: CapacitySetting,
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
        "A cluster-capacity-setting found by list, named from its ARM ID",
      schema: CapacitySetting,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-capacity-setting, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the Capacity Settings singleton for a cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-capacity-setting is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update the applied capacity policy on the Capacity Settings singleton (Day N",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the Capacity Settings singleton for a cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-capacity-setting resources; each is stored as an item named from its ARM ID. Operations: listByClusters.",
      arguments: z.object({
        listOperation: z.enum(["listByClusters"]).default("listByClusters")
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
