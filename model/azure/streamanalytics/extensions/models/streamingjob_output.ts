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

// Auto-generated extension model for @swamp/azure/streamanalytics/streamingjob-output
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StreamAnalytics/streamingjobs/outputs.
 *
 * Gets details about the specified output.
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/outputs/{outputName}",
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/outputs/{outputName}",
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/outputs/{outputName}",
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/outputs/{outputName}",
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/outputs",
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/outputs/{outputName}/test",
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
    "resourceType": "streamingjobs/outputs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/outputs/{outputName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "jobName": "jobName",
      "outputName": "name",
    },
    "knownApiVersions": [
      "2021-10-01-preview",
      "2020-03-01",
      "2017-04-01-preview",
      "2016-03-01",
    ],
    "fieldVersions": [
      [
        "properties.timeWindow",
        "2020-03-01",
        null,
      ],
      [
        "properties.sizeWindow",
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
      [
        "properties.watermarkSettings.maxWatermarkDifferenceAcrossPartitions",
        "2021-10-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const OutputDataSourceInput = z.looseObject({
  "type": z.string().describe(
    "Indicates the type of data source output will be written to. Required on PUT (CreateOrReplace) requests.",
  ),
});

const SerializationInput = z.looseObject({
  "type": z.string().describe(
    "Indicates the type of serialization that the input or output uses. Required on PUT (CreateOrReplace) requests. Known values: Csv, Avro, Json, CustomClr, Parquet, Delta.",
  ),
});

const OutputWatermarkPropertiesInput = z.object({
  "watermarkMode": z.string().describe(
    "The output watermark mode. Known values: None, SendCurrentPartitionWatermark, SendLowestWatermarkAcrossPartitions.",
  ).nullish(),
  "maxWatermarkDifferenceAcrossPartitions": z.string().describe(
    "Describes the maximal delta between the fastest and slowest partitions, so the out of order window that catches all necessary events in downstream jobs is well defined.",
  ).nullish(),
});

const OutputPropertiesInput = z.object({
  "datasource": OutputDataSourceInput.describe(
    "Describes the data source that output will be written to. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "timeWindow": z.string().describe(
    "The time frame for filtering Stream Analytics job outputs.",
  ).nullish(),
  "sizeWindow": z.number().int().describe(
    "The size window to constrain a Stream Analytics output to.",
  ).nullish(),
  "serialization": SerializationInput.describe(
    "Describes how data from an input is serialized or how data is serialized when written to an output. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "watermarkSettings": OutputWatermarkPropertiesInput.describe(
    "Settings which determine whether to send watermarks to downstream.",
  ).nullish(),
});

const RawOutputDatasourcePropertiesCreate: z.ZodType = z.object({
  "payloadUri": z.string().nullish(),
});

const RawOutputDatasourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Raw"),
  "properties": RawOutputDatasourcePropertiesCreate.nullish(),
});

const StorageAccountCreate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "accountKey": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
});

const BlobOutputDataSourcePropertiesCreate: z.ZodType = z.object({
  "storageAccounts": z.array(StorageAccountCreate).nullish(),
  "container": z.string().nullish(),
  "pathPattern": z.string().nullish(),
  "dateFormat": z.string().nullish(),
  "timeFormat": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
  "blobPathPrefix": z.string().nullish(),
  "blobWriteMode": z.string().nullish(),
});

const BlobOutputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Storage/Blob"),
  "properties": BlobOutputDataSourcePropertiesCreate.nullish(),
});

const AzureTableOutputDataSourcePropertiesCreate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "accountKey": z.string().nullish(),
  "table": z.string().nullish(),
  "partitionKey": z.string().nullish(),
  "rowKey": z.string().nullish(),
  "columnsToRemove": z.array(z.string()).nullish(),
  "batchSize": z.number().int().nullish(),
});

const AzureTableOutputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Storage/Table"),
  "properties": AzureTableOutputDataSourcePropertiesCreate.nullish(),
});

