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

// Auto-generated extension model for @swamp/azure/devices/iot-hub-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Devices/IotHubs/jobs.
 *
 * The description of the IoT hub.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}/jobs/{jobId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-08-01-preview",
      "2023-06-30-preview",
      "2023-06-30",
      "2022-11-15-preview",
      "2022-04-30-preview",
      "2021-07-02-preview",
      "2021-07-02",
      "2021-07-01-preview",
      "2021-07-01",
      "2021-03-31",
      "2021-03-03-preview",
      "2021-02-01-preview",
      "2020-08-31-preview",
      "2020-08-31",
      "2020-08-01",
      "2020-07-10-preview",
      "2020-06-15",
      "2020-04-01",
      "2020-03-01",
      "2019-11-04",
      "2019-07-01-preview",
      "2019-03-22-preview",
      "2019-03-22",
      "2018-12-01-preview",
      "2018-04-01",
      "2018-01-22",
      "2017-07-01",
      "2017-01-19",
      "2016-02-03",
    ],
  },
  "list:listJobs": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}/jobs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2023-06-30-preview",
      "2023-06-30",
      "2022-11-15-preview",
      "2022-04-30-preview",
      "2021-07-02-preview",
      "2021-07-02",
      "2021-07-01-preview",
      "2021-07-01",
      "2021-03-31",
      "2021-03-03-preview",
      "2021-02-01-preview",
      "2020-08-31-preview",
      "2020-08-31",
      "2020-08-01",
      "2020-07-10-preview",
      "2020-06-15",
      "2020-04-01",
      "2020-03-01",
      "2019-11-04",
      "2019-07-01-preview",
      "2019-03-22-preview",
      "2019-03-22",
      "2018-12-01-preview",
      "2018-04-01",
      "2018-01-22",
      "2017-07-01",
      "2017-01-19",
      "2016-02-03",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Devices",
    "resourceType": "IotHubs/jobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}/jobs/{jobId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "jobId": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-08-01-preview",
      "2023-06-30-preview",
      "2023-06-30",
      "2022-11-15-preview",
      "2022-04-30-preview",
      "2021-07-02-preview",
      "2021-07-02",
      "2021-07-01-preview",
      "2021-07-01",
      "2021-03-31",
      "2021-03-03-preview",
      "2021-02-01-preview",
      "2020-08-31-preview",
      "2020-08-31",
      "2020-08-01",
      "2020-07-10-preview",
      "2020-06-15",
      "2020-04-01",
      "2020-03-01",
      "2019-11-04",
      "2019-07-01-preview",
      "2019-03-22-preview",
      "2019-03-22",
      "2018-12-01-preview",
      "2018-04-01",
      "2018-01-22",
      "2017-07-01",
      "2017-01-19",
      "2016-02-03",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const SharedAccessSignatureAuthorizationRule = z.looseObject({
  "keyName": z.string().describe("The name of the shared access policy.")
    .nullish(),
  "primaryKey": z.string().meta({ sensitive: true }).describe(
    "The primary key.",
  ).nullish(),
  "secondaryKey": z.string().meta({ sensitive: true }).describe(
    "The secondary key.",
  ).nullish(),
  "rights": z.string().describe(
    "The permissions assigned to the shared access policy.",
  ).nullish(),
});

const IpFilterRule = z.looseObject({
  "filterName": z.string().describe("The name of the IP filter rule.")
    .nullish(),
  "action": z.string().describe(
    "The desired action for requests captured by this rule.",
  ).nullish(),
  "ipMask": z.string().describe(
    "A string that contains the IP address range in CIDR notation for the rule.",
  ).nullish(),
});

const NetworkRuleSetIpRule = z.looseObject({
  "filterName": z.string().describe("Name of the IP filter rule.").nullish(),
  "action": z.string().describe("IP Filter Action").nullish(),
  "ipMask": z.string().describe(
    "A string that contains the IP address range in CIDR notation for the rule.",
  ).nullish(),
});

