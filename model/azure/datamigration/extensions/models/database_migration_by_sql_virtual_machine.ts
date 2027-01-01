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

// Auto-generated extension model for @swamp/azure/datamigration/database-migration-by-sql-virtual-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataMigration/databaseMigrations.
 *
 * Database Migration Resource for SQL Virtual Machine.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachines/{sqlVirtualMachineName}/providers/Microsoft.DataMigration/databaseMigrations/{targetDbName}",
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
      "2022-01-30-preview",
      "2021-10-30-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachines/{sqlVirtualMachineName}/providers/Microsoft.DataMigration/databaseMigrations/{targetDbName}",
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
      "2022-01-30-preview",
      "2021-10-30-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachines/{sqlVirtualMachineName}/providers/Microsoft.DataMigration/databaseMigrations/{targetDbName}",
    "lro": true,
    "query": [
      {
        "arg": "force",
        "wire": "force",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachines/{sqlVirtualMachineName}/providers/Microsoft.DataMigration/databaseMigrations/{targetDbName}/cancel",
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
      "2022-01-30-preview",
      "2021-10-30-preview",
    ],
  },
  "cutover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachines/{sqlVirtualMachineName}/providers/Microsoft.DataMigration/databaseMigrations/{targetDbName}/cutover",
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
      "2022-01-30-preview",
      "2021-10-30-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataMigration",
    "resourceType": "databaseMigrations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachines/{sqlVirtualMachineName}/providers/Microsoft.DataMigration/databaseMigrations/{targetDbName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "sqlVirtualMachineName": "sqlVirtualMachineName",
      "targetDbName": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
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
        "properties.backupConfiguration",
        "2025-06-30",
        null,
      ],
      [
        "properties.backupConfiguration.sourceLocation",
        "2025-06-30",
        null,
      ],
      [
        "properties.backupConfiguration.sourceLocation.fileShare",
        "2025-06-30",
        null,
      ],
      [
        "properties.backupConfiguration.sourceLocation.fileShare.path",
        "2025-06-30",
        null,
      ],
      [
        "properties.backupConfiguration.sourceLocation.fileShare.username",
        "2025-06-30",
        null,
      ],
      [
        "properties.backupConfiguration.sourceLocation.fileShare.password",
        "2025-06-30",
        null,
      ],
      [
        "properties.backupConfiguration.sourceLocation.azureBlob",
        "2025-06-30",
        null,
      ],
      [
        "properties.backupConfiguration.sourceLocation.azureBlob.authType",
        "2025-06-30",
        null,
      ],
      [
        "properties.backupConfiguration.sourceLocation.azureBlob.identity",
        "2025-06-30",
        null,
      ],
      [
        "properties.backupConfiguration.sourceLocation.azureBlob.identity.type",
        "2025-06-30",
        null,
      ],
      [
        "properties.backupConfiguration.sourceLocation.azureBlob.identity.userAssignedIdentities",
        "2025-06-30",
        null,
      ],
      [
        "properties.backupConfiguration.sourceLocation.azureBlob.storageAccountResourceId",
        "2025-06-30",
        null,
      ],
      [
        "properties.backupConfiguration.sourceLocation.azureBlob.accountKey",
        "2025-06-30",
        null,
      ],
      [
        "properties.backupConfiguration.sourceLocation.azureBlob.blobContainerName",
        "2025-06-30",
        null,
      ],
      [
        "properties.backupConfiguration.targetLocation",
        "2025-06-30",
        null,
      ],
      [
        "properties.backupConfiguration.targetLocation.storageAccountResourceId",
        "2025-06-30",
        null,
      ],
      [
        "properties.backupConfiguration.targetLocation.accountKey",
        "2025-06-30",
        null,
      ],
      [
        "properties.offlineConfiguration",
        "2025-06-30",
        null,
      ],
      [
        "properties.offlineConfiguration.offline",
        "2025-06-30",
        null,
      ],
      [
        "properties.offlineConfiguration.lastBackupName",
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

const SqlFileShareInput = z.object({
  "path": z.string().describe(
    "Location as SMB share or local drive where backups are placed.",
  ).nullish(),
  "username": z.string().describe(
    "Username to access the file share location for backups.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password for username to access file share location.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const AzureBlobInput = z.object({
  "authType": z.enum(["AccountKey", "ManagedIdentity"]).describe(
    "Authentication type used for accessing Azure Blob Storage.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "Identity details for authentication using a Managed Identity.",
  ).nullish(),
  "storageAccountResourceId": z.string().describe(
    "Resource Id of the storage account where backups are stored.",
  ).nullish(),
  "accountKey": z.string().meta({ sensitive: true }).describe(
    "Storage Account Key.",
  ).nullish(),
  "blobContainerName": z.string().describe(
    "Blob container name where backups are stored.",
  ).nullish(),
});

const SourceLocationInput = z.object({
  "fileShare": SqlFileShareInput.describe("Source File share.").nullish(),
  "azureBlob": AzureBlobInput.describe("Source Azure Blob.").nullish(),
});

const TargetLocationInput = z.object({
  "storageAccountResourceId": z.string().describe(
    "Resource Id of the storage account copying backups.",
  ).nullish(),
  "accountKey": z.string().describe("Storage Account Key.").nullish(),
});

const BackupConfigurationInput = z.object({
  "sourceLocation": SourceLocationInput.describe("Source location of backups.")
    .nullish(),
  "targetLocation": TargetLocationInput.describe(
    "Target location for copying backups.",
  ).nullish(),
});

const OfflineConfigurationInput = z.object({
  "offline": z.boolean().describe("Offline migration").nullish(),
  "lastBackupName": z.string().describe(
    "Last backup name for offline migration. This is optional for migrations from file share. If it is not provided, then the service will determine the last backup file name based on latest backup files present in file share.",
  ).nullish(),
});

const DatabaseMigrationPropertiesSqlVmInput = z.object({
  "kind": z.literal("SqlVm"),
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
  "backupConfiguration": BackupConfigurationInput.describe(
    "Backup configuration info.",
  ).nullish(),
  "offlineConfiguration": OfflineConfigurationInput.describe(
    "Offline configuration.",
  ).nullish(),
});

const SqlConnectionInformationCreate: z.ZodType = z.object({
  "dataSource": z.string().nullish(),
  "authentication": z.string().nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "encryptConnection": z.boolean().nullish(),
  "trustServerCertificate": z.boolean().nullish(),
});

const SqlFileShareCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const AzureBlobCreate: z.ZodType = z.object({
  "authType": z.string().nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "storageAccountResourceId": z.string().nullish(),
  "accountKey": z.string().nullish(),
  "blobContainerName": z.string().nullish(),
});

const SourceLocationCreate: z.ZodType = z.object({
  "fileShare": SqlFileShareCreate.nullish(),
  "azureBlob": AzureBlobCreate.nullish(),
});

const TargetLocationCreate: z.ZodType = z.object({
  "storageAccountResourceId": z.string().nullish(),
  "accountKey": z.string().nullish(),
});

const BackupConfigurationCreate: z.ZodType = z.object({
  "sourceLocation": SourceLocationCreate.nullish(),
  "targetLocation": TargetLocationCreate.nullish(),
});

const OfflineConfigurationCreate: z.ZodType = z.object({
  "offline": z.boolean().nullish(),
  "lastBackupName": z.string().nullish(),
});

const DatabaseMigrationPropertiesSqlVmCreate: z.ZodType = z.object({
  "kind": z.literal("SqlVm").nullish(),
  "scope": z.string().nullish(),
  "migrationService": z.string().nullish(),
  "migrationOperationId": z.string().nullish(),
  "provisioningError": z.string().nullish(),
  "sourceSqlConnection": SqlConnectionInformationCreate.nullish(),
  "sourceDatabaseName": z.string().nullish(),
  "targetDatabaseCollation": z.string().nullish(),
  "sqlServerInstanceId": z.string().nullish(),
  "backupConfiguration": BackupConfigurationCreate.nullish(),
  "offlineConfiguration": OfflineConfigurationCreate.nullish(),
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

const SqlBackupFileInfo = z.looseObject({
  "fileName": z.string().describe("File name.").nullish(),
  "status": z.string().describe(
    "Status of the file. (Initial, Uploading, Uploaded, Restoring, Restored or Skipped)",
  ).nullish(),
  "totalSize": z.number().int().describe("File size in bytes").nullish(),
  "dataRead": z.number().int().describe("Bytes read").nullish(),
  "dataWritten": z.number().int().describe("Bytes written").nullish(),
  "copyThroughput": z.number().describe("Copy throughput in KBps").nullish(),
  "copyDuration": z.number().int().describe("Copy Duration in seconds")
    .nullish(),
  "familySequenceNumber": z.number().int().describe(
    "Media family sequence number",
  ).nullish(),
});

const SqlBackupSetInfo = z.looseObject({
  "backupSetId": z.string().describe("Backup set id.").nullish(),
  "firstLSN": z.string().describe("First LSN of the backup set.").nullish(),
  "lastLSN": z.string().describe("Last LSN of the backup set.").nullish(),
  "backupType": z.string().describe("Backup type.").nullish(),
  "listOfBackupFiles": z.array(SqlBackupFileInfo).describe(
    "List of files in the backup set.",
  ).nullish(),
  "backupStartDate": z.string().describe("Backup start date.").nullish(),
  "backupFinishDate": z.string().describe("Backup end time.").nullish(),
  "isBackupRestored": z.boolean().describe(
    "Whether this backup set has been restored or not.",
  ).nullish(),
  "hasBackupChecksums": z.boolean().describe("Has Backup Checksums").nullish(),
  "familyCount": z.number().int().describe("Media family count").nullish(),
  "ignoreReasons": z.array(z.string()).describe(
    "The reasons why the backup set is ignored",
  ).nullish(),
});

const MigrationStatusDetails = z.looseObject({
  "migrationState": z.string().describe("Current State of Migration.")
    .nullish(),
  "fullBackupSetInfo": SqlBackupSetInfo.describe("Details of full backup set.")
    .nullish(),
  "lastRestoredBackupSetInfo": SqlBackupSetInfo.describe(
    "Last applied backup set information.",
  ).nullish(),
  "activeBackupSets": z.array(SqlBackupSetInfo).describe(
    "Backup sets that are currently active.",
  ).nullish(),
  "invalidFiles": z.array(z.string()).describe(
    "Files that are not valid backup files.",
  ).nullish(),
  "blobContainerName": z.string().describe("Name of blob container.").nullish(),
  "isFullBackupRestored": z.boolean().describe(
    "Whether full backup has been applied to the target database or not.",
  ).nullish(),
  "restoreBlockingReason": z.string().describe(
    "Restore blocking reason, if any",
  ).nullish(),
  "completeRestoreErrorMessage": z.string().describe(
    "Complete restore error message, if any",
  ).nullish(),
  "fileUploadBlockingErrors": z.array(z.string()).describe(
    "File upload blocking errors, if any.",
  ).nullish(),
  "currentRestoringFilename": z.string().describe(
    "File name that is currently being restored.",
  ).nullish(),
  "lastRestoredFilename": z.string().describe("Last restored file name.")
    .nullish(),
  "pendingLogBackupsCount": z.number().int().describe(
    "Total pending log backups.",
  ).nullish(),
});

const SqlFileShare = z.looseObject({
  "path": z.string().describe(
    "Location as SMB share or local drive where backups are placed.",
  ).nullish(),
  "username": z.string().describe(
    "Username to access the file share location for backups.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password for username to access file share location.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const AzureBlob = z.looseObject({
  "authType": z.string().describe(
    "Authentication type used for accessing Azure Blob Storage.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "Identity details for authentication using a Managed Identity.",
  ).nullish(),
  "storageAccountResourceId": z.string().describe(
    "Resource Id of the storage account where backups are stored.",
  ).nullish(),
  "accountKey": z.string().meta({ sensitive: true }).describe(
    "Storage Account Key.",
  ).nullish(),
  "blobContainerName": z.string().describe(
    "Blob container name where backups are stored.",
  ).nullish(),
});

const SourceLocation = z.looseObject({
  "fileShare": SqlFileShare.describe("Source File share.").nullish(),
  "azureBlob": AzureBlob.describe("Source Azure Blob.").nullish(),
  "fileStorageType": z.string().describe("Backup storage Type.").nullish(),
});

const TargetLocation = z.looseObject({
  "storageAccountResourceId": z.string().describe(
    "Resource Id of the storage account copying backups.",
  ).nullish(),
  "accountKey": z.string().describe("Storage Account Key.").nullish(),
});

const BackupConfiguration = z.looseObject({
  "sourceLocation": SourceLocation.describe("Source location of backups.")
    .nullish(),
  "targetLocation": TargetLocation.describe(
    "Target location for copying backups.",
  ).nullish(),
});

const OfflineConfiguration = z.looseObject({
  "offline": z.boolean().describe("Offline migration").nullish(),
  "lastBackupName": z.string().describe(
    "Last backup name for offline migration. This is optional for migrations from file share. If it is not provided, then the service will determine the last backup file name based on latest backup files present in file share.",
  ).nullish(),
});

const DatabaseMigrationPropertiesSqlVm = z.looseObject({
  "kind": z.literal("SqlVm").nullish(),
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
  "migrationStatusDetails": MigrationStatusDetails.describe(
    "Detailed migration status. Not included by default.",
  ).nullish(),
  "backupConfiguration": BackupConfiguration.describe(
    "Backup configuration info.",
  ).nullish(),
  "offlineConfiguration": OfflineConfiguration.describe(
    "Offline configuration.",
  ).nullish(),
});

const DatabaseMigrationSqlVm = z.looseObject({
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
  "properties": DatabaseMigrationPropertiesSqlVm.describe(
    "Database Migration Resource properties for SQL Virtual Machine.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DatabaseMigrationPropertiesSqlVmCreate.nullish(),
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
  "sqlVirtualMachineName": z.string().describe(
    "Path parameter sqlVirtualMachineName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the database-migration-by-sql-virtual-machine (path parameter targetDbName).",
  ).optional(),
  "properties": DatabaseMigrationPropertiesSqlVmInput.describe(
    "Database Migration Resource properties for SQL Virtual Machine.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataMigration/databaseMigrations. Registered at `@swamp/azure/datamigration/database-migration-by-sql-virtual-machine`. */
export const model = {
  type: "@swamp/azure/datamigration/database-migration-by-sql-virtual-machine",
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
      schema: DatabaseMigrationSqlVm,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the database-migration-by-sql-virtual-machine, or converge it to the definition (PUT is idempotent).",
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
        "Retrieve the specified database migration for a given SQL VM.",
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
        "Refresh stored state from Azure; records notFound when the database-migration-by-sql-virtual-machine is gone.",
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
      description: "Stop in-progress database migration to SQL VM.",
      arguments: z.object({
        "migrationOperationId": z.string().describe(
          "ID tracking migration operation.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "cutover": {
      description:
        "Initiate cutover for in-progress online database migration to SQL VM.",
      arguments: z.object({
        "migrationOperationId": z.string().describe(
          "ID tracking migration operation.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cutover"], "cutover", args, true),
    },
  },
};
