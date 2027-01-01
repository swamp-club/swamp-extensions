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

// Auto-generated extension model for @swamp/azure/authorization/deny-assignment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/denyAssignments.
 *
 * Deny Assignment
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
      "/{scope}/providers/Microsoft.Authorization/denyAssignments/{denyAssignmentId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/denyAssignments/{denyAssignmentId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01-preview",
      "2022-04-01",
      "2018-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{scope}/providers/Microsoft.Authorization/denyAssignments/{denyAssignmentId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-07-01-preview",
    ],
  },
  "list:listForScope": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Authorization/denyAssignments",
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
      "2024-07-01-preview",
      "2022-04-01",
      "2018-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Authorization",
    "resourceType": "denyAssignments",
    "instancePath":
      "/{scope}/providers/Microsoft.Authorization/denyAssignments/{denyAssignmentId}",
    "pathParams": {
      "scope": "scope",
      "denyAssignmentId": "name",
    },
    "knownApiVersions": [
      "2024-07-01-preview",
      "2022-04-01",
      "2018-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2021-12-01-preview",
        null,
      ],
      [
        "properties",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.denyAssignmentName",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.description",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.permissions",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.permissions[].actions",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.permissions[].notActions",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.permissions[].dataActions",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.permissions[].notDataActions",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.permissions[].condition",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.permissions[].conditionVersion",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.doNotApplyToChildScopes",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.principals",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.principals[].id",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.principals[].type",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.excludePrincipals",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.excludePrincipals[].id",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.excludePrincipals[].type",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.isSystemProtected",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.denyAssignmentEffect",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.condition",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties.conditionVersion",
        "2024-07-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DenyAssignmentPermissionInput = z.object({
  "actions": z.array(z.string()).describe(
    "Actions to which the deny assignment does not grant access.",
  ).nullish(),
  "notActions": z.array(z.string()).describe(
    "Actions to exclude from that the deny assignment does not grant access.",
  ).nullish(),
  "dataActions": z.array(z.string()).describe(
    "Data actions to which the deny assignment does not grant access.",
  ).nullish(),
  "notDataActions": z.array(z.string()).describe(
    "Data actions to exclude from that the deny assignment does not grant access.",
  ).nullish(),
  "condition": z.string().describe(
    "The conditions on the Deny assignment permission. This limits the resources it applies to.",
  ).nullish(),
  "conditionVersion": z.string().describe("Version of the condition.")
    .nullish(),
});

const DenyAssignmentPrincipalInput = z.object({
  "id": z.string().describe("The object ID of the principal.").nullish(),
  "type": z.string().describe(
    "The type of the principal such as user, group, servicePrincipal, etc.",
  ).nullish(),
});

const DenyAssignmentPropertiesInput = z.object({
  "denyAssignmentName": z.string().describe(
    "The display name of the deny assignment.",
  ).nullish(),
  "description": z.string().describe("The description of the deny assignment.")
    .nullish(),
  "permissions": z.array(DenyAssignmentPermissionInput).describe(
    "An array of permissions that are denied by the deny assignment.",
  ).nullish(),
  "doNotApplyToChildScopes": z.boolean().describe(
    "Determines if the deny assignment applies to child scopes. Default value is false.",
  ).nullish(),
  "principals": z.array(DenyAssignmentPrincipalInput).describe(
    "Array of principals to which the deny assignment applies.",
  ).nullish(),
  "excludePrincipals": z.array(DenyAssignmentPrincipalInput).describe(
    "Array of principals to which the deny assignment does not apply.",
  ).nullish(),
  "isSystemProtected": z.boolean().describe(
    "Specifies whether this deny assignment was created by Azure and cannot be edited or deleted.",
  ).nullish(),
  "denyAssignmentEffect": z.string().describe(
    "The effect of the deny assignment. 'enforced' blocks access, 'audit' logs without blocking. Known values: enforced, audit.",
  ).nullish(),
  "condition": z.string().describe(
    "The conditions on the deny assignment. This limits the resources it can be assigned to. e.g.: @Resource[Microsoft.Storage/storageAccounts/blobServices/containers:ContainerName] StringEqualsIgnoreCase 'foo_storage_container'",
  ).nullish(),
  "conditionVersion": z.string().describe("Version of the condition.")
    .nullish(),
});

const DenyAssignmentPermissionCreate: z.ZodType = z.object({
  "actions": z.array(z.string()).nullish(),
  "notActions": z.array(z.string()).nullish(),
  "dataActions": z.array(z.string()).nullish(),
  "notDataActions": z.array(z.string()).nullish(),
  "condition": z.string().nullish(),
  "conditionVersion": z.string().nullish(),
});

const DenyAssignmentPrincipalCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "type": z.string().nullish(),
});

