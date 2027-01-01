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

// Auto-generated extension model for @swamp/azure/eventgrid/event-subscription
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventGrid/eventSubscriptions.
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
      "/{scope}/providers/Microsoft.EventGrid/eventSubscriptions/{eventSubscriptionName}",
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
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-06-01",
      "2020-04-01-preview",
      "2020-01-01-preview",
      "2019-06-01",
      "2019-02-01-preview",
      "2019-01-01",
      "2018-09-15-preview",
      "2018-05-01-preview",
      "2018-01-01",
      "2017-09-15-preview",
      "2017-06-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.EventGrid/eventSubscriptions/{eventSubscriptionName}",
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
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-06-01",
      "2020-04-01-preview",
      "2020-01-01-preview",
      "2019-06-01",
      "2019-02-01-preview",
      "2019-01-01",
      "2018-09-15-preview",
      "2018-05-01-preview",
      "2018-01-01",
      "2017-09-15-preview",
      "2017-06-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{scope}/providers/Microsoft.EventGrid/eventSubscriptions/{eventSubscriptionName}",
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
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-06-01",
      "2020-04-01-preview",
      "2020-01-01-preview",
      "2019-06-01",
      "2019-02-01-preview",
      "2019-01-01",
      "2018-09-15-preview",
      "2018-05-01-preview",
      "2018-01-01",
      "2017-09-15-preview",
      "2017-06-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{scope}/providers/Microsoft.EventGrid/eventSubscriptions/{eventSubscriptionName}",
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
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-06-01",
      "2020-04-01-preview",
      "2020-01-01-preview",
      "2019-06-01",
      "2019-02-01-preview",
      "2019-01-01",
      "2018-09-15-preview",
      "2018-05-01-preview",
      "2018-01-01",
      "2017-09-15-preview",
      "2017-06-15-preview",
    ],
  },
  "list:listGlobalByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/eventSubscriptions",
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
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-06-01",
      "2020-04-01-preview",
      "2020-01-01-preview",
      "2019-06-01",
      "2019-02-01-preview",
      "2019-01-01",
      "2018-09-15-preview",
      "2018-05-01-preview",
      "2018-01-01",
      "2017-09-15-preview",
      "2017-06-15-preview",
    ],
    "pathArgs": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
    },
  },
  "list:listGlobalBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EventGrid/eventSubscriptions",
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
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-06-01",
      "2020-04-01-preview",
      "2020-01-01-preview",
      "2019-06-01",
      "2019-02-01-preview",
      "2019-01-01",
      "2018-09-15-preview",
      "2018-05-01-preview",
      "2018-01-01",
      "2017-09-15-preview",
      "2017-06-15-preview",
    ],
    "pathArgs": {
      "subscriptionId": "subscriptionId",
    },
  },
  "list:listByResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{providerNamespace}/{resourceTypeName}/{resourceName}/providers/Microsoft.EventGrid/eventSubscriptions",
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
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-06-01",
      "2020-04-01-preview",
      "2020-01-01-preview",
      "2019-06-01",
      "2019-02-01-preview",
      "2019-01-01",
      "2018-09-15-preview",
      "2018-05-01-preview",
      "2018-01-01",
      "2017-09-15-preview",
      "2017-06-15-preview",
    ],
    "pathArgs": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "providerNamespace": "providerNamespace",
      "resourceTypeName": "resourceTypeName",
      "resourceName": "resourceName",
    },
  },
  "getDeliveryAttributes": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.EventGrid/eventSubscriptions/{eventSubscriptionName}/getDeliveryAttributes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
    ],
  },
  "getFullUrl": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.EventGrid/eventSubscriptions/{eventSubscriptionName}/getFullUrl",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-06-01",
      "2020-04-01-preview",
      "2020-01-01-preview",
      "2019-06-01",
      "2019-02-01-preview",
      "2019-01-01",
      "2018-09-15-preview",
      "2018-05-01-preview",
      "2018-01-01",
      "2017-09-15-preview",
      "2017-06-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventGrid",
    "resourceType": "eventSubscriptions",
    "instancePath":
      "/{scope}/providers/Microsoft.EventGrid/eventSubscriptions/{eventSubscriptionName}",
    "pathParams": {
      "scope": "scope",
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
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-06-01",
      "2020-04-01-preview",
      "2020-01-01-preview",
      "2019-06-01",
      "2019-02-01-preview",
      "2019-01-01",
      "2018-09-15-preview",
      "2018-05-01-preview",
      "2018-01-01",
      "2017-09-15-preview",
      "2017-06-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-11-15-preview",
        null,
      ],
      [
        "properties",
        "2018-01-01",
        null,
      ],
      [
        "properties.destination",
        "2018-01-01",
        null,
      ],
      [
        "properties.destination.endpointType",
        "2018-01-01",
        null,
      ],
      [
        "properties.deliveryWithResourceIdentity",
        "2021-12-01",
        null,
      ],
      [
        "properties.deliveryWithResourceIdentity.identity",
        "2021-12-01",
        null,
      ],
      [
        "properties.deliveryWithResourceIdentity.identity.type",
        "2021-12-01",
        null,
      ],
      [
        "properties.deliveryWithResourceIdentity.identity.userAssignedIdentity",
        "2021-12-01",
        null,
      ],
      [
        "properties.deliveryWithResourceIdentity.identity.federatedIdentityCredentialInfo",
        "2024-12-15-preview",
        null,
      ],
      [
        "properties.deliveryWithResourceIdentity.identity.federatedIdentityCredentialInfo.federatedClientId",
        "2024-12-15-preview",
        null,
      ],
      [
        "properties.deliveryWithResourceIdentity.destination",
        "2021-12-01",
        null,
      ],
      [
        "properties.deliveryWithResourceIdentity.destination.endpointType",
        "2021-12-01",
        null,
      ],
      [
        "properties.filter",
        "2018-01-01",
        null,
      ],
      [
        "properties.filter.subjectBeginsWith",
        "2018-01-01",
        null,
      ],
      [
        "properties.filter.subjectEndsWith",
        "2018-01-01",
        null,
      ],
      [
        "properties.filter.includedEventTypes",
        "2018-01-01",
        null,
      ],
      [
        "properties.filter.isSubjectCaseSensitive",
        "2018-01-01",
        null,
      ],
      [
        "properties.filter.enableAdvancedFilteringOnArrays",
        "2021-12-01",
        null,
      ],
      [
        "properties.filter.advancedFilters",
        "2019-06-01",
        null,
      ],
      [
        "properties.filter.advancedFilters[].operatorType",
        "2019-06-01",
        null,
      ],
      [
        "properties.filter.advancedFilters[].key",
        "2019-06-01",
        null,
      ],
      [
        "properties.labels",
        "2018-01-01",
        null,
      ],
      [
        "properties.expirationTimeUtc",
        "2019-06-01",
        null,
      ],
      [
        "properties.eventDeliverySchema",
        "2020-06-01",
        null,
      ],
      [
        "properties.retryPolicy",
        "2019-01-01",
        null,
      ],
      [
        "properties.retryPolicy.maxDeliveryAttempts",
        "2019-01-01",
        null,
      ],
      [
        "properties.retryPolicy.eventTimeToLiveInMinutes",
        "2019-01-01",
        null,
      ],
      [
        "properties.deadLetterDestination",
        "2019-01-01",
        null,
      ],
      [
        "properties.deadLetterDestination.endpointType",
        "2019-01-01",
        null,
      ],
      [
        "properties.deadLetterWithResourceIdentity",
        "2021-12-01",
        null,
      ],
      [
        "properties.deadLetterWithResourceIdentity.identity",
        "2021-12-01",
        null,
      ],
      [
        "properties.deadLetterWithResourceIdentity.identity.type",
        "2021-12-01",
        null,
      ],
      [
        "properties.deadLetterWithResourceIdentity.identity.userAssignedIdentity",
        "2021-12-01",
        null,
      ],
      [
        "properties.deadLetterWithResourceIdentity.identity.federatedIdentityCredentialInfo",
        "2024-12-15-preview",
        null,
      ],
      [
        "properties.deadLetterWithResourceIdentity.identity.federatedIdentityCredentialInfo.federatedClientId",
        "2024-12-15-preview",
        null,
      ],
      [
        "properties.deadLetterWithResourceIdentity.deadLetterDestination",
        "2021-12-01",
        null,
      ],
      [
        "properties.deadLetterWithResourceIdentity.deadLetterDestination.endpointType",
        "2021-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const EventSubscriptionDestinationInput = z.looseObject({
  "endpointType": z.string().describe(
    "Type of the endpoint for the event subscription destination. Known values: WebHook, EventHub, StorageQueue, HybridConnection, ServiceBusQueue, ServiceBusTopic, AzureFunction, PartnerDestination, MonitorAlert, NamespaceTopic.",
  ),
});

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