const NetworkRuleSetProperties = z.looseObject({
  "defaultAction": z.string().describe("Default Action for Network Rule Set")
    .nullish(),
  "applyToBuiltInEventHubEndpoint": z.boolean().describe(
    "If True, then Network Rule Set is also applied to BuiltIn EventHub EndPoint of IotHub",
  ).nullish(),
  "ipRules": z.array(NetworkRuleSetIpRule).describe("List of IP Rules")
    .nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe("The status of a private endpoint connection")
    .nullish(),
  "description": z.string().describe(
    "The description for the current state of a private endpoint connection",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "Actions required for a private endpoint connection",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe(
    "The private endpoint property of a private endpoint connection",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("The current state of a private endpoint connection").nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the private endpoint connection")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "The properties of a private endpoint connection",
  ).nullish(),
});

const EventHubProperties = z.looseObject({
  "retentionTimeInDays": z.number().int().describe(
    "The retention time for device-to-cloud messages in days. See: https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-messaging#device-to-cloud-messages",
  ).nullish(),
  "partitionCount": z.number().int().describe(
    "The number of partitions for receiving device-to-cloud messages in the Event Hub-compatible endpoint. See: https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-messaging#device-to-cloud-messages.",
  ).nullish(),
  "partitionIds": z.array(z.string()).describe(
    "The partition ids in the Event Hub-compatible endpoint.",
  ).nullish(),
  "path": z.string().describe("The Event Hub-compatible name.").nullish(),
  "endpoint": z.string().describe("The Event Hub-compatible endpoint.")
    .nullish(),
});

const ManagedIdentity = z.looseObject({
  "userAssignedIdentity": z.string().describe("The user assigned identity.")
    .nullish(),
});

const RoutingServiceBusQueueEndpointProperties = z.looseObject({
  "id": z.string().describe("Id of the service bus queue endpoint").nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "The connection string of the service bus queue endpoint.",
  ).nullish(),
  "endpointUri": z.string().describe(
    "The url of the service bus queue endpoint. It must include the protocol sb://",
  ).nullish(),
  "entityPath": z.string().describe("Queue name on the service bus namespace")
    .nullish(),
  "authenticationType": z.string().describe(
    "Method used to authenticate against the service bus queue endpoint",
  ).nullish(),
  "identity": ManagedIdentity.describe(
    "Managed identity properties of routing service bus queue endpoint.",
  ).nullish(),
  "name": z.string().describe(
    "The name that identifies this endpoint. The name can only include alphanumeric characters, periods, underscores, hyphens and has a maximum length of 64 characters. The following names are reserved:  events, fileNotifications, $default. Endpoint names must be unique across endpoint types. The name need not be the same as the actual queue name.",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "The subscription identifier of the service bus queue endpoint.",
  ).nullish(),
  "resourceGroup": z.string().describe(
    "The name of the resource group of the service bus queue endpoint.",
  ).nullish(),
  "messagePayloadFormat": z.string().describe(
    "The format of the message payload delivered to this endpoint.",
  ).nullish(),
});

const RoutingServiceBusTopicEndpointProperties = z.looseObject({
  "id": z.string().describe("Id of the service bus topic endpoint").nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "The connection string of the service bus topic endpoint.",
  ).nullish(),
  "endpointUri": z.string().describe(
    "The url of the service bus topic endpoint. It must include the protocol sb://",
  ).nullish(),
  "entityPath": z.string().describe("Queue name on the service bus topic")
    .nullish(),
  "authenticationType": z.string().describe(
    "Method used to authenticate against the service bus topic endpoint",
  ).nullish(),
  "identity": ManagedIdentity.describe(
    "Managed identity properties of routing service bus topic endpoint.",
  ).nullish(),
  "name": z.string().describe(
    "The name that identifies this endpoint. The name can only include alphanumeric characters, periods, underscores, hyphens and has a maximum length of 64 characters. The following names are reserved:  events, fileNotifications, $default. Endpoint names must be unique across endpoint types.  The name need not be the same as the actual topic name.",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "The subscription identifier of the service bus topic endpoint.",
  ).nullish(),
  "resourceGroup": z.string().describe(
    "The name of the resource group of the service bus topic endpoint.",
  ).nullish(),
  "messagePayloadFormat": z.string().describe(
    "The format of the message payload delivered to this endpoint.",
  ).nullish(),
});

