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

// Auto-generated extension model for @swamp/azure/documentdb/database-account-data-transfer-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DocumentDB/databaseAccounts/dataTransferJobs.
 *
 * A Cosmos DB Data Transfer Job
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/dataTransferJobs/{jobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-05-15-preview",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-09-15-preview",
      "2023-03-15-preview",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-08-15-preview",
      "2022-05-15-preview",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/dataTransferJobs/{jobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-05-15-preview",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-09-15-preview",
      "2023-03-15-preview",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-08-15-preview",
      "2022-05-15-preview",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
    ],
  },
  "list:listByDatabaseAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/dataTransferJobs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-05-15-preview",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-09-15-preview",
      "2023-03-15-preview",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-08-15-preview",
      "2022-05-15-preview",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
    ],
  },
  "pause": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/dataTransferJobs/{jobName}/pause",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-05-15-preview",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-09-15-preview",
      "2023-03-15-preview",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-08-15-preview",
      "2022-05-15-preview",
      "2022-02-15-preview",
    ],
  },
  "resume": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/dataTransferJobs/{jobName}/resume",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-05-15-preview",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-09-15-preview",
      "2023-03-15-preview",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-08-15-preview",
      "2022-05-15-preview",
      "2022-02-15-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/dataTransferJobs/{jobName}/cancel",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-05-15-preview",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-09-15-preview",
      "2023-03-15-preview",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-08-15-preview",
      "2022-05-15-preview",
      "2022-02-15-preview",
    ],
  },
  "complete": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/dataTransferJobs/{jobName}/complete",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-05-15-preview",
      "2024-02-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DocumentDB",
    "resourceType": "databaseAccounts/dataTransferJobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/dataTransferJobs/{jobName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "jobName": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-05-15-preview",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-09-15-preview",
      "2023-03-15-preview",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-08-15-preview",
      "2022-05-15-preview",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2026-03-15",
        null,
      ],
      [
        "properties.source",
        "2026-03-15",
        null,
      ],
      [
        "properties.source.component",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.destination",
        "2026-03-15",
        null,
      ],
      [
        "properties.destination.component",
        "2026-04-01-preview",
        null,
      ],
      [
        "properties.workerCount",
        "2026-03-15",
        null,
      ],
      [
        "properties.mode",
        "2026-03-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DataTransferDataSourceSinkInput = z.looseObject({
  "component": z.string().describe(
    "Known values: CosmosDBCassandra, CosmosDBMongo, CosmosDBMongoVCore, CosmosDBSql, AzureBlobStorage, BaseCosmosDataTransferDataSourceSink.",
  ),
});

const DataTransferJobPropertiesInput = z.object({
  "source": DataTransferDataSourceSinkInput.describe(
    "Source DataStore details",
  ),
  "destination": DataTransferDataSourceSinkInput.describe(
    "Destination DataStore details",
  ),
  "workerCount": z.number().int().describe("Worker count").nullish(),
  "mode": z.string().describe(
    "Mode of job execution Known values: Offline, Online.",
  ).nullish(),
});

const BaseCosmosDataTransferDataSourceSinkCreate: z.ZodType = z.object({
  "component": z.literal("BaseCosmosDataTransferDataSourceSink"),
  "remoteAccountName": z.string().nullish(),
});

const CosmosCassandraDataTransferDataSourceSinkCreate: z.ZodType = z.object({
  "component": z.literal("CosmosDBCassandra"),
  "remoteAccountName": z.string().nullish(),
  "keyspaceName": z.string().nullish(),
  "tableName": z.string().nullish(),
});

const CosmosMongoDataTransferDataSourceSinkCreate: z.ZodType = z.object({
  "component": z.literal("CosmosDBMongo"),
  "remoteAccountName": z.string().nullish(),
  "databaseName": z.string().nullish(),
  "collectionName": z.string().nullish(),
});

const CosmosMongoVCoreDataTransferDataSourceSinkCreate: z.ZodType = z.object({
  "component": z.literal("CosmosDBMongoVCore"),
  "databaseName": z.string().nullish(),
  "collectionName": z.string().nullish(),
  "hostName": z.string().nullish(),
  "connectionStringKeyVaultUri": z.string().nullish(),
});

