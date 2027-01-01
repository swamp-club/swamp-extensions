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

// Auto-generated extension model for @swamp/azure/documentdb/database-account-api-database-collection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DocumentDB/databaseAccounts/apis/databases/collections.
 *
 * Gets the MongoDB collection under an existing Azure Cosmos DB database account.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/apis/mongodb/databases/{databaseName}/collections/{collectionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/apis/mongodb/databases/{databaseName}/collections/{collectionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/apis/mongodb/databases/{databaseName}/collections/{collectionName}",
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
  "list:listMongoDBCollections": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/apis/mongodb/databases/{databaseName}/collections",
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
    "resourceType": "databaseAccounts/apis/databases/collections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/apis/mongodb/databases/{databaseName}/collections/{collectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "databaseName": "databaseName",
      "collectionName": "name",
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

const MongoIndexKeysInput = z.object({
  "keys": z.array(z.string()).describe(
    "List of keys for each MongoDB collection in the Azure Cosmos DB service",
  ).nullish(),
});

const MongoIndexOptionsInput = z.object({
  "expireAfterSeconds": z.number().int().describe("Expire after seconds")
    .nullish(),
  "unique": z.boolean().describe("Is unique or not").nullish(),
});

const MongoIndexInput = z.object({
  "key": MongoIndexKeysInput.describe("Cosmos DB MongoDB collection index keys")
    .nullish(),
  "options": MongoIndexOptionsInput.describe(
    "Cosmos DB MongoDB collection index key options",
  ).nullish(),
});

const MongoDBCollectionResourceInput = z.object({
  "id": z.string().describe("Name of the Cosmos DB MongoDB collection"),
  "shardKey": z.record(z.string(), z.string().nullable()).describe(
    "A key-value pair of shard keys to be applied for the request.",
  ).nullish(),
  "indexes": z.array(MongoIndexInput).describe("List of index keys").nullish(),
});

const MongoDBCollectionCreateUpdatePropertiesInput = z.object({
  "resource": MongoDBCollectionResourceInput.describe(
    "The standard JSON format of a MongoDB collection",
  ),
  "options": z.record(z.string(), z.string().nullable()).describe(
    "A key-value pair of options to be applied for the request. This corresponds to the headers sent with the request.",
  ),
});

const MongoIndexKeysCreate: z.ZodType = z.object({
  "keys": z.array(z.string()).nullish(),
});

const MongoIndexOptionsCreate: z.ZodType = z.object({
  "expireAfterSeconds": z.number().int().nullish(),
  "unique": z.boolean().nullish(),
});

const MongoIndexCreate: z.ZodType = z.object({
  "key": MongoIndexKeysCreate.nullish(),
  "options": MongoIndexOptionsCreate.nullish(),
});

const MongoDBCollectionResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "shardKey": z.record(z.string(), z.string().nullable()).nullish(),
  "indexes": z.array(MongoIndexCreate).nullish(),
});

const MongoDBCollectionCreateUpdatePropertiesCreate: z.ZodType = z.object({
  "resource": MongoDBCollectionResourceCreate.nullish(),
  "options": z.record(z.string(), z.string().nullable()).nullish(),
});

const MongoIndexKeys = z.looseObject({
  "keys": z.array(z.string()).describe(
    "List of keys for each MongoDB collection in the Azure Cosmos DB service",
  ).nullish(),
});

const MongoIndexOptions = z.looseObject({
  "expireAfterSeconds": z.number().int().describe("Expire after seconds")
    .nullish(),
  "unique": z.boolean().describe("Is unique or not").nullish(),
});

const MongoIndex = z.looseObject({
  "key": MongoIndexKeys.describe("Cosmos DB MongoDB collection index keys")
    .nullish(),
  "options": MongoIndexOptions.describe(
    "Cosmos DB MongoDB collection index key options",
  ).nullish(),
});

const MongoDBCollectionProperties = z.looseObject({
  "id": z.string().describe("Name of the Cosmos DB MongoDB collection")
    .nullish(),
  "shardKey": z.record(z.string(), z.string().nullable()).describe(
    "A key-value pair of shard keys to be applied for the request.",
  ).nullish(),
  "indexes": z.array(MongoIndex).describe("List of index keys").nullish(),
});

const MongoDBCollection = z.looseObject({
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
  "properties": MongoDBCollectionProperties.describe(
    "The properties of an Azure Cosmos DB MongoDB collection",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MongoDBCollectionCreateUpdatePropertiesCreate.nullish(),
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
    "Name of the database-account-api-database-collection (path parameter collectionName).",
  ).optional(),
  "properties": MongoDBCollectionCreateUpdatePropertiesInput.describe(
    "Properties to create and update Azure Cosmos DB MongoDB collection.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DocumentDB/databaseAccounts/apis/databases/collections. Registered at `@swamp/azure/documentdb/database-account-api-database-collection`. */
export const model = {
  type: "@swamp/azure/documentdb/database-account-api-database-collection",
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
        "Microsoft.DocumentDB/databaseAccounts/apis/databases/collections as last read from Azure",
      schema: MongoDBCollection,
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
        "A database-account-api-database-collection found by list, named from its ARM ID",
      schema: MongoDBCollection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the database-account-api-database-collection, or converge it to the definition (PUT is idempotent).",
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
        "Gets the MongoDB collection under an existing Azure Cosmos DB database account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the database-account-api-database-collection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an existing Azure Cosmos DB MongoDB Collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List database-account-api-database-collection resources; each is stored as an item named from its ARM ID. Operations: listMongoDBCollections.",
      arguments: z.object({
        listOperation: z.enum(["listMongoDBCollections"]).default(
          "listMongoDBCollections",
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
