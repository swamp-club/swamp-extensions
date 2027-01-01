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

// Auto-generated extension model for @swamp/azure/datamigration/database-migration-by-server
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataMigration/databaseMigrations.
 *
 * Database Migration Resource for SQL Database.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{sqlDbInstanceName}/providers/Microsoft.DataMigration/databaseMigrations/{targetDbName}",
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
      "2022-03-30-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{sqlDbInstanceName}/providers/Microsoft.DataMigration/databaseMigrations/{targetDbName}",
    "lro": false,
    "query": [
      {
        "arg": "migrationOperationId",
        "wire": "migrationOperationId",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{sqlDbInstanceName}/providers/Microsoft.DataMigration/databaseMigrations/{targetDbName}",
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
      "2022-03-30-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{sqlDbInstanceName}/providers/Microsoft.DataMigration/databaseMigrations/{targetDbName}/cancel",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "migrationOperationId",
        "wire": "migrationOperationId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
    ],
  },
  "retry": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{sqlDbInstanceName}/providers/Microsoft.DataMigration/databaseMigrations/{targetDbName}/retry",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "migrationOperationId",
        "wire": "migrationOperationId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataMigration",
    "resourceType": "databaseMigrations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{sqlDbInstanceName}/providers/Microsoft.DataMigration/databaseMigrations/{targetDbName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "sqlDbInstanceName": "sqlDbInstanceName",
      "targetDbName": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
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
        "properties.sourceSqlConnection",
        "2025-06-30",
        null,
      ],
      [
        "properties.sourceSqlConnection.dataSource",
        "2025-06-30",
        null,
      ],
      [
        "properties.sourceSqlConnection.authentication",
        "2025-06-30",
        null,
      ],
      [
        "properties.sourceSqlConnection.userName",
        "2025-06-30",
        null,
      ],
      [
        "properties.sourceSqlConnection.password",
        "2025-06-30",
        null,
      ],
      [
        "properties.sourceSqlConnection.encryptConnection",
        "2025-06-30",
        null,
      ],
      [
        "properties.sourceSqlConnection.trustServerCertificate",
        "2025-06-30",
        null,
      ],
      [
        "properties.sourceDatabaseName",
        "2025-06-30",
        null,
      ],
      [
        "properties.targetDatabaseCollation",
        "2025-06-30",
        null,
      ],
      [
        "properties.sqlServerInstanceId",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties.targetSqlConnection",
        "2025-06-30",
        null,
      ],
      [
        "properties.targetSqlConnection.dataSource",
        "2025-06-30",
        null,
      ],
      [
        "properties.targetSqlConnection.authentication",
        "2025-06-30",
        null,
      ],
      [
        "properties.targetSqlConnection.userName",
        "2025-06-30",
        null,
      ],
      [
        "properties.targetSqlConnection.password",
        "2025-06-30",
        null,
      ],
      [
        "properties.targetSqlConnection.encryptConnection",
        "2025-06-30",
        null,
      ],
      [
        "properties.targetSqlConnection.trustServerCertificate",
        "2025-06-30",
        null,
      ],
      [
        "properties.tableList",
        "2025-06-30",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SqlConnectionInformationInput = z.object({
  "dataSource": z.string().describe("Data source.").nullish(),
  "authentication": z.string().describe("Authentication type.").nullish(),
  "userName": z.string().describe("User name to connect to source SQL.")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password to connect to source SQL.",
  ).nullish(),
  "encryptConnection": z.boolean().describe(
    "Whether to encrypt connection or not.",
  ).nullish(),
  "trustServerCertificate": z.boolean().describe(
    "Whether to trust server certificate or not.",
  ).nullish(),
});

const DatabaseMigrationPropertiesSqlDbInput = z.object({
  "kind": z.literal("SqlDb"),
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
  "sourceSqlConnection": SqlConnectionInformationInput.describe(
    "Source SQL Server connection details.",
  ).nullish(),
  "sourceDatabaseName": z.string().describe("Name of the source database.")
    .nullish(),
  "targetDatabaseCollation": z.string().describe(
    "Database collation to be used for the target database.",
  ).nullish(),
  "sqlServerInstanceId": z.string().describe(
    "Optional property - Resource Id for the source Sql server instance. Validations are performed on this property to ensure that it follows the correct format. Set at create; cannot change.",
  ).nullish(),
  "targetSqlConnection": SqlConnectionInformationInput.describe(
    "Target SQL DB connection details.",
  ).nullish(),
  "tableList": z.array(z.string()).describe("List of tables to copy.")
    .nullish(),
});

const SqlConnectionInformationCreate: z.ZodType = z.object({
  "dataSource": z.string().nullish(),
  "authentication": z.string().nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "encryptConnection": z.boolean().nullish(),
  "trustServerCertificate": z.boolean().nullish(),
});

