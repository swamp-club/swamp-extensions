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

// Auto-generated extension model for @swamp/azure/kusto/cluster-database
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Kusto/clusters/databases.
 *
 * Returns a database.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}",
    "lro": true,
    "query": [
      {
        "arg": "callerRole",
        "wire": "callerRole",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}",
    "lro": true,
    "query": [
      {
        "arg": "callerRole",
        "wire": "callerRole",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
  },
  "list:listByCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
  },
  "addPrincipals": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/addPrincipals",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "value",
        "wire": "value",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
    ],
  },
  "databasePrincipalAssignmentsCheckNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/checkPrincipalAssignmentNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
    ],
  },
  "dataConnectionValidation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnectionValidation",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "dataConnectionName",
        "wire": "dataConnectionName",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
    ],
  },
  "eventhubConnectionValidation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/eventhubConnectionValidation",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "eventhubConnectionName",
        "wire": "eventhubConnectionName",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
  },
  "inviteFollower": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/inviteFollower",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "inviteeEmail",
        "wire": "inviteeEmail",
      },
      {
        "arg": "tableLevelSharingProperties",
        "wire": "tableLevelSharingProperties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
    ],
  },
  "listPrincipals": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/listPrincipals",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
  },
  "removePrincipals": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/removePrincipals",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "value",
        "wire": "value",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
  },
  "scriptsCheckNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/scriptsCheckNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Kusto",
    "resourceType": "clusters/databases",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "databaseName": "name",
    },
    "knownApiVersions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
    "fieldVersions": [
      [
        "location",
        "2019-01-21",
        null,
      ],
      [
        "kind",
        "2019-09-07",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const KeyVaultPropertiesInput = z.object({
  "keyName": z.string().describe("The name of the key vault key.").nullish(),
  "keyVersion": z.string().describe("The version of the key vault key.")
    .nullish(),
  "keyVaultUri": z.string().describe("The Uri of the key vault.").nullish(),
  "userIdentity": z.string().describe(
    "The user assigned identity (ARM resource id) that has access to the key. The identity must have 'Get', 'Wrap Key', and 'Unwrap Key' permissions on the Key Vault key, or be assigned the 'Key Vault Crypto Service Encryption User' role.",
  ).nullish(),
  "federatedIdentityClientId": z.string().describe(
    "The application (client) ID of the multi-tenant Microsoft Entra application. Used for cross-tenant customer-managed key scenarios where the encryption key is stored in a different tenant than the cluster. The application must be configured with the user-assigned managed identity as a federated identity credential.",
  ).nullish(),
});

const ReadOnlyFollowingDatabasePropertiesCreate: z.ZodType = z.object({
  "hotCachePeriod": z.string().nullish(),
});

const KeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
  "userIdentity": z.string().nullish(),
  "federatedIdentityClientId": z.string().nullish(),
});

const ReadWriteDatabasePropertiesCreate: z.ZodType = z.object({
  "softDeletePeriod": z.string().nullish(),
  "hotCachePeriod": z.string().nullish(),
  "keyVaultProperties": KeyVaultPropertiesCreate.nullish(),
});

const ReadOnlyFollowingDatabasePropertiesUpdate: z.ZodType = z.object({
  "hotCachePeriod": z.string().nullish(),
});

const KeyVaultPropertiesUpdate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
  "userIdentity": z.string().nullish(),
  "federatedIdentityClientId": z.string().nullish(),
});

const ReadWriteDatabasePropertiesUpdate: z.ZodType = z.object({
  "softDeletePeriod": z.string().nullish(),
  "hotCachePeriod": z.string().nullish(),
  "keyVaultProperties": KeyVaultPropertiesUpdate.nullish(),
});

const DatabasePrincipalInput = z.object({
  "role": z.string().describe(
    "Database principal role. Known values: Admin, Ingestor, Monitor, User, UnrestrictedViewer, Viewer.",
  ),
  "name": z.string().describe("Database principal name."),
  "type": z.string().describe(
    "Database principal type. Known values: App, Group, User.",
  ),
  "fqn": z.string().describe("Database principal fully qualified name.")
    .nullish(),
  "email": z.string().describe("Database principal email if exists.").nullish(),
  "appId": z.string().describe(
    "Application id - relevant only for application principal type.",
  ).nullish(),
});

