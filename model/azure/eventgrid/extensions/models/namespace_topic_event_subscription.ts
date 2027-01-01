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

// Auto-generated extension model for @swamp/azure/eventgrid/namespace-topic-event-subscription
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventGrid/namespaces/topics/eventSubscriptions.
 *
 * Event Subscription.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/topics/{topicName}/eventSubscriptions/{eventSubscriptionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/topics/{topicName}/eventSubscriptions/{eventSubscriptionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/topics/{topicName}/eventSubscriptions/{eventSubscriptionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/topics/{topicName}/eventSubscriptions/{eventSubscriptionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "list:listByNamespaceTopic": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/topics/{topicName}/eventSubscriptions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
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
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "getDeliveryAttributes": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/topics/{topicName}/eventSubscriptions/{eventSubscriptionName}/getDeliveryAttributes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
    ],
  },
  "getFullUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/topics/{topicName}/eventSubscriptions/{eventSubscriptionName}/getFullUrl",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventGrid",
    "resourceType": "namespaces/topics/eventSubscriptions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/topics/{topicName}/eventSubscriptions/{eventSubscriptionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "namespaceName",
      "topicName": "topicName",
      "eventSubscriptionName": "name",
    },
    "knownApiVersions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-11-15-preview",
        null,
      ],
      [
        "properties",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.deliveryMode",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.queue",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.queue.receiveLockDurationInSeconds",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.queue.maxDeliveryCount",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.queue.deadLetterDestinationWithResourceIdentity",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.queue.deadLetterDestinationWithResourceIdentity.identity",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.queue.deadLetterDestinationWithResourceIdentity.identity.type",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.queue.deadLetterDestinationWithResourceIdentity.identity.userAssignedIdentity",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.queue.deadLetterDestinationWithResourceIdentity.identity.federatedIdentityCredentialInfo",
        "2024-12-15-preview",
        null,
      ],
      [
        "properties.deliveryConfiguration.queue.deadLetterDestinationWithResourceIdentity.identity.federatedIdentityCredentialInfo.federatedClientId",
        "2024-12-15-preview",
        null,
      ],
      [
        "properties.deliveryConfiguration.queue.deadLetterDestinationWithResourceIdentity.deadLetterDestination",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.queue.deadLetterDestinationWithResourceIdentity.deadLetterDestination.endpointType",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.queue.eventTimeToLive",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.push",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.maxDeliveryCount",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.eventTimeToLive",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.deadLetterDestinationWithResourceIdentity",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.deadLetterDestinationWithResourceIdentity.identity",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.deadLetterDestinationWithResourceIdentity.identity.type",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.deadLetterDestinationWithResourceIdentity.identity.userAssignedIdentity",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.deadLetterDestinationWithResourceIdentity.identity.federatedIdentityCredentialInfo",
        "2024-12-15-preview",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.deadLetterDestinationWithResourceIdentity.identity.federatedIdentityCredentialInfo.federatedClientId",
        "2024-12-15-preview",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.deadLetterDestinationWithResourceIdentity.deadLetterDestination",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.deadLetterDestinationWithResourceIdentity.deadLetterDestination.endpointType",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.deliveryWithResourceIdentity",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.deliveryWithResourceIdentity.identity",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.deliveryWithResourceIdentity.identity.type",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.deliveryWithResourceIdentity.identity.userAssignedIdentity",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.deliveryWithResourceIdentity.identity.federatedIdentityCredentialInfo",
        "2024-12-15-preview",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.deliveryWithResourceIdentity.identity.federatedIdentityCredentialInfo.federatedClientId",
        "2024-12-15-preview",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.deliveryWithResourceIdentity.destination",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.deliveryWithResourceIdentity.destination.endpointType",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.destination",
        "2025-02-15",
        null,
      ],
      [
        "properties.deliveryConfiguration.push.destination.endpointType",
        "2025-02-15",
        null,
      ],
      [
        "properties.eventDeliverySchema",
        "2025-02-15",
        null,
      ],
      [
        "properties.filtersConfiguration",
        "2025-02-15",
        null,
      ],
      [
        "properties.filtersConfiguration.includedEventTypes",
        "2025-02-15",
        null,
      ],
      [
        "properties.filtersConfiguration.filters",
        "2025-02-15",
        null,
      ],
      [
        "properties.filtersConfiguration.filters[].operatorType",
        "2025-02-15",
        null,
      ],
      [
        "properties.filtersConfiguration.filters[].key",
        "2025-02-15",
        null,
      ],
      [
        "properties.expirationTimeUtc",
        "2025-02-15",
        null,
      ],
      [
        "properties.tags",
        "2024-12-15-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const FederatedIdentityCredentialInfoInput = z.object({
  "federatedClientId": z.string().describe(
    "The Multi-Tenant Microsoft Entra ID Application where the Federated Identity Credential (FIC) is associated with.",
  ),
});

const EventSubscriptionIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity used. Can be either 'SystemAssigned' or 'UserAssigned'. Known values: SystemAssigned, UserAssigned.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "The user identity associated with the resource.",
  ).nullish(),
  "federatedIdentityCredentialInfo": FederatedIdentityCredentialInfoInput
    .describe(
      "The details of the Federated Identity Credential (FIC) used with the resource delivery.",
    ).nullish(),
});

const DeadLetterDestinationInput = z.looseObject({
  "endpointType": z.string().describe(
    "Type of the endpoint for the dead letter destination Known values: StorageBlob.",
  ),
});

const DeadLetterWithResourceIdentityInput = z.object({
  "identity": EventSubscriptionIdentityInput.describe(
    "The identity to use when dead-lettering events.",
  ).nullish(),
  "deadLetterDestination": DeadLetterDestinationInput.describe(
    "Information about the destination where events have to be delivered for the event subscription.\nUses the managed identity setup on the parent resource (namely, topic or domain) to acquire the authentication tokens being used during dead-lettering.",
  ).nullish(),
});

