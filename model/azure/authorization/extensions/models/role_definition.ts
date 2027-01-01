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

// Auto-generated extension model for @swamp/azure/authorization/role-definition
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/roleDefinitions.
 *
 * Role definition.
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
      "/{scope}/providers/Microsoft.Authorization/roleDefinitions/{roleDefinitionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
      "2022-04-01",
      "2018-01-01-preview",
      "2015-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleDefinitions/{roleDefinitionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
      "2022-04-01",
      "2018-01-01-preview",
      "2015-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleDefinitions/{roleDefinitionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
      "2022-04-01",
      "2018-01-01-preview",
      "2015-07-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Authorization/roleDefinitions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
      "2022-04-01",
      "2018-01-01-preview",
      "2015-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Authorization",
    "resourceType": "roleDefinitions",
    "instancePath":
      "/{scope}/providers/Microsoft.Authorization/roleDefinitions/{roleDefinitionId}",
    "pathParams": {
      "scope": "scope",
      "roleDefinitionId": "name",
    },
    "knownApiVersions": [
      "2022-05-01-preview",
      "2022-04-01",
      "2018-01-01-preview",
      "2015-07-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2021-12-01-preview",
        null,
      ],
      [
        "properties.permissions[].dataActions",
        "2022-04-01",
        null,
      ],
      [
        "properties.permissions[].notDataActions",
        "2022-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PermissionInput = z.object({
  "actions": z.array(z.string()).describe("Allowed actions.").nullish(),
  "notActions": z.array(z.string()).describe("Denied actions.").nullish(),
  "dataActions": z.array(z.string()).describe("Allowed Data actions.")
    .nullish(),
  "notDataActions": z.array(z.string()).describe("Denied Data actions.")
    .nullish(),
});

const RoleDefinitionPropertiesInput = z.object({
  "roleName": z.string().describe("The role name.").nullish(),
  "description": z.string().describe("The role definition description.")
    .nullish(),
  "type": z.string().describe("The role type.").nullish(),
  "permissions": z.array(PermissionInput).describe(
    "Role definition permissions.",
  ).nullish(),
  "assignableScopes": z.array(z.string()).describe(
    "Role definition assignable scopes.",
  ).nullish(),
});

const PermissionCreate: z.ZodType = z.object({
  "actions": z.array(z.string()).nullish(),
  "notActions": z.array(z.string()).nullish(),
  "dataActions": z.array(z.string()).nullish(),
  "notDataActions": z.array(z.string()).nullish(),
});

const RoleDefinitionPropertiesCreate: z.ZodType = z.object({
  "roleName": z.string().nullish(),
  "description": z.string().nullish(),
  "type": z.string().nullish(),
  "permissions": z.array(PermissionCreate).nullish(),
  "assignableScopes": z.array(z.string()).nullish(),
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

const Permission = z.looseObject({
  "actions": z.array(z.string()).describe("Allowed actions.").nullish(),
  "notActions": z.array(z.string()).describe("Denied actions.").nullish(),
  "dataActions": z.array(z.string()).describe("Allowed Data actions.")
    .nullish(),
  "notDataActions": z.array(z.string()).describe("Denied Data actions.")
    .nullish(),
  "condition": z.string().describe(
    "The conditions on the role definition. This limits the resources it can be assigned to. e.g.: @Resource[Microsoft.Storage/storageAccounts/blobServices/containers:ContainerName] StringEqualsIgnoreCase 'foo_storage_container'",
  ).nullish(),
  "conditionVersion": z.string().describe(
    "Version of the condition. Currently the only accepted value is '2.0'",
  ).nullish(),
});

const RoleDefinitionProperties = z.looseObject({
  "roleName": z.string().describe("The role name.").nullish(),
  "description": z.string().describe("The role definition description.")
    .nullish(),
  "type": z.string().describe("The role type.").nullish(),
  "permissions": z.array(Permission).describe("Role definition permissions.")
    .nullish(),
  "assignableScopes": z.array(z.string()).describe(
    "Role definition assignable scopes.",
  ).nullish(),
  "createdOn": z.string().describe("Time it was created").nullish(),
  "updatedOn": z.string().describe("Time it was updated").nullish(),
  "createdBy": z.string().describe("Id of the user who created the assignment")
    .nullish(),
  "updatedBy": z.string().describe("Id of the user who updated the assignment")
    .nullish(),
});

const RoleDefinition = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The ID of the role definition.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RoleDefinitionProperties.describe("Role definition properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RoleDefinitionPropertiesCreate.nullish(),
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
  "scope": z.string().describe(
    "Resource ID this role-definition applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the role-definition (path parameter roleDefinitionId).",
  ).optional(),
  "properties": RoleDefinitionPropertiesInput.describe(
    "Role definition properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Authorization/roleDefinitions. Registered at `@swamp/azure/authorization/role-definition`. */
export const model = {
  type: "@swamp/azure/authorization/role-definition",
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
        "Microsoft.Authorization/roleDefinitions as last read from Azure",
      schema: RoleDefinition,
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
      description: "A role-definition found by list, named from its ARM ID",
      schema: RoleDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the role-definition, or converge it to the definition (PUT is idempotent).",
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
      description: "Get role definition by ID (GUID).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the role-definition is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a role definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List role-definition resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Use atScopeAndBelow filter to search below the given scope as well.",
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
