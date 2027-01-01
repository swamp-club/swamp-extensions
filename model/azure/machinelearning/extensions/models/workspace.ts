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

// Auto-generated extension model for @swamp/azure/machinelearning/workspace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearning/workspaces.
 *
 * Gets the properties of the specified machine learning workspace.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/workspaces/{workspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01",
      "2016-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/workspaces/{workspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01",
      "2016-04-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/workspaces/{workspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01",
      "2016-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/workspaces/{workspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-10-01",
      "2016-04-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/workspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01",
      "2016-04-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.MachineLearning/workspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01",
      "2016-04-01",
    ],
  },
  "listWorkspaceKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/workspaces/{workspaceName}/listWorkspaceKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01",
      "2016-04-01",
    ],
  },
  "resyncStorageKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/workspaces/{workspaceName}/resyncStorageKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-10-01",
      "2016-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearning",
    "resourceType": "workspaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/workspaces/{workspaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "name",
    },
    "knownApiVersions": [
      "2019-10-01",
      "2016-04-01",
    ],
    "fieldVersions": [
      [
        "sku",
        "2019-10-01",
        null,
      ],
      [
        "sku.name",
        "2019-10-01",
        null,
      ],
      [
        "sku.tier",
        "2019-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SkuInput = z.object({
  "name": z.string().describe("Name of the sku").nullish(),
  "tier": z.string().describe("Tier of the sku like Basic or Enterprise")
    .nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const WorkspacePropertiesCreate: z.ZodType = z.object({
  "userStorageAccountId": z.string().nullish(),
  "ownerEmail": z.string().nullish(),
  "keyVaultIdentifierId": z.string().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const WorkspacePropertiesUpdateParametersUpdate: z.ZodType = z.object({
  "workspaceState": z.string().nullish(),
  "keyVaultIdentifierId": z.string().nullish(),
  "sku": SkuUpdate.nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("Name of the sku").nullish(),
  "tier": z.string().describe("Tier of the sku like Basic or Enterprise")
    .nullish(),
});

const WorkspaceProperties = z.looseObject({
  "userStorageAccountId": z.string().describe(
    "The fully qualified arm id of the storage account associated with this workspace.",
  ).nullish(),
  "ownerEmail": z.string().describe(
    "The email id of the owner for this workspace.",
  ).nullish(),
  "workspaceType": z.string().describe("The type of this workspace.").nullish(),
  "workspaceState": z.string().describe(
    "The current state of workspace resource.",
  ).nullish(),
  "workspaceId": z.string().describe(
    "The immutable id associated with this workspace.",
  ).nullish(),
  "creationTime": z.string().describe(
    "The creation time for this workspace resource.",
  ).nullish(),
  "studioEndpoint": z.string().describe(
    "The regional endpoint for the machine learning studio service which hosts this workspace.",
  ).nullish(),
  "keyVaultIdentifierId": z.string().describe(
    "The key vault identifier used for encrypted workspaces.",
  ).nullish(),
});

const Workspace = z.looseObject({
  "id": z.string().describe("The resource ID.").nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "location": z.string().describe(
    "The location of the resource. This cannot be changed after the resource is created.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
  "sku": Sku.describe("The sku of the workspace.").nullish(),
  "properties": WorkspaceProperties.describe(
    "The properties of the machine learning workspace.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": SkuCreate.nullish(),
  "properties": WorkspacePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": WorkspacePropertiesUpdateParametersUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "name": z.string().describe(
    "Name of the workspace (path parameter workspaceName).",
  ).optional(),
  "location": z.string().describe(
    "The location of the resource. This cannot be changed after the resource is created.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
  "sku": SkuInput.describe("The sku of the workspace.").nullish(),
  "properties": z.object({
    "userStorageAccountId": z.string().describe(
      "The fully qualified arm id of the storage account associated with this workspace.",
    ).nullish(),
    "ownerEmail": z.string().describe(
      "The email id of the owner for this workspace.",
    ).nullish(),
    "keyVaultIdentifierId": z.string().describe(
      "The key vault identifier used for encrypted workspaces.",
    ).nullish(),
    "workspaceState": z.enum([
      "Deleted",
      "Enabled",
      "Disabled",
      "Migrated",
      "Updated",
      "Registered",
      "Unregistered",
    ]).describe("The current state of workspace resource.").nullish(),
    "sku": SkuInput.describe("The sku of the workspace.").nullish(),
  }).describe("The properties of the machine learning workspace.").nullish(),
});

/** Swamp extension model for Microsoft.MachineLearning/workspaces. Registered at `@swamp/azure/machinelearning/workspace`. */
export const model = {
  type: "@swamp/azure/machinelearning/workspace",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, location, tags, sku, properties",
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
        "Microsoft.MachineLearning/workspaces as last read from Azure",
      schema: Workspace,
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
      description: "A workspace found by list, named from its ARM ID",
      schema: Workspace,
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
    create: {
      description:
        "Create the workspace, or converge it to the definition (PUT is idempotent).",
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
        "Gets the properties of the specified machine learning workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates a machine learning workspace with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a machine learning workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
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
    "listWorkspaceKeys": {
      description:
        "List the authorization keys associated with this workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listWorkspaceKeys"],
          "listWorkspaceKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "resyncStorageKeys": {
      description: "Resync storage keys associated with this workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resyncStorageKeys"],
          "resyncStorageKeys",
          args,
          true,
        ),
    },
  },
};
