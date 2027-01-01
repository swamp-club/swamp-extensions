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

// Auto-generated extension model for @swamp/azure/datamigration/service-project
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataMigration/services/projects.
 *
 * A project resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}",
    "lro": false,
    "query": [
      {
        "arg": "deleteRunningTasks",
        "wire": "deleteRunningTasks",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataMigration",
    "resourceType": "services/projects",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "groupName": "groupName",
      "serviceName": "serviceName",
      "projectName": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
      "2018-04-19",
      "2018-03-31-preview",
      "2018-03-15-preview",
      "2017-11-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties",
        "2018-04-19",
        null,
      ],
      [
        "properties.sourcePlatform",
        "2018-04-19",
        null,
      ],
      [
        "properties.azureAuthenticationInfo",
        "2025-06-30",
        null,
      ],
      [
        "properties.azureAuthenticationInfo.applicationId",
        "2025-06-30",
        null,
      ],
      [
        "properties.azureAuthenticationInfo.appKey",
        "2025-06-30",
        null,
      ],
      [
        "properties.azureAuthenticationInfo.tenantId",
        "2025-06-30",
        null,
      ],
      [
        "properties.azureAuthenticationInfo.ignoreAzurePermissions",
        "2025-06-30",
        null,
      ],
      [
        "properties.targetPlatform",
        "2018-04-19",
        null,
      ],
      [
        "properties.sourceConnectionInfo",
        "2018-04-19",
        null,
      ],
      [
        "properties.sourceConnectionInfo.type",
        "2018-04-19",
        null,
      ],
      [
        "properties.sourceConnectionInfo.userName",
        "2018-04-19",
        null,
      ],
      [
        "properties.sourceConnectionInfo.password",
        "2018-04-19",
        null,
      ],
      [
        "properties.targetConnectionInfo",
        "2018-04-19",
        null,
      ],
      [
        "properties.targetConnectionInfo.type",
        "2018-04-19",
        null,
      ],
      [
        "properties.targetConnectionInfo.userName",
        "2018-04-19",
        null,
      ],
      [
        "properties.targetConnectionInfo.password",
        "2018-04-19",
        null,
      ],
      [
        "properties.databasesInfo",
        "2018-04-19",
        null,
      ],
      [
        "properties.databasesInfo[].sourceDatabaseName",
        "2018-04-19",
        null,
      ],
      [
        "etag",
        "2025-06-30",
        null,
      ],
      [
        "location",
        "2018-04-19",
        null,
      ],
      [
        "tags",
        "2018-04-19",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AzureActiveDirectoryAppInput = z.object({
  "applicationId": z.string().describe(
    "Application ID of the Azure Active Directory Application",
  ).nullish(),
  "appKey": z.string().describe(
    "Key used to authenticate to the Azure Active Directory Application",
  ).nullish(),
  "tenantId": z.string().describe("Tenant id of the customer").nullish(),
  "ignoreAzurePermissions": z.boolean().describe(
    "Ignore checking azure permissions on the AAD app",
  ).nullish(),
});

const ConnectionInfoInput = z.looseObject({
  "type": z.string().describe("Type of connection info"),
  "userName": z.string().describe("User name").nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password credential.",
  ).nullish(),
});

const DatabaseInfoInput = z.object({
  "sourceDatabaseName": z.string().describe("Name of the database"),
});

const ProjectPropertiesInput = z.object({
  "sourcePlatform": z.string().describe(
    "Source platform for the project Known values: SQL, MySQL, PostgreSql, MongoDb, Unknown.",
  ),
  "azureAuthenticationInfo": AzureActiveDirectoryAppInput.describe(
    "Field that defines the Azure active directory application info, used to connect to the target Azure resource",
  ).nullish(),
  "targetPlatform": z.string().describe(
    "Target platform for the project Known values: SQLDB, SQLMI, AzureDbForMySql, AzureDbForPostgreSql, MongoDb, Unknown.",
  ),
  "sourceConnectionInfo": ConnectionInfoInput.describe(
    "Information for connecting to source",
  ).nullish(),
  "targetConnectionInfo": ConnectionInfoInput.describe(
    "Information for connecting to target",
  ).nullish(),
  "databasesInfo": z.array(DatabaseInfoInput).describe("List of DatabaseInfo")
    .nullish(),
});

const AzureActiveDirectoryAppCreate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "appKey": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "ignoreAzurePermissions": z.boolean().nullish(),
});

const MongoDbConnectionInfoCreate: z.ZodType = z.object({
  "type": z.literal("MongoDbConnectionInfo"),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "connectionString": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "encryptConnection": z.boolean().nullish(),
  "serverBrandVersion": z.string().nullish(),
  "serverVersion": z.string().nullish(),
  "serverName": z.string().nullish(),
  "trustServerCertificate": z.boolean().nullish(),
  "enforceSSL": z.boolean().nullish(),
  "port": z.number().int().nullish(),
  "additionalSettings": z.string().nullish(),
  "authentication": z.string().nullish(),
});

