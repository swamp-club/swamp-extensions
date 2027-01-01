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

// Auto-generated extension model for @swamp/azure/azurearcdata/sql-server-instance-database
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureArcData/sqlServerInstances/databases.
 *
 * Arc Sql Server database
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/databases/{databaseName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/databases/{databaseName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/databases/{databaseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/databases/{databaseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/databases",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureArcData",
    "resourceType": "sqlServerInstances/databases",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/databases/{databaseName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "sqlServerInstanceName": "sqlServerInstanceName",
      "databaseName": "name",
    },
    "knownApiVersions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-03-01-preview",
        null,
      ],
      [
        "tags",
        "2024-01-01",
        null,
      ],
      [
        "location",
        "2024-01-01",
        null,
      ],
      [
        "properties",
        "2024-01-01",
        null,
      ],
      [
        "properties.collationName",
        "2024-01-01",
        null,
      ],
      [
        "properties.databaseCreationDate",
        "2024-01-01",
        null,
      ],
      [
        "properties.compatibilityLevel",
        "2024-01-01",
        null,
      ],
      [
        "properties.sizeMB",
        "2024-01-01",
        null,
      ],
      [
        "properties.logFileSizeMB",
        "2026-01-01",
        null,
      ],
      [
        "properties.dataFileSizeMB",
        "2026-01-01",
        null,
      ],
      [
        "properties.spaceAvailableMB",
        "2024-01-01",
        null,
      ],
      [
        "properties.state",
        "2024-01-01",
        null,
      ],
      [
        "properties.isReadOnly",
        "2024-01-01",
        null,
      ],
      [
        "properties.recoveryMode",
        "2024-01-01",
        null,
      ],
      [
        "properties.databaseOptions",
        "2024-01-01",
        null,
      ],
      [
        "properties.databaseOptions.isAutoCloseOn",
        "2024-01-01",
        null,
      ],
      [
        "properties.databaseOptions.isAutoShrinkOn",
        "2024-01-01",
        null,
      ],
      [
        "properties.databaseOptions.isAutoCreateStatsOn",
        "2024-01-01",
        null,
      ],
      [
        "properties.databaseOptions.isAutoUpdateStatsOn",
        "2024-01-01",
        null,
      ],
      [
        "properties.databaseOptions.isRemoteDataArchiveEnabled",
        "2024-01-01",
        null,
      ],
      [
        "properties.databaseOptions.isMemoryOptimizationEnabled",
        "2024-01-01",
        null,
      ],
      [
        "properties.databaseOptions.isEncrypted",
        "2024-01-01",
        null,
      ],
      [
        "properties.databaseOptions.isTrustworthyOn",
        "2024-01-01",
        null,
      ],
      [
        "properties.databaseOptions.isHekatonFilesOn",
        "2026-01-01",
        null,
      ],
      [
        "properties.databaseOptions.numberOfHekatonFiles",
        "2026-01-01",
        null,
      ],
      [
        "properties.backupInformation",
        "2024-01-01",
        null,
      ],
      [
        "properties.backupInformation.lastFullBackup",
        "2024-01-01",
        null,
      ],
      [
        "properties.backupInformation.lastLogBackup",
        "2024-01-01",
        null,
      ],
      [
        "properties.backupPolicy",
        "2024-01-01",
        null,
      ],
      [
        "properties.backupPolicy.retentionPeriodDays",
        "2024-01-01",
        null,
      ],
      [
        "properties.backupPolicy.fullBackupDays",
        "2024-01-01",
        null,
      ],
      [
        "properties.backupPolicy.differentialBackupHours",
        "2024-01-01",
        null,
      ],
      [
        "properties.backupPolicy.transactionLogBackupMinutes",
        "2024-01-01",
        null,
      ],
      [
        "properties.createMode",
        "2024-01-01",
        null,
      ],
      [
        "properties.sourceDatabaseId",
        "2024-01-01",
        null,
      ],
      [
        "properties.restorePointInTime",
        "2024-01-01",
        null,
      ],
      [
        "properties.migration",
        "2026-01-01",
        null,
      ],
      [
        "properties.migration.assessment",
        "2026-01-01",
        null,
      ],
      [
        "properties.migration.jobs",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties.migration.jobs[].migrationTrackingId",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties.migration.jobs[].migrationMode",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties.migration.jobs[].initiatedFrom",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties.migration.jobs[].status",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties.migration.jobs[].lastError",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties.migration.jobs[].targetType",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties.migration.jobs[].targetResourceId",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties.migration.jobs[].startTime",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties.migration.jobs[].endTime",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties.migration.jobs[].additionalAttributes",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties.migration.jobs[].additionalAttributes[].keyName",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties.migration.jobs[].additionalAttributes[].keyValue",
        "2026-03-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SqlServerDatabaseResourcePropertiesDatabaseOptionsInput = z.object({
  "isAutoCloseOn": z.boolean().nullish(),
  "isAutoShrinkOn": z.boolean().nullish(),
  "isAutoCreateStatsOn": z.boolean().nullish(),
  "isAutoUpdateStatsOn": z.boolean().nullish(),
  "isRemoteDataArchiveEnabled": z.boolean().nullish(),
  "isMemoryOptimizationEnabled": z.boolean().nullish(),
  "isEncrypted": z.boolean().nullish(),
  "isTrustworthyOn": z.boolean().nullish(),
  "isHekatonFilesOn": z.boolean().describe(
    "Whether the database uses the In-Memory OLTP feature for storing in-memory objects.",
  ).nullish(),
  "numberOfHekatonFiles": z.number().int().describe(
    "How many Hekaton files the DB has on disk, if it uses in-memory OLTP objects.",
  ).nullish(),
});

const SqlServerDatabaseResourcePropertiesBackupInformationInput = z.object({
  "lastFullBackup": z.string().describe("Date time of last full backup.")
    .nullish(),
  "lastLogBackup": z.string().describe("Date time of last log backup.")
    .nullish(),
});

const BackupPolicyInput = z.object({
  "retentionPeriodDays": z.number().int().describe(
    "The retention period for all the databases in this managed instance.",
  ).nullish(),
  "fullBackupDays": z.number().int().describe(
    "The value indicating days between full backups.",
  ).nullish(),
  "differentialBackupHours": z.number().describe(
    "The differential backup interval in hours.",
  ).nullish(),
  "transactionLogBackupMinutes": z.number().int().describe(
    "The value indicating minutes between transaction log backups.",
  ).nullish(),
});

const DataBaseMigrationAssessmentInput = z.object({});

const AdditionalMigrationJobAttributesInput = z.object({
  "keyName": z.string().describe("Unique attribute name.").nullish(),
  "keyValue": z.string().describe("Attribute value.").nullish(),
});

const DatabaseMigrationJobsItemInput = z.object({
  "migrationTrackingId": z.string().describe(
    "Reference identifier for tracking purposes/optional link to system initiating this migration. e.g. Arc MI link job id, DMS resource id.",
  ).nullish(),
  "migrationMode": z.string().describe(
    "Mode/type of migration. Known values: LogShipping, MILink, Logical, Other, Unknown.",
  ).nullish(),
  "initiatedFrom": z.string().describe(
    "To indicate the client from which the migration is initiated from e.g. Azure Arc, DMS-Azure Portal/PS/CLI for additional tracking. Known values: Azure Arc, ADS, SSMS, SSMA, DMS-Portal, DMS-PS, DMS-CLI, DMS-SDK, Other.",
  ).nullish(),
  "status": z.string().describe(
    "Status of the migration job. Known values: NotStarted, InProgress, InProgressWithWarnings, Cancelled, Failed, Successful, Unknown.",
  ).nullish(),
  "lastError": z.string().describe(
    "Last error if any associated with this migration job.",
  ).nullish(),
  "targetType": z.string().describe(
    "Type of target in Azure this database is being migrated to. Known values: AzureSqlDatabase, AzureSqlManagedInstance, AzureSqlVirtualMachine.",
  ).nullish(),
  "targetResourceId": z.string().describe(
    "Resource Id of the target SQL resource for this migration job.",
  ).nullish(),
  "startTime": z.string().describe("Time when migration job was started.")
    .nullish(),
  "endTime": z.string().describe(
    "Time when migration job reached terminal state.",
  ).nullish(),
  "additionalAttributes": z.array(AdditionalMigrationJobAttributesInput)
    .nullish(),
});

const DataBaseMigrationInput = z.object({
  "assessment": DataBaseMigrationAssessmentInput.describe(
    "Migration assessments related configuration.",
  ).nullish(),
  "jobs": z.array(DatabaseMigrationJobsItemInput).describe(
    "Migration jobs/actual data movement/data migrations associated with this database related information.",
  ).nullish(),
});

const SqlServerDatabaseResourcePropertiesInput = z.object({
  "collationName": z.string().describe(
    "Collation of the database. Set at create; cannot change.",
  ).nullish(),
  "databaseCreationDate": z.string().describe("Creation date of the database.")
    .nullish(),
  "compatibilityLevel": z.number().int().describe(
    "Compatibility level of the database",
  ).nullish(),
  "sizeMB": z.number().describe("Size of the database.").nullish(),
  "logFileSizeMB": z.number().describe(
    "Total size in MB for the log (ldf) files for this database.",
  ).nullish(),
  "dataFileSizeMB": z.number().describe(
    "Total size in MB for the data (mdf and ndf) files for this database.",
  ).nullish(),
  "spaceAvailableMB": z.number().describe("Space left of the database.")
    .nullish(),
  "state": z.string().describe(
    "State of the database. Known values: Online, Restoring, Recovering, RecoveryPending, Suspect, Emergency, Offline, Copying, OfflineSecondary.",
  ).nullish(),
  "isReadOnly": z.boolean().describe(
    "Whether the database is read only or not.",
  ).nullish(),
  "recoveryMode": z.string().describe(
    "Status of the database. Known values: Full, Bulk-logged, Simple.",
  ).nullish(),
  "databaseOptions": SqlServerDatabaseResourcePropertiesDatabaseOptionsInput
    .describe("List of features that are enabled for the database").nullish(),
  "backupInformation": SqlServerDatabaseResourcePropertiesBackupInformationInput
    .nullish(),
  "backupPolicy": BackupPolicyInput.describe(
    "The backup profile for the SQL server.",
  ).nullish(),
  "createMode": z.string().describe(
    "Database create mode. PointInTimeRestore: Create a database by restoring a point in time backup of an existing database. sourceDatabaseId and restorePointInTime must be specified. Known values: Default, PointInTimeRestore.",
  ).nullish(),
  "sourceDatabaseId": z.string().describe(
    "The name of the source database associated with create operation of this database.",
  ).nullish(),
  "restorePointInTime": z.string().describe(
    "Conditional. If createMode is PointInTimeRestore, this value is required. Specifies the point in time (ISO8601 format) of the source database that will be restored to create the new database.",
  ).nullish(),
  "migration": DataBaseMigrationInput.describe(
    "Migration related configuration.",
  ).nullish(),
});

const SqlServerDatabaseResourcePropertiesDatabaseOptionsCreate: z.ZodType = z
  .object({
    "isAutoCloseOn": z.boolean().nullish(),
    "isAutoShrinkOn": z.boolean().nullish(),
    "isAutoCreateStatsOn": z.boolean().nullish(),
    "isAutoUpdateStatsOn": z.boolean().nullish(),
    "isRemoteDataArchiveEnabled": z.boolean().nullish(),
    "isMemoryOptimizationEnabled": z.boolean().nullish(),
    "isEncrypted": z.boolean().nullish(),
    "isTrustworthyOn": z.boolean().nullish(),
    "isHekatonFilesOn": z.boolean().nullish(),
    "numberOfHekatonFiles": z.number().int().nullish(),
  });

const SqlServerDatabaseResourcePropertiesBackupInformationCreate: z.ZodType = z
  .object({
    "lastFullBackup": z.string().nullish(),
    "lastLogBackup": z.string().nullish(),
  });

const BackupPolicyCreate: z.ZodType = z.object({
  "retentionPeriodDays": z.number().int().nullish(),
  "fullBackupDays": z.number().int().nullish(),
  "differentialBackupHours": z.number().nullish(),
  "transactionLogBackupMinutes": z.number().int().nullish(),
});

const DataBaseMigrationAssessmentCreate: z.ZodType = z.object({});

const AdditionalMigrationJobAttributesCreate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "keyValue": z.string().nullish(),
});

