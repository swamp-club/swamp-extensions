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

// Auto-generated extension model for @swamp/azure/documentdb/database-account-api-database-container
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DocumentDB/databaseAccounts/apis/databases/containers.
 *
 * Gets the SQL container under an existing Azure Cosmos DB database account.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/apis/sql/databases/{databaseName}/containers/{containerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/apis/sql/databases/{databaseName}/containers/{containerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/apis/sql/databases/{databaseName}/containers/{containerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "list:listSqlContainers": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/apis/sql/databases/{databaseName}/containers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DocumentDB",
    "resourceType": "databaseAccounts/apis/databases/containers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/apis/sql/databases/{databaseName}/containers/{containerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "databaseName": "databaseName",
      "containerName": "name",
    },
    "knownApiVersions": [
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const IndexesInput = z.object({
  "dataType": z.string().describe(
    "The datatype for which the indexing behavior is applied to. Known values: String, Number, Point, Polygon, LineString, MultiPolygon.",
  ).nullish(),
  "precision": z.number().int().describe(
    "The precision of the index. -1 is maximum precision.",
  ).nullish(),
  "kind": z.string().describe(
    "Indicates the type of index. Known values: Hash, Range, Spatial.",
  ).nullish(),
});

const IncludedPathInput = z.object({
  "path": z.string().describe(
    "The path for which the indexing behavior applies to. Index paths typically start with root and end with wildcard (/path/*)",
  ).nullish(),
  "indexes": z.array(IndexesInput).describe("List of indexes for this path")
    .nullish(),
});

const ExcludedPathInput = z.object({
  "path": z.string().describe(
    "The path for which the indexing behavior applies to. Index paths typically start with root and end with wildcard (/path/*)",
  ).nullish(),
});

const IndexingPolicyInput = z.object({
  "automatic": z.boolean().describe(
    "Indicates if the indexing policy is automatic",
  ).nullish(),
  "indexingMode": z.string().describe(
    "Indicates the indexing mode. Known values: Consistent, Lazy, None.",
  ).nullish(),
  "includedPaths": z.array(IncludedPathInput).describe(
    "List of paths to include in the indexing",
  ).nullish(),
  "excludedPaths": z.array(ExcludedPathInput).describe(
    "List of paths to exclude from indexing",
  ).nullish(),
});

const ContainerPartitionKeyInput = z.object({
  "paths": z.array(z.string()).describe(
    "List of paths using which data within the container can be partitioned",
  ).nullish(),
  "kind": z.string().describe(
    "Indicates the kind of algorithm used for partitioning Known values: Hash, Range.",
  ).nullish(),
});

const UniqueKeyInput = z.object({
  "paths": z.array(z.string()).describe(
    "List of paths must be unique for each document in the Azure Cosmos DB service",
  ).nullish(),
});

const UniqueKeyPolicyInput = z.object({
  "uniqueKeys": z.array(UniqueKeyInput).describe(
    "List of unique keys on that enforces uniqueness constraint on documents in the collection in the Azure Cosmos DB service.",
  ).nullish(),
});

const ConflictResolutionPolicyInput = z.object({
  "mode": z.string().describe(
    "Indicates the conflict resolution mode. Known values: LastWriterWins, Custom.",
  ).nullish(),
  "conflictResolutionPath": z.string().describe(
    "The conflict resolution path in the case of LastWriterWins mode.",
  ).nullish(),
  "conflictResolutionProcedure": z.string().describe(
    "The procedure to resolve conflicts in the case of custom mode.",
  ).nullish(),
});

const SqlContainerResourceInput = z.object({
  "id": z.string().describe("Name of the Cosmos DB SQL container"),
  "indexingPolicy": IndexingPolicyInput.describe(
    "The configuration of the indexing policy. By default, the indexing is automatic for all document paths within the container",
  ).nullish(),
  "partitionKey": ContainerPartitionKeyInput.describe(
    "The configuration of the partition key to be used for partitioning data into multiple partitions",
  ).nullish(),
  "defaultTtl": z.number().int().describe("Default time to live").nullish(),
  "uniqueKeyPolicy": UniqueKeyPolicyInput.describe(
    "The unique key policy configuration for specifying uniqueness constraints on documents in the collection in the Azure Cosmos DB service.",
  ).nullish(),
  "conflictResolutionPolicy": ConflictResolutionPolicyInput.describe(
    "The conflict resolution policy for the container.",
  ).nullish(),
});

const SqlContainerCreateUpdatePropertiesInput = z.object({
  "resource": SqlContainerResourceInput.describe(
    "The standard JSON format of a container",
  ),
  "options": z.record(z.string(), z.string().nullable()).describe(
    "A key-value pair of options to be applied for the request. This corresponds to the headers sent with the request.",
  ),
});

const IndexesCreate: z.ZodType = z.object({
  "dataType": z.string().nullish(),
  "precision": z.number().int().nullish(),
  "kind": z.string().nullish(),
});

const IncludedPathCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "indexes": z.array(IndexesCreate).nullish(),
});

const ExcludedPathCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
});

