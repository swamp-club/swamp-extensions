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

// Auto-generated extension model for @swamp/azure/containerservice/managed-cluster-agent-pool-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/managedClusters/agentPools/machines.
 *
 * A machine. Contains details about the underlying virtual machine. A machine may be visible here but not in kubectl get nodes; if so it may be because the machine has not been registered with the Kubernetes API Server yet.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools/{agentPoolName}/machines/{machineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
    ],
    "headers": [
      {
        "arg": "if-match",
        "wire": "if-match",
      },
      {
        "arg": "if-none-match",
        "wire": "if-none-match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools/{agentPoolName}/machines/{machineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-01-02-preview",
      "2023-11-02-preview",
      "2023-10-02-preview",
      "2023-09-02-preview",
      "2023-08-02-preview",
      "2023-07-02-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools/{agentPoolName}/machines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-01-02-preview",
      "2023-11-02-preview",
      "2023-10-02-preview",
      "2023-09-02-preview",
      "2023-08-02-preview",
      "2023-07-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "managedClusters/agentPools/machines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools/{agentPoolName}/machines/{machineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "agentPoolName": "agentPoolName",
      "machineName": "name",
    },
    "knownApiVersions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-01-02-preview",
      "2023-11-02-preview",
      "2023-10-02-preview",
      "2023-09-02-preview",
      "2023-08-02-preview",
      "2023-07-02-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-10-01",
        null,
      ],
      [
        "properties",
        "2025-10-01",
        null,
      ],
      [
        "properties.network",
        "2025-10-01",
        null,
      ],
      [
        "properties.network.vnetSubnetID",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.network.podSubnetID",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.network.podIPAllocationMode",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.network.enableNodePublicIP",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.network.nodePublicIPPrefixID",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.network.nodePublicIPTags",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.network.nodePublicIPTags[].ipTagType",
        "2025-10-01",
        null,
      ],
      [
        "properties.network.nodePublicIPTags[].tag",
        "2025-10-01",
        null,
      ],
      [
        "properties.hardware",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.hardware.vmSize",
        "2025-10-01",
        null,
      ],
      [
        "properties.hardware.gpuInstanceProfile",
        "2025-10-01",
        null,
      ],
      [
        "properties.hardware.gpuProfile",
        "2025-10-01",
        null,
      ],
      [
        "properties.hardware.gpuProfile.driver",
        "2025-10-01",
        null,
      ],
      [
        "properties.hardware.gpuProfile.driverType",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.hardware.gpuProfile.nvidia",
        "2026-08-01",
        null,
      ],
      [
        "properties.hardware.gpuProfile.nvidia.managementMode",
        "2025-10-01",
        null,
      ],
      [
        "properties.hardware.gpuProfile.nvidia.driverMode",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.hardware.gpuProfile.nvidia.migStrategy",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.hardware.gpuProfile.nvidia.migProfiles",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.hardware.ultraSsdEnabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.operatingSystem.osType",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.osSKU",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.osDiskSizeGB",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.osDiskType",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.enableFIPS",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netCoreSomaxconn",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netCoreNetdevMaxBacklog",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netCoreRmemDefault",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netCoreRmemMax",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netCoreWmemDefault",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netCoreWmemMax",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netCoreOptmemMax",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netIpv4TcpMaxSynBacklog",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netIpv4TcpMaxTwBuckets",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netIpv4TcpFinTimeout",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netIpv4TcpKeepaliveTime",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netIpv4TcpKeepaliveProbes",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netIpv4TcpkeepaliveIntvl",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netIpv4TcpTwReuse",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netIpv4IpLocalPortRange",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netIpv4NeighDefaultGcThresh1",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netIpv4NeighDefaultGcThresh2",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netIpv4NeighDefaultGcThresh3",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netNetfilterNfConntrackMax",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.netNetfilterNfConntrackBuckets",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.fsInotifyMaxUserWatches",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.fsFileMax",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.fsAioMaxNr",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.fsNrOpen",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.kernelThreadsMax",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.vmMaxMapCount",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.vmSwappiness",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.sysctls.vmVfsCachePressure",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.transparentHugePageEnabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.transparentHugePageDefrag",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.linuxOSConfig.swapFileSizeMB",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.linuxProfile.messageOfTheDay",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.windowsProfile",
        "2025-10-01",
        null,
      ],
      [
        "properties.operatingSystem.windowsProfile.disableOutboundNat",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.kubernetes.nodeLabels",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.orchestratorVersion",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletDiskType",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.cpuManagerPolicy",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.cpuCfsQuota",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.cpuCfsQuotaPeriod",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.imageGcHighThreshold",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.imageGcLowThreshold",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.topologyManagerPolicy",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.allowedUnsafeSysctls",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.failSwapOn",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.containerLogMaxSizeMB",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.containerLogMaxFiles",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.podMaxPids",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.seccompDefault",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.kubeReserved",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.kubeReserved.cpuMillicores",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.kubeReserved.memoryMB",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.hardEvictionThreshold",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.hardEvictionThreshold.memoryAvailable",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.hardEvictionThreshold.nodeFsAvailable",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.hardEvictionThreshold.nodeFsInodesFree",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.softEvictionThreshold",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.softEvictionThreshold.memoryAvailable",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.softEvictionThreshold.nodeFsAvailable",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.softEvictionThreshold.nodeFsInodesFree",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.softEvictionGracePeriod",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.softEvictionGracePeriod.memoryAvailable",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.softEvictionGracePeriod.nodeFsAvailable",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.softEvictionGracePeriod.nodeFsInodesFree",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.kubeletConfig.evictionMaxPodGracePeriodInSeconds",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.kubernetes.nodeInitializationTaints",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.nodeTaints",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.maxPods",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.workloadRuntime",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.artifactStreamingProfile",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubernetes.artifactStreamingProfile.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.mode",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.security",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.security.enableVTPM",
        "2025-10-01",
        null,
      ],
      [
        "properties.security.enableSecureBoot",
        "2025-10-01",
        null,
      ],
      [
        "properties.security.sshAccess",
        "2025-10-01",
        null,
      ],
      [
        "properties.security.enableEncryptionAtHost",
        "2025-10-01",
        null,
      ],
      [
        "properties.priority",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.evictionPolicy",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.billing",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.billing.spotMaxPrice",
        "2025-10-01",
        null,
      ],
      [
        "properties.tags",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.localDNSProfile",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.localDNSProfile.mode",
        "2025-10-01",
        null,
      ],
      [
        "properties.localDNSProfile.vnetDNSOverrides",
        "2025-10-01",
        null,
      ],
      [
        "properties.localDNSProfile.kubeDNSOverrides",
        "2025-10-01",
        null,
      ],
      [
        "properties.capacityReservation",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.capacityReservation.capacityReservationGroup",
        "2025-10-01",
        null,
      ],
      [
        "properties.capacityReservation.capacityReservationGroup.id",
        "2025-10-01",
        null,
      ],
      [
        "zones",
        "2025-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IPTagInput: z.ZodType = z.object({
  "ipTagType": z.string().describe(
    "The IP tag type. Example: RoutingPreference.",
  ).nullish(),
  "tag": z.string().describe(
    "The value of the IP tag associated with the public IP. Example: Internet.",
  ).nullish(),
});

const MachineNetworkPropertiesInput: z.ZodType = z.object({
  "vnetSubnetID": z.string().describe(
    "The ID of the subnet which node and optionally pods will join on startup. If this is not specified, a VNET and subnet will be generated and used. If no podSubnetID is specified, this applies to nodes and pods, otherwise it applies to just nodes. This is of the form: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}",
  ).nullish(),
  "podSubnetID": z.string().describe(
    "The ID of the subnet which pods will join when launched. If omitted, pod IPs are statically assigned on the node subnet (see vnetSubnetID for more details). This is of the form: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}",
  ).nullish(),
  "podIPAllocationMode": z.string().describe(
    "Pod IP Allocation Mode. The IP allocation mode for pods on the machine. Must be used with podSubnetID. The default is 'DynamicIndividual'. Known values: DynamicIndividual, StaticBlock.",
  ).nullish(),
  "enableNodePublicIP": z.boolean().describe(
    "Whether the machine is allocated its own public IP. Some scenarios may require the machine to receive their own dedicated public IP addresses. A common scenario is for gaming workloads, where a console needs to make a direct connection to a cloud virtual machine to minimize hops. The default is false.",
  ).nullish(),
  "nodePublicIPPrefixID": z.string().describe(
    "The public IP prefix ID which VM node should use IPs from. This is of the form: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/publicIPPrefixes/{publicIPPrefixName}",
  ).nullish(),
  "nodePublicIPTags": z.array(IPTagInput).describe(
    "IPTags of instance-level public IPs.",
  ).nullish(),
});

const NvidiaGPUProfileInput: z.ZodType = z.object({
  "managementMode": z.string().describe(
    "The Managed GPU experience installs additional components, such as the Data Center GPU Manager (DCGM) metrics for monitoring, on top of the GPU driver for you. For more details of what is installed, check out aka.ms/aks/managed-gpu. Known values: Unmanaged, Managed.",
  ).nullish(),
  "driverMode": z.string().describe(
    "NVIDIA GPU resource allocation mode. DevicePlugin installs the NVIDIA\nKubernetes device plugin. DRA installs the NVIDIA DRA driver. Known values: DevicePlugin, DRA.",
  ).nullish(),
  "migStrategy": z.string().describe(
    "Sets the MIG (Multi-Instance GPU) strategy that will be used for managed MIG support. For more information about the different strategies, visit aka.ms/aks/managed-gpu. When not specified, the default is None. Known values: None, Single, Mixed.",
  ).nullish(),
  "migProfiles": z.array(z.string()).describe(
    "The ordered list of MIG (Multi-Instance GPU) partition profiles to assign to each supported NVIDIA GPU. When `migStrategy` is `Single`, exactly one profile must be specified. When `migStrategy` is `Mixed`, one or more profiles may be specified and the combination is validated against the supported MIG geometry for the agent pool's GPU VM size. The same value may appear more than once to request multiple partitions of that size. This field is mutually exclusive with the top-level `gpuInstanceProfile` property. For more information, see https://aka.ms/aks/managed-gpu.",
  ).nullish(),
});

