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

// Auto-generated extension model for @swamp/azure/datamigration/service-project-task
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataMigration/services/projects/tasks.
 *
 * A task resource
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}/tasks/{taskName}",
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
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}/tasks/{taskName}",
    "lro": false,
    "query": [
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
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}/tasks/{taskName}",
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
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}/tasks/{taskName}",
    "lro": false,
    "query": [
      {
        "arg": "deleteRunningTasks",
        "wire": "deleteRunningTasks",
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
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}/tasks",
    "lro": false,
    "query": [
      {
        "arg": "taskType",
        "wire": "taskType",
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
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}/tasks/{taskName}/cancel",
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
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "command": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}/tasks/{taskName}/command",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "commandType",
        "wire": "commandType",
      },
      {
        "arg": "input",
        "wire": "input",
      },
      {
        "arg": "commandId",
        "wire": "commandId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataMigration",
    "resourceType": "services/projects/tasks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}/tasks/{taskName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "groupName": "groupName",
      "serviceName": "serviceName",
      "projectName": "projectName",
      "taskName": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties",
        "2018-04-19",
        null,
      ],
      [
        "properties.taskType",
        "2018-04-19",
        null,
      ],
      [
        "properties.clientData",
        "2021-06-30",
        null,
      ],
      [
        "etag",
        "2018-04-19",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ProjectTaskPropertiesInput: z.ZodType = z.looseObject({
  "taskType": z.string().describe(
    "Task type. Known values: Connect.MongoDb, ConnectToSource.SqlServer, ConnectToSource.SqlServer.Sync, ConnectToSource.PostgreSql.Sync, ConnectToSource.MySql, ConnectToSource.Oracle.Sync, ConnectToTarget.SqlDb, ConnectToTarget.SqlDb.Sync, ConnectToTarget.AzureDbForPostgreSql.Sync, ConnectToTarget.Oracle.AzureDbForPostgreSql.Sync, ConnectToTarget.AzureSqlDbMI, ConnectToTarget.AzureSqlDbMI.Sync.LRS, ConnectToTarget.AzureDbForMySql, GetUserTables.Sql, GetUserTables.AzureSqlDb.Sync, GetUserTablesOracle, GetUserTablesPostgreSql, GetUserTablesMySql, Migrate.MongoDb, Migrate.SqlServer.AzureSqlDbMI, Migrate.SqlServer.AzureSqlDbMI.Sync.LRS, Migrate.SqlServer.SqlDb, Migrate.SqlServer.AzureSqlDb.Sync, Migrate.MySql.AzureDbForMySql.Sync, Migrate.MySql.AzureDbForMySql, Migrate.PostgreSql.AzureDbForPostgreSql.SyncV2, Migrate.Oracle.AzureDbForPostgreSql.Sync, ValidateMigrationInput.SqlServer.SqlDb.Sync, ValidateMigrationInput.SqlServer.AzureSqlDbMI, ValidateMigrationInput.SqlServer.AzureSqlDbMI.Sync.LRS, Validate.MongoDb, Validate.Oracle.AzureDbPostgreSql.Sync, GetTDECertificates.Sql, Migrate.Ssis, Service.Check.OCI, Service.Upload.OCI, Service.Install.OCI, MigrateSchemaSqlServerSqlDb.",
  ),
  "clientData": z.record(z.string(), z.string().nullable()).describe(
    "Key value pairs of client data to attach meta data information to task",
  ).nullish(),
});

const SqlConnectionInfoCreate: z.ZodType = z.object({
  "type": z.literal("SqlConnectionInfo").nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "serverName": z.string().nullish(),
  "port": z.number().int().nullish(),
  "serverVersion": z.string().nullish(),
  "serverBrandVersion": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "authentication": z.string().nullish(),
  "encryptConnection": z.boolean().nullish(),
  "additionalSettings": z.string().nullish(),
  "trustServerCertificate": z.boolean().nullish(),
  "platform": z.string().nullish(),
});

const SchemaMigrationSettingCreate: z.ZodType = z.object({
  "schemaOption": z.string().nullish(),
  "fileId": z.string().nullish(),
  "fileName": z.string().nullish(),
});

const MigrateSchemaSqlServerSqlDbDatabaseInputCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "id": z.string().nullish(),
  "targetDatabaseName": z.string().nullish(),
  "schemaSetting": SchemaMigrationSettingCreate.nullish(),
});

const MigrateSchemaSqlServerSqlDbTaskInputCreate: z.ZodType = z.object({
  "sourceConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "targetConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "selectedDatabases": z.array(MigrateSchemaSqlServerSqlDbDatabaseInputCreate)
    .nullish(),
  "encryptedKeyForSecureFields": z.string().nullish(),
  "startedOn": z.string().nullish(),
});

const MigrateSchemaSqlServerSqlDbTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("MigrateSchemaSqlServerSqlDb"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": MigrateSchemaSqlServerSqlDbTaskInputCreate.nullish(),
  "createdOn": z.string().nullish(),
  "taskId": z.string().nullish(),
  "isCloneable": z.boolean().nullish(),
});

const CheckOCIDriverTaskInputCreate: z.ZodType = z.object({
  "serverVersion": z.string().nullish(),
});

const CheckOCIDriverTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("Service.Check.OCI"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": CheckOCIDriverTaskInputCreate.nullish(),
});

const FileShareCreate: z.ZodType = z.object({
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "path": z.string().nullish(),
});

const UploadOCIDriverTaskInputCreate: z.ZodType = z.object({
  "driverShare": FileShareCreate.nullish(),
});

const UploadOCIDriverTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("Service.Upload.OCI"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": UploadOCIDriverTaskInputCreate.nullish(),
});

const InstallOCIDriverTaskInputCreate: z.ZodType = z.object({
  "driverPackageName": z.string().nullish(),
});

const InstallOCIDriverTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("Service.Install.OCI"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": InstallOCIDriverTaskInputCreate.nullish(),
});

const MongoDbConnectionInfoCreate: z.ZodType = z.object({
  "type": z.literal("MongoDbConnectionInfo").nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "connectionString": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "encryptConnection": z.boolean().nullish(),
  "serverBrandVersion": z.string().nullish(),
  "serverVersion": z.string().nullish(),
  "serverName": z.string().nullish(),
  "trustServerCertificate": z.boolean().nullish(),
  "enforceSSL": z.boolean().nullish(),
  "port": z.number().int().nullish(),
  "additionalSettings": z.string().nullish(),
  "authentication": z.string().nullish(),
});

const ConnectToMongoDbTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("Connect.MongoDb"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": MongoDbConnectionInfoCreate.nullish(),
});

const ConnectToSourceSqlServerTaskInputCreate: z.ZodType = z.object({
  "sourceConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "checkPermissionsGroup": z.string().nullish(),
  "collectDatabases": z.boolean().nullish(),
  "collectLogins": z.boolean().nullish(),
  "collectAgentJobs": z.boolean().nullish(),
  "collectTdeCertificateInfo": z.boolean().nullish(),
  "validateSsisCatalogOnly": z.boolean().nullish(),
  "encryptedKeyForSecureFields": z.string().nullish(),
});

const ConnectToSourceSqlServerTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToSource.SqlServer"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToSourceSqlServerTaskInputCreate.nullish(),
  "taskId": z.string().nullish(),
});

const ConnectToSourceSqlServerSyncTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToSource.SqlServer.Sync"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToSourceSqlServerTaskInputCreate.nullish(),
});

const PostgreSqlConnectionInfoCreate: z.ZodType = z.object({
  "type": z.literal("PostgreSqlConnectionInfo").nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "serverName": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "serverVersion": z.string().nullish(),
  "databaseName": z.string().nullish(),
  "port": z.number().int().nullish(),
  "encryptConnection": z.boolean().nullish(),
  "trustServerCertificate": z.boolean().nullish(),
  "additionalSettings": z.string().nullish(),
  "serverBrandVersion": z.string().nullish(),
  "authentication": z.string().nullish(),
});

const ConnectToSourcePostgreSqlSyncTaskInputCreate: z.ZodType = z.object({
  "sourceConnectionInfo": PostgreSqlConnectionInfoCreate.nullish(),
});

const ConnectToSourcePostgreSqlSyncTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToSource.PostgreSql.Sync"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToSourcePostgreSqlSyncTaskInputCreate.nullish(),
});

const MySqlConnectionInfoCreate: z.ZodType = z.object({
  "type": z.literal("MySqlConnectionInfo").nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "serverName": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "port": z.number().int().nullish(),
  "encryptConnection": z.boolean().nullish(),
  "authentication": z.string().nullish(),
  "additionalSettings": z.string().nullish(),
});

const ConnectToSourceMySqlTaskInputCreate: z.ZodType = z.object({
  "sourceConnectionInfo": MySqlConnectionInfoCreate.nullish(),
  "targetPlatform": z.string().nullish(),
  "checkPermissionsGroup": z.string().nullish(),
  "isOfflineMigration": z.boolean().nullish(),
});

const ConnectToSourceMySqlTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToSource.MySql"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToSourceMySqlTaskInputCreate.nullish(),
});

const OracleConnectionInfoCreate: z.ZodType = z.object({
  "type": z.literal("OracleConnectionInfo").nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "serverName": z.string().nullish(),
  "serverVersion": z.string().nullish(),
  "port": z.number().int().nullish(),
  "authentication": z.string().nullish(),
});

const ConnectToSourceOracleSyncTaskInputCreate: z.ZodType = z.object({
  "sourceConnectionInfo": OracleConnectionInfoCreate.nullish(),
});

const ConnectToSourceOracleSyncTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToSource.Oracle.Sync"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToSourceOracleSyncTaskInputCreate.nullish(),
});

const ConnectToTargetSqlDbTaskInputCreate: z.ZodType = z.object({
  "targetConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "queryObjectCounts": z.boolean().nullish(),
});

const ConnectToTargetSqlDbTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToTarget.SqlDb"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToTargetSqlDbTaskInputCreate.nullish(),
  "createdOn": z.string().nullish(),
});

const ConnectToTargetSqlSqlDbSyncTaskInputCreate: z.ZodType = z.object({
  "sourceConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "targetConnectionInfo": SqlConnectionInfoCreate.nullish(),
});

const ConnectToTargetSqlSqlDbSyncTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToTarget.SqlDb.Sync"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToTargetSqlSqlDbSyncTaskInputCreate.nullish(),
});

const ConnectToTargetAzureDbForPostgreSqlSyncTaskInputCreate: z.ZodType = z
  .object({
    "sourceConnectionInfo": PostgreSqlConnectionInfoCreate.nullish(),
    "targetConnectionInfo": PostgreSqlConnectionInfoCreate.nullish(),
  });

const ConnectToTargetAzureDbForPostgreSqlSyncTaskPropertiesCreate: z.ZodType = z
  .object({
    "taskType": z.literal("ConnectToTarget.AzureDbForPostgreSql.Sync"),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": ConnectToTargetAzureDbForPostgreSqlSyncTaskInputCreate.nullish(),
  });

const ConnectToTargetOracleAzureDbForPostgreSqlSyncTaskInputCreate: z.ZodType =
  z.object({
    "targetConnectionInfo": PostgreSqlConnectionInfoCreate.nullish(),
  });

const ConnectToTargetOracleAzureDbForPostgreSqlSyncTaskPropertiesCreate:
  z.ZodType = z.object({
    "taskType": z.literal("ConnectToTarget.Oracle.AzureDbForPostgreSql.Sync"),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": ConnectToTargetOracleAzureDbForPostgreSqlSyncTaskInputCreate
      .nullish(),
  });

const GetUserTablesSqlTaskInputCreate: z.ZodType = z.object({
  "connectionInfo": SqlConnectionInfoCreate.nullish(),
  "selectedDatabases": z.array(z.string()).nullish(),
  "encryptedKeyForSecureFields": z.string().nullish(),
});

const GetUserTablesSqlTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("GetUserTables.Sql"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": GetUserTablesSqlTaskInputCreate.nullish(),
  "taskId": z.string().nullish(),
});

const GetUserTablesSqlSyncTaskInputCreate: z.ZodType = z.object({
  "sourceConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "targetConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "selectedSourceDatabases": z.array(z.string()).nullish(),
  "selectedTargetDatabases": z.array(z.string()).nullish(),
});

const GetUserTablesSqlSyncTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("GetUserTables.AzureSqlDb.Sync"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": GetUserTablesSqlSyncTaskInputCreate.nullish(),
});

const GetUserTablesOracleTaskInputCreate: z.ZodType = z.object({
  "connectionInfo": OracleConnectionInfoCreate.nullish(),
  "selectedSchemas": z.array(z.string()).nullish(),
});

const GetUserTablesOracleTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("GetUserTablesOracle"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": GetUserTablesOracleTaskInputCreate.nullish(),
});

const GetUserTablesPostgreSqlTaskInputCreate: z.ZodType = z.object({
  "connectionInfo": PostgreSqlConnectionInfoCreate.nullish(),
  "selectedDatabases": z.array(z.string()).nullish(),
});

const GetUserTablesPostgreSqlTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("GetUserTablesPostgreSql"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": GetUserTablesPostgreSqlTaskInputCreate.nullish(),
});

const GetUserTablesMySqlTaskInputCreate: z.ZodType = z.object({
  "connectionInfo": MySqlConnectionInfoCreate.nullish(),
  "selectedDatabases": z.array(z.string()).nullish(),
});

const GetUserTablesMySqlTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("GetUserTablesMySql"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": GetUserTablesMySqlTaskInputCreate.nullish(),
});

const ConnectToTargetSqlMITaskInputCreate: z.ZodType = z.object({
  "targetConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "collectLogins": z.boolean().nullish(),
  "collectAgentJobs": z.boolean().nullish(),
  "validateSsisCatalogOnly": z.boolean().nullish(),
});

const ConnectToTargetSqlMITaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToTarget.AzureSqlDbMI"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToTargetSqlMITaskInputCreate.nullish(),
});

const MiSqlConnectionInfoCreate: z.ZodType = z.object({
  "type": z.literal("MiSqlConnectionInfo").nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "managedInstanceResourceId": z.string().nullish(),
});

const AzureActiveDirectoryAppCreate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "appKey": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "ignoreAzurePermissions": z.boolean().nullish(),
});

const ConnectToTargetSqlMISyncTaskInputCreate: z.ZodType = z.object({
  "targetConnectionInfo": MiSqlConnectionInfoCreate.nullish(),
  "azureApp": AzureActiveDirectoryAppCreate.nullish(),
});

const ConnectToTargetSqlMISyncTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToTarget.AzureSqlDbMI.Sync.LRS"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToTargetSqlMISyncTaskInputCreate.nullish(),
});

const ConnectToTargetAzureDbForMySqlTaskInputCreate: z.ZodType = z.object({
  "sourceConnectionInfo": MySqlConnectionInfoCreate.nullish(),
  "targetConnectionInfo": MySqlConnectionInfoCreate.nullish(),
  "isOfflineMigration": z.boolean().nullish(),
});

const ConnectToTargetAzureDbForMySqlTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToTarget.AzureDbForMySql"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToTargetAzureDbForMySqlTaskInputCreate.nullish(),
});

const MongoDbShardKeyFieldCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "order": z.string().nullish(),
});

const MongoDbShardKeySettingCreate: z.ZodType = z.object({
  "fields": z.array(MongoDbShardKeyFieldCreate).nullish(),
  "isUnique": z.boolean().nullish(),
});

const MongoDbCollectionSettingsCreate: z.ZodType = z.object({
  "canDelete": z.boolean().nullish(),
  "shardKey": MongoDbShardKeySettingCreate.nullish(),
  "targetRUs": z.number().int().nullish(),
});

const MongoDbDatabaseSettingsCreate: z.ZodType = z.object({
  "collections": z.record(
    z.string(),
    MongoDbCollectionSettingsCreate.nullable(),
  ).nullish(),
  "targetRUs": z.number().int().nullish(),
});

const MongoDbThrottlingSettingsCreate: z.ZodType = z.object({
  "minFreeCpu": z.number().int().nullish(),
  "minFreeMemoryMb": z.number().int().nullish(),
  "maxParallelism": z.number().int().nullish(),
});

const MongoDbMigrationSettingsCreate: z.ZodType = z.object({
  "boostRUs": z.number().int().nullish(),
  "databases": z.record(z.string(), MongoDbDatabaseSettingsCreate.nullable())
    .nullish(),
  "replication": z.string().nullish(),
  "source": MongoDbConnectionInfoCreate.nullish(),
  "target": MongoDbConnectionInfoCreate.nullish(),
  "throttling": MongoDbThrottlingSettingsCreate.nullish(),
});

const MigrateMongoDbTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("Migrate.MongoDb"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": MongoDbMigrationSettingsCreate.nullish(),
});

const MigrateSqlServerSqlMIDatabaseInputCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "restoreDatabaseName": z.string().nullish(),
  "backupFileShare": FileShareCreate.nullish(),
  "backupFilePaths": z.array(z.string()).nullish(),
  "id": z.string().nullish(),
});

const BlobShareCreate: z.ZodType = z.object({
  "sasUri": z.string().nullish(),
});

const MigrateSqlServerSqlMITaskInputCreate: z.ZodType = z.object({
  "sourceConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "targetConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "selectedDatabases": z.array(MigrateSqlServerSqlMIDatabaseInputCreate)
    .nullish(),
  "startedOn": z.string().nullish(),
  "selectedLogins": z.array(z.string()).nullish(),
  "selectedAgentJobs": z.array(z.string()).nullish(),
  "backupFileShare": FileShareCreate.nullish(),
  "backupBlobShare": BlobShareCreate.nullish(),
  "backupMode": z.string().nullish(),
  "aadDomainName": z.string().nullish(),
  "encryptedKeyForSecureFields": z.string().nullish(),
});

const MigrateSqlServerSqlMITaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("Migrate.SqlServer.AzureSqlDbMI"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": MigrateSqlServerSqlMITaskInputCreate.nullish(),
  "taskId": z.string().nullish(),
  "createdOn": z.string().nullish(),
  "parentTaskId": z.string().nullish(),
  "isCloneable": z.boolean().nullish(),
});

const MigrateSqlServerSqlMISyncTaskInputCreate: z.ZodType = z.object({
  "selectedDatabases": z.array(MigrateSqlServerSqlMIDatabaseInputCreate)
    .nullish(),
  "backupFileShare": FileShareCreate.nullish(),
  "storageResourceId": z.string().nullish(),
  "sourceConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "targetConnectionInfo": MiSqlConnectionInfoCreate.nullish(),
  "azureApp": AzureActiveDirectoryAppCreate.nullish(),
  "numberOfParallelDatabaseMigrations": z.number().nullish(),
});

const MigrateSqlServerSqlMISyncTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("Migrate.SqlServer.AzureSqlDbMI.Sync.LRS"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": MigrateSqlServerSqlMISyncTaskInputCreate.nullish(),
  "createdOn": z.string().nullish(),
});

const MigrateSqlServerSqlDbDatabaseInputCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "targetDatabaseName": z.string().nullish(),
  "makeSourceDbReadOnly": z.boolean().nullish(),
  "tableMap": z.record(z.string(), z.string().nullable()).nullish(),
  "schemaSetting": z.unknown().nullish(),
  "id": z.string().nullish(),
});

const MigrationValidationOptionsCreate: z.ZodType = z.object({
  "enableSchemaValidation": z.boolean().nullish(),
  "enableDataIntegrityValidation": z.boolean().nullish(),
  "enableQueryAnalysisValidation": z.boolean().nullish(),
});

const MigrateSqlServerSqlDbTaskInputCreate: z.ZodType = z.object({
  "sourceConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "targetConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "selectedDatabases": z.array(MigrateSqlServerSqlDbDatabaseInputCreate)
    .nullish(),
  "validationOptions": MigrationValidationOptionsCreate.nullish(),
  "startedOn": z.string().nullish(),
  "encryptedKeyForSecureFields": z.string().nullish(),
});

const MigrateSqlServerSqlDbTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("Migrate.SqlServer.SqlDb"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": MigrateSqlServerSqlDbTaskInputCreate.nullish(),
  "taskId": z.string().nullish(),
  "isCloneable": z.boolean().nullish(),
  "createdOn": z.string().nullish(),
});

const MigrateSqlServerSqlDbSyncDatabaseInputCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "targetDatabaseName": z.string().nullish(),
  "schemaName": z.string().nullish(),
  "tableMap": z.record(z.string(), z.string().nullable()).nullish(),
  "migrationSetting": z.record(z.string(), z.string().nullable()).nullish(),
  "sourceSetting": z.record(z.string(), z.string().nullable()).nullish(),
  "targetSetting": z.record(z.string(), z.string().nullable()).nullish(),
});

const MigrateSqlServerSqlDbSyncTaskInputCreate: z.ZodType = z.object({
  "sourceConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "targetConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "selectedDatabases": z.array(MigrateSqlServerSqlDbSyncDatabaseInputCreate)
    .nullish(),
  "validationOptions": MigrationValidationOptionsCreate.nullish(),
});

const MigrateSqlServerSqlDbSyncTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("Migrate.SqlServer.AzureSqlDb.Sync"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": MigrateSqlServerSqlDbSyncTaskInputCreate.nullish(),
});

const MigrateMySqlAzureDbForMySqlSyncDatabaseInputCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "targetDatabaseName": z.string().nullish(),
  "migrationSetting": z.record(z.string(), z.string().nullable()).nullish(),
  "sourceSetting": z.record(z.string(), z.string().nullable()).nullish(),
  "targetSetting": z.record(z.string(), z.string().nullable()).nullish(),
  "tableMap": z.record(z.string(), z.string().nullable()).nullish(),
});

const MigrateMySqlAzureDbForMySqlSyncTaskInputCreate: z.ZodType = z.object({
  "sourceConnectionInfo": MySqlConnectionInfoCreate.nullish(),
  "targetConnectionInfo": MySqlConnectionInfoCreate.nullish(),
  "selectedDatabases": z.array(
    MigrateMySqlAzureDbForMySqlSyncDatabaseInputCreate,
  ).nullish(),
});

const MigrateMySqlAzureDbForMySqlSyncTaskPropertiesCreate: z.ZodType = z.object(
  {
    "taskType": z.literal("Migrate.MySql.AzureDbForMySql.Sync"),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": MigrateMySqlAzureDbForMySqlSyncTaskInputCreate.nullish(),
  },
);

const MigrateMySqlAzureDbForMySqlOfflineDatabaseInputCreate: z.ZodType = z
  .object({
    "name": z.string().nullish(),
    "targetDatabaseName": z.string().nullish(),
    "tableMap": z.record(z.string(), z.string().nullable()).nullish(),
  });

const MigrateMySqlAzureDbForMySqlOfflineTaskInputCreate: z.ZodType = z.object({
  "sourceConnectionInfo": MySqlConnectionInfoCreate.nullish(),
  "targetConnectionInfo": MySqlConnectionInfoCreate.nullish(),
  "selectedDatabases": z.array(
    MigrateMySqlAzureDbForMySqlOfflineDatabaseInputCreate,
  ).nullish(),
  "makeSourceServerReadOnly": z.boolean().nullish(),
  "startedOn": z.string().nullish(),
  "optionalAgentSettings": z.record(z.string(), z.string().nullable())
    .nullish(),
  "encryptedKeyForSecureFields": z.string().nullish(),
});

const MigrateMySqlAzureDbForMySqlOfflineTaskPropertiesCreate: z.ZodType = z
  .object({
    "taskType": z.literal("Migrate.MySql.AzureDbForMySql"),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": MigrateMySqlAzureDbForMySqlOfflineTaskInputCreate.nullish(),
    "isCloneable": z.boolean().nullish(),
    "taskId": z.string().nullish(),
  });

const MigratePostgreSqlAzureDbForPostgreSqlSyncDatabaseTableInputCreate:
  z.ZodType = z.object({
    "name": z.string().nullish(),
  });

const MigratePostgreSqlAzureDbForPostgreSqlSyncDatabaseInputCreate: z.ZodType =
  z.object({
    "name": z.string().nullish(),
    "targetDatabaseName": z.string().nullish(),
    "migrationSetting": z.record(z.string(), z.unknown().nullable()).nullish(),
    "sourceSetting": z.record(z.string(), z.string().nullable()).nullish(),
    "targetSetting": z.record(z.string(), z.string().nullable()).nullish(),
    "selectedTables": z.array(
      MigratePostgreSqlAzureDbForPostgreSqlSyncDatabaseTableInputCreate,
    ).nullish(),
  });

const MigratePostgreSqlAzureDbForPostgreSqlSyncTaskInputCreate: z.ZodType = z
  .object({
    "selectedDatabases": z.array(
      MigratePostgreSqlAzureDbForPostgreSqlSyncDatabaseInputCreate,
    ).nullish(),
    "targetConnectionInfo": PostgreSqlConnectionInfoCreate.nullish(),
    "sourceConnectionInfo": PostgreSqlConnectionInfoCreate.nullish(),
    "encryptedKeyForSecureFields": z.string().nullish(),
  });

const MigratePostgreSqlAzureDbForPostgreSqlSyncTaskPropertiesCreate: z.ZodType =
  z.object({
    "taskType": z.literal("Migrate.PostgreSql.AzureDbForPostgreSql.SyncV2"),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": MigratePostgreSqlAzureDbForPostgreSqlSyncTaskInputCreate.nullish(),
    "taskId": z.string().nullish(),
    "createdOn": z.string().nullish(),
    "isCloneable": z.boolean().nullish(),
  });

const MigrateOracleAzureDbPostgreSqlSyncDatabaseInputCreate: z.ZodType = z
  .object({
    "caseManipulation": z.string().nullish(),
    "name": z.string().nullish(),
    "schemaName": z.string().nullish(),
    "tableMap": z.record(z.string(), z.string().nullable()).nullish(),
    "targetDatabaseName": z.string().nullish(),
    "migrationSetting": z.record(z.string(), z.string().nullable()).nullish(),
    "sourceSetting": z.record(z.string(), z.string().nullable()).nullish(),
    "targetSetting": z.record(z.string(), z.string().nullable()).nullish(),
  });

