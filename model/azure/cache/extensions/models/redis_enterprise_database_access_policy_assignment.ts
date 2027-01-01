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

// Auto-generated extension model for @swamp/azure/cache/redis-enterprise-database-access-policy-assignment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cache/redisEnterprise/databases/accessPolicyAssignments.
 *
 * Describes the access policy assignment of Redis Enterprise database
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases/{databaseName}/accessPolicyAssignments/{accessPolicyAssignmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases/{databaseName}/accessPolicyAssignments/{accessPolicyAssignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases/{databaseName}/accessPolicyAssignments/{accessPolicyAssignmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases/{databaseName}/accessPolicyAssignments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cache",
    "resourceType": "redisEnterprise/databases/accessPolicyAssignments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases/{databaseName}/accessPolicyAssignments/{accessPolicyAssignmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "databaseName": "databaseName",
      "accessPolicyAssignmentName": "name",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-09-01",
        null,
      ],
      [
        "properties",
        "2025-04-01",
        null,
      ],
      [
        "properties.accessPolicyNameBeforeCustomAccessString",
        "2026-09-01",
        "2026-09-01",
      ],
      [
        "properties.accessPolicyNameWithCustomAccessString",
        "2026-09-01",
        "2026-09-01",
      ],
      [
        "properties.accessPolicyName",
        "2026-09-01",
        null,
      ],
      [
        "properties.accessStringPreviousPreview",
        "2026-09-01",
        "2026-09-01",
      ],
      [
        "properties.accessString",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.user",
        "2025-04-01",
        null,
      ],
      [
        "properties.user.objectId",
        "2025-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AccessPolicyAssignmentPropertiesUserInput = z.object({
  "objectId": z.string().describe("The object ID of the user.").nullish(),
});

const AccessPolicyAssignmentPropertiesInput = z.object({
  "accessPolicyNameBeforeCustomAccessString": z.string().describe(
    '**Deprecated.** This property always returns "default". Use `accessString` to configure custom Redis ACL permissions instead.',
  ),
  "accessPolicyNameWithCustomAccessString": z.string().describe(
    '**Deprecated.** This property always returns "default". Use `accessString` to configure custom Redis ACL permissions instead.',
  ).nullish(),
  "accessPolicyName": z.string().describe(
    '**Deprecated.** This property always returns "default". Use `accessString` to configure custom Redis ACL permissions instead.',
  ).nullish(),
  "accessStringPreviousPreview": z.string().describe(
    "The Redis ACL permissions string applied to this assignment, for example `+@read ~cache:*`. Defaults to `+@all ~*` if not specified.",
  ).nullish(),
  "accessString": z.string().describe(
    "The Redis ACL permissions string applied to this assignment, for example `+@read ~cache:*`. Defaults to `+@all ~*` if not specified.",
  ).nullish(),
  "user": AccessPolicyAssignmentPropertiesUserInput.describe(
    "The user associated with the access policy.",
  ),
});

const AccessPolicyAssignmentPropertiesUserCreate: z.ZodType = z.object({
  "objectId": z.string().nullish(),
});

const AccessPolicyAssignmentPropertiesCreate: z.ZodType = z.object({
  "accessPolicyNameBeforeCustomAccessString": z.string().nullish(),
  "accessPolicyNameWithCustomAccessString": z.string().nullish(),
  "accessPolicyName": z.string().nullish(),
  "accessStringPreviousPreview": z.string().nullish(),
  "accessString": z.string().nullish(),
  "user": AccessPolicyAssignmentPropertiesUserCreate.nullish(),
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

const AccessPolicyAssignmentProvisioningErrorPreviousPreview = z.looseObject({
  "code": z.string().describe(
    'Machine-readable error code (e.g., "InvalidAccessString").',
  ).nullish(),
  "message": z.string().describe(
    "Human-readable error message describing the failure.",
  ).nullish(),
  "target": z.string().describe(
    'The property that caused the error (e.g., "properties.accessString").',
  ).nullish(),
});

const AccessPolicyAssignmentProvisioningError = z.looseObject({
  "code": z.string().describe(
    'Machine-readable error code (e.g., "InvalidAccessString").',
  ).nullish(),
  "message": z.string().describe(
    "Human-readable error message describing the failure.",
  ).nullish(),
  "target": z.string().describe(
    'The property that caused the error (e.g., "properties.accessString").',
  ).nullish(),
});

const AccessPolicyAssignmentPropertiesUser = z.looseObject({
  "objectId": z.string().describe("The object ID of the user.").nullish(),
});

const AccessPolicyAssignmentProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Current provisioning status of the access policy assignment.",
  ).nullish(),
  "accessPolicyNameBeforeCustomAccessString": z.string().describe(
    '**Deprecated.** This property always returns "default". Use `accessString` to configure custom Redis ACL permissions instead.',
  ).nullish(),
  "accessPolicyNameWithCustomAccessString": z.string().describe(
    '**Deprecated.** This property always returns "default". Use `accessString` to configure custom Redis ACL permissions instead.',
  ).nullish(),
  "accessPolicyName": z.string().describe(
    '**Deprecated.** This property always returns "default". Use `accessString` to configure custom Redis ACL permissions instead.',
  ).nullish(),
  "accessStringPreviousPreview": z.string().describe(
    "The Redis ACL permissions string applied to this assignment, for example `+@read ~cache:*`. Defaults to `+@all ~*` if not specified.",
  ).nullish(),
  "accessString": z.string().describe(
    "The Redis ACL permissions string applied to this assignment, for example `+@read ~cache:*`. Defaults to `+@all ~*` if not specified.",
  ).nullish(),
  "provisioningErrorPreviousPreview":
    AccessPolicyAssignmentProvisioningErrorPreviousPreview.describe(
      "Provisioning error details when the access string failed to apply (e.g., invalid ACL syntax). Null when provisioning succeeded.",
    ).nullish(),
  "provisioningError": AccessPolicyAssignmentProvisioningError.describe(
    "Provisioning error details when the access string failed to apply (e.g., invalid ACL syntax). Null when provisioning succeeded.",
  ).nullish(),
  "user": AccessPolicyAssignmentPropertiesUser.describe(
    "The user associated with the access policy.",
  ).nullish(),
});

const AccessPolicyAssignment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the Redis Enterprise database access policy assignment.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AccessPolicyAssignmentProperties.describe(
    "Properties of the access policy assignment.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AccessPolicyAssignmentPropertiesCreate.nullish(),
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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "databaseName": z.string().describe("Path parameter databaseName.")
    .optional(),
  "name": z.string().describe(
    "Name of the redis-enterprise-database-access-policy-assignment (path parameter accessPolicyAssignmentName).",
  ).optional(),
  "properties": AccessPolicyAssignmentPropertiesInput.describe(
    "Properties of the access policy assignment.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Cache/redisEnterprise/databases/accessPolicyAssignments. Registered at `@swamp/azure/cache/redis-enterprise-database-access-policy-assignment`. */
export const model = {
  type: "@swamp/azure/cache/redis-enterprise-database-access-policy-assignment",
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
        "Microsoft.Cache/redisEnterprise/databases/accessPolicyAssignments as last read from Azure",
      schema: AccessPolicyAssignment,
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
        "A redis-enterprise-database-access-policy-assignment found by list, named from its ARM ID",
      schema: AccessPolicyAssignment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the redis-enterprise-database-access-policy-assignment, or converge it to the definition (PUT is idempotent).",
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
        "Gets information about access policy assignment for database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the redis-enterprise-database-access-policy-assignment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a single access policy assignment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List redis-enterprise-database-access-policy-assignment resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