const RoutingEventHubProperties = z.looseObject({
  "id": z.string().describe("Id of the event hub endpoint").nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "The connection string of the event hub endpoint.",
  ).nullish(),
  "endpointUri": z.string().describe(
    "The url of the event hub endpoint. It must include the protocol sb://",
  ).nullish(),
  "entityPath": z.string().describe("Event hub name on the event hub namespace")
    .nullish(),
  "authenticationType": z.string().describe(
    "Method used to authenticate against the event hub endpoint",
  ).nullish(),
  "identity": ManagedIdentity.describe(
    "Managed identity properties of routing event hub endpoint.",
  ).nullish(),
  "name": z.string().describe(
    "The name that identifies this endpoint. The name can only include alphanumeric characters, periods, underscores, hyphens and has a maximum length of 64 characters. The following names are reserved:  events, fileNotifications, $default. Endpoint names must be unique across endpoint types.",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "The subscription identifier of the event hub endpoint.",
  ).nullish(),
  "resourceGroup": z.string().describe(
    "The name of the resource group of the event hub endpoint.",
  ).nullish(),
  "messagePayloadFormat": z.string().describe(
    "The format of the message payload delivered to this endpoint.",
  ).nullish(),
});

const RoutingStorageContainerProperties = z.looseObject({
  "id": z.string().describe("Id of the storage container endpoint").nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "The connection string of the storage account.",
  ).nullish(),
  "endpointUri": z.string().describe(
    "The url of the storage endpoint. It must include the protocol https://",
  ).nullish(),
  "authenticationType": z.string().describe(
    "Method used to authenticate against the storage endpoint",
  ).nullish(),
  "identity": ManagedIdentity.describe(
    "Managed identity properties of routing storage endpoint.",
  ).nullish(),
  "name": z.string().describe(
    "The name that identifies this endpoint. The name can only include alphanumeric characters, periods, underscores, hyphens and has a maximum length of 64 characters. The following names are reserved:  events, fileNotifications, $default. Endpoint names must be unique across endpoint types.",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "The subscription identifier of the storage account.",
  ).nullish(),
  "resourceGroup": z.string().describe(
    "The name of the resource group of the storage account.",
  ).nullish(),
  "containerName": z.string().describe(
    "The name of storage container in the storage account.",
  ).nullish(),
  "fileNameFormat": z.string().describe(
    "File name format for the blob. Default format is {iothub}/{partition}/{YYYY}/{MM}/{DD}/{HH}/{mm}. All parameters are mandatory but can be reordered.",
  ).nullish(),
  "batchFrequencyInSeconds": z.number().int().describe(
    "Time interval at which blobs are written to storage. Value should be between 60 and 720 seconds. Default value is 300 seconds.",
  ).nullish(),
  "maxChunkSizeInBytes": z.number().int().describe(
    "Maximum number of bytes for each blob written to storage. Value should be between 10485760(10MB) and 524288000(500MB). Default value is 314572800(300MB).",
  ).nullish(),
  "encoding": z.string().describe(
    "Encoding that is used to serialize messages to blobs. Supported values are 'avro', 'avrodeflate', and 'JSON'. Default value is 'avro'.",
  ).nullish(),
  "messagePayloadFormat": z.string().describe(
    "The format of the message payload delivered to this endpoint.",
  ).nullish(),
});

