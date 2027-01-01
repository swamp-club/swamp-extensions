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

// Auto-generated extension model for @swamp/azure/iotoperations/instance-dataflow-profile-dataflow
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperations/instances/dataflowProfiles/dataflows.
 *
 * Instance dataflowProfile dataflow resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/dataflowProfiles/{dataflowProfileName}/dataflows/{dataflowName}",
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
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/dataflowProfiles/{dataflowProfileName}/dataflows/{dataflowName}",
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
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/dataflowProfiles/{dataflowProfileName}/dataflows/{dataflowName}",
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
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/dataflowProfiles/{dataflowProfileName}/dataflows",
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
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperations",
    "resourceType": "instances/dataflowProfiles/dataflows",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/dataflowProfiles/{dataflowProfileName}/dataflows/{dataflowName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "instanceName": "instanceName",
      "dataflowProfileName": "dataflowProfileName",
      "dataflowName": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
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
        "2025-10-01",
        null,
      ],
      [
        "properties.operations",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].operationType",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].name",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].sourceSettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].sourceSettings.endpointRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].sourceSettings.assetRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].sourceSettings.serializationFormat",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].sourceSettings.schemaRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].sourceSettings.dataSources",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.serializationFormat",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.schemaRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.datasets",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.datasets[].key",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.datasets[].description",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.datasets[].schemaRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.datasets[].inputs",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.datasets[].expression",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.filter",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.filter[].type",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.filter[].description",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.filter[].inputs",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.filter[].expression",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.map",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.map[].type",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.map[].description",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.map[].inputs",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.map[].expression",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].builtInTransformationSettings.map[].output",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].destinationSettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].destinationSettings.endpointRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].destinationSettings.dataDestination",
        "2024-11-01",
        null,
      ],
      [
        "properties.operations[].destinationSettings.headers",
        "2025-10-01",
        null,
      ],
      [
        "properties.operations[].destinationSettings.headers[].actionType",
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

const DataflowSourceOperationSettingsInput = z.object({
  "endpointRef": z.string().describe(
    "Reference to the Dataflow Endpoint resource. Can only be of Broker and Kafka type.",
  ),
  "assetRef": z.string().describe(
    "Reference to the resource in Azure Device Registry where the data in the endpoint originates from.",
  ).nullish(),
  "serializationFormat": z.string().describe(
    "Content is a JSON Schema. Allowed: JSON Schema/draft-7. Known values: Json.",
  ).nullish(),
  "schemaRef": z.string().describe(
    "Schema CR reference. Data will be deserialized according to the schema, and dropped if it doesn't match.",
  ).nullish(),
  "dataSources": z.array(z.string()).describe(
    "List of source locations. Can be Broker or Kafka topics. Supports wildcards # and +.",
  ),
});

const DataflowBuiltInTransformationDatasetInput = z.object({
  "key": z.string().describe("The key of the dataset."),
  "description": z.string().describe(
    "A user provided optional description of the dataset.",
  ).nullish(),
  "schemaRef": z.string().describe(
    "The reference to the schema that describes the dataset. Allowed: JSON Schema/draft-7.",
  ).nullish(),
  "inputs": z.array(z.string()).describe(
    "List of fields for enriching from the Broker State Store.",
  ),
  "expression": z.string().describe(
    "Condition to enrich data from Broker State Store. Example: $1 < 0 || $1 > $2 (Assuming inputs section $1 and $2 are provided)",
  ).nullish(),
});

const DataflowBuiltInTransformationFilterInput = z.object({
  "type": z.string().describe(
    "The type of dataflow operation. Known values: Filter.",
  ).nullish(),
  "description": z.string().describe(
    "A user provided optional description of the filter.",
  ).nullish(),
  "inputs": z.array(z.string()).describe(
    "List of fields for filtering in JSON path expression.",
  ),
  "expression": z.string().describe(
    "Condition to filter data. Can reference input fields with {n} where n is the index of the input field starting from 1. Example: $1 < 0 || $1 > $2 (Assuming inputs section $1 and $2 are provided)",
  ),
});

const DataflowBuiltInTransformationMapInput = z.object({
  "type": z.string().describe(
    "Type of transformation. Known values: NewProperties, Rename, Compute, PassThrough, BuiltInFunction.",
  ).nullish(),
  "description": z.string().describe(
    "A user provided optional description of the mapping function.",
  ).nullish(),
  "inputs": z.array(z.string()).describe(
    "List of fields for mapping in JSON path expression.",
  ),
  "expression": z.string().describe(
    "Modify the inputs field(s) to the final output field. Example: $1 * 2.2 (Assuming inputs section $1 is provided)",
  ).nullish(),
  "output": z.string().describe(
    "Where and how the input fields to be organized in the output record.",
  ),
});

const DataflowBuiltInTransformationSettingsInput = z.object({
  "serializationFormat": z.string().describe(
    "Serialization format. Optional; defaults to JSON. Allowed value JSON Schema/draft-7, Parquet. Default: Json Known values: Delta, Json, Parquet.",
  ).nullish(),
  "schemaRef": z.string().describe(
    "Reference to the schema that describes the output of the transformation.",
  ).nullish(),
  "datasets": z.array(DataflowBuiltInTransformationDatasetInput).describe(
    "Enrich data from Broker State Store. Dataset references a key in Broker State Store.",
  ).nullish(),
  "filter": z.array(DataflowBuiltInTransformationFilterInput).describe(
    "Filters input record or datapoints based on condition.",
  ).nullish(),
  "map": z.array(DataflowBuiltInTransformationMapInput).describe(
    "Maps input to output message.",
  ).nullish(),
});

const DataflowDestinationHeaderActionInput = z.looseObject({
  "actionType": z.string().describe(
    "The type of header operation to perform. Known values: AddIfNotPresent, Remove, AddOrReplace.",
  ),
});

const DataflowDestinationOperationSettingsInput = z.object({
  "endpointRef": z.string().describe(
    "Reference to the Endpoint CR. Can be of Broker, Kafka, Fabric, ADLS, ADX type.",
  ),
  "dataDestination": z.string().describe(
    "Destination location, can be a topic or table name. Supports dynamic values with $topic, $systemProperties, $userProperties, $payload, $context, and $subscription.",
  ),
  "headers": z.array(DataflowDestinationHeaderActionInput).describe(
    "Headers for the output data.",
  ).nullish(),
});

const DataflowOperationInput = z.object({
  "operationType": z.string().describe(
    "Type of operation. Known values: Source, Destination, BuiltInTransformation.",
  ),
  "name": z.string().describe(
    "Optional user provided name of the transformation.",
  ).nullish(),
  "sourceSettings": DataflowSourceOperationSettingsInput.describe(
    "Source configuration.",
  ).nullish(),
  "builtInTransformationSettings": DataflowBuiltInTransformationSettingsInput
    .describe("Built In Transformation configuration.").nullish(),
  "destinationSettings": DataflowDestinationOperationSettingsInput.describe(
    "Destination configuration.",
  ).nullish(),
});

const DataflowPropertiesInput = z.object({
  "mode": z.string().describe(
    "Mode for Dataflow. Optional; defaults to Enabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "requestDiskPersistence": z.string().describe(
    "Disk persistence mode. Known values: Enabled, Disabled.",
  ).nullish(),
  "operations": z.array(DataflowOperationInput).describe(
    "List of operations including source and destination references as well as transformation.",
  ),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const DataflowSourceOperationSettingsCreate: z.ZodType = z.object({
  "endpointRef": z.string().nullish(),
  "assetRef": z.string().nullish(),
  "serializationFormat": z.string().nullish(),
  "schemaRef": z.string().nullish(),
  "dataSources": z.array(z.string()).nullish(),
});

const DataflowBuiltInTransformationDatasetCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "description": z.string().nullish(),
  "schemaRef": z.string().nullish(),
  "inputs": z.array(z.string()).nullish(),
  "expression": z.string().nullish(),
});

const DataflowBuiltInTransformationFilterCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "description": z.string().nullish(),
  "inputs": z.array(z.string()).nullish(),
  "expression": z.string().nullish(),
});

const DataflowBuiltInTransformationMapCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "description": z.string().nullish(),
  "inputs": z.array(z.string()).nullish(),
  "expression": z.string().nullish(),
  "output": z.string().nullish(),
});

const DataflowBuiltInTransformationSettingsCreate: z.ZodType = z.object({
  "serializationFormat": z.string().nullish(),
  "schemaRef": z.string().nullish(),
  "datasets": z.array(DataflowBuiltInTransformationDatasetCreate).nullish(),
  "filter": z.array(DataflowBuiltInTransformationFilterCreate).nullish(),
  "map": z.array(DataflowBuiltInTransformationMapCreate).nullish(),
});

const DataflowDestinationAddIfNotPresentHeaderActionCreate: z.ZodType = z
  .object({
    "actionType": z.literal("AddIfNotPresent"),
    "key": z.string().nullish(),
    "value": z.string().nullish(),
  });

const DataflowDestinationRemoveHeaderActionCreate: z.ZodType = z.object({
  "actionType": z.literal("Remove"),
  "key": z.string().nullish(),
});

const DataflowDestinationAddOrReplaceHeaderActionCreate: z.ZodType = z.object({
  "actionType": z.literal("AddOrReplace"),
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const DataflowDestinationHeaderActionCreate: z.ZodType = z.union([
  DataflowDestinationAddIfNotPresentHeaderActionCreate,
  DataflowDestinationRemoveHeaderActionCreate,
  DataflowDestinationAddOrReplaceHeaderActionCreate,
  z.object({
    "actionType": z.string().nullish(),
  }),
]);

const DataflowDestinationOperationSettingsCreate: z.ZodType = z.object({
  "endpointRef": z.string().nullish(),
  "dataDestination": z.string().nullish(),
  "headers": z.array(DataflowDestinationHeaderActionCreate).nullish(),
});

const DataflowOperationCreate: z.ZodType = z.object({
  "operationType": z.string().nullish(),
  "name": z.string().nullish(),
  "sourceSettings": DataflowSourceOperationSettingsCreate.nullish(),
  "builtInTransformationSettings": DataflowBuiltInTransformationSettingsCreate
    .nullish(),
  "destinationSettings": DataflowDestinationOperationSettingsCreate.nullish(),
});

const DataflowPropertiesCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "requestDiskPersistence": z.string().nullish(),
  "operations": z.array(DataflowOperationCreate).nullish(),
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

const DataflowSourceOperationSettings = z.looseObject({
  "endpointRef": z.string().describe(
    "Reference to the Dataflow Endpoint resource. Can only be of Broker and Kafka type.",
  ).nullish(),
  "assetRef": z.string().describe(
    "Reference to the resource in Azure Device Registry where the data in the endpoint originates from.",
  ).nullish(),
  "serializationFormat": z.string().describe(
    "Content is a JSON Schema. Allowed: JSON Schema/draft-7.",
  ).nullish(),
  "schemaRef": z.string().describe(
    "Schema CR reference. Data will be deserialized according to the schema, and dropped if it doesn't match.",
  ).nullish(),
  "dataSources": z.array(z.string()).describe(
    "List of source locations. Can be Broker or Kafka topics. Supports wildcards # and +.",
  ).nullish(),
});

const DataflowBuiltInTransformationDataset = z.looseObject({
  "key": z.string().describe("The key of the dataset.").nullish(),
  "description": z.string().describe(
    "A user provided optional description of the dataset.",
  ).nullish(),
  "schemaRef": z.string().describe(
    "The reference to the schema that describes the dataset. Allowed: JSON Schema/draft-7.",
  ).nullish(),
  "inputs": z.array(z.string()).describe(
    "List of fields for enriching from the Broker State Store.",
  ).nullish(),
  "expression": z.string().describe(
    "Condition to enrich data from Broker State Store. Example: $1 < 0 || $1 > $2 (Assuming inputs section $1 and $2 are provided)",
  ).nullish(),
});

const DataflowBuiltInTransformationFilter = z.looseObject({
  "type": z.string().describe("The type of dataflow operation.").nullish(),
  "description": z.string().describe(
    "A user provided optional description of the filter.",
  ).nullish(),
  "inputs": z.array(z.string()).describe(
    "List of fields for filtering in JSON path expression.",
  ).nullish(),
  "expression": z.string().describe(
    "Condition to filter data. Can reference input fields with {n} where n is the index of the input field starting from 1. Example: $1 < 0 || $1 > $2 (Assuming inputs section $1 and $2 are provided)",
  ).nullish(),
});

const DataflowBuiltInTransformationMap = z.looseObject({
  "type": z.string().describe("Type of transformation.").nullish(),
  "description": z.string().describe(
    "A user provided optional description of the mapping function.",
  ).nullish(),
  "inputs": z.array(z.string()).describe(
    "List of fields for mapping in JSON path expression.",
  ).nullish(),
  "expression": z.string().describe(
    "Modify the inputs field(s) to the final output field. Example: $1 * 2.2 (Assuming inputs section $1 is provided)",
  ).nullish(),
  "output": z.string().describe(
    "Where and how the input fields to be organized in the output record.",
  ).nullish(),
});

const DataflowBuiltInTransformationSettings = z.looseObject({
  "serializationFormat": z.string().describe(
    "Serialization format. Optional; defaults to JSON. Allowed value JSON Schema/draft-7, Parquet. Default: Json",
  ).nullish(),
  "schemaRef": z.string().describe(
    "Reference to the schema that describes the output of the transformation.",
  ).nullish(),
  "datasets": z.array(DataflowBuiltInTransformationDataset).describe(
    "Enrich data from Broker State Store. Dataset references a key in Broker State Store.",
  ).nullish(),
  "filter": z.array(DataflowBuiltInTransformationFilter).describe(
    "Filters input record or datapoints based on condition.",
  ).nullish(),
  "map": z.array(DataflowBuiltInTransformationMap).describe(
    "Maps input to output message.",
  ).nullish(),
});

const DataflowDestinationHeaderAction = z.looseObject({
  "actionType": z.string().describe("The type of header operation to perform.")
    .nullish(),
});

const DataflowDestinationOperationSettings = z.looseObject({
  "endpointRef": z.string().describe(
    "Reference to the Endpoint CR. Can be of Broker, Kafka, Fabric, ADLS, ADX type.",
  ).nullish(),
  "dataDestination": z.string().describe(
    "Destination location, can be a topic or table name. Supports dynamic values with $topic, $systemProperties, $userProperties, $payload, $context, and $subscription.",
  ).nullish(),
  "headers": z.array(DataflowDestinationHeaderAction).describe(
    "Headers for the output data.",
  ).nullish(),
});

const DataflowOperation = z.looseObject({
  "operationType": z.string().describe("Type of operation.").nullish(),
  "name": z.string().describe(
    "Optional user provided name of the transformation.",
  ).nullish(),
  "sourceSettings": DataflowSourceOperationSettings.describe(
    "Source configuration.",
  ).nullish(),
  "builtInTransformationSettings": DataflowBuiltInTransformationSettings
    .describe("Built In Transformation configuration.").nullish(),
  "destinationSettings": DataflowDestinationOperationSettings.describe(
    "Destination configuration.",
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

const DataflowStatus = z.looseObject({
  "healthState": ResourceHealthStatus.describe(
    "The health state of the Dataflow.",
  ).nullish(),
});

const DataflowProperties = z.looseObject({
  "mode": z.string().describe(
    "Mode for Dataflow. Optional; defaults to Enabled.",
  ).nullish(),
  "requestDiskPersistence": z.string().describe("Disk persistence mode.")
    .nullish(),
  "operations": z.array(DataflowOperation).describe(
    "List of operations including source and destination references as well as transformation.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
  "status": DataflowStatus.describe("The status for the dataflow.").nullish(),
  "healthState": z.string().describe("The health state of the resource.")
    .nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const DataflowResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of Instance dataflowProfile dataflow resource",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DataflowProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Edge location of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DataflowPropertiesCreate.nullish(),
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
    "Name of the instance-dataflow-profile-dataflow (path parameter dataflowName).",
  ).optional(),
  "properties": DataflowPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Edge location of the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperations/instances/dataflowProfiles/dataflows. Registered at `@swamp/azure/iotoperations/instance-dataflow-profile-dataflow`. */
export const model = {
  type: "@swamp/azure/iotoperations/instance-dataflow-profile-dataflow",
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
        "Microsoft.IoTOperations/instances/dataflowProfiles/dataflows as last read from Azure",
      schema: DataflowResource,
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
        "A instance-dataflow-profile-dataflow found by list, named from its ARM ID",
      schema: DataflowResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the instance-dataflow-profile-dataflow, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a DataflowResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the instance-dataflow-profile-dataflow is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a DataflowResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List instance-dataflow-profile-dataflow resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup"]).default(
          "listByResourceGroup",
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