const DatabaseMigrationJobsItemCreate: z.ZodType = z.object({
  "migrationTrackingId": z.string().nullish(),
  "migrationMode": z.string().nullish(),
  "initiatedFrom": z.string().nullish(),
  "status": z.string().nullish(),
  "lastError": z.string().nullish(),
  "targetType": z.string().nullish(),
  "targetResourceId": z.string().nullish(),
  "startTime": z.string().nullish(),
  "endTime": z.string().nullish(),
  "additionalAttributes": z.array(AdditionalMigrationJobAttributesCreate)
    .nullish(),
});

const DataBaseMigrationCreate: z.ZodType = z.object({
  "assessment": DataBaseMigrationAssessmentCreate.nullish(),
  "jobs": z.array(DatabaseMigrationJobsItemCreate).nullish(),
});

const SqlServerDatabaseResourcePropertiesCreate: z.ZodType = z.object({
  "collationName": z.string().nullish(),
  "databaseCreationDate": z.string().nullish(),
  "compatibilityLevel": z.number().int().nullish(),
  "sizeMB": z.number().nullish(),
  "logFileSizeMB": z.number().nullish(),
  "dataFileSizeMB": z.number().nullish(),
  "spaceAvailableMB": z.number().nullish(),
  "state": z.string().nullish(),
  "isReadOnly": z.boolean().nullish(),
  "recoveryMode": z.string().nullish(),
  "databaseOptions": SqlServerDatabaseResourcePropertiesDatabaseOptionsCreate
    .nullish(),
  "backupInformation":
    SqlServerDatabaseResourcePropertiesBackupInformationCreate.nullish(),
  "backupPolicy": BackupPolicyCreate.nullish(),
  "createMode": z.string().nullish(),
  "sourceDatabaseId": z.string().nullish(),
  "restorePointInTime": z.string().nullish(),
  "migration": DataBaseMigrationCreate.nullish(),
});

