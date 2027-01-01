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

// Auto-generated extension model for @swamp/azure/storage/storage-account-local-user
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Storage/storageAccounts/localUsers.
 *
 * The local user associated with the storage accounts.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/localUsers/{username}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/localUsers/{username}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/localUsers/{username}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/localUsers",
    "lro": false,
    "query": [
      {
        "arg": "$maxpagesize",
        "wire": "$maxpagesize",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$include",
        "wire": "$include",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/localUsers/{username}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
    ],
  },
  "regeneratePassword": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/localUsers/{username}/regeneratePassword",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Storage",
    "resourceType": "storageAccounts/localUsers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/localUsers/{username}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "username": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "properties.groupId",
        "2023-05-01",
        null,
      ],
      [
        "properties.allowAclAuthorization",
        "2023-05-01",
        null,
      ],
      [
        "properties.extendedGroups",
        "2023-05-01",
        null,
      ],
      [
        "properties.isNFSv3Enabled",
        "2023-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PermissionScopeInput = z.object({
  "permissions": z.string().describe(
    "The permissions for the local user. Possible values include: Read (r), Write (w), Delete (d), List (l), Create (c), Modify Ownership (o), and Modify Permissions (p).",
  ),
  "service": z.string().describe(
    "The service used by the local user, e.g. blob, file.",
  ),
  "resourceName": z.string().describe(
    "The name of resource, normally the container name or the file share name, used by the local user.",
  ),
});

const SshPublicKeyInput = z.object({
  "description": z.string().describe(
    "Optional. It is used to store the function/usage of the key",
  ).nullish(),
  "key": z.string().describe(
    "Ssh public key base64 encoded. The format should be: '<keyType> <keyData>', e.g. ssh-rsa AAAABBBB",
  ).nullish(),
});

const LocalUserPropertiesInput = z.object({
  "permissionScopes": z.array(PermissionScopeInput).describe(
    "The permission scopes of the local user.",
  ).nullish(),
  "homeDirectory": z.string().describe("Optional, local user home directory.")
    .nullish(),
  "sshAuthorizedKeys": z.array(SshPublicKeyInput).describe(
    "Optional, local user ssh authorized keys for SFTP.",
  ).nullish(),
  "hasSharedKey": z.boolean().describe(
    "Indicates whether shared key exists. Set it to false to remove existing shared key.",
  ).nullish(),
  "hasSshKey": z.boolean().describe(
    "Indicates whether ssh key exists. Set it to false to remove existing SSH key.",
  ).nullish(),
  "hasSshPassword": z.boolean().describe(
    "Indicates whether ssh password exists. Set it to false to remove existing SSH password.",
  ).nullish(),
  "groupId": z.number().int().describe(
    "An identifier for associating a group of users.",
  ).nullish(),
  "allowAclAuthorization": z.boolean().describe(
    "Indicates whether ACL authorization is allowed for this user. Set it to false to disallow using ACL authorization.",
  ).nullish(),
  "extendedGroups": z.array(z.number().int()).describe(
    "Supplementary group membership. Only applicable for local users enabled for NFSv3 access.",
  ).nullish(),
  "isNFSv3Enabled": z.boolean().describe(
    "Indicates if the local user is enabled for access with NFSv3 protocol.",
  ).nullish(),
});

const PermissionScopeCreate: z.ZodType = z.object({
  "permissions": z.string().nullish(),
  "service": z.string().nullish(),
  "resourceName": z.string().nullish(),
});

const SshPublicKeyCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "key": z.string().nullish(),
});