const QueueInfoInput = z.object({
  "receiveLockDurationInSeconds": z.number().int().describe(
    "Maximum period in seconds in which once the message is in received (by the client) state and waiting to be accepted, released or rejected.\nIf this time elapsed after a message has been received by the client and not transitioned into accepted (not processed), released or rejected,\nthe message is available for redelivery. This is an optional field, where default is 60 seconds, minimum is 60 seconds and maximum is 300 seconds.",
  ).nullish(),
  "maxDeliveryCount": z.number().int().describe(
    "The maximum delivery count of the events.",
  ).nullish(),
  "deadLetterDestinationWithResourceIdentity":
    DeadLetterWithResourceIdentityInput.describe(
      "The dead letter destination of the event subscription. Any event that cannot be delivered to its' destination is sent to the dead letter destination.\nUses the managed identity setup on the parent resource (namely, topic) to acquire the authentication tokens being used during delivery / dead-lettering.",
    ).nullish(),
  "eventTimeToLive": z.string().describe(
    "Time span duration in ISO 8601 format that determines how long messages are available to the subscription from the time the message was published.\nThis duration value is expressed using the following format: \\'P(n)Y(n)M(n)DT(n)H(n)M(n)S\\', where:\n- (n) is replaced by the value of each time element that follows the (n).\n- P is the duration (or Period) designator and is always placed at the beginning of the duration.\n- Y is the year designator, and it follows the value for the number of years.\n- M is the month designator, and it follows the value for the number of months.\n- W is the week designator, and it follows the value for the number of weeks.\n- D is the day designator, and it follows the value for the number of days.\n- T is the time designator, and it precedes the time components.\n- H is the hour designator, and it follows the value for the number of hours.\n- M is the minute designator, and it follows the value for the number of minutes.\n- S is the second designator, and it follows the value for the number of seconds.\nThis duration value cannot be set greater than the topic’s EventRetentionInDays. It is is an optional field where its minimum value is 1 minute, and its maximum is determined\nby topic’s EventRetentionInDays value. The followings are examples of valid values:\n- \\'P0DT23H12M\\' or \\'PT23H12M\\': for duration of 23 hours and 12 minutes.\n- \\'P1D\\' or \\'P1DT0H0M0S\\': for duration of 1 day.",
  ).nullish(),
});

const EventSubscriptionDestinationInput = z.looseObject({
  "endpointType": z.string().describe(
    "Type of the endpoint for the event subscription destination. Known values: WebHook, EventHub, StorageQueue, HybridConnection, ServiceBusQueue, ServiceBusTopic, AzureFunction, PartnerDestination, MonitorAlert, NamespaceTopic.",
  ),
});

const DeliveryWithResourceIdentityInput = z.object({
  "identity": EventSubscriptionIdentityInput.describe(
    "The identity to use when delivering events.",
  ).nullish(),
  "destination": EventSubscriptionDestinationInput.describe(
    "Information about the destination where events have to be delivered for the event subscription.\nUses the managed identity setup on the parent resource (namely, topic or domain) to acquire the authentication tokens being used during delivery.",
  ).nullish(),
});

const PushInfoInput = z.object({
  "maxDeliveryCount": z.number().int().describe(
    "The maximum delivery count of the events.",
  ).nullish(),
  "eventTimeToLive": z.string().describe(
    "Time span duration in ISO 8601 format that determines how long messages are available to the subscription from the time the message was published.\nThis duration value is expressed using the following format: \\'P(n)Y(n)M(n)DT(n)H(n)M(n)S\\', where:\n- (n) is replaced by the value of each time element that follows the (n).\n- P is the duration (or Period) designator and is always placed at the beginning of the duration.\n- Y is the year designator, and it follows the value for the number of years.\n- M is the month designator, and it follows the value for the number of months.\n- W is the week designator, and it follows the value for the number of weeks.\n- D is the day designator, and it follows the value for the number of days.\n- T is the time designator, and it precedes the time components.\n- H is the hour designator, and it follows the value for the number of hours.\n- M is the minute designator, and it follows the value for the number of minutes.\n- S is the second designator, and it follows the value for the number of seconds.\nThis duration value cannot be set greater than the topic’s EventRetentionInDays. It is is an optional field where its minimum value is 1 minute, and its maximum is determined\nby topic’s EventRetentionInDays value. The followings are examples of valid values:\n- \\'P0DT23H12M\\' or \\'PT23H12M\\': for duration of 23 hours and 12 minutes.\n- \\'P1D\\' or \\'P1DT0H0M0S\\': for duration of 1 day.",
  ).nullish(),
  "deadLetterDestinationWithResourceIdentity":
    DeadLetterWithResourceIdentityInput.describe(
      "The dead letter destination of the event subscription. Any event that cannot be delivered to its' destination is sent to the dead letter destination.\nUses the managed identity setup on the parent resource (namely, namespace) to acquire the authentication tokens being used during dead-lettering.",
    ).nullish(),
  "deliveryWithResourceIdentity": DeliveryWithResourceIdentityInput.describe(
    "Information about the destination where events have to be delivered for the event subscription.\nUses the managed identity setup on the parent resource (namely, topic or domain) to acquire the authentication tokens being used during delivery.",
  ).nullish(),
  "destination": EventSubscriptionDestinationInput.describe(
    "Information about the destination where events have to be delivered for the event subscription.\nUses Azure Event Grid's identity to acquire the authentication tokens being used during delivery.",
  ).nullish(),
});

const DeliveryConfigurationInput = z.object({
  "deliveryMode": z.string().describe(
    "Delivery mode of the event subscription. Known values: Queue, Push.",
  ).nullish(),
  "queue": QueueInfoInput.describe(
    "This property should be populated when deliveryMode is queue and represents information about the queue subscription.",
  ).nullish(),
  "push": PushInfoInput.describe(
    "This property should be populated when deliveryMode is push and represents information about the push subscription.",
  ).nullish(),
});

const FilterInput = z.looseObject({
  "operatorType": z.string().describe(
    "The operator type used for filtering, e.g., NumberIn, StringContains, BoolEquals and others. Known values: NumberIn, NumberNotIn, NumberLessThan, NumberGreaterThan, NumberLessThanOrEquals, NumberGreaterThanOrEquals, BoolEquals, StringIn, StringNotIn, StringBeginsWith, StringEndsWith, StringContains, NumberInRange, NumberNotInRange, StringNotBeginsWith, StringNotEndsWith, StringNotContains, IsNullOrUndefined, IsNotNull.",
  ),
  "key": z.string().describe(
    "The field/property in the event based on which you want to filter.",
  ).nullish(),
});