const SqlServerDatabaseResourcePropertiesDatabaseOptionsUpdate: z.ZodType = z
  .object({
    "isAutoCloseOn": z.boolean().nullish(),
    "isAutoShrinkOn": z.boolean().nullish(),
    "isAutoCreateStatsOn": z.boolean().nullish(),
    "isAutoUpdateStatsOn": z.boolean().nullish(),
    "isRemoteDataArchiveEnabled": z.boolean().nullish(),
    "isMemoryOptimizationEnabled": z.boolean().nullish(),
    "isEncrypted": z.boolean().nullish(),
    "isTrustworthyOn": z.boolean().nullish(),
    "isHekatonFilesOn": z.boolean().nullish(),
    "numberOfHekatonFiles": z.number().int().nullish(),
  });

const SqlServerDatabaseResourcePropertiesBackupInformationUpdate: z.ZodType = z
  .object({
    "lastFullBackup": z.string().nullish(),
    "lastLogBackup": z.string().nullish(),
  });

const BackupPolicyUpdate: z.ZodType = z.object({
  "retentionPeriodDays": z.number().int().nullish(),
  "fullBackupDays": z.number().int().nullish(),
  "differentialBackupHours": z.number().nullish(),
  "transactionLogBackupMinutes": z.number().int().nullish(),
});