const EventHubOutputDataSourcePropertiesCreate: z.ZodType = z.object({
  "serviceBusNamespace": z.string().nullish(),
  "sharedAccessPolicyName": z.string().nullish(),
  "sharedAccessPolicyKey": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
  "eventHubName": z.string().nullish(),
  "partitionCount": z.number().int().nullish(),
  "partitionKey": z.string().nullish(),
  "propertyColumns": z.array(z.string()).nullish(),
});

const EventHubOutputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.ServiceBus/EventHub"),
  "properties": EventHubOutputDataSourcePropertiesCreate.nullish(),
});

const EventHubV2OutputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.EventHub/EventHub"),
  "properties": EventHubOutputDataSourcePropertiesCreate.nullish(),
});

const AzureSqlDatabaseOutputDataSourcePropertiesCreate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "database": z.string().nullish(),
  "user": z.string().nullish(),
  "password": z.string().nullish(),
  "table": z.string().nullish(),
  "maxBatchCount": z.number().nullish(),
  "maxWriterCount": z.number().nullish(),
  "authenticationMode": z.string().nullish(),
});

const AzureSqlDatabaseOutputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Sql/Server/Database"),
  "properties": AzureSqlDatabaseOutputDataSourcePropertiesCreate.nullish(),
});

const AzureSynapseOutputDataSourcePropertiesCreate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "database": z.string().nullish(),
  "table": z.string().nullish(),
  "user": z.string().nullish(),
  "password": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
});

const AzureSynapseOutputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Sql/Server/DataWarehouse"),
  "properties": AzureSynapseOutputDataSourcePropertiesCreate.nullish(),
});

const PostgreSQLOutputDataSourcePropertiesCreate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "database": z.string().nullish(),
  "table": z.string().nullish(),
  "user": z.string().nullish(),
  "password": z.string().nullish(),
  "maxWriterCount": z.number().nullish(),
  "authenticationMode": z.string().nullish(),
});

const PostgreSQLOutputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.DBForPostgreSQL/servers/databases"),
  "properties": PostgreSQLOutputDataSourcePropertiesCreate.nullish(),
});

const DocumentDbOutputDataSourcePropertiesCreate: z.ZodType = z.object({
  "accountId": z.string().nullish(),
  "accountKey": z.string().nullish(),
  "database": z.string().nullish(),
  "collectionNamePattern": z.string().nullish(),
  "partitionKey": z.string().nullish(),
  "documentId": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
});

const DocumentDbOutputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Storage/DocumentDB"),
  "properties": DocumentDbOutputDataSourcePropertiesCreate.nullish(),
});

const AzureFunctionOutputDataSourcePropertiesCreate: z.ZodType = z.object({
  "functionAppName": z.string().nullish(),
  "functionName": z.string().nullish(),
  "apiKey": z.string().nullish(),
  "maxBatchSize": z.number().nullish(),
  "maxBatchCount": z.number().nullish(),
});

const AzureFunctionOutputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.AzureFunction"),
  "properties": AzureFunctionOutputDataSourcePropertiesCreate.nullish(),
});

const ServiceBusQueueOutputDataSourcePropertiesCreate: z.ZodType = z.object({
  "serviceBusNamespace": z.string().nullish(),
  "sharedAccessPolicyName": z.string().nullish(),
  "sharedAccessPolicyKey": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
  "queueName": z.string().nullish(),
  "propertyColumns": z.array(z.string()).nullish(),
  "systemPropertyColumns": z.unknown().nullish(),
});

const ServiceBusQueueOutputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.ServiceBus/Queue"),
  "properties": ServiceBusQueueOutputDataSourcePropertiesCreate.nullish(),
});