const DatabaseMigrationPropertiesSqlDbCreate: z.ZodType = z.object({
  "kind": z.literal("SqlDb").nullish(),
  "scope": z.string().nullish(),
  "migrationService": z.string().nullish(),
  "migrationOperationId": z.string().nullish(),
  "provisioningError": z.string().nullish(),
  "sourceSqlConnection": SqlConnectionInformationCreate.nullish(),
  "sourceDatabaseName": z.string().nullish(),
  "targetDatabaseCollation": z.string().nullish(),
  "sqlServerInstanceId": z.string().nullish(),
  "targetSqlConnection": SqlConnectionInformationCreate.nullish(),
  "tableList": z.array(z.string()).nullish(),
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

const SqlConnectionInformation = z.looseObject({
  "dataSource": z.string().describe("Data source.").nullish(),
  "authentication": z.string().describe("Authentication type.").nullish(),
  "userName": z.string().describe("User name to connect to source SQL.")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password to connect to source SQL.",
  ).nullish(),
  "encryptConnection": z.boolean().describe(
    "Whether to encrypt connection or not.",
  ).nullish(),
  "trustServerCertificate": z.boolean().describe(
    "Whether to trust server certificate or not.",
  ).nullish(),
});

const CopyProgressDetails = z.looseObject({
  "tableName": z.string().describe("Table Name").nullish(),
  "status": z.string().describe(
    "Status of the Copy activity (InProgress, Succeeded, Failed, Canceled).",
  ).nullish(),
  "parallelCopyType": z.string().describe(
    "Type of parallel copy (Dynamic range, Physical partition, none).",
  ).nullish(),
  "usedParallelCopies": z.number().int().describe(
    "The degree of parallelization.",
  ).nullish(),
  "dataRead": z.number().int().describe("Bytes read").nullish(),
  "dataWritten": z.number().int().describe("Bytes written").nullish(),
  "rowsRead": z.number().int().describe("Rows read").nullish(),
  "rowsCopied": z.number().int().describe("Rows Copied").nullish(),
  "copyStart": z.string().describe("Copy Start").nullish(),
  "copyThroughput": z.number().describe("Copy throughput in KBps").nullish(),
  "copyDuration": z.number().int().describe("Copy Duration in seconds")
    .nullish(),
});

const SqlDbMigrationStatusDetails = z.looseObject({
  "migrationState": z.string().describe("Current State of Migration.")
    .nullish(),
  "sqlDataCopyErrors": z.array(z.string()).describe(
    "Sql Data Copy errors, if any.",
  ).nullish(),
  "listOfCopyProgressDetails": z.array(CopyProgressDetails).describe(
    "Details on progress of ADF copy activities.",
  ).nullish(),
});

const SqlDbOfflineConfiguration = z.looseObject({
  "offline": z.boolean().describe("Offline migration").nullish(),
});

const DatabaseMigrationPropertiesSqlDb = z.looseObject({
  "kind": z.literal("SqlDb").nullish(),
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
  "sourceSqlConnection": SqlConnectionInformation.describe(
    "Source SQL Server connection details.",
  ).nullish(),
  "sourceDatabaseName": z.string().describe("Name of the source database.")
    .nullish(),
  "sourceServerName": z.string().describe("Name of the source sql server.")
    .nullish(),
  "targetDatabaseCollation": z.string().describe(
    "Database collation to be used for the target database.",
  ).nullish(),
  "sqlServerInstanceId": z.string().describe(
    "Optional property - Resource Id for the source Sql server instance. Validations are performed on this property to ensure that it follows the correct format.",
  ).nullish(),
  "migrationStatusDetails": SqlDbMigrationStatusDetails.describe(
    "Detailed migration status. Not included by default.",
  ).nullish(),
  "targetSqlConnection": SqlConnectionInformation.describe(
    "Target SQL DB connection details.",
  ).nullish(),
  "offlineConfiguration": SqlDbOfflineConfiguration.describe(
    "Offline configuration.",
  ).nullish(),
  "tableList": z.array(z.string()).describe("List of tables to copy.")
    .nullish(),
});

const DatabaseMigrationSqlDb = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the target database.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DatabaseMigrationPropertiesSqlDb.describe(
    "Database Migration Resource properties for SQL database.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DatabaseMigrationPropertiesSqlDbCreate.nullish(),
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
  "sqlDbInstanceName": z.string().describe("Path parameter sqlDbInstanceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the database-migration-by-server (path parameter targetDbName).",
  ).optional(),
  "properties": DatabaseMigrationPropertiesSqlDbInput.describe(
    "Database Migration Resource properties for SQL database.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataMigration/databaseMigrations. Registered at `@swamp/azure/datamigration/database-migration-by-server`. */
export const model = {
  type: "@swamp/azure/datamigration/database-migration-by-server",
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
      schema: DatabaseMigrationSqlDb,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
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
        "Create the database-migration-by-server, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieve the Database Migration resource.",
      arguments: z.object({
        "migrationOperationId": z.string().describe(
          "Optional migration operation ID. If this is provided, then details of migration operation for that ID are retrieved. If not provided (default), then details related to most recent or current operation are retrieved.",
        ).optional(),
        "$expand": z.string().describe(
          "Complete migration details be included in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the database-migration-by-server is gone.",
      arguments: z.object({
        "migrationOperationId": z.string().describe(
          "Optional migration operation ID. If this is provided, then details of migration operation for that ID are retrieved. If not provided (default), then details related to most recent or current operation are retrieved.",
        ).optional(),
        "$expand": z.string().describe(
          "Complete migration details be included in the response.",
        ).optional(),
      }),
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
    "cancel": {
      description: "Stop on going migration for the database.",
      arguments: z.object({
        "migrationOperationId": z.string().describe(
          "ID tracking migration operation.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "retry": {
      description: "Retry on going migration for the database.",
      arguments: z.object({
        "migrationOperationId": z.string().describe(
          "ID tracking migration operation.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["retry"],
          "retry",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
