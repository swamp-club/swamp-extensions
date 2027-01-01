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

// Auto-generated extension model for @swamp/azure/sql/server-database-sync-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/servers/databases/syncGroups.
 *
 * An Azure SQL Database sync group.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups/{syncGroupName}",
    "lro": true,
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
      "2015-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups/{syncGroupName}",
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
      "2015-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups/{syncGroupName}",
    "lro": true,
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
      "2015-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups/{syncGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
      "2015-05-01-preview",
    ],
  },
  "list:listByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups",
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
      "2015-05-01-preview",
    ],
  },
  "cancelSync": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups/{syncGroupName}/cancelSync",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
      "2015-05-01-preview",
    ],
  },
  "listHubSchemas": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups/{syncGroupName}/hubSchemas",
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
      "2015-05-01-preview",
    ],
  },
  "listLogs": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups/{syncGroupName}/logs",
    "lro": false,
    "query": [
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
      {
        "arg": "type",
        "wire": "type",
      },
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
    ],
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
      "2015-05-01-preview",
    ],
  },
  "refreshHubSchema": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups/{syncGroupName}/refreshHubSchema",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
      "2015-05-01-preview",
    ],
  },
  "triggerSync": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups/{syncGroupName}/triggerSync",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
      "2015-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "servers/databases/syncGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups/{syncGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "serverName",
      "databaseName": "databaseName",
      "syncGroupName": "name",
    },
    "knownApiVersions": [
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
      "2015-05-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01",
        null,
      ],
      [
        "properties",
        "2021-11-01",
        null,
      ],
      [
        "properties.interval",
        "2021-11-01",
        null,
      ],
      [
        "properties.conflictResolutionPolicy",
        "2021-11-01",
        null,
      ],
      [
        "properties.syncDatabaseId",
        "2021-11-01",
        null,
      ],
      [
        "properties.hubDatabaseUserName",
        "2021-11-01",
        null,
      ],
      [
        "properties.hubDatabasePassword",
        "2021-11-01",
        null,
      ],
      [
        "properties.schema",
        "2021-11-01",
        null,
      ],
      [
        "properties.schema.tables",
        "2021-11-01",
        null,
      ],
      [
        "properties.schema.tables[].columns",
        "2021-11-01",
        null,
      ],
      [
        "properties.schema.tables[].columns[].quotedName",
        "2021-11-01",
        null,
      ],
      [
        "properties.schema.tables[].columns[].dataSize",
        "2021-11-01",
        null,
      ],
      [
        "properties.schema.tables[].columns[].dataType",
        "2021-11-01",
        null,
      ],
      [
        "properties.schema.tables[].quotedName",
        "2021-11-01",
        null,
      ],
      [
        "properties.schema.masterSyncMemberName",
        "2021-11-01",
        null,
      ],
      [
        "properties.enableConflictLogging",
        "2021-11-01",
        null,
      ],
      [
        "properties.conflictLoggingRetentionInDays",
        "2021-11-01",
        null,
      ],
      [
        "properties.usePrivateLinkConnection",
        "2021-11-01",
        null,
      ],
      [
        "sku",
        "2021-11-01",
        null,
      ],
      [
        "sku.name",
        "2021-11-01",
        null,
      ],
      [
        "sku.tier",
        "2021-11-01",
        null,
      ],
      [
        "sku.size",
        "2021-11-01",
        null,
      ],
      [
        "sku.family",
        "2021-11-01",
        null,
      ],
      [
        "sku.capacity",
        "2021-11-01",
        null,
      ],
      [
        "identity",
        "2025-02-01-preview",
        null,
      ],
      [
        "identity.type",
        "2025-01-01",
        null,
      ],
      [
        "identity.tenantId",
        "2025-01-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SyncGroupSchemaTableColumnInput = z.object({
  "quotedName": z.string().describe("Quoted name of sync group table column.")
    .nullish(),
  "dataSize": z.string().describe("Data size of the column.").nullish(),
  "dataType": z.string().describe("Data type of the column.").nullish(),
});

const SyncGroupSchemaTableInput = z.object({
  "columns": z.array(SyncGroupSchemaTableColumnInput).describe(
    "List of columns in sync group schema.",
  ).nullish(),
  "quotedName": z.string().describe("Quoted name of sync group schema table.")
    .nullish(),
});

const SyncGroupSchemaInput = z.object({
  "tables": z.array(SyncGroupSchemaTableInput).describe(
    "List of tables in sync group schema.",
  ).nullish(),
  "masterSyncMemberName": z.string().describe(
    "Name of master sync member where the schema is from.",
  ).nullish(),
});

