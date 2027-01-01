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

// Auto-generated extension model for @swamp/azure/confluent/organization-environment-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Confluent/organizations/environments/clusters.
 *
 * Details of cluster record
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/clusters/{clusterId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/clusters/{clusterId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
      "2024-02-13",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/clusters/{clusterId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
    ],
  },
  "list:listClusters": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/clusters",
    "lro": false,
    "query": [
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
      {
        "arg": "pageToken",
        "wire": "pageToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
      "2024-02-13",
    ],
  },
  "createAPIKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/clusters/{clusterId}/createAPIKey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "description",
        "wire": "description",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
      "2024-02-13",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Confluent",
    "resourceType": "organizations/environments/clusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/clusters/{clusterId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "organizationName": "organizationName",
      "environmentId": "environmentId",
      "clusterId": "name",
    },
    "knownApiVersions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
      "2024-02-13",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SCMetadataEntityInput = z.object({
  "self": z.string().describe("Self lookup url").nullish(),
  "resourceName": z.string().describe("Resource name of the record").nullish(),
  "createdTimestamp": z.string().describe("Created Date Time").nullish(),
  "updatedTimestamp": z.string().describe("Updated Date time").nullish(),
  "deletedTimestamp": z.string().describe("Deleted Date time").nullish(),
});

const ClusterConfigEntityInput = z.object({
  "kind": z.string().describe("The lifecycle phase of the cluster").nullish(),
});

const SCClusterNetworkEnvironmentEntityInput = z.object({
  "id": z.string().describe("ID of the referred resource").nullish(),
  "environment": z.string().describe("Environment of the referred resource")
    .nullish(),
  "related": z.string().describe(
    "API URL for accessing or modifying the referred object",
  ).nullish(),
  "resourceName": z.string().describe("CRN reference to the referred resource")
    .nullish(),
});

const SCClusterByokEntityInput = z.object({
  "id": z.string().describe("ID of the referred resource").nullish(),
  "related": z.string().describe(
    "API URL for accessing or modifying the referred object",
  ).nullish(),
  "resourceName": z.string().describe("CRN reference to the referred resource")
    .nullish(),
});

const SCClusterSpecEntityInput = z.object({
  "name": z.string().describe("The name of the cluster").nullish(),
  "availability": z.string().describe(
    "The availability zone configuration of the cluster",
  ).nullish(),
  "cloud": z.string().describe("The cloud service provider").nullish(),
  "zone": z.string().describe("type of zone availability").nullish(),
  "package": z.string().describe(
    "Stream governance configuration Known values: ESSENTIALS, ADVANCED.",
  ).nullish(),
  "region": z.string().describe("The cloud service provider region").nullish(),
  "kafkaBootstrapEndpoint": z.string().describe(
    "The bootstrap endpoint used by Kafka clients to connect to the cluster",
  ).nullish(),
  "httpEndpoint": z.string().describe("The cluster HTTP request URL.")
    .nullish(),
  "apiEndpoint": z.string().describe("The Kafka API cluster endpoint")
    .nullish(),
  "config": ClusterConfigEntityInput.describe(
    "Specification of the cluster configuration",
  ).nullish(),
  "environment": SCClusterNetworkEnvironmentEntityInput.describe(
    "Specification of the cluster environment",
  ).nullish(),
  "network": SCClusterNetworkEnvironmentEntityInput.describe(
    "Specification of the cluster network",
  ).nullish(),
  "byok": SCClusterByokEntityInput.describe("Specification of the cluster byok")
    .nullish(),
});

const ClusterStatusEntityInput = z.object({
  "phase": z.string().describe("The lifecycle phase of the cluster").nullish(),
  "cku": z.number().int().describe("The number of Confluent Kafka Units")
    .nullish(),
});

const ClusterPropertiesInput = z.object({
  "metadata": SCMetadataEntityInput.describe("Metadata of the record")
    .nullish(),
  "spec": SCClusterSpecEntityInput.describe("Specification of the cluster")
    .nullish(),
  "status": ClusterStatusEntityInput.describe(
    "Specification of the cluster status",
  ).nullish(),
});

const SCMetadataEntityCreate: z.ZodType = z.object({
  "self": z.string().nullish(),
  "resourceName": z.string().nullish(),
  "createdTimestamp": z.string().nullish(),
  "updatedTimestamp": z.string().nullish(),
  "deletedTimestamp": z.string().nullish(),
});

const ClusterConfigEntityCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
});

const SCClusterNetworkEnvironmentEntityCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "environment": z.string().nullish(),
  "related": z.string().nullish(),
  "resourceName": z.string().nullish(),
});

const SCClusterByokEntityCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "related": z.string().nullish(),
  "resourceName": z.string().nullish(),
});

const SCClusterSpecEntityCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "availability": z.string().nullish(),
  "cloud": z.string().nullish(),
  "zone": z.string().nullish(),
  "package": z.string().nullish(),
  "region": z.string().nullish(),
  "kafkaBootstrapEndpoint": z.string().nullish(),
  "httpEndpoint": z.string().nullish(),
  "apiEndpoint": z.string().nullish(),
  "config": ClusterConfigEntityCreate.nullish(),
  "environment": SCClusterNetworkEnvironmentEntityCreate.nullish(),
  "network": SCClusterNetworkEnvironmentEntityCreate.nullish(),
  "byok": SCClusterByokEntityCreate.nullish(),
});

