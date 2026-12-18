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

// Auto-generated extension model for @swamp/azure/kusto/cluster-database-data-connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Kusto/clusters/databases/dataConnections.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
    ],
  },
  "list:listByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Kusto",
    "resourceType": "clusters/databases/dataConnections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "databaseName": "databaseName",
      "dataConnectionName": "name",
    },
    "knownApiVersions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const CosmosDbDataConnectionPropertiesInput = z.object({
  "tableName": z.string().describe(
    "The case-sensitive name of the existing target table in your cluster. Retrieved data is ingested into this table.",
  ),
  "mappingRuleName": z.string().describe(
    "The name of an existing mapping rule to use when ingesting the retrieved data.",
  ).nullish(),
  "managedIdentityResourceId": z.string().describe(
    "The resource ID of a managed system or user-assigned identity. The identity is used to authenticate with Cosmos DB.",
  ),
  "cosmosDbAccountResourceId": z.string().describe(
    "The resource ID of the Cosmos DB account used to create the data connection.",
  ),
  "cosmosDbDatabase": z.string().describe(
    "The name of an existing database in the Cosmos DB account.",
  ),
  "cosmosDbContainer": z.string().describe(
    "The name of an existing container in the Cosmos DB database.",
  ),
  "retrievalStartDate": z.string().describe(
    "Optional. If defined, the data connection retrieves Cosmos DB documents created or updated after the specified retrieval start date.",
  ).nullish(),
});

const CosmosDbDataConnectionPropertiesCreate: z.ZodType = z.object({
  "tableName": z.string().nullish(),
  "mappingRuleName": z.string().nullish(),
  "managedIdentityResourceId": z.string().nullish(),
  "cosmosDbAccountResourceId": z.string().nullish(),
  "cosmosDbDatabase": z.string().nullish(),
  "cosmosDbContainer": z.string().nullish(),
  "retrievalStartDate": z.string().nullish(),
});

const EventGridConnectionPropertiesCreate: z.ZodType = z.object({
  "storageAccountResourceId": z.string().nullish(),
  "eventGridResourceId": z.string().nullish(),
  "eventHubResourceId": z.string().nullish(),
  "consumerGroup": z.string().nullish(),
  "tableName": z.string().nullish(),
  "mappingRuleName": z.string().nullish(),
  "dataFormat": z.string().nullish(),
  "ignoreFirstRecord": z.boolean().nullish(),
  "blobStorageEventType": z.string().nullish(),
  "managedIdentityResourceId": z.string().nullish(),
  "databaseRouting": z.string().nullish(),
});

const EventGridConnectionWithManagedIdentityPropertiesCreate: z.ZodType = z
  .object({
    "storageAccountResourceIdForManagedIdentity": z.string().nullish(),
    "eventHubResourceIdForManagedIdentity": z.string().nullish(),
    "eventGridResourceId": z.string().nullish(),
    "consumerGroup": z.string().nullish(),
    "tableName": z.string().nullish(),
    "mappingRuleName": z.string().nullish(),
    "dataFormat": z.string().nullish(),
    "ignoreFirstRecord": z.boolean().nullish(),
    "blobStorageEventType": z.string().nullish(),
    "managedIdentityResourceId": z.string().nullish(),
    "databaseRouting": z.string().nullish(),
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
  "databaseRouting": z.string().nullish(),
  "retrievalStartDate": z.string().nullish(),
});

const EventHubConnectionWithManagedIdentityPropertiesCreate: z.ZodType = z
  .object({
    "eventHubResourceIdForManagedIdentity": z.string().nullish(),
    "consumerGroup": z.string().nullish(),
    "tableName": z.string().nullish(),
    "mappingRuleName": z.string().nullish(),
    "dataFormat": z.string().nullish(),
    "eventSystemProperties": z.array(z.string()).nullish(),
    "compression": z.string().nullish(),
    "managedIdentityResourceId": z.string().nullish(),
    "databaseRouting": z.string().nullish(),
    "retrievalStartDate": z.string().nullish(),
  });

const IotHubConnectionPropertiesCreate: z.ZodType = z.object({
  "iotHubResourceId": z.string().nullish(),
  "consumerGroup": z.string().nullish(),
  "tableName": z.string().nullish(),
  "mappingRuleName": z.string().nullish(),
  "dataFormat": z.string().nullish(),
  "eventSystemProperties": z.array(z.string()).nullish(),
  "sharedAccessPolicyName": z.string().nullish(),
  "databaseRouting": z.string().nullish(),
  "retrievalStartDate": z.string().nullish(),
});

