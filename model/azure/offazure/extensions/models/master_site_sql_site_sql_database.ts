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

// Auto-generated extension model for @swamp/azure/offazure/master-site-sql-site-sql-database
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OffAzure/masterSites/sqlSites/sqlDatabases.
 *
 * Class representing the web model of SQL Database.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}/sqlDatabases/{sqlDatabaseName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
  "list:listBySqlSite": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}/sqlDatabases",
    "lro": false,
    "query": [
      {
        "arg": "filter",
        "wire": "filter",
      },
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
      {
        "arg": "totalRecordCount",
        "wire": "totalRecordCount",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OffAzure",
    "resourceType": "masterSites/sqlSites/sqlDatabases",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}/sqlDatabases/{sqlDatabaseName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "siteName": "siteName",
      "sqlSiteName": "sqlSiteName",
      "sqlDatabaseName": "name",
    },
    "knownApiVersions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const SqlAvailabilityReplicaOverview = z.looseObject({
  "replicaState": z.string().describe(
    "Gets or sets the state of the availability replica.",
  ).nullish(),
  "availabilityReplicaId": z.string().describe(
    "Gets or sets the SQL Availability Replica Id within the Availability Group this\ndatabase is a part of.",
  ).nullish(),
  "availabilityGroupArmId": z.string().describe(
    'Gets or sets the Availability Group Id in which this database participates if\nany. It would be set if the database has\n{Microsoft.Azure.FDS.CosmosDB.SqlDatabaseEntity.IsDatabaseHighlyAvailable} has\na value "true".',
  ).nullish(),
  "availabilityGroupName": z.string().describe(
    "Gets or sets the SQL Availability group name.",
  ).nullish(),
});

const FileMetaData = z.looseObject({
  "logicalName": z.string().describe(
    "Gets or sets the logical name of the file.",
  ).nullish(),
  "physicalFullName": z.string().describe(
    "Gets or sets the operating-system full path of the file.",
  ).nullish(),
  "fileType": z.string().describe("Gets or sets the database file type.")
    .nullish(),
  "sizeInMb": z.number().describe("Gets or sets the size of the file in MB.")
    .nullish(),
  "isMemoryOptimizedDataOptionEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether memory optimized data option is enabled.",
  ).nullish(),
});

const Errors = z.looseObject({
  "message": z.string().describe("Gets the error message.").nullish(),
  "messageParameters": z.record(z.string(), z.string().nullable()).describe(
    "Gets the message parameters.",
  ).nullish(),
  "applianceName": z.string().describe("Gets the appliance name.").nullish(),
  "id": z.number().int().describe("Gets the error ID.").nullish(),
  "code": z.string().describe("Gets the error name.").nullish(),
  "possibleCauses": z.string().describe("Gets the possible causes of error.")
    .nullish(),
  "recommendedAction": z.string().describe(
    "Gets the recommended action to resolve error.",
  ).nullish(),
  "severity": z.string().describe("Gets the error severity.").nullish(),
  "summaryMessage": z.string().describe("Gets the error summary message.")
    .nullish(),
  "source": z.string().describe("Gets the error source.").nullish(),
  "updatedTimeStamp": z.string().describe(
    "Gets the time stamp when the error was updated.",
  ).nullish(),
  "runAsAccountId": z.string().describe(
    "Gets run as account id used while performing discovery             of entity.",
  ).nullish(),
  "discoveryScope": z.string().describe(
    "Gets discovery scope for which             error is encountered.",
  ).nullish(),
});

const GenericArcDiscovery = z.looseObject({
  "status": z.string().describe(
    "AzureArc status indicates whether arc discovery has successfully completed or not.",
  ).nullish(),
  "resourceId": z.string().describe("Resource Id.").nullish(),
});

const SqlDatabasePropertiesV2 = z.looseObject({
  "parentReplicaOverview": SqlAvailabilityReplicaOverview.describe(
    "Gets or sets the Replica overview.",
  ).nullish(),
  "isDatabaseHighlyAvailable": z.boolean().describe(
    "Gets or sets a value indicating whether this database is a part of an HA setup.",
  ).nullish(),
  "fileMetadataList": z.array(FileMetaData).describe(
    "Gets the file metadata list.",
  ).nullish(),
  "hostname": z.string().describe("Gets or sets the hostname.").nullish(),
  "sqlServerName": z.string().describe(
    "Gets or sets the SQL Server Id in which the database resides.",
  ).nullish(),
  "status": z.string().describe("Gets or sets the status.").nullish(),
  "sizeMb": z.number().describe("Gets or sets the size in Mb.").nullish(),
  "databaseName": z.string().describe("Gets or sets the SQL database name.")
    .nullish(),
  "sqlServerArmId": z.string().describe(
    "Gets or sets the SQL Server ARM Id in which the database resides.",
  ).nullish(),
  "compatibilityLevel": z.string().describe(
    "Gets or sets the database compatibility level.",
  ).nullish(),
  "isDeleted": z.boolean().describe(
    "Gets or sets a value indicating whether the entity is deleted.",
  ).nullish(),
  "errors": z.array(Errors).describe("Gets the errors.").nullish(),
  "createdTimestamp": z.string().describe(
    "Gets or sets the marking machine creation.",
  ).nullish(),
  "updatedTimestamp": z.string().describe(
    "Gets or sets the timestamp marking last updated on the machine.",
  ).nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "arcDiscovery": GenericArcDiscovery.describe(
    "Gets the data related to Azure arc discovery.",
  ).nullish(),
  "discoverySource": z.string().describe("Gets the discovery source.")
    .nullish(),
});

const SqlDatabaseV2 = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("SQL Database name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SqlDatabasePropertiesV2.describe(
    "The resource-specific properties for this resource.",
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
  "siteName": z.string().describe("Path parameter siteName.").optional(),
  "sqlSiteName": z.string().describe("Path parameter sqlSiteName.").optional(),
  "name": z.string().describe(
    "Name of the master-site-sql-site-sql-database (path parameter sqlDatabaseName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.OffAzure/masterSites/sqlSites/sqlDatabases. Registered at `@swamp/azure/offazure/master-site-sql-site-sql-database`. */
export const model = {
  type: "@swamp/azure/offazure/master-site-sql-site-sql-database",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, siteName, sqlSiteName, name",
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
        "Microsoft.OffAzure/masterSites/sqlSites/sqlDatabases as last read from Azure",
      schema: SqlDatabaseV2,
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
        "A master-site-sql-site-sql-database found by list, named from its ARM ID",
      schema: SqlDatabaseV2,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets the sql Database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the master-site-sql-site-sql-database is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List master-site-sql-site-sql-database resources; each is stored as an item named from its ARM ID. Operations: listBySqlSite.",
      arguments: z.object({
        listOperation: z.enum(["listBySqlSite"]).default("listBySqlSite")
          .describe("Which list operation to call"),
        "filter": z.string().describe("filter query").optional(),
        "top": z.string().describe("page size  query").optional(),
        "continuationToken": z.string().describe(
          "Optional parameter for continuation token.",
        ).optional(),
        "totalRecordCount": z.number().int().describe(
          "Total count of machines in the given site.",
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
