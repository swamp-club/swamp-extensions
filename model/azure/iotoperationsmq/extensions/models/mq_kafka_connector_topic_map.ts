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

// Auto-generated extension model for @swamp/azure/iotoperationsmq/mq-kafka-connector-topic-map
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperationsMQ/mq/kafkaConnector/topicMap.
 *
 * MQ kafkaConnector/topicMap resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/kafkaConnector/{kafkaConnectorName}/topicMap/{topicMapName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/kafkaConnector/{kafkaConnectorName}/topicMap/{topicMapName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/kafkaConnector/{kafkaConnectorName}/topicMap/{topicMapName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/kafkaConnector/{kafkaConnectorName}/topicMap/{topicMapName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "list:listByKafkaConnectorResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/kafkaConnector/{kafkaConnectorName}/topicMap",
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
    "resourceType": "mq/kafkaConnector/topicMap",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/kafkaConnector/{kafkaConnectorName}/topicMap/{topicMapName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "mqName": "mqName",
      "kafkaConnectorName": "kafkaConnectorName",
      "topicMapName": "name",
    },
    "knownApiVersions": [
      "2023-10-04-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const KafkaTopicMapBatchingInput = z.object({
  "enabled": z.boolean().describe("The setting to enable or disable batching.")
    .nullish(),
  "latencyMs": z.number().int().describe("The latency of message batching.")
    .nullish(),
  "maxBytes": z.number().int().describe("The maximum bytes to send in a batch.")
    .nullish(),
  "maxMessages": z.number().int().describe(
    "The maximum messages to send in a batch.",
  ).nullish(),
});

const KafkaToMqttRoutesInput = z.object({
  "consumerGroupId": z.string().describe("The consumer group id to use.")
    .nullish(),
  "kafkaTopic": z.string().describe("The kafka topic to pull from."),
  "mqttTopic": z.string().describe("The mqtt topic to publish to."),
  "name": z.string().describe("The name of the route."),
  "qos": z.number().int().describe("The qos to use for mqtt.").nullish(),
});

const KafkaSharedSubscriptionPropertiesInput = z.object({
  "groupMinimumShareNumber": z.number().int().describe(
    "The minimum number to use in a group for subscription.",
  ),
  "groupName": z.string().describe("The name of the shared subscription."),
});

const MqttToKafkaRoutesInput = z.object({
  "kafkaAcks": z.string().describe(
    "The kafka acks to use. Known values: zero, one, all.",
  ),
  "kafkaTopic": z.string().describe("The kafka topic to publish to."),
  "mqttTopic": z.string().describe("The mqtt topic to pull from."),
  "name": z.string().describe("The name of the route."),
  "qos": z.number().int().describe("The qos to use for mqtt.").nullish(),
  "sharedSubscription": KafkaSharedSubscriptionPropertiesInput.describe(
    "The properties for shared subscription.",
  ).nullish(),
});

const KafkaRoutesInput = z.object({
  "kafkaToMqtt": KafkaToMqttRoutesInput.describe("Kafka to Mqtt route.")
    .nullish(),
  "mqttToKafka": MqttToKafkaRoutesInput.describe("Mqtt to Kafka route.")
    .nullish(),
});

const ExtendedLocationPropertyInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const KafkaTopicMapBatchingCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "latencyMs": z.number().int().nullish(),
  "maxBytes": z.number().int().nullish(),
  "maxMessages": z.number().int().nullish(),
});

const KafkaToMqttRoutesCreate: z.ZodType = z.object({
  "consumerGroupId": z.string().nullish(),
  "kafkaTopic": z.string().nullish(),
  "mqttTopic": z.string().nullish(),
  "name": z.string().nullish(),
  "qos": z.number().int().nullish(),
});

const KafkaSharedSubscriptionPropertiesCreate: z.ZodType = z.object({
  "groupMinimumShareNumber": z.number().int().nullish(),
  "groupName": z.string().nullish(),
});

const MqttToKafkaRoutesCreate: z.ZodType = z.object({
  "kafkaAcks": z.string().nullish(),
  "kafkaTopic": z.string().nullish(),
  "mqttTopic": z.string().nullish(),
  "name": z.string().nullish(),
  "qos": z.number().int().nullish(),
  "sharedSubscription": KafkaSharedSubscriptionPropertiesCreate.nullish(),
});

const KafkaRoutesCreate: z.ZodType = z.object({
  "kafkaToMqtt": KafkaToMqttRoutesCreate.nullish(),
  "mqttToKafka": MqttToKafkaRoutesCreate.nullish(),
});

const KafkaTopicMapPropertiesCreate: z.ZodType = z.object({
  "batching": KafkaTopicMapBatchingCreate.nullish(),
  "compression": z.string().nullish(),
  "copyMqttProperties": z.string().nullish(),
  "kafkaConnectorRef": z.string().nullish(),
  "partitionKeyProperty": z.string().nullish(),
  "partitionStrategy": z.string().nullish(),
  "routes": z.array(KafkaRoutesCreate).nullish(),
});

const ExtendedLocationPropertyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const KafkaTopicMapBatchingUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "latencyMs": z.number().int().nullish(),
  "maxBytes": z.number().int().nullish(),
  "maxMessages": z.number().int().nullish(),
});

