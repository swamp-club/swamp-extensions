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

// Auto-generated extension model for @swamp/azure/operationalinsights/workspace-table
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OperationalInsights/workspaces/tables.
 *
 * Workspace data table definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/tables/{tableName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/tables/{tableName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-12-01-preview",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/tables/{tableName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-12-01-preview",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/tables/{tableName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-12-01-preview",
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/tables",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-12-01-preview",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
    ],
  },
  "migrate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/tables/{tableName}/migrate",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-12-01-preview",
    ],
  },
  "cancelSearch": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/tables/{tableName}/cancelSearch",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OperationalInsights",
    "resourceType": "workspaces/tables",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/tables/{tableName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "tableName": "name",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-12-01-preview",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-01",
        null,
      ],
      [
        "properties",
        "2022-10-01",
        null,
      ],
      [
        "properties.retentionInDays",
        "2022-10-01",
        null,
      ],
      [
        "properties.totalRetentionInDays",
        "2022-10-01",
        null,
      ],
      [
        "properties.searchResults",
        "2022-10-01",
        null,
      ],
      [
        "properties.searchResults.query",
        "2022-10-01",
        null,
      ],
      [
        "properties.searchResults.description",
        "2022-10-01",
        null,
      ],
      [
        "properties.searchResults.limit",
        "2022-10-01",
        null,
      ],
      [
        "properties.searchResults.startSearchTime",
        "2022-10-01",
        null,
      ],
      [
        "properties.searchResults.endSearchTime",
        "2022-10-01",
        null,
      ],
      [
        "properties.restoredLogs",
        "2022-10-01",
        null,
      ],
      [
        "properties.restoredLogs.startRestoreTime",
        "2022-10-01",
        null,
      ],
      [
        "properties.restoredLogs.endRestoreTime",
        "2022-10-01",
        null,
      ],
      [
        "properties.restoredLogs.sourceTable",
        "2022-10-01",
        null,
      ],
      [
        "properties.plan",
        "2022-10-01",
        null,
      ],
      [
        "properties.protectionLevel",
        "2026-03-01",
        null,
      ],
      [
        "properties.schema",
        "2022-10-01",
        null,
      ],
      [
        "properties.schema.name",
        "2022-10-01",
        null,
      ],
      [
        "properties.schema.displayName",
        "2022-10-01",
        null,
      ],
      [
        "properties.schema.description",
        "2022-10-01",
        null,
      ],
      [
        "properties.schema.columns",
        "2022-10-01",
        null,
      ],
      [
        "properties.schema.columns[].name",
        "2022-10-01",
        null,
      ],
      [
        "properties.schema.columns[].type",
        "2022-10-01",
        null,
      ],
      [
        "properties.schema.columns[].dataTypeHint",
        "2022-10-01",
        null,
      ],
      [
        "properties.schema.columns[].displayName",
        "2022-10-01",
        null,
      ],
      [
        "properties.schema.columns[].description",
        "2022-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SearchResultsInput = z.object({
  "query": z.string().describe("Search job query.").nullish(),
  "description": z.string().describe("Search job Description.").nullish(),
  "limit": z.number().int().describe(
    "Limit the search job to return up to specified number of rows.",
  ).nullish(),
  "startSearchTime": z.string().describe(
    "The timestamp to start the search from (UTC)",
  ).nullish(),
  "endSearchTime": z.string().describe(
    "The timestamp to end the search by (UTC)",
  ).nullish(),
});

const RestoredLogsInput = z.object({
  "startRestoreTime": z.string().describe(
    "The timestamp to start the restore from (UTC).",
  ).nullish(),
  "endRestoreTime": z.string().describe(
    "The timestamp to end the restore by (UTC).",
  ).nullish(),
  "sourceTable": z.string().describe("The table to restore data from.")
    .nullish(),
});

const ColumnInput = z.object({
  "name": z.string().describe("Column name.").nullish(),
  "type": z.string().describe(
    "Column data type. Known values: string, int, long, real, boolean, dateTime, guid, dynamic.",
  ).nullish(),
  "dataTypeHint": z.string().describe(
    "Column data type logical hint. Known values: uri, guid, armPath, ip, vector16.",
  ).nullish(),
  "displayName": z.string().describe(
    "Column display name. Can be set at creation time; after creation, updates must either match column name or set to null/empty. If not provided, defaults to column name.",
  ).nullish(),
  "description": z.string().describe("Column description.").nullish(),
});

const SchemaInput = z.object({
  "name": z.string().describe("Table name.").nullish(),
  "displayName": z.string().describe("Table display name.").nullish(),
  "description": z.string().describe("Table description.").nullish(),
  "columns": z.array(ColumnInput).describe("A list of table custom columns.")
    .nullish(),
});

