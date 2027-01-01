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

// Auto-generated extension model for @swamp/azure/kusto/cluster-database-script
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Kusto/clusters/databases/scripts.
 *
 * Class representing a database script.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/scripts/{scriptName}",
    "lro": true,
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/scripts/{scriptName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/scripts/{scriptName}",
    "lro": true,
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/scripts/{scriptName}",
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
    ],
  },
  "list:listByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/scripts",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Kusto",
    "resourceType": "clusters/databases/scripts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/scripts/{scriptName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "databaseName": "databaseName",
      "scriptName": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-02-14",
        null,
      ],
      [
        "properties.scriptContent",
        "2022-02-01",
        null,
      ],
      [
        "properties.scriptLevel",
        "2024-04-13",
        null,
      ],
      [
        "properties.principalPermissionsAction",
        "2024-04-13",
        null,
      ],
      [
        "properties.managedIdentityResourceId",
        "2025-02-14",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ScriptPropertiesInput = z.object({
  "scriptUrl": z.string().describe(
    "The url to the KQL script blob file. Must not be used together with scriptContent property",
  ).nullish(),
  "scriptUrlSasToken": z.string().meta({ sensitive: true }).describe(
    "The SaS token that provide read access to the file which contain the script. Must be provided when using scriptUrl property. Set at create; cannot change.",
  ).nullish(),
  "scriptContent": z.string().meta({ sensitive: true }).describe(
    "The script content. This property should be used when the script is provide inline and not through file in a SA. Must not be used together with scriptUrl and scriptUrlSasToken properties. Set at create; cannot change.",
  ).nullish(),
  "forceUpdateTag": z.string().describe(
    "A unique string. If changed the script will be applied again.",
  ).nullish(),
  "continueOnErrors": z.boolean().describe(
    "Flag that indicates whether to continue if one of the command fails.",
  ).nullish(),
  "scriptLevel": z.string().describe(
    "Differentiates between the type of script commands included - Database or Cluster. The default is Database. Known values: Database, Cluster.",
  ).nullish(),
  "principalPermissionsAction": z.string().describe(
    "Indicates if the permissions for the script caller are kept following completion of the script. Known values: RetainPermissionOnScriptCompletion, RemovePermissionOnScriptCompletion.",
  ).nullish(),
  "managedIdentityResourceId": z.string().describe(
    "The resource identifier of the managed identity to be used. When provided, the managed identity will be used to read the script content from the scriptUrl.",
  ).nullish(),
});

const ScriptPropertiesCreate: z.ZodType = z.object({
  "scriptUrl": z.string().nullish(),
  "scriptUrlSasToken": z.string().nullish(),
  "scriptContent": z.string().nullish(),
  "forceUpdateTag": z.string().nullish(),
  "continueOnErrors": z.boolean().nullish(),
  "scriptLevel": z.string().nullish(),
  "principalPermissionsAction": z.string().nullish(),
  "managedIdentityResourceId": z.string().nullish(),
});

const ScriptPropertiesUpdate: z.ZodType = z.object({
  "scriptUrl": z.string().nullish(),
  "forceUpdateTag": z.string().nullish(),
  "continueOnErrors": z.boolean().nullish(),
  "scriptLevel": z.string().nullish(),
  "principalPermissionsAction": z.string().nullish(),
  "managedIdentityResourceId": z.string().nullish(),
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

const ScriptProperties = z.looseObject({
  "scriptUrl": z.string().describe(
    "The url to the KQL script blob file. Must not be used together with scriptContent property",
  ).nullish(),
  "scriptUrlSasToken": z.string().meta({ sensitive: true }).describe(
    "The SaS token that provide read access to the file which contain the script. Must be provided when using scriptUrl property.",
  ).nullish(),
  "scriptContent": z.string().meta({ sensitive: true }).describe(
    "The script content. This property should be used when the script is provide inline and not through file in a SA. Must not be used together with scriptUrl and scriptUrlSasToken properties.",
  ).nullish(),
  "forceUpdateTag": z.string().describe(
    "A unique string. If changed the script will be applied again.",
  ).nullish(),
  "continueOnErrors": z.boolean().describe(
    "Flag that indicates whether to continue if one of the command fails.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioned state of the resource.",
  ).nullish(),
  "scriptLevel": z.string().describe(
    "Differentiates between the type of script commands included - Database or Cluster. The default is Database.",
  ).nullish(),
  "principalPermissionsAction": z.string().describe(
    "Indicates if the permissions for the script caller are kept following completion of the script.",
  ).nullish(),
  "managedIdentityResourceId": z.string().describe(
    "The resource identifier of the managed identity to be used. When provided, the managed identity will be used to read the script content from the scriptUrl.",
  ).nullish(),
});

const Script = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Kusto database script.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ScriptProperties.describe("The database script.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ScriptPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ScriptPropertiesUpdate.nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "databaseName": z.string().describe("Path parameter databaseName.")
    .optional(),
  "name": z.string().describe(
    "Name of the cluster-database-script (path parameter scriptName).",
  ).optional(),
  "properties": ScriptPropertiesInput.describe("The database script.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Kusto/clusters/databases/scripts. Registered at `@swamp/azure/kusto/cluster-database-script`. */
export const model = {
  type: "@swamp/azure/kusto/cluster-database-script",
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
        "Microsoft.Kusto/clusters/databases/scripts as last read from Azure",
      schema: Script,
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
        "A cluster-database-script found by list, named from its ARM ID",
      schema: Script,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-database-script, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a Kusto cluster database script.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-database-script is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a database script.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Kusto database script.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-database-script resources; each is stored as an item named from its ARM ID. Operations: listByDatabase.",
      arguments: z.object({
        listOperation: z.enum(["listByDatabase"]).default("listByDatabase")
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