const RoutingCosmosDBSqlApiProperties = z.looseObject({
  "name": z.string().describe(
    "The name that identifies this endpoint. The name can only include alphanumeric characters, periods, underscores, hyphens and has a maximum length of 64 characters. The following names are reserved:  events, fileNotifications, $default. Endpoint names must be unique across endpoint types.",
  ).nullish(),
  "id": z.string().describe("Id of the cosmos DB sql container endpoint")
    .nullish(),
  "subscriptionId": z.string().describe(
    "The subscription identifier of the cosmos DB account.",
  ).nullish(),
  "resourceGroup": z.string().describe(
    "The name of the resource group of the cosmos DB account.",
  ).nullish(),
  "endpointUri": z.string().describe(
    "The url of the cosmos DB account. It must include the protocol https://",
  ).nullish(),
  "authenticationType": z.string().describe(
    "Method used to authenticate against the cosmos DB sql container endpoint",
  ).nullish(),
  "identity": ManagedIdentity.describe(
    "Managed identity properties of routing cosmos DB container endpoint.",
  ).nullish(),
  "primaryKey": z.string().meta({ sensitive: true }).describe(
    "The primary key of the cosmos DB account.",
  ).nullish(),
  "secondaryKey": z.string().meta({ sensitive: true }).describe(
    "The secondary key of the cosmos DB account.",
  ).nullish(),
  "databaseName": z.string().describe(
    "The name of the cosmos DB database in the cosmos DB account.",
  ).nullish(),
  "containerName": z.string().describe(
    "The name of the cosmos DB sql container in the cosmos DB database.",
  ).nullish(),
  "partitionKeyName": z.string().describe(
    "The name of the partition key associated with this cosmos DB sql container if one exists. This is an optional parameter.",
  ).nullish(),
  "partitionKeyTemplate": z.string().describe(
    "The template for generating a synthetic partition key value for use with this cosmos DB sql container. The template must include at least one of the following placeholders: {iothub}, {deviceid}, {DD}, {MM}, and {YYYY}. Any one placeholder may be specified at most once, but order and non-placeholder components are arbitrary. This parameter is only required if PartitionKeyName is specified.",
  ).nullish(),
  "messagePayloadFormat": z.string().describe(
    "The format of the message payload delivered to this endpoint.",
  ).nullish(),
});

const RoutingEventStreamProperties = z.looseObject({
  "name": z.string().describe(
    "The name that identifies this endpoint. The name can only include alphanumeric characters, periods, underscores, hyphens and has a maximum length of 64 characters. The following names are reserved:  events, fileNotifications, $default. Endpoint names must be unique across endpoint types.",
  ).nullish(),
  "id": z.string().describe("Id of the event stream endpoint").nullish(),
  "endpointUri": z.string().describe(
    "The url of the underlying event hub namespace of the event stream endpoint. It must include the protocol sb://",
  ).nullish(),
  "entityPath": z.string().describe("Event hub name on the event hub namespace")
    .nullish(),
  "authenticationType": z.string().describe(
    "Method used to authenticate against the event stream endpoint",
  ).nullish(),
  "identity": ManagedIdentity.describe(
    "Managed identity properties of routing event stream endpoint.",
  ).nullish(),
  "workspaceId": z.string().describe(
    "The unique GUID of the target Microsoft Fabric workspace for the event stream endpoint.",
  ).nullish(),
  "eventStreamId": z.string().describe(
    "The unique GUID of the target event stream under the workspace.",
  ).nullish(),
  "sourceId": z.string().describe(
    "The unique GUID of the custom source for the event stream.",
  ).nullish(),
  "messagePayloadFormat": z.string().describe(
    "The format of the message payload delivered to this endpoint.",
  ).nullish(),
});

const RoutingEndpoints = z.looseObject({
  "serviceBusQueues": z.array(RoutingServiceBusQueueEndpointProperties)
    .describe(
      "The list of Service Bus queue endpoints that IoT hub routes the messages to, based on the routing rules.",
    ).nullish(),
  "serviceBusTopics": z.array(RoutingServiceBusTopicEndpointProperties)
    .describe(
      "The list of Service Bus topic endpoints that the IoT hub routes the messages to, based on the routing rules.",
    ).nullish(),
  "eventHubs": z.array(RoutingEventHubProperties).describe(
    "The list of Event Hubs endpoints that IoT hub routes messages to, based on the routing rules. This list does not include the built-in Event Hubs endpoint.",
  ).nullish(),
  "storageContainers": z.array(RoutingStorageContainerProperties).describe(
    "The list of storage container endpoints that IoT hub routes messages to, based on the routing rules.",
  ).nullish(),
  "cosmosDBSqlContainers": z.array(RoutingCosmosDBSqlApiProperties).describe(
    "The list of Cosmos DB container endpoints that IoT hub routes messages to, based on the routing rules.",
  ).nullish(),
  "eventStreams": z.array(RoutingEventStreamProperties).describe(
    "The list of event stream endpoints that IoT hub routes messages to, based on the routing rules.",
  ).nullish(),
});

