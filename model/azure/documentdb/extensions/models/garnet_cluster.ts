// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/documentdb/garnet-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DocumentDB/garnetClusters.
 *
 * Representation of a Garnet cache cluster.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/garnetClusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/garnetClusters/{clusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/garnetClusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/garnetClusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/garnetClusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/garnetClusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DocumentDB",
    "resourceType": "garnetClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/garnetClusters/{clusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-03-15",
        null,
      ],
      [
        "tags",
        "2026-03-15",
        null,
      ],
      [
        "location",
        "2026-03-15",
        null,
      ],
      [
        "properties",
        "2026-03-15",
        null,
      ],
      [
        "properties.subnetId",
        "2026-03-15",
        null,
      ],
      [
        "properties.replicationFactor",
        "2026-03-15",
        null,
      ],
      [
        "properties.nodeCount",
        "2026-03-15",
        "2026-04-01-preview",
      ],
      [
        "properties.shardCount",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.nodeSku",
        "2026-03-15",
        null,
      ],
      [
        "properties.availabilityZone",
        "2026-03-15",
        null,
      ],
      [
        "properties.authenticationMethod",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.persistence",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.allocationState",
        "2026-03-15",
        null,
      ],
      [
        "properties.clusterType",
        "2026-03-15",
        null,
      ],
      [
        "properties.provisionError",
        "2026-03-15",
        null,
      ],
      [
        "properties.extensions",
        "2026-03-15",
        null,
      ],
      [
        "identity",
        "2026-03-15",
        null,
      ],
      [
        "identity.type",
        "2026-03-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ErrorDetailInput: z.ZodType = z.object({});

const GarnetClusterResourcePropertiesInput: z.ZodType = z.object({
  "subnetId": z.string().describe(
    "Resource id of a subnet that this cluster's management service should have its network interface attached to. The subnet must be routable to all subnets that will be delegated to data centers. The resource id must be of the form '/subscriptions/<subscription id>/resourceGroups/<resource group>/providers/Microsoft.Network/virtualNetworks/<virtual network>/subnets/<subnet>' Set at create; cannot change.",
  ).nullish(),
  "replicationFactor": z.number().int().describe(
    "Number of copies of data maintained by the cluster.",
  ).nullish(),
  "nodeCount": z.number().int().describe("Number of nodes.").nullish(),
  "shardCount": z.number().int().describe("Number of shards in the cluster.")
    .nullish(),
  "nodeSku": z.string().describe(
    "Virtual Machine SKU used for clusters. Default value is Standard_DS14_v2.",
  ).nullish(),
  "availabilityZone": z.boolean().describe(
    "If the data center has Availability Zone support, apply it to the Virtual Machine ScaleSet that host the garnet cluster virtual machines.",
  ).nullish(),
  "authenticationMethod": z.string().describe(
    "The authentication method used for the Garnet cluster. Known values: Entra.",
  ).nullish(),
  "persistence": z.boolean().describe(
    "Flag to indicate if persistence is enabled for the Garnet cluster.",
  ).nullish(),
  "allocationState": z.string().describe(
    "Allocation state of the cluster and data center resources. Active implies the virtual machines of the cluster are allocated, deallocated implies virtual machines and resources are deallocated. Known values: Active, Deallocated.",
  ).nullish(),
  "clusterType": z.string().describe(
    "Type of the cluster. If set to Production, some operations might not be permitted on cluster. Known values: Production, NonProduction.",
  ).nullish(),
  "provisionError": ErrorDetailInput.describe(
    "Error related to resource provisioning.",
  ).nullish(),
  "extensions": z.array(z.string()).describe(
    "Extensions to be added or updated on cluster.",
  ).nullish(),
});

const ManagedCassandraManagedServiceIdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of the resource. Known values: SystemAssigned, None.",
  ).nullish(),
});

const ErrorDetailCreate: z.ZodType = z.object({});

const GarnetClusterResourcePropertiesCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "replicationFactor": z.number().int().nullish(),
  "nodeCount": z.number().int().nullish(),
  "shardCount": z.number().int().nullish(),
  "nodeSku": z.string().nullish(),
  "availabilityZone": z.boolean().nullish(),
  "authenticationMethod": z.string().nullish(),
  "persistence": z.boolean().nullish(),
  "allocationState": z.string().nullish(),
  "clusterType": z.string().nullish(),
  "provisionError": ErrorDetailCreate.nullish(),
  "extensions": z.array(z.string()).nullish(),
});

const ManagedCassandraManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const GarnetClusterResourcePatchPropertiesUpdate: z.ZodType = z.object({
  "clusterType": z.string().nullish(),
  "extensions": z.array(z.string()).nullish(),
  "authenticationMethod": z.string().nullish(),
  "persistence": z.boolean().nullish(),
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

const GarnetClusterResourcePropertiesEndPointsItem: z.ZodType = z.looseObject({
  "ipAddress": z.string().describe("Ipv4 address of the endpoint.").nullish(),
  "port": z.number().int().describe("Port number.").nullish(),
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

const GarnetClusterResourceProperties: z.ZodType = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
  "subnetId": z.string().describe(
    "Resource id of a subnet that this cluster's management service should have its network interface attached to. The subnet must be routable to all subnets that will be delegated to data centers. The resource id must be of the form '/subscriptions/<subscription id>/resourceGroups/<resource group>/providers/Microsoft.Network/virtualNetworks/<virtual network>/subnets/<subnet>'",
  ).nullish(),
  "endPoints": z.array(GarnetClusterResourcePropertiesEndPointsItem).describe(
    "Endpoints for clients to connect to the cluster.",
  ).nullish(),
  "replicationFactor": z.number().int().describe(
    "Number of copies of data maintained by the cluster.",
  ).nullish(),
  "nodeCount": z.number().int().describe("Number of nodes.").nullish(),
  "shardCount": z.number().int().describe("Number of shards in the cluster.")
    .nullish(),
  "nodeSku": z.string().describe(
    "Virtual Machine SKU used for clusters. Default value is Standard_DS14_v2.",
  ).nullish(),
  "availabilityZone": z.boolean().describe(
    "If the data center has Availability Zone support, apply it to the Virtual Machine ScaleSet that host the garnet cluster virtual machines.",
  ).nullish(),
  "authenticationMethod": z.string().describe(
    "The authentication method used for the Garnet cluster.",
  ).nullish(),
  "persistence": z.boolean().describe(
    "Flag to indicate if persistence is enabled for the Garnet cluster.",
  ).nullish(),
  "allocationState": z.string().describe(
    "Allocation state of the cluster and data center resources. Active implies the virtual machines of the cluster are allocated, deallocated implies virtual machines and resources are deallocated.",
  ).nullish(),
  "clusterType": z.string().describe(
    "Type of the cluster. If set to Production, some operations might not be permitted on cluster.",
  ).nullish(),
  "provisionError": ErrorDetail.describe(
    "Error related to resource provisioning.",
  ).nullish(),
  "extensions": z.array(z.string()).describe(
    "Extensions to be added or updated on cluster.",
  ).nullish(),
});

const ManagedCassandraManagedServiceIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe("The object id of the identity resource.")
    .nullish(),
  "tenantId": z.string().describe("The tenant id of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
});

const GarnetClusterResource: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the GarnetClusterResource")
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
  "properties": GarnetClusterResourceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedCassandraManagedServiceIdentity.describe(
    "Identity for the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": GarnetClusterResourcePropertiesCreate.nullish(),
  "identity": ManagedCassandraManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": GarnetClusterResourcePatchPropertiesUpdate.nullish(),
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
    "Name of the garnet-cluster (path parameter clusterName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "subnetId": z.string().describe(
      "Resource id of a subnet that this cluster's management service should have its network interface attached to. The subnet must be routable to all subnets that will be delegated to data centers. The resource id must be of the form '/subscriptions/<subscription id>/resourceGroups/<resource group>/providers/Microsoft.Network/virtualNetworks/<virtual network>/subnets/<subnet>' Set at create; cannot change.",
    ).nullish(),
    "replicationFactor": z.number().int().describe(
      "Number of copies of data maintained by the cluster.",
    ).nullish(),
    "nodeCount": z.number().int().describe("Number of nodes.").nullish(),
    "shardCount": z.number().int().describe("Number of shards in the cluster.")
      .nullish(),
    "nodeSku": z.string().describe(
      "Virtual Machine SKU used for clusters. Default value is Standard_DS14_v2.",
    ).nullish(),
    "availabilityZone": z.boolean().describe(
      "If the data center has Availability Zone support, apply it to the Virtual Machine ScaleSet that host the garnet cluster virtual machines.",
    ).nullish(),
    "authenticationMethod": z.string().describe(
      "The authentication method used for the Garnet cluster. Known values: Entra.",
    ).nullish(),
    "persistence": z.boolean().describe(
      "Flag to indicate if persistence is enabled for the Garnet cluster.",
    ).nullish(),
    "allocationState": z.string().describe(
      "Allocation state of the cluster and data center resources. Active implies the virtual machines of the cluster are allocated, deallocated implies virtual machines and resources are deallocated. Known values: Active, Deallocated.",
    ).nullish(),
    "clusterType": z.string().describe(
      "Type of the cluster. If set to Production, some operations might not be permitted on cluster. Known values: Production, NonProduction.",
    ).nullish(),
    "provisionError": ErrorDetailInput.describe(
      "Error related to resource provisioning.",
    ).nullish(),
    "extensions": z.array(z.string()).describe(
      "Extensions to be added or updated on cluster.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": ManagedCassandraManagedServiceIdentityInput.describe(
    "Identity for the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DocumentDB/garnetClusters. Registered at `@swamp/azure/documentdb/garnet-cluster`. */
export const model = {
  type: "@swamp/azure/documentdb/garnet-cluster",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DocumentDB/garnetClusters as last read from Azure",
      schema: GarnetClusterResource,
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
      description: "A garnet-cluster found by list, named from its ARM ID",
      schema: GarnetClusterResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the garnet-cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the properties of a Garnet cache cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the garnet-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates some of the properties of a garnet cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Garnet cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List garnet-cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
