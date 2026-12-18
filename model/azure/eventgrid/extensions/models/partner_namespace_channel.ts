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

// Auto-generated extension model for @swamp/azure/eventgrid/partner-namespace-channel
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventGrid/partnerNamespaces/channels.
 *
 * Channel info.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}/channels/{channelName}",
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
      "2021-10-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}/channels/{channelName}",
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
      "2021-10-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}/channels/{channelName}",
    "lro": false,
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
      "2021-10-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}/channels/{channelName}",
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
      "2021-10-15-preview",
    ],
  },
  "list:listByPartnerNamespace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}/channels",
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
      "2021-10-15-preview",
    ],
  },
  "getFullUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}/channels/{channelName}/getFullUrl",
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
      "2021-10-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventGrid",
    "resourceType": "partnerNamespaces/channels",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerNamespaces/{partnerNamespaceName}/channels/{channelName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "partnerNamespaceName": "partnerNamespaceName",
      "channelName": "name",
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
      "2021-10-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-11-15-preview",
        null,
      ],
      [
        "properties",
        "2022-06-15",
        null,
      ],
      [
        "properties.channelType",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerTopicInfo",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerTopicInfo.azureSubscriptionId",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerTopicInfo.resourceGroupName",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerTopicInfo.name",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerTopicInfo.eventTypeInfo",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerTopicInfo.eventTypeInfo.kind",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerTopicInfo.eventTypeInfo.inlineEventTypes",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerTopicInfo.source",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerDestinationInfo",
        "2021-10-15-preview",
        null,
      ],
      [
        "properties.partnerDestinationInfo.azureSubscriptionId",
        "2021-10-15-preview",
        null,
      ],
      [
        "properties.partnerDestinationInfo.resourceGroupName",
        "2021-10-15-preview",
        null,
      ],
      [
        "properties.partnerDestinationInfo.name",
        "2021-10-15-preview",
        null,
      ],
      [
        "properties.partnerDestinationInfo.endpointType",
        "2021-10-15-preview",
        null,
      ],
      [
        "properties.partnerDestinationInfo.endpointServiceContext",
        "2021-10-15-preview",
        null,
      ],
      [
        "properties.partnerDestinationInfo.resourceMoveChangeHistory",
        "2021-10-15-preview",
        null,
      ],
      [
        "properties.partnerDestinationInfo.resourceMoveChangeHistory[].azureSubscriptionId",
        "2021-10-15-preview",
        null,
      ],
      [
        "properties.partnerDestinationInfo.resourceMoveChangeHistory[].resourceGroupName",
        "2021-10-15-preview",
        null,
      ],
      [
        "properties.partnerDestinationInfo.resourceMoveChangeHistory[].changedTimeUtc",
        "2021-10-15-preview",
        null,
      ],
      [
        "properties.messageForActivation",
        "2022-06-15",
        null,
      ],
      [
        "properties.provisioningState",
        "2022-06-15",
        null,
      ],
      [
        "properties.readinessState",
        "2022-06-15",
        null,
      ],
      [
        "properties.expirationTimeIfNotActivatedUtc",
        "2022-06-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const InlineEventPropertiesInput = z.object({
  "description": z.string().describe("The description for the inline event.")
    .nullish(),
  "displayName": z.string().describe("The displayName for the inline event.")
    .nullish(),
  "documentationUrl": z.string().describe(
    "The documentationUrl for the inline event.",
  ).nullish(),
  "dataSchemaUrl": z.string().describe(
    "The dataSchemaUrl for the inline event.",
  ).nullish(),
});

const EventTypeInfoInput = z.object({
  "kind": z.string().describe(
    "The kind of event type used. Known values: Inline.",
  ).nullish(),
  "inlineEventTypes": z.record(
    z.string(),
    InlineEventPropertiesInput.nullable(),
  ).describe(
    'A collection of inline event types for the resource. The inline event type keys are of type string which represents the name of the event.\nAn example of a valid inline event name is "Contoso.OrderCreated".\nThe inline event type values are of type InlineEventProperties and will contain additional information for every inline event type.',
  ).nullish(),
});

