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

// Auto-generated extension model for @swamp/azure/documentdb/database-account-gremlin-database-graph
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DocumentDB/databaseAccounts/gremlinDatabases/graphs.
 *
 * An Azure Cosmos DB Gremlin graph.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/gremlinDatabases/{databaseName}/graphs/{graphName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/gremlinDatabases/{databaseName}/graphs/{graphName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/gremlinDatabases/{databaseName}/graphs/{graphName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
    ],
  },
  "list:listGremlinGraphs": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/gremlinDatabases/{databaseName}/graphs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
    ],
  },
  "retrieveContinuousBackupInformation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/gremlinDatabases/{databaseName}/graphs/{graphName}/retrieveContinuousBackupInformation",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "locationArg",
        "wire": "location",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-05-15-preview",
      "2022-02-15-preview",
      "2021-11-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DocumentDB",
    "resourceType": "databaseAccounts/gremlinDatabases/graphs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/gremlinDatabases/{databaseName}/graphs/{graphName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "databaseName": "databaseName",
      "graphName": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
    ],
    "fieldVersions": [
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
      [
        "identity.userAssignedIdentities",
        "2026-03-15",
        null,
      ],
      [
        "properties.resource.indexingPolicy.vectorIndexes",
        "2024-11-15",
        null,
      ],
      [
        "properties.resource.indexingPolicy.vectorIndexes[].path",
        "2024-11-15",
        null,
      ],
      [
        "properties.resource.indexingPolicy.vectorIndexes[].type",
        "2024-11-15",
        null,
      ],
      [
        "properties.resource.indexingPolicy.vectorIndexes[].quantizationByteSize",
        "2025-10-15",
        null,
      ],
      [
        "properties.resource.indexingPolicy.vectorIndexes[].indexingSearchListSize",
        "2025-10-15",
        null,
      ],
      [
        "properties.resource.indexingPolicy.vectorIndexes[].vectorIndexShardKey",
        "2025-10-15",
        null,
      ],
      [
        "properties.resource.indexingPolicy.fullTextIndexes",
        "2025-10-15",
        null,
      ],
      [
        "properties.resource.indexingPolicy.fullTextIndexes[].path",
        "2025-10-15",
        null,
      ],
      [
        "properties.resource.analyticalStorageTtl",
        "2022-05-15",
        null,
      ],
      [
        "properties.resource.restoreParameters",
        "2023-11-15",
        null,
      ],
      [
        "properties.resource.restoreParameters.restoreSource",
        "2023-11-15",
        null,
      ],
      [
        "properties.resource.restoreParameters.restoreTimestampInUtc",
        "2023-11-15",
        null,
      ],
      [
        "properties.resource.restoreParameters.restoreWithTtlDisabled",
        "2024-08-15",
        null,
      ],
      [
        "properties.resource.createMode",
        "2023-11-15",
        null,
      ],
      [
        "properties.options.throughput",
        "2019-12-12",
        null,
      ],
      [
        "properties.options.autoscaleSettings",
        "2020-04-01",
        null,
      ],
      [
        "properties.options.autoscaleSettings.maxThroughput",
        "2020-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ManagedServiceIdentityUserAssignedIdentitiesInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned,UserAssigned",
    "None",
  ]).describe(
    "The type of identity used for the resource. The type 'SystemAssigned,UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the service.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    ManagedServiceIdentityUserAssignedIdentitiesInput.nullable(),
  ).describe(
    "The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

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

const CompositePathInput = z.object({
  "path": z.string().describe(
    "The path for which the indexing behavior applies to. Index paths typically start with root and end with wildcard (/path/*)",
  ).nullish(),
  "order": z.string().describe(
    "Sort order for composite paths. Known values: ascending, descending.",
  ).nullish(),
});

const SpatialSpecInput = z.object({
  "path": z.string().describe(
    "The path for which the indexing behavior applies to. Index paths typically start with root and end with wildcard (/path/*)",
  ).nullish(),
  "types": z.array(z.string()).describe("List of path's spatial type")
    .nullish(),
});

const VectorIndexInput = z.object({
  "path": z.string().describe("The path to the vector field in the document."),
  "type": z.string().describe(
    "The index type of the vector. Currently, flat, diskANN, and quantizedFlat are supported. Known values: flat, diskANN, quantizedFlat.",
  ),
  "quantizationByteSize": z.number().int().describe(
    "The number of bytes used in product quantization of the vectors. A larger value may result in better recall for vector searches at the expense of latency. This is only applicable for the quantizedFlat and diskANN vector index types.",
  ).nullish(),
  "indexingSearchListSize": z.number().int().describe(
    "This is the size of the candidate list of approximate neighbors stored while building the DiskANN index as part of the optimization processes. Large values may improve recall at the expense of latency. This is only applicable for the diskANN vector index type.",
  ).nullish(),
  "vectorIndexShardKey": z.array(z.string()).describe(
    "Array of shard keys for the vector index. This is only applicable for the quantizedFlat and diskANN vector index types.",
  ).nullish(),
});

const FullTextIndexPathInput = z.object({
  "path": z.string().describe(
    "The path to the full text field in the document.",
  ),
});

const IndexingPolicyInput = z.object({
  "automatic": z.boolean().describe(
    "Indicates if the indexing policy is automatic",
  ).nullish(),
  "indexingMode": z.string().describe(
    "Indicates the indexing mode. Known values: consistent, lazy, none.",
  ).nullish(),
  "includedPaths": z.array(IncludedPathInput).describe(
    "List of paths to include in the indexing",
  ).nullish(),
  "excludedPaths": z.array(ExcludedPathInput).describe(
    "List of paths to exclude from indexing",
  ).nullish(),
  "compositeIndexes": z.array(z.array(CompositePathInput)).describe(
    "List of composite path list",
  ).nullish(),
  "spatialIndexes": z.array(SpatialSpecInput).describe(
    "List of spatial specifics",
  ).nullish(),
  "vectorIndexes": z.array(VectorIndexInput).describe(
    "List of paths to include in the vector indexing",
  ).nullish(),
  "fullTextIndexes": z.array(FullTextIndexPathInput).describe(
    "List of paths to include in the full text indexing",
  ).nullish(),
});

const ContainerPartitionKeyInput = z.object({
  "paths": z.array(z.string()).describe(
    "List of paths using which data within the container can be partitioned",
  ).nullish(),
  "kind": z.string().describe(
    "Indicates the kind of algorithm used for partitioning. For MultiHash, multiple partition keys (upto three maximum) are supported for container create Known values: Hash, Range, MultiHash.",
  ).nullish(),
  "version": z.number().int().describe(
    "Indicates the version of the partition key definition",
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

const ResourceRestoreParametersInput = z.object({
  "restoreSource": z.string().describe(
    "The id of the restorable database account from which the restore has to be initiated. For example: /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{restorableDatabaseAccountName}",
  ).nullish(),
  "restoreTimestampInUtc": z.string().describe(
    "Time to which the account has to be restored (ISO-8601 format).",
  ).nullish(),
  "restoreWithTtlDisabled": z.boolean().describe(
    "Specifies whether the restored account will have Time-To-Live disabled upon the successful restore.",
  ).nullish(),
});

const GremlinGraphResourceInput = z.object({
  "id": z.string().describe("Name of the Cosmos DB Gremlin graph"),
  "indexingPolicy": IndexingPolicyInput.describe(
    "The configuration of the indexing policy. By default, the indexing is automatic for all document paths within the graph",
  ).nullish(),
  "partitionKey": ContainerPartitionKeyInput.describe(
    "The configuration of the partition key to be used for partitioning data into multiple partitions",
  ).nullish(),
  "defaultTtl": z.number().int().describe("Default time to live").nullish(),
  "uniqueKeyPolicy": UniqueKeyPolicyInput.describe(
    "The unique key policy configuration for specifying uniqueness constraints on documents in the collection in the Azure Cosmos DB service.",
  ).nullish(),
  "conflictResolutionPolicy": ConflictResolutionPolicyInput.describe(
    "The conflict resolution policy for the graph.",
  ).nullish(),
  "analyticalStorageTtl": z.number().int().describe("Analytical TTL.")
    .nullish(),
  "restoreParameters": ResourceRestoreParametersInput.describe(
    "Parameters to indicate the information about the restore",
  ).nullish(),
  "createMode": z.string().describe(
    "Enum to indicate the mode of resource creation. Known values: Default, Restore.",
  ).nullish(),
});

const AutoscaleSettingsInput = z.object({
  "maxThroughput": z.number().int().describe(
    "Represents maximum throughput, the resource can scale up to.",
  ).nullish(),
});

const CreateUpdateOptionsInput = z.object({
  "throughput": z.number().int().describe(
    'Request Units per second. For example, "throughput": 10000.',
  ).nullish(),
  "autoscaleSettings": AutoscaleSettingsInput.describe(
    "Specifies the Autoscale settings. Note: Either throughput or autoscaleSettings is required, but not both.",
  ).nullish(),
});

const GremlinGraphCreateUpdatePropertiesInput = z.object({
  "resource": GremlinGraphResourceInput.describe(
    "The standard JSON format of a Gremlin graph",
  ),
  "options": CreateUpdateOptionsInput.describe(
    "A key-value pair of options to be applied for the request. This corresponds to the headers sent with the request.",
  ).nullish(),
});

const ManagedServiceIdentityUserAssignedIdentitiesCreate: z.ZodType = z.object(
  {},
);

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    ManagedServiceIdentityUserAssignedIdentitiesCreate.nullable(),
  ).nullish(),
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

const CompositePathCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "order": z.string().nullish(),
});

const SpatialSpecCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "types": z.array(z.string()).nullish(),
});

const VectorIndexCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "type": z.string().nullish(),
  "quantizationByteSize": z.number().int().nullish(),
  "indexingSearchListSize": z.number().int().nullish(),
  "vectorIndexShardKey": z.array(z.string()).nullish(),
});

const FullTextIndexPathCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
});

const IndexingPolicyCreate: z.ZodType = z.object({
  "automatic": z.boolean().nullish(),
  "indexingMode": z.string().nullish(),
  "includedPaths": z.array(IncludedPathCreate).nullish(),
  "excludedPaths": z.array(ExcludedPathCreate).nullish(),
  "compositeIndexes": z.array(z.array(CompositePathCreate)).nullish(),
  "spatialIndexes": z.array(SpatialSpecCreate).nullish(),
  "vectorIndexes": z.array(VectorIndexCreate).nullish(),
  "fullTextIndexes": z.array(FullTextIndexPathCreate).nullish(),
});

const ContainerPartitionKeyCreate: z.ZodType = z.object({
  "paths": z.array(z.string()).nullish(),
  "kind": z.string().nullish(),
  "version": z.number().int().nullish(),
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

const ResourceRestoreParametersCreate: z.ZodType = z.object({
  "restoreSource": z.string().nullish(),
  "restoreTimestampInUtc": z.string().nullish(),
  "restoreWithTtlDisabled": z.boolean().nullish(),
});

const GremlinGraphResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "indexingPolicy": IndexingPolicyCreate.nullish(),
  "partitionKey": ContainerPartitionKeyCreate.nullish(),
  "defaultTtl": z.number().int().nullish(),
  "uniqueKeyPolicy": UniqueKeyPolicyCreate.nullish(),
  "conflictResolutionPolicy": ConflictResolutionPolicyCreate.nullish(),
  "analyticalStorageTtl": z.number().int().nullish(),
  "restoreParameters": ResourceRestoreParametersCreate.nullish(),
  "createMode": z.string().nullish(),
});

