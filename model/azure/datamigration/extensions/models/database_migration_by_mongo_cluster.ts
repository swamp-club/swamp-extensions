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

// Auto-generated extension model for @swamp/azure/datamigration/database-migration-by-mongo-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataMigration/databaseMigrations.
 *
 * Database Migration Resource for Mongo to CosmosDb.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/mongoClusters/{targetResourceName}/providers/Microsoft.DataMigration/databaseMigrations/{migrationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/mongoClusters/{targetResourceName}/providers/Microsoft.DataMigration/databaseMigrations/{migrationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/mongoClusters/{targetResourceName}/providers/Microsoft.DataMigration/databaseMigrations/{migrationName}",
    "lro": true,
    "query": [
      {
        "arg": "force",
        "wire": "force",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
    ],
  },
  "list:getForScope": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/mongoClusters/{targetResourceName}/providers/Microsoft.DataMigration/databaseMigrations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataMigration",
    "resourceType": "databaseMigrations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/mongoClusters/{targetResourceName}/providers/Microsoft.DataMigration/databaseMigrations/{migrationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "targetResourceName": "targetResourceName",
      "migrationName": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties",
        "2025-06-30",
        null,
      ],
      [
        "properties.kind",
        "2025-06-30",
        null,
      ],
      [
        "properties.scope",
        "2025-06-30",
        null,
      ],
      [
        "properties.migrationService",
        "2025-06-30",
        null,
      ],
      [
        "properties.migrationOperationId",
        "2025-06-30",
        null,
      ],
      [
        "properties.provisioningError",
        "2025-06-30",
        null,
      ],
      [
        "properties.sourceMongoConnection",
        "2025-06-30",
        null,
      ],
      [
        "properties.sourceMongoConnection.host",
        "2025-06-30",
        null,
      ],
      [
        "properties.sourceMongoConnection.port",
        "2025-06-30",
        null,
      ],
      [
        "properties.sourceMongoConnection.userName",
        "2025-06-30",
        null,
      ],
      [
        "properties.sourceMongoConnection.password",
        "2025-06-30",
        null,
      ],
      [
        "properties.sourceMongoConnection.useSsl",
        "2025-06-30",
        null,
      ],
      [
        "properties.sourceMongoConnection.connectionString",
        "2025-06-30",
        null,
      ],
      [
        "properties.targetMongoConnection",
        "2025-06-30",
        null,
      ],
      [
        "properties.targetMongoConnection.host",
        "2025-06-30",
        null,
      ],
      [
        "properties.targetMongoConnection.port",
        "2025-06-30",
        null,
      ],
      [
        "properties.targetMongoConnection.userName",
        "2025-06-30",
        null,
      ],
      [
        "properties.targetMongoConnection.password",
        "2025-06-30",
        null,
      ],
      [
        "properties.targetMongoConnection.useSsl",
        "2025-06-30",
        null,
      ],
      [
        "properties.targetMongoConnection.connectionString",
        "2025-06-30",
        null,
      ],
      [
        "properties.collectionList",
        "2025-06-30",
        null,
      ],
      [
        "properties.collectionList[].sourceDatabase",
        "2025-06-30",
        null,
      ],
      [
        "properties.collectionList[].sourceCollection",
        "2025-06-30",
        null,
      ],
      [
        "properties.collectionList[].targetDatabase",
        "2025-06-30",
        null,
      ],
      [
        "properties.collectionList[].targetCollection",
        "2025-06-30",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MongoConnectionInformationInput = z.object({
  "host": z.string().describe("Host of mongo connection.").nullish(),
  "port": z.number().int().describe("Port of mongo connection.").nullish(),
  "userName": z.string().describe("User name to connect to Mongo.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password to connect to Mongo.",
  ).nullish(),
  "useSsl": z.boolean().describe(
    "Whether to UseSsl or UseTls to connect to Mongo. Default is true.",
  ).nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "ConnectionString to connect to Mongo.",
  ).nullish(),
});

const MongoMigrationCollectionInput = z.object({
  "sourceDatabase": z.string().describe("Source database name.").nullish(),
  "sourceCollection": z.string().describe("Source collection name.").nullish(),
  "targetDatabase": z.string().describe("Target database name.").nullish(),
  "targetCollection": z.string().describe("Target collection name.").nullish(),
});

const DatabaseMigrationPropertiesCosmosDbMongoInput = z.object({
  "kind": z.literal("MongoToCosmosDbMongo"),
  "scope": z.string().describe(
    "Resource Id of the target resource. Set at create; cannot change.",
  ).nullish(),
  "migrationService": z.string().describe(
    "Resource Id of the Migration Service.",
  ).nullish(),
  "migrationOperationId": z.string().describe(
    "ID for current migration operation.",
  ).nullish(),
  "provisioningError": z.string().describe(
    "Error message for migration provisioning failure, if any.",
  ).nullish(),
  "sourceMongoConnection": MongoConnectionInformationInput.describe(
    "Source Mongo connection details.",
  ).nullish(),
  "targetMongoConnection": MongoConnectionInformationInput.describe(
    "Target Cosmos DB Mongo connection details.",
  ).nullish(),
  "collectionList": z.array(MongoMigrationCollectionInput).describe(
    "List of Mongo Collections to be migrated.",
  ).nullish(),
});

const MongoConnectionInformationCreate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "port": z.number().int().nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "useSsl": z.boolean().nullish(),
  "connectionString": z.string().nullish(),
});