const DeliveryWithResourceIdentityInput = z.object({
  "identity": EventSubscriptionIdentityInput.describe(
    "The identity to use when delivering events.",
  ).nullish(),
  "destination": EventSubscriptionDestinationInput.describe(
    "Information about the destination where events have to be delivered for the event subscription.\nUses the managed identity setup on the parent resource (namely, topic or domain) to acquire the authentication tokens being used during delivery.",
  ).nullish(),
});

const AdvancedFilterInput = z.looseObject({
  "operatorType": z.string().describe(
    "The operator type used for filtering, e.g., NumberIn, StringContains, BoolEquals and others. Known values: NumberIn, NumberNotIn, NumberLessThan, NumberGreaterThan, NumberLessThanOrEquals, NumberGreaterThanOrEquals, BoolEquals, StringIn, StringNotIn, StringBeginsWith, StringEndsWith, StringContains, NumberInRange, NumberNotInRange, StringNotBeginsWith, StringNotEndsWith, StringNotContains, IsNullOrUndefined, IsNotNull.",
  ),
  "key": z.string().describe(
    "The field/property in the event based on which you want to filter.",
  ).nullish(),
});

const EventSubscriptionFilterInput = z.object({
  "subjectBeginsWith": z.string().describe(
    "An optional string to filter events for an event subscription based on a resource path prefix.\nThe format of this depends on the publisher of the events.\nWildcard characters are not supported in this path.",
  ).nullish(),
  "subjectEndsWith": z.string().describe(
    "An optional string to filter events for an event subscription based on a resource path suffix.\nWildcard characters are not supported in this path.",
  ).nullish(),
  "includedEventTypes": z.array(z.string()).describe(
    "A list of applicable event types that need to be part of the event subscription. If it is desired to subscribe to all default event types, set the IncludedEventTypes to null.",
  ).nullish(),
  "isSubjectCaseSensitive": z.boolean().describe(
    "Specifies if the SubjectBeginsWith and SubjectEndsWith properties of the filter\nshould be compared in a case sensitive manner.",
  ).nullish(),
  "enableAdvancedFilteringOnArrays": z.boolean().describe(
    "Allows advanced filters to be evaluated against an array of values instead of expecting a singular value.",
  ).nullish(),
  "advancedFilters": z.array(AdvancedFilterInput).describe(
    "An array of advanced filters that are used for filtering event subscriptions.",
  ).nullish(),
});

