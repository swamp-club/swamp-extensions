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

// Auto-generated extension model for @swamp/azure/synapse/workspace-kusto-pool-database-data-connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Synapse/workspaces/kustoPools/databases/dataConnections.
 *
 * Returns a data connection.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/databases/{databaseName}/dataConnections/{dataConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/databases/{databaseName}/dataConnections/{dataConnectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/databases/{databaseName}/dataConnections/{dataConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/databases/{databaseName}/dataConnections/{dataConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "list:listByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/databases/{databaseName}/dataConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Synapse",
    "resourceType": "workspaces/kustoPools/databases/dataConnections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/databases/{databaseName}/dataConnections/{dataConnectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "kustoPoolName": "kustoPoolName",
      "databaseName": "databaseName",
      "dataConnectionName": "name",
    },
    "knownApiVersions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const EventHubConnectionPropertiesInput = z.object({
  "eventHubResourceId": z.string().describe(
    "The resource ID of the event hub to be used to create a data connection.",
  ),
  "consumerGroup": z.string().describe("The event hub consumer group."),
  "tableName": z.string().describe(
    "The table where the data should be ingested. Optionally the table information can be added to each message.",
  ).nullish(),
  "mappingRuleName": z.string().describe(
    "The mapping rule to be used to ingest the data. Optionally the mapping information can be added to each message.",
  ).nullish(),
  "dataFormat": z.string().describe(
    "The data format of the message. Optionally the data format can be added to each message. Known values: MULTIJSON, JSON, CSV, TSV, SCSV, SOHSV, PSV, TXT, RAW, SINGLEJSON, AVRO, TSVE, PARQUET, ORC, APACHEAVRO, W3CLOGFILE.",
  ).nullish(),
  "eventSystemProperties": z.array(z.string()).describe(
    "System properties of the event hub",
  ).nullish(),
  "compression": z.string().describe(
    "The event hub messages compression type Known values: None, GZip.",
  ).nullish(),
  "managedIdentityResourceId": z.string().describe(
    "The resource ID of a managed identity (system or user assigned) to be used to authenticate with event hub.",
  ).nullish(),
});

const EventHubConnectionPropertiesCreate: z.ZodType = z.object({
  "eventHubResourceId": z.string().nullish(),
  "consumerGroup": z.string().nullish(),
  "tableName": z.string().nullish(),
  "mappingRuleName": z.string().nullish(),
  "dataFormat": z.string().nullish(),
  "eventSystemProperties": z.array(z.string()).nullish(),
  "compression": z.string().nullish(),
  "managedIdentityResourceId": z.string().nullish(),
});

const IotHubConnectionPropertiesCreate: z.ZodType = z.object({
  "iotHubResourceId": z.string().nullish(),
  "consumerGroup": z.string().nullish(),
  "tableName": z.string().nullish(),
  "mappingRuleName": z.string().nullish(),
  "dataFormat": z.string().nullish(),
  "eventSystemProperties": z.array(z.string()).nullish(),
  "sharedAccessPolicyName": z.string().nullish(),
});

const EventGridConnectionPropertiesCreate: z.ZodType = z.object({
  "storageAccountResourceId": z.string().nullish(),
  "eventHubResourceId": z.string().nullish(),
  "consumerGroup": z.string().nullish(),
  "tableName": z.string().nullish(),
  "mappingRuleName": z.string().nullish(),
  "dataFormat": z.string().nullish(),
  "ignoreFirstRecord": z.boolean().nullish(),
  "blobStorageEventType": z.string().nullish(),
});

const EventHubConnectionPropertiesUpdate: z.ZodType = z.object({
  "eventHubResourceId": z.string().nullish(),
  "consumerGroup": z.string().nullish(),
  "tableName": z.string().nullish(),
  "mappingRuleName": z.string().nullish(),
  "dataFormat": z.string().nullish(),
  "eventSystemProperties": z.array(z.string()).nullish(),
  "compression": z.string().nullish(),
  "managedIdentityResourceId": z.string().nullish(),
});

const IotHubConnectionPropertiesUpdate: z.ZodType = z.object({
  "iotHubResourceId": z.string().nullish(),
  "consumerGroup": z.string().nullish(),
  "tableName": z.string().nullish(),
  "mappingRuleName": z.string().nullish(),
  "dataFormat": z.string().nullish(),
  "eventSystemProperties": z.array(z.string()).nullish(),
  "sharedAccessPolicyName": z.string().nullish(),
});

const EventGridConnectionPropertiesUpdate: z.ZodType = z.object({
  "storageAccountResourceId": z.string().nullish(),
  "eventHubResourceId": z.string().nullish(),
  "consumerGroup": z.string().nullish(),
  "tableName": z.string().nullish(),
  "mappingRuleName": z.string().nullish(),
  "dataFormat": z.string().nullish(),
  "ignoreFirstRecord": z.boolean().nullish(),
  "blobStorageEventType": z.string().nullish(),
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

const DataConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "kind": z.string().describe("Kind of the endpoint for the data connection")
    .nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.union([
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("EventHub"),
    "properties": EventHubConnectionPropertiesCreate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("IotHub"),
    "properties": IotHubConnectionPropertiesCreate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("EventGrid"),
    "properties": EventGridConnectionPropertiesCreate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.string().nullish(),
  }),
]);

const UpdateBodySchema: z.ZodType = z.union([
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("EventHub"),
    "properties": EventHubConnectionPropertiesUpdate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("IotHub"),
    "properties": IotHubConnectionPropertiesUpdate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("EventGrid"),
    "properties": EventGridConnectionPropertiesUpdate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.string().nullish(),
  }),
]);