const RouteProperties = z.looseObject({
  "name": z.string().describe(
    "The name of the route. The name can only include alphanumeric characters, periods, underscores, hyphens, has a maximum length of 64 characters, and must be unique.",
  ).nullish(),
  "source": z.string().describe(
    "The source that the routing rule is to be applied to, such as DeviceMessages.",
  ).nullish(),
  "condition": z.string().describe(
    "The condition that is evaluated to apply the routing rule. If no condition is provided, it evaluates to true by default. For grammar, see: https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-query-language",
  ).nullish(),
  "dataSchema": z.string().describe(
    "The data schema reference that is used to interpret the message body.",
  ).nullish(),
  "endpointNames": z.array(z.string()).describe(
    "The list of endpoints to which messages that satisfy the condition are routed. Currently only one endpoint is allowed.",
  ).nullish(),
  "isEnabled": z.boolean().describe(
    "Used to specify whether a route is enabled.",
  ).nullish(),
});

const FallbackRouteProperties = z.looseObject({
  "name": z.string().describe(
    "The name of the route. The name can only include alphanumeric characters, periods, underscores, hyphens, has a maximum length of 64 characters, and must be unique.",
  ).nullish(),
  "source": z.string().describe(
    "The source to which the routing rule is to be applied to. For example, DeviceMessages",
  ).nullish(),
  "condition": z.string().describe(
    "The condition which is evaluated in order to apply the fallback route. If the condition is not provided it will evaluate to true by default. For grammar, See: https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-query-language",
  ).nullish(),
  "endpointNames": z.array(z.string()).describe(
    "The list of endpoints to which the messages that satisfy the condition are routed to. Currently only 1 endpoint is allowed.",
  ).nullish(),
  "isEnabled": z.boolean().describe(
    "Used to specify whether the fallback route is enabled.",
  ).nullish(),
});

const EnrichmentProperties = z.looseObject({
  "key": z.string().describe("The key or name for the enrichment property.")
    .nullish(),
  "value": z.string().describe("The value for the enrichment property.")
    .nullish(),
  "endpointNames": z.array(z.string()).describe(
    "The list of endpoints for which the enrichment is applied to the message.",
  ).nullish(),
});

const RoutingProperties = z.looseObject({
  "endpoints": RoutingEndpoints.describe(
    "The properties related to the custom endpoints to which your IoT hub routes messages based on the routing rules. A maximum of 10 custom endpoints are allowed across all endpoint types for paid hubs and only 1 custom endpoint is allowed across all endpoint types for free hubs.",
  ).nullish(),
  "routes": z.array(RouteProperties).describe(
    "The list of user-provided routing rules that the IoT hub uses to route messages to built-in and custom endpoints. A maximum of 100 routing rules are allowed for paid hubs and a maximum of 5 routing rules are allowed for free hubs.",
  ).nullish(),
  "fallbackRoute": FallbackRouteProperties.describe(
    "The properties of the route that is used as a fall-back route when none of the conditions specified in the 'routes' section are met. This is an optional parameter. When this property is not set, the messages which do not meet any of the conditions specified in the 'routes' section get routed to the built-in eventhub endpoint.",
  ).nullish(),
  "enrichments": z.array(EnrichmentProperties).describe(
    "The list of user-provided enrichments that the IoT hub applies to messages to be delivered to built-in and custom endpoints. See: https://aka.ms/telemetryoneventgrid",
  ).nullish(),
});

const StorageEndpointProperties = z.looseObject({
  "sasTtlAsIso8601": z.string().describe(
    "The period of time for which the SAS URI generated by IoT Hub for file upload is valid. See: https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-file-upload#file-upload-notification-configuration-options.",
  ).nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "The connection string for the Azure Storage account to which files are uploaded.",
  ).nullish(),
  "containerName": z.string().describe(
    "The name of the root container where you upload files. The container need not exist but should be creatable using the connectionString specified.",
  ).nullish(),
  "authenticationType": z.string().describe(
    "Specifies authentication type being used for connecting to the storage account.",
  ).nullish(),
  "identity": ManagedIdentity.describe(
    "Managed identity properties of storage endpoint for file upload.",
  ).nullish(),
});

