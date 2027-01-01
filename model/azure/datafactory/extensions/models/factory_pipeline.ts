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

// Auto-generated extension model for @swamp/azure/datafactory/factory-pipeline
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataFactory/factories/pipelines.
 *
 * Pipeline resource type.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelines/{pipelineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "headers": [
      {
        "arg": "if-match",
        "wire": "if-match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelines/{pipelineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "headers": [
      {
        "arg": "if-none-match",
        "wire": "if-none-match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelines/{pipelineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "list:listByFactory": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "createRun": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelines/{pipelineName}/createRun",
    "lro": false,
    "query": [
      {
        "arg": "referencePipelineRunId",
        "wire": "referencePipelineRunId",
      },
      {
        "arg": "isRecovery",
        "wire": "isRecovery",
      },
      {
        "arg": "startActivityName",
        "wire": "startActivityName",
      },
      {
        "arg": "startFromFailure",
        "wire": "startFromFailure",
      },
    ],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataFactory",
    "resourceType": "factories/pipelines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelines/{pipelineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "factoryName": "factoryName",
      "pipelineName": "name",
    },
    "knownApiVersions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2018-06-01",
        null,
      ],
      [
        "properties",
        "2018-06-01",
        null,
      ],
      [
        "properties.description",
        "2018-06-01",
        null,
      ],
      [
        "properties.activities",
        "2018-06-01",
        null,
      ],
      [
        "properties.activities[].name",
        "2018-06-01",
        null,
      ],
      [
        "properties.activities[].type",
        "2018-06-01",
        null,
      ],
      [
        "properties.activities[].description",
        "2018-06-01",
        null,
      ],
      [
        "properties.activities[].state",
        "2018-06-01",
        null,
      ],
      [
        "properties.activities[].onInactiveMarkAs",
        "2018-06-01",
        null,
      ],
      [
        "properties.activities[].dependsOn",
        "2018-06-01",
        null,
      ],
      [
        "properties.activities[].dependsOn[].activity",
        "2018-06-01",
        null,
      ],
      [
        "properties.activities[].dependsOn[].dependencyConditions",
        "2018-06-01",
        null,
      ],
      [
        "properties.activities[].userProperties",
        "2018-06-01",
        null,
      ],
      [
        "properties.activities[].userProperties[].name",
        "2018-06-01",
        null,
      ],
      [
        "properties.activities[].userProperties[].value",
        "2018-06-01",
        null,
      ],
      [
        "properties.parameters",
        "2018-06-01",
        null,
      ],
      [
        "properties.variables",
        "2018-06-01",
        null,
      ],
      [
        "properties.concurrency",
        "2018-06-01",
        null,
      ],
      [
        "properties.annotations",
        "2018-06-01",
        null,
      ],
      [
        "properties.runDimensions",
        "2018-06-01",
        null,
      ],
      [
        "properties.folder",
        "2018-06-01",
        null,
      ],
      [
        "properties.folder.name",
        "2018-06-01",
        null,
      ],
      [
        "properties.policy",
        "2018-06-01",
        null,
      ],
      [
        "properties.policy.elapsedTimeMetric",
        "2018-06-01",
        null,
      ],
      [
        "properties.policy.elapsedTimeMetric.duration",
        "2018-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ActivityDependencyInput: z.ZodType = z.looseObject({
  "activity": z.string().describe("Activity name."),
  "dependencyConditions": z.array(z.string()).describe(
    "Match-Condition for the dependency.",
  ),
});

const UserPropertyInput: z.ZodType = z.object({
  "name": z.string().describe("User property name."),
  "value": z.unknown().describe(
    "User property value. Type: string (or Expression with resultType string).",
  ),
});

const ActivityInput: z.ZodType = z.looseObject({
  "name": z.string().describe("Activity name."),
  "type": z.string().describe("Type of activity."),
  "description": z.string().describe("Activity description.").nullish(),
  "state": z.string().describe(
    "Activity state. This is an optional property and if not provided, the state will be Active by default. Known values: Active, Inactive.",
  ).nullish(),
  "onInactiveMarkAs": z.string().describe(
    "Status result of the activity when the state is set to Inactive. This is an optional property and if not provided when the activity is inactive, the status will be Succeeded by default. Known values: Succeeded, Failed, Skipped.",
  ).nullish(),
  "dependsOn": z.array(ActivityDependencyInput).describe(
    "Activity depends on condition.",
  ).nullish(),
  "userProperties": z.array(UserPropertyInput).describe(
    "Activity user properties.",
  ).nullish(),
});

const ParameterSpecificationInput: z.ZodType = z.object({
  "type": z.string().describe(
    "Parameter type. Known values: Object, String, Int, Float, Bool, Array, SecureString.",
  ),
  "defaultValue": z.unknown().describe("Default value of parameter.").nullish(),
});

const VariableSpecificationInput: z.ZodType = z.object({
  "type": z.string().describe(
    "Variable type. Known values: String, Bool, Array.",
  ),
  "defaultValue": z.unknown().describe("Default value of variable.").nullish(),
});

const PipelineFolderInput: z.ZodType = z.object({
  "name": z.string().describe(
    "The name of the folder that this Pipeline is in.",
  ).nullish(),
});

const PipelineElapsedTimeMetricPolicyInput: z.ZodType = z.object({
  "duration": z.unknown().describe(
    "TimeSpan value, after which an Azure Monitoring Metric is fired.",
  ).nullish(),
});

const PipelinePolicyInput: z.ZodType = z.object({
  "elapsedTimeMetric": PipelineElapsedTimeMetricPolicyInput.describe(
    "Pipeline ElapsedTime Metric Policy.",
  ).nullish(),
});

const PipelineInput: z.ZodType = z.object({
  "description": z.string().describe("The description of the pipeline.")
    .nullish(),
  "activities": z.array(ActivityInput).describe(
    "List of activities in pipeline.",
  ).nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationInput.nullable())
    .describe("List of parameters for pipeline.").nullish(),
  "variables": z.record(z.string(), VariableSpecificationInput.nullable())
    .describe("List of variables for pipeline.").nullish(),
  "concurrency": z.number().int().describe(
    "The max number of concurrent runs for the pipeline.",
  ).nullish(),
  "annotations": z.array(z.unknown()).describe(
    "List of tags that can be used for describing the Pipeline.",
  ).nullish(),
  "runDimensions": z.record(z.string(), z.unknown().nullable()).describe(
    "Dimensions emitted by Pipeline.",
  ).nullish(),
  "folder": PipelineFolderInput.describe(
    "The folder that this Pipeline is in. If not specified, Pipeline will appear at the root level.",
  ).nullish(),
  "policy": PipelinePolicyInput.describe("Pipeline Policy.").nullish(),
});

const ActivityDependencyCreate: z.ZodType = z.looseObject({
  "activity": z.string().nullish(),
  "dependencyConditions": z.array(z.string()).nullish(),
});

const UserPropertyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.unknown().nullish(),
});

const ControlActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("Container"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
});

const LinkedServiceReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const ActivityPolicyCreate: z.ZodType = z.looseObject({
  "timeout": z.unknown().nullish(),
  "retry": z.unknown().nullish(),
  "retryIntervalInSeconds": z.number().int().nullish(),
  "secureInput": z.boolean().nullish(),
  "secureOutput": z.boolean().nullish(),
});

const ExecutionActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("Execution"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
});

const AzureBlobStorageReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureBlobStorageReadSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "recursive": z.unknown().nullish(),
  "wildcardFolderPath": z.unknown().nullish(),
  "wildcardFileName": z.unknown().nullish(),
  "prefix": z.unknown().nullish(),
  "fileListPath": z.unknown().nullish(),
  "enablePartitionDiscovery": z.unknown().nullish(),
  "partitionRootPath": z.unknown().nullish(),
  "deleteFilesAfterCompletion": z.unknown().nullish(),
  "modifiedDatetimeStart": z.unknown().nullish(),
  "modifiedDatetimeEnd": z.unknown().nullish(),
});

const AzureBlobFSReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureBlobFSReadSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "recursive": z.unknown().nullish(),
  "wildcardFolderPath": z.unknown().nullish(),
  "wildcardFileName": z.unknown().nullish(),
  "fileListPath": z.unknown().nullish(),
  "enablePartitionDiscovery": z.unknown().nullish(),
  "partitionRootPath": z.unknown().nullish(),
  "deleteFilesAfterCompletion": z.unknown().nullish(),
  "modifiedDatetimeStart": z.unknown().nullish(),
  "modifiedDatetimeEnd": z.unknown().nullish(),
});

const AzureDataLakeStoreReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDataLakeStoreReadSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "recursive": z.unknown().nullish(),
  "wildcardFolderPath": z.unknown().nullish(),
  "wildcardFileName": z.unknown().nullish(),
  "fileListPath": z.unknown().nullish(),
  "listAfter": z.unknown().nullish(),
  "listBefore": z.unknown().nullish(),
  "enablePartitionDiscovery": z.unknown().nullish(),
  "partitionRootPath": z.unknown().nullish(),
  "deleteFilesAfterCompletion": z.unknown().nullish(),
  "modifiedDatetimeStart": z.unknown().nullish(),
  "modifiedDatetimeEnd": z.unknown().nullish(),
});

const AmazonS3ReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonS3ReadSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "recursive": z.unknown().nullish(),
  "wildcardFolderPath": z.unknown().nullish(),
  "wildcardFileName": z.unknown().nullish(),
  "prefix": z.unknown().nullish(),
  "fileListPath": z.unknown().nullish(),
  "enablePartitionDiscovery": z.unknown().nullish(),
  "partitionRootPath": z.unknown().nullish(),
  "deleteFilesAfterCompletion": z.unknown().nullish(),
  "modifiedDatetimeStart": z.unknown().nullish(),
  "modifiedDatetimeEnd": z.unknown().nullish(),
});

const FileServerReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("FileServerReadSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "recursive": z.unknown().nullish(),
  "wildcardFolderPath": z.unknown().nullish(),
  "wildcardFileName": z.unknown().nullish(),
  "fileListPath": z.unknown().nullish(),
  "enablePartitionDiscovery": z.unknown().nullish(),
  "partitionRootPath": z.unknown().nullish(),
  "deleteFilesAfterCompletion": z.unknown().nullish(),
  "modifiedDatetimeStart": z.unknown().nullish(),
  "modifiedDatetimeEnd": z.unknown().nullish(),
  "fileFilter": z.unknown().nullish(),
});

const AzureFileStorageReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureFileStorageReadSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "recursive": z.unknown().nullish(),
  "wildcardFolderPath": z.unknown().nullish(),
  "wildcardFileName": z.unknown().nullish(),
  "prefix": z.unknown().nullish(),
  "fileListPath": z.unknown().nullish(),
  "enablePartitionDiscovery": z.unknown().nullish(),
  "partitionRootPath": z.unknown().nullish(),
  "deleteFilesAfterCompletion": z.unknown().nullish(),
  "modifiedDatetimeStart": z.unknown().nullish(),
  "modifiedDatetimeEnd": z.unknown().nullish(),
});

const AmazonS3CompatibleReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonS3CompatibleReadSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "recursive": z.unknown().nullish(),
  "wildcardFolderPath": z.unknown().nullish(),
  "wildcardFileName": z.unknown().nullish(),
  "prefix": z.unknown().nullish(),
  "fileListPath": z.unknown().nullish(),
  "enablePartitionDiscovery": z.unknown().nullish(),
  "partitionRootPath": z.unknown().nullish(),
  "deleteFilesAfterCompletion": z.unknown().nullish(),
  "modifiedDatetimeStart": z.unknown().nullish(),
  "modifiedDatetimeEnd": z.unknown().nullish(),
});

const OracleCloudStorageReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("OracleCloudStorageReadSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "recursive": z.unknown().nullish(),
  "wildcardFolderPath": z.unknown().nullish(),
  "wildcardFileName": z.unknown().nullish(),
  "prefix": z.unknown().nullish(),
  "fileListPath": z.unknown().nullish(),
  "enablePartitionDiscovery": z.unknown().nullish(),
  "partitionRootPath": z.unknown().nullish(),
  "deleteFilesAfterCompletion": z.unknown().nullish(),
  "modifiedDatetimeStart": z.unknown().nullish(),
  "modifiedDatetimeEnd": z.unknown().nullish(),
});

const GoogleCloudStorageReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("GoogleCloudStorageReadSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "recursive": z.unknown().nullish(),
  "wildcardFolderPath": z.unknown().nullish(),
  "wildcardFileName": z.unknown().nullish(),
  "prefix": z.unknown().nullish(),
  "fileListPath": z.unknown().nullish(),
  "enablePartitionDiscovery": z.unknown().nullish(),
  "partitionRootPath": z.unknown().nullish(),
  "deleteFilesAfterCompletion": z.unknown().nullish(),
  "modifiedDatetimeStart": z.unknown().nullish(),
  "modifiedDatetimeEnd": z.unknown().nullish(),
});

const FtpReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("FtpReadSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "recursive": z.unknown().nullish(),
  "wildcardFolderPath": z.unknown().nullish(),
  "wildcardFileName": z.unknown().nullish(),
  "enablePartitionDiscovery": z.unknown().nullish(),
  "partitionRootPath": z.unknown().nullish(),
  "deleteFilesAfterCompletion": z.unknown().nullish(),
  "fileListPath": z.unknown().nullish(),
  "useBinaryTransfer": z.unknown().nullish(),
  "disableChunking": z.unknown().nullish(),
});

const SftpReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("SftpReadSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "recursive": z.unknown().nullish(),
  "wildcardFolderPath": z.unknown().nullish(),
  "wildcardFileName": z.unknown().nullish(),
  "enablePartitionDiscovery": z.unknown().nullish(),
  "partitionRootPath": z.unknown().nullish(),
  "fileListPath": z.unknown().nullish(),
  "deleteFilesAfterCompletion": z.unknown().nullish(),
  "modifiedDatetimeStart": z.unknown().nullish(),
  "modifiedDatetimeEnd": z.unknown().nullish(),
  "disableChunking": z.unknown().nullish(),
});

const HttpReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("HttpReadSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "requestMethod": z.unknown().nullish(),
  "requestBody": z.unknown().nullish(),
  "additionalHeaders": z.unknown().nullish(),
  "requestTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const DistcpSettingsCreate: z.ZodType = z.object({
  "resourceManagerEndpoint": z.unknown().nullish(),
  "tempScriptPath": z.unknown().nullish(),
  "distcpOptions": z.unknown().nullish(),
});

const HdfsReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("HdfsReadSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "recursive": z.unknown().nullish(),
  "wildcardFolderPath": z.unknown().nullish(),
  "wildcardFileName": z.unknown().nullish(),
  "fileListPath": z.unknown().nullish(),
  "enablePartitionDiscovery": z.unknown().nullish(),
  "partitionRootPath": z.unknown().nullish(),
  "modifiedDatetimeStart": z.unknown().nullish(),
  "modifiedDatetimeEnd": z.unknown().nullish(),
  "distcpSettings": DistcpSettingsCreate.nullish(),
  "deleteFilesAfterCompletion": z.unknown().nullish(),
});

const LakeHouseReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("LakeHouseReadSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "recursive": z.unknown().nullish(),
  "wildcardFolderPath": z.unknown().nullish(),
  "wildcardFileName": z.unknown().nullish(),
  "fileListPath": z.unknown().nullish(),
  "enablePartitionDiscovery": z.unknown().nullish(),
  "partitionRootPath": z.unknown().nullish(),
  "deleteFilesAfterCompletion": z.unknown().nullish(),
  "modifiedDatetimeStart": z.unknown().nullish(),
  "modifiedDatetimeEnd": z.unknown().nullish(),
});

const StoreReadSettingsCreate: z.ZodType = z.union([
  AzureBlobStorageReadSettingsCreate,
  AzureBlobFSReadSettingsCreate,
  AzureDataLakeStoreReadSettingsCreate,
  AmazonS3ReadSettingsCreate,
  FileServerReadSettingsCreate,
  AzureFileStorageReadSettingsCreate,
  AmazonS3CompatibleReadSettingsCreate,
  OracleCloudStorageReadSettingsCreate,
  GoogleCloudStorageReadSettingsCreate,
  FtpReadSettingsCreate,
  SftpReadSettingsCreate,
  HttpReadSettingsCreate,
  HdfsReadSettingsCreate,
  LakeHouseReadSettingsCreate,
  z.looseObject({
    "type": z.string().nullish(),
    "maxConcurrentConnections": z.unknown().nullish(),
    "disableMetricsCollection": z.unknown().nullish(),
  }),
]);

const AvroSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AvroSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "storeSettings": StoreReadSettingsCreate.nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const ExcelSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("ExcelSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "storeSettings": StoreReadSettingsCreate.nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const ZipDeflateReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("ZipDeflateReadSettings"),
  "preserveZipFileNameAsFolder": z.unknown().nullish(),
});

const TarReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("TarReadSettings"),
  "preserveCompressionFileNameAsFolder": z.unknown().nullish(),
});

const TarGZipReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("TarGZipReadSettings"),
  "preserveCompressionFileNameAsFolder": z.unknown().nullish(),
});

const CompressionReadSettingsCreate: z.ZodType = z.union([
  ZipDeflateReadSettingsCreate,
  TarReadSettingsCreate,
  TarGZipReadSettingsCreate,
  z.looseObject({
    "type": z.string().nullish(),
  }),
]);

const ParquetReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("ParquetReadSettings").nullish(),
  "compressionProperties": CompressionReadSettingsCreate.nullish(),
});

const ParquetSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("ParquetSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "storeSettings": StoreReadSettingsCreate.nullish(),
  "formatSettings": ParquetReadSettingsCreate.nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const DelimitedTextReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("DelimitedTextReadSettings").nullish(),
  "skipLineCount": z.unknown().nullish(),
  "compressionProperties": CompressionReadSettingsCreate.nullish(),
});

const DelimitedTextSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("DelimitedTextSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "storeSettings": StoreReadSettingsCreate.nullish(),
  "formatSettings": DelimitedTextReadSettingsCreate.nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const JsonReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("JsonReadSettings").nullish(),
  "compressionProperties": CompressionReadSettingsCreate.nullish(),
});

const JsonSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("JsonSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "storeSettings": StoreReadSettingsCreate.nullish(),
  "formatSettings": JsonReadSettingsCreate.nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const XmlReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("XmlReadSettings").nullish(),
  "compressionProperties": CompressionReadSettingsCreate.nullish(),
  "validationMode": z.unknown().nullish(),
  "detectDataType": z.unknown().nullish(),
  "namespaces": z.unknown().nullish(),
  "namespacePrefixes": z.unknown().nullish(),
});

const XmlSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("XmlSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "storeSettings": StoreReadSettingsCreate.nullish(),
  "formatSettings": XmlReadSettingsCreate.nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const OrcSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("OrcSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "storeSettings": StoreReadSettingsCreate.nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const BinaryReadSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("BinaryReadSettings").nullish(),
  "compressionProperties": CompressionReadSettingsCreate.nullish(),
});

const BinarySourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("BinarySource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "storeSettings": StoreReadSettingsCreate.nullish(),
  "formatSettings": BinaryReadSettingsCreate.nullish(),
});

const TabularSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("TabularSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const AzureTableSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureTableSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "azureTableSourceQuery": z.unknown().nullish(),
  "azureTableSourceIgnoreTableNotFound": z.unknown().nullish(),
});

const BlobSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("BlobSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "treatEmptyAsNull": z.unknown().nullish(),
  "skipHeaderLineCount": z.unknown().nullish(),
  "recursive": z.unknown().nullish(),
});

const DocumentDbCollectionSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("DocumentDbCollectionSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "nestingSeparator": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const CosmosDbSqlApiSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("CosmosDbSqlApiSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "pageSize": z.unknown().nullish(),
  "preferredRegions": z.unknown().nullish(),
  "detectDatetime": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const DynamicsSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("DynamicsSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const DynamicsCrmSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("DynamicsCrmSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const CommonDataServiceForAppsSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("CommonDataServiceForAppsSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const RelationalSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("RelationalSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const InformixSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("InformixSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const MicrosoftAccessSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("MicrosoftAccessSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const Db2SourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Db2Source"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const OdbcSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("OdbcSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const MySqlSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("MySqlSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const PostgreSqlSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("PostgreSqlSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const PostgreSqlV2SourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("PostgreSqlV2Source"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const SybaseSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SybaseSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const SapBwSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapBwSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const ODataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("ODataSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "httpRequestTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const SalesforceSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SalesforceSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "readBehavior": z.unknown().nullish(),
});

const SalesforceServiceCloudSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SalesforceServiceCloudSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "readBehavior": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const SapCloudForCustomerSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapCloudForCustomerSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "httpRequestTimeout": z.unknown().nullish(),
});

const SapEccSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapEccSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "httpRequestTimeout": z.unknown().nullish(),
});

const SapHanaPartitionSettingsCreate: z.ZodType = z.object({
  "partitionColumnName": z.unknown().nullish(),
});

const SapHanaSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapHanaSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "packetSize": z.unknown().nullish(),
  "partitionOption": z.unknown().nullish(),
  "partitionSettings": SapHanaPartitionSettingsCreate.nullish(),
});

const SapOpenHubSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapOpenHubSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "excludeLastRequest": z.unknown().nullish(),
  "baseRequestId": z.unknown().nullish(),
  "customRfcReadTableFunctionModule": z.unknown().nullish(),
  "sapDataColumnDelimiter": z.unknown().nullish(),
});

const SapOdpSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapOdpSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "extractionMode": z.unknown().nullish(),
  "subscriberProcess": z.unknown().nullish(),
  "selection": z.unknown().nullish(),
  "projection": z.unknown().nullish(),
});

const SapTablePartitionSettingsCreate: z.ZodType = z.object({
  "partitionColumnName": z.unknown().nullish(),
  "partitionUpperBound": z.unknown().nullish(),
  "partitionLowerBound": z.unknown().nullish(),
  "maxPartitionsNumber": z.unknown().nullish(),
});

const SapTableSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapTableSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "rowCount": z.unknown().nullish(),
  "rowSkips": z.unknown().nullish(),
  "rfcTableFields": z.unknown().nullish(),
  "rfcTableOptions": z.unknown().nullish(),
  "batchSize": z.unknown().nullish(),
  "customRfcReadTableFunctionModule": z.unknown().nullish(),
  "sapDataColumnDelimiter": z.unknown().nullish(),
  "partitionOption": z.unknown().nullish(),
  "partitionSettings": SapTablePartitionSettingsCreate.nullish(),
});

const RestSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("RestSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "requestMethod": z.unknown().nullish(),
  "requestBody": z.unknown().nullish(),
  "additionalHeaders": z.unknown().nullish(),
  "paginationRules": z.unknown().nullish(),
  "httpRequestTimeout": z.unknown().nullish(),
  "requestInterval": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const SqlPartitionSettingsCreate: z.ZodType = z.object({
  "partitionColumnName": z.unknown().nullish(),
  "partitionUpperBound": z.unknown().nullish(),
  "partitionLowerBound": z.unknown().nullish(),
});

const SqlSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SqlSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "sqlReaderQuery": z.unknown().nullish(),
  "sqlReaderStoredProcedureName": z.unknown().nullish(),
  "storedProcedureParameters": z.unknown().nullish(),
  "isolationLevel": z.unknown().nullish(),
  "partitionOption": z.unknown().nullish(),
  "partitionSettings": SqlPartitionSettingsCreate.nullish(),
});

const SqlServerSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SqlServerSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "sqlReaderQuery": z.unknown().nullish(),
  "sqlReaderStoredProcedureName": z.unknown().nullish(),
  "storedProcedureParameters": z.unknown().nullish(),
  "isolationLevel": z.unknown().nullish(),
  "produceAdditionalTypes": z.unknown().nullish(),
  "partitionOption": z.unknown().nullish(),
  "partitionSettings": SqlPartitionSettingsCreate.nullish(),
});

const AmazonRdsForSqlServerSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonRdsForSqlServerSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "sqlReaderQuery": z.unknown().nullish(),
  "sqlReaderStoredProcedureName": z.unknown().nullish(),
  "storedProcedureParameters": z.unknown().nullish(),
  "isolationLevel": z.unknown().nullish(),
  "produceAdditionalTypes": z.unknown().nullish(),
  "partitionOption": z.unknown().nullish(),
  "partitionSettings": SqlPartitionSettingsCreate.nullish(),
});

const AzureSqlSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureSqlSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "sqlReaderQuery": z.unknown().nullish(),
  "sqlReaderStoredProcedureName": z.unknown().nullish(),
  "storedProcedureParameters": z.unknown().nullish(),
  "isolationLevel": z.unknown().nullish(),
  "produceAdditionalTypes": z.unknown().nullish(),
  "partitionOption": z.unknown().nullish(),
  "partitionSettings": SqlPartitionSettingsCreate.nullish(),
});

const SqlMISourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SqlMISource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "sqlReaderQuery": z.unknown().nullish(),
  "sqlReaderStoredProcedureName": z.unknown().nullish(),
  "storedProcedureParameters": z.unknown().nullish(),
  "isolationLevel": z.unknown().nullish(),
  "produceAdditionalTypes": z.unknown().nullish(),
  "partitionOption": z.unknown().nullish(),
  "partitionSettings": SqlPartitionSettingsCreate.nullish(),
});

const SqlDWSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SqlDWSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "sqlReaderQuery": z.unknown().nullish(),
  "sqlReaderStoredProcedureName": z.unknown().nullish(),
  "storedProcedureParameters": z.unknown().nullish(),
  "isolationLevel": z.unknown().nullish(),
  "partitionOption": z.unknown().nullish(),
  "partitionSettings": SqlPartitionSettingsCreate.nullish(),
});

const FileSystemSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("FileSystemSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "recursive": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const HdfsSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("HdfsSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "recursive": z.unknown().nullish(),
  "distcpSettings": DistcpSettingsCreate.nullish(),
});

const AzureMySqlSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureMySqlSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const AzureDataExplorerSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDataExplorerSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "noTruncation": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const OraclePartitionSettingsCreate: z.ZodType = z.object({
  "partitionNames": z.unknown().nullish(),
  "partitionColumnName": z.unknown().nullish(),
  "partitionUpperBound": z.unknown().nullish(),
  "partitionLowerBound": z.unknown().nullish(),
});

const OracleSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("OracleSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "oracleReaderQuery": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "partitionOption": z.unknown().nullish(),
  "partitionSettings": OraclePartitionSettingsCreate.nullish(),
  "additionalColumns": z.unknown().nullish(),
  "numberPrecision": z.unknown().nullish(),
  "numberScale": z.unknown().nullish(),
});

const AmazonRdsForOraclePartitionSettingsCreate: z.ZodType = z.object({
  "partitionNames": z.unknown().nullish(),
  "partitionColumnName": z.unknown().nullish(),
  "partitionUpperBound": z.unknown().nullish(),
  "partitionLowerBound": z.unknown().nullish(),
});

const AmazonRdsForOracleSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonRdsForOracleSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "oracleReaderQuery": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "partitionOption": z.unknown().nullish(),
  "partitionSettings": AmazonRdsForOraclePartitionSettingsCreate.nullish(),
  "additionalColumns": z.unknown().nullish(),
  "numberPrecision": z.unknown().nullish(),
  "numberScale": z.unknown().nullish(),
});

const TeradataPartitionSettingsCreate: z.ZodType = z.object({
  "partitionColumnName": z.unknown().nullish(),
  "partitionUpperBound": z.unknown().nullish(),
  "partitionLowerBound": z.unknown().nullish(),
});

const TeradataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("TeradataSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "partitionOption": z.unknown().nullish(),
  "partitionSettings": TeradataPartitionSettingsCreate.nullish(),
});

const WebSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("WebSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const CassandraSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("CassandraSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "consistencyLevel": z.string().nullish(),
});

const MongoDbSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("MongoDbSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const MongoDbCursorMethodsPropertiesCreate: z.ZodType = z.looseObject({
  "project": z.unknown().nullish(),
  "sort": z.unknown().nullish(),
  "skip": z.unknown().nullish(),
  "limit": z.unknown().nullish(),
});

const MongoDbAtlasSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("MongoDbAtlasSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "filter": z.unknown().nullish(),
  "cursorMethods": MongoDbCursorMethodsPropertiesCreate.nullish(),
  "batchSize": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const MongoDbV2SourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("MongoDbV2Source"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "filter": z.unknown().nullish(),
  "cursorMethods": MongoDbCursorMethodsPropertiesCreate.nullish(),
  "batchSize": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const CosmosDbMongoDbApiSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("CosmosDbMongoDbApiSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "filter": z.unknown().nullish(),
  "cursorMethods": MongoDbCursorMethodsPropertiesCreate.nullish(),
  "batchSize": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const Office365SourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("Office365Source"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "allowedGroups": z.unknown().nullish(),
  "userScopeFilterUri": z.unknown().nullish(),
  "dateFilterColumn": z.unknown().nullish(),
  "startTime": z.unknown().nullish(),
  "endTime": z.unknown().nullish(),
  "outputColumns": z.unknown().nullish(),
});

const AzureDataLakeStoreSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDataLakeStoreSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "recursive": z.unknown().nullish(),
});

const AzureBlobFSSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureBlobFSSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "treatEmptyAsNull": z.unknown().nullish(),
  "skipHeaderLineCount": z.unknown().nullish(),
  "recursive": z.unknown().nullish(),
});

const HttpSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("HttpSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "httpRequestTimeout": z.unknown().nullish(),
});

const AmazonMWSSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonMWSSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const AzurePostgreSqlSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzurePostgreSqlSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const ConcurSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("ConcurSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const CouchbaseSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("CouchbaseSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const DrillSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("DrillSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const EloquaSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("EloquaSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const GoogleBigQuerySourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("GoogleBigQuerySource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const GoogleBigQueryV2SourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("GoogleBigQueryV2Source"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const GreenplumSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("GreenplumSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const HBaseSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("HBaseSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const HiveSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("HiveSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const HubspotSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("HubspotSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const ImpalaSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("ImpalaSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const JiraSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("JiraSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const MagentoSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("MagentoSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const MariaDBSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("MariaDBSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const AzureMariaDBSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureMariaDBSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const MarketoSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("MarketoSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const PaypalSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("PaypalSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const PhoenixSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("PhoenixSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const PrestoSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("PrestoSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const QuickBooksSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("QuickBooksSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const ServiceNowSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("ServiceNowSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const ShopifySourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("ShopifySource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const SparkSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SparkSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const SquareSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SquareSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const XeroSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("XeroSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const ZohoSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("ZohoSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const NetezzaPartitionSettingsCreate: z.ZodType = z.object({
  "partitionColumnName": z.unknown().nullish(),
  "partitionUpperBound": z.unknown().nullish(),
  "partitionLowerBound": z.unknown().nullish(),
});

const NetezzaSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("NetezzaSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "partitionOption": z.unknown().nullish(),
  "partitionSettings": NetezzaPartitionSettingsCreate.nullish(),
});

const VerticaSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("VerticaSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const SalesforceMarketingCloudSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SalesforceMarketingCloudSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const ResponsysSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("ResponsysSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const DynamicsAXSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("DynamicsAXSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "httpRequestTimeout": z.unknown().nullish(),
});

const OracleServiceCloudSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("OracleServiceCloudSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const GoogleAdWordsSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("GoogleAdWordsSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
});

const RedshiftUnloadSettingsCreate: z.ZodType = z.object({
  "s3LinkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "bucketName": z.unknown().nullish(),
});

const AmazonRedshiftSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonRedshiftSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "redshiftUnloadSettings": RedshiftUnloadSettingsCreate.nullish(),
});

const LakeHouseTableSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("LakeHouseTableSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "timestampAsOf": z.unknown().nullish(),
  "versionAsOf": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const SnowflakeExportCopyCommandCreate: z.ZodType = z.looseObject({
  "type": z.literal("SnowflakeExportCopyCommand").nullish(),
  "additionalCopyOptions": z.record(z.string(), z.unknown().nullable())
    .nullish(),
  "additionalFormatOptions": z.record(z.string(), z.unknown().nullable())
    .nullish(),
  "storageIntegration": z.unknown().nullish(),
});

const SnowflakeSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SnowflakeSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "exportSettings": SnowflakeExportCopyCommandCreate.nullish(),
});

const SnowflakeV2SourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SnowflakeV2Source"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "exportSettings": SnowflakeExportCopyCommandCreate.nullish(),
});

const AzureDatabricksDeltaLakeExportCommandCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDatabricksDeltaLakeExportCommand").nullish(),
  "dateFormat": z.unknown().nullish(),
  "timestampFormat": z.unknown().nullish(),
});

const AzureDatabricksDeltaLakeSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDatabricksDeltaLakeSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "exportSettings": AzureDatabricksDeltaLakeExportCommandCreate.nullish(),
});

const WarehouseSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("WarehouseSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "sqlReaderQuery": z.unknown().nullish(),
  "sqlReaderStoredProcedureName": z.unknown().nullish(),
  "storedProcedureParameters": z.unknown().nullish(),
  "isolationLevel": z.unknown().nullish(),
  "partitionOption": z.unknown().nullish(),
  "partitionSettings": SqlPartitionSettingsCreate.nullish(),
});

const SharePointOnlineListSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SharePointOnlineListSource"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "httpRequestTimeout": z.unknown().nullish(),
});

const SalesforceV2SourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SalesforceV2Source"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "SOQLQuery": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "includeDeletedObjects": z.unknown().nullish(),
  "pageSize": z.unknown().nullish(),
  "partitionOption": z.unknown().nullish(),
});

const SalesforceServiceCloudV2SourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("SalesforceServiceCloudV2Source"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "SOQLQuery": z.unknown().nullish(),
  "query": z.unknown().nullish(),
  "includeDeletedObjects": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
});

const ExpressionV2Create: z.ZodType = z.object({
  "type": z.string().nullish(),
  "value": z.unknown().nullish(),
  "operators": z.array(z.string()).nullish(),
  "operands": z.array(z.lazy(() => ExpressionV2Create)).nullish(),
});

const ServiceNowV2SourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("ServiceNowV2Source"),
  "sourceRetryCount": z.unknown().nullish(),
  "sourceRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "queryTimeout": z.unknown().nullish(),
  "additionalColumns": z.unknown().nullish(),
  "expression": ExpressionV2Create.nullish(),
  "pageSize": z.unknown().nullish(),
});

const CopySourceCreate: z.ZodType = z.union([
  AvroSourceCreate,
  ExcelSourceCreate,
  ParquetSourceCreate,
  DelimitedTextSourceCreate,
  JsonSourceCreate,
  XmlSourceCreate,
  OrcSourceCreate,
  BinarySourceCreate,
  TabularSourceCreate,
  AzureTableSourceCreate,
  BlobSourceCreate,
  DocumentDbCollectionSourceCreate,
  CosmosDbSqlApiSourceCreate,
  DynamicsSourceCreate,
  DynamicsCrmSourceCreate,
  CommonDataServiceForAppsSourceCreate,
  RelationalSourceCreate,
  InformixSourceCreate,
  MicrosoftAccessSourceCreate,
  Db2SourceCreate,
  OdbcSourceCreate,
  MySqlSourceCreate,
  PostgreSqlSourceCreate,
  PostgreSqlV2SourceCreate,
  SybaseSourceCreate,
  SapBwSourceCreate,
  ODataSourceCreate,
  SalesforceSourceCreate,
  SalesforceServiceCloudSourceCreate,
  SapCloudForCustomerSourceCreate,
  SapEccSourceCreate,
  SapHanaSourceCreate,
  SapOpenHubSourceCreate,
  SapOdpSourceCreate,
  SapTableSourceCreate,
  RestSourceCreate,
  SqlSourceCreate,
  SqlServerSourceCreate,
  AmazonRdsForSqlServerSourceCreate,
  AzureSqlSourceCreate,
  SqlMISourceCreate,
  SqlDWSourceCreate,
  FileSystemSourceCreate,
  HdfsSourceCreate,
  AzureMySqlSourceCreate,
  AzureDataExplorerSourceCreate,
  OracleSourceCreate,
  AmazonRdsForOracleSourceCreate,
  TeradataSourceCreate,
  WebSourceCreate,
  CassandraSourceCreate,
  MongoDbSourceCreate,
  MongoDbAtlasSourceCreate,
  MongoDbV2SourceCreate,
  CosmosDbMongoDbApiSourceCreate,
  Office365SourceCreate,
  AzureDataLakeStoreSourceCreate,
  AzureBlobFSSourceCreate,
  HttpSourceCreate,
  AmazonMWSSourceCreate,
  AzurePostgreSqlSourceCreate,
  ConcurSourceCreate,
  CouchbaseSourceCreate,
  DrillSourceCreate,
  EloquaSourceCreate,
  GoogleBigQuerySourceCreate,
  GoogleBigQueryV2SourceCreate,
  GreenplumSourceCreate,
  HBaseSourceCreate,
  HiveSourceCreate,
  HubspotSourceCreate,
  ImpalaSourceCreate,
  JiraSourceCreate,
  MagentoSourceCreate,
  MariaDBSourceCreate,
  AzureMariaDBSourceCreate,
  MarketoSourceCreate,
  PaypalSourceCreate,
  PhoenixSourceCreate,
  PrestoSourceCreate,
  QuickBooksSourceCreate,
  ServiceNowSourceCreate,
  ShopifySourceCreate,
  SparkSourceCreate,
  SquareSourceCreate,
  XeroSourceCreate,
  ZohoSourceCreate,
  NetezzaSourceCreate,
  VerticaSourceCreate,
  SalesforceMarketingCloudSourceCreate,
  ResponsysSourceCreate,
  DynamicsAXSourceCreate,
  OracleServiceCloudSourceCreate,
  GoogleAdWordsSourceCreate,
  AmazonRedshiftSourceCreate,
  LakeHouseTableSourceCreate,
  SnowflakeSourceCreate,
  SnowflakeV2SourceCreate,
  AzureDatabricksDeltaLakeSourceCreate,
  WarehouseSourceCreate,
  SharePointOnlineListSourceCreate,
  SalesforceV2SourceCreate,
  SalesforceServiceCloudV2SourceCreate,
  ServiceNowV2SourceCreate,
  z.looseObject({
    "type": z.string().nullish(),
    "sourceRetryCount": z.unknown().nullish(),
    "sourceRetryWait": z.unknown().nullish(),
    "maxConcurrentConnections": z.unknown().nullish(),
    "disableMetricsCollection": z.unknown().nullish(),
  }),
]);

