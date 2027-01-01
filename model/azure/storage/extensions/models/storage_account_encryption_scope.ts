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

// Auto-generated extension model for @swamp/azure/storage/storage-account-encryption-scope
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Storage/storageAccounts/encryptionScopes.
 *
 * The Encryption Scope resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/encryptionScopes/{encryptionScopeName}",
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
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/encryptionScopes/{encryptionScopeName}",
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
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/encryptionScopes/{encryptionScopeName}",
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
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/encryptionScopes",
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
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Storage",
    "resourceType": "storageAccounts/encryptionScopes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/encryptionScopes/{encryptionScopeName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "encryptionScopeName": "name",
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
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "properties.requireInfrastructureEncryption",
        "2021-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const EncryptionScopeKeyVaultPropertiesInput = z.object({
  "keyUri": z.string().describe(
    "The object identifier for a key vault key object. When applied, the encryption scope will use the key referenced by the identifier to enable customer-managed key support on this encryption scope.",
  ).nullish(),
});

const EncryptionScopePropertiesInput = z.object({
  "source": z.string().describe(
    "The provider for the encryption scope. Possible values (case-insensitive):  Microsoft.Storage, Microsoft.KeyVault. Known values: Microsoft.Storage, Microsoft.KeyVault.",
  ).nullish(),
  "state": z.string().describe(
    "The state of the encryption scope. Possible values (case-insensitive):  Enabled, Disabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "keyVaultProperties": EncryptionScopeKeyVaultPropertiesInput.describe(
    "The key vault properties for the encryption scope. This is a required field if encryption scope 'source' attribute is set to 'Microsoft.KeyVault'.",
  ).nullish(),
  "requireInfrastructureEncryption": z.boolean().describe(
    "A boolean indicating whether or not the service applies a secondary layer of encryption with platform managed keys for data at rest.",
  ).nullish(),
});

const EncryptionScopeKeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyUri": z.string().nullish(),
});

const EncryptionScopePropertiesCreate: z.ZodType = z.object({
  "source": z.string().nullish(),
  "state": z.string().nullish(),
  "keyVaultProperties": EncryptionScopeKeyVaultPropertiesCreate.nullish(),
  "requireInfrastructureEncryption": z.boolean().nullish(),
});

const EncryptionScopeKeyVaultPropertiesUpdate: z.ZodType = z.object({
  "keyUri": z.string().nullish(),
});

const EncryptionScopePropertiesUpdate: z.ZodType = z.object({
  "source": z.string().nullish(),
  "state": z.string().nullish(),
  "keyVaultProperties": EncryptionScopeKeyVaultPropertiesUpdate.nullish(),
  "requireInfrastructureEncryption": z.boolean().nullish(),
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

const EncryptionScopeKeyVaultProperties = z.looseObject({
  "keyUri": z.string().describe(
    "The object identifier for a key vault key object. When applied, the encryption scope will use the key referenced by the identifier to enable customer-managed key support on this encryption scope.",
  ).nullish(),
  "currentVersionedKeyIdentifier": z.string().describe(
    "The object identifier of the current versioned Key Vault Key in use.",
  ).nullish(),
  "lastKeyRotationTimestamp": z.string().describe(
    "Timestamp of last rotation of the Key Vault Key.",
  ).nullish(),
});

const EncryptionScopeProperties = z.looseObject({
  "source": z.string().describe(
    "The provider for the encryption scope. Possible values (case-insensitive):  Microsoft.Storage, Microsoft.KeyVault.",
  ).nullish(),
  "state": z.string().describe(
    "The state of the encryption scope. Possible values (case-insensitive):  Enabled, Disabled.",
  ).nullish(),
  "creationTime": z.string().describe(
    "Gets the creation date and time of the encryption scope in UTC.",
  ).nullish(),
  "lastModifiedTime": z.string().describe(
    "Gets the last modification date and time of the encryption scope in UTC.",
  ).nullish(),
  "keyVaultProperties": EncryptionScopeKeyVaultProperties.describe(
    "The key vault properties for the encryption scope. This is a required field if encryption scope 'source' attribute is set to 'Microsoft.KeyVault'.",
  ).nullish(),
  "requireInfrastructureEncryption": z.boolean().describe(
    "A boolean indicating whether or not the service applies a secondary layer of encryption with platform managed keys for data at rest.",
  ).nullish(),
});

const EncryptionScope = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the encryption scope within the specified storage account. Encryption scope names must be between 3 and 63 characters in length and use numbers, lower-case letters and dash (-) only. Every dash (-) character must be immediately preceded and followed by a letter or number.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EncryptionScopeProperties.describe(
    "Properties of the encryption scope.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EncryptionScopePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": EncryptionScopePropertiesUpdate.nullish(),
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the storage-account-encryption-scope (path parameter encryptionScopeName).",
  ).optional(),
  "properties": EncryptionScopePropertiesInput.describe(
    "Properties of the encryption scope.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Storage/storageAccounts/encryptionScopes. Registered at `@swamp/azure/storage/storage-account-encryption-scope`. */
export const model = {
  type: "@swamp/azure/storage/storage-account-encryption-scope",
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
        "Microsoft.Storage/storageAccounts/encryptionScopes as last read from Azure",
      schema: EncryptionScope,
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
        "A storage-account-encryption-scope found by list, named from its ARM ID",
      schema: EncryptionScope,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-account-encryption-scope, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns the properties for the specified encryption scope.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-account-encryption-scope is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update encryption scope properties as specified in the request body. Update fails if the specified encryption scope does not already exist.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List storage-account-encryption-scope resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$maxpagesize": z.number().int().describe(
          "Optional, specifies the maximum number of encryption scopes that will be included in the list response.",
        ).optional(),
        "$filter": z.string().describe(
          "Optional. When specified, only encryption scope names starting with the filter will be listed.",
        ).optional(),
        "$include": z.string().describe(
          "Optional, when specified, will list encryption scopes with the specific state. Defaults to All Known values: All, Enabled, Disabled.",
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