const DataBaseMigrationAssessmentUpdate: z.ZodType = z.object({});

const AdditionalMigrationJobAttributesUpdate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "keyValue": z.string().nullish(),
});

const DatabaseMigrationJobsItemUpdate: z.ZodType = z.object({
  "migrationTrackingId": z.string().nullish(),
  "migrationMode": z.string().nullish(),
  "initiatedFrom": z.string().nullish(),
  "status": z.string().nullish(),
  "lastError": z.string().nullish(),
  "targetType": z.string().nullish(),
  "targetResourceId": z.string().nullish(),
  "startTime": z.string().nullish(),
  "endTime": z.string().nullish(),
  "additionalAttributes": z.array(AdditionalMigrationJobAttributesUpdate)
    .nullish(),
});

const DataBaseMigrationUpdate: z.ZodType = z.object({
  "assessment": DataBaseMigrationAssessmentUpdate.nullish(),
  "jobs": z.array(DatabaseMigrationJobsItemUpdate).nullish(),
});

const SqlServerDatabaseResourcePropertiesUpdate: z.ZodType = z.object({
  "databaseCreationDate": z.string().nullish(),
  "compatibilityLevel": z.number().int().nullish(),
  "sizeMB": z.number().nullish(),
  "logFileSizeMB": z.number().nullish(),
  "dataFileSizeMB": z.number().nullish(),
  "spaceAvailableMB": z.number().nullish(),
  "state": z.string().nullish(),
  "isReadOnly": z.boolean().nullish(),
  "recoveryMode": z.string().nullish(),
  "databaseOptions": SqlServerDatabaseResourcePropertiesDatabaseOptionsUpdate
    .nullish(),
  "backupInformation":
    SqlServerDatabaseResourcePropertiesBackupInformationUpdate.nullish(),
  "backupPolicy": BackupPolicyUpdate.nullish(),
  "createMode": z.string().nullish(),
  "sourceDatabaseId": z.string().nullish(),
  "restorePointInTime": z.string().nullish(),
  "migration": DataBaseMigrationUpdate.nullish(),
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

const SqlServerDatabaseResourcePropertiesDatabaseOptions = z.looseObject({
  "isAutoCloseOn": z.boolean().nullish(),
  "isAutoShrinkOn": z.boolean().nullish(),
  "isAutoCreateStatsOn": z.boolean().nullish(),
  "isAutoUpdateStatsOn": z.boolean().nullish(),
  "isRemoteDataArchiveEnabled": z.boolean().nullish(),
  "isMemoryOptimizationEnabled": z.boolean().nullish(),
  "isEncrypted": z.boolean().nullish(),
  "isTrustworthyOn": z.boolean().nullish(),
  "isHekatonFilesOn": z.boolean().describe(
    "Whether the database uses the In-Memory OLTP feature for storing in-memory objects.",
  ).nullish(),
  "numberOfHekatonFiles": z.number().int().describe(
    "How many Hekaton files the DB has on disk, if it uses in-memory OLTP objects.",
  ).nullish(),
});

const SqlServerDatabaseResourcePropertiesBackupInformation = z.looseObject({
  "lastFullBackup": z.string().describe("Date time of last full backup.")
    .nullish(),
  "lastLogBackup": z.string().describe("Date time of last log backup.")
    .nullish(),
});

const BackupPolicy = z.looseObject({
  "retentionPeriodDays": z.number().int().describe(
    "The retention period for all the databases in this managed instance.",
  ).nullish(),
  "fullBackupDays": z.number().int().describe(
    "The value indicating days between full backups.",
  ).nullish(),
  "differentialBackupHours": z.number().describe(
    "The differential backup interval in hours.",
  ).nullish(),
  "transactionLogBackupMinutes": z.number().int().describe(
    "The value indicating minutes between transaction log backups.",
  ).nullish(),
});

const DatabaseAssessmentsItem = z.looseObject({
  "appliesToMigrationTargetPlatform": z.string().nullish(),
  "featureId": z.string().nullish(),
  "issueCategory": z.string().nullish(),
  "moreInformation": z.string().nullish(),
});

const ImpactedObjectsInfo = z.looseObject({
  "featureId": z.string().describe(
    "Represents the feature id from https://learn.microsoft.com/en-us/data-migration/sql-server/database/assessment-rules?view=azuresql. OR https://learn.microsoft.com/en-us/data-migration/sql-server/managed-instance/assessment-rules?view=azuresql",
  ).nullish(),
  "numberImpacted": z.number().int().describe(
    "Represents the number of issues/warnings.",
  ).nullish(),
  "issueCategory": z.string().describe("Issue or Warning").nullish(),
});

const SkuRecommendationResultsMonthlyCost = z.looseObject({
  "computeCost": z.number().describe("Represents the Cost of Compute.")
    .nullish(),
  "storageCost": z.number().describe("Represents the Cost of Storage.")
    .nullish(),
  "iopsCost": z.number().describe("Represents the Cost of IOPS.").nullish(),
  "sqlLicenseCost": z.number().describe("Represents the Cost of SQL license.")
    .nullish(),
  "windowsLicenseCost": z.number().describe(
    "Represents the Cost of Windows license.",
  ).nullish(),
  "totalCost": z.number().describe("Represents the Total Cost.").nullish(),
});

const CostTypeValues = z.looseObject({
  "computeCost": z.number().describe("Represents the Cost of Compute.")
    .nullish(),
  "storageCost": z.number().describe("Represents the Cost of Storage.")
    .nullish(),
  "iopsCost": z.number().describe("Represents the Cost of IOPS.").nullish(),
});

const SkuRecommendationResultsMonthlyCostOptionItem = z.looseObject({
  "keyName": z.string().describe(
    "The unique combination of saving options for a price e.g. With1YearASPAndProd.",
  ).nullish(),
  "keyValue": CostTypeValues.describe("The Monthly cost of the particular SKU.")
    .nullish(),
});

const SkuRecommendationSummaryTargetSkuCategory = z.looseObject({
  "computeTier": z.string().describe("The compute tier of the target SKU.")
    .nullish(),
  "hardwareType": z.string().describe("The hardware type of the target SKU.")
    .nullish(),
  "sqlPurchasingModel": z.string().describe(
    "The SQL purchasing model of the target SKU.",
  ).nullish(),
  "sqlServiceTier": z.string().describe(
    "The SQL service tier of the target SKU.",
  ).nullish(),
  "zoneRedundancyAvailable": z.boolean().describe(
    "Indicates if zone redundancy is available for the target SKU.",
  ).nullish(),
});

const SkuRecommendationSummaryTargetSku = z.looseObject({
  "category": SkuRecommendationSummaryTargetSkuCategory.nullish(),
  "computeSize": z.number().int().describe("Compute Size in vCores.").nullish(),
  "storageMaxSizeInMb": z.number().describe(
    "max storage for this particular SKU, in MB.",
  ).nullish(),
  "predictedDataSizeInMb": z.number().describe(
    "The predicted data size in MB in Azure SQL, will impact the billing cost.",
  ).nullish(),
  "predictedLogSizeInMb": z.number().describe(
    "The predicted log size in MB in Azure SQL, will impact the billing cost.",
  ).nullish(),
  "maxStorageIops": z.number().describe(
    "The max storage IOPS in Azure SQL, will impact the billing cost.",
  ).nullish(),
  "maxThroughputMBps": z.number().describe(
    "The max throughput in Azure SQL, will impact the billing cost.",
  ).nullish(),
});

const SkuRecommendationSummary = z.looseObject({
  "numOfBlockerIssues": z.number().int().describe(
    "Number of blocker issues to fix before migrating this database to the target platform.",
  ).nullish(),
  "recommendationStatus": z.string().describe(
    "The target recommendation Status for this database.",
  ).nullish(),
  "impactedObjectsSummary": z.array(ImpactedObjectsInfo).nullish(),
  "monthlyCost": SkuRecommendationResultsMonthlyCost.describe(
    "The monthly cost of the particular SKU.",
  ).nullish(),
  "monthlyCostOptions": z.array(SkuRecommendationResultsMonthlyCostOptionItem)
    .describe(
      "The monthly cost for all different savings options applicable for the particular SKU.",
    ).nullish(),
  "targetSku": SkuRecommendationSummaryTargetSku.nullish(),
});

const TargetReadiness = z.looseObject({
  "azureSqlDatabase": SkuRecommendationSummary.describe(
    "The SKU recommendation summary.",
  ).nullish(),
  "azureSqlManagedInstance": SkuRecommendationSummary.describe(
    "The SKU recommendation summary.",
  ).nullish(),
  "azureSqlVirtualMachine": SkuRecommendationSummary.describe(
    "The SKU recommendation summary.",
  ).nullish(),
});

const DataBaseMigrationAssessment = z.looseObject({
  "assessmentUploadTime": z.string().describe(
    "The time when Migration Assessment Report upload was last performed.",
  ).nullish(),
  "targetRecommendationGenerationTime": z.string().describe(
    "The UTC timestamp in ISO 8601 format indicating when the latest target recommendations were generated for this database. This value is set as part of a successful RunTargetRecommendation job and is independent of when the migration readiness results were uploaded (assessmentUploadTime).",
  ).nullish(),
  "databaseAssessments": z.array(DatabaseAssessmentsItem).describe(
    "Issues and warnings impacting the migration of Database to particular Azure Migration Target.",
  ).nullish(),
  "targetReadiness": TargetReadiness.describe(
    "The target readiness for migration for this database.",
  ).nullish(),
});

const AdditionalMigrationJobAttributes = z.looseObject({
  "keyName": z.string().describe("Unique attribute name.").nullish(),
  "keyValue": z.string().describe("Attribute value.").nullish(),
});

const DatabaseMigrationJobsItem = z.looseObject({
  "migrationTrackingId": z.string().describe(
    "Reference identifier for tracking purposes/optional link to system initiating this migration. e.g. Arc MI link job id, DMS resource id.",
  ).nullish(),
  "migrationMode": z.string().describe("Mode/type of migration.").nullish(),
  "initiatedFrom": z.string().describe(
    "To indicate the client from which the migration is initiated from e.g. Azure Arc, DMS-Azure Portal/PS/CLI for additional tracking.",
  ).nullish(),
  "status": z.string().describe("Status of the migration job.").nullish(),
  "lastError": z.string().describe(
    "Last error if any associated with this migration job.",
  ).nullish(),
  "targetType": z.string().describe(
    "Type of target in Azure this database is being migrated to.",
  ).nullish(),
  "targetResourceId": z.string().describe(
    "Resource Id of the target SQL resource for this migration job.",
  ).nullish(),
  "startTime": z.string().describe("Time when migration job was started.")
    .nullish(),
  "endTime": z.string().describe(
    "Time when migration job reached terminal state.",
  ).nullish(),
  "additionalAttributes": z.array(AdditionalMigrationJobAttributes).nullish(),
});

const DataBaseMigration = z.looseObject({
  "assessment": DataBaseMigrationAssessment.describe(
    "Migration assessments related configuration.",
  ).nullish(),
  "jobs": z.array(DatabaseMigrationJobsItem).describe(
    "Migration jobs/actual data movement/data migrations associated with this database related information.",
  ).nullish(),
});

const SqlServerDatabaseResourceProperties = z.looseObject({
  "collationName": z.string().describe("Collation of the database.").nullish(),
  "databaseCreationDate": z.string().describe("Creation date of the database.")
    .nullish(),
  "compatibilityLevel": z.number().int().describe(
    "Compatibility level of the database",
  ).nullish(),
  "sizeMB": z.number().describe("Size of the database.").nullish(),
  "logFileSizeMB": z.number().describe(
    "Total size in MB for the log (ldf) files for this database.",
  ).nullish(),
  "dataFileSizeMB": z.number().describe(
    "Total size in MB for the data (mdf and ndf) files for this database.",
  ).nullish(),
  "spaceAvailableMB": z.number().describe("Space left of the database.")
    .nullish(),
  "state": z.string().describe("State of the database.").nullish(),
  "isReadOnly": z.boolean().describe(
    "Whether the database is read only or not.",
  ).nullish(),
  "recoveryMode": z.string().describe("Status of the database.").nullish(),
  "databaseOptions": SqlServerDatabaseResourcePropertiesDatabaseOptions
    .describe("List of features that are enabled for the database").nullish(),
  "backupInformation": SqlServerDatabaseResourcePropertiesBackupInformation
    .nullish(),
  "backupPolicy": BackupPolicy.describe(
    "The backup profile for the SQL server.",
  ).nullish(),
  "earliestRestoreDate": z.string().describe(
    "This records the earliest start date and time that restore is available for this database (ISO8601 format).",
  ).nullish(),
  "createMode": z.string().describe(
    "Database create mode. PointInTimeRestore: Create a database by restoring a point in time backup of an existing database. sourceDatabaseId and restorePointInTime must be specified.",
  ).nullish(),
  "sourceDatabaseId": z.string().describe(
    "The name of the source database associated with create operation of this database.",
  ).nullish(),
  "vmId": z.string().describe(
    "The unique ID of the hybrid machine that this resource belongs to.",
  ).nullish(),
  "restorePointInTime": z.string().describe(
    "Conditional. If createMode is PointInTimeRestore, this value is required. Specifies the point in time (ISO8601 format) of the source database that will be restored to create the new database.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the Arc-enabled SQL Server database resource.",
  ).nullish(),
  "lastDatabaseUploadTime": z.string().describe(
    "The time when last successful database upload was performed.",
  ).nullish(),
  "migration": DataBaseMigration.describe("Migration related configuration.")
    .nullish(),
});

const SqlServerDatabaseResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the database").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": SqlServerDatabaseResourceProperties.describe(
    "Properties of Arc Sql Server database",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SqlServerDatabaseResourcePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": SqlServerDatabaseResourcePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "sqlServerInstanceName": z.string().describe(
    "Path parameter sqlServerInstanceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the sql-server-instance-database (path parameter databaseName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": SqlServerDatabaseResourcePropertiesInput.describe(
    "Properties of Arc Sql Server database",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureArcData/sqlServerInstances/databases. Registered at `@swamp/azure/azurearcdata/sql-server-instance-database`. */
export const model = {
  type: "@swamp/azure/azurearcdata/sql-server-instance-database",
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
        "Microsoft.AzureArcData/sqlServerInstances/databases as last read from Azure",
      schema: SqlServerDatabaseResource,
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
        "A sql-server-instance-database found by list, named from its ARM ID",
      schema: SqlServerDatabaseResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the sql-server-instance-database, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves an Arc Sql Server database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the sql-server-instance-database is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an Arc Sql Server database resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List sql-server-instance-database resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