const MetadataItemCreate: z.ZodType = z.object({
  "name": z.unknown().nullish(),
  "value": z.unknown().nullish(),
});

const SftpWriteSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("SftpWriteSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "copyBehavior": z.unknown().nullish(),
  "metadata": z.array(MetadataItemCreate).nullish(),
  "operationTimeout": z.unknown().nullish(),
  "useTempFileRename": z.unknown().nullish(),
});

const AzureBlobStorageWriteSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureBlobStorageWriteSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "copyBehavior": z.unknown().nullish(),
  "metadata": z.array(MetadataItemCreate).nullish(),
  "blockSizeInMB": z.unknown().nullish(),
});

const AzureBlobFSWriteSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureBlobFSWriteSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "copyBehavior": z.unknown().nullish(),
  "metadata": z.array(MetadataItemCreate).nullish(),
  "blockSizeInMB": z.unknown().nullish(),
});

const AzureDataLakeStoreWriteSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDataLakeStoreWriteSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "copyBehavior": z.unknown().nullish(),
  "metadata": z.array(MetadataItemCreate).nullish(),
  "expiryDateTime": z.unknown().nullish(),
});

const FileServerWriteSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("FileServerWriteSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "copyBehavior": z.unknown().nullish(),
  "metadata": z.array(MetadataItemCreate).nullish(),
});

const AzureFileStorageWriteSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureFileStorageWriteSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "copyBehavior": z.unknown().nullish(),
  "metadata": z.array(MetadataItemCreate).nullish(),
});

const LakeHouseWriteSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("LakeHouseWriteSettings"),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "copyBehavior": z.unknown().nullish(),
  "metadata": z.array(MetadataItemCreate).nullish(),
});

const StoreWriteSettingsCreate: z.ZodType = z.union([
  SftpWriteSettingsCreate,
  AzureBlobStorageWriteSettingsCreate,
  AzureBlobFSWriteSettingsCreate,
  AzureDataLakeStoreWriteSettingsCreate,
  FileServerWriteSettingsCreate,
  AzureFileStorageWriteSettingsCreate,
  LakeHouseWriteSettingsCreate,
  z.looseObject({
    "type": z.string().nullish(),
    "maxConcurrentConnections": z.unknown().nullish(),
    "disableMetricsCollection": z.unknown().nullish(),
    "copyBehavior": z.unknown().nullish(),
    "metadata": z.array(MetadataItemCreate).nullish(),
  }),
]);

const DelimitedTextWriteSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("DelimitedTextWriteSettings").nullish(),
  "quoteAllText": z.unknown().nullish(),
  "fileExtension": z.unknown().nullish(),
  "maxRowsPerFile": z.unknown().nullish(),
  "fileNamePrefix": z.unknown().nullish(),
});

const DelimitedTextSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("DelimitedTextSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "storeSettings": StoreWriteSettingsCreate.nullish(),
  "formatSettings": DelimitedTextWriteSettingsCreate.nullish(),
});

const JsonWriteSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("JsonWriteSettings").nullish(),
  "filePattern": z.unknown().nullish(),
});

const JsonSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("JsonSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "storeSettings": StoreWriteSettingsCreate.nullish(),
  "formatSettings": JsonWriteSettingsCreate.nullish(),
});

const OrcWriteSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("OrcWriteSettings").nullish(),
  "maxRowsPerFile": z.unknown().nullish(),
  "fileNamePrefix": z.unknown().nullish(),
});

const OrcSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("OrcSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "storeSettings": StoreWriteSettingsCreate.nullish(),
  "formatSettings": OrcWriteSettingsCreate.nullish(),
});

const RestSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("RestSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "requestMethod": z.unknown().nullish(),
  "additionalHeaders": z.unknown().nullish(),
  "httpRequestTimeout": z.unknown().nullish(),
  "requestInterval": z.unknown().nullish(),
  "httpCompressionType": z.unknown().nullish(),
});

const TeradataImportCommandCreate: z.ZodType = z.looseObject({
  "type": z.literal("TeradataImportCommand").nullish(),
  "additionalFormatOptions": z.unknown().nullish(),
});

const TeradataSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("TeradataSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "importSettings": TeradataImportCommandCreate.nullish(),
});

const AzurePostgreSqlSinkUpsertSettingsCreate: z.ZodType = z.object({
  "keys": z.unknown().nullish(),
});

const AzurePostgreSqlSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzurePostgreSqlSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "preCopyScript": z.unknown().nullish(),
  "writeMethod": z.string().nullish(),
  "upsertSettings": AzurePostgreSqlSinkUpsertSettingsCreate.nullish(),
});

const AzureMySqlSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureMySqlSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "preCopyScript": z.unknown().nullish(),
});

const AzureDatabricksDeltaLakeImportCommandCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDatabricksDeltaLakeImportCommand").nullish(),
  "dateFormat": z.unknown().nullish(),
  "timestampFormat": z.unknown().nullish(),
});

const AzureDatabricksDeltaLakeSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDatabricksDeltaLakeSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "preCopyScript": z.unknown().nullish(),
  "importSettings": AzureDatabricksDeltaLakeImportCommandCreate.nullish(),
});

const DWCopyCommandDefaultValueCreate: z.ZodType = z.object({
  "columnName": z.unknown().nullish(),
  "defaultValue": z.unknown().nullish(),
});

const DWCopyCommandSettingsCreate: z.ZodType = z.object({
  "defaultValues": z.array(DWCopyCommandDefaultValueCreate).nullish(),
  "additionalOptions": z.record(z.string(), z.string().nullable()).nullish(),
});

const WarehouseSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("WarehouseSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "preCopyScript": z.unknown().nullish(),
  "allowCopyCommand": z.unknown().nullish(),
  "copyCommandSettings": DWCopyCommandSettingsCreate.nullish(),
  "tableOption": z.unknown().nullish(),
  "writeBehavior": z.unknown().nullish(),
});

const SapCloudForCustomerSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapCloudForCustomerSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "writeBehavior": z.string().nullish(),
  "httpRequestTimeout": z.unknown().nullish(),
});

const AzureQueueSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureQueueSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
});

const AzureTableSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureTableSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "azureTableDefaultPartitionKeyValue": z.unknown().nullish(),
  "azureTablePartitionKeyName": z.unknown().nullish(),
  "azureTableRowKeyName": z.unknown().nullish(),
  "azureTableInsertType": z.unknown().nullish(),
});

const AvroWriteSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("AvroWriteSettings").nullish(),
  "recordName": z.string().nullish(),
  "recordNamespace": z.string().nullish(),
  "maxRowsPerFile": z.unknown().nullish(),
  "fileNamePrefix": z.unknown().nullish(),
});

const AvroSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("AvroSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "storeSettings": StoreWriteSettingsCreate.nullish(),
  "formatSettings": AvroWriteSettingsCreate.nullish(),
});

const ParquetWriteSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("ParquetWriteSettings").nullish(),
  "maxRowsPerFile": z.unknown().nullish(),
  "fileNamePrefix": z.unknown().nullish(),
});

const ParquetSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("ParquetSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "storeSettings": StoreWriteSettingsCreate.nullish(),
  "formatSettings": ParquetWriteSettingsCreate.nullish(),
});

const BinarySinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("BinarySink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "storeSettings": StoreWriteSettingsCreate.nullish(),
});

const IcebergWriteSettingsCreate: z.ZodType = z.looseObject({
  "type": z.literal("IcebergWriteSettings").nullish(),
});

const IcebergSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("IcebergSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "storeSettings": StoreWriteSettingsCreate.nullish(),
  "formatSettings": IcebergWriteSettingsCreate.nullish(),
});

const BlobSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("BlobSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "blobWriterOverwriteFiles": z.unknown().nullish(),
  "blobWriterDateTimeFormat": z.unknown().nullish(),
  "blobWriterAddHeader": z.unknown().nullish(),
  "copyBehavior": z.unknown().nullish(),
  "metadata": z.array(MetadataItemCreate).nullish(),
});

const FileSystemSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("FileSystemSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "copyBehavior": z.unknown().nullish(),
});

const DocumentDbCollectionSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("DocumentDbCollectionSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "nestingSeparator": z.unknown().nullish(),
  "writeBehavior": z.unknown().nullish(),
});

const CosmosDbSqlApiSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("CosmosDbSqlApiSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "writeBehavior": z.unknown().nullish(),
});

const SqlUpsertSettingsCreate: z.ZodType = z.object({
  "useTempDB": z.unknown().nullish(),
  "interimSchemaName": z.unknown().nullish(),
  "keys": z.unknown().nullish(),
});

const SqlSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("SqlSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "sqlWriterStoredProcedureName": z.unknown().nullish(),
  "sqlWriterTableType": z.unknown().nullish(),
  "preCopyScript": z.unknown().nullish(),
  "storedProcedureParameters": z.unknown().nullish(),
  "storedProcedureTableTypeParameterName": z.unknown().nullish(),
  "tableOption": z.unknown().nullish(),
  "sqlWriterUseTableLock": z.unknown().nullish(),
  "writeBehavior": z.unknown().nullish(),
  "upsertSettings": SqlUpsertSettingsCreate.nullish(),
});

const SqlServerSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("SqlServerSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "sqlWriterStoredProcedureName": z.unknown().nullish(),
  "sqlWriterTableType": z.unknown().nullish(),
  "preCopyScript": z.unknown().nullish(),
  "storedProcedureParameters": z.unknown().nullish(),
  "storedProcedureTableTypeParameterName": z.unknown().nullish(),
  "tableOption": z.unknown().nullish(),
  "sqlWriterUseTableLock": z.unknown().nullish(),
  "writeBehavior": z.unknown().nullish(),
  "upsertSettings": SqlUpsertSettingsCreate.nullish(),
});

const AzureSqlSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureSqlSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "sqlWriterStoredProcedureName": z.unknown().nullish(),
  "sqlWriterTableType": z.unknown().nullish(),
  "preCopyScript": z.unknown().nullish(),
  "storedProcedureParameters": z.unknown().nullish(),
  "storedProcedureTableTypeParameterName": z.unknown().nullish(),
  "tableOption": z.unknown().nullish(),
  "sqlWriterUseTableLock": z.unknown().nullish(),
  "writeBehavior": z.unknown().nullish(),
  "upsertSettings": SqlUpsertSettingsCreate.nullish(),
});

const SqlMISinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("SqlMISink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "sqlWriterStoredProcedureName": z.unknown().nullish(),
  "sqlWriterTableType": z.unknown().nullish(),
  "preCopyScript": z.unknown().nullish(),
  "storedProcedureParameters": z.unknown().nullish(),
  "storedProcedureTableTypeParameterName": z.unknown().nullish(),
  "tableOption": z.unknown().nullish(),
  "sqlWriterUseTableLock": z.unknown().nullish(),
  "writeBehavior": z.unknown().nullish(),
  "upsertSettings": SqlUpsertSettingsCreate.nullish(),
});

const PolybaseSettingsCreate: z.ZodType = z.looseObject({
  "rejectType": z.string().nullish(),
  "rejectValue": z.unknown().nullish(),
  "rejectSampleValue": z.unknown().nullish(),
  "useTypeDefault": z.unknown().nullish(),
});

const SqlDWUpsertSettingsCreate: z.ZodType = z.object({
  "interimSchemaName": z.unknown().nullish(),
  "keys": z.unknown().nullish(),
});

const SqlDWSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("SqlDWSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "preCopyScript": z.unknown().nullish(),
  "allowPolyBase": z.unknown().nullish(),
  "polyBaseSettings": PolybaseSettingsCreate.nullish(),
  "allowCopyCommand": z.unknown().nullish(),
  "copyCommandSettings": DWCopyCommandSettingsCreate.nullish(),
  "tableOption": z.unknown().nullish(),
  "sqlWriterUseTableLock": z.unknown().nullish(),
  "writeBehavior": z.unknown().nullish(),
  "upsertSettings": SqlDWUpsertSettingsCreate.nullish(),
});

const SnowflakeImportCopyCommandCreate: z.ZodType = z.looseObject({
  "type": z.literal("SnowflakeImportCopyCommand").nullish(),
  "additionalCopyOptions": z.record(z.string(), z.unknown().nullable())
    .nullish(),
  "additionalFormatOptions": z.record(z.string(), z.unknown().nullable())
    .nullish(),
  "storageIntegration": z.unknown().nullish(),
});

const SnowflakeSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("SnowflakeSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "preCopyScript": z.unknown().nullish(),
  "importSettings": SnowflakeImportCopyCommandCreate.nullish(),
});

const SnowflakeV2SinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("SnowflakeV2Sink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "preCopyScript": z.unknown().nullish(),
  "importSettings": SnowflakeImportCopyCommandCreate.nullish(),
});

const OracleSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("OracleSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "preCopyScript": z.unknown().nullish(),
});

const AzureDataLakeStoreSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDataLakeStoreSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "copyBehavior": z.unknown().nullish(),
  "enableAdlsSingleFileParallel": z.unknown().nullish(),
});

const AzureBlobFSSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureBlobFSSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "copyBehavior": z.unknown().nullish(),
  "metadata": z.array(MetadataItemCreate).nullish(),
});

const AzureSearchIndexSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureSearchIndexSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "writeBehavior": z.string().nullish(),
});

const OdbcSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("OdbcSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "preCopyScript": z.unknown().nullish(),
});

const InformixSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("InformixSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "preCopyScript": z.unknown().nullish(),
});

const MicrosoftAccessSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("MicrosoftAccessSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "preCopyScript": z.unknown().nullish(),
});

const DynamicsSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("DynamicsSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "writeBehavior": z.string().nullish(),
  "ignoreNullValues": z.unknown().nullish(),
  "alternateKeyName": z.unknown().nullish(),
  "bypassBusinessLogicExecution": z.unknown().nullish(),
  "bypassPowerAutomateFlows": z.unknown().nullish(),
});

const DynamicsCrmSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("DynamicsCrmSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "writeBehavior": z.string().nullish(),
  "ignoreNullValues": z.unknown().nullish(),
  "alternateKeyName": z.unknown().nullish(),
  "bypassBusinessLogicExecution": z.unknown().nullish(),
  "bypassPowerAutomateFlows": z.unknown().nullish(),
});

const CommonDataServiceForAppsSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("CommonDataServiceForAppsSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "writeBehavior": z.string().nullish(),
  "ignoreNullValues": z.unknown().nullish(),
  "alternateKeyName": z.unknown().nullish(),
  "bypassBusinessLogicExecution": z.unknown().nullish(),
  "bypassPowerAutomateFlows": z.unknown().nullish(),
});

const AzureDataExplorerSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDataExplorerSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "ingestionMappingName": z.unknown().nullish(),
  "ingestionMappingAsJson": z.unknown().nullish(),
  "flushImmediately": z.unknown().nullish(),
});

const SalesforceSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("SalesforceSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "writeBehavior": z.string().nullish(),
  "externalIdFieldName": z.unknown().nullish(),
  "ignoreNullValues": z.unknown().nullish(),
});

const SalesforceServiceCloudSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("SalesforceServiceCloudSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "writeBehavior": z.string().nullish(),
  "externalIdFieldName": z.unknown().nullish(),
  "ignoreNullValues": z.unknown().nullish(),
});

const MongoDbAtlasSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("MongoDbAtlasSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "writeBehavior": z.unknown().nullish(),
});

const MongoDbV2SinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("MongoDbV2Sink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "writeBehavior": z.unknown().nullish(),
});

const CosmosDbMongoDbApiSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("CosmosDbMongoDbApiSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "writeBehavior": z.unknown().nullish(),
});

const LakeHouseTableSinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("LakeHouseTableSink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "tableActionOption": z.unknown().nullish(),
  "partitionOption": z.unknown().nullish(),
  "partitionNameList": z.unknown().nullish(),
});

const SalesforceV2SinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("SalesforceV2Sink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "writeBehavior": z.string().nullish(),
  "externalIdFieldName": z.unknown().nullish(),
  "ignoreNullValues": z.unknown().nullish(),
});

const SalesforceServiceCloudV2SinkCreate: z.ZodType = z.looseObject({
  "type": z.literal("SalesforceServiceCloudV2Sink"),
  "writeBatchSize": z.unknown().nullish(),
  "writeBatchTimeout": z.unknown().nullish(),
  "sinkRetryCount": z.unknown().nullish(),
  "sinkRetryWait": z.unknown().nullish(),
  "maxConcurrentConnections": z.unknown().nullish(),
  "disableMetricsCollection": z.unknown().nullish(),
  "writeBehavior": z.string().nullish(),
  "externalIdFieldName": z.unknown().nullish(),
  "ignoreNullValues": z.unknown().nullish(),
});

const CopySinkCreate: z.ZodType = z.union([
  DelimitedTextSinkCreate,
  JsonSinkCreate,
  OrcSinkCreate,
  RestSinkCreate,
  TeradataSinkCreate,
  AzurePostgreSqlSinkCreate,
  AzureMySqlSinkCreate,
  AzureDatabricksDeltaLakeSinkCreate,
  WarehouseSinkCreate,
  SapCloudForCustomerSinkCreate,
  AzureQueueSinkCreate,
  AzureTableSinkCreate,
  AvroSinkCreate,
  ParquetSinkCreate,
  BinarySinkCreate,
  IcebergSinkCreate,
  BlobSinkCreate,
  FileSystemSinkCreate,
  DocumentDbCollectionSinkCreate,
  CosmosDbSqlApiSinkCreate,
  SqlSinkCreate,
  SqlServerSinkCreate,
  AzureSqlSinkCreate,
  SqlMISinkCreate,
  SqlDWSinkCreate,
  SnowflakeSinkCreate,
  SnowflakeV2SinkCreate,
  OracleSinkCreate,
  AzureDataLakeStoreSinkCreate,
  AzureBlobFSSinkCreate,
  AzureSearchIndexSinkCreate,
  OdbcSinkCreate,
  InformixSinkCreate,
  MicrosoftAccessSinkCreate,
  DynamicsSinkCreate,
  DynamicsCrmSinkCreate,
  CommonDataServiceForAppsSinkCreate,
  AzureDataExplorerSinkCreate,
  SalesforceSinkCreate,
  SalesforceServiceCloudSinkCreate,
  MongoDbAtlasSinkCreate,
  MongoDbV2SinkCreate,
  CosmosDbMongoDbApiSinkCreate,
  LakeHouseTableSinkCreate,
  SalesforceV2SinkCreate,
  SalesforceServiceCloudV2SinkCreate,
  z.looseObject({
    "type": z.string().nullish(),
    "writeBatchSize": z.unknown().nullish(),
    "writeBatchTimeout": z.unknown().nullish(),
    "sinkRetryCount": z.unknown().nullish(),
    "sinkRetryWait": z.unknown().nullish(),
    "maxConcurrentConnections": z.unknown().nullish(),
    "disableMetricsCollection": z.unknown().nullish(),
  }),
]);

const StagingSettingsCreate: z.ZodType = z.looseObject({
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "path": z.unknown().nullish(),
  "enableCompression": z.unknown().nullish(),
});

const RedirectIncompatibleRowSettingsCreate: z.ZodType = z.looseObject({
  "linkedServiceName": z.unknown().nullish(),
  "path": z.unknown().nullish(),
});

const LogStorageSettingsCreate: z.ZodType = z.looseObject({
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "path": z.unknown().nullish(),
  "logLevel": z.unknown().nullish(),
  "enableReliableLogging": z.unknown().nullish(),
});

const CopyActivityLogSettingsCreate: z.ZodType = z.object({
  "logLevel": z.unknown().nullish(),
  "enableReliableLogging": z.unknown().nullish(),
});

const LogLocationSettingsCreate: z.ZodType = z.object({
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "path": z.unknown().nullish(),
});

const LogSettingsCreate: z.ZodType = z.object({
  "enableCopyActivityLog": z.unknown().nullish(),
  "copyActivityLogSettings": CopyActivityLogSettingsCreate.nullish(),
  "logLocationSettings": LogLocationSettingsCreate.nullish(),
});

const SkipErrorFileCreate: z.ZodType = z.object({
  "fileMissing": z.unknown().nullish(),
  "dataInconsistency": z.unknown().nullish(),
});

const CopyActivityTypePropertiesCreate: z.ZodType = z.object({
  "source": CopySourceCreate.nullish(),
  "sink": CopySinkCreate.nullish(),
  "translator": z.unknown().nullish(),
  "enableStaging": z.unknown().nullish(),
  "stagingSettings": StagingSettingsCreate.nullish(),
  "parallelCopies": z.unknown().nullish(),
  "dataIntegrationUnits": z.unknown().nullish(),
  "enableSkipIncompatibleRow": z.unknown().nullish(),
  "redirectIncompatibleRowSettings": RedirectIncompatibleRowSettingsCreate
    .nullish(),
  "logStorageSettings": LogStorageSettingsCreate.nullish(),
  "logSettings": LogSettingsCreate.nullish(),
  "preserveRules": z.array(z.unknown()).nullish(),
  "preserve": z.array(z.unknown()).nullish(),
  "validateDataConsistency": z.unknown().nullish(),
  "skipErrorFile": SkipErrorFileCreate.nullish(),
});

const DatasetReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const CopyActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("Copy"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": CopyActivityTypePropertiesCreate.nullish(),
  "inputs": z.array(DatasetReferenceCreate).nullish(),
  "outputs": z.array(DatasetReferenceCreate).nullish(),
});

const HDInsightHiveActivityTypePropertiesCreate: z.ZodType = z.object({
  "storageLinkedServices": z.array(LinkedServiceReferenceCreate).nullish(),
  "arguments": z.array(z.unknown()).nullish(),
  "getDebugInfo": z.string().nullish(),
  "scriptPath": z.unknown().nullish(),
  "scriptLinkedService": LinkedServiceReferenceCreate.nullish(),
  "defines": z.record(z.string(), z.unknown().nullable()).nullish(),
  "variables": z.record(z.string(), z.unknown().nullable()).nullish(),
  "queryTimeout": z.number().int().nullish(),
});

const HDInsightHiveActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("HDInsightHive"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": HDInsightHiveActivityTypePropertiesCreate.nullish(),
});