const MigrateOracleAzureDbPostgreSqlSyncTaskInputCreate: z.ZodType = z.object({
  "selectedDatabases": z.array(
    MigrateOracleAzureDbPostgreSqlSyncDatabaseInputCreate,
  ).nullish(),
  "targetConnectionInfo": PostgreSqlConnectionInfoCreate.nullish(),
  "sourceConnectionInfo": OracleConnectionInfoCreate.nullish(),
});

const MigrateOracleAzureDbForPostgreSqlSyncTaskPropertiesCreate: z.ZodType = z
  .object({
    "taskType": z.literal("Migrate.Oracle.AzureDbForPostgreSql.Sync"),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": MigrateOracleAzureDbPostgreSqlSyncTaskInputCreate.nullish(),
  });

const ValidateSyncMigrationInputSqlServerTaskInputCreate: z.ZodType = z.object({
  "sourceConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "targetConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "selectedDatabases": z.array(MigrateSqlServerSqlDbSyncDatabaseInputCreate)
    .nullish(),
});

const ValidateMigrationInputSqlServerSqlDbSyncTaskPropertiesCreate: z.ZodType =
  z.object({
    "taskType": z.literal("ValidateMigrationInput.SqlServer.SqlDb.Sync"),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": ValidateSyncMigrationInputSqlServerTaskInputCreate.nullish(),
  });

const ValidateMigrationInputSqlServerSqlMITaskInputCreate: z.ZodType = z.object(
  {
    "sourceConnectionInfo": SqlConnectionInfoCreate.nullish(),
    "targetConnectionInfo": SqlConnectionInfoCreate.nullish(),
    "selectedDatabases": z.array(MigrateSqlServerSqlMIDatabaseInputCreate)
      .nullish(),
    "selectedLogins": z.array(z.string()).nullish(),
    "backupFileShare": FileShareCreate.nullish(),
    "backupBlobShare": BlobShareCreate.nullish(),
    "backupMode": z.string().nullish(),
  },
);

const ValidateMigrationInputSqlServerSqlMITaskPropertiesCreate: z.ZodType = z
  .object({
    "taskType": z.literal("ValidateMigrationInput.SqlServer.AzureSqlDbMI"),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": ValidateMigrationInputSqlServerSqlMITaskInputCreate.nullish(),
  });

const ValidateMigrationInputSqlServerSqlMISyncTaskInputCreate: z.ZodType = z
  .object({
    "selectedDatabases": z.array(MigrateSqlServerSqlMIDatabaseInputCreate)
      .nullish(),
    "backupFileShare": FileShareCreate.nullish(),
    "storageResourceId": z.string().nullish(),
    "sourceConnectionInfo": SqlConnectionInfoCreate.nullish(),
    "targetConnectionInfo": MiSqlConnectionInfoCreate.nullish(),
    "azureApp": AzureActiveDirectoryAppCreate.nullish(),
  });

const ValidateMigrationInputSqlServerSqlMISyncTaskPropertiesCreate: z.ZodType =
  z.object({
    "taskType": z.literal(
      "ValidateMigrationInput.SqlServer.AzureSqlDbMI.Sync.LRS",
    ),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": ValidateMigrationInputSqlServerSqlMISyncTaskInputCreate.nullish(),
  });

const ValidateMongoDbTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("Validate.MongoDb"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": MongoDbMigrationSettingsCreate.nullish(),
});

const ValidateOracleAzureDbForPostgreSqlSyncTaskPropertiesCreate: z.ZodType = z
  .object({
    "taskType": z.literal("Validate.Oracle.AzureDbPostgreSql.Sync"),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": MigrateOracleAzureDbPostgreSqlSyncTaskInputCreate.nullish(),
  });

const SelectedCertificateInputCreate: z.ZodType = z.object({
  "certificateName": z.string().nullish(),
  "password": z.string().nullish(),
});

const GetTdeCertificatesSqlTaskInputCreate: z.ZodType = z.object({
  "connectionInfo": SqlConnectionInfoCreate.nullish(),
  "backupFileShare": FileShareCreate.nullish(),
  "selectedCertificates": z.array(SelectedCertificateInputCreate).nullish(),
});

const GetTdeCertificatesSqlTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("GetTDECertificates.Sql"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": GetTdeCertificatesSqlTaskInputCreate.nullish(),
});

const SsisMigrationInfoCreate: z.ZodType = z.object({
  "ssisStoreType": z.string().nullish(),
  "projectOverwriteOption": z.string().nullish(),
  "environmentOverwriteOption": z.string().nullish(),
});

const MigrateSsisTaskInputCreate: z.ZodType = z.object({
  "sourceConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "targetConnectionInfo": SqlConnectionInfoCreate.nullish(),
  "ssisMigrationInfo": SsisMigrationInfoCreate.nullish(),
});

const MigrateSsisTaskPropertiesCreate: z.ZodType = z.object({
  "taskType": z.literal("Migrate.Ssis"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": MigrateSsisTaskInputCreate.nullish(),
});

const ProjectTaskPropertiesCreate: z.ZodType = z.union([
  MigrateSchemaSqlServerSqlDbTaskPropertiesCreate,
  CheckOCIDriverTaskPropertiesCreate,
  UploadOCIDriverTaskPropertiesCreate,
  InstallOCIDriverTaskPropertiesCreate,
  ConnectToMongoDbTaskPropertiesCreate,
  ConnectToSourceSqlServerTaskPropertiesCreate,
  ConnectToSourceSqlServerSyncTaskPropertiesCreate,
  ConnectToSourcePostgreSqlSyncTaskPropertiesCreate,
  ConnectToSourceMySqlTaskPropertiesCreate,
  ConnectToSourceOracleSyncTaskPropertiesCreate,
  ConnectToTargetSqlDbTaskPropertiesCreate,
  ConnectToTargetSqlSqlDbSyncTaskPropertiesCreate,
  ConnectToTargetAzureDbForPostgreSqlSyncTaskPropertiesCreate,
  ConnectToTargetOracleAzureDbForPostgreSqlSyncTaskPropertiesCreate,
  GetUserTablesSqlTaskPropertiesCreate,
  GetUserTablesSqlSyncTaskPropertiesCreate,
  GetUserTablesOracleTaskPropertiesCreate,
  GetUserTablesPostgreSqlTaskPropertiesCreate,
  GetUserTablesMySqlTaskPropertiesCreate,
  ConnectToTargetSqlMITaskPropertiesCreate,
  ConnectToTargetSqlMISyncTaskPropertiesCreate,
  ConnectToTargetAzureDbForMySqlTaskPropertiesCreate,
  MigrateMongoDbTaskPropertiesCreate,
  MigrateSqlServerSqlMITaskPropertiesCreate,
  MigrateSqlServerSqlMISyncTaskPropertiesCreate,
  MigrateSqlServerSqlDbTaskPropertiesCreate,
  MigrateSqlServerSqlDbSyncTaskPropertiesCreate,
  MigrateMySqlAzureDbForMySqlSyncTaskPropertiesCreate,
  MigrateMySqlAzureDbForMySqlOfflineTaskPropertiesCreate,
  MigratePostgreSqlAzureDbForPostgreSqlSyncTaskPropertiesCreate,
  MigrateOracleAzureDbForPostgreSqlSyncTaskPropertiesCreate,
  ValidateMigrationInputSqlServerSqlDbSyncTaskPropertiesCreate,
  ValidateMigrationInputSqlServerSqlMITaskPropertiesCreate,
  ValidateMigrationInputSqlServerSqlMISyncTaskPropertiesCreate,
  ValidateMongoDbTaskPropertiesCreate,
  ValidateOracleAzureDbForPostgreSqlSyncTaskPropertiesCreate,
  GetTdeCertificatesSqlTaskPropertiesCreate,
  MigrateSsisTaskPropertiesCreate,
  z.object({
    "taskType": z.string().nullish(),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  }),
]);

const SqlConnectionInfoUpdate: z.ZodType = z.object({
  "type": z.literal("SqlConnectionInfo").nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "serverName": z.string().nullish(),
  "port": z.number().int().nullish(),
  "serverVersion": z.string().nullish(),
  "serverBrandVersion": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "authentication": z.string().nullish(),
  "encryptConnection": z.boolean().nullish(),
  "additionalSettings": z.string().nullish(),
  "trustServerCertificate": z.boolean().nullish(),
  "platform": z.string().nullish(),
});

const SchemaMigrationSettingUpdate: z.ZodType = z.object({
  "schemaOption": z.string().nullish(),
  "fileId": z.string().nullish(),
  "fileName": z.string().nullish(),
});

const MigrateSchemaSqlServerSqlDbDatabaseInputUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "id": z.string().nullish(),
  "targetDatabaseName": z.string().nullish(),
  "schemaSetting": SchemaMigrationSettingUpdate.nullish(),
});

