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

// Auto-generated extension model for @swamp/azure/deviceregistry/discovered-asset
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DeviceRegistry/discoveredAssets.
 *
 * Discovered Asset definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/discoveredAssets/{discoveredAssetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/discoveredAssets/{discoveredAssetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/discoveredAssets/{discoveredAssetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/discoveredAssets/{discoveredAssetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-09-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/discoveredAssets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DeviceRegistry/discoveredAssets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DeviceRegistry",
    "resourceType": "discoveredAssets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/discoveredAssets/{discoveredAssetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "discoveredAssetName": "name",
    },
    "knownApiVersions": [
      "2024-09-01-preview",
    ],
    "fieldVersions": [],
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

const DiscoveredDataPointInput = z.object({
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
});

const DiscoveredDatasetInput = z.object({
  "name": z.string().describe("Name of the dataset."),
  "datasetConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific properties that describes configuration for the specific dataset.",
  ).nullish(),
  "topic": TopicInput.describe(
    "Object that describes the topic information for the specific dataset.",
  ).nullish(),
  "dataPoints": z.array(DiscoveredDataPointInput).describe(
    "Array of data points that are part of the dataset. Each data point can have per-data point configuration.",
  ).nullish(),
});

const DiscoveredEventInput = z.object({
  "name": z.string().describe("The name of the event."),
  "eventNotifier": z.string().describe(
    "The address of the notifier of the event in the asset (e.g. URL) so that a client can access the event on the asset.",
  ),
  "eventConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific configuration for the event. For OPC UA, this could include configuration like, publishingInterval, samplingInterval, and queueSize.",
  ).nullish(),
  "topic": TopicInput.describe(
    "Object that describes the topic information for the specific event.",
  ).nullish(),
  "lastUpdatedOn": z.string().describe(
    "UTC timestamp indicating when the event was added or modified.",
  ).nullish(),
});

const DiscoveredAssetPropertiesInput = z.object({
  "assetEndpointProfileRef": z.string().describe(
    "A reference to the asset endpoint profile (connection information) used by brokers to connect to an endpoint that provides data points for this asset. Must provide asset endpoint profile name. Set at create; cannot change.",
  ),
  "discoveryId": z.string().describe(
    "Identifier used to detect changes in the asset.",
  ),
  "version": z.number().int().describe(
    "An integer that is incremented each time the resource is modified.",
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
  "defaultDatasetsConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific default configuration for all datasets. Each dataset can have its own configuration that overrides the default settings here.",
  ).nullish(),
  "defaultEventsConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific default configuration for all events. Each event can have its own configuration that overrides the default settings here.",
  ).nullish(),
  "defaultTopic": TopicInput.describe(
    "Object that describes the default topic information for the asset.",
  ).nullish(),
  "datasets": z.array(DiscoveredDatasetInput).describe(
    "Array of datasets that are part of the asset. Each dataset spec describes the data points that make up the set.",
  ).nullish(),
  "events": z.array(DiscoveredEventInput).describe(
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

const DiscoveredDataPointCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "dataPointConfiguration": z.string().nullish(),
  "lastUpdatedOn": z.string().nullish(),
});

const DiscoveredDatasetCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "datasetConfiguration": z.string().nullish(),
  "topic": TopicCreate.nullish(),
  "dataPoints": z.array(DiscoveredDataPointCreate).nullish(),
});

const DiscoveredEventCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "eventNotifier": z.string().nullish(),
  "eventConfiguration": z.string().nullish(),
  "topic": TopicCreate.nullish(),
  "lastUpdatedOn": z.string().nullish(),
});

const DiscoveredAssetPropertiesCreate: z.ZodType = z.object({
  "assetEndpointProfileRef": z.string().nullish(),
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
  "defaultDatasetsConfiguration": z.string().nullish(),
  "defaultEventsConfiguration": z.string().nullish(),
  "defaultTopic": TopicCreate.nullish(),
  "datasets": z.array(DiscoveredDatasetCreate).nullish(),
  "events": z.array(DiscoveredEventCreate).nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
});

const TopicUpdate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "retain": z.string().nullish(),
});

const DiscoveredDataPointUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataSource": z.string().nullish(),
  "dataPointConfiguration": z.string().nullish(),
  "lastUpdatedOn": z.string().nullish(),
});

const DiscoveredDatasetUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "datasetConfiguration": z.string().nullish(),
  "topic": TopicUpdate.nullish(),
  "dataPoints": z.array(DiscoveredDataPointUpdate).nullish(),
});

const DiscoveredEventUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "eventNotifier": z.string().nullish(),
  "eventConfiguration": z.string().nullish(),
  "topic": TopicUpdate.nullish(),
  "lastUpdatedOn": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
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
  "defaultDatasetsConfiguration": z.string().nullish(),
  "defaultEventsConfiguration": z.string().nullish(),
  "defaultTopic": TopicUpdate.nullish(),
  "datasets": z.array(DiscoveredDatasetUpdate).nullish(),
  "events": z.array(DiscoveredEventUpdate).nullish(),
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

const DiscoveredDataPoint = z.looseObject({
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
});

const DiscoveredDataset = z.looseObject({
  "name": z.string().describe("Name of the dataset.").nullish(),
  "datasetConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific properties that describes configuration for the specific dataset.",
  ).nullish(),
  "topic": Topic.describe(
    "Object that describes the topic information for the specific dataset.",
  ).nullish(),
  "dataPoints": z.array(DiscoveredDataPoint).describe(
    "Array of data points that are part of the dataset. Each data point can have per-data point configuration.",
  ).nullish(),
});

const DiscoveredEvent = z.looseObject({
  "name": z.string().describe("The name of the event.").nullish(),
  "eventNotifier": z.string().describe(
    "The address of the notifier of the event in the asset (e.g. URL) so that a client can access the event on the asset.",
  ).nullish(),
  "eventConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific configuration for the event. For OPC UA, this could include configuration like, publishingInterval, samplingInterval, and queueSize.",
  ).nullish(),
  "topic": Topic.describe(
    "Object that describes the topic information for the specific event.",
  ).nullish(),
  "lastUpdatedOn": z.string().describe(
    "UTC timestamp indicating when the event was added or modified.",
  ).nullish(),
});

const DiscoveredAssetProperties = z.looseObject({
  "assetEndpointProfileRef": z.string().describe(
    "A reference to the asset endpoint profile (connection information) used by brokers to connect to an endpoint that provides data points for this asset. Must provide asset endpoint profile name.",
  ).nullish(),
  "discoveryId": z.string().describe(
    "Identifier used to detect changes in the asset.",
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
  "defaultDatasetsConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific default configuration for all datasets. Each dataset can have its own configuration that overrides the default settings here.",
  ).nullish(),
  "defaultEventsConfiguration": z.string().describe(
    "Stringified JSON that contains connector-specific default configuration for all events. Each event can have its own configuration that overrides the default settings here.",
  ).nullish(),
  "defaultTopic": Topic.describe(
    "Object that describes the default topic information for the asset.",
  ).nullish(),
  "datasets": z.array(DiscoveredDataset).describe(
    "Array of datasets that are part of the asset. Each dataset spec describes the data points that make up the set.",
  ).nullish(),
  "events": z.array(DiscoveredEvent).describe(
    "Array of events that are part of the asset. Each event can have per-event configuration.",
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

const DiscoveredAsset = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Discovered Asset name parameter.").nullish(),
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
  "properties": DiscoveredAssetProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe("The extended location.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DiscoveredAssetPropertiesCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the discovered-asset (path parameter discoveredAssetName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "assetEndpointProfileRef": z.string().describe(
      "A reference to the asset endpoint profile (connection information) used by brokers to connect to an endpoint that provides data points for this asset. Must provide asset endpoint profile name. Set at create; cannot change.",
    ).nullish(),
    "discoveryId": z.string().describe(
      "Identifier used to detect changes in the asset.",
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
    "defaultDatasetsConfiguration": z.string().describe(
      "Stringified JSON that contains connector-specific default configuration for all datasets. Each dataset can have its own configuration that overrides the default settings here.",
    ).nullish(),
    "defaultEventsConfiguration": z.string().describe(
      "Stringified JSON that contains connector-specific default configuration for all events. Each event can have its own configuration that overrides the default settings here.",
    ).nullish(),
    "defaultTopic": TopicInput.describe(
      "Object that describes the default topic information for the asset.",
    ).nullish(),
    "datasets": z.array(DiscoveredDatasetInput).describe(
      "Array of datasets that are part of the asset. Each dataset spec describes the data points that make up the set.",
    ).nullish(),
    "events": z.array(DiscoveredEventInput).describe(
      "Array of events that are part of the asset. Each event can have per-event configuration.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DeviceRegistry/discoveredAssets. Registered at `@swamp/azure/deviceregistry/discovered-asset`. */
export const model = {
  type: "@swamp/azure/deviceregistry/discovered-asset",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DeviceRegistry/discoveredAssets as last read from Azure",
      schema: DiscoveredAsset,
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
      description: "A discovered-asset found by list, named from its ARM ID",
      schema: DiscoveredAsset,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the discovered-asset, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a DiscoveredAsset",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the discovered-asset is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a DiscoveredAsset",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a DiscoveredAsset",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List discovered-asset resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
