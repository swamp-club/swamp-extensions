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

// Auto-generated extension model for @swamp/azure/mysqldiscovery/my-sql-site-server
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MySQLDiscovery/MySQLSites/MySQLServers.
 *
 * Gets the MySQLServers resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MySQLDiscovery/MySQLSites/{siteName}/MySQLServers/{serverName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-30-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MySQLDiscovery/MySQLSites/{siteName}/MySQLServers/{serverName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-30-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MySQLDiscovery/MySQLSites/{siteName}/MySQLServers/{serverName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-30-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MySQLDiscovery/MySQLSites/{siteName}/MySQLServers/{serverName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-09-30-preview",
    ],
  },
  "list:listBySite": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MySQLDiscovery/MySQLSites/{siteName}/MySQLServers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-30-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MySQLDiscovery",
    "resourceType": "MySQLSites/MySQLServers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MySQLDiscovery/MySQLSites/{siteName}/MySQLServers/{serverName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "siteName": "siteName",
      "serverName": "name",
    },
    "knownApiVersions": [
      "2024-09-30-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ErrorSchemaInput = z.object({
  "id": z.string().describe("The error ID.").nullish(),
  "code": z.string().describe("The error code.").nullish(),
  "summaryMessage": z.string().describe("The summarized error message.")
    .nullish(),
  "runAsAccountId": z.string().describe("The account ID used to login.")
    .nullish(),
  "message": z.string().describe("The detailed error message.").nullish(),
  "possibleCause": z.string().describe("The error possible cause.").nullish(),
  "recommendedAction": z.string().describe(
    "Gets description of the checkpoint.",
  ).nullish(),
  "severity": z.string().describe("Gets description of the severity.")
    .nullish(),
  "updatedTimeStamp": z.string().describe(
    "Time when this error was last updated.",
  ).nullish(),
});

const MySQLServerPropertiesInput = z.object({
  "hostName": z.string().describe("The Server IP/host name."),
  "hostIp": z.array(z.string()).describe("The Server IP/host name.").nullish(),
  "machineId": z.string().describe("discovery Machine Id").nullish(),
  "portNumber": z.string().describe("MySQL Server port number"),
  "mysqlVersion": z.string().describe("The mysql server version.").nullish(),
  "numberOfDatabase": z.number().int().describe("The number of database.")
    .nullish(),
  "supportStatus": z.string().describe(
    "mysql version support status. Known values: OutOfSupport, Extended, Mainstream.",
  ).nullish(),
  "edition": z.string().describe(
    "mysql server edition. Known values: Community, Enterprise.",
  ).nullish(),
  "supportEndIn": z.string().describe("Time when mysql version support end.")
    .nullish(),
  "errors": z.array(ErrorSchemaInput).describe("The list of errors.").nullish(),
  "provisioningState": z.string().describe(
    "Gets or sets the provisioning state. Known values: Unknown, Succeeded, Failed, Canceled, Creating, Deleting, Updating.",
  ).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "Resource labels.",
  ).nullish(),
});

const ErrorSchemaCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "code": z.string().nullish(),
  "summaryMessage": z.string().nullish(),
  "runAsAccountId": z.string().nullish(),
  "message": z.string().nullish(),
  "possibleCause": z.string().nullish(),
  "recommendedAction": z.string().nullish(),
  "severity": z.string().nullish(),
  "updatedTimeStamp": z.string().nullish(),
});

const MySQLServerPropertiesCreate: z.ZodType = z.object({
  "hostName": z.string().nullish(),
  "hostIp": z.array(z.string()).nullish(),
  "machineId": z.string().nullish(),
  "portNumber": z.string().nullish(),
  "mysqlVersion": z.string().nullish(),
  "numberOfDatabase": z.number().int().nullish(),
  "supportStatus": z.string().nullish(),
  "edition": z.string().nullish(),
  "supportEndIn": z.string().nullish(),
  "errors": z.array(ErrorSchemaCreate).nullish(),
  "provisioningState": z.string().nullish(),
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
});

const ErrorSchemaUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "code": z.string().nullish(),
  "summaryMessage": z.string().nullish(),
  "runAsAccountId": z.string().nullish(),
  "message": z.string().nullish(),
  "possibleCause": z.string().nullish(),
  "recommendedAction": z.string().nullish(),
  "severity": z.string().nullish(),
  "updatedTimeStamp": z.string().nullish(),
});

const MySQLServerPropertiesUpdate: z.ZodType = z.object({
  "hostName": z.string().nullish(),
  "hostIp": z.array(z.string()).nullish(),
  "machineId": z.string().nullish(),
  "portNumber": z.string().nullish(),
  "mysqlVersion": z.string().nullish(),
  "numberOfDatabase": z.number().int().nullish(),
  "supportStatus": z.string().nullish(),
  "edition": z.string().nullish(),
  "supportEndIn": z.string().nullish(),
  "errors": z.array(ErrorSchemaUpdate).nullish(),
  "provisioningState": z.string().nullish(),
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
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

const ErrorSchema = z.looseObject({
  "id": z.string().describe("The error ID.").nullish(),
  "code": z.string().describe("The error code.").nullish(),
  "summaryMessage": z.string().describe("The summarized error message.")
    .nullish(),
  "runAsAccountId": z.string().describe("The account ID used to login.")
    .nullish(),
  "message": z.string().describe("The detailed error message.").nullish(),
  "possibleCause": z.string().describe("The error possible cause.").nullish(),
  "recommendedAction": z.string().describe(
    "Gets description of the checkpoint.",
  ).nullish(),
  "severity": z.string().describe("Gets description of the severity.")
    .nullish(),
  "updatedTimeStamp": z.string().describe(
    "Time when this error was last updated.",
  ).nullish(),
});

const MySQLServerProperties = z.looseObject({
  "hostName": z.string().describe("The Server IP/host name.").nullish(),
  "hostIp": z.array(z.string()).describe("The Server IP/host name.").nullish(),
  "machineId": z.string().describe("discovery Machine Id").nullish(),
  "portNumber": z.string().describe("MySQL Server port number").nullish(),
  "mysqlVersion": z.string().describe("The mysql server version.").nullish(),
  "numberOfDatabase": z.number().int().describe("The number of database.")
    .nullish(),
  "supportStatus": z.string().describe("mysql version support status.")
    .nullish(),
  "edition": z.string().describe("mysql server edition.").nullish(),
  "supportEndIn": z.string().describe("Time when mysql version support end.")
    .nullish(),
  "errors": z.array(ErrorSchema).describe("The list of errors.").nullish(),
  "provisioningState": z.string().describe(
    "Gets or sets the provisioning state.",
  ).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "Resource labels.",
  ).nullish(),
});

const MySQLServer = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MySQLServerProperties.describe("Resource properties.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MySQLServerPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": MySQLServerPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "siteName": z.string().describe("Path parameter siteName.").optional(),
  "name": z.string().describe(
    "Name of the my-sql-site-server (path parameter serverName).",
  ).optional(),
  "properties": MySQLServerPropertiesInput.describe("Resource properties.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
});

/** Swamp extension model for Microsoft.MySQLDiscovery/MySQLSites/MySQLServers. Registered at `@swamp/azure/mysqldiscovery/my-sql-site-server`. */
export const model = {
  type: "@swamp/azure/mysqldiscovery/my-sql-site-server",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.2",
      description:
        "Added: subscriptionId, resourceGroupName, siteName, name, properties, tags",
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
        "Microsoft.MySQLDiscovery/MySQLSites/MySQLServers as last read from Azure",
      schema: MySQLServer,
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
      description: "A my-sql-site-server found by list, named from its ARM ID",
      schema: MySQLServer,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the my-sql-site-server, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the MySQLServers resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the my-sql-site-server is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch the MySQLServers resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the MySQLServers resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List my-sql-site-server resources; each is stored as an item named from its ARM ID. Operations: listBySite.",
      arguments: z.object({
        listOperation: z.enum(["listBySite"]).default("listBySite")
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