const HDInsightPigActivityTypePropertiesCreate: z.ZodType = z.object({
  "storageLinkedServices": z.array(LinkedServiceReferenceCreate).nullish(),
  "arguments": z.unknown().nullish(),
  "getDebugInfo": z.string().nullish(),
  "scriptPath": z.unknown().nullish(),
  "scriptLinkedService": LinkedServiceReferenceCreate.nullish(),
  "defines": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const HDInsightPigActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("HDInsightPig"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": HDInsightPigActivityTypePropertiesCreate.nullish(),
});

const HDInsightMapReduceActivityTypePropertiesCreate: z.ZodType = z.object({
  "storageLinkedServices": z.array(LinkedServiceReferenceCreate).nullish(),
  "arguments": z.array(z.unknown()).nullish(),
  "getDebugInfo": z.string().nullish(),
  "className": z.unknown().nullish(),
  "jarFilePath": z.unknown().nullish(),
  "jarLinkedService": LinkedServiceReferenceCreate.nullish(),
  "jarLibs": z.array(z.unknown()).nullish(),
  "defines": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const HDInsightMapReduceActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("HDInsightMapReduce"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": HDInsightMapReduceActivityTypePropertiesCreate.nullish(),
});

const HDInsightStreamingActivityTypePropertiesCreate: z.ZodType = z.object({
  "storageLinkedServices": z.array(LinkedServiceReferenceCreate).nullish(),
  "arguments": z.array(z.unknown()).nullish(),
  "getDebugInfo": z.string().nullish(),
  "mapper": z.unknown().nullish(),
  "reducer": z.unknown().nullish(),
  "input": z.unknown().nullish(),
  "output": z.unknown().nullish(),
  "filePaths": z.array(z.unknown()).nullish(),
  "fileLinkedService": LinkedServiceReferenceCreate.nullish(),
  "combiner": z.unknown().nullish(),
  "commandEnvironment": z.array(z.unknown()).nullish(),
  "defines": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const HDInsightStreamingActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("HDInsightStreaming"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": HDInsightStreamingActivityTypePropertiesCreate.nullish(),
});

const HDInsightSparkActivityTypePropertiesCreate: z.ZodType = z.object({
  "rootPath": z.unknown().nullish(),
  "entryFilePath": z.unknown().nullish(),
  "arguments": z.array(z.unknown()).nullish(),
  "getDebugInfo": z.string().nullish(),
  "sparkJobLinkedService": LinkedServiceReferenceCreate.nullish(),
  "className": z.string().nullish(),
  "proxyUser": z.unknown().nullish(),
  "sparkConfig": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const HDInsightSparkActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("HDInsightSpark"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": HDInsightSparkActivityTypePropertiesCreate.nullish(),
});

const SecureStringCreate: z.ZodType = z.object({
  "type": z.literal("SecureString"),
  "value": z.string().nullish(),
});

const AzureKeyVaultSecretReferenceCreate: z.ZodType = z.object({
  "type": z.literal("AzureKeyVaultSecret"),
  "store": LinkedServiceReferenceCreate.nullish(),
  "secretName": z.unknown().nullish(),
  "secretVersion": z.unknown().nullish(),
});

const SecretBaseCreate: z.ZodType = z.union([
  SecureStringCreate,
  AzureKeyVaultSecretReferenceCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const SSISAccessCredentialCreate: z.ZodType = z.object({
  "domain": z.unknown().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
});

const SSISChildPackageCreate: z.ZodType = z.object({
  "packagePath": z.unknown().nullish(),
  "packageName": z.string().nullish(),
  "packageContent": z.unknown().nullish(),
  "packageLastModifiedDate": z.string().nullish(),
});

const SSISPackageLocationTypePropertiesCreate: z.ZodType = z.object({
  "packagePassword": SecretBaseCreate.nullish(),
  "accessCredential": SSISAccessCredentialCreate.nullish(),
  "configurationPath": z.unknown().nullish(),
  "configurationAccessCredential": SSISAccessCredentialCreate.nullish(),
  "packageName": z.string().nullish(),
  "packageContent": z.unknown().nullish(),
  "packageLastModifiedDate": z.string().nullish(),
  "childPackages": z.array(SSISChildPackageCreate).nullish(),
});

const SSISPackageLocationCreate: z.ZodType = z.object({
  "packagePath": z.unknown().nullish(),
  "type": z.string().nullish(),
  "typeProperties": SSISPackageLocationTypePropertiesCreate.nullish(),
});

const SecureStringCreate2: z.ZodType = z.object({
  "type": z.literal("SecureString").nullish(),
  "value": z.string().nullish(),
});

const SSISExecutionCredentialCreate: z.ZodType = z.object({
  "domain": z.unknown().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecureStringCreate2.nullish(),
});

const IntegrationRuntimeReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const SSISExecutionParameterCreate: z.ZodType = z.object({
  "value": z.unknown().nullish(),
});

const SSISPropertyOverrideCreate: z.ZodType = z.object({
  "value": z.unknown().nullish(),
  "isSensitive": z.boolean().nullish(),
});

const SSISLogLocationTypePropertiesCreate: z.ZodType = z.object({
  "accessCredential": SSISAccessCredentialCreate.nullish(),
  "logRefreshInterval": z.unknown().nullish(),
});

const SSISLogLocationCreate: z.ZodType = z.object({
  "logPath": z.unknown().nullish(),
  "type": z.string().nullish(),
  "typeProperties": SSISLogLocationTypePropertiesCreate.nullish(),
});

const ExecuteSSISPackageActivityTypePropertiesCreate: z.ZodType = z.object({
  "packageLocation": SSISPackageLocationCreate.nullish(),
  "runtime": z.unknown().nullish(),
  "loggingLevel": z.unknown().nullish(),
  "environmentPath": z.unknown().nullish(),
  "executionCredential": SSISExecutionCredentialCreate.nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
  "projectParameters": z.record(
    z.string(),
    SSISExecutionParameterCreate.nullable(),
  ).nullish(),
  "packageParameters": z.record(
    z.string(),
    SSISExecutionParameterCreate.nullable(),
  ).nullish(),
  "projectConnectionManagers": z.record(
    z.string(),
    z.record(z.string(), SSISExecutionParameterCreate.nullable()).nullable(),
  ).nullish(),
  "packageConnectionManagers": z.record(
    z.string(),
    z.record(z.string(), SSISExecutionParameterCreate.nullable()).nullable(),
  ).nullish(),
  "propertyOverrides": z.record(
    z.string(),
    SSISPropertyOverrideCreate.nullable(),
  ).nullish(),
  "logLocation": SSISLogLocationCreate.nullish(),
});

const ExecuteSSISPackageActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("ExecuteSSISPackage"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": ExecuteSSISPackageActivityTypePropertiesCreate.nullish(),
});

const CustomActivityReferenceObjectCreate: z.ZodType = z.object({
  "linkedServices": z.array(LinkedServiceReferenceCreate).nullish(),
  "datasets": z.array(DatasetReferenceCreate).nullish(),
});

const CustomActivityTypePropertiesCreate: z.ZodType = z.object({
  "command": z.unknown().nullish(),
  "resourceLinkedService": LinkedServiceReferenceCreate.nullish(),
  "folderPath": z.unknown().nullish(),
  "referenceObjects": CustomActivityReferenceObjectCreate.nullish(),
  "extendedProperties": z.record(z.string(), z.unknown().nullable()).nullish(),
  "retentionTimeInDays": z.unknown().nullish(),
  "autoUserSpecification": z.unknown().nullish(),
});

const CustomActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("Custom"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": CustomActivityTypePropertiesCreate.nullish(),
});

const SqlServerStoredProcedureActivityTypePropertiesCreate: z.ZodType = z
  .object({
    "storedProcedureName": z.unknown().nullish(),
    "storedProcedureParameters": z.unknown().nullish(),
  });

const SqlServerStoredProcedureActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("SqlServerStoredProcedure"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": SqlServerStoredProcedureActivityTypePropertiesCreate
    .nullish(),
});

const ExecutePipelineActivityPolicyCreate: z.ZodType = z.looseObject({
  "secureInput": z.boolean().nullish(),
});

const PipelineReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
  "name": z.string().nullish(),
});

const ExecutePipelineActivityTypePropertiesCreate: z.ZodType = z.object({
  "pipeline": PipelineReferenceCreate.nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).nullish(),
  "waitOnCompletion": z.boolean().nullish(),
});

const ExecutePipelineActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("ExecutePipeline"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "policy": ExecutePipelineActivityPolicyCreate.nullish(),
  "typeProperties": ExecutePipelineActivityTypePropertiesCreate.nullish(),
});

const DeleteActivityTypePropertiesCreate: z.ZodType = z.object({
  "recursive": z.unknown().nullish(),
  "maxConcurrentConnections": z.number().int().nullish(),
  "enableLogging": z.unknown().nullish(),
  "logStorageSettings": LogStorageSettingsCreate.nullish(),
  "dataset": DatasetReferenceCreate.nullish(),
  "storeSettings": StoreReadSettingsCreate.nullish(),
});

const DeleteActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("Delete"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": DeleteActivityTypePropertiesCreate.nullish(),
});

const AzureDataExplorerCommandActivityTypePropertiesCreate: z.ZodType = z
  .object({
    "command": z.unknown().nullish(),
    "commandTimeout": z.unknown().nullish(),
  });

const AzureDataExplorerCommandActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("AzureDataExplorerCommand"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": AzureDataExplorerCommandActivityTypePropertiesCreate
    .nullish(),
});

const LookupActivityTypePropertiesCreate: z.ZodType = z.object({
  "source": CopySourceCreate.nullish(),
  "dataset": DatasetReferenceCreate.nullish(),
  "firstRowOnly": z.unknown().nullish(),
  "treatDecimalAsString": z.unknown().nullish(),
});

const LookupActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("Lookup"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": LookupActivityTypePropertiesCreate.nullish(),
});

const CredentialReferenceCreate: z.ZodType = z.looseObject({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
});

const WebActivityAuthenticationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "pfx": SecretBaseCreate.nullish(),
  "username": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
  "resource": z.unknown().nullish(),
  "userTenant": z.unknown().nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const WebActivityTypePropertiesCreate: z.ZodType = z.object({
  "method": z.string().nullish(),
  "url": z.unknown().nullish(),
  "headers": z.record(z.string(), z.unknown().nullable()).nullish(),
  "body": z.unknown().nullish(),
  "authentication": WebActivityAuthenticationCreate.nullish(),
  "disableCertValidation": z.boolean().nullish(),
  "httpRequestTimeout": z.unknown().nullish(),
  "turnOffAsync": z.boolean().nullish(),
  "datasets": z.array(DatasetReferenceCreate).nullish(),
  "linkedServices": z.array(LinkedServiceReferenceCreate).nullish(),
  "connectVia": IntegrationRuntimeReferenceCreate.nullish(),
});

const WebActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("WebActivity"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": WebActivityTypePropertiesCreate.nullish(),
});

const ParquetReadSettingsCreate2: z.ZodType = z.looseObject({
  "type": z.literal("ParquetReadSettings"),
  "compressionProperties": CompressionReadSettingsCreate.nullish(),
});

const DelimitedTextReadSettingsCreate2: z.ZodType = z.looseObject({
  "type": z.literal("DelimitedTextReadSettings"),
  "skipLineCount": z.unknown().nullish(),
  "compressionProperties": CompressionReadSettingsCreate.nullish(),
});

const JsonReadSettingsCreate2: z.ZodType = z.looseObject({
  "type": z.literal("JsonReadSettings"),
  "compressionProperties": CompressionReadSettingsCreate.nullish(),
});

const XmlReadSettingsCreate2: z.ZodType = z.looseObject({
  "type": z.literal("XmlReadSettings"),
  "compressionProperties": CompressionReadSettingsCreate.nullish(),
  "validationMode": z.unknown().nullish(),
  "detectDataType": z.unknown().nullish(),
  "namespaces": z.unknown().nullish(),
  "namespacePrefixes": z.unknown().nullish(),
});

const BinaryReadSettingsCreate2: z.ZodType = z.looseObject({
  "type": z.literal("BinaryReadSettings"),
  "compressionProperties": CompressionReadSettingsCreate.nullish(),
});

const FormatReadSettingsCreate: z.ZodType = z.union([
  ParquetReadSettingsCreate2,
  DelimitedTextReadSettingsCreate2,
  JsonReadSettingsCreate2,
  XmlReadSettingsCreate2,
  BinaryReadSettingsCreate2,
  z.looseObject({
    "type": z.string().nullish(),
  }),
]);

const GetMetadataActivityTypePropertiesCreate: z.ZodType = z.object({
  "dataset": DatasetReferenceCreate.nullish(),
  "fieldList": z.array(z.unknown()).nullish(),
  "storeSettings": StoreReadSettingsCreate.nullish(),
  "formatSettings": FormatReadSettingsCreate.nullish(),
});

const GetMetadataActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("GetMetadata"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": GetMetadataActivityTypePropertiesCreate.nullish(),
});

const ExpressionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "value": z.string().nullish(),
});

const IfConditionActivityTypePropertiesCreate: z.ZodType = z.object({
  "expression": ExpressionCreate.nullish(),
  "ifTrueActivities": z.array(z.lazy(() => ActivityCreate)).nullish(),
  "ifFalseActivities": z.array(z.lazy(() => ActivityCreate)).nullish(),
});

const IfConditionActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("IfCondition"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "typeProperties": IfConditionActivityTypePropertiesCreate.nullish(),
});

const SwitchCaseCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "activities": z.array(z.lazy(() => ActivityCreate)).nullish(),
});

const SwitchActivityTypePropertiesCreate: z.ZodType = z.object({
  "on": ExpressionCreate.nullish(),
  "cases": z.array(SwitchCaseCreate).nullish(),
  "defaultActivities": z.array(z.lazy(() => ActivityCreate)).nullish(),
});

const SwitchActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("Switch"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "typeProperties": SwitchActivityTypePropertiesCreate.nullish(),
});

const ForEachActivityTypePropertiesCreate: z.ZodType = z.object({
  "isSequential": z.boolean().nullish(),
  "batchCount": z.number().int().nullish(),
  "items": ExpressionCreate.nullish(),
  "activities": z.array(z.lazy(() => ActivityCreate)).nullish(),
});

const ForEachActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("ForEach"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "typeProperties": ForEachActivityTypePropertiesCreate.nullish(),
});

const AzureMLWebServiceFileCreate: z.ZodType = z.object({
  "filePath": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
});

const AzureMLBatchExecutionActivityTypePropertiesCreate: z.ZodType = z.object({
  "globalParameters": z.record(z.string(), z.unknown().nullable()).nullish(),
  "webServiceOutputs": z.record(
    z.string(),
    AzureMLWebServiceFileCreate.nullable(),
  ).nullish(),
  "webServiceInputs": z.record(
    z.string(),
    AzureMLWebServiceFileCreate.nullable(),
  ).nullish(),
});

const AzureMLBatchExecutionActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("AzureMLBatchExecution"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": AzureMLBatchExecutionActivityTypePropertiesCreate.nullish(),
});

const AzureMLUpdateResourceActivityTypePropertiesCreate: z.ZodType = z.object({
  "trainedModelName": z.unknown().nullish(),
  "trainedModelLinkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "trainedModelFilePath": z.unknown().nullish(),
});

const AzureMLUpdateResourceActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("AzureMLUpdateResource"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": AzureMLUpdateResourceActivityTypePropertiesCreate.nullish(),
});

const AzureMLExecutePipelineActivityTypePropertiesCreate: z.ZodType = z.object({
  "mlPipelineId": z.unknown().nullish(),
  "mlPipelineEndpointId": z.unknown().nullish(),
  "version": z.unknown().nullish(),
  "experimentName": z.unknown().nullish(),
  "mlPipelineParameters": z.unknown().nullish(),
  "dataPathAssignments": z.unknown().nullish(),
  "mlParentRunId": z.unknown().nullish(),
  "continueOnStepFailure": z.unknown().nullish(),
});

const AzureMLExecutePipelineActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("AzureMLExecutePipeline"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": AzureMLExecutePipelineActivityTypePropertiesCreate
    .nullish(),
});

const DataLakeAnalyticsUSQLActivityTypePropertiesCreate: z.ZodType = z.object({
  "scriptPath": z.unknown().nullish(),
  "scriptLinkedService": LinkedServiceReferenceCreate.nullish(),
  "degreeOfParallelism": z.unknown().nullish(),
  "priority": z.unknown().nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).nullish(),
  "runtimeVersion": z.unknown().nullish(),
  "compilationMode": z.unknown().nullish(),
});

const DataLakeAnalyticsUSQLActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("DataLakeAnalyticsU-SQL"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": DataLakeAnalyticsUSQLActivityTypePropertiesCreate.nullish(),
});

const WaitActivityTypePropertiesCreate: z.ZodType = z.object({
  "waitTimeInSeconds": z.unknown().nullish(),
});

const WaitActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("Wait"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "typeProperties": WaitActivityTypePropertiesCreate.nullish(),
});

const FailActivityTypePropertiesCreate: z.ZodType = z.object({
  "message": z.unknown().nullish(),
  "errorCode": z.unknown().nullish(),
});

const FailActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("Fail"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "typeProperties": FailActivityTypePropertiesCreate.nullish(),
});

const UntilActivityTypePropertiesCreate: z.ZodType = z.object({
  "expression": ExpressionCreate.nullish(),
  "timeout": z.unknown().nullish(),
  "activities": z.array(z.lazy(() => ActivityCreate)).nullish(),
});

const UntilActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("Until"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "typeProperties": UntilActivityTypePropertiesCreate.nullish(),
});

const ValidationActivityTypePropertiesCreate: z.ZodType = z.object({
  "timeout": z.unknown().nullish(),
  "sleep": z.unknown().nullish(),
  "minimumSize": z.unknown().nullish(),
  "childItems": z.unknown().nullish(),
  "dataset": DatasetReferenceCreate.nullish(),
});

const ValidationActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("Validation"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "typeProperties": ValidationActivityTypePropertiesCreate.nullish(),
});

const FilterActivityTypePropertiesCreate: z.ZodType = z.object({
  "items": ExpressionCreate.nullish(),
  "condition": ExpressionCreate.nullish(),
});

const FilterActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("Filter"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "typeProperties": FilterActivityTypePropertiesCreate.nullish(),
});

const DatabricksNotebookActivityTypePropertiesCreate: z.ZodType = z.object({
  "notebookPath": z.unknown().nullish(),
  "baseParameters": z.record(z.string(), z.unknown().nullable()).nullish(),
  "libraries": z.array(z.record(z.string(), z.unknown().nullable())).nullish(),
});

const DatabricksNotebookActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("DatabricksNotebook"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": DatabricksNotebookActivityTypePropertiesCreate.nullish(),
});

const DatabricksSparkJarActivityTypePropertiesCreate: z.ZodType = z.object({
  "mainClassName": z.unknown().nullish(),
  "parameters": z.array(z.unknown()).nullish(),
  "libraries": z.array(z.record(z.string(), z.unknown().nullable())).nullish(),
});

const DatabricksSparkJarActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("DatabricksSparkJar"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": DatabricksSparkJarActivityTypePropertiesCreate.nullish(),
});

const DatabricksSparkPythonActivityTypePropertiesCreate: z.ZodType = z.object({
  "pythonFile": z.unknown().nullish(),
  "parameters": z.array(z.unknown()).nullish(),
  "libraries": z.array(z.record(z.string(), z.unknown().nullable())).nullish(),
});

const DatabricksSparkPythonActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("DatabricksSparkPython"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": DatabricksSparkPythonActivityTypePropertiesCreate.nullish(),
});

const DatabricksJobActivityTypePropertiesCreate: z.ZodType = z.object({
  "jobId": z.unknown().nullish(),
  "jobParameters": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const DatabricksJobActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("DatabricksJob"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": DatabricksJobActivityTypePropertiesCreate.nullish(),
});

const SetVariableActivityTypePropertiesCreate: z.ZodType = z.object({
  "variableName": z.string().nullish(),
  "value": z.unknown().nullish(),
  "setSystemVariable": z.boolean().nullish(),
});

const SecureInputOutputPolicyCreate: z.ZodType = z.object({
  "secureInput": z.boolean().nullish(),
  "secureOutput": z.boolean().nullish(),
});

const SetVariableActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("SetVariable"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "typeProperties": SetVariableActivityTypePropertiesCreate.nullish(),
  "policy": SecureInputOutputPolicyCreate.nullish(),
});

const AppendVariableActivityTypePropertiesCreate: z.ZodType = z.object({
  "variableName": z.string().nullish(),
  "value": z.unknown().nullish(),
});

const AppendVariableActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("AppendVariable"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "typeProperties": AppendVariableActivityTypePropertiesCreate.nullish(),
});

const AzureFunctionActivityTypePropertiesCreate: z.ZodType = z.object({
  "method": z.string().nullish(),
  "functionName": z.unknown().nullish(),
  "headers": z.record(z.string(), z.unknown().nullable()).nullish(),
  "body": z.unknown().nullish(),
});

const AzureFunctionActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("AzureFunctionActivity"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": AzureFunctionActivityTypePropertiesCreate.nullish(),
});

const WebHookActivityTypePropertiesCreate: z.ZodType = z.object({
  "method": z.string().nullish(),
  "url": z.unknown().nullish(),
  "timeout": z.string().nullish(),
  "headers": z.record(z.string(), z.unknown().nullable()).nullish(),
  "body": z.unknown().nullish(),
  "authentication": WebActivityAuthenticationCreate.nullish(),
  "reportStatusOnCallBack": z.unknown().nullish(),
});

const WebHookActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("WebHook"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "typeProperties": WebHookActivityTypePropertiesCreate.nullish(),
  "policy": SecureInputOutputPolicyCreate.nullish(),
});

const DataFlowReferenceCreate: z.ZodType = z.looseObject({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
  "datasetParameters": z.unknown().nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const DataFlowStagingInfoCreate: z.ZodType = z.object({
  "linkedService": LinkedServiceReferenceCreate.nullish(),
  "folderPath": z.unknown().nullish(),
});

const ContinuationSettingsReferenceCreate: z.ZodType = z.object({
  "continuationTtlInMinutes": z.unknown().nullish(),
  "idleCondition": z.unknown().nullish(),
  "customizedCheckpointKey": z.unknown().nullish(),
});

const ExecuteDataFlowActivityTypePropertiesComputeCreate: z.ZodType = z.object({
  "computeType": z.unknown().nullish(),
  "coreCount": z.unknown().nullish(),
});

const ExecuteDataFlowActivityTypePropertiesCreate: z.ZodType = z.object({
  "dataFlow": DataFlowReferenceCreate.nullish(),
  "staging": DataFlowStagingInfoCreate.nullish(),
  "integrationRuntime": IntegrationRuntimeReferenceCreate.nullish(),
  "continuationSettings": ContinuationSettingsReferenceCreate.nullish(),
  "compute": ExecuteDataFlowActivityTypePropertiesComputeCreate.nullish(),
  "traceLevel": z.unknown().nullish(),
  "continueOnError": z.unknown().nullish(),
  "runConcurrently": z.unknown().nullish(),
  "sourceStagingConcurrency": z.unknown().nullish(),
});

const ExecuteDataFlowActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("ExecuteDataFlow"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": ExecuteDataFlowActivityTypePropertiesCreate.nullish(),
});

const PowerQuerySinkCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "dataset": DatasetReferenceCreate.nullish(),
  "linkedService": LinkedServiceReferenceCreate.nullish(),
  "flowlet": DataFlowReferenceCreate.nullish(),
  "schemaLinkedService": LinkedServiceReferenceCreate.nullish(),
  "rejectedDataLinkedService": LinkedServiceReferenceCreate.nullish(),
  "script": z.string().nullish(),
});

const PowerQuerySinkMappingCreate: z.ZodType = z.object({
  "queryName": z.string().nullish(),
  "dataflowSinks": z.array(PowerQuerySinkCreate).nullish(),
});

const ExecutePowerQueryActivityTypePropertiesCreate: z.ZodType = z.object({
  "dataFlow": DataFlowReferenceCreate.nullish(),
  "staging": DataFlowStagingInfoCreate.nullish(),
  "integrationRuntime": IntegrationRuntimeReferenceCreate.nullish(),
  "continuationSettings": ContinuationSettingsReferenceCreate.nullish(),
  "compute": ExecuteDataFlowActivityTypePropertiesComputeCreate.nullish(),
  "traceLevel": z.unknown().nullish(),
  "continueOnError": z.unknown().nullish(),
  "runConcurrently": z.unknown().nullish(),
  "sourceStagingConcurrency": z.unknown().nullish(),
  "sinks": z.record(z.string(), PowerQuerySinkCreate.nullable()).nullish(),
  "queries": z.array(PowerQuerySinkMappingCreate).nullish(),
});

const ExecuteWranglingDataflowActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("ExecuteWranglingDataflow"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "typeProperties": ExecutePowerQueryActivityTypePropertiesCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
});

