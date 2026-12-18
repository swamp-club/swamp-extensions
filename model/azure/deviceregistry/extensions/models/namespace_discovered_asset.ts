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

// Auto-generated extension model for @swamp/azure/deviceregistry/namespace-discovered-asset
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DeviceRegistry/namespaces/discoveredAssets.
 *
 * Discovered asset definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/discoveredAssets/{discoveredAssetName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/discoveredAssets/{discoveredAssetName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/discoveredAssets/{discoveredAssetName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/discoveredAssets/{discoveredAssetName}",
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
    ],
  },
  "list:listByNamespace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/discoveredAssets",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DeviceRegistry",
    "resourceType": "namespaces/discoveredAssets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/discoveredAssets/{discoveredAssetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "namespaceName",
      "discoveredAssetName": "name",
    },
    "knownApiVersions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DeviceRefInput = z.object({
  "deviceName": z.string().describe("Name of the device resource"),
  "endpointName": z.string().describe("The name of endpoint to use"),
});

const DatasetDestinationInput = z.looseObject({
  "target": z.string().describe(
    "Target destination. Known values: Mqtt, BrokerStateStore, Storage.",
  ).nullish(),
});

const EventDestinationInput = z.looseObject({
  "target": z.string().describe(
    "Target destination. Known values: Mqtt, Storage.",
  ).nullish(),
});

const StreamDestinationInput = z.looseObject({
  "target": z.string().describe(
    "Target destination. Known values: Mqtt, Storage.",
  ).nullish(),
});

const NamespaceDiscoveredDatasetDataPointInput = z.object({
  "name": z.string().describe("The name of the data point."),
  "dataSource": z.string().describe(
    "The address of the source of the data in the asset (e.g. URL) so that a client can access the data source on the asset.",
  ),
  "dataPointConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific configuration for the data point. For OPC UA, this could include configuration like, publishingInterval, samplingInterval, and queueSize.",
  ).nullish(),
  "lastUpdatedOn": z.string().describe(
    "UTC timestamp indicating when the data point was added or modified.",
  ).nullish(),
  "typeRef": z.string().describe("URI or type definition ID.").nullish(),
});

const NamespaceDiscoveredDatasetInput = z.object({
  "name": z.string().describe("Name of the dataset."),
  "dataSource": z.string().describe(
    "Reference to a data source for a given dataset.",
  ).nullish(),
  "typeRef": z.string().describe("URI or type definition ID.").nullish(),
  "datasetConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific properties that describes configuration for the specific dataset.",
  ).nullish(),
  "destinations": z.array(DatasetDestinationInput).describe(
    "Destinations for a dataset.",
  ).nullish(),
  "dataPoints": z.array(NamespaceDiscoveredDatasetDataPointInput).describe(
    "Array of data points that are part of the dataset. Each data point can have per-data point configuration.",
  ).nullish(),
  "lastUpdatedOn": z.string().describe(
    "Timestamp (in UTC) indicating when the dataset was added or modified.",
  ).nullish(),
});

const NamespaceDiscoveredEventInput = z.object({
  "name": z.string().describe("The name of the event."),
  "dataSource": z.string().describe(
    "Reference to a data source for a given event.",
  ).nullish(),
  "eventConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific configuration for the event. For OPC UA, this could include configuration like, publishingInterval, samplingInterval, and queueSize.",
  ).nullish(),
  "destinations": z.array(EventDestinationInput).describe(
    "Destinations for an event.",
  ).nullish(),
  "typeRef": z.string().describe("URI or type definition ID.").nullish(),
  "lastUpdatedOn": z.string().describe(
    "UTC timestamp indicating when the event was added or modified.",
  ).nullish(),
});

const NamespaceDiscoveredEventGroupInput = z.object({
  "name": z.string().describe("The name of the event group."),
  "dataSource": z.string().describe(
    "The address of the notifier of the event group in the asset (e.g. URL) so that a client can access the event group on the asset.",
  ).nullish(),
  "eventGroupConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific configuration for the event group. For OPC UA, this could include configuration like, publishingInterval, samplingInterval, and queueSize.",
  ).nullish(),
  "defaultDestinations": z.array(EventDestinationInput).describe(
    "Destinations for events. Default destinations when destinations is not defined at the event level.",
  ).nullish(),
  "typeRef": z.string().describe("URI or type definition ID.").nullish(),
  "events": z.array(NamespaceDiscoveredEventInput).describe(
    "Array of events that are part of the event group.",
  ).nullish(),
});