const ServiceBusTopicOutputDataSourcePropertiesCreate: z.ZodType = z.object({
  "serviceBusNamespace": z.string().nullish(),
  "sharedAccessPolicyName": z.string().nullish(),
  "sharedAccessPolicyKey": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
  "topicName": z.string().nullish(),
  "propertyColumns": z.array(z.string()).nullish(),
  "systemPropertyColumns": z.record(z.string(), z.string().nullable())
    .nullish(),
});

const ServiceBusTopicOutputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.ServiceBus/Topic"),
  "properties": ServiceBusTopicOutputDataSourcePropertiesCreate.nullish(),
});

const PowerBIOutputDataSourcePropertiesCreate: z.ZodType = z.object({
  "refreshToken": z.string().nullish(),
  "tokenUserPrincipalName": z.string().nullish(),
  "tokenUserDisplayName": z.string().nullish(),
  "dataset": z.string().nullish(),
  "table": z.string().nullish(),
  "groupId": z.string().nullish(),
  "groupName": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
});

const PowerBIOutputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("PowerBI"),
  "properties": PowerBIOutputDataSourcePropertiesCreate.nullish(),
});

const AzureDataLakeStoreOutputDataSourcePropertiesCreate: z.ZodType = z.object({
  "refreshToken": z.string().nullish(),
  "tokenUserPrincipalName": z.string().nullish(),
  "tokenUserDisplayName": z.string().nullish(),
  "accountName": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "filePathPrefix": z.string().nullish(),
  "dateFormat": z.string().nullish(),
  "timeFormat": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
});

const AzureDataLakeStoreOutputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.DataLake/Accounts"),
  "properties": AzureDataLakeStoreOutputDataSourcePropertiesCreate.nullish(),
});

const GatewayMessageBusOutputDataSourcePropertiesCreate: z.ZodType = z.object({
  "topic": z.string().nullish(),
});

const GatewayMessageBusOutputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("GatewayMessageBus"),
  "properties": GatewayMessageBusOutputDataSourcePropertiesCreate.nullish(),
});

const AzureDataExplorerOutputDataSourcePropertiesCreate: z.ZodType = z.object({
  "cluster": z.string().nullish(),
  "database": z.string().nullish(),
  "table": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
});

const AzureDataExplorerOutputDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Kusto/clusters/databases"),
  "properties": AzureDataExplorerOutputDataSourcePropertiesCreate.nullish(),
});

const OutputDataSourceCreate: z.ZodType = z.union([
  RawOutputDatasourceCreate,
  BlobOutputDataSourceCreate,
  AzureTableOutputDataSourceCreate,
  EventHubOutputDataSourceCreate,
  EventHubV2OutputDataSourceCreate,
  AzureSqlDatabaseOutputDataSourceCreate,
  AzureSynapseOutputDataSourceCreate,
  PostgreSQLOutputDataSourceCreate,
  DocumentDbOutputDataSourceCreate,
  AzureFunctionOutputDataSourceCreate,
  ServiceBusQueueOutputDataSourceCreate,
  ServiceBusTopicOutputDataSourceCreate,
  PowerBIOutputDataSourceCreate,
  AzureDataLakeStoreOutputDataSourceCreate,
  GatewayMessageBusOutputDataSourceCreate,
  AzureDataExplorerOutputDataSourceCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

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

const OutputWatermarkPropertiesCreate: z.ZodType = z.object({
  "watermarkMode": z.string().nullish(),
  "maxWatermarkDifferenceAcrossPartitions": z.string().nullish(),
});

const OutputPropertiesCreate: z.ZodType = z.object({
  "datasource": OutputDataSourceCreate.nullish(),
  "timeWindow": z.string().nullish(),
  "sizeWindow": z.number().int().nullish(),
  "serialization": SerializationCreate.nullish(),
  "watermarkSettings": OutputWatermarkPropertiesCreate.nullish(),
});

const RawOutputDatasourcePropertiesUpdate: z.ZodType = z.object({
  "payloadUri": z.string().nullish(),
});

const RawOutputDatasourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Raw"),
  "properties": RawOutputDatasourcePropertiesUpdate.nullish(),
});