const GPUProfileInput: z.ZodType = z.object({
  "driver": z.string().describe(
    "Whether to install GPU drivers. When it's not specified, default is Install. Known values: Install, None.",
  ).nullish(),
  "driverType": z.string().describe(
    "Specify the type of GPU driver to install when creating Windows agent pools. If not provided, AKS selects the driver based on system compatibility. This cannot be changed once the AgentPool has been created. This cannot be set on Linux AgentPools. For Linux AgentPools, the driver is selected based on system compatibility. Known values: GRID, CUDA.",
  ).nullish(),
  "nvidia": NvidiaGPUProfileInput.describe("NVIDIA-specific GPU settings.")
    .nullish(),
});

const MachineHardwareProfileInput: z.ZodType = z.object({
  "vmSize": z.string().describe(
    "The size of the VM. VM size availability varies by region. If a node contains insufficient compute resources (memory, cpu, etc) pods might fail to run correctly. For more details on restricted VM sizes, see: https://docs.microsoft.com/azure/aks/quotas-skus-regions",
  ).nullish(),
  "gpuInstanceProfile": z.string().describe(
    "GPUInstanceProfile to be used to specify GPU MIG instance profile for supported GPU VM SKU. Known values: MIG1g, MIG2g, MIG3g, MIG4g, MIG7g.",
  ).nullish(),
  "gpuProfile": GPUProfileInput.describe("The GPU settings of the machine.")
    .nullish(),
  "ultraSsdEnabled": z.boolean().describe("Whether to enable UltraSSD")
    .nullish(),
});

const SysctlConfigInput: z.ZodType = z.object({
  "netCoreSomaxconn": z.number().int().describe(
    "Sysctl setting net.core.somaxconn.",
  ).nullish(),
  "netCoreNetdevMaxBacklog": z.number().int().describe(
    "Sysctl setting net.core.netdev_max_backlog.",
  ).nullish(),
  "netCoreRmemDefault": z.number().int().describe(
    "Sysctl setting net.core.rmem_default.",
  ).nullish(),
  "netCoreRmemMax": z.number().int().describe(
    "Sysctl setting net.core.rmem_max.",
  ).nullish(),
  "netCoreWmemDefault": z.number().int().describe(
    "Sysctl setting net.core.wmem_default.",
  ).nullish(),
  "netCoreWmemMax": z.number().int().describe(
    "Sysctl setting net.core.wmem_max.",
  ).nullish(),
  "netCoreOptmemMax": z.number().int().describe(
    "Sysctl setting net.core.optmem_max.",
  ).nullish(),
  "netIpv4TcpMaxSynBacklog": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_max_syn_backlog.",
  ).nullish(),
  "netIpv4TcpMaxTwBuckets": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_max_tw_buckets.",
  ).nullish(),
  "netIpv4TcpFinTimeout": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_fin_timeout.",
  ).nullish(),
  "netIpv4TcpKeepaliveTime": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_keepalive_time.",
  ).nullish(),
  "netIpv4TcpKeepaliveProbes": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_keepalive_probes.",
  ).nullish(),
  "netIpv4TcpkeepaliveIntvl": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_keepalive_intvl.",
  ).nullish(),
  "netIpv4TcpTwReuse": z.boolean().describe(
    "Sysctl setting net.ipv4.tcp_tw_reuse.",
  ).nullish(),
  "netIpv4IpLocalPortRange": z.string().describe(
    "Sysctl setting net.ipv4.ip_local_port_range.",
  ).nullish(),
  "netIpv4NeighDefaultGcThresh1": z.number().int().describe(
    "Sysctl setting net.ipv4.neigh.default.gc_thresh1.",
  ).nullish(),
  "netIpv4NeighDefaultGcThresh2": z.number().int().describe(
    "Sysctl setting net.ipv4.neigh.default.gc_thresh2.",
  ).nullish(),
  "netIpv4NeighDefaultGcThresh3": z.number().int().describe(
    "Sysctl setting net.ipv4.neigh.default.gc_thresh3.",
  ).nullish(),
  "netNetfilterNfConntrackMax": z.number().int().describe(
    "Sysctl setting net.netfilter.nf_conntrack_max.",
  ).nullish(),
  "netNetfilterNfConntrackBuckets": z.number().int().describe(
    "Sysctl setting net.netfilter.nf_conntrack_buckets.",
  ).nullish(),
  "fsInotifyMaxUserWatches": z.number().int().describe(
    "Sysctl setting fs.inotify.max_user_watches.",
  ).nullish(),
  "fsFileMax": z.number().int().describe("Sysctl setting fs.file-max.")
    .nullish(),
  "fsAioMaxNr": z.number().int().describe("Sysctl setting fs.aio-max-nr.")
    .nullish(),
  "fsNrOpen": z.number().int().describe("Sysctl setting fs.nr_open.").nullish(),
  "kernelThreadsMax": z.number().int().describe(
    "Sysctl setting kernel.threads-max.",
  ).nullish(),
  "vmMaxMapCount": z.number().int().describe("Sysctl setting vm.max_map_count.")
    .nullish(),
  "vmSwappiness": z.number().int().describe("Sysctl setting vm.swappiness.")
    .nullish(),
  "vmVfsCachePressure": z.number().int().describe(
    "Sysctl setting vm.vfs_cache_pressure.",
  ).nullish(),
});

const LinuxOSConfigInput: z.ZodType = z.object({
  "sysctls": SysctlConfigInput.describe(
    "Sysctl settings for Linux agent nodes.",
  ).nullish(),
  "transparentHugePageEnabled": z.string().describe(
    "Whether transparent hugepages are enabled. Valid values are 'always', 'madvise', and 'never'. The default is 'always'. For more information see [Transparent Hugepages](https://www.kernel.org/doc/html/latest/admin-guide/mm/transhuge.html#admin-guide-transhuge).",
  ).nullish(),
  "transparentHugePageDefrag": z.string().describe(
    "Whether the kernel should make aggressive use of memory compaction to make more hugepages available. Valid values are 'always', 'defer', 'defer+madvise', 'madvise' and 'never'. The default is 'madvise'. For more information see [Transparent Hugepages](https://www.kernel.org/doc/html/latest/admin-guide/mm/transhuge.html#admin-guide-transhuge).",
  ).nullish(),
  "swapFileSizeMB": z.number().int().describe(
    "The size in MB of a swap file that will be created on each node.",
  ).nullish(),
});

const MachineOSProfileLinuxProfileInput: z.ZodType = z.object({
  "linuxOSConfig": LinuxOSConfigInput.describe(
    "The OS configuration of Linux machine.",
  ).nullish(),
  "messageOfTheDay": z.string().describe(
    "Message of the day for Linux nodes, base64-encoded. A base64-encoded string which will be written to /etc/motd after decoding. This allows customization of the message of the day for Linux nodes. It must not be specified for Windows nodes. It must be a static string (i.e., will be printed raw and not be executed as a script).",
  ).nullish(),
});

const AgentPoolWindowsProfileInput: z.ZodType = z.object({
  "disableOutboundNat": z.boolean().describe(
    "Whether to disable OutboundNAT in windows nodes. The default value is false. Outbound NAT can only be disabled if the cluster outboundType is NAT Gateway and the Windows agent pool does not have node public IP enabled.",
  ).nullish(),
});

const MachineOSProfileInput: z.ZodType = z.object({
  "osType": z.string().describe(
    "The operating system type. The default is Linux. Known values: Linux, Windows.",
  ).nullish(),
  "osSKU": z.string().describe(
    "Specifies the OS SKU used by the agent pool. If not specified, the default is Ubuntu if OSType=Linux or Windows2019 if OSType=Windows. And the default Windows OSSKU will be changed to Windows2022 after Windows2019 is deprecated. Known values: Ubuntu, AzureLinux, AzureLinux3, Mariner, Flatcar, CBLMariner, Windows2019, Windows2022, Ubuntu2204, Windows2025, WindowsAnnual, Ubuntu2404, AzureContainerLinux, Ubuntu2604.",
  ).nullish(),
  "osDiskSizeGB": z.number().int().describe(
    "OS Disk Size in GB to be used to specify the disk size for every machine in the master/agent pool. If you specify 0, it will apply the default osDisk size according to the vmSize specified.",
  ).nullish(),
  "osDiskType": z.string().describe(
    "The OS disk type to be used for machines in the agent pool. The default is 'Ephemeral' if the VM supports it and has a cache disk larger than the requested OSDiskSizeGB. Otherwise, defaults to 'Managed'. May not be changed after creation. For more information see [Ephemeral OS](https://docs.microsoft.com/azure/aks/cluster-configuration#ephemeral-os). Known values: Managed, Ephemeral.",
  ).nullish(),
  "enableFIPS": z.boolean().describe("Whether to use a FIPS-enabled OS.")
    .nullish(),
  "linuxProfile": MachineOSProfileLinuxProfileInput.describe(
    "The Linux machine's specific profile.",
  ).nullish(),
  "windowsProfile": AgentPoolWindowsProfileInput.describe(
    "The Windows machine's specific profile.",
  ).nullish(),
});

