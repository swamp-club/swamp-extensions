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

// Auto-generated extension model for @swamp/azure/streamanalytics/streamingjob
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StreamAnalytics/streamingjobs.
 *
 * Gets details about the specified streaming job.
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}",
    "lro": true,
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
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
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}",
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}",
    "lro": true,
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
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StreamAnalytics/streamingjobs",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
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
  "scale": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/scale",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "streamingUnits",
        "wire": "streamingUnits",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-10-01-preview",
      "2020-03-01",
    ],
  },
  "skuList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-10-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/start",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "outputStartMode",
        "wire": "outputStartMode",
      },
      {
        "arg": "outputStartTime",
        "wire": "outputStartTime",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-10-01-preview",
      "2020-03-01",
      "2017-04-01-preview",
      "2016-03-01",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/stop",
    "lro": true,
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StreamAnalytics",
    "resourceType": "streamingjobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "jobName": "name",
    },
    "knownApiVersions": [
      "2021-10-01-preview",
      "2020-03-01",
      "2017-04-01-preview",
      "2016-03-01",
    ],
    "fieldVersions": [
      [
        "sku",
        "2021-10-01-preview",
        null,
      ],
      [
        "sku.name",
        "2021-10-01-preview",
        null,
      ],
      [
        "sku.capacity",
        "2021-10-01-preview",
        null,
      ],
      [
        "properties.sku.capacity",
        "2021-10-01-preview",
        null,
      ],
      [
        "properties.jobType",
        "2020-03-01",
        null,
      ],
      [
        "properties.inputs[].properties.compression",
        "2020-03-01",
        null,
      ],
      [
        "properties.inputs[].properties.compression.type",
        "2020-03-01",
        null,
      ],
      [
        "properties.inputs[].properties.partitionKey",
        "2020-03-01",
        null,
      ],
      [
        "properties.inputs[].properties.watermarkSettings",
        "2021-10-01-preview",
        null,
      ],
      [
        "properties.inputs[].properties.watermarkSettings.watermarkMode",
        "2021-10-01-preview",
        null,
      ],
      [
        "properties.transformation.properties.validStreamingUnits",
        "2020-03-01",
        null,
      ],
      [
        "properties.outputs[].properties.timeWindow",
        "2020-03-01",
        null,
      ],
      [
        "properties.outputs[].properties.sizeWindow",
        "2020-03-01",
        null,
      ],
      [
        "properties.outputs[].properties.watermarkSettings",
        "2021-10-01-preview",
        null,
      ],
      [
        "properties.outputs[].properties.watermarkSettings.watermarkMode",
        "2021-10-01-preview",
        null,
      ],
      [
        "properties.outputs[].properties.watermarkSettings.maxWatermarkDifferenceAcrossPartitions",
        "2021-10-01-preview",
        null,
      ],
      [
        "properties.functions[].properties.properties",
        "2020-03-01",
        null,
      ],
      [
        "properties.functions[].properties.properties.inputs",
        "2020-03-01",
        null,
      ],
      [
        "properties.functions[].properties.properties.inputs[].dataType",
        "2020-03-01",
        null,
      ],
      [
        "properties.functions[].properties.properties.inputs[].isConfigurationParameter",
        "2020-03-01",
        null,
      ],
      [
        "properties.functions[].properties.properties.output",
        "2020-03-01",
        null,
      ],
      [
        "properties.functions[].properties.properties.output.dataType",
        "2020-03-01",
        null,
      ],
      [
        "properties.functions[].properties.properties.binding",
        "2020-03-01",
        null,
      ],
      [
        "properties.functions[].properties.properties.binding.type",
        "2020-03-01",
        null,
      ],
      [
        "properties.jobStorageAccount",
        "2020-03-01",
        null,
      ],
      [
        "properties.jobStorageAccount.accountName",
        "2020-03-01",
        null,
      ],
      [
        "properties.jobStorageAccount.accountKey",
        "2020-03-01",
        null,
      ],
      [
        "properties.jobStorageAccount.authenticationMode",
        "2020-03-01",
        null,
      ],
      [
        "properties.contentStoragePolicy",
        "2020-03-01",
        null,
      ],
      [
        "properties.externals",
        "2017-04-01-preview",
        null,
      ],
      [
        "properties.externals.storageAccount",
        "2017-04-01-preview",
        null,
      ],
      [
        "properties.externals.storageAccount.accountName",
        "2017-04-01-preview",
        null,
      ],
      [
        "properties.externals.storageAccount.accountKey",
        "2017-04-01-preview",
        null,
      ],
      [
        "properties.externals.storageAccount.authenticationMode",
        "2021-10-01-preview",
        null,
      ],
      [
        "properties.externals.container",
        "2017-04-01-preview",
        null,
      ],
      [
        "properties.externals.path",
        "2017-04-01-preview",
        null,
      ],
      [
        "properties.externals.refreshConfiguration",
        "2021-10-01-preview",
        null,
      ],
      [
        "properties.externals.refreshConfiguration.pathPattern",
        "2021-10-01-preview",
        null,
      ],
      [
        "properties.externals.refreshConfiguration.dateFormat",
        "2021-10-01-preview",
        null,
      ],
      [
        "properties.externals.refreshConfiguration.timeFormat",
        "2021-10-01-preview",
        null,
      ],
      [
        "properties.externals.refreshConfiguration.refreshInterval",
        "2021-10-01-preview",
        null,
      ],
      [
        "properties.externals.refreshConfiguration.refreshType",
        "2021-10-01-preview",
        null,
      ],
      [
        "properties.cluster",
        "2020-03-01",
        null,
      ],
      [
        "properties.cluster.id",
        "2020-03-01",
        null,
      ],
      [
        "identity",
        "2020-03-01",
        null,
      ],
      [
        "identity.type",
        "2020-03-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-10-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Required on PUT (CreateOrReplace) requests. Known values: Standard.",
  ).nullish(),
  "capacity": z.number().int().describe("The capacity of the SKU.").nullish(),
});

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