const FiltersConfigurationInput = z.object({
  "includedEventTypes": z.array(z.string()).describe(
    "A list of applicable event types that need to be part of the event subscription. If it is desired to subscribe to all default event types, set the IncludedEventTypes to null.",
  ).nullish(),
  "filters": z.array(FilterInput).describe(
    "An array of filters that are used for filtering event subscriptions.",
  ).nullish(),
});

const FederatedIdentityCredentialInfoCreate: z.ZodType = z.object({
  "federatedClientId": z.string().nullish(),
});

const EventSubscriptionIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
  "federatedIdentityCredentialInfo": FederatedIdentityCredentialInfoCreate
    .nullish(),
});

const StorageBlobDeadLetterDestinationPropertiesCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "blobContainerName": z.string().nullish(),
});

const StorageBlobDeadLetterDestinationCreate: z.ZodType = z.object({
  "endpointType": z.literal("StorageBlob"),
  "properties": StorageBlobDeadLetterDestinationPropertiesCreate.nullish(),
});

const DeadLetterDestinationCreate: z.ZodType = z.union([
  StorageBlobDeadLetterDestinationCreate,
  z.object({
    "endpointType": z.string().nullish(),
  }),
]);

const DeadLetterWithResourceIdentityCreate: z.ZodType = z.object({
  "identity": EventSubscriptionIdentityCreate.nullish(),
  "deadLetterDestination": DeadLetterDestinationCreate.nullish(),
});

const QueueInfoCreate: z.ZodType = z.object({
  "receiveLockDurationInSeconds": z.number().int().nullish(),
  "maxDeliveryCount": z.number().int().nullish(),
  "deadLetterDestinationWithResourceIdentity":
    DeadLetterWithResourceIdentityCreate.nullish(),
  "eventTimeToLive": z.string().nullish(),
});

const StaticDeliveryAttributeMappingPropertiesCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "isSecret": z.boolean().nullish(),
});

const StaticDeliveryAttributeMappingCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.literal("Static"),
  "properties": StaticDeliveryAttributeMappingPropertiesCreate.nullish(),
});

const DynamicDeliveryAttributeMappingPropertiesCreate: z.ZodType = z.object({
  "sourceField": z.string().nullish(),
});

const DynamicDeliveryAttributeMappingCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.literal("Dynamic"),
  "properties": DynamicDeliveryAttributeMappingPropertiesCreate.nullish(),
});

const DeliveryAttributeMappingCreate: z.ZodType = z.union([
  StaticDeliveryAttributeMappingCreate,
  DynamicDeliveryAttributeMappingCreate,
  z.object({
    "name": z.string().nullish(),
    "type": z.string().nullish(),
  }),
]);

const WebHookEventSubscriptionDestinationPropertiesCreate: z.ZodType = z.object(
  {
    "endpointUrl": z.string().nullish(),
    "maxEventsPerBatch": z.number().int().nullish(),
    "preferredBatchSizeInKilobytes": z.number().int().nullish(),
    "azureActiveDirectoryTenantId": z.string().nullish(),
    "azureActiveDirectoryApplicationIdOrUri": z.string().nullish(),
    "deliveryAttributeMappings": z.array(DeliveryAttributeMappingCreate)
      .nullish(),
    "minimumTlsVersionAllowed": z.string().nullish(),
  },
);

const WebHookEventSubscriptionDestinationCreate: z.ZodType = z.object({
  "endpointType": z.literal("WebHook"),
  "properties": WebHookEventSubscriptionDestinationPropertiesCreate.nullish(),
});

const EventHubEventSubscriptionDestinationPropertiesCreate: z.ZodType = z
  .object({
    "resourceId": z.string().nullish(),
    "deliveryAttributeMappings": z.array(DeliveryAttributeMappingCreate)
      .nullish(),
  });

const EventHubEventSubscriptionDestinationCreate: z.ZodType = z.object({
  "endpointType": z.literal("EventHub"),
  "properties": EventHubEventSubscriptionDestinationPropertiesCreate.nullish(),
});

const StorageQueueEventSubscriptionDestinationPropertiesCreate: z.ZodType = z
  .object({
    "resourceId": z.string().nullish(),
    "queueName": z.string().nullish(),
    "queueMessageTimeToLiveInSeconds": z.number().int().nullish(),
  });

const StorageQueueEventSubscriptionDestinationCreate: z.ZodType = z.object({
  "endpointType": z.literal("StorageQueue"),
  "properties": StorageQueueEventSubscriptionDestinationPropertiesCreate
    .nullish(),
});

const HybridConnectionEventSubscriptionDestinationPropertiesCreate: z.ZodType =
  z.object({
    "resourceId": z.string().nullish(),
    "deliveryAttributeMappings": z.array(DeliveryAttributeMappingCreate)
      .nullish(),
  });

const HybridConnectionEventSubscriptionDestinationCreate: z.ZodType = z.object({
  "endpointType": z.literal("HybridConnection"),
  "properties": HybridConnectionEventSubscriptionDestinationPropertiesCreate
    .nullish(),
});

const ServiceBusQueueEventSubscriptionDestinationPropertiesCreate: z.ZodType = z
  .object({
    "resourceId": z.string().nullish(),
    "deliveryAttributeMappings": z.array(DeliveryAttributeMappingCreate)
      .nullish(),
  });

const ServiceBusQueueEventSubscriptionDestinationCreate: z.ZodType = z.object({
  "endpointType": z.literal("ServiceBusQueue"),
  "properties": ServiceBusQueueEventSubscriptionDestinationPropertiesCreate
    .nullish(),
});

const ServiceBusTopicEventSubscriptionDestinationPropertiesCreate: z.ZodType = z
  .object({
    "resourceId": z.string().nullish(),
    "deliveryAttributeMappings": z.array(DeliveryAttributeMappingCreate)
      .nullish(),
  });

const ServiceBusTopicEventSubscriptionDestinationCreate: z.ZodType = z.object({
  "endpointType": z.literal("ServiceBusTopic"),
  "properties": ServiceBusTopicEventSubscriptionDestinationPropertiesCreate
    .nullish(),
});

