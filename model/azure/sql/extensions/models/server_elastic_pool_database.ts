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

// Auto-generated extension model for @swamp/azure/sql/server-elastic-pool-database
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/servers/elasticPools/databases.
 *
 * Gets a database inside of an elastic pool.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}/databases/{databaseName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-04-01",
    ],
  },
  "list:listByElasticPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}/databases",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2017-10-01-preview",
      "2017-03-01-preview",
      "2014-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "servers/elasticPools/databases",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}/databases/{databaseName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "serverName",
      "elasticPoolName": "elasticPoolName",
      "databaseName": "name",
    },
    "knownApiVersions": [
      "2014-04-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SloUsageMetric = z.looseObject({
  "serviceLevelObjective": z.string().describe(
    "The serviceLevelObjective for SLO usage metric.",
  ).nullish(),
  "serviceLevelObjectiveId": z.string().describe(
    "The serviceLevelObjectiveId for SLO usage metric.",
  ).nullish(),
  "inRangeTimeRatio": z.number().describe(
    "Gets or sets inRangeTimeRatio for SLO usage metric.",
  ).nullish(),
});

const ServiceTierAdvisorProperties = z.looseObject({
  "observationPeriodStart": z.string().describe(
    "The observation period start (ISO8601 format).",
  ).nullish(),
  "observationPeriodEnd": z.string().describe(
    "The observation period start (ISO8601 format).",
  ).nullish(),
  "activeTimeRatio": z.number().describe(
    "The activeTimeRatio for service tier advisor.",
  ).nullish(),
  "minDtu": z.number().describe("Gets or sets minDtu for service tier advisor.")
    .nullish(),
  "avgDtu": z.number().describe("Gets or sets avgDtu for service tier advisor.")
    .nullish(),
  "maxDtu": z.number().describe("Gets or sets maxDtu for service tier advisor.")
    .nullish(),
  "maxSizeInGB": z.number().describe(
    "Gets or sets maxSizeInGB for service tier advisor.",
  ).nullish(),
  "serviceLevelObjectiveUsageMetrics": z.array(SloUsageMetric).describe(
    "Gets or sets serviceLevelObjectiveUsageMetrics for the service tier advisor.",
  ).nullish(),
  "currentServiceLevelObjective": z.string().describe(
    "Gets or sets currentServiceLevelObjective for service tier advisor.",
  ).nullish(),
  "currentServiceLevelObjectiveId": z.string().describe(
    "Gets or sets currentServiceLevelObjectiveId for service tier advisor.",
  ).nullish(),
  "usageBasedRecommendationServiceLevelObjective": z.string().describe(
    "Gets or sets usageBasedRecommendationServiceLevelObjective for service tier advisor.",
  ).nullish(),
  "usageBasedRecommendationServiceLevelObjectiveId": z.string().describe(
    "Gets or sets usageBasedRecommendationServiceLevelObjectiveId for service tier advisor.",
  ).nullish(),
  "databaseSizeBasedRecommendationServiceLevelObjective": z.string().describe(
    "Gets or sets databaseSizeBasedRecommendationServiceLevelObjective for service tier advisor.",
  ).nullish(),
  "databaseSizeBasedRecommendationServiceLevelObjectiveId": z.string().describe(
    "Gets or sets databaseSizeBasedRecommendationServiceLevelObjectiveId for service tier advisor.",
  ).nullish(),
  "disasterPlanBasedRecommendationServiceLevelObjective": z.string().describe(
    "Gets or sets disasterPlanBasedRecommendationServiceLevelObjective for service tier advisor.",
  ).nullish(),
  "disasterPlanBasedRecommendationServiceLevelObjectiveId": z.string().describe(
    "Gets or sets disasterPlanBasedRecommendationServiceLevelObjectiveId for service tier advisor.",
  ).nullish(),
  "overallRecommendationServiceLevelObjective": z.string().describe(
    "Gets or sets overallRecommendationServiceLevelObjective for service tier advisor.",
  ).nullish(),
  "overallRecommendationServiceLevelObjectiveId": z.string().describe(
    "Gets or sets overallRecommendationServiceLevelObjectiveId for service tier advisor.",
  ).nullish(),
  "confidence": z.number().describe(
    "Gets or sets confidence for service tier advisor.",
  ).nullish(),
});

const ServiceTierAdvisor = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": ServiceTierAdvisorProperties.describe(
    "The properties representing the resource.",
  ).nullish(),
});

const TransparentDataEncryptionProperties = z.looseObject({
  "status": z.string().describe(
    "The status of the database transparent data encryption.",
  ).nullish(),
});

const TransparentDataEncryption = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "properties": TransparentDataEncryptionProperties.describe(
    "Represents the properties of the resource.",
  ).nullish(),
});

const OperationImpact = z.looseObject({
  "name": z.string().describe("The name of the impact dimension.").nullish(),
  "unit": z.string().describe(
    "The unit in which estimated impact to dimension is measured.",
  ).nullish(),
  "changeValueAbsolute": z.number().describe(
    "The absolute impact to dimension.",
  ).nullish(),
  "changeValueRelative": z.number().describe(
    "The relative impact to dimension (null if not applicable)",
  ).nullish(),
});