const SqlConnectionInfoCreate: z.ZodType = z.object({
  "type": z.literal("SqlConnectionInfo"),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "serverName": z.string().nullish(),
  "port": z.number().int().nullish(),
  "serverVersion": z.string().nullish(),
  "serverBrandVersion": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "authentication": z.string().nullish(),
  "encryptConnection": z.boolean().nullish(),
  "additionalSettings": z.string().nullish(),
  "trustServerCertificate": z.boolean().nullish(),
  "platform": z.string().nullish(),
});

const MySqlConnectionInfoCreate: z.ZodType = z.object({
  "type": z.literal("MySqlConnectionInfo"),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "serverName": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "port": z.number().int().nullish(),
  "encryptConnection": z.boolean().nullish(),
  "authentication": z.string().nullish(),
  "additionalSettings": z.string().nullish(),
});

const OracleConnectionInfoCreate: z.ZodType = z.object({
  "type": z.literal("OracleConnectionInfo"),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "serverName": z.string().nullish(),
  "serverVersion": z.string().nullish(),
  "port": z.number().int().nullish(),
  "authentication": z.string().nullish(),
});

const PostgreSqlConnectionInfoCreate: z.ZodType = z.object({
  "type": z.literal("PostgreSqlConnectionInfo"),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "serverName": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "serverVersion": z.string().nullish(),
  "databaseName": z.string().nullish(),
  "port": z.number().int().nullish(),
  "encryptConnection": z.boolean().nullish(),
  "trustServerCertificate": z.boolean().nullish(),
  "additionalSettings": z.string().nullish(),
  "serverBrandVersion": z.string().nullish(),
  "authentication": z.string().nullish(),
});

const MiSqlConnectionInfoCreate: z.ZodType = z.object({
  "type": z.literal("MiSqlConnectionInfo"),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "managedInstanceResourceId": z.string().nullish(),
});

const ConnectionInfoCreate: z.ZodType = z.union([
  MongoDbConnectionInfoCreate,
  SqlConnectionInfoCreate,
  MySqlConnectionInfoCreate,
  OracleConnectionInfoCreate,
  PostgreSqlConnectionInfoCreate,
  MiSqlConnectionInfoCreate,
  z.object({
    "type": z.string().nullish(),
    "userName": z.string().nullish(),
    "password": z.string().nullish(),
  }),
]);

const DatabaseInfoCreate: z.ZodType = z.object({
  "sourceDatabaseName": z.string().nullish(),
});

const ProjectPropertiesCreate: z.ZodType = z.object({
  "sourcePlatform": z.string().nullish(),
  "azureAuthenticationInfo": AzureActiveDirectoryAppCreate.nullish(),
  "targetPlatform": z.string().nullish(),
  "sourceConnectionInfo": ConnectionInfoCreate.nullish(),
  "targetConnectionInfo": ConnectionInfoCreate.nullish(),
  "databasesInfo": z.array(DatabaseInfoCreate).nullish(),
});

const AzureActiveDirectoryAppUpdate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "appKey": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "ignoreAzurePermissions": z.boolean().nullish(),
});

const MongoDbConnectionInfoUpdate: z.ZodType = z.object({
  "type": z.literal("MongoDbConnectionInfo"),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "connectionString": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "encryptConnection": z.boolean().nullish(),
  "serverBrandVersion": z.string().nullish(),
  "serverVersion": z.string().nullish(),
  "serverName": z.string().nullish(),
  "trustServerCertificate": z.boolean().nullish(),
  "enforceSSL": z.boolean().nullish(),
  "port": z.number().int().nullish(),
  "additionalSettings": z.string().nullish(),
  "authentication": z.string().nullish(),
});

const SqlConnectionInfoUpdate: z.ZodType = z.object({
  "type": z.literal("SqlConnectionInfo"),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "serverName": z.string().nullish(),
  "port": z.number().int().nullish(),
  "serverVersion": z.string().nullish(),
  "serverBrandVersion": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "authentication": z.string().nullish(),
  "encryptConnection": z.boolean().nullish(),
  "additionalSettings": z.string().nullish(),
  "trustServerCertificate": z.boolean().nullish(),
  "platform": z.string().nullish(),
});

const MySqlConnectionInfoUpdate: z.ZodType = z.object({
  "type": z.literal("MySqlConnectionInfo"),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "serverName": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "port": z.number().int().nullish(),
  "encryptConnection": z.boolean().nullish(),
  "authentication": z.string().nullish(),
  "additionalSettings": z.string().nullish(),
});

const OracleConnectionInfoUpdate: z.ZodType = z.object({
  "type": z.literal("OracleConnectionInfo"),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "serverName": z.string().nullish(),
  "serverVersion": z.string().nullish(),
  "port": z.number().int().nullish(),
  "authentication": z.string().nullish(),
});

