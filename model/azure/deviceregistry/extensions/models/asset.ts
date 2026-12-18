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

// Auto-generated extension model for @swamp/azure/deviceregistry/asset
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DeviceRegistry/assets.
 *
 * Asset definition.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/assets/{assetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
      "2024-11-01",
      "2024-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/assets/{assetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
      "2024-11-01",
      "2024-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/assets/{assetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
      "2024-11-01",
      "2024-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/assets/{assetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
      "2024-11-01",
      "2024-09-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/assets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
      "2024-11-01",
      "2024-09-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DeviceRegistry/assets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
      "2024-11-01",
      "2024-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DeviceRegistry",
    "resourceType": "assets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/assets/{assetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "assetName": "name",
    },
    "knownApiVersions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
      "2024-11-01",
      "2024-09-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.assetType",
        null,
        "2024-11-01",
      ],
      [
        "properties.assetEndpointProfileUri",
        null,
        "2024-11-01",
      ],
      [
        "properties.assetEndpointProfileRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.discoveredAssetRefs",
        "2024-11-01",
        null,
      ],
      [
        "properties.defaultDataPointsConfiguration",
        null,
        "2024-11-01",
      ],
      [
        "properties.defaultDatasetsConfiguration",
        "2024-11-01",
        null,
      ],
      [
        "properties.defaultTopic",
        "2024-11-01",
        null,
      ],
      [
        "properties.dataPoints",
        null,
        "2024-11-01",
      ],
      [
        "properties.dataPoints[].capabilityId",
        null,
        "2024-11-01",
      ],
      [
        "properties.dataPoints[].observabilityMode",
        "2024-11-01",
        null,
      ],
      [
        "properties.datasets",
        "2024-11-01",
        null,
      ],
      [
        "properties.datasets[].dataPoints[].capabilityId",
        null,
        "2024-11-01",
      ],
      [
        "properties.datasets[].dataPoints[].observabilityMode",
        "2024-11-01",
        null,
      ],
      [
        "properties.events[].capabilityId",
        null,
        "2024-11-01",
      ],
      [
        "properties.events[].observabilityMode",
        "2024-11-01",
        null,
      ],
      [
        "properties.events[].topic",
        "2024-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TopicInput = z.object({
  "path": z.string().describe(
    "The topic path for messages published to an MQTT broker.",
  ),
  "retain": z.string().describe(
    "When set to 'Keep', messages published to an MQTT broker will have the retain flag set. Default: 'Never'. Known values: Keep, Never.",
  ).nullish(),
});

const DataPointInput = z.object({
  "name": z.string().describe("The name of the data point."),
  "dataSource": z.string().describe(
    "The address of the source of the data in the asset (e.g. URL) so that a client can access the data source on the asset.",
  ),
  "capabilityId": z.string().describe(
    "The path to the type definition of the capability (e.g. DTMI, OPC UA information model node id, etc.), for example dtmi:com:example:Robot:_contents:__prop1;1.",
  ).nullish(),
  "observabilityMode": z.string().describe(
    "An indication of how the data point should be mapped to OpenTelemetry. Known values: None, Counter, Gauge, Histogram, Log.",
  ).nullish(),
  "dataPointConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific configuration for the data point. For OPC UA, this could include configuration like, publishingInterval, samplingInterval, and queueSize.",
  ).nullish(),
});

const DatasetInput = z.object({
  "name": z.string().describe("Name of the dataset."),
  "datasetConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific JSON string that describes configuration for the specific dataset.",
  ).nullish(),
  "topic": TopicInput.describe(
    "Object that describes the topic information for the specific dataset.",
  ).nullish(),
  "dataPoints": z.array(DataPointInput).describe(
    "Array of data points that are part of the dataset. Each data point can have per-data point configuration.",
  ).nullish(),
});