const MessagingEndpointProperties = z.looseObject({
  "lockDurationAsIso8601": z.string().describe(
    "The lock duration. See: https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-file-upload.",
  ).nullish(),
  "ttlAsIso8601": z.string().describe(
    "The period of time for which a message is available to consume before it is expired by the IoT hub. See: https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-file-upload.",
  ).nullish(),
  "maxDeliveryCount": z.number().int().describe(
    "The number of times the IoT hub attempts to deliver a message. See: https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-file-upload.",
  ).nullish(),
});

const FeedbackProperties = z.looseObject({
  "lockDurationAsIso8601": z.string().describe(
    "The lock duration for the feedback queue. See: https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-messaging#cloud-to-device-messages.",
  ).nullish(),
  "ttlAsIso8601": z.string().describe(
    "The period of time for which a message is available to consume before it is expired by the IoT hub. See: https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-messaging#cloud-to-device-messages.",
  ).nullish(),
  "maxDeliveryCount": z.number().int().describe(
    "The number of times the IoT hub attempts to deliver a message on the feedback queue. See: https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-messaging#cloud-to-device-messages.",
  ).nullish(),
});

const CloudToDeviceProperties = z.looseObject({
  "maxDeliveryCount": z.number().int().describe(
    "The max delivery count for cloud-to-device messages in the device queue. See: https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-messaging#cloud-to-device-messages.",
  ).nullish(),
  "defaultTtlAsIso8601": z.string().describe(
    "The default time to live for cloud-to-device messages in the device queue. See: https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-messaging#cloud-to-device-messages.",
  ).nullish(),
  "feedback": FeedbackProperties.describe(
    "The properties of the feedback queue for cloud-to-device messages.",
  ).nullish(),
});

const IotHubPropertiesDeviceStreams = z.looseObject({
  "streamingEndpoints": z.array(z.string()).describe(
    "List of Device Streams Endpoints.",
  ).nullish(),
});

const KeyVaultKeyProperties = z.looseObject({
  "keyIdentifier": z.string().describe("The identifier of the key.").nullish(),
  "identity": ManagedIdentity.describe(
    "Managed identity properties of KeyVault Key.",
  ).nullish(),
});

const EncryptionPropertiesDescription = z.looseObject({
  "keySource": z.string().describe("The source of the key.").nullish(),
  "keyVaultProperties": z.array(KeyVaultKeyProperties).describe(
    "The properties of the KeyVault key.",
  ).nullish(),
});

const IotHubLocationDescription = z.looseObject({
  "location": z.string().describe("The name of the Azure region").nullish(),
  "role": z.string().describe(
    "The role of the region, can be either primary or secondary. The primary region is where the IoT hub is currently provisioned. The secondary region is the Azure disaster recovery (DR) paired region and also the region where the IoT hub can failover to.",
  ).nullish(),
});

const RootCertificateProperties = z.looseObject({
  "enableRootCertificateV2": z.boolean().describe(
    "This property when set to true, hub will use G2 cert; while it's set to false, hub uses Baltimore Cert.",
  ).nullish(),
  "lastUpdatedTimeUtc": z.string().describe(
    "the last update time to root certificate flag.",
  ).nullish(),
});

const TopicGroup = z.looseObject({
  "topicGroupId": z.string().describe(
    "The customer-supplied identifier used to reconcile the topic group during updates.",
  ).nullish(),
  "topicTemplates": z.array(z.string()).describe(
    "The topic templates in this group.",
  ).nullish(),
});

const MqttV5Settings = z.looseObject({
  "topicGroups": z.array(TopicGroup).describe(
    "The customer-defined groups of topic templates that devices publish to.",
  ).nullish(),
});

const DeviceRegistryIdentity = z.looseObject({
  "type": z.string().describe("The type of the identity.").nullish(),
  "userAssignedIdentity": z.string().describe(
    "The user assigned identity if the identity type is 'UserAssigned'.",
  ).nullish(),
});

const ErrorDetails = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "httpStatusCode": z.string().describe("The HTTP status code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "details": z.string().describe("The error details.").nullish(),
});

const DeviceRegistryLinkingProperties = z.looseObject({
  "state": z.string().describe(
    "Indicates whether the IoT Hub is linked with an Azure Device Registry.",
  ).nullish(),
  "error": ErrorDetails.describe(
    "The last error encountered when linking the IoT Hub with an Azure Device Registry.",
  ).nullish(),
});