const StorageAccountUpdate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "accountKey": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
});

const BlobOutputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "storageAccounts": z.array(StorageAccountUpdate).nullish(),
  "container": z.string().nullish(),
  "pathPattern": z.string().nullish(),
  "dateFormat": z.string().nullish(),
  "timeFormat": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
  "blobPathPrefix": z.string().nullish(),
  "blobWriteMode": z.string().nullish(),
});

const BlobOutputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Storage/Blob"),
  "properties": BlobOutputDataSourcePropertiesUpdate.nullish(),
});

const AzureTableOutputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "accountKey": z.string().nullish(),
  "table": z.string().nullish(),
  "partitionKey": z.string().nullish(),
  "rowKey": z.string().nullish(),
  "columnsToRemove": z.array(z.string()).nullish(),
  "batchSize": z.number().int().nullish(),
});

const AzureTableOutputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Storage/Table"),
  "properties": AzureTableOutputDataSourcePropertiesUpdate.nullish(),
});

const EventHubOutputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "serviceBusNamespace": z.string().nullish(),
  "sharedAccessPolicyName": z.string().nullish(),
  "sharedAccessPolicyKey": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
  "eventHubName": z.string().nullish(),
  "partitionCount": z.number().int().nullish(),
  "partitionKey": z.string().nullish(),
  "propertyColumns": z.array(z.string()).nullish(),
});

const EventHubOutputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.ServiceBus/EventHub"),
  "properties": EventHubOutputDataSourcePropertiesUpdate.nullish(),
});

const EventHubV2OutputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.EventHub/EventHub"),
  "properties": EventHubOutputDataSourcePropertiesUpdate.nullish(),
});

const AzureSqlDatabaseOutputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "database": z.string().nullish(),
  "user": z.string().nullish(),
  "password": z.string().nullish(),
  "table": z.string().nullish(),
  "maxBatchCount": z.number().nullish(),
  "maxWriterCount": z.number().nullish(),
  "authenticationMode": z.string().nullish(),
});

const AzureSqlDatabaseOutputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Sql/Server/Database"),
  "properties": AzureSqlDatabaseOutputDataSourcePropertiesUpdate.nullish(),
});

const AzureSynapseOutputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "database": z.string().nullish(),
  "table": z.string().nullish(),
  "user": z.string().nullish(),
  "password": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
});

const AzureSynapseOutputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Sql/Server/DataWarehouse"),
  "properties": AzureSynapseOutputDataSourcePropertiesUpdate.nullish(),
});

const PostgreSQLOutputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "database": z.string().nullish(),
  "table": z.string().nullish(),
  "user": z.string().nullish(),
  "password": z.string().nullish(),
  "maxWriterCount": z.number().nullish(),
  "authenticationMode": z.string().nullish(),
});

const PostgreSQLOutputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.DBForPostgreSQL/servers/databases"),
  "properties": PostgreSQLOutputDataSourcePropertiesUpdate.nullish(),
});

const DocumentDbOutputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "accountId": z.string().nullish(),
  "accountKey": z.string().nullish(),
  "database": z.string().nullish(),
  "collectionNamePattern": z.string().nullish(),
  "partitionKey": z.string().nullish(),
  "documentId": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
});

const DocumentDbOutputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Storage/DocumentDB"),
  "properties": DocumentDbOutputDataSourcePropertiesUpdate.nullish(),
});

const AzureFunctionOutputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "functionAppName": z.string().nullish(),
  "functionName": z.string().nullish(),
  "apiKey": z.string().nullish(),
  "maxBatchSize": z.number().nullish(),
  "maxBatchCount": z.number().nullish(),
});

const AzureFunctionOutputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.AzureFunction"),
  "properties": AzureFunctionOutputDataSourcePropertiesUpdate.nullish(),
});

const ServiceBusQueueOutputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "serviceBusNamespace": z.string().nullish(),
  "sharedAccessPolicyName": z.string().nullish(),
  "sharedAccessPolicyKey": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
  "queueName": z.string().nullish(),
  "propertyColumns": z.array(z.string()).nullish(),
  "systemPropertyColumns": z.unknown().nullish(),
});

const ServiceBusQueueOutputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.ServiceBus/Queue"),
  "properties": ServiceBusQueueOutputDataSourcePropertiesUpdate.nullish(),
});

const ServiceBusTopicOutputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "serviceBusNamespace": z.string().nullish(),
  "sharedAccessPolicyName": z.string().nullish(),
  "sharedAccessPolicyKey": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
  "topicName": z.string().nullish(),
  "propertyColumns": z.array(z.string()).nullish(),
  "systemPropertyColumns": z.record(z.string(), z.string().nullable())
    .nullish(),
});

const ServiceBusTopicOutputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.ServiceBus/Topic"),
  "properties": ServiceBusTopicOutputDataSourcePropertiesUpdate.nullish(),
});

const PowerBIOutputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "refreshToken": z.string().nullish(),
  "tokenUserPrincipalName": z.string().nullish(),
  "tokenUserDisplayName": z.string().nullish(),
  "dataset": z.string().nullish(),
  "table": z.string().nullish(),
  "groupId": z.string().nullish(),
  "groupName": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
});

const PowerBIOutputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("PowerBI"),
  "properties": PowerBIOutputDataSourcePropertiesUpdate.nullish(),
});

const AzureDataLakeStoreOutputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "refreshToken": z.string().nullish(),
  "tokenUserPrincipalName": z.string().nullish(),
  "tokenUserDisplayName": z.string().nullish(),
  "accountName": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "filePathPrefix": z.string().nullish(),
  "dateFormat": z.string().nullish(),
  "timeFormat": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
});

const AzureDataLakeStoreOutputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.DataLake/Accounts"),
  "properties": AzureDataLakeStoreOutputDataSourcePropertiesUpdate.nullish(),
});

const GatewayMessageBusOutputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "topic": z.string().nullish(),
});

const GatewayMessageBusOutputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("GatewayMessageBus"),
  "properties": GatewayMessageBusOutputDataSourcePropertiesUpdate.nullish(),
});

const AzureDataExplorerOutputDataSourcePropertiesUpdate: z.ZodType = z.object({
  "cluster": z.string().nullish(),
  "database": z.string().nullish(),
  "table": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
});

const AzureDataExplorerOutputDataSourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.Kusto/clusters/databases"),
  "properties": AzureDataExplorerOutputDataSourcePropertiesUpdate.nullish(),
});