const RecommendedIndexProperties = z.looseObject({
  "action": z.string().describe(
    "The proposed index action. You can create a missing index, drop an unused index, or rebuild an existing index to improve its performance.",
  ).nullish(),
  "state": z.string().describe("The current recommendation state.").nullish(),
  "created": z.string().describe(
    "The UTC datetime showing when this resource was created (ISO8601 format).",
  ).nullish(),
  "lastModified": z.string().describe(
    "The UTC datetime of when was this resource last changed (ISO8601 format).",
  ).nullish(),
  "indexType": z.string().describe(
    "The type of index (CLUSTERED, NONCLUSTERED, COLUMNSTORE, CLUSTERED COLUMNSTORE)",
  ).nullish(),
  "schema": z.string().describe(
    "The schema where table to build index over resides",
  ).nullish(),
  "table": z.string().describe("The table on which to build index.").nullish(),
  "columns": z.array(z.string()).describe("Columns over which to build index")
    .nullish(),
  "includedColumns": z.array(z.string()).describe(
    "The list of column names to be included in the index",
  ).nullish(),
  "indexScript": z.string().describe("The full build index script").nullish(),
  "estimatedImpact": z.array(OperationImpact).describe(
    "The estimated impact of doing recommended index action.",
  ).nullish(),
  "reportedImpact": z.array(OperationImpact).describe(
    "The values reported after index action is complete.",
  ).nullish(),
});

const RecommendedIndex = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": RecommendedIndexProperties.describe(
    "The properties representing the resource.",
  ).nullish(),
});