const SyncGroupPropertiesInput = z.object({
  "interval": z.number().int().describe("Sync interval of the sync group.")
    .nullish(),
  "conflictResolutionPolicy": z.string().describe(
    "Conflict resolution policy of the sync group. Known values: HubWin, MemberWin.",
  ).nullish(),
  "syncDatabaseId": z.string().describe(
    "ARM resource id of the sync database in the sync group.",
  ).nullish(),
  "hubDatabaseUserName": z.string().describe(
    "User name for the sync group hub database credential.",
  ).nullish(),
  "hubDatabasePassword": z.string().meta({ sensitive: true }).describe(
    "Password for the sync group hub database credential.",
  ).nullish(),
  "schema": SyncGroupSchemaInput.describe("Sync schema of the sync group.")
    .nullish(),
  "enableConflictLogging": z.boolean().describe(
    "If conflict logging is enabled.",
  ).nullish(),
  "conflictLoggingRetentionInDays": z.number().int().describe(
    "Conflict logging retention period.",
  ).nullish(),
  "usePrivateLinkConnection": z.boolean().describe(
    "If use private link connection is enabled.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU, typically, a letter + Number code, e.g. P3.",
  ),
  "tier": z.string().describe(
    "The tier or edition of the particular SKU, e.g. Basic, Premium.",
  ).nullish(),
  "size": z.string().describe("Size of the particular SKU").nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe("Capacity of the particular SKU.")
    .nullish(),
});

const DataSyncParticipantUserAssignedIdentityInput = z.object({});

const DataSyncParticipantIdentityInput = z.object({
  "type": z.string().describe(
    "The Datasync identity type Known values: None, SystemAssigned, UserAssigned, SystemAssignedUserAssigned.",
  ),
  "tenantId": z.string().describe("The DataSync participant identity tenant id")
    .nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    DataSyncParticipantUserAssignedIdentityInput.nullable(),
  ).describe("The resource ids of the user assigned identities to use")
    .nullish(),
});

const SyncGroupSchemaTableColumnCreate: z.ZodType = z.object({
  "quotedName": z.string().nullish(),
  "dataSize": z.string().nullish(),
  "dataType": z.string().nullish(),
});

const SyncGroupSchemaTableCreate: z.ZodType = z.object({
  "columns": z.array(SyncGroupSchemaTableColumnCreate).nullish(),
  "quotedName": z.string().nullish(),
});

const SyncGroupSchemaCreate: z.ZodType = z.object({
  "tables": z.array(SyncGroupSchemaTableCreate).nullish(),
  "masterSyncMemberName": z.string().nullish(),
});

const SyncGroupPropertiesCreate: z.ZodType = z.object({
  "interval": z.number().int().nullish(),
  "conflictResolutionPolicy": z.string().nullish(),
  "syncDatabaseId": z.string().nullish(),
  "hubDatabaseUserName": z.string().nullish(),
  "hubDatabasePassword": z.string().nullish(),
  "schema": SyncGroupSchemaCreate.nullish(),
  "enableConflictLogging": z.boolean().nullish(),
  "conflictLoggingRetentionInDays": z.number().int().nullish(),
  "usePrivateLinkConnection": z.boolean().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const DataSyncParticipantUserAssignedIdentityCreate: z.ZodType = z.object({});

const DataSyncParticipantIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    DataSyncParticipantUserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const SyncGroupSchemaTableColumnUpdate: z.ZodType = z.object({
  "quotedName": z.string().nullish(),
  "dataSize": z.string().nullish(),
  "dataType": z.string().nullish(),
});

const SyncGroupSchemaTableUpdate: z.ZodType = z.object({
  "columns": z.array(SyncGroupSchemaTableColumnUpdate).nullish(),
  "quotedName": z.string().nullish(),
});

const SyncGroupSchemaUpdate: z.ZodType = z.object({
  "tables": z.array(SyncGroupSchemaTableUpdate).nullish(),
  "masterSyncMemberName": z.string().nullish(),
});

const SyncGroupPropertiesUpdate: z.ZodType = z.object({
  "interval": z.number().int().nullish(),
  "conflictResolutionPolicy": z.string().nullish(),
  "syncDatabaseId": z.string().nullish(),
  "hubDatabaseUserName": z.string().nullish(),
  "hubDatabasePassword": z.string().nullish(),
  "schema": SyncGroupSchemaUpdate.nullish(),
  "enableConflictLogging": z.boolean().nullish(),
  "conflictLoggingRetentionInDays": z.number().int().nullish(),
  "usePrivateLinkConnection": z.boolean().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const DataSyncParticipantUserAssignedIdentityUpdate: z.ZodType = z.object({});

const DataSyncParticipantIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    DataSyncParticipantUserAssignedIdentityUpdate.nullable(),
  ).nullish(),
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

const SyncGroupSchemaTableColumn = z.looseObject({
  "quotedName": z.string().describe("Quoted name of sync group table column.")
    .nullish(),
  "dataSize": z.string().describe("Data size of the column.").nullish(),
  "dataType": z.string().describe("Data type of the column.").nullish(),
});

const SyncGroupSchemaTable = z.looseObject({
  "columns": z.array(SyncGroupSchemaTableColumn).describe(
    "List of columns in sync group schema.",
  ).nullish(),
  "quotedName": z.string().describe("Quoted name of sync group schema table.")
    .nullish(),
});

const SyncGroupSchema = z.looseObject({
  "tables": z.array(SyncGroupSchemaTable).describe(
    "List of tables in sync group schema.",
  ).nullish(),
  "masterSyncMemberName": z.string().describe(
    "Name of master sync member where the schema is from.",
  ).nullish(),
});

const SyncGroupProperties = z.looseObject({
  "interval": z.number().int().describe("Sync interval of the sync group.")
    .nullish(),
  "lastSyncTime": z.string().describe("Last sync time of the sync group.")
    .nullish(),
  "conflictResolutionPolicy": z.string().describe(
    "Conflict resolution policy of the sync group.",
  ).nullish(),
  "syncDatabaseId": z.string().describe(
    "ARM resource id of the sync database in the sync group.",
  ).nullish(),
  "hubDatabaseUserName": z.string().describe(
    "User name for the sync group hub database credential.",
  ).nullish(),
  "hubDatabasePassword": z.string().meta({ sensitive: true }).describe(
    "Password for the sync group hub database credential.",
  ).nullish(),
  "syncState": z.string().describe("Sync state of the sync group.").nullish(),
  "schema": SyncGroupSchema.describe("Sync schema of the sync group.")
    .nullish(),
  "enableConflictLogging": z.boolean().describe(
    "If conflict logging is enabled.",
  ).nullish(),
  "conflictLoggingRetentionInDays": z.number().int().describe(
    "Conflict logging retention period.",
  ).nullish(),
  "usePrivateLinkConnection": z.boolean().describe(
    "If use private link connection is enabled.",
  ).nullish(),
  "privateEndpointName": z.string().describe(
    "Private endpoint name of the sync group if use private link connection is enabled.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU, typically, a letter + Number code, e.g. P3.",
  ).nullish(),
  "tier": z.string().describe(
    "The tier or edition of the particular SKU, e.g. Basic, Premium.",
  ).nullish(),
  "size": z.string().describe("Size of the particular SKU").nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe("Capacity of the particular SKU.")
    .nullish(),
});

const DataSyncParticipantUserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe("The Azure Active Directory principal id.")
    .nullish(),
  "clientId": z.string().describe("The Azure Active Directory client id.")
    .nullish(),
});

const DataSyncParticipantIdentity = z.looseObject({
  "type": z.string().describe("The Datasync identity type").nullish(),
  "tenantId": z.string().describe("The DataSync participant identity tenant id")
    .nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    DataSyncParticipantUserAssignedIdentity.nullable(),
  ).describe("The resource ids of the user assigned identities to use")
    .nullish(),
});