const NamespaceDiscoveredStreamInput = z.object({
  "name": z.string().describe("Name of the stream definition."),
  "streamConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific configuration for the specific stream.",
  ).nullish(),
  "typeRef": z.string().describe("URI or type definition ID.").nullish(),
  "destinations": z.array(StreamDestinationInput).describe(
    "Destinations for a stream.",
  ).nullish(),
  "lastUpdatedOn": z.string().describe(
    "Timestamp (in UTC) indicating when the stream was added or modified.",
  ).nullish(),
});

const NamespaceDiscoveredManagementActionInput = z.object({
  "name": z.string().describe("Name of the action."),
  "actionConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific configuration for the action.",
  ).nullish(),
  "targetUri": z.string().describe(
    "The target URI on which a client can invoke the specific action.",
  ),
  "typeRef": z.string().describe("URI or type definition ID.").nullish(),
  "topic": z.string().describe(
    "The MQTT topic path on which a client will receive the request for the action.",
  ).nullish(),
  "actionType": z.string().describe(
    "The type of the action. Known values: Call, Read, Write.",
  ).nullish(),
  "timeoutInSeconds": z.number().int().describe(
    "Response timeout for the action.",
  ).nullish(),
  "lastUpdatedOn": z.string().describe(
    "Timestamp (in UTC) indicating when the management action was added or modified.",
  ).nullish(),
});

const NamespaceDiscoveredManagementGroupInput = z.object({
  "name": z.string().describe("Name of the management group."),
  "managementGroupConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific configuration for the management group.",
  ).nullish(),
  "typeRef": z.string().describe("URI or type definition ID.").nullish(),
  "dataSource": z.string().describe(
    "Reference to a data source for a given management group.",
  ).nullish(),
  "defaultTopic": z.string().describe(
    "Default MQTT topic path on which a client will receive the request for all actions that are part of the management group.",
  ).nullish(),
  "defaultTimeoutInSeconds": z.number().int().describe(
    "Default response timeout for all actions that are part of the management group.",
  ).nullish(),
  "actions": z.array(NamespaceDiscoveredManagementActionInput).describe(
    "Array of actions that are part of the management group. Each action can have an individual configuration.",
  ).nullish(),
  "lastUpdatedOn": z.string().describe(
    "Timestamp (in UTC) indicating when the management group was added or modified.",
  ).nullish(),
});

const NamespaceDiscoveredAssetPropertiesInput = z.object({
  "deviceRef": DeviceRefInput.describe(
    "Reference to the device that provides data for this asset. Must provide device name & endpoint on the device to use.",
  ),
  "displayName": z.string().describe("Human-readable display name.").nullish(),
  "assetTypeRefs": z.array(z.string()).describe("URIs or type definition IDs.")
    .nullish(),
  "description": z.string().describe("Human-readable description of the asset.")
    .nullish(),
  "discoveryId": z.string().describe(
    "Identifier used to detect changes in the asset.",
  ),
  "externalAssetId": z.string().describe(
    "Asset ID provided by the customer. Set at create; cannot change.",
  ).nullish(),
  "version": z.number().int().describe(
    "An integer that is incremented each time the resource is modified.",
  ),
  "manufacturer": z.string().describe("Asset manufacturer.").nullish(),
  "manufacturerUri": z.string().describe("Asset manufacturer URI.").nullish(),
  "model": z.string().describe("Asset model.").nullish(),
  "productCode": z.string().describe("Asset product code.").nullish(),
  "hardwareRevision": z.string().describe("Asset hardware revision number.")
    .nullish(),
  "softwareRevision": z.string().describe("Asset software revision number.")
    .nullish(),
  "documentationUri": z.string().describe("Asset documentation reference.")
    .nullish(),
  "serialNumber": z.string().describe("Asset serial number.").nullish(),
  "attributes": z.record(z.string(), z.unknown().nullable()).describe(
    "A set of key-value pairs that contain custom attributes.",
  ).nullish(),
  "defaultDatasetsConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific default configuration for all datasets. Each dataset can have its own configuration that overrides the default settings here.",
  ).nullish(),
  "defaultEventsConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific default configuration for all events. Each event can have its own configuration that overrides the default settings here.",
  ).nullish(),
  "defaultStreamsConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific default configuration for all streams. Each stream can have its own configuration that overrides the default settings here.",
  ).nullish(),
  "defaultManagementGroupsConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific default configuration for all management groups. Each management group can have its own configuration that overrides the default settings here.",
  ).nullish(),
  "defaultDatasetsDestinations": z.array(DatasetDestinationInput).describe(
    "Default destinations for a dataset.",
  ).nullish(),
  "defaultEventsDestinations": z.array(EventDestinationInput).describe(
    "Default destinations for an event.",
  ).nullish(),
  "defaultStreamsDestinations": z.array(StreamDestinationInput).describe(
    "Default destinations for a stream.",
  ).nullish(),
  "datasets": z.array(NamespaceDiscoveredDatasetInput).describe(
    "Array of datasets that are part of the asset. Each dataset spec describes the data points that make up the set.",
  ).nullish(),
  "eventGroups": z.array(NamespaceDiscoveredEventGroupInput).describe(
    "Array of event groups that are part of the asset. Each event group can have per-event group configuration.",
  ).nullish(),
  "streams": z.array(NamespaceDiscoveredStreamInput).describe(
    "Array of streams that are part of the asset. Each stream can have a per-stream configuration.",
  ).nullish(),
  "managementGroups": z.array(NamespaceDiscoveredManagementGroupInput).describe(
    "Array of management groups that are part of the asset. Each management group can have a per-group configuration.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "type": z.string().describe("The extended location type."),
  "name": z.string().describe("The extended location name."),
});

