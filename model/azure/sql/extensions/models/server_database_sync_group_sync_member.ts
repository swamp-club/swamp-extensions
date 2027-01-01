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

// Auto-generated extension model for @swamp/azure/sql/server-database-sync-group-sync-member
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/servers/databases/syncGroups/syncMembers.
 *
 * An Azure SQL Database sync member.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups/{syncGroupName}/syncMembers/{syncMemberName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups/{syncGroupName}/syncMembers/{syncMemberName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups/{syncGroupName}/syncMembers/{syncMemberName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups/{syncGroupName}/syncMembers/{syncMemberName}",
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
  "list:listBySyncGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups/{syncGroupName}/syncMembers",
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
  "refreshMemberSchema": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups/{syncGroupName}/syncMembers/{syncMemberName}/refreshSchema",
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
  "listMemberSchemas": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups/{syncGroupName}/syncMembers/{syncMemberName}/schemas",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "servers/databases/syncGroups/syncMembers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/syncGroups/{syncGroupName}/syncMembers/{syncMemberName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "serverName",
      "databaseName": "databaseName",
      "syncGroupName": "syncGroupName",
      "syncMemberName": "name",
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
        "properties.databaseType",
        "2021-11-01",
        null,
      ],
      [
        "properties.syncAgentId",
        "2021-11-01",
        null,
      ],
      [
        "properties.sqlServerDatabaseId",
        "2021-11-01",
        null,
      ],
      [
        "properties.syncMemberAzureDatabaseResourceId",
        "2021-11-01",
        null,
      ],
      [
        "properties.usePrivateLinkConnection",
        "2021-11-01",
        null,
      ],
      [
        "properties.serverName",
        "2021-11-01",
        null,
      ],
      [
        "properties.databaseName",
        "2021-11-01",
        null,
      ],
      [
        "properties.userName",
        "2021-11-01",
        null,
      ],
      [
        "properties.password",
        "2021-11-01",
        null,
      ],
      [
        "properties.syncDirection",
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

const SyncMemberPropertiesInput = z.object({
  "databaseType": z.string().describe(
    "Database type of the sync member. Known values: AzureSqlDatabase, SqlServerDatabase.",
  ).nullish(),
  "syncAgentId": z.string().describe(
    "ARM resource id of the sync agent in the sync member.",
  ).nullish(),
  "sqlServerDatabaseId": z.string().describe(
    "SQL Server database id of the sync member.",
  ).nullish(),
  "syncMemberAzureDatabaseResourceId": z.string().describe(
    "ARM resource id of the sync member logical database, for sync members in Azure.",
  ).nullish(),
  "usePrivateLinkConnection": z.boolean().describe(
    "Whether to use private link connection.",
  ).nullish(),
  "serverName": z.string().describe(
    "Server name of the member database in the sync member",
  ).nullish(),
  "databaseName": z.string().describe(
    "Database name of the member database in the sync member.",
  ).nullish(),
  "userName": z.string().describe(
    "User name of the member database in the sync member.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password of the member database in the sync member.",
  ).nullish(),
  "syncDirection": z.string().describe(
    "Sync direction of the sync member. Known values: Bidirectional, OneWayMemberToHub, OneWayHubToMember.",
  ).nullish(),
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

const SyncMemberPropertiesCreate: z.ZodType = z.object({
  "databaseType": z.string().nullish(),
  "syncAgentId": z.string().nullish(),
  "sqlServerDatabaseId": z.string().nullish(),
  "syncMemberAzureDatabaseResourceId": z.string().nullish(),
  "usePrivateLinkConnection": z.boolean().nullish(),
  "serverName": z.string().nullish(),
  "databaseName": z.string().nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "syncDirection": z.string().nullish(),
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

const SyncMemberPropertiesUpdate: z.ZodType = z.object({
  "databaseType": z.string().nullish(),
  "syncAgentId": z.string().nullish(),
  "sqlServerDatabaseId": z.string().nullish(),
  "syncMemberAzureDatabaseResourceId": z.string().nullish(),
  "usePrivateLinkConnection": z.boolean().nullish(),
  "serverName": z.string().nullish(),
  "databaseName": z.string().nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "syncDirection": z.string().nullish(),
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

const SyncMemberProperties = z.looseObject({
  "databaseType": z.string().describe("Database type of the sync member.")
    .nullish(),
  "syncAgentId": z.string().describe(
    "ARM resource id of the sync agent in the sync member.",
  ).nullish(),
  "sqlServerDatabaseId": z.string().describe(
    "SQL Server database id of the sync member.",
  ).nullish(),
  "syncMemberAzureDatabaseResourceId": z.string().describe(
    "ARM resource id of the sync member logical database, for sync members in Azure.",
  ).nullish(),
  "usePrivateLinkConnection": z.boolean().describe(
    "Whether to use private link connection.",
  ).nullish(),
  "privateEndpointName": z.string().describe(
    "Private endpoint name of the sync member if use private link connection is enabled, for sync members in Azure.",
  ).nullish(),
  "serverName": z.string().describe(
    "Server name of the member database in the sync member",
  ).nullish(),
  "databaseName": z.string().describe(
    "Database name of the member database in the sync member.",
  ).nullish(),
  "userName": z.string().describe(
    "User name of the member database in the sync member.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password of the member database in the sync member.",
  ).nullish(),
  "syncDirection": z.string().describe("Sync direction of the sync member.")
    .nullish(),
  "syncState": z.string().describe("Sync state of the sync member.").nullish(),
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

const SyncMember = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the sync member.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SyncMemberProperties.describe("Resource properties.").nullish(),
  "identity": DataSyncParticipantIdentity.describe(
    "Sync member authentication information.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SyncMemberPropertiesCreate.nullish(),
  "identity": DataSyncParticipantIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SyncMemberPropertiesUpdate.nullish(),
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
  "syncGroupName": z.string().describe("Path parameter syncGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the server-database-sync-group-sync-member (path parameter syncMemberName).",
  ).optional(),
  "properties": SyncMemberPropertiesInput.describe("Resource properties.")
    .nullish(),
  "identity": DataSyncParticipantIdentityInput.describe(
    "Sync member authentication information.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Sql/servers/databases/syncGroups/syncMembers. Registered at `@swamp/azure/sql/server-database-sync-group-sync-member`. */
export const model = {
  type: "@swamp/azure/sql/server-database-sync-group-sync-member",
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
        "Microsoft.Sql/servers/databases/syncGroups/syncMembers as last read from Azure",
      schema: SyncMember,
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
        "A server-database-sync-group-sync-member found by list, named from its ARM ID",
      schema: SyncMember,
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
        "Create the server-database-sync-group-sync-member, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a sync member.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the server-database-sync-group-sync-member is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing sync member.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a sync member.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List server-database-sync-group-sync-member resources; each is stored as an item named from its ARM ID. Operations: listBySyncGroup.",
      arguments: z.object({
        listOperation: z.enum(["listBySyncGroup"]).default("listBySyncGroup")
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
    "refreshMemberSchema": {
      description: "Refreshes a sync member database schema.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshMemberSchema"],
          "refreshMemberSchema",
          args,
          true,
        ),
    },
    "listMemberSchemas": {
      description: "Gets a sync member database schema.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMemberSchemas"],
          "listMemberSchemas",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
