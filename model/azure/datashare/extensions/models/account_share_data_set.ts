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

// Auto-generated extension model for @swamp/azure/datashare/account-share-data-set
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataShare/accounts/shares/dataSets.
 *
 * Get a DataSet in a share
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shares/{shareName}/dataSets/{dataSetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shares/{shareName}/dataSets/{dataSetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shares/{shareName}/dataSets/{dataSetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
  },
  "list:listByShare": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shares/{shareName}/dataSets",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataShare",
    "resourceType": "accounts/shares/dataSets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shares/{shareName}/dataSets/{dataSetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "shareName": "shareName",
      "dataSetName": "name",
    },
    "knownApiVersions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
    "fieldVersions": [
      [
        "kind",
        "2019-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TableLevelSharingPropertiesInput = z.object({
  "externalTablesToExclude": z.array(z.string()).describe(
    "External tables to be excluded in the data set",
  ).nullish(),
  "externalTablesToInclude": z.array(z.string()).describe(
    "External tables to be included in the data set",
  ).nullish(),
  "materializedViewsToExclude": z.array(z.string()).describe(
    "Materialized views to be excluded in the data set",
  ).nullish(),
  "materializedViewsToInclude": z.array(z.string()).describe(
    "Materialized views to be included in the data set",
  ).nullish(),
  "tablesToExclude": z.array(z.string()).describe(
    "Tables to be excluded in the data set",
  ).nullish(),
  "tablesToInclude": z.array(z.string()).describe(
    "Tables to be included in the data set",
  ).nullish(),
});

const ADLSGen1FilePropertiesCreate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "fileName": z.string().nullish(),
  "folderPath": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
});

const ADLSGen1FolderPropertiesCreate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "folderPath": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
});

const ADLSGen2FilePropertiesCreate: z.ZodType = z.object({
  "filePath": z.string().nullish(),
  "fileSystem": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
});

const ADLSGen2FileSystemPropertiesCreate: z.ZodType = z.object({
  "fileSystem": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
});

const ADLSGen2FolderPropertiesCreate: z.ZodType = z.object({
  "fileSystem": z.string().nullish(),
  "folderPath": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
});

const BlobContainerPropertiesCreate: z.ZodType = z.object({
  "containerName": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
});

const BlobPropertiesCreate: z.ZodType = z.object({
  "containerName": z.string().nullish(),
  "filePath": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
});

const BlobFolderPropertiesCreate: z.ZodType = z.object({
  "containerName": z.string().nullish(),
  "prefix": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
});

const KustoClusterDataSetPropertiesCreate: z.ZodType = z.object({
  "kustoClusterResourceId": z.string().nullish(),
});

const KustoDatabaseDataSetPropertiesCreate: z.ZodType = z.object({
  "kustoDatabaseResourceId": z.string().nullish(),
});

const TableLevelSharingPropertiesCreate: z.ZodType = z.object({
  "externalTablesToExclude": z.array(z.string()).nullish(),
  "externalTablesToInclude": z.array(z.string()).nullish(),
  "materializedViewsToExclude": z.array(z.string()).nullish(),
  "materializedViewsToInclude": z.array(z.string()).nullish(),
  "tablesToExclude": z.array(z.string()).nullish(),
  "tablesToInclude": z.array(z.string()).nullish(),
});

const KustoTableDataSetPropertiesCreate: z.ZodType = z.object({
  "kustoDatabaseResourceId": z.string().nullish(),
  "tableLevelSharingProperties": TableLevelSharingPropertiesCreate.nullish(),
});

const SqlDBTablePropertiesCreate: z.ZodType = z.object({
  "databaseName": z.string().nullish(),
  "schemaName": z.string().nullish(),
  "sqlServerResourceId": z.string().nullish(),
  "tableName": z.string().nullish(),
});

const SqlDWTablePropertiesCreate: z.ZodType = z.object({
  "dataWarehouseName": z.string().nullish(),
  "schemaName": z.string().nullish(),
  "sqlServerResourceId": z.string().nullish(),
  "tableName": z.string().nullish(),
});

const SynapseWorkspaceSqlPoolTableDataSetPropertiesCreate: z.ZodType = z.object(
  {
    "synapseWorkspaceSqlPoolTableResourceId": z.string().nullish(),
  },
);

const SystemData = z.looseObject({
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
});

const DataSet = z.looseObject({
  "id": z.string().describe("The resource id of the azure resource").nullish(),
  "name": z.string().describe("Name of the azure resource").nullish(),
  "systemData": SystemData.describe("System Data of the Azure resource.")
    .nullish(),
  "type": z.string().describe("Type of the azure resource").nullish(),
  "kind": z.string().describe("Kind of data set.").nullish(),
});