const OutputDataSourceUpdate: z.ZodType = z.union([
  RawOutputDatasourceUpdate,
  BlobOutputDataSourceUpdate,
  AzureTableOutputDataSourceUpdate,
  EventHubOutputDataSourceUpdate,
  EventHubV2OutputDataSourceUpdate,
  AzureSqlDatabaseOutputDataSourceUpdate,
  AzureSynapseOutputDataSourceUpdate,
  PostgreSQLOutputDataSourceUpdate,
  DocumentDbOutputDataSourceUpdate,
  AzureFunctionOutputDataSourceUpdate,
  ServiceBusQueueOutputDataSourceUpdate,
  ServiceBusTopicOutputDataSourceUpdate,
  PowerBIOutputDataSourceUpdate,
  AzureDataLakeStoreOutputDataSourceUpdate,
  GatewayMessageBusOutputDataSourceUpdate,
  AzureDataExplorerOutputDataSourceUpdate,
  z.object({
    "type": z.string().nullish(),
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

const OutputWatermarkPropertiesUpdate: z.ZodType = z.object({
  "watermarkMode": z.string().nullish(),
  "maxWatermarkDifferenceAcrossPartitions": z.string().nullish(),
});

const OutputPropertiesUpdate: z.ZodType = z.object({
  "datasource": OutputDataSourceUpdate.nullish(),
  "timeWindow": z.string().nullish(),
  "sizeWindow": z.number().int().nullish(),
  "serialization": SerializationUpdate.nullish(),
  "watermarkSettings": OutputWatermarkPropertiesUpdate.nullish(),
});

const OutputDataSource = z.looseObject({
  "type": z.string().describe(
    "Indicates the type of data source output will be written to. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
});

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

const LastOutputEventTimestamp = z.looseObject({
  "lastOutputEventTime": z.string().describe("The last output event time.")
    .nullish(),
  "lastUpdateTime": z.string().describe(
    "The time that the last update happened.",
  ).nullish(),
});

const OutputWatermarkProperties = z.looseObject({
  "watermarkMode": z.string().describe("The output watermark mode.").nullish(),
  "maxWatermarkDifferenceAcrossPartitions": z.string().describe(
    "Describes the maximal delta between the fastest and slowest partitions, so the out of order window that catches all necessary events in downstream jobs is well defined.",
  ).nullish(),
});

const OutputProperties = z.looseObject({
  "datasource": OutputDataSource.describe(
    "Describes the data source that output will be written to. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "timeWindow": z.string().describe(
    "The time frame for filtering Stream Analytics job outputs.",
  ).nullish(),
  "sizeWindow": z.number().int().describe(
    "The size window to constrain a Stream Analytics output to.",
  ).nullish(),
  "serialization": Serialization.describe(
    "Describes how data from an input is serialized or how data is serialized when written to an output. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "diagnostics": Diagnostics.describe(
    "Describes conditions applicable to the Input, Output, or the job overall, that warrant customer attention.",
  ).nullish(),
  "etag": z.string().describe(
    "The current entity tag for the output. This is an opaque string. You can use it to detect whether the resource has changed between requests. You can also use it in the If-Match or If-None-Match headers for write operations for optimistic concurrency.",
  ).nullish(),
  "lastOutputEventTimestamps": z.array(LastOutputEventTimestamp).describe(
    "A list of the last output event times for each output partition. The index of the array corresponds to the partition number.",
  ).nullish(),
  "watermarkSettings": OutputWatermarkProperties.describe(
    "Settings which determine whether to send watermarks to downstream.",
  ).nullish(),
});

const Output = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "properties": OutputProperties.describe(
    "The properties that are associated with an output. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": OutputPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": OutputPropertiesUpdate.nullish(),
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
    "Name of the streamingjob-output (path parameter outputName).",
  ).optional(),
  "properties": OutputPropertiesInput.describe(
    "The properties that are associated with an output. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.StreamAnalytics/streamingjobs/outputs. Registered at `@swamp/azure/streamanalytics/streamingjob-output`. */
export const model = {
  type: "@swamp/azure/streamanalytics/streamingjob-output",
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
        "Microsoft.StreamAnalytics/streamingjobs/outputs as last read from Azure",
      schema: Output,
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
      description: "A streamingjob-output found by list, named from its ARM ID",
      schema: Output,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the streamingjob-output, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the output. Omit this value to always overwrite the current output. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new output to be created, but to prevent updating an existing output. Other values will result in a 412 Pre-condition Failed response.",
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
      description: "Gets details about the specified output.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the streamingjob-output is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing output under an existing streaming job. This can be used to partially update (ie. update one or two properties) an output without affecting the rest the job or output definition.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the output. Omit this value to always overwrite the current output. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an output from the streaming job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List streamingjob-output resources; each is stored as an item named from its ARM ID. Operations: listByStreamingJob.",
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
        "Tests whether an output’s datasource is reachable and usable by the Azure Stream Analytics service.",
      arguments: z.object({
        "nameArg": z.string().describe("Resource name").nullish(),
        "propertiesArg": OutputPropertiesInput.describe(
          "The properties that are associated with an output. Required on PUT (CreateOrReplace) requests.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["test"], "test", args, true),
    },
  },
};