const RetryPolicyInput = z.object({
  "maxDeliveryAttempts": z.number().int().describe(
    "Maximum number of delivery retry attempts for events.",
  ).nullish(),
  "eventTimeToLiveInMinutes": z.number().int().describe(
    "Time To Live (in minutes) for events.",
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

const EventSubscriptionPropertiesInput = z.object({
  "destination": EventSubscriptionDestinationInput.describe(
    "Information about the destination where events have to be delivered for the event subscription.\nUses Azure Event Grid's identity to acquire the authentication tokens being used during delivery / dead-lettering.",
  ).nullish(),
  "deliveryWithResourceIdentity": DeliveryWithResourceIdentityInput.describe(
    "Information about the destination where events have to be delivered for the event subscription.\nUses the managed identity setup on the parent resource (namely, topic or domain) to acquire the authentication tokens being used during delivery / dead-lettering.",
  ).nullish(),
  "filter": EventSubscriptionFilterInput.describe(
    "Information about the filter for the event subscription.",
  ).nullish(),
  "labels": z.array(z.string()).describe("List of user defined labels.")
    .nullish(),
  "expirationTimeUtc": z.string().describe(
    "Expiration time of the event subscription.",
  ).nullish(),
  "eventDeliverySchema": z.string().describe(
    "The event delivery schema for the event subscription. Known values: EventGridSchema, CustomInputSchema, CloudEventSchemaV1_0.",
  ).nullish(),
  "retryPolicy": RetryPolicyInput.describe(
    "The retry policy for events. This can be used to configure maximum number of delivery attempts and time to live for events.",
  ).nullish(),
  "deadLetterDestination": DeadLetterDestinationInput.describe(
    "The dead letter destination of the event subscription. Any event that cannot be delivered to its' destination is sent to the dead letter destination.\nUses Azure Event Grid's identity to acquire the authentication tokens being used during delivery / dead-lettering.",
  ).nullish(),
  "deadLetterWithResourceIdentity": DeadLetterWithResourceIdentityInput
    .describe(
      "The dead letter destination of the event subscription. Any event that cannot be delivered to its' destination is sent to the dead letter destination.\nUses the managed identity setup on the parent resource (namely, topic or domain) to acquire the authentication tokens being used during delivery / dead-lettering.",
    ).nullish(),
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

const FederatedIdentityCredentialInfoCreate: z.ZodType = z.object({
  "federatedClientId": z.string().nullish(),
});

const EventSubscriptionIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
  "federatedIdentityCredentialInfo": FederatedIdentityCredentialInfoCreate
    .nullish(),
});

const DeliveryWithResourceIdentityCreate: z.ZodType = z.object({
  "identity": EventSubscriptionIdentityCreate.nullish(),
  "destination": EventSubscriptionDestinationCreate.nullish(),
});

const NumberInAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("NumberIn"),
  "key": z.string().nullish(),
  "values": z.array(z.number()).nullish(),
});

const NumberNotInAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("NumberNotIn"),
  "key": z.string().nullish(),
  "values": z.array(z.number()).nullish(),
});

const NumberLessThanAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("NumberLessThan"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const NumberGreaterThanAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("NumberGreaterThan"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const NumberLessThanOrEqualsAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("NumberLessThanOrEquals"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const NumberGreaterThanOrEqualsAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("NumberGreaterThanOrEquals"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const BoolEqualsAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("BoolEquals"),
  "key": z.string().nullish(),
  "value": z.boolean().nullish(),
});

const StringInAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("StringIn"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringNotInAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("StringNotIn"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringBeginsWithAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("StringBeginsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringEndsWithAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("StringEndsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringContainsAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("StringContains"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const NumberInRangeAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("NumberInRange"),
  "key": z.string().nullish(),
  "values": z.array(z.array(z.number())).nullish(),
});

const NumberNotInRangeAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("NumberNotInRange"),
  "key": z.string().nullish(),
  "values": z.array(z.array(z.number())).nullish(),
});

const StringNotBeginsWithAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("StringNotBeginsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringNotEndsWithAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("StringNotEndsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringNotContainsAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("StringNotContains"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const IsNullOrUndefinedAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("IsNullOrUndefined"),
  "key": z.string().nullish(),
});

const IsNotNullAdvancedFilterCreate: z.ZodType = z.object({
  "operatorType": z.literal("IsNotNull"),
  "key": z.string().nullish(),
});

const AdvancedFilterCreate: z.ZodType = z.union([
  NumberInAdvancedFilterCreate,
  NumberNotInAdvancedFilterCreate,
  NumberLessThanAdvancedFilterCreate,
  NumberGreaterThanAdvancedFilterCreate,
  NumberLessThanOrEqualsAdvancedFilterCreate,
  NumberGreaterThanOrEqualsAdvancedFilterCreate,
  BoolEqualsAdvancedFilterCreate,
  StringInAdvancedFilterCreate,
  StringNotInAdvancedFilterCreate,
  StringBeginsWithAdvancedFilterCreate,
  StringEndsWithAdvancedFilterCreate,
  StringContainsAdvancedFilterCreate,
  NumberInRangeAdvancedFilterCreate,
  NumberNotInRangeAdvancedFilterCreate,
  StringNotBeginsWithAdvancedFilterCreate,
  StringNotEndsWithAdvancedFilterCreate,
  StringNotContainsAdvancedFilterCreate,
  IsNullOrUndefinedAdvancedFilterCreate,
  IsNotNullAdvancedFilterCreate,
  z.object({
    "operatorType": z.string().nullish(),
    "key": z.string().nullish(),
  }),
]);

const EventSubscriptionFilterCreate: z.ZodType = z.object({
  "subjectBeginsWith": z.string().nullish(),
  "subjectEndsWith": z.string().nullish(),
  "includedEventTypes": z.array(z.string()).nullish(),
  "isSubjectCaseSensitive": z.boolean().nullish(),
  "enableAdvancedFilteringOnArrays": z.boolean().nullish(),
  "advancedFilters": z.array(AdvancedFilterCreate).nullish(),
});

const RetryPolicyCreate: z.ZodType = z.object({
  "maxDeliveryAttempts": z.number().int().nullish(),
  "eventTimeToLiveInMinutes": z.number().int().nullish(),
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

const EventSubscriptionPropertiesCreate: z.ZodType = z.object({
  "destination": EventSubscriptionDestinationCreate.nullish(),
  "deliveryWithResourceIdentity": DeliveryWithResourceIdentityCreate.nullish(),
  "filter": EventSubscriptionFilterCreate.nullish(),
  "labels": z.array(z.string()).nullish(),
  "expirationTimeUtc": z.string().nullish(),
  "eventDeliverySchema": z.string().nullish(),
  "retryPolicy": RetryPolicyCreate.nullish(),
  "deadLetterDestination": DeadLetterDestinationCreate.nullish(),
  "deadLetterWithResourceIdentity": DeadLetterWithResourceIdentityCreate
    .nullish(),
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

const FederatedIdentityCredentialInfoUpdate: z.ZodType = z.object({
  "federatedClientId": z.string().nullish(),
});

const EventSubscriptionIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
  "federatedIdentityCredentialInfo": FederatedIdentityCredentialInfoUpdate
    .nullish(),
});

const DeliveryWithResourceIdentityUpdate: z.ZodType = z.object({
  "identity": EventSubscriptionIdentityUpdate.nullish(),
  "destination": EventSubscriptionDestinationUpdate.nullish(),
});

const NumberInAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("NumberIn"),
  "key": z.string().nullish(),
  "values": z.array(z.number()).nullish(),
});

const NumberNotInAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("NumberNotIn"),
  "key": z.string().nullish(),
  "values": z.array(z.number()).nullish(),
});

const NumberLessThanAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("NumberLessThan"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const NumberGreaterThanAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("NumberGreaterThan"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const NumberLessThanOrEqualsAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("NumberLessThanOrEquals"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const NumberGreaterThanOrEqualsAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("NumberGreaterThanOrEquals"),
  "key": z.string().nullish(),
  "value": z.number().nullish(),
});

const BoolEqualsAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("BoolEquals"),
  "key": z.string().nullish(),
  "value": z.boolean().nullish(),
});

const StringInAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("StringIn"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringNotInAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("StringNotIn"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringBeginsWithAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("StringBeginsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringEndsWithAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("StringEndsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringContainsAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("StringContains"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const NumberInRangeAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("NumberInRange"),
  "key": z.string().nullish(),
  "values": z.array(z.array(z.number())).nullish(),
});

const NumberNotInRangeAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("NumberNotInRange"),
  "key": z.string().nullish(),
  "values": z.array(z.array(z.number())).nullish(),
});

const StringNotBeginsWithAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("StringNotBeginsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringNotEndsWithAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("StringNotEndsWith"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const StringNotContainsAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("StringNotContains"),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const IsNullOrUndefinedAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("IsNullOrUndefined"),
  "key": z.string().nullish(),
});

const IsNotNullAdvancedFilterUpdate: z.ZodType = z.object({
  "operatorType": z.literal("IsNotNull"),
  "key": z.string().nullish(),
});

