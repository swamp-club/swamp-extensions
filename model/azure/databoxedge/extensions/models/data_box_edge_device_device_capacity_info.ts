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

// Auto-generated extension model for @swamp/azure/databoxedge/data-box-edge-device-device-capacity-info
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices/deviceCapacityInfo.
 *
 * Object for Capturing DeviceCapacityInfo
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/deviceCapacityInfo/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataBoxEdge",
    "resourceType": "dataBoxEdgeDevices/deviceCapacityInfo",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/deviceCapacityInfo/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "deviceName": "deviceName",
    },
    "knownApiVersions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const ClusterStorageViewData = z.looseObject({
  "clusterTotalStorageMb": z.number().describe(
    "Total storage on the cluster in MB.",
  ).nullish(),
  "clusterFreeStorageMb": z.number().describe(
    "The available or free storage on the cluster in MB.",
  ).nullish(),
});

const ClusterGpuCapacity = z.looseObject({
  "gpuType": z.string().describe("The cluster GPU Type.").nullish(),
  "gpuUsedUnitsCount": z.number().int().describe(
    "The used GPU units count in the cluster.",
  ).nullish(),
  "gpuFreeUnitsCount": z.number().int().describe(
    "The free GPU units count in the cluster.",
  ).nullish(),
  "gpuReservedForFailoverUnitsCount": z.number().int().describe(
    "The GPU units count reserved for failover in the cluster.",
  ).nullish(),
  "gpuTotalUnitsCount": z.number().int().describe(
    "The total GPU units count in the cluster.",
  ).nullish(),
});

const ClusterMemoryCapacity = z.looseObject({
  "clusterFreeMemoryMb": z.number().describe(
    "The free memory in the cluster in MB.",
  ).nullish(),
  "clusterUsedMemoryMb": z.number().describe(
    "The used memory in the cluster in MB.",
  ).nullish(),
  "clusterFailoverMemoryMb": z.number().describe(
    "The failover memory in the cluster in MB.",
  ).nullish(),
  "clusterFragmentationMemoryMb": z.number().describe(
    "The fragmentation memory in the cluster in MB.",
  ).nullish(),
  "clusterHypervReserveMemoryMb": z.number().describe(
    "The memory reserved for Hyper-V in the cluster in MB.",
  ).nullish(),
  "clusterInfraVmMemoryMb": z.number().describe(
    "The memory of the Infra VM in the cluster in MB.",
  ).nullish(),
  "clusterTotalMemoryMb": z.number().describe(
    "The total memory in the cluster in MB.",
  ).nullish(),
  "clusterNonFailoverVmMb": z.number().describe(
    "The non-failover memory in the cluster in MB.",
  ).nullish(),
  "clusterMemoryUsedByVmsMb": z.number().describe(
    "The memory used by VMs in the cluster in MB.",
  ).nullish(),
});

const ClusterCapacityViewData = z.looseObject({
  "fqdn": z.string().describe("The FQDN of the cluster.").nullish(),
  "gpuCapacity": ClusterGpuCapacity.describe("The cluster's GPU capacity.")
    .nullish(),
  "memoryCapacity": ClusterMemoryCapacity.describe(
    "The cluster's memory capacity.",
  ).nullish(),
  "lastRefreshedTime": z.string().describe(
    "The last time at which the ClusterCapacityViewData was set.",
  ).nullish(),
  "totalProvisionedNonHpnCores": z.number().int().describe(
    "The total # of vCPUs provisioned by non-HPN VM per appliance.",
  ).nullish(),
});

const VmMemory = z.looseObject({
  "startupMemoryMB": z.number().int().describe(
    "The total amount of RAM in the virtual machine, as seen by the guest  operating system. For a virtual machine with dynamic memory enabled, this represents the initial memory available at startup.",
  ).nullish(),
  "currentMemoryUsageMB": z.number().int().describe(
    "The current memory used by the virtual machine.",
  ).nullish(),
});

const NumaNodeData = z.looseObject({
  "numaNodeIndex": z.number().int().describe("The NUMA node index.").nullish(),
  "totalMemoryInMb": z.number().int().describe(
    "The total memory on the NUMA node.",
  ).nullish(),
  "logicalCoreCountPerCore": z.number().int().describe(
    "The logical cores per core count.",
  ).nullish(),
  "effectiveAvailableMemoryInMb": z.number().int().describe(
    "The effective available memory on the NUMA node in MB.",
  ).nullish(),
  "freeVCpuIndexesForHpn": z.array(z.number().int()).describe(
    "The free VCPU indices for the Hpn VMs.",
  ).nullish(),
  "vCpuIndexesForHpn": z.array(z.number().int()).describe(
    "The VCPU indices for Hpn VMs",
  ).nullish(),
  "vCpuIndexesForRoot": z.array(z.number().int()).describe(
    "The VCPU indices for the root.",
  ).nullish(),
});

const HostCapacity = z.looseObject({
  "hostName": z.string().describe("The name of the host.").nullish(),
  "effectiveAvailableMemoryMbOnHost": z.number().int().describe(
    "The available memory on the host accounting for VM placement size and any host VM reservations.",
  ).nullish(),
  "availableGpuCount": z.number().int().describe(
    "The available amount of GPUs on the host to use after accounting for GPUS used by reservations on the host.",
  ).nullish(),
  "vmUsedMemory": z.record(z.string(), VmMemory.nullable()).describe(
    "The VM used memory per VmId.",
  ).nullish(),
  "gpuType": z.string().describe("The GPU type of the VM.").nullish(),
  "numaNodesData": z.array(NumaNodeData).describe(
    "The numa nodes information for Hpn VMs.",
  ).nullish(),
});

const DeviceCapacityInfoProperties = z.looseObject({
  "timeStamp": z.string().describe("Timestamp of request in UTC").nullish(),
  "clusterStorageCapacityInfo": ClusterStorageViewData.describe(
    "Cluster capacity data for storage resources (CSV).",
  ).nullish(),
  "clusterComputeCapacityInfo": ClusterCapacityViewData.describe(
    "Cluster capacity data for compute resources (Memory and GPU).",
  ).nullish(),
  "nodeCapacityInfos": z.record(z.string(), HostCapacity.nullable()).describe(
    "The dictionary of individual node names and node capacities in the cluster.",
  ).nullish(),
});

const DeviceCapacityInfo = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DeviceCapacityInfoProperties.describe(
    "The device capacity properties.",
  ).nullish(),
});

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
  "deviceName": z.string().describe("Path parameter deviceName.").optional(),
});

/** Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices/deviceCapacityInfo. Registered at `@swamp/azure/databoxedge/data-box-edge-device-device-capacity-info`. */
export const model = {
  type: "@swamp/azure/databoxedge/data-box-edge-device-device-capacity-info",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, deviceName",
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
        "Microsoft.DataBoxEdge/dataBoxEdgeDevices/deviceCapacityInfo as last read from Azure",
      schema: DeviceCapacityInfo,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets the properties of the specified device capacity info.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-box-edge-device-device-capacity-info is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