const CosmosDbDataConnectionPropertiesUpdate: z.ZodType = z.object({
  "tableName": z.string().nullish(),
  "mappingRuleName": z.string().nullish(),
  "managedIdentityResourceId": z.string().nullish(),
  "cosmosDbAccountResourceId": z.string().nullish(),
  "cosmosDbDatabase": z.string().nullish(),
  "cosmosDbContainer": z.string().nullish(),
  "retrievalStartDate": z.string().nullish(),
});

const EventGridConnectionPropertiesUpdate: z.ZodType = z.object({
  "storageAccountResourceId": z.string().nullish(),
  "eventGridResourceId": z.string().nullish(),
  "eventHubResourceId": z.string().nullish(),
  "consumerGroup": z.string().nullish(),
  "tableName": z.string().nullish(),
  "mappingRuleName": z.string().nullish(),
  "dataFormat": z.string().nullish(),
  "ignoreFirstRecord": z.boolean().nullish(),
  "blobStorageEventType": z.string().nullish(),
  "managedIdentityResourceId": z.string().nullish(),
  "databaseRouting": z.string().nullish(),
});

const EventGridConnectionWithManagedIdentityPropertiesUpdate: z.ZodType = z
  .object({
    "storageAccountResourceIdForManagedIdentity": z.string().nullish(),
    "eventHubResourceIdForManagedIdentity": z.string().nullish(),
    "eventGridResourceId": z.string().nullish(),
    "consumerGroup": z.string().nullish(),
    "tableName": z.string().nullish(),
    "mappingRuleName": z.string().nullish(),
    "dataFormat": z.string().nullish(),
    "ignoreFirstRecord": z.boolean().nullish(),
    "blobStorageEventType": z.string().nullish(),
    "managedIdentityResourceId": z.string().nullish(),
    "databaseRouting": z.string().nullish(),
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
  "databaseRouting": z.string().nullish(),
  "retrievalStartDate": z.string().nullish(),
});

const EventHubConnectionWithManagedIdentityPropertiesUpdate: z.ZodType = z
  .object({
    "eventHubResourceIdForManagedIdentity": z.string().nullish(),
    "consumerGroup": z.string().nullish(),
    "tableName": z.string().nullish(),
    "mappingRuleName": z.string().nullish(),
    "dataFormat": z.string().nullish(),
    "eventSystemProperties": z.array(z.string()).nullish(),
    "compression": z.string().nullish(),
    "managedIdentityResourceId": z.string().nullish(),
    "databaseRouting": z.string().nullish(),
    "retrievalStartDate": z.string().nullish(),
  });

const IotHubConnectionPropertiesUpdate: z.ZodType = z.object({
  "iotHubResourceId": z.string().nullish(),
  "consumerGroup": z.string().nullish(),
  "tableName": z.string().nullish(),
  "mappingRuleName": z.string().nullish(),
  "dataFormat": z.string().nullish(),
  "eventSystemProperties": z.array(z.string()).nullish(),
  "sharedAccessPolicyName": z.string().nullish(),
  "databaseRouting": z.string().nullish(),
  "retrievalStartDate": z.string().nullish(),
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
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "kind": z.string().describe("Kind of the endpoint for the data connection")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.union([
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("CosmosDb"),
    "properties": CosmosDbDataConnectionPropertiesCreate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("EventGrid"),
    "properties": EventGridConnectionPropertiesCreate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("EventGridWithManagedIdentity"),
    "properties": EventGridConnectionWithManagedIdentityPropertiesCreate
      .nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("EventHub"),
    "properties": EventHubConnectionPropertiesCreate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("EventHubWithManagedIdentity"),
    "properties": EventHubConnectionWithManagedIdentityPropertiesCreate
      .nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("IotHub"),
    "properties": IotHubConnectionPropertiesCreate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.string().nullish(),
  }),
]);