const KubeReservedInput: z.ZodType = z.object({
  "cpuMillicores": z.number().int().describe(
    "The amount of CPU reserved for Kubernetes system daemons, in millicores. Must be greater than or equal to 140. For example, a value of 200 means 200m (0.2 CPU cores).",
  ).nullish(),
  "memoryMB": z.number().int().describe(
    "The amount of memory reserved for Kubernetes system daemons, in MiB. Must be greater than or equal to 750.",
  ).nullish(),
});

const HardEvictionThresholdInput: z.ZodType = z.object({
  "memoryAvailable": z.string().describe(
    "The threshold for available memory below which pod eviction is triggered. Accepts absolute values (e.g. '500Mi') or percentage values (e.g. '5%'). Absolute values must be greater than or equal to 100Mi. Percentage values must be greater than or equal to 2%.",
  ).nullish(),
  "nodeFsAvailable": z.string().describe(
    "The threshold for available node filesystem space below which pod eviction is triggered. Accepts absolute values (e.g. '1Gi') or percentage values (e.g. '10%'). Must be greater than or equal to the system default of 10%.",
  ).nullish(),
  "nodeFsInodesFree": z.string().describe(
    "The threshold for available inodes on the node filesystem below which pod eviction is triggered. Accepts absolute inode counts (e.g. '100000') or percentage values (e.g. '5%'). Percentage values must be greater than or equal to the system default of 5%.",
  ).nullish(),
});

const SoftEvictionThresholdInput: z.ZodType = z.object({
  "memoryAvailable": z.string().describe(
    "The threshold for available memory below which soft pod eviction is triggered. Accepts absolute values (e.g. '500Mi') or percentage values (e.g. '5%'). Absolute minimum is 100Mi; percentage minimum is 2%. Default uses a capacity-based step ladder: 500Mi for nodes with <=8GiB, 750Mi for 16GiB, and 1024Mi (1Gi) for >=32GiB. Must also be greater than the effective hardEvictionThreshold.memoryAvailable.",
  ).nullish(),
  "nodeFsAvailable": z.string().describe(
    "The threshold for available node filesystem space below which soft pod eviction is triggered. Accepts absolute values (e.g. '1Gi') or percentage values (e.g. '10%'). Default is '12%'. Must be greater than or equal to 10% and greater than the effective hardEvictionThreshold.nodeFsAvailable.",
  ).nullish(),
  "nodeFsInodesFree": z.string().describe(
    "The threshold for available inodes on the node filesystem below which soft pod eviction is triggered. Accepts absolute inode counts (e.g. '100000') or percentage values (e.g. '5%'). Default is '7%'. Percentage values must be greater than or equal to 5% and greater than the effective hardEvictionThreshold.nodeFsInodesFree.",
  ).nullish(),
});

const SoftEvictionGracePeriodInput: z.ZodType = z.object({
  "memoryAvailable": z.string().describe(
    "The grace period for the memoryAvailable soft eviction signal, expressed as a Go-style duration string (e.g. '30s', '1m30s'). Supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'. Must be greater than or equal to '30s'. Default is '30s'.",
  ).nullish(),
  "nodeFsAvailable": z.string().describe(
    "The grace period for the nodeFsAvailable soft eviction signal, expressed as a Go-style duration string (e.g. '30s', '1m30s'). Supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'. Must be greater than or equal to '30s'. Default is '2m'.",
  ).nullish(),
  "nodeFsInodesFree": z.string().describe(
    "The grace period for the nodeFsInodesFree soft eviction signal, expressed as a Go-style duration string (e.g. '30s', '1m30s'). Supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'. Must be greater than or equal to '30s'. Default is '2m'.",
  ).nullish(),
});

const KubeletConfigInput: z.ZodType = z.object({
  "cpuManagerPolicy": z.string().describe(
    "The CPU Manager policy to use. The default is 'none'. See [Kubernetes CPU management policies](https://kubernetes.io/docs/tasks/administer-cluster/cpu-management-policies/#cpu-management-policies) for more information. Allowed values are 'none' and 'static'.",
  ).nullish(),
  "cpuCfsQuota": z.boolean().describe(
    "If CPU CFS quota enforcement is enabled for containers that specify CPU limits. The default is true.",
  ).nullish(),
  "cpuCfsQuotaPeriod": z.string().describe(
    "The CPU CFS quota period value. The default is '100ms.' Valid values are a sequence of decimal numbers with an optional fraction and a unit suffix. For example: '300ms', '2h45m'. Supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'.",
  ).nullish(),
  "imageGcHighThreshold": z.number().int().describe(
    "The percent of disk usage after which image garbage collection is always run. To disable image garbage collection, set to 100. The default is 85%",
  ).nullish(),
  "imageGcLowThreshold": z.number().int().describe(
    "The percent of disk usage before which image garbage collection is never run. This cannot be set higher than imageGcHighThreshold. The default is 80%",
  ).nullish(),
  "topologyManagerPolicy": z.string().describe(
    "The Topology Manager policy to use. For more information see [Kubernetes Topology Manager](https://kubernetes.io/docs/tasks/administer-cluster/topology-manager). The default is 'none'. Allowed values are 'none', 'best-effort', 'restricted', and 'single-numa-node'.",
  ).nullish(),
  "allowedUnsafeSysctls": z.array(z.string()).describe(
    "Allowed list of unsafe sysctls or unsafe sysctl patterns (ending in `*`).",
  ).nullish(),
  "failSwapOn": z.boolean().describe(
    "If set to true it will make the Kubelet fail to start if swap is enabled on the node.",
  ).nullish(),
  "containerLogMaxSizeMB": z.number().int().describe(
    "The maximum size (e.g. 10Mi) of container log file before it is rotated.",
  ).nullish(),
  "containerLogMaxFiles": z.number().int().describe(
    "The maximum number of container log files that can be present for a container. The number must be ≥ 2.",
  ).nullish(),
  "podMaxPids": z.number().int().describe(
    "The maximum number of processes per pod.",
  ).nullish(),
  "seccompDefault": z.string().describe(
    "Specifies the default seccomp profile applied to all workloads. If not specified, 'Unconfined' will be used by default. Known values: Unconfined, RuntimeDefault.",
  ).nullish(),
  "kubeReserved": KubeReservedInput.describe(
    "Kube-reserved values for kubelet. When a value is not set, the system-computed default based on VM size is used. See [AKS node resource reservations](https://aka.ms/aks/nodereservations) for details on computed defaults. Only applicable for Linux nodepools.",
  ).nullish(),
  "hardEvictionThreshold": HardEvictionThresholdInput.describe(
    "Hard eviction thresholds for kubelet. When a threshold is not set, the system default is used. See [AKS node resource reservations](https://aka.ms/aks/nodereservations) for details on computed defaults. Only applicable for Linux nodepools.",
  ).nullish(),
  "softEvictionThreshold": SoftEvictionThresholdInput.describe(
    "Soft eviction thresholds for kubelet. When crossed, pods are evicted after the paired softEvictionGracePeriod. System defaults apply when the cluster's `enableNodeHardening` property is true; otherwise no soft eviction is configured. For each signal (memoryAvailable, nodeFsAvailable, nodeFsInodesFree), the entries in softEvictionThreshold and softEvictionGracePeriod must be in the same state: both omitted (default), both non-empty (override), or both empty strings (opt that signal out). Only applicable for Linux nodepools. See https://kubernetes.io/docs/concepts/scheduling-eviction/node-pressure-eviction/#soft-eviction-thresholds.",
  ).nullish(),
  "softEvictionGracePeriod": SoftEvictionGracePeriodInput.describe(
    "Grace periods for soft eviction signals — how long a threshold must be held before pod eviction. Same defaulting and pairing rules as softEvictionThreshold. Values are Go-style duration strings (e.g. '1m30s'); supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'. Only applicable for Linux nodepools.",
  ).nullish(),
  "evictionMaxPodGracePeriodInSeconds": z.number().int().describe(
    "Maximum grace period, in seconds, for pods to terminate during a soft eviction; caps the pod's terminationGracePeriodSeconds. Default is 60, applied when the cluster's `enableNodeHardening` property is true. Only applicable for Linux nodepools.",
  ).nullish(),
});

const AgentPoolArtifactStreamingProfileInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Artifact streaming speeds up the cold-start of containers on a node through on-demand image loading. To use this feature, container images must also enable artifact streaming on ACR. If not specified, the default is false.",
  ).nullish(),
});

const MachineKubernetesProfileInput: z.ZodType = z.object({
  "nodeLabels": z.record(z.string(), z.string().nullable()).describe(
    "The node labels on the machine.",
  ).nullish(),
  "orchestratorVersion": z.string().describe(
    "The version of Kubernetes specified by the user. Both patch version <major.minor.patch> and <major.minor> are supported. When <major.minor> is specified, the latest supported patch version is chosen automatically.",
  ).nullish(),
  "kubeletDiskType": z.string().describe(
    "Determines the placement of emptyDir volumes, container runtime data root, and Kubelet ephemeral storage. Known values: OS, Temporary.",
  ).nullish(),
  "kubeletConfig": KubeletConfigInput.describe(
    "The Kubelet configuration on the machine.",
  ).nullish(),
  "nodeInitializationTaints": z.array(z.string()).describe(
    "Taints added on the node during creation that will not be reconciled by AKS. These taints will not be reconciled by AKS and can be removed with a kubectl call. These taints allow for required configuration to run before the node is ready to accept workloads, for example 'key1=value1:NoSchedule' that then can be removed with `kubectl taint nodes node1 key1=value1:NoSchedule-`",
  ).nullish(),
  "nodeTaints": z.array(z.string()).describe(
    "The taints added to new node during machine create. For example, key=value:NoSchedule.",
  ).nullish(),
  "maxPods": z.number().int().describe(
    "The maximum number of pods that can run on a node.",
  ).nullish(),
  "workloadRuntime": z.string().describe(
    "Determines the type of workload a node can run. Known values: OCIContainer, WasmWasi, KataMshvVmIsolation, KataVmIsolation.",
  ).nullish(),
  "artifactStreamingProfile": AgentPoolArtifactStreamingProfileInput.describe(
    "Configuration for using artifact streaming on AKS.",
  ).nullish(),
});

