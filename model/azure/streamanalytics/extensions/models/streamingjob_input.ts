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

// Auto-generated extension model for @swamp/azure/streamanalytics/streamingjob-input
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StreamAnalytics/streamingjobs/inputs.
 *
 * Gets details about the specified input.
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
  dropKeys,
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/inputs/{inputName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-10-01-preview",
      "2020-03-01",
      "2017-04-01-preview",
      "2016-03-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/inputs/{inputName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-10-01-preview",
      "2020-03-01",
      "2017-04-01-preview",
      "2016-03-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/inputs/{inputName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-10-01-preview",
      "2020-03-01",
      "2017-04-01-preview",
      "2016-03-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/inputs/{inputName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-10-01-preview",
      "2020-03-01",
      "2017-04-01-preview",
      "2016-03-01",
    ],
  },
  "list:listByStreamingJob": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/inputs",
    "lro": false,
    "query": [
      {
        "arg": "$select",
        "wire": "$select",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-10-01-preview",
      "2020-03-01",
      "2017-04-01-preview",
      "2016-03-01",
    ],
  },
  "test": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/inputs/{inputName}/test",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-10-01-preview",
      "2020-03-01",
      "2017-04-01-preview",
      "2016-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StreamAnalytics",
    "resourceType": "streamingjobs/inputs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/inputs/{inputName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "jobName": "jobName",
      "inputName": "name",
    },
    "knownApiVersions": [
      "2021-10-01-preview",
      "2020-03-01",
      "2017-04-01-preview",
      "2016-03-01",
    ],
    "fieldVersions": [
      [
        "properties.compression",
        "2020-03-01",
        null,
      ],
      [
        "properties.compression.type",
        "2020-03-01",
        null,
      ],
      [
        "properties.partitionKey",
        "2020-03-01",
        null,
      ],
      [
        "properties.watermarkSettings",
        "2021-10-01-preview",
        null,
      ],
      [
        "properties.watermarkSettings.watermarkMode",
        "2021-10-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SerializationInput = z.looseObject({
  "type": z.string().describe(
    "Indicates the type of serialization that the input or output uses. Required on PUT (CreateOrReplace) requests. Known values: Csv, Avro, Json, CustomClr, Parquet, Delta.",
  ),
});

const CompressionInput = z.object({
  "type": z.string().describe(
    "Indicates the type of compression that the input uses. Required on PUT (CreateOrReplace) requests. Known values: None, GZip, Deflate.",
  ),
});

const InputWatermarkPropertiesInput = z.object({
  "watermarkMode": z.string().describe(
    "The input watermark mode. Known values: None, ReadWatermark.",
  ).nullish(),
});

const InputPropertiesInput = z.looseObject({
  "type": z.string().describe(
    "Indicates whether the input is a source of reference data or stream data. Required on PUT (CreateOrReplace) requests.",
  ),
  "serialization": SerializationInput.describe(
    "Describes how data from an input is serialized or how data is serialized when written to an output. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "compression": CompressionInput.describe(
    "Describes how input data is compressed",
  ).nullish(),
  "partitionKey": z.string().describe(
    "partitionKey Describes a key in the input data which is used for partitioning the input data",
  ).nullish(),
  "watermarkSettings": InputWatermarkPropertiesInput.describe(
    "Settings which determine whether to read watermark events.",
  ).nullish(),
});

const DeltaSerializationPropertiesCreate: z.ZodType = z.object({
  "deltaTablePath": z.string().nullish(),
  "partitionColumns": z.array(z.string()).nullish(),
});

const DeltaSerializationCreate: z.ZodType = z.looseObject({
  "type": z.literal("Delta"),
  "properties": DeltaSerializationPropertiesCreate.nullish(),
});

const ParquetSerializationCreate: z.ZodType = z.looseObject({
  "type": z.literal("Parquet"),
  "properties": z.unknown().nullish(),
});

const CustomClrSerializationPropertiesCreate: z.ZodType = z.object({
  "serializationDllPath": z.string().nullish(),
  "serializationClassName": z.string().nullish(),
});

const CustomClrSerializationCreate: z.ZodType = z.looseObject({
  "type": z.literal("CustomClr"),
  "properties": CustomClrSerializationPropertiesCreate.nullish(),
});

