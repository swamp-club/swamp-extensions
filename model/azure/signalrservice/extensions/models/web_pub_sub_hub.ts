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

// Auto-generated extension model for @swamp/azure/signalrservice/web-pub-sub-hub
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SignalRService/webPubSub/hubs.
 *
 * A hub setting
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}/hubs/{hubName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-08-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2023-02-01",
      "2022-08-01-preview",
      "2021-10-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}/hubs/{hubName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-08-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2023-02-01",
      "2022-08-01-preview",
      "2021-10-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}/hubs/{hubName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-12-01-preview",
      "2025-08-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2023-02-01",
      "2022-08-01-preview",
      "2021-10-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}/hubs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-08-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2023-02-01",
      "2022-08-01-preview",
      "2021-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SignalRService",
    "resourceType": "webPubSub/hubs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}/hubs/{hubName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "hubName": "name",
    },
    "knownApiVersions": [
      "2025-12-01-preview",
      "2025-08-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2023-02-01",
      "2022-08-01-preview",
      "2021-10-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01-preview",
        null,
      ],
      [
        "properties.eventHandlers[].groupPresenceEvents",
        "2025-08-01-preview",
        null,
      ],
      [
        "properties.eventHandlers[].groupPresenceEvents.eventNames",
        "2025-01-01-preview",
        null,
      ],
      [
        "properties.eventHandlers[].groupPresenceEvents.groupFilters",
        "2025-01-01-preview",
        null,
      ],
      [
        "properties.eventListeners",
        "2023-02-01",
        null,
      ],
      [
        "properties.eventListeners[].filter",
        "2023-02-01",
        null,
      ],
      [
        "properties.eventListeners[].filter.type",
        "2023-02-01",
        null,
      ],
      [
        "properties.eventListeners[].endpoint",
        "2023-02-01",
        null,
      ],
      [
        "properties.eventListeners[].endpoint.type",
        "2023-02-01",
        null,
      ],
      [
        "properties.webSocketKeepAliveIntervalInSeconds",
        "2024-03-01",
        null,
      ],
      [
        "properties.chat",
        "2025-12-01-preview",
        null,
      ],
      [
        "properties.chat.mode",
        "2025-01-01-preview",
        null,
      ],
      [
        "properties.chat.persistentStorage",
        "2025-01-01-preview",
        null,
      ],
      [
        "properties.chat.persistentStorage.id",
        "2025-01-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ManagedIdentitySettingsInput = z.object({
  "resource": z.string().describe(
    "The Resource indicating the App ID URI of the target resource.\nIt also appears in the aud (audience) claim of the issued token.",
  ).nullish(),
});

const UpstreamAuthSettingsInput = z.object({
  "type": z.string().describe(
    "Upstream auth type enum. Known values: None, ManagedIdentity.",
  ).nullish(),
  "managedIdentity": ManagedIdentitySettingsInput.describe(
    "Managed identity settings for upstream.",
  ).nullish(),
});

const GroupPresenceEventFiltersInput = z.object({
  "eventNames": z.array(z.string()).describe(
    'The concerning event names. Valid values are "joined", "left". If the value is null or empty, no presence events will be sent to the event handler.',
  ),
  "groupFilters": z.array(z.string()).describe(
    "The group filters. Only events from these groups will be sent to the event handler. Each element is a pattern that may match multiple groups. If null or empty, events from all groups will be sent (subject to eventNames).",
  ).nullish(),
});

const EventHandlerInput = z.object({
  "urlTemplate": z.string().describe(
    "Gets or sets the URL template for the event handler. The actual URL is calculated when the corresponding event is triggered.\nThe template supports predefined parameters syntax: `{event}`, `{hub}`, and KeyVault reference syntax `{@Microsoft.KeyVault(SecretUri=_your_secret_identifier_)}`\nFor example, if the template is `http://example.com/api/{event}`, when `connect` event is triggered, a POST request will be sent to the URL `http://example.com/chat/api/connect`.\nNote: Parameters are not allowed in the hostname of the URL, and curly brackets `{}` are reserved for parameter syntax only. If your URL path contains literal curly brackets, please URL-encode them to ensure proper handling.",
  ),
  "userEventPattern": z.string().describe(
    'Gets or sets the matching pattern for event names.\nThere are 3 kinds of patterns supported:\n1. "*", it matches any event name\n2. Combine multiple events with ",", for example "event1,event2", it matches event "event1" and "event2"\n3. A single event name, for example, "event1", it matches "event1"',
  ).nullish(),
  "systemEvents": z.array(z.string()).describe(
    "Gets or sets the list of system events.",
  ).nullish(),
  "auth": UpstreamAuthSettingsInput.describe(
    "Upstream auth settings. If not set, no auth is used for upstream messages.",
  ).nullish(),
  "groupPresenceEvents": GroupPresenceEventFiltersInput.describe(
    "The group presence events that this event handler is concerned with. Group presence events are triggered when connections join or leave groups in the hub. If the value is null, no presence events will be sent to this event handler.",
  ).nullish(),
});

