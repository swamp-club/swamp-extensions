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

// Auto-generated extension model for @swamp/azure/documentdb/database-account-sql-database-client-encryption-key
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DocumentDB/databaseAccounts/sqlDatabases/clientEncryptionKeys.
 *
 * Client Encryption Key.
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/sqlDatabases/{databaseName}/clientEncryptionKeys/{clientEncryptionKeyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-05-15-preview",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/sqlDatabases/{databaseName}/clientEncryptionKeys/{clientEncryptionKeyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-05-15-preview",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
    ],
  },
  "list:listClientEncryptionKeys": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/sqlDatabases/{databaseName}/clientEncryptionKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-05-15-preview",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DocumentDB",
    "resourceType": "databaseAccounts/sqlDatabases/clientEncryptionKeys",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/sqlDatabases/{databaseName}/clientEncryptionKeys/{clientEncryptionKeyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "databaseName": "databaseName",
      "clientEncryptionKeyName": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-05-15-preview",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2022-11-15",
        null,
      ],
      [
        "properties.resource",
        "2022-11-15",
        null,
      ],
      [
        "properties.resource.id",
        "2022-11-15",
        null,
      ],
      [
        "properties.resource.encryptionAlgorithm",
        "2022-11-15",
        null,
      ],
      [
        "properties.resource.wrappedDataEncryptionKey",
        "2022-11-15",
        null,
      ],
      [
        "properties.resource.keyWrapMetadata",
        "2022-11-15",
        null,
      ],
      [
        "properties.resource.keyWrapMetadata.name",
        "2022-11-15",
        null,
      ],
      [
        "properties.resource.keyWrapMetadata.type",
        "2022-11-15",
        null,
      ],
      [
        "properties.resource.keyWrapMetadata.value",
        "2022-11-15",
        null,
      ],
      [
        "properties.resource.keyWrapMetadata.algorithm",
        "2022-11-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const KeyWrapMetadataInput = z.object({
  "name": z.string().describe(
    "The name of associated KeyEncryptionKey (aka CustomerManagedKey).",
  ).nullish(),
  "type": z.string().describe("ProviderName of KeyStoreProvider.").nullish(),
  "value": z.string().describe("Reference / link to the KeyEncryptionKey.")
    .nullish(),
  "algorithm": z.string().describe(
    "Algorithm used in wrapping and unwrapping of the data encryption key.",
  ).nullish(),
});

const ClientEncryptionKeyResourceInput = z.object({
  "id": z.string().describe("Name of the ClientEncryptionKey").nullish(),
  "encryptionAlgorithm": z.string().describe(
    "Encryption algorithm that will be used along with this client encryption key to encrypt/decrypt data.",
  ).nullish(),
  "wrappedDataEncryptionKey": z.string().describe(
    "Wrapped (encrypted) form of the key represented as a byte array.",
  ).nullish(),
  "keyWrapMetadata": KeyWrapMetadataInput.describe(
    "Metadata for the wrapping provider that can be used to unwrap the wrapped client encryption key.",
  ).nullish(),
});

const ClientEncryptionKeyCreateUpdatePropertiesInput = z.object({
  "resource": ClientEncryptionKeyResourceInput.describe(
    "The standard JSON format of a ClientEncryptionKey",
  ),
});

const KeyWrapMetadataCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "value": z.string().nullish(),
  "algorithm": z.string().nullish(),
});

const ClientEncryptionKeyResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "encryptionAlgorithm": z.string().nullish(),
  "wrappedDataEncryptionKey": z.string().nullish(),
  "keyWrapMetadata": KeyWrapMetadataCreate.nullish(),
});

const ClientEncryptionKeyCreateUpdatePropertiesCreate: z.ZodType = z.object({
  "resource": ClientEncryptionKeyResourceCreate.nullish(),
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

const KeyWrapMetadata = z.looseObject({
  "name": z.string().describe(
    "The name of associated KeyEncryptionKey (aka CustomerManagedKey).",
  ).nullish(),
  "type": z.string().describe("ProviderName of KeyStoreProvider.").nullish(),
  "value": z.string().describe("Reference / link to the KeyEncryptionKey.")
    .nullish(),
  "algorithm": z.string().describe(
    "Algorithm used in wrapping and unwrapping of the data encryption key.",
  ).nullish(),
});

const ClientEncryptionKeyGetPropertiesResource = z.looseObject({
  "id": z.string().describe("Name of the ClientEncryptionKey").nullish(),
  "encryptionAlgorithm": z.string().describe(
    "Encryption algorithm that will be used along with this client encryption key to encrypt/decrypt data.",
  ).nullish(),
  "wrappedDataEncryptionKey": z.string().describe(
    "Wrapped (encrypted) form of the key represented as a byte array.",
  ).nullish(),
  "keyWrapMetadata": KeyWrapMetadata.describe(
    "Metadata for the wrapping provider that can be used to unwrap the wrapped client encryption key.",
  ).nullish(),
  "_rid": z.string().describe(
    "A system generated property. A unique identifier.",
  ).nullish(),
  "_ts": z.number().describe(
    "A system generated property that denotes the last updated timestamp of the resource.",
  ).nullish(),
  "_etag": z.string().describe(
    "A system generated property representing the resource etag required for optimistic concurrency control.",
  ).nullish(),
});

const ClientEncryptionKeyGetProperties = z.looseObject({
  "resource": ClientEncryptionKeyGetPropertiesResource.nullish(),
});

const ClientEncryptionKeyGetResults = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Cosmos DB ClientEncryptionKey name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ClientEncryptionKeyGetProperties.describe(
    "The properties of a ClientEncryptionKey",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ClientEncryptionKeyCreateUpdatePropertiesCreate.nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "databaseName": z.string().describe("Path parameter databaseName.")
    .optional(),
  "name": z.string().describe(
    "Name of the database-account-sql-database-client-encryption-key (path parameter clientEncryptionKeyName).",
  ).optional(),
  "properties": ClientEncryptionKeyCreateUpdatePropertiesInput.describe(
    "Properties to create and update ClientEncryptionKey.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DocumentDB/databaseAccounts/sqlDatabases/clientEncryptionKeys. Registered at `@swamp/azure/documentdb/database-account-sql-database-client-encryption-key`. */
export const model = {
  type:
    "@swamp/azure/documentdb/database-account-sql-database-client-encryption-key",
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
        "Microsoft.DocumentDB/databaseAccounts/sqlDatabases/clientEncryptionKeys as last read from Azure",
      schema: ClientEncryptionKeyGetResults,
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
        "A database-account-sql-database-client-encryption-key found by list, named from its ARM ID",
      schema: ClientEncryptionKeyGetResults,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the database-account-sql-database-client-encryption-key, or converge it to the definition (PUT is idempotent).",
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
        "Gets the ClientEncryptionKey under an existing Azure Cosmos DB SQL database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the database-account-sql-database-client-encryption-key is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List database-account-sql-database-client-encryption-key resources; each is stored as an item named from its ARM ID. Operations: listClientEncryptionKeys.",
      arguments: z.object({
        listOperation: z.enum(["listClientEncryptionKeys"]).default(
          "listClientEncryptionKeys",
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
  },
};
