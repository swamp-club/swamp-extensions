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

// Auto-generated extension model for @swamp/azure/signalrservice/web-pub-sub
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SignalRService/webPubSub.
 *
 * A class represent a resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}",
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
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}",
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
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}",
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
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}",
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
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub",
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
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.SignalRService/webPubSub",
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
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}/listKeys",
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
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "regenerateKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}/regenerateKey",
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
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}/restart",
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
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "listSkus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}/skus",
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
      "2021-09-01-preview",
    ],
  },
  "webPubSubResourcesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}/privateLinkResources",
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
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SignalRService",
    "resourceType": "webPubSub",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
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
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01-preview",
        null,
      ],
      [
        "tags",
        "2021-10-01",
        null,
      ],
      [
        "location",
        "2021-10-01",
        null,
      ],
      [
        "properties",
        "2021-10-01",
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
        "properties.liveTraceConfiguration",
        "2021-10-01",
        null,
      ],
      [
        "properties.liveTraceConfiguration.enabled",
        "2021-10-01",
        null,
      ],
      [
        "properties.liveTraceConfiguration.categories",
        "2021-10-01",
        null,
      ],
      [
        "properties.liveTraceConfiguration.categories[].name",
        "2021-10-01",
        null,
      ],
      [
        "properties.liveTraceConfiguration.categories[].enabled",
        "2021-10-01",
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
        "properties.networkACLs",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkACLs.defaultAction",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkACLs.publicNetwork",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkACLs.publicNetwork.allow",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkACLs.publicNetwork.deny",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkACLs.privateEndpoints",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkACLs.privateEndpoints[].allow",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkACLs.privateEndpoints[].deny",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkACLs.privateEndpoints[].name",
        "2021-10-01",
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
        "properties.socketIO",
        "2024-03-01",
        null,
      ],
      [
        "properties.socketIO.serviceMode",
        "2024-03-01",
        null,
      ],
      [
        "sku",
        "2021-10-01",
        null,
      ],
      [
        "sku.name",
        "2021-10-01",
        null,
      ],
      [
        "sku.tier",
        "2021-10-01",
        null,
      ],
      [
        "sku.capacity",
        "2021-10-01",
        null,
      ],
      [
        "kind",
        "2024-03-01",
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

const WebPubSubTlsSettingsInput = z.object({
  "clientCertEnabled": z.boolean().describe(
    "Request client certificate during TLS handshake if enabled. Not supported for free tier. Any input will be ignored for free tier.",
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

const WebPubSubNetworkACLsInput = z.object({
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

const WebPubSubSocketIOSettingsInput = z.object({
  "serviceMode": z.string().describe(
    'The service mode of Web PubSub for Socket.IO. Values allowed:\n"Default": have your own backend Socket.IO server\n"Serverless": your application doesn\'t have a backend server',
  ).nullish(),
});

const WebPubSubPropertiesInput = z.object({
  "tls": WebPubSubTlsSettingsInput.describe("TLS settings for the resource")
    .nullish(),
  "liveTraceConfiguration": LiveTraceConfigurationInput.describe(
    "Live trace configuration of a Microsoft.SignalRService resource.",
  ).nullish(),
  "resourceLogConfiguration": ResourceLogConfigurationInput.describe(
    "Resource log configuration of a Microsoft.SignalRService resource.",
  ).nullish(),
  "networkACLs": WebPubSubNetworkACLsInput.describe(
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
  "socketIO": WebPubSubSocketIOSettingsInput.describe(
    "SocketIO settings for the resource",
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

const WebPubSubTlsSettingsCreate: z.ZodType = z.object({
  "clientCertEnabled": z.boolean().nullish(),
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

const WebPubSubNetworkACLsCreate: z.ZodType = z.object({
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

const WebPubSubSocketIOSettingsCreate: z.ZodType = z.object({
  "serviceMode": z.string().nullish(),
});

const WebPubSubPropertiesCreate: z.ZodType = z.object({
  "tls": WebPubSubTlsSettingsCreate.nullish(),
  "liveTraceConfiguration": LiveTraceConfigurationCreate.nullish(),
  "resourceLogConfiguration": ResourceLogConfigurationCreate.nullish(),
  "networkACLs": WebPubSubNetworkACLsCreate.nullish(),
  "applicationFirewall": ApplicationFirewallSettingsCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "disableAadAuth": z.boolean().nullish(),
  "regionEndpointEnabled": z.string().nullish(),
  "resourceStopped": z.string().nullish(),
  "socketIO": WebPubSubSocketIOSettingsCreate.nullish(),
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

const WebPubSubTlsSettingsUpdate: z.ZodType = z.object({
  "clientCertEnabled": z.boolean().nullish(),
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

const WebPubSubNetworkACLsUpdate: z.ZodType = z.object({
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

const WebPubSubSocketIOSettingsUpdate: z.ZodType = z.object({
  "serviceMode": z.string().nullish(),
});

const WebPubSubPropertiesUpdate: z.ZodType = z.object({
  "tls": WebPubSubTlsSettingsUpdate.nullish(),
  "liveTraceConfiguration": LiveTraceConfigurationUpdate.nullish(),
  "resourceLogConfiguration": ResourceLogConfigurationUpdate.nullish(),
  "networkACLs": WebPubSubNetworkACLsUpdate.nullish(),
  "applicationFirewall": ApplicationFirewallSettingsUpdate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "disableAadAuth": z.boolean().nullish(),
  "regionEndpointEnabled": z.string().nullish(),
  "resourceStopped": z.string().nullish(),
  "socketIO": WebPubSubSocketIOSettingsUpdate.nullish(),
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

const WebPubSubTlsSettings = z.looseObject({
  "clientCertEnabled": z.boolean().describe(
    "Request client certificate during TLS handshake if enabled. Not supported for free tier. Any input will be ignored for free tier.",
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

const WebPubSubNetworkACLs = z.looseObject({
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

const WebPubSubSocketIOSettings = z.looseObject({
  "serviceMode": z.string().describe(
    'The service mode of Web PubSub for Socket.IO. Values allowed:\n"Default": have your own backend Socket.IO server\n"Serverless": your application doesn\'t have a backend server',
  ).nullish(),
});

const WebPubSubProperties = z.looseObject({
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
  "tls": WebPubSubTlsSettings.describe("TLS settings for the resource")
    .nullish(),
  "hostNamePrefix": z.string().describe("Deprecated.").nullish(),
  "liveTraceConfiguration": LiveTraceConfiguration.describe(
    "Live trace configuration of a Microsoft.SignalRService resource.",
  ).nullish(),
  "resourceLogConfiguration": ResourceLogConfiguration.describe(
    "Resource log configuration of a Microsoft.SignalRService resource.",
  ).nullish(),
  "networkACLs": WebPubSubNetworkACLs.describe("Network ACLs for the resource")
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
  "socketIO": WebPubSubSocketIOSettings.describe(
    "SocketIO settings for the resource",
  ).nullish(),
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

const WebPubSubResource = z.looseObject({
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
  "properties": WebPubSubProperties.describe(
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
  "properties": WebPubSubPropertiesCreate.nullish(),
  "sku": ResourceSkuCreate.nullish(),
  "kind": z.string().nullish(),
  "identity": ManagedIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": WebPubSubPropertiesUpdate.nullish(),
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
    "Name of the web-pub-sub (path parameter resourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": WebPubSubPropertiesInput.describe(
    "A class that describes the properties of the resource",
  ).nullish(),
  "sku": ResourceSkuInput.describe("The billing information of the resource.")
    .nullish(),
  "kind": z.string().describe(
    "The kind of the service Known values: WebPubSub, SocketIO. Set at create; cannot change.",
  ).nullish(),
  "identity": ManagedIdentityInput.describe(
    "A class represent managed identities used for request and response",
  ).nullish(),
});

/** Swamp extension model for Microsoft.SignalRService/webPubSub. Registered at `@swamp/azure/signalrservice/web-pub-sub`. */
export const model = {
  type: "@swamp/azure/signalrservice/web-pub-sub",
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
      description: "Microsoft.SignalRService/webPubSub as last read from Azure",
      schema: WebPubSubResource,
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
      description: "A web-pub-sub found by list, named from its ARM ID",
      schema: WebPubSubResource,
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
        "Create the web-pub-sub, or converge it to the definition (PUT is idempotent).",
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
        "Refresh stored state from Azure; records notFound when the web-pub-sub is gone.",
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
        "List web-pub-sub resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "webPubSubResourcesList": {
      description:
        "Get the private link resources that need to be created for a resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["webPubSubResourcesList"],
          "webPubSubResourcesList",
          args,
          false,
        ),
    },
  },
};