const PartnerTopicInfoInput = z.object({
  "azureSubscriptionId": z.string().describe(
    "Azure subscription ID of the subscriber. The partner topic associated with the channel will be\ncreated under this Azure subscription.",
  ).nullish(),
  "resourceGroupName": z.string().describe(
    "Azure Resource Group of the subscriber. The partner topic associated with the channel will be\ncreated under this resource group.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the partner topic associated with the channel.",
  ).nullish(),
  "eventTypeInfo": EventTypeInfoInput.describe(
    "Event Type Information for the partner topic. This information is provided by the publisher and can be used by the\nsubscriber to view different types of events that are published.",
  ).nullish(),
  "source": z.string().describe(
    "The source information is provided by the publisher to determine the scope or context from which the events\nare originating. This information can be used by the subscriber during the approval process of the\ncreated partner topic.",
  ).nullish(),
});

const ResourceMoveChangeHistoryInput = z.object({
  "azureSubscriptionId": z.string().describe(
    "Azure subscription ID of the resource.",
  ).nullish(),
  "resourceGroupName": z.string().describe(
    "Azure Resource Group of the resource.",
  ).nullish(),
  "changedTimeUtc": z.string().describe(
    "UTC timestamp of when the resource was changed.",
  ).nullish(),
});

const PartnerDestinationInfoInput = z.looseObject({
  "azureSubscriptionId": z.string().describe(
    "Azure subscription ID of the subscriber. The partner destination associated with the channel will be\ncreated under this Azure subscription.",
  ).nullish(),
  "resourceGroupName": z.string().describe(
    "Azure Resource Group of the subscriber. The partner destination associated with the channel will be\ncreated under this resource group.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the partner destination associated with the channel.",
  ).nullish(),
  "endpointType": z.string().describe(
    "Type of the endpoint for the partner destination Known values: WebHook.",
  ),
  "endpointServiceContext": z.string().describe(
    "Additional context of the partner destination endpoint.",
  ).nullish(),
  "resourceMoveChangeHistory": z.array(ResourceMoveChangeHistoryInput).describe(
    "Change history of the resource move.",
  ).nullish(),
});

const ChannelPropertiesInput = z.object({
  "channelType": z.string().describe(
    "The type of the event channel which represents the direction flow of events. Known values: PartnerTopic, PartnerDestination.",
  ).nullish(),
  "partnerTopicInfo": PartnerTopicInfoInput.describe(
    "This property should be populated when channelType is PartnerTopic and represents information about the partner topic resource corresponding to the channel.",
  ).nullish(),
  "partnerDestinationInfo": PartnerDestinationInfoInput.describe(
    "This property should be populated when channelType is PartnerDestination and represents information about the partner destination resource corresponding to the channel.",
  ).nullish(),
  "messageForActivation": z.string().describe(
    "Context or helpful message that can be used during the approval process by the subscriber.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the channel. Known values: Creating, Updating, Deleting, Succeeded, Canceled, Failed, IdleDueToMirroredPartnerTopicDeletion, IdleDueToMirroredPartnerDestinationDeletion.",
  ).nullish(),
  "readinessState": z.string().describe(
    "The readiness state of the corresponding partner topic. Known values: NeverActivated, Activated.",
  ).nullish(),
  "expirationTimeIfNotActivatedUtc": z.string().describe(
    "Expiration time of the channel. If this timer expires while the corresponding partner topic is never activated,\nthe channel and corresponding partner topic are deleted.",
  ).nullish(),
});

const PartnerClientAuthenticationInput = z.looseObject({
  "clientAuthenticationType": z.string().describe(
    "Type of client authentication Known values: AzureAD.",
  ),
});

const WebhookPartnerDestinationPropertiesInput = z.object({
  "endpointUrl": z.string().describe(
    "The URL that represents the endpoint of the partner destination.",
  ).nullish(),
  "endpointBaseUrl": z.string().describe(
    "The base URL that represents the endpoint of the partner destination.",
  ).nullish(),
  "clientAuthentication": PartnerClientAuthenticationInput.describe(
    "Partner client authentication",
  ).nullish(),
});

const InlineEventPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "displayName": z.string().nullish(),
  "documentationUrl": z.string().nullish(),
  "dataSchemaUrl": z.string().nullish(),
});

const EventTypeInfoCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "inlineEventTypes": z.record(
    z.string(),
    InlineEventPropertiesCreate.nullable(),
  ).nullish(),
});

const PartnerTopicInfoCreate: z.ZodType = z.object({
  "azureSubscriptionId": z.string().nullish(),
  "resourceGroupName": z.string().nullish(),
  "name": z.string().nullish(),
  "eventTypeInfo": EventTypeInfoCreate.nullish(),
  "source": z.string().nullish(),
});

const ResourceMoveChangeHistoryCreate: z.ZodType = z.object({
  "azureSubscriptionId": z.string().nullish(),
  "resourceGroupName": z.string().nullish(),
  "changedTimeUtc": z.string().nullish(),
});