const REQUIRED: string[] = ["kind"];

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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "kustoPoolName": z.string().describe("Path parameter kustoPoolName.")
    .optional(),
  "databaseName": z.string().describe("Path parameter databaseName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-kusto-pool-database-data-connection (path parameter dataConnectionName).",
  ).optional(),
  "location": z.string().describe("Resource location.").nullish(),
  "kind": z.string().describe(
    "Kind of the endpoint for the data connection Known values: EventHub, EventGrid, IotHub.",
  ).nullish(),
  "properties": z.object({
    "eventHubResourceId": z.string().describe(
      "The resource ID of the event hub to be used to create a data connection.",
    ).nullish(),
    "consumerGroup": z.string().describe("The event hub consumer group.")
      .nullish(),
    "tableName": z.string().describe(
      "The table where the data should be ingested. Optionally the table information can be added to each message.",
    ).nullish(),
    "mappingRuleName": z.string().describe(
      "The mapping rule to be used to ingest the data. Optionally the mapping information can be added to each message.",
    ).nullish(),
    "dataFormat": z.string().describe(
      "The data format of the message. Optionally the data format can be added to each message. Known values: MULTIJSON, JSON, CSV, TSV, SCSV, SOHSV, PSV, TXT, RAW, SINGLEJSON, AVRO, TSVE, PARQUET, ORC, APACHEAVRO, W3CLOGFILE.",
    ).nullish(),
    "eventSystemProperties": z.array(z.string()).describe(
      "System properties of the event hub",
    ).nullish(),
    "compression": z.string().describe(
      "The event hub messages compression type Known values: None, GZip.",
    ).nullish(),
    "managedIdentityResourceId": z.string().describe(
      "The resource ID of a managed identity (system or user assigned) to be used to authenticate with event hub.",
    ).nullish(),
    "iotHubResourceId": z.string().describe(
      "The resource ID of the Iot hub to be used to create a data connection.",
    ).nullish(),
    "sharedAccessPolicyName": z.string().describe(
      "The name of the share access policy",
    ).nullish(),
    "storageAccountResourceId": z.string().describe(
      "The resource ID of the storage account where the data resides.",
    ).nullish(),
    "ignoreFirstRecord": z.boolean().describe(
      "A Boolean value that, if set to true, indicates that ingestion should ignore the first record of every file",
    ).nullish(),
    "blobStorageEventType": z.string().describe(
      "The name of blob storage event type to process. Known values: Microsoft.Storage.BlobCreated, Microsoft.Storage.BlobRenamed.",
    ).nullish(),
  }).describe("The Event Hub data connection properties to validate.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Synapse/workspaces/kustoPools/databases/dataConnections. Registered at `@swamp/azure/synapse/workspace-kusto-pool-database-data-connection`. */
export const model = {
  type: "@swamp/azure/synapse/workspace-kusto-pool-database-data-connection",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Synapse/workspaces/kustoPools/databases/dataConnections as last read from Azure",
      schema: DataConnection,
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
        "A workspace-kusto-pool-database-data-connection found by list, named from its ARM ID",
      schema: DataConnection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-kusto-pool-database-data-connection, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns a data connection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-kusto-pool-database-data-connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a data connection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the data connection with the given name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-kusto-pool-database-data-connection resources; each is stored as an item named from its ARM ID. Operations: listByDatabase.",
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