const LocalUserPropertiesCreate: z.ZodType = z.object({
  "permissionScopes": z.array(PermissionScopeCreate).nullish(),
  "homeDirectory": z.string().nullish(),
  "sshAuthorizedKeys": z.array(SshPublicKeyCreate).nullish(),
  "hasSharedKey": z.boolean().nullish(),
  "hasSshKey": z.boolean().nullish(),
  "hasSshPassword": z.boolean().nullish(),
  "groupId": z.number().int().nullish(),
  "allowAclAuthorization": z.boolean().nullish(),
  "extendedGroups": z.array(z.number().int()).nullish(),
  "isNFSv3Enabled": z.boolean().nullish(),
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

const PermissionScope = z.looseObject({
  "permissions": z.string().describe(
    "The permissions for the local user. Possible values include: Read (r), Write (w), Delete (d), List (l), Create (c), Modify Ownership (o), and Modify Permissions (p).",
  ).nullish(),
  "service": z.string().describe(
    "The service used by the local user, e.g. blob, file.",
  ).nullish(),
  "resourceName": z.string().describe(
    "The name of resource, normally the container name or the file share name, used by the local user.",
  ).nullish(),
});

const SshPublicKey = z.looseObject({
  "description": z.string().describe(
    "Optional. It is used to store the function/usage of the key",
  ).nullish(),
  "key": z.string().describe(
    "Ssh public key base64 encoded. The format should be: '<keyType> <keyData>', e.g. ssh-rsa AAAABBBB",
  ).nullish(),
});

const LocalUserProperties = z.looseObject({
  "permissionScopes": z.array(PermissionScope).describe(
    "The permission scopes of the local user.",
  ).nullish(),
  "homeDirectory": z.string().describe("Optional, local user home directory.")
    .nullish(),
  "sshAuthorizedKeys": z.array(SshPublicKey).describe(
    "Optional, local user ssh authorized keys for SFTP.",
  ).nullish(),
  "sid": z.string().describe(
    "A unique Security Identifier that is generated by the server.",
  ).nullish(),
  "hasSharedKey": z.boolean().describe(
    "Indicates whether shared key exists. Set it to false to remove existing shared key.",
  ).nullish(),
  "hasSshKey": z.boolean().describe(
    "Indicates whether ssh key exists. Set it to false to remove existing SSH key.",
  ).nullish(),
  "hasSshPassword": z.boolean().describe(
    "Indicates whether ssh password exists. Set it to false to remove existing SSH password.",
  ).nullish(),
  "userId": z.number().int().describe(
    "A unique Identifier that is generated by the server.",
  ).nullish(),
  "groupId": z.number().int().describe(
    "An identifier for associating a group of users.",
  ).nullish(),
  "allowAclAuthorization": z.boolean().describe(
    "Indicates whether ACL authorization is allowed for this user. Set it to false to disallow using ACL authorization.",
  ).nullish(),
  "extendedGroups": z.array(z.number().int()).describe(
    "Supplementary group membership. Only applicable for local users enabled for NFSv3 access.",
  ).nullish(),
  "isNFSv3Enabled": z.boolean().describe(
    "Indicates if the local user is enabled for access with NFSv3 protocol.",
  ).nullish(),
});

const LocalUser = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of local user. The username must contain lowercase letters and numbers only. It must be unique only within the storage account.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": LocalUserProperties.describe(
    "Storage account local user properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": LocalUserPropertiesCreate.nullish(),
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the storage-account-local-user (path parameter username).",
  ).optional(),
  "properties": LocalUserPropertiesInput.describe(
    "Storage account local user properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Storage/storageAccounts/localUsers. Registered at `@swamp/azure/storage/storage-account-local-user`. */
export const model = {
  type: "@swamp/azure/storage/storage-account-local-user",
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
        "Microsoft.Storage/storageAccounts/localUsers as last read from Azure",
      schema: LocalUser,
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
        "A storage-account-local-user found by list, named from its ARM ID",
      schema: LocalUser,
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
        "Create the storage-account-local-user, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the local user of the storage account by username.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-account-local-user is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the local user associated with the specified storage account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-account-local-user resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$maxpagesize": z.number().int().describe(
          "Optional, specifies the maximum number of local users that will be included in the list response.",
        ).optional(),
        "$filter": z.string().describe(
          "Optional. When specified, only local user names starting with the filter will be listed.",
        ).optional(),
        "$include": z.string().describe(
          "Optional, when specified, will list local users enabled for the specific protocol. Lists all users by default. Known values: nfsv3.",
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
    "listKeys": {
      description: "List SSH authorized keys and shared key of the local user.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listKeys"],
          "listKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "regeneratePassword": {
      description: "Regenerate the local user SSH password.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regeneratePassword"],
          "regeneratePassword",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