const DataConnectionInput = z.looseObject({
  "location": z.string().describe("Resource location.").nullish(),
  "kind": z.string().describe(
    "Kind of the endpoint for the data connection Known values: EventHub, EventGrid, IotHub, CosmosDb, EventHubWithManagedIdentity, EventGridWithManagedIdentity.",
  ),
});

const EventHubConnectionPropertiesInput = z.object({
  "eventHubResourceId": z.string().describe(
    "The resource ID of the event hub to be used to create a data connection.",
  ),
  "consumerGroup": z.string().describe("The event hub consumer group."),
  "tableName": z.string().describe(
    "The table where the data should be ingested. Optionally the table information can be added to each message.",
  ).nullish(),
  "mappingRuleName": z.string().describe(
    "The mapping rule to be used to ingest the data. Optionally the mapping information can be added to each message.",
  ).nullish(),
  "dataFormat": z.string().describe(
    "The data format of the message. Optionally the data format can be added to each message. Known values: MULTIJSON, JSON, CSV.",
  ).nullish(),
});

const TableLevelSharingPropertiesInput = z.object({
  "tablesToInclude": z.array(z.string()).describe(
    "List of tables to include in the follower database",
  ).nullish(),
  "tablesToExclude": z.array(z.string()).describe(
    "List of tables to exclude from the follower database",
  ).nullish(),
  "externalTablesToInclude": z.array(z.string()).describe(
    "List of external tables to include in the follower database",
  ).nullish(),
  "externalTablesToExclude": z.array(z.string()).describe(
    "List of external tables to exclude from the follower database",
  ).nullish(),
  "materializedViewsToInclude": z.array(z.string()).describe(
    "List of materialized views to include in the follower database",
  ).nullish(),
  "materializedViewsToExclude": z.array(z.string()).describe(
    "List of materialized views to exclude from the follower database",
  ).nullish(),
  "functionsToInclude": z.array(z.string()).describe(
    "List of functions to include in the follower database",
  ).nullish(),
  "functionsToExclude": z.array(z.string()).describe(
    "List of functions to exclude from the follower database",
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

const Database = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "kind": z.string().describe("Kind of the database").nullish(),
});

const CreateBodySchema: z.ZodType = z.union([
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("ReadOnlyFollowing"),
    "properties": ReadOnlyFollowingDatabasePropertiesCreate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("ReadWrite"),
    "properties": ReadWriteDatabasePropertiesCreate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.string().nullish(),
  }),
]);

const UpdateBodySchema: z.ZodType = z.union([
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("ReadOnlyFollowing"),
    "properties": ReadOnlyFollowingDatabasePropertiesUpdate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("ReadWrite"),
    "properties": ReadWriteDatabasePropertiesUpdate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.string().nullish(),
  }),
]);

const REQUIRED: string[] = ["kind"];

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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the cluster-database (path parameter databaseName).",
  ).optional(),
  "location": z.string().describe("Resource location.").nullish(),
  "kind": z.string().describe(
    "Kind of the database Known values: ReadWrite, ReadOnlyFollowing.",
  ).nullish(),
  "properties": z.object({
    "hotCachePeriod": z.string().describe(
      "The time the data should be kept in cache for fast queries in TimeSpan.",
    ).nullish(),
    "softDeletePeriod": z.string().describe(
      "The time the data should be kept before it stops being accessible to queries in TimeSpan.",
    ).nullish(),
    "keyVaultProperties": KeyVaultPropertiesInput.describe(
      "KeyVault properties for the database encryption.",
    ).nullish(),
  }).describe("The database properties.").nullish(),
});

