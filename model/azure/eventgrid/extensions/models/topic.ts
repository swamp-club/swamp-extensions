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

// Auto-generated extension model for @swamp/azure/eventgrid/topic
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventGrid/topics.
 *
 * EventGrid Topic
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/topics/{topicName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/topics/{topicName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/topics/{topicName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/topics/{topicName}",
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
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/topics",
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
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EventGrid/topics",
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
  },
  "listSharedAccessKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/topics/{topicName}/listKeys",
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
  "regenerateKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/topics/{topicName}/regenerateKey",
    "lro": true,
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
    "resourceType": "topics",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/topics/{topicName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "topicName": "name",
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
        "tags",
        "2018-01-01",
        null,
      ],
      [
        "location",
        "2018-01-01",
        null,
      ],
      [
        "properties",
        "2018-01-01",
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
        "properties.dataResidencyBoundary",
        "2022-06-15",
        null,
      ],
      [
        "properties.encryption",
        "2025-07-15-preview",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption",
        "2025-07-15-preview",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption[].keyEncryptionKeyUrl",
        "2025-07-15-preview",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption[].keyEncryptionKeyIdentity",
        "2025-07-15-preview",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption[].keyEncryptionKeyIdentity.type",
        "2025-07-15-preview",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption[].keyEncryptionKeyIdentity.userAssignedIdentityResourceId",
        "2025-07-15-preview",
        null,
      ],
      [
        "properties.platformCapabilities",
        "2025-07-15-preview",
        null,
      ],
      [
        "properties.platformCapabilities.confidentialCompute",
        "2025-07-15-preview",
        null,
      ],
      [
        "properties.platformCapabilities.confidentialCompute.mode",
        "2025-07-15-preview",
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
      [
        "kind",
        "2020-10-15-preview",
        null,
      ],
      [
        "extendedLocation",
        "2020-10-15-preview",
        null,
      ],
      [
        "extendedLocation.name",
        "2020-10-15-preview",
        null,
      ],
      [
        "extendedLocation.type",
        "2020-10-15-preview",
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

const KeyEncryptionKeyIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity used. Only UserAssigned or SystemAssigned Identity are supported. Known values: SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentityResourceId": z.string().describe(
    "Azure Resource fully qualified Id for the user-assigned identity associated with the resource. The resource Id takes the following format:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const CustomerManagedKeyEncryptionInput = z.object({
  "keyEncryptionKeyUrl": z.string().describe(
    "Key encryption key URL. This URL can be either versioned (e.g., https://contosovault.vault.azure.net/keys/contosokek/562a4bb76b524a1493a6afe8e536ee78), or unversioned (e.g.,\nhttps://contosovault.vault.azure.net/keys/contosokek. When versioned URL is used, this version of the key will be used by Event Grid Runtime even if it is rotated. It is user\nresponsibility to update the URL with the new version by updating the namespace resource. When URL without version is used, Event Grid will query and get latest version and will\nbe used automatically.",
  ),
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentityInput.describe(
    "All identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault. This is an optional property.\nWhen not specified, the SystemAssigned identity will be used.",
  ).nullish(),
});

const KeyEncryptionInput = z.object({
  "customerManagedKeyEncryption": z.array(CustomerManagedKeyEncryptionInput)
    .describe(
      "List of all customer-managed key encryption properties for the resource. However only one key is supported at a time.",
    ),
});

const ConfidentialComputeInput = z.object({
  "mode": z.string().describe(
    "This property specifies the mode of the Azure Confidential Compute configuration.\nPossible values are 'Disabled' or 'Enabled'.\nThis is an immutable property set at the time of resource creation and cannot be modified later.\nEnabling this property ensures that messages are processed and stored in a Azure Confidential Compute environment. Known values: Disabled, Enabled.",
  ),
});

const PlatformCapabilitiesInput = z.object({
  "confidentialCompute": ConfidentialComputeInput.describe(
    "Represents the Azure Confidential Compute properties of the resource.",
  ).nullish(),
});

const TopicPropertiesInput = z.object({
  "eventTypeInfo": EventTypeInfoInput.describe(
    "Event Type Information for the user topic. This information is provided by the publisher and can be used by the\nsubscriber to view different types of events that are published.",
  ).nullish(),
  "minimumTlsVersionAllowed": z.string().describe(
    "Minimum TLS version of the publisher allowed to publish to this topic Known values: 1.0, 1.1, 1.2, 1.3.",
  ).nullish(),
  "inputSchema": z.string().describe(
    "This determines the format that Event Grid should expect for incoming events published to the topic. Known values: EventGridSchema, CustomEventSchema, CloudEventSchemaV1_0.",
  ).nullish(),
  "inputSchemaMapping": InputSchemaMappingInput.describe(
    "This enables publishing using custom event schemas. An InputSchemaMapping can be specified to map various properties of a source schema to various required properties of the EventGridEvent schema.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    'This determines if traffic is allowed over public network. By default it is enabled.\nYou can further restrict to specific IPs by configuring <seealso cref="P:Microsoft.Azure.Events.ResourceProvider.Common.Contracts.TopicProperties.InboundIpRules" /> Known values: Enabled, Disabled, SecuredByPerimeter.',
  ).nullish(),
  "inboundIpRules": z.array(InboundIpRuleInput).describe(
    "This can be used to restrict traffic from specific IPs instead of all IPs. Note: These are considered only if PublicNetworkAccess is enabled.",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "This boolean is used to enable or disable local auth. Default value is false. When the property is set to true, only Microsoft Entra ID token will be used to authenticate if user is allowed to publish to the topic.",
  ).nullish(),
  "dataResidencyBoundary": z.string().describe(
    "Data Residency Boundary of the resource. Known values: WithinGeopair, WithinRegion.",
  ).nullish(),
  "encryption": KeyEncryptionInput.describe(
    "Key encryption configuration properties of the topic resource. This is an optional property. When not specified, no key encryption is used.",
  ).nullish(),
  "platformCapabilities": PlatformCapabilitiesInput.describe(
    "Represents the platform capabilities of the resource, including Azure Confidential Compute related properties.",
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

const ExtendedLocationInput = z.object({
  "name": z.string().describe("Fully qualified name of the extended location.")
    .nullish(),
  "type": z.string().describe("Type of the extended location.").nullish(),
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

const KeyEncryptionKeyIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const CustomerManagedKeyEncryptionCreate: z.ZodType = z.object({
  "keyEncryptionKeyUrl": z.string().nullish(),
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentityCreate.nullish(),
});

const KeyEncryptionCreate: z.ZodType = z.object({
  "customerManagedKeyEncryption": z.array(CustomerManagedKeyEncryptionCreate)
    .nullish(),
});

const ConfidentialComputeCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const PlatformCapabilitiesCreate: z.ZodType = z.object({
  "confidentialCompute": ConfidentialComputeCreate.nullish(),
});

const TopicPropertiesCreate: z.ZodType = z.object({
  "eventTypeInfo": EventTypeInfoCreate.nullish(),
  "minimumTlsVersionAllowed": z.string().nullish(),
  "inputSchema": z.string().nullish(),
  "inputSchemaMapping": InputSchemaMappingCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "inboundIpRules": z.array(InboundIpRuleCreate).nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "dataResidencyBoundary": z.string().nullish(),
  "encryption": KeyEncryptionCreate.nullish(),
  "platformCapabilities": PlatformCapabilitiesCreate.nullish(),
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

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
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

const TopicUpdateParameterPropertiesUpdate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
  "inboundIpRules": z.array(InboundIpRuleUpdate).nullish(),
  "minimumTlsVersionAllowed": z.string().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "dataResidencyBoundary": z.string().nullish(),
  "eventTypeInfo": EventTypeInfoUpdate.nullish(),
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

const KeyEncryptionKeyIdentity = z.looseObject({
  "type": z.string().describe(
    "The type of managed identity used. Only UserAssigned or SystemAssigned Identity are supported.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "Azure Resource fully qualified Id for the user-assigned identity associated with the resource. The resource Id takes the following format:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const CustomerManagedKeyEncryption = z.looseObject({
  "keyEncryptionKeyUrl": z.string().describe(
    "Key encryption key URL. This URL can be either versioned (e.g., https://contosovault.vault.azure.net/keys/contosokek/562a4bb76b524a1493a6afe8e536ee78), or unversioned (e.g.,\nhttps://contosovault.vault.azure.net/keys/contosokek. When versioned URL is used, this version of the key will be used by Event Grid Runtime even if it is rotated. It is user\nresponsibility to update the URL with the new version by updating the namespace resource. When URL without version is used, Event Grid will query and get latest version and will\nbe used automatically.",
  ).nullish(),
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentity.describe(
    "All identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault. This is an optional property.\nWhen not specified, the SystemAssigned identity will be used.",
  ).nullish(),
  "keyEncryptionKeyStatus": z.string().describe(
    "The state of the Customer Managed Key (CMK) encryption. This is a read-only property which determines if the associated key is active and valid and used\nactively by runtime as expected. When the associated CMK becomes invalid (e.g., if it is deleted, or if versioned CMK is not current anymore), Event Grid\nService will set this state to disabled to indicate that this key is not valid anymore and requires action from user.",
  ).nullish(),
  "keyEncryptionKeyStatusFriendlyDescription": z.string().describe(
    "Friendly description about the Customer Managed Key (CMK) encryption state. This is a read-only property which determines why the associated key is revoked which\nwill help user to mitigate the issue and re-enable the CMK key.",
  ).nullish(),
});

const KeyEncryption = z.looseObject({
  "customerManagedKeyEncryption": z.array(CustomerManagedKeyEncryption)
    .describe(
      "List of all customer-managed key encryption properties for the resource. However only one key is supported at a time.",
    ).nullish(),
});

const ConfidentialCompute = z.looseObject({
  "mode": z.string().describe(
    "This property specifies the mode of the Azure Confidential Compute configuration.\nPossible values are 'Disabled' or 'Enabled'.\nThis is an immutable property set at the time of resource creation and cannot be modified later.\nEnabling this property ensures that messages are processed and stored in a Azure Confidential Compute environment.",
  ).nullish(),
});

const PlatformCapabilities = z.looseObject({
  "confidentialCompute": ConfidentialCompute.describe(
    "Represents the Azure Confidential Compute properties of the resource.",
  ).nullish(),
});

const TopicProperties = z.looseObject({
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connections.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state of the topic.")
    .nullish(),
  "endpoint": z.string().describe("Endpoint for the topic.").nullish(),
  "eventTypeInfo": EventTypeInfo.describe(
    "Event Type Information for the user topic. This information is provided by the publisher and can be used by the\nsubscriber to view different types of events that are published.",
  ).nullish(),
  "minimumTlsVersionAllowed": z.string().describe(
    "Minimum TLS version of the publisher allowed to publish to this topic",
  ).nullish(),
  "inputSchema": z.string().describe(
    "This determines the format that Event Grid should expect for incoming events published to the topic.",
  ).nullish(),
  "inputSchemaMapping": InputSchemaMapping.describe(
    "This enables publishing using custom event schemas. An InputSchemaMapping can be specified to map various properties of a source schema to various required properties of the EventGridEvent schema.",
  ).nullish(),
  "metricResourceId": z.string().describe("Metric resource id for the topic.")
    .nullish(),
  "publicNetworkAccess": z.string().describe(
    'This determines if traffic is allowed over public network. By default it is enabled.\nYou can further restrict to specific IPs by configuring <seealso cref="P:Microsoft.Azure.Events.ResourceProvider.Common.Contracts.TopicProperties.InboundIpRules" />',
  ).nullish(),
  "inboundIpRules": z.array(InboundIpRule).describe(
    "This can be used to restrict traffic from specific IPs instead of all IPs. Note: These are considered only if PublicNetworkAccess is enabled.",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "This boolean is used to enable or disable local auth. Default value is false. When the property is set to true, only Microsoft Entra ID token will be used to authenticate if user is allowed to publish to the topic.",
  ).nullish(),
  "dataResidencyBoundary": z.string().describe(
    "Data Residency Boundary of the resource.",
  ).nullish(),
  "encryption": KeyEncryption.describe(
    "Key encryption configuration properties of the topic resource. This is an optional property. When not specified, no key encryption is used.",
  ).nullish(),
  "platformCapabilities": PlatformCapabilities.describe(
    "Represents the platform capabilities of the resource, including Azure Confidential Compute related properties.",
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

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("Fully qualified name of the extended location.")
    .nullish(),
  "type": z.string().describe("Type of the extended location.").nullish(),
});

const Topic = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the topic.").nullish(),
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
  "properties": TopicProperties.describe("Properties of the topic.").nullish(),
  "sku": ResourceSku.describe("The Sku pricing tier for the topic.").nullish(),
  "identity": IdentityInfo.describe("Identity information for the resource.")
    .nullish(),
  "kind": z.string().describe("Kind of the resource.").nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Extended location of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": TopicPropertiesCreate.nullish(),
  "sku": ResourceSkuCreate.nullish(),
  "identity": IdentityInfoCreate.nullish(),
  "kind": z.string().nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": IdentityInfoUpdate.nullish(),
  "properties": TopicUpdateParameterPropertiesUpdate.nullish(),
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
  "name": z.string().describe("Name of the topic (path parameter topicName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "eventTypeInfo": EventTypeInfoInput.describe(
      "Event Type Information for the user topic. This information is provided by the publisher and can be used by the\nsubscriber to view different types of events that are published.",
    ).nullish(),
    "minimumTlsVersionAllowed": z.string().describe(
      "Minimum TLS version of the publisher allowed to publish to this topic Known values: 1.0, 1.1, 1.2, 1.3.",
    ).nullish(),
    "inputSchema": z.string().describe(
      "This determines the format that Event Grid should expect for incoming events published to the topic. Known values: EventGridSchema, CustomEventSchema, CloudEventSchemaV1_0.",
    ).nullish(),
    "inputSchemaMapping": z.looseObject({
      "inputSchemaMappingType": z.union([z.string(), z.literal("Json")])
        .describe("Type of the custom mapping Known values: Json.").nullish(),
      "properties": JsonInputSchemaMappingPropertiesInput.describe(
        "JSON Properties of the input schema mapping",
      ).nullish(),
    }).describe(
      "This enables publishing using custom event schemas. An InputSchemaMapping can be specified to map various properties of a source schema to various required properties of the EventGridEvent schema.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      'This determines if traffic is allowed over public network. By default it is enabled.\nYou can further restrict to specific IPs by configuring <seealso cref="P:Microsoft.Azure.Events.ResourceProvider.Common.Contracts.TopicProperties.InboundIpRules" /> Known values: Enabled, Disabled, SecuredByPerimeter.',
    ).nullish(),
    "inboundIpRules": z.array(InboundIpRuleInput).describe(
      "This can be used to restrict traffic from specific IPs instead of all IPs. Note: These are considered only if PublicNetworkAccess is enabled.",
    ).nullish(),
    "disableLocalAuth": z.boolean().describe(
      "This boolean is used to enable or disable local auth. Default value is false. When the property is set to true, only Microsoft Entra ID token will be used to authenticate if user is allowed to publish to the topic.",
    ).nullish(),
    "dataResidencyBoundary": z.string().describe(
      "Data Residency Boundary of the resource. Known values: WithinGeopair, WithinRegion.",
    ).nullish(),
    "encryption": KeyEncryptionInput.describe(
      "Key encryption configuration properties of the topic resource. This is an optional property. When not specified, no key encryption is used.",
    ).nullish(),
    "platformCapabilities": PlatformCapabilitiesInput.describe(
      "Represents the platform capabilities of the resource, including Azure Confidential Compute related properties.",
    ).nullish(),
  }).describe("Properties of the topic.").nullish(),
  "sku": ResourceSkuInput.describe("The Sku pricing tier for the topic.")
    .nullish(),
  "identity": IdentityInfoInput.describe(
    "Identity information for the resource.",
  ).nullish(),
  "kind": z.string().describe(
    "Kind of the resource. Known values: Azure, AzureArc.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Extended location of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.EventGrid/topics. Registered at `@swamp/azure/eventgrid/topic`. */
export const model = {
  type: "@swamp/azure/eventgrid/topic",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.EventGrid/topics as last read from Azure",
      schema: Topic,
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
      description: "A topic found by list, named from its ARM ID",
      schema: Topic,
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
        "Create the topic, or converge it to the definition (PUT is idempotent).",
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
      description: "Get properties of a topic.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the topic is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Asynchronously updates a topic with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete existing topic.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List topic resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
      description: "List the two keys used to publish to a topic.",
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
      description: "Regenerate a shared access key for a topic.",
      arguments: z.object({
        "keyName": z.string().describe("Key name to regenerate key1 or key2")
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