const EventInput = z.object({
  "name": z.string().describe("The name of the event."),
  "eventNotifier": z.string().describe(
    "The address of the notifier of the event in the asset (e.g. URL) so that a client can access the event on the asset.",
  ),
  "capabilityId": z.string().describe(
    "The path to the type definition of the capability (e.g. DTMI, OPC UA information model node id, etc.), for example dtmi:com:example:Robot:_contents:__prop1;1.",
  ).nullish(),
  "observabilityMode": z.string().describe(
    "An indication of how the event should be mapped to OpenTelemetry. Known values: None, Log.",
  ).nullish(),
  "eventConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific configuration for the event. For OPC UA, this could include configuration like, publishingInterval, samplingInterval, and queueSize.",
  ).nullish(),
  "topic": TopicInput.describe(
    "Object that describes the topic information for the specific event.",
  ).nullish(),
});

const AssetPropertiesInput = z.object({
  "assetType": z.string().describe(
    "Resource path to asset type (model) definition.",
  ).nullish(),
  "enabled": z.boolean().describe("Enabled/Disabled status of the asset.")
    .nullish(),
  "externalAssetId": z.string().describe(
    "Asset id provided by the customer. Set at create; cannot change.",
  ).nullish(),
  "displayName": z.string().describe("Human-readable display name.").nullish(),
  "description": z.string().describe("Human-readable description of the asset.")
    .nullish(),
  "assetEndpointProfileUri": z.string().describe(
    "A reference to the asset endpoint profile (connection information) used by brokers to connect to an endpoint that provides data points for this asset. Must have the format <ModuleCR.metadata.namespace>/<ModuleCR.metadata.name>. Set at create; cannot change.",
  ),
  "assetEndpointProfileRef": z.string().describe(
    "A reference to the asset endpoint profile (connection information) used by brokers to connect to an endpoint that provides data points for this asset. Must provide asset endpoint profile name. Set at create; cannot change.",
  ),
  "manufacturer": z.string().describe("Asset manufacturer name.").nullish(),
  "manufacturerUri": z.string().describe("Asset manufacturer URI.").nullish(),
  "model": z.string().describe("Asset model name.").nullish(),
  "productCode": z.string().describe("Asset product code.").nullish(),
  "hardwareRevision": z.string().describe("Revision number of the hardware.")
    .nullish(),
  "softwareRevision": z.string().describe("Revision number of the software.")
    .nullish(),
  "documentationUri": z.string().describe("Reference to the documentation.")
    .nullish(),
  "serialNumber": z.string().describe("Asset serial number.").nullish(),
  "attributes": z.record(z.string(), z.unknown().nullable()).describe(
    "A set of key-value pairs that contain custom attributes set by the customer.",
  ).nullish(),
  "discoveredAssetRefs": z.array(z.string()).describe(
    "Reference to a list of discovered assets. Populated only if the asset has been created from discovery flow. Discovered asset names must be provided. Set at create; cannot change.",
  ).nullish(),
  "defaultDataPointsConfiguration": z.string().describe(
    "Stringified JSON that contains protocol-specific default configuration for all data points. Each data point can have its own configuration that overrides the default settings here.",
  ).nullish(),
  "defaultDatasetsConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific default configuration for all datasets. Each dataset can have its own configuration that overrides the default settings here.",
  ).nullish(),
  "defaultEventsConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific default configuration for all events. Each event can have its own configuration that overrides the default settings here.",
  ).nullish(),
  "defaultTopic": TopicInput.describe(
    "Object that describes the default topic information for the asset.",
  ).nullish(),
  "dataPoints": z.array(DataPointInput).describe(
    "Array of data points that are part of the asset. Each data point can reference an asset type capability and have per-data point configuration.",
  ).nullish(),
  "datasets": z.array(DatasetInput).describe(
    "Array of datasets that are part of the asset. Each dataset describes the data points that make up the set.",
  ).nullish(),
  "events": z.array(EventInput).describe(
    "Array of events that are part of the asset. Each event can have per-event configuration.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "type": z.string().describe("The extended location type."),
  "name": z.string().describe("The extended location name."),
});

const TopicCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "retain": z.string().nullish(),
});

const DataPointCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "capabilityId": z.string().nullish(),
  "observabilityMode": z.string().nullish(),
  "dataPointConfiguration": z.string().nullish(),
});

const DatasetCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "datasetConfiguration": z.string().nullish(),
  "topic": TopicCreate.nullish(),
  "dataPoints": z.array(DataPointCreate).nullish(),
});

const EventCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "eventNotifier": z.string().nullish(),
  "capabilityId": z.string().nullish(),
  "observabilityMode": z.string().nullish(),
  "eventConfiguration": z.string().nullish(),
  "topic": TopicCreate.nullish(),
});

const AssetPropertiesCreate: z.ZodType = z.object({
  "assetType": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "externalAssetId": z.string().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "assetEndpointProfileUri": z.string().nullish(),
  "assetEndpointProfileRef": z.string().nullish(),
  "manufacturer": z.string().nullish(),
  "manufacturerUri": z.string().nullish(),
  "model": z.string().nullish(),
  "productCode": z.string().nullish(),
  "hardwareRevision": z.string().nullish(),
  "softwareRevision": z.string().nullish(),
  "documentationUri": z.string().nullish(),
  "serialNumber": z.string().nullish(),
  "attributes": z.record(z.string(), z.unknown().nullable()).nullish(),
  "discoveredAssetRefs": z.array(z.string()).nullish(),
  "defaultDataPointsConfiguration": z.string().nullish(),
  "defaultDatasetsConfiguration": z.string().nullish(),
  "defaultEventsConfiguration": z.string().nullish(),
  "defaultTopic": TopicCreate.nullish(),
  "dataPoints": z.array(DataPointCreate).nullish(),
  "datasets": z.array(DatasetCreate).nullish(),
  "events": z.array(EventCreate).nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
});

const TopicUpdate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "retain": z.string().nullish(),
});

const DataPointUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "capabilityId": z.string().nullish(),
  "observabilityMode": z.string().nullish(),
  "dataPointConfiguration": z.string().nullish(),
});

const DatasetUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "datasetConfiguration": z.string().nullish(),
  "topic": TopicUpdate.nullish(),
  "dataPoints": z.array(DataPointUpdate).nullish(),
});

const EventUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "eventNotifier": z.string().nullish(),
  "capabilityId": z.string().nullish(),
  "observabilityMode": z.string().nullish(),
  "eventConfiguration": z.string().nullish(),
  "topic": TopicUpdate.nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "assetType": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "manufacturer": z.string().nullish(),
  "manufacturerUri": z.string().nullish(),
  "model": z.string().nullish(),
  "productCode": z.string().nullish(),
  "hardwareRevision": z.string().nullish(),
  "softwareRevision": z.string().nullish(),
  "documentationUri": z.string().nullish(),
  "serialNumber": z.string().nullish(),
  "attributes": z.record(z.string(), z.unknown().nullable()).nullish(),
  "defaultDataPointsConfiguration": z.string().nullish(),
  "defaultDatasetsConfiguration": z.string().nullish(),
  "defaultEventsConfiguration": z.string().nullish(),
  "defaultTopic": TopicUpdate.nullish(),
  "dataPoints": z.array(DataPointUpdate).nullish(),
  "datasets": z.array(DatasetUpdate).nullish(),
  "events": z.array(EventUpdate).nullish(),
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

const Topic = z.looseObject({
  "path": z.string().describe(
    "The topic path for messages published to an MQTT broker.",
  ).nullish(),
  "retain": z.string().describe(
    "When set to 'Keep', messages published to an MQTT broker will have the retain flag set. Default: 'Never'.",
  ).nullish(),
});

