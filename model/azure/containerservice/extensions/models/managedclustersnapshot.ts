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

// Auto-generated extension model for @swamp/azure/containerservice/managedclustersnapshot
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/managedclustersnapshots.
 *
 * A managed cluster snapshot resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedclustersnapshots/{resourceName}",
    "lro": false,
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
      "2025-03-02-preview",
      "2025-02-02-preview",
      "2025-01-02-preview",
      "2024-10-02-preview",
      "2024-09-02-preview",
      "2024-07-02-preview",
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
      "2023-06-02-preview",
      "2023-05-02-preview",
      "2023-04-02-preview",
      "2023-03-02-preview",
      "2023-02-02-preview",
      "2023-01-02-preview",
      "2022-11-02-preview",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-03-02-preview",
      "2022-02-02-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedclustersnapshots/{resourceName}",
    "lro": false,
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
      "2025-03-02-preview",
      "2025-02-02-preview",
      "2025-01-02-preview",
      "2024-10-02-preview",
      "2024-09-02-preview",
      "2024-07-02-preview",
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
      "2023-06-02-preview",
      "2023-05-02-preview",
      "2023-04-02-preview",
      "2023-03-02-preview",
      "2023-02-02-preview",
      "2023-01-02-preview",
      "2022-11-02-preview",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-03-02-preview",
      "2022-02-02-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedclustersnapshots/{resourceName}",
    "lro": false,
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
      "2025-03-02-preview",
      "2025-02-02-preview",
      "2025-01-02-preview",
      "2024-10-02-preview",
      "2024-09-02-preview",
      "2024-07-02-preview",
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
      "2023-06-02-preview",
      "2023-05-02-preview",
      "2023-04-02-preview",
      "2023-03-02-preview",
      "2023-02-02-preview",
      "2023-01-02-preview",
      "2022-11-02-preview",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-03-02-preview",
      "2022-02-02-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedclustersnapshots/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
      "2025-03-02-preview",
      "2025-02-02-preview",
      "2025-01-02-preview",
      "2024-10-02-preview",
      "2024-09-02-preview",
      "2024-07-02-preview",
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
      "2023-06-02-preview",
      "2023-05-02-preview",
      "2023-04-02-preview",
      "2023-03-02-preview",
      "2023-02-02-preview",
      "2023-01-02-preview",
      "2022-11-02-preview",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-03-02-preview",
      "2022-02-02-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedclustersnapshots",
    "lro": false,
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
      "2025-03-02-preview",
      "2025-02-02-preview",
      "2025-01-02-preview",
      "2024-10-02-preview",
      "2024-09-02-preview",
      "2024-07-02-preview",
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
      "2023-06-02-preview",
      "2023-05-02-preview",
      "2023-04-02-preview",
      "2023-03-02-preview",
      "2023-02-02-preview",
      "2023-01-02-preview",
      "2022-11-02-preview",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-03-02-preview",
      "2022-02-02-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ContainerService/managedclustersnapshots",
    "lro": false,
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
      "2025-03-02-preview",
      "2025-02-02-preview",
      "2025-01-02-preview",
      "2024-10-02-preview",
      "2024-09-02-preview",
      "2024-07-02-preview",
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
      "2023-06-02-preview",
      "2023-05-02-preview",
      "2023-04-02-preview",
      "2023-03-02-preview",
      "2023-02-02-preview",
      "2023-01-02-preview",
      "2022-11-02-preview",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-03-02-preview",
      "2022-02-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "managedclustersnapshots",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedclustersnapshots/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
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
      "2025-03-02-preview",
      "2025-02-02-preview",
      "2025-01-02-preview",
      "2024-10-02-preview",
      "2024-09-02-preview",
      "2024-07-02-preview",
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
      "2023-06-02-preview",
      "2023-05-02-preview",
      "2023-04-02-preview",
      "2023-03-02-preview",
      "2023-02-02-preview",
      "2023-01-02-preview",
      "2022-11-02-preview",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-03-02-preview",
      "2022-02-02-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-10-01",
        null,
      ],
      [
        "tags",
        "2025-10-01",
        null,
      ],
      [
        "location",
        "2025-10-01",
        null,
      ],
      [
        "properties",
        "2025-10-01",
        null,
      ],
      [
        "properties.creationData",
        "2025-10-01",
        null,
      ],
      [
        "properties.creationData.sourceResourceId",
        "2025-10-01",
        null,
      ],
      [
        "properties.snapshotType",
        "2025-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CreationDataInput = z.object({
  "sourceResourceId": z.string().describe(
    "This is the ARM ID of the source object to be used to create the target object.",
  ).nullish(),
});

