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

// Auto-generated extension model for @swamp/azure/datashare/account-share-subscription-data-set-mapping
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataShare/accounts/shareSubscriptions/dataSetMappings.
 *
 * Get a DataSetMapping in a shareSubscription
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shareSubscriptions/{shareSubscriptionName}/dataSetMappings/{dataSetMappingName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shareSubscriptions/{shareSubscriptionName}/dataSetMappings/{dataSetMappingName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shareSubscriptions/{shareSubscriptionName}/dataSetMappings/{dataSetMappingName}",
    "lro": false,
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
  "list:listByShareSubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shareSubscriptions/{shareSubscriptionName}/dataSetMappings",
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
    "resourceType": "accounts/shareSubscriptions/dataSetMappings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shareSubscriptions/{shareSubscriptionName}/dataSetMappings/{dataSetMappingName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "shareSubscriptionName": "shareSubscriptionName",
      "dataSetMappingName": "name",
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

const ADLSGen2FileDataSetMappingPropertiesCreate: z.ZodType = z.object({
  "dataSetId": z.string().nullish(),
  "filePath": z.string().nullish(),
  "fileSystem": z.string().nullish(),
  "outputType": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
});

const ADLSGen2FileSystemDataSetMappingPropertiesCreate: z.ZodType = z.object({
  "dataSetId": z.string().nullish(),
  "fileSystem": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
});

const ADLSGen2FolderDataSetMappingPropertiesCreate: z.ZodType = z.object({
  "dataSetId": z.string().nullish(),
  "fileSystem": z.string().nullish(),
  "folderPath": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
});

const BlobContainerMappingPropertiesCreate: z.ZodType = z.object({
  "containerName": z.string().nullish(),
  "dataSetId": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
});

const BlobMappingPropertiesCreate: z.ZodType = z.object({
  "containerName": z.string().nullish(),
  "dataSetId": z.string().nullish(),
  "filePath": z.string().nullish(),
  "outputType": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
});

const BlobFolderMappingPropertiesCreate: z.ZodType = z.object({
  "containerName": z.string().nullish(),
  "dataSetId": z.string().nullish(),
  "prefix": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
});

const KustoClusterDataSetMappingPropertiesCreate: z.ZodType = z.object({
  "dataSetId": z.string().nullish(),
  "kustoClusterResourceId": z.string().nullish(),
});

const KustoDatabaseDataSetMappingPropertiesCreate: z.ZodType = z.object({
  "dataSetId": z.string().nullish(),
  "kustoClusterResourceId": z.string().nullish(),
});

const KustoTableDataSetMappingPropertiesCreate: z.ZodType = z.object({
  "dataSetId": z.string().nullish(),
  "kustoClusterResourceId": z.string().nullish(),
});

const SqlDBTableDataSetMappingPropertiesCreate: z.ZodType = z.object({
  "databaseName": z.string().nullish(),
  "dataSetId": z.string().nullish(),
  "schemaName": z.string().nullish(),
  "sqlServerResourceId": z.string().nullish(),
  "tableName": z.string().nullish(),
});

const SqlDWTableDataSetMappingPropertiesCreate: z.ZodType = z.object({
  "dataSetId": z.string().nullish(),
  "dataWarehouseName": z.string().nullish(),
  "schemaName": z.string().nullish(),
  "sqlServerResourceId": z.string().nullish(),
  "tableName": z.string().nullish(),
});

const SynapseWorkspaceSqlPoolTableDataSetMappingPropertiesCreate: z.ZodType = z
  .object({
    "dataSetId": z.string().nullish(),
    "synapseWorkspaceSqlPoolTableResourceId": z.string().nullish(),
  });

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

const DataSetMapping = z.looseObject({
  "id": z.string().describe("The resource id of the azure resource").nullish(),
  "name": z.string().describe("Name of the azure resource").nullish(),
  "systemData": SystemData.describe("System Data of the Azure resource.")
    .nullish(),
  "type": z.string().describe("Type of the azure resource").nullish(),
  "kind": z.string().describe("Kind of data set mapping.").nullish(),
});

const CreateBodySchema: z.ZodType = z.union([
  z.object({
    "kind": z.literal("AdlsGen2File"),
    "properties": ADLSGen2FileDataSetMappingPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("AdlsGen2FileSystem"),
    "properties": ADLSGen2FileSystemDataSetMappingPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("AdlsGen2Folder"),
    "properties": ADLSGen2FolderDataSetMappingPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("Container"),
    "properties": BlobContainerMappingPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("Blob"),
    "properties": BlobMappingPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("BlobFolder"),
    "properties": BlobFolderMappingPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("KustoCluster"),
    "properties": KustoClusterDataSetMappingPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("KustoDatabase"),
    "properties": KustoDatabaseDataSetMappingPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("KustoTable"),
    "properties": KustoTableDataSetMappingPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("SqlDBTable"),
    "properties": SqlDBTableDataSetMappingPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("SqlDWTable"),
    "properties": SqlDWTableDataSetMappingPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("SynapseWorkspaceSqlPoolTable"),
    "properties": SynapseWorkspaceSqlPoolTableDataSetMappingPropertiesCreate
      .nullish(),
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
  "shareSubscriptionName": z.string().describe(
    "Path parameter shareSubscriptionName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the account-share-subscription-data-set-mapping (path parameter dataSetMappingName).",
  ).optional(),
  "kind": z.string().describe(
    "Kind of data set mapping. Known values: Blob, Container, BlobFolder, AdlsGen2FileSystem, AdlsGen2Folder, AdlsGen2File, KustoCluster, KustoDatabase, KustoTable, SqlDBTable, SqlDWTable, SynapseWorkspaceSqlPoolTable.",
  ).nullish(),
  "properties": z.object({
    "dataSetId": z.string().describe("The id of the source data set.")
      .nullish(),
    "filePath": z.string().describe("File path within the file system.")
      .nullish(),
    "fileSystem": z.string().describe("File system to which the file belongs.")
      .nullish(),
    "outputType": z.string().describe(
      "Type of output file Known values: Csv, Parquet.",
    ).nullish(),
    "resourceGroup": z.string().describe("Resource group of storage account.")
      .nullish(),
    "storageAccountName": z.string().describe(
      "Storage account name of the source data set.",
    ).nullish(),
    "subscriptionId": z.string().describe("Subscription id of storage account.")
      .nullish(),
    "folderPath": z.string().describe("Folder path within the file system.")
      .nullish(),
    "containerName": z.string().describe("BLOB Container name.").nullish(),
    "prefix": z.string().describe("Prefix for blob folder").nullish(),
    "kustoClusterResourceId": z.string().describe(
      "Resource id of the sink kusto cluster.",
    ).nullish(),
    "databaseName": z.string().describe(
      "DatabaseName name of the sink data set",
    ).nullish(),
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
  }).describe("ADLS Gen2 file data set mapping properties.").nullish(),
});

/** Swamp extension model for Microsoft.DataShare/accounts/shareSubscriptions/dataSetMappings. Registered at `@swamp/azure/datashare/account-share-subscription-data-set-mapping`. */
export const model = {
  type: "@swamp/azure/datashare/account-share-subscription-data-set-mapping",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, accountName, shareSubscriptionName, name, kind, properties",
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
        "Microsoft.DataShare/accounts/shareSubscriptions/dataSetMappings as last read from Azure",
      schema: DataSetMapping,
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
        "A account-share-subscription-data-set-mapping found by list, named from its ARM ID",
      schema: DataSetMapping,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-share-subscription-data-set-mapping, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a DataSetMapping in a shareSubscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-share-subscription-data-set-mapping is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a DataSetMapping in a shareSubscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-share-subscription-data-set-mapping resources; each is stored as an item named from its ARM ID. Operations: listByShareSubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByShareSubscription"]).default(
          "listByShareSubscription",
        )
          .describe("Which list operation to call"),
        "$skipToken": z.string().describe("Continuation token").optional(),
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