const ClusterStatusEntityCreate: z.ZodType = z.object({
  "phase": z.string().nullish(),
  "cku": z.number().int().nullish(),
});

const ClusterPropertiesCreate: z.ZodType = z.object({
  "metadata": SCMetadataEntityCreate.nullish(),
  "spec": SCClusterSpecEntityCreate.nullish(),
  "status": ClusterStatusEntityCreate.nullish(),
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

const SCMetadataEntity = z.looseObject({
  "self": z.string().describe("Self lookup url").nullish(),
  "resourceName": z.string().describe("Resource name of the record").nullish(),
  "createdTimestamp": z.string().describe("Created Date Time").nullish(),
  "updatedTimestamp": z.string().describe("Updated Date time").nullish(),
  "deletedTimestamp": z.string().describe("Deleted Date time").nullish(),
});

const ClusterConfigEntity = z.looseObject({
  "kind": z.string().describe("The lifecycle phase of the cluster").nullish(),
});

const SCClusterNetworkEnvironmentEntity = z.looseObject({
  "id": z.string().describe("ID of the referred resource").nullish(),
  "environment": z.string().describe("Environment of the referred resource")
    .nullish(),
  "related": z.string().describe(
    "API URL for accessing or modifying the referred object",
  ).nullish(),
  "resourceName": z.string().describe("CRN reference to the referred resource")
    .nullish(),
});

const SCClusterByokEntity = z.looseObject({
  "id": z.string().describe("ID of the referred resource").nullish(),
  "related": z.string().describe(
    "API URL for accessing or modifying the referred object",
  ).nullish(),
  "resourceName": z.string().describe("CRN reference to the referred resource")
    .nullish(),
});

const SCClusterSpecEntity = z.looseObject({
  "name": z.string().describe("The name of the cluster").nullish(),
  "availability": z.string().describe(
    "The availability zone configuration of the cluster",
  ).nullish(),
  "cloud": z.string().describe("The cloud service provider").nullish(),
  "zone": z.string().describe("type of zone availability").nullish(),
  "package": z.string().describe("Stream governance configuration").nullish(),
  "region": z.string().describe("The cloud service provider region").nullish(),
  "kafkaBootstrapEndpoint": z.string().describe(
    "The bootstrap endpoint used by Kafka clients to connect to the cluster",
  ).nullish(),
  "httpEndpoint": z.string().describe("The cluster HTTP request URL.")
    .nullish(),
  "apiEndpoint": z.string().describe("The Kafka API cluster endpoint")
    .nullish(),
  "config": ClusterConfigEntity.describe(
    "Specification of the cluster configuration",
  ).nullish(),
  "environment": SCClusterNetworkEnvironmentEntity.describe(
    "Specification of the cluster environment",
  ).nullish(),
  "network": SCClusterNetworkEnvironmentEntity.describe(
    "Specification of the cluster network",
  ).nullish(),
  "byok": SCClusterByokEntity.describe("Specification of the cluster byok")
    .nullish(),
});

const ClusterStatusEntity = z.looseObject({
  "phase": z.string().describe("The lifecycle phase of the cluster").nullish(),
  "cku": z.number().int().describe("The number of Confluent Kafka Units")
    .nullish(),
});

const ClusterProperties = z.looseObject({
  "metadata": SCMetadataEntity.describe("Metadata of the record").nullish(),
  "spec": SCClusterSpecEntity.describe("Specification of the cluster")
    .nullish(),
  "status": ClusterStatusEntity.describe("Specification of the cluster status")
    .nullish(),
});

const SCClusterRecord = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Confluent kafka or schema registry cluster id")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "kind": z.string().describe("Type of cluster").nullish(),
  "properties": ClusterProperties.describe("Cluster Properties").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "kind": z.string().nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "organizationName": z.string().describe("Path parameter organizationName.")
    .optional(),
  "environmentId": z.string().describe("Path parameter environmentId.")
    .optional(),
  "name": z.string().describe(
    "Name of the organization-environment-cluster (path parameter clusterId).",
  ).optional(),
  "kind": z.string().describe("Type of cluster").nullish(),
  "properties": ClusterPropertiesInput.describe("Cluster Properties").nullish(),
});

/** Swamp extension model for Microsoft.Confluent/organizations/environments/clusters. Registered at `@swamp/azure/confluent/organization-environment-cluster`. */
export const model = {
  type: "@swamp/azure/confluent/organization-environment-cluster",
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
        "Microsoft.Confluent/organizations/environments/clusters as last read from Azure",
      schema: SCClusterRecord,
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
        "A organization-environment-cluster found by list, named from its ARM ID",
      schema: SCClusterRecord,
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
        "Create the organization-environment-cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Get cluster by Id",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the organization-environment-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete confluent cluster by id",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List organization-environment-cluster resources; each is stored as an item named from its ARM ID. Operations: listClusters.",
      arguments: z.object({
        listOperation: z.enum(["listClusters"]).default("listClusters")
          .describe("Which list operation to call"),
        "pageSize": z.number().int().describe("Pagination size").optional(),
        "pageToken": z.string().describe(
          "An opaque pagination token to fetch the next set of records",
        ).optional(),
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
    "createAPIKey": {
      description:
        "Creates API key for a schema registry Cluster ID or Kafka Cluster ID under a environment",
      arguments: z.object({
        "nameArg": z.string().describe("Name of the API Key").nullish(),
        "description": z.string().describe("Description of the API Key")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createAPIKey"],
          "createAPIKey",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