const DeviceRegistry = z.looseObject({
  "namespaceResourceId": z.string().describe(
    "The identifier of the Azure Device Registry namespace",
  ).nullish(),
  "namespaceUuid": z.string().describe(
    "The UUID of the associated Azure Device Registry namespace.",
  ).nullish(),
  "dataPlaneHostName": z.string().describe(
    "The host name for the data plane endpoint of the associated Azure Device Registry.",
  ).nullish(),
  "identityResourceId": z.string().describe(
    "The identity used to manage the ADR namespace from the data plane.",
  ).nullish(),
  "identity": DeviceRegistryIdentity.describe(
    "The identity used to manage the ADR namespace from the data plane.",
  ).nullish(),
  "linkingProperties": DeviceRegistryLinkingProperties.describe(
    "The properties related to linking the IoT Hub with the Azure Device Registry.",
  ).nullish(),
});

const IotHubDetails = z.looseObject({
  "gatewayVersion": z.string().describe("The IoT hub Gateway version.")
    .nullish(),
});

const IotHubProperties = z.looseObject({
  "authorizationPolicies": z.array(SharedAccessSignatureAuthorizationRule)
    .describe(
      "The shared access policies you can use to secure a connection to the IoT hub.",
    ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "If true, SAS tokens with Iot hub scoped SAS keys cannot be used for authentication.",
  ).nullish(),
  "disableDeviceSAS": z.boolean().describe(
    "If true, all device(including Edge devices but excluding modules) scoped SAS keys cannot be used for authentication.",
  ).nullish(),
  "disableModuleSAS": z.boolean().describe(
    "If true, all module scoped SAS keys cannot be used for authentication.",
  ).nullish(),
  "restrictOutboundNetworkAccess": z.boolean().describe(
    "If true, egress from IotHub will be restricted to only the allowed FQDNs that are configured via allowedFqdnList.",
  ).nullish(),
  "allowedFqdnList": z.array(z.string()).describe(
    "List of allowed FQDNs(Fully Qualified Domain Name) for egress from Iot Hub.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether requests from Public Network are allowed",
  ).nullish(),
  "ipFilterRules": z.array(IpFilterRule).describe("The IP filter rules.")
    .nullish(),
  "networkRuleSets": NetworkRuleSetProperties.describe(
    "Network Rule Set Properties of IotHub",
  ).nullish(),
  "minTlsVersion": z.string().describe(
    'Specifies the minimum TLS version to support for this hub. Can be set to "1.2" to have clients that use a TLS version below 1.2 to be rejected.',
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "Private endpoint connections created on this IotHub",
  ).nullish(),
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "state": z.string().describe("The hub state.").nullish(),
  "hostName": z.string().describe("The name of the host.").nullish(),
  "deviceHostName": z.string().describe(
    "The name of the device host. Supports secure connections over TLS 1.3.",
  ).nullish(),
  "serviceHostName": z.string().describe(
    "The name of the service host. Supports secure connections over TLS 1.3.",
  ).nullish(),
  "eventHubEndpoints": z.record(z.string(), EventHubProperties.nullable())
    .describe(
      "The Event Hub-compatible endpoint properties. The only possible keys to this dictionary is events. This key has to be present in the dictionary while making create or update calls for the IoT hub.",
    ).nullish(),
  "routing": RoutingProperties.describe(
    "The routing related properties of the IoT hub. See: https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-messaging",
  ).nullish(),
  "storageEndpoints": z.record(z.string(), StorageEndpointProperties.nullable())
    .describe(
      "The list of Azure Storage endpoints where you can upload files. Currently you can configure only one Azure Storage account and that MUST have its key as $default. Specifying more than one storage account causes an error to be thrown. Not specifying a value for this property when the enableFileUploadNotifications property is set to True, causes an error to be thrown.",
    ).nullish(),
  "messagingEndpoints": z.record(
    z.string(),
    MessagingEndpointProperties.nullable(),
  ).describe(
    "The messaging endpoint properties for the file upload notification queue.",
  ).nullish(),
  "enableFileUploadNotifications": z.boolean().describe(
    "If True, file upload notifications are enabled.",
  ).nullish(),
  "cloudToDevice": CloudToDeviceProperties.describe(
    "The IoT hub cloud-to-device messaging properties.",
  ).nullish(),
  "comments": z.string().describe("IoT hub comments.").nullish(),
  "deviceStreams": IotHubPropertiesDeviceStreams.describe(
    "The device streams properties of iothub.",
  ).nullish(),
  "features": z.string().describe(
    "The capabilities and features enabled for the IoT hub.",
  ).nullish(),
  "encryption": EncryptionPropertiesDescription.describe(
    "The encryption properties for the IoT hub.",
  ).nullish(),
  "locations": z.array(IotHubLocationDescription).describe(
    "Primary and secondary location for iot hub",
  ).nullish(),
  "enableDataResidency": z.boolean().describe(
    "This property when set to true, will enable data residency, thus, disabling disaster recovery.",
  ).nullish(),
  "rootCertificate": RootCertificateProperties.describe(
    "This property store root certificate related information",
  ).nullish(),
  "ipVersion": z.string().describe(
    "This property specifies the IP Version the hub is currently utilizing.",
  ).nullish(),
  "connectionProfile": z.string().describe(
    "The connection profile that the IoT hub uses for device connections. Defaults to 'Classic'.",
  ).nullish(),
  "mqttV5Settings": MqttV5Settings.describe(
    "The custom topic configuration for an Event Grid-backed MQTT v5 IoT hub. This property is valid only when connectionProfile is 'MqttV5'.",
  ).nullish(),
  "deviceRegistry": DeviceRegistry.describe(
    "Represents properties related to the Azure Device Registry (ADR).",
  ).nullish(),
  "iotHubDetails": IotHubDetails.describe(
    "Set of additional read-only properties for the IoT hub.",
  ).nullish(),
});