const MachineSecurityProfileInput: z.ZodType = z.object({
  "enableVTPM": z.boolean().describe(
    "vTPM is a Trusted Launch feature for configuring a dedicated secure vault for keys and measurements held locally on the node. For more details, see aka.ms/aks/trustedlaunch. If not specified, the default is false.",
  ).nullish(),
  "enableSecureBoot": z.boolean().describe(
    "Secure Boot is a feature of Trusted Launch which ensures that only signed operating systems and drivers can boot. For more details, see aka.ms/aks/trustedlaunch.  If not specified, the default is false.",
  ).nullish(),
  "sshAccess": z.string().describe(
    "SSH access method of an agent pool. Known values: LocalUser, Disabled, EntraId.",
  ).nullish(),
  "enableEncryptionAtHost": z.boolean().describe(
    "Whether to enable host based OS and data drive encryption. This is only supported on certain VM sizes and in certain Azure regions. For more information, see: https://docs.microsoft.com/azure/aks/enable-host-encryption",
  ).nullish(),
});

const MachineBillingProfileInput: z.ZodType = z.object({
  "spotMaxPrice": z.number().describe(
    "The max price (in US Dollars) you are willing to pay for spot instances. Possible values are any decimal value greater than zero or -1 which indicates default price to be up-to on-demand. For more details on spot pricing, see [spot VMs pricing](https://docs.microsoft.com/azure/virtual-machines/spot-vms#pricing)",
  ).nullish(),
});

const LocalDNSOverrideInput: z.ZodType = z.object({
  "queryLogging": z.string().describe(
    "Log level for DNS queries in localDNS. Known values: Error, Log.",
  ).nullish(),
  "protocol": z.string().describe(
    "Enforce TCP or prefer UDP protocol for connections from localDNS to upstream DNS server. Known values: PreferUDP, ForceTCP.",
  ).nullish(),
  "forwardDestination": z.string().describe(
    "Destination server for DNS queries to be forwarded from localDNS. Known values: ClusterCoreDNS, VnetDNS.",
  ).nullish(),
  "forwardPolicy": z.string().describe(
    "Forward policy for selecting upstream DNS server. See [forward plugin](https://coredns.io/plugins/forward) for more information. Known values: Sequential, RoundRobin, Random.",
  ).nullish(),
  "maxConcurrent": z.number().int().describe(
    "Maximum number of concurrent queries. See [forward plugin](https://coredns.io/plugins/forward) for more information.",
  ).nullish(),
  "cacheDurationInSeconds": z.number().int().describe(
    "Cache max TTL in seconds. See [cache plugin](https://coredns.io/plugins/cache) for more information.",
  ).nullish(),
  "serveStaleDurationInSeconds": z.number().int().describe(
    "Serve stale duration in seconds. See [cache plugin](https://coredns.io/plugins/cache) for more information.",
  ).nullish(),
  "serveStale": z.string().describe(
    "Policy for serving stale data. See [cache plugin](https://coredns.io/plugins/cache) for more information. Known values: Verify, Immediate, Disable.",
  ).nullish(),
});

const LocalDNSProfileInput: z.ZodType = z.object({
  "mode": z.string().describe(
    "Mode of enablement for localDNS. Known values: Preferred, Required, Disabled.",
  ).nullish(),
  "vnetDNSOverrides": z.record(z.string(), LocalDNSOverrideInput.nullable())
    .describe(
      "VnetDNS overrides apply to DNS traffic from pods with dnsPolicy:default or kubelet (referred to as VnetDNS traffic).",
    ).nullish(),
  "kubeDNSOverrides": z.record(z.string(), LocalDNSOverrideInput.nullable())
    .describe(
      "KubeDNS overrides apply to DNS traffic from pods with dnsPolicy:ClusterFirst (referred to as KubeDNS traffic).",
    ).nullish(),
});

const CapacityReservationGroupInput: z.ZodType = z.object({
  "id": z.string().describe(
    "The fully qualified resource ID of the Capacity Reservation Group to provide virtual machines from a reserved group of Machines. This is of the form: '/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Compute/capacityreservationgroups/{capacityReservationGroupName}' Customers use it to create a Machine with a specified CRG. For more information see [Capacity Reservation](aka.ms/CapacityReservation)",
  ).nullish(),
});

const CapacityReservationInput: z.ZodType = z.object({
  "capacityReservationGroup": CapacityReservationGroupInput.describe(
    "The Capacity Reservation Group to provide virtual machines from a reserved group of Machines",
  ).nullish(),
});

const MachinePropertiesInput: z.ZodType = z.object({
  "network": MachineNetworkPropertiesInput.describe(
    "network properties of the machine",
  ).nullish(),
  "hardware": MachineHardwareProfileInput.describe(
    "The hardware and GPU settings of the machine.",
  ).nullish(),
  "operatingSystem": MachineOSProfileInput.describe(
    "The operating system and disk used by the machine.",
  ).nullish(),
  "kubernetes": MachineKubernetesProfileInput.describe(
    "The Kubernetes configurations used by the machine.",
  ).nullish(),
  "mode": z.string().describe(
    "Machine only allows 'System' and 'User' mode. Known values: System, User, Gateway, ManagedSystem, Machines.",
  ).nullish(),
  "security": MachineSecurityProfileInput.describe(
    "The security settings of the machine.",
  ).nullish(),
  "priority": z.string().describe(
    "The priority for the machine. If not specified, the default is 'Regular'. Known values: Spot, Regular.",
  ).nullish(),
  "evictionPolicy": z.string().describe(
    "The eviction policy for machine. This cannot be specified unless the priority is 'Spot'. If not specified, the default is 'Delete'. Known values: Delete, Deallocate.",
  ).nullish(),
  "billing": MachineBillingProfileInput.describe(
    "The properties having to do with machine billing.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags to be persisted on the machine.",
  ).nullish(),
  "localDNSProfile": LocalDNSProfileInput.describe(
    "Configures the per-node local DNS, with VnetDNS and KubeDNS overrides. LocalDNS helps improve performance and reliability of DNS resolution in an AKS cluster. For more details see aka.ms/aks/localdns.",
  ).nullish(),
  "capacityReservation": CapacityReservationInput.describe(
    "The Capacity Reservation Group to provide virtual machines from a reserved group of Machines",
  ).nullish(),
});

const IPTagCreate: z.ZodType = z.object({
  "ipTagType": z.string().nullish(),
  "tag": z.string().nullish(),
});

const MachineNetworkPropertiesCreate: z.ZodType = z.object({
  "vnetSubnetID": z.string().nullish(),
  "podSubnetID": z.string().nullish(),
  "podIPAllocationMode": z.string().nullish(),
  "enableNodePublicIP": z.boolean().nullish(),
  "nodePublicIPPrefixID": z.string().nullish(),
  "nodePublicIPTags": z.array(IPTagCreate).nullish(),
});

const NvidiaGPUProfileCreate: z.ZodType = z.object({
  "managementMode": z.string().nullish(),
  "driverMode": z.string().nullish(),
  "migStrategy": z.string().nullish(),
  "migProfiles": z.array(z.string()).nullish(),
});

const GPUProfileCreate: z.ZodType = z.object({
  "driver": z.string().nullish(),
  "driverType": z.string().nullish(),
  "nvidia": NvidiaGPUProfileCreate.nullish(),
});

const MachineHardwareProfileCreate: z.ZodType = z.object({
  "vmSize": z.string().nullish(),
  "gpuInstanceProfile": z.string().nullish(),
  "gpuProfile": GPUProfileCreate.nullish(),
  "ultraSsdEnabled": z.boolean().nullish(),
});

const SysctlConfigCreate: z.ZodType = z.object({
  "netCoreSomaxconn": z.number().int().nullish(),
  "netCoreNetdevMaxBacklog": z.number().int().nullish(),
  "netCoreRmemDefault": z.number().int().nullish(),
  "netCoreRmemMax": z.number().int().nullish(),
  "netCoreWmemDefault": z.number().int().nullish(),
  "netCoreWmemMax": z.number().int().nullish(),
  "netCoreOptmemMax": z.number().int().nullish(),
  "netIpv4TcpMaxSynBacklog": z.number().int().nullish(),
  "netIpv4TcpMaxTwBuckets": z.number().int().nullish(),
  "netIpv4TcpFinTimeout": z.number().int().nullish(),
  "netIpv4TcpKeepaliveTime": z.number().int().nullish(),
  "netIpv4TcpKeepaliveProbes": z.number().int().nullish(),
  "netIpv4TcpkeepaliveIntvl": z.number().int().nullish(),
  "netIpv4TcpTwReuse": z.boolean().nullish(),
  "netIpv4IpLocalPortRange": z.string().nullish(),
  "netIpv4NeighDefaultGcThresh1": z.number().int().nullish(),
  "netIpv4NeighDefaultGcThresh2": z.number().int().nullish(),
  "netIpv4NeighDefaultGcThresh3": z.number().int().nullish(),
  "netNetfilterNfConntrackMax": z.number().int().nullish(),
  "netNetfilterNfConntrackBuckets": z.number().int().nullish(),
  "fsInotifyMaxUserWatches": z.number().int().nullish(),
  "fsFileMax": z.number().int().nullish(),
  "fsAioMaxNr": z.number().int().nullish(),
  "fsNrOpen": z.number().int().nullish(),
  "kernelThreadsMax": z.number().int().nullish(),
  "vmMaxMapCount": z.number().int().nullish(),
  "vmSwappiness": z.number().int().nullish(),
  "vmVfsCachePressure": z.number().int().nullish(),
});