const DeviceRefCreate: z.ZodType = z.object({
  "deviceName": z.string().nullish(),
  "endpointName": z.string().nullish(),
});

const MqttDestinationConfigurationCreate: z.ZodType = z.object({
  "topic": z.string().nullish(),
  "retain": z.string().nullish(),
  "qos": z.string().nullish(),
  "ttl": z.number().int().nullish(),
});

const DatasetMqttDestinationCreate: z.ZodType = z.object({
  "target": z.literal("Mqtt"),
  "configuration": MqttDestinationConfigurationCreate.nullish(),
});

const BrokerStateStoreDestinationConfigurationCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
});

const DatasetBrokerStateStoreDestinationCreate: z.ZodType = z.object({
  "target": z.literal("BrokerStateStore"),
  "configuration": BrokerStateStoreDestinationConfigurationCreate.nullish(),
});

const StorageDestinationConfigurationCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
});

const DatasetStorageDestinationCreate: z.ZodType = z.object({
  "target": z.literal("Storage"),
  "configuration": StorageDestinationConfigurationCreate.nullish(),
});

const DatasetDestinationCreate: z.ZodType = z.union([
  DatasetMqttDestinationCreate,
  DatasetBrokerStateStoreDestinationCreate,
  DatasetStorageDestinationCreate,
  z.object({
    "target": z.string().nullish(),
  }),
]);

const EventMqttDestinationCreate: z.ZodType = z.object({
  "target": z.literal("Mqtt"),
  "configuration": MqttDestinationConfigurationCreate.nullish(),
});

const EventStorageDestinationCreate: z.ZodType = z.object({
  "target": z.literal("Storage"),
  "configuration": StorageDestinationConfigurationCreate.nullish(),
});

const EventDestinationCreate: z.ZodType = z.union([
  EventMqttDestinationCreate,
  EventStorageDestinationCreate,
  z.object({
    "target": z.string().nullish(),
  }),
]);

const StreamMqttDestinationCreate: z.ZodType = z.object({
  "target": z.literal("Mqtt"),
  "configuration": MqttDestinationConfigurationCreate.nullish(),
});

const StreamStorageDestinationCreate: z.ZodType = z.object({
  "target": z.literal("Storage"),
  "configuration": StorageDestinationConfigurationCreate.nullish(),
});

const StreamDestinationCreate: z.ZodType = z.union([
  StreamMqttDestinationCreate,
  StreamStorageDestinationCreate,
  z.object({
    "target": z.string().nullish(),
  }),
]);

const NamespaceDiscoveredDatasetDataPointCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "dataPointConfiguration": z.string().nullish(),
  "lastUpdatedOn": z.string().nullish(),
  "typeRef": z.string().nullish(),
});

const NamespaceDiscoveredDatasetCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "typeRef": z.string().nullish(),
  "datasetConfiguration": z.string().nullish(),
  "destinations": z.array(DatasetDestinationCreate).nullish(),
  "dataPoints": z.array(NamespaceDiscoveredDatasetDataPointCreate).nullish(),
  "lastUpdatedOn": z.string().nullish(),
});

const NamespaceDiscoveredEventCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "eventConfiguration": z.string().nullish(),
  "destinations": z.array(EventDestinationCreate).nullish(),
  "typeRef": z.string().nullish(),
  "lastUpdatedOn": z.string().nullish(),
});

const NamespaceDiscoveredEventGroupCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "eventGroupConfiguration": z.string().nullish(),
  "defaultDestinations": z.array(EventDestinationCreate).nullish(),
  "typeRef": z.string().nullish(),
  "events": z.array(NamespaceDiscoveredEventCreate).nullish(),
});

const NamespaceDiscoveredStreamCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "streamConfiguration": z.string().nullish(),
  "typeRef": z.string().nullish(),
  "destinations": z.array(StreamDestinationCreate).nullish(),
  "lastUpdatedOn": z.string().nullish(),
});

const NamespaceDiscoveredManagementActionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "actionConfiguration": z.string().nullish(),
  "targetUri": z.string().nullish(),
  "typeRef": z.string().nullish(),
  "topic": z.string().nullish(),
  "actionType": z.string().nullish(),
  "timeoutInSeconds": z.number().int().nullish(),
  "lastUpdatedOn": z.string().nullish(),
});

const NamespaceDiscoveredManagementGroupCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "managementGroupConfiguration": z.string().nullish(),
  "typeRef": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "defaultTopic": z.string().nullish(),
  "defaultTimeoutInSeconds": z.number().int().nullish(),
  "actions": z.array(NamespaceDiscoveredManagementActionCreate).nullish(),
  "lastUpdatedOn": z.string().nullish(),
});

const NamespaceDiscoveredAssetPropertiesCreate: z.ZodType = z.object({
  "deviceRef": DeviceRefCreate.nullish(),
  "displayName": z.string().nullish(),
  "assetTypeRefs": z.array(z.string()).nullish(),
  "description": z.string().nullish(),
  "discoveryId": z.string().nullish(),
  "externalAssetId": z.string().nullish(),
  "version": z.number().int().nullish(),
  "manufacturer": z.string().nullish(),
  "manufacturerUri": z.string().nullish(),
  "model": z.string().nullish(),
  "productCode": z.string().nullish(),
  "hardwareRevision": z.string().nullish(),
  "softwareRevision": z.string().nullish(),
  "documentationUri": z.string().nullish(),
  "serialNumber": z.string().nullish(),
  "attributes": z.record(z.string(), z.unknown().nullable()).nullish(),
  "defaultDatasetsConfiguration": z.string().nullish(),
  "defaultEventsConfiguration": z.string().nullish(),
  "defaultStreamsConfiguration": z.string().nullish(),
  "defaultManagementGroupsConfiguration": z.string().nullish(),
  "defaultDatasetsDestinations": z.array(DatasetDestinationCreate).nullish(),
  "defaultEventsDestinations": z.array(EventDestinationCreate).nullish(),
  "defaultStreamsDestinations": z.array(StreamDestinationCreate).nullish(),
  "datasets": z.array(NamespaceDiscoveredDatasetCreate).nullish(),
  "eventGroups": z.array(NamespaceDiscoveredEventGroupCreate).nullish(),
  "streams": z.array(NamespaceDiscoveredStreamCreate).nullish(),
  "managementGroups": z.array(NamespaceDiscoveredManagementGroupCreate)
    .nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
});

const DeviceRefUpdate: z.ZodType = z.object({
  "deviceName": z.string().nullish(),
  "endpointName": z.string().nullish(),
});

const MqttDestinationConfigurationUpdate: z.ZodType = z.object({
  "topic": z.string().nullish(),
  "retain": z.string().nullish(),
  "qos": z.string().nullish(),
  "ttl": z.number().int().nullish(),
});

const DatasetMqttDestinationUpdate: z.ZodType = z.object({
  "target": z.literal("Mqtt"),
  "configuration": MqttDestinationConfigurationUpdate.nullish(),
});

const BrokerStateStoreDestinationConfigurationUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
});

const DatasetBrokerStateStoreDestinationUpdate: z.ZodType = z.object({
  "target": z.literal("BrokerStateStore"),
  "configuration": BrokerStateStoreDestinationConfigurationUpdate.nullish(),
});

const StorageDestinationConfigurationUpdate: z.ZodType = z.object({
  "path": z.string().nullish(),
});

const DatasetStorageDestinationUpdate: z.ZodType = z.object({
  "target": z.literal("Storage"),
  "configuration": StorageDestinationConfigurationUpdate.nullish(),
});

const DatasetDestinationUpdate: z.ZodType = z.union([
  DatasetMqttDestinationUpdate,
  DatasetBrokerStateStoreDestinationUpdate,
  DatasetStorageDestinationUpdate,
  z.object({
    "target": z.string().nullish(),
  }),
]);

const EventMqttDestinationUpdate: z.ZodType = z.object({
  "target": z.literal("Mqtt"),
  "configuration": MqttDestinationConfigurationUpdate.nullish(),
});

const EventStorageDestinationUpdate: z.ZodType = z.object({
  "target": z.literal("Storage"),
  "configuration": StorageDestinationConfigurationUpdate.nullish(),
});

