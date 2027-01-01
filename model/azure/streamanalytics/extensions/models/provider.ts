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

// Auto-generated extension model for @swamp/azure/streamanalytics/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StreamAnalytics operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "compileQuery": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StreamAnalytics/locations/{location}/compileQuery",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "query",
        "wire": "query",
      },
      {
        "arg": "inputs",
        "wire": "inputs",
      },
      {
        "arg": "functions",
        "wire": "functions",
      },
      {
        "arg": "jobType",
        "wire": "jobType",
      },
      {
        "arg": "compatibilityLevel",
        "wire": "compatibilityLevel",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-10-01-preview",
      "2017-04-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listQuotas": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StreamAnalytics/locations/{location}/quotas",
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
    "pathArgs": {
      "location": "location",
    },
  },
  "sampleInput": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StreamAnalytics/locations/{location}/sampleInput",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "input",
        "wire": "input",
      },
      {
        "arg": "compatibilityLevel",
        "wire": "compatibilityLevel",
      },
      {
        "arg": "eventsUri",
        "wire": "eventsUri",
      },
      {
        "arg": "dataLocale",
        "wire": "dataLocale",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-10-01-preview",
      "2017-04-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "testInput": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StreamAnalytics/locations/{location}/testInput",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "input",
        "wire": "input",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-10-01-preview",
      "2017-04-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "testOutput": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StreamAnalytics/locations/{location}/testOutput",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "output",
        "wire": "output",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-10-01-preview",
      "2017-04-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "testQuery": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StreamAnalytics/locations/{location}/testQuery",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "diagnostics",
        "wire": "diagnostics",
      },
      {
        "arg": "streamingJob",
        "wire": "streamingJob",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-10-01-preview",
      "2017-04-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "compileQuery": {
    "provider": "Microsoft.StreamAnalytics",
    "resourceType": "locations/compileQuery",
    "instancePath": "/providers/Microsoft.StreamAnalytics/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-10-01-preview",
      "2017-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "listQuotas": {
    "provider": "Microsoft.StreamAnalytics",
    "resourceType": "locations/quotas",
    "instancePath": "/providers/Microsoft.StreamAnalytics/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-10-01-preview",
      "2020-03-01",
      "2017-04-01-preview",
      "2016-03-01",
    ],
    "fieldVersions": [],
  },
  "sampleInput": {
    "provider": "Microsoft.StreamAnalytics",
    "resourceType": "locations/sampleInput",
    "instancePath": "/providers/Microsoft.StreamAnalytics/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-10-01-preview",
      "2017-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "testInput": {
    "provider": "Microsoft.StreamAnalytics",
    "resourceType": "locations/testInput",
    "instancePath": "/providers/Microsoft.StreamAnalytics/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-10-01-preview",
      "2017-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "testOutput": {
    "provider": "Microsoft.StreamAnalytics",
    "resourceType": "locations/testOutput",
    "instancePath": "/providers/Microsoft.StreamAnalytics/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-10-01-preview",
      "2017-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "testQuery": {
    "provider": "Microsoft.StreamAnalytics",
    "resourceType": "locations/testQuery",
    "instancePath": "/providers/Microsoft.StreamAnalytics/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-10-01-preview",
      "2017-04-01-preview",
    ],
    "fieldVersions": [],
  },
};

const QueryInputInput = z.object({
  "name": z.string().describe("The name of the input."),
  "type": z.string().describe(
    "The type of the input, can be Stream or Reference.",
  ),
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

const QueryFunctionInput = z.object({
  "name": z.string().describe("The name of the function."),
  "type": z.string().describe("The type of the function."),
  "bindingType": z.string().describe("The type of the function binding."),
  "inputs": z.array(FunctionInputInput).describe(
    "The inputs for the function.",
  ),
  "output": FunctionOutputInput.describe("An output for the function."),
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

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Required on PUT (CreateOrReplace) requests. Known values: Standard.",
  ).nullish(),
  "capacity": z.number().int().describe("The capacity of the SKU.").nullish(),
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

const StreamingJobInput = z.object({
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
});

/** Swamp extension model for Microsoft.StreamAnalytics operations. Registered at `@swamp/azure/streamanalytics/provider`. */
export const model = {
  type: "@swamp/azure/streamanalytics/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "compileQuery": {
      description: "Compile the Stream Analytics query.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "query": z.string().describe("The query to compile.").nullish(),
        "inputs": z.array(QueryInputInput).describe(
          "The inputs for the query compilation.",
        ).nullish(),
        "functions": z.array(QueryFunctionInput).describe(
          "The functions for the query compilation.",
        ).nullish(),
        "jobType": z.string().describe(
          "Describes the type of the job. Valid values are `Cloud` and 'Edge'. Known values: Cloud, Edge.",
        ).nullish(),
        "compatibilityLevel": z.string().describe(
          "The query to compile. Known values: 1.0, 1.2.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["compileQuery"],
          OPS["compileQuery"],
          "compileQuery",
          args,
          false,
        ),
    },
    "listQuotas": {
      description:
        "Retrieves the subscription's current quota information in a particular region.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listQuotas"],
          OPS["listQuotas"],
          "listQuotas",
          args,
          false,
        ),
    },
    "sampleInput": {
      description: "Sample the Stream Analytics input data.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "input": InputInput.describe("The stream analytics input to sample.")
          .nullish(),
        "compatibilityLevel": z.string().describe(
          "Defaults to the default ASA job compatibility level. Today it is 1.2",
        ).nullish(),
        "eventsUri": z.string().describe(
          "The SAS URI of the storage blob for service to write the sampled events to. If this parameter is not provided, service will write events to he system account and share a temporary SAS URI to it.",
        ).nullish(),
        "dataLocale": z.string().describe("Defaults to en-US.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["sampleInput"],
          OPS["sampleInput"],
          "sampleInput",
          args,
          false,
        ),
    },
    "testInput": {
      description: "Test the Stream Analytics input.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "input": InputInput.describe("The stream analytics input to test.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["testInput"],
          OPS["testInput"],
          "testInput",
          args,
          false,
        ),
    },
    "testOutput": {
      description: "Test the Stream Analytics output.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "output": OutputInput.describe("The stream analytics output to test.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["testOutput"],
          OPS["testOutput"],
          "testOutput",
          args,
          false,
        ),
    },
    "testQuery": {
      description: "Test the Stream Analytics query on a sample input.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "diagnostics": z.object({
          "writeUri": z.string().describe(
            "The SAS URI to the container or directory.",
          ),
          "path": z.string().describe("The path to the subdirectory.")
            .nullish(),
        }).describe("Diagnostics information related to query testing.")
          .nullish(),
        "streamingJob": StreamingJobInput.describe(
          "Stream analytics job object which defines the input, output, and transformation for the query testing.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["testQuery"],
          OPS["testQuery"],
          "testQuery",
          args,
          false,
        ),
    },
  },
};
