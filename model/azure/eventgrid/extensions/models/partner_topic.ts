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

// Auto-generated extension model for @swamp/azure/eventgrid/partner-topic
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventGrid/partnerTopics.
 *
 * Event Grid Partner Topic.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerTopics/{partnerTopicName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerTopics/{partnerTopicName}",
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
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerTopics/{partnerTopicName}",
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
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerTopics/{partnerTopicName}",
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
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerTopics",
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
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EventGrid/partnerTopics",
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
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "activate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerTopics/{partnerTopicName}/activate",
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
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "deactivate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerTopics/{partnerTopicName}/deactivate",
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
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventGrid",
    "resourceType": "partnerTopics",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerTopics/{partnerTopicName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "partnerTopicName": "name",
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
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-11-15-preview",
        null,
      ],
      [
        "tags",
        "2022-06-15",
        null,
      ],
      [
        "location",
        "2022-06-15",
        null,
      ],
      [
        "properties",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerRegistrationImmutableId",
        "2022-06-15",
        null,
      ],
      [
        "properties.source",
        "2022-06-15",
        null,
      ],
      [
        "properties.eventTypeInfo",
        "2022-06-15",
        null,
      ],
      [
        "properties.eventTypeInfo.kind",
        "2022-06-15",
        null,
      ],
      [
        "properties.eventTypeInfo.inlineEventTypes",
        "2022-06-15",
        null,
      ],
      [
        "properties.expirationTimeIfNotActivatedUtc",
        "2022-06-15",
        null,
      ],
      [
        "properties.activationState",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerTopicFriendlyDescription",
        "2022-06-15",
        null,
      ],
      [
        "properties.messageForActivation",
        "2022-06-15",
        null,
      ],
      [
        "identity",
        "2022-06-15",
        null,
      ],
      [
        "identity.type",
        "2022-06-15",
        null,
      ],
      [
        "identity.principalId",
        "2022-06-15",
        null,
      ],
      [
        "identity.tenantId",
        "2022-06-15",
        null,
      ],
      [
        "identity.userAssignedIdentities",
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

const PartnerTopicPropertiesInput = z.object({
  "partnerRegistrationImmutableId": z.string().describe(
    "The immutableId of the corresponding partner registration.",
  ).nullish(),
  "source": z.string().describe(
    "Source associated with this partner topic. This represents a unique partner resource.",
  ).nullish(),
  "eventTypeInfo": EventTypeInfoInput.describe(
    "Event Type information from the corresponding event channel.",
  ).nullish(),
  "expirationTimeIfNotActivatedUtc": z.string().describe(
    "Expiration time of the partner topic. If this timer expires while the partner topic is still never activated,\nthe partner topic and corresponding event channel are deleted.",
  ).nullish(),
  "activationState": z.string().describe(
    "Activation state of the partner topic. Known values: NeverActivated, Activated, Deactivated.",
  ).nullish(),
  "partnerTopicFriendlyDescription": z.string().describe(
    "Friendly description about the topic. This can be set by the publisher/partner to show custom description for the customer partner topic.\nThis will be helpful to remove any ambiguity of the origin of creation of the partner topic for the customer.",
  ).nullish(),
  "messageForActivation": z.string().describe(
    "Context or helpful message that can be used during the approval process by the subscriber.",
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

const PartnerTopicPropertiesCreate: z.ZodType = z.object({
  "partnerRegistrationImmutableId": z.string().nullish(),
  "source": z.string().nullish(),
  "eventTypeInfo": EventTypeInfoCreate.nullish(),
  "expirationTimeIfNotActivatedUtc": z.string().nullish(),
  "activationState": z.string().nullish(),
  "partnerTopicFriendlyDescription": z.string().nullish(),
  "messageForActivation": z.string().nullish(),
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

const PartnerTopicProperties = z.looseObject({
  "partnerRegistrationImmutableId": z.string().describe(
    "The immutableId of the corresponding partner registration.",
  ).nullish(),
  "source": z.string().describe(
    "Source associated with this partner topic. This represents a unique partner resource.",
  ).nullish(),
  "eventTypeInfo": EventTypeInfo.describe(
    "Event Type information from the corresponding event channel.",
  ).nullish(),
  "expirationTimeIfNotActivatedUtc": z.string().describe(
    "Expiration time of the partner topic. If this timer expires while the partner topic is still never activated,\nthe partner topic and corresponding event channel are deleted.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the partner topic.",
  ).nullish(),
  "activationState": z.string().describe(
    "Activation state of the partner topic.",
  ).nullish(),
  "partnerTopicFriendlyDescription": z.string().describe(
    "Friendly description about the topic. This can be set by the publisher/partner to show custom description for the customer partner topic.\nThis will be helpful to remove any ambiguity of the origin of creation of the partner topic for the customer.",
  ).nullish(),
  "messageForActivation": z.string().describe(
    "Context or helpful message that can be used during the approval process by the subscriber.",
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

const PartnerTopic = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the partner topic.").nullish(),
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
  "properties": PartnerTopicProperties.describe(
    "Properties of the Partner Topic.",
  ).nullish(),
  "identity": IdentityInfo.describe(
    "Identity information for the Partner Topic resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": PartnerTopicPropertiesCreate.nullish(),
  "identity": IdentityInfoCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": IdentityInfoUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the partner-topic (path parameter partnerTopicName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": PartnerTopicPropertiesInput.describe(
    "Properties of the Partner Topic.",
  ).nullish(),
  "identity": IdentityInfoInput.describe(
    "Identity information for the Partner Topic resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.EventGrid/partnerTopics. Registered at `@swamp/azure/eventgrid/partner-topic`. */
export const model = {
  type: "@swamp/azure/eventgrid/partner-topic",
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
      description: "Microsoft.EventGrid/partnerTopics as last read from Azure",
      schema: PartnerTopic,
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
      description: "A partner-topic found by list, named from its ARM ID",
      schema: PartnerTopic,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the partner-topic, or converge it to the definition (PUT is idempotent).",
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
      description: "Get properties of a partner topic.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the partner-topic is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Asynchronously updates a partner topic with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete existing partner topic.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List partner-topic resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "activate": {
      description: "Activate a newly created partner topic.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["activate"], "activate", args, true),
    },
    "deactivate": {
      description: "Deactivate specific partner topic.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deactivate"],
          "deactivate",
          args,
          true,
        ),
    },
  },
};
