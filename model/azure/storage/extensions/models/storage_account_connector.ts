// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/storage/storage-account-connector
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Storage/storageAccounts/connectors.
 *
 * A Connector is a tracked ARM resource modeled as a sub-resource of a Storage Account.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/connectors/{connectorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/connectors/{connectorName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/connectors/{connectorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/connectors/{connectorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
    ],
  },
  "list:listByStorageAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/connectors",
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
    ],
  },
  "testExistingConnection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/connectors/{connectorName}/testExistingConnection",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "uniqueId",
        "wire": "uniqueId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Storage",
    "resourceType": "storageAccounts/connectors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/connectors/{connectorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "connectorName": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const StorageConnectorSourceInput = z.looseObject({
  "type": z.string().describe(
    'Type of the Storage Connector. Not mutable once the Storage Connector is created." Known values: DataShare.',
  ),
});

const StorageConnectorPropertiesInput = z.object({
  "state": z.string().describe(
    "State - Active or Inactive. Whether or not the Storage Connector should start as active (default: Active)\n(While set to false on the Storage Connector, all data plane requests using this Storage Connector fail, and this Storage Connector is not billed if it would be otherwise. Known values: Active, Inactive.",
  ).nullish(),
  "description": z.string().describe(
    "Arbitrary description of this Storage Connector. Max 250 characters.",
  ).nullish(),
  "testConnection": z.boolean().describe(
    "Test connection to backing data source before creating the storage connector.",
  ).nullish(),
  "dataSourceType": z.string().describe(
    "The type of backing data source for this Storage Connector. Known values: Azure_DataShare. Set at create; cannot change.",
  ),
  "source": StorageConnectorSourceInput.describe(
    "Information about how to communicate with and authenticate to the backing data store.",
  ),
});

const DataShareConnectionCreate: z.ZodType = z.object({
  "type": z.literal("DataShare"),
  "dataShareUri": z.string().nullish(),
});