const AzureFunctionEventSubscriptionDestinationPropertiesCreate: z.ZodType = z
  .object({
    "resourceId": z.string().nullish(),
    "maxEventsPerBatch": z.number().int().nullish(),
    "preferredBatchSizeInKilobytes": z.number().int().nullish(),
    "deliveryAttributeMappings": z.array(DeliveryAttributeMappingCreate)
      .nullish(),
  });

const AzureFunctionEventSubscriptionDestinationCreate: z.ZodType = z.object({
  "endpointType": z.literal("AzureFunction"),
  "properties": AzureFunctionEventSubscriptionDestinationPropertiesCreate
    .nullish(),
});

const PartnerEventSubscriptionDestinationPropertiesCreate: z.ZodType = z.object(
  {
    "resourceId": z.string().nullish(),
  },
);

const PartnerEventSubscriptionDestinationCreate: z.ZodType = z.object({
  "endpointType": z.literal("PartnerDestination"),
  "properties": PartnerEventSubscriptionDestinationPropertiesCreate.nullish(),
});

const MonitorAlertEventSubscriptionDestinationPropertiesCreate: z.ZodType = z
  .object({
    "severity": z.string().nullish(),
    "description": z.string().nullish(),
    "actionGroups": z.array(z.string()).nullish(),
  });

const MonitorAlertEventSubscriptionDestinationCreate: z.ZodType = z.object({
  "endpointType": z.literal("MonitorAlert"),
  "properties": MonitorAlertEventSubscriptionDestinationPropertiesCreate
    .nullish(),
});

const NamespaceTopicEventSubscriptionDestinationPropertiesCreate: z.ZodType = z
  .object({
    "resourceId": z.string().nullish(),
  });

const NamespaceTopicEventSubscriptionDestinationCreate: z.ZodType = z.object({
  "endpointType": z.literal("NamespaceTopic"),
  "properties": NamespaceTopicEventSubscriptionDestinationPropertiesCreate
    .nullish(),
});

const EventSubscriptionDestinationCreate: z.ZodType = z.union([
  WebHookEventSubscriptionDestinationCreate,
  EventHubEventSubscriptionDestinationCreate,
  StorageQueueEventSubscriptionDestinationCreate,
  HybridConnectionEventSubscriptionDestinationCreate,
  ServiceBusQueueEventSubscriptionDestinationCreate,
  ServiceBusTopicEventSubscriptionDestinationCreate,
  AzureFunctionEventSubscriptionDestinationCreate,
  PartnerEventSubscriptionDestinationCreate,
  MonitorAlertEventSubscriptionDestinationCreate,
  NamespaceTopicEventSubscriptionDestinationCreate,
  z.object({
    "endpointType": z.string().nullish(),
  }),
]);

const DeliveryWithResourceIdentityCreate: z.ZodType = z.object({
  "identity": EventSubscriptionIdentityCreate.nullish(),
  "destination": EventSubscriptionDestinationCreate.nullish(),
});

const PushInfoCreate: z.ZodType = z.object({
  "maxDeliveryCount": z.number().int().nullish(),
  "eventTimeToLive": z.string().nullish(),
  "deadLetterDestinationWithResourceIdentity":
    DeadLetterWithResourceIdentityCreate.nullish(),
  "deliveryWithResourceIdentity": DeliveryWithResourceIdentityCreate.nullish(),
  "destination": EventSubscriptionDestinationCreate.nullish(),
});

const DeliveryConfigurationCreate: z.ZodType = z.object({
  "deliveryMode": z.string().nullish(),
  "queue": QueueInfoCreate.nullish(),
  "push": PushInfoCreate.nullish(),
});

const NumberInFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("NumberIn"),
  "key": z.string().nullish(),
  "values": z.array(z.number()).nullish(),
});

const NumberNotInFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("NumberNotIn"),
  "key": z.string().nullish(),
  "values": z.array(z.number()).nullish(),
});

const NumberLessThanFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("NumberLessThan"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const NumberGreaterThanFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("NumberGreaterThan"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const NumberLessThanOrEqualsFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("NumberLessThanOrEquals"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const NumberGreaterThanOrEqualsFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("NumberGreaterThanOrEquals"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const BoolEqualsFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("BoolEquals"),
  "key": z.string().nullish(),
  "value": z.boolean().nullish(),
});

const StringInFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("StringIn"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringNotInFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("StringNotIn"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringBeginsWithFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("StringBeginsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringEndsWithFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("StringEndsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringContainsFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("StringContains"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const NumberInRangeFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("NumberInRange"),
  "key": z.string().nullish(),
  "values": z.array(z.array(z.number())).nullish(),
});

const NumberNotInRangeFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("NumberNotInRange"),
  "key": z.string().nullish(),
  "values": z.array(z.array(z.number())).nullish(),
});

const StringNotBeginsWithFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("StringNotBeginsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringNotEndsWithFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("StringNotEndsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringNotContainsFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("StringNotContains"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const IsNullOrUndefinedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("IsNullOrUndefined"),
  "key": z.string().nullish(),
});

const IsNotNullFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("IsNotNull"),
  "key": z.string().nullish(),
});

const FilterCreate: z.ZodType = z.union([
  NumberInFilterCreate,
  NumberNotInFilterCreate,
  NumberLessThanFilterCreate,
  NumberGreaterThanFilterCreate,
  NumberLessThanOrEqualsFilterCreate,
  NumberGreaterThanOrEqualsFilterCreate,
  BoolEqualsFilterCreate,
  StringInFilterCreate,
  StringNotInFilterCreate,
  StringBeginsWithFilterCreate,
  StringEndsWithFilterCreate,
  StringContainsFilterCreate,
  NumberInRangeFilterCreate,
  NumberNotInRangeFilterCreate,
  StringNotBeginsWithFilterCreate,
  StringNotEndsWithFilterCreate,
  StringNotContainsFilterCreate,
  IsNullOrUndefinedFilterCreate,
  IsNotNullFilterCreate,
  z.object({
    "operatorType": z.string().nullish(),
    "key": z.string().nullish(),
  }),
]);

