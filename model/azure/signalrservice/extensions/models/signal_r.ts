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

// Auto-generated extension model for @swamp/azure/signalrservice/signal-r
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SignalRService/signalR.
 *
 * A class representing a resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/signalR/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2022-02-01",
      "2021-10-01",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-07-01-preview",
      "2020-05-01",
      "2018-10-01",
      "2018-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/signalR/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2022-02-01",
      "2021-10-01",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-07-01-preview",
      "2020-05-01",
      "2018-10-01",
      "2018-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/signalR/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2022-02-01",
      "2021-10-01",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-07-01-preview",
      "2020-05-01",
      "2018-10-01",
      "2018-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/signalR/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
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
      "2022-02-01",
      "2021-10-01",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-07-01-preview",
      "2020-05-01",
      "2018-10-01",
      "2018-03-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/signalR",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2022-02-01",
      "2021-10-01",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-07-01-preview",
      "2020-05-01",
      "2018-10-01",
      "2018-03-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.SignalRService/signalR",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2022-02-01",
      "2021-10-01",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-07-01-preview",
      "2020-05-01",
      "2018-10-01",
      "2018-03-01-preview",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/signalR/{resourceName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2022-02-01",
      "2021-10-01",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-07-01-preview",
      "2020-05-01",
      "2018-10-01",
      "2018-03-01-preview",
    ],
  },
  "regenerateKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/signalR/{resourceName}/regenerateKey",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyType",
        "wire": "keyType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2022-02-01",
      "2021-10-01",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-07-01-preview",
      "2020-05-01",
      "2018-10-01",
      "2018-03-01-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/signalR/{resourceName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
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
      "2022-02-01",
      "2021-10-01",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-07-01-preview",
      "2020-05-01",
      "2018-10-01",
    ],
  },
  "listSkus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/signalR/{resourceName}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2022-02-01",
      "2021-10-01",
      "2021-09-01-preview",
    ],
  },
  "signalRResourcesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/signalR/{resourceName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2022-02-01",
      "2021-10-01",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-07-01-preview",
      "2020-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SignalRService",
    "resourceType": "signalR",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/signalR/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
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
      "2022-02-01",
      "2021-10-01",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-07-01-preview",
      "2020-05-01",
      "2018-10-01",
      "2018-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01-preview",
        null,
      ],
      [
        "tags",
        "2018-10-01",
        null,
      ],
      [
        "location",
        "2018-10-01",
        null,
      ],
      [
        "properties",
        "2018-10-01",
        null,
      ],
      [
        "properties.tls",
        "2021-10-01",
        null,
      ],
      [
        "properties.tls.clientCertEnabled",
        "2021-10-01",
        null,
      ],
      [
        "properties.features",
        "2018-10-01",
        null,
      ],
      [
        "properties.features[].flag",
        "2018-10-01",
        null,
      ],
      [
        "properties.features[].value",
        "2018-10-01",
        null,
      ],
      [
        "properties.features[].properties",
        "2018-10-01",
        null,
      ],
      [
        "properties.liveTraceConfiguration",
        "2022-02-01",
        null,
      ],
      [
        "properties.liveTraceConfiguration.enabled",
        "2022-02-01",
        null,
      ],
      [
        "properties.liveTraceConfiguration.categories",
        "2022-02-01",
        null,
      ],
      [
        "properties.liveTraceConfiguration.categories[].name",
        "2022-02-01",
        null,
      ],
      [
        "properties.liveTraceConfiguration.categories[].enabled",
        "2022-02-01",
        null,
      ],
      [
        "properties.resourceLogConfiguration",
        "2021-10-01",
        null,
      ],
      [
        "properties.resourceLogConfiguration.categories",
        "2021-10-01",
        null,
      ],
      [
        "properties.resourceLogConfiguration.categories[].name",
        "2021-10-01",
        null,
      ],
      [
        "properties.resourceLogConfiguration.categories[].enabled",
        "2021-10-01",
        null,
      ],
      [
        "properties.cors",
        "2018-10-01",
        null,
      ],
      [
        "properties.cors.allowedOrigins",
        "2018-10-01",
        null,
      ],
      [
        "properties.serverless",
        "2023-02-01",
        null,
      ],
      [
        "properties.serverless.connectionTimeoutInSeconds",
        "2023-02-01",
        null,
      ],
      [
        "properties.serverless.keepAliveIntervalInSeconds",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.upstream",
        "2020-05-01",
        null,
      ],
      [
        "properties.upstream.templates",
        "2020-05-01",
        null,
      ],
      [
        "properties.upstream.templates[].hubPattern",
        "2020-05-01",
        null,
      ],
      [
        "properties.upstream.templates[].eventPattern",
        "2020-05-01",
        null,
      ],
      [
        "properties.upstream.templates[].categoryPattern",
        "2020-05-01",
        null,
      ],
      [
        "properties.upstream.templates[].urlTemplate",
        "2020-05-01",
        null,
      ],
      [
        "properties.upstream.templates[].auth",
        "2021-10-01",
        null,
      ],
      [
        "properties.upstream.templates[].auth.type",
        "2021-10-01",
        null,
      ],
      [
        "properties.upstream.templates[].auth.managedIdentity",
        "2021-10-01",
        null,
      ],
      [
        "properties.upstream.templates[].auth.managedIdentity.resource",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkACLs",
        "2020-05-01",
        null,
      ],
      [
        "properties.networkACLs.defaultAction",
        "2020-05-01",
        null,
      ],
      [
        "properties.networkACLs.publicNetwork",
        "2020-05-01",
        null,
      ],
      [
        "properties.networkACLs.publicNetwork.allow",
        "2020-05-01",
        null,
      ],
      [
        "properties.networkACLs.publicNetwork.deny",
        "2020-05-01",
        null,
      ],
      [
        "properties.networkACLs.privateEndpoints",
        "2020-05-01",
        null,
      ],
      [
        "properties.networkACLs.privateEndpoints[].allow",
        "2020-05-01",
        null,
      ],
      [
        "properties.networkACLs.privateEndpoints[].deny",
        "2020-05-01",
        null,
      ],
      [
        "properties.networkACLs.privateEndpoints[].name",
        "2020-05-01",
        null,
      ],
      [
        "properties.networkACLs.ipRules",
        "2024-03-01",
        null,
      ],
      [
        "properties.networkACLs.ipRules[].value",
        "2024-03-01",
        null,
      ],
      [
        "properties.networkACLs.ipRules[].action",
        "2024-03-01",
        null,
      ],
      [
        "properties.applicationFirewall",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.applicationFirewall.clientConnectionCountRules",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.applicationFirewall.clientConnectionCountRules[].type",
        "2024-04-01-preview",
        null,
      ],
      [
        "properties.applicationFirewall.clientTrafficControlRules",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.applicationFirewall.clientTrafficControlRules[].type",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.applicationFirewall.maxClientConnectionLifetimeInSeconds",
        "2025-01-01-preview",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-10-01",
        null,
      ],
      [
        "properties.disableLocalAuth",
        "2021-10-01",
        null,
      ],
      [
        "properties.disableAadAuth",
        "2021-10-01",
        null,
      ],
      [
        "properties.regionEndpointEnabled",
        "2024-03-01",
        null,
      ],
      [
        "properties.resourceStopped",
        "2024-03-01",
        null,
      ],
      [
        "properties.routeSettings",
        "2025-01-01-preview",
        null,
      ],
      [
        "properties.routeSettings.serverBalanceWeight",
        "2025-01-01-preview",
        null,
      ],
      [
        "properties.routeSettings.connectionBalanceWeight",
        "2025-01-01-preview",
        null,
      ],
      [
        "properties.routeSettings.latencyWeight",
        "2025-01-01-preview",
        null,
      ],
      [
        "sku",
        "2018-10-01",
        null,
      ],
      [
        "sku.name",
        "2018-10-01",
        null,
      ],
      [
        "sku.tier",
        "2018-10-01",
        null,
      ],
      [
        "sku.capacity",
        "2018-10-01",
        null,
      ],
      [
        "kind",
        "2020-05-01",
        null,
      ],
      [
        "identity",
        "2021-10-01",
        null,
      ],
      [
        "identity.type",
        "2021-10-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SignalRTlsSettingsInput = z.object({
  "clientCertEnabled": z.boolean().describe(
    "Request client certificate during TLS handshake if enabled. Not supported for free tier. Any input will be ignored for free tier.",
  ).nullish(),
});

