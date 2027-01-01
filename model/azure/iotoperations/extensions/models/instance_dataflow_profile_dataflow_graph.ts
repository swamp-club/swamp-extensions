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

// Auto-generated extension model for @swamp/azure/iotoperations/instance-dataflow-profile-dataflow-graph
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperations/instances/dataflowProfiles/dataflowGraphs.
 *
 * Instance dataflowEndpoint resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/dataflowProfiles/{dataflowProfileName}/dataflowGraphs/{dataflowGraphName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/dataflowProfiles/{dataflowProfileName}/dataflowGraphs/{dataflowGraphName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/dataflowProfiles/{dataflowProfileName}/dataflowGraphs/{dataflowGraphName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
    ],
  },
  "list:listByDataflowProfile": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/dataflowProfiles/{dataflowProfileName}/dataflowGraphs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperations",
    "resourceType": "instances/dataflowProfiles/dataflowGraphs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/dataflowProfiles/{dataflowProfileName}/dataflowGraphs/{dataflowGraphName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "instanceName": "instanceName",
      "dataflowProfileName": "dataflowProfileName",
      "dataflowGraphName": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties",
        "2024-11-01",
        null,
      ],
      [
        "properties.mode",
        "2024-11-01",
        null,
      ],
      [
        "properties.requestDiskPersistence",
        "2024-11-01",
        null,
      ],
      [
        "properties.fileStores",
        "2026-12-01-preview",
        null,
      ],
      [
        "properties.fileStores[].persistentVolumeClaimRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.fileStores[].subPath",
        "2024-11-01",
        null,
      ],
      [
        "properties.fileStores[].id",
        "2024-11-01",
        null,
      ],
      [
        "properties.fileStores[].readOnly",
        "2024-11-01",
        null,
      ],
      [
        "properties.nodes",
        "2024-11-01",
        null,
      ],
      [
        "properties.nodes[].name",
        "2024-11-01",
        null,
      ],
      [
        "properties.nodes[].nodeType",
        "2024-11-01",
        null,
      ],
      [
        "properties.nodeConnections",
        "2024-11-01",
        null,
      ],
      [
        "properties.nodeConnections[].from",
        "2024-11-01",
        null,
      ],
      [
        "properties.nodeConnections[].from.name",
        "2024-11-01",
        null,
      ],
      [
        "properties.nodeConnections[].from.schema",
        "2024-11-01",
        null,
      ],
      [
        "properties.nodeConnections[].from.schema.serializationFormat",
        "2024-11-01",
        null,
      ],
      [
        "properties.nodeConnections[].from.schema.schemaRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.nodeConnections[].to",
        "2024-11-01",
        null,
      ],
      [
        "properties.nodeConnections[].to.name",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DataflowGraphFileStoreInput = z.object({
  "persistentVolumeClaimRef": z.string().describe(
    "Reference to the persistent volume claim that backs the file store.",
  ),
  "subPath": z.string().describe(
    "Relative path in the persistent volume claim to expose. The persistent volume claim root is exposed when the subpath is omitted or empty. Absolute paths and parent directory segments are not allowed.",
  ).nullish(),
  "id": z.string().describe(
    "Identifier used by graph nodes to address the file store. The identifier must be unique within the dataflow graph.",
  ),
  "readOnly": z.boolean().describe(
    "Indicates whether the file store is mounted as read-only. Defaults to true. Set to false to allow writes.",
  ).nullish(),
});

const DataflowGraphNodeInput = z.looseObject({
  "name": z.string().describe("Name of the node."),
  "nodeType": z.string().describe(
    "Type of the node. Known values: Source, Graph, Destination.",
  ),
});

const DataflowGraphConnectionSchemaSettingsInput = z.object({
  "serializationFormat": z.union([z.string(), z.literal("Avro")]).describe(
    "Output serialization format.",
  ).nullish(),
  "schemaRef": z.string().describe(
    "Reference to the schema that describes the output of the transformation.",
  ).nullish(),
});

const DataflowGraphConnectionInputInput = z.object({
  "name": z.string().describe("Name of the input node."),
  "schema": DataflowGraphConnectionSchemaSettingsInput.describe(
    "Schema settings for the input node.",
  ).nullish(),
});

const DataflowGraphConnectionOutputInput = z.object({
  "name": z.string().describe("Name of the destination node."),
});

const DataflowGraphNodeConnectionInput = z.object({
  "from": DataflowGraphConnectionInputInput.describe(
    "Information about the source node.",
  ),
  "to": DataflowGraphConnectionOutputInput.describe(
    "Information about the destination node.",
  ),
});

const DataflowGraphPropertiesInput = z.object({
  "mode": z.string().describe(
    "The mode of the dataflow graph. Known values: Enabled, Disabled.",
  ).nullish(),
  "requestDiskPersistence": z.string().describe(
    "Disk persistence mode. Known values: Enabled, Disabled.",
  ).nullish(),
  "fileStores": z.array(DataflowGraphFileStoreInput).describe(
    "List of persistent volume claim-backed file stores exposed to graph nodes.",
  ).nullish(),
  "nodes": z.array(DataflowGraphNodeInput).describe(
    "List of nodes in the dataflow graph.",
  ),
  "nodeConnections": z.array(DataflowGraphNodeConnectionInput).describe(
    "List of connections between nodes in the dataflow graph.",
  ),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const DataflowGraphFileStoreCreate: z.ZodType = z.object({
  "persistentVolumeClaimRef": z.string().nullish(),
  "subPath": z.string().nullish(),
  "id": z.string().nullish(),
  "readOnly": z.boolean().nullish(),
});

const DataflowGraphSourceSettingsCreate: z.ZodType = z.object({
  "endpointRef": z.string().nullish(),
  "dataSources": z.array(z.string()).nullish(),
  "assetRef": z.string().nullish(),
});

const DataflowGraphSourceNodeCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "nodeType": z.literal("Source"),
  "sourceSettings": DataflowGraphSourceSettingsCreate.nullish(),
});

const DataflowGraphGraphNodeConfigurationCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const DataflowGraphNodeGraphSettingsCreate: z.ZodType = z.object({
  "registryEndpointRef": z.string().nullish(),
  "artifact": z.string().nullish(),
  "configuration": z.array(DataflowGraphGraphNodeConfigurationCreate).nullish(),
});

const DataflowGraphGraphNodeCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "nodeType": z.literal("Graph"),
  "graphSettings": DataflowGraphNodeGraphSettingsCreate.nullish(),
});