const LinuxOSConfigCreate: z.ZodType = z.object({
  "sysctls": SysctlConfigCreate.nullish(),
  "transparentHugePageEnabled": z.string().nullish(),
  "transparentHugePageDefrag": z.string().nullish(),
  "swapFileSizeMB": z.number().int().nullish(),
});

const MachineOSProfileLinuxProfileCreate: z.ZodType = z.object({
  "linuxOSConfig": LinuxOSConfigCreate.nullish(),
  "messageOfTheDay": z.string().nullish(),
});

const AgentPoolWindowsProfileCreate: z.ZodType = z.object({
  "disableOutboundNat": z.boolean().nullish(),
});

const MachineOSProfileCreate: z.ZodType = z.object({
  "osType": z.string().nullish(),
  "osSKU": z.string().nullish(),
  "osDiskSizeGB": z.number().int().nullish(),
  "osDiskType": z.string().nullish(),
  "enableFIPS": z.boolean().nullish(),
  "linuxProfile": MachineOSProfileLinuxProfileCreate.nullish(),
  "windowsProfile": AgentPoolWindowsProfileCreate.nullish(),
});

const KubeReservedCreate: z.ZodType = z.object({
  "cpuMillicores": z.number().int().nullish(),
  "memoryMB": z.number().int().nullish(),
});

const HardEvictionThresholdCreate: z.ZodType = z.object({
  "memoryAvailable": z.string().nullish(),
  "nodeFsAvailable": z.string().nullish(),
  "nodeFsInodesFree": z.string().nullish(),
});

const SoftEvictionThresholdCreate: z.ZodType = z.object({
  "memoryAvailable": z.string().nullish(),
  "nodeFsAvailable": z.string().nullish(),
  "nodeFsInodesFree": z.string().nullish(),
});

const SoftEvictionGracePeriodCreate: z.ZodType = z.object({
  "memoryAvailable": z.string().nullish(),
  "nodeFsAvailable": z.string().nullish(),
  "nodeFsInodesFree": z.string().nullish(),
});

const KubeletConfigCreate: z.ZodType = z.object({
  "cpuManagerPolicy": z.string().nullish(),
  "cpuCfsQuota": z.boolean().nullish(),
  "cpuCfsQuotaPeriod": z.string().nullish(),
  "imageGcHighThreshold": z.number().int().nullish(),
  "imageGcLowThreshold": z.number().int().nullish(),
  "topologyManagerPolicy": z.string().nullish(),
  "allowedUnsafeSysctls": z.array(z.string()).nullish(),
  "failSwapOn": z.boolean().nullish(),
  "containerLogMaxSizeMB": z.number().int().nullish(),
  "containerLogMaxFiles": z.number().int().nullish(),
  "podMaxPids": z.number().int().nullish(),
  "seccompDefault": z.string().nullish(),
  "kubeReserved": KubeReservedCreate.nullish(),
  "hardEvictionThreshold": HardEvictionThresholdCreate.nullish(),
  "softEvictionThreshold": SoftEvictionThresholdCreate.nullish(),
  "softEvictionGracePeriod": SoftEvictionGracePeriodCreate.nullish(),
  "evictionMaxPodGracePeriodInSeconds": z.number().int().nullish(),
});

const AgentPoolArtifactStreamingProfileCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const MachineKubernetesProfileCreate: z.ZodType = z.object({
  "nodeLabels": z.record(z.string(), z.string().nullable()).nullish(),
  "orchestratorVersion": z.string().nullish(),
  "kubeletDiskType": z.string().nullish(),
  "kubeletConfig": KubeletConfigCreate.nullish(),
  "nodeInitializationTaints": z.array(z.string()).nullish(),
  "nodeTaints": z.array(z.string()).nullish(),
  "maxPods": z.number().int().nullish(),
  "workloadRuntime": z.string().nullish(),
  "artifactStreamingProfile": AgentPoolArtifactStreamingProfileCreate.nullish(),
});

const MachineSecurityProfileCreate: z.ZodType = z.object({
  "enableVTPM": z.boolean().nullish(),
  "enableSecureBoot": z.boolean().nullish(),
  "sshAccess": z.string().nullish(),
  "enableEncryptionAtHost": z.boolean().nullish(),
});

const MachineBillingProfileCreate: z.ZodType = z.object({
  "spotMaxPrice": z.number().nullish(),
});

const LocalDNSOverrideCreate: z.ZodType = z.object({
  "queryLogging": z.string().nullish(),
  "protocol": z.string().nullish(),
  "forwardDestination": z.string().nullish(),
  "forwardPolicy": z.string().nullish(),
  "maxConcurrent": z.number().int().nullish(),
  "cacheDurationInSeconds": z.number().int().nullish(),
  "serveStaleDurationInSeconds": z.number().int().nullish(),
  "serveStale": z.string().nullish(),
});

const LocalDNSProfileCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "vnetDNSOverrides": z.record(z.string(), LocalDNSOverrideCreate.nullable())
    .nullish(),
  "kubeDNSOverrides": z.record(z.string(), LocalDNSOverrideCreate.nullable())
    .nullish(),
});

const CapacityReservationGroupCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const CapacityReservationCreate: z.ZodType = z.object({
  "capacityReservationGroup": CapacityReservationGroupCreate.nullish(),
});

