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

// Auto-generated extension model for @swamp/azure/documentdb/database-account-copy-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DocumentDB/databaseAccounts/copyJobs.
 *
 * A Cosmos DB Copy Job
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/copyJobs/{jobName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/copyJobs/{jobName}",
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
    ],
  },
  "list:listByDatabaseAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/copyJobs",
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
    ],
  },
  "pause": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/copyJobs/{jobName}/pause",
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
    ],
  },
  "resume": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/copyJobs/{jobName}/resume",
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
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/copyJobs/{jobName}/cancel",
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
    ],
  },
  "complete": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/copyJobs/{jobName}/complete",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DocumentDB",
    "resourceType": "databaseAccounts/copyJobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/copyJobs/{jobName}",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2026-03-15",
        null,
      ],
      [
        "properties",
        "2026-03-15",
        null,
      ],
      [
        "properties.jobProperties",
        "2026-03-15",
        null,
      ],
      [
        "properties.jobProperties.jobType",
        "2026-03-15",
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

const BaseCopyJobPropertiesInput: z.ZodType = z.looseObject({
  "jobType": z.string().describe(
    "Copy Job Type Known values: CassandraRUToCassandraRU, CassandraRUToAzureBlobStorage, AzureBlobStorageToCassandraRU, MongoRUToMongoRU, MongoRUToMongoVCore, NoSqlRUToNoSqlRU.",
  ),
});

const CopyJobPropertiesInput: z.ZodType = z.object({
  "jobProperties": BaseCopyJobPropertiesInput.describe("Job Properties"),
  "workerCount": z.number().int().describe("Worker count").nullish(),
  "mode": z.string().describe(
    "Mode of job execution Known values: Offline, Online.",
  ).nullish(),
});

const CosmosDBSourceSinkDetailsCreate: z.ZodType = z.object({
  "remoteAccountName": z.string().nullish(),
});

const CosmosDBCassandraTableCreate: z.ZodType = z.object({
  "keyspaceName": z.string().nullish(),
  "tableName": z.string().nullish(),
});

const CassandraRUToCassandraRUCopyJobTaskCreate: z.ZodType = z.object({
  "source": CosmosDBCassandraTableCreate.nullish(),
  "destination": CosmosDBCassandraTableCreate.nullish(),
});

const CassandraRUToCassandraRUCopyJobPropertiesCreate: z.ZodType = z.object({
  "jobType": z.literal("CassandraRUToCassandraRU"),
  "sourceDetails": CosmosDBSourceSinkDetailsCreate.nullish(),
  "destinationDetails": CosmosDBSourceSinkDetailsCreate.nullish(),
  "tasks": z.array(CassandraRUToCassandraRUCopyJobTaskCreate).nullish(),
});

const AzureBlobSourceSinkDetailsCreate: z.ZodType = z.object({
  "endpointUrl": z.string().nullish(),
});

const AzureBlobContainerCreate: z.ZodType = z.object({
  "containerName": z.string().nullish(),
});

const BlobToCassandraRUCopyJobTaskCreate: z.ZodType = z.object({
  "source": AzureBlobContainerCreate.nullish(),
  "destination": CosmosDBCassandraTableCreate.nullish(),
});

const BlobToCassandraRUCopyJobPropertiesCreate: z.ZodType = z.object({
  "jobType": z.literal("AzureBlobStorageToCassandraRU"),
  "sourceDetails": AzureBlobSourceSinkDetailsCreate.nullish(),
  "destinationDetails": CosmosDBSourceSinkDetailsCreate.nullish(),
  "tasks": z.array(BlobToCassandraRUCopyJobTaskCreate).nullish(),
});

const CassandraRUToBlobCopyJobTaskCreate: z.ZodType = z.object({
  "source": CosmosDBCassandraTableCreate.nullish(),
  "destination": AzureBlobContainerCreate.nullish(),
});

const CassandraRUToBlobCopyJobPropertiesCreate: z.ZodType = z.object({
  "jobType": z.literal("CassandraRUToAzureBlobStorage"),
  "sourceDetails": CosmosDBSourceSinkDetailsCreate.nullish(),
  "destinationDetails": AzureBlobSourceSinkDetailsCreate.nullish(),
  "tasks": z.array(CassandraRUToBlobCopyJobTaskCreate).nullish(),
});

const CosmosDBMongoCollectionCreate: z.ZodType = z.object({
  "databaseName": z.string().nullish(),
  "collectionName": z.string().nullish(),
});

const MongoRUToMongoRUCopyJobTaskCreate: z.ZodType = z.object({
  "source": CosmosDBMongoCollectionCreate.nullish(),
  "destination": CosmosDBMongoCollectionCreate.nullish(),
});

const MongoRUToMongoRUCopyJobPropertiesCreate: z.ZodType = z.object({
  "jobType": z.literal("MongoRUToMongoRU"),
  "sourceDetails": CosmosDBSourceSinkDetailsCreate.nullish(),
  "destinationDetails": CosmosDBSourceSinkDetailsCreate.nullish(),
  "tasks": z.array(MongoRUToMongoRUCopyJobTaskCreate).nullish(),
});

const MongoVCoreSourceSinkDetailsCreate: z.ZodType = z.object({
  "hostName": z.string().nullish(),
  "connectionStringKeyVaultUri": z.string().nullish(),
});

const CosmosDBMongoVCoreCollectionCreate: z.ZodType = z.object({
  "databaseName": z.string().nullish(),
  "collectionName": z.string().nullish(),
});

const MongoRUToMongoVCoreCopyJobTaskCreate: z.ZodType = z.object({
  "source": CosmosDBMongoCollectionCreate.nullish(),
  "destination": CosmosDBMongoVCoreCollectionCreate.nullish(),
});

const MongoRUToMongoVCoreCopyJobPropertiesCreate: z.ZodType = z.object({
  "jobType": z.literal("MongoRUToMongoVCore"),
  "sourceDetails": CosmosDBSourceSinkDetailsCreate.nullish(),
  "destinationDetails": MongoVCoreSourceSinkDetailsCreate.nullish(),
  "tasks": z.array(MongoRUToMongoVCoreCopyJobTaskCreate).nullish(),
});

const CosmosDBNoSqlContainerCreate: z.ZodType = z.object({
  "databaseName": z.string().nullish(),
  "containerName": z.string().nullish(),
});

const NoSqlRUToNoSqlRUCopyJobTaskCreate: z.ZodType = z.object({
  "source": CosmosDBNoSqlContainerCreate.nullish(),
  "destination": CosmosDBNoSqlContainerCreate.nullish(),
});

const NoSqlRUToNoSqlRUCopyJobPropertiesCreate: z.ZodType = z.object({
  "jobType": z.literal("NoSqlRUToNoSqlRU"),
  "sourceDetails": CosmosDBSourceSinkDetailsCreate.nullish(),
  "destinationDetails": CosmosDBSourceSinkDetailsCreate.nullish(),
  "tasks": z.array(NoSqlRUToNoSqlRUCopyJobTaskCreate).nullish(),
});

const BaseCopyJobPropertiesCreate: z.ZodType = z.union([
  CassandraRUToCassandraRUCopyJobPropertiesCreate,
  BlobToCassandraRUCopyJobPropertiesCreate,
  CassandraRUToBlobCopyJobPropertiesCreate,
  MongoRUToMongoRUCopyJobPropertiesCreate,
  MongoRUToMongoVCoreCopyJobPropertiesCreate,
  NoSqlRUToNoSqlRUCopyJobPropertiesCreate,
  z.object({
    "jobType": z.string().nullish(),
  }),
]);

const CopyJobPropertiesCreate: z.ZodType = z.object({
  "jobProperties": BaseCopyJobPropertiesCreate.nullish(),
  "workerCount": z.number().int().nullish(),
  "mode": z.string().nullish(),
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

const BaseCopyJobProperties: z.ZodType = z.looseObject({
  "jobType": z.string().describe("Copy Job Type").nullish(),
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

const ErrorResponse: z.ZodType = z.looseObject({
  "error": ErrorDetail.describe("The error object.").nullish(),
});

const CopyJobProperties: z.ZodType = z.looseObject({
  "jobProperties": BaseCopyJobProperties.describe("Job Properties").nullish(),
  "status": z.string().describe("Job Status").nullish(),
  "processedCount": z.number().int().describe("Processed Count").nullish(),
  "totalCount": z.number().int().describe("Total Count").nullish(),
  "lastUpdatedUtcTime": z.string().describe(
    "Last Updated Time (ISO-8601 format)",
  ).nullish(),
  "workerCount": z.number().int().describe("Worker count").nullish(),
  "error": ErrorResponse.describe("Error response for Faulted job").nullish(),
  "duration": z.string().describe("Total Duration of Job").nullish(),
  "mode": z.string().describe("Mode of job execution").nullish(),
});

const CopyJobGetResults: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Copy Job").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CopyJobProperties.describe("The properties of a Copy Job")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CopyJobPropertiesCreate.nullish(),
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
    "Name of the database-account-copy-job (path parameter jobName).",
  ).optional(),
  "properties": CopyJobPropertiesInput.describe("The properties of a Copy Job")
    .nullish(),
});

/** Swamp extension model for Microsoft.DocumentDB/databaseAccounts/copyJobs. Registered at `@swamp/azure/documentdb/database-account-copy-job`. */
export const model = {
  type: "@swamp/azure/documentdb/database-account-copy-job",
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
        "Microsoft.DocumentDB/databaseAccounts/copyJobs as last read from Azure",
      schema: CopyJobGetResults,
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
        "A database-account-copy-job found by list, named from its ARM ID",
      schema: CopyJobGetResults,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the database-account-copy-job, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Copy Job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the database-account-copy-job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List database-account-copy-job resources; each is stored as an item named from its ARM ID. Operations: listByDatabaseAccount.",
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
      description: "Pause a Copy Job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["pause"], "pause", args, true),
    },
    "resume": {
      description: "Resumes a Copy Job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resume"], "resume", args, true),
    },
    "cancel": {
      description: "Cancels a Copy Job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "complete": {
      description: "Completes an Online Copy Job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["complete"], "complete", args, true),
    },
  },
};