const InputInput = z.object({
  "name": z.string().describe("Resource name").nullish(),
  "properties": InputPropertiesInput.describe(
    "The properties that are associated with an input. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
});

const TransformationPropertiesInput = z.object({
  "streamingUnits": z.number().int().describe(
    "Specifies the number of streaming units that the streaming job uses.",
  ).nullish(),
  "validStreamingUnits": z.array(z.number().int()).describe(
    "Specifies the valid streaming units a streaming job can scale to.",
  ).nullish(),
  "query": z.string().describe(
    "Specifies the query that will be run in the streaming job. You can learn more about the Stream Analytics Query Language (SAQL) here: https://msdn.microsoft.com/library/azure/dn834998 . Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
});

const TransformationInput = z.object({
  "name": z.string().describe("Resource name").nullish(),
  "properties": TransformationPropertiesInput.describe(
    "The properties that are associated with a transformation. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
});

const OutputDataSourceInput = z.looseObject({
  "type": z.string().describe(
    "Indicates the type of data source output will be written to. Required on PUT (CreateOrReplace) requests.",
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

const OutputInput = z.object({
  "name": z.string().describe("Resource name").nullish(),
  "properties": OutputPropertiesInput.describe(
    "The properties that are associated with an output. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
});

const FunctionInputInput = z.object({
  "dataType": z.string().describe(
    "The (Azure Stream Analytics supported) data type of the function input parameter. A list of valid Azure Stream Analytics data types are described at https://msdn.microsoft.com/en-us/library/azure/dn835065.aspx",
  ).nullish(),
  "isConfigurationParameter": z.boolean().describe(
    "A flag indicating if the parameter is a configuration parameter. True if this input parameter is expected to be a constant. Default is false.",
  ).nullish(),
});

const FunctionOutputInput = z.object({
  "dataType": z.string().describe(
    "The (Azure Stream Analytics supported) data type of the function output. A list of valid Azure Stream Analytics data types are described at https://msdn.microsoft.com/en-us/library/azure/dn835065.aspx",
  ).nullish(),
});

const FunctionBindingInput = z.looseObject({
  "type": z.string().describe("Indicates the function binding type."),
});

const FunctionConfigurationInput = z.object({
  "inputs": z.array(FunctionInputInput).nullish(),
  "output": FunctionOutputInput.describe("Describes the output of a function.")
    .nullish(),
  "binding": FunctionBindingInput.describe(
    "The physical binding of the function. For example, in the Azure Machine Learning web service’s case, this describes the endpoint.",
  ).nullish(),
});

const FunctionPropertiesInput = z.looseObject({
  "type": z.string().describe("Indicates the type of function."),
  "properties": FunctionConfigurationInput.nullish(),
});

const FunctionSchemaInput = z.object({
  "name": z.string().describe("Resource name").nullish(),
  "properties": FunctionPropertiesInput.describe(
    "The properties that are associated with a function.",
  ).nullish(),
});

const JobStorageAccountInput = z.object({
  "accountName": z.string().describe(
    "The name of the Azure Storage account. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "accountKey": z.string().meta({ sensitive: true }).describe(
    "The account key for the Azure Storage account. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "authenticationMode": z.string().describe(
    "Authentication Mode. Known values: Msi, UserToken, ConnectionString.",
  ).nullish(),
});

const StorageAccountInput = z.object({
  "accountName": z.string().describe(
    "The name of the Azure Storage account. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "accountKey": z.string().meta({ sensitive: true }).describe(
    "The account key for the Azure Storage account. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "authenticationMode": z.string().describe(
    "Authentication Mode. Known values: Msi, UserToken, ConnectionString.",
  ).nullish(),
});

const RefreshConfigurationInput = z.object({
  "pathPattern": z.string().describe(
    "The blob path pattern. Not a regular expression. It represents a pattern against which blob names will be matched to determine whether or not they should be included as input or output to the job. See https://docs.microsoft.com/en-us/rest/api/streamanalytics/stream-analytics-input or https://docs.microsoft.com/en-us/rest/api/streamanalytics/stream-analytics-output for a more detailed explanation and example.",
  ).nullish(),
  "dateFormat": z.string().describe(
    "The date format. Wherever {date} appears in pathPattern, the value of this property is used as the date format instead.",
  ).nullish(),
  "timeFormat": z.string().describe(
    "The time format. Wherever {time} appears in pathPattern, the value of this property is used as the time format instead.",
  ).nullish(),
  "refreshInterval": z.string().describe("The refresh interval.").nullish(),
  "refreshType": z.string().describe(
    "This property indicates which data refresh option to use, Blocking or Nonblocking. Known values: Blocking, Nonblocking.",
  ).nullish(),
});

const ExternalInput = z.object({
  "storageAccount": StorageAccountInput.describe(
    "The properties that are associated with an Azure Storage account",
  ).nullish(),
  "container": z.string().describe("The UserCustomCode container.").nullish(),
  "path": z.string().describe("The UserCustomCode path.").nullish(),
  "refreshConfiguration": RefreshConfigurationInput.describe(
    "The refresh parameters for any/all updatable user defined functions present in the job config.",
  ).nullish(),
});

const ClusterInfoInput = z.object({
  "id": z.string().describe("The resource id of cluster.").nullish(),
});

const StreamingJobPropertiesInput = z.object({
  "sku": SkuInput.describe(
    "Describes the SKU of the streaming job. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "jobType": z.string().describe(
    "Describes the type of the job. Valid modes are `Cloud` and 'Edge'. Known values: Cloud, Edge.",
  ).nullish(),
  "outputStartMode": z.string().describe(
    "This property should only be utilized when it is desired that the job be started immediately upon creation. Value may be JobStartTime, CustomTime, or LastOutputEventTime to indicate whether the starting point of the output event stream should start whenever the job is started, start at a custom user time stamp specified via the outputStartTime property, or start from the last event output time. Known values: JobStartTime, CustomTime, LastOutputEventTime.",
  ).nullish(),
  "outputStartTime": z.string().describe(
    "Value is either an ISO-8601 formatted time stamp that indicates the starting point of the output event stream, or null to indicate that the output event stream will start whenever the streaming job is started. This property must have a value if outputStartMode is set to CustomTime.",
  ).nullish(),
  "eventsOutOfOrderPolicy": z.string().describe(
    "Indicates the policy to apply to events that arrive out of order in the input event stream. Known values: Adjust, Drop.",
  ).nullish(),
  "outputErrorPolicy": z.string().describe(
    "Indicates the policy to apply to events that arrive at the output and cannot be written to the external storage due to being malformed (missing column values, column values of wrong type or size). Known values: Stop, Drop.",
  ).nullish(),
  "eventsOutOfOrderMaxDelayInSeconds": z.number().int().describe(
    "The maximum tolerable delay in seconds where out-of-order events can be adjusted to be back in order.",
  ).nullish(),
  "eventsLateArrivalMaxDelayInSeconds": z.number().int().describe(
    "The maximum tolerable delay in seconds where events arriving late could be included.  Supported range is -1 to 1814399 (20.23:59:59 days) and -1 is used to specify wait indefinitely. If the property is absent, it is interpreted to have a value of -1.",
  ).nullish(),
  "dataLocale": z.string().describe(
    "The data locale of the stream analytics job. Value should be the name of a supported .NET Culture from the set https://msdn.microsoft.com/en-us/library/system.globalization.culturetypes(v=vs.110).aspx. Defaults to 'en-US' if none specified.",
  ).nullish(),
  "compatibilityLevel": z.string().describe(
    "Controls certain runtime behaviors of the streaming job. Known values: 1.0, 1.2.",
  ).nullish(),
  "inputs": z.array(InputInput).describe(
    "A list of one or more inputs to the streaming job. The name property for each input is required when specifying this property in a PUT request. This property cannot be modify via a PATCH operation. You must use the PATCH API available for the individual input.",
  ).nullish(),
  "transformation": TransformationInput.describe(
    "Indicates the query and the number of streaming units to use for the streaming job. The name property of the transformation is required when specifying this property in a PUT request. This property cannot be modify via a PATCH operation. You must use the PATCH API available for the individual transformation.",
  ).nullish(),
  "outputs": z.array(OutputInput).describe(
    "A list of one or more outputs for the streaming job. The name property for each output is required when specifying this property in a PUT request. This property cannot be modify via a PATCH operation. You must use the PATCH API available for the individual output.",
  ).nullish(),
  "functions": z.array(FunctionSchemaInput).describe(
    "A list of one or more functions for the streaming job. The name property for each function is required when specifying this property in a PUT request. This property cannot be modify via a PATCH operation. You must use the PATCH API available for the individual transformation.",
  ).nullish(),
  "jobStorageAccount": JobStorageAccountInput.describe(
    "The properties that are associated with an Azure Storage account with MSI",
  ).nullish(),
  "contentStoragePolicy": z.string().describe(
    "Valid values are JobStorageAccount and SystemAccount. If set to JobStorageAccount, this requires the user to also specify jobStorageAccount property. . Known values: SystemAccount, JobStorageAccount.",
  ).nullish(),
  "externals": ExternalInput.describe(
    "The storage account where the custom code artifacts are located.",
  ).nullish(),
  "cluster": ClusterInfoInput.describe(
    "The cluster which streaming jobs will run on.",
  ).nullish(),
});

const IdentityInput = z.object({
  "type": z.string().describe(
    "The type of identity, can be SystemAssigned or UserAssigned.",
  ).nullish(),
  "userAssignedIdentities": z.record(z.string(), z.unknown().nullable())
    .describe(
      "The user assigned identities associated with the streaming job resource.",
    ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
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

const InputCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": InputPropertiesCreate.nullish(),
});

const TransformationPropertiesCreate: z.ZodType = z.object({
  "streamingUnits": z.number().int().nullish(),
  "validStreamingUnits": z.array(z.number().int()).nullish(),
  "query": z.string().nullish(),
});

const TransformationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": TransformationPropertiesCreate.nullish(),
});

const RawOutputDatasourcePropertiesCreate: z.ZodType = z.object({
  "payloadUri": z.string().nullish(),
});

const RawOutputDatasourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Raw"),
  "properties": RawOutputDatasourcePropertiesCreate.nullish(),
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

const OutputCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": OutputPropertiesCreate.nullish(),
});

const FunctionInputCreate: z.ZodType = z.object({
  "dataType": z.string().nullish(),
  "isConfigurationParameter": z.boolean().nullish(),
});

const FunctionOutputCreate: z.ZodType = z.object({
  "dataType": z.string().nullish(),
});

const AzureMachineLearningStudioInputColumnCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataType": z.string().nullish(),
  "mapTo": z.number().int().nullish(),
});

const AzureMachineLearningStudioInputsCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "columnNames": z.array(AzureMachineLearningStudioInputColumnCreate).nullish(),
});

const AzureMachineLearningStudioOutputColumnCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataType": z.string().nullish(),
});

const AzureMachineLearningStudioFunctionBindingPropertiesCreate: z.ZodType = z
  .object({
    "endpoint": z.string().nullish(),
    "apiKey": z.string().nullish(),
    "inputs": AzureMachineLearningStudioInputsCreate.nullish(),
    "outputs": z.array(AzureMachineLearningStudioOutputColumnCreate).nullish(),
    "batchSize": z.number().int().nullish(),
  });

const AzureMachineLearningStudioFunctionBindingCreate: z.ZodType = z
  .looseObject({
    "type": z.literal("Microsoft.MachineLearning/WebService"),
    "properties": AzureMachineLearningStudioFunctionBindingPropertiesCreate
      .nullish(),
  });

const JavaScriptFunctionBindingPropertiesCreate: z.ZodType = z.object({
  "script": z.string().nullish(),
});

const JavaScriptFunctionBindingCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.StreamAnalytics/JavascriptUdf"),
  "properties": JavaScriptFunctionBindingPropertiesCreate.nullish(),
});

const CSharpFunctionBindingPropertiesCreate: z.ZodType = z.object({
  "dllPath": z.string().nullish(),
  "class": z.string().nullish(),
  "method": z.string().nullish(),
  "updateMode": z.string().nullish(),
});

