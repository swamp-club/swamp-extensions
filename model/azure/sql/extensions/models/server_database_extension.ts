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

// Auto-generated extension model for @swamp/azure/sql/server-database-extension
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/servers/databases/extensions.
 *
 * An Extension operation result resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/extensions/{extensionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2014-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/extensions/{extensionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2014-04-01",
    ],
  },
  "list:listByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/extensions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2014-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "servers/databases/extensions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/extensions/{extensionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "serverName",
      "databaseName": "databaseName",
      "extensionName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2014-04-01",
    ],
    "fieldVersions": [
      [
        "properties.databaseEdition",
        "2021-11-01",
        null,
      ],
      [
        "properties.serviceObjectiveName",
        "2021-11-01",
        null,
      ],
      [
        "properties.maxSizeBytes",
        "2021-11-01",
        null,
      ],
      [
        "properties.networkIsolation",
        "2021-11-01",
        null,
      ],
      [
        "properties.networkIsolation.storageAccountResourceId",
        "2021-11-01",
        null,
      ],
      [
        "properties.networkIsolation.sqlServerResourceId",
        "2021-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NetworkIsolationSettingsInput = z.object({
  "storageAccountResourceId": z.string().describe(
    "The resource id for the storage account used to store BACPAC file. If set, private endpoint connection will be created for the storage account. Must match storage account used for StorageUri parameter. Set at create; cannot change.",
  ).nullish(),
  "sqlServerResourceId": z.string().describe(
    "The resource id for the SQL server which is the target of this request. If set, private endpoint connection will be created for the SQL server. Must match server which is target of the operation. Set at create; cannot change.",
  ).nullish(),
});

const DatabaseExtensionsPropertiesInput = z.object({
  "operationMode": z.string().describe(
    "Operation mode of the operation: Import, Export, or PolybaseImport. Known values: PolybaseImport, Import, Export. Set at create; cannot change.",
  ),
  "storageKeyType": z.string().describe(
    "Storage key type: StorageAccessKey, SharedAccessKey or ManagedIdentity. Known values: SharedAccessKey, StorageAccessKey, ManagedIdentity. Set at create; cannot change.",
  ),
  "storageKey": z.string().describe(
    "Storage key for the storage account. If StorageKeyType is ManagedIdentity, this field should specify the Managed Identity's resource ID. Set at create; cannot change.",
  ),
  "storageUri": z.string().describe(
    "Storage Uri for the storage account. Set at create; cannot change.",
  ),
  "administratorLogin": z.string().describe(
    "Administrator login name. If AuthenticationType is ManagedIdentity, this field should specify the Managed Identity's resource ID. Set at create; cannot change.",
  ).nullish(),
  "administratorLoginPassword": z.string().meta({ sensitive: true }).describe(
    "Administrator login password. If AuthenticationType is ManagedIdentity, this field should not be specified. Set at create; cannot change.",
  ).nullish(),
  "authenticationType": z.string().describe(
    "Authentication type used to access the SQL: Sql, ADPassword or ManagedIdentity. Set at create; cannot change.",
  ).nullish(),
  "databaseEdition": z.string().describe(
    "Database edition for the newly created database in the case of an import operation. Set at create; cannot change.",
  ).nullish(),
  "serviceObjectiveName": z.string().describe(
    "Database service level objective for the newly created database in the case of an import operation. Set at create; cannot change.",
  ).nullish(),
  "maxSizeBytes": z.string().describe(
    "Database max size in bytes for the newly created database in the case of an import operation. Set at create; cannot change.",
  ).nullish(),
  "networkIsolation": NetworkIsolationSettingsInput.describe(
    "Optional resource information to enable network isolation for request. Set at create; cannot change.",
  ).nullish(),
});

const NetworkIsolationSettingsCreate: z.ZodType = z.object({
  "storageAccountResourceId": z.string().nullish(),
  "sqlServerResourceId": z.string().nullish(),
});

const DatabaseExtensionsPropertiesCreate: z.ZodType = z.object({
  "operationMode": z.string().nullish(),
  "storageKeyType": z.string().nullish(),
  "storageKey": z.string().nullish(),
  "storageUri": z.string().nullish(),
  "administratorLogin": z.string().nullish(),
  "administratorLoginPassword": z.string().nullish(),
  "authenticationType": z.string().nullish(),
  "databaseEdition": z.string().nullish(),
  "serviceObjectiveName": z.string().nullish(),
  "maxSizeBytes": z.string().nullish(),
  "networkIsolation": NetworkIsolationSettingsCreate.nullish(),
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

const PrivateEndpointConnectionRequestStatus = z.looseObject({
  "privateLinkServiceId": z.string().describe(
    "Resource id for which the private endpoint is created.",
  ).nullish(),
  "privateEndpointConnectionName": z.string().describe(
    "The connection name for the private endpoint.",
  ).nullish(),
  "status": z.string().describe("Status of this private endpoint connection.")
    .nullish(),
});

const ImportExportExtensionsOperationResultProperties = z.looseObject({
  "requestId": z.string().describe("Request Id.").nullish(),
  "requestType": z.string().describe("Request type.").nullish(),
  "lastModifiedTime": z.string().describe("Last modified time.").nullish(),
  "serverName": z.string().describe("Server name.").nullish(),
  "databaseName": z.string().describe("Database name.").nullish(),
  "status": z.string().describe("Operation status.").nullish(),
  "errorMessage": z.string().describe("Error message.").nullish(),
  "queuedTime": z.string().describe("Queued time.").nullish(),
  "blobUri": z.string().describe("Blob URI.").nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionRequestStatus)
    .describe(
      "Gets the status of private endpoints associated with this request.",
    ).nullish(),
});

const ImportExportExtensionsOperationResult = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ImportExportExtensionsOperationResultProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DatabaseExtensionsPropertiesCreate.nullish(),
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
  "serverName": z.string().describe("Path parameter serverName.").optional(),
  "databaseName": z.string().describe("Path parameter databaseName.")
    .optional(),
  "name": z.string().describe(
    "Name of the server-database-extension (path parameter extensionName).",
  ).optional(),
  "properties": DatabaseExtensionsPropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Sql/servers/databases/extensions. Registered at `@swamp/azure/sql/server-database-extension`. */
export const model = {
  type: "@swamp/azure/sql/server-database-extension",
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
        "Microsoft.Sql/servers/databases/extensions as last read from Azure",
      schema: ImportExportExtensionsOperationResult,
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
        "A server-database-extension found by list, named from its ARM ID",
      schema: ImportExportExtensionsOperationResult,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the server-database-extension, or converge it to the definition (PUT is idempotent).",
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
        "Gets a database extension. This will return resource not found as it is not supported.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the server-database-extension is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List server-database-extension resources; each is stored as an item named from its ARM ID. Operations: listByDatabase.",
      arguments: z.object({
        listOperation: z.enum(["listByDatabase"]).default("listByDatabase")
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