const FiltersConfigurationCreate: z.ZodType = z.object({
  "includedEventTypes": z.array(z.string()).nullish(),
  "filters": z.array(FilterCreate).nullish(),
});

const SubscriptionPropertiesCreate: z.ZodType = z.object({
  "deliveryConfiguration": DeliveryConfigurationCreate.nullish(),
  "eventDeliverySchema": z.string().nullish(),
  "filtersConfiguration": FiltersConfigurationCreate.nullish(),
  "expirationTimeUtc": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const FederatedIdentityCredentialInfoUpdate: z.ZodType = z.object({
  "federatedClientId": z.string().nullish(),
});

const EventSubscriptionIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
  "federatedIdentityCredentialInfo": FederatedIdentityCredentialInfoUpdate
    .nullish(),
});

const StorageBlobDeadLetterDestinationPropertiesUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "blobContainerName": z.string().nullish(),
});

const StorageBlobDeadLetterDestinationUpdate: z.ZodType = z.object({
  "endpointType": z.literal("StorageBlob"),
  "properties": StorageBlobDeadLetterDestinationPropertiesUpdate.nullish(),
});

const DeadLetterDestinationUpdate: z.ZodType = z.union([
  StorageBlobDeadLetterDestinationUpdate,
  z.object({
    "endpointType": z.string().nullish(),
  }),
]);

const DeadLetterWithResourceIdentityUpdate: z.ZodType = z.object({
  "identity": EventSubscriptionIdentityUpdate.nullish(),
  "deadLetterDestination": DeadLetterDestinationUpdate.nullish(),
});

const QueueInfoUpdate: z.ZodType = z.object({
  "receiveLockDurationInSeconds": z.number().int().nullish(),
  "maxDeliveryCount": z.number().int().nullish(),
  "deadLetterDestinationWithResourceIdentity":
    DeadLetterWithResourceIdentityUpdate.nullish(),
  "eventTimeToLive": z.string().nullish(),
});

const StaticDeliveryAttributeMappingPropertiesUpdate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "isSecret": z.boolean().nullish(),
});

const StaticDeliveryAttributeMappingUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.literal("Static"),
  "properties": StaticDeliveryAttributeMappingPropertiesUpdate.nullish(),
});

const DynamicDeliveryAttributeMappingPropertiesUpdate: z.ZodType = z.object({
  "sourceField": z.string().nullish(),
});

const DynamicDeliveryAttributeMappingUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.literal("Dynamic"),
  "properties": DynamicDeliveryAttributeMappingPropertiesUpdate.nullish(),
});

const DeliveryAttributeMappingUpdate: z.ZodType = z.union([
  StaticDeliveryAttributeMappingUpdate,
  DynamicDeliveryAttributeMappingUpdate,
  z.object({
    "name": z.string().nullish(),
    "type": z.string().nullish(),
  }),
]);

const WebHookEventSubscriptionDestinationPropertiesUpdate: z.ZodType = z.object(
  {
    "endpointUrl": z.string().nullish(),
    "maxEventsPerBatch": z.number().int().nullish(),
    "preferredBatchSizeInKilobytes": z.number().int().nullish(),
    "azureActiveDirectoryTenantId": z.string().nullish(),
    "azureActiveDirectoryApplicationIdOrUri": z.string().nullish(),
    "deliveryAttributeMappings": z.array(DeliveryAttributeMappingUpdate)
      .nullish(),
    "minimumTlsVersionAllowed": z.string().nullish(),
  },
);

const WebHookEventSubscriptionDestinationUpdate: z.ZodType = z.object({
  "endpointType": z.literal("WebHook"),
  "properties": WebHookEventSubscriptionDestinationPropertiesUpdate.nullish(),
});

const EventHubEventSubscriptionDestinationPropertiesUpdate: z.ZodType = z
  .object({
    "resourceId": z.string().nullish(),
    "deliveryAttributeMappings": z.array(DeliveryAttributeMappingUpdate)
      .nullish(),
  });

const EventHubEventSubscriptionDestinationUpdate: z.ZodType = z.object({
  "endpointType": z.literal("EventHub"),
  "properties": EventHubEventSubscriptionDestinationPropertiesUpdate.nullish(),
});

const StorageQueueEventSubscriptionDestinationPropertiesUpdate: z.ZodType = z
  .object({
    "resourceId": z.string().nullish(),
    "queueName": z.string().nullish(),
    "queueMessageTimeToLiveInSeconds": z.number().int().nullish(),
  });

const StorageQueueEventSubscriptionDestinationUpdate: z.ZodType = z.object({
  "endpointType": z.literal("StorageQueue"),
  "properties": StorageQueueEventSubscriptionDestinationPropertiesUpdate
    .nullish(),
});

const HybridConnectionEventSubscriptionDestinationPropertiesUpdate: z.ZodType =
  z.object({
    "resourceId": z.string().nullish(),
    "deliveryAttributeMappings": z.array(DeliveryAttributeMappingUpdate)
      .nullish(),
  });

const HybridConnectionEventSubscriptionDestinationUpdate: z.ZodType = z.object({
  "endpointType": z.literal("HybridConnection"),
  "properties": HybridConnectionEventSubscriptionDestinationPropertiesUpdate
    .nullish(),
});

const ServiceBusQueueEventSubscriptionDestinationPropertiesUpdate: z.ZodType = z
  .object({
    "resourceId": z.string().nullish(),
    "deliveryAttributeMappings": z.array(DeliveryAttributeMappingUpdate)
      .nullish(),
  });

const ServiceBusQueueEventSubscriptionDestinationUpdate: z.ZodType = z.object({
  "endpointType": z.literal("ServiceBusQueue"),
  "properties": ServiceBusQueueEventSubscriptionDestinationPropertiesUpdate
    .nullish(),
});

const ServiceBusTopicEventSubscriptionDestinationPropertiesUpdate: z.ZodType = z
  .object({
    "resourceId": z.string().nullish(),
    "deliveryAttributeMappings": z.array(DeliveryAttributeMappingUpdate)
      .nullish(),
  });