const CSharpFunctionBindingCreate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.StreamAnalytics/CLRUdf"),
  "properties": CSharpFunctionBindingPropertiesCreate.nullish(),
});

const AzureMachineLearningServiceInputColumnCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataType": z.string().nullish(),
  "mapTo": z.number().int().nullish(),
});

const AzureMachineLearningServiceOutputColumnCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataType": z.string().nullish(),
  "mapTo": z.number().int().nullish(),
});

const AzureMachineLearningServiceFunctionBindingPropertiesCreate: z.ZodType = z
  .object({
    "endpoint": z.string().nullish(),
    "apiKey": z.string().nullish(),
    "inputs": z.array(AzureMachineLearningServiceInputColumnCreate).nullish(),
    "outputs": z.array(AzureMachineLearningServiceOutputColumnCreate).nullish(),
    "batchSize": z.number().int().nullish(),
    "numberOfParallelRequests": z.number().int().nullish(),
    "inputRequestName": z.string().nullish(),
    "outputResponseName": z.string().nullish(),
  });

const AzureMachineLearningServiceFunctionBindingCreate: z.ZodType = z
  .looseObject({
    "type": z.literal("Microsoft.MachineLearningServices"),
    "properties": AzureMachineLearningServiceFunctionBindingPropertiesCreate
      .nullish(),
  });

const FunctionBindingCreate: z.ZodType = z.union([
  AzureMachineLearningStudioFunctionBindingCreate,
  JavaScriptFunctionBindingCreate,
  CSharpFunctionBindingCreate,
  AzureMachineLearningServiceFunctionBindingCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const FunctionConfigurationCreate: z.ZodType = z.object({
  "inputs": z.array(FunctionInputCreate).nullish(),
  "output": FunctionOutputCreate.nullish(),
  "binding": FunctionBindingCreate.nullish(),
});

const ScalarFunctionPropertiesCreate: z.ZodType = z.preprocess(
  dropKeys(["etag"]),
  z.looseObject({
    "type": z.literal("Scalar"),
    "properties": FunctionConfigurationCreate.nullish(),
  }),
);

const AggregateFunctionPropertiesCreate: z.ZodType = z.preprocess(
  dropKeys(["etag"]),
  z.looseObject({
    "type": z.literal("Aggregate"),
    "properties": FunctionConfigurationCreate.nullish(),
  }),
);

const FunctionPropertiesCreate: z.ZodType = z.union([
  ScalarFunctionPropertiesCreate,
  AggregateFunctionPropertiesCreate,
  z.object({
    "type": z.string().nullish(),
    "properties": FunctionConfigurationCreate.nullish(),
  }),
]);

const FunctionSchemaCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": FunctionPropertiesCreate.nullish(),
});

const JobStorageAccountCreate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "accountKey": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
});

const RefreshConfigurationCreate: z.ZodType = z.object({
  "pathPattern": z.string().nullish(),
  "dateFormat": z.string().nullish(),
  "timeFormat": z.string().nullish(),
  "refreshInterval": z.string().nullish(),
  "refreshType": z.string().nullish(),
});

const ExternalCreate: z.ZodType = z.object({
  "storageAccount": StorageAccountCreate.nullish(),
  "container": z.string().nullish(),
  "path": z.string().nullish(),
  "refreshConfiguration": RefreshConfigurationCreate.nullish(),
});

const ClusterInfoCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const StreamingJobPropertiesCreate: z.ZodType = z.object({
  "sku": SkuCreate.nullish(),
  "jobType": z.string().nullish(),
  "outputStartMode": z.string().nullish(),
  "outputStartTime": z.string().nullish(),
  "eventsOutOfOrderPolicy": z.string().nullish(),
  "outputErrorPolicy": z.string().nullish(),
  "eventsOutOfOrderMaxDelayInSeconds": z.number().int().nullish(),
  "eventsLateArrivalMaxDelayInSeconds": z.number().int().nullish(),
  "dataLocale": z.string().nullish(),
  "compatibilityLevel": z.string().nullish(),
  "inputs": z.array(InputCreate).nullish(),
  "transformation": TransformationCreate.nullish(),
  "outputs": z.array(OutputCreate).nullish(),
  "functions": z.array(FunctionSchemaCreate).nullish(),
  "jobStorageAccount": JobStorageAccountCreate.nullish(),
  "contentStoragePolicy": z.string().nullish(),
  "externals": ExternalCreate.nullish(),
  "cluster": ClusterInfoCreate.nullish(),
});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(z.string(), z.unknown().nullable())
    .nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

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

const InputUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": InputPropertiesUpdate.nullish(),
});

const TransformationPropertiesUpdate: z.ZodType = z.object({
  "streamingUnits": z.number().int().nullish(),
  "validStreamingUnits": z.array(z.number().int()).nullish(),
  "query": z.string().nullish(),
});

const TransformationUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": TransformationPropertiesUpdate.nullish(),
});

const RawOutputDatasourcePropertiesUpdate: z.ZodType = z.object({
  "payloadUri": z.string().nullish(),
});

const RawOutputDatasourceUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Raw"),
  "properties": RawOutputDatasourcePropertiesUpdate.nullish(),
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

const OutputUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": OutputPropertiesUpdate.nullish(),
});

const FunctionInputUpdate: z.ZodType = z.object({
  "dataType": z.string().nullish(),
  "isConfigurationParameter": z.boolean().nullish(),
});

const FunctionOutputUpdate: z.ZodType = z.object({
  "dataType": z.string().nullish(),
});

const AzureMachineLearningStudioInputColumnUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataType": z.string().nullish(),
  "mapTo": z.number().int().nullish(),
});

const AzureMachineLearningStudioInputsUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "columnNames": z.array(AzureMachineLearningStudioInputColumnUpdate).nullish(),
});

const AzureMachineLearningStudioOutputColumnUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataType": z.string().nullish(),
});

const AzureMachineLearningStudioFunctionBindingPropertiesUpdate: z.ZodType = z
  .object({
    "endpoint": z.string().nullish(),
    "apiKey": z.string().nullish(),
    "inputs": AzureMachineLearningStudioInputsUpdate.nullish(),
    "outputs": z.array(AzureMachineLearningStudioOutputColumnUpdate).nullish(),
    "batchSize": z.number().int().nullish(),
  });

const AzureMachineLearningStudioFunctionBindingUpdate: z.ZodType = z
  .looseObject({
    "type": z.literal("Microsoft.MachineLearning/WebService"),
    "properties": AzureMachineLearningStudioFunctionBindingPropertiesUpdate
      .nullish(),
  });

const JavaScriptFunctionBindingPropertiesUpdate: z.ZodType = z.object({
  "script": z.string().nullish(),
});

const JavaScriptFunctionBindingUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.StreamAnalytics/JavascriptUdf"),
  "properties": JavaScriptFunctionBindingPropertiesUpdate.nullish(),
});

const CSharpFunctionBindingPropertiesUpdate: z.ZodType = z.object({
  "dllPath": z.string().nullish(),
  "class": z.string().nullish(),
  "method": z.string().nullish(),
  "updateMode": z.string().nullish(),
});

const CSharpFunctionBindingUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Microsoft.StreamAnalytics/CLRUdf"),
  "properties": CSharpFunctionBindingPropertiesUpdate.nullish(),
});

const AzureMachineLearningServiceInputColumnUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataType": z.string().nullish(),
  "mapTo": z.number().int().nullish(),
});

const AzureMachineLearningServiceOutputColumnUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataType": z.string().nullish(),
  "mapTo": z.number().int().nullish(),
});

const AzureMachineLearningServiceFunctionBindingPropertiesUpdate: z.ZodType = z
  .object({
    "endpoint": z.string().nullish(),
    "apiKey": z.string().nullish(),
    "inputs": z.array(AzureMachineLearningServiceInputColumnUpdate).nullish(),
    "outputs": z.array(AzureMachineLearningServiceOutputColumnUpdate).nullish(),
    "batchSize": z.number().int().nullish(),
    "numberOfParallelRequests": z.number().int().nullish(),
    "inputRequestName": z.string().nullish(),
    "outputResponseName": z.string().nullish(),
  });

const AzureMachineLearningServiceFunctionBindingUpdate: z.ZodType = z
  .looseObject({
    "type": z.literal("Microsoft.MachineLearningServices"),
    "properties": AzureMachineLearningServiceFunctionBindingPropertiesUpdate
      .nullish(),
  });

const FunctionBindingUpdate: z.ZodType = z.union([
  AzureMachineLearningStudioFunctionBindingUpdate,
  JavaScriptFunctionBindingUpdate,
  CSharpFunctionBindingUpdate,
  AzureMachineLearningServiceFunctionBindingUpdate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const FunctionConfigurationUpdate: z.ZodType = z.object({
  "inputs": z.array(FunctionInputUpdate).nullish(),
  "output": FunctionOutputUpdate.nullish(),
  "binding": FunctionBindingUpdate.nullish(),
});

const ScalarFunctionPropertiesUpdate: z.ZodType = z.preprocess(
  dropKeys(["etag"]),
  z.looseObject({
    "type": z.literal("Scalar"),
    "properties": FunctionConfigurationUpdate.nullish(),
  }),
);

const AggregateFunctionPropertiesUpdate: z.ZodType = z.preprocess(
  dropKeys(["etag"]),
  z.looseObject({
    "type": z.literal("Aggregate"),
    "properties": FunctionConfigurationUpdate.nullish(),
  }),
);

const FunctionPropertiesUpdate: z.ZodType = z.union([
  ScalarFunctionPropertiesUpdate,
  AggregateFunctionPropertiesUpdate,
  z.object({
    "type": z.string().nullish(),
    "properties": FunctionConfigurationUpdate.nullish(),
  }),
]);

const FunctionSchemaUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": FunctionPropertiesUpdate.nullish(),
});