const AdvancedFilterUpdate: z.ZodType = z.union([
  NumberInAdvancedFilterUpdate,
  NumberNotInAdvancedFilterUpdate,
  NumberLessThanAdvancedFilterUpdate,
  NumberGreaterThanAdvancedFilterUpdate,
  NumberLessThanOrEqualsAdvancedFilterUpdate,
  NumberGreaterThanOrEqualsAdvancedFilterUpdate,
  BoolEqualsAdvancedFilterUpdate,
  StringInAdvancedFilterUpdate,
  StringNotInAdvancedFilterUpdate,
  StringBeginsWithAdvancedFilterUpdate,
  StringEndsWithAdvancedFilterUpdate,
  StringContainsAdvancedFilterUpdate,
  NumberInRangeAdvancedFilterUpdate,
  NumberNotInRangeAdvancedFilterUpdate,
  StringNotBeginsWithAdvancedFilterUpdate,
  StringNotEndsWithAdvancedFilterUpdate,
  StringNotContainsAdvancedFilterUpdate,
  IsNullOrUndefinedAdvancedFilterUpdate,
  IsNotNullAdvancedFilterUpdate,
  z.object({
    "operatorType": z.string().nullish(),
    "key": z.string().nullish(),
  }),
]);

const EventSubscriptionFilterUpdate: z.ZodType = z.object({
  "subjectBeginsWith": z.string().nullish(),
  "subjectEndsWith": z.string().nullish(),
  "includedEventTypes": z.array(z.string()).nullish(),
  "isSubjectCaseSensitive": z.boolean().nullish(),
  "enableAdvancedFilteringOnArrays": z.boolean().nullish(),
  "advancedFilters": z.array(AdvancedFilterUpdate).nullish(),
});