const DataPoint = z.looseObject({
  "name": z.string().describe("The name of the data point.").nullish(),
  "dataSource": z.string().describe(
    "The address of the source of the data in the asset (e.g. URL) so that a client can access the data source on the asset.",
  ).nullish(),
  "capabilityId": z.string().describe(
    "The path to the type definition of the capability (e.g. DTMI, OPC UA information model node id, etc.), for example dtmi:com:example:Robot:_contents:__prop1;1.",
  ).nullish(),
  "observabilityMode": z.string().describe(
    "An indication of how the data point should be mapped to OpenTelemetry.",
  ).nullish(),
  "dataPointConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific configuration for the data point. For OPC UA, this could include configuration like, publishingInterval, samplingInterval, and queueSize.",
  ).nullish(),
});

const Dataset = z.looseObject({
  "name": z.string().describe("Name of the dataset.").nullish(),
  "datasetConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific JSON string that describes configuration for the specific dataset.",
  ).nullish(),
  "topic": Topic.describe(
    "Object that describes the topic information for the specific dataset.",
  ).nullish(),
  "dataPoints": z.array(DataPoint).describe(
    "Array of data points that are part of the dataset. Each data point can have per-data point configuration.",
  ).nullish(),
});

const Event = z.looseObject({
  "name": z.string().describe("The name of the event.").nullish(),
  "eventNotifier": z.string().describe(
    "The address of the notifier of the event in the asset (e.g. URL) so that a client can access the event on the asset.",
  ).nullish(),
  "capabilityId": z.string().describe(
    "The path to the type definition of the capability (e.g. DTMI, OPC UA information model node id, etc.), for example dtmi:com:example:Robot:_contents:__prop1;1.",
  ).nullish(),
  "observabilityMode": z.string().describe(
    "An indication of how the event should be mapped to OpenTelemetry.",
  ).nullish(),
  "eventConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific configuration for the event. For OPC UA, this could include configuration like, publishingInterval, samplingInterval, and queueSize.",
  ).nullish(),
  "topic": Topic.describe(
    "Object that describes the topic information for the specific event.",
  ).nullish(),
});

const AssetStatusError = z.looseObject({
  "code": z.number().int().describe(
    "Error code for classification of errors (ex: 400, 404, 500, etc.).",
  ).nullish(),
  "message": z.string().describe(
    "Human readable helpful error message to provide additional context for error (ex: “capability Id 'foo' does not exist”).",
  ).nullish(),
});

const MessageSchemaReference = z.looseObject({
  "schemaRegistryNamespace": z.string().describe(
    "The message schema registry namespace.",
  ).nullish(),
  "schemaName": z.string().describe("The message schema name.").nullish(),
  "schemaVersion": z.string().describe("The message schema version.").nullish(),
});

const AssetStatusDataset = z.looseObject({
  "name": z.string().describe(
    "The name of the dataset. Must be unique within the status.datasets array. This name is used to correlate between the spec and status dataset information.",
  ).nullish(),
  "messageSchemaReference": MessageSchemaReference.describe(
    "The message schema reference object.",
  ).nullish(),
});

const AssetStatusEvent = z.looseObject({
  "name": z.string().describe(
    "The name of the event. Must be unique within the status.events array. This name is used to correlate between the spec and status event information.",
  ).nullish(),
  "messageSchemaReference": MessageSchemaReference.describe(
    "The message schema reference object.",
  ).nullish(),
});

const AssetStatus = z.looseObject({
  "errors": z.array(AssetStatusError).describe(
    "Array object to transfer and persist errors that originate from the Edge.",
  ).nullish(),
  "version": z.number().int().describe(
    "A read only incremental counter indicating the number of times the configuration has been modified from the perspective of the current actual (Edge) state of the Asset. Edge would be the only writer of this value and would sync back up to the cloud. In steady state, this should equal version.",
  ).nullish(),
  "datasets": z.array(AssetStatusDataset).describe(
    "Array of dataset statuses that describe the status of each dataset.",
  ).nullish(),
  "events": z.array(AssetStatusEvent).describe(
    "Array of event statuses that describe the status of each event.",
  ).nullish(),
});