const ServiceBusTopicEventSubscriptionDestinationUpdate: z.ZodType = z.object({
  "endpointType": z.literal("ServiceBusTopic"),
  "properties": ServiceBusTopicEventSubscriptionDestinationPropertiesUpdate
    .nullish(),
});

const AzureFunctionEventSubscriptionDestinationPropertiesUpdate: z.ZodType = z
  .object({
    "resourceId": z.string().nullish(),
    "maxEventsPerBatch": z.number().int().nullish(),
    "preferredBatchSizeInKilobytes": z.number().int().nullish(),
    "deliveryAttributeMappings": z.array(DeliveryAttributeMappingUpdate)
      .nullish(),
  });

const AzureFunctionEventSubscriptionDestinationUpdate: z.ZodType = z.object({
  "endpointType": z.literal("AzureFunction"),
  "properties": AzureFunctionEventSubscriptionDestinationPropertiesUpdate
    .nullish(),
});

const PartnerEventSubscriptionDestinationPropertiesUpdate: z.ZodType = z.object(
  {
    "resourceId": z.string().nullish(),
  },
);

const PartnerEventSubscriptionDestinationUpdate: z.ZodType = z.object({
  "endpointType": z.literal("PartnerDestination"),
  "properties": PartnerEventSubscriptionDestinationPropertiesUpdate.nullish(),
});

const MonitorAlertEventSubscriptionDestinationPropertiesUpdate: z.ZodType = z
  .object({
    "severity": z.string().nullish(),
    "description": z.string().nullish(),
    "actionGroups": z.array(z.string()).nullish(),
  });

const MonitorAlertEventSubscriptionDestinationUpdate: z.ZodType = z.object({
  "endpointType": z.literal("MonitorAlert"),
  "properties": MonitorAlertEventSubscriptionDestinationPropertiesUpdate
    .nullish(),
});

const NamespaceTopicEventSubscriptionDestinationPropertiesUpdate: z.ZodType = z
  .object({
    "resourceId": z.string().nullish(),
  });

const NamespaceTopicEventSubscriptionDestinationUpdate: z.ZodType = z.object({
  "endpointType": z.literal("NamespaceTopic"),
  "properties": NamespaceTopicEventSubscriptionDestinationPropertiesUpdate
    .nullish(),
});

const EventSubscriptionDestinationUpdate: z.ZodType = z.union([
  WebHookEventSubscriptionDestinationUpdate,
  EventHubEventSubscriptionDestinationUpdate,
  StorageQueueEventSubscriptionDestinationUpdate,
  HybridConnectionEventSubscriptionDestinationUpdate,
  ServiceBusQueueEventSubscriptionDestinationUpdate,
  ServiceBusTopicEventSubscriptionDestinationUpdate,
  AzureFunctionEventSubscriptionDestinationUpdate,
  PartnerEventSubscriptionDestinationUpdate,
  MonitorAlertEventSubscriptionDestinationUpdate,
  NamespaceTopicEventSubscriptionDestinationUpdate,
  z.object({
    "endpointType": z.string().nullish(),
  }),
]);

const DeliveryWithResourceIdentityUpdate: z.ZodType = z.object({
  "identity": EventSubscriptionIdentityUpdate.nullish(),
  "destination": EventSubscriptionDestinationUpdate.nullish(),
});

const PushInfoUpdate: z.ZodType = z.object({
  "maxDeliveryCount": z.number().int().nullish(),
  "eventTimeToLive": z.string().nullish(),
  "deadLetterDestinationWithResourceIdentity":
    DeadLetterWithResourceIdentityUpdate.nullish(),
  "deliveryWithResourceIdentity": DeliveryWithResourceIdentityUpdate.nullish(),
  "destination": EventSubscriptionDestinationUpdate.nullish(),
});

const DeliveryConfigurationUpdate: z.ZodType = z.object({
  "deliveryMode": z.string().nullish(),
  "queue": QueueInfoUpdate.nullish(),
  "push": PushInfoUpdate.nullish(),
});

const NumberInFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("NumberIn"),
  "key": z.string().nullish(),
  "values": z.array(z.number()).nullish(),
});

const NumberNotInFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("NumberNotIn"),
  "key": z.string().nullish(),
  "values": z.array(z.number()).nullish(),
});

const NumberLessThanFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("NumberLessThan"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const NumberGreaterThanFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("NumberGreaterThan"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const NumberLessThanOrEqualsFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("NumberLessThanOrEquals"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const NumberGreaterThanOrEqualsFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("NumberGreaterThanOrEquals"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const BoolEqualsFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("BoolEquals"),
  "key": z.string().nullish(),
  "value": z.boolean().nullish(),
});

const StringInFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("StringIn"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringNotInFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("StringNotIn"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringBeginsWithFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("StringBeginsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringEndsWithFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("StringEndsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringContainsFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("StringContains"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const NumberInRangeFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("NumberInRange"),
  "key": z.string().nullish(),
  "values": z.array(z.array(z.number())).nullish(),
});

const NumberNotInRangeFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("NumberNotInRange"),
  "key": z.string().nullish(),
  "values": z.array(z.array(z.number())).nullish(),
});

const StringNotBeginsWithFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("StringNotBeginsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringNotEndsWithFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("StringNotEndsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringNotContainsFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("StringNotContains"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const IsNullOrUndefinedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("IsNullOrUndefined"),
  "key": z.string().nullish(),
});

const IsNotNullFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("IsNotNull"),
  "key": z.string().nullish(),
});

const FilterUpdate: z.ZodType = z.union([
  NumberInFilterUpdate,
  NumberNotInFilterUpdate,
  NumberLessThanFilterUpdate,
  NumberGreaterThanFilterUpdate,
  NumberLessThanOrEqualsFilterUpdate,
  NumberGreaterThanOrEqualsFilterUpdate,
  BoolEqualsFilterUpdate,
  StringInFilterUpdate,
  StringNotInFilterUpdate,
  StringBeginsWithFilterUpdate,
  StringEndsWithFilterUpdate,
  StringContainsFilterUpdate,
  NumberInRangeFilterUpdate,
  NumberNotInRangeFilterUpdate,
  StringNotBeginsWithFilterUpdate,
  StringNotEndsWithFilterUpdate,
  StringNotContainsFilterUpdate,
  IsNullOrUndefinedFilterUpdate,
  IsNotNullFilterUpdate,
  z.object({
    "operatorType": z.string().nullish(),
    "key": z.string().nullish(),
  }),
]);