const DenyAssignmentPropertiesCreate: z.ZodType = z.object({
  "denyAssignmentName": z.string().nullish(),
  "description": z.string().nullish(),
  "permissions": z.array(DenyAssignmentPermissionCreate).nullish(),
  "doNotApplyToChildScopes": z.boolean().nullish(),
  "principals": z.array(DenyAssignmentPrincipalCreate).nullish(),
  "excludePrincipals": z.array(DenyAssignmentPrincipalCreate).nullish(),
  "isSystemProtected": z.boolean().nullish(),
  "denyAssignmentEffect": z.string().nullish(),
  "condition": z.string().nullish(),
  "conditionVersion": z.string().nullish(),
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

const DenyAssignmentPermission = z.looseObject({
  "actions": z.array(z.string()).describe(
    "Actions to which the deny assignment does not grant access.",
  ).nullish(),
  "notActions": z.array(z.string()).describe(
    "Actions to exclude from that the deny assignment does not grant access.",
  ).nullish(),
  "dataActions": z.array(z.string()).describe(
    "Data actions to which the deny assignment does not grant access.",
  ).nullish(),
  "notDataActions": z.array(z.string()).describe(
    "Data actions to exclude from that the deny assignment does not grant access.",
  ).nullish(),
  "condition": z.string().describe(
    "The conditions on the Deny assignment permission. This limits the resources it applies to.",
  ).nullish(),
  "conditionVersion": z.string().describe("Version of the condition.")
    .nullish(),
});

const DenyAssignmentPrincipal = z.looseObject({
  "id": z.string().describe("The object ID of the principal.").nullish(),
  "type": z.string().describe(
    "The type of the principal such as user, group, servicePrincipal, etc.",
  ).nullish(),
});

const DenyAssignmentProperties = z.looseObject({
  "denyAssignmentName": z.string().describe(
    "The display name of the deny assignment.",
  ).nullish(),
  "description": z.string().describe("The description of the deny assignment.")
    .nullish(),
  "permissions": z.array(DenyAssignmentPermission).describe(
    "An array of permissions that are denied by the deny assignment.",
  ).nullish(),
  "scope": z.string().describe("The deny assignment scope.").nullish(),
  "doNotApplyToChildScopes": z.boolean().describe(
    "Determines if the deny assignment applies to child scopes. Default value is false.",
  ).nullish(),
  "principals": z.array(DenyAssignmentPrincipal).describe(
    "Array of principals to which the deny assignment applies.",
  ).nullish(),
  "excludePrincipals": z.array(DenyAssignmentPrincipal).describe(
    "Array of principals to which the deny assignment does not apply.",
  ).nullish(),
  "isSystemProtected": z.boolean().describe(
    "Specifies whether this deny assignment was created by Azure and cannot be edited or deleted.",
  ).nullish(),
  "denyAssignmentEffect": z.string().describe(
    "The effect of the deny assignment. 'enforced' blocks access, 'audit' logs without blocking.",
  ).nullish(),
  "condition": z.string().describe(
    "The conditions on the deny assignment. This limits the resources it can be assigned to. e.g.: @Resource[Microsoft.Storage/storageAccounts/blobServices/containers:ContainerName] StringEqualsIgnoreCase 'foo_storage_container'",
  ).nullish(),
  "conditionVersion": z.string().describe("Version of the condition.")
    .nullish(),
  "createdOn": z.string().describe("Time it was created").nullish(),
  "updatedOn": z.string().describe("Time it was updated").nullish(),
  "createdBy": z.string().describe("Id of the user who created the assignment")
    .nullish(),
  "updatedBy": z.string().describe("Id of the user who updated the assignment")
    .nullish(),
});

const DenyAssignment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The ID of the deny assignment to get.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DenyAssignmentProperties.describe("Deny assignment properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DenyAssignmentPropertiesCreate.nullish(),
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
    "Resource ID this deny-assignment applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the deny-assignment (path parameter denyAssignmentId).",
  ).optional(),
  "properties": DenyAssignmentPropertiesInput.describe(
    "Deny assignment properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Authorization/denyAssignments. Registered at `@swamp/azure/authorization/deny-assignment`. */
export const model = {
  type: "@swamp/azure/authorization/deny-assignment",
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
        "Microsoft.Authorization/denyAssignments as last read from Azure",
      schema: DenyAssignment,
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
      description: "A deny-assignment found by list, named from its ARM ID",
      schema: DenyAssignment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the deny-assignment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the specified deny assignment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the deny-assignment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a deny assignment by scope and name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List deny-assignment resources; each is stored as an item named from its ARM ID. Operations: listForScope.",
      arguments: z.object({
        listOperation: z.enum(["listForScope"]).default("listForScope")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Use $filter=atScope() to return all deny assignments at or above the scope. Use $filter=denyAssignmentName eq '{name}' to search deny assignments by name at specified scope. Use $filter=principalId eq '{id}' to return all deny assignments at, above and below the scope for the specified principal. Use $filter=gdprExportPrincipalId eq '{id}' to return all deny assignments at, above and below the scope for the specified principal. This filter is different from the principalId filter as it returns not only those deny assignments that contain the specified principal is the Principals list but also those deny assignments that contain the specified principal is the ExcludePrincipals list. Additionally, when gdprExportPrincipalId filter is used, only the deny assignment name and description properties are returned.",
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
