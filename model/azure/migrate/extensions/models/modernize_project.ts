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

// Auto-generated extension model for @swamp/azure/migrate/modernize-project
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/modernizeProjects.
 *
 * Gets the details of the modernize project.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects",
    "lro": false,
    "query": [
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Migrate/modernizeProjects",
    "lro": false,
    "query": [
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
    ],
  },
  "modernizeProjectStatisticsGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}/statistics",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
    ],
  },
  "migrateAgentList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}/migrateAgents",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "modernizeProjects",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "modernizeProjectName": "name",
    },
    "knownApiVersions": [
      "2022-05-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const MigrationConfigurationInput = z.object({
  "storageAccountResourceId": z.string().describe(
    "Gets or sets the storage account resource Id.",
  ).nullish(),
  "keyVaultResourceId": z.string().describe(
    "Gets or sets the key vault resource Id.",
  ).nullish(),
  "migrationSolutionResourceId": z.string().describe(
    "Gets or sets the migration solution resource Id.",
  ).nullish(),
});

const ModernizeProjectModelPropertiesInput = z.object({
  "migrationConfiguration": MigrationConfigurationInput.describe(
    "MigrationConfiguration properties.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const ResourceIdentityInput = z.object({
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "type": z.string().describe(
    "Known values: None, SystemAssigned, UserAssigned.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).nullish(),
});

const MigrationConfigurationCreate: z.ZodType = z.object({
  "storageAccountResourceId": z.string().nullish(),
  "keyVaultResourceId": z.string().nullish(),
  "migrationSolutionResourceId": z.string().nullish(),
});

const ModernizeProjectModelPropertiesCreate: z.ZodType = z.object({
  "migrationConfiguration": MigrationConfigurationCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const ResourceIdentityCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const ResourceIdentityUpdate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
});

const MigrationConfiguration = z.looseObject({
  "storageAccountResourceId": z.string().describe(
    "Gets or sets the storage account resource Id.",
  ).nullish(),
  "keyVaultResourceId": z.string().describe(
    "Gets or sets the key vault resource Id.",
  ).nullish(),
  "migrationSolutionResourceId": z.string().describe(
    "Gets or sets the migration solution resource Id.",
  ).nullish(),
});

const ModernizeProjectModelProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Gets or sets the provisioning state of the ModernizeProject.",
  ).nullish(),
  "serviceResourceId": z.string().describe(
    "Gets or sets the service resource Id.",
  ).nullish(),
  "serviceEndpoint": z.string().describe("Gets or sets the service endpoint.")
    .nullish(),
  "migrationConfiguration": MigrationConfiguration.describe(
    "MigrationConfiguration properties.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const ResourceIdentity = z.looseObject({
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).nullish(),
});

const ModernizeProjectModel = z.looseObject({
  "location": z.string().describe(
    "Gets or sets the location of the modernizeProject.",
  ).nullish(),
  "properties": ModernizeProjectModelProperties.describe(
    "ModernizeProject properties.",
  ).nullish(),
  "identity": ResourceIdentity.nullish(),
  "id": z.string().describe("Gets or sets the Id of the resource.").nullish(),
  "name": z.string().describe("Gets or sets the name of the resource.")
    .nullish(),
  "type": z.string().describe("Gets or sets the type of the resource.")
    .nullish(),
  "systemData": z.looseObject({
    "createdBy": z.string().describe(
      "Gets or sets identity that created the resource.",
    ).nullish(),
    "createdByType": z.string().describe(
      "Gets or sets the type of identity that created the resource: user, application,\r\nmanagedIdentity.",
    ).nullish(),
    "createdAt": z.string().describe(
      "Gets or sets the timestamp of resource creation (UTC).",
    ).nullish(),
    "lastModifiedBy": z.string().describe(
      "Gets or sets the identity that last modified the resource.",
    ).nullish(),
    "lastModifiedByType": z.string().describe(
      "Gets or sets the type of identity that last modified the resource: user, application,\r\nmanagedIdentity.",
    ).nullish(),
    "lastModifiedAt": z.string().describe(
      "Gets or sets the timestamp of resource last modification (UTC).",
    ).nullish(),
  }).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the resource tags.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "properties": ModernizeProjectModelPropertiesCreate.nullish(),
  "identity": ResourceIdentityCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ResourceIdentityUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the modernize-project (path parameter modernizeProjectName).",
  ).optional(),
  "location": z.string().describe(
    "Gets or sets the location of the modernizeProject.",
  ).nullish(),
  "properties": ModernizeProjectModelPropertiesInput.describe(
    "ModernizeProject properties.",
  ).nullish(),
  "identity": ResourceIdentityInput.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the resource tags.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/modernizeProjects. Registered at `@swamp/azure/migrate/modernize-project`. */
export const model = {
  type: "@swamp/azure/migrate/modernize-project",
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
      description: "Methods added: migrateAgentList",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Microsoft.Migrate/modernizeProjects as last read from Azure",
      schema: ModernizeProjectModel,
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
      description: "A modernize-project found by list, named from its ARM ID",
      schema: ModernizeProjectModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the modernize-project, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the details of the modernize project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the modernize-project is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Performs update on the modernizeProject.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Removes the modernizeProject.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List modernize-project resources; each is stored as an item named from its ARM ID. Operations: list, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["list", "listBySubscription"]).default("list")
          .describe("Which list operation to call"),
        "continuationToken": z.string().describe(
          "Continuation token from the previous call.",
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
    "modernizeProjectStatisticsGet": {
      description: "Gets the statistics for the modernizeProject.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["modernizeProjectStatisticsGet"],
          "modernizeProjectStatisticsGet",
          args,
          false,
        ),
    },
    "migrateAgentList": {
      description:
        "Gets the list of modernizeProject agents in the given modernizeProject.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["migrateAgentList"],
          "migrateAgentList",
          args,
          false,
        ),
    },
  },
};
