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

// Auto-generated extension model for @swamp/azure/web/static-site-build
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/staticSites/builds.
 *
 * Static Site Build ARM resource.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds/{environmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds/{environmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "list:getStaticSiteBuilds": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "createOrUpdateStaticSiteBuildAppSettings": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds/{environmentName}/config/appsettings",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "kind",
        "wire": "kind",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
    ],
  },
  "createOrUpdateStaticSiteBuildFunctionAppSettings": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds/{environmentName}/config/functionappsettings",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "kind",
        "wire": "kind",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "listStaticSiteBuildFunctions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds/{environmentName}/functions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "listStaticSiteBuildAppSettings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds/{environmentName}/listAppSettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
    ],
  },
  "listStaticSiteBuildFunctionAppSettings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds/{environmentName}/listFunctionAppSettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "getBuildDatabaseConnectionsWithDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds/{environmentName}/showDatabaseConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
    ],
  },
  "createZipDeploymentForStaticSiteBuild": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds/{environmentName}/zipdeploy",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "kind",
        "wire": "kind",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "staticSites/builds",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds/{environmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "staticSiteName",
      "environmentName": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const StaticSiteZipDeploymentInput = z.object({
  "appZipUrl": z.string().describe("URL for the zipped app content").nullish(),
  "apiZipUrl": z.string().describe("URL for the zipped api content").nullish(),
  "deploymentTitle": z.string().describe("A title to label the deployment")
    .nullish(),
  "provider": z.string().describe("The provider submitting this deployment")
    .nullish(),
  "functionLanguage": z.string().describe(
    "The language of the api content, if it exists",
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

const StaticSiteUserProvidedFunctionAppProperties = z.looseObject({
  "functionAppResourceId": z.string().describe(
    "The resource id of the function app registered with the static site",
  ).nullish(),
  "functionAppRegion": z.string().describe(
    "The region of the function app registered with the static site",
  ).nullish(),
  "createdOn": z.string().describe(
    "The date and time on which the function app was registered with the static site.",
  ).nullish(),
});

const StaticSiteUserProvidedFunctionApp = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource Name.").nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": StaticSiteUserProvidedFunctionAppProperties.describe(
    "StaticSiteUserProvidedFunctionApp resource specific properties",
  ).nullish(),
});

const StaticSiteLinkedBackend = z.looseObject({
  "backendResourceId": z.string().describe(
    "The resource id of the backend linked to the static site",
  ).nullish(),
  "region": z.string().describe(
    "The region of the backend linked to the static site",
  ).nullish(),
  "createdOn": z.string().describe(
    "The date and time on which the backend was linked to the static site.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the linking process.",
  ).nullish(),
});

const StaticSiteDatabaseConnectionConfigurationFileOverview = z.looseObject({
  "fileName": z.string().describe("The name of the configuration file.")
    .nullish(),
  "contents": z.string().describe("The Base64 encoding of the file contents.")
    .nullish(),
  "type": z.string().describe("The type of configuration file.").nullish(),
});

const DatabaseConnectionOverview = z.looseObject({
  "resourceId": z.string().describe("The resource id of the database.")
    .nullish(),
  "connectionIdentity": z.string().describe(
    "If present, the identity is used in conjunction with connection string to connect to the database. Use of the system-assigned managed identity is indicated with the string 'SystemAssigned', while use of a user-assigned managed identity is indicated with the resource id of the managed identity resource.",
  ).nullish(),
  "region": z.string().describe("The region of the database resource.")
    .nullish(),
  "configurationFiles": z.array(
    StaticSiteDatabaseConnectionConfigurationFileOverview,
  ).describe(
    "A list of configuration files associated with this database connection.",
  ).nullish(),
  "name": z.string().describe(
    "If present, the name of this database connection resource.",
  ).nullish(),
});

const StaticSiteBuildARMResourceProperties = z.looseObject({
  "buildId": z.string().describe("An identifier for the static site build.")
    .nullish(),
  "sourceBranch": z.string().describe("The source branch.").nullish(),
  "pullRequestTitle": z.string().describe(
    "The title of a pull request that a static site build is related to.",
  ).nullish(),
  "hostname": z.string().describe("The hostname for a static site build.")
    .nullish(),
  "createdTimeUtc": z.string().describe("When this build was created.")
    .nullish(),
  "lastUpdatedOn": z.string().describe("When this build was updated.")
    .nullish(),
  "status": z.string().describe("The status of the static site build.")
    .nullish(),
  "userProvidedFunctionApps": z.array(StaticSiteUserProvidedFunctionApp)
    .describe(
      "User provided function apps registered with the static site build",
    ).nullish(),
  "linkedBackends": z.array(StaticSiteLinkedBackend).describe(
    "Backends linked to the static side build",
  ).nullish(),
  "databaseConnections": z.array(DatabaseConnectionOverview).describe(
    "Database connections for the static site build",
  ).nullish(),
});

const StaticSiteBuildARMResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The stage site identifier.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": StaticSiteBuildARMResourceProperties.describe(
    "StaticSiteBuildARMResource resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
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
  "staticSiteName": z.string().describe("Path parameter name.").optional(),
  "name": z.string().describe(
    "Name of the static-site-build (path parameter environmentName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Web/staticSites/builds. Registered at `@swamp/azure/web/static-site-build`. */
export const model = {
  type: "@swamp/azure/web/static-site-build",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, staticSiteName, name",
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
      description: "Microsoft.Web/staticSites/builds as last read from Azure",
      schema: StaticSiteBuildARMResource,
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
      description: "A static-site-build found by list, named from its ARM ID",
      schema: StaticSiteBuildARMResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Description for Gets the details of a static site build.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the static-site-build is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Description for Deletes a static site build.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List static-site-build resources; each is stored as an item named from its ARM ID. Operations: getStaticSiteBuilds.",
      arguments: z.object({
        listOperation: z.enum(["getStaticSiteBuilds"]).default(
          "getStaticSiteBuilds",
        )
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
    "createOrUpdateStaticSiteBuildAppSettings": {
      description:
        "Description for Creates or updates the app settings of a static site build.",
      arguments: z.object({
        "kind": z.string().describe("Kind of resource.").nullish(),
        "properties": z.record(z.string(), z.string().nullable()).describe(
          "Settings.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createOrUpdateStaticSiteBuildAppSettings"],
          "createOrUpdateStaticSiteBuildAppSettings",
          args,
          true,
          "secretResult",
        ),
    },
    "createOrUpdateStaticSiteBuildFunctionAppSettings": {
      description:
        "Description for Creates or updates the function app settings of a static site build.",
      arguments: z.object({
        "kind": z.string().describe("Kind of resource.").nullish(),
        "properties": z.record(z.string(), z.string().nullable()).describe(
          "Settings.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createOrUpdateStaticSiteBuildFunctionAppSettings"],
          "createOrUpdateStaticSiteBuildFunctionAppSettings",
          args,
          true,
          "secretResult",
        ),
    },
    "listStaticSiteBuildFunctions": {
      description:
        "Description for Gets the functions of a particular static site build.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listStaticSiteBuildFunctions"],
          "listStaticSiteBuildFunctions",
          args,
          false,
        ),
    },
    "listStaticSiteBuildAppSettings": {
      description:
        "Description for Gets the application settings of a static site build.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listStaticSiteBuildAppSettings"],
          "listStaticSiteBuildAppSettings",
          args,
          false,
          "secretResult",
        ),
    },
    "listStaticSiteBuildFunctionAppSettings": {
      description:
        "Description for Gets the application settings of a static site build.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listStaticSiteBuildFunctionAppSettings"],
          "listStaticSiteBuildFunctionAppSettings",
          args,
          false,
          "secretResult",
        ),
    },
    "getBuildDatabaseConnectionsWithDetails": {
      description:
        "Returns details of database connections for a static site build",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getBuildDatabaseConnectionsWithDetails"],
          "getBuildDatabaseConnectionsWithDetails",
          args,
          false,
          "secretResult",
        ),
    },
    "createZipDeploymentForStaticSiteBuild": {
      description:
        "Description for Deploys zipped content to a specific environment of a static site.",
      arguments: z.object({
        "kind": z.string().describe("Kind of resource.").nullish(),
        "properties": StaticSiteZipDeploymentInput.describe(
          "Core resource properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createZipDeploymentForStaticSiteBuild"],
          "createZipDeploymentForStaticSiteBuild",
          args,
          true,
        ),
    },
  },
};