const FiltersConfigurationUpdate: z.ZodType = z.object({
  "includedEventTypes": z.array(z.string()).nullish(),
  "filters": z.array(FilterUpdate).nullish(),
});

const SubscriptionUpdateParametersPropertiesUpdate: z.ZodType = z.object({
  "deliveryConfiguration": DeliveryConfigurationUpdate.nullish(),
  "eventDeliverySchema": z.string().nullish(),
  "filtersConfiguration": FiltersConfigurationUpdate.nullish(),
  "expirationTimeUtc": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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

const FederatedIdentityCredentialInfo = z.looseObject({
  "federatedClientId": z.string().describe(
    "The Multi-Tenant Microsoft Entra ID Application where the Federated Identity Credential (FIC) is associated with.",
  ).nullish(),
});

const EventSubscriptionIdentity = z.looseObject({
  "type": z.string().describe(
    "The type of managed identity used. Can be either 'SystemAssigned' or 'UserAssigned'.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "The user identity associated with the resource.",
  ).nullish(),
  "federatedIdentityCredentialInfo": FederatedIdentityCredentialInfo.describe(
    "The details of the Federated Identity Credential (FIC) used with the resource delivery.",
  ).nullish(),
});

const DeadLetterDestination = z.looseObject({
  "endpointType": z.string().describe(
    "Type of the endpoint for the dead letter destination",
  ).nullish(),
});

const DeadLetterWithResourceIdentity = z.looseObject({
  "identity": EventSubscriptionIdentity.describe(
    "The identity to use when dead-lettering events.",
  ).nullish(),
  "deadLetterDestination": DeadLetterDestination.describe(
    "Information about the destination where events have to be delivered for the event subscription.\nUses the managed identity setup on the parent resource (namely, topic or domain) to acquire the authentication tokens being used during dead-lettering.",
  ).nullish(),
});

const QueueInfo = z.looseObject({
  "receiveLockDurationInSeconds": z.number().int().describe(
    "Maximum period in seconds in which once the message is in received (by the client) state and waiting to be accepted, released or rejected.\nIf this time elapsed after a message has been received by the client and not transitioned into accepted (not processed), released or rejected,\nthe message is available for redelivery. This is an optional field, where default is 60 seconds, minimum is 60 seconds and maximum is 300 seconds.",
  ).nullish(),
  "maxDeliveryCount": z.number().int().describe(
    "The maximum delivery count of the events.",
  ).nullish(),
  "deadLetterDestinationWithResourceIdentity": DeadLetterWithResourceIdentity
    .describe(
      "The dead letter destination of the event subscription. Any event that cannot be delivered to its' destination is sent to the dead letter destination.\nUses the managed identity setup on the parent resource (namely, topic) to acquire the authentication tokens being used during delivery / dead-lettering.",
    ).nullish(),
  "eventTimeToLive": z.string().describe(
    "Time span duration in ISO 8601 format that determines how long messages are available to the subscription from the time the message was published.\nThis duration value is expressed using the following format: \\'P(n)Y(n)M(n)DT(n)H(n)M(n)S\\', where:\n- (n) is replaced by the value of each time element that follows the (n).\n- P is the duration (or Period) designator and is always placed at the beginning of the duration.\n- Y is the year designator, and it follows the value for the number of years.\n- M is the month designator, and it follows the value for the number of months.\n- W is the week designator, and it follows the value for the number of weeks.\n- D is the day designator, and it follows the value for the number of days.\n- T is the time designator, and it precedes the time components.\n- H is the hour designator, and it follows the value for the number of hours.\n- M is the minute designator, and it follows the value for the number of minutes.\n- S is the second designator, and it follows the value for the number of seconds.\nThis duration value cannot be set greater than the topic’s EventRetentionInDays. It is is an optional field where its minimum value is 1 minute, and its maximum is determined\nby topic’s EventRetentionInDays value. The followings are examples of valid values:\n- \\'P0DT23H12M\\' or \\'PT23H12M\\': for duration of 23 hours and 12 minutes.\n- \\'P1D\\' or \\'P1DT0H0M0S\\': for duration of 1 day.",
  ).nullish(),
});

const EventSubscriptionDestination = z.looseObject({
  "endpointType": z.string().describe(
    "Type of the endpoint for the event subscription destination.",
  ).nullish(),
});

const DeliveryWithResourceIdentity = z.looseObject({
  "identity": EventSubscriptionIdentity.describe(
    "The identity to use when delivering events.",
  ).nullish(),
  "destination": EventSubscriptionDestination.describe(
    "Information about the destination where events have to be delivered for the event subscription.\nUses the managed identity setup on the parent resource (namely, topic or domain) to acquire the authentication tokens being used during delivery.",
  ).nullish(),
});

const PushInfo = z.looseObject({
  "maxDeliveryCount": z.number().int().describe(
    "The maximum delivery count of the events.",
  ).nullish(),
  "eventTimeToLive": z.string().describe(
    "Time span duration in ISO 8601 format that determines how long messages are available to the subscription from the time the message was published.\nThis duration value is expressed using the following format: \\'P(n)Y(n)M(n)DT(n)H(n)M(n)S\\', where:\n- (n) is replaced by the value of each time element that follows the (n).\n- P is the duration (or Period) designator and is always placed at the beginning of the duration.\n- Y is the year designator, and it follows the value for the number of years.\n- M is the month designator, and it follows the value for the number of months.\n- W is the week designator, and it follows the value for the number of weeks.\n- D is the day designator, and it follows the value for the number of days.\n- T is the time designator, and it precedes the time components.\n- H is the hour designator, and it follows the value for the number of hours.\n- M is the minute designator, and it follows the value for the number of minutes.\n- S is the second designator, and it follows the value for the number of seconds.\nThis duration value cannot be set greater than the topic’s EventRetentionInDays. It is is an optional field where its minimum value is 1 minute, and its maximum is determined\nby topic’s EventRetentionInDays value. The followings are examples of valid values:\n- \\'P0DT23H12M\\' or \\'PT23H12M\\': for duration of 23 hours and 12 minutes.\n- \\'P1D\\' or \\'P1DT0H0M0S\\': for duration of 1 day.",
  ).nullish(),
  "deadLetterDestinationWithResourceIdentity": DeadLetterWithResourceIdentity
    .describe(
      "The dead letter destination of the event subscription. Any event that cannot be delivered to its' destination is sent to the dead letter destination.\nUses the managed identity setup on the parent resource (namely, namespace) to acquire the authentication tokens being used during dead-lettering.",
    ).nullish(),
  "deliveryWithResourceIdentity": DeliveryWithResourceIdentity.describe(
    "Information about the destination where events have to be delivered for the event subscription.\nUses the managed identity setup on the parent resource (namely, topic or domain) to acquire the authentication tokens being used during delivery.",
  ).nullish(),
  "destination": EventSubscriptionDestination.describe(
    "Information about the destination where events have to be delivered for the event subscription.\nUses Azure Event Grid's identity to acquire the authentication tokens being used during delivery.",
  ).nullish(),
});

const DeliveryConfiguration = z.looseObject({
  "deliveryMode": z.string().describe(
    "Delivery mode of the event subscription.",
  ).nullish(),
  "queue": QueueInfo.describe(
    "This property should be populated when deliveryMode is queue and represents information about the queue subscription.",
  ).nullish(),
  "push": PushInfo.describe(
    "This property should be populated when deliveryMode is push and represents information about the push subscription.",
  ).nullish(),
});

const Filter = z.looseObject({
  "operatorType": z.string().describe(
    "The operator type used for filtering, e.g., NumberIn, StringContains, BoolEquals and others.",
  ).nullish(),
  "key": z.string().describe(
    "The field/property in the event based on which you want to filter.",
  ).nullish(),
});

const FiltersConfiguration = z.looseObject({
  "includedEventTypes": z.array(z.string()).describe(
    "A list of applicable event types that need to be part of the event subscription. If it is desired to subscribe to all default event types, set the IncludedEventTypes to null.",
  ).nullish(),
  "filters": z.array(Filter).describe(
    "An array of filters that are used for filtering event subscriptions.",
  ).nullish(),
});

const SubscriptionProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the event subscription.",
  ).nullish(),
  "deliveryConfiguration": DeliveryConfiguration.describe(
    "Information about the delivery configuration of the event subscription.",
  ).nullish(),
  "eventDeliverySchema": z.string().describe(
    "The event delivery schema for the event subscription.",
  ).nullish(),
  "filtersConfiguration": FiltersConfiguration.describe(
    "Information about the filter for the event subscription.",
  ).nullish(),
  "expirationTimeUtc": z.string().describe(
    "Expiration time of the event subscription.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags relating to Event Subscription resource.",
  ).nullish(),
});