const ScriptActivityParameterCreate: z.ZodType = z.object({
  "name": z.unknown().nullish(),
  "type": z.string().nullish(),
  "value": z.unknown().nullish(),
  "direction": z.string().nullish(),
  "size": z.number().int().nullish(),
});

const ScriptActivityScriptBlockCreate: z.ZodType = z.object({
  "text": z.unknown().nullish(),
  "type": z.unknown().nullish(),
  "parameters": z.array(ScriptActivityParameterCreate).nullish(),
});

const ScriptActivityTypePropertiesLogSettingsCreate: z.ZodType = z.object({
  "logDestination": z.string().nullish(),
  "logLocationSettings": LogLocationSettingsCreate.nullish(),
});

const ScriptActivityTypePropertiesCreate: z.ZodType = z.object({
  "scriptBlockExecutionTimeout": z.unknown().nullish(),
  "scripts": z.array(ScriptActivityScriptBlockCreate).nullish(),
  "logSettings": ScriptActivityTypePropertiesLogSettingsCreate.nullish(),
  "returnMultistatementResult": z.unknown().nullish(),
  "treatDecimalAsString": z.unknown().nullish(),
});

const ScriptActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("Script"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": ScriptActivityTypePropertiesCreate.nullish(),
});

const SynapseNotebookReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.unknown().nullish(),
});

const BigDataPoolParametrizationReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.unknown().nullish(),
});

const NotebookParameterCreate: z.ZodType = z.object({
  "value": z.unknown().nullish(),
  "type": z.string().nullish(),
});

const SparkConfigurationParametrizationReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.unknown().nullish(),
});

const SynapseNotebookActivityTypePropertiesCreate: z.ZodType = z.object({
  "notebook": SynapseNotebookReferenceCreate.nullish(),
  "sparkPool": BigDataPoolParametrizationReferenceCreate.nullish(),
  "parameters": z.record(z.string(), NotebookParameterCreate.nullable())
    .nullish(),
  "executorSize": z.unknown().nullish(),
  "conf": z.unknown().nullish(),
  "driverSize": z.unknown().nullish(),
  "numExecutors": z.unknown().nullish(),
  "configurationType": z.string().nullish(),
  "targetSparkConfiguration": SparkConfigurationParametrizationReferenceCreate
    .nullish(),
  "sparkConfig": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const SynapseNotebookActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("SynapseNotebook"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": SynapseNotebookActivityTypePropertiesCreate.nullish(),
});

const SynapseSparkJobReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.unknown().nullish(),
});

const SynapseSparkJobActivityTypePropertiesCreate: z.ZodType = z.object({
  "sparkJob": SynapseSparkJobReferenceCreate.nullish(),
  "args": z.array(z.unknown()).nullish(),
  "file": z.unknown().nullish(),
  "scanFolder": z.unknown().nullish(),
  "className": z.unknown().nullish(),
  "files": z.array(z.unknown()).nullish(),
  "pythonCodeReference": z.array(z.unknown()).nullish(),
  "filesV2": z.array(z.unknown()).nullish(),
  "targetBigDataPool": BigDataPoolParametrizationReferenceCreate.nullish(),
  "executorSize": z.unknown().nullish(),
  "conf": z.unknown().nullish(),
  "driverSize": z.unknown().nullish(),
  "numExecutors": z.unknown().nullish(),
  "configurationType": z.string().nullish(),
  "targetSparkConfiguration": SparkConfigurationParametrizationReferenceCreate
    .nullish(),
  "sparkConfig": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const SynapseSparkJobDefinitionActivityCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "type": z.literal("SparkJob"),
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "onInactiveMarkAs": z.string().nullish(),
  "dependsOn": z.array(ActivityDependencyCreate).nullish(),
  "userProperties": z.array(UserPropertyCreate).nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "policy": ActivityPolicyCreate.nullish(),
  "typeProperties": SynapseSparkJobActivityTypePropertiesCreate.nullish(),
});

const ActivityCreate: z.ZodType = z.union([
  ControlActivityCreate,
  ExecutionActivityCreate,
  CopyActivityCreate,
  HDInsightHiveActivityCreate,
  HDInsightPigActivityCreate,
  HDInsightMapReduceActivityCreate,
  HDInsightStreamingActivityCreate,
  HDInsightSparkActivityCreate,
  ExecuteSSISPackageActivityCreate,
  CustomActivityCreate,
  SqlServerStoredProcedureActivityCreate,
  ExecutePipelineActivityCreate,
  DeleteActivityCreate,
  AzureDataExplorerCommandActivityCreate,
  LookupActivityCreate,
  WebActivityCreate,
  GetMetadataActivityCreate,
  IfConditionActivityCreate,
  SwitchActivityCreate,
  ForEachActivityCreate,
  AzureMLBatchExecutionActivityCreate,
  AzureMLUpdateResourceActivityCreate,
  AzureMLExecutePipelineActivityCreate,
  DataLakeAnalyticsUSQLActivityCreate,
  WaitActivityCreate,
  FailActivityCreate,
  UntilActivityCreate,
  ValidationActivityCreate,
  FilterActivityCreate,
  DatabricksNotebookActivityCreate,
  DatabricksSparkJarActivityCreate,
  DatabricksSparkPythonActivityCreate,
  DatabricksJobActivityCreate,
  SetVariableActivityCreate,
  AppendVariableActivityCreate,
  AzureFunctionActivityCreate,
  WebHookActivityCreate,
  ExecuteDataFlowActivityCreate,
  ExecuteWranglingDataflowActivityCreate,
  ScriptActivityCreate,
  SynapseNotebookActivityCreate,
  SynapseSparkJobDefinitionActivityCreate,
  z.looseObject({
    "name": z.string().nullish(),
    "type": z.string().nullish(),
    "description": z.string().nullish(),
    "state": z.string().nullish(),
    "onInactiveMarkAs": z.string().nullish(),
    "dependsOn": z.array(ActivityDependencyCreate).nullish(),
    "userProperties": z.array(UserPropertyCreate).nullish(),
  }),
]);

const ParameterSpecificationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "defaultValue": z.unknown().nullish(),
});

const VariableSpecificationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "defaultValue": z.unknown().nullish(),
});

const PipelineFolderCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const PipelineElapsedTimeMetricPolicyCreate: z.ZodType = z.object({
  "duration": z.unknown().nullish(),
});

const PipelinePolicyCreate: z.ZodType = z.object({
  "elapsedTimeMetric": PipelineElapsedTimeMetricPolicyCreate.nullish(),
});

const PipelineCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "activities": z.array(ActivityCreate).nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "variables": z.record(z.string(), VariableSpecificationCreate.nullable())
    .nullish(),
  "concurrency": z.number().int().nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "runDimensions": z.record(z.string(), z.unknown().nullable()).nullish(),
  "folder": PipelineFolderCreate.nullish(),
  "policy": PipelinePolicyCreate.nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const ActivityDependency: z.ZodType = z.looseObject({
  "activity": z.string().describe("Activity name.").nullish(),
  "dependencyConditions": z.array(z.string()).describe(
    "Match-Condition for the dependency.",
  ).nullish(),
});

const UserProperty: z.ZodType = z.looseObject({
  "name": z.string().describe("User property name.").nullish(),
  "value": z.unknown().describe(
    "User property value. Type: string (or Expression with resultType string).",
  ).nullish(),
});

const Activity: z.ZodType = z.looseObject({
  "name": z.string().describe("Activity name.").nullish(),
  "type": z.string().describe("Type of activity.").nullish(),
  "description": z.string().describe("Activity description.").nullish(),
  "state": z.string().describe(
    "Activity state. This is an optional property and if not provided, the state will be Active by default.",
  ).nullish(),
  "onInactiveMarkAs": z.string().describe(
    "Status result of the activity when the state is set to Inactive. This is an optional property and if not provided when the activity is inactive, the status will be Succeeded by default.",
  ).nullish(),
  "dependsOn": z.array(ActivityDependency).describe(
    "Activity depends on condition.",
  ).nullish(),
  "userProperties": z.array(UserProperty).describe("Activity user properties.")
    .nullish(),
});

const ParameterSpecification: z.ZodType = z.looseObject({
  "type": z.string().describe("Parameter type.").nullish(),
  "defaultValue": z.unknown().describe("Default value of parameter.").nullish(),
});

const VariableSpecification: z.ZodType = z.looseObject({
  "type": z.string().describe("Variable type.").nullish(),
  "defaultValue": z.unknown().describe("Default value of variable.").nullish(),
});

const PipelineFolder: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "The name of the folder that this Pipeline is in.",
  ).nullish(),
});

const PipelineElapsedTimeMetricPolicy: z.ZodType = z.looseObject({
  "duration": z.unknown().describe(
    "TimeSpan value, after which an Azure Monitoring Metric is fired.",
  ).nullish(),
});

const PipelinePolicy: z.ZodType = z.looseObject({
  "elapsedTimeMetric": PipelineElapsedTimeMetricPolicy.describe(
    "Pipeline ElapsedTime Metric Policy.",
  ).nullish(),
});

const Pipeline: z.ZodType = z.looseObject({
  "description": z.string().describe("The description of the pipeline.")
    .nullish(),
  "activities": z.array(Activity).describe("List of activities in pipeline.")
    .nullish(),
  "parameters": z.record(z.string(), ParameterSpecification.nullable())
    .describe("List of parameters for pipeline.").nullish(),
  "variables": z.record(z.string(), VariableSpecification.nullable()).describe(
    "List of variables for pipeline.",
  ).nullish(),
  "concurrency": z.number().int().describe(
    "The max number of concurrent runs for the pipeline.",
  ).nullish(),
  "annotations": z.array(z.unknown()).describe(
    "List of tags that can be used for describing the Pipeline.",
  ).nullish(),
  "runDimensions": z.record(z.string(), z.unknown().nullable()).describe(
    "Dimensions emitted by Pipeline.",
  ).nullish(),
  "folder": PipelineFolder.describe(
    "The folder that this Pipeline is in. If not specified, Pipeline will appear at the root level.",
  ).nullish(),
  "policy": PipelinePolicy.describe("Pipeline Policy.").nullish(),
});

const PipelineResource: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The pipeline name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": Pipeline.describe("Properties of the pipeline.").nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PipelineCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "factoryName": z.string().describe("Path parameter factoryName.").optional(),
  "name": z.string().describe(
    "Name of the factory-pipeline (path parameter pipelineName).",
  ).optional(),
  "properties": PipelineInput.describe("Properties of the pipeline.").nullish(),
});

/** Swamp extension model for Microsoft.DataFactory/factories/pipelines. Registered at `@swamp/azure/datafactory/factory-pipeline`. */
export const model = {
  type: "@swamp/azure/datafactory/factory-pipeline",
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
        "Microsoft.DataFactory/factories/pipelines as last read from Azure",
      schema: PipelineResource,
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
      description: "A factory-pipeline found by list, named from its ARM ID",
      schema: PipelineResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the factory-pipeline, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "if-match": z.string().describe(
          "ETag of the pipeline entity.  Should only be specified for update, for which it should match existing entity or can be * for unconditional update.",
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
      description: "Gets a pipeline.",
      arguments: z.object({
        "if-none-match": z.string().describe(
          "ETag of the pipeline entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the factory-pipeline is gone.",
      arguments: z.object({
        "if-none-match": z.string().describe(
          "ETag of the pipeline entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a pipeline.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List factory-pipeline resources; each is stored as an item named from its ARM ID. Operations: listByFactory.",
      arguments: z.object({
        listOperation: z.enum(["listByFactory"]).default("listByFactory")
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
    "createRun": {
      description: "Creates a run of a pipeline.",
      arguments: z.object({
        "referencePipelineRunId": z.string().describe(
          "The pipeline run identifier. If run ID is specified the parameters of the specified run will be used to create a new run.",
        ).optional(),
        "isRecovery": z.boolean().describe(
          "Recovery mode flag. If recovery mode is set to true, the specified referenced pipeline run and the new run will be grouped under the same groupId.",
        ).optional(),
        "startActivityName": z.string().describe(
          "In recovery mode, the rerun will start from this activity. If not specified, all activities will run.",
        ).optional(),
        "startFromFailure": z.boolean().describe(
          "In recovery mode, if set to true, the rerun will start from failed activities. The property will be used only if startActivityName is not specified.",
        ).optional(),
        "body": z.record(z.string(), z.unknown().nullable()).describe(
          "Request body",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["createRun"], "createRun", args, true),
    },
  },
};