const IotHubSkuInfo = z.looseObject({
  "name": z.string().describe("The name of the SKU.").nullish(),
  "tier": z.string().describe("The billing tier for the IoT hub.").nullish(),
  "capacity": z.number().int().describe(
    "The number of provisioned IoT Hub units. See: https://docs.microsoft.com/azure/azure-subscription-service-limits#iot-hub-limits.",
  ).nullish(),
});

const ArmUserIdentity = z.looseObject({
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const ArmIdentity = z.looseObject({
  "principalId": z.string().describe("Principal Id").nullish(),
  "tenantId": z.string().describe("Tenant Id").nullish(),
  "type": z.string().describe(
    "The type of identity used for the resource. The type 'SystemAssigned,UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the service.",
  ).nullish(),
  "userAssignedIdentities": z.record(z.string(), ArmUserIdentity.nullable())
    .describe("Dictionary of <ArmUserIdentity>").nullish(),
});

const IotHubDescription = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the IoT hub.").nullish(),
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
  "properties": IotHubProperties.describe("IotHub properties").nullish(),
  "etag": z.string().describe(
    "The Etag field is *not* required. If it is provided in the response body, it must also be provided as a header per the normal ETag convention.",
  ).nullish(),
  "sku": IotHubSkuInfo.describe("IotHub SKU info").nullish(),
  "identity": ArmIdentity.describe("The managed identities for the IotHub.")
    .nullish(),
});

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
  "name": z.string().describe("Name of the iot-hub-job (path parameter jobId).")
    .optional(),
});

/** Swamp extension model for Microsoft.Devices/IotHubs/jobs. Registered at `@swamp/azure/devices/iot-hub-job`. */
export const model = {
  type: "@swamp/azure/devices/iot-hub-job",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, resourceName, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: list",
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
      description: "Microsoft.Devices/IotHubs/jobs as last read from Azure",
      schema: IotHubDescription,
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
      description: "A iot-hub-job found by list, named from its ARM ID",
      schema: IotHubDescription,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get the details of a job from an IoT hub. For more information, see: https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-identity-registry.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the iot-hub-job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List iot-hub-job resources; each is stored as an item named from its ARM ID. Operations: listJobs.",
      arguments: z.object({
        listOperation: z.enum(["listJobs"]).default("listJobs")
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