const AzureADPartnerClientAuthenticationPropertiesCreate: z.ZodType = z.object({
  "azureActiveDirectoryTenantId": z.string().nullish(),
  "azureActiveDirectoryApplicationIdOrUri": z.string().nullish(),
});

const AzureADPartnerClientAuthenticationCreate: z.ZodType = z.object({
  "clientAuthenticationType": z.literal("AzureAD"),
  "properties": AzureADPartnerClientAuthenticationPropertiesCreate.nullish(),
});

const PartnerClientAuthenticationCreate: z.ZodType = z.union([
  AzureADPartnerClientAuthenticationCreate,
  z.object({
    "clientAuthenticationType": z.string().nullish(),
  }),
]);

const WebhookPartnerDestinationPropertiesCreate: z.ZodType = z.object({
  "endpointUrl": z.string().nullish(),
  "endpointBaseUrl": z.string().nullish(),
  "clientAuthentication": PartnerClientAuthenticationCreate.nullish(),
});

const WebhookPartnerDestinationInfoCreate: z.ZodType = z.object({
  "azureSubscriptionId": z.string().nullish(),
  "resourceGroupName": z.string().nullish(),
  "name": z.string().nullish(),
  "endpointType": z.literal("WebHook"),
  "endpointServiceContext": z.string().nullish(),
  "resourceMoveChangeHistory": z.array(ResourceMoveChangeHistoryCreate)
    .nullish(),
  "properties": WebhookPartnerDestinationPropertiesCreate.nullish(),
});

const PartnerDestinationInfoCreate: z.ZodType = z.union([
  WebhookPartnerDestinationInfoCreate,
  z.object({
    "azureSubscriptionId": z.string().nullish(),
    "resourceGroupName": z.string().nullish(),
    "name": z.string().nullish(),
    "endpointType": z.string().nullish(),
    "endpointServiceContext": z.string().nullish(),
    "resourceMoveChangeHistory": z.array(ResourceMoveChangeHistoryCreate)
      .nullish(),
  }),
]);

const ChannelPropertiesCreate: z.ZodType = z.object({
  "channelType": z.string().nullish(),
  "partnerTopicInfo": PartnerTopicInfoCreate.nullish(),
  "partnerDestinationInfo": PartnerDestinationInfoCreate.nullish(),
  "messageForActivation": z.string().nullish(),
  "provisioningState": z.string().nullish(),
  "readinessState": z.string().nullish(),
  "expirationTimeIfNotActivatedUtc": z.string().nullish(),
});

const AzureADPartnerClientAuthenticationPropertiesUpdate: z.ZodType = z.object({
  "azureActiveDirectoryTenantId": z.string().nullish(),
  "azureActiveDirectoryApplicationIdOrUri": z.string().nullish(),
});

const AzureADPartnerClientAuthenticationUpdate: z.ZodType = z.object({
  "clientAuthenticationType": z.literal("AzureAD"),
  "properties": AzureADPartnerClientAuthenticationPropertiesUpdate.nullish(),
});

const PartnerClientAuthenticationUpdate: z.ZodType = z.union([
  AzureADPartnerClientAuthenticationUpdate,
  z.object({
    "clientAuthenticationType": z.string().nullish(),
  }),
]);

const WebhookPartnerDestinationPropertiesUpdate: z.ZodType = z.object({
  "endpointUrl": z.string().nullish(),
  "endpointBaseUrl": z.string().nullish(),
  "clientAuthentication": PartnerClientAuthenticationUpdate.nullish(),
});

const WebhookUpdatePartnerDestinationInfoUpdate: z.ZodType = z.object({
  "endpointType": z.literal("WebHook"),
  "properties": WebhookPartnerDestinationPropertiesUpdate.nullish(),
});

const PartnerUpdateDestinationInfoUpdate: z.ZodType = z.union([
  WebhookUpdatePartnerDestinationInfoUpdate,
  z.object({
    "endpointType": z.string().nullish(),
  }),
]);

const InlineEventPropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "displayName": z.string().nullish(),
  "documentationUrl": z.string().nullish(),
  "dataSchemaUrl": z.string().nullish(),
});

const EventTypeInfoUpdate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "inlineEventTypes": z.record(
    z.string(),
    InlineEventPropertiesUpdate.nullable(),
  ).nullish(),
});

const PartnerUpdateTopicInfoUpdate: z.ZodType = z.object({
  "eventTypeInfo": EventTypeInfoUpdate.nullish(),
});