const EventDestinationUpdate: z.ZodType = z.union([
  EventMqttDestinationUpdate,
  EventStorageDestinationUpdate,
  z.object({
    "target": z.string().nullish(),
  }),
]);

const StreamMqttDestinationUpdate: z.ZodType = z.object({
  "target": z.literal("Mqtt"),
  "configuration": MqttDestinationConfigurationUpdate.nullish(),
});

const StreamStorageDestinationUpdate: z.ZodType = z.object({
  "target": z.literal("Storage"),
  "configuration": StorageDestinationConfigurationUpdate.nullish(),
});

const StreamDestinationUpdate: z.ZodType = z.union([
  StreamMqttDestinationUpdate,
  StreamStorageDestinationUpdate,
  z.object({
    "target": z.string().nullish(),
  }),
]);

const NamespaceDiscoveredDatasetDataPointUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "dataPointConfiguration": z.string().nullish(),
  "lastUpdatedOn": z.string().nullish(),
  "typeRef": z.string().nullish(),
});

const NamespaceDiscoveredDatasetUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "typeRef": z.string().nullish(),
  "datasetConfiguration": z.string().nullish(),
  "destinations": z.array(DatasetDestinationUpdate).nullish(),
  "dataPoints": z.array(NamespaceDiscoveredDatasetDataPointUpdate).nullish(),
  "lastUpdatedOn": z.string().nullish(),
});

const NamespaceDiscoveredEventUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "eventConfiguration": z.string().nullish(),
  "destinations": z.array(EventDestinationUpdate).nullish(),
  "typeRef": z.string().nullish(),
  "lastUpdatedOn": z.string().nullish(),
});

const NamespaceDiscoveredEventGroupUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "eventGroupConfiguration": z.string().nullish(),
  "defaultDestinations": z.array(EventDestinationUpdate).nullish(),
  "typeRef": z.string().nullish(),
  "events": z.array(NamespaceDiscoveredEventUpdate).nullish(),
});

const NamespaceDiscoveredStreamUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "streamConfiguration": z.string().nullish(),
  "typeRef": z.string().nullish(),
  "destinations": z.array(StreamDestinationUpdate).nullish(),
  "lastUpdatedOn": z.string().nullish(),
});

const NamespaceDiscoveredManagementActionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "actionConfiguration": z.string().nullish(),
  "targetUri": z.string().nullish(),
  "typeRef": z.string().nullish(),
  "topic": z.string().nullish(),
  "actionType": z.string().nullish(),
  "timeoutInSeconds": z.number().int().nullish(),
  "lastUpdatedOn": z.string().nullish(),
});

const NamespaceDiscoveredManagementGroupUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "managementGroupConfiguration": z.string().nullish(),
  "typeRef": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "defaultTopic": z.string().nullish(),
  "defaultTimeoutInSeconds": z.number().int().nullish(),
  "actions": z.array(NamespaceDiscoveredManagementActionUpdate).nullish(),
  "lastUpdatedOn": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "deviceRef": DeviceRefUpdate.nullish(),
  "displayName": z.string().nullish(),
  "assetTypeRefs": z.array(z.string()).nullish(),
  "description": z.string().nullish(),
  "discoveryId": z.string().nullish(),
  "version": z.number().int().nullish(),
  "manufacturer": z.string().nullish(),
  "manufacturerUri": z.string().nullish(),
  "model": z.string().nullish(),
  "productCode": z.string().nullish(),
  "hardwareRevision": z.string().nullish(),
  "softwareRevision": z.string().nullish(),
  "documentationUri": z.string().nullish(),
  "serialNumber": z.string().nullish(),
  "attributes": z.record(z.string(), z.unknown().nullable()).nullish(),
  "defaultDatasetsConfiguration": z.string().nullish(),
  "defaultEventsConfiguration": z.string().nullish(),
  "defaultStreamsConfiguration": z.string().nullish(),
  "defaultManagementGroupsConfiguration": z.string().nullish(),
  "defaultDatasetsDestinations": z.array(DatasetDestinationUpdate).nullish(),
  "defaultEventsDestinations": z.array(EventDestinationUpdate).nullish(),
  "defaultStreamsDestinations": z.array(StreamDestinationUpdate).nullish(),
  "datasets": z.array(NamespaceDiscoveredDatasetUpdate).nullish(),
  "eventGroups": z.array(NamespaceDiscoveredEventGroupUpdate).nullish(),
  "streams": z.array(NamespaceDiscoveredStreamUpdate).nullish(),
  "managementGroups": z.array(NamespaceDiscoveredManagementGroupUpdate)
    .nullish(),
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

