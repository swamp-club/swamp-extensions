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

// Auto-generated extension model for @swamp/azure/servicebus/namespace-queue
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceBus/namespaces/queues.
 *
 * Description of queue Resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/queues/{queueName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
      "2015-08-01",
      "2014-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/queues/{queueName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
      "2015-08-01",
      "2014-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/queues/{queueName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
      "2015-08-01",
      "2014-09-01",
    ],
  },
  "list:listByNamespace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/queues",
    "lro": false,
    "query": [
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
      "2015-08-01",
      "2014-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ServiceBus",
    "resourceType": "namespaces/queues",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/queues/{queueName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "namespaceName",
      "queueName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
      "2015-08-01",
      "2014-09-01",
    ],
    "fieldVersions": [
      [
        "properties.maxMessageSizeInKilobytes",
        "2021-11-01",
        null,
      ],
      [
        "properties.forwardTo",
        "2017-04-01",
        null,
      ],
      [
        "properties.forwardDeadLetteredMessagesTo",
        "2017-04-01",
        null,
      ],
      [
        "properties.userMetadata",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SBQueuePropertiesInput = z.object({
  "lockDuration": z.string().describe(
    "ISO 8601 timespan duration of a peek-lock; that is, the amount of time that the message is locked for other receivers. The maximum value for LockDuration is 5 minutes; the default value is 1 minute.",
  ).nullish(),
  "maxSizeInMegabytes": z.number().int().describe(
    "The maximum size of the queue in megabytes, which is the size of memory allocated for the queue. Default is 1024.",
  ).nullish(),
  "maxMessageSizeInKilobytes": z.number().int().describe(
    "Maximum size (in KB) of the message payload that can be accepted by the queue. This property is only used in Premium today and default is 1024.",
  ).nullish(),
  "requiresDuplicateDetection": z.boolean().describe(
    "A value indicating if this queue requires duplicate detection.",
  ).nullish(),
  "requiresSession": z.boolean().describe(
    "A value that indicates whether the queue supports the concept of sessions.",
  ).nullish(),
  "defaultMessageTimeToLive": z.string().describe(
    "ISO 8601 default message timespan to live value. This is the duration after which the message expires, starting from when the message is sent to Service Bus. This is the default value used when TimeToLive is not set on a message itself.",
  ).nullish(),
  "deadLetteringOnMessageExpiration": z.boolean().describe(
    "A value that indicates whether this queue has dead letter support when a message expires.",
  ).nullish(),
  "duplicateDetectionHistoryTimeWindow": z.string().describe(
    "ISO 8601 timeSpan structure that defines the duration of the duplicate detection history. The default value is 10 minutes.",
  ).nullish(),
  "maxDeliveryCount": z.number().int().describe(
    "The maximum delivery count. A message is automatically deadlettered after this number of deliveries. default value is 10.",
  ).nullish(),
  "status": z.enum([
    "Active",
    "Disabled",
    "Restoring",
    "SendDisabled",
    "ReceiveDisabled",
    "Creating",
    "Deleting",
    "Renaming",
    "Unknown",
  ]).describe(
    "Enumerates the possible values for the status of a messaging entity.",
  ).nullish(),
  "enableBatchedOperations": z.boolean().describe(
    "Value that indicates whether server-side batched operations are enabled.",
  ).nullish(),
  "autoDeleteOnIdle": z.string().describe(
    "ISO 8061 timeSpan idle interval after which the queue is automatically deleted. The minimum duration is 5 minutes.",
  ).nullish(),
  "enablePartitioning": z.boolean().describe(
    "A value that indicates whether the queue is to be partitioned across multiple message brokers.",
  ).nullish(),
  "enableExpress": z.boolean().describe(
    "A value that indicates whether Express Entities are enabled. An express queue holds a message in memory temporarily before writing it to persistent storage.",
  ).nullish(),
  "forwardTo": z.string().describe("Queue/Topic name to forward the messages")
    .nullish(),
  "forwardDeadLetteredMessagesTo": z.string().describe(
    "Queue/Topic name to forward the Dead Letter message",
  ).nullish(),
  "userMetadata": z.string().describe("Gets and Sets Metadata of User.")
    .nullish(),
});

const SBQueuePropertiesCreate: z.ZodType = z.object({
  "lockDuration": z.string().nullish(),
  "maxSizeInMegabytes": z.number().int().nullish(),
  "maxMessageSizeInKilobytes": z.number().int().nullish(),
  "requiresDuplicateDetection": z.boolean().nullish(),
  "requiresSession": z.boolean().nullish(),
  "defaultMessageTimeToLive": z.string().nullish(),
  "deadLetteringOnMessageExpiration": z.boolean().nullish(),
  "duplicateDetectionHistoryTimeWindow": z.string().nullish(),
  "maxDeliveryCount": z.number().int().nullish(),
  "status": z.string().nullish(),
  "enableBatchedOperations": z.boolean().nullish(),
  "autoDeleteOnIdle": z.string().nullish(),
  "enablePartitioning": z.boolean().nullish(),
  "enableExpress": z.boolean().nullish(),
  "forwardTo": z.string().nullish(),
  "forwardDeadLetteredMessagesTo": z.string().nullish(),
  "userMetadata": z.string().nullish(),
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

const MessageCountDetails = z.looseObject({
  "activeMessageCount": z.number().int().describe(
    "Number of active messages in the queue, topic, or subscription.",
  ).nullish(),
  "deadLetterMessageCount": z.number().int().describe(
    "Number of messages that are dead lettered.",
  ).nullish(),
  "scheduledMessageCount": z.number().int().describe(
    "Number of scheduled messages.",
  ).nullish(),
  "transferMessageCount": z.number().int().describe(
    "Number of messages transferred to another queue, topic, or subscription.",
  ).nullish(),
  "transferDeadLetterMessageCount": z.number().int().describe(
    "Number of messages transferred into dead letters.",
  ).nullish(),
});

const SBQueueProperties = z.looseObject({
  "countDetails": MessageCountDetails.describe("Message Count Details.")
    .nullish(),
  "createdAt": z.string().describe("The exact time the message was created.")
    .nullish(),
  "updatedAt": z.string().describe("The exact time the message was updated.")
    .nullish(),
  "accessedAt": z.string().describe(
    "Last time a message was sent, or the last time there was a receive request to this queue.",
  ).nullish(),
  "sizeInBytes": z.number().int().describe("The size of the queue, in bytes.")
    .nullish(),
  "messageCount": z.number().int().describe(
    "The number of messages in the queue.",
  ).nullish(),
  "lockDuration": z.string().describe(
    "ISO 8601 timespan duration of a peek-lock; that is, the amount of time that the message is locked for other receivers. The maximum value for LockDuration is 5 minutes; the default value is 1 minute.",
  ).nullish(),
  "maxSizeInMegabytes": z.number().int().describe(
    "The maximum size of the queue in megabytes, which is the size of memory allocated for the queue. Default is 1024.",
  ).nullish(),
  "maxMessageSizeInKilobytes": z.number().int().describe(
    "Maximum size (in KB) of the message payload that can be accepted by the queue. This property is only used in Premium today and default is 1024.",
  ).nullish(),
  "requiresDuplicateDetection": z.boolean().describe(
    "A value indicating if this queue requires duplicate detection.",
  ).nullish(),
  "requiresSession": z.boolean().describe(
    "A value that indicates whether the queue supports the concept of sessions.",
  ).nullish(),
  "defaultMessageTimeToLive": z.string().describe(
    "ISO 8601 default message timespan to live value. This is the duration after which the message expires, starting from when the message is sent to Service Bus. This is the default value used when TimeToLive is not set on a message itself.",
  ).nullish(),
  "deadLetteringOnMessageExpiration": z.boolean().describe(
    "A value that indicates whether this queue has dead letter support when a message expires.",
  ).nullish(),
  "duplicateDetectionHistoryTimeWindow": z.string().describe(
    "ISO 8601 timeSpan structure that defines the duration of the duplicate detection history. The default value is 10 minutes.",
  ).nullish(),
  "maxDeliveryCount": z.number().int().describe(
    "The maximum delivery count. A message is automatically deadlettered after this number of deliveries. default value is 10.",
  ).nullish(),
  "status": z.string().describe(
    "Enumerates the possible values for the status of a messaging entity.",
  ).nullish(),
  "enableBatchedOperations": z.boolean().describe(
    "Value that indicates whether server-side batched operations are enabled.",
  ).nullish(),
  "autoDeleteOnIdle": z.string().describe(
    "ISO 8061 timeSpan idle interval after which the queue is automatically deleted. The minimum duration is 5 minutes.",
  ).nullish(),
  "enablePartitioning": z.boolean().describe(
    "A value that indicates whether the queue is to be partitioned across multiple message brokers.",
  ).nullish(),
  "enableExpress": z.boolean().describe(
    "A value that indicates whether Express Entities are enabled. An express queue holds a message in memory temporarily before writing it to persistent storage.",
  ).nullish(),
  "forwardTo": z.string().describe("Queue/Topic name to forward the messages")
    .nullish(),
  "forwardDeadLetteredMessagesTo": z.string().describe(
    "Queue/Topic name to forward the Dead Letter message",
  ).nullish(),
  "userMetadata": z.string().describe("Gets and Sets Metadata of User.")
    .nullish(),
});

const SBQueue = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The queue name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SBQueueProperties.describe("Queue Properties").nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SBQueuePropertiesCreate.nullish(),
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
  "namespaceName": z.string().describe("Path parameter namespaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the namespace-queue (path parameter queueName).",
  ).optional(),
  "properties": SBQueuePropertiesInput.describe("Queue Properties").nullish(),
});

/** Swamp extension model for Microsoft.ServiceBus/namespaces/queues. Registered at `@swamp/azure/servicebus/namespace-queue`. */
export const model = {
  type: "@swamp/azure/servicebus/namespace-queue",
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
        "Microsoft.ServiceBus/namespaces/queues as last read from Azure",
      schema: SBQueue,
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
      description: "A namespace-queue found by list, named from its ARM ID",
      schema: SBQueue,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the namespace-queue, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns a description for the specified queue.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the namespace-queue is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes a queue from the specified namespace in a resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List namespace-queue resources; each is stored as an item named from its ARM ID. Operations: listByNamespace.",
      arguments: z.object({
        listOperation: z.enum(["listByNamespace"]).default("listByNamespace")
          .describe("Which list operation to call"),
        "$skip": z.number().int().describe(
          "Skip is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skip parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N usageDetails.",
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