const Subscription = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the event subscription to be found.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SubscriptionProperties.describe(
    "Properties of the event subscription.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SubscriptionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SubscriptionUpdateParametersPropertiesUpdate.nullish(),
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
  "namespaceName": z.string().describe("Path parameter namespaceName.")
    .optional(),
  "topicName": z.string().describe("Path parameter topicName.").optional(),
  "name": z.string().describe(
    "Name of the namespace-topic-event-subscription (path parameter eventSubscriptionName).",
  ).optional(),
  "properties": z.object({
    "deliveryConfiguration": DeliveryConfigurationInput.describe(
      "Information about the delivery configuration of the event subscription.",
    ).nullish(),
    "eventDeliverySchema": z.string().describe(
      "The event delivery schema for the event subscription. Known values: CloudEventSchemaV1_0.",
    ).nullish(),
    "filtersConfiguration": FiltersConfigurationInput.describe(
      "Information about the filter for the event subscription.",
    ).nullish(),
    "expirationTimeUtc": z.string().describe(
      "Expiration time of the event subscription.",
    ).nullish(),
    "tags": z.record(z.string(), z.string().nullable()).describe(
      "Tags relating to Event Subscription resource.",
    ).nullish(),
  }).describe("Properties of the event subscription.").nullish(),
});

/** Swamp extension model for Microsoft.EventGrid/namespaces/topics/eventSubscriptions. Registered at `@swamp/azure/eventgrid/namespace-topic-event-subscription`. */
export const model = {
  type: "@swamp/azure/eventgrid/namespace-topic-event-subscription",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, namespaceName, topicName, name, properties",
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
        "Microsoft.EventGrid/namespaces/topics/eventSubscriptions as last read from Azure",
      schema: Subscription,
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
        "A namespace-topic-event-subscription found by list, named from its ARM ID",
      schema: Subscription,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the namespace-topic-event-subscription, or converge it to the definition (PUT is idempotent).",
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
        "Get properties of an event subscription of a namespace topic.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the namespace-topic-event-subscription is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update an existing event subscription of a namespace topic.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete an existing event subscription of a namespace topic.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List namespace-topic-event-subscription resources; each is stored as an item named from its ARM ID. Operations: listByNamespaceTopic.",
      arguments: z.object({
        listOperation: z.enum(["listByNamespaceTopic"]).default(
          "listByNamespaceTopic",
        )
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The query used to filter the search results using OData syntax. Filtering is permitted on the 'name' property only and with limited number of OData operations. These operations are: the 'contains' function as well as the following logical operations: not, and, or, eq (for equal), and ne (for not equal). No arithmetic operations are supported. The following is a valid filter example: $filter=contains(namE, 'PATTERN') and name ne 'PATTERN-1'. The following is not a valid filter example: $filter=location eq 'westus'.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of results to return per page for the list operation. Valid range for top parameter is 1 to 100. If not specified, the default number of results to be returned is 20 items per page.",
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
    "getDeliveryAttributes": {
      description:
        "Get all delivery attributes for an event subscription of a namespace topic.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getDeliveryAttributes"],
          "getDeliveryAttributes",
          args,
          false,
        ),
    },
    "getFullUrl": {
      description:
        "Get the full endpoint URL for an event subscription of a namespace topic.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getFullUrl"],
          "getFullUrl",
          args,
          false,
        ),
    },
  },
};