const MongoMigrationCollectionCreate: z.ZodType = z.object({
  "sourceDatabase": z.string().nullish(),
  "sourceCollection": z.string().nullish(),
  "targetDatabase": z.string().nullish(),
  "targetCollection": z.string().nullish(),
});

const DatabaseMigrationPropertiesCosmosDbMongoCreate: z.ZodType = z.object({
  "kind": z.literal("MongoToCosmosDbMongo").nullish(),
  "scope": z.string().nullish(),
  "migrationService": z.string().nullish(),
  "migrationOperationId": z.string().nullish(),
  "provisioningError": z.string().nullish(),
  "sourceMongoConnection": MongoConnectionInformationCreate.nullish(),
  "targetMongoConnection": MongoConnectionInformationCreate.nullish(),
  "collectionList": z.array(MongoMigrationCollectionCreate).nullish(),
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

const ErrorInfo = z.looseObject({
  "code": z.string().describe("Error code.").nullish(),
  "message": z.string().describe("Error message.").nullish(),
});

const MongoConnectionInformation = z.looseObject({
  "host": z.string().describe("Host of mongo connection.").nullish(),
  "port": z.number().int().describe("Port of mongo connection.").nullish(),
  "userName": z.string().describe("User name to connect to Mongo.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password to connect to Mongo.",
  ).nullish(),
  "useSsl": z.boolean().describe(
    "Whether to UseSsl or UseTls to connect to Mongo. Default is true.",
  ).nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "ConnectionString to connect to Mongo.",
  ).nullish(),
});

const MongoMigrationProgressDetails = z.looseObject({
  "migrationStatus": z.string().describe("Migration Status").nullish(),
  "migrationError": z.string().describe("Migration Error").nullish(),
  "sourceDocumentCount": z.number().int().describe("Source Document Count")
    .nullish(),
  "processedDocumentCount": z.number().int().describe(
    "Processed Document Count",
  ).nullish(),
  "durationInSeconds": z.number().int().describe("Migration duration")
    .nullish(),
});

const MongoMigrationCollection = z.looseObject({
  "sourceDatabase": z.string().describe("Source database name.").nullish(),
  "sourceCollection": z.string().describe("Source collection name.").nullish(),
  "targetDatabase": z.string().describe("Target database name.").nullish(),
  "targetCollection": z.string().describe("Target collection name.").nullish(),
  "migrationProgressDetails": MongoMigrationProgressDetails.describe(
    "Detailed migration status. Not included by default.",
  ).nullish(),
});

const DatabaseMigrationPropertiesCosmosDbMongo = z.looseObject({
  "kind": z.literal("MongoToCosmosDbMongo").nullish(),
  "scope": z.string().describe("Resource Id of the target resource.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning State of migration. ProvisioningState as Succeeded implies that validations have been performed and migration has started.",
  ).nullish(),
  "migrationStatus": z.string().describe("Migration status.").nullish(),
  "startedOn": z.string().describe("Database migration start time.").nullish(),
  "endedOn": z.string().describe("Database migration end time.").nullish(),
  "migrationService": z.string().describe(
    "Resource Id of the Migration Service.",
  ).nullish(),
  "migrationOperationId": z.string().describe(
    "ID for current migration operation.",
  ).nullish(),
  "migrationFailureError": ErrorInfo.describe(
    "Error details in case of migration failure.",
  ).nullish(),
  "provisioningError": z.string().describe(
    "Error message for migration provisioning failure, if any.",
  ).nullish(),
  "sourceMongoConnection": MongoConnectionInformation.describe(
    "Source Mongo connection details.",
  ).nullish(),
  "targetMongoConnection": MongoConnectionInformation.describe(
    "Target Cosmos DB Mongo connection details.",
  ).nullish(),
  "collectionList": z.array(MongoMigrationCollection).describe(
    "List of Mongo Collections to be migrated.",
  ).nullish(),
});

const DatabaseMigrationCosmosDbMongo = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the migration.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DatabaseMigrationPropertiesCosmosDbMongo.describe(
    "Database Migration Resource properties for CosmosDb for Mongo.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DatabaseMigrationPropertiesCosmosDbMongoCreate.nullish(),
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
  "targetResourceName": z.string().describe(
    "Path parameter targetResourceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the database-migration-by-mongo-cluster (path parameter migrationName).",
  ).optional(),
  "properties": DatabaseMigrationPropertiesCosmosDbMongoInput.describe(
    "Database Migration Resource properties for CosmosDb for Mongo.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataMigration/databaseMigrations. Registered at `@swamp/azure/datamigration/database-migration-by-mongo-cluster`. */
export const model = {
  type: "@swamp/azure/datamigration/database-migration-by-mongo-cluster",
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
        "Microsoft.DataMigration/databaseMigrations as last read from Azure",
      schema: DatabaseMigrationCosmosDbMongo,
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
        "A database-migration-by-mongo-cluster found by list, named from its ARM ID",
      schema: DatabaseMigrationCosmosDbMongo,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the database-migration-by-mongo-cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Get Database Migration resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the database-migration-by-mongo-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete Database Migration resource.",
      arguments: z.object({
        "force": z.boolean().describe(
          "Optional force delete boolean. If this is provided as true, migration will be deleted even if active.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List database-migration-by-mongo-cluster resources; each is stored as an item named from its ARM ID. Operations: getForScope.",
      arguments: z.object({
        listOperation: z.enum(["getForScope"]).default("getForScope")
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
