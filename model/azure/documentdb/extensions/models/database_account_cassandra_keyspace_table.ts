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

// Auto-generated extension model for @swamp/azure/documentdb/database-account-cassandra-keyspace-table
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DocumentDB/databaseAccounts/cassandraKeyspaces/tables.
 *
 * An Azure Cosmos DB Cassandra table.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/cassandraKeyspaces/{keyspaceName}/tables/{tableName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/cassandraKeyspaces/{keyspaceName}/tables/{tableName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/cassandraKeyspaces/{keyspaceName}/tables/{tableName}",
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
  "list:listCassandraTables": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/cassandraKeyspaces/{keyspaceName}/tables",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DocumentDB",
    "resourceType": "databaseAccounts/cassandraKeyspaces/tables",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/cassandraKeyspaces/{keyspaceName}/tables/{tableName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "keyspaceName": "keyspaceName",
      "tableName": "name",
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
        "properties.resource.analyticalStorageTtl",
        "2020-04-01",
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

const ColumnInput = z.object({
  "name": z.string().describe("Name of the Cosmos DB Cassandra table column")
    .nullish(),
  "type": z.string().describe("Type of the Cosmos DB Cassandra table column")
    .nullish(),
});

const CassandraPartitionKeyInput = z.object({
  "name": z.string().describe(
    "Name of the Cosmos DB Cassandra table partition key",
  ).nullish(),
});

const ClusterKeyInput = z.object({
  "name": z.string().describe(
    "Name of the Cosmos DB Cassandra table cluster key",
  ).nullish(),
  "orderBy": z.string().describe(
    'Order of the Cosmos DB Cassandra table cluster key, only support "Asc" and "Desc"',
  ).nullish(),
});

const CassandraSchemaInput = z.object({
  "columns": z.array(ColumnInput).describe("List of Cassandra table columns.")
    .nullish(),
  "partitionKeys": z.array(CassandraPartitionKeyInput).describe(
    "List of partition key.",
  ).nullish(),
  "clusterKeys": z.array(ClusterKeyInput).describe("List of cluster key.")
    .nullish(),
});

const CassandraTableResourceInput = z.object({
  "id": z.string().describe("Name of the Cosmos DB Cassandra table"),
  "defaultTtl": z.number().int().describe(
    "Time to live of the Cosmos DB Cassandra table",
  ).nullish(),
  "schema": CassandraSchemaInput.describe(
    "Schema of the Cosmos DB Cassandra table",
  ).nullish(),
  "analyticalStorageTtl": z.number().int().describe("Analytical TTL.")
    .nullish(),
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

const CassandraTableCreateUpdatePropertiesInput = z.object({
  "resource": CassandraTableResourceInput.describe(
    "The standard JSON format of a Cassandra table",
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

const ColumnCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const CassandraPartitionKeyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const ClusterKeyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "orderBy": z.string().nullish(),
});

const CassandraSchemaCreate: z.ZodType = z.object({
  "columns": z.array(ColumnCreate).nullish(),
  "partitionKeys": z.array(CassandraPartitionKeyCreate).nullish(),
  "clusterKeys": z.array(ClusterKeyCreate).nullish(),
});

const CassandraTableResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "defaultTtl": z.number().int().nullish(),
  "schema": CassandraSchemaCreate.nullish(),
  "analyticalStorageTtl": z.number().int().nullish(),
});

const AutoscaleSettingsCreate: z.ZodType = z.object({
  "maxThroughput": z.number().int().nullish(),
});

const CreateUpdateOptionsCreate: z.ZodType = z.object({
  "throughput": z.number().int().nullish(),
  "autoscaleSettings": AutoscaleSettingsCreate.nullish(),
});

const CassandraTableCreateUpdatePropertiesCreate: z.ZodType = z.object({
  "resource": CassandraTableResourceCreate.nullish(),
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

const Column = z.looseObject({
  "name": z.string().describe("Name of the Cosmos DB Cassandra table column")
    .nullish(),
  "type": z.string().describe("Type of the Cosmos DB Cassandra table column")
    .nullish(),
});

const CassandraPartitionKey = z.looseObject({
  "name": z.string().describe(
    "Name of the Cosmos DB Cassandra table partition key",
  ).nullish(),
});

const ClusterKey = z.looseObject({
  "name": z.string().describe(
    "Name of the Cosmos DB Cassandra table cluster key",
  ).nullish(),
  "orderBy": z.string().describe(
    'Order of the Cosmos DB Cassandra table cluster key, only support "Asc" and "Desc"',
  ).nullish(),
});

const CassandraSchema = z.looseObject({
  "columns": z.array(Column).describe("List of Cassandra table columns.")
    .nullish(),
  "partitionKeys": z.array(CassandraPartitionKey).describe(
    "List of partition key.",
  ).nullish(),
  "clusterKeys": z.array(ClusterKey).describe("List of cluster key.").nullish(),
});

const CassandraTableGetPropertiesResource = z.looseObject({
  "id": z.string().describe("Name of the Cosmos DB Cassandra table").nullish(),
  "defaultTtl": z.number().int().describe(
    "Time to live of the Cosmos DB Cassandra table",
  ).nullish(),
  "schema": CassandraSchema.describe("Schema of the Cosmos DB Cassandra table")
    .nullish(),
  "analyticalStorageTtl": z.number().int().describe("Analytical TTL.")
    .nullish(),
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

const CassandraTableGetPropertiesOptions = z.looseObject({
  "throughput": z.number().int().describe(
    "Value of the Cosmos DB resource throughput or autoscaleSettings. Use the ThroughputSetting resource when retrieving offer details.",
  ).nullish(),
  "autoscaleSettings": AutoscaleSettings.describe(
    "Specifies the Autoscale settings.",
  ).nullish(),
});

const CassandraTableGetProperties = z.looseObject({
  "resource": CassandraTableGetPropertiesResource.nullish(),
  "options": CassandraTableGetPropertiesOptions.nullish(),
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

const CassandraTableGetResults = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Cosmos DB table name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CassandraTableGetProperties.describe(
    "The properties of an Azure Cosmos DB Cassandra table",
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
  "properties": CassandraTableCreateUpdatePropertiesCreate.nullish(),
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
  "keyspaceName": z.string().describe("Path parameter keyspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the database-account-cassandra-keyspace-table (path parameter tableName).",
  ).optional(),
  "location": z.string().describe(
    "The location of the resource group to which the resource belongs.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    'Tags are a list of key-value pairs that describe the resource. These tags can be used in viewing and grouping this resource (across resource groups). A maximum of 15 tags can be provided for a resource. Each tag must have a key no greater than 128 characters and value no greater than 256 characters. For example, the default experience for a template type is set with "defaultExperience": "Cassandra". Current "defaultExperience" values also include "Table", "Graph", "DocumentDB", and "MongoDB".',
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe("Identity for the resource.")
    .nullish(),
  "properties": CassandraTableCreateUpdatePropertiesInput.describe(
    "Properties to create and update Azure Cosmos DB Cassandra table.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DocumentDB/databaseAccounts/cassandraKeyspaces/tables. Registered at `@swamp/azure/documentdb/database-account-cassandra-keyspace-table`. */
export const model = {
  type: "@swamp/azure/documentdb/database-account-cassandra-keyspace-table",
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
        "Microsoft.DocumentDB/databaseAccounts/cassandraKeyspaces/tables as last read from Azure",
      schema: CassandraTableGetResults,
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
        "A database-account-cassandra-keyspace-table found by list, named from its ARM ID",
      schema: CassandraTableGetResults,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the database-account-cassandra-keyspace-table, or converge it to the definition (PUT is idempotent).",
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
        "Gets the Cassandra table under an existing Azure Cosmos DB database account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the database-account-cassandra-keyspace-table is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an existing Azure Cosmos DB Cassandra table.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List database-account-cassandra-keyspace-table resources; each is stored as an item named from its ARM ID. Operations: listCassandraTables.",
      arguments: z.object({
        listOperation: z.enum(["listCassandraTables"]).default(
          "listCassandraTables",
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
