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

// Auto-generated extension model for @swamp/azure/app/connected-environment-storage
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/connectedEnvironments/storages.
 *
 * Storage resource for connectedEnvironment.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/connectedEnvironments/{connectedEnvironmentName}/storages/{storageName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/connectedEnvironments/{connectedEnvironmentName}/storages/{storageName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/connectedEnvironments/{connectedEnvironmentName}/storages/{storageName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/connectedEnvironments/{connectedEnvironmentName}/storages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "connectedEnvironments/storages",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/connectedEnvironments/{connectedEnvironmentName}/storages/{storageName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "connectedEnvironmentName": "connectedEnvironmentName",
      "storageName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2022-10-01",
        null,
      ],
      [
        "properties.azureFile",
        "2022-10-01",
        null,
      ],
      [
        "properties.azureFile.identity",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.azureFile.accountName",
        "2022-10-01",
        null,
      ],
      [
        "properties.azureFile.accountKey",
        "2022-10-01",
        null,
      ],
      [
        "properties.azureFile.accountKeyVaultProperties",
        "2025-07-01",
        null,
      ],
      [
        "properties.azureFile.accountKeyVaultProperties.identity",
        "2025-07-01",
        null,
      ],
      [
        "properties.azureFile.accountKeyVaultProperties.keyVaultUrl",
        "2025-07-01",
        null,
      ],
      [
        "properties.azureFile.accessMode",
        "2022-10-01",
        null,
      ],
      [
        "properties.azureFile.shareName",
        "2022-10-01",
        null,
      ],
      [
        "properties.smb",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.smb.host",
        "2026-01-01",
        null,
      ],
      [
        "properties.smb.shareName",
        "2026-01-01",
        null,
      ],
      [
        "properties.smb.username",
        "2026-01-01",
        null,
      ],
      [
        "properties.smb.domain",
        "2026-01-01",
        null,
      ],
      [
        "properties.smb.password",
        "2026-01-01",
        null,
      ],
      [
        "properties.smb.accessMode",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SecretKeyVaultPropertiesInput = z.object({
  "identity": z.string().describe(
    "Resource ID of a managed identity to authenticate with Azure Key Vault, or System to use a system-assigned identity.",
  ).nullish(),
  "keyVaultUrl": z.string().describe(
    "URL pointing to the Azure Key Vault secret.",
  ).nullish(),
});

const AzureFilePropertiesInput = z.object({
  "identity": z.string().describe(
    "Resource ID of a managed identity to authenticate with Azure File, or System to use a system-assigned identity.",
  ).nullish(),
  "accountName": z.string().describe("Storage account name for azure file.")
    .nullish(),
  "accountKey": z.string().meta({ sensitive: true }).describe(
    "Storage account key for azure file.",
  ).nullish(),
  "accountKeyVaultProperties": SecretKeyVaultPropertiesInput.describe(
    "Storage account key stored as an Azure Key Vault secret.",
  ).nullish(),
  "accessMode": z.string().describe(
    "Access mode for storage Known values: ReadOnly, ReadWrite.",
  ).nullish(),
  "shareName": z.string().describe("Azure file share name.").nullish(),
});

const SmbStorageInput = z.object({
  "host": z.string().describe("The host name or IP address of the SMB server.")
    .nullish(),
  "shareName": z.string().describe("The path to the SMB shared folder.")
    .nullish(),
  "username": z.string().describe("The user to log on to the SMB server.")
    .nullish(),
  "domain": z.string().describe("The domain name for the user.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password for the user.",
  ).nullish(),
  "accessMode": z.string().describe(
    "Access mode for storage Known values: ReadOnly, ReadWrite.",
  ).nullish(),
});

const ConnectedEnvironmentStoragePropertiesInput = z.object({
  "azureFile": AzureFilePropertiesInput.describe("Azure file properties")
    .nullish(),
  "smb": SmbStorageInput.describe("SMB storage properties").nullish(),
});

const SecretKeyVaultPropertiesCreate: z.ZodType = z.object({
  "identity": z.string().nullish(),
  "keyVaultUrl": z.string().nullish(),
});

const AzureFilePropertiesCreate: z.ZodType = z.object({
  "identity": z.string().nullish(),
  "accountName": z.string().nullish(),
  "accountKey": z.string().nullish(),
  "accountKeyVaultProperties": SecretKeyVaultPropertiesCreate.nullish(),
  "accessMode": z.string().nullish(),
  "shareName": z.string().nullish(),
});

const SmbStorageCreate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "shareName": z.string().nullish(),
  "username": z.string().nullish(),
  "domain": z.string().nullish(),
  "password": z.string().nullish(),
  "accessMode": z.string().nullish(),
});

const ConnectedEnvironmentStoragePropertiesCreate: z.ZodType = z.object({
  "azureFile": AzureFilePropertiesCreate.nullish(),
  "smb": SmbStorageCreate.nullish(),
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

const SecretKeyVaultProperties = z.looseObject({
  "identity": z.string().describe(
    "Resource ID of a managed identity to authenticate with Azure Key Vault, or System to use a system-assigned identity.",
  ).nullish(),
  "keyVaultUrl": z.string().describe(
    "URL pointing to the Azure Key Vault secret.",
  ).nullish(),
});

const AzureFileProperties = z.looseObject({
  "identity": z.string().describe(
    "Resource ID of a managed identity to authenticate with Azure File, or System to use a system-assigned identity.",
  ).nullish(),
  "accountName": z.string().describe("Storage account name for azure file.")
    .nullish(),
  "accountKey": z.string().meta({ sensitive: true }).describe(
    "Storage account key for azure file.",
  ).nullish(),
  "accountKeyVaultProperties": SecretKeyVaultProperties.describe(
    "Storage account key stored as an Azure Key Vault secret.",
  ).nullish(),
  "accessMode": z.string().describe("Access mode for storage").nullish(),
  "shareName": z.string().describe("Azure file share name.").nullish(),
});

const SmbStorage = z.looseObject({
  "host": z.string().describe("The host name or IP address of the SMB server.")
    .nullish(),
  "shareName": z.string().describe("The path to the SMB shared folder.")
    .nullish(),
  "username": z.string().describe("The user to log on to the SMB server.")
    .nullish(),
  "domain": z.string().describe("The domain name for the user.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password for the user.",
  ).nullish(),
  "accessMode": z.string().describe("Access mode for storage").nullish(),
});

const ConnectedEnvironmentStorageProperties = z.looseObject({
  "provisioningState": z.string().describe("Provisioning state of the storage.")
    .nullish(),
  "deploymentErrors": z.string().describe(
    "Any errors that occurred during deployment or deployment validation",
  ).nullish(),
  "azureFile": AzureFileProperties.describe("Azure file properties").nullish(),
  "smb": SmbStorage.describe("SMB storage properties").nullish(),
});

const ConnectedEnvironmentStorage = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the storage.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ConnectedEnvironmentStorageProperties.describe(
    "Storage properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ConnectedEnvironmentStoragePropertiesCreate.nullish(),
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
  "connectedEnvironmentName": z.string().describe(
    "Path parameter connectedEnvironmentName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the connected-environment-storage (path parameter storageName).",
  ).optional(),
  "properties": ConnectedEnvironmentStoragePropertiesInput.describe(
    "Storage properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.App/connectedEnvironments/storages. Registered at `@swamp/azure/app/connected-environment-storage`. */
export const model = {
  type: "@swamp/azure/app/connected-environment-storage",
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
        "Microsoft.App/connectedEnvironments/storages as last read from Azure",
      schema: ConnectedEnvironmentStorage,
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
        "A connected-environment-storage found by list, named from its ARM ID",
      schema: ConnectedEnvironmentStorage,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the connected-environment-storage, or converge it to the definition (PUT is idempotent).",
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
      description: "Get storage for a connectedEnvironment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the connected-environment-storage is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete storage for a connectedEnvironment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List connected-environment-storage resources; each is stored as an item named from its ARM ID. Operations: list.",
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
