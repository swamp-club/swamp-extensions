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

// Auto-generated extension model for @swamp/azure/offazure/master-site-sql-site-sql-server
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OffAzure/masterSites/sqlSites/sqlServers.
 *
 * Class representing the web model of SQL Server.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}/sqlServers/{sqlServerName}",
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
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}/sqlServers/{sqlServerName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}/sqlServers",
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
    "resourceType": "masterSites/sqlSites/sqlServers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}/sqlServers/{sqlServerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "siteName": "siteName",
      "sqlSiteName": "sqlSiteName",
      "sqlServerName": "name",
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

const SqlFciPropertiesInput = z.object({
  "state": z.string().describe(
    "Gets or sets the state of the FCI instance. Known values: Unknown, Inherited, Initializing, Online, Offline, Failed, Pending, OnlinePending, OfflinePending.",
  ).nullish(),
  "networkName": z.string().describe(
    "Gets or sets the FCI Network Name used to connect to this FCI instance.",
  ).nullish(),
  "isMultiSubnet": z.boolean().describe(
    "Gets or sets a value indicating whether the FCI is hosted on possible owners\nwhich are in multiple subnets.",
  ).nullish(),
  "sharedDiskCount": z.number().int().describe(
    "Gets or sets the count of Shared Disks for SQL FCI.",
  ).nullish(),
});

const ProductSupportStatusInput = z.object({
  "currentVersion": z.string().describe("current version.").nullish(),
  "esuStatus": z.string().describe(
    "esu status. Known values: Unknown, Active, InActive.",
  ).nullish(),
  "supportStatus": z.string().describe(
    "support status. Known values: Unknown, Mainstream, Extended.",
  ).nullish(),
  "supportEndDate": z.string().describe("support end date.").nullish(),
  "esuYear": z.string().describe(
    "esu year. Known values: Unknown, FirstYear, SecondYear, ThirdYear, UpgradeYear.",
  ).nullish(),
});

const SqlServerV2UpdatePropertiesInput = z.object({
  "numberOfAgDatabases": z.number().int().describe(
    "Gets or sets the number of databases part of availability group on this SQL instance.",
  ).nullish(),
  "sqlFciProperties": SqlFciPropertiesInput.describe(
    "Gets or sets the FCI properties if the instance is an FCI instance. This would be populated if IsClustered is true.",
  ).nullish(),
  "productSupportStatus": ProductSupportStatusInput.describe(
    "product support status.",
  ).nullish(),
  "version": z.string().describe("Gets or sets the SQL server version.")
    .nullish(),
  "numberOfUserDatabases": z.number().int().describe(
    "Gets or sets total number of users databases.",
  ).nullish(),
  "sumOfUserDatabasesSizeInMb": z.number().describe(
    "Gets or sets total size of all user databases.",
  ).nullish(),
  "tempDbSizeInMb": z.number().describe("Gets or sets size of temp database.")
    .nullish(),
  "maxServerMemoryInUseInMb": z.number().describe(
    "Gets or sets maximum server memory in use.",
  ).nullish(),
  "visibleOnlineCoreCount": z.number().int().describe(
    "Gets or sets the SQL server number of cores that have visible online status.",
  ).nullish(),
  "numOfLogins": z.number().int().describe("Gets or sets number of logins.")
    .nullish(),
  "physicalCpuCount": z.number().describe("Gets or sets physical CPU count.")
    .nullish(),
  "logicalCpuCount": z.number().int().describe(
    "Gets or sets logical CPU count.",
  ).nullish(),
  "engineEdition": z.string().describe(
    "Gets or sets the SQL server engine edition.",
  ).nullish(),
  "edition": z.string().describe("Gets or sets the SQL server edition.")
    .nullish(),
  "isHighAvailabilityEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether High Availability is enabled or not.",
  ).nullish(),
  "isClustered": z.boolean().describe(
    "Gets or sets a value indicating whether failover cluster is configured or not.",
  ).nullish(),
  "hyperthreadRatio": z.number().int().describe(
    "Gets or sets the Hyper thread ratio.",
  ).nullish(),
  "sqlStartTime": z.string().describe("Gets or sets the SQL start time.")
    .nullish(),
  "runAsAccountId": z.string().describe(
    "Gets or sets the run as account ID of the SQL server.",
  ).nullish(),
  "hydratedRunAsAccountId": z.string().describe(
    "Gets or sets the hydrated run as account ID of the SQL server.",
  ).nullish(),
  "hostName": z.string().describe("Gets or sets hostname.").nullish(),
  "sqlServerName": z.string().describe(
    "Gets or sets the SQL server instance name.",
  ).nullish(),
  "portNumber": z.number().int().describe(
    "Gets or sets the Preferred Port Number.",
  ).nullish(),
  "tags": z.record(z.string(), z.unknown().nullable()).describe(
    "Gets or sets tags on the resource.",
  ).nullish(),
  "isDeleted": z.boolean().describe(
    "Gets or sets a value indicating whether the entity is deleted.",
  ).nullish(),
  "createdTimestamp": z.string().describe(
    "Gets or sets the marking machine creation.",
  ).nullish(),
  "updatedTimestamp": z.string().describe(
    "Gets or sets the timestamp marking last updated on the machine.",
  ).nullish(),
  "status": z.string().describe(
    "Gets or sets the powered on status. Known values: Unknown, ContinuePending, Paused, PausePending, Running, StartPending, Stopped, StopPending.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The status of the last operation. Known values: Created, Updated, Running, Completed, Failed, Succeeded, Canceled.",
  ).nullish(),
});

const SqlFciPropertiesUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "networkName": z.string().nullish(),
  "isMultiSubnet": z.boolean().nullish(),
  "sharedDiskCount": z.number().int().nullish(),
});

const ProductSupportStatusUpdate: z.ZodType = z.object({
  "currentVersion": z.string().nullish(),
  "esuStatus": z.string().nullish(),
  "supportStatus": z.string().nullish(),
  "supportEndDate": z.string().nullish(),
  "esuYear": z.string().nullish(),
});

const SqlServerV2UpdatePropertiesUpdate: z.ZodType = z.object({
  "numberOfAgDatabases": z.number().int().nullish(),
  "sqlFciProperties": SqlFciPropertiesUpdate.nullish(),
  "productSupportStatus": ProductSupportStatusUpdate.nullish(),
  "version": z.string().nullish(),
  "numberOfUserDatabases": z.number().int().nullish(),
  "sumOfUserDatabasesSizeInMb": z.number().nullish(),
  "tempDbSizeInMb": z.number().nullish(),
  "maxServerMemoryInUseInMb": z.number().nullish(),
  "visibleOnlineCoreCount": z.number().int().nullish(),
  "numOfLogins": z.number().int().nullish(),
  "physicalCpuCount": z.number().nullish(),
  "logicalCpuCount": z.number().int().nullish(),
  "engineEdition": z.string().nullish(),
  "edition": z.string().nullish(),
  "isHighAvailabilityEnabled": z.boolean().nullish(),
  "isClustered": z.boolean().nullish(),
  "hyperthreadRatio": z.number().int().nullish(),
  "sqlStartTime": z.string().nullish(),
  "runAsAccountId": z.string().nullish(),
  "hydratedRunAsAccountId": z.string().nullish(),
  "hostName": z.string().nullish(),
  "sqlServerName": z.string().nullish(),
  "portNumber": z.number().int().nullish(),
  "tags": z.record(z.string(), z.unknown().nullable()).nullish(),
  "isDeleted": z.boolean().nullish(),
  "createdTimestamp": z.string().nullish(),
  "updatedTimestamp": z.string().nullish(),
  "status": z.string().nullish(),
  "provisioningState": z.string().nullish(),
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

const SqlMachineOverview = z.looseObject({
  "machineArmId": z.string().describe("Gets or sets SQL machine ARM ID.")
    .nullish(),
  "displayName": z.string().describe("Gets or sets SQL machine display name.")
    .nullish(),
  "fciRole": z.string().describe("Gets or sets SQL machine FCI role.")
    .nullish(),
});

const SqlFciProperties = z.looseObject({
  "state": z.string().describe("Gets or sets the state of the FCI instance.")
    .nullish(),
  "networkName": z.string().describe(
    "Gets or sets the FCI Network Name used to connect to this FCI instance.",
  ).nullish(),
  "isMultiSubnet": z.boolean().describe(
    "Gets or sets a value indicating whether the FCI is hosted on possible owners\nwhich are in multiple subnets.",
  ).nullish(),
  "sharedDiskCount": z.number().int().describe(
    "Gets or sets the count of Shared Disks for SQL FCI.",
  ).nullish(),
});

const ProductSupportStatus = z.looseObject({
  "currentVersion": z.string().describe("current version.").nullish(),
  "esuStatus": z.string().describe("esu status.").nullish(),
  "supportStatus": z.string().describe("support status.").nullish(),
  "supportEndDate": z.string().describe("support end date.").nullish(),
  "esuYear": z.string().describe("esu year.").nullish(),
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

const SqlServerProperties = z.looseObject({
  "machineOverviewList": z.array(SqlMachineOverview).describe(
    "Gets the Machine Overview properties of all machines on which the SQL server is deployed.",
  ).nullish(),
  "numberOfAgDatabases": z.number().int().describe(
    "Gets or sets the number of databases part of availability group on this SQL instance.",
  ).nullish(),
  "sqlFciProperties": SqlFciProperties.describe(
    "Gets or sets the FCI properties if the instance is an FCI instance. This would be populated if IsClustered is true.",
  ).nullish(),
  "productSupportStatus": ProductSupportStatus.describe(
    "product support status.",
  ).nullish(),
  "version": z.string().describe("Gets or sets the SQL server version.")
    .nullish(),
  "numberOfUserDatabases": z.number().int().describe(
    "Gets or sets total number of users databases.",
  ).nullish(),
  "sumOfUserDatabasesSizeInMb": z.number().describe(
    "Gets or sets total size of all user databases.",
  ).nullish(),
  "tempDbSizeInMb": z.number().describe("Gets or sets size of temp database.")
    .nullish(),
  "maxServerMemoryInUseInMb": z.number().describe(
    "Gets or sets maximum server memory in use.",
  ).nullish(),
  "visibleOnlineCoreCount": z.number().int().describe(
    "Gets or sets the SQL server number of cores that have visible online status.",
  ).nullish(),
  "numOfLogins": z.number().int().describe("Gets or sets number of logins.")
    .nullish(),
  "physicalCpuCount": z.number().describe("Gets or sets physical CPU count.")
    .nullish(),
  "logicalCpuCount": z.number().int().describe(
    "Gets or sets logical CPU count.",
  ).nullish(),
  "engineEdition": z.string().describe(
    "Gets or sets the SQL server engine edition.",
  ).nullish(),
  "edition": z.string().describe("Gets or sets the SQL server edition.")
    .nullish(),
  "isHighAvailabilityEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether High Availability is enabled or not.",
  ).nullish(),
  "isClustered": z.boolean().describe(
    "Gets or sets a value indicating whether failover cluster is configured or not.",
  ).nullish(),
  "hyperthreadRatio": z.number().int().describe(
    "Gets or sets the Hyper thread ratio.",
  ).nullish(),
  "sqlStartTime": z.string().describe("Gets or sets the SQL start time.")
    .nullish(),
  "machineArmIds": z.array(z.string()).describe(
    "Gets the list of machine ARM Ids on which the SQL server is deployed.",
  ).nullish(),
  "runAsAccountId": z.string().describe(
    "Gets or sets the run as account ID of the SQL server.",
  ).nullish(),
  "hydratedRunAsAccountId": z.string().describe(
    "Gets or sets the hydrated run as account ID of the SQL server.",
  ).nullish(),
  "hostName": z.string().describe("Gets or sets hostname.").nullish(),
  "sqlServerName": z.string().describe(
    "Gets or sets the SQL server instance name.",
  ).nullish(),
  "portNumber": z.number().int().describe(
    "Gets or sets the Preferred Port Number.",
  ).nullish(),
  "errors": z.array(Errors).describe("Gets the errors.").nullish(),
  "tags": z.record(z.string(), z.unknown().nullable()).describe(
    "Gets or sets tags on the resource.",
  ).nullish(),
  "isDeleted": z.boolean().describe(
    "Gets or sets a value indicating whether the entity is deleted.",
  ).nullish(),
  "createdTimestamp": z.string().describe(
    "Gets or sets the marking machine creation.",
  ).nullish(),
  "updatedTimestamp": z.string().describe(
    "Gets or sets the timestamp marking last updated on the machine.",
  ).nullish(),
  "status": z.string().describe("Gets or sets the powered on status.")
    .nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "arcDiscovery": GenericArcDiscovery.describe(
    "Gets the data related to Azure arc discovery.",
  ).nullish(),
  "discoverySource": z.string().describe("Gets the discovery source.")
    .nullish(),
});

const SqlServerV2 = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("SQL server name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SqlServerProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SqlServerV2UpdatePropertiesUpdate.nullish(),
});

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
  "siteName": z.string().describe("Path parameter siteName.").optional(),
  "sqlSiteName": z.string().describe("Path parameter sqlSiteName.").optional(),
  "name": z.string().describe(
    "Name of the master-site-sql-site-sql-server (path parameter sqlServerName).",
  ).optional(),
  "properties": SqlServerV2UpdatePropertiesInput.describe(
    "The updatable properties of the SqlServerV2.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.OffAzure/masterSites/sqlSites/sqlServers. Registered at `@swamp/azure/offazure/master-site-sql-site-sql-server`. */
export const model = {
  type: "@swamp/azure/offazure/master-site-sql-site-sql-server",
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
        "Microsoft.OffAzure/masterSites/sqlSites/sqlServers as last read from Azure",
      schema: SqlServerV2,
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
        "A master-site-sql-site-sql-server found by list, named from its ARM ID",
      schema: SqlServerV2,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets the sql server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the master-site-sql-site-sql-server is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the sql server tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List master-site-sql-site-sql-server resources; each is stored as an item named from its ARM ID. Operations: listBySqlSite.",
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