const SignalRFeatureInput = z.object({
  "flag": z.string().describe(
    'FeatureFlags is the supported features of Azure SignalR service.\n- ServiceMode: Flag for backend server for SignalR service. Values allowed: "Default": have your own backend server; "Serverless": your application doesn\'t have a backend server; "Classic": for backward compatibility. Support both Default and Serverless mode but not recommended; "PredefinedOnly": for future use.\n- EnableConnectivityLogs: "true"/"false", to enable/disable the connectivity log category respectively.\n- EnableMessagingLogs: "true"/"false", to enable/disable the connectivity log category respectively.\n- EnableLiveTrace: Live Trace allows you to know what\'s happening inside Azure SignalR service, it will give you live traces in real time, it will be helpful when you developing your own Azure SignalR based web application or self-troubleshooting some issues. Please note that live traces are counted as outbound messages that will be charged. Values allowed: "true"/"false", to enable/disable live trace feature. Known values: ServiceMode, EnableConnectivityLogs, EnableMessagingLogs, EnableLiveTrace.',
  ),
  "value": z.string().describe(
    "Value of the feature flag. See Azure SignalR service document https://docs.microsoft.com/azure/azure-signalr/ for allowed values.",
  ),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "Optional properties related to this feature.",
  ).nullish(),
});

const LiveTraceCategoryInput = z.object({
  "name": z.string().describe(
    "Gets or sets the live trace category's name.\nAvailable values: ConnectivityLogs, MessagingLogs.\nCase insensitive.",
  ).nullish(),
  "enabled": z.string().describe(
    "Indicates whether or the live trace category is enabled.\nAvailable values: true, false.\nCase insensitive.",
  ).nullish(),
});

const LiveTraceConfigurationInput = z.object({
  "enabled": z.string().describe(
    "Indicates whether or not enable live trace.\nWhen it's set to true, live trace client can connect to the service.\nOtherwise, live trace client can't connect to the service, so that you are unable to receive any log, no matter what you configure in \"categories\".\nAvailable values: true, false.\nCase insensitive.",
  ).nullish(),
  "categories": z.array(LiveTraceCategoryInput).describe(
    "Gets or sets the list of category configurations.",
  ).nullish(),
});

const ResourceLogCategoryInput = z.object({
  "name": z.string().describe(
    "Gets or sets the resource log category's name.\nAvailable values: ConnectivityLogs, MessagingLogs.\nCase insensitive.",
  ).nullish(),
  "enabled": z.string().describe(
    "Indicates whether or the resource log category is enabled.\nAvailable values: true, false.\nCase insensitive.",
  ).nullish(),
});

const ResourceLogConfigurationInput = z.object({
  "categories": z.array(ResourceLogCategoryInput).describe(
    "Gets or sets the list of category configurations.",
  ).nullish(),
});

const SignalRCorsSettingsInput = z.object({
  "allowedOrigins": z.array(z.string()).describe(
    'Gets or sets the list of origins that should be allowed to make cross-origin calls (for example: http://example.com:12345). Use "*" to allow all. If omitted, allow all by default.',
  ).nullish(),
});

const ServerlessSettingsInput = z.object({
  "connectionTimeoutInSeconds": z.number().int().describe(
    "Gets or sets Client Connection Timeout. Optional to be set.\nValue in seconds.\nDefault value is 30 seconds.\nCustomer should set the timeout to a shorter period if messages are expected to be sent in shorter intervals,\nand want the client to disconnect more quickly after the last message is sent.\nYou can set the timeout to a longer period if messages are expected to be sent in longer intervals,\nand they want to keep the same client connection alive during this session.\nThe service considers the client disconnected if it hasn't received a message (including keep-alive) in this interval.",
  ).nullish(),
  "keepAliveIntervalInSeconds": z.number().int().describe(
    "Gets or sets the Keep-Alive Interval. Optional to set.\nValue is in seconds.\nThe default value is 15 seconds.\nCustomers should set this value to a shorter period if they want the service to send keep-alive messages more frequently,\nensuring timely checks of the connection status.\nConversely, customers can set this value to a longer period if they want the service to send keep-alive messages less frequently,\nreducing network traffic, but note that it may take longer to detect a disconnection.\nThis interval ensures that the connection is maintained by sending periodic keep-alive messages to the client.",
  ).nullish(),
});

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