const IndexingPolicyCreate: z.ZodType = z.object({
  "automatic": z.boolean().nullish(),
  "indexingMode": z.string().nullish(),
  "includedPaths": z.array(IncludedPathCreate).nullish(),
  "excludedPaths": z.array(ExcludedPathCreate).nullish(),
});

const ContainerPartitionKeyCreate: z.ZodType = z.object({
  "paths": z.array(z.string()).nullish(),
  "kind": z.string().nullish(),
});

const UniqueKeyCreate: z.ZodType = z.object({
  "paths": z.array(z.string()).nullish(),
});

const UniqueKeyPolicyCreate: z.ZodType = z.object({
  "uniqueKeys": z.array(UniqueKeyCreate).nullish(),
});

const ConflictResolutionPolicyCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "conflictResolutionPath": z.string().nullish(),
  "conflictResolutionProcedure": z.string().nullish(),
});

const SqlContainerResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "indexingPolicy": IndexingPolicyCreate.nullish(),
  "partitionKey": ContainerPartitionKeyCreate.nullish(),
  "defaultTtl": z.number().int().nullish(),
  "uniqueKeyPolicy": UniqueKeyPolicyCreate.nullish(),
  "conflictResolutionPolicy": ConflictResolutionPolicyCreate.nullish(),
});

const SqlContainerCreateUpdatePropertiesCreate: z.ZodType = z.object({
  "resource": SqlContainerResourceCreate.nullish(),
  "options": z.record(z.string(), z.string().nullable()).nullish(),
});

const Indexes = z.looseObject({
  "dataType": z.string().describe(
    "The datatype for which the indexing behavior is applied to.",
  ).nullish(),
  "precision": z.number().int().describe(
    "The precision of the index. -1 is maximum precision.",
  ).nullish(),
  "kind": z.string().describe("Indicates the type of index.").nullish(),
});

const IncludedPath = z.looseObject({
  "path": z.string().describe(
    "The path for which the indexing behavior applies to. Index paths typically start with root and end with wildcard (/path/*)",
  ).nullish(),
  "indexes": z.array(Indexes).describe("List of indexes for this path")
    .nullish(),
});

const ExcludedPath = z.looseObject({
  "path": z.string().describe(
    "The path for which the indexing behavior applies to. Index paths typically start with root and end with wildcard (/path/*)",
  ).nullish(),
});

const IndexingPolicy = z.looseObject({
  "automatic": z.boolean().describe(
    "Indicates if the indexing policy is automatic",
  ).nullish(),
  "indexingMode": z.string().describe("Indicates the indexing mode.").nullish(),
  "includedPaths": z.array(IncludedPath).describe(
    "List of paths to include in the indexing",
  ).nullish(),
  "excludedPaths": z.array(ExcludedPath).describe(
    "List of paths to exclude from indexing",
  ).nullish(),
});

const ContainerPartitionKey = z.looseObject({
  "paths": z.array(z.string()).describe(
    "List of paths using which data within the container can be partitioned",
  ).nullish(),
  "kind": z.string().describe(
    "Indicates the kind of algorithm used for partitioning",
  ).nullish(),
});

const UniqueKey = z.looseObject({
  "paths": z.array(z.string()).describe(
    "List of paths must be unique for each document in the Azure Cosmos DB service",
  ).nullish(),
});