const MigrateSchemaSqlServerSqlDbTaskInputUpdate: z.ZodType = z.object({
  "sourceConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "targetConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "selectedDatabases": z.array(MigrateSchemaSqlServerSqlDbDatabaseInputUpdate)
    .nullish(),
  "encryptedKeyForSecureFields": z.string().nullish(),
  "startedOn": z.string().nullish(),
});

const MigrateSchemaSqlServerSqlDbTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("MigrateSchemaSqlServerSqlDb"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": MigrateSchemaSqlServerSqlDbTaskInputUpdate.nullish(),
  "createdOn": z.string().nullish(),
  "taskId": z.string().nullish(),
  "isCloneable": z.boolean().nullish(),
});

const CheckOCIDriverTaskInputUpdate: z.ZodType = z.object({
  "serverVersion": z.string().nullish(),
});

const CheckOCIDriverTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("Service.Check.OCI"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": CheckOCIDriverTaskInputUpdate.nullish(),
});

const FileShareUpdate: z.ZodType = z.object({
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "path": z.string().nullish(),
});

const UploadOCIDriverTaskInputUpdate: z.ZodType = z.object({
  "driverShare": FileShareUpdate.nullish(),
});

const UploadOCIDriverTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("Service.Upload.OCI"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": UploadOCIDriverTaskInputUpdate.nullish(),
});

const InstallOCIDriverTaskInputUpdate: z.ZodType = z.object({
  "driverPackageName": z.string().nullish(),
});

const InstallOCIDriverTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("Service.Install.OCI"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": InstallOCIDriverTaskInputUpdate.nullish(),
});

const MongoDbConnectionInfoUpdate: z.ZodType = z.object({
  "type": z.literal("MongoDbConnectionInfo").nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "connectionString": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "encryptConnection": z.boolean().nullish(),
  "serverBrandVersion": z.string().nullish(),
  "serverVersion": z.string().nullish(),
  "serverName": z.string().nullish(),
  "trustServerCertificate": z.boolean().nullish(),
  "enforceSSL": z.boolean().nullish(),
  "port": z.number().int().nullish(),
  "additionalSettings": z.string().nullish(),
  "authentication": z.string().nullish(),
});

const ConnectToMongoDbTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("Connect.MongoDb"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": MongoDbConnectionInfoUpdate.nullish(),
});

const ConnectToSourceSqlServerTaskInputUpdate: z.ZodType = z.object({
  "sourceConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "checkPermissionsGroup": z.string().nullish(),
  "collectDatabases": z.boolean().nullish(),
  "collectLogins": z.boolean().nullish(),
  "collectAgentJobs": z.boolean().nullish(),
  "collectTdeCertificateInfo": z.boolean().nullish(),
  "validateSsisCatalogOnly": z.boolean().nullish(),
  "encryptedKeyForSecureFields": z.string().nullish(),
});

const ConnectToSourceSqlServerTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToSource.SqlServer"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToSourceSqlServerTaskInputUpdate.nullish(),
  "taskId": z.string().nullish(),
});

const ConnectToSourceSqlServerSyncTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToSource.SqlServer.Sync"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToSourceSqlServerTaskInputUpdate.nullish(),
});

const PostgreSqlConnectionInfoUpdate: z.ZodType = z.object({
  "type": z.literal("PostgreSqlConnectionInfo").nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "serverName": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "serverVersion": z.string().nullish(),
  "databaseName": z.string().nullish(),
  "port": z.number().int().nullish(),
  "encryptConnection": z.boolean().nullish(),
  "trustServerCertificate": z.boolean().nullish(),
  "additionalSettings": z.string().nullish(),
  "serverBrandVersion": z.string().nullish(),
  "authentication": z.string().nullish(),
});

const ConnectToSourcePostgreSqlSyncTaskInputUpdate: z.ZodType = z.object({
  "sourceConnectionInfo": PostgreSqlConnectionInfoUpdate.nullish(),
});

const ConnectToSourcePostgreSqlSyncTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToSource.PostgreSql.Sync"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToSourcePostgreSqlSyncTaskInputUpdate.nullish(),
});

const MySqlConnectionInfoUpdate: z.ZodType = z.object({
  "type": z.literal("MySqlConnectionInfo").nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "serverName": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "port": z.number().int().nullish(),
  "encryptConnection": z.boolean().nullish(),
  "authentication": z.string().nullish(),
  "additionalSettings": z.string().nullish(),
});

const ConnectToSourceMySqlTaskInputUpdate: z.ZodType = z.object({
  "sourceConnectionInfo": MySqlConnectionInfoUpdate.nullish(),
  "targetPlatform": z.string().nullish(),
  "checkPermissionsGroup": z.string().nullish(),
  "isOfflineMigration": z.boolean().nullish(),
});

const ConnectToSourceMySqlTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToSource.MySql"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToSourceMySqlTaskInputUpdate.nullish(),
});

const OracleConnectionInfoUpdate: z.ZodType = z.object({
  "type": z.literal("OracleConnectionInfo").nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "serverName": z.string().nullish(),
  "serverVersion": z.string().nullish(),
  "port": z.number().int().nullish(),
  "authentication": z.string().nullish(),
});

const ConnectToSourceOracleSyncTaskInputUpdate: z.ZodType = z.object({
  "sourceConnectionInfo": OracleConnectionInfoUpdate.nullish(),
});

const ConnectToSourceOracleSyncTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToSource.Oracle.Sync"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToSourceOracleSyncTaskInputUpdate.nullish(),
});

const ConnectToTargetSqlDbTaskInputUpdate: z.ZodType = z.object({
  "targetConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "queryObjectCounts": z.boolean().nullish(),
});

const ConnectToTargetSqlDbTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToTarget.SqlDb"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToTargetSqlDbTaskInputUpdate.nullish(),
  "createdOn": z.string().nullish(),
});

const ConnectToTargetSqlSqlDbSyncTaskInputUpdate: z.ZodType = z.object({
  "sourceConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "targetConnectionInfo": SqlConnectionInfoUpdate.nullish(),
});

const ConnectToTargetSqlSqlDbSyncTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToTarget.SqlDb.Sync"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToTargetSqlSqlDbSyncTaskInputUpdate.nullish(),
});

const ConnectToTargetAzureDbForPostgreSqlSyncTaskInputUpdate: z.ZodType = z
  .object({
    "sourceConnectionInfo": PostgreSqlConnectionInfoUpdate.nullish(),
    "targetConnectionInfo": PostgreSqlConnectionInfoUpdate.nullish(),
  });

const ConnectToTargetAzureDbForPostgreSqlSyncTaskPropertiesUpdate: z.ZodType = z
  .object({
    "taskType": z.literal("ConnectToTarget.AzureDbForPostgreSql.Sync"),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": ConnectToTargetAzureDbForPostgreSqlSyncTaskInputUpdate.nullish(),
  });

const ConnectToTargetOracleAzureDbForPostgreSqlSyncTaskInputUpdate: z.ZodType =
  z.object({
    "targetConnectionInfo": PostgreSqlConnectionInfoUpdate.nullish(),
  });

const ConnectToTargetOracleAzureDbForPostgreSqlSyncTaskPropertiesUpdate:
  z.ZodType = z.object({
    "taskType": z.literal("ConnectToTarget.Oracle.AzureDbForPostgreSql.Sync"),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": ConnectToTargetOracleAzureDbForPostgreSqlSyncTaskInputUpdate
      .nullish(),
  });

const GetUserTablesSqlTaskInputUpdate: z.ZodType = z.object({
  "connectionInfo": SqlConnectionInfoUpdate.nullish(),
  "selectedDatabases": z.array(z.string()).nullish(),
  "encryptedKeyForSecureFields": z.string().nullish(),
});

const GetUserTablesSqlTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("GetUserTables.Sql"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": GetUserTablesSqlTaskInputUpdate.nullish(),
  "taskId": z.string().nullish(),
});

const GetUserTablesSqlSyncTaskInputUpdate: z.ZodType = z.object({
  "sourceConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "targetConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "selectedSourceDatabases": z.array(z.string()).nullish(),
  "selectedTargetDatabases": z.array(z.string()).nullish(),
});

const GetUserTablesSqlSyncTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("GetUserTables.AzureSqlDb.Sync"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": GetUserTablesSqlSyncTaskInputUpdate.nullish(),
});

const GetUserTablesOracleTaskInputUpdate: z.ZodType = z.object({
  "connectionInfo": OracleConnectionInfoUpdate.nullish(),
  "selectedSchemas": z.array(z.string()).nullish(),
});

const GetUserTablesOracleTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("GetUserTablesOracle"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": GetUserTablesOracleTaskInputUpdate.nullish(),
});

const GetUserTablesPostgreSqlTaskInputUpdate: z.ZodType = z.object({
  "connectionInfo": PostgreSqlConnectionInfoUpdate.nullish(),
  "selectedDatabases": z.array(z.string()).nullish(),
});

const GetUserTablesPostgreSqlTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("GetUserTablesPostgreSql"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": GetUserTablesPostgreSqlTaskInputUpdate.nullish(),
});