const EventListenerFilterInput = z.looseObject({
  "type": z.string().describe("Known values: EventName."),
});

const EventListenerEndpointInput = z.looseObject({
  "type": z.string().describe("Known values: EventHub."),
});

const EventListenerInput = z.object({
  "filter": EventListenerFilterInput.describe(
    "A base class for event filter which determines whether an event should be sent to an event listener.",
  ),
  "endpoint": EventListenerEndpointInput.describe(
    "An endpoint specifying where Web PubSub should send events to.",
  ),
});

const ResourceReferenceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const ChatSettingsInput = z.object({
  "mode": z.string().describe("Enable or disable the chat feature.").nullish(),
  "persistentStorage": ResourceReferenceInput.describe(
    "Reference to the the persistent storage for perisisting chat states.",
  ).nullish(),
});

const WebPubSubHubPropertiesInput = z.object({
  "eventHandlers": z.array(EventHandlerInput).describe(
    "Event handler of a hub.",
  ).nullish(),
  "eventListeners": z.array(EventListenerInput).describe(
    "Event listener settings for forwarding your client events to listeners.\nEvent listener is transparent to Web PubSub clients, and it doesn't return any result to clients nor interrupt the lifetime of clients.\nOne event can be sent to multiple listeners, as long as it matches the filters in those listeners. The order of the array elements doesn't matter.\nMaximum count of event listeners among all hubs is 10.",
  ).nullish(),
  "anonymousConnectPolicy": z.string().describe(
    'The settings for configuring if anonymous connections are allowed for this hub: "allow" or "deny". Default to "deny".',
  ).nullish(),
  "webSocketKeepAliveIntervalInSeconds": z.number().int().describe(
    "The settings for configuring the WebSocket ping-pong interval in seconds for all clients in the hub. Valid range: 1 to 120. Default to 20 seconds.",
  ).nullish(),
  "chat": ChatSettingsInput.describe("The chat settings for the hub.")
    .nullish(),
});

const ManagedIdentitySettingsCreate: z.ZodType = z.object({
  "resource": z.string().nullish(),
});

const UpstreamAuthSettingsCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "managedIdentity": ManagedIdentitySettingsCreate.nullish(),
});

const GroupPresenceEventFiltersCreate: z.ZodType = z.object({
  "eventNames": z.array(z.string()).nullish(),
  "groupFilters": z.array(z.string()).nullish(),
});

const EventHandlerCreate: z.ZodType = z.object({
  "urlTemplate": z.string().nullish(),
  "userEventPattern": z.string().nullish(),
  "systemEvents": z.array(z.string()).nullish(),
  "auth": UpstreamAuthSettingsCreate.nullish(),
  "groupPresenceEvents": GroupPresenceEventFiltersCreate.nullish(),
});

const EventNameFilterCreate: z.ZodType = z.object({
  "type": z.literal("EventName"),
  "systemEvents": z.array(z.string()).nullish(),
  "userEventPattern": z.string().nullish(),
});

