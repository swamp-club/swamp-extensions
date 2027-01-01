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

// Auto-generated extension model for @swamp/azure/synapse/workspace-sql-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Synapse/workspaces/sqlPools.
 *
 * Get SQL pool properties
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2020-04-01-preview",
      "2019-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2020-04-01-preview",
      "2019-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2020-04-01-preview",
      "2019-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2020-04-01-preview",
      "2019-06-01-preview",
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2020-04-01-preview",
      "2019-06-01-preview",
    ],
  },
  "listCurrent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/currentSensitivityLabels",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "sqlPoolsDatawareHouseQueriesGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/dataWarehouseQueries",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
    ],
  },
  "sqlPoolOperationsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/operations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "pause": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/pause",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2020-04-01-preview",
      "2019-06-01-preview",
    ],
  },
  "listRecommended": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/recommendedSensitivityLabels",
    "lro": false,
    "query": [
      {
        "arg": "includeDisabledRecommendations",
        "wire": "includeDisabledRecommendations",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "sqlPoolRestorePointsCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/restorePoints",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "restorePointLabel",
        "wire": "restorePointLabel",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "resume": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/resume",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2020-04-01-preview",
      "2019-06-01-preview",
    ],
  },
  "sqlPoolUsagesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/usages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "sqlPoolSensitivityLabelsUpdate": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/currentSensitivityLabels",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "operations",
        "wire": "operations",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "sqlPoolsDatawareHouseQueriesStepsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/dataWarehouseQueries/{dataWarehouseQueriesId}/steps",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
    ],
    "pathArgs": {
      "dataWarehouseQueriesId": "dataWarehouseQueriesId",
    },
  },
  "sqlPoolMaintenanceWindowOptionsGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/maintenanceWindowOptions/current",
    "lro": false,
    "query": [
      {
        "arg": "maintenanceWindowOptionsName",
        "wire": "maintenanceWindowOptionsName",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "sqlPoolRecommendedSensitivityLabelsUpdate": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/recommendedSensitivityLabels",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "operations",
        "wire": "operations",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Synapse",
    "resourceType": "workspaces/sqlPools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "sqlPoolName": "name",
    },
    "knownApiVersions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2020-04-01-preview",
      "2019-06-01-preview",
    ],
    "fieldVersions": [
      [
        "tags",
        "2020-12-01",
        null,
      ],
      [
        "location",
        "2020-12-01",
        null,
      ],
      [
        "sku",
        "2020-12-01",
        null,
      ],
      [
        "sku.tier",
        "2020-12-01",
        null,
      ],
      [
        "sku.name",
        "2020-12-01",
        null,
      ],
      [
        "sku.capacity",
        "2020-12-01",
        null,
      ],
      [
        "properties",
        "2020-12-01",
        null,
      ],
      [
        "properties.maxSizeBytes",
        "2020-12-01",
        null,
      ],
      [
        "properties.collation",
        "2020-12-01",
        null,
      ],
      [
        "properties.sourceDatabaseId",
        "2020-12-01",
        null,
      ],
      [
        "properties.recoverableDatabaseId",
        "2020-12-01",
        null,
      ],
      [
        "properties.provisioningState",
        "2020-12-01",
        null,
      ],
      [
        "properties.restorePointInTime",
        "2020-12-01",
        null,
      ],
      [
        "properties.createMode",
        "2020-12-01",
        null,
      ],
      [
        "properties.storageAccountType",
        "2020-12-01",
        null,
      ],
      [
        "properties.sourceDatabaseDeletionDate",
        "2021-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SkuInput = z.object({
  "tier": z.string().describe("The service tier Set at create; cannot change.")
    .nullish(),
  "name": z.string().describe("The SKU name").nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const SqlPoolResourcePropertiesInput = z.object({
  "maxSizeBytes": z.number().int().describe("Maximum size in bytes").nullish(),
  "collation": z.string().describe(
    "Collation mode Set at create; cannot change.",
  ).nullish(),
  "sourceDatabaseId": z.string().describe("Source database to create from")
    .nullish(),
  "recoverableDatabaseId": z.string().describe(
    "Backup database to restore from",
  ).nullish(),
  "provisioningState": z.string().describe("Resource state").nullish(),
  "restorePointInTime": z.string().describe(
    "Snapshot time to restore Set at create; cannot change.",
  ).nullish(),
  "createMode": z.string().describe(
    "Specifies the mode of sql pool creation.\n\nDefault: regular sql pool creation.\n\nPointInTimeRestore: Creates a sql pool by restoring a point in time backup of an existing sql pool. sourceDatabaseId must be specified as the resource ID of the existing sql pool, and restorePointInTime must be specified.\n\nRecovery: Creates a sql pool by a geo-replicated backup. sourceDatabaseId  must be specified as the recoverableDatabaseId to restore.\n\nRestore: Creates a sql pool by restoring a backup of a deleted sql  pool. SourceDatabaseId should be the sql pool's original resource ID. SourceDatabaseId and sourceDatabaseDeletionDate must be specified. Known values: Default, PointInTimeRestore, Recovery, Restore.",
  ).nullish(),
  "storageAccountType": z.string().describe(
    "The storage account type used to store backups for this sql pool. Known values: GRS, LRS.",
  ).nullish(),
  "sourceDatabaseDeletionDate": z.string().describe(
    "Specifies the time that the sql pool was deleted Set at create; cannot change.",
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "tier": z.string().nullish(),
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const SqlPoolResourcePropertiesCreate: z.ZodType = z.object({
  "maxSizeBytes": z.number().int().nullish(),
  "collation": z.string().nullish(),
  "sourceDatabaseId": z.string().nullish(),
  "recoverableDatabaseId": z.string().nullish(),
  "provisioningState": z.string().nullish(),
  "restorePointInTime": z.string().nullish(),
  "createMode": z.string().nullish(),
  "storageAccountType": z.string().nullish(),
  "sourceDatabaseDeletionDate": z.string().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const SqlPoolResourcePropertiesUpdate: z.ZodType = z.object({
  "maxSizeBytes": z.number().int().nullish(),
  "sourceDatabaseId": z.string().nullish(),
  "recoverableDatabaseId": z.string().nullish(),
  "provisioningState": z.string().nullish(),
  "createMode": z.string().nullish(),
  "storageAccountType": z.string().nullish(),
});

const SensitivityLabelPropertiesInput = z.object({
  "labelName": z.string().describe("The label name.").nullish(),
  "labelId": z.string().describe("The label ID.").nullish(),
  "informationType": z.string().describe("The information type.").nullish(),
  "informationTypeId": z.string().describe("The information type ID.")
    .nullish(),
  "rank": z.enum(["None", "Low", "Medium", "High", "Critical"]).nullish(),
});

const SensitivityLabelInput = z.object({
  "properties": SensitivityLabelPropertiesInput.describe("Resource properties.")
    .nullish(),
});

const SensitivityLabelUpdatePropertiesInput = z.object({
  "op": z.enum(["set", "remove"]),
  "schema": z.string().describe("Schema name of the column to update."),
  "table": z.string().describe("Table name of the column to update."),
  "column": z.string().describe("Column name to update."),
  "sensitivityLabel": SensitivityLabelInput.describe(
    "The sensitivity label information to apply on a column.",
  ).nullish(),
});

const SensitivityLabelUpdateInput = z.object({
  "properties": SensitivityLabelUpdatePropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
});

const RecommendedSensitivityLabelUpdatePropertiesInput = z.object({
  "op": z.enum(["enable", "disable"]),
  "schema": z.string().describe("Schema name of the column to update."),
  "table": z.string().describe("Table name of the column to update."),
  "column": z.string().describe("Column name to update."),
});

const RecommendedSensitivityLabelUpdateInput = z.object({
  "properties": RecommendedSensitivityLabelUpdatePropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
});

const Sku = z.looseObject({
  "tier": z.string().describe("The service tier").nullish(),
  "name": z.string().describe("The SKU name").nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const SqlPoolResourceProperties = z.looseObject({
  "maxSizeBytes": z.number().int().describe("Maximum size in bytes").nullish(),
  "collation": z.string().describe("Collation mode").nullish(),
  "sourceDatabaseId": z.string().describe("Source database to create from")
    .nullish(),
  "recoverableDatabaseId": z.string().describe(
    "Backup database to restore from",
  ).nullish(),
  "provisioningState": z.string().describe("Resource state").nullish(),
  "status": z.string().describe("Resource status").nullish(),
  "restorePointInTime": z.string().describe("Snapshot time to restore")
    .nullish(),
  "createMode": z.string().describe(
    "Specifies the mode of sql pool creation.\n\nDefault: regular sql pool creation.\n\nPointInTimeRestore: Creates a sql pool by restoring a point in time backup of an existing sql pool. sourceDatabaseId must be specified as the resource ID of the existing sql pool, and restorePointInTime must be specified.\n\nRecovery: Creates a sql pool by a geo-replicated backup. sourceDatabaseId  must be specified as the recoverableDatabaseId to restore.\n\nRestore: Creates a sql pool by restoring a backup of a deleted sql  pool. SourceDatabaseId should be the sql pool's original resource ID. SourceDatabaseId and sourceDatabaseDeletionDate must be specified.",
  ).nullish(),
  "creationDate": z.string().describe("Date the SQL pool was created")
    .nullish(),
  "storageAccountType": z.string().describe(
    "The storage account type used to store backups for this sql pool.",
  ).nullish(),
  "sourceDatabaseDeletionDate": z.string().describe(
    "Specifies the time that the sql pool was deleted",
  ).nullish(),
});

const SqlPool = z.looseObject({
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
  "sku": Sku.describe("SQL pool SKU").nullish(),
  "properties": SqlPoolResourceProperties.describe("SQL pool properties")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "sku": SkuCreate.nullish(),
  "properties": SqlPoolResourcePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "sku": SkuUpdate.nullish(),
  "properties": SqlPoolResourcePropertiesUpdate.nullish(),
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
    "Name of the workspace-sql-pool (path parameter sqlPoolName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "sku": SkuInput.describe("SQL pool SKU").nullish(),
  "properties": SqlPoolResourcePropertiesInput.describe("SQL pool properties")
    .nullish(),
});

/** Swamp extension model for Microsoft.Synapse/workspaces/sqlPools. Registered at `@swamp/azure/synapse/workspace-sql-pool`. */
export const model = {
  type: "@swamp/azure/synapse/workspace-sql-pool",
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
      description:
        "Methods added: sqlPoolSensitivityLabelsUpdate, sqlPoolsDatawareHouseQueriesStepsList, sqlPoolMaintenanceWindowOptionsGet, sqlPoolRecommendedSensitivityLabelsUpdate",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Microsoft.Synapse/workspaces/sqlPools as last read from Azure",
      schema: SqlPool,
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
      description: "A workspace-sql-pool found by list, named from its ARM ID",
      schema: SqlPool,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-sql-pool, or converge it to the definition (PUT is idempotent).",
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
      description: "Get SQL pool properties",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-sql-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Apply a partial update to a SQL pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a SQL pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-sql-pool resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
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
    "listCurrent": {
      description: "Gets SQL pool sensitivity labels.",
      arguments: z.object({
        "$filter": z.string().describe(
          "An OData filter expression that filters elements in the collection.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCurrent"],
          "listCurrent",
          args,
          false,
        ),
    },
    "sqlPoolsDatawareHouseQueriesGet": {
      description: "SQL pool DatawareHouse Queries",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["sqlPoolsDatawareHouseQueriesGet"],
          "sqlPoolsDatawareHouseQueriesGet",
          args,
          false,
        ),
    },
    "sqlPoolOperationsList": {
      description: "Gets a list of operations performed on the SQL pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["sqlPoolOperationsList"],
          "sqlPoolOperationsList",
          args,
          false,
        ),
    },
    "pause": {
      description: "Pause a SQL pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["pause"], "pause", args, true),
    },
    "listRecommended": {
      description: "Gets sensitivity labels of a given SQL pool.",
      arguments: z.object({
        "includeDisabledRecommendations": z.boolean().describe(
          "Specifies whether to include disabled recommendations or not.",
        ).optional(),
        "$skipToken": z.string().describe(
          "An OData query option to indicate how many elements to skip in the collection.",
        ).optional(),
        "$filter": z.string().describe(
          "An OData filter expression that filters elements in the collection.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listRecommended"],
          "listRecommended",
          args,
          false,
        ),
    },
    "sqlPoolRestorePointsCreate": {
      description: "Creates a restore point for a data warehouse.",
      arguments: z.object({
        "restorePointLabel": z.string().describe(
          "The restore point label to apply",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["sqlPoolRestorePointsCreate"],
          "sqlPoolRestorePointsCreate",
          args,
          true,
        ),
    },
    "resume": {
      description: "Resume a SQL pool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resume"], "resume", args, true),
    },
    "sqlPoolUsagesList": {
      description: "Gets SQL pool usages.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["sqlPoolUsagesList"],
          "sqlPoolUsagesList",
          args,
          false,
        ),
    },
    "sqlPoolSensitivityLabelsUpdate": {
      description:
        "Update sensitivity labels of a given SQL Pool using an operations batch.",
      arguments: z.object({
        "operations": z.array(SensitivityLabelUpdateInput).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["sqlPoolSensitivityLabelsUpdate"],
          "sqlPoolSensitivityLabelsUpdate",
          args,
          true,
        ),
    },
    "sqlPoolsDatawareHouseQueriesStepsList": {
      description: "SQL pool datawareHouse queries steps",
      arguments: z.object({
        "dataWarehouseQueriesId": z.string().describe(
          "Path parameter dataWarehouseQueriesId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["sqlPoolsDatawareHouseQueriesStepsList"],
          "sqlPoolsDatawareHouseQueriesStepsList",
          args,
          false,
        ),
    },
    "sqlPoolMaintenanceWindowOptionsGet": {
      description: "Get list of SQL pool's available maintenance windows.",
      arguments: z.object({
        "maintenanceWindowOptionsName": z.string().describe(
          "Maintenance window options name.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["sqlPoolMaintenanceWindowOptionsGet"],
          "sqlPoolMaintenanceWindowOptionsGet",
          args,
          false,
        ),
    },
    "sqlPoolRecommendedSensitivityLabelsUpdate": {
      description:
        "Update recommended sensitivity labels states of a given SQL Pool using an operations batch.",
      arguments: z.object({
        "operations": z.array(RecommendedSensitivityLabelUpdateInput).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["sqlPoolRecommendedSensitivityLabelsUpdate"],
          "sqlPoolRecommendedSensitivityLabelsUpdate",
          args,
          true,
        ),
    },
  },
};