const GetUserTablesMySqlTaskInputUpdate: z.ZodType = z.object({
  "connectionInfo": MySqlConnectionInfoUpdate.nullish(),
  "selectedDatabases": z.array(z.string()).nullish(),
});

const GetUserTablesMySqlTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("GetUserTablesMySql"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": GetUserTablesMySqlTaskInputUpdate.nullish(),
});

const ConnectToTargetSqlMITaskInputUpdate: z.ZodType = z.object({
  "targetConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "collectLogins": z.boolean().nullish(),
  "collectAgentJobs": z.boolean().nullish(),
  "validateSsisCatalogOnly": z.boolean().nullish(),
});

const ConnectToTargetSqlMITaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToTarget.AzureSqlDbMI"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToTargetSqlMITaskInputUpdate.nullish(),
});

const MiSqlConnectionInfoUpdate: z.ZodType = z.object({
  "type": z.literal("MiSqlConnectionInfo").nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "managedInstanceResourceId": z.string().nullish(),
});

const AzureActiveDirectoryAppUpdate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "appKey": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "ignoreAzurePermissions": z.boolean().nullish(),
});

const ConnectToTargetSqlMISyncTaskInputUpdate: z.ZodType = z.object({
  "targetConnectionInfo": MiSqlConnectionInfoUpdate.nullish(),
  "azureApp": AzureActiveDirectoryAppUpdate.nullish(),
});

const ConnectToTargetSqlMISyncTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToTarget.AzureSqlDbMI.Sync.LRS"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToTargetSqlMISyncTaskInputUpdate.nullish(),
});

const ConnectToTargetAzureDbForMySqlTaskInputUpdate: z.ZodType = z.object({
  "sourceConnectionInfo": MySqlConnectionInfoUpdate.nullish(),
  "targetConnectionInfo": MySqlConnectionInfoUpdate.nullish(),
  "isOfflineMigration": z.boolean().nullish(),
});

const ConnectToTargetAzureDbForMySqlTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("ConnectToTarget.AzureDbForMySql"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": ConnectToTargetAzureDbForMySqlTaskInputUpdate.nullish(),
});

const MongoDbShardKeyFieldUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "order": z.string().nullish(),
});

const MongoDbShardKeySettingUpdate: z.ZodType = z.object({
  "fields": z.array(MongoDbShardKeyFieldUpdate).nullish(),
  "isUnique": z.boolean().nullish(),
});

const MongoDbCollectionSettingsUpdate: z.ZodType = z.object({
  "canDelete": z.boolean().nullish(),
  "shardKey": MongoDbShardKeySettingUpdate.nullish(),
  "targetRUs": z.number().int().nullish(),
});

const MongoDbDatabaseSettingsUpdate: z.ZodType = z.object({
  "collections": z.record(
    z.string(),
    MongoDbCollectionSettingsUpdate.nullable(),
  ).nullish(),
  "targetRUs": z.number().int().nullish(),
});

const MongoDbThrottlingSettingsUpdate: z.ZodType = z.object({
  "minFreeCpu": z.number().int().nullish(),
  "minFreeMemoryMb": z.number().int().nullish(),
  "maxParallelism": z.number().int().nullish(),
});

const MongoDbMigrationSettingsUpdate: z.ZodType = z.object({
  "boostRUs": z.number().int().nullish(),
  "databases": z.record(z.string(), MongoDbDatabaseSettingsUpdate.nullable())
    .nullish(),
  "replication": z.string().nullish(),
  "source": MongoDbConnectionInfoUpdate.nullish(),
  "target": MongoDbConnectionInfoUpdate.nullish(),
  "throttling": MongoDbThrottlingSettingsUpdate.nullish(),
});

const MigrateMongoDbTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("Migrate.MongoDb"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": MongoDbMigrationSettingsUpdate.nullish(),
});

const MigrateSqlServerSqlMIDatabaseInputUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "restoreDatabaseName": z.string().nullish(),
  "backupFileShare": FileShareUpdate.nullish(),
  "backupFilePaths": z.array(z.string()).nullish(),
  "id": z.string().nullish(),
});

const BlobShareUpdate: z.ZodType = z.object({
  "sasUri": z.string().nullish(),
});

const MigrateSqlServerSqlMITaskInputUpdate: z.ZodType = z.object({
  "sourceConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "targetConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "selectedDatabases": z.array(MigrateSqlServerSqlMIDatabaseInputUpdate)
    .nullish(),
  "startedOn": z.string().nullish(),
  "selectedLogins": z.array(z.string()).nullish(),
  "selectedAgentJobs": z.array(z.string()).nullish(),
  "backupFileShare": FileShareUpdate.nullish(),
  "backupBlobShare": BlobShareUpdate.nullish(),
  "backupMode": z.string().nullish(),
  "aadDomainName": z.string().nullish(),
  "encryptedKeyForSecureFields": z.string().nullish(),
});

const MigrateSqlServerSqlMITaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("Migrate.SqlServer.AzureSqlDbMI"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": MigrateSqlServerSqlMITaskInputUpdate.nullish(),
  "taskId": z.string().nullish(),
  "createdOn": z.string().nullish(),
  "parentTaskId": z.string().nullish(),
  "isCloneable": z.boolean().nullish(),
});

const MigrateSqlServerSqlMISyncTaskInputUpdate: z.ZodType = z.object({
  "selectedDatabases": z.array(MigrateSqlServerSqlMIDatabaseInputUpdate)
    .nullish(),
  "backupFileShare": FileShareUpdate.nullish(),
  "storageResourceId": z.string().nullish(),
  "sourceConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "targetConnectionInfo": MiSqlConnectionInfoUpdate.nullish(),
  "azureApp": AzureActiveDirectoryAppUpdate.nullish(),
  "numberOfParallelDatabaseMigrations": z.number().nullish(),
});

const MigrateSqlServerSqlMISyncTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("Migrate.SqlServer.AzureSqlDbMI.Sync.LRS"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": MigrateSqlServerSqlMISyncTaskInputUpdate.nullish(),
  "createdOn": z.string().nullish(),
});

const MigrateSqlServerSqlDbDatabaseInputUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "targetDatabaseName": z.string().nullish(),
  "makeSourceDbReadOnly": z.boolean().nullish(),
  "tableMap": z.record(z.string(), z.string().nullable()).nullish(),
  "schemaSetting": z.unknown().nullish(),
  "id": z.string().nullish(),
});

const MigrationValidationOptionsUpdate: z.ZodType = z.object({
  "enableSchemaValidation": z.boolean().nullish(),
  "enableDataIntegrityValidation": z.boolean().nullish(),
  "enableQueryAnalysisValidation": z.boolean().nullish(),
});

const MigrateSqlServerSqlDbTaskInputUpdate: z.ZodType = z.object({
  "sourceConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "targetConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "selectedDatabases": z.array(MigrateSqlServerSqlDbDatabaseInputUpdate)
    .nullish(),
  "validationOptions": MigrationValidationOptionsUpdate.nullish(),
  "startedOn": z.string().nullish(),
  "encryptedKeyForSecureFields": z.string().nullish(),
});

const MigrateSqlServerSqlDbTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("Migrate.SqlServer.SqlDb"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": MigrateSqlServerSqlDbTaskInputUpdate.nullish(),
  "taskId": z.string().nullish(),
  "isCloneable": z.boolean().nullish(),
  "createdOn": z.string().nullish(),
});

const MigrateSqlServerSqlDbSyncDatabaseInputUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "targetDatabaseName": z.string().nullish(),
  "schemaName": z.string().nullish(),
  "tableMap": z.record(z.string(), z.string().nullable()).nullish(),
  "migrationSetting": z.record(z.string(), z.string().nullable()).nullish(),
  "sourceSetting": z.record(z.string(), z.string().nullable()).nullish(),
  "targetSetting": z.record(z.string(), z.string().nullable()).nullish(),
});

const MigrateSqlServerSqlDbSyncTaskInputUpdate: z.ZodType = z.object({
  "sourceConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "targetConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "selectedDatabases": z.array(MigrateSqlServerSqlDbSyncDatabaseInputUpdate)
    .nullish(),
  "validationOptions": MigrationValidationOptionsUpdate.nullish(),
});

const MigrateSqlServerSqlDbSyncTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("Migrate.SqlServer.AzureSqlDb.Sync"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": MigrateSqlServerSqlDbSyncTaskInputUpdate.nullish(),
});

const MigrateMySqlAzureDbForMySqlSyncDatabaseInputUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "targetDatabaseName": z.string().nullish(),
  "migrationSetting": z.record(z.string(), z.string().nullable()).nullish(),
  "sourceSetting": z.record(z.string(), z.string().nullable()).nullish(),
  "targetSetting": z.record(z.string(), z.string().nullable()).nullish(),
  "tableMap": z.record(z.string(), z.string().nullable()).nullish(),
});

