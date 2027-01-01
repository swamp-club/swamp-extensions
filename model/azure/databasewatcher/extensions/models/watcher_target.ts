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

// Auto-generated extension model for @swamp/azure/databasewatcher/watcher-target
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DatabaseWatcher/watchers/targets.
 *
 * Concrete proxy resource types can be created by aliasing this type using a specific property type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseWatcher/watchers/{watcherName}/targets/{targetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-02",
      "2024-10-01-preview",
      "2024-07-19-preview",
      "2023-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseWatcher/watchers/{watcherName}/targets/{targetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-02",
      "2024-10-01-preview",
      "2024-07-19-preview",
      "2023-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseWatcher/watchers/{watcherName}/targets/{targetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-02",
      "2024-10-01-preview",
      "2024-07-19-preview",
      "2023-09-01-preview",
    ],
  },
  "list:listByWatcher": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseWatcher/watchers/{watcherName}/targets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-02",
      "2024-10-01-preview",
      "2024-07-19-preview",
      "2023-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DatabaseWatcher",
    "resourceType": "watchers/targets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DatabaseWatcher/watchers/{watcherName}/targets/{targetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "watcherName": "watcherName",
      "targetName": "name",
    },
    "knownApiVersions": [
      "2025-01-02",
      "2024-10-01-preview",
      "2024-07-19-preview",
      "2023-09-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const VaultSecretInput = z.object({
  "akvResourceId": z.string().describe(
    "The Azure resource ID of the Key Vault instance storing database authentication secrets.",
  ).nullish(),
  "akvTargetUser": z.string().describe(
    "The path to the Key Vault secret storing the login name (aka user name, aka account name) for authentication to a target.",
  ).nullish(),
  "akvTargetPassword": z.string().meta({ sensitive: true }).describe(
    "The path to the Key Vault secret storing the password for authentication to a target.",
  ).nullish(),
});

const TargetPropertiesInput = z.looseObject({
  "targetAuthenticationType": z.string().describe(
    "The type of authentication to use when connecting to a target. Known values: Aad, Sql.",
  ),
  "targetVault": VaultSecretInput.describe(
    "To use SQL authentication when connecting to targets, specify the vault where the login name and password secrets are stored.",
  ).nullish(),
  "connectionServerName": z.string().describe(
    "The FQDN host name of the server to use in the connection string when connecting to a target. For example, for an Azure SQL logical server in the Azure commercial cloud, the value might be 'sql-logical-server-22092780.database.windows.net'; for an Azure SQL managed instance in the Azure commercial cloud, the value might be 'sql-mi-39441134.767d5869f605.database.windows.net'. Port number and instance name must be specified separately.",
  ),
});

const VaultSecretCreate: z.ZodType = z.object({
  "akvResourceId": z.string().nullish(),
  "akvTargetUser": z.string().nullish(),
  "akvTargetPassword": z.string().nullish(),
});

const SqlDbSingleDatabaseTargetPropertiesCreate: z.ZodType = z.object({
  "targetAuthenticationType": z.string().nullish(),
  "targetVault": VaultSecretCreate.nullish(),
  "connectionServerName": z.string().nullish(),
  "targetType": z.literal("SqlDb"),
  "sqlDbResourceId": z.string().nullish(),
  "readIntent": z.boolean().nullish(),
});

const SqlDbElasticPoolTargetPropertiesCreate: z.ZodType = z.object({
  "targetAuthenticationType": z.string().nullish(),
  "targetVault": VaultSecretCreate.nullish(),
  "connectionServerName": z.string().nullish(),
  "targetType": z.literal("SqlEp"),
  "sqlEpResourceId": z.string().nullish(),
  "anchorDatabaseResourceId": z.string().nullish(),
  "readIntent": z.boolean().nullish(),
});

const SqlMiTargetPropertiesCreate: z.ZodType = z.object({
  "targetAuthenticationType": z.string().nullish(),
  "targetVault": VaultSecretCreate.nullish(),
  "connectionServerName": z.string().nullish(),
  "targetType": z.literal("SqlMi"),
  "sqlMiResourceId": z.string().nullish(),
  "connectionTcpPort": z.number().int().nullish(),
  "readIntent": z.boolean().nullish(),
});

const SqlVmTargetPropertiesCreate: z.ZodType = z.object({
  "targetAuthenticationType": z.string().nullish(),
  "targetVault": VaultSecretCreate.nullish(),
  "connectionServerName": z.string().nullish(),
  "targetType": z.literal("SqlVm"),
  "sqlVmResourceId": z.string().nullish(),
  "connectionTcpPort": z.number().int().nullish(),
  "sqlNamedInstanceName": z.string().nullish(),
});

const TargetPropertiesCreate: z.ZodType = z.union([
  SqlDbSingleDatabaseTargetPropertiesCreate,
  SqlDbElasticPoolTargetPropertiesCreate,
  SqlMiTargetPropertiesCreate,
  SqlVmTargetPropertiesCreate,
  z.object({
    "targetAuthenticationType": z.string().nullish(),
    "targetVault": VaultSecretCreate.nullish(),
    "connectionServerName": z.string().nullish(),
  }),
]);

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

const VaultSecret = z.looseObject({
  "akvResourceId": z.string().describe(
    "The Azure resource ID of the Key Vault instance storing database authentication secrets.",
  ).nullish(),
  "akvTargetUser": z.string().describe(
    "The path to the Key Vault secret storing the login name (aka user name, aka account name) for authentication to a target.",
  ).nullish(),
  "akvTargetPassword": z.string().meta({ sensitive: true }).describe(
    "The path to the Key Vault secret storing the password for authentication to a target.",
  ).nullish(),
});

const TargetProperties = z.looseObject({
  "targetAuthenticationType": z.string().describe(
    "The type of authentication to use when connecting to a target.",
  ).nullish(),
  "targetVault": VaultSecret.describe(
    "To use SQL authentication when connecting to targets, specify the vault where the login name and password secrets are stored.",
  ).nullish(),
  "connectionServerName": z.string().describe(
    "The FQDN host name of the server to use in the connection string when connecting to a target. For example, for an Azure SQL logical server in the Azure commercial cloud, the value might be 'sql-logical-server-22092780.database.windows.net'; for an Azure SQL managed instance in the Azure commercial cloud, the value might be 'sql-mi-39441134.767d5869f605.database.windows.net'. Port number and instance name must be specified separately.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
});

const Target = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The target resource name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": TargetProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": TargetPropertiesCreate.nullish(),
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
  "watcherName": z.string().describe("Path parameter watcherName.").optional(),
  "name": z.string().describe(
    "Name of the watcher-target (path parameter targetName).",
  ).optional(),
  "properties": TargetPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DatabaseWatcher/watchers/targets. Registered at `@swamp/azure/databasewatcher/watcher-target`. */
export const model = {
  type: "@swamp/azure/databasewatcher/watcher-target",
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
        "Microsoft.DatabaseWatcher/watchers/targets as last read from Azure",
      schema: Target,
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
      description: "A watcher-target found by list, named from its ARM ID",
      schema: Target,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the watcher-target, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Target",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the watcher-target is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a Target",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List watcher-target resources; each is stored as an item named from its ARM ID. Operations: listByWatcher.",
      arguments: z.object({
        listOperation: z.enum(["listByWatcher"]).default("listByWatcher")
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