const KafkaToMqttRoutesUpdate: z.ZodType = z.object({
  "consumerGroupId": z.string().nullish(),
  "kafkaTopic": z.string().nullish(),
  "mqttTopic": z.string().nullish(),
  "name": z.string().nullish(),
  "qos": z.number().int().nullish(),
});

const KafkaSharedSubscriptionPropertiesUpdate: z.ZodType = z.object({
  "groupMinimumShareNumber": z.number().int().nullish(),
  "groupName": z.string().nullish(),
});

const MqttToKafkaRoutesUpdate: z.ZodType = z.object({
  "kafkaAcks": z.string().nullish(),
  "kafkaTopic": z.string().nullish(),
  "mqttTopic": z.string().nullish(),
  "name": z.string().nullish(),
  "qos": z.number().int().nullish(),
  "sharedSubscription": KafkaSharedSubscriptionPropertiesUpdate.nullish(),
});

const KafkaRoutesUpdate: z.ZodType = z.object({
  "kafkaToMqtt": KafkaToMqttRoutesUpdate.nullish(),
  "mqttToKafka": MqttToKafkaRoutesUpdate.nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "batching": KafkaTopicMapBatchingUpdate.nullish(),
  "compression": z.string().nullish(),
  "copyMqttProperties": z.string().nullish(),
  "kafkaConnectorRef": z.string().nullish(),
  "partitionKeyProperty": z.string().nullish(),
  "partitionStrategy": z.string().nullish(),
  "routes": z.array(KafkaRoutesUpdate).nullish(),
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

const KafkaTopicMapBatching = z.looseObject({
  "enabled": z.boolean().describe("The setting to enable or disable batching.")
    .nullish(),
  "latencyMs": z.number().int().describe("The latency of message batching.")
    .nullish(),
  "maxBytes": z.number().int().describe("The maximum bytes to send in a batch.")
    .nullish(),
  "maxMessages": z.number().int().describe(
    "The maximum messages to send in a batch.",
  ).nullish(),
});

const KafkaToMqttRoutes = z.looseObject({
  "consumerGroupId": z.string().describe("The consumer group id to use.")
    .nullish(),
  "kafkaTopic": z.string().describe("The kafka topic to pull from.").nullish(),
  "mqttTopic": z.string().describe("The mqtt topic to publish to.").nullish(),
  "name": z.string().describe("The name of the route.").nullish(),
  "qos": z.number().int().describe("The qos to use for mqtt.").nullish(),
});

const KafkaSharedSubscriptionProperties = z.looseObject({
  "groupMinimumShareNumber": z.number().int().describe(
    "The minimum number to use in a group for subscription.",
  ).nullish(),
  "groupName": z.string().describe("The name of the shared subscription.")
    .nullish(),
});

const MqttToKafkaRoutes = z.looseObject({
  "kafkaAcks": z.string().describe("The kafka acks to use.").nullish(),
  "kafkaTopic": z.string().describe("The kafka topic to publish to.").nullish(),
  "mqttTopic": z.string().describe("The mqtt topic to pull from.").nullish(),
  "name": z.string().describe("The name of the route.").nullish(),
  "qos": z.number().int().describe("The qos to use for mqtt.").nullish(),
  "sharedSubscription": KafkaSharedSubscriptionProperties.describe(
    "The properties for shared subscription.",
  ).nullish(),
});

const KafkaRoutes = z.looseObject({
  "kafkaToMqtt": KafkaToMqttRoutes.describe("Kafka to Mqtt route.").nullish(),
  "mqttToKafka": MqttToKafkaRoutes.describe("Mqtt to Kafka route.").nullish(),
});

const KafkaTopicMapProperties = z.looseObject({
  "batching": KafkaTopicMapBatching.describe(
    "The batching settings for kafka messages.",
  ).nullish(),
  "compression": z.string().describe(
    "The compression to use for kafka messages.",
  ).nullish(),
  "copyMqttProperties": z.string().describe("The flag to copy Mqtt properties.")
    .nullish(),
  "kafkaConnectorRef": z.string().describe(
    "The kafkaConnector CRD it refers to.",
  ).nullish(),
  "partitionKeyProperty": z.string().describe("The partition to use for Kafka.")
    .nullish(),
  "partitionStrategy": z.string().describe(
    "The partition strategy to use for Kafka.",
  ).nullish(),
  "routes": z.array(KafkaRoutes).describe(
    "The route details for Kafka connector.",
  ).nullish(),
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

const KafkaTopicMapResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of MQ kafka/topicMap resource").nullish(),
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
  "properties": KafkaTopicMapProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationProperty.describe("Extended Location")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": KafkaTopicMapPropertiesCreate.nullish(),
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
  "kafkaConnectorName": z.string().describe(
    "Path parameter kafkaConnectorName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the mq-kafka-connector-topic-map (path parameter topicMapName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "batching": KafkaTopicMapBatchingInput.describe(
      "The batching settings for kafka messages.",
    ).nullish(),
    "compression": z.string().describe(
      "The compression to use for kafka messages. Known values: none, gzip, snappy, lz4.",
    ).nullish(),
    "copyMqttProperties": z.string().describe(
      "The flag to copy Mqtt properties.",
    ).nullish(),
    "kafkaConnectorRef": z.string().describe(
      "The kafkaConnector CRD it refers to.",
    ).nullish(),
    "partitionKeyProperty": z.string().describe(
      "The partition to use for Kafka.",
    ).nullish(),
    "partitionStrategy": z.string().describe(
      "The partition strategy to use for Kafka. Known values: default, static, topic, property.",
    ).nullish(),
    "routes": z.array(KafkaRoutesInput).describe(
      "The route details for Kafka connector.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationPropertyInput.describe(
    "Extended Location Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperationsMQ/mq/kafkaConnector/topicMap. Registered at `@swamp/azure/iotoperationsmq/mq-kafka-connector-topic-map`. */
export const model = {
  type: "@swamp/azure/iotoperationsmq/mq-kafka-connector-topic-map",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, mqName, kafkaConnectorName, name, tags, location, properties, extendedLocation",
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
        "Microsoft.IoTOperationsMQ/mq/kafkaConnector/topicMap as last read from Azure",
      schema: KafkaTopicMapResource,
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
        "A mq-kafka-connector-topic-map found by list, named from its ARM ID",
      schema: KafkaTopicMapResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the mq-kafka-connector-topic-map, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a KafkaTopicMapResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the mq-kafka-connector-topic-map is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a KafkaTopicMapResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a KafkaTopicMapResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List mq-kafka-connector-topic-map resources; each is stored as an item named from its ARM ID. Operations: listByKafkaConnectorResource.",
      arguments: z.object({
        listOperation: z.enum(["listByKafkaConnectorResource"]).default(
          "listByKafkaConnectorResource",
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