const UpstreamTemplateInput = z.object({
  "hubPattern": z.string().describe(
    'Gets or sets the matching pattern for hub names. If not set, it matches any hub.\nThere are 3 kind of patterns supported:\n1. "*", it to matches any hub name.\n2. Combine multiple hubs with ",", for example "hub1,hub2", it matches "hub1" and "hub2".\n3. The single hub name, for example, "hub1", it matches "hub1".',
  ).nullish(),
  "eventPattern": z.string().describe(
    'Gets or sets the matching pattern for event names. If not set, it matches any event.\nThere are 3 kind of patterns supported:\n1. "*", it to matches any event name.\n2. Combine multiple events with ",", for example "connect,disconnect", it matches event "connect" and "disconnect".\n3. The single event name, for example, "connect", it matches "connect".',
  ).nullish(),
  "categoryPattern": z.string().describe(
    'Gets or sets the matching pattern for category names. If not set, it matches any category.\nThere are 3 kind of patterns supported:\n1. "*", it to matches any category name.\n2. Combine multiple categories with ",", for example "connections,messages", it matches category "connections" and "messages".\n3. The single category name, for example, "connections", it matches the category "connections".',
  ).nullish(),
  "urlTemplate": z.string().describe(
    "Gets or sets the Upstream URL template. You can use 3 predefined parameters {hub}, {category} {event} inside the template, the value of the Upstream URL is dynamically calculated when the client request comes in.\nFor example, if the urlTemplate is `http://example.com/{hub}/api/{event}`, with a client request from hub `chat` connects, it will first POST to this URL: `http://example.com/chat/api/connect`.",
  ),
  "auth": UpstreamAuthSettingsInput.describe(
    "Upstream auth settings. If not set, no auth is used for upstream messages.",
  ).nullish(),
});

const ServerlessUpstreamSettingsInput = z.object({
  "templates": z.array(UpstreamTemplateInput).describe(
    "Gets or sets the list of Upstream URL templates. Order matters, and the first matching template takes effects.",
  ).nullish(),
});

const NetworkACLInput = z.object({
  "allow": z.array(z.string()).describe(
    "Allowed request types. The value can be one or more of: ClientConnection, ServerConnection, RESTAPI.",
  ).nullish(),
  "deny": z.array(z.string()).describe(
    "Denied request types. The value can be one or more of: ClientConnection, ServerConnection, RESTAPI.",
  ).nullish(),
});

const PrivateEndpointACLInput = z.object({
  "allow": z.array(z.string()).describe(
    "Allowed request types. The value can be one or more of: ClientConnection, ServerConnection, RESTAPI.",
  ).nullish(),
  "deny": z.array(z.string()).describe(
    "Denied request types. The value can be one or more of: ClientConnection, ServerConnection, RESTAPI.",
  ).nullish(),
  "name": z.string().describe("Name of the private endpoint connection"),
});

const IPRuleInput = z.object({
  "value": z.string().describe("An IP or CIDR or ServiceTag").nullish(),
  "action": z.string().describe(
    "Azure Networking ACL Action. Known values: Allow, Deny.",
  ).nullish(),
});

const SignalRNetworkACLsInput = z.object({
  "defaultAction": z.string().describe(
    "Azure Networking ACL Action. Known values: Allow, Deny.",
  ).nullish(),
  "publicNetwork": NetworkACLInput.describe("Network ACL").nullish(),
  "privateEndpoints": z.array(PrivateEndpointACLInput).describe(
    "ACLs for requests from private endpoints",
  ).nullish(),
  "ipRules": z.array(IPRuleInput).describe(
    "IP rules for filtering public traffic",
  ).nullish(),
});

const ClientConnectionCountRuleInput = z.looseObject({
  "type": z.string().describe(
    "Known values: ThrottleByJwtSignatureRule, ThrottleByUserIdRule, ThrottleByJwtCustomClaimRule.",
  ),
});

const ClientTrafficControlRuleInput = z.looseObject({
  "type": z.string().describe(
    "Known values: TrafficThrottleByJwtSignatureRule, TrafficThrottleByUserIdRule, TrafficThrottleByJwtCustomClaimRule.",
  ),
});

const ApplicationFirewallSettingsInput = z.object({
  "clientConnectionCountRules": z.array(ClientConnectionCountRuleInput)
    .describe("Rules to control the client connection count").nullish(),
  "clientTrafficControlRules": z.array(ClientTrafficControlRuleInput).describe(
    "Rules to control the client traffic",
  ).nullish(),
  "maxClientConnectionLifetimeInSeconds": z.number().int().describe(
    "Config to control the client connection lifetime in seconds, can be set to 0 to disable the config",
  ).nullish(),
});

const RouteSettingsInput = z.object({
  "serverBalanceWeight": z.number().int().describe(
    "Gets or sets the server balance weight.\nA higher value means a greater balance of client connections across different app server instances.\nA value of 0 distributes connections randomly, while a value of 255 ensures maximum balancing.\nThe default value is 255.\nRecommended ```255``` for multiple app servers in same size.",
  ).nullish(),
  "connectionBalanceWeight": z.number().int().describe(
    "Gets or sets the connection balance weight.\nA higher value means a greater balance of client connections across different server connections.\nA value of 0 distributes connections randomly, while a value of 255 ensures maximum balancing.\nThe default value is 255.\nRecommended ```255``` for all of the cases.",
  ).nullish(),
  "latencyWeight": z.number().int().describe(
    "Gets or sets the weight for latency-based routing.\nA higher value increases the influence of latency-based routing.\nA value of 0 disables latency-based routing entirely, while a value of 255 enables it fully.\nThe default value is 0.\nRecommended ```255``` for replicas or app servers in different regions for disaster recovery.",
  ).nullish(),
});

const SignalRPropertiesInput = z.object({
  "tls": SignalRTlsSettingsInput.describe("TLS settings for the resource")
    .nullish(),
  "features": z.array(SignalRFeatureInput).describe(
    'List of the featureFlags.\n\nFeatureFlags that are not included in the parameters for the update operation will not be modified.\nAnd the response will only include featureFlags that are explicitly set.\nWhen a featureFlag is not explicitly set, its globally default value will be used\nBut keep in mind, the default value doesn\'t mean "false". It varies in terms of different FeatureFlags.',
  ).nullish(),
  "liveTraceConfiguration": LiveTraceConfigurationInput.describe(
    "Live trace configuration of a Microsoft.SignalRService resource.",
  ).nullish(),
  "resourceLogConfiguration": ResourceLogConfigurationInput.describe(
    "Resource log configuration of a Microsoft.SignalRService resource.",
  ).nullish(),
  "cors": SignalRCorsSettingsInput.describe(
    "Cross-Origin Resource Sharing (CORS) settings.",
  ).nullish(),
  "serverless": ServerlessSettingsInput.describe("Serverless settings.")
    .nullish(),
  "upstream": ServerlessUpstreamSettingsInput.describe(
    "The settings for the Upstream when the service is in server-less mode.",
  ).nullish(),
  "networkACLs": SignalRNetworkACLsInput.describe(
    "Network ACLs for the resource",
  ).nullish(),
  "applicationFirewall": ApplicationFirewallSettingsInput.describe(
    "Application firewall settings for the resource",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Enable or disable public network access. Default to \"Enabled\".\nWhen it's Enabled, network ACLs still apply.\nWhen it's Disabled, public network access is always disabled no matter what you set in network ACLs.",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "DisableLocalAuth\nEnable or disable local auth with AccessKey\nWhen set as true, connection with AccessKey=xxx won't work.",
  ).nullish(),
  "disableAadAuth": z.boolean().describe(
    "DisableLocalAuth\nEnable or disable aad auth\nWhen set as true, connection with AuthType=aad won't work.",
  ).nullish(),
  "regionEndpointEnabled": z.string().describe(
    'Enable or disable the regional endpoint. Default to "Enabled".\nWhen it\'s Disabled, new connections will not be routed to this endpoint, however existing connections will not be affected.\nThis property is replica specific. Disable the regional endpoint without replica is not allowed.',
  ).nullish(),
  "resourceStopped": z.string().describe(
    "Stop or start the resource.  Default to \"False\".\nWhen it's true, the data plane of the resource is shutdown.\nWhen it's false, the data plane of the resource is started.",
  ).nullish(),
  "routeSettings": RouteSettingsInput.describe(
    "Route settings for the resource",
  ).nullish(),
});

const ResourceSkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Required.\n\nAllowed values: Standard_S1, Free_F1, Premium_P1, Premium_P2",
  ),
  "tier": z.string().describe(
    "Optional tier of this particular SKU. 'Standard' or 'Free'.\n\n`Basic` is deprecated, use `Standard` instead. Known values: Free, Basic, Standard, Premium.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "Optional, integer. The unit count of the resource.\n1 for Free_F1/Standard_S1/Premium_P1, 100 for Premium_P2 by default.\n\nIf present, following values are allowed:\nFree_F1: 1;\nStandard_S1: 1,2,3,4,5,6,7,8,9,10,20,30,40,50,60,70,80,90,100;\nPremium_P1:  1,2,3,4,5,6,7,8,9,10,20,30,40,50,60,70,80,90,100;\nPremium_P2:  100,200,300,400,500,600,700,800,900,1000;",
  ).nullish(),
});

const UserAssignedIdentityPropertyInput = z.object({});

const ManagedIdentityInput = z.object({
  "type": z.string().describe(
    "Represents the identity type: systemAssigned, userAssigned, None Known values: None, SystemAssigned, UserAssigned.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityPropertyInput.nullable(),
  ).describe("Get or set the user assigned identities").nullish(),
});

const SignalRTlsSettingsCreate: z.ZodType = z.object({
  "clientCertEnabled": z.boolean().nullish(),
});

const SignalRFeatureCreate: z.ZodType = z.object({
  "flag": z.string().nullish(),
  "value": z.string().nullish(),
  "properties": z.record(z.string(), z.string().nullable()).nullish(),
});

const LiveTraceCategoryCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "enabled": z.string().nullish(),
});

const LiveTraceConfigurationCreate: z.ZodType = z.object({
  "enabled": z.string().nullish(),
  "categories": z.array(LiveTraceCategoryCreate).nullish(),
});

const ResourceLogCategoryCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "enabled": z.string().nullish(),
});

const ResourceLogConfigurationCreate: z.ZodType = z.object({
  "categories": z.array(ResourceLogCategoryCreate).nullish(),
});

const SignalRCorsSettingsCreate: z.ZodType = z.object({
  "allowedOrigins": z.array(z.string()).nullish(),
});

const ServerlessSettingsCreate: z.ZodType = z.object({
  "connectionTimeoutInSeconds": z.number().int().nullish(),
  "keepAliveIntervalInSeconds": z.number().int().nullish(),
});

const ManagedIdentitySettingsCreate: z.ZodType = z.object({
  "resource": z.string().nullish(),
});

const UpstreamAuthSettingsCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "managedIdentity": ManagedIdentitySettingsCreate.nullish(),
});

const UpstreamTemplateCreate: z.ZodType = z.object({
  "hubPattern": z.string().nullish(),
  "eventPattern": z.string().nullish(),
  "categoryPattern": z.string().nullish(),
  "urlTemplate": z.string().nullish(),
  "auth": UpstreamAuthSettingsCreate.nullish(),
});

const ServerlessUpstreamSettingsCreate: z.ZodType = z.object({
  "templates": z.array(UpstreamTemplateCreate).nullish(),
});

const NetworkACLCreate: z.ZodType = z.object({
  "allow": z.array(z.string()).nullish(),
  "deny": z.array(z.string()).nullish(),
});

const PrivateEndpointACLCreate: z.ZodType = z.object({
  "allow": z.array(z.string()).nullish(),
  "deny": z.array(z.string()).nullish(),
  "name": z.string().nullish(),
});

const IPRuleCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "action": z.string().nullish(),
});

const SignalRNetworkACLsCreate: z.ZodType = z.object({
  "defaultAction": z.string().nullish(),
  "publicNetwork": NetworkACLCreate.nullish(),
  "privateEndpoints": z.array(PrivateEndpointACLCreate).nullish(),
  "ipRules": z.array(IPRuleCreate).nullish(),
});

const ThrottleByJwtCustomClaimRuleCreate: z.ZodType = z.object({
  "type": z.literal("ThrottleByJwtCustomClaimRule"),
  "claimName": z.string().nullish(),
  "maxCount": z.number().int().nullish(),
});

const ThrottleByJwtSignatureRuleCreate: z.ZodType = z.object({
  "type": z.literal("ThrottleByJwtSignatureRule"),
  "maxCount": z.number().int().nullish(),
});

const ThrottleByUserIdRuleCreate: z.ZodType = z.object({
  "type": z.literal("ThrottleByUserIdRule"),
  "maxCount": z.number().int().nullish(),
});