const StorageConnectorConnectionCreate: z.ZodType = z.union([
  DataShareConnectionCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const ManagedIdentityAuthPropertiesCreate: z.ZodType = z.object({
  "type": z.literal("ManagedIdentity"),
  "identityResourceId": z.string().nullish(),
});

const StorageConnectorAuthPropertiesCreate: z.ZodType = z.union([
  ManagedIdentityAuthPropertiesCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const DataShareSourceCreate: z.ZodType = z.object({
  "type": z.literal("DataShare"),
  "connection": StorageConnectorConnectionCreate.nullish(),
  "authProperties": StorageConnectorAuthPropertiesCreate.nullish(),
});

const StorageConnectorSourceCreate: z.ZodType = z.union([
  DataShareSourceCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const StorageConnectorPropertiesCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "description": z.string().nullish(),
  "testConnection": z.boolean().nullish(),
  "dataSourceType": z.string().nullish(),
  "source": StorageConnectorSourceCreate.nullish(),
});

const ManagedIdentityAuthPropertiesUpdateUpdate: z.ZodType = z.object({
  "type": z.literal("ManagedIdentity"),
  "identityResourceId": z.string().nullish(),
});

const StorageConnectorAuthPropertiesUpdateUpdate: z.ZodType = z.union([
  ManagedIdentityAuthPropertiesUpdateUpdate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const DataShareSourceUpdateUpdate: z.ZodType = z.object({
  "type": z.literal("DataShare"),
  "authProperties": StorageConnectorAuthPropertiesUpdateUpdate.nullish(),
});

const StorageConnectorSourceUpdateUpdate: z.ZodType = z.union([
  DataShareSourceUpdateUpdate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const StorageConnectorPropertiesUpdateUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "description": z.string().nullish(),
  "testConnection": z.boolean().nullish(),
  "source": StorageConnectorSourceUpdateUpdate.nullish(),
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

const StorageConnectorSource = z.looseObject({
  "type": z.string().describe(
    'Type of the Storage Connector. Not mutable once the Storage Connector is created."',
  ).nullish(),
});

const StorageConnectorProperties = z.looseObject({
  "uniqueId": z.string().describe(
    "System-generated GUID identifier for the Storage Connector. Not a valid input parameter when creating.",
  ).nullish(),
  "state": z.string().describe(
    "State - Active or Inactive. Whether or not the Storage Connector should start as active (default: Active)\n(While set to false on the Storage Connector, all data plane requests using this Storage Connector fail, and this Storage Connector is not billed if it would be otherwise.",
  ).nullish(),
  "creationTime": z.string().describe(
    "System-generated creation time of the Storage Connector in ISO 8601 date-time format (YYYY-MM-DDTHH:mm:ssZ).\nNot a valid input parameter during creating.",
  ).nullish(),
  "description": z.string().describe(
    "Arbitrary description of this Storage Connector. Max 250 characters.",
  ).nullish(),
  "testConnection": z.boolean().describe(
    "Test connection to backing data source before creating the storage connector.",
  ).nullish(),
  "dataSourceType": z.string().describe(
    "The type of backing data source for this Storage Connector.",
  ).nullish(),
  "source": StorageConnectorSource.describe(
    "Information about how to communicate with and authenticate to the backing data store.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Represents the provisioning state of the storage connector.",
  ).nullish(),
});

const Connector = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Storage Connector.").nullish(),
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
  "properties": StorageConnectorProperties.describe(
    "The properties of the Storage Connector.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": StorageConnectorPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": StorageConnectorPropertiesUpdateUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the storage-account-connector (path parameter connectorName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "state": z.string().describe(
      "State - Active or Inactive. Whether or not the Storage Connector should start as active (default: Active)\n(While set to false on the Storage Connector, all data plane requests using this Storage Connector fail, and this Storage Connector is not billed if it would be otherwise. Known values: Active, Inactive.",
    ).nullish(),
    "description": z.string().describe(
      "Arbitrary description of this Storage Connector. Max 250 characters.",
    ).nullish(),
    "testConnection": z.boolean().describe(
      "Test connection to backing data source before creating the storage connector.",
    ).nullish(),
    "dataSourceType": z.string().describe(
      "The type of backing data source for this Storage Connector. Known values: Azure_DataShare. Set at create; cannot change.",
    ).nullish(),
    "source": z.looseObject({
      "type": z.union([z.string(), z.literal("DataShare")]).describe(
        'Type of the Storage Connector. Not mutable once the Storage Connector is created." Known values: DataShare.',
      ).nullish(),
      "connection": z.looseObject({
        "type": z.union([z.string(), z.literal("DataShare")]).describe(
          "Type of the connection. Controls the type of the connection object. Not mutable once the Storage Connector is created. Known values: DataShare.",
        ).nullish(),
        "dataShareUri": z.string().describe(
          "The URI of the backing DataShare. Must be in the format: azds://<region>:<DataShareName>:<DataShareIdentifier>",
        ).nullish(),
      }).describe(
        "Details for how to connect to the backing data store. Set at create; cannot change.",
      ).nullish(),
      "authProperties": z.looseObject({
        "type": z.union([z.string(), z.literal("ManagedIdentity")]).describe(
          "Type of the authentication properties. Controls the type of the authProperties object Known values: ManagedIdentity.",
        ).nullish(),
        "identityResourceId": z.string().describe(
          "ARM ResourceId of the managed identity that should be used to authenticate to the backing data source.",
        ).nullish(),
      }).describe("Details for how to authenticate to the backing data store.")
        .nullish(),
    }).describe(
      "Information about how to communicate with and authenticate to the backing data store.",
    ).nullish(),
  }).describe("The properties of the Storage Connector.").nullish(),
});

/** Swamp extension model for Microsoft.Storage/storageAccounts/connectors. Registered at `@swamp/azure/storage/storage-account-connector`. */
export const model = {
  type: "@swamp/azure/storage/storage-account-connector",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Storage/storageAccounts/connectors as last read from Azure",
      schema: Connector,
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
        "A storage-account-connector found by list, named from its ARM ID",
      schema: Connector,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-account-connector, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the specified Storage Connector.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-account-connector is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Storage Connector.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Storage Connector.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-account-connector resources; each is stored as an item named from its ARM ID. Operations: listByStorageAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByStorageAccount"]).default(
          "listByStorageAccount",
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
    "testExistingConnection": {
      description:
        "This method is used to verify that the connection to the backing data store works.",
      arguments: z.object({
        "uniqueId": z.string().describe(
          "The uniqueId of the storage connector as returned by the server.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testExistingConnection"],
          "testExistingConnection",
          args,
          true,
        ),
    },
  },
};
