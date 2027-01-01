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

// Auto-generated extension model for @swamp/azure/hybridcontainerservice/provisioned-cluster-instance-agent-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridContainerService/provisionedClusterInstances/agentPools.
 *
 * The agentPool resource definition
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
      "/{connectedClusterResourceUri}/providers/Microsoft.HybridContainerService/provisionedClusterInstances/default/agentPools/{agentPoolName}",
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
      "/{connectedClusterResourceUri}/providers/Microsoft.HybridContainerService/provisionedClusterInstances/default/agentPools/{agentPoolName}",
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
  "update": {
    "verb": "PATCH",
    "path":
      "/{connectedClusterResourceUri}/providers/Microsoft.HybridContainerService/provisionedClusterInstances/default/agentPools/{agentPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{connectedClusterResourceUri}/providers/Microsoft.HybridContainerService/provisionedClusterInstances/default/agentPools/{agentPoolName}",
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
  "list:listByProvisionedCluster": {
    "verb": "GET",
    "path":
      "/{connectedClusterResourceUri}/providers/Microsoft.HybridContainerService/provisionedClusterInstances/default/agentPools",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridContainerService",
    "resourceType": "provisionedClusterInstances/agentPools",
    "instancePath":
      "/{connectedClusterResourceUri}/providers/Microsoft.HybridContainerService/provisionedClusterInstances/default/agentPools/{agentPoolName}",
    "pathParams": {
      "connectedClusterResourceUri": "connectedClusterResourceUri",
      "agentPoolName": "name",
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
        "properties.osType",
        "2024-01-01",
        null,
      ],
      [
        "properties.osSKU",
        "2024-01-01",
        null,
      ],
      [
        "properties.nodeLabels",
        "2024-01-01",
        null,
      ],
      [
        "properties.nodeTaints",
        "2024-01-01",
        null,
      ],
      [
        "properties.maxCount",
        "2024-01-01",
        null,
      ],
      [
        "properties.minCount",
        "2024-01-01",
        null,
      ],
      [
        "properties.enableAutoScaling",
        "2024-01-01",
        null,
      ],
      [
        "properties.maxPods",
        "2024-01-01",
        null,
      ],
      [
        "properties.count",
        "2024-01-01",
        null,
      ],
      [
        "properties.vmSize",
        "2024-01-01",
        null,
      ],
      [
        "properties.gpuCountPerNode",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.status",
        "2024-01-01",
        null,
      ],
      [
        "properties.status.errorMessage",
        "2024-01-01",
        null,
      ],
      [
        "properties.status.readyReplicas",
        "2024-01-01",
        null,
      ],
      [
        "properties.status.readyReplicas[].count",
        "2024-01-01",
        null,
      ],
      [
        "properties.status.readyReplicas[].vmSize",
        "2024-01-01",
        null,
      ],
      [
        "properties.status.readyReplicas[].gpuCountPerNode",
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

const AgentPoolUpdateProfileInput = z.object({
  "count": z.number().int().describe(
    "Number of nodes in the agent pool. The default value is 1.",
  ).nullish(),
  "vmSize": z.string().describe("The VM sku size of the agent pool node VMs.")
    .nullish(),
  "gpuCountPerNode": z.number().int().describe(
    "The number of gpus attached to a node.",
  ).nullish(),
});

const AgentPoolProvisioningStatusStatusInput = z.object({
  "errorMessage": z.string().describe(
    "Error messages during an agent pool operation or steady state.",
  ).nullish(),
  "readyReplicas": z.array(AgentPoolUpdateProfileInput).describe(
    "The agent pools that are ready.",
  ).nullish(),
});

const AgentPoolPropertiesInput = z.object({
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
  "status": AgentPoolProvisioningStatusStatusInput.describe(
    "The observed status of the agent pool.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "type": z.string().describe(
    "The extended location type. Allowed value: 'CustomLocation' Known values: CustomLocation.",
  ).nullish(),
  "name": z.string().describe("ARM Id of the extended location.").nullish(),
});

const AgentPoolUpdateProfileCreate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
  "vmSize": z.string().nullish(),
  "gpuCountPerNode": z.number().int().nullish(),
});

const AgentPoolProvisioningStatusStatusCreate: z.ZodType = z.object({
  "errorMessage": z.string().nullish(),
  "readyReplicas": z.array(AgentPoolUpdateProfileCreate).nullish(),
});

const AgentPoolPropertiesCreate: z.ZodType = z.object({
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
  "status": AgentPoolProvisioningStatusStatusCreate.nullish(),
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

const AgentPoolUpdateProfile = z.looseObject({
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
});

const AgentPoolProvisioningStatusStatus = z.looseObject({
  "currentState": z.union([
    z.string(),
    z.string(),
    z.literal("Pending"),
    z.literal("Creating"),
    z.literal("Deleting"),
    z.literal("Updating"),
    z.literal("Upgrading"),
    z.literal("Accepted"),
  ]).describe("The current state of the agent pool.").nullish(),
  "errorMessage": z.string().describe(
    "Error messages during an agent pool operation or steady state.",
  ).nullish(),
  "readyReplicas": z.array(AgentPoolUpdateProfile).describe(
    "The agent pools that are ready.",
  ).nullish(),
});

const AgentPoolProperties = z.looseObject({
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
    "The status of the latest long running operation for the agent pool.",
  ).nullish(),
  "status": AgentPoolProvisioningStatusStatus.describe(
    "The observed status of the agent pool.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "type": z.string().describe(
    "The extended location type. Allowed value: 'CustomLocation'",
  ).nullish(),
  "name": z.string().describe("ARM Id of the extended location.").nullish(),
});

const AgentPool = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Parameter for the name of the agent pool in the provisioned cluster.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AgentPoolProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Extended location pointing to the underlying infrastructure",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AgentPoolPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "connectedClusterResourceUri": z.string().describe(
    "Resource ID this provisioned-cluster-instance-agent-pool applies to (path parameter connectedClusterResourceUri).",
  ).optional(),
  "name": z.string().describe(
    "Name of the provisioned-cluster-instance-agent-pool (path parameter agentPoolName).",
  ).optional(),
  "properties": AgentPoolPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Extended location pointing to the underlying infrastructure",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
});

/** Swamp extension model for Microsoft.HybridContainerService/provisionedClusterInstances/agentPools. Registered at `@swamp/azure/hybridcontainerservice/provisioned-cluster-instance-agent-pool`. */
export const model = {
  type:
    "@swamp/azure/hybridcontainerservice/provisioned-cluster-instance-agent-pool",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Added: tags. Methods added: update",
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
        "Microsoft.HybridContainerService/provisionedClusterInstances/agentPools as last read from Azure",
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
        "A provisioned-cluster-instance-agent-pool found by list, named from its ARM ID",
      schema: AgentPool,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the provisioned-cluster-instance-agent-pool, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified agent pool in the provisioned cluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the provisioned-cluster-instance-agent-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the agent pool in the Hybrid AKS provisioned cluster instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the specified agent pool in the provisioned cluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List provisioned-cluster-instance-agent-pool resources; each is stored as an item named from its ARM ID. Operations: listByProvisionedCluster.",
      arguments: z.object({
        listOperation: z.enum(["listByProvisionedCluster"]).default(
          "listByProvisionedCluster",
        )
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