const ClientConnectionCountRuleCreate: z.ZodType = z.union([
  ThrottleByJwtCustomClaimRuleCreate,
  ThrottleByJwtSignatureRuleCreate,
  ThrottleByUserIdRuleCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const TrafficThrottleByJwtCustomClaimRuleCreate: z.ZodType = z.object({
  "type": z.literal("TrafficThrottleByJwtCustomClaimRule"),
  "claimName": z.string().nullish(),
  "maxInboundMessageBytes": z.number().int().nullish(),
  "aggregationWindowInSeconds": z.number().int().nullish(),
});

const TrafficThrottleByJwtSignatureRuleCreate: z.ZodType = z.object({
  "type": z.literal("TrafficThrottleByJwtSignatureRule"),
  "maxInboundMessageBytes": z.number().int().nullish(),
  "aggregationWindowInSeconds": z.number().int().nullish(),
});

const TrafficThrottleByUserIdRuleCreate: z.ZodType = z.object({
  "type": z.literal("TrafficThrottleByUserIdRule"),
  "maxInboundMessageBytes": z.number().int().nullish(),
  "aggregationWindowInSeconds": z.number().int().nullish(),
});

const ClientTrafficControlRuleCreate: z.ZodType = z.union([
  TrafficThrottleByJwtCustomClaimRuleCreate,
  TrafficThrottleByJwtSignatureRuleCreate,
  TrafficThrottleByUserIdRuleCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const ApplicationFirewallSettingsCreate: z.ZodType = z.object({
  "clientConnectionCountRules": z.array(ClientConnectionCountRuleCreate)
    .nullish(),
  "clientTrafficControlRules": z.array(ClientTrafficControlRuleCreate)
    .nullish(),
  "maxClientConnectionLifetimeInSeconds": z.number().int().nullish(),
});

const RouteSettingsCreate: z.ZodType = z.object({
  "serverBalanceWeight": z.number().int().nullish(),
  "connectionBalanceWeight": z.number().int().nullish(),
  "latencyWeight": z.number().int().nullish(),
});

const SignalRPropertiesCreate: z.ZodType = z.object({
  "tls": SignalRTlsSettingsCreate.nullish(),
  "features": z.array(SignalRFeatureCreate).nullish(),
  "liveTraceConfiguration": LiveTraceConfigurationCreate.nullish(),
  "resourceLogConfiguration": ResourceLogConfigurationCreate.nullish(),
  "cors": SignalRCorsSettingsCreate.nullish(),
  "serverless": ServerlessSettingsCreate.nullish(),
  "upstream": ServerlessUpstreamSettingsCreate.nullish(),
  "networkACLs": SignalRNetworkACLsCreate.nullish(),
  "applicationFirewall": ApplicationFirewallSettingsCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "disableAadAuth": z.boolean().nullish(),
  "regionEndpointEnabled": z.string().nullish(),
  "resourceStopped": z.string().nullish(),
  "routeSettings": RouteSettingsCreate.nullish(),
});

const ResourceSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityPropertyCreate: z.ZodType = z.object({});

const ManagedIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityPropertyCreate.nullable(),
  ).nullish(),
});

const SignalRTlsSettingsUpdate: z.ZodType = z.object({
  "clientCertEnabled": z.boolean().nullish(),
});

const SignalRFeatureUpdate: z.ZodType = z.object({
  "flag": z.string().nullish(),
  "value": z.string().nullish(),
  "properties": z.record(z.string(), z.string().nullable()).nullish(),
});

const LiveTraceCategoryUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "enabled": z.string().nullish(),
});

const LiveTraceConfigurationUpdate: z.ZodType = z.object({
  "enabled": z.string().nullish(),
  "categories": z.array(LiveTraceCategoryUpdate).nullish(),
});

const ResourceLogCategoryUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "enabled": z.string().nullish(),
});

const ResourceLogConfigurationUpdate: z.ZodType = z.object({
  "categories": z.array(ResourceLogCategoryUpdate).nullish(),
});

const SignalRCorsSettingsUpdate: z.ZodType = z.object({
  "allowedOrigins": z.array(z.string()).nullish(),
});

const ServerlessSettingsUpdate: z.ZodType = z.object({
  "connectionTimeoutInSeconds": z.number().int().nullish(),
  "keepAliveIntervalInSeconds": z.number().int().nullish(),
});

const ManagedIdentitySettingsUpdate: z.ZodType = z.object({
  "resource": z.string().nullish(),
});

const UpstreamAuthSettingsUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "managedIdentity": ManagedIdentitySettingsUpdate.nullish(),
});

const UpstreamTemplateUpdate: z.ZodType = z.object({
  "hubPattern": z.string().nullish(),
  "eventPattern": z.string().nullish(),
  "categoryPattern": z.string().nullish(),
  "urlTemplate": z.string().nullish(),
  "auth": UpstreamAuthSettingsUpdate.nullish(),
});

const ServerlessUpstreamSettingsUpdate: z.ZodType = z.object({
  "templates": z.array(UpstreamTemplateUpdate).nullish(),
});

const NetworkACLUpdate: z.ZodType = z.object({
  "allow": z.array(z.string()).nullish(),
  "deny": z.array(z.string()).nullish(),
});

const PrivateEndpointACLUpdate: z.ZodType = z.object({
  "allow": z.array(z.string()).nullish(),
  "deny": z.array(z.string()).nullish(),
  "name": z.string().nullish(),
});

const IPRuleUpdate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "action": z.string().nullish(),
});

const SignalRNetworkACLsUpdate: z.ZodType = z.object({
  "defaultAction": z.string().nullish(),
  "publicNetwork": NetworkACLUpdate.nullish(),
  "privateEndpoints": z.array(PrivateEndpointACLUpdate).nullish(),
  "ipRules": z.array(IPRuleUpdate).nullish(),
});

const ThrottleByJwtCustomClaimRuleUpdate: z.ZodType = z.object({
  "type": z.literal("ThrottleByJwtCustomClaimRule"),
  "claimName": z.string().nullish(),
  "maxCount": z.number().int().nullish(),
});

const ThrottleByJwtSignatureRuleUpdate: z.ZodType = z.object({
  "type": z.literal("ThrottleByJwtSignatureRule"),
  "maxCount": z.number().int().nullish(),
});

const ThrottleByUserIdRuleUpdate: z.ZodType = z.object({
  "type": z.literal("ThrottleByUserIdRule"),
  "maxCount": z.number().int().nullish(),
});