const AssetProperties = z.looseObject({
  "uuid": z.string().describe("Globally unique, immutable, non-reusable id.")
    .nullish(),
  "assetType": z.string().describe(
    "Resource path to asset type (model) definition.",
  ).nullish(),
  "enabled": z.boolean().describe("Enabled/Disabled status of the asset.")
    .nullish(),
  "externalAssetId": z.string().describe("Asset id provided by the customer.")
    .nullish(),
  "displayName": z.string().describe("Human-readable display name.").nullish(),
  "description": z.string().describe("Human-readable description of the asset.")
    .nullish(),
  "assetEndpointProfileUri": z.string().describe(
    "A reference to the asset endpoint profile (connection information) used by brokers to connect to an endpoint that provides data points for this asset. Must have the format <ModuleCR.metadata.namespace>/<ModuleCR.metadata.name>.",
  ).nullish(),
  "assetEndpointProfileRef": z.string().describe(
    "A reference to the asset endpoint profile (connection information) used by brokers to connect to an endpoint that provides data points for this asset. Must provide asset endpoint profile name.",
  ).nullish(),
  "version": z.number().int().describe(
    "An integer that is incremented each time the resource is modified.",
  ).nullish(),
  "manufacturer": z.string().describe("Asset manufacturer name.").nullish(),
  "manufacturerUri": z.string().describe("Asset manufacturer URI.").nullish(),
  "model": z.string().describe("Asset model name.").nullish(),
  "productCode": z.string().describe("Asset product code.").nullish(),
  "hardwareRevision": z.string().describe("Revision number of the hardware.")
    .nullish(),
  "softwareRevision": z.string().describe("Revision number of the software.")
    .nullish(),
  "documentationUri": z.string().describe("Reference to the documentation.")
    .nullish(),
  "serialNumber": z.string().describe("Asset serial number.").nullish(),
  "attributes": z.record(z.string(), z.unknown().nullable()).describe(
    "A set of key-value pairs that contain custom attributes set by the customer.",
  ).nullish(),
  "discoveredAssetRefs": z.array(z.string()).describe(
    "Reference to a list of discovered assets. Populated only if the asset has been created from discovery flow. Discovered asset names must be provided.",
  ).nullish(),
  "defaultDataPointsConfiguration": z.string().describe(
    "Stringified JSON that contains protocol-specific default configuration for all data points. Each data point can have its own configuration that overrides the default settings here.",
  ).nullish(),
  "defaultDatasetsConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific default configuration for all datasets. Each dataset can have its own configuration that overrides the default settings here.",
  ).nullish(),
  "defaultEventsConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific default configuration for all events. Each event can have its own configuration that overrides the default settings here.",
  ).nullish(),
  "defaultTopic": Topic.describe(
    "Object that describes the default topic information for the asset.",
  ).nullish(),
  "dataPoints": z.array(DataPoint).describe(
    "Array of data points that are part of the asset. Each data point can reference an asset type capability and have per-data point configuration.",
  ).nullish(),
  "datasets": z.array(Dataset).describe(
    "Array of datasets that are part of the asset. Each dataset describes the data points that make up the set.",
  ).nullish(),
  "events": z.array(Event).describe(
    "Array of events that are part of the asset. Each event can have per-event configuration.",
  ).nullish(),
  "status": AssetStatus.describe(
    "Read only object to reflect changes that have occurred on the Edge. Similar to Kubernetes status property for custom resources.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Deleting"),
    z.string(),
  ]).describe("Provisioning state of the resource.").nullish(),
});

const ExtendedLocation = z.looseObject({
  "type": z.string().describe("The extended location type.").nullish(),
  "name": z.string().describe("The extended location name.").nullish(),
});