const ManagedClusterSnapshotPropertiesInput = z.object({
  "creationData": CreationDataInput.describe(
    "CreationData to be used to specify the source resource ID to create this snapshot.",
  ).nullish(),
  "snapshotType": z.string().describe(
    "The type of a snapshot. The default is NodePool. Known values: NodePool, ManagedCluster.",
  ).nullish(),
});

const CreationDataCreate: z.ZodType = z.object({
  "sourceResourceId": z.string().nullish(),
});

const ManagedClusterSnapshotPropertiesCreate: z.ZodType = z.object({
  "creationData": CreationDataCreate.nullish(),
  "snapshotType": z.string().nullish(),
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

const CreationData = z.looseObject({
  "sourceResourceId": z.string().describe(
    "This is the ARM ID of the source object to be used to create the target object.",
  ).nullish(),
});

const ManagedClusterSKU = z.looseObject({
  "name": z.string().describe("The name of a managed cluster SKU.").nullish(),
  "tier": z.string().describe(
    "The tier of a managed cluster SKU. If not specified, the default is 'Free'. See [AKS Pricing Tier](https://learn.microsoft.com/azure/aks/free-standard-pricing-tiers) for more details.",
  ).nullish(),
});

const NetworkProfileForSnapshot = z.looseObject({
  "networkPlugin": z.string().describe(
    "networkPlugin for managed cluster snapshot.",
  ).nullish(),
  "networkPluginMode": z.string().describe(
    "NetworkPluginMode for managed cluster snapshot.",
  ).nullish(),
  "networkPolicy": z.string().describe(
    "networkPolicy for managed cluster snapshot.",
  ).nullish(),
  "networkMode": z.string().describe(
    "networkMode for managed cluster snapshot.",
  ).nullish(),
  "loadBalancerSku": z.string().describe(
    "loadBalancerSku for managed cluster snapshot.",
  ).nullish(),
});

const ManagedClusterPropertiesForSnapshot = z.looseObject({
  "kubernetesVersion": z.string().describe("The current kubernetes version.")
    .nullish(),
  "sku": ManagedClusterSKU.describe("The current managed cluster sku.")
    .nullish(),
  "enableRbac": z.boolean().describe(
    "Whether the cluster has enabled Kubernetes Role-Based Access Control or not.",
  ).nullish(),
  "networkProfile": NetworkProfileForSnapshot.describe(
    "The current network profile.",
  ).nullish(),
});

const ManagedClusterSnapshotProperties = z.looseObject({
  "creationData": CreationData.describe(
    "CreationData to be used to specify the source resource ID to create this snapshot.",
  ).nullish(),
  "snapshotType": z.string().describe(
    "The type of a snapshot. The default is NodePool.",
  ).nullish(),
  "managedClusterPropertiesReadOnly": ManagedClusterPropertiesForSnapshot
    .describe(
      "What the properties will be showed when getting managed cluster snapshot. Those properties are read-only.",
    ).nullish(),
});

const ManagedClusterSnapshot = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the managed cluster resource.")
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
  "properties": ManagedClusterSnapshotProperties.describe(
    "Properties of a managed cluster snapshot.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ManagedClusterSnapshotPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the managedclustersnapshot (path parameter resourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ManagedClusterSnapshotPropertiesInput.describe(
    "Properties of a managed cluster snapshot.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/managedclustersnapshots. Registered at `@swamp/azure/containerservice/managedclustersnapshot`. */
export const model = {
  type: "@swamp/azure/containerservice/managedclustersnapshot",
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
      description: "API versions added: 2026-10-02-preview",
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
        "Microsoft.ContainerService/managedclustersnapshots as last read from Azure",
      schema: ManagedClusterSnapshot,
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
        "A managedclustersnapshot found by list, named from its ARM ID",
      schema: ManagedClusterSnapshot,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managedclustersnapshot, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a managed cluster snapshot.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managedclustersnapshot is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates tags on a managed cluster snapshot.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a managed cluster snapshot.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managedclustersnapshot resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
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