const ClientConnectionCountRuleUpdate: z.ZodType = z.union([
  ThrottleByJwtCustomClaimRuleUpdate,
  ThrottleByJwtSignatureRuleUpdate,
  ThrottleByUserIdRuleUpdate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const TrafficThrottleByJwtCustomClaimRuleUpdate: z.ZodType = z.object({
  "type": z.literal("TrafficThrottleByJwtCustomClaimRule"),
  "claimName": z.string().nullish(),
  "maxInboundMessageBytes": z.number().int().nullish(),
  "aggregationWindowInSeconds": z.number().int().nullish(),
});

const TrafficThrottleByJwtSignatureRuleUpdate: z.ZodType = z.object({
  "type": z.literal("TrafficThrottleByJwtSignatureRule"),
  "maxInboundMessageBytes": z.number().int().nullish(),
  "aggregationWindowInSeconds": z.number().int().nullish(),
});

const TrafficThrottleByUserIdRuleUpdate: z.ZodType = z.object({
  "type": z.literal("TrafficThrottleByUserIdRule"),
  "maxInboundMessageBytes": z.number().int().nullish(),
  "aggregationWindowInSeconds": z.number().int().nullish(),
});

const ClientTrafficControlRuleUpdate: z.ZodType = z.union([
  TrafficThrottleByJwtCustomClaimRuleUpdate,
  TrafficThrottleByJwtSignatureRuleUpdate,
  TrafficThrottleByUserIdRuleUpdate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const ApplicationFirewallSettingsUpdate: z.ZodType = z.object({
  "clientConnectionCountRules": z.array(ClientConnectionCountRuleUpdate)
    .nullish(),
  "clientTrafficControlRules": z.array(ClientTrafficControlRuleUpdate)
    .nullish(),
  "maxClientConnectionLifetimeInSeconds": z.number().int().nullish(),
});

const RouteSettingsUpdate: z.ZodType = z.object({
  "serverBalanceWeight": z.number().int().nullish(),
  "connectionBalanceWeight": z.number().int().nullish(),
  "latencyWeight": z.number().int().nullish(),
});

const SignalRPropertiesUpdate: z.ZodType = z.object({
  "tls": SignalRTlsSettingsUpdate.nullish(),
  "features": z.array(SignalRFeatureUpdate).nullish(),
  "liveTraceConfiguration": LiveTraceConfigurationUpdate.nullish(),
  "resourceLogConfiguration": ResourceLogConfigurationUpdate.nullish(),
  "cors": SignalRCorsSettingsUpdate.nullish(),
  "serverless": ServerlessSettingsUpdate.nullish(),
  "upstream": ServerlessUpstreamSettingsUpdate.nullish(),
  "networkACLs": SignalRNetworkACLsUpdate.nullish(),
  "applicationFirewall": ApplicationFirewallSettingsUpdate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "disableAadAuth": z.boolean().nullish(),
  "regionEndpointEnabled": z.string().nullish(),
  "resourceStopped": z.string().nullish(),
  "routeSettings": RouteSettingsUpdate.nullish(),
});

const ResourceSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityPropertyUpdate: z.ZodType = z.object({});

const ManagedIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityPropertyUpdate.nullable(),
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

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("Full qualified Id of the private endpoint")
    .nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe("Private endpoint").nullish(),
  "groupIds": z.array(z.string()).describe("Group IDs").nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("Connection state of the private endpoint connection").nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the private endpoint connection associated with the Azure resource.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Private endpoint connection properties",
  ).nullish(),
});

const SharedPrivateLinkResourceProperties = z.looseObject({
  "groupId": z.string().describe(
    "The group id from the provider of resource the shared private link resource is for",
  ).nullish(),
  "privateLinkResourceId": z.string().describe(
    "The resource id of the resource the shared private link resource is for",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "requestMessage": z.string().describe(
    "The request message for requesting approval of the shared private link resource",
  ).nullish(),
  "fqdns": z.array(z.string()).describe(
    "A list of FQDNs for third party private link service",
  ).nullish(),
  "status": z.string().describe("Status of the shared private link resource")
    .nullish(),
});

const SharedPrivateLinkResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the shared private link resource.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SharedPrivateLinkResourceProperties.describe(
    "Describes the properties of an existing Shared Private Link Resource",
  ).nullish(),
});

const SignalRTlsSettings = z.looseObject({
  "clientCertEnabled": z.boolean().describe(
    "Request client certificate during TLS handshake if enabled. Not supported for free tier. Any input will be ignored for free tier.",
  ).nullish(),
});

const SignalRFeature = z.looseObject({
  "flag": z.string().describe(
    'FeatureFlags is the supported features of Azure SignalR service.\n- ServiceMode: Flag for backend server for SignalR service. Values allowed: "Default": have your own backend server; "Serverless": your application doesn\'t have a backend server; "Classic": for backward compatibility. Support both Default and Serverless mode but not recommended; "PredefinedOnly": for future use.\n- EnableConnectivityLogs: "true"/"false", to enable/disable the connectivity log category respectively.\n- EnableMessagingLogs: "true"/"false", to enable/disable the connectivity log category respectively.\n- EnableLiveTrace: Live Trace allows you to know what\'s happening inside Azure SignalR service, it will give you live traces in real time, it will be helpful when you developing your own Azure SignalR based web application or self-troubleshooting some issues. Please note that live traces are counted as outbound messages that will be charged. Values allowed: "true"/"false", to enable/disable live trace feature.',
  ).nullish(),
  "value": z.string().describe(
    "Value of the feature flag. See Azure SignalR service document https://docs.microsoft.com/azure/azure-signalr/ for allowed values.",
  ).nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "Optional properties related to this feature.",
  ).nullish(),
});

const LiveTraceCategory = z.looseObject({
  "name": z.string().describe(
    "Gets or sets the live trace category's name.\nAvailable values: ConnectivityLogs, MessagingLogs.\nCase insensitive.",
  ).nullish(),
  "enabled": z.string().describe(
    "Indicates whether or the live trace category is enabled.\nAvailable values: true, false.\nCase insensitive.",
  ).nullish(),
});

const LiveTraceConfiguration = z.looseObject({
  "enabled": z.string().describe(
    "Indicates whether or not enable live trace.\nWhen it's set to true, live trace client can connect to the service.\nOtherwise, live trace client can't connect to the service, so that you are unable to receive any log, no matter what you configure in \"categories\".\nAvailable values: true, false.\nCase insensitive.",
  ).nullish(),
  "categories": z.array(LiveTraceCategory).describe(
    "Gets or sets the list of category configurations.",
  ).nullish(),
});

const ResourceLogCategory = z.looseObject({
  "name": z.string().describe(
    "Gets or sets the resource log category's name.\nAvailable values: ConnectivityLogs, MessagingLogs.\nCase insensitive.",
  ).nullish(),
  "enabled": z.string().describe(
    "Indicates whether or the resource log category is enabled.\nAvailable values: true, false.\nCase insensitive.",
  ).nullish(),
});

const ResourceLogConfiguration = z.looseObject({
  "categories": z.array(ResourceLogCategory).describe(
    "Gets or sets the list of category configurations.",
  ).nullish(),
});

const SignalRCorsSettings = z.looseObject({
  "allowedOrigins": z.array(z.string()).describe(
    'Gets or sets the list of origins that should be allowed to make cross-origin calls (for example: http://example.com:12345). Use "*" to allow all. If omitted, allow all by default.',
  ).nullish(),
});

