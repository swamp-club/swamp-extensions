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

// Auto-generated extension model for @swamp/azure/synapse/workspace-sql-database
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Synapse/workspaces/sqlDatabases.
 *
 * Gets a SqlDatabase.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlDatabases/{sqlDatabaseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlDatabases/{sqlDatabaseName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-04-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlDatabases/{sqlDatabaseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlDatabases/{sqlDatabaseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-04-01-preview",
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlDatabases",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Synapse",
    "resourceType": "workspaces/sqlDatabases",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlDatabases/{sqlDatabaseName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "sqlDatabaseName": "name",
    },
    "knownApiVersions": [
      "2020-04-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SqlDatabaseDataRetentionInput = z.object({
  "retentionPeriod": z.string().describe(
    "Specifies the data retention period (ISO8601 format).",
  ).nullish(),
  "dropRetentionPeriod": z.string().describe(
    "Specifies the dropped database retention period (ISO8601 format).",
  ).nullish(),
});

const SqlDatabasePropertiesInput = z.object({
  "collation": z.string().describe(
    "The collation of the database. Set at create; cannot change.",
  ).nullish(),
  "storageRedundancy": z.string().describe(
    "The storage redundancy of the database. Known values: Local, Geo, Zone, GeoZone. Set at create; cannot change.",
  ).nullish(),
  "dataRetention": SqlDatabaseDataRetentionInput.describe(
    "Sql database data retention.",
  ).nullish(),
});

const SqlDatabaseDataRetentionCreate: z.ZodType = z.object({
  "retentionPeriod": z.string().nullish(),
  "dropRetentionPeriod": z.string().nullish(),
});

const SqlDatabasePropertiesCreate: z.ZodType = z.object({
  "collation": z.string().nullish(),
  "storageRedundancy": z.string().nullish(),
  "dataRetention": SqlDatabaseDataRetentionCreate.nullish(),
});

const SqlDatabaseDataRetentionUpdate: z.ZodType = z.object({
  "retentionPeriod": z.string().nullish(),
  "dropRetentionPeriod": z.string().nullish(),
});

const SqlDatabasePropertiesUpdate: z.ZodType = z.object({
  "dataRetention": SqlDatabaseDataRetentionUpdate.nullish(),
});

const SystemData = z.looseObject({
  "createdBy": z.string().describe(
    "A string identifier for the identity that created the resource.",
  ).nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource: <User|Application|ManagedIdentity|Key>",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "A string identifier for the identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource: <User|Application|ManagedIdentity|Key>",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of last modification (UTC).",
  ).nullish(),
});

const SqlDatabaseDataRetention = z.looseObject({
  "retentionPeriod": z.string().describe(
    "Specifies the data retention period (ISO8601 format).",
  ).nullish(),
  "dropRetentionPeriod": z.string().describe(
    "Specifies the dropped database retention period (ISO8601 format).",
  ).nullish(),
});

const SqlDatabaseProperties = z.looseObject({
  "status": z.string().describe("The status of the database.").nullish(),
  "collation": z.string().describe("The collation of the database.").nullish(),
  "databaseGuid": z.string().describe("The Guid of the database.").nullish(),
  "storageRedundancy": z.string().describe(
    "The storage redundancy of the database.",
  ).nullish(),
  "dataRetention": SqlDatabaseDataRetention.describe(
    "Sql database data retention.",
  ).nullish(),
});

const SqlDatabase = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "systemData": SystemData.describe("SystemData of SqlDatabase.").nullish(),
  "properties": SqlDatabaseProperties.describe("Resource properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SqlDatabasePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SqlDatabasePropertiesUpdate.nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-sql-database (path parameter sqlDatabaseName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": SqlDatabasePropertiesInput.describe("Resource properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Synapse/workspaces/sqlDatabases. Registered at `@swamp/azure/synapse/workspace-sql-database`. */
export const model = {
  type: "@swamp/azure/synapse/workspace-sql-database",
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
        "Microsoft.Synapse/workspaces/sqlDatabases as last read from Azure",
      schema: SqlDatabase,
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
        "A workspace-sql-database found by list, named from its ARM ID",
      schema: SqlDatabase,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-sql-database, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a SqlDatabase.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-sql-database is gone.",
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
      description: "Deletes the SqlDatabase.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-sql-database resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
      arguments: z.object({
        listOperation: z.enum(["listByWorkspace"]).default("listByWorkspace")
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