const DeviceRef = z.looseObject({
  "deviceName": z.string().describe("Name of the device resource").nullish(),
  "endpointName": z.string().describe("The name of endpoint to use").nullish(),
});

const DatasetDestination = z.looseObject({
  "target": z.string().describe("Target destination.").nullish(),
});

const EventDestination = z.looseObject({
  "target": z.string().describe("Target destination.").nullish(),
});

const StreamDestination = z.looseObject({
  "target": z.string().describe("Target destination.").nullish(),
});

const NamespaceDiscoveredDatasetDataPoint = z.looseObject({
  "name": z.string().describe("The name of the data point.").nullish(),
  "dataSource": z.string().describe(
    "The address of the source of the data in the asset (e.g. URL) so that a client can access the data source on the asset.",
  ).nullish(),
  "dataPointConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific configuration for the data point. For OPC UA, this could include configuration like, publishingInterval, samplingInterval, and queueSize.",
  ).nullish(),
  "lastUpdatedOn": z.string().describe(
    "UTC timestamp indicating when the data point was added or modified.",
  ).nullish(),
  "typeRef": z.string().describe("URI or type definition ID.").nullish(),
});

const NamespaceDiscoveredDataset = z.looseObject({
  "name": z.string().describe("Name of the dataset.").nullish(),
  "dataSource": z.string().describe(
    "Reference to a data source for a given dataset.",
  ).nullish(),
  "typeRef": z.string().describe("URI or type definition ID.").nullish(),
  "datasetConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific properties that describes configuration for the specific dataset.",
  ).nullish(),
  "destinations": z.array(DatasetDestination).describe(
    "Destinations for a dataset.",
  ).nullish(),
  "dataPoints": z.array(NamespaceDiscoveredDatasetDataPoint).describe(
    "Array of data points that are part of the dataset. Each data point can have per-data point configuration.",
  ).nullish(),
  "lastUpdatedOn": z.string().describe(
    "Timestamp (in UTC) indicating when the dataset was added or modified.",
  ).nullish(),
});

const NamespaceDiscoveredEvent = z.looseObject({
  "name": z.string().describe("The name of the event.").nullish(),
  "dataSource": z.string().describe(
    "Reference to a data source for a given event.",
  ).nullish(),
  "eventConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific configuration for the event. For OPC UA, this could include configuration like, publishingInterval, samplingInterval, and queueSize.",
  ).nullish(),
  "destinations": z.array(EventDestination).describe(
    "Destinations for an event.",
  ).nullish(),
  "typeRef": z.string().describe("URI or type definition ID.").nullish(),
  "lastUpdatedOn": z.string().describe(
    "UTC timestamp indicating when the event was added or modified.",
  ).nullish(),
});

const NamespaceDiscoveredEventGroup = z.looseObject({
  "name": z.string().describe("The name of the event group.").nullish(),
  "dataSource": z.string().describe(
    "The address of the notifier of the event group in the asset (e.g. URL) so that a client can access the event group on the asset.",
  ).nullish(),
  "eventGroupConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific configuration for the event group. For OPC UA, this could include configuration like, publishingInterval, samplingInterval, and queueSize.",
  ).nullish(),
  "defaultDestinations": z.array(EventDestination).describe(
    "Destinations for events. Default destinations when destinations is not defined at the event level.",
  ).nullish(),
  "typeRef": z.string().describe("URI or type definition ID.").nullish(),
  "events": z.array(NamespaceDiscoveredEvent).describe(
    "Array of events that are part of the event group.",
  ).nullish(),
});

const NamespaceDiscoveredStream = z.looseObject({
  "name": z.string().describe("Name of the stream definition.").nullish(),
  "streamConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific configuration for the specific stream.",
  ).nullish(),
  "typeRef": z.string().describe("URI or type definition ID.").nullish(),
  "destinations": z.array(StreamDestination).describe(
    "Destinations for a stream.",
  ).nullish(),
  "lastUpdatedOn": z.string().describe(
    "Timestamp (in UTC) indicating when the stream was added or modified.",
  ).nullish(),
});

const NamespaceDiscoveredManagementAction = z.looseObject({
  "name": z.string().describe("Name of the action.").nullish(),
  "actionConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific configuration for the action.",
  ).nullish(),
  "targetUri": z.string().describe(
    "The target URI on which a client can invoke the specific action.",
  ).nullish(),
  "typeRef": z.string().describe("URI or type definition ID.").nullish(),
  "topic": z.string().describe(
    "The MQTT topic path on which a client will receive the request for the action.",
  ).nullish(),
  "actionType": z.string().describe("The type of the action.").nullish(),
  "timeoutInSeconds": z.number().int().describe(
    "Response timeout for the action.",
  ).nullish(),
  "lastUpdatedOn": z.string().describe(
    "Timestamp (in UTC) indicating when the management action was added or modified.",
  ).nullish(),
});