const UpdateBodySchema: z.ZodType = z.union([
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("CosmosDb"),
    "properties": CosmosDbDataConnectionPropertiesUpdate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("EventGrid"),
    "properties": EventGridConnectionPropertiesUpdate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("EventGridWithManagedIdentity"),
    "properties": EventGridConnectionWithManagedIdentityPropertiesUpdate
      .nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("EventHub"),
    "properties": EventHubConnectionPropertiesUpdate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("EventHubWithManagedIdentity"),
    "properties": EventHubConnectionWithManagedIdentityPropertiesUpdate
      .nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "kind": z.literal("IotHub"),
    "properties": IotHubConnectionPropertiesUpdate.nullish(),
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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "databaseName": z.string().describe("Path parameter databaseName.")
    .optional(),
  "name": z.string().describe(
    "Name of the cluster-database-data-connection (path parameter dataConnectionName).",
  ).optional(),
  "location": z.string().describe("Resource location.").nullish(),
  "kind": z.string().describe(
    "Kind of the endpoint for the data connection Known values: EventHub, EventGrid, IotHub, CosmosDb, EventHubWithManagedIdentity, EventGridWithManagedIdentity.",
  ).nullish(),
  "properties": z.object({
    "tableName": z.string().describe(
      "The case-sensitive name of the existing target table in your cluster. Retrieved data is ingested into this table.",
    ).nullish(),
    "mappingRuleName": z.string().describe(
      "The name of an existing mapping rule to use when ingesting the retrieved data.",
    ).nullish(),
    "managedIdentityResourceId": z.string().describe(
      "The resource ID of a managed system or user-assigned identity. The identity is used to authenticate with Cosmos DB.",
    ).nullish(),
    "cosmosDbAccountResourceId": z.string().describe(
      "The resource ID of the Cosmos DB account used to create the data connection.",
    ).nullish(),
    "cosmosDbDatabase": z.string().describe(
      "The name of an existing database in the Cosmos DB account.",
    ).nullish(),
    "cosmosDbContainer": z.string().describe(
      "The name of an existing container in the Cosmos DB database.",
    ).nullish(),
    "retrievalStartDate": z.string().describe(
      "Optional. If defined, the data connection retrieves Cosmos DB documents created or updated after the specified retrieval start date.",
    ).nullish(),
    "storageAccountResourceId": z.string().describe(
      "The resource ID of the storage account where the data resides.",
    ).nullish(),
    "eventGridResourceId": z.string().describe(
      "The resource ID of the event grid that is subscribed to the storage account events.",
    ).nullish(),
    "eventHubResourceId": z.string().describe(
      "The resource ID where the event grid is configured to send events.",
    ).nullish(),
    "consumerGroup": z.string().describe("The event hub consumer group.")
      .nullish(),
    "dataFormat": z.string().describe(
      "The data format of the message. Optionally the data format can be added to each message. Known values: MULTIJSON, JSON, CSV, TSV, SCSV, SOHSV, PSV, TXT, RAW, SINGLEJSON, AVRO, TSVE, PARQUET, ORC, APACHEAVRO, W3CLOGFILE, AZMONSTREAM.",
    ).nullish(),
    "ignoreFirstRecord": z.boolean().describe(
      "A Boolean value that, if set to true, indicates that ingestion should ignore the first record of every file",
    ).nullish(),
    "blobStorageEventType": z.string().describe(
      "The name of blob storage event type to process. Known values: Microsoft.Storage.BlobCreated, Microsoft.Storage.BlobRenamed.",
    ).nullish(),
    "databaseRouting": z.string().describe(
      "Indication for database routing information from the data connection, by default only database routing information is allowed Known values: Single, Multi.",
    ).nullish(),
    "storageAccountResourceIdForManagedIdentity": z.string().describe(
      "The resource ID of the storage account where the data resides.",
    ).nullish(),
    "eventHubResourceIdForManagedIdentity": z.string().describe(
      "The resource ID of the event hub that is subscribed to the storage account events.",
    ).nullish(),
    "eventSystemProperties": z.array(z.string()).describe(
      "System properties of the event hub",
    ).nullish(),
    "compression": z.string().describe(
      "The compression type Known values: None, GZip.",
    ).nullish(),
    "iotHubResourceId": z.string().describe(
      "The resource ID of the Iot hub to be used to create a data connection.",
    ).nullish(),
    "sharedAccessPolicyName": z.string().describe(
      "The name of the share access policy",
    ).nullish(),
  }).describe("The properties of the CosmosDb data connection.").nullish(),
});

/** Swamp extension model for Microsoft.Kusto/clusters/databases/dataConnections. Registered at `@swamp/azure/kusto/cluster-database-data-connection`. */
export const model = {
  type: "@swamp/azure/kusto/cluster-database-data-connection",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Kusto/clusters/databases/dataConnections as last read from Azure",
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
        "A cluster-database-data-connection found by list, named from its ARM ID",
      schema: DataConnection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-database-data-connection, or converge it to the definition (PUT is idempotent).",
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
        "Refresh stored state from Azure; records notFound when the cluster-database-data-connection is gone.",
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
        "List cluster-database-data-connection resources; each is stored as an item named from its ARM ID. Operations: listByDatabase.",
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