const RetryPolicyUpdate: z.ZodType = z.object({
  "maxDeliveryAttempts": z.number().int().nullish(),
  "eventTimeToLiveInMinutes": z.number().int().nullish(),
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

const EventSubscriptionDestination = z.looseObject({
  "endpointType": z.string().describe(
    "Type of the endpoint for the event subscription destination.",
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

const DeliveryWithResourceIdentity = z.looseObject({
  "identity": EventSubscriptionIdentity.describe(
    "The identity to use when delivering events.",
  ).nullish(),
  "destination": EventSubscriptionDestination.describe(
    "Information about the destination where events have to be delivered for the event subscription.\nUses the managed identity setup on the parent resource (namely, topic or domain) to acquire the authentication tokens being used during delivery.",
  ).nullish(),
});

const AdvancedFilter = z.looseObject({
  "operatorType": z.string().describe(
    "The operator type used for filtering, e.g., NumberIn, StringContains, BoolEquals and others.",
  ).nullish(),
  "key": z.string().describe(
    "The field/property in the event based on which you want to filter.",
  ).nullish(),
});

const EventSubscriptionFilter = z.looseObject({
  "subjectBeginsWith": z.string().describe(
    "An optional string to filter events for an event subscription based on a resource path prefix.\nThe format of this depends on the publisher of the events.\nWildcard characters are not supported in this path.",
  ).nullish(),
  "subjectEndsWith": z.string().describe(
    "An optional string to filter events for an event subscription based on a resource path suffix.\nWildcard characters are not supported in this path.",
  ).nullish(),
  "includedEventTypes": z.array(z.string()).describe(
    "A list of applicable event types that need to be part of the event subscription. If it is desired to subscribe to all default event types, set the IncludedEventTypes to null.",
  ).nullish(),
  "isSubjectCaseSensitive": z.boolean().describe(
    "Specifies if the SubjectBeginsWith and SubjectEndsWith properties of the filter\nshould be compared in a case sensitive manner.",
  ).nullish(),
  "enableAdvancedFilteringOnArrays": z.boolean().describe(
    "Allows advanced filters to be evaluated against an array of values instead of expecting a singular value.",
  ).nullish(),
  "advancedFilters": z.array(AdvancedFilter).describe(
    "An array of advanced filters that are used for filtering event subscriptions.",
  ).nullish(),
});

const RetryPolicy = z.looseObject({
  "maxDeliveryAttempts": z.number().int().describe(
    "Maximum number of delivery retry attempts for events.",
  ).nullish(),
  "eventTimeToLiveInMinutes": z.number().int().describe(
    "Time To Live (in minutes) for events.",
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

const EventSubscriptionProperties = z.looseObject({
  "topic": z.string().describe("Name of the topic of the event subscription.")
    .nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the event subscription.",
  ).nullish(),
  "destination": EventSubscriptionDestination.describe(
    "Information about the destination where events have to be delivered for the event subscription.\nUses Azure Event Grid's identity to acquire the authentication tokens being used during delivery / dead-lettering.",
  ).nullish(),
  "deliveryWithResourceIdentity": DeliveryWithResourceIdentity.describe(
    "Information about the destination where events have to be delivered for the event subscription.\nUses the managed identity setup on the parent resource (namely, topic or domain) to acquire the authentication tokens being used during delivery / dead-lettering.",
  ).nullish(),
  "filter": EventSubscriptionFilter.describe(
    "Information about the filter for the event subscription.",
  ).nullish(),
  "labels": z.array(z.string()).describe("List of user defined labels.")
    .nullish(),
  "expirationTimeUtc": z.string().describe(
    "Expiration time of the event subscription.",
  ).nullish(),
  "eventDeliverySchema": z.string().describe(
    "The event delivery schema for the event subscription.",
  ).nullish(),
  "retryPolicy": RetryPolicy.describe(
    "The retry policy for events. This can be used to configure maximum number of delivery attempts and time to live for events.",
  ).nullish(),
  "deadLetterDestination": DeadLetterDestination.describe(
    "The dead letter destination of the event subscription. Any event that cannot be delivered to its' destination is sent to the dead letter destination.\nUses Azure Event Grid's identity to acquire the authentication tokens being used during delivery / dead-lettering.",
  ).nullish(),
  "deadLetterWithResourceIdentity": DeadLetterWithResourceIdentity.describe(
    "The dead letter destination of the event subscription. Any event that cannot be delivered to its' destination is sent to the dead letter destination.\nUses the managed identity setup on the parent resource (namely, topic or domain) to acquire the authentication tokens being used during delivery / dead-lettering.",
  ).nullish(),
});

const EventSubscription = z.looseObject({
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
  "properties": EventSubscriptionProperties.describe(
    "Properties of the event subscription.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EventSubscriptionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "destination": EventSubscriptionDestinationUpdate.nullish(),
  "deliveryWithResourceIdentity": DeliveryWithResourceIdentityUpdate.nullish(),
  "filter": EventSubscriptionFilterUpdate.nullish(),
  "labels": z.array(z.string()).nullish(),
  "expirationTimeUtc": z.string().nullish(),
  "eventDeliverySchema": z.string().nullish(),
  "retryPolicy": RetryPolicyUpdate.nullish(),
  "deadLetterDestination": DeadLetterDestinationUpdate.nullish(),
  "deadLetterWithResourceIdentity": DeadLetterWithResourceIdentityUpdate
    .nullish(),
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
  "scope": z.string().describe(
    "Resource ID this event-subscription applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the event-subscription (path parameter eventSubscriptionName).",
  ).optional(),
  "properties": EventSubscriptionPropertiesInput.describe(
    "Properties of the event subscription.",
  ).nullish(),
  "destination": EventSubscriptionDestinationInput.describe(
    "Information about the destination where events have to be delivered for the event subscription.\nUses Azure Event Grid's identity to acquire the authentication tokens being used during delivery / dead-lettering.",
  ).nullish(),
  "deliveryWithResourceIdentity": DeliveryWithResourceIdentityInput.describe(
    "Information about the destination where events have to be delivered for the event subscription.\nUses the managed identity setup on the parent resource (topic / domain) to acquire the authentication tokens being used during delivery / dead-lettering.",
  ).nullish(),
  "filter": EventSubscriptionFilterInput.describe(
    "Information about the filter for the event subscription.",
  ).nullish(),
  "labels": z.array(z.string()).describe("List of user defined labels.")
    .nullish(),
  "expirationTimeUtc": z.string().describe(
    "Information about the expiration time for the event subscription.",
  ).nullish(),
  "eventDeliverySchema": z.string().describe(
    "The event delivery schema for the event subscription. Known values: EventGridSchema, CustomInputSchema, CloudEventSchemaV1_0.",
  ).nullish(),
  "retryPolicy": RetryPolicyInput.describe(
    "The retry policy for events. This can be used to configure maximum number of delivery attempts and time to live for events.",
  ).nullish(),
  "deadLetterDestination": DeadLetterDestinationInput.describe(
    "The dead letter destination of the event subscription. Any event that cannot be delivered to its' destination is sent to the dead letter destination.\nUses Azure Event Grid's identity to acquire the authentication tokens being used during delivery / dead-lettering.",
  ).nullish(),
  "deadLetterWithResourceIdentity": DeadLetterWithResourceIdentityInput
    .describe(
      "The dead letter destination of the event subscription. Any event that cannot be delivered to its' destination is sent to the dead letter destination.\nUses the managed identity setup on the parent resource (topic / domain) to acquire the authentication tokens being used during delivery / dead-lettering.",
    ).nullish(),
});

/** Swamp extension model for Microsoft.EventGrid/eventSubscriptions. Registered at `@swamp/azure/eventgrid/event-subscription`. */
export const model = {
  type: "@swamp/azure/eventgrid/event-subscription",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: getDeliveryAttributes, getFullUrl",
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
        "Microsoft.EventGrid/eventSubscriptions as last read from Azure",
      schema: EventSubscription,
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
      description: "A event-subscription found by list, named from its ARM ID",
      schema: EventSubscription,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the event-subscription, or converge it to the definition (PUT is idempotent).",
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
      description: "Get properties of an event subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the event-subscription is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Asynchronously updates an existing event subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an existing event subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List event-subscription resources; each is stored as an item named from its ARM ID. Operations: listGlobalByResourceGroup, listGlobalBySubscription, listByResource.",
      arguments: z.object({
        listOperation: z.enum([
          "listGlobalByResourceGroup",
          "listGlobalBySubscription",
          "listByResource",
        ]).default("listGlobalByResourceGroup")
          .describe("Which list operation to call"),
        "subscriptionId": z.string().describe("Path parameter subscriptionId.")
          .optional(),
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ).optional(),
        "$filter": z.string().describe(
          "The query used to filter the search results using OData syntax. Filtering is permitted on the 'name' property only and with limited number of OData operations. These operations are: the 'contains' function as well as the following logical operations: not, and, or, eq (for equal), and ne (for not equal). No arithmetic operations are supported. The following is a valid filter example: $filter=contains(namE, 'PATTERN') and name ne 'PATTERN-1'. The following is not a valid filter example: $filter=location eq 'westus'.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of results to return per page for the list operation. Valid range for top parameter is 1 to 100. If not specified, the default number of results to be returned is 20 items per page.",
        ).optional(),
        "providerNamespace": z.string().describe(
          "Path parameter providerNamespace.",
        ).optional(),
        "resourceTypeName": z.string().describe(
          "Path parameter resourceTypeName.",
        ).optional(),
        "resourceName": z.string().describe("Path parameter resourceName.")
          .optional(),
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
      description: "Get all delivery attributes for an event subscription.",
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
      description: "Get the full endpoint URL for an event subscription.",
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
