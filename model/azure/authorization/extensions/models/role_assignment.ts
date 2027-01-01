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

// Auto-generated extension model for @swamp/azure/authorization/role-assignment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/roleAssignments.
 *
 * Role Assignments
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleAssignments/{roleAssignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-04-01",
      "2020-10-01-preview",
      "2020-08-01-preview",
      "2020-04-01-preview",
      "2020-03-01-preview",
      "2018-09-01-preview",
      "2018-01-01-preview",
      "2017-10-01-preview",
      "2015-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleAssignments/{roleAssignmentName}",
    "lro": false,
    "query": [
      {
        "arg": "tenantId",
        "wire": "tenantId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-04-01",
      "2020-10-01-preview",
      "2020-08-01-preview",
      "2020-04-01-preview",
      "2020-03-01-preview",
      "2018-09-01-preview",
      "2018-01-01-preview",
      "2017-10-01-preview",
      "2015-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleAssignments/{roleAssignmentName}",
    "lro": false,
    "query": [
      {
        "arg": "tenantId",
        "wire": "tenantId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-04-01",
      "2020-10-01-preview",
      "2020-08-01-preview",
      "2020-04-01-preview",
      "2020-03-01-preview",
      "2018-09-01-preview",
      "2018-01-01-preview",
      "2017-10-01-preview",
      "2015-07-01",
    ],
  },
  "list:listForScope": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Authorization/roleAssignments",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "tenantId",
        "wire": "tenantId",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-04-01",
      "2020-10-01-preview",
      "2020-08-01-preview",
      "2020-04-01-preview",
      "2020-03-01-preview",
      "2018-09-01-preview",
      "2018-01-01-preview",
      "2017-10-01-preview",
      "2015-07-01",
    ],
  },
  "validate": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleAssignments/{roleAssignmentName}/validate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-10-01-preview",
      "2020-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Authorization",
    "resourceType": "roleAssignments",
    "instancePath":
      "/{scope}/providers/Microsoft.Authorization/roleAssignments/{roleAssignmentName}",
    "pathParams": {
      "scope": "scope",
      "roleAssignmentName": "name",
    },
    "knownApiVersions": [
      "2022-04-01",
      "2020-10-01-preview",
      "2020-08-01-preview",
      "2020-04-01-preview",
      "2020-03-01-preview",
      "2018-09-01-preview",
      "2018-01-01-preview",
      "2017-10-01-preview",
      "2015-07-01",
    ],
    "fieldVersions": [
      [
        "properties.principalType",
        "2022-04-01",
        null,
      ],
      [
        "properties.description",
        "2022-04-01",
        null,
      ],
      [
        "properties.condition",
        "2022-04-01",
        null,
      ],
      [
        "properties.conditionVersion",
        "2022-04-01",
        null,
      ],
      [
        "properties.delegatedManagedIdentityResourceId",
        "2022-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RoleAssignmentPropertiesInput = z.object({
  "roleDefinitionId": z.string().describe("The role definition ID."),
  "principalId": z.string().describe("The principal ID."),
  "principalType": z.string().describe(
    "The principal type of the assigned principal ID. Known values: User, Group, ServicePrincipal, ForeignGroup, Device, AgentUser, AgentServicePrincipal.",
  ).nullish(),
  "description": z.string().describe("Description of role assignment")
    .nullish(),
  "condition": z.string().describe(
    "The conditions on the role assignment. This limits the resources it can be assigned to. e.g.: @Resource[Microsoft.Storage/storageAccounts/blobServices/containers:ContainerName] StringEqualsIgnoreCase 'foo_storage_container'",
  ).nullish(),
  "conditionVersion": z.string().describe(
    "Version of the condition. Currently the only accepted value is '2.0'",
  ).nullish(),
  "delegatedManagedIdentityResourceId": z.string().describe(
    "Id of the delegated managed identity resource",
  ).nullish(),
});

const RoleAssignmentPropertiesCreate: z.ZodType = z.object({
  "roleDefinitionId": z.string().nullish(),
  "principalId": z.string().nullish(),
  "principalType": z.string().nullish(),
  "description": z.string().nullish(),
  "condition": z.string().nullish(),
  "conditionVersion": z.string().nullish(),
  "delegatedManagedIdentityResourceId": z.string().nullish(),
});

const RoleAssignmentPropertiesInput2 = z.object({
  "roleDefinitionId": z.string().describe("The role definition ID."),
  "principalId": z.string().describe("The principal ID."),
  "principalType": z.string().describe(
    "The principal type of the assigned principal ID. Known values: User, Group, ServicePrincipal, ForeignGroup, Device.",
  ).nullish(),
  "description": z.string().describe("Description of role assignment")
    .nullish(),
  "condition": z.string().describe(
    "The conditions on the role assignment. This limits the resources it can be assigned to. e.g.: @Resource[Microsoft.Storage/storageAccounts/blobServices/containers:ContainerName] StringEqualsIgnoreCase 'foo_storage_container'",
  ).nullish(),
  "conditionVersion": z.string().describe(
    "Version of the condition. Currently accepted value is '2.0'",
  ).nullish(),
  "delegatedManagedIdentityResourceId": z.string().describe(
    "Id of the delegated managed identity resource",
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

const RoleAssignmentProperties = z.looseObject({
  "scope": z.string().describe("The role assignment scope.").nullish(),
  "roleDefinitionId": z.string().describe("The role definition ID.").nullish(),
  "principalId": z.string().describe("The principal ID.").nullish(),
  "principalType": z.string().describe(
    "The principal type of the assigned principal ID.",
  ).nullish(),
  "description": z.string().describe("Description of role assignment")
    .nullish(),
  "condition": z.string().describe(
    "The conditions on the role assignment. This limits the resources it can be assigned to. e.g.: @Resource[Microsoft.Storage/storageAccounts/blobServices/containers:ContainerName] StringEqualsIgnoreCase 'foo_storage_container'",
  ).nullish(),
  "conditionVersion": z.string().describe(
    "Version of the condition. Currently the only accepted value is '2.0'",
  ).nullish(),
  "createdOn": z.string().describe("Time it was created").nullish(),
  "updatedOn": z.string().describe("Time it was updated").nullish(),
  "createdBy": z.string().describe("Id of the user who created the assignment")
    .nullish(),
  "updatedBy": z.string().describe("Id of the user who updated the assignment")
    .nullish(),
  "delegatedManagedIdentityResourceId": z.string().describe(
    "Id of the delegated managed identity resource",
  ).nullish(),
});

const RoleAssignment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the RoleAssignment").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RoleAssignmentProperties.describe("Role assignment properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RoleAssignmentPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
    "Resource ID this role-assignment applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the role-assignment (path parameter roleAssignmentName).",
  ).optional(),
  "properties": RoleAssignmentPropertiesInput.describe(
    "Role assignment properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Authorization/roleAssignments. Registered at `@swamp/azure/authorization/role-assignment`. */
export const model = {
  type: "@swamp/azure/authorization/role-assignment",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: validate",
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
        "Microsoft.Authorization/roleAssignments as last read from Azure",
      schema: RoleAssignment,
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
      description: "A role-assignment found by list, named from its ARM ID",
      schema: RoleAssignment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the role-assignment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a role assignment by scope and name.",
      arguments: z.object({
        "tenantId": z.string().describe("Tenant ID for cross-tenant request")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the role-assignment is gone.",
      arguments: z.object({
        "tenantId": z.string().describe("Tenant ID for cross-tenant request")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a role assignment by scope and name.",
      arguments: z.object({
        "tenantId": z.string().describe("Tenant ID for cross-tenant request")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List role-assignment resources; each is stored as an item named from its ARM ID. Operations: listForScope.",
      arguments: z.object({
        listOperation: z.enum(["listForScope"]).default("listForScope")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Use $filter=atScope() to return all role assignments at or above the scope. Use $filter=principalId eq {id} to return all role assignments at, above or below the scope for the specified principal.",
        ).optional(),
        "tenantId": z.string().describe("Tenant ID for cross-tenant request")
          .optional(),
        "$skipToken": z.string().describe(
          "The skipToken to apply on the operation. Use $skipToken={skiptoken} to return paged role assignments following the skipToken passed. Only supported on provider level calls.",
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
    "validate": {
      description:
        "Validate a role assignment create or update operation by scope and name.",
      arguments: z.object({
        "propertiesArg": RoleAssignmentPropertiesInput2.describe(
          "Role assignment properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["validate"], "validate", args, true),
    },
  },
};
