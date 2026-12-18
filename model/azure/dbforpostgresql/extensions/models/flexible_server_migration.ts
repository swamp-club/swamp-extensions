// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/dbforpostgresql/flexible-server-migration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DBforPostgreSQL/flexibleServers/migrations.
 *
 * Properties of a migration.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/migrations/{migrationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-05-01-preview",
      "2021-06-15-privatepreview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/migrations/{migrationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-05-01-preview",
      "2021-06-15-privatepreview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/migrations/{migrationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-05-01-preview",
      "2021-06-15-privatepreview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/migrations/{migrationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-05-01-preview",
      "2021-06-15-privatepreview",
    ],
  },
  "list:listByTargetServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/migrations",
    "lro": false,
    "query": [
      {
        "arg": "migrationListFilter",
        "wire": "migrationListFilter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-05-01-preview",
      "2021-06-15-privatepreview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DBforPostgreSQL",
    "resourceType": "flexibleServers/migrations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/migrations/{migrationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "serverName",
      "migrationName": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-05-01-preview",
      "2021-06-15-privatepreview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-08-01",
        null,
      ],
      [
        "tags",
        "2024-08-01",
        null,
      ],
      [
        "location",
        "2024-08-01",
        null,
      ],
      [
        "properties",
        "2024-08-01",
        null,
      ],
      [
        "properties.migrationInstanceResourceId",
        "2024-08-01",
        null,
      ],
      [
        "properties.migrationMode",
        "2024-08-01",
        null,
      ],
      [
        "properties.migrationOption",
        "2024-08-01",
        null,
      ],
      [
        "properties.sourceType",
        "2024-08-01",
        null,
      ],
      [
        "properties.sslMode",
        "2024-08-01",
        null,
      ],
      [
        "properties.sourceDbServerResourceId",
        "2024-08-01",
        null,
      ],
      [
        "properties.sourceDbServerFullyQualifiedDomainName",
        "2024-08-01",
        null,
      ],
      [
        "properties.targetDbServerFullyQualifiedDomainName",
        "2024-08-01",
        null,
      ],
      [
        "properties.secretParameters",
        "2024-08-01",
        null,
      ],
      [
        "properties.secretParameters.adminCredentials",
        "2024-08-01",
        null,
      ],
      [
        "properties.secretParameters.adminCredentials.sourceServerPassword",
        "2024-08-01",
        null,
      ],
      [
        "properties.secretParameters.adminCredentials.targetServerPassword",
        "2024-08-01",
        null,
      ],
      [
        "properties.secretParameters.sourceServerUsername",
        "2024-08-01",
        null,
      ],
      [
        "properties.secretParameters.targetServerUsername",
        "2024-08-01",
        null,
      ],
      [
        "properties.dbsToMigrate",
        "2024-08-01",
        null,
      ],
      [
        "properties.setupLogicalReplicationOnSourceDbIfNeeded",
        "2024-08-01",
        null,
      ],
      [
        "properties.overwriteDbsInTarget",
        "2024-08-01",
        null,
      ],
      [
        "properties.migrationWindowStartTimeInUtc",
        "2024-08-01",
        null,
      ],
      [
        "properties.migrationWindowEndTimeInUtc",
        "2024-08-01",
        null,
      ],
      [
        "properties.migrateRoles",
        "2024-08-01",
        null,
      ],
      [
        "properties.startDataMigration",
        "2024-08-01",
        null,
      ],
      [
        "properties.triggerCutover",
        "2024-08-01",
        null,
      ],
      [
        "properties.dbsToTriggerCutoverOn",
        "2024-08-01",
        null,
      ],
      [
        "properties.cancel",
        "2024-08-01",
        null,
      ],
      [
        "properties.dbsToCancelMigrationOn",
        "2024-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AdminCredentialsInput = z.object({
  "sourceServerPassword": z.string().meta({ sensitive: true }).describe(
    "Password for the user of the source server.",
  ),
  "targetServerPassword": z.string().meta({ sensitive: true }).describe(
    "Password for the user of the target server.",
  ),
});