const CreateBodySchema: z.ZodType = z.union([
  z.object({
    "kind": z.literal("AdlsGen1File"),
    "properties": ADLSGen1FilePropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("AdlsGen1Folder"),
    "properties": ADLSGen1FolderPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("AdlsGen2File"),
    "properties": ADLSGen2FilePropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("AdlsGen2FileSystem"),
    "properties": ADLSGen2FileSystemPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("AdlsGen2Folder"),
    "properties": ADLSGen2FolderPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("Container"),
    "properties": BlobContainerPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("Blob"),
    "properties": BlobPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("BlobFolder"),
    "properties": BlobFolderPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("KustoCluster"),
    "properties": KustoClusterDataSetPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("KustoDatabase"),
    "properties": KustoDatabaseDataSetPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("KustoTable"),
    "properties": KustoTableDataSetPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("SqlDBTable"),
    "properties": SqlDBTablePropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("SqlDWTable"),
    "properties": SqlDWTablePropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("SynapseWorkspaceSqlPoolTable"),
    "properties": SynapseWorkspaceSqlPoolTableDataSetPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const REQUIRED: string[] = ["kind"];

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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "shareName": z.string().describe("Path parameter shareName.").optional(),
  "name": z.string().describe(
    "Name of the account-share-data-set (path parameter dataSetName).",
  ).optional(),
  "kind": z.string().describe(
    "Kind of data set. Known values: Blob, Container, BlobFolder, AdlsGen2FileSystem, AdlsGen2Folder, AdlsGen2File, AdlsGen1Folder, AdlsGen1File, KustoCluster, KustoDatabase, KustoTable, SqlDBTable, SqlDWTable, SynapseWorkspaceSqlPoolTable.",
  ).nullish(),
  "properties": z.object({
    "accountName": z.string().describe("The ADLS account name.").nullish(),
    "fileName": z.string().describe("The file name in the ADLS account.")
      .nullish(),
    "folderPath": z.string().describe(
      "The folder path within the ADLS account.",
    ).nullish(),
    "resourceGroup": z.string().describe("Resource group of ADLS account.")
      .nullish(),
    "subscriptionId": z.string().describe("Subscription id of ADLS account.")
      .nullish(),
    "filePath": z.string().describe("File path within the file system.")
      .nullish(),
    "fileSystem": z.string().describe("File system to which the file belongs.")
      .nullish(),
    "storageAccountName": z.string().describe(
      "Storage account name of the source data set",
    ).nullish(),
    "containerName": z.string().describe("BLOB Container name.").nullish(),
    "prefix": z.string().describe("Prefix for blob folder").nullish(),
    "kustoClusterResourceId": z.string().describe(
      "Resource id of the kusto cluster.",
    ).nullish(),
    "kustoDatabaseResourceId": z.string().describe(
      "Resource id of the kusto database.",
    ).nullish(),
    "tableLevelSharingProperties": TableLevelSharingPropertiesInput.describe(
      "Table level sharing properties for kusto database",
    ).nullish(),
    "databaseName": z.string().describe("Database name of the source data set")
      .nullish(),
    "schemaName": z.string().describe(
      "Schema of the table. Default value is dbo.",
    ).nullish(),
    "sqlServerResourceId": z.string().describe("Resource id of SQL server")
      .nullish(),
    "tableName": z.string().describe("SQL DB table name.").nullish(),
    "dataWarehouseName": z.string().describe(
      "DataWarehouse name of the source data set",
    ).nullish(),
    "synapseWorkspaceSqlPoolTableResourceId": z.string().describe(
      "Resource id of the Synapse Workspace SQL Pool Table",
    ).nullish(),
  }).describe("ADLS Gen 1 file data set properties.").nullish(),
});

/** Swamp extension model for Microsoft.DataShare/accounts/shares/dataSets. Registered at `@swamp/azure/datashare/account-share-data-set`. */
export const model = {
  type: "@swamp/azure/datashare/account-share-data-set",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, accountName, shareName, name, kind, properties",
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
        "Microsoft.DataShare/accounts/shares/dataSets as last read from Azure",
      schema: DataSet,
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
        "A account-share-data-set found by list, named from its ARM ID",
      schema: DataSet,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-share-data-set, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a DataSet in a share",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-share-data-set is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a DataSet in a share",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-share-data-set resources; each is stored as an item named from its ARM ID. Operations: listByShare.",
      arguments: z.object({
        listOperation: z.enum(["listByShare"]).default("listByShare")
          .describe("Which list operation to call"),
        "$skipToken": z.string().describe("continuation token").optional(),
        "$filter": z.string().describe(
          "Filters the results using OData syntax.",
        ).optional(),
        "$orderby": z.string().describe("Sorts the results using OData syntax.")
          .optional(),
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