const CsvSerializationPropertiesCreate: z.ZodType = z.object({
  "fieldDelimiter": z.string().nullish(),
  "encoding": z.string().nullish(),
});

const CsvSerializationCreate: z.ZodType = z.looseObject({
  "type": z.literal("Csv"),
  "properties": CsvSerializationPropertiesCreate.nullish(),
});

const JsonSerializationPropertiesCreate: z.ZodType = z.object({
  "encoding": z.string().nullish(),
  "format": z.string().nullish(),
});

const JsonSerializationCreate: z.ZodType = z.looseObject({
  "type": z.literal("Json"),
  "properties": JsonSerializationPropertiesCreate.nullish(),
});

const AvroSerializationCreate: z.ZodType = z.looseObject({
  "type": z.literal("Avro"),
  "properties": z.unknown().nullish(),
});

const SerializationCreate: z.ZodType = z.union([
  DeltaSerializationCreate,
  ParquetSerializationCreate,
  CustomClrSerializationCreate,
  CsvSerializationCreate,
  JsonSerializationCreate,
  AvroSerializationCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const CompressionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const InputWatermarkPropertiesCreate: z.ZodType = z.object({
  "watermarkMode": z.string().nullish(),
});

const StorageAccountCreate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "accountKey": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
});

const BlobStreamInputDataSourcePropertiesCreate: z.ZodType = z.object({
  "storageAccounts": z.array(StorageAccountCreate).nullish(),
  "container": z.string().nullish(),
  "pathPattern": z.string().nullish(),
  "dateFormat": z.string().nullish(),
  "timeFormat": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
  "sourcePartitionCount": z.number().int().nullish(),
});

const BlobStreamInputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Storage/Blob"),
  "properties": BlobStreamInputDataSourcePropertiesCreate.nullish(),
});

const EventHubStreamInputDataSourcePropertiesCreate: z.ZodType = z.object({
  "serviceBusNamespace": z.string().nullish(),
  "sharedAccessPolicyName": z.string().nullish(),
  "sharedAccessPolicyKey": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
  "eventHubName": z.string().nullish(),
  "partitionCount": z.number().int().nullish(),
  "consumerGroupName": z.string().nullish(),
  "prefetchCount": z.number().int().nullish(),
});

const EventHubStreamInputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.ServiceBus/EventHub"),
  "properties": EventHubStreamInputDataSourcePropertiesCreate.nullish(),
});

const EventHubV2StreamInputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.EventHub/EventHub"),
  "properties": EventHubStreamInputDataSourcePropertiesCreate.nullish(),
});

const IoTHubStreamInputDataSourcePropertiesCreate: z.ZodType = z.object({
  "iotHubNamespace": z.string().nullish(),
  "sharedAccessPolicyName": z.string().nullish(),
  "sharedAccessPolicyKey": z.string().nullish(),
  "consumerGroupName": z.string().nullish(),
  "endpoint": z.string().nullish(),
});

const IoTHubStreamInputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Devices/IotHubs"),
  "properties": IoTHubStreamInputDataSourcePropertiesCreate.nullish(),
});

const RawInputDatasourcePropertiesCreate: z.ZodType = z.object({
  "payload": z.string().nullish(),
  "payloadUri": z.string().nullish(),
});

const RawStreamInputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Raw"),
  "properties": RawInputDatasourcePropertiesCreate.nullish(),
});

const GatewayMessageBusStreamInputDataSourcePropertiesCreate: z.ZodType = z
  .object({
    "topic": z.string().nullish(),
  });

const GatewayMessageBusStreamInputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("GatewayMessageBus"),
  "properties": GatewayMessageBusStreamInputDataSourcePropertiesCreate
    .nullish(),
});

const EventHubV2StreamInputDataSourceCreate2: z.ZodType = z.looseObject({
  "type": z.string().nullish(),
  "properties": EventHubStreamInputDataSourcePropertiesCreate.nullish(),
});

const EventGridStreamInputDataSourcePropertiesCreate: z.ZodType = z.object({
  "subscriber": EventHubV2StreamInputDataSourceCreate2.nullish(),
  "schema": z.string().nullish(),
  "storageAccounts": z.array(StorageAccountCreate).nullish(),
  "eventTypes": z.array(z.string()).nullish(),
});

const EventGridStreamInputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.EventGrid/EventSubscriptions"),
  "properties": EventGridStreamInputDataSourcePropertiesCreate.nullish(),
});

const StreamInputDataSourceCreate: z.ZodType = z.union([
  BlobStreamInputDataSourceCreate,
  EventHubStreamInputDataSourceCreate,
  EventHubV2StreamInputDataSourceCreate,
  IoTHubStreamInputDataSourceCreate,
  RawStreamInputDataSourceCreate,
  GatewayMessageBusStreamInputDataSourceCreate,
  EventGridStreamInputDataSourceCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const StreamInputPropertiesCreate: z.ZodType = z.preprocess(
  dropKeys(["diagnostics", "etag"]),
  z.looseObject({
    "type": z.literal("Stream"),
    "serialization": SerializationCreate.nullish(),
    "compression": CompressionCreate.nullish(),
    "partitionKey": z.string().nullish(),
    "watermarkSettings": InputWatermarkPropertiesCreate.nullish(),
    "datasource": StreamInputDataSourceCreate.nullish(),
  }),
);

const FileReferenceInputDataSourcePropertiesCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
});

const FileReferenceInputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("File"),
  "properties": FileReferenceInputDataSourcePropertiesCreate.nullish(),
});

const BlobReferenceInputDataSourcePropertiesCreate: z.ZodType = z.object({
  "storageAccounts": z.array(StorageAccountCreate).nullish(),
  "container": z.string().nullish(),
  "pathPattern": z.string().nullish(),
  "dateFormat": z.string().nullish(),
  "timeFormat": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
  "blobName": z.string().nullish(),
  "deltaPathPattern": z.string().nullish(),
  "sourcePartitionCount": z.number().int().nullish(),
  "fullSnapshotRefreshRate": z.string().nullish(),
  "deltaSnapshotRefreshRate": z.string().nullish(),
});

const BlobReferenceInputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Storage/Blob"),
  "properties": BlobReferenceInputDataSourcePropertiesCreate.nullish(),
});

const RawReferenceInputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Raw"),
  "properties": RawInputDatasourcePropertiesCreate.nullish(),
});

const AzureSqlReferenceInputDataSourcePropertiesCreate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "database": z.string().nullish(),
  "user": z.string().nullish(),
  "password": z.string().nullish(),
  "refreshType": z.string().nullish(),
  "refreshRate": z.string().nullish(),
  "fullSnapshotQuery": z.string().nullish(),
  "deltaSnapshotQuery": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
});

const AzureSqlReferenceInputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Sql/Server/Database"),
  "properties": AzureSqlReferenceInputDataSourcePropertiesCreate.nullish(),
});

const ReferenceInputDataSourceCreate: z.ZodType = z.union([
  FileReferenceInputDataSourceCreate,
  BlobReferenceInputDataSourceCreate,
  RawReferenceInputDataSourceCreate,
  AzureSqlReferenceInputDataSourceCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const ReferenceInputPropertiesCreate: z.ZodType = z.preprocess(
  dropKeys(["diagnostics", "etag"]),
  z.looseObject({
    "type": z.literal("Reference"),
    "serialization": SerializationCreate.nullish(),
    "compression": CompressionCreate.nullish(),
    "partitionKey": z.string().nullish(),
    "watermarkSettings": InputWatermarkPropertiesCreate.nullish(),
    "datasource": ReferenceInputDataSourceCreate.nullish(),
  }),
);

const InputPropertiesCreate: z.ZodType = z.union([
  StreamInputPropertiesCreate,
  ReferenceInputPropertiesCreate,
  z.object({
    "type": z.string().nullish(),
    "serialization": SerializationCreate.nullish(),
    "compression": CompressionCreate.nullish(),
    "partitionKey": z.string().nullish(),
    "watermarkSettings": InputWatermarkPropertiesCreate.nullish(),
  }),
]);

const DeltaSerializationPropertiesUpdate: z.ZodType = z.object({
  "deltaTablePath": z.string().nullish(),
  "partitionColumns": z.array(z.string()).nullish(),
});

const DeltaSerializationUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Delta"),
  "properties": DeltaSerializationPropertiesUpdate.nullish(),
});

const ParquetSerializationUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Parquet"),
  "properties": z.unknown().nullish(),
});

const CustomClrSerializationPropertiesUpdate: z.ZodType = z.object({
  "serializationDllPath": z.string().nullish(),
  "serializationClassName": z.string().nullish(),
});

const CustomClrSerializationUpdate: z.ZodType = z.looseObject({
  "type": z.literal("CustomClr"),
  "properties": CustomClrSerializationPropertiesUpdate.nullish(),
});

const CsvSerializationPropertiesUpdate: z.ZodType = z.object({
  "fieldDelimiter": z.string().nullish(),
  "encoding": z.string().nullish(),
});

const CsvSerializationUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Csv"),
  "properties": CsvSerializationPropertiesUpdate.nullish(),
});

const JsonSerializationPropertiesUpdate: z.ZodType = z.object({
  "encoding": z.string().nullish(),
  "format": z.string().nullish(),
});

const JsonSerializationUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Json"),
  "properties": JsonSerializationPropertiesUpdate.nullish(),
});

const AvroSerializationUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Avro"),
  "properties": z.unknown().nullish(),
});

const SerializationUpdate: z.ZodType = z.union([
  DeltaSerializationUpdate,
  ParquetSerializationUpdate,
  CustomClrSerializationUpdate,
  CsvSerializationUpdate,
  JsonSerializationUpdate,
  AvroSerializationUpdate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const CompressionUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const InputWatermarkPropertiesUpdate: z.ZodType = z.object({
  "watermarkMode": z.string().nullish(),
});

const StorageAccountUpdate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "accountKey": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
});

const BlobStreamInputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "storageAccounts": z.array(StorageAccountUpdate).nullish(),
  "container": z.string().nullish(),
  "pathPattern": z.string().nullish(),
  "dateFormat": z.string().nullish(),
  "timeFormat": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
  "sourcePartitionCount": z.number().int().nullish(),
});

const BlobStreamInputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Storage/Blob"),
  "properties": BlobStreamInputDataSourcePropertiesUpdate.nullish(),
});

const EventHubStreamInputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "serviceBusNamespace": z.string().nullish(),
  "sharedAccessPolicyName": z.string().nullish(),
  "sharedAccessPolicyKey": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
  "eventHubName": z.string().nullish(),
  "partitionCount": z.number().int().nullish(),
  "consumerGroupName": z.string().nullish(),
  "prefetchCount": z.number().int().nullish(),
});

const EventHubStreamInputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.ServiceBus/EventHub"),
  "properties": EventHubStreamInputDataSourcePropertiesUpdate.nullish(),
});

const EventHubV2StreamInputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.EventHub/EventHub"),
  "properties": EventHubStreamInputDataSourcePropertiesUpdate.nullish(),
});

const IoTHubStreamInputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "iotHubNamespace": z.string().nullish(),
  "sharedAccessPolicyName": z.string().nullish(),
  "sharedAccessPolicyKey": z.string().nullish(),
  "consumerGroupName": z.string().nullish(),
  "endpoint": z.string().nullish(),
});

const IoTHubStreamInputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Devices/IotHubs"),
  "properties": IoTHubStreamInputDataSourcePropertiesUpdate.nullish(),
});

const RawInputDatasourcePropertiesUpdate: z.ZodType = z.object({
  "payload": z.string().nullish(),
  "payloadUri": z.string().nullish(),
});

const RawStreamInputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Raw"),
  "properties": RawInputDatasourcePropertiesUpdate.nullish(),
});

const GatewayMessageBusStreamInputDataSourcePropertiesUpdate: z.ZodType = z
  .object({
    "topic": z.string().nullish(),
  });

const GatewayMessageBusStreamInputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("GatewayMessageBus"),
  "properties": GatewayMessageBusStreamInputDataSourcePropertiesUpdate
    .nullish(),
});

const EventHubV2StreamInputDataSourceUpdate2: z.ZodType = z.looseObject({
  "type": z.string().nullish(),
  "properties": EventHubStreamInputDataSourcePropertiesUpdate.nullish(),
});

const EventGridStreamInputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "subscriber": EventHubV2StreamInputDataSourceUpdate2.nullish(),
  "schema": z.string().nullish(),
  "storageAccounts": z.array(StorageAccountUpdate).nullish(),
  "eventTypes": z.array(z.string()).nullish(),
});

const EventGridStreamInputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.EventGrid/EventSubscriptions"),
  "properties": EventGridStreamInputDataSourcePropertiesUpdate.nullish(),
});

const StreamInputDataSourceUpdate: z.ZodType = z.union([
  BlobStreamInputDataSourceUpdate,
  EventHubStreamInputDataSourceUpdate,
  EventHubV2StreamInputDataSourceUpdate,
  IoTHubStreamInputDataSourceUpdate,
  RawStreamInputDataSourceUpdate,
  GatewayMessageBusStreamInputDataSourceUpdate,
  EventGridStreamInputDataSourceUpdate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const StreamInputPropertiesUpdate: z.ZodType = z.preprocess(
  dropKeys(["diagnostics", "etag"]),
  z.looseObject({
    "type": z.literal("Stream"),
    "serialization": SerializationUpdate.nullish(),
    "compression": CompressionUpdate.nullish(),
    "partitionKey": z.string().nullish(),
    "watermarkSettings": InputWatermarkPropertiesUpdate.nullish(),
    "datasource": StreamInputDataSourceUpdate.nullish(),
  }),
);

const FileReferenceInputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "path": z.string().nullish(),
});

const FileReferenceInputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("File"),
  "properties": FileReferenceInputDataSourcePropertiesUpdate.nullish(),
});

const BlobReferenceInputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "storageAccounts": z.array(StorageAccountUpdate).nullish(),
  "container": z.string().nullish(),
  "pathPattern": z.string().nullish(),
  "dateFormat": z.string().nullish(),
  "timeFormat": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
  "blobName": z.string().nullish(),
  "deltaPathPattern": z.string().nullish(),
  "sourcePartitionCount": z.number().int().nullish(),
  "fullSnapshotRefreshRate": z.string().nullish(),
  "deltaSnapshotRefreshRate": z.string().nullish(),
});

const BlobReferenceInputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Storage/Blob"),
  "properties": BlobReferenceInputDataSourcePropertiesUpdate.nullish(),
});

const RawReferenceInputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Raw"),
  "properties": RawInputDatasourcePropertiesUpdate.nullish(),
});

const AzureSqlReferenceInputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "database": z.string().nullish(),
  "user": z.string().nullish(),
  "password": z.string().nullish(),
  "refreshType": z.string().nullish(),
  "refreshRate": z.string().nullish(),
  "fullSnapshotQuery": z.string().nullish(),
  "deltaSnapshotQuery": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
});

const AzureSqlReferenceInputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Sql/Server/Database"),
  "properties": AzureSqlReferenceInputDataSourcePropertiesUpdate.nullish(),
});