const JobStorageAccountUpdate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "accountKey": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
});

const RefreshConfigurationUpdate: z.ZodType = z.object({
  "pathPattern": z.string().nullish(),
  "dateFormat": z.string().nullish(),
  "timeFormat": z.string().nullish(),
  "refreshInterval": z.string().nullish(),
  "refreshType": z.string().nullish(),
});

const ExternalUpdate: z.ZodType = z.object({
  "storageAccount": StorageAccountUpdate.nullish(),
  "container": z.string().nullish(),
  "path": z.string().nullish(),
  "refreshConfiguration": RefreshConfigurationUpdate.nullish(),
});

const ClusterInfoUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const StreamingJobPropertiesUpdate: z.ZodType = z.object({
  "sku": SkuUpdate.nullish(),
  "jobType": z.string().nullish(),
  "outputStartMode": z.string().nullish(),
  "outputStartTime": z.string().nullish(),
  "eventsOutOfOrderPolicy": z.string().nullish(),
  "outputErrorPolicy": z.string().nullish(),
  "eventsOutOfOrderMaxDelayInSeconds": z.number().int().nullish(),
  "eventsLateArrivalMaxDelayInSeconds": z.number().int().nullish(),
  "dataLocale": z.string().nullish(),
  "compatibilityLevel": z.string().nullish(),
  "inputs": z.array(InputUpdate).nullish(),
  "transformation": TransformationUpdate.nullish(),
  "outputs": z.array(OutputUpdate).nullish(),
  "functions": z.array(FunctionSchemaUpdate).nullish(),
  "jobStorageAccount": JobStorageAccountUpdate.nullish(),
  "contentStoragePolicy": z.string().nullish(),
  "externals": ExternalUpdate.nullish(),
  "cluster": ClusterInfoUpdate.nullish(),
});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(z.string(), z.unknown().nullable())
    .nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "capacity": z.number().int().describe("The capacity of the SKU.").nullish(),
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

const TransformationProperties = z.looseObject({
  "streamingUnits": z.number().int().describe(
    "Specifies the number of streaming units that the streaming job uses.",
  ).nullish(),
  "validStreamingUnits": z.array(z.number().int()).describe(
    "Specifies the valid streaming units a streaming job can scale to.",
  ).nullish(),
  "query": z.string().describe(
    "Specifies the query that will be run in the streaming job. You can learn more about the Stream Analytics Query Language (SAQL) here: https://msdn.microsoft.com/library/azure/dn834998 . Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "etag": z.string().describe(
    "The current entity tag for the transformation. This is an opaque string. You can use it to detect whether the resource has changed between requests. You can also use it in the If-Match or If-None-Match headers for write operations for optimistic concurrency.",
  ).nullish(),
});

const Transformation = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "properties": TransformationProperties.describe(
    "The properties that are associated with a transformation. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
});

