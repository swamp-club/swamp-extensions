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

// Auto-generated extension model for @swamp/azure/iotoperationsmq/mq-data-lake-connector-topic-map
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperationsMQ/mq/dataLakeConnector/topicMap.
 *
 * MQ dataLakeConnector/topicMap resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/dataLakeConnector/{dataLakeConnectorName}/topicMap/{topicMapName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/dataLakeConnector/{dataLakeConnectorName}/topicMap/{topicMapName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/dataLakeConnector/{dataLakeConnectorName}/topicMap/{topicMapName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/dataLakeConnector/{dataLakeConnectorName}/topicMap/{topicMapName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "list:listByDataLakeConnectorResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/dataLakeConnector/{dataLakeConnectorName}/topicMap",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperationsMQ",
    "resourceType": "mq/dataLakeConnector/topicMap",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/dataLakeConnector/{dataLakeConnectorName}/topicMap/{topicMapName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "mqName": "mqName",
      "dataLakeConnectorName": "dataLakeConnectorName",
      "topicMapName": "name",
    },
    "knownApiVersions": [
      "2023-10-04-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DeltaTableSchemaInput = z.object({
  "format": z.string().describe(
    "Delta table format supported. Known values: boolean, int8, int16, int32, uInt8, uInt16, uInt32, uInt64, float16, float32, float64, date32, date64, binary, utf8.",
  ),
  "mapping": z.string().describe("Delta table schema mapping."),
  "name": z.string().describe("Delta table schema name."),
  "optional": z.boolean().describe("Delta table schema optional."),
});

const DeltaTableInput = z.object({
  "schema": z.array(DeltaTableSchemaInput).describe("Schema list supported."),
  "tableName": z.string().describe("Delta table name."),
  "tablePath": z.string().describe("Delta table path.").nullish(),
});

const DataLakeConnectorMapInput = z.object({
  "allowedLatencySecs": z.number().int().describe(
    "Allowed latency for transferring data.",
  ),
  "clientId": z.string().describe("Client Id to use."),
  "maxMessagesPerBatch": z.number().int().describe(
    "Maximum messages to send per Batch.",
  ),
  "messagePayloadType": z.string().describe("Message payload type."),
  "mqttSourceTopic": z.string().describe("Mqtt source topic."),
  "qos": z.number().int().describe("Quality of Service.").nullish(),
  "table": DeltaTableInput.describe("Delta table properties to use."),
});

const ExtendedLocationPropertyInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const DeltaTableSchemaCreate: z.ZodType = z.object({
  "format": z.string().nullish(),
  "mapping": z.string().nullish(),
  "name": z.string().nullish(),
  "optional": z.boolean().nullish(),
});

const DeltaTableCreate: z.ZodType = z.object({
  "schema": z.array(DeltaTableSchemaCreate).nullish(),
  "tableName": z.string().nullish(),
  "tablePath": z.string().nullish(),
});

const DataLakeConnectorMapCreate: z.ZodType = z.object({
  "allowedLatencySecs": z.number().int().nullish(),
  "clientId": z.string().nullish(),
  "maxMessagesPerBatch": z.number().int().nullish(),
  "messagePayloadType": z.string().nullish(),
  "mqttSourceTopic": z.string().nullish(),
  "qos": z.number().int().nullish(),
  "table": DeltaTableCreate.nullish(),
});

const DataLakeConnectorTopicMapPropertiesCreate: z.ZodType = z.object({
  "dataLakeConnectorRef": z.string().nullish(),
  "mapping": DataLakeConnectorMapCreate.nullish(),
});

const ExtendedLocationPropertyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const DeltaTableSchemaUpdate: z.ZodType = z.object({
  "format": z.string().nullish(),
  "mapping": z.string().nullish(),
  "name": z.string().nullish(),
  "optional": z.boolean().nullish(),
});

const DeltaTableUpdate: z.ZodType = z.object({
  "schema": z.array(DeltaTableSchemaUpdate).nullish(),
  "tableName": z.string().nullish(),
  "tablePath": z.string().nullish(),
});

const DataLakeConnectorMapUpdate: z.ZodType = z.object({
  "allowedLatencySecs": z.number().int().nullish(),
  "clientId": z.string().nullish(),
  "maxMessagesPerBatch": z.number().int().nullish(),
  "messagePayloadType": z.string().nullish(),
  "mqttSourceTopic": z.string().nullish(),
  "qos": z.number().int().nullish(),
  "table": DeltaTableUpdate.nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "dataLakeConnectorRef": z.string().nullish(),
  "mapping": DataLakeConnectorMapUpdate.nullish(),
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

const DeltaTableSchema = z.looseObject({
  "format": z.string().describe("Delta table format supported.").nullish(),
  "mapping": z.string().describe("Delta table schema mapping.").nullish(),
  "name": z.string().describe("Delta table schema name.").nullish(),
  "optional": z.boolean().describe("Delta table schema optional.").nullish(),
});

const DeltaTable = z.looseObject({
  "schema": z.array(DeltaTableSchema).describe("Schema list supported.")
    .nullish(),
  "tableName": z.string().describe("Delta table name.").nullish(),
  "tablePath": z.string().describe("Delta table path.").nullish(),
});

const DataLakeConnectorMap = z.looseObject({
  "allowedLatencySecs": z.number().int().describe(
    "Allowed latency for transferring data.",
  ).nullish(),
  "clientId": z.string().describe("Client Id to use.").nullish(),
  "maxMessagesPerBatch": z.number().int().describe(
    "Maximum messages to send per Batch.",
  ).nullish(),
  "messagePayloadType": z.string().describe("Message payload type.").nullish(),
  "mqttSourceTopic": z.string().describe("Mqtt source topic.").nullish(),
  "qos": z.number().int().describe("Quality of Service.").nullish(),
  "table": DeltaTable.describe("Delta table properties to use.").nullish(),
});

const DataLakeConnectorTopicMapProperties = z.looseObject({
  "dataLakeConnectorRef": z.string().describe("DataLake Connector CRD to use.")
    .nullish(),
  "mapping": DataLakeConnectorMap.describe("TopicMap for DataLake connector.")
    .nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
});

const ExtendedLocationProperty = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const DataLakeTopicMapResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of MQ dataLakeConnector/topicMap resource")
    .nullish(),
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
  "properties": DataLakeConnectorTopicMapProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationProperty.describe("Extended Location")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DataLakeConnectorTopicMapPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationPropertyCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "extendedLocation"];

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
  "mqName": z.string().describe("Path parameter mqName.").optional(),
  "dataLakeConnectorName": z.string().describe(
    "Path parameter dataLakeConnectorName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the mq-data-lake-connector-topic-map (path parameter topicMapName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "dataLakeConnectorRef": z.string().describe(
      "DataLake Connector CRD to use.",
    ).nullish(),
    "mapping": DataLakeConnectorMapInput.describe(
      "TopicMap for DataLake connector.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationPropertyInput.describe(
    "Extended Location Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperationsMQ/mq/dataLakeConnector/topicMap. Registered at `@swamp/azure/iotoperationsmq/mq-data-lake-connector-topic-map`. */
export const model = {
  type: "@swamp/azure/iotoperationsmq/mq-data-lake-connector-topic-map",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, mqName, dataLakeConnectorName, name, tags, location, properties, extendedLocation",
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
        "Microsoft.IoTOperationsMQ/mq/dataLakeConnector/topicMap as last read from Azure",
      schema: DataLakeTopicMapResource,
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
        "A mq-data-lake-connector-topic-map found by list, named from its ARM ID",
      schema: DataLakeTopicMapResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the mq-data-lake-connector-topic-map, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a DataLakeTopicMapResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the mq-data-lake-connector-topic-map is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a DataLakeTopicMapResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a DataLakeTopicMapResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List mq-data-lake-connector-topic-map resources; each is stored as an item named from its ARM ID. Operations: listByDataLakeConnectorResource.",
      arguments: z.object({
        listOperation: z.enum(["listByDataLakeConnectorResource"]).default(
          "listByDataLakeConnectorResource",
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
