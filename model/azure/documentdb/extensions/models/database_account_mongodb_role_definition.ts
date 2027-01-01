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

// Auto-generated extension model for @swamp/azure/documentdb/database-account-mongodb-role-definition
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DocumentDB/databaseAccounts/mongodbRoleDefinitions.
 *
 * An Azure Cosmos DB Mongo Role Definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/mongodbRoleDefinitions/{mongoRoleDefinitionId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/mongodbRoleDefinitions/{mongoRoleDefinitionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/mongodbRoleDefinitions/{mongoRoleDefinitionId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
    ],
  },
  "list:listMongoRoleDefinitions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/mongodbRoleDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DocumentDB",
    "resourceType": "databaseAccounts/mongodbRoleDefinitions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/mongodbRoleDefinitions/{mongoRoleDefinitionId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "mongoRoleDefinitionId": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2022-08-15",
        null,
      ],
      [
        "properties.roleName",
        "2022-08-15",
        null,
      ],
      [
        "properties.type",
        "2022-08-15",
        null,
      ],
      [
        "properties.databaseName",
        "2022-08-15",
        null,
      ],
      [
        "properties.privileges",
        "2022-08-15",
        null,
      ],
      [
        "properties.privileges[].resource",
        "2022-08-15",
        null,
      ],
      [
        "properties.privileges[].resource.db",
        "2022-08-15",
        null,
      ],
      [
        "properties.privileges[].resource.collection",
        "2022-08-15",
        null,
      ],
      [
        "properties.privileges[].actions",
        "2022-08-15",
        null,
      ],
      [
        "properties.roles",
        "2022-08-15",
        null,
      ],
      [
        "properties.roles[].db",
        "2022-08-15",
        null,
      ],
      [
        "properties.roles[].role",
        "2022-08-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PrivilegeResourceInput = z.object({
  "db": z.string().describe("The database name the role is applied.").nullish(),
  "collection": z.string().describe("The collection name the role is applied.")
    .nullish(),
});

const PrivilegeInput = z.object({
  "resource": PrivilegeResourceInput.describe(
    "An Azure Cosmos DB Mongo DB Resource.",
  ).nullish(),
  "actions": z.array(z.string()).describe(
    "An array of actions that are allowed.",
  ).nullish(),
});

const RoleInput = z.object({
  "db": z.string().describe("The database name the role is applied.").nullish(),
  "role": z.string().describe("The role name.").nullish(),
});

const MongoRoleDefinitionResourceInput = z.object({
  "roleName": z.string().describe(
    "A user-friendly name for the Role Definition. Must be unique for the database account.",
  ).nullish(),
  "type": z.enum(["BuiltInRole", "CustomRole"]).describe(
    "Indicates whether the Role Definition was built-in or user created.",
  ).nullish(),
  "databaseName": z.string().describe(
    "The database name for which access is being granted for this Role Definition.",
  ).nullish(),
  "privileges": z.array(PrivilegeInput).describe(
    "A set of privileges contained by the Role Definition. This will allow application of this Role Definition on the entire database account or any underlying Database / Collection. Scopes higher than Database are not enforceable as privilege.",
  ).nullish(),
  "roles": z.array(RoleInput).describe(
    "The set of roles inherited by this Role Definition.",
  ).nullish(),
});

const PrivilegeResourceCreate: z.ZodType = z.object({
  "db": z.string().nullish(),
  "collection": z.string().nullish(),
});

const PrivilegeCreate: z.ZodType = z.object({
  "resource": PrivilegeResourceCreate.nullish(),
  "actions": z.array(z.string()).nullish(),
});

const RoleCreate: z.ZodType = z.object({
  "db": z.string().nullish(),
  "role": z.string().nullish(),
});

const MongoRoleDefinitionResourceCreate: z.ZodType = z.object({
  "roleName": z.string().nullish(),
  "type": z.string().nullish(),
  "databaseName": z.string().nullish(),
  "privileges": z.array(PrivilegeCreate).nullish(),
  "roles": z.array(RoleCreate).nullish(),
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

const PrivilegeResource = z.looseObject({
  "db": z.string().describe("The database name the role is applied.").nullish(),
  "collection": z.string().describe("The collection name the role is applied.")
    .nullish(),
});

const Privilege = z.looseObject({
  "resource": PrivilegeResource.describe(
    "An Azure Cosmos DB Mongo DB Resource.",
  ).nullish(),
  "actions": z.array(z.string()).describe(
    "An array of actions that are allowed.",
  ).nullish(),
});

const Role = z.looseObject({
  "db": z.string().describe("The database name the role is applied.").nullish(),
  "role": z.string().describe("The role name.").nullish(),
});

const MongoRoleDefinitionResource = z.looseObject({
  "roleName": z.string().describe(
    "A user-friendly name for the Role Definition. Must be unique for the database account.",
  ).nullish(),
  "type": z.string().describe(
    "Indicates whether the Role Definition was built-in or user created.",
  ).nullish(),
  "databaseName": z.string().describe(
    "The database name for which access is being granted for this Role Definition.",
  ).nullish(),
  "privileges": z.array(Privilege).describe(
    "A set of privileges contained by the Role Definition. This will allow application of this Role Definition on the entire database account or any underlying Database / Collection. Scopes higher than Database are not enforceable as privilege.",
  ).nullish(),
  "roles": z.array(Role).describe(
    "The set of roles inherited by this Role Definition.",
  ).nullish(),
});

const MongoRoleDefinitionGetResults = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The ID for the Role Definition {dbName.roleName}.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MongoRoleDefinitionResource.describe(
    "Properties related to the Mongo Role Definition.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MongoRoleDefinitionResourceCreate.nullish(),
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the database-account-mongodb-role-definition (path parameter mongoRoleDefinitionId).",
  ).optional(),
  "properties": MongoRoleDefinitionResourceInput.describe(
    "Properties to create and update an Azure Cosmos DB Mongo Role Definition.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DocumentDB/databaseAccounts/mongodbRoleDefinitions. Registered at `@swamp/azure/documentdb/database-account-mongodb-role-definition`. */
export const model = {
  type: "@swamp/azure/documentdb/database-account-mongodb-role-definition",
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
        "Microsoft.DocumentDB/databaseAccounts/mongodbRoleDefinitions as last read from Azure",
      schema: MongoRoleDefinitionGetResults,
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
        "A database-account-mongodb-role-definition found by list, named from its ARM ID",
      schema: MongoRoleDefinitionGetResults,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the database-account-mongodb-role-definition, or converge it to the definition (PUT is idempotent).",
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
        "Retrieves the properties of an existing Azure Cosmos DB Mongo Role Definition with the given Id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the database-account-mongodb-role-definition is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an existing Azure Cosmos DB Mongo Role Definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List database-account-mongodb-role-definition resources; each is stored as an item named from its ARM ID. Operations: listMongoRoleDefinitions.",
      arguments: z.object({
        listOperation: z.enum(["listMongoRoleDefinitions"]).default(
          "listMongoRoleDefinitions",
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
  },
};