const MigrationSecretParametersInput = z.object({
  "adminCredentials": AdminCredentialsInput.meta({ sensitive: true }).describe(
    "Credentials of administrator users for source and target servers.",
  ),
  "sourceServerUsername": z.string().describe(
    "Gets or sets the name of the user for the source server. This user doesn't need to be an administrator.",
  ).nullish(),
  "targetServerUsername": z.string().describe(
    "Gets or sets the name of the user for the target server. This user doesn't need to be an administrator.",
  ).nullish(),
});

const MigrationPropertiesInput = z.object({
  "migrationInstanceResourceId": z.string().describe(
    "Identifier of the private endpoint migration instance.",
  ).nullish(),
  "migrationMode": z.string().describe(
    "Mode used to perform the migration: Online or Offline. Known values: Offline, Online.",
  ).nullish(),
  "migrationOption": z.string().describe(
    "Supported option for a migration. Known values: Validate, Migrate, ValidateAndMigrate.",
  ).nullish(),
  "sourceType": z.string().describe(
    "Source server type used for the migration: ApsaraDB_RDS, AWS, AWS_AURORA, AWS_EC2, AWS_RDS, AzureVM, Crunchy_PostgreSQL, Digital_Ocean_Droplets, Digital_Ocean_PostgreSQL, EDB, EDB_Oracle_Server, EDB_PostgreSQL, GCP, GCP_AlloyDB, GCP_CloudSQL, GCP_Compute, Heroku_PostgreSQL, Huawei_Compute, Huawei_RDS, OnPremises, PostgreSQLCosmosDB, PostgreSQLFlexibleServer, PostgreSQLSingleServer, or Supabase_PostgreSQL Known values: OnPremises, AWS, GCP, AzureVM, PostgreSQLSingleServer, AWS_RDS, AWS_AURORA, AWS_EC2, GCP_CloudSQL, GCP_AlloyDB, GCP_Compute, EDB, EDB_Oracle_Server, EDB_PostgreSQL, PostgreSQLFlexibleServer, PostgreSQLCosmosDB, Huawei_RDS, Huawei_Compute, Heroku_PostgreSQL, Crunchy_PostgreSQL, ApsaraDB_RDS, Digital_Ocean_Droplets, Digital_Ocean_PostgreSQL, Supabase_PostgreSQL.",
  ).nullish(),
  "sslMode": z.string().describe(
    "SSL mode used by a migration. Default SSL mode for 'PostgreSQLSingleServer' is 'VerifyFull'. Default SSL mode for other source types is 'Prefer'. Known values: Prefer, Require, VerifyCA, VerifyFull.",
  ).nullish(),
  "sourceDbServerResourceId": z.string().describe(
    "Identifier of the source database server resource, when 'sourceType' is 'PostgreSQLSingleServer'. For other source types this must be set to ipaddress:port@username or hostname:port@username.",
  ).nullish(),
  "sourceDbServerFullyQualifiedDomainName": z.string().describe(
    "Fully qualified domain name (FQDN) or IP address of the source server. This property is optional. When provided, the migration service will always use it to connect to the source server.",
  ).nullish(),
  "targetDbServerFullyQualifiedDomainName": z.string().describe(
    "Fully qualified domain name (FQDN) or IP address of the target server. This property is optional. When provided, the migration service will always use it to connect to the target server.",
  ).nullish(),
  "secretParameters": MigrationSecretParametersInput.describe(
    "Migration secret parameters.",
  ).nullish(),
  "dbsToMigrate": z.array(z.string()).describe("Names of databases to migrate.")
    .nullish(),
  "setupLogicalReplicationOnSourceDbIfNeeded": z.string().describe(
    "Indicates whether to setup logical replication on source server, if needed. Known values: True, False.",
  ).nullish(),
  "overwriteDbsInTarget": z.string().describe(
    "Indicates if databases on the target server can be overwritten when already present. If set to 'False', when the migration workflow detects that the database already exists on the target server, it will wait for a confirmation. Known values: True, False.",
  ).nullish(),
  "migrationWindowStartTimeInUtc": z.string().describe(
    "Start time (UTC) for migration window.",
  ).nullish(),
  "migrationWindowEndTimeInUtc": z.string().describe(
    "End time (UTC) for migration window.",
  ).nullish(),
  "migrateRoles": z.string().describe(
    "Indicates if roles and permissions must be migrated. Known values: True, False.",
  ).nullish(),
  "startDataMigration": z.string().describe(
    "Indicates if data migration must start right away. Known values: True, False.",
  ).nullish(),
  "triggerCutover": z.string().describe(
    "Indicates if cutover must be triggered for the entire migration. Known values: True, False.",
  ).nullish(),
  "dbsToTriggerCutoverOn": z.array(z.string()).describe(
    "When you want to trigger cutover for specific databases set 'triggerCutover' to 'True' and the names of the specific databases in this array.",
  ).nullish(),
  "cancel": z.string().describe(
    "Indicates if cancel must be triggered for the entire migration. Known values: True, False.",
  ).nullish(),
  "dbsToCancelMigrationOn": z.array(z.string()).describe(
    "When you want to trigger cancel for specific databases set 'triggerCutover' to 'True' and the names of the specific databases in this array.",
  ).nullish(),
});