const MachinePropertiesCreate: z.ZodType = z.object({
  "network": MachineNetworkPropertiesCreate.nullish(),
  "hardware": MachineHardwareProfileCreate.nullish(),
  "operatingSystem": MachineOSProfileCreate.nullish(),
  "kubernetes": MachineKubernetesProfileCreate.nullish(),
  "mode": z.string().nullish(),
  "security": MachineSecurityProfileCreate.nullish(),
  "priority": z.string().nullish(),
  "evictionPolicy": z.string().nullish(),
  "billing": MachineBillingProfileCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "localDNSProfile": LocalDNSProfileCreate.nullish(),
  "capacityReservation": CapacityReservationCreate.nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const MachineIpAddress: z.ZodType = z.looseObject({
  "family": z.string().describe(
    "To determine if address belongs IPv4 or IPv6 family",
  ).nullish(),
  "ip": z.string().describe("IPv4 or IPv6 address of the machine").nullish(),
});

const IPTag: z.ZodType = z.looseObject({
  "ipTagType": z.string().describe(
    "The IP tag type. Example: RoutingPreference.",
  ).nullish(),
  "tag": z.string().describe(
    "The value of the IP tag associated with the public IP. Example: Internet.",
  ).nullish(),
});

const MachineNetworkProperties: z.ZodType = z.looseObject({
  "ipAddresses": z.array(MachineIpAddress).describe(
    "IPv4, IPv6 addresses of the machine",
  ).nullish(),
  "vnetSubnetID": z.string().describe(
    "The ID of the subnet which node and optionally pods will join on startup. If this is not specified, a VNET and subnet will be generated and used. If no podSubnetID is specified, this applies to nodes and pods, otherwise it applies to just nodes. This is of the form: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}",
  ).nullish(),
  "podSubnetID": z.string().describe(
    "The ID of the subnet which pods will join when launched. If omitted, pod IPs are statically assigned on the node subnet (see vnetSubnetID for more details). This is of the form: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}",
  ).nullish(),
  "podIPAllocationMode": z.string().describe(
    "Pod IP Allocation Mode. The IP allocation mode for pods on the machine. Must be used with podSubnetID. The default is 'DynamicIndividual'.",
  ).nullish(),
  "enableNodePublicIP": z.boolean().describe(
    "Whether the machine is allocated its own public IP. Some scenarios may require the machine to receive their own dedicated public IP addresses. A common scenario is for gaming workloads, where a console needs to make a direct connection to a cloud virtual machine to minimize hops. The default is false.",
  ).nullish(),
  "nodePublicIPPrefixID": z.string().describe(
    "The public IP prefix ID which VM node should use IPs from. This is of the form: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/publicIPPrefixes/{publicIPPrefixName}",
  ).nullish(),
  "nodePublicIPTags": z.array(IPTag).describe(
    "IPTags of instance-level public IPs.",
  ).nullish(),
});

const NvidiaGPUProfile: z.ZodType = z.looseObject({
  "managementMode": z.string().describe(
    "The Managed GPU experience installs additional components, such as the Data Center GPU Manager (DCGM) metrics for monitoring, on top of the GPU driver for you. For more details of what is installed, check out aka.ms/aks/managed-gpu.",
  ).nullish(),
  "driverMode": z.string().describe(
    "NVIDIA GPU resource allocation mode. DevicePlugin installs the NVIDIA\nKubernetes device plugin. DRA installs the NVIDIA DRA driver.",
  ).nullish(),
  "migStrategy": z.string().describe(
    "Sets the MIG (Multi-Instance GPU) strategy that will be used for managed MIG support. For more information about the different strategies, visit aka.ms/aks/managed-gpu. When not specified, the default is None.",
  ).nullish(),
  "migProfiles": z.array(z.string()).describe(
    "The ordered list of MIG (Multi-Instance GPU) partition profiles to assign to each supported NVIDIA GPU. When `migStrategy` is `Single`, exactly one profile must be specified. When `migStrategy` is `Mixed`, one or more profiles may be specified and the combination is validated against the supported MIG geometry for the agent pool's GPU VM size. The same value may appear more than once to request multiple partitions of that size. This field is mutually exclusive with the top-level `gpuInstanceProfile` property. For more information, see https://aka.ms/aks/managed-gpu.",
  ).nullish(),
});

const GPUProfile: z.ZodType = z.looseObject({
  "driver": z.string().describe(
    "Whether to install GPU drivers. When it's not specified, default is Install.",
  ).nullish(),
  "driverType": z.string().describe(
    "Specify the type of GPU driver to install when creating Windows agent pools. If not provided, AKS selects the driver based on system compatibility. This cannot be changed once the AgentPool has been created. This cannot be set on Linux AgentPools. For Linux AgentPools, the driver is selected based on system compatibility.",
  ).nullish(),
  "nvidia": NvidiaGPUProfile.describe("NVIDIA-specific GPU settings.")
    .nullish(),
});

const MachineHardwareProfile: z.ZodType = z.looseObject({
  "vmSize": z.string().describe(
    "The size of the VM. VM size availability varies by region. If a node contains insufficient compute resources (memory, cpu, etc) pods might fail to run correctly. For more details on restricted VM sizes, see: https://docs.microsoft.com/azure/aks/quotas-skus-regions",
  ).nullish(),
  "gpuInstanceProfile": z.string().describe(
    "GPUInstanceProfile to be used to specify GPU MIG instance profile for supported GPU VM SKU.",
  ).nullish(),
  "gpuProfile": GPUProfile.describe("The GPU settings of the machine.")
    .nullish(),
  "ultraSsdEnabled": z.boolean().describe("Whether to enable UltraSSD")
    .nullish(),
});

const SysctlConfig: z.ZodType = z.looseObject({
  "netCoreSomaxconn": z.number().int().describe(
    "Sysctl setting net.core.somaxconn.",
  ).nullish(),
  "netCoreNetdevMaxBacklog": z.number().int().describe(
    "Sysctl setting net.core.netdev_max_backlog.",
  ).nullish(),
  "netCoreRmemDefault": z.number().int().describe(
    "Sysctl setting net.core.rmem_default.",
  ).nullish(),
  "netCoreRmemMax": z.number().int().describe(
    "Sysctl setting net.core.rmem_max.",
  ).nullish(),
  "netCoreWmemDefault": z.number().int().describe(
    "Sysctl setting net.core.wmem_default.",
  ).nullish(),
  "netCoreWmemMax": z.number().int().describe(
    "Sysctl setting net.core.wmem_max.",
  ).nullish(),
  "netCoreOptmemMax": z.number().int().describe(
    "Sysctl setting net.core.optmem_max.",
  ).nullish(),
  "netIpv4TcpMaxSynBacklog": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_max_syn_backlog.",
  ).nullish(),
  "netIpv4TcpMaxTwBuckets": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_max_tw_buckets.",
  ).nullish(),
  "netIpv4TcpFinTimeout": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_fin_timeout.",
  ).nullish(),
  "netIpv4TcpKeepaliveTime": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_keepalive_time.",
  ).nullish(),
  "netIpv4TcpKeepaliveProbes": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_keepalive_probes.",
  ).nullish(),
  "netIpv4TcpkeepaliveIntvl": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_keepalive_intvl.",
  ).nullish(),
  "netIpv4TcpTwReuse": z.boolean().describe(
    "Sysctl setting net.ipv4.tcp_tw_reuse.",
  ).nullish(),
  "netIpv4IpLocalPortRange": z.string().describe(
    "Sysctl setting net.ipv4.ip_local_port_range.",
  ).nullish(),
  "netIpv4NeighDefaultGcThresh1": z.number().int().describe(
    "Sysctl setting net.ipv4.neigh.default.gc_thresh1.",
  ).nullish(),
  "netIpv4NeighDefaultGcThresh2": z.number().int().describe(
    "Sysctl setting net.ipv4.neigh.default.gc_thresh2.",
  ).nullish(),
  "netIpv4NeighDefaultGcThresh3": z.number().int().describe(
    "Sysctl setting net.ipv4.neigh.default.gc_thresh3.",
  ).nullish(),
  "netNetfilterNfConntrackMax": z.number().int().describe(
    "Sysctl setting net.netfilter.nf_conntrack_max.",
  ).nullish(),
  "netNetfilterNfConntrackBuckets": z.number().int().describe(
    "Sysctl setting net.netfilter.nf_conntrack_buckets.",
  ).nullish(),
  "fsInotifyMaxUserWatches": z.number().int().describe(
    "Sysctl setting fs.inotify.max_user_watches.",
  ).nullish(),
  "fsFileMax": z.number().int().describe("Sysctl setting fs.file-max.")
    .nullish(),
  "fsAioMaxNr": z.number().int().describe("Sysctl setting fs.aio-max-nr.")
    .nullish(),
  "fsNrOpen": z.number().int().describe("Sysctl setting fs.nr_open.").nullish(),
  "kernelThreadsMax": z.number().int().describe(
    "Sysctl setting kernel.threads-max.",
  ).nullish(),
  "vmMaxMapCount": z.number().int().describe("Sysctl setting vm.max_map_count.")
    .nullish(),
  "vmSwappiness": z.number().int().describe("Sysctl setting vm.swappiness.")
    .nullish(),
  "vmVfsCachePressure": z.number().int().describe(
    "Sysctl setting vm.vfs_cache_pressure.",
  ).nullish(),
});

const LinuxOSConfig: z.ZodType = z.looseObject({
  "sysctls": SysctlConfig.describe("Sysctl settings for Linux agent nodes.")
    .nullish(),
  "transparentHugePageEnabled": z.string().describe(
    "Whether transparent hugepages are enabled. Valid values are 'always', 'madvise', and 'never'. The default is 'always'. For more information see [Transparent Hugepages](https://www.kernel.org/doc/html/latest/admin-guide/mm/transhuge.html#admin-guide-transhuge).",
  ).nullish(),
  "transparentHugePageDefrag": z.string().describe(
    "Whether the kernel should make aggressive use of memory compaction to make more hugepages available. Valid values are 'always', 'defer', 'defer+madvise', 'madvise' and 'never'. The default is 'madvise'. For more information see [Transparent Hugepages](https://www.kernel.org/doc/html/latest/admin-guide/mm/transhuge.html#admin-guide-transhuge).",
  ).nullish(),
  "swapFileSizeMB": z.number().int().describe(
    "The size in MB of a swap file that will be created on each node.",
  ).nullish(),
});

const MachineOSProfileLinuxProfile: z.ZodType = z.looseObject({
  "linuxOSConfig": LinuxOSConfig.describe(
    "The OS configuration of Linux machine.",
  ).nullish(),
  "messageOfTheDay": z.string().describe(
    "Message of the day for Linux nodes, base64-encoded. A base64-encoded string which will be written to /etc/motd after decoding. This allows customization of the message of the day for Linux nodes. It must not be specified for Windows nodes. It must be a static string (i.e., will be printed raw and not be executed as a script).",
  ).nullish(),
});

const AgentPoolWindowsProfile: z.ZodType = z.looseObject({
  "disableOutboundNat": z.boolean().describe(
    "Whether to disable OutboundNAT in windows nodes. The default value is false. Outbound NAT can only be disabled if the cluster outboundType is NAT Gateway and the Windows agent pool does not have node public IP enabled.",
  ).nullish(),
});

const MachineOSProfile: z.ZodType = z.looseObject({
  "osType": z.string().describe(
    "The operating system type. The default is Linux.",
  ).nullish(),
  "osSKU": z.string().describe(
    "Specifies the OS SKU used by the agent pool. If not specified, the default is Ubuntu if OSType=Linux or Windows2019 if OSType=Windows. And the default Windows OSSKU will be changed to Windows2022 after Windows2019 is deprecated.",
  ).nullish(),
  "osDiskSizeGB": z.number().int().describe(
    "OS Disk Size in GB to be used to specify the disk size for every machine in the master/agent pool. If you specify 0, it will apply the default osDisk size according to the vmSize specified.",
  ).nullish(),
  "osDiskType": z.string().describe(
    "The OS disk type to be used for machines in the agent pool. The default is 'Ephemeral' if the VM supports it and has a cache disk larger than the requested OSDiskSizeGB. Otherwise, defaults to 'Managed'. May not be changed after creation. For more information see [Ephemeral OS](https://docs.microsoft.com/azure/aks/cluster-configuration#ephemeral-os).",
  ).nullish(),
  "enableFIPS": z.boolean().describe("Whether to use a FIPS-enabled OS.")
    .nullish(),
  "linuxProfile": MachineOSProfileLinuxProfile.describe(
    "The Linux machine's specific profile.",
  ).nullish(),
  "windowsProfile": AgentPoolWindowsProfile.describe(
    "The Windows machine's specific profile.",
  ).nullish(),
});

const KubeReserved: z.ZodType = z.looseObject({
  "cpuMillicores": z.number().int().describe(
    "The amount of CPU reserved for Kubernetes system daemons, in millicores. Must be greater than or equal to 140. For example, a value of 200 means 200m (0.2 CPU cores).",
  ).nullish(),
  "memoryMB": z.number().int().describe(
    "The amount of memory reserved for Kubernetes system daemons, in MiB. Must be greater than or equal to 750.",
  ).nullish(),
});