const ServerlessSettings = z.looseObject({
  "connectionTimeoutInSeconds": z.number().int().describe(
    "Gets or sets Client Connection Timeout. Optional to be set.\nValue in seconds.\nDefault value is 30 seconds.\nCustomer should set the timeout to a shorter period if messages are expected to be sent in shorter intervals,\nand want the client to disconnect more quickly after the last message is sent.\nYou can set the timeout to a longer period if messages are expected to be sent in longer intervals,\nand they want to keep the same client connection alive during this session.\nThe service considers the client disconnected if it hasn't received a message (including keep-alive) in this interval.",
  ).nullish(),
  "keepAliveIntervalInSeconds": z.number().int().describe(
    "Gets or sets the Keep-Alive Interval. Optional to set.\nValue is in seconds.\nThe default value is 15 seconds.\nCustomers should set this value to a shorter period if they want the service to send keep-alive messages more frequently,\nensuring timely checks of the connection status.\nConversely, customers can set this value to a longer period if they want the service to send keep-alive messages less frequently,\nreducing network traffic, but note that it may take longer to detect a disconnection.\nThis interval ensures that the connection is maintained by sending periodic keep-alive messages to the client.",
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

const UpstreamTemplate = z.looseObject({
  "hubPattern": z.string().describe(
    'Gets or sets the matching pattern for hub names. If not set, it matches any hub.\nThere are 3 kind of patterns supported:\n1. "*", it to matches any hub name.\n2. Combine multiple hubs with ",", for example "hub1,hub2", it matches "hub1" and "hub2".\n3. The single hub name, for example, "hub1", it matches "hub1".',
  ).nullish(),
  "eventPattern": z.string().describe(
    'Gets or sets the matching pattern for event names. If not set, it matches any event.\nThere are 3 kind of patterns supported:\n1. "*", it to matches any event name.\n2. Combine multiple events with ",", for example "connect,disconnect", it matches event "connect" and "disconnect".\n3. The single event name, for example, "connect", it matches "connect".',
  ).nullish(),
  "categoryPattern": z.string().describe(
    'Gets or sets the matching pattern for category names. If not set, it matches any category.\nThere are 3 kind of patterns supported:\n1. "*", it to matches any category name.\n2. Combine multiple categories with ",", for example "connections,messages", it matches category "connections" and "messages".\n3. The single category name, for example, "connections", it matches the category "connections".',
  ).nullish(),
  "urlTemplate": z.string().describe(
    "Gets or sets the Upstream URL template. You can use 3 predefined parameters {hub}, {category} {event} inside the template, the value of the Upstream URL is dynamically calculated when the client request comes in.\nFor example, if the urlTemplate is `http://example.com/{hub}/api/{event}`, with a client request from hub `chat` connects, it will first POST to this URL: `http://example.com/chat/api/connect`.",
  ).nullish(),
  "auth": UpstreamAuthSettings.describe(
    "Upstream auth settings. If not set, no auth is used for upstream messages.",
  ).nullish(),
});

const ServerlessUpstreamSettings = z.looseObject({
  "templates": z.array(UpstreamTemplate).describe(
    "Gets or sets the list of Upstream URL templates. Order matters, and the first matching template takes effects.",
  ).nullish(),
});

const NetworkACL = z.looseObject({
  "allow": z.array(z.string()).describe(
    "Allowed request types. The value can be one or more of: ClientConnection, ServerConnection, RESTAPI.",
  ).nullish(),
  "deny": z.array(z.string()).describe(
    "Denied request types. The value can be one or more of: ClientConnection, ServerConnection, RESTAPI.",
  ).nullish(),
});

const PrivateEndpointACL = z.looseObject({
  "allow": z.array(z.string()).describe(
    "Allowed request types. The value can be one or more of: ClientConnection, ServerConnection, RESTAPI.",
  ).nullish(),
  "deny": z.array(z.string()).describe(
    "Denied request types. The value can be one or more of: ClientConnection, ServerConnection, RESTAPI.",
  ).nullish(),
  "name": z.string().describe("Name of the private endpoint connection")
    .nullish(),
});

const IPRule = z.looseObject({
  "value": z.string().describe("An IP or CIDR or ServiceTag").nullish(),
  "action": z.string().describe("Azure Networking ACL Action.").nullish(),
});

const SignalRNetworkACLs = z.looseObject({
  "defaultAction": z.string().describe("Azure Networking ACL Action.")
    .nullish(),
  "publicNetwork": NetworkACL.describe("Network ACL").nullish(),
  "privateEndpoints": z.array(PrivateEndpointACL).describe(
    "ACLs for requests from private endpoints",
  ).nullish(),
  "ipRules": z.array(IPRule).describe("IP rules for filtering public traffic")
    .nullish(),
});

const ClientConnectionCountRule = z.looseObject({
  "type": z.string().nullish(),
});

const ClientTrafficControlRule = z.looseObject({
  "type": z.string().nullish(),
});

const ApplicationFirewallSettings = z.looseObject({
  "clientConnectionCountRules": z.array(ClientConnectionCountRule).describe(
    "Rules to control the client connection count",
  ).nullish(),
  "clientTrafficControlRules": z.array(ClientTrafficControlRule).describe(
    "Rules to control the client traffic",
  ).nullish(),
  "maxClientConnectionLifetimeInSeconds": z.number().int().describe(
    "Config to control the client connection lifetime in seconds, can be set to 0 to disable the config",
  ).nullish(),
});

const RouteSettings = z.looseObject({
  "serverBalanceWeight": z.number().int().describe(
    "Gets or sets the server balance weight.\nA higher value means a greater balance of client connections across different app server instances.\nA value of 0 distributes connections randomly, while a value of 255 ensures maximum balancing.\nThe default value is 255.\nRecommended ```255``` for multiple app servers in same size.",
  ).nullish(),
  "connectionBalanceWeight": z.number().int().describe(
    "Gets or sets the connection balance weight.\nA higher value means a greater balance of client connections across different server connections.\nA value of 0 distributes connections randomly, while a value of 255 ensures maximum balancing.\nThe default value is 255.\nRecommended ```255``` for all of the cases.",
  ).nullish(),
  "latencyWeight": z.number().int().describe(
    "Gets or sets the weight for latency-based routing.\nA higher value increases the influence of latency-based routing.\nA value of 0 disables latency-based routing entirely, while a value of 255 enables it fully.\nThe default value is 0.\nRecommended ```255``` for replicas or app servers in different regions for disaster recovery.",
  ).nullish(),
});

const SignalRProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "externalIP": z.string().describe(
    "The publicly accessible IP of the resource.",
  ).nullish(),
  "hostName": z.string().describe("FQDN of the service instance.").nullish(),
  "publicPort": z.number().int().describe(
    "The publicly accessible port of the resource which is designed for browser/client side usage.",
  ).nullish(),
  "serverPort": z.number().int().describe(
    "The publicly accessible port of the resource which is designed for customer server side usage.",
  ).nullish(),
  "version": z.string().describe(
    "Version of the resource. Probably you need the same or higher version of client SDKs.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "Private endpoint connections to the resource.",
  ).nullish(),
  "sharedPrivateLinkResources": z.array(SharedPrivateLinkResource).describe(
    "The list of shared private link resources.",
  ).nullish(),
  "tls": SignalRTlsSettings.describe("TLS settings for the resource").nullish(),
  "hostNamePrefix": z.string().describe("Deprecated.").nullish(),
  "features": z.array(SignalRFeature).describe(
    'List of the featureFlags.\n\nFeatureFlags that are not included in the parameters for the update operation will not be modified.\nAnd the response will only include featureFlags that are explicitly set.\nWhen a featureFlag is not explicitly set, its globally default value will be used\nBut keep in mind, the default value doesn\'t mean "false". It varies in terms of different FeatureFlags.',
  ).nullish(),
  "liveTraceConfiguration": LiveTraceConfiguration.describe(
    "Live trace configuration of a Microsoft.SignalRService resource.",
  ).nullish(),
  "resourceLogConfiguration": ResourceLogConfiguration.describe(
    "Resource log configuration of a Microsoft.SignalRService resource.",
  ).nullish(),
  "cors": SignalRCorsSettings.describe(
    "Cross-Origin Resource Sharing (CORS) settings.",
  ).nullish(),
  "serverless": ServerlessSettings.describe("Serverless settings.").nullish(),
  "upstream": ServerlessUpstreamSettings.describe(
    "The settings for the Upstream when the service is in server-less mode.",
  ).nullish(),
  "networkACLs": SignalRNetworkACLs.describe("Network ACLs for the resource")
    .nullish(),
  "applicationFirewall": ApplicationFirewallSettings.describe(
    "Application firewall settings for the resource",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Enable or disable public network access. Default to \"Enabled\".\nWhen it's Enabled, network ACLs still apply.\nWhen it's Disabled, public network access is always disabled no matter what you set in network ACLs.",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "DisableLocalAuth\nEnable or disable local auth with AccessKey\nWhen set as true, connection with AccessKey=xxx won't work.",
  ).nullish(),
  "disableAadAuth": z.boolean().describe(
    "DisableLocalAuth\nEnable or disable aad auth\nWhen set as true, connection with AuthType=aad won't work.",
  ).nullish(),
  "regionEndpointEnabled": z.string().describe(
    'Enable or disable the regional endpoint. Default to "Enabled".\nWhen it\'s Disabled, new connections will not be routed to this endpoint, however existing connections will not be affected.\nThis property is replica specific. Disable the regional endpoint without replica is not allowed.',
  ).nullish(),
  "resourceStopped": z.string().describe(
    "Stop or start the resource.  Default to \"False\".\nWhen it's true, the data plane of the resource is shutdown.\nWhen it's false, the data plane of the resource is started.",
  ).nullish(),
  "routeSettings": RouteSettings.describe("Route settings for the resource")
    .nullish(),
});

const ResourceSku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Required.\n\nAllowed values: Standard_S1, Free_F1, Premium_P1, Premium_P2",
  ).nullish(),
  "tier": z.string().describe(
    "Optional tier of this particular SKU. 'Standard' or 'Free'.\n\n`Basic` is deprecated, use `Standard` instead.",
  ).nullish(),
  "size": z.string().describe("Not used. Retained for future use.").nullish(),
  "family": z.string().describe("Not used. Retained for future use.").nullish(),
  "capacity": z.number().int().describe(
    "Optional, integer. The unit count of the resource.\n1 for Free_F1/Standard_S1/Premium_P1, 100 for Premium_P2 by default.\n\nIf present, following values are allowed:\nFree_F1: 1;\nStandard_S1: 1,2,3,4,5,6,7,8,9,10,20,30,40,50,60,70,80,90,100;\nPremium_P1:  1,2,3,4,5,6,7,8,9,10,20,30,40,50,60,70,80,90,100;\nPremium_P2:  100,200,300,400,500,600,700,800,900,1000;",
  ).nullish(),
});