const ChannelUpdateParametersPropertiesUpdate: z.ZodType = z.object({
  "expirationTimeIfNotActivatedUtc": z.string().nullish(),
  "partnerDestinationInfo": PartnerUpdateDestinationInfoUpdate.nullish(),
  "partnerTopicInfo": PartnerUpdateTopicInfoUpdate.nullish(),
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

const InlineEventProperties = z.looseObject({
  "description": z.string().describe("The description for the inline event.")
    .nullish(),
  "displayName": z.string().describe("The displayName for the inline event.")
    .nullish(),
  "documentationUrl": z.string().describe(
    "The documentationUrl for the inline event.",
  ).nullish(),
  "dataSchemaUrl": z.string().describe(
    "The dataSchemaUrl for the inline event.",
  ).nullish(),
});

const EventTypeInfo = z.looseObject({
  "kind": z.string().describe("The kind of event type used.").nullish(),
  "inlineEventTypes": z.record(z.string(), InlineEventProperties.nullable())
    .describe(
      'A collection of inline event types for the resource. The inline event type keys are of type string which represents the name of the event.\nAn example of a valid inline event name is "Contoso.OrderCreated".\nThe inline event type values are of type InlineEventProperties and will contain additional information for every inline event type.',
    ).nullish(),
});

const PartnerTopicInfo = z.looseObject({
  "azureSubscriptionId": z.string().describe(
    "Azure subscription ID of the subscriber. The partner topic associated with the channel will be\ncreated under this Azure subscription.",
  ).nullish(),
  "resourceGroupName": z.string().describe(
    "Azure Resource Group of the subscriber. The partner topic associated with the channel will be\ncreated under this resource group.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the partner topic associated with the channel.",
  ).nullish(),
  "eventTypeInfo": EventTypeInfo.describe(
    "Event Type Information for the partner topic. This information is provided by the publisher and can be used by the\nsubscriber to view different types of events that are published.",
  ).nullish(),
  "source": z.string().describe(
    "The source information is provided by the publisher to determine the scope or context from which the events\nare originating. This information can be used by the subscriber during the approval process of the\ncreated partner topic.",
  ).nullish(),
});

const ResourceMoveChangeHistory = z.looseObject({
  "azureSubscriptionId": z.string().describe(
    "Azure subscription ID of the resource.",
  ).nullish(),
  "resourceGroupName": z.string().describe(
    "Azure Resource Group of the resource.",
  ).nullish(),
  "changedTimeUtc": z.string().describe(
    "UTC timestamp of when the resource was changed.",
  ).nullish(),
});

const PartnerDestinationInfo = z.looseObject({
  "azureSubscriptionId": z.string().describe(
    "Azure subscription ID of the subscriber. The partner destination associated with the channel will be\ncreated under this Azure subscription.",
  ).nullish(),
  "resourceGroupName": z.string().describe(
    "Azure Resource Group of the subscriber. The partner destination associated with the channel will be\ncreated under this resource group.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the partner destination associated with the channel.",
  ).nullish(),
  "endpointType": z.string().describe(
    "Type of the endpoint for the partner destination",
  ).nullish(),
  "endpointServiceContext": z.string().describe(
    "Additional context of the partner destination endpoint.",
  ).nullish(),
  "resourceMoveChangeHistory": z.array(ResourceMoveChangeHistory).describe(
    "Change history of the resource move.",
  ).nullish(),
});

const ChannelProperties = z.looseObject({
  "channelType": z.string().describe(
    "The type of the event channel which represents the direction flow of events.",
  ).nullish(),
  "partnerTopicInfo": PartnerTopicInfo.describe(
    "This property should be populated when channelType is PartnerTopic and represents information about the partner topic resource corresponding to the channel.",
  ).nullish(),
  "partnerDestinationInfo": PartnerDestinationInfo.describe(
    "This property should be populated when channelType is PartnerDestination and represents information about the partner destination resource corresponding to the channel.",
  ).nullish(),
  "messageForActivation": z.string().describe(
    "Context or helpful message that can be used during the approval process by the subscriber.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state of the channel.")
    .nullish(),
  "readinessState": z.string().describe(
    "The readiness state of the corresponding partner topic.",
  ).nullish(),
  "expirationTimeIfNotActivatedUtc": z.string().describe(
    "Expiration time of the channel. If this timer expires while the corresponding partner topic is never activated,\nthe channel and corresponding partner topic are deleted.",
  ).nullish(),
});

const Channel = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the channel.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ChannelProperties.describe("Properties of the Channel.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ChannelPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ChannelUpdateParametersPropertiesUpdate.nullish(),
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
  "partnerNamespaceName": z.string().describe(
    "Path parameter partnerNamespaceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the partner-namespace-channel (path parameter channelName).",
  ).optional(),
  "properties": z.object({
    "channelType": z.string().describe(
      "The type of the event channel which represents the direction flow of events. Known values: PartnerTopic, PartnerDestination.",
    ).nullish(),
    "partnerTopicInfo": z.object({
      "azureSubscriptionId": z.string().describe(
        "Azure subscription ID of the subscriber. The partner topic associated with the channel will be\ncreated under this Azure subscription.",
      ).nullish(),
      "resourceGroupName": z.string().describe(
        "Azure Resource Group of the subscriber. The partner topic associated with the channel will be\ncreated under this resource group.",
      ).nullish(),
      "name": z.string().describe(
        "Name of the partner topic associated with the channel.",
      ).nullish(),
      "eventTypeInfo": EventTypeInfoInput.describe(
        "Event Type Information for the partner topic. This information is provided by the publisher and can be used by the\nsubscriber to view different types of events that are published.",
      ).nullish(),
      "source": z.string().describe(
        "The source information is provided by the publisher to determine the scope or context from which the events\nare originating. This information can be used by the subscriber during the approval process of the\ncreated partner topic.",
      ).nullish(),
    }).describe(
      "This property should be populated when channelType is PartnerTopic and represents information about the partner topic resource corresponding to the channel.",
    ).nullish(),
    "partnerDestinationInfo": z.looseObject({
      "azureSubscriptionId": z.string().describe(
        "Azure subscription ID of the subscriber. The partner destination associated with the channel will be\ncreated under this Azure subscription.",
      ).nullish(),
      "resourceGroupName": z.string().describe(
        "Azure Resource Group of the subscriber. The partner destination associated with the channel will be\ncreated under this resource group.",
      ).nullish(),
      "name": z.string().describe(
        "Name of the partner destination associated with the channel.",
      ).nullish(),
      "endpointType": z.union([z.string(), z.literal("WebHook")]).describe(
        "Type of the endpoint for the partner destination Known values: WebHook.",
      ).nullish(),
      "endpointServiceContext": z.string().describe(
        "Additional context of the partner destination endpoint.",
      ).nullish(),
      "resourceMoveChangeHistory": z.array(ResourceMoveChangeHistoryInput)
        .describe("Change history of the resource move.").nullish(),
      "properties": WebhookPartnerDestinationPropertiesInput.describe(
        "WebHook Properties of the partner destination.",
      ).nullish(),
    }).describe(
      "This property should be populated when channelType is PartnerDestination and represents information about the partner destination resource corresponding to the channel.",
    ).nullish(),
    "messageForActivation": z.string().describe(
      "Context or helpful message that can be used during the approval process by the subscriber.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "Provisioning state of the channel. Known values: Creating, Updating, Deleting, Succeeded, Canceled, Failed, IdleDueToMirroredPartnerTopicDeletion, IdleDueToMirroredPartnerDestinationDeletion.",
    ).nullish(),
    "readinessState": z.string().describe(
      "The readiness state of the corresponding partner topic. Known values: NeverActivated, Activated.",
    ).nullish(),
    "expirationTimeIfNotActivatedUtc": z.string().describe(
      "Expiration time of the channel. If this timer expires while the corresponding partner topic is never activated,\nthe channel and corresponding partner topic are deleted.",
    ).nullish(),
  }).describe("Properties of the Channel.").nullish(),
});

/** Swamp extension model for Microsoft.EventGrid/partnerNamespaces/channels. Registered at `@swamp/azure/eventgrid/partner-namespace-channel`. */
export const model = {
  type: "@swamp/azure/eventgrid/partner-namespace-channel",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.EventGrid/partnerNamespaces/channels as last read from Azure",
      schema: Channel,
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
        "A partner-namespace-channel found by list, named from its ARM ID",
      schema: Channel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the partner-namespace-channel, or converge it to the definition (PUT is idempotent).",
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
      description: "Get properties of a channel.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the partner-namespace-channel is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Synchronously updates a channel with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an existing channel.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List partner-namespace-channel resources; each is stored as an item named from its ARM ID. Operations: listByPartnerNamespace.",
      arguments: z.object({
        listOperation: z.enum(["listByPartnerNamespace"]).default(
          "listByPartnerNamespace",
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
    "getFullUrl": {
      description:
        "Get the full endpoint URL of a partner destination channel.",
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
