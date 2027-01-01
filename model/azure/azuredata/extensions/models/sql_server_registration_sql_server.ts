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

// Auto-generated extension model for @swamp/azure/azuredata/sql-server-registration-sql-server
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureData/sqlServerRegistrations/sqlServers.
 *
 * Gets a SQL Server.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureData/sqlServerRegistrations/{sqlServerRegistrationName}/sqlServers/{sqlServerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-07-24-preview",
      "2017-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureData/sqlServerRegistrations/{sqlServerRegistrationName}/sqlServers/{sqlServerName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-07-24-preview",
      "2017-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureData/sqlServerRegistrations/{sqlServerRegistrationName}/sqlServers/{sqlServerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-07-24-preview",
      "2017-03-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureData/sqlServerRegistrations/{sqlServerRegistrationName}/sqlServers",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-07-24-preview",
      "2017-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureData",
    "resourceType": "sqlServerRegistrations/sqlServers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureData/sqlServerRegistrations/{sqlServerRegistrationName}/sqlServers/{sqlServerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "sqlServerRegistrationName": "sqlServerRegistrationName",
      "sqlServerName": "name",
    },
    "knownApiVersions": [
      "2019-07-24-preview",
      "2017-03-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SqlServerPropertiesInput = z.object({
  "cores": z.number().int().describe("Cores of the Sql Server.").nullish(),
  "version": z.string().describe("Version of the Sql Server.").nullish(),
  "edition": z.string().describe("Sql Server Edition.").nullish(),
  "registrationID": z.string().describe(
    "ID for Parent Sql Server Registration.",
  ).nullish(),
  "propertyBag": z.string().describe("Sql Server Json Property Bag.").nullish(),
});

const SqlServerPropertiesCreate: z.ZodType = z.object({
  "cores": z.number().int().nullish(),
  "version": z.string().nullish(),
  "edition": z.string().nullish(),
  "registrationID": z.string().nullish(),
  "propertyBag": z.string().nullish(),
});

const SqlServerProperties = z.looseObject({
  "cores": z.number().int().describe("Cores of the Sql Server.").nullish(),
  "version": z.string().describe("Version of the Sql Server.").nullish(),
  "edition": z.string().describe("Sql Server Edition.").nullish(),
  "registrationID": z.string().describe(
    "ID for Parent Sql Server Registration.",
  ).nullish(),
  "propertyBag": z.string().describe("Sql Server Json Property Bag.").nullish(),
});

const SqlServer = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource Id for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    "The type of the resource. Ex- Microsoft.Compute/virtualMachines or Microsoft.Storage/storageAccounts.",
  ).nullish(),
  "properties": SqlServerProperties.describe("Resource properties.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SqlServerPropertiesCreate.nullish(),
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
  "sqlServerRegistrationName": z.string().describe(
    "Path parameter sqlServerRegistrationName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the sql-server-registration-sql-server (path parameter sqlServerName).",
  ).optional(),
  "properties": SqlServerPropertiesInput.describe("Resource properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.AzureData/sqlServerRegistrations/sqlServers. Registered at `@swamp/azure/azuredata/sql-server-registration-sql-server`. */
export const model = {
  type: "@swamp/azure/azuredata/sql-server-registration-sql-server",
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
        "Microsoft.AzureData/sqlServerRegistrations/sqlServers as last read from Azure",
      schema: SqlServer,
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
        "A sql-server-registration-sql-server found by list, named from its ARM ID",
      schema: SqlServer,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the sql-server-registration-sql-server, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a SQL Server.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The child resources to include in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the sql-server-registration-sql-server is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The child resources to include in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a SQL Server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List sql-server-registration-sql-server resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup"]).default(
          "listByResourceGroup",
        )
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "The child resources to include in the response.",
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
