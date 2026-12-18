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

// Auto-generated extension model for @swamp/azure/eventgrid/domain
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventGrid/domains.
 *
 * EventGrid Domain.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/domains/{domainName}",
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
      "2018-09-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/domains/{domainName}",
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
      "2018-09-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/domains/{domainName}",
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
      "2018-09-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/domains/{domainName}",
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
      "2018-09-15-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/domains",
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
      "2018-09-15-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EventGrid/domains",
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
      "2018-09-15-preview",
    ],
  },
  "listSharedAccessKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/domains/{domainName}/listKeys",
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
      "2018-09-15-preview",
    ],
  },
  "regenerateKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/domains/{domainName}/regenerateKey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyName",
        "wire": "keyName",
      },
    ],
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
      "2018-09-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventGrid",
    "resourceType": "domains",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/domains/{domainName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "domainName": "name",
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
      "2018-09-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-11-15-preview",
        null,
      ],
      [
        "tags",
        "2019-06-01",
        null,
      ],
      [
        "location",
        "2019-06-01",
        null,
      ],
      [
        "properties",
        "2019-06-01",
        null,
      ],
      [
        "properties.minimumTlsVersionAllowed",
        "2025-02-15",
        null,
      ],
      [
        "properties.inputSchema",
        "2020-06-01",
        null,
      ],
      [
        "properties.eventTypeInfo",
        "2025-02-15",
        null,
      ],
      [
        "properties.eventTypeInfo.kind",
        "2025-02-15",
        null,
      ],
      [
        "properties.eventTypeInfo.inlineEventTypes",
        "2025-02-15",
        null,
      ],
      [
        "properties.inputSchemaMapping",
        "2020-06-01",
        null,
      ],
      [
        "properties.inputSchemaMapping.inputSchemaMappingType",
        "2020-06-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2020-06-01",
        null,
      ],
      [
        "properties.inboundIpRules",
        "2020-06-01",
        null,
      ],
      [
        "properties.inboundIpRules[].ipMask",
        "2020-06-01",
        null,
      ],
      [
        "properties.inboundIpRules[].action",
        "2020-06-01",
        null,
      ],
      [
        "properties.disableLocalAuth",
        "2021-12-01",
        null,
      ],
      [
        "properties.autoCreateTopicWithFirstSubscription",
        "2021-12-01",
        null,
      ],
      [
        "properties.autoDeleteTopicWithLastSubscription",
        "2021-12-01",
        null,
      ],
      [
        "properties.dataResidencyBoundary",
        "2022-06-15",
        null,
      ],
      [
        "sku",
        "2020-04-01-preview",
        null,
      ],
      [
        "sku.name",
        "2020-04-01-preview",
        null,
      ],
      [
        "identity",
        "2021-12-01",
        null,
      ],
      [
        "identity.type",
        "2021-12-01",
        null,
      ],
      [
        "identity.principalId",
        "2021-12-01",
        null,
      ],
      [
        "identity.tenantId",
        "2021-12-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-12-01",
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

const InputSchemaMappingInput = z.looseObject({
  "inputSchemaMappingType": z.string().describe(
    "Type of the custom mapping Known values: Json.",
  ),
});

const InboundIpRuleInput = z.object({
  "ipMask": z.string().describe("IP Address in CIDR notation e.g., 10.0.0.0/8.")
    .nullish(),
  "action": z.string().describe(
    "Action to perform based on the match or no match of the IpMask. Known values: Allow.",
  ).nullish(),
});

const DomainPropertiesInput = z.object({
  "minimumTlsVersionAllowed": z.string().describe(
    "Minimum TLS version of the publisher allowed to publish to this domain Known values: 1.0, 1.1, 1.2, 1.3.",
  ).nullish(),
  "inputSchema": z.string().describe(
    "This determines the format that Event Grid should expect for incoming events published to the Event Grid Domain Resource. Known values: EventGridSchema, CustomEventSchema, CloudEventSchemaV1_0.",
  ).nullish(),
  "eventTypeInfo": EventTypeInfoInput.describe(
    "Event Type Information for the domain. This information is provided by the publisher and can be used by the\nsubscriber to view different types of events that are published.",
  ).nullish(),
  "inputSchemaMapping": InputSchemaMappingInput.describe(
    "Information about the InputSchemaMapping which specified the info about mapping event payload.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    'This determines if traffic is allowed over public network. By default it is enabled.\nYou can further restrict to specific IPs by configuring <seealso cref="P:Microsoft.Azure.Events.ResourceProvider.Common.Contracts.DomainProperties.InboundIpRules" /> Known values: Enabled, Disabled, SecuredByPerimeter.',
  ).nullish(),
  "inboundIpRules": z.array(InboundIpRuleInput).describe(
    "This can be used to restrict traffic from specific IPs instead of all IPs. Note: These are considered only if PublicNetworkAccess is enabled.",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "This boolean is used to enable or disable local auth. Default value is false. When the property is set to true, only Microsoft Entra ID token will be used to authenticate if user is allowed to publish to the domain.",
  ).nullish(),
  "autoCreateTopicWithFirstSubscription": z.boolean().describe(
    "This Boolean is used to specify the creation mechanism for 'all' the Event Grid Domain Topics associated with this Event Grid Domain resource.\nIn this context, creation of domain topic can be auto-managed (when true) or self-managed (when false). The default value for this property is true.\nWhen this property is null or set to true, Event Grid is responsible of automatically creating the domain topic when the first event subscription is\ncreated at the scope of the domain topic. If this property is set to false, then creating the first event subscription will require creating a domain topic\nby the user. The self-management mode can be used if the user wants full control of when the domain topic is created, while auto-managed mode provides the\nflexibility to perform less operations and manage fewer resources by the user. Also, note that in auto-managed creation mode, user is allowed to create the\ndomain topic on demand if needed.",
  ).nullish(),
  "autoDeleteTopicWithLastSubscription": z.boolean().describe(
    "This Boolean is used to specify the deletion mechanism for 'all' the Event Grid Domain Topics associated with this Event Grid Domain resource.\nIn this context, deletion of domain topic can be auto-managed (when true) or self-managed (when false). The default value for this property is true.\nWhen this property is set to true, Event Grid is responsible of automatically deleting the domain topic when the last event subscription at the scope\nof the domain topic is deleted. If this property is set to false, then the user needs to manually delete the domain topic when it is no longer needed\n(e.g., when last event subscription is deleted and the resource needs to be cleaned up). The self-management mode can be used if the user wants full\ncontrol of when the domain topic needs to be deleted, while auto-managed mode provides the flexibility to perform less operations and manage fewer\nresources by the user.",
  ).nullish(),
  "dataResidencyBoundary": z.string().describe(
    "Data Residency Boundary of the resource. Known values: WithinGeopair, WithinRegion.",
  ).nullish(),
});

const ResourceSkuInput = z.object({
  "name": z.string().describe(
    "The Sku name of the resource. The possible values are: Basic or Premium. Known values: Basic, Premium.",
  ).nullish(),
});

const UserIdentityPropertiesInput = z.object({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const IdentityInfoInput = z.object({
  "type": z.string().describe(
    "The type of managed identity used. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user-assigned identities. The type 'None' will remove any identity. Known values: None, SystemAssigned, UserAssigned, SystemAssigned, UserAssigned.",
  ).nullish(),
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesInput.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.\nThis property is currently not used and reserved for future usage.",
  ).nullish(),
});

const JsonFieldInput = z.object({
  "sourceField": z.string().describe(
    "Name of a field in the input event schema that's to be used as the source of a mapping.",
  ).nullish(),
});

const JsonFieldWithDefaultInput = z.object({
  "sourceField": z.string().describe(
    "Name of a field in the input event schema that's to be used as the source of a mapping.",
  ).nullish(),
  "defaultValue": z.string().describe(
    "The default value to be used for mapping when a SourceField is not provided or if there's no property with the specified name in the published JSON event payload.",
  ).nullish(),
});

const JsonInputSchemaMappingPropertiesInput = z.object({
  "id": JsonFieldInput.describe(
    "The mapping information for the Id property of the Event Grid Event.",
  ).nullish(),
  "topic": JsonFieldInput.describe(
    "The mapping information for the Topic property of the Event Grid Event.",
  ).nullish(),
  "eventTime": JsonFieldInput.describe(
    "The mapping information for the EventTime property of the Event Grid Event.",
  ).nullish(),
  "eventType": JsonFieldWithDefaultInput.describe(
    "The mapping information for the EventType property of the Event Grid Event.",
  ).nullish(),
  "subject": JsonFieldWithDefaultInput.describe(
    "The mapping information for the Subject property of the Event Grid Event.",
  ).nullish(),
  "dataVersion": JsonFieldWithDefaultInput.describe(
    "The mapping information for the DataVersion property of the Event Grid Event.",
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

const JsonFieldCreate: z.ZodType = z.object({
  "sourceField": z.string().nullish(),
});

const JsonFieldWithDefaultCreate: z.ZodType = z.object({
  "sourceField": z.string().nullish(),
  "defaultValue": z.string().nullish(),
});

const JsonInputSchemaMappingPropertiesCreate: z.ZodType = z.object({
  "id": JsonFieldCreate.nullish(),
  "topic": JsonFieldCreate.nullish(),
  "eventTime": JsonFieldCreate.nullish(),
  "eventType": JsonFieldWithDefaultCreate.nullish(),
  "subject": JsonFieldWithDefaultCreate.nullish(),
  "dataVersion": JsonFieldWithDefaultCreate.nullish(),
});

const JsonInputSchemaMappingCreate: z.ZodType = z.object({
  "inputSchemaMappingType": z.literal("Json"),
  "properties": JsonInputSchemaMappingPropertiesCreate.nullish(),
});

const InputSchemaMappingCreate: z.ZodType = z.union([
  JsonInputSchemaMappingCreate,
  z.object({
    "inputSchemaMappingType": z.string().nullish(),
  }),
]);

const InboundIpRuleCreate: z.ZodType = z.object({
  "ipMask": z.string().nullish(),
  "action": z.string().nullish(),
});

const DomainPropertiesCreate: z.ZodType = z.object({
  "minimumTlsVersionAllowed": z.string().nullish(),
  "inputSchema": z.string().nullish(),
  "eventTypeInfo": EventTypeInfoCreate.nullish(),
  "inputSchemaMapping": InputSchemaMappingCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "inboundIpRules": z.array(InboundIpRuleCreate).nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "autoCreateTopicWithFirstSubscription": z.boolean().nullish(),
  "autoDeleteTopicWithLastSubscription": z.boolean().nullish(),
  "dataResidencyBoundary": z.string().nullish(),
});

const ResourceSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const UserIdentityPropertiesCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const IdentityInfoCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesCreate.nullable(),
  ).nullish(),
});

const InboundIpRuleUpdate: z.ZodType = z.object({
  "ipMask": z.string().nullish(),
  "action": z.string().nullish(),
});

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

const DomainUpdateParameterPropertiesUpdate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
  "inboundIpRules": z.array(InboundIpRuleUpdate).nullish(),
  "minimumTlsVersionAllowed": z.string().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "autoCreateTopicWithFirstSubscription": z.boolean().nullish(),
  "autoDeleteTopicWithLastSubscription": z.boolean().nullish(),
  "dataResidencyBoundary": z.string().nullish(),
  "eventTypeInfo": EventTypeInfoUpdate.nullish(),
});