const UserAssignedIdentityProperty = z.looseObject({
  "principalId": z.string().describe(
    "Get the principal id for the user assigned identity",
  ).nullish(),
  "clientId": z.string().describe(
    "Get the client id for the user assigned identity",
  ).nullish(),
});

const ManagedIdentity = z.looseObject({
  "type": z.string().describe(
    "Represents the identity type: systemAssigned, userAssigned, None",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityProperty.nullable(),
  ).describe("Get or set the user assigned identities").nullish(),
  "principalId": z.string().describe(
    "Get the principal id for the system assigned identity.\nOnly be used in response.",
  ).nullish(),
  "tenantId": z.string().describe(
    "Get the tenant id for the system assigned identity.\nOnly be used in response",
  ).nullish(),
});

const SignalRResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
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
  "properties": SignalRProperties.describe(
    "A class that describes the properties of the resource",
  ).nullish(),
  "sku": ResourceSku.describe("The billing information of the resource.")
    .nullish(),
  "kind": z.string().describe("The kind of the service").nullish(),
  "identity": ManagedIdentity.describe(
    "A class represent managed identities used for request and response",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SignalRPropertiesCreate.nullish(),
  "sku": ResourceSkuCreate.nullish(),
  "kind": z.string().nullish(),
  "identity": ManagedIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": SignalRPropertiesUpdate.nullish(),
  "sku": ResourceSkuUpdate.nullish(),
  "identity": ManagedIdentityUpdate.nullish(),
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
    "Name of the signal-r (path parameter resourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": SignalRPropertiesInput.describe(
    "A class that describes the properties of the resource",
  ).nullish(),
  "sku": ResourceSkuInput.describe("The billing information of the resource.")
    .nullish(),
  "kind": z.string().describe(
    "The kind of the service Known values: SignalR, RawWebSockets. Set at create; cannot change.",
  ).nullish(),
  "identity": ManagedIdentityInput.describe(
    "A class represent managed identities used for request and response",
  ).nullish(),
});

/** Swamp extension model for Microsoft.SignalRService/signalR. Registered at `@swamp/azure/signalrservice/signal-r`. */
export const model = {
  type: "@swamp/azure/signalrservice/signal-r",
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
      description: "Microsoft.SignalRService/signalR as last read from Azure",
      schema: SignalRResource,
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
      description: "A signal-r found by list, named from its ARM ID",
      schema: SignalRResource,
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
        "Create the signal-r, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the resource and its properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the signal-r is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Operation to update an exiting resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Operation to delete a resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List signal-r resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "listKeys": {
      description: "Get the access keys of the resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listKeys"],
          "listKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "regenerateKey": {
      description:
        "Regenerate the access key for the resource. PrimaryKey and SecondaryKey cannot be regenerated at the same time.",
      arguments: z.object({
        "keyType": z.string().describe(
          "The type of access key. Known values: Primary, Secondary, Salt.",
        ).nullish(),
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
    "restart": {
      description: "Operation to restart a resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "listSkus": {
      description: "List all available skus of the resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["listSkus"], "listSkus", args, false),
    },
    "signalRResourcesList": {
      description:
        "Get the private link resources that need to be created for a resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["signalRResourcesList"],
          "signalRResourcesList",
          args,
          false,
        ),
    },
  },
};