const TablePropertiesInput = z.object({
  "retentionInDays": z.number().int().describe(
    "In Analytics table: the tables analytics retention in days, between 4 and 730. Setting this property to -1 will default to the workspace retention. In Basic and Auxiliary table: read only property.",
  ).nullish(),
  "totalRetentionInDays": z.number().int().describe(
    "The table total retention in days, between 4 and 4383. Setting this property to -1 will default to retentionInDays.",
  ).nullish(),
  "searchResults": SearchResultsInput.describe(
    "Parameters of the search job that initiated this table.",
  ).nullish(),
  "restoredLogs": RestoredLogsInput.describe(
    "Parameters of the restore operation that initiated this table.",
  ).nullish(),
  "plan": z.string().describe(
    "Instruct the system how to handle and charge the logs ingested to this table. Known values: Basic, Analytics, Auxiliary.",
  ).nullish(),
  "protectionLevel": z.string().describe(
    "The protection level of the table. Determines the default data access isolation behavior. Known values: General, Protected.",
  ).nullish(),
  "schema": SchemaInput.describe("Table schema.").nullish(),
});

const SearchResultsCreate: z.ZodType = z.object({
  "query": z.string().nullish(),
  "description": z.string().nullish(),
  "limit": z.number().int().nullish(),
  "startSearchTime": z.string().nullish(),
  "endSearchTime": z.string().nullish(),
});

const RestoredLogsCreate: z.ZodType = z.object({
  "startRestoreTime": z.string().nullish(),
  "endRestoreTime": z.string().nullish(),
  "sourceTable": z.string().nullish(),
});

const ColumnCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "dataTypeHint": z.string().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
});

const SchemaCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "columns": z.array(ColumnCreate).nullish(),
});

const TablePropertiesCreate: z.ZodType = z.object({
  "retentionInDays": z.number().int().nullish(),
  "totalRetentionInDays": z.number().int().nullish(),
  "searchResults": SearchResultsCreate.nullish(),
  "restoredLogs": RestoredLogsCreate.nullish(),
  "plan": z.string().nullish(),
  "protectionLevel": z.string().nullish(),
  "schema": SchemaCreate.nullish(),
});

const SearchResultsUpdate: z.ZodType = z.object({
  "query": z.string().nullish(),
  "description": z.string().nullish(),
  "limit": z.number().int().nullish(),
  "startSearchTime": z.string().nullish(),
  "endSearchTime": z.string().nullish(),
});

const RestoredLogsUpdate: z.ZodType = z.object({
  "startRestoreTime": z.string().nullish(),
  "endRestoreTime": z.string().nullish(),
  "sourceTable": z.string().nullish(),
});

const ColumnUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "dataTypeHint": z.string().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
});

const SchemaUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "columns": z.array(ColumnUpdate).nullish(),
});

