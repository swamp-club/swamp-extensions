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

// Auto-generated extension model for @swamp/azure/managedidentity/user-assigned-identity
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedIdentity/userAssignedIdentities.
 *
 * Describes an identity resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-31-preview",
      "2025-01-31-preview",
      "2024-11-30",
      "2023-07-31-preview",
      "2023-01-31",
      "2022-01-31-preview",
      "2021-09-30-preview",
      "2018-11-30",
      "2015-08-31-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-31-preview",
      "2025-01-31-preview",
      "2024-11-30",
      "2023-07-31-preview",
      "2023-01-31",
      "2022-01-31-preview",
      "2021-09-30-preview",
      "2018-11-30",
      "2015-08-31-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-31-preview",
      "2025-01-31-preview",
      "2024-11-30",
      "2023-07-31-preview",
      "2023-01-31",
      "2022-01-31-preview",
      "2021-09-30-preview",
      "2018-11-30",
      "2015-08-31-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-05-31-preview",
      "2025-01-31-preview",
      "2024-11-30",
      "2023-07-31-preview",
      "2023-01-31",
      "2022-01-31-preview",
      "2021-09-30-preview",
      "2018-11-30",
      "2015-08-31-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-31-preview",
      "2025-01-31-preview",
      "2024-11-30",
      "2023-07-31-preview",
      "2023-01-31",
      "2022-01-31-preview",
      "2021-09-30-preview",
      "2018-11-30",
      "2015-08-31-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedIdentity/userAssignedIdentities",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-31-preview",
      "2025-01-31-preview",
      "2024-11-30",
      "2023-07-31-preview",
      "2023-01-31",
      "2022-01-31-preview",
      "2021-09-30-preview",
      "2018-11-30",
      "2015-08-31-preview",
    ],
  },
  "listAssociatedResources": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{resourceName}/listAssociatedResources",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-01-31-preview",
      "2021-09-30-preview",
    ],
  },
  "revokeTokens": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{revokeTokenResourceName}/revokeTokens",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-07-31-preview",
    ],
    "pathArgs": {
      "revokeTokenResourceName": "name",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManagedIdentity",
    "resourceType": "userAssignedIdentities",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2025-05-31-preview",
      "2025-01-31-preview",
      "2024-11-30",
      "2023-07-31-preview",
      "2023-01-31",
      "2022-01-31-preview",
      "2021-09-30-preview",
      "2018-11-30",
      "2015-08-31-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-30",
        null,
      ],
      [
        "tags",
        "2018-11-30",
        null,
      ],
      [
        "location",
        "2018-11-30",
        null,
      ],
      [
        "properties",
        "2024-11-30",
        null,
      ],
      [
        "properties.isolationScope",
        "2024-11-30",
        null,
      ],
      [
        "properties.assignmentRestrictions",
        "2025-05-31-preview",
        null,
      ],
      [
        "properties.assignmentRestrictions.providers",
        "2024-11-30",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AssignmentRestrictionsInput = z.object({
  "providers": z.array(z.string()).describe(
    "List of resource providers or resource providers with resource types that this identity can be assigned to (case-insensitive). Examples: 'Microsoft.Compute', 'Microsoft.Storage/Accounts', 'Microsoft.Network/VirtualNetworks'.",
  ).nullish(),
});

const UserAssignedIdentityPropertiesInput = z.object({
  "isolationScope": z.string().describe(
    "Enum to configure regional restrictions on identity assignment, as necessary. Known values: None, Regional.",
  ).nullish(),
  "assignmentRestrictions": AssignmentRestrictionsInput.describe(
    "Restrictions on which resource providers this identity can be assigned to.",
  ).nullish(),
});

const AssignmentRestrictionsCreate: z.ZodType = z.object({
  "providers": z.array(z.string()).nullish(),
});

const UserAssignedIdentityPropertiesCreate: z.ZodType = z.object({
  "isolationScope": z.string().nullish(),
  "assignmentRestrictions": AssignmentRestrictionsCreate.nullish(),
});

const AssignmentRestrictionsUpdate: z.ZodType = z.object({
  "providers": z.array(z.string()).nullish(),
});

const UserAssignedIdentityPropertiesUpdate: z.ZodType = z.object({
  "isolationScope": z.string().nullish(),
  "assignmentRestrictions": AssignmentRestrictionsUpdate.nullish(),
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

const AssignmentRestrictions = z.looseObject({
  "providers": z.array(z.string()).describe(
    "List of resource providers or resource providers with resource types that this identity can be assigned to (case-insensitive). Examples: 'Microsoft.Compute', 'Microsoft.Storage/Accounts', 'Microsoft.Network/VirtualNetworks'.",
  ).nullish(),
});

const UserAssignedIdentityProperties = z.looseObject({
  "tenantId": z.string().describe(
    "The id of the tenant which the identity belongs to.",
  ).nullish(),
  "principalId": z.string().describe(
    "The id of the service principal object associated with the created identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "The id of the app associated with the identity. This is a random generated UUID by MSI.",
  ).nullish(),
  "isolationScope": z.string().describe(
    "Enum to configure regional restrictions on identity assignment, as necessary.",
  ).nullish(),
  "assignmentRestrictions": AssignmentRestrictions.describe(
    "Restrictions on which resource providers this identity can be assigned to.",
  ).nullish(),
});

const Identity = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the identity resource.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": UserAssignedIdentityProperties.describe(
    "The properties associated with the identity.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": UserAssignedIdentityPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": UserAssignedIdentityPropertiesUpdate.nullish(),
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
    "Name of the user-assigned-identity (path parameter resourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": UserAssignedIdentityPropertiesInput.describe(
    "The properties associated with the identity.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ManagedIdentity/userAssignedIdentities. Registered at `@swamp/azure/managedidentity/user-assigned-identity`. */
export const model = {
  type: "@swamp/azure/managedidentity/user-assigned-identity",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: listAssociatedResources, revokeTokens",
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
        "Microsoft.ManagedIdentity/userAssignedIdentities as last read from Azure",
      schema: Identity,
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
        "A user-assigned-identity found by list, named from its ARM ID",
      schema: Identity,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the user-assigned-identity, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the identity.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the user-assigned-identity is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update an identity in the specified subscription and resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the identity.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List user-assigned-identity resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "listAssociatedResources": {
      description: "Lists the associated resources for this identity.",
      arguments: z.object({
        "$filter": z.string().describe(
          "OData filter expression to apply to the query.",
        ).optional(),
        "$orderby": z.string().describe(
          "OData orderBy expression to apply to the query.",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
        "$skiptoken": z.string().describe(
          "A skip token is used to continue retrieving items after an operation returns a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skipToken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAssociatedResources"],
          "listAssociatedResources",
          args,
          false,
        ),
    },
    "revokeTokens": {
      description:
        "Revoke all tokens issued in the past for a specified user assigned identity.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["revokeTokens"],
          "revokeTokens",
          args,
          true,
        ),
    },
  },
};