const DataflowGraphDestinationAddIfNotPresentHeaderActionCreate: z.ZodType = z
  .object({
    "actionType": z.literal("AddIfNotPresent"),
    "key": z.string().nullish(),
    "value": z.string().nullish(),
  });

const DataflowGraphDestinationRemoveHeaderActionCreate: z.ZodType = z.object({
  "actionType": z.literal("Remove"),
  "key": z.string().nullish(),
});

const DataflowGraphDestinationAddOrReplaceHeaderActionCreate: z.ZodType = z
  .object({
    "actionType": z.literal("AddOrReplace"),
    "key": z.string().nullish(),
    "value": z.string().nullish(),
  });

const DataflowGraphDestinationHeaderActionCreate: z.ZodType = z.union([
  DataflowGraphDestinationAddIfNotPresentHeaderActionCreate,
  DataflowGraphDestinationRemoveHeaderActionCreate,
  DataflowGraphDestinationAddOrReplaceHeaderActionCreate,
  z.object({
    "actionType": z.string().nullish(),
  }),
]);

const DataflowGraphDestinationSchemaSettingsCreate: z.ZodType = z.object({
  "serializationFormat": z.string().nullish(),
  "schemaRef": z.string().nullish(),
});

const DataflowGraphDestinationNodeSettingsCreate: z.ZodType = z.object({
  "endpointRef": z.string().nullish(),
  "dataDestination": z.string().nullish(),
  "headers": z.array(DataflowGraphDestinationHeaderActionCreate).nullish(),
  "outputSchemaSettings": DataflowGraphDestinationSchemaSettingsCreate
    .nullish(),
});

const DataflowGraphDestinationNodeCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "nodeType": z.literal("Destination"),
  "destinationSettings": DataflowGraphDestinationNodeSettingsCreate.nullish(),
});

const DataflowGraphNodeCreate: z.ZodType = z.union([
  DataflowGraphSourceNodeCreate,
  DataflowGraphGraphNodeCreate,
  DataflowGraphDestinationNodeCreate,
  z.object({
    "name": z.string().nullish(),
    "nodeType": z.string().nullish(),
  }),
]);

const DataflowGraphConnectionSchemaSettingsCreate: z.ZodType = z.object({
  "serializationFormat": z.union([z.string(), z.literal("Avro")]).nullish(),
  "schemaRef": z.string().nullish(),
});

const DataflowGraphConnectionInputCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "schema": DataflowGraphConnectionSchemaSettingsCreate.nullish(),
});

const DataflowGraphConnectionOutputCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const DataflowGraphNodeConnectionCreate: z.ZodType = z.object({
  "from": DataflowGraphConnectionInputCreate.nullish(),
  "to": DataflowGraphConnectionOutputCreate.nullish(),
});

const DataflowGraphPropertiesCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "requestDiskPersistence": z.string().nullish(),
  "fileStores": z.array(DataflowGraphFileStoreCreate).nullish(),
  "nodes": z.array(DataflowGraphNodeCreate).nullish(),
  "nodeConnections": z.array(DataflowGraphNodeConnectionCreate).nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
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