const OutputDataSource = z.looseObject({
  "type": z.string().describe(
    "Indicates the type of data source output will be written to. Required on PUT (CreateOrReplace) requests.",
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

const FunctionInput = z.looseObject({
  "dataType": z.string().describe(
    "The (Azure Stream Analytics supported) data type of the function input parameter. A list of valid Azure Stream Analytics data types are described at https://msdn.microsoft.com/en-us/library/azure/dn835065.aspx",
  ).nullish(),
  "isConfigurationParameter": z.boolean().describe(
    "A flag indicating if the parameter is a configuration parameter. True if this input parameter is expected to be a constant. Default is false.",
  ).nullish(),
});

const FunctionOutput = z.looseObject({
  "dataType": z.string().describe(
    "The (Azure Stream Analytics supported) data type of the function output. A list of valid Azure Stream Analytics data types are described at https://msdn.microsoft.com/en-us/library/azure/dn835065.aspx",
  ).nullish(),
});

const FunctionBinding = z.looseObject({
  "type": z.string().describe("Indicates the function binding type.").nullish(),
});

const FunctionConfiguration = z.looseObject({
  "inputs": z.array(FunctionInput).nullish(),
  "output": FunctionOutput.describe("Describes the output of a function.")
    .nullish(),
  "binding": FunctionBinding.describe(
    "The physical binding of the function. For example, in the Azure Machine Learning web service’s case, this describes the endpoint.",
  ).nullish(),
});

const FunctionProperties = z.looseObject({
  "type": z.string().describe("Indicates the type of function.").nullish(),
  "etag": z.string().describe(
    "The current entity tag for the function. This is an opaque string. You can use it to detect whether the resource has changed between requests. You can also use it in the If-Match or If-None-Match headers for write operations for optimistic concurrency.",
  ).nullish(),
  "properties": FunctionConfiguration.nullish(),
});

const FunctionSchema = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "properties": FunctionProperties.describe(
    "The properties that are associated with a function.",
  ).nullish(),
});

const JobStorageAccount = z.looseObject({
  "accountName": z.string().describe(
    "The name of the Azure Storage account. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "accountKey": z.string().meta({ sensitive: true }).describe(
    "The account key for the Azure Storage account. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "authenticationMode": z.string().describe("Authentication Mode.").nullish(),
});

const StorageAccount = z.looseObject({
  "accountName": z.string().describe(
    "The name of the Azure Storage account. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "accountKey": z.string().meta({ sensitive: true }).describe(
    "The account key for the Azure Storage account. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "authenticationMode": z.string().describe("Authentication Mode.").nullish(),
});

const RefreshConfiguration = z.looseObject({
  "pathPattern": z.string().describe(
    "The blob path pattern. Not a regular expression. It represents a pattern against which blob names will be matched to determine whether or not they should be included as input or output to the job. See https://docs.microsoft.com/en-us/rest/api/streamanalytics/stream-analytics-input or https://docs.microsoft.com/en-us/rest/api/streamanalytics/stream-analytics-output for a more detailed explanation and example.",
  ).nullish(),
  "dateFormat": z.string().describe(
    "The date format. Wherever {date} appears in pathPattern, the value of this property is used as the date format instead.",
  ).nullish(),
  "timeFormat": z.string().describe(
    "The time format. Wherever {time} appears in pathPattern, the value of this property is used as the time format instead.",
  ).nullish(),
  "refreshInterval": z.string().describe("The refresh interval.").nullish(),
  "refreshType": z.string().describe(
    "This property indicates which data refresh option to use, Blocking or Nonblocking.",
  ).nullish(),
});

const External = z.looseObject({
  "storageAccount": StorageAccount.describe(
    "The properties that are associated with an Azure Storage account",
  ).nullish(),
  "container": z.string().describe("The UserCustomCode container.").nullish(),
  "path": z.string().describe("The UserCustomCode path.").nullish(),
  "refreshConfiguration": RefreshConfiguration.describe(
    "The refresh parameters for any/all updatable user defined functions present in the job config.",
  ).nullish(),
});

const ClusterInfo = z.looseObject({
  "id": z.string().describe("The resource id of cluster.").nullish(),
});

const StreamingJobProperties = z.looseObject({
  "sku": Sku.describe(
    "Describes the SKU of the streaming job. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "jobId": z.string().describe(
    "A GUID uniquely identifying the streaming job. This GUID is generated upon creation of the streaming job.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Describes the provisioning status of the streaming job.",
  ).nullish(),
  "jobState": z.string().describe("Describes the state of the streaming job.")
    .nullish(),
  "jobType": z.string().describe(
    "Describes the type of the job. Valid modes are `Cloud` and 'Edge'.",
  ).nullish(),
  "outputStartMode": z.string().describe(
    "This property should only be utilized when it is desired that the job be started immediately upon creation. Value may be JobStartTime, CustomTime, or LastOutputEventTime to indicate whether the starting point of the output event stream should start whenever the job is started, start at a custom user time stamp specified via the outputStartTime property, or start from the last event output time.",
  ).nullish(),
  "outputStartTime": z.string().describe(
    "Value is either an ISO-8601 formatted time stamp that indicates the starting point of the output event stream, or null to indicate that the output event stream will start whenever the streaming job is started. This property must have a value if outputStartMode is set to CustomTime.",
  ).nullish(),
  "lastOutputEventTime": z.string().describe(
    "Value is either an ISO-8601 formatted timestamp indicating the last output event time of the streaming job or null indicating that output has not yet been produced. In case of multiple outputs or multiple streams, this shows the latest value in that set.",
  ).nullish(),
  "eventsOutOfOrderPolicy": z.string().describe(
    "Indicates the policy to apply to events that arrive out of order in the input event stream.",
  ).nullish(),
  "outputErrorPolicy": z.string().describe(
    "Indicates the policy to apply to events that arrive at the output and cannot be written to the external storage due to being malformed (missing column values, column values of wrong type or size).",
  ).nullish(),
  "eventsOutOfOrderMaxDelayInSeconds": z.number().int().describe(
    "The maximum tolerable delay in seconds where out-of-order events can be adjusted to be back in order.",
  ).nullish(),
  "eventsLateArrivalMaxDelayInSeconds": z.number().int().describe(
    "The maximum tolerable delay in seconds where events arriving late could be included.  Supported range is -1 to 1814399 (20.23:59:59 days) and -1 is used to specify wait indefinitely. If the property is absent, it is interpreted to have a value of -1.",
  ).nullish(),
  "dataLocale": z.string().describe(
    "The data locale of the stream analytics job. Value should be the name of a supported .NET Culture from the set https://msdn.microsoft.com/en-us/library/system.globalization.culturetypes(v=vs.110).aspx. Defaults to 'en-US' if none specified.",
  ).nullish(),
  "compatibilityLevel": z.string().describe(
    "Controls certain runtime behaviors of the streaming job.",
  ).nullish(),
  "createdDate": z.string().describe(
    "Value is an ISO-8601 formatted UTC timestamp indicating when the streaming job was created.",
  ).nullish(),
  "inputs": z.array(Input).describe(
    "A list of one or more inputs to the streaming job. The name property for each input is required when specifying this property in a PUT request. This property cannot be modify via a PATCH operation. You must use the PATCH API available for the individual input.",
  ).nullish(),
  "transformation": Transformation.describe(
    "Indicates the query and the number of streaming units to use for the streaming job. The name property of the transformation is required when specifying this property in a PUT request. This property cannot be modify via a PATCH operation. You must use the PATCH API available for the individual transformation.",
  ).nullish(),
  "outputs": z.array(Output).describe(
    "A list of one or more outputs for the streaming job. The name property for each output is required when specifying this property in a PUT request. This property cannot be modify via a PATCH operation. You must use the PATCH API available for the individual output.",
  ).nullish(),
  "functions": z.array(FunctionSchema).describe(
    "A list of one or more functions for the streaming job. The name property for each function is required when specifying this property in a PUT request. This property cannot be modify via a PATCH operation. You must use the PATCH API available for the individual transformation.",
  ).nullish(),
  "etag": z.string().describe(
    "The current entity tag for the streaming job. This is an opaque string. You can use it to detect whether the resource has changed between requests. You can also use it in the If-Match or If-None-Match headers for write operations for optimistic concurrency.",
  ).nullish(),
  "jobStorageAccount": JobStorageAccount.describe(
    "The properties that are associated with an Azure Storage account with MSI",
  ).nullish(),
  "contentStoragePolicy": z.string().describe(
    "Valid values are JobStorageAccount and SystemAccount. If set to JobStorageAccount, this requires the user to also specify jobStorageAccount property. .",
  ).nullish(),
  "externals": External.describe(
    "The storage account where the custom code artifacts are located.",
  ).nullish(),
  "cluster": ClusterInfo.describe(
    "The cluster which streaming jobs will run on.",
  ).nullish(),
});

const Identity = z.looseObject({
  "tenantId": z.string().describe("The tenantId of the identity.").nullish(),
  "principalId": z.string().describe("The principalId of the identity.")
    .nullish(),
  "type": z.string().describe(
    "The type of identity, can be SystemAssigned or UserAssigned.",
  ).nullish(),
  "userAssignedIdentities": z.record(z.string(), z.unknown().nullable())
    .describe(
      "The user assigned identities associated with the streaming job resource.",
    ).nullish(),
});

const StreamingJob = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource Id for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    "The type of the resource. Ex- Microsoft.Compute/virtualMachines or Microsoft.Storage/storageAccounts.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "sku": Sku.describe(
    "Describes the SKU of the streaming job. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "properties": StreamingJobProperties.describe(
    "The properties that are associated with a streaming job.  Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "identity": Identity.describe(
    "Describes the managed identity assigned to this job that can be used to authenticate with inputs and outputs.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "sku": SkuCreate.nullish(),
  "properties": StreamingJobPropertiesCreate.nullish(),
  "identity": IdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": SkuUpdate.nullish(),
  "properties": StreamingJobPropertiesUpdate.nullish(),
  "identity": IdentityUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the streamingjob (path parameter jobName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "sku": SkuInput.describe(
    "Describes the SKU of the streaming job. Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "properties": StreamingJobPropertiesInput.describe(
    "The properties that are associated with a streaming job.  Required on PUT (CreateOrReplace) requests.",
  ).nullish(),
  "identity": IdentityInput.describe(
    "Describes the managed identity assigned to this job that can be used to authenticate with inputs and outputs.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.StreamAnalytics/streamingjobs. Registered at `@swamp/azure/streamanalytics/streamingjob`. */
export const model = {
  type: "@swamp/azure/streamanalytics/streamingjob",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.2",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, sku, properties, identity",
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
        "Microsoft.StreamAnalytics/streamingjobs as last read from Azure",
      schema: StreamingJob,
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
      description: "A streamingjob found by list, named from its ARM ID",
      schema: StreamingJob,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the streamingjob, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the streaming job. Omit this value to always overwrite the current record set. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new streaming job to be created, but to prevent updating an existing record set. Other values will result in a 412 Pre-condition Failed response.",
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
      description: "Gets details about the specified streaming job.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The $expand OData query parameter. This is a comma-separated list of additional streaming job properties to include in the response, beyond the default set returned when this parameter is absent. The default set is all streaming job properties other than 'inputs', 'transformation', 'outputs', and 'functions'.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the streamingjob is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The $expand OData query parameter. This is a comma-separated list of additional streaming job properties to include in the response, beyond the default set returned when this parameter is absent. The default set is all streaming job properties other than 'inputs', 'transformation', 'outputs', and 'functions'.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing streaming job. This can be used to partially update (ie. update one or two properties) a streaming job without affecting the rest the job definition.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the streaming job. Omit this value to always overwrite the current record set. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a streaming job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List streamingjob resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "The $expand OData query parameter. This is a comma-separated list of additional streaming job properties to include in the response, beyond the default set returned when this parameter is absent. The default set is all streaming job properties other than 'inputs', 'transformation', 'outputs', and 'functions'.",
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
    "scale": {
      description: "Scales a streaming job when the job is running.",
      arguments: z.object({
        "streamingUnits": z.number().int().describe(
          "Specifies the number of streaming units that the streaming job will scale to.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["scale"], "scale", args, true),
    },
    "skuList": {
      description:
        "Gets a list of available SKUs about the specified streaming job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["skuList"], "skuList", args, false),
    },
    "start": {
      description:
        "Starts a streaming job. Once a job is started it will start processing input events and produce output.",
      arguments: z.object({
        "outputStartMode": z.string().describe(
          "Value may be JobStartTime, CustomTime, or LastOutputEventTime to indicate whether the starting point of the output event stream should start whenever the job is started, start at a custom user time stamp specified via the outputStartTime property, or start from the last event output time. Known values: JobStartTime, CustomTime, LastOutputEventTime.",
        ).nullish(),
        "outputStartTime": z.string().describe(
          "Value is either an ISO-8601 formatted time stamp that indicates the starting point of the output event stream, or null to indicate that the output event stream will start whenever the streaming job is started. This property must have a value if outputStartMode is set to CustomTime.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description:
        "Stops a running streaming job. This will cause a running streaming job to stop processing input events and producing output.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
  },
};
