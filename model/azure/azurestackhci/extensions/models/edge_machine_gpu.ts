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

// Auto-generated extension model for @swamp/azure/azurestackhci/edge-machine-gpu
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/edgeMachines/gpus.
 *
 * Details of a particular GPU in an EdgeMachine.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/gpus/{gpuName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/gpus/{gpuName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/gpus/{gpuName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/gpus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "edgeMachines/gpus",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/gpus/{gpuName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "edgeMachineName": "edgeMachineName",
      "gpuName": "name",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-05-01-preview",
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
    ],
  },
  read: OPS.get,
};

const EdgeMachineGpuPropertiesInput = z.object({});

const EdgeMachineGpuPropertiesCreate: z.ZodType = z.object({});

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

const WorkloadDetails = z.looseObject({
  "workloadId": z.string().describe("workload Id to which GPU is assigned.")
    .nullish(),
  "workloadName": z.string().describe(
    "This gives information about workload name (VM/AKS) specifically the VM Name or AKS Name.",
  ).nullish(),
  "workloadStatus": z.string().describe(
    "This gives information about workload status, running or down.",
  ).nullish(),
  "workloadType": z.string().describe("This tells if workload is VM, AKS, etc.")
    .nullish(),
  "slotLocation": z.string().describe(
    "This is the unique instance path for a workload using GPU-P.",
  ).nullish(),
});

const DdaDetails = z.looseObject({
  "ddaPool": z.string().describe(
    "It is a resource pool on each server containing the clustered GPU resources.",
  ).nullish(),
  "workloadDetail": WorkloadDetails.describe(
    "The workload to which this GPU is assigned.",
  ).nullish(),
});

const PartitionDetails = z.looseObject({
  "uniqueId": z.string().describe("Unique identifier for the partition")
    .nullish(),
  "partitionId": z.number().int().describe(
    "The partition number that is being used by the workload",
  ).nullish(),
  "currentVram": z.string().describe(
    "The current vRAM that is used by the partition",
  ).nullish(),
  "currentEncode": z.string().describe(
    "The current encode that is used by the partition",
  ).nullish(),
  "currentDecode": z.string().describe(
    "The current decode that is used by the partition",
  ).nullish(),
  "workloadDetail": WorkloadDetails.describe(
    "The workload to which this partition is assigned.",
  ).nullish(),
});

const GpuPartitionDetails = z.looseObject({
  "partitionableGpuName": z.string().describe(
    "The name used by Hyper-V commandlets for GPU partitioning",
  ).nullish(),
  "partitionSizeMb": z.string().describe(
    "Reported partition size in MB (default: 0 for DDA) For e.g. 2, 4, etc.",
  ).nullish(),
  "totalPartitions": z.number().int().describe(
    "This is the count of total partitions.",
  ).nullish(),
  "availablePartitions": z.number().int().describe(
    "The number of available partitions.",
  ).nullish(),
  "assignedPartitions": z.number().int().describe(
    "This is the count of assigned partitions.",
  ).nullish(),
  "availableEncode": z.string().describe(
    "It is the available processing power to encode video.",
  ).nullish(),
  "availableDecode": z.string().describe(
    "It is the available processing power to decode video.",
  ).nullish(),
  "availableVram": z.string().describe(
    "It is a high-speed memory which drivers allow the GPU to borrow from system memory.",
  ).nullish(),
  "totalVram": z.string().describe(
    "VRAM (Video Random-Access Memory) is the total RAM that is plugged into your GPU and acts as temporary storage for data related to graphics rendering.",
  ).nullish(),
  "validPartitionCount": z.array(z.string()).describe(
    "IA set of valid partition counts that's predefined to configure.",
  ).nullish(),
  "partitions": z.array(PartitionDetails).describe(
    "partition details to which GPU is assigned.",
  ).nullish(),
});

const EdgeMachineGpuProperties = z.looseObject({
  "provisioningState": z.string().describe("The provisioning state of the GPU.")
    .nullish(),
  "gpuId": z.string().describe("Represents the instance Id of the GPU.")
    .nullish(),
  "manufacturer": z.string().describe("The vendor of the GPU.").nullish(),
  "model": z.string().describe("The model of the GPU.").nullish(),
  "status": z.string().describe("The status of the GPU.").nullish(),
  "pciLocation": z.string().describe("The PCI location of the GPU.").nullish(),
  "assignable": z.boolean().describe("Indicates whether the GPU is assignable.")
    .nullish(),
  "partitionable": z.boolean().describe(
    "Indicates whether the GPU is partitionable.",
  ).nullish(),
  "confidentialComputingModeStatus": z.string().describe(
    "The confidential computing status of the GPU. Reports Unsupported when the GPU does not support confidential computing, otherwise the mode the GPU is currently in.",
  ).nullish(),
  "hostDriverVersion": z.string().describe(
    "This is the host driver for the host on which GPU is assigned, only for DDA",
  ).nullish(),
  "assignmentStatus": z.string().describe(
    "This is the assignment status of the GPU.",
  ).nullish(),
  "gpuMode": z.string().describe(
    "Specified by admin whether this GPU can be used as DDA, GPU-P with LM. Can only be updated when the GPU is not attached to any VM.",
  ).nullish(),
  "ddaDetails": DdaDetails.describe("Details of the workload using DDA mode.")
    .nullish(),
  "partitionDetails": GpuPartitionDetails.describe(
    "Details of the GPU specifically in GPU-P mode.",
  ).nullish(),
  "acceleratorType": z.string().describe("The type of the accelerator.")
    .nullish(),
  "memoryModel": z.string().describe(
    "The memory model of the GPU. Possible values are 'Dedicated VRAM', 'Unified (Shared System Memory)', and 'Unified (SoC LPDDR)'.",
  ).nullish(),
  "totalMemoryInBytes": z.string().describe(
    "The total memory of the GPU in bytes.",
  ).nullish(),
});

const EdgeMachineGpu = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the EdgeMachineGpu").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EdgeMachineGpuProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EdgeMachineGpuPropertiesCreate.nullish(),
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
  "edgeMachineName": z.string().describe("Path parameter edgeMachineName.")
    .optional(),
  "name": z.string().describe(
    "Name of the edge-machine-gpu (path parameter gpuName).",
  ).optional(),
  "properties": EdgeMachineGpuPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/edgeMachines/gpus. Registered at `@swamp/azure/azurestackhci/edge-machine-gpu`. */
export const model = {
  type: "@swamp/azure/azurestackhci/edge-machine-gpu",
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
        "Microsoft.AzureStackHCI/edgeMachines/gpus as last read from Azure",
      schema: EdgeMachineGpu,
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
      description: "A edge-machine-gpu found by list, named from its ARM ID",
      schema: EdgeMachineGpu,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the edge-machine-gpu, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a specific GPU on an Edge Machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the edge-machine-gpu is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a EdgeMachineGpu",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List edge-machine-gpu resources; each is stored as an item named from its ARM ID. Operations: list.",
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
