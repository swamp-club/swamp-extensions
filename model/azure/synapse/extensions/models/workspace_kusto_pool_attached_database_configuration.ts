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

// Auto-generated extension model for @swamp/azure/synapse/workspace-kusto-pool-attached-database-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Synapse/workspaces/kustoPools/attachedDatabaseConfigurations.
 *
 * Returns an attached database configuration.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/attachedDatabaseConfigurations/{attachedDatabaseConfigurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/attachedDatabaseConfigurations/{attachedDatabaseConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/attachedDatabaseConfigurations/{attachedDatabaseConfigurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
    ],
  },
  "list:listByKustoPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/attachedDatabaseConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Synapse",
    "resourceType": "workspaces/kustoPools/attachedDatabaseConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/attachedDatabaseConfigurations/{attachedDatabaseConfigurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "kustoPoolName": "kustoPoolName",
      "attachedDatabaseConfigurationName": "name",
    },
    "knownApiVersions": [
      "2021-06-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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
    "List of external tables exclude from the follower database",
  ).nullish(),
  "materializedViewsToInclude": z.array(z.string()).describe(
    "List of materialized views to include in the follower database",
  ).nullish(),
  "materializedViewsToExclude": z.array(z.string()).describe(
    "List of materialized views exclude from the follower database",
  ).nullish(),
});

const AttachedDatabaseConfigurationPropertiesInput = z.object({
  "databaseName": z.string().describe(
    "The name of the database which you would like to attach, use * if you want to follow all current and future databases.",
  ),
  "clusterResourceId": z.string().describe(
    "The resource id of the kusto pool where the databases you would like to attach reside.",
  ),
  "defaultPrincipalsModificationKind": z.string().describe(
    "The default principals modification kind Known values: Union, Replace, None.",
  ),
  "tableLevelSharingProperties": TableLevelSharingPropertiesInput.describe(
    "Table level sharing specifications",
  ).nullish(),
});

const TableLevelSharingPropertiesCreate: z.ZodType = z.object({
  "tablesToInclude": z.array(z.string()).nullish(),
  "tablesToExclude": z.array(z.string()).nullish(),
  "externalTablesToInclude": z.array(z.string()).nullish(),
  "externalTablesToExclude": z.array(z.string()).nullish(),
  "materializedViewsToInclude": z.array(z.string()).nullish(),
  "materializedViewsToExclude": z.array(z.string()).nullish(),
});

const AttachedDatabaseConfigurationPropertiesCreate: z.ZodType = z.object({
  "databaseName": z.string().nullish(),
  "clusterResourceId": z.string().nullish(),
  "defaultPrincipalsModificationKind": z.string().nullish(),
  "tableLevelSharingProperties": TableLevelSharingPropertiesCreate.nullish(),
});

const TableLevelSharingProperties = z.looseObject({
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
    "List of external tables exclude from the follower database",
  ).nullish(),
  "materializedViewsToInclude": z.array(z.string()).describe(
    "List of materialized views to include in the follower database",
  ).nullish(),
  "materializedViewsToExclude": z.array(z.string()).describe(
    "List of materialized views exclude from the follower database",
  ).nullish(),
});

const AttachedDatabaseConfigurationProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioned state of the resource.",
  ).nullish(),
  "databaseName": z.string().describe(
    "The name of the database which you would like to attach, use * if you want to follow all current and future databases.",
  ).nullish(),
  "clusterResourceId": z.string().describe(
    "The resource id of the kusto pool where the databases you would like to attach reside.",
  ).nullish(),
  "attachedDatabaseNames": z.array(z.string()).describe(
    "The list of databases from the clusterResourceId which are currently attached to the kusto pool.",
  ).nullish(),
  "defaultPrincipalsModificationKind": z.string().describe(
    "The default principals modification kind",
  ).nullish(),
  "tableLevelSharingProperties": TableLevelSharingProperties.describe(
    "Table level sharing specifications",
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

const AttachedDatabaseConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "properties": AttachedDatabaseConfigurationProperties.describe(
    "The properties of the attached database configuration.",
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "properties": AttachedDatabaseConfigurationPropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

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
  "kustoPoolName": z.string().describe("Path parameter kustoPoolName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-kusto-pool-attached-database-configuration (path parameter attachedDatabaseConfigurationName).",
  ).optional(),
  "location": z.string().describe("Resource location.").nullish(),
  "properties": AttachedDatabaseConfigurationPropertiesInput.describe(
    "The properties of the attached database configuration.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Synapse/workspaces/kustoPools/attachedDatabaseConfigurations. Registered at `@swamp/azure/synapse/workspace-kusto-pool-attached-database-configuration`. */
export const model = {
  type:
    "@swamp/azure/synapse/workspace-kusto-pool-attached-database-configuration",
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
        "Microsoft.Synapse/workspaces/kustoPools/attachedDatabaseConfigurations as last read from Azure",
      schema: AttachedDatabaseConfiguration,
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
        "A workspace-kusto-pool-attached-database-configuration found by list, named from its ARM ID",
      schema: AttachedDatabaseConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-kusto-pool-attached-database-configuration, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns an attached database configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-kusto-pool-attached-database-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the attached database configuration with the given name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-kusto-pool-attached-database-configuration resources; each is stored as an item named from its ARM ID. Operations: listByKustoPool.",
      arguments: z.object({
        listOperation: z.enum(["listByKustoPool"]).default("listByKustoPool")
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