const PostgreSqlConnectionInfoUpdate: z.ZodType = z.object({
  "type": z.literal("PostgreSqlConnectionInfo"),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "serverName": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "serverVersion": z.string().nullish(),
  "databaseName": z.string().nullish(),
  "port": z.number().int().nullish(),
  "encryptConnection": z.boolean().nullish(),
  "trustServerCertificate": z.boolean().nullish(),
  "additionalSettings": z.string().nullish(),
  "serverBrandVersion": z.string().nullish(),
  "authentication": z.string().nullish(),
});

const MiSqlConnectionInfoUpdate: z.ZodType = z.object({
  "type": z.literal("MiSqlConnectionInfo"),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "managedInstanceResourceId": z.string().nullish(),
});

const ConnectionInfoUpdate: z.ZodType = z.union([
  MongoDbConnectionInfoUpdate,
  SqlConnectionInfoUpdate,
  MySqlConnectionInfoUpdate,
  OracleConnectionInfoUpdate,
  PostgreSqlConnectionInfoUpdate,
  MiSqlConnectionInfoUpdate,
  z.object({
    "type": z.string().nullish(),
    "userName": z.string().nullish(),
    "password": z.string().nullish(),
  }),
]);

const DatabaseInfoUpdate: z.ZodType = z.object({
  "sourceDatabaseName": z.string().nullish(),
});

const ProjectPropertiesUpdate: z.ZodType = z.object({
  "sourcePlatform": z.string().nullish(),
  "azureAuthenticationInfo": AzureActiveDirectoryAppUpdate.nullish(),
  "targetPlatform": z.string().nullish(),
  "sourceConnectionInfo": ConnectionInfoUpdate.nullish(),
  "targetConnectionInfo": ConnectionInfoUpdate.nullish(),
  "databasesInfo": z.array(DatabaseInfoUpdate).nullish(),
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

const AzureActiveDirectoryApp = z.looseObject({
  "applicationId": z.string().describe(
    "Application ID of the Azure Active Directory Application",
  ).nullish(),
  "appKey": z.string().describe(
    "Key used to authenticate to the Azure Active Directory Application",
  ).nullish(),
  "tenantId": z.string().describe("Tenant id of the customer").nullish(),
  "ignoreAzurePermissions": z.boolean().describe(
    "Ignore checking azure permissions on the AAD app",
  ).nullish(),
});

const ConnectionInfo = z.looseObject({
  "type": z.string().describe("Type of connection info").nullish(),
  "userName": z.string().describe("User name").nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password credential.",
  ).nullish(),
});

const DatabaseInfo = z.looseObject({
  "sourceDatabaseName": z.string().describe("Name of the database").nullish(),
});

const ProjectProperties = z.looseObject({
  "sourcePlatform": z.string().describe("Source platform for the project")
    .nullish(),
  "azureAuthenticationInfo": AzureActiveDirectoryApp.describe(
    "Field that defines the Azure active directory application info, used to connect to the target Azure resource",
  ).nullish(),
  "targetPlatform": z.string().describe("Target platform for the project")
    .nullish(),
  "creationTime": z.string().describe(
    "UTC Date and time when project was created",
  ).nullish(),
  "sourceConnectionInfo": ConnectionInfo.describe(
    "Information for connecting to source",
  ).nullish(),
  "targetConnectionInfo": ConnectionInfo.describe(
    "Information for connecting to target",
  ).nullish(),
  "databasesInfo": z.array(DatabaseInfo).describe("List of DatabaseInfo")
    .nullish(),
  "provisioningState": z.string().describe("The project's provisioning state")
    .nullish(),
});

const Project = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the project").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ProjectProperties.describe("Project properties").nullish(),
  "etag": z.string().describe(
    "HTTP strong entity tag value. This is ignored if submitted.",
  ).nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ProjectPropertiesCreate.nullish(),
  "etag": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ProjectPropertiesUpdate.nullish(),
  "etag": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "groupName": z.string().describe("Path parameter groupName.").optional(),
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "name": z.string().describe(
    "Name of the service-project (path parameter projectName).",
  ).optional(),
  "properties": ProjectPropertiesInput.describe("Project properties").nullish(),
  "etag": z.string().describe(
    "HTTP strong entity tag value. This is ignored if submitted.",
  ).nullish(),
  "location": z.string().describe("Set at create; cannot change.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

/** Swamp extension model for Microsoft.DataMigration/services/projects. Registered at `@swamp/azure/datamigration/service-project`. */
export const model = {
  type: "@swamp/azure/datamigration/service-project",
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
        "Microsoft.DataMigration/services/projects as last read from Azure",
      schema: Project,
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
      description: "A service-project found by list, named from its ARM ID",
      schema: Project,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the service-project, or converge it to the definition (PUT is idempotent).",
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
      description:
        "The project resource is a nested resource representing a stored migration project. The GET method retrieves information about a project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-project is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "The project resource is a nested resource representing a stored migration project. The PATCH method updates an existing project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "The project resource is a nested resource representing a stored migration project. The DELETE method deletes a project.",
      arguments: z.object({
        "deleteRunningTasks": z.boolean().describe(
          "Delete the resource even if it contains running tasks",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List service-project resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