const AdminCredentialsCreate: z.ZodType = z.object({
  "sourceServerPassword": z.string().nullish(),
  "targetServerPassword": z.string().nullish(),
});

const MigrationSecretParametersCreate: z.ZodType = z.object({
  "adminCredentials": AdminCredentialsCreate.nullish(),
  "sourceServerUsername": z.string().nullish(),
  "targetServerUsername": z.string().nullish(),
});

const MigrationPropertiesCreate: z.ZodType = z.object({
  "migrationInstanceResourceId": z.string().nullish(),
  "migrationMode": z.string().nullish(),
  "migrationOption": z.string().nullish(),
  "sourceType": z.string().nullish(),
  "sslMode": z.string().nullish(),
  "sourceDbServerResourceId": z.string().nullish(),
  "sourceDbServerFullyQualifiedDomainName": z.string().nullish(),
  "targetDbServerFullyQualifiedDomainName": z.string().nullish(),
  "secretParameters": MigrationSecretParametersCreate.nullish(),
  "dbsToMigrate": z.array(z.string()).nullish(),
  "setupLogicalReplicationOnSourceDbIfNeeded": z.string().nullish(),
  "overwriteDbsInTarget": z.string().nullish(),
  "migrationWindowStartTimeInUtc": z.string().nullish(),
  "migrationWindowEndTimeInUtc": z.string().nullish(),
  "migrateRoles": z.string().nullish(),
  "startDataMigration": z.string().nullish(),
  "triggerCutover": z.string().nullish(),
  "dbsToTriggerCutoverOn": z.array(z.string()).nullish(),
  "cancel": z.string().nullish(),
  "dbsToCancelMigrationOn": z.array(z.string()).nullish(),
});

const AdminCredentialsForPatchUpdate: z.ZodType = z.object({
  "sourceServerPassword": z.string().nullish(),
  "targetServerPassword": z.string().nullish(),
});

const MigrationSecretParametersForPatchUpdate: z.ZodType = z.object({
  "adminCredentials": AdminCredentialsForPatchUpdate.nullish(),
  "sourceServerUsername": z.string().nullish(),
  "targetServerUsername": z.string().nullish(),
});