/** Swamp extension model for Microsoft.Kusto/clusters/databases. Registered at `@swamp/azure/kusto/cluster-database`. */
export const model = {
  type: "@swamp/azure/kusto/cluster-database",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, clusterName, name, location, kind, properties",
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
      description: "Microsoft.Kusto/clusters/databases as last read from Azure",
      schema: Database,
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
      description: "A cluster-database found by list, named from its ARM ID",
      schema: Database,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-database, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "callerRole": z.string().describe(
          "By default, any user who run operation on a database become an Admin on it. This property allows the caller to exclude the caller from Admins list. Known values: Admin, None.",
        ).optional(),
      }),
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
      description: "Returns a database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-database is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a database.",
      arguments: z.object({
        "callerRole": z.string().describe(
          "By default, any user who run operation on a database become an Admin on it. This property allows the caller to exclude the caller from Admins list. Known values: Admin, None.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the database with the given name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-database resources; each is stored as an item named from its ARM ID. Operations: listByCluster.",
      arguments: z.object({
        listOperation: z.enum(["listByCluster"]).default("listByCluster")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe("limit the number of results")
          .optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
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
    "addPrincipals": {
      description: "Add Database principals permissions.",
      arguments: z.object({
        "value": z.array(DatabasePrincipalInput).describe(
          "The list of Kusto database principals.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addPrincipals"],
          "addPrincipals",
          args,
          true,
        ),
    },
    "checkNameAvailability": {
      description:
        "Checks that the data connection name is valid and is not already in use.",
      arguments: z.object({
        "nameArg": z.string().describe("Data Connection name.").nullish(),
        "type": z.enum(["Microsoft.Kusto/clusters/databases/dataConnections"])
          .describe(
            "The type of resource, Microsoft.Kusto/clusters/databases/dataConnections.",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkNameAvailability"],
          "checkNameAvailability",
          args,
          true,
        ),
    },
    "databasePrincipalAssignmentsCheckNameAvailability": {
      description:
        "Checks that the database principal assignment is valid and is not already in use.",
      arguments: z.object({
        "nameArg": z.string().describe("Principal Assignment resource name.")
          .nullish(),
        "type": z.enum([
          "Microsoft.Kusto/clusters/databases/principalAssignments",
        ]).describe(
          "The type of resource, Microsoft.Kusto/clusters/databases/principalAssignments.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["databasePrincipalAssignmentsCheckNameAvailability"],
          "databasePrincipalAssignmentsCheckNameAvailability",
          args,
          true,
        ),
    },
    "dataConnectionValidation": {
      description: "Checks that the data connection parameters are valid.",
      arguments: z.object({
        "dataConnectionName": z.string().describe(
          "The name of the data connection.",
        ).nullish(),
        "propertiesArg": DataConnectionInput.describe(
          "The data connection properties to validate.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["dataConnectionValidation"],
          "dataConnectionValidation",
          args,
          true,
        ),
    },
    "eventhubConnectionValidation": {
      description:
        "Checks that the Event Hub data connection parameters are valid.",
      arguments: z.object({
        "eventhubConnectionName": z.string().describe(
          "The name of the event hub connection.",
        ).nullish(),
        "propertiesArg": EventHubConnectionPropertiesInput.describe(
          "Class representing the Kusto event hub connection properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["eventhubConnectionValidation"],
          "eventhubConnectionValidation",
          args,
          true,
        ),
    },
    "inviteFollower": {
      description:
        "Generates an invitation token that allows attaching a follower database to this database.",
      arguments: z.object({
        "inviteeEmail": z.string().describe(
          "The email of the invited user for which the follower invitation is generated.",
        ).nullish(),
        "tableLevelSharingProperties": TableLevelSharingPropertiesInput
          .describe("Table level sharing specifications").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["inviteFollower"],
          "inviteFollower",
          args,
          true,
        ),
    },
    "listPrincipals": {
      description:
        "Returns a list of database principals of the given Kusto cluster and database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPrincipals"],
          "listPrincipals",
          args,
          false,
        ),
    },
    "removePrincipals": {
      description: "Remove Database principals permissions.",
      arguments: z.object({
        "value": z.array(DatabasePrincipalInput).describe(
          "The list of Kusto database principals.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["removePrincipals"],
          "removePrincipals",
          args,
          true,
        ),
    },
    "scriptsCheckNameAvailability": {
      description:
        "Checks that the script name is valid and is not already in use.",
      arguments: z.object({
        "nameArg": z.string().describe("Script name.").nullish(),
        "type": z.enum(["Microsoft.Kusto/clusters/databases/scripts"]).describe(
          "The type of resource, Microsoft.Kusto/clusters/databases/scripts.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["scriptsCheckNameAvailability"],
          "scriptsCheckNameAvailability",
          args,
          true,
        ),
    },
  },
};