const DataflowGraphFileStore = z.looseObject({
  "persistentVolumeClaimRef": z.string().describe(
    "Reference to the persistent volume claim that backs the file store.",
  ).nullish(),
  "subPath": z.string().describe(
    "Relative path in the persistent volume claim to expose. The persistent volume claim root is exposed when the subpath is omitted or empty. Absolute paths and parent directory segments are not allowed.",
  ).nullish(),
  "id": z.string().describe(
    "Identifier used by graph nodes to address the file store. The identifier must be unique within the dataflow graph.",
  ).nullish(),
  "readOnly": z.boolean().describe(
    "Indicates whether the file store is mounted as read-only. Defaults to true. Set to false to allow writes.",
  ).nullish(),
});

const DataflowGraphNode = z.looseObject({
  "name": z.string().describe("Name of the node.").nullish(),
  "nodeType": z.string().describe("Type of the node.").nullish(),
});

const DataflowGraphConnectionSchemaSettings = z.looseObject({
  "serializationFormat": z.union([z.string(), z.literal("Avro")]).describe(
    "Output serialization format.",
  ).nullish(),
  "schemaRef": z.string().describe(
    "Reference to the schema that describes the output of the transformation.",
  ).nullish(),
});

const DataflowGraphConnectionInput = z.looseObject({
  "name": z.string().describe("Name of the input node.").nullish(),
  "schema": DataflowGraphConnectionSchemaSettings.describe(
    "Schema settings for the input node.",
  ).nullish(),
});

const DataflowGraphConnectionOutput = z.looseObject({
  "name": z.string().describe("Name of the destination node.").nullish(),
});

const DataflowGraphNodeConnection = z.looseObject({
  "from": DataflowGraphConnectionInput.describe(
    "Information about the source node.",
  ).nullish(),
  "to": DataflowGraphConnectionOutput.describe(
    "Information about the destination node.",
  ).nullish(),
});

const ResourceHealthStatus = z.looseObject({
  "status": z.string().describe("The high-level health status of the resource.")
    .nullish(),
  "lastTransitionTime": z.string().describe(
    "The timestamp (RFC3339) when the health status last changed.",
  ).nullish(),
  "lastUpdateTime": z.string().describe(
    "The timestamp (RFC3339) when the health status was last updated, even if the status did not change.",
  ).nullish(),
  "message": z.string().describe(
    "A human-readable message describing the last transition.",
  ).nullish(),
  "reasonCode": z.string().describe(
    "Unique, CamelCase reason code describing the cause of the last health state transition.",
  ).nullish(),
});

const DataflowGraphStatus = z.looseObject({
  "healthState": ResourceHealthStatus.describe(
    "The health state of the DataflowGraph.",
  ).nullish(),
});

const DataflowGraphProperties = z.looseObject({
  "mode": z.string().describe("The mode of the dataflow graph.").nullish(),
  "requestDiskPersistence": z.string().describe("Disk persistence mode.")
    .nullish(),
  "fileStores": z.array(DataflowGraphFileStore).describe(
    "List of persistent volume claim-backed file stores exposed to graph nodes.",
  ).nullish(),
  "nodes": z.array(DataflowGraphNode).describe(
    "List of nodes in the dataflow graph.",
  ).nullish(),
  "nodeConnections": z.array(DataflowGraphNodeConnection).describe(
    "List of connections between nodes in the dataflow graph.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The provisioning state of the dataflow graph.").nullish(),
  "status": DataflowGraphStatus.describe("The status for the dataflow graph.")
    .nullish(),
  "healthState": z.string().describe("The health state of the resource.")
    .nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const DataflowGraphResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of Instance dataflowEndpoint resource.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DataflowGraphProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Edge location of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DataflowGraphPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const REQUIRED: string[] = [];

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
  "instanceName": z.string().describe("Path parameter instanceName.")
    .optional(),
  "dataflowProfileName": z.string().describe(
    "Path parameter dataflowProfileName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the instance-dataflow-profile-dataflow-graph (path parameter dataflowGraphName).",
  ).optional(),
  "properties": DataflowGraphPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Edge location of the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperations/instances/dataflowProfiles/dataflowGraphs. Registered at `@swamp/azure/iotoperations/instance-dataflow-profile-dataflow-graph`. */
export const model = {
  type: "@swamp/azure/iotoperations/instance-dataflow-profile-dataflow-graph",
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
        "Microsoft.IoTOperations/instances/dataflowProfiles/dataflowGraphs as last read from Azure",
      schema: DataflowGraphResource,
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
        "A instance-dataflow-profile-dataflow-graph found by list, named from its ARM ID",
      schema: DataflowGraphResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the instance-dataflow-profile-dataflow-graph, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a DataflowGraphResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the instance-dataflow-profile-dataflow-graph is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a DataflowGraphResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List instance-dataflow-profile-dataflow-graph resources; each is stored as an item named from its ARM ID. Operations: listByDataflowProfile.",
      arguments: z.object({
        listOperation: z.enum(["listByDataflowProfile"]).default(
          "listByDataflowProfile",
        )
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