const UserIdentityPropertiesUpdate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const IdentityInfoUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesUpdate.nullable(),
  ).nullish(),
});

const ResourceSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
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

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The ARM identifier for Private Endpoint.")
    .nullish(),
});

const ConnectionState = z.looseObject({
  "status": z.string().describe("Status of the connection.").nullish(),
  "description": z.string().describe("Description of the connection state.")
    .nullish(),
  "actionsRequired": z.string().describe("Actions required (if any).")
    .nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe(
    "The Private Endpoint resource for this Connection.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe(
    "GroupIds from the private link service resource.",
  ).nullish(),
  "privateLinkServiceConnectionState": ConnectionState.describe(
    "Details about the state of the connection.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Private Endpoint Connection.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the private endpoint connection connection.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Properties of the PrivateEndpointConnection.",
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

const InputSchemaMapping = z.looseObject({
  "inputSchemaMappingType": z.string().describe("Type of the custom mapping")
    .nullish(),
});

const InboundIpRule = z.looseObject({
  "ipMask": z.string().describe("IP Address in CIDR notation e.g., 10.0.0.0/8.")
    .nullish(),
  "action": z.string().describe(
    "Action to perform based on the match or no match of the IpMask.",
  ).nullish(),
});

const DomainProperties = z.looseObject({
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connections.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Event Grid Domain Resource.",
  ).nullish(),
  "minimumTlsVersionAllowed": z.string().describe(
    "Minimum TLS version of the publisher allowed to publish to this domain",
  ).nullish(),
  "endpoint": z.string().describe(
    "Endpoint for the Event Grid Domain Resource which is used for publishing the events.",
  ).nullish(),
  "inputSchema": z.string().describe(
    "This determines the format that Event Grid should expect for incoming events published to the Event Grid Domain Resource.",
  ).nullish(),
  "eventTypeInfo": EventTypeInfo.describe(
    "Event Type Information for the domain. This information is provided by the publisher and can be used by the\nsubscriber to view different types of events that are published.",
  ).nullish(),
  "inputSchemaMapping": InputSchemaMapping.describe(
    "Information about the InputSchemaMapping which specified the info about mapping event payload.",
  ).nullish(),
  "metricResourceId": z.string().describe(
    "Metric resource id for the Event Grid Domain Resource.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    'This determines if traffic is allowed over public network. By default it is enabled.\nYou can further restrict to specific IPs by configuring <seealso cref="P:Microsoft.Azure.Events.ResourceProvider.Common.Contracts.DomainProperties.InboundIpRules" />',
  ).nullish(),
  "inboundIpRules": z.array(InboundIpRule).describe(
    "This can be used to restrict traffic from specific IPs instead of all IPs. Note: These are considered only if PublicNetworkAccess is enabled.",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "This boolean is used to enable or disable local auth. Default value is false. When the property is set to true, only Microsoft Entra ID token will be used to authenticate if user is allowed to publish to the domain.",
  ).nullish(),
  "autoCreateTopicWithFirstSubscription": z.boolean().describe(
    "This Boolean is used to specify the creation mechanism for 'all' the Event Grid Domain Topics associated with this Event Grid Domain resource.\nIn this context, creation of domain topic can be auto-managed (when true) or self-managed (when false). The default value for this property is true.\nWhen this property is null or set to true, Event Grid is responsible of automatically creating the domain topic when the first event subscription is\ncreated at the scope of the domain topic. If this property is set to false, then creating the first event subscription will require creating a domain topic\nby the user. The self-management mode can be used if the user wants full control of when the domain topic is created, while auto-managed mode provides the\nflexibility to perform less operations and manage fewer resources by the user. Also, note that in auto-managed creation mode, user is allowed to create the\ndomain topic on demand if needed.",
  ).nullish(),
  "autoDeleteTopicWithLastSubscription": z.boolean().describe(
    "This Boolean is used to specify the deletion mechanism for 'all' the Event Grid Domain Topics associated with this Event Grid Domain resource.\nIn this context, deletion of domain topic can be auto-managed (when true) or self-managed (when false). The default value for this property is true.\nWhen this property is set to true, Event Grid is responsible of automatically deleting the domain topic when the last event subscription at the scope\nof the domain topic is deleted. If this property is set to false, then the user needs to manually delete the domain topic when it is no longer needed\n(e.g., when last event subscription is deleted and the resource needs to be cleaned up). The self-management mode can be used if the user wants full\ncontrol of when the domain topic needs to be deleted, while auto-managed mode provides the flexibility to perform less operations and manage fewer\nresources by the user.",
  ).nullish(),
  "dataResidencyBoundary": z.string().describe(
    "Data Residency Boundary of the resource.",
  ).nullish(),
});

const ResourceSku = z.looseObject({
  "name": z.string().describe(
    "The Sku name of the resource. The possible values are: Basic or Premium.",
  ).nullish(),
});

const UserIdentityProperties = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const IdentityInfo = z.looseObject({
  "type": z.string().describe(
    "The type of managed identity used. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user-assigned identities. The type 'None' will remove any identity.",
  ).nullish(),
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityProperties.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.\nThis property is currently not used and reserved for future usage.",
  ).nullish(),
});

const Domain = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the domain.").nullish(),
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
  "properties": DomainProperties.describe(
    "Properties of the Event Grid Domain resource.",
  ).nullish(),
  "sku": ResourceSku.describe(
    "The Sku pricing tier for the Event Grid Domain resource.",
  ).nullish(),
  "identity": IdentityInfo.describe(
    "Identity information for the Event Grid Domain resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DomainPropertiesCreate.nullish(),
  "sku": ResourceSkuCreate.nullish(),
  "identity": IdentityInfoCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": DomainUpdateParameterPropertiesUpdate.nullish(),
  "identity": IdentityInfoUpdate.nullish(),
  "sku": ResourceSkuUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "name": z.string().describe("Name of the domain (path parameter domainName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "minimumTlsVersionAllowed": z.string().describe(
      "Minimum TLS version of the publisher allowed to publish to this domain Known values: 1.0, 1.1, 1.2, 1.3.",
    ).nullish(),
    "inputSchema": z.string().describe(
      "This determines the format that Event Grid should expect for incoming events published to the Event Grid Domain Resource. Known values: EventGridSchema, CustomEventSchema, CloudEventSchemaV1_0.",
    ).nullish(),
    "eventTypeInfo": EventTypeInfoInput.describe(
      "Event Type Information for the domain. This information is provided by the publisher and can be used by the\nsubscriber to view different types of events that are published.",
    ).nullish(),
    "inputSchemaMapping": z.looseObject({
      "inputSchemaMappingType": z.union([z.string(), z.literal("Json")])
        .describe("Type of the custom mapping Known values: Json.").nullish(),
      "properties": JsonInputSchemaMappingPropertiesInput.describe(
        "JSON Properties of the input schema mapping",
      ).nullish(),
    }).describe(
      "Information about the InputSchemaMapping which specified the info about mapping event payload.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      'This determines if traffic is allowed over public network. By default it is enabled.\nYou can further restrict to specific IPs by configuring <seealso cref="P:Microsoft.Azure.Events.ResourceProvider.Common.Contracts.DomainProperties.InboundIpRules" /> Known values: Enabled, Disabled, SecuredByPerimeter.',
    ).nullish(),
    "inboundIpRules": z.array(InboundIpRuleInput).describe(
      "This can be used to restrict traffic from specific IPs instead of all IPs. Note: These are considered only if PublicNetworkAccess is enabled.",
    ).nullish(),
    "disableLocalAuth": z.boolean().describe(
      "This boolean is used to enable or disable local auth. Default value is false. When the property is set to true, only Microsoft Entra ID token will be used to authenticate if user is allowed to publish to the domain.",
    ).nullish(),
    "autoCreateTopicWithFirstSubscription": z.boolean().describe(
      "This Boolean is used to specify the creation mechanism for 'all' the Event Grid Domain Topics associated with this Event Grid Domain resource.\nIn this context, creation of domain topic can be auto-managed (when true) or self-managed (when false). The default value for this property is true.\nWhen this property is null or set to true, Event Grid is responsible of automatically creating the domain topic when the first event subscription is\ncreated at the scope of the domain topic. If this property is set to false, then creating the first event subscription will require creating a domain topic\nby the user. The self-management mode can be used if the user wants full control of when the domain topic is created, while auto-managed mode provides the\nflexibility to perform less operations and manage fewer resources by the user. Also, note that in auto-managed creation mode, user is allowed to create the\ndomain topic on demand if needed.",
    ).nullish(),
    "autoDeleteTopicWithLastSubscription": z.boolean().describe(
      "This Boolean is used to specify the deletion mechanism for 'all' the Event Grid Domain Topics associated with this Event Grid Domain resource.\nIn this context, deletion of domain topic can be auto-managed (when true) or self-managed (when false). The default value for this property is true.\nWhen this property is set to true, Event Grid is responsible of automatically deleting the domain topic when the last event subscription at the scope\nof the domain topic is deleted. If this property is set to false, then the user needs to manually delete the domain topic when it is no longer needed\n(e.g., when last event subscription is deleted and the resource needs to be cleaned up). The self-management mode can be used if the user wants full\ncontrol of when the domain topic needs to be deleted, while auto-managed mode provides the flexibility to perform less operations and manage fewer\nresources by the user.",
    ).nullish(),
    "dataResidencyBoundary": z.string().describe(
      "Data Residency Boundary of the resource. Known values: WithinGeopair, WithinRegion.",
    ).nullish(),
  }).describe("Properties of the Event Grid Domain resource.").nullish(),
  "sku": ResourceSkuInput.describe(
    "The Sku pricing tier for the Event Grid Domain resource.",
  ).nullish(),
  "identity": IdentityInfoInput.describe(
    "Identity information for the Event Grid Domain resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.EventGrid/domains. Registered at `@swamp/azure/eventgrid/domain`. */
export const model = {
  type: "@swamp/azure/eventgrid/domain",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.EventGrid/domains as last read from Azure",
      schema: Domain,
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
      description: "A domain found by list, named from its ARM ID",
      schema: Domain,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the domain, or converge it to the definition (PUT is idempotent).",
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
      description: "Get properties of a domain.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the domain is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Asynchronously updates a domain with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete existing domain.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List domain resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "listSharedAccessKeys": {
      description: "List the two keys used to publish to a domain.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSharedAccessKeys"],
          "listSharedAccessKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "regenerateKey": {
      description: "Regenerate a shared access key for a domain.",
      arguments: z.object({
        "keyName": z.string().describe("Key name to regenerate key1 or key2.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateKey"],
          "regenerateKey",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