const MigrateMySqlAzureDbForMySqlSyncTaskInputUpdate: z.ZodType = z.object({
  "sourceConnectionInfo": MySqlConnectionInfoUpdate.nullish(),
  "targetConnectionInfo": MySqlConnectionInfoUpdate.nullish(),
  "selectedDatabases": z.array(
    MigrateMySqlAzureDbForMySqlSyncDatabaseInputUpdate,
  ).nullish(),
});

const MigrateMySqlAzureDbForMySqlSyncTaskPropertiesUpdate: z.ZodType = z.object(
  {
    "taskType": z.literal("Migrate.MySql.AzureDbForMySql.Sync"),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": MigrateMySqlAzureDbForMySqlSyncTaskInputUpdate.nullish(),
  },
);

const MigrateMySqlAzureDbForMySqlOfflineDatabaseInputUpdate: z.ZodType = z
  .object({
    "name": z.string().nullish(),
    "targetDatabaseName": z.string().nullish(),
    "tableMap": z.record(z.string(), z.string().nullable()).nullish(),
  });

const MigrateMySqlAzureDbForMySqlOfflineTaskInputUpdate: z.ZodType = z.object({
  "sourceConnectionInfo": MySqlConnectionInfoUpdate.nullish(),
  "targetConnectionInfo": MySqlConnectionInfoUpdate.nullish(),
  "selectedDatabases": z.array(
    MigrateMySqlAzureDbForMySqlOfflineDatabaseInputUpdate,
  ).nullish(),
  "makeSourceServerReadOnly": z.boolean().nullish(),
  "startedOn": z.string().nullish(),
  "optionalAgentSettings": z.record(z.string(), z.string().nullable())
    .nullish(),
  "encryptedKeyForSecureFields": z.string().nullish(),
});

const MigrateMySqlAzureDbForMySqlOfflineTaskPropertiesUpdate: z.ZodType = z
  .object({
    "taskType": z.literal("Migrate.MySql.AzureDbForMySql"),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": MigrateMySqlAzureDbForMySqlOfflineTaskInputUpdate.nullish(),
    "isCloneable": z.boolean().nullish(),
    "taskId": z.string().nullish(),
  });

const MigratePostgreSqlAzureDbForPostgreSqlSyncDatabaseTableInputUpdate:
  z.ZodType = z.object({
    "name": z.string().nullish(),
  });

const MigratePostgreSqlAzureDbForPostgreSqlSyncDatabaseInputUpdate: z.ZodType =
  z.object({
    "name": z.string().nullish(),
    "targetDatabaseName": z.string().nullish(),
    "migrationSetting": z.record(z.string(), z.unknown().nullable()).nullish(),
    "sourceSetting": z.record(z.string(), z.string().nullable()).nullish(),
    "targetSetting": z.record(z.string(), z.string().nullable()).nullish(),
    "selectedTables": z.array(
      MigratePostgreSqlAzureDbForPostgreSqlSyncDatabaseTableInputUpdate,
    ).nullish(),
  });

const MigratePostgreSqlAzureDbForPostgreSqlSyncTaskInputUpdate: z.ZodType = z
  .object({
    "selectedDatabases": z.array(
      MigratePostgreSqlAzureDbForPostgreSqlSyncDatabaseInputUpdate,
    ).nullish(),
    "targetConnectionInfo": PostgreSqlConnectionInfoUpdate.nullish(),
    "sourceConnectionInfo": PostgreSqlConnectionInfoUpdate.nullish(),
    "encryptedKeyForSecureFields": z.string().nullish(),
  });

const MigratePostgreSqlAzureDbForPostgreSqlSyncTaskPropertiesUpdate: z.ZodType =
  z.object({
    "taskType": z.literal("Migrate.PostgreSql.AzureDbForPostgreSql.SyncV2"),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": MigratePostgreSqlAzureDbForPostgreSqlSyncTaskInputUpdate.nullish(),
    "taskId": z.string().nullish(),
    "createdOn": z.string().nullish(),
    "isCloneable": z.boolean().nullish(),
  });

const MigrateOracleAzureDbPostgreSqlSyncDatabaseInputUpdate: z.ZodType = z
  .object({
    "caseManipulation": z.string().nullish(),
    "name": z.string().nullish(),
    "schemaName": z.string().nullish(),
    "tableMap": z.record(z.string(), z.string().nullable()).nullish(),
    "targetDatabaseName": z.string().nullish(),
    "migrationSetting": z.record(z.string(), z.string().nullable()).nullish(),
    "sourceSetting": z.record(z.string(), z.string().nullable()).nullish(),
    "targetSetting": z.record(z.string(), z.string().nullable()).nullish(),
  });

const MigrateOracleAzureDbPostgreSqlSyncTaskInputUpdate: z.ZodType = z.object({
  "selectedDatabases": z.array(
    MigrateOracleAzureDbPostgreSqlSyncDatabaseInputUpdate,
  ).nullish(),
  "targetConnectionInfo": PostgreSqlConnectionInfoUpdate.nullish(),
  "sourceConnectionInfo": OracleConnectionInfoUpdate.nullish(),
});

const MigrateOracleAzureDbForPostgreSqlSyncTaskPropertiesUpdate: z.ZodType = z
  .object({
    "taskType": z.literal("Migrate.Oracle.AzureDbForPostgreSql.Sync"),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": MigrateOracleAzureDbPostgreSqlSyncTaskInputUpdate.nullish(),
  });

const ValidateSyncMigrationInputSqlServerTaskInputUpdate: z.ZodType = z.object({
  "sourceConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "targetConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "selectedDatabases": z.array(MigrateSqlServerSqlDbSyncDatabaseInputUpdate)
    .nullish(),
});

const ValidateMigrationInputSqlServerSqlDbSyncTaskPropertiesUpdate: z.ZodType =
  z.object({
    "taskType": z.literal("ValidateMigrationInput.SqlServer.SqlDb.Sync"),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": ValidateSyncMigrationInputSqlServerTaskInputUpdate.nullish(),
  });

const ValidateMigrationInputSqlServerSqlMITaskInputUpdate: z.ZodType = z.object(
  {
    "sourceConnectionInfo": SqlConnectionInfoUpdate.nullish(),
    "targetConnectionInfo": SqlConnectionInfoUpdate.nullish(),
    "selectedDatabases": z.array(MigrateSqlServerSqlMIDatabaseInputUpdate)
      .nullish(),
    "selectedLogins": z.array(z.string()).nullish(),
    "backupFileShare": FileShareUpdate.nullish(),
    "backupBlobShare": BlobShareUpdate.nullish(),
    "backupMode": z.string().nullish(),
  },
);

const ValidateMigrationInputSqlServerSqlMITaskPropertiesUpdate: z.ZodType = z
  .object({
    "taskType": z.literal("ValidateMigrationInput.SqlServer.AzureSqlDbMI"),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": ValidateMigrationInputSqlServerSqlMITaskInputUpdate.nullish(),
  });

const ValidateMigrationInputSqlServerSqlMISyncTaskInputUpdate: z.ZodType = z
  .object({
    "selectedDatabases": z.array(MigrateSqlServerSqlMIDatabaseInputUpdate)
      .nullish(),
    "backupFileShare": FileShareUpdate.nullish(),
    "storageResourceId": z.string().nullish(),
    "sourceConnectionInfo": SqlConnectionInfoUpdate.nullish(),
    "targetConnectionInfo": MiSqlConnectionInfoUpdate.nullish(),
    "azureApp": AzureActiveDirectoryAppUpdate.nullish(),
  });

const ValidateMigrationInputSqlServerSqlMISyncTaskPropertiesUpdate: z.ZodType =
  z.object({
    "taskType": z.literal(
      "ValidateMigrationInput.SqlServer.AzureSqlDbMI.Sync.LRS",
    ),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": ValidateMigrationInputSqlServerSqlMISyncTaskInputUpdate.nullish(),
  });

const ValidateMongoDbTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("Validate.MongoDb"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": MongoDbMigrationSettingsUpdate.nullish(),
});

const ValidateOracleAzureDbForPostgreSqlSyncTaskPropertiesUpdate: z.ZodType = z
  .object({
    "taskType": z.literal("Validate.Oracle.AzureDbPostgreSql.Sync"),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
    "input": MigrateOracleAzureDbPostgreSqlSyncTaskInputUpdate.nullish(),
  });

const SelectedCertificateInputUpdate: z.ZodType = z.object({
  "certificateName": z.string().nullish(),
  "password": z.string().nullish(),
});

const GetTdeCertificatesSqlTaskInputUpdate: z.ZodType = z.object({
  "connectionInfo": SqlConnectionInfoUpdate.nullish(),
  "backupFileShare": FileShareUpdate.nullish(),
  "selectedCertificates": z.array(SelectedCertificateInputUpdate).nullish(),
});

const GetTdeCertificatesSqlTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("GetTDECertificates.Sql"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": GetTdeCertificatesSqlTaskInputUpdate.nullish(),
});

const SsisMigrationInfoUpdate: z.ZodType = z.object({
  "ssisStoreType": z.string().nullish(),
  "projectOverwriteOption": z.string().nullish(),
  "environmentOverwriteOption": z.string().nullish(),
});

const MigrateSsisTaskInputUpdate: z.ZodType = z.object({
  "sourceConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "targetConnectionInfo": SqlConnectionInfoUpdate.nullish(),
  "ssisMigrationInfo": SsisMigrationInfoUpdate.nullish(),
});

const MigrateSsisTaskPropertiesUpdate: z.ZodType = z.object({
  "taskType": z.literal("Migrate.Ssis"),
  "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  "input": MigrateSsisTaskInputUpdate.nullish(),
});

const ProjectTaskPropertiesUpdate: z.ZodType = z.union([
  MigrateSchemaSqlServerSqlDbTaskPropertiesUpdate,
  CheckOCIDriverTaskPropertiesUpdate,
  UploadOCIDriverTaskPropertiesUpdate,
  InstallOCIDriverTaskPropertiesUpdate,
  ConnectToMongoDbTaskPropertiesUpdate,
  ConnectToSourceSqlServerTaskPropertiesUpdate,
  ConnectToSourceSqlServerSyncTaskPropertiesUpdate,
  ConnectToSourcePostgreSqlSyncTaskPropertiesUpdate,
  ConnectToSourceMySqlTaskPropertiesUpdate,
  ConnectToSourceOracleSyncTaskPropertiesUpdate,
  ConnectToTargetSqlDbTaskPropertiesUpdate,
  ConnectToTargetSqlSqlDbSyncTaskPropertiesUpdate,
  ConnectToTargetAzureDbForPostgreSqlSyncTaskPropertiesUpdate,
  ConnectToTargetOracleAzureDbForPostgreSqlSyncTaskPropertiesUpdate,
  GetUserTablesSqlTaskPropertiesUpdate,
  GetUserTablesSqlSyncTaskPropertiesUpdate,
  GetUserTablesOracleTaskPropertiesUpdate,
  GetUserTablesPostgreSqlTaskPropertiesUpdate,
  GetUserTablesMySqlTaskPropertiesUpdate,
  ConnectToTargetSqlMITaskPropertiesUpdate,
  ConnectToTargetSqlMISyncTaskPropertiesUpdate,
  ConnectToTargetAzureDbForMySqlTaskPropertiesUpdate,
  MigrateMongoDbTaskPropertiesUpdate,
  MigrateSqlServerSqlMITaskPropertiesUpdate,
  MigrateSqlServerSqlMISyncTaskPropertiesUpdate,
  MigrateSqlServerSqlDbTaskPropertiesUpdate,
  MigrateSqlServerSqlDbSyncTaskPropertiesUpdate,
  MigrateMySqlAzureDbForMySqlSyncTaskPropertiesUpdate,
  MigrateMySqlAzureDbForMySqlOfflineTaskPropertiesUpdate,
  MigratePostgreSqlAzureDbForPostgreSqlSyncTaskPropertiesUpdate,
  MigrateOracleAzureDbForPostgreSqlSyncTaskPropertiesUpdate,
  ValidateMigrationInputSqlServerSqlDbSyncTaskPropertiesUpdate,
  ValidateMigrationInputSqlServerSqlMITaskPropertiesUpdate,
  ValidateMigrationInputSqlServerSqlMISyncTaskPropertiesUpdate,
  ValidateMongoDbTaskPropertiesUpdate,
  ValidateOracleAzureDbForPostgreSqlSyncTaskPropertiesUpdate,
  GetTdeCertificatesSqlTaskPropertiesUpdate,
  MigrateSsisTaskPropertiesUpdate,
  z.object({
    "taskType": z.string().nullish(),
    "clientData": z.record(z.string(), z.string().nullable()).nullish(),
  }),
]);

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

const ODataError: z.ZodType = z.looseObject({
  "code": z.string().describe(
    "The machine-readable description of the error, such as 'InvalidRequest' or 'InternalServerError'",
  ).nullish(),
  "message": z.string().describe("The human-readable description of the error")
    .nullish(),
  "details": z.array(z.lazy(() => ODataError)).describe(
    "Inner errors that caused this error",
  ).nullish(),
});

const CommandProperties: z.ZodType = z.looseObject({
  "commandType": z.string().describe("Command type.").nullish(),
  "errors": z.array(ODataError).describe(
    "Array of errors. This is ignored if submitted.",
  ).nullish(),
  "state": z.string().describe(
    "The state of the command. This is ignored if submitted.",
  ).nullish(),
});

const ProjectTaskProperties: z.ZodType = z.looseObject({
  "taskType": z.string().describe("Task type.").nullish(),
  "errors": z.array(ODataError).describe(
    "Array of errors. This is ignored if submitted.",
  ).nullish(),
  "state": z.string().describe(
    "The state of the task. This is ignored if submitted.",
  ).nullish(),
  "commands": z.array(CommandProperties).describe(
    "Array of command properties.",
  ).nullish(),
  "clientData": z.record(z.string(), z.string().nullable()).describe(
    "Key value pairs of client data to attach meta data information to task",
  ).nullish(),
});

const ProjectTask: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Task").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ProjectTaskProperties.describe("Custom task properties")
    .nullish(),
  "etag": z.string().describe(
    "HTTP strong entity tag value. This is ignored if submitted.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ProjectTaskPropertiesCreate.nullish(),
  "etag": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ProjectTaskPropertiesUpdate.nullish(),
  "etag": z.string().nullish(),
});

const REQUIRED: string[] = [];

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
  "groupName": z.string().describe("Path parameter groupName.").optional(),
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "name": z.string().describe(
    "Name of the service-project-task (path parameter taskName).",
  ).optional(),
  "properties": ProjectTaskPropertiesInput.describe("Custom task properties")
    .nullish(),
  "etag": z.string().describe(
    "HTTP strong entity tag value. This is ignored if submitted.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataMigration/services/projects/tasks. Registered at `@swamp/azure/datamigration/service-project-task`. */
export const model = {
  type: "@swamp/azure/datamigration/service-project-task",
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
        "Microsoft.DataMigration/services/projects/tasks as last read from Azure",
      schema: ProjectTask,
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
        "A service-project-task found by list, named from its ARM ID",
      schema: ProjectTask,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the service-project-task, or converge it to the definition (PUT is idempotent).",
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
        "The tasks resource is a nested, proxy-only resource representing work performed by a DMS (classic) instance. The GET method retrieves information about a task.",
      arguments: z.object({
        "$expand": z.string().describe("Expand the response").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-project-task is gone.",
      arguments: z.object({
        "$expand": z.string().describe("Expand the response").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "The tasks resource is a nested, proxy-only resource representing work performed by a DMS (classic) instance. The PATCH method updates an existing task, but since tasks have no mutable custom properties, there is little reason to do so.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "The tasks resource is a nested, proxy-only resource representing work performed by a DMS (classic) instance. The DELETE method deletes a task, canceling it first if it's running.",
      arguments: z.object({
        "deleteRunningTasks": z.boolean().describe(
          "Delete the resource even if it contains running tasks",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List service-project-task resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "taskType": z.string().describe("Filter tasks by task type").optional(),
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
    "cancel": {
      description:
        "The tasks resource is a nested, proxy-only resource representing work performed by a DMS (classic) instance. This method cancels a task if it's currently queued or running.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "command": {
      description:
        "The tasks resource is a nested, proxy-only resource representing work performed by a DMS (classic) instance. This method executes a command on a running task.",
      arguments: z.object({
        "commandType": z.union([
          z.string(),
          z.literal("Migrate.Sync.Complete.Database"),
          z.literal("Migrate.SqlServer.AzureDbSqlMi.Complete"),
          z.literal("cancel"),
          z.literal("finish"),
          z.literal("restart"),
        ]).describe(
          "Command type. Known values: Migrate.Sync.Complete.Database, Migrate.SqlServer.AzureDbSqlMi.Complete, cancel, finish, restart.",
        ).nullish(),
        "input": z.object({
          "databaseName": z.string().describe("Name of database").nullish(),
          "commitTimeStamp": z.string().describe("Time stamp to complete")
            .nullish(),
          "sourceDatabaseName": z.string().describe(
            "Name of managed instance database",
          ).nullish(),
          "objectName": z.string().describe(
            "The qualified name of a database or collection to act upon, or null to act upon the entire migration",
          ).nullish(),
          "immediate": z.boolean().describe(
            "If true, replication for the affected objects will be stopped immediately. If false, the migrator will finish replaying queued events before finishing the replication.",
          ).nullish(),
        }).describe("Command input").nullish(),
        "commandId": z.string().describe("Command id").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["command"], "command", args, true),
    },
  },
};
