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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-dataset
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/datasets.
 *
 * Get a Dataset by name.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/datasets/{datasetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/datasets/{datasetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/datasets/{datasetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-05-01-preview",
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/datasets",
    "lro": false,
    "query": [
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/datasets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/datasets/{datasetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "datasetName": "name",
    },
    "knownApiVersions": [
      "2020-05-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the user assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "The clientId(aka appId) of the user assigned identity.",
  ).nullish(),
});

const Identity = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe("The user assigned identities associated with the resource.")
    .nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("Name of the sku").nullish(),
  "tier": z.string().describe("Tier of the sku like Basic or Enterprise")
    .nullish(),
});

const DatasetState = z.looseObject({
  "state": z.string().describe("Dataset state").nullish(),
  "deprecatedBy": z.looseObject({
    "datasetId": z.string().describe("Unique Dataset identifier.").nullish(),
    "definitionVersion": z.string().describe("Definition Version").nullish(),
  }).describe("Reference to better Dataset or a Definition").nullish(),
  "etag": z.string().describe("eTag description").nullish(),
});

const UserInfo = z.looseObject({
  "userObjectId": z.string().describe(
    "A user or service principal's object ID..",
  ).nullish(),
  "userPuId": z.string().describe("A user or service principal's PuID.")
    .nullish(),
  "userIdp": z.string().describe("A user identity provider. Eg live.com")
    .nullish(),
  "userAltSecId": z.string().describe(
    "A user alternate sec id. This represents the user in a different identity provider system Eg.1:live.com:puid",
  ).nullish(),
  "userIss": z.string().describe(
    "The issuer which issued the token for this user.",
  ).nullish(),
  "userTenantId": z.string().describe(
    "A user or service principal's tenant ID.",
  ).nullish(),
  "userName": z.string().describe(
    " A user's full name or a service principal's app ID.",
  ).nullish(),
});

const Dataset = z.looseObject({
  "datasetId": z.string().describe("Unique Dataset identifier.").nullish(),
  "datasetState": DatasetState.describe("Dataset state").nullish(),
  "latest": z.looseObject({
    "datasetId": z.string().describe("Unique Dataset identifier.").nullish(),
    "versionId": z.string().describe(
      "An identifier uniquely identifies a definition change.",
    ).nullish(),
    "datasetDefinitionState": DatasetState.describe("Dataset state").nullish(),
    "dataflow": z.string().describe("Dataflow Json").nullish(),
    "dataPath": z.looseObject({
      "datastoreName": z.string().describe("Data store Name").nullish(),
      "relativePath": z.string().describe("Relative path in the data store")
        .nullish(),
      "azureFilePath": z.string().describe("Azure path for Azure Blob or File")
        .nullish(),
      "paths": z.array(z.string()).describe(
        "List of files expanded from a file GLOB specified",
      ).nullish(),
      "sqlDataPath": z.looseObject({
        "sqlTableName": z.string().describe("SQL table name").nullish(),
        "sqlQuery": z.string().describe("SQL query").nullish(),
        "sqlStoredProcedureName": z.string().describe(
          "SQL storedProcedure name",
        ).nullish(),
        "queryTimeout": z.number().int().describe(
          "SQL query timeout. Unit in seconds.",
        ).nullish(),
      }).describe("Sql Query/Table/Stored Procedure details.").nullish(),
      "httpUrl": z.string().describe("HTTP URL.").nullish(),
      "additionalProperties": z.record(z.string(), z.unknown().nullable())
        .describe("Additional Properties.").nullish(),
      "partitionFormat": z.string().describe(
        "Specify the partition format of path. Defaults to None.",
      ).nullish(),
      "partitionFormatIgnoreError": z.boolean().describe(
        "Whether or not to ignore unmatched path.",
      ).nullish(),
    }).describe(
      " Datastore and reference to location of data such as relativePath, Sql Query and etc.",
    ).nullish(),
    "partitionFormatInPath": z.boolean().describe(
      "Indicates how the source data is partitioned. This is defined to filter on a range of partitioned data before performing actions or materialization.",
    ).nullish(),
    "notes": z.string().describe("Summary of Definition changes.").nullish(),
    "etag": z.string().describe("eTag description").nullish(),
    "createdTime": z.string().describe("The dataset creation time (UTC).")
      .nullish(),
    "modifiedTime": z.string().describe("The dataset last modified time (UTC).")
      .nullish(),
    "createdBy": UserInfo.describe("User who created.").nullish(),
    "fileType": z.string().describe("Dataset FileType, specified by user.")
      .nullish(),
    "properties": z.record(z.string(), z.unknown().nullable()).describe(
      "Properties stores information like name of time series column for time series dataset.",
    ).nullish(),
    "savedDatasetId": z.string().describe(
      "Indicates the saved dataset this definition is mapping to, populated on Get.",
    ).nullish(),
    "telemetryInfo": z.record(z.string(), z.string().nullable()).describe(
      " Telemetry information about the dataset including information like which service the dataset was created from.",
    ).nullish(),
    "useDescriptionTagsFromDefinition": z.boolean().describe(
      " Whether to use description and tags from the definition level as opposed to dataset level (old behavior).",
    ).nullish(),
    "description": z.string().describe("Description about the dataset.")
      .nullish(),
    "tags": z.record(z.string(), z.string().nullable()).describe(
      "Tags associated with the dataset.",
    ).nullish(),
  }).describe("Last created Dataset definition.").nullish(),
  "createdTime": z.string().describe("The dataset creation time (UTC).")
    .nullish(),
  "modifiedTime": z.string().describe("The dataset last modified time (UTC).")
    .nullish(),
  "etag": z.string().describe("eTag description").nullish(),
  "name": z.string().describe("Unique dataset name").nullish(),
  "description": z.string().describe("Description about this dataset version.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags for this dataset version.",
  ).nullish(),
  "isVisible": z.boolean().describe("Flag to hide Dataset in UI").nullish(),
  "defaultCompute": z.string().describe(
    "Name of the default compute to be used for any Dataset actions (such as Profile, Write).",
  ).nullish(),
  "datasetType": z.string().describe("Dataset Type.").nullish(),
});