const CosmosSqlDataTransferDataSourceSinkCreate: z.ZodType = z.object({
  "component": z.literal("CosmosDBSql"),
  "remoteAccountName": z.string().nullish(),
  "databaseName": z.string().nullish(),
  "containerName": z.string().nullish(),
});

const AzureBlobDataTransferDataSourceSinkCreate: z.ZodType = z.object({
  "component": z.literal("AzureBlobStorage"),
  "containerName": z.string().nullish(),
  "endpointUrl": z.string().nullish(),
});

const DataTransferDataSourceSinkCreate: z.ZodType = z.union([
  BaseCosmosDataTransferDataSourceSinkCreate,
  CosmosCassandraDataTransferDataSourceSinkCreate,
  CosmosMongoDataTransferDataSourceSinkCreate,
  CosmosMongoVCoreDataTransferDataSourceSinkCreate,
  CosmosSqlDataTransferDataSourceSinkCreate,
  AzureBlobDataTransferDataSourceSinkCreate,
  z.object({
    "component": z.string().nullish(),
  }),
]);

const DataTransferJobPropertiesCreate: z.ZodType = z.object({
  "source": DataTransferDataSourceSinkCreate.nullish(),
  "destination": DataTransferDataSourceSinkCreate.nullish(),
  "workerCount": z.number().int().nullish(),
  "mode": z.string().nullish(),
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

const DataTransferDataSourceSink = z.looseObject({
  "component": z.string().nullish(),
});

const ErrorResponse = z.looseObject({
  "code": z.string().describe("Error code.").nullish(),
  "message": z.string().describe(
    "Error message indicating why the operation failed.",
  ).nullish(),
});

const DataTransferJobProperties = z.looseObject({
  "jobName": z.string().describe("Job Name").nullish(),
  "source": DataTransferDataSourceSink.describe("Source DataStore details")
    .nullish(),
  "destination": DataTransferDataSourceSink.describe(
    "Destination DataStore details",
  ).nullish(),
  "status": z.string().describe("Job Status").nullish(),
  "processedCount": z.number().int().describe("Processed Count.").nullish(),
  "totalCount": z.number().int().describe("Total Count.").nullish(),
  "lastUpdatedUtcTime": z.string().describe(
    "Last Updated Time (ISO-8601 format).",
  ).nullish(),
  "workerCount": z.number().int().describe("Worker count").nullish(),
  "error": ErrorResponse.describe("Error response for Faulted job").nullish(),
  "duration": z.string().describe("Total Duration of Job").nullish(),
  "mode": z.string().describe("Mode of job execution").nullish(),
});

const DataTransferJobGetResults = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Data Transfer Job").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DataTransferJobProperties.describe(
    "The properties of a DataTransfer Job",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DataTransferJobPropertiesCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the database-account-data-transfer-job (path parameter jobName).",
  ).optional(),
  "properties": DataTransferJobPropertiesInput.describe(
    "Data Transfer Create Job Properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DocumentDB/databaseAccounts/dataTransferJobs. Registered at `@swamp/azure/documentdb/database-account-data-transfer-job`. */
export const model = {
  type: "@swamp/azure/documentdb/database-account-data-transfer-job",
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
        "Microsoft.DocumentDB/databaseAccounts/dataTransferJobs as last read from Azure",
      schema: DataTransferJobGetResults,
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
        "A database-account-data-transfer-job found by list, named from its ARM ID",
      schema: DataTransferJobGetResults,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the database-account-data-transfer-job, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Data Transfer Job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the database-account-data-transfer-job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List database-account-data-transfer-job resources; each is stored as an item named from its ARM ID. Operations: listByDatabaseAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByDatabaseAccount"]).default(
          "listByDatabaseAccount",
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
    "pause": {
      description: "Pause a Data Transfer Job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["pause"], "pause", args, true),
    },
    "resume": {
      description: "Resumes a Data Transfer Job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resume"], "resume", args, true),
    },
    "cancel": {
      description: "Cancels a Data Transfer Job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "complete": {
      description: "Completes a Data Transfer Online Job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["complete"], "complete", args, true),
    },
  },
};