const ReferenceInputDataSourceUpdate: z.ZodType = z.union([
  FileReferenceInputDataSourceUpdate,
  BlobReferenceInputDataSourceUpdate,
  RawReferenceInputDataSourceUpdate,
  AzureSqlReferenceInputDataSourceUpdate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const ReferenceInputPropertiesUpdate: z.ZodType = z.preprocess(
  dropKeys(["diagnostics", "etag"]),
  z.looseObject({
    "type": z.literal("Reference"),
    "serialization": SerializationUpdate.nullish(),
    "compression": CompressionUpdate.nullish(),
    "partitionKey": z.string().nullish(),
    "watermarkSettings": InputWatermarkPropertiesUpdate.nullish(),
    "datasource": ReferenceInputDataSourceUpdate.nullish(),
  }),
);

const InputPropertiesUpdate: z.ZodType = z.union([
  StreamInputPropertiesUpdate,
  ReferenceInputPropertiesUpdate,
  z.object({
    "type": z.string().nullish(),
    "serialization": SerializationUpdate.nullish(),
    "compression": CompressionUpdate.nullish(),
    "partitionKey": z.string().nullish(),
    "watermarkSettings": InputWatermarkPropertiesUpdate.nullish(),
  }),
]);

const Serialization = z.looseObject({
  "type": z.string().describe(
    "Indicates the type of serialization that the input or output uses. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
});

const DiagnosticCondition = z.looseObject({
  "since": z.string().describe(
    "The UTC timestamp of when the condition started. Customers should be able to find a corresponding event in the ops log around this time.",
  ).nullish(),
  "code": z.string().describe("The opaque diagnostic code.").nullish(),
  "message": z.string().describe(
    "The human-readable message describing the condition in detail. Localized in the Accept-Language of the client request.",
  ).nullish(),
});

const Diagnostics = z.looseObject({
  "conditions": z.array(DiagnosticCondition).describe(
    "A collection of zero or more conditions applicable to the resource, or to the job overall, that warrant customer attention.",
  ).nullish(),
});

const Compression = z.looseObject({
  "type": z.string().describe(
    "Indicates the type of compression that the input uses. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
});

const InputWatermarkProperties = z.looseObject({
  "watermarkMode": z.string().describe("The input watermark mode.").nullish(),
});

const InputProperties = z.looseObject({
  "type": z.string().describe(
    "Indicates whether the input is a source of reference data or stream data. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "serialization": Serialization.describe(
    "Describes how data from an input is serialized or how data is serialized when written to an output. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "diagnostics": Diagnostics.describe(
    "Describes conditions applicable to the Input, Output, or the job overall, that warrant customer attention.",
  ).nullish(),
  "etag": z.string().describe(
    "The current entity tag for the input. This is an opaque string. You can use it to detect whether the resource has changed between requests. You can also use it in the If-Match or If-None-Match headers for write operations for optimistic concurrency.",
  ).nullish(),
  "compression": Compression.describe("Describes how input data is compressed")
    .nullish(),
  "partitionKey": z.string().describe(
    "partitionKey Describes a key in the input data which is used for partitioning the input data",
  ).nullish(),
  "watermarkSettings": InputWatermarkProperties.describe(
    "Settings which determine whether to read watermark events.",
  ).nullish(),
});

const Input = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "properties": InputProperties.describe(
    "The properties that are associated with an input. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": InputPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": InputPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "jobName": z.string().describe("Path parameter jobName.").optional(),
  "name": z.string().describe(
    "Name of the streamingjob-input (path parameter inputName).",
  ).optional(),
  "properties": InputPropertiesInput.describe(
    "The properties that are associated with an input. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.StreamAnalytics/streamingjobs/inputs. Registered at `@swamp/azure/streamanalytics/streamingjob-input`. */
export const model = {
  type: "@swamp/azure/streamanalytics/streamingjob-input",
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
        "Microsoft.StreamAnalytics/streamingjobs/inputs as last read from Azure",
      schema: Input,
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
      description: "A streamingjob-input found by list, named from its ARM ID",
      schema: Input,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the streamingjob-input, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the input. Omit this value to always overwrite the current input. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new input to be created, but to prevent updating an existing input. Other values will result in a 412 Pre-condition Failed response.",
        ).optional(),
      }),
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
      description: "Gets details about the specified input.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the streamingjob-input is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing input under an existing streaming job. This can be used to partially update (ie. update one or two properties) an input without affecting the rest the job or input definition.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the input. Omit this value to always overwrite the current input. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an input from the streaming job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List streamingjob-input resources; each is stored as an item named from its ARM ID. Operations: listByStreamingJob.",
      arguments: z.object({
        listOperation: z.enum(["listByStreamingJob"]).default(
          "listByStreamingJob",
        )
          .describe("Which list operation to call"),
        "$select": z.string().describe(
          "The $select OData query parameter. This is a comma-separated list of structural properties to include in the response, or \"*\" to include all properties. By default, all properties are returned except diagnostics. Currently only accepts '*' as a valid value.",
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
    "test": {
      description:
        "Tests whether an input’s datasource is reachable and usable by the Azure Stream Analytics service.",
      arguments: z.object({
        "nameArg": z.string().describe("Resource name").nullish(),
        "propertiesArg": InputPropertiesInput.describe(
          "The properties that are associated with an input. Required on PUT (CreateOrReplace) requests.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["test"], "test", args, true),
    },
  },
};