const UniqueKeyPolicy = z.looseObject({
  "uniqueKeys": z.array(UniqueKey).describe(
    "List of unique keys on that enforces uniqueness constraint on documents in the collection in the Azure Cosmos DB service.",
  ).nullish(),
});

const ConflictResolutionPolicy = z.looseObject({
  "mode": z.string().describe("Indicates the conflict resolution mode.")
    .nullish(),
  "conflictResolutionPath": z.string().describe(
    "The conflict resolution path in the case of LastWriterWins mode.",
  ).nullish(),
  "conflictResolutionProcedure": z.string().describe(
    "The procedure to resolve conflicts in the case of custom mode.",
  ).nullish(),
});

const SqlContainerProperties = z.looseObject({
  "id": z.string().describe("Name of the Cosmos DB SQL container").nullish(),
  "indexingPolicy": IndexingPolicy.describe(
    "The configuration of the indexing policy. By default, the indexing is automatic for all document paths within the container",
  ).nullish(),
  "partitionKey": ContainerPartitionKey.describe(
    "The configuration of the partition key to be used for partitioning data into multiple partitions",
  ).nullish(),
  "defaultTtl": z.number().int().describe("Default time to live").nullish(),
  "uniqueKeyPolicy": UniqueKeyPolicy.describe(
    "The unique key policy configuration for specifying uniqueness constraints on documents in the collection in the Azure Cosmos DB service.",
  ).nullish(),
  "conflictResolutionPolicy": ConflictResolutionPolicy.describe(
    "The conflict resolution policy for the container.",
  ).nullish(),
  "_rid": z.string().describe(
    "A system generated property. A unique identifier.",
  ).nullish(),
  "_ts": z.unknown().describe(
    "A system generated property that denotes the last updated timestamp of the resource.",
  ).nullish(),
  "_etag": z.string().describe(
    "A system generated property representing the resource etag required for optimistic concurrency control.",
  ).nullish(),
});

const SqlContainer = z.looseObject({
  "id": z.string().describe(
    "The unique resource identifier of the database account.",
  ).nullish(),
  "name": z.string().describe("The name of the database account.").nullish(),
  "type": z.string().describe("The type of Azure resource.").nullish(),
  "location": z.string().describe(
    "The location of the resource group to which the resource belongs.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    'Tags are a list of key-value pairs that describe the resource. These tags can be used in viewing and grouping this resource (across resource groups). A maximum of 15 tags can be provided for a resource. Each tag must have a key no greater than 128 characters and value no greater than 256 characters. For example, the default experience for a template type is set with "defaultExperience": "Cassandra". Current "defaultExperience" values also include "Table", "Graph", "DocumentDB", and "MongoDB".',
  ).nullish(),
  "properties": SqlContainerProperties.describe(
    "The properties of an Azure Cosmos DB container",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SqlContainerCreateUpdatePropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "databaseName": z.string().describe("Path parameter databaseName.")
    .optional(),
  "name": z.string().describe(
    "Name of the database-account-api-database-container (path parameter containerName).",
  ).optional(),
  "properties": SqlContainerCreateUpdatePropertiesInput.describe(
    "Properties to create and update Azure Cosmos DB container.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DocumentDB/databaseAccounts/apis/databases/containers. Registered at `@swamp/azure/documentdb/database-account-api-database-container`. */
export const model = {
  type: "@swamp/azure/documentdb/database-account-api-database-container",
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
        "Microsoft.DocumentDB/databaseAccounts/apis/databases/containers as last read from Azure",
      schema: SqlContainer,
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
        "A database-account-api-database-container found by list, named from its ARM ID",
      schema: SqlContainer,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the database-account-api-database-container, or converge it to the definition (PUT is idempotent).",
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
        "Gets the SQL container under an existing Azure Cosmos DB database account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the database-account-api-database-container is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an existing Azure Cosmos DB SQL container.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List database-account-api-database-container resources; each is stored as an item named from its ARM ID. Operations: listSqlContainers.",
      arguments: z.object({
        listOperation: z.enum(["listSqlContainers"]).default(
          "listSqlContainers",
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