const HardEvictionThreshold: z.ZodType = z.looseObject({
  "memoryAvailable": z.string().describe(
    "The threshold for available memory below which pod eviction is triggered. Accepts absolute values (e.g. '500Mi') or percentage values (e.g. '5%'). Absolute values must be greater than or equal to 100Mi. Percentage values must be greater than or equal to 2%.",
  ).nullish(),
  "nodeFsAvailable": z.string().describe(
    "The threshold for available node filesystem space below which pod eviction is triggered. Accepts absolute values (e.g. '1Gi') or percentage values (e.g. '10%'). Must be greater than or equal to the system default of 10%.",
  ).nullish(),
  "nodeFsInodesFree": z.string().describe(
    "The threshold for available inodes on the node filesystem below which pod eviction is triggered. Accepts absolute inode counts (e.g. '100000') or percentage values (e.g. '5%'). Percentage values must be greater than or equal to the system default of 5%.",
  ).nullish(),
});

const SoftEvictionThreshold: z.ZodType = z.looseObject({
  "memoryAvailable": z.string().describe(
    "The threshold for available memory below which soft pod eviction is triggered. Accepts absolute values (e.g. '500Mi') or percentage values (e.g. '5%'). Absolute minimum is 100Mi; percentage minimum is 2%. Default uses a capacity-based step ladder: 500Mi for nodes with <=8GiB, 750Mi for 16GiB, and 1024Mi (1Gi) for >=32GiB. Must also be greater than the effective hardEvictionThreshold.memoryAvailable.",
  ).nullish(),
  "nodeFsAvailable": z.string().describe(
    "The threshold for available node filesystem space below which soft pod eviction is triggered. Accepts absolute values (e.g. '1Gi') or percentage values (e.g. '10%'). Default is '12%'. Must be greater than or equal to 10% and greater than the effective hardEvictionThreshold.nodeFsAvailable.",
  ).nullish(),
  "nodeFsInodesFree": z.string().describe(
    "The threshold for available inodes on the node filesystem below which soft pod eviction is triggered. Accepts absolute inode counts (e.g. '100000') or percentage values (e.g. '5%'). Default is '7%'. Percentage values must be greater than or equal to 5% and greater than the effective hardEvictionThreshold.nodeFsInodesFree.",
  ).nullish(),
});

const SoftEvictionGracePeriod: z.ZodType = z.looseObject({
  "memoryAvailable": z.string().describe(
    "The grace period for the memoryAvailable soft eviction signal, expressed as a Go-style duration string (e.g. '30s', '1m30s'). Supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'. Must be greater than or equal to '30s'. Default is '30s'.",
  ).nullish(),
  "nodeFsAvailable": z.string().describe(
    "The grace period for the nodeFsAvailable soft eviction signal, expressed as a Go-style duration string (e.g. '30s', '1m30s'). Supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'. Must be greater than or equal to '30s'. Default is '2m'.",
  ).nullish(),
  "nodeFsInodesFree": z.string().describe(
    "The grace period for the nodeFsInodesFree soft eviction signal, expressed as a Go-style duration string (e.g. '30s', '1m30s'). Supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'. Must be greater than or equal to '30s'. Default is '2m'.",
  ).nullish(),
});

const KubeletConfig: z.ZodType = z.looseObject({
  "cpuManagerPolicy": z.string().describe(
    "The CPU Manager policy to use. The default is 'none'. See [Kubernetes CPU management policies](https://kubernetes.io/docs/tasks/administer-cluster/cpu-management-policies/#cpu-management-policies) for more information. Allowed values are 'none' and 'static'.",
  ).nullish(),
  "cpuCfsQuota": z.boolean().describe(
    "If CPU CFS quota enforcement is enabled for containers that specify CPU limits. The default is true.",
  ).nullish(),
  "cpuCfsQuotaPeriod": z.string().describe(
    "The CPU CFS quota period value. The default is '100ms.' Valid values are a sequence of decimal numbers with an optional fraction and a unit suffix. For example: '300ms', '2h45m'. Supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'.",
  ).nullish(),
  "imageGcHighThreshold": z.number().int().describe(
    "The percent of disk usage after which image garbage collection is always run. To disable image garbage collection, set to 100. The default is 85%",
  ).nullish(),
  "imageGcLowThreshold": z.number().int().describe(
    "The percent of disk usage before which image garbage collection is never run. This cannot be set higher than imageGcHighThreshold. The default is 80%",
  ).nullish(),
  "topologyManagerPolicy": z.string().describe(
    "The Topology Manager policy to use. For more information see [Kubernetes Topology Manager](https://kubernetes.io/docs/tasks/administer-cluster/topology-manager). The default is 'none'. Allowed values are 'none', 'best-effort', 'restricted', and 'single-numa-node'.",
  ).nullish(),
  "allowedUnsafeSysctls": z.array(z.string()).describe(
    "Allowed list of unsafe sysctls or unsafe sysctl patterns (ending in `*`).",
  ).nullish(),
  "failSwapOn": z.boolean().describe(
    "If set to true it will make the Kubelet fail to start if swap is enabled on the node.",
  ).nullish(),
  "containerLogMaxSizeMB": z.number().int().describe(
    "The maximum size (e.g. 10Mi) of container log file before it is rotated.",
  ).nullish(),
  "containerLogMaxFiles": z.number().int().describe(
    "The maximum number of container log files that can be present for a container. The number must be ≥ 2.",
  ).nullish(),
  "podMaxPids": z.number().int().describe(
    "The maximum number of processes per pod.",
  ).nullish(),
  "seccompDefault": z.string().describe(
    "Specifies the default seccomp profile applied to all workloads. If not specified, 'Unconfined' will be used by default.",
  ).nullish(),
  "kubeReserved": KubeReserved.describe(
    "Kube-reserved values for kubelet. When a value is not set, the system-computed default based on VM size is used. See [AKS node resource reservations](https://aka.ms/aks/nodereservations) for details on computed defaults. Only applicable for Linux nodepools.",
  ).nullish(),
  "hardEvictionThreshold": HardEvictionThreshold.describe(
    "Hard eviction thresholds for kubelet. When a threshold is not set, the system default is used. See [AKS node resource reservations](https://aka.ms/aks/nodereservations) for details on computed defaults. Only applicable for Linux nodepools.",
  ).nullish(),
  "softEvictionThreshold": SoftEvictionThreshold.describe(
    "Soft eviction thresholds for kubelet. When crossed, pods are evicted after the paired softEvictionGracePeriod. System defaults apply when the cluster's `enableNodeHardening` property is true; otherwise no soft eviction is configured. For each signal (memoryAvailable, nodeFsAvailable, nodeFsInodesFree), the entries in softEvictionThreshold and softEvictionGracePeriod must be in the same state: both omitted (default), both non-empty (override), or both empty strings (opt that signal out). Only applicable for Linux nodepools. See https://kubernetes.io/docs/concepts/scheduling-eviction/node-pressure-eviction/#soft-eviction-thresholds.",
  ).nullish(),
  "softEvictionGracePeriod": SoftEvictionGracePeriod.describe(
    "Grace periods for soft eviction signals — how long a threshold must be held before pod eviction. Same defaulting and pairing rules as softEvictionThreshold. Values are Go-style duration strings (e.g. '1m30s'); supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'. Only applicable for Linux nodepools.",
  ).nullish(),
  "evictionMaxPodGracePeriodInSeconds": z.number().int().describe(
    "Maximum grace period, in seconds, for pods to terminate during a soft eviction; caps the pod's terminationGracePeriodSeconds. Default is 60, applied when the cluster's `enableNodeHardening` property is true. Only applicable for Linux nodepools.",
  ).nullish(),
});

const AgentPoolArtifactStreamingProfile: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Artifact streaming speeds up the cold-start of containers on a node through on-demand image loading. To use this feature, container images must also enable artifact streaming on ACR. If not specified, the default is false.",
  ).nullish(),
});

const MachineKubernetesProfile: z.ZodType = z.looseObject({
  "nodeLabels": z.record(z.string(), z.string().nullable()).describe(
    "The node labels on the machine.",
  ).nullish(),
  "orchestratorVersion": z.string().describe(
    "The version of Kubernetes specified by the user. Both patch version <major.minor.patch> and <major.minor> are supported. When <major.minor> is specified, the latest supported patch version is chosen automatically.",
  ).nullish(),
  "currentOrchestratorVersion": z.string().describe(
    "The version of Kubernetes running on the machine. If orchestratorVersion was a fully specified version <major.minor.patch>, this field will be exactly equal to it. If orchestratorVersion was <major.minor>, this field will contain the full <major.minor.patch> version being used.",
  ).nullish(),
  "kubeletDiskType": z.string().describe(
    "Determines the placement of emptyDir volumes, container runtime data root, and Kubelet ephemeral storage.",
  ).nullish(),
  "kubeletConfig": KubeletConfig.describe(
    "The Kubelet configuration on the machine.",
  ).nullish(),
  "nodeInitializationTaints": z.array(z.string()).describe(
    "Taints added on the node during creation that will not be reconciled by AKS. These taints will not be reconciled by AKS and can be removed with a kubectl call. These taints allow for required configuration to run before the node is ready to accept workloads, for example 'key1=value1:NoSchedule' that then can be removed with `kubectl taint nodes node1 key1=value1:NoSchedule-`",
  ).nullish(),
  "nodeTaints": z.array(z.string()).describe(
    "The taints added to new node during machine create. For example, key=value:NoSchedule.",
  ).nullish(),
  "maxPods": z.number().int().describe(
    "The maximum number of pods that can run on a node.",
  ).nullish(),
  "nodeName": z.string().describe("The node name in the Kubernetes cluster.")
    .nullish(),
  "workloadRuntime": z.string().describe(
    "Determines the type of workload a node can run.",
  ).nullish(),
  "artifactStreamingProfile": AgentPoolArtifactStreamingProfile.describe(
    "Configuration for using artifact streaming on AKS.",
  ).nullish(),
});