const AutoscaleSettingsCreate: z.ZodType = z.object({
  "maxThroughput": z.number().int().nullish(),
});

const CreateUpdateOptionsCreate: z.ZodType = z.object({
  "throughput": z.number().int().nullish(),
  "autoscaleSettings": AutoscaleSettingsCreate.nullish(),
});

const GremlinGraphCreateUpdatePropertiesCreate: z.ZodType = z.object({
  "resource": GremlinGraphResourceCreate.nullish(),
  "options": CreateUpdateOptionsCreate.nullish(),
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

const CompositePath = z.looseObject({
  "path": z.string().describe(
    "The path for which the indexing behavior applies to. Index paths typically start with root and end with wildcard (/path/*)",
  ).nullish(),
  "order": z.string().describe("Sort order for composite paths.").nullish(),
});

const SpatialSpec = z.looseObject({
  "path": z.string().describe(
    "The path for which the indexing behavior applies to. Index paths typically start with root and end with wildcard (/path/*)",
  ).nullish(),
  "types": z.array(z.string()).describe("List of path's spatial type")
    .nullish(),
});

const VectorIndex = z.looseObject({
  "path": z.string().describe("The path to the vector field in the document.")
    .nullish(),
  "type": z.string().describe(
    "The index type of the vector. Currently, flat, diskANN, and quantizedFlat are supported.",
  ).nullish(),
  "quantizationByteSize": z.number().int().describe(
    "The number of bytes used in product quantization of the vectors. A larger value may result in better recall for vector searches at the expense of latency. This is only applicable for the quantizedFlat and diskANN vector index types.",
  ).nullish(),
  "indexingSearchListSize": z.number().int().describe(
    "This is the size of the candidate list of approximate neighbors stored while building the DiskANN index as part of the optimization processes. Large values may improve recall at the expense of latency. This is only applicable for the diskANN vector index type.",
  ).nullish(),
  "vectorIndexShardKey": z.array(z.string()).describe(
    "Array of shard keys for the vector index. This is only applicable for the quantizedFlat and diskANN vector index types.",
  ).nullish(),
});

const FullTextIndexPath = z.looseObject({
  "path": z.string().describe(
    "The path to the full text field in the document.",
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
  "compositeIndexes": z.array(z.array(CompositePath)).describe(
    "List of composite path list",
  ).nullish(),
  "spatialIndexes": z.array(SpatialSpec).describe("List of spatial specifics")
    .nullish(),
  "vectorIndexes": z.array(VectorIndex).describe(
    "List of paths to include in the vector indexing",
  ).nullish(),
  "fullTextIndexes": z.array(FullTextIndexPath).describe(
    "List of paths to include in the full text indexing",
  ).nullish(),
});

const ContainerPartitionKey = z.looseObject({
  "paths": z.array(z.string()).describe(
    "List of paths using which data within the container can be partitioned",
  ).nullish(),
  "kind": z.string().describe(
    "Indicates the kind of algorithm used for partitioning. For MultiHash, multiple partition keys (upto three maximum) are supported for container create",
  ).nullish(),
  "version": z.number().int().describe(
    "Indicates the version of the partition key definition",
  ).nullish(),
  "systemKey": z.boolean().describe(
    "Indicates if the container is using a system generated partition key",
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

const ResourceRestoreParameters = z.looseObject({
  "restoreSource": z.string().describe(
    "The id of the restorable database account from which the restore has to be initiated. For example: /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{restorableDatabaseAccountName}",
  ).nullish(),
  "restoreTimestampInUtc": z.string().describe(
    "Time to which the account has to be restored (ISO-8601 format).",
  ).nullish(),
  "restoreWithTtlDisabled": z.boolean().describe(
    "Specifies whether the restored account will have Time-To-Live disabled upon the successful restore.",
  ).nullish(),
});

const GremlinGraphGetPropertiesResource = z.looseObject({
  "id": z.string().describe("Name of the Cosmos DB Gremlin graph").nullish(),
  "indexingPolicy": IndexingPolicy.describe(
    "The configuration of the indexing policy. By default, the indexing is automatic for all document paths within the graph",
  ).nullish(),
  "partitionKey": ContainerPartitionKey.describe(
    "The configuration of the partition key to be used for partitioning data into multiple partitions",
  ).nullish(),
  "defaultTtl": z.number().int().describe("Default time to live").nullish(),
  "uniqueKeyPolicy": UniqueKeyPolicy.describe(
    "The unique key policy configuration for specifying uniqueness constraints on documents in the collection in the Azure Cosmos DB service.",
  ).nullish(),
  "conflictResolutionPolicy": ConflictResolutionPolicy.describe(
    "The conflict resolution policy for the graph.",
  ).nullish(),
  "analyticalStorageTtl": z.number().int().describe("Analytical TTL.")
    .nullish(),
  "restoreParameters": ResourceRestoreParameters.describe(
    "Parameters to indicate the information about the restore",
  ).nullish(),
  "createMode": z.string().describe(
    "Enum to indicate the mode of resource creation.",
  ).nullish(),
  "_rid": z.string().describe(
    "A system generated property. A unique identifier.",
  ).nullish(),
  "_ts": z.number().describe(
    "A system generated property that denotes the last updated timestamp of the resource.",
  ).nullish(),
  "_etag": z.string().describe(
    "A system generated property representing the resource etag required for optimistic concurrency control.",
  ).nullish(),
});

const AutoscaleSettings = z.looseObject({
  "maxThroughput": z.number().int().describe(
    "Represents maximum throughput, the resource can scale up to.",
  ).nullish(),
});

const GremlinGraphGetPropertiesOptions = z.looseObject({
  "throughput": z.number().int().describe(
    "Value of the Cosmos DB resource throughput or autoscaleSettings. Use the ThroughputSetting resource when retrieving offer details.",
  ).nullish(),
  "autoscaleSettings": AutoscaleSettings.describe(
    "Specifies the Autoscale settings.",
  ).nullish(),
});

const GremlinGraphGetProperties = z.looseObject({
  "resource": GremlinGraphGetPropertiesResource.nullish(),
  "options": GremlinGraphGetPropertiesOptions.nullish(),
});

const ManagedServiceIdentityUserAssignedIdentities = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the resource. The type 'SystemAssigned,UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the service.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    ManagedServiceIdentityUserAssignedIdentities.nullable(),
  ).describe(
    "The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const GremlinGraphGetResults = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Cosmos DB graph name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": GremlinGraphGetProperties.describe(
    "The properties of an Azure Cosmos DB Gremlin graph",
  ).nullish(),
  "location": z.string().describe(
    "The location of the resource group to which the resource belongs.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    'Tags are a list of key-value pairs that describe the resource. These tags can be used in viewing and grouping this resource (across resource groups). A maximum of 15 tags can be provided for a resource. Each tag must have a key no greater than 128 characters and value no greater than 256 characters. For example, the default experience for a template type is set with \\"defaultExperience\\": \\"Cassandra\\". Current \\"defaultExperience\\" values also include \\"Table\\", \\"Graph\\", \\"DocumentDB\\", and \\"MongoDB\\".',
  ).nullish(),
  "identity": ManagedServiceIdentity.describe("Identity for the resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "properties": GremlinGraphCreateUpdatePropertiesCreate.nullish(),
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
    "Name of the database-account-gremlin-database-graph (path parameter graphName).",
  ).optional(),
  "location": z.string().describe(
    "The location of the resource group to which the resource belongs.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    'Tags are a list of key-value pairs that describe the resource. These tags can be used in viewing and grouping this resource (across resource groups). A maximum of 15 tags can be provided for a resource. Each tag must have a key no greater than 128 characters and value no greater than 256 characters. For example, the default experience for a template type is set with "defaultExperience": "Cassandra". Current "defaultExperience" values also include "Table", "Graph", "DocumentDB", and "MongoDB".',
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe("Identity for the resource.")
    .nullish(),
  "properties": GremlinGraphCreateUpdatePropertiesInput.describe(
    "Properties to create and update Azure Cosmos DB Gremlin graph.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DocumentDB/databaseAccounts/gremlinDatabases/graphs. Registered at `@swamp/azure/documentdb/database-account-gremlin-database-graph`. */
export const model = {
  type: "@swamp/azure/documentdb/database-account-gremlin-database-graph",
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
        "Microsoft.DocumentDB/databaseAccounts/gremlinDatabases/graphs as last read from Azure",
      schema: GremlinGraphGetResults,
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
        "A database-account-gremlin-database-graph found by list, named from its ARM ID",
      schema: GremlinGraphGetResults,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the database-account-gremlin-database-graph, or converge it to the definition (PUT is idempotent).",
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
        "Gets the Gremlin graph under an existing Azure Cosmos DB database account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the database-account-gremlin-database-graph is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an existing Azure Cosmos DB Gremlin graph.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List database-account-gremlin-database-graph resources; each is stored as an item named from its ARM ID. Operations: listGremlinGraphs.",
      arguments: z.object({
        listOperation: z.enum(["listGremlinGraphs"]).default(
          "listGremlinGraphs",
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
    "retrieveContinuousBackupInformation": {
      description:
        "Retrieves continuous backup information for a gremlin graph.",
      arguments: z.object({
        "locationArg": z.string().describe(
          "The name of the continuous backup restore location.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["retrieveContinuousBackupInformation"],
          "retrieveContinuousBackupInformation",
          args,
          false,
        ),
    },
  },
};