const DatabaseProperties = z.looseObject({
  "collation": z.string().describe(
    "The collation of the database. If createMode is not Default, this value is ignored.",
  ).nullish(),
  "creationDate": z.string().describe(
    "The creation date of the database (ISO8601 format).",
  ).nullish(),
  "containmentState": z.number().int().describe(
    "The containment state of the database.",
  ).nullish(),
  "currentServiceObjectiveId": z.string().describe(
    "The current service level objective ID of the database. This is the ID of the service level objective that is currently active.",
  ).nullish(),
  "databaseId": z.string().describe("The ID of the database.").nullish(),
  "earliestRestoreDate": z.string().describe(
    "This records the earliest start date and time that restore is available for this database (ISO8601 format).",
  ).nullish(),
  "createMode": z.string().describe(
    "Specifies the mode of database creation.\n\nDefault: regular database creation.\n\nCopy: creates a database as a copy of an existing database. sourceDatabaseId must be specified as the resource ID of the source database.\n\nOnlineSecondary/NonReadableSecondary: creates a database as a (readable or nonreadable) secondary replica of an existing database. sourceDatabaseId must be specified as the resource ID of the existing primary database.\n\nPointInTimeRestore: Creates a database by restoring a point in time backup of an existing database. sourceDatabaseId must be specified as the resource ID of the existing database, and restorePointInTime must be specified.\n\nRecovery: Creates a database by restoring a geo-replicated backup. sourceDatabaseId must be specified as the recoverable database resource ID to restore.\n\nRestore: Creates a database by restoring a backup of a deleted database. sourceDatabaseId must be specified. If sourceDatabaseId is the database's original resource ID, then sourceDatabaseDeletionDate must be specified. Otherwise sourceDatabaseId must be the restorable dropped database resource ID and sourceDatabaseDeletionDate is ignored. restorePointInTime may also be specified to restore from an earlier point in time.\n\nRestoreLongTermRetentionBackup: Creates a database by restoring from a long term retention vault. recoveryServicesRecoveryPointResourceId must be specified as the recovery point resource ID.\n\nCopy, NonReadableSecondary, OnlineSecondary and RestoreLongTermRetentionBackup are not supported for DataWarehouse edition.",
  ).nullish(),
  "sourceDatabaseId": z.string().describe(
    "Conditional. If createMode is Copy, NonReadableSecondary, OnlineSecondary, PointInTimeRestore, Recovery, or Restore, then this value is required. Specifies the resource ID of the source database. If createMode is NonReadableSecondary or OnlineSecondary, the name of the source database must be the same as the new database being created.",
  ).nullish(),
  "sourceDatabaseDeletionDate": z.string().describe(
    "Conditional. If createMode is Restore and sourceDatabaseId is the deleted database's original resource id when it existed (as opposed to its current restorable dropped database id), then this value is required. Specifies the time that the database was deleted.",
  ).nullish(),
  "restorePointInTime": z.string().describe(
    "Conditional. If createMode is PointInTimeRestore, this value is required. If createMode is Restore, this value is optional. Specifies the point in time (ISO8601 format) of the source database that will be restored to create the new database. Must be greater than or equal to the source database's earliestRestoreDate value.",
  ).nullish(),
  "recoveryServicesRecoveryPointResourceId": z.string().describe(
    "Conditional. If createMode is RestoreLongTermRetentionBackup, then this value is required. Specifies the resource ID of the recovery point to restore from.",
  ).nullish(),
  "edition": z.string().describe(
    "The edition of the database. The DatabaseEditions enumeration contains all the valid editions. If createMode is NonReadableSecondary or OnlineSecondary, this value is ignored.\r\n\r\nThe list of SKUs may vary by region and support offer. To determine the SKUs (including the SKU name, tier/edition, family, and capacity) that are available to your subscription in an Azure region, use the `Capabilities_ListByLocation` REST API or one of the following commands:\r\n\r\n```azurecli\r\naz sql db list-editions -l <location> -o table\r\n````\r\n\r\n```powershell\r\nGet-AzSqlServerServiceObjective -Location <location>\r\n````\r\n",
  ).nullish(),
  "maxSizeBytes": z.string().describe(
    'The max size of the database expressed in bytes. If createMode is not Default, this value is ignored. To see possible values, query the capabilities API (/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationID}/capabilities) referred to by operationId: "Capabilities_ListByLocation."',
  ).nullish(),
  "requestedServiceObjectiveId": z.string().describe(
    "The configured service level objective ID of the database. This is the service level objective that is in the process of being applied to the database. Once successfully updated, it will match the value of currentServiceObjectiveId property. If requestedServiceObjectiveId and requestedServiceObjectiveName are both updated, the value of requestedServiceObjectiveId overrides the value of requestedServiceObjectiveName.\r\n\r\nThe list of SKUs may vary by region and support offer. To determine the service objective ids that are available to your subscription in an Azure region, use the `Capabilities_ListByLocation` REST API.",
  ).nullish(),
  "requestedServiceObjectiveName": z.string().describe(
    "The name of the configured service level objective of the database. This is the service level objective that is in the process of being applied to the database. Once successfully updated, it will match the value of serviceLevelObjective property. \r\n\r\nThe list of SKUs may vary by region and support offer. To determine the SKUs (including the SKU name, tier/edition, family, and capacity) that are available to your subscription in an Azure region, use the `Capabilities_ListByLocation` REST API or one of the following commands:\r\n\r\n```azurecli\r\naz sql db list-editions -l <location> -o table\r\n````\r\n\r\n```powershell\r\nGet-AzSqlServerServiceObjective -Location <location>\r\n````\r\n",
  ).nullish(),
  "serviceLevelObjective": z.string().describe(
    "The current service level objective of the database.",
  ).nullish(),
  "status": z.string().describe("The status of the database.").nullish(),
  "elasticPoolName": z.string().describe(
    "The name of the elastic pool the database is in. If elasticPoolName and requestedServiceObjectiveName are both updated, the value of requestedServiceObjectiveName is ignored. Not supported for DataWarehouse edition.",
  ).nullish(),
  "defaultSecondaryLocation": z.string().describe(
    "The default secondary region for this database.",
  ).nullish(),
  "serviceTierAdvisors": z.array(ServiceTierAdvisor).describe(
    "The list of service tier advisors for this database. Expanded property",
  ).nullish(),
  "transparentDataEncryption": z.array(TransparentDataEncryption).describe(
    "The transparent data encryption info for this database.",
  ).nullish(),
  "recommendedIndex": z.array(RecommendedIndex).describe(
    "The recommended indices for this database.",
  ).nullish(),
  "failoverGroupId": z.string().describe(
    "The resource identifier of the failover group containing this database.",
  ).nullish(),
  "readScale": z.string().describe(
    "Conditional. If the database is a geo-secondary, readScale indicates whether read-only connections are allowed to this database or not. Not supported for DataWarehouse edition.",
  ).nullish(),
  "sampleName": z.string().describe(
    "Indicates the name of the sample schema to apply when creating this database. If createMode is not Default, this value is ignored. Not supported for DataWarehouse edition.",
  ).nullish(),
  "zoneRedundant": z.boolean().describe(
    "Whether or not this database is zone redundant, which means the replicas of this database will be spread across multiple availability zones.",
  ).nullish(),
});

const Database = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "kind": z.string().describe(
    "Kind of database.  This is metadata used for the Azure portal experience.",
  ).nullish(),
  "properties": DatabaseProperties.describe(
    "The properties representing the resource.",
  ).nullish(),
});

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
  "elasticPoolName": z.string().describe("Path parameter elasticPoolName.")
    .optional(),
  "name": z.string().describe(
    "Name of the server-elastic-pool-database (path parameter databaseName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Sql/servers/elasticPools/databases. Registered at `@swamp/azure/sql/server-elastic-pool-database`. */
export const model = {
  type: "@swamp/azure/sql/server-elastic-pool-database",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, serverName, elasticPoolName, name",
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
        "Microsoft.Sql/servers/elasticPools/databases as last read from Azure",
      schema: Database,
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
        "A server-elastic-pool-database found by list, named from its ARM ID",
      schema: Database,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a database inside of an elastic pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the server-elastic-pool-database is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List server-elastic-pool-database resources; each is stored as an item named from its ARM ID. Operations: listByElasticPool.",
      arguments: z.object({
        listOperation: z.enum(["listByElasticPool"]).default(
          "listByElasticPool",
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