const Asset = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Asset name parameter.").nullish(),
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
  "properties": AssetProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe("The extended location.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AssetPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "extendedLocation"];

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
  "name": z.string().describe("Name of the asset (path parameter assetName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "assetType": z.string().describe(
      "Resource path to asset type (model) definition.",
    ).nullish(),
    "enabled": z.boolean().describe("Enabled/Disabled status of the asset.")
      .nullish(),
    "externalAssetId": z.string().describe(
      "Asset id provided by the customer. Set at create; cannot change.",
    ).nullish(),
    "displayName": z.string().describe("Human-readable display name.")
      .nullish(),
    "description": z.string().describe(
      "Human-readable description of the asset.",
    ).nullish(),
    "assetEndpointProfileUri": z.string().describe(
      "A reference to the asset endpoint profile (connection information) used by brokers to connect to an endpoint that provides data points for this asset. Must have the format <ModuleCR.metadata.namespace>/<ModuleCR.metadata.name>. Set at create; cannot change.",
    ).nullish(),
    "assetEndpointProfileRef": z.string().describe(
      "A reference to the asset endpoint profile (connection information) used by brokers to connect to an endpoint that provides data points for this asset. Must provide asset endpoint profile name. Set at create; cannot change.",
    ).nullish(),
    "manufacturer": z.string().describe("Asset manufacturer name.").nullish(),
    "manufacturerUri": z.string().describe("Asset manufacturer URI.").nullish(),
    "model": z.string().describe("Asset model name.").nullish(),
    "productCode": z.string().describe("Asset product code.").nullish(),
    "hardwareRevision": z.string().describe("Revision number of the hardware.")
      .nullish(),
    "softwareRevision": z.string().describe("Revision number of the software.")
      .nullish(),
    "documentationUri": z.string().describe("Reference to the documentation.")
      .nullish(),
    "serialNumber": z.string().describe("Asset serial number.").nullish(),
    "attributes": z.record(z.string(), z.unknown().nullable()).describe(
      "A set of key-value pairs that contain custom attributes set by the customer.",
    ).nullish(),
    "discoveredAssetRefs": z.array(z.string()).describe(
      "Reference to a list of discovered assets. Populated only if the asset has been created from discovery flow. Discovered asset names must be provided. Set at create; cannot change.",
    ).nullish(),
    "defaultDataPointsConfiguration": z.string().describe(
      "Stringified JSON that contains protocol-specific default configuration for all data points. Each data point can have its own configuration that overrides the default settings here.",
    ).nullish(),
    "defaultDatasetsConfiguration": z.string().describe(
      "Stringified JSON that contains connector-specific default configuration for all datasets. Each dataset can have its own configuration that overrides the default settings here.",
    ).nullish(),
    "defaultEventsConfiguration": z.string().describe(
      "Stringified JSON that contains connector-specific default configuration for all events. Each event can have its own configuration that overrides the default settings here.",
    ).nullish(),
    "defaultTopic": TopicInput.describe(
      "Object that describes the default topic information for the asset.",
    ).nullish(),
    "dataPoints": z.array(DataPointInput).describe(
      "Array of data points that are part of the asset. Each data point can reference an asset type capability and have per-data point configuration.",
    ).nullish(),
    "datasets": z.array(DatasetInput).describe(
      "Array of datasets that are part of the asset. Each dataset describes the data points that make up the set.",
    ).nullish(),
    "events": z.array(EventInput).describe(
      "Array of events that are part of the asset. Each event can have per-event configuration.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DeviceRegistry/assets. Registered at `@swamp/azure/deviceregistry/asset`. */
export const model = {
  type: "@swamp/azure/deviceregistry/asset",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.DeviceRegistry/assets as last read from Azure",
      schema: Asset,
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
      description: "A asset found by list, named from its ARM ID",
      schema: Asset,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the asset, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Asset",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the asset is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Asset",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Asset",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List asset resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
