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

// Auto-generated extension model for @swamp/azure/synapse/workspace-kusto-pool-database
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Synapse/workspaces/kustoPools/databases.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/databases/{databaseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/databases/{databaseName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/databases/{databaseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/databases/{databaseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "list:listByKustoPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/databases",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/databases/{databaseName}/checkNameAvailability",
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
      "2021-06-01-preview",
    ],
  },
  "kustoPoolDatabasePrincipalAssignmentsCheckNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/databases/{databaseName}/checkPrincipalAssignmentNameAvailability",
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
      "2021-06-01-preview",
    ],
  },
  "dataConnectionValidation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/databases/{databaseName}/dataConnectionValidation",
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
      "2021-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Synapse",
    "resourceType": "workspaces/kustoPools/databases",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/databases/{databaseName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "kustoPoolName": "kustoPoolName",
      "databaseName": "name",
    },
    "knownApiVersions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ReadWriteDatabasePropertiesCreate: z.ZodType = z.object({
  "softDeletePeriod": z.string().nullish(),
  "hotCachePeriod": z.string().nullish(),
});

const ReadOnlyFollowingDatabasePropertiesCreate: z.ZodType = z.object({
  "hotCachePeriod": z.string().nullish(),
});

const ReadWriteDatabasePropertiesUpdate: z.ZodType = z.object({
  "softDeletePeriod": z.string().nullish(),
  "hotCachePeriod": z.string().nullish(),
});

const ReadOnlyFollowingDatabasePropertiesUpdate: z.ZodType = z.object({
  "hotCachePeriod": z.string().nullish(),
});

const DataConnectionInput = z.looseObject({
  "location": z.string().describe("Resource location.").nullish(),
  "kind": z.string().describe(
    "Kind of the endpoint for the data connection Known values: EventHub, EventGrid, IotHub.",
  ),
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
  "location": z.string().describe("Resource location.").nullish(),
  "kind": z.string().describe("Kind of the database").nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.union([
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("ReadWrite"),
    "properties": ReadWriteDatabasePropertiesCreate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("ReadOnlyFollowing"),
    "properties": ReadOnlyFollowingDatabasePropertiesCreate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.string().nullish(),
  }),
]);

const UpdateBodySchema: z.ZodType = z.union([
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("ReadWrite"),
    "properties": ReadWriteDatabasePropertiesUpdate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("ReadOnlyFollowing"),
    "properties": ReadOnlyFollowingDatabasePropertiesUpdate.nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "kustoPoolName": z.string().describe("Path parameter kustoPoolName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-kusto-pool-database (path parameter databaseName).",
  ).optional(),
  "location": z.string().describe("Resource location.").nullish(),
  "kind": z.string().describe(
    "Kind of the database Known values: ReadWrite, ReadOnlyFollowing.",
  ).nullish(),
  "properties": z.object({
    "softDeletePeriod": z.string().describe(
      "The time the data should be kept before it stops being accessible to queries in TimeSpan.",
    ).nullish(),
    "hotCachePeriod": z.string().describe(
      "The time the data should be kept in cache for fast queries in TimeSpan.",
    ).nullish(),
  }).describe("The database properties.").nullish(),
});

/** Swamp extension model for Microsoft.Synapse/workspaces/kustoPools/databases. Registered at `@swamp/azure/synapse/workspace-kusto-pool-database`. */
export const model = {
  type: "@swamp/azure/synapse/workspace-kusto-pool-database",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, workspaceName, kustoPoolName, name, location, kind, properties",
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
        "Microsoft.Synapse/workspaces/kustoPools/databases as last read from Azure",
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
      description:
        "A workspace-kusto-pool-database found by list, named from its ARM ID",
      schema: Database,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-kusto-pool-database, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns a database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-kusto-pool-database is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a database.",
      arguments: z.object({}),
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
        "List workspace-kusto-pool-database resources; each is stored as an item named from its ARM ID. Operations: listByKustoPool.",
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
    "checkNameAvailability": {
      description:
        "Checks that the data connection name is valid and is not already in use.",
      arguments: z.object({
        "nameArg": z.string().describe("Data Connection name.").nullish(),
        "type": z.enum([
          "Microsoft.Synapse/workspaces/kustoPools/databases/dataConnections",
        ]).describe(
          "The type of resource, Microsoft.Synapse/workspaces/kustoPools/databases/dataConnections.",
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
    "kustoPoolDatabasePrincipalAssignmentsCheckNameAvailability": {
      description:
        "Checks that the database principal assignment is valid and is not already in use.",
      arguments: z.object({
        "nameArg": z.string().describe("Principal Assignment resource name.")
          .nullish(),
        "type": z.enum([
          "Microsoft.Synapse/workspaces/kustoPools/databases/principalAssignments",
        ]).describe(
          "The type of resource, Microsoft.Synapse/workspaces/kustoPools/databases/principalAssignments.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["kustoPoolDatabasePrincipalAssignmentsCheckNameAvailability"],
          "kustoPoolDatabasePrincipalAssignmentsCheckNameAvailability",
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
  },
};
