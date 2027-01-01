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

// Auto-generated extension model for @swamp/azure/eventhub/cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventHub/clusters.
 *
 * Single Event Hubs Cluster resource in List or Get operations.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/clusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2018-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/clusters/{clusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2018-01-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/clusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2018-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/clusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2018-01-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/clusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2018-01-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EventHub/clusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
  },
  "listNamespaces": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/clusters/{clusterName}/namespaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2018-01-01-preview",
    ],
  },
  "patch": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/clusters/{clusterName}/quotaConfiguration/default",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "settings",
        "wire": "settings",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2018-01-01-preview",
    ],
  },
  "configurationGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/clusters/{clusterName}/quotaConfiguration/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2018-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventHub",
    "resourceType": "clusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/clusters/{clusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2018-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2021-11-01",
        null,
      ],
      [
        "properties.supportsScaling",
        "2024-01-01",
        null,
      ],
      [
        "properties.platformCapabilities",
        "2026-01-01",
        null,
      ],
      [
        "properties.platformCapabilities.confidentialCompute",
        "2026-01-01",
        null,
      ],
      [
        "properties.platformCapabilities.confidentialCompute.mode",
        "2026-01-01",
        null,
      ],
      [
        "properties.zoneRedundant",
        "2026-01-01",
        null,
      ],
      [
        "sku",
        "2021-11-01",
        null,
      ],
      [
        "sku.name",
        "2021-11-01",
        null,
      ],
      [
        "sku.capacity",
        "2021-11-01",
        null,
      ],
      [
        "location",
        "2021-11-01",
        null,
      ],
      [
        "tags",
        "2021-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ConfidentialComputeInput = z.object({
  "mode": z.string().describe(
    "Setting to Enable or Disable Confidential Compute Known values: Disabled, Enabled.",
  ).nullish(),
});

const PlatformCapabilitiesInput = z.object({
  "confidentialCompute": ConfidentialComputeInput.nullish(),
});

const ClusterPropertiesInput = z.object({
  "supportsScaling": z.boolean().describe(
    "A value that indicates whether Scaling is Supported.",
  ).nullish(),
  "platformCapabilities": PlatformCapabilitiesInput.nullish(),
  "zoneRedundant": z.boolean().describe(
    "A value that indicates whether the cluster is zone redundant.",
  ).nullish(),
});

const ClusterSkuInput = z.object({
  "name": z.string().describe("Name of this SKU. Known values: Dedicated."),
  "capacity": z.number().int().describe(
    "The quantity of Event Hubs Cluster Capacity Units contained in this cluster.",
  ).nullish(),
});

const ConfidentialComputeCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const PlatformCapabilitiesCreate: z.ZodType = z.object({
  "confidentialCompute": ConfidentialComputeCreate.nullish(),
});

const ClusterPropertiesCreate: z.ZodType = z.object({
  "supportsScaling": z.boolean().nullish(),
  "platformCapabilities": PlatformCapabilitiesCreate.nullish(),
  "zoneRedundant": z.boolean().nullish(),
});

const ClusterSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const ConfidentialComputeUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const PlatformCapabilitiesUpdate: z.ZodType = z.object({
  "confidentialCompute": ConfidentialComputeUpdate.nullish(),
});

const ClusterPropertiesUpdate: z.ZodType = z.object({
  "supportsScaling": z.boolean().nullish(),
  "platformCapabilities": PlatformCapabilitiesUpdate.nullish(),
  "zoneRedundant": z.boolean().nullish(),
});

const ClusterSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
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

const ConfidentialCompute = z.looseObject({
  "mode": z.string().describe(
    "Setting to Enable or Disable Confidential Compute",
  ).nullish(),
});

const PlatformCapabilities = z.looseObject({
  "confidentialCompute": ConfidentialCompute.nullish(),
});

const ClusterProperties = z.looseObject({
  "createdAt": z.string().describe(
    "The UTC time when the Event Hubs Cluster was created.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state of the Cluster.")
    .nullish(),
  "updatedAt": z.string().describe(
    "The UTC time when the Event Hubs Cluster was last updated.",
  ).nullish(),
  "metricId": z.string().describe(
    "The metric ID of the cluster resource. Provided by the service and not modifiable by the user.",
  ).nullish(),
  "status": z.string().describe("Status of the Cluster resource").nullish(),
  "supportsScaling": z.boolean().describe(
    "A value that indicates whether Scaling is Supported.",
  ).nullish(),
  "platformCapabilities": PlatformCapabilities.nullish(),
  "zoneRedundant": z.boolean().describe(
    "A value that indicates whether the cluster is zone redundant.",
  ).nullish(),
});

const ClusterSku = z.looseObject({
  "name": z.string().describe("Name of this SKU.").nullish(),
  "capacity": z.number().int().describe(
    "The quantity of Event Hubs Cluster Capacity Units contained in this cluster.",
  ).nullish(),
});

const Cluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Event Hubs Cluster.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ClusterProperties.describe(
    "Event Hubs Cluster properties supplied in responses in List or Get operations.",
  ).nullish(),
  "sku": ClusterSku.describe("Properties of the cluster SKU.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ClusterPropertiesCreate.nullish(),
  "sku": ClusterSkuCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ClusterPropertiesUpdate.nullish(),
  "sku": ClusterSkuUpdate.nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the cluster (path parameter clusterName).",
  ).optional(),
  "properties": ClusterPropertiesInput.describe(
    "Event Hubs Cluster properties supplied in responses in List or Get operations.",
  ).nullish(),
  "sku": ClusterSkuInput.describe("Properties of the cluster SKU.").nullish(),
  "location": z.string().describe(
    "Resource location. Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

/** Swamp extension model for Microsoft.EventHub/clusters. Registered at `@swamp/azure/eventhub/cluster`. */
export const model = {
  type: "@swamp/azure/eventhub/cluster",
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
      description: "Microsoft.EventHub/clusters as last read from Azure",
      schema: Cluster,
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
      description: "A cluster found by list, named from its ARM ID",
      schema: Cluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets the resource description of the specified Event Hubs Cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Modifies mutable properties on the Event Hubs Cluster. This operation is idempotent.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes an existing Event Hubs Cluster. This operation is idempotent.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "listNamespaces": {
      description:
        "List all Event Hubs Namespace IDs in an Event Hubs Dedicated Cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listNamespaces"],
          "listNamespaces",
          args,
          false,
        ),
    },
    "patch": {
      description:
        "Replace all specified Event Hubs Cluster settings with those contained in the request body. Leaves the settings not specified in the request body unmodified.",
      arguments: z.object({
        "settings": z.record(z.string(), z.string().nullable()).describe(
          "All possible Cluster settings - a collection of key/value paired settings which apply to quotas and configurations imposed on the cluster.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["patch"], "patch", args, true),
    },
    "configurationGet": {
      description:
        "Get all Event Hubs Cluster settings - a collection of key/value pairs which represent the quotas and settings imposed on the cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["configurationGet"],
          "configurationGet",
          args,
          false,
        ),
    },
  },
};