const SyncGroup = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the sync group.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SyncGroupProperties.describe("Resource properties.").nullish(),
  "sku": Sku.describe("The name and capacity of the SKU.").nullish(),
  "identity": DataSyncParticipantIdentity.describe(
    "Sync group authentication information.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SyncGroupPropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "identity": DataSyncParticipantIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SyncGroupPropertiesUpdate.nullish(),
  "sku": SkuUpdate.nullish(),
  "identity": DataSyncParticipantIdentityUpdate.nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "serverName": z.string().describe("Path parameter serverName.").optional(),
  "databaseName": z.string().describe("Path parameter databaseName.")
    .optional(),
  "name": z.string().describe(
    "Name of the server-database-sync-group (path parameter syncGroupName).",
  ).optional(),
  "properties": SyncGroupPropertiesInput.describe("Resource properties.")
    .nullish(),
  "sku": SkuInput.describe("The name and capacity of the SKU.").nullish(),
  "identity": DataSyncParticipantIdentityInput.describe(
    "Sync group authentication information.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Sql/servers/databases/syncGroups. Registered at `@swamp/azure/sql/server-database-sync-group`. */
export const model = {
  type: "@swamp/azure/sql/server-database-sync-group",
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
        "Microsoft.Sql/servers/databases/syncGroups as last read from Azure",
      schema: SyncGroup,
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
        "A server-database-sync-group found by list, named from its ARM ID",
      schema: SyncGroup,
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
        "Create the server-database-sync-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a sync group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the server-database-sync-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a sync group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a sync group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List server-database-sync-group resources; each is stored as an item named from its ARM ID. Operations: listByDatabase.",
      arguments: z.object({
        listOperation: z.enum(["listByDatabase"]).default("listByDatabase")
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
    "cancelSync": {
      description: "Cancels a sync group synchronization.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cancelSync"],
          "cancelSync",
          args,
          true,
        ),
    },
    "listHubSchemas": {
      description: "Gets a collection of hub database schemas.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listHubSchemas"],
          "listHubSchemas",
          args,
          false,
          "secretResult",
        ),
    },
    "listLogs": {
      description: "Gets a collection of sync group logs.",
      arguments: z.object({
        "startTime": z.string().describe("Get logs generated after this time."),
        "endTime": z.string().describe("Get logs generated before this time."),
        "type": z.string().describe(
          "The types of logs to retrieve. Known values: All, Error, Warning, Success.",
        ),
        "continuationToken": z.string().describe(
          "The continuation token for this operation.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["listLogs"], "listLogs", args, false),
    },
    "refreshHubSchema": {
      description: "Refreshes a hub database schema.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshHubSchema"],
          "refreshHubSchema",
          args,
          true,
        ),
    },
    "triggerSync": {
      description: "Triggers a sync group synchronization.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["triggerSync"],
          "triggerSync",
          args,
          true,
        ),
    },
  },
};