const MachineSecurityProfile: z.ZodType = z.looseObject({
  "enableVTPM": z.boolean().describe(
    "vTPM is a Trusted Launch feature for configuring a dedicated secure vault for keys and measurements held locally on the node. For more details, see aka.ms/aks/trustedlaunch. If not specified, the default is false.",
  ).nullish(),
  "enableSecureBoot": z.boolean().describe(
    "Secure Boot is a feature of Trusted Launch which ensures that only signed operating systems and drivers can boot. For more details, see aka.ms/aks/trustedlaunch.  If not specified, the default is false.",
  ).nullish(),
  "sshAccess": z.string().describe("SSH access method of an agent pool.")
    .nullish(),
  "enableEncryptionAtHost": z.boolean().describe(
    "Whether to enable host based OS and data drive encryption. This is only supported on certain VM sizes and in certain Azure regions. For more information, see: https://docs.microsoft.com/azure/aks/enable-host-encryption",
  ).nullish(),
});

const MachineBillingProfile: z.ZodType = z.looseObject({
  "spotMaxPrice": z.number().describe(
    "The max price (in US Dollars) you are willing to pay for spot instances. Possible values are any decimal value greater than zero or -1 which indicates default price to be up-to on-demand. For more details on spot pricing, see [spot VMs pricing](https://docs.microsoft.com/azure/virtual-machines/spot-vms#pricing)",
  ).nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const MachineStatus: z.ZodType = z.looseObject({
  "provisioningError": ErrorDetail.describe(
    "The error details information of the machine. Preserves the detailed info of failure. If there was no error, this field is omitted.",
  ).nullish(),
  "creationTimestamp": z.string().describe(
    "Specifies the time at which the machine was created.",
  ).nullish(),
  "driftAction": z.string().describe(
    "The drift action of the machine. Indicates whether a machine has deviated from its expected state due to changes in managed cluster properties, requiring corrective action.",
  ).nullish(),
  "driftReason": z.string().describe(
    "Reason for machine drift. Provides detailed information on why the machine has drifted. This field is omitted if the machine is up to date.",
  ).nullish(),
  "vmState": z.string().describe(
    "Virtual machine state. Indicates the current state of the underlying virtual machine.",
  ).nullish(),
});

const LocalDNSOverride: z.ZodType = z.looseObject({
  "queryLogging": z.string().describe("Log level for DNS queries in localDNS.")
    .nullish(),
  "protocol": z.string().describe(
    "Enforce TCP or prefer UDP protocol for connections from localDNS to upstream DNS server.",
  ).nullish(),
  "forwardDestination": z.string().describe(
    "Destination server for DNS queries to be forwarded from localDNS.",
  ).nullish(),
  "forwardPolicy": z.string().describe(
    "Forward policy for selecting upstream DNS server. See [forward plugin](https://coredns.io/plugins/forward) for more information.",
  ).nullish(),
  "maxConcurrent": z.number().int().describe(
    "Maximum number of concurrent queries. See [forward plugin](https://coredns.io/plugins/forward) for more information.",
  ).nullish(),
  "cacheDurationInSeconds": z.number().int().describe(
    "Cache max TTL in seconds. See [cache plugin](https://coredns.io/plugins/cache) for more information.",
  ).nullish(),
  "serveStaleDurationInSeconds": z.number().int().describe(
    "Serve stale duration in seconds. See [cache plugin](https://coredns.io/plugins/cache) for more information.",
  ).nullish(),
  "serveStale": z.string().describe(
    "Policy for serving stale data. See [cache plugin](https://coredns.io/plugins/cache) for more information.",
  ).nullish(),
});

const LocalDNSProfile: z.ZodType = z.looseObject({
  "mode": z.string().describe("Mode of enablement for localDNS.").nullish(),
  "state": z.string().describe("System-generated state of localDNS.").nullish(),
  "vnetDNSOverrides": z.record(z.string(), LocalDNSOverride.nullable())
    .describe(
      "VnetDNS overrides apply to DNS traffic from pods with dnsPolicy:default or kubelet (referred to as VnetDNS traffic).",
    ).nullish(),
  "kubeDNSOverrides": z.record(z.string(), LocalDNSOverride.nullable())
    .describe(
      "KubeDNS overrides apply to DNS traffic from pods with dnsPolicy:ClusterFirst (referred to as KubeDNS traffic).",
    ).nullish(),
});

const CapacityReservationGroup: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "The fully qualified resource ID of the Capacity Reservation Group to provide virtual machines from a reserved group of Machines. This is of the form: '/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Compute/capacityreservationgroups/{capacityReservationGroupName}' Customers use it to create a Machine with a specified CRG. For more information see [Capacity Reservation](aka.ms/CapacityReservation)",
  ).nullish(),
});

const CapacityReservation: z.ZodType = z.looseObject({
  "capacityReservationGroup": CapacityReservationGroup.describe(
    "The Capacity Reservation Group to provide virtual machines from a reserved group of Machines",
  ).nullish(),
});

const DisconnectToleranceProfile: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether nodes keep running their local workloads when disconnected from the API server. The default is true for FlexNode agent pools. Turn it off to keep standard Kubernetes behavior, where pods on an unreachable node are evicted and rescheduled on other nodes.",
  ).nullish(),
});

const MachineFlexNodesProfile: z.ZodType = z.looseObject({
  "disconnectTolerance": DisconnectToleranceProfile.describe(
    "Disconnect-tolerance settings.",
  ).nullish(),
});

const MachineProperties: z.ZodType = z.looseObject({
  "network": MachineNetworkProperties.describe(
    "network properties of the machine",
  ).nullish(),
  "resourceId": z.string().describe(
    "Azure resource id of the machine. It can be used to GET underlying VM Instance",
  ).nullish(),
  "hardware": MachineHardwareProfile.describe(
    "The hardware and GPU settings of the machine.",
  ).nullish(),
  "operatingSystem": MachineOSProfile.describe(
    "The operating system and disk used by the machine.",
  ).nullish(),
  "kubernetes": MachineKubernetesProfile.describe(
    "The Kubernetes configurations used by the machine.",
  ).nullish(),
  "mode": z.string().describe("Machine only allows 'System' and 'User' mode.")
    .nullish(),
  "security": MachineSecurityProfile.describe(
    "The security settings of the machine.",
  ).nullish(),
  "priority": z.string().describe(
    "The priority for the machine. If not specified, the default is 'Regular'.",
  ).nullish(),
  "evictionPolicy": z.string().describe(
    "The eviction policy for machine. This cannot be specified unless the priority is 'Spot'. If not specified, the default is 'Delete'.",
  ).nullish(),
  "billing": MachineBillingProfile.describe(
    "The properties having to do with machine billing.",
  ).nullish(),
  "nodeImageVersion": z.string().describe("The version of node image.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The current deployment or provisioning state.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags to be persisted on the machine.",
  ).nullish(),
  "eTag": z.string().describe(
    "Unique read-only string used to implement optimistic concurrency. The eTag value will change when the resource is updated. Specify an if-match or if-none-match header with the eTag value for a subsequent request to enable optimistic concurrency per the normal eTag convention.",
  ).nullish(),
  "status": MachineStatus.describe(
    "Contains read-only information about the machine.",
  ).nullish(),
  "localDNSProfile": LocalDNSProfile.describe(
    "Configures the per-node local DNS, with VnetDNS and KubeDNS overrides. LocalDNS helps improve performance and reliability of DNS resolution in an AKS cluster. For more details see aka.ms/aks/localdns.",
  ).nullish(),
  "capacityReservation": CapacityReservation.describe(
    "The Capacity Reservation Group to provide virtual machines from a reserved group of Machines",
  ).nullish(),
  "flexNodesProfile": MachineFlexNodesProfile.describe(
    "The effective FlexNode-only settings for this machine. Returned only for FlexNode machines.",
  ).nullish(),
});

const Machine: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Host name of the machine.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MachineProperties.describe("The properties of the machine")
    .nullish(),
  "zones": z.array(z.string()).describe(
    "The Availability zone in which machine is located.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MachinePropertiesCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "agentPoolName": z.string().describe("Path parameter agentPoolName.")
    .optional(),
  "name": z.string().describe(
    "Name of the managed-cluster-agent-pool-machine (path parameter machineName).",
  ).optional(),
  "properties": MachinePropertiesInput.describe("The properties of the machine")
    .nullish(),
  "zones": z.array(z.string()).describe(
    "The Availability zone in which machine is located.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/managedClusters/agentPools/machines. Registered at `@swamp/azure/containerservice/managed-cluster-agent-pool-machine`. */
export const model = {
  type: "@swamp/azure/containerservice/managed-cluster-agent-pool-machine",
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
      toVersion: "2026.12.22.1",
      description: "API versions added: 2026-10-02-preview, 2026-10-01",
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
        "Microsoft.ContainerService/managedClusters/agentPools/machines as last read from Azure",
      schema: Machine,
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
        "A managed-cluster-agent-pool-machine found by list, named from its ARM ID",
      schema: Machine,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-cluster-agent-pool-machine, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "if-match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
        "if-none-match": z.string().describe(
          "The request should only proceed if no entity matches this string.",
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
      description: "Get a specific machine in the specified agent pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-cluster-agent-pool-machine is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List managed-cluster-agent-pool-machine resources; each is stored as an item named from its ARM ID. Operations: list.",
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