const EventListenerFilterCreate: z.ZodType = z.union([
  EventNameFilterCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const EventHubEndpointCreate: z.ZodType = z.object({
  "type": z.literal("EventHub"),
  "fullyQualifiedNamespace": z.string().nullish(),
  "eventHubName": z.string().nullish(),
});

const EventListenerEndpointCreate: z.ZodType = z.union([
  EventHubEndpointCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const EventListenerCreate: z.ZodType = z.object({
  "filter": EventListenerFilterCreate.nullish(),
  "endpoint": EventListenerEndpointCreate.nullish(),
});

const ResourceReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ChatSettingsCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "persistentStorage": ResourceReferenceCreate.nullish(),
});

const WebPubSubHubPropertiesCreate: z.ZodType = z.object({
  "eventHandlers": z.array(EventHandlerCreate).nullish(),
  "eventListeners": z.array(EventListenerCreate).nullish(),
  "anonymousConnectPolicy": z.string().nullish(),
  "webSocketKeepAliveIntervalInSeconds": z.number().int().nullish(),
  "chat": ChatSettingsCreate.nullish(),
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

const ManagedIdentitySettings = z.looseObject({
  "resource": z.string().describe(
    "The Resource indicating the App ID URI of the target resource.\nIt also appears in the aud (audience) claim of the issued token.",
  ).nullish(),
});

const UpstreamAuthSettings = z.looseObject({
  "type": z.string().describe("Upstream auth type enum.").nullish(),
  "managedIdentity": ManagedIdentitySettings.describe(
    "Managed identity settings for upstream.",
  ).nullish(),
});

const GroupPresenceEventFilters = z.looseObject({
  "eventNames": z.array(z.string()).describe(
    'The concerning event names. Valid values are "joined", "left". If the value is null or empty, no presence events will be sent to the event handler.',
  ).nullish(),
  "groupFilters": z.array(z.string()).describe(
    "The group filters. Only events from these groups will be sent to the event handler. Each element is a pattern that may match multiple groups. If null or empty, events from all groups will be sent (subject to eventNames).",
  ).nullish(),
});

const EventHandler = z.looseObject({
  "urlTemplate": z.string().describe(
    "Gets or sets the URL template for the event handler. The actual URL is calculated when the corresponding event is triggered.\nThe template supports predefined parameters syntax: `{event}`, `{hub}`, and KeyVault reference syntax `{@Microsoft.KeyVault(SecretUri=_your_secret_identifier_)}`\nFor example, if the template is `http://example.com/api/{event}`, when `connect` event is triggered, a POST request will be sent to the URL `http://example.com/chat/api/connect`.\nNote: Parameters are not allowed in the hostname of the URL, and curly brackets `{}` are reserved for parameter syntax only. If your URL path contains literal curly brackets, please URL-encode them to ensure proper handling.",
  ).nullish(),
  "userEventPattern": z.string().describe(
    'Gets or sets the matching pattern for event names.\nThere are 3 kinds of patterns supported:\n1. "*", it matches any event name\n2. Combine multiple events with ",", for example "event1,event2", it matches event "event1" and "event2"\n3. A single event name, for example, "event1", it matches "event1"',
  ).nullish(),
  "systemEvents": z.array(z.string()).describe(
    "Gets or sets the list of system events.",
  ).nullish(),
  "auth": UpstreamAuthSettings.describe(
    "Upstream auth settings. If not set, no auth is used for upstream messages.",
  ).nullish(),
  "groupPresenceEvents": GroupPresenceEventFilters.describe(
    "The group presence events that this event handler is concerned with. Group presence events are triggered when connections join or leave groups in the hub. If the value is null, no presence events will be sent to this event handler.",
  ).nullish(),
});

const EventListenerFilter = z.looseObject({
  "type": z.string().nullish(),
});

const EventListenerEndpoint = z.looseObject({
  "type": z.string().nullish(),
});

const EventListener = z.looseObject({
  "filter": EventListenerFilter.describe(
    "A base class for event filter which determines whether an event should be sent to an event listener.",
  ).nullish(),
  "endpoint": EventListenerEndpoint.describe(
    "An endpoint specifying where Web PubSub should send events to.",
  ).nullish(),
});

const ResourceReference = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const ChatSettings = z.looseObject({
  "mode": z.string().describe("Enable or disable the chat feature.").nullish(),
  "persistentStorage": ResourceReference.describe(
    "Reference to the the persistent storage for perisisting chat states.",
  ).nullish(),
});

const WebPubSubHubProperties = z.looseObject({
  "eventHandlers": z.array(EventHandler).describe("Event handler of a hub.")
    .nullish(),
  "eventListeners": z.array(EventListener).describe(
    "Event listener settings for forwarding your client events to listeners.\nEvent listener is transparent to Web PubSub clients, and it doesn't return any result to clients nor interrupt the lifetime of clients.\nOne event can be sent to multiple listeners, as long as it matches the filters in those listeners. The order of the array elements doesn't matter.\nMaximum count of event listeners among all hubs is 10.",
  ).nullish(),
  "anonymousConnectPolicy": z.string().describe(
    'The settings for configuring if anonymous connections are allowed for this hub: "allow" or "deny". Default to "deny".',
  ).nullish(),
  "webSocketKeepAliveIntervalInSeconds": z.number().int().describe(
    "The settings for configuring the WebSocket ping-pong interval in seconds for all clients in the hub. Valid range: 1 to 120. Default to 20 seconds.",
  ).nullish(),
  "chat": ChatSettings.describe("The chat settings for the hub.").nullish(),
});

const WebPubSubHub = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The hub name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": WebPubSubHubProperties.describe("Properties of a hub.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": WebPubSubHubPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the web-pub-sub-hub (path parameter hubName).",
  ).optional(),
  "properties": WebPubSubHubPropertiesInput.describe("Properties of a hub.")
    .nullish(),
});

/** Swamp extension model for Microsoft.SignalRService/webPubSub/hubs. Registered at `@swamp/azure/signalrservice/web-pub-sub-hub`. */
export const model = {
  type: "@swamp/azure/signalrservice/web-pub-sub-hub",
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
        "Microsoft.SignalRService/webPubSub/hubs as last read from Azure",
      schema: WebPubSubHub,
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
      description: "A web-pub-sub-hub found by list, named from its ARM ID",
      schema: WebPubSubHub,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the web-pub-sub-hub, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a hub setting.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the web-pub-sub-hub is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a hub setting.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List web-pub-sub-hub resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