const DatasetResource = z.looseObject({
  "id": z.string().describe("Specifies the resource ID.").nullish(),
  "name": z.string().describe("Specifies the name of the resource.").nullish(),
  "identity": Identity.describe("The identity of the resource.").nullish(),
  "location": z.string().describe("Specifies the location of the resource.")
    .nullish(),
  "type": z.string().describe("Specifies the type of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Contains resource tags defined as key/value pairs.",
  ).nullish(),
  "sku": Sku.describe("The sku of the workspace.").nullish(),
  "properties": Dataset.describe("Dataset properties").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "skipValidation": z.boolean().nullish(),
  "datasetType": z.string().nullish(),
  "parameters": z.object({
    "header": z.string().nullish(),
    "includePath": z.boolean().nullish(),
    "partitionFormat": z.string().nullish(),
    "path": z.object({
      "httpUrl": z.string().nullish(),
      "dataPath": z.object({
        "datastoreName": z.string().nullish(),
        "relativePath": z.string().nullish(),
      }).nullish(),
    }).nullish(),
    "query": z.object({
      "datastoreName": z.string().nullish(),
      "query": z.string().nullish(),
    }).nullish(),
    "sourceType": z.string().nullish(),
    "separator": z.string().nullish(),
  }).nullish(),
  "registration": z.object({
    "description": z.string().nullish(),
    "name": z.string().nullish(),
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
  }).nullish(),
  "timeSeries": z.object({
    "fineGrainTimestamp": z.string().nullish(),
    "coarseGrainTimestamp": z.string().nullish(),
  }).nullish(),
});

const REQUIRED: string[] = ["datasetType", "parameters", "registration"];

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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-dataset (path parameter datasetName).",
  ).optional(),
  "skipValidation": z.boolean().describe(
    "Skip validation that ensures data can be loaded from the dataset before registration.",
  ).nullish(),
  "datasetType": z.string().describe(
    "Specifies dataset type. Known values: tabular, file.",
  ).nullish(),
  "parameters": z.object({
    "header": z.string().describe(
      "Header type. Known values: all_files_have_same_headers, only_first_file_has_headers, no_headers, combine_all_files_headers.",
    ).nullish(),
    "includePath": z.boolean().describe(
      "Boolean to keep path information as column in the dataset. Defaults to False. This is useful when reading multiple files, and want to know which file a particular record originated from, or to keep useful information in file path.",
    ).nullish(),
    "partitionFormat": z.string().describe(
      "The partition information of each path will be extracted into columns based on the specified format. Format part '{column_name}' creates string column, and '{column_name:yyyy/MM/dd/HH/mm/ss}' creates datetime column, where 'yyyy', 'MM', 'dd', 'HH', 'mm' and 'ss' are used to extract year, month, day, hour, minute and second for the datetime type. The format should start from the position of first partition key until the end of file path. For example, given the path '../USA/2019/01/01/data.parquet' where the partition is by country/region and time, partition_format='/{CountryOrRegion}/{PartitionDate:yyyy/MM/dd}/data.csv' creates a string column 'CountryOrRegion' with the value 'USA' and a datetime column 'PartitionDate' with the value '2019-01-01",
    ).nullish(),
    "path": z.object({
      "httpUrl": z.string().describe("The Http URL.").nullish(),
      "dataPath": z.object({
        "datastoreName": z.string().describe("The datastore name.").nullish(),
        "relativePath": z.string().describe("Path within the datastore.")
          .nullish(),
      }).nullish(),
    }).nullish(),
    "query": z.object({
      "datastoreName": z.string().describe(
        "The SQL/PostgreSQL/MySQL datastore name.",
      ).nullish(),
      "query": z.string().describe("SQL Quey.").nullish(),
    }).nullish(),
    "sourceType": z.string().describe(
      "Data source type. Known values: delimited_files, json_lines_files, parquet_files.",
    ).nullish(),
    "separator": z.string().describe(
      "The separator used to split columns for 'delimited_files' sourceType.",
    ).nullish(),
  }).nullish(),
  "registration": z.object({
    "description": z.string().describe("The description for the dataset.")
      .nullish(),
    "name": z.string().describe("The name of the dataset.").nullish(),
    "tags": z.record(z.string(), z.string().nullable()).describe(
      "Tags associated with the dataset.",
    ).nullish(),
  }).nullish(),
  "timeSeries": z.object({
    "fineGrainTimestamp": z.string().describe(
      " Column name to be used as FineGrainTimestamp",
    ).nullish(),
    "coarseGrainTimestamp": z.string().describe(
      "Column name to be used as CoarseGrainTimestamp. Can only be used if 'fineGrainTimestamp' is specified and cannot be same as 'fineGrainTimestamp'.",
    ).nullish(),
  }).nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/datasets. Registered at `@swamp/azure/machinelearningservices/workspace-dataset`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace-dataset",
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
        "Microsoft.MachineLearningServices/workspaces/datasets as last read from Azure",
      schema: DatasetResource,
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
      description: "A workspace-dataset found by list, named from its ARM ID",
      schema: DatasetResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-dataset, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Dataset by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-dataset is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes specified Machine Learning Dataset.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-dataset resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
      arguments: z.object({
        listOperation: z.enum(["listByWorkspace"]).default("listByWorkspace")
          .describe("Which list operation to call"),
        "$skiptoken": z.string().describe("Continuation token for pagination.")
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