const MigrationPropertiesForPatchUpdate: z.ZodType = z.object({
  "sourceDbServerResourceId": z.string().nullish(),
  "sourceDbServerFullyQualifiedDomainName": z.string().nullish(),
  "targetDbServerFullyQualifiedDomainName": z.string().nullish(),
  "secretParameters": MigrationSecretParametersForPatchUpdate.nullish(),
  "dbsToMigrate": z.array(z.string()).nullish(),
  "setupLogicalReplicationOnSourceDbIfNeeded": z.string().nullish(),
  "overwriteDbsInTarget": z.string().nullish(),
  "migrationWindowStartTimeInUtc": z.string().nullish(),
  "migrateRoles": z.string().nullish(),
  "startDataMigration": z.string().nullish(),
  "triggerCutover": z.string().nullish(),
  "dbsToTriggerCutoverOn": z.array(z.string()).nullish(),
  "cancel": z.string().nullish(),
  "dbsToCancelMigrationOn": z.array(z.string()).nullish(),
  "migrationMode": z.string().nullish(),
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

const DatabaseMigrationState = z.looseObject({
  "databaseName": z.string().describe("Name of database.").nullish(),
  "migrationState": z.string().describe("Migration state of a database.")
    .nullish(),
  "migrationOperation": z.string().describe(
    "Migration operation of a database.",
  ).nullish(),
  "startedOn": z.string().describe("Start time of a migration state.")
    .nullish(),
  "endedOn": z.string().describe("End time of a migration state.").nullish(),
  "fullLoadQueuedTables": z.number().int().describe(
    "Number of tables queued for the migration of a database.",
  ).nullish(),
  "fullLoadErroredTables": z.number().int().describe(
    "Number of tables encountering errors during the migration of a database.",
  ).nullish(),
  "fullLoadLoadingTables": z.number().int().describe(
    "Number of tables loading during the migration of a database.",
  ).nullish(),
  "fullLoadCompletedTables": z.number().int().describe(
    "Number of tables loaded during the migration of a database.",
  ).nullish(),
  "cdcUpdateCounter": z.number().int().describe(
    "Change Data Capture update counter.",
  ).nullish(),
  "cdcDeleteCounter": z.number().int().describe(
    "Change Data Capture delete counter.",
  ).nullish(),
  "cdcInsertCounter": z.number().int().describe(
    "Change Data Capture insert counter.",
  ).nullish(),
  "appliedChanges": z.number().int().describe(
    "Change Data Capture applied changes counter.",
  ).nullish(),
  "incomingChanges": z.number().int().describe(
    "Change Data Capture incoming changes counter.",
  ).nullish(),
  "latency": z.number().int().describe(
    "Lag in seconds between source and target during online phase.",
  ).nullish(),
  "message": z.string().describe(
    "Error message, if any, for the migration state.",
  ).nullish(),
});

const ValidationMessage = z.looseObject({
  "state": z.string().describe("Severity of validation message.").nullish(),
  "message": z.string().describe("Validation message string.").nullish(),
});

const ValidationSummaryItem = z.looseObject({
  "type": z.string().describe("Validation type.").nullish(),
  "state": z.string().describe("Validation status for migration.").nullish(),
  "messages": z.array(ValidationMessage).describe("Validation messages.")
    .nullish(),
});

const DbLevelValidationStatus = z.looseObject({
  "databaseName": z.string().describe("Name of database.").nullish(),
  "startedOn": z.string().describe("Start time of a database level validation.")
    .nullish(),
  "endedOn": z.string().describe("End time of a database level validation.")
    .nullish(),
  "summary": z.array(ValidationSummaryItem).describe(
    "Summary of database level validations.",
  ).nullish(),
});

const ValidationDetails = z.looseObject({
  "status": z.string().describe("Validation status for migration.").nullish(),
  "validationStartTimeInUtc": z.string().describe(
    "Start time (UTC) for validation.",
  ).nullish(),
  "validationEndTimeInUtc": z.string().describe(
    "End time (UTC) for validation.",
  ).nullish(),
  "serverLevelValidationDetails": z.array(ValidationSummaryItem).describe(
    "Details of server level validations.",
  ).nullish(),
  "dbLevelValidationDetails": z.array(DbLevelValidationStatus).describe(
    "Details of server level validations.",
  ).nullish(),
});

const MigrationSubstateDetails = z.looseObject({
  "currentSubState": z.string().describe("Substate of migration.").nullish(),
  "dbDetails": z.record(z.string(), DatabaseMigrationState.nullable())
    .nullish(),
  "validationDetails": ValidationDetails.nullish(),
});

const MigrationStatus = z.looseObject({
  "state": z.string().describe("State of migration.").nullish(),
  "error": z.string().describe(
    "Error message, if any, for the migration state.",
  ).nullish(),
  "currentSubStateDetails": MigrationSubstateDetails.describe(
    "Current migration sub state details.",
  ).nullish(),
});

const ServerSku = z.looseObject({
  "name": z.string().describe(
    "Compute tier and size of the database server. This object is empty for an Azure Database for PostgreSQL single server.",
  ).nullish(),
  "tier": z.string().describe("Tier of the compute assigned to a server.")
    .nullish(),
});

const DbServerMetadata = z.looseObject({
  "location": z.string().describe("Location of database server.").nullish(),
  "version": z.string().describe("Major version of PostgreSQL database engine.")
    .nullish(),
  "storageMb": z.number().int().describe(
    "Storage size (in MB) for database server.",
  ).nullish(),
  "sku": ServerSku.describe(
    "Compute tier and size of the database server. This object is empty for an Azure Database for PostgreSQL single server.",
  ).nullish(),
});

const AdminCredentials = z.looseObject({
  "sourceServerPassword": z.string().meta({ sensitive: true }).describe(
    "Password for the user of the source server.",
  ).nullish(),
  "targetServerPassword": z.string().meta({ sensitive: true }).describe(
    "Password for the user of the target server.",
  ).nullish(),
});

const MigrationSecretParameters = z.looseObject({
  "adminCredentials": AdminCredentials.meta({ sensitive: true }).describe(
    "Credentials of administrator users for source and target servers.",
  ).nullish(),
  "sourceServerUsername": z.string().describe(
    "Gets or sets the name of the user for the source server. This user doesn't need to be an administrator.",
  ).nullish(),
  "targetServerUsername": z.string().describe(
    "Gets or sets the name of the user for the target server. This user doesn't need to be an administrator.",
  ).nullish(),
});

const MigrationProperties = z.looseObject({
  "migrationId": z.string().describe("Identifier of a migration.").nullish(),
  "currentStatus": MigrationStatus.describe("Current status of a migration.")
    .nullish(),
  "migrationInstanceResourceId": z.string().describe(
    "Identifier of the private endpoint migration instance.",
  ).nullish(),
  "migrationMode": z.string().describe(
    "Mode used to perform the migration: Online or Offline.",
  ).nullish(),
  "migrationOption": z.string().describe("Supported option for a migration.")
    .nullish(),
  "sourceType": z.string().describe(
    "Source server type used for the migration: ApsaraDB_RDS, AWS, AWS_AURORA, AWS_EC2, AWS_RDS, AzureVM, Crunchy_PostgreSQL, Digital_Ocean_Droplets, Digital_Ocean_PostgreSQL, EDB, EDB_Oracle_Server, EDB_PostgreSQL, GCP, GCP_AlloyDB, GCP_CloudSQL, GCP_Compute, Heroku_PostgreSQL, Huawei_Compute, Huawei_RDS, OnPremises, PostgreSQLCosmosDB, PostgreSQLFlexibleServer, PostgreSQLSingleServer, or Supabase_PostgreSQL",
  ).nullish(),
  "sslMode": z.string().describe(
    "SSL mode used by a migration. Default SSL mode for 'PostgreSQLSingleServer' is 'VerifyFull'. Default SSL mode for other source types is 'Prefer'.",
  ).nullish(),
  "sourceDbServerMetadata": DbServerMetadata.describe(
    "Metadata of source database server.",
  ).nullish(),
  "targetDbServerMetadata": DbServerMetadata.describe(
    "Metadata of target database server.",
  ).nullish(),
  "sourceDbServerResourceId": z.string().describe(
    "Identifier of the source database server resource, when 'sourceType' is 'PostgreSQLSingleServer'. For other source types this must be set to ipaddress:port@username or hostname:port@username.",
  ).nullish(),
  "sourceDbServerFullyQualifiedDomainName": z.string().describe(
    "Fully qualified domain name (FQDN) or IP address of the source server. This property is optional. When provided, the migration service will always use it to connect to the source server.",
  ).nullish(),
  "targetDbServerResourceId": z.string().describe(
    "Identifier of the target database server resource.",
  ).nullish(),
  "targetDbServerFullyQualifiedDomainName": z.string().describe(
    "Fully qualified domain name (FQDN) or IP address of the target server. This property is optional. When provided, the migration service will always use it to connect to the target server.",
  ).nullish(),
  "secretParameters": MigrationSecretParameters.describe(
    "Migration secret parameters.",
  ).nullish(),
  "dbsToMigrate": z.array(z.string()).describe("Names of databases to migrate.")
    .nullish(),
  "setupLogicalReplicationOnSourceDbIfNeeded": z.string().describe(
    "Indicates whether to setup logical replication on source server, if needed.",
  ).nullish(),
  "overwriteDbsInTarget": z.string().describe(
    "Indicates if databases on the target server can be overwritten when already present. If set to 'False', when the migration workflow detects that the database already exists on the target server, it will wait for a confirmation.",
  ).nullish(),
  "migrationWindowStartTimeInUtc": z.string().describe(
    "Start time (UTC) for migration window.",
  ).nullish(),
  "migrationWindowEndTimeInUtc": z.string().describe(
    "End time (UTC) for migration window.",
  ).nullish(),
  "migrateRoles": z.string().describe(
    "Indicates if roles and permissions must be migrated.",
  ).nullish(),
  "startDataMigration": z.string().describe(
    "Indicates if data migration must start right away.",
  ).nullish(),
  "triggerCutover": z.string().describe(
    "Indicates if cutover must be triggered for the entire migration.",
  ).nullish(),
  "dbsToTriggerCutoverOn": z.array(z.string()).describe(
    "When you want to trigger cutover for specific databases set 'triggerCutover' to 'True' and the names of the specific databases in this array.",
  ).nullish(),
  "cancel": z.string().describe(
    "Indicates if cancel must be triggered for the entire migration.",
  ).nullish(),
  "dbsToCancelMigrationOn": z.array(z.string()).describe(
    "When you want to trigger cancel for specific databases set 'triggerCutover' to 'True' and the names of the specific databases in this array.",
  ).nullish(),
});

const Migration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of migration.").nullish(),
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
  "properties": MigrationProperties.describe("Migration properties.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": MigrationPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": MigrationPropertiesForPatchUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "serverName": z.string().describe("Path parameter serverName.").optional(),
  "name": z.string().describe(
    "Name of the flexible-server-migration (path parameter migrationName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "migrationInstanceResourceId": z.string().describe(
      "Identifier of the private endpoint migration instance.",
    ).nullish(),
    "migrationMode": z.string().describe(
      "Mode used to perform the migration: Online or Offline. Known values: Offline, Online.",
    ).nullish(),
    "migrationOption": z.string().describe(
      "Supported option for a migration. Known values: Validate, Migrate, ValidateAndMigrate.",
    ).nullish(),
    "sourceType": z.string().describe(
      "Source server type used for the migration: ApsaraDB_RDS, AWS, AWS_AURORA, AWS_EC2, AWS_RDS, AzureVM, Crunchy_PostgreSQL, Digital_Ocean_Droplets, Digital_Ocean_PostgreSQL, EDB, EDB_Oracle_Server, EDB_PostgreSQL, GCP, GCP_AlloyDB, GCP_CloudSQL, GCP_Compute, Heroku_PostgreSQL, Huawei_Compute, Huawei_RDS, OnPremises, PostgreSQLCosmosDB, PostgreSQLFlexibleServer, PostgreSQLSingleServer, or Supabase_PostgreSQL Known values: OnPremises, AWS, GCP, AzureVM, PostgreSQLSingleServer, AWS_RDS, AWS_AURORA, AWS_EC2, GCP_CloudSQL, GCP_AlloyDB, GCP_Compute, EDB, EDB_Oracle_Server, EDB_PostgreSQL, PostgreSQLFlexibleServer, PostgreSQLCosmosDB, Huawei_RDS, Huawei_Compute, Heroku_PostgreSQL, Crunchy_PostgreSQL, ApsaraDB_RDS, Digital_Ocean_Droplets, Digital_Ocean_PostgreSQL, Supabase_PostgreSQL.",
    ).nullish(),
    "sslMode": z.string().describe(
      "SSL mode used by a migration. Default SSL mode for 'PostgreSQLSingleServer' is 'VerifyFull'. Default SSL mode for other source types is 'Prefer'. Known values: Prefer, Require, VerifyCA, VerifyFull.",
    ).nullish(),
    "sourceDbServerResourceId": z.string().describe(
      "Identifier of the source database server resource, when 'sourceType' is 'PostgreSQLSingleServer'. For other source types this must be set to ipaddress:port@username or hostname:port@username.",
    ).nullish(),
    "sourceDbServerFullyQualifiedDomainName": z.string().describe(
      "Fully qualified domain name (FQDN) or IP address of the source server. This property is optional. When provided, the migration service will always use it to connect to the source server.",
    ).nullish(),
    "targetDbServerFullyQualifiedDomainName": z.string().describe(
      "Fully qualified domain name (FQDN) or IP address of the target server. This property is optional. When provided, the migration service will always use it to connect to the target server.",
    ).nullish(),
    "secretParameters": z.object({
      "adminCredentials": z.object({
        "sourceServerPassword": z.string().meta({ sensitive: true }).describe(
          "Password for the user of the source server.",
        ).nullish(),
        "targetServerPassword": z.string().meta({ sensitive: true }).describe(
          "Password for the user of the target server.",
        ).nullish(),
      }).meta({ sensitive: true }).describe(
        "Credentials of administrator users for source and target servers.",
      ).nullish(),
      "sourceServerUsername": z.string().describe(
        "Gets or sets the name of the user for the source server. This user doesn't need to be an administrator.",
      ).nullish(),
      "targetServerUsername": z.string().describe(
        "Gets or sets the name of the user for the target server. This user doesn't need to be an administrator.",
      ).nullish(),
    }).describe("Migration secret parameters.").nullish(),
    "dbsToMigrate": z.array(z.string()).describe(
      "Names of databases to migrate.",
    ).nullish(),
    "setupLogicalReplicationOnSourceDbIfNeeded": z.string().describe(
      "Indicates whether to setup logical replication on source server, if needed. Known values: True, False.",
    ).nullish(),
    "overwriteDbsInTarget": z.string().describe(
      "Indicates if databases on the target server can be overwritten when already present. If set to 'False', when the migration workflow detects that the database already exists on the target server, it will wait for a confirmation. Known values: True, False.",
    ).nullish(),
    "migrationWindowStartTimeInUtc": z.string().describe(
      "Start time (UTC) for migration window.",
    ).nullish(),
    "migrationWindowEndTimeInUtc": z.string().describe(
      "End time (UTC) for migration window.",
    ).nullish(),
    "migrateRoles": z.string().describe(
      "Indicates if roles and permissions must be migrated. Known values: True, False.",
    ).nullish(),
    "startDataMigration": z.string().describe(
      "Indicates if data migration must start right away. Known values: True, False.",
    ).nullish(),
    "triggerCutover": z.string().describe(
      "Indicates if cutover must be triggered for the entire migration. Known values: True, False.",
    ).nullish(),
    "dbsToTriggerCutoverOn": z.array(z.string()).describe(
      "When you want to trigger cutover for specific databases set 'triggerCutover' to 'True' and the names of the specific databases in this array.",
    ).nullish(),
    "cancel": z.string().describe(
      "Indicates if cancel must be triggered for the entire migration. Known values: True, False.",
    ).nullish(),
    "dbsToCancelMigrationOn": z.array(z.string()).describe(
      "When you want to trigger cancel for specific databases set 'triggerCutover' to 'True' and the names of the specific databases in this array.",
    ).nullish(),
  }).describe("Migration properties.").nullish(),
});

/** Swamp extension model for Microsoft.DBforPostgreSQL/flexibleServers/migrations. Registered at `@swamp/azure/dbforpostgresql/flexible-server-migration`. */
export const model = {
  type: "@swamp/azure/dbforpostgresql/flexible-server-migration",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DBforPostgreSQL/flexibleServers/migrations as last read from Azure",
      schema: Migration,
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
        "A flexible-server-migration found by list, named from its ARM ID",
      schema: Migration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the flexible-server-migration, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about a migration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the flexible-server-migration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing migration. The request body can contain one to many of the mutable properties present in the migration definition. Certain property updates initiate migration state transitions.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Cancels an active migration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List flexible-server-migration resources; each is stored as an item named from its ARM ID. Operations: listByTargetServer.",
      arguments: z.object({
        listOperation: z.enum(["listByTargetServer"]).default(
          "listByTargetServer",
        )
          .describe("Which list operation to call"),
        "migrationListFilter": z.string().describe(
          "Migration list filter. Indicates if the request should retrieve only active migrations or all migrations. Defaults to Active. Known values: Active, All.",
        ).optional(),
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