const TablePropertiesUpdate: z.ZodType = z.object({
  "retentionInDays": z.number().int().nullish(),
  "totalRetentionInDays": z.number().int().nullish(),
  "searchResults": SearchResultsUpdate.nullish(),
  "restoredLogs": RestoredLogsUpdate.nullish(),
  "plan": z.string().nullish(),
  "protectionLevel": z.string().nullish(),
  "schema": SchemaUpdate.nullish(),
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

const SearchResults = z.looseObject({
  "query": z.string().describe("Search job query.").nullish(),
  "description": z.string().describe("Search job Description.").nullish(),
  "limit": z.number().int().describe(
    "Limit the search job to return up to specified number of rows.",
  ).nullish(),
  "startSearchTime": z.string().describe(
    "The timestamp to start the search from (UTC)",
  ).nullish(),
  "endSearchTime": z.string().describe(
    "The timestamp to end the search by (UTC)",
  ).nullish(),
  "sourceTable": z.string().describe("The table used in the search job.")
    .nullish(),
  "azureAsyncOperationId": z.string().describe(
    "Search results table async operation id.",
  ).nullish(),
});

const RestoredLogs = z.looseObject({
  "startRestoreTime": z.string().describe(
    "The timestamp to start the restore from (UTC).",
  ).nullish(),
  "endRestoreTime": z.string().describe(
    "The timestamp to end the restore by (UTC).",
  ).nullish(),
  "sourceTable": z.string().describe("The table to restore data from.")
    .nullish(),
  "azureAsyncOperationId": z.string().describe(
    "Search results table async operation id.",
  ).nullish(),
});

const ResultStatistics = z.looseObject({
  "progress": z.number().describe("Search job completion percentage.")
    .nullish(),
  "ingestedRecords": z.number().int().describe(
    "The number of rows that were returned by the search job.",
  ).nullish(),
  "scannedGb": z.number().describe("Search job: Amount of scanned data.")
    .nullish(),
});

const Column = z.looseObject({
  "name": z.string().describe("Column name.").nullish(),
  "type": z.string().describe("Column data type.").nullish(),
  "dataTypeHint": z.string().describe("Column data type logical hint.")
    .nullish(),
  "displayName": z.string().describe(
    "Column display name. Can be set at creation time; after creation, updates must either match column name or set to null/empty. If not provided, defaults to column name.",
  ).nullish(),
  "description": z.string().describe("Column description.").nullish(),
  "isDefaultDisplay": z.boolean().describe("Is displayed by default.")
    .nullish(),
  "isHidden": z.boolean().describe("Is column hidden.").nullish(),
});

const Schema = z.looseObject({
  "name": z.string().describe("Table name.").nullish(),
  "displayName": z.string().describe("Table display name.").nullish(),
  "description": z.string().describe("Table description.").nullish(),
  "columns": z.array(Column).describe("A list of table custom columns.")
    .nullish(),
  "standardColumns": z.array(Column).describe(
    "A list of table standard columns.",
  ).nullish(),
  "categories": z.array(z.string()).describe("Table category.").nullish(),
  "labels": z.array(z.string()).describe("Table labels.").nullish(),
  "source": z.string().describe("Table's creator.").nullish(),
  "tableType": z.string().describe("Table's creator.").nullish(),
  "tableSubType": z.string().describe(
    "The subtype describes what APIs can be used to interact with the table, and what features are available against it.",
  ).nullish(),
  "solutions": z.array(z.string()).describe(
    "List of solutions the table is affiliated with",
  ).nullish(),
});

const TableProperties = z.looseObject({
  "retentionInDays": z.number().int().describe(
    "In Analytics table: the tables analytics retention in days, between 4 and 730. Setting this property to -1 will default to the workspace retention. In Basic and Auxiliary table: read only property.",
  ).nullish(),
  "totalRetentionInDays": z.number().int().describe(
    "The table total retention in days, between 4 and 4383. Setting this property to -1 will default to retentionInDays.",
  ).nullish(),
  "archiveRetentionInDays": z.number().int().describe(
    "The tables long-term retention in days. Calculated as (totalRetentionInDays-retentionInDays).",
  ).nullish(),
  "searchResults": SearchResults.describe(
    "Parameters of the search job that initiated this table.",
  ).nullish(),
  "restoredLogs": RestoredLogs.describe(
    "Parameters of the restore operation that initiated this table.",
  ).nullish(),
  "resultStatistics": ResultStatistics.describe(
    "Search job execution statistics.",
  ).nullish(),
  "plan": z.string().describe(
    "Instruct the system how to handle and charge the logs ingested to this table.",
  ).nullish(),
  "protectionLevel": z.string().describe(
    "The protection level of the table. Determines the default data access isolation behavior.",
  ).nullish(),
  "lastPlanModifiedDate": z.string().describe(
    "The timestamp that table plan was last modified (UTC).",
  ).nullish(),
  "schema": Schema.describe("Table schema.").nullish(),
  "provisioningState": z.string().describe(
    "Table's current provisioning state. If set to 'updating', indicates a resource lock due to ongoing operation, forbidding any update to the table until the ongoing operation is concluded.",
  ).nullish(),
  "retentionInDaysAsDefault": z.boolean().describe(
    "True - Value originates from workspace retention in days, False - Customer specific.",
  ).nullish(),
  "totalRetentionInDaysAsDefault": z.boolean().describe(
    "True - Value originates from retention in days, False - Customer specific.",
  ).nullish(),
});

const Table = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the table.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": TableProperties.describe("Table's properties.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": TablePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": TablePropertiesUpdate.nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-table (path parameter tableName).",
  ).optional(),
  "properties": TablePropertiesInput.describe("Table's properties.").nullish(),
});

/** Swamp extension model for Microsoft.OperationalInsights/workspaces/tables. Registered at `@swamp/azure/operationalinsights/workspace-table`. */
export const model = {
  type: "@swamp/azure/operationalinsights/workspace-table",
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
        "Microsoft.OperationalInsights/workspaces/tables as last read from Azure",
      schema: Table,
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
      description: "A workspace-table found by list, named from its ARM ID",
      schema: Table,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-table, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a Log Analytics workspace table.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-table is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Log Analytics workspace table.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Log Analytics workspace table.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-table resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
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
    "migrate": {
      description:
        "Migrate a Log Analytics table from support of the Data Collector API and Custom Fields features to support of Data Collection Rule-based Custom Logs.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["migrate"], "migrate", args, true),
    },
    "cancelSearch": {
      description:
        "Cancel a log analytics workspace search results table query run.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cancelSearch"],
          "cancelSearch",
          args,
          true,
        ),
    },
  },
};