const NamespaceDiscoveredManagementGroup = z.looseObject({
  "name": z.string().describe("Name of the management group.").nullish(),
  "managementGroupConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific configuration for the management group.",
  ).nullish(),
  "typeRef": z.string().describe("URI or type definition ID.").nullish(),
  "dataSource": z.string().describe(
    "Reference to a data source for a given management group.",
  ).nullish(),
  "defaultTopic": z.string().describe(
    "Default MQTT topic path on which a client will receive the request for all actions that are part of the management group.",
  ).nullish(),
  "defaultTimeoutInSeconds": z.number().int().describe(
    "Default response timeout for all actions that are part of the management group.",
  ).nullish(),
  "actions": z.array(NamespaceDiscoveredManagementAction).describe(
    "Array of actions that are part of the management group. Each action can have an individual configuration.",
  ).nullish(),
  "lastUpdatedOn": z.string().describe(
    "Timestamp (in UTC) indicating when the management group was added or modified.",
  ).nullish(),
});

const NamespaceDiscoveredAssetProperties = z.looseObject({
  "deviceRef": DeviceRef.describe(
    "Reference to the device that provides data for this asset. Must provide device name & endpoint on the device to use.",
  ).nullish(),
  "displayName": z.string().describe("Human-readable display name.").nullish(),
  "assetTypeRefs": z.array(z.string()).describe("URIs or type definition IDs.")
    .nullish(),
  "description": z.string().describe("Human-readable description of the asset.")
    .nullish(),
  "discoveryId": z.string().describe(
    "Identifier used to detect changes in the asset.",
  ).nullish(),
  "externalAssetId": z.string().describe("Asset ID provided by the customer.")
    .nullish(),
  "version": z.number().int().describe(
    "An integer that is incremented each time the resource is modified.",
  ).nullish(),
  "manufacturer": z.string().describe("Asset manufacturer.").nullish(),
  "manufacturerUri": z.string().describe("Asset manufacturer URI.").nullish(),
  "model": z.string().describe("Asset model.").nullish(),
  "productCode": z.string().describe("Asset product code.").nullish(),
  "hardwareRevision": z.string().describe("Asset hardware revision number.")
    .nullish(),
  "softwareRevision": z.string().describe("Asset software revision number.")
    .nullish(),
  "documentationUri": z.string().describe("Asset documentation reference.")
    .nullish(),
  "serialNumber": z.string().describe("Asset serial number.").nullish(),
  "attributes": z.record(z.string(), z.unknown().nullable()).describe(
    "A set of key-value pairs that contain custom attributes.",
  ).nullish(),
  "defaultDatasetsConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific default configuration for all datasets. Each dataset can have its own configuration that overrides the default settings here.",
  ).nullish(),
  "defaultEventsConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific default configuration for all events. Each event can have its own configuration that overrides the default settings here.",
  ).nullish(),
  "defaultStreamsConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific default configuration for all streams. Each stream can have its own configuration that overrides the default settings here.",
  ).nullish(),
  "defaultManagementGroupsConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific default configuration for all management groups. Each management group can have its own configuration that overrides the default settings here.",
  ).nullish(),
  "defaultDatasetsDestinations": z.array(DatasetDestination).describe(
    "Default destinations for a dataset.",
  ).nullish(),
  "defaultEventsDestinations": z.array(EventDestination).describe(
    "Default destinations for an event.",
  ).nullish(),
  "defaultStreamsDestinations": z.array(StreamDestination).describe(
    "Default destinations for a stream.",
  ).nullish(),
  "datasets": z.array(NamespaceDiscoveredDataset).describe(
    "Array of datasets that are part of the asset. Each dataset spec describes the data points that make up the set.",
  ).nullish(),
  "eventGroups": z.array(NamespaceDiscoveredEventGroup).describe(
    "Array of event groups that are part of the asset. Each event group can have per-event group configuration.",
  ).nullish(),
  "streams": z.array(NamespaceDiscoveredStream).describe(
    "Array of streams that are part of the asset. Each stream can have a per-stream configuration.",
  ).nullish(),
  "managementGroups": z.array(NamespaceDiscoveredManagementGroup).describe(
    "Array of management groups that are part of the asset. Each management group can have a per-group configuration.",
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

const NamespaceDiscoveredAsset = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the discovered asset.").nullish(),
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
  "properties": NamespaceDiscoveredAssetProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe("The extended location.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NamespaceDiscoveredAssetPropertiesCreate.nullish(),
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
  "namespaceName": z.string().describe("Path parameter namespaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the namespace-discovered-asset (path parameter discoveredAssetName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "deviceRef": DeviceRefInput.describe(
      "Reference to the device that provides data for this asset. Must provide device name & endpoint on the device to use.",
    ).nullish(),
    "displayName": z.string().describe("Human-readable display name.")
      .nullish(),
    "assetTypeRefs": z.array(z.string()).describe(
      "URIs or type definition IDs.",
    ).nullish(),
    "description": z.string().describe(
      "Human-readable description of the asset.",
    ).nullish(),
    "discoveryId": z.string().describe(
      "Identifier used to detect changes in the asset.",
    ).nullish(),
    "externalAssetId": z.string().describe(
      "Asset ID provided by the customer. Set at create; cannot change.",
    ).nullish(),
    "version": z.number().int().describe(
      "An integer that is incremented each time the resource is modified.",
    ).nullish(),
    "manufacturer": z.string().describe("Asset manufacturer.").nullish(),
    "manufacturerUri": z.string().describe("Asset manufacturer URI.").nullish(),
    "model": z.string().describe("Asset model.").nullish(),
    "productCode": z.string().describe("Asset product code.").nullish(),
    "hardwareRevision": z.string().describe("Asset hardware revision number.")
      .nullish(),
    "softwareRevision": z.string().describe("Asset software revision number.")
      .nullish(),
    "documentationUri": z.string().describe("Asset documentation reference.")
      .nullish(),
    "serialNumber": z.string().describe("Asset serial number.").nullish(),
    "attributes": z.record(z.string(), z.unknown().nullable()).describe(
      "A set of key-value pairs that contain custom attributes.",
    ).nullish(),
    "defaultDatasetsConfiguration": z.string().describe(
      "Stringified JSON that contains connector-specific default configuration for all datasets. Each dataset can have its own configuration that overrides the default settings here.",
    ).nullish(),
    "defaultEventsConfiguration": z.string().describe(
      "Stringified JSON that contains connector-specific default configuration for all events. Each event can have its own configuration that overrides the default settings here.",
    ).nullish(),
    "defaultStreamsConfiguration": z.string().describe(
      "Stringified JSON that contains connector-specific default configuration for all streams. Each stream can have its own configuration that overrides the default settings here.",
    ).nullish(),
    "defaultManagementGroupsConfiguration": z.string().describe(
      "Stringified JSON that contains connector-specific default configuration for all management groups. Each management group can have its own configuration that overrides the default settings here.",
    ).nullish(),
    "defaultDatasetsDestinations": z.array(DatasetDestinationInput).describe(
      "Default destinations for a dataset.",
    ).nullish(),
    "defaultEventsDestinations": z.array(EventDestinationInput).describe(
      "Default destinations for an event.",
    ).nullish(),
    "defaultStreamsDestinations": z.array(StreamDestinationInput).describe(
      "Default destinations for a stream.",
    ).nullish(),
    "datasets": z.array(NamespaceDiscoveredDatasetInput).describe(
      "Array of datasets that are part of the asset. Each dataset spec describes the data points that make up the set.",
    ).nullish(),
    "eventGroups": z.array(NamespaceDiscoveredEventGroupInput).describe(
      "Array of event groups that are part of the asset. Each event group can have per-event group configuration.",
    ).nullish(),
    "streams": z.array(NamespaceDiscoveredStreamInput).describe(
      "Array of streams that are part of the asset. Each stream can have a per-stream configuration.",
    ).nullish(),
    "managementGroups": z.array(NamespaceDiscoveredManagementGroupInput)
      .describe(
        "Array of management groups that are part of the asset. Each management group can have a per-group configuration.",
      ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DeviceRegistry/namespaces/discoveredAssets. Registered at `@swamp/azure/deviceregistry/namespace-discovered-asset`. */
export const model = {
  type: "@swamp/azure/deviceregistry/namespace-discovered-asset",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DeviceRegistry/namespaces/discoveredAssets as last read from Azure",
      schema: NamespaceDiscoveredAsset,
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
        "A namespace-discovered-asset found by list, named from its ARM ID",
      schema: NamespaceDiscoveredAsset,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the namespace-discovered-asset, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a NamespaceDiscoveredAsset",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the namespace-discovered-asset is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a NamespaceDiscoveredAsset",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a NamespaceDiscoveredAsset",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List namespace-discovered-asset resources; each is stored as an item named from its ARM ID. Operations: listByNamespace.",
      arguments: z.object({
        listOperation: z.enum(["listByNamespace"]).default("listByNamespace")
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
