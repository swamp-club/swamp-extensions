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

// Auto-generated extension model for @swamp/azure/datafactory/factory-dataset
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataFactory/factories/datasets.
 *
 * Dataset resource type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/datasets/{datasetName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/datasets/{datasetName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/datasets/{datasetName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/datasets",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataFactory",
    "resourceType": "factories/datasets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/datasets/{datasetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "factoryName": "factoryName",
      "datasetName": "name",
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
        "properties.type",
        "2018-06-01",
        null,
      ],
      [
        "properties.description",
        "2018-06-01",
        null,
      ],
      [
        "properties.structure",
        "2018-06-01",
        null,
      ],
      [
        "properties.schema",
        "2018-06-01",
        null,
      ],
      [
        "properties.linkedServiceName",
        "2018-06-01",
        null,
      ],
      [
        "properties.linkedServiceName.type",
        "2018-06-01",
        null,
      ],
      [
        "properties.linkedServiceName.referenceName",
        "2018-06-01",
        null,
      ],
      [
        "properties.linkedServiceName.parameters",
        "2018-06-01",
        null,
      ],
      [
        "properties.parameters",
        "2018-06-01",
        null,
      ],
      [
        "properties.annotations",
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
    ],
  },
  read: OPS.get,
};

const LinkedServiceReferenceInput = z.object({
  "type": z.string().describe(
    "Linked service reference type. Known values: LinkedServiceReference.",
  ),
  "referenceName": z.string().describe("Reference LinkedService name."),
  "parameters": z.record(z.string(), z.unknown().nullable()).describe(
    "Arguments for LinkedService.",
  ).nullish(),
});

const ParameterSpecificationInput = z.object({
  "type": z.string().describe(
    "Parameter type. Known values: Object, String, Int, Float, Bool, Array, SecureString.",
  ),
  "defaultValue": z.unknown().describe("Default value of parameter.").nullish(),
});

const DatasetFolderInput = z.object({
  "name": z.string().describe("The name of the folder that this Dataset is in.")
    .nullish(),
});

const DatasetInput = z.looseObject({
  "type": z.string().describe("Type of dataset."),
  "description": z.string().describe("Dataset description.").nullish(),
  "structure": z.unknown().describe(
    "Columns that define the structure of the dataset. Type: array (or Expression with resultType array), itemType: DatasetDataElement.",
  ).nullish(),
  "schema": z.unknown().describe(
    "Columns that define the physical type schema of the dataset. Type: array (or Expression with resultType array), itemType: DatasetSchemaDataElement.",
  ).nullish(),
  "linkedServiceName": LinkedServiceReferenceInput.describe(
    "Linked service reference.",
  ),
  "parameters": z.record(z.string(), ParameterSpecificationInput.nullable())
    .describe("Parameters for dataset.").nullish(),
  "annotations": z.array(z.unknown()).describe(
    "List of tags that can be used for describing the Dataset.",
  ).nullish(),
  "folder": DatasetFolderInput.describe(
    "The folder that this Dataset is in. If not specified, Dataset will appear at the root level.",
  ).nullish(),
});

const LinkedServiceReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const ParameterSpecificationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "defaultValue": z.unknown().nullish(),
});

const DatasetFolderCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const TextFormatCreate: z.ZodType = z.looseObject({
  "type": z.literal("TextFormat"),
  "serializer": z.unknown().nullish(),
  "deserializer": z.unknown().nullish(),
  "columnDelimiter": z.unknown().nullish(),
  "rowDelimiter": z.unknown().nullish(),
  "escapeChar": z.unknown().nullish(),
  "quoteChar": z.unknown().nullish(),
  "nullValue": z.unknown().nullish(),
  "encodingName": z.unknown().nullish(),
  "treatEmptyAsNull": z.unknown().nullish(),
  "skipLineCount": z.unknown().nullish(),
  "firstRowAsHeader": z.unknown().nullish(),
});

const JsonFormatCreate: z.ZodType = z.looseObject({
  "type": z.literal("JsonFormat"),
  "serializer": z.unknown().nullish(),
  "deserializer": z.unknown().nullish(),
  "filePattern": z.unknown().nullish(),
  "nestingSeparator": z.unknown().nullish(),
  "encodingName": z.unknown().nullish(),
  "jsonNodeReference": z.unknown().nullish(),
  "jsonPathDefinition": z.unknown().nullish(),
});

const AvroFormatCreate: z.ZodType = z.looseObject({
  "type": z.literal("AvroFormat"),
  "serializer": z.unknown().nullish(),
  "deserializer": z.unknown().nullish(),
});

const OrcFormatCreate: z.ZodType = z.looseObject({
  "type": z.literal("OrcFormat"),
  "serializer": z.unknown().nullish(),
  "deserializer": z.unknown().nullish(),
});

const ParquetFormatCreate: z.ZodType = z.looseObject({
  "type": z.literal("ParquetFormat"),
  "serializer": z.unknown().nullish(),
  "deserializer": z.unknown().nullish(),
});

const DatasetStorageFormatCreate: z.ZodType = z.union([
  TextFormatCreate,
  JsonFormatCreate,
  AvroFormatCreate,
  OrcFormatCreate,
  ParquetFormatCreate,
  z.looseObject({
    "type": z.string().nullish(),
    "serializer": z.unknown().nullish(),
    "deserializer": z.unknown().nullish(),
  }),
]);

const DatasetCompressionCreate: z.ZodType = z.looseObject({
  "type": z.unknown().nullish(),
  "level": z.unknown().nullish(),
});

const AmazonS3DatasetTypePropertiesCreate: z.ZodType = z.object({
  "bucketName": z.unknown().nullish(),
  "key": z.unknown().nullish(),
  "prefix": z.unknown().nullish(),
  "version": z.unknown().nullish(),
  "modifiedDatetimeStart": z.unknown().nullish(),
  "modifiedDatetimeEnd": z.unknown().nullish(),
  "format": DatasetStorageFormatCreate.nullish(),
  "compression": DatasetCompressionCreate.nullish(),
});

const AmazonS3DatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonS3Object"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": AmazonS3DatasetTypePropertiesCreate.nullish(),
});

const AzureBlobStorageLocationCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureBlobStorageLocation"),
  "folderPath": z.unknown().nullish(),
  "fileName": z.unknown().nullish(),
  "container": z.unknown().nullish(),
});

const AzureBlobFSLocationCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureBlobFSLocation"),
  "folderPath": z.unknown().nullish(),
  "fileName": z.unknown().nullish(),
  "fileSystem": z.unknown().nullish(),
});

const AzureDataLakeStoreLocationCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDataLakeStoreLocation"),
  "folderPath": z.unknown().nullish(),
  "fileName": z.unknown().nullish(),
});

const AmazonS3LocationCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonS3Location"),
  "folderPath": z.unknown().nullish(),
  "fileName": z.unknown().nullish(),
  "bucketName": z.unknown().nullish(),
  "version": z.unknown().nullish(),
});

const FileServerLocationCreate: z.ZodType = z.looseObject({
  "type": z.literal("FileServerLocation"),
  "folderPath": z.unknown().nullish(),
  "fileName": z.unknown().nullish(),
});

const AzureFileStorageLocationCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureFileStorageLocation"),
  "folderPath": z.unknown().nullish(),
  "fileName": z.unknown().nullish(),
});

const AmazonS3CompatibleLocationCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonS3CompatibleLocation"),
  "folderPath": z.unknown().nullish(),
  "fileName": z.unknown().nullish(),
  "bucketName": z.unknown().nullish(),
  "version": z.unknown().nullish(),
});

const OracleCloudStorageLocationCreate: z.ZodType = z.looseObject({
  "type": z.literal("OracleCloudStorageLocation"),
  "folderPath": z.unknown().nullish(),
  "fileName": z.unknown().nullish(),
  "bucketName": z.unknown().nullish(),
  "version": z.unknown().nullish(),
});

const GoogleCloudStorageLocationCreate: z.ZodType = z.looseObject({
  "type": z.literal("GoogleCloudStorageLocation"),
  "folderPath": z.unknown().nullish(),
  "fileName": z.unknown().nullish(),
  "bucketName": z.unknown().nullish(),
  "version": z.unknown().nullish(),
});

const FtpServerLocationCreate: z.ZodType = z.looseObject({
  "type": z.literal("FtpServerLocation"),
  "folderPath": z.unknown().nullish(),
  "fileName": z.unknown().nullish(),
});

const SftpLocationCreate: z.ZodType = z.looseObject({
  "type": z.literal("SftpLocation"),
  "folderPath": z.unknown().nullish(),
  "fileName": z.unknown().nullish(),
});

const HttpServerLocationCreate: z.ZodType = z.looseObject({
  "type": z.literal("HttpServerLocation"),
  "folderPath": z.unknown().nullish(),
  "fileName": z.unknown().nullish(),
  "relativeUrl": z.unknown().nullish(),
});

const HdfsLocationCreate: z.ZodType = z.looseObject({
  "type": z.literal("HdfsLocation"),
  "folderPath": z.unknown().nullish(),
  "fileName": z.unknown().nullish(),
});

const LakeHouseLocationCreate: z.ZodType = z.looseObject({
  "type": z.literal("LakeHouseLocation"),
  "folderPath": z.unknown().nullish(),
  "fileName": z.unknown().nullish(),
});

const DatasetLocationCreate: z.ZodType = z.union([
  AzureBlobStorageLocationCreate,
  AzureBlobFSLocationCreate,
  AzureDataLakeStoreLocationCreate,
  AmazonS3LocationCreate,
  FileServerLocationCreate,
  AzureFileStorageLocationCreate,
  AmazonS3CompatibleLocationCreate,
  OracleCloudStorageLocationCreate,
  GoogleCloudStorageLocationCreate,
  FtpServerLocationCreate,
  SftpLocationCreate,
  HttpServerLocationCreate,
  HdfsLocationCreate,
  LakeHouseLocationCreate,
  z.looseObject({
    "type": z.string().nullish(),
    "folderPath": z.unknown().nullish(),
    "fileName": z.unknown().nullish(),
  }),
]);

const AvroDatasetTypePropertiesCreate: z.ZodType = z.object({
  "location": DatasetLocationCreate.nullish(),
  "avroCompressionCodec": z.unknown().nullish(),
  "avroCompressionLevel": z.number().int().nullish(),
});

const AvroDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("Avro"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": AvroDatasetTypePropertiesCreate.nullish(),
});

const ExcelDatasetTypePropertiesCreate: z.ZodType = z.object({
  "location": DatasetLocationCreate.nullish(),
  "sheetName": z.unknown().nullish(),
  "sheetIndex": z.unknown().nullish(),
  "range": z.unknown().nullish(),
  "firstRowAsHeader": z.unknown().nullish(),
  "compression": DatasetCompressionCreate.nullish(),
  "nullValue": z.unknown().nullish(),
});

const ExcelDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("Excel"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": ExcelDatasetTypePropertiesCreate.nullish(),
});

const ParquetDatasetTypePropertiesCreate: z.ZodType = z.object({
  "location": DatasetLocationCreate.nullish(),
  "compressionCodec": z.unknown().nullish(),
});

const ParquetDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("Parquet"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": ParquetDatasetTypePropertiesCreate.nullish(),
});

const DelimitedTextDatasetTypePropertiesCreate: z.ZodType = z.object({
  "location": DatasetLocationCreate.nullish(),
  "columnDelimiter": z.unknown().nullish(),
  "rowDelimiter": z.unknown().nullish(),
  "encodingName": z.unknown().nullish(),
  "compressionCodec": z.unknown().nullish(),
  "compressionLevel": z.unknown().nullish(),
  "quoteChar": z.unknown().nullish(),
  "escapeChar": z.unknown().nullish(),
  "firstRowAsHeader": z.unknown().nullish(),
  "nullValue": z.unknown().nullish(),
});

const DelimitedTextDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("DelimitedText"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": DelimitedTextDatasetTypePropertiesCreate.nullish(),
});

const JsonDatasetTypePropertiesCreate: z.ZodType = z.object({
  "location": DatasetLocationCreate.nullish(),
  "encodingName": z.unknown().nullish(),
  "compression": DatasetCompressionCreate.nullish(),
});

const JsonDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("Json"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": JsonDatasetTypePropertiesCreate.nullish(),
});

const XmlDatasetTypePropertiesCreate: z.ZodType = z.object({
  "location": DatasetLocationCreate.nullish(),
  "encodingName": z.unknown().nullish(),
  "nullValue": z.unknown().nullish(),
  "compression": DatasetCompressionCreate.nullish(),
});

const XmlDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("Xml"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": XmlDatasetTypePropertiesCreate.nullish(),
});

const OrcDatasetTypePropertiesCreate: z.ZodType = z.object({
  "location": DatasetLocationCreate.nullish(),
  "orcCompressionCodec": z.unknown().nullish(),
});

const OrcDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("Orc"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": OrcDatasetTypePropertiesCreate.nullish(),
});

const BinaryDatasetTypePropertiesCreate: z.ZodType = z.object({
  "location": DatasetLocationCreate.nullish(),
  "compression": DatasetCompressionCreate.nullish(),
});

const BinaryDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("Binary"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": BinaryDatasetTypePropertiesCreate.nullish(),
});

const IcebergDatasetTypePropertiesCreate: z.ZodType = z.object({
  "location": DatasetLocationCreate.nullish(),
});

const IcebergDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("Iceberg"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": IcebergDatasetTypePropertiesCreate.nullish(),
});

const AzureBlobDatasetTypePropertiesCreate: z.ZodType = z.object({
  "folderPath": z.unknown().nullish(),
  "tableRootLocation": z.unknown().nullish(),
  "fileName": z.unknown().nullish(),
  "modifiedDatetimeStart": z.unknown().nullish(),
  "modifiedDatetimeEnd": z.unknown().nullish(),
  "format": DatasetStorageFormatCreate.nullish(),
  "compression": DatasetCompressionCreate.nullish(),
});

const AzureBlobDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureBlob"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": AzureBlobDatasetTypePropertiesCreate.nullish(),
});

const AzureTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
});

const AzureTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": AzureTableDatasetTypePropertiesCreate.nullish(),
});

const AzureSqlTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "table": z.unknown().nullish(),
});

const AzureSqlTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureSqlTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": AzureSqlTableDatasetTypePropertiesCreate.nullish(),
});

const AzureSqlMITableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "table": z.unknown().nullish(),
});

const AzureSqlMITableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureSqlMITable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": AzureSqlMITableDatasetTypePropertiesCreate.nullish(),
});

const AzureSqlDWTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "table": z.unknown().nullish(),
});

const AzureSqlDWTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureSqlDWTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": AzureSqlDWTableDatasetTypePropertiesCreate.nullish(),
});

const CassandraTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "keyspace": z.unknown().nullish(),
});

const CassandraTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("CassandraTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": CassandraTableDatasetTypePropertiesCreate.nullish(),
});

const CustomDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("CustomDataset"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": z.unknown().nullish(),
});

const CosmosDbSqlApiCollectionDatasetTypePropertiesCreate: z.ZodType = z.object(
  {
    "collectionName": z.unknown().nullish(),
  },
);

const CosmosDbSqlApiCollectionDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("CosmosDbSqlApiCollection"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": CosmosDbSqlApiCollectionDatasetTypePropertiesCreate
    .nullish(),
});

const DocumentDbCollectionDatasetTypePropertiesCreate: z.ZodType = z.object({
  "collectionName": z.unknown().nullish(),
});

const DocumentDbCollectionDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("DocumentDbCollection"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": DocumentDbCollectionDatasetTypePropertiesCreate.nullish(),
});

const DynamicsEntityDatasetTypePropertiesCreate: z.ZodType = z.object({
  "entityName": z.unknown().nullish(),
});

const DynamicsEntityDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("DynamicsEntity"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": DynamicsEntityDatasetTypePropertiesCreate.nullish(),
});

const DynamicsCrmEntityDatasetTypePropertiesCreate: z.ZodType = z.object({
  "entityName": z.unknown().nullish(),
});

const DynamicsCrmEntityDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("DynamicsCrmEntity"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": DynamicsCrmEntityDatasetTypePropertiesCreate.nullish(),
});

const CommonDataServiceForAppsEntityDatasetTypePropertiesCreate: z.ZodType = z
  .object({
    "entityName": z.unknown().nullish(),
  });

const CommonDataServiceForAppsEntityDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("CommonDataServiceForAppsEntity"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": CommonDataServiceForAppsEntityDatasetTypePropertiesCreate
    .nullish(),
});

const AzureDataLakeStoreDatasetTypePropertiesCreate: z.ZodType = z.object({
  "folderPath": z.unknown().nullish(),
  "fileName": z.unknown().nullish(),
  "format": DatasetStorageFormatCreate.nullish(),
  "compression": DatasetCompressionCreate.nullish(),
});

const AzureDataLakeStoreDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDataLakeStoreFile"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": AzureDataLakeStoreDatasetTypePropertiesCreate.nullish(),
});

const AzureBlobFSDatasetTypePropertiesCreate: z.ZodType = z.object({
  "folderPath": z.unknown().nullish(),
  "fileName": z.unknown().nullish(),
  "format": DatasetStorageFormatCreate.nullish(),
  "compression": DatasetCompressionCreate.nullish(),
});

const AzureBlobFSDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureBlobFSFile"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": AzureBlobFSDatasetTypePropertiesCreate.nullish(),
});

const Office365DatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "predicate": z.unknown().nullish(),
});

const Office365DatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("Office365Table"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": Office365DatasetTypePropertiesCreate.nullish(),
});

const FileShareDatasetTypePropertiesCreate: z.ZodType = z.object({
  "folderPath": z.unknown().nullish(),
  "fileName": z.unknown().nullish(),
  "modifiedDatetimeStart": z.unknown().nullish(),
  "modifiedDatetimeEnd": z.unknown().nullish(),
  "format": DatasetStorageFormatCreate.nullish(),
  "fileFilter": z.unknown().nullish(),
  "compression": DatasetCompressionCreate.nullish(),
});

const FileShareDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("FileShare"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": FileShareDatasetTypePropertiesCreate.nullish(),
});

const MongoDbCollectionDatasetTypePropertiesCreate: z.ZodType = z.object({
  "collectionName": z.unknown().nullish(),
});

const MongoDbCollectionDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("MongoDbCollection"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": MongoDbCollectionDatasetTypePropertiesCreate.nullish(),
});

const MongoDbAtlasCollectionDatasetTypePropertiesCreate: z.ZodType = z.object({
  "collection": z.unknown().nullish(),
});

const MongoDbAtlasCollectionDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("MongoDbAtlasCollection"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": MongoDbAtlasCollectionDatasetTypePropertiesCreate.nullish(),
});

const MongoDbV2CollectionDatasetTypePropertiesCreate: z.ZodType = z.object({
  "collection": z.unknown().nullish(),
});

const MongoDbV2CollectionDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("MongoDbV2Collection"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": MongoDbV2CollectionDatasetTypePropertiesCreate.nullish(),
});

const CosmosDbMongoDbApiCollectionDatasetTypePropertiesCreate: z.ZodType = z
  .object({
    "collection": z.unknown().nullish(),
  });

const CosmosDbMongoDbApiCollectionDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("CosmosDbMongoDbApiCollection"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": CosmosDbMongoDbApiCollectionDatasetTypePropertiesCreate
    .nullish(),
});

const ODataResourceDatasetTypePropertiesCreate: z.ZodType = z.object({
  "path": z.unknown().nullish(),
});

const ODataResourceDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("ODataResource"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": ODataResourceDatasetTypePropertiesCreate.nullish(),
});

const OracleTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "table": z.unknown().nullish(),
});

const OracleTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("OracleTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": OracleTableDatasetTypePropertiesCreate.nullish(),
});

const AmazonRdsForOracleTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "schema": z.unknown().nullish(),
  "table": z.unknown().nullish(),
});

const AmazonRdsForOracleTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonRdsForOracleTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": AmazonRdsForOracleTableDatasetTypePropertiesCreate
    .nullish(),
});

const TeradataTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "database": z.unknown().nullish(),
  "table": z.unknown().nullish(),
});

const TeradataTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("TeradataTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": TeradataTableDatasetTypePropertiesCreate.nullish(),
});

const AzureMySqlTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "table": z.unknown().nullish(),
});

const AzureMySqlTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureMySqlTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": AzureMySqlTableDatasetTypePropertiesCreate.nullish(),
});

const AmazonRedshiftTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "table": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
});

const AmazonRedshiftTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonRedshiftTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": AmazonRedshiftTableDatasetTypePropertiesCreate.nullish(),
});

const Db2TableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "table": z.unknown().nullish(),
});

const Db2TableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("Db2Table"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": Db2TableDatasetTypePropertiesCreate.nullish(),
});

const RelationalTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
});

const RelationalTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("RelationalTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": RelationalTableDatasetTypePropertiesCreate.nullish(),
});

const InformixTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
});

const InformixTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("InformixTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": InformixTableDatasetTypePropertiesCreate.nullish(),
});

const OdbcTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
});

const OdbcTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("OdbcTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": OdbcTableDatasetTypePropertiesCreate.nullish(),
});

const MySqlTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
});

const MySqlTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("MySqlTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": MySqlTableDatasetTypePropertiesCreate.nullish(),
});

const PostgreSqlTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "table": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
});

const PostgreSqlTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("PostgreSqlTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": PostgreSqlTableDatasetTypePropertiesCreate.nullish(),
});

const PostgreSqlV2TableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "table": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
});

const PostgreSqlV2TableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("PostgreSqlV2Table"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": PostgreSqlV2TableDatasetTypePropertiesCreate.nullish(),
});

const MicrosoftAccessTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
});

const MicrosoftAccessTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("MicrosoftAccessTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": MicrosoftAccessTableDatasetTypePropertiesCreate.nullish(),
});

const SalesforceObjectDatasetTypePropertiesCreate: z.ZodType = z.object({
  "objectApiName": z.unknown().nullish(),
});

const SalesforceObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SalesforceObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": SalesforceObjectDatasetTypePropertiesCreate.nullish(),
});

const SalesforceServiceCloudObjectDatasetTypePropertiesCreate: z.ZodType = z
  .object({
    "objectApiName": z.unknown().nullish(),
  });

const SalesforceServiceCloudObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SalesforceServiceCloudObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": SalesforceServiceCloudObjectDatasetTypePropertiesCreate
    .nullish(),
});

const SybaseTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
});

const SybaseTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SybaseTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": SybaseTableDatasetTypePropertiesCreate.nullish(),
});

const SapBwCubeDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapBwCube"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
});

const SapCloudForCustomerResourceDatasetTypePropertiesCreate: z.ZodType = z
  .object({
    "path": z.unknown().nullish(),
  });

const SapCloudForCustomerResourceDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapCloudForCustomerResource"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": SapCloudForCustomerResourceDatasetTypePropertiesCreate
    .nullish(),
});

const SapEccResourceDatasetTypePropertiesCreate: z.ZodType = z.object({
  "path": z.unknown().nullish(),
});

const SapEccResourceDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapEccResource"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": SapEccResourceDatasetTypePropertiesCreate.nullish(),
});

const SapHanaTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "schema": z.unknown().nullish(),
  "table": z.unknown().nullish(),
});

const SapHanaTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapHanaTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": SapHanaTableDatasetTypePropertiesCreate.nullish(),
});

const SapOpenHubTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "openHubDestinationName": z.unknown().nullish(),
  "excludeLastRequest": z.unknown().nullish(),
  "baseRequestId": z.unknown().nullish(),
});

const SapOpenHubTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapOpenHubTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": SapOpenHubTableDatasetTypePropertiesCreate.nullish(),
});

const SqlServerTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "table": z.unknown().nullish(),
});

const SqlServerTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SqlServerTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": SqlServerTableDatasetTypePropertiesCreate.nullish(),
});

const AmazonRdsForSqlServerTableDatasetTypePropertiesCreate: z.ZodType = z
  .object({
    "schema": z.unknown().nullish(),
    "table": z.unknown().nullish(),
  });

const AmazonRdsForSqlServerTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonRdsForSqlServerTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": AmazonRdsForSqlServerTableDatasetTypePropertiesCreate
    .nullish(),
});

const RestResourceDatasetTypePropertiesCreate: z.ZodType = z.object({
  "relativeUrl": z.unknown().nullish(),
  "requestMethod": z.unknown().nullish(),
  "requestBody": z.unknown().nullish(),
  "additionalHeaders": z.record(z.string(), z.unknown().nullable()).nullish(),
  "paginationRules": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const RestResourceDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("RestResource"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": RestResourceDatasetTypePropertiesCreate.nullish(),
});

const SapTableResourceDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
});

const SapTableResourceDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapTableResource"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": SapTableResourceDatasetTypePropertiesCreate.nullish(),
});

const SapOdpResourceDatasetTypePropertiesCreate: z.ZodType = z.object({
  "context": z.unknown().nullish(),
  "objectName": z.unknown().nullish(),
});

const SapOdpResourceDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SapOdpResource"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": SapOdpResourceDatasetTypePropertiesCreate.nullish(),
});

const WebTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "index": z.unknown().nullish(),
  "path": z.unknown().nullish(),
});

const WebTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("WebTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": WebTableDatasetTypePropertiesCreate.nullish(),
});

const AzureSearchIndexDatasetTypePropertiesCreate: z.ZodType = z.object({
  "indexName": z.unknown().nullish(),
});

const AzureSearchIndexDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureSearchIndex"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": AzureSearchIndexDatasetTypePropertiesCreate.nullish(),
});

const HttpDatasetTypePropertiesCreate: z.ZodType = z.object({
  "relativeUrl": z.unknown().nullish(),
  "requestMethod": z.unknown().nullish(),
  "requestBody": z.unknown().nullish(),
  "additionalHeaders": z.unknown().nullish(),
  "format": DatasetStorageFormatCreate.nullish(),
  "compression": DatasetCompressionCreate.nullish(),
});

const HttpDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("HttpFile"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": HttpDatasetTypePropertiesCreate.nullish(),
});

const GenericDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
});

const AmazonMWSObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("AmazonMWSObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const AzurePostgreSqlTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "table": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
});

const AzurePostgreSqlTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzurePostgreSqlTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": AzurePostgreSqlTableDatasetTypePropertiesCreate.nullish(),
});

const ConcurObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("ConcurObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const CouchbaseTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("CouchbaseTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const DrillDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "table": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
});

const DrillTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("DrillTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": DrillDatasetTypePropertiesCreate.nullish(),
});

const EloquaObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("EloquaObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const GoogleBigQueryDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "table": z.unknown().nullish(),
  "dataset": z.unknown().nullish(),
});

const GoogleBigQueryObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("GoogleBigQueryObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GoogleBigQueryDatasetTypePropertiesCreate.nullish(),
});

const GoogleBigQueryV2DatasetTypePropertiesCreate: z.ZodType = z.object({
  "table": z.unknown().nullish(),
  "dataset": z.unknown().nullish(),
});

const GoogleBigQueryV2ObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("GoogleBigQueryV2Object"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GoogleBigQueryV2DatasetTypePropertiesCreate.nullish(),
});

const GreenplumDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "table": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
});

const GreenplumTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("GreenplumTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GreenplumDatasetTypePropertiesCreate.nullish(),
});

const HBaseObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("HBaseObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const HiveDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "table": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
});

const HiveObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("HiveObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": HiveDatasetTypePropertiesCreate.nullish(),
});

const HubspotObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("HubspotObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const ImpalaDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "table": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
});

const ImpalaObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("ImpalaObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": ImpalaDatasetTypePropertiesCreate.nullish(),
});

const JiraTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "table": z.unknown().nullish(),
});

const JiraObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("JiraObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": JiraTableDatasetTypePropertiesCreate.nullish(),
});

const MagentoObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("MagentoObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const MariaDBTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("MariaDBTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const AzureMariaDBTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureMariaDBTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const MarketoObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("MarketoObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const PaypalObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("PaypalObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const PhoenixDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "table": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
});

const PhoenixObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("PhoenixObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": PhoenixDatasetTypePropertiesCreate.nullish(),
});

const PrestoDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "table": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
});

const PrestoObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("PrestoObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": PrestoDatasetTypePropertiesCreate.nullish(),
});

const QuickBooksObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("QuickBooksObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const ServiceNowObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("ServiceNowObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const ShopifyObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("ShopifyObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const SparkDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "table": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
});

const SparkObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SparkObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": SparkDatasetTypePropertiesCreate.nullish(),
});

const SquareObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SquareObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const XeroObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("XeroObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const ZohoObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("ZohoObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const NetezzaTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "table": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
});

const NetezzaTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("NetezzaTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": NetezzaTableDatasetTypePropertiesCreate.nullish(),
});

const VerticaDatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "table": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
});

const VerticaTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("VerticaTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": VerticaDatasetTypePropertiesCreate.nullish(),
});

const SalesforceMarketingCloudObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SalesforceMarketingCloudObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const ResponsysObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("ResponsysObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const DynamicsAXResourceDatasetTypePropertiesCreate: z.ZodType = z.object({
  "path": z.unknown().nullish(),
});

const DynamicsAXResourceDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("DynamicsAXResource"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": DynamicsAXResourceDatasetTypePropertiesCreate.nullish(),
});

const OracleServiceCloudObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("OracleServiceCloudObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const AzureDataExplorerDatasetTypePropertiesCreate: z.ZodType = z.object({
  "table": z.unknown().nullish(),
});

const AzureDataExplorerTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDataExplorerTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": AzureDataExplorerDatasetTypePropertiesCreate.nullish(),
});

const GoogleAdWordsObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("GoogleAdWordsObject"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": GenericDatasetTypePropertiesCreate.nullish(),
});

const SnowflakeDatasetTypePropertiesCreate: z.ZodType = z.object({
  "schema": z.unknown().nullish(),
  "table": z.unknown().nullish(),
});

const SnowflakeDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SnowflakeTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": SnowflakeDatasetTypePropertiesCreate.nullish(),
});

const SnowflakeV2DatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SnowflakeV2Table"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": SnowflakeDatasetTypePropertiesCreate.nullish(),
});

const SharePointOnlineListDatasetTypePropertiesCreate: z.ZodType = z.object({
  "listName": z.unknown().nullish(),
});

const SharePointOnlineListResourceDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SharePointOnlineListResource"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": SharePointOnlineListDatasetTypePropertiesCreate.nullish(),
});

const AzureDatabricksDeltaLakeDatasetTypePropertiesCreate: z.ZodType = z.object(
  {
    "table": z.unknown().nullish(),
    "database": z.unknown().nullish(),
  },
);

const AzureDatabricksDeltaLakeDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("AzureDatabricksDeltaLakeDataset"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": AzureDatabricksDeltaLakeDatasetTypePropertiesCreate
    .nullish(),
});

const LakeHouseTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "schema": z.unknown().nullish(),
  "table": z.unknown().nullish(),
});

const LakeHouseTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("LakehouseTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": LakeHouseTableDatasetTypePropertiesCreate.nullish(),
});

const SalesforceV2ObjectDatasetTypePropertiesCreate: z.ZodType = z.object({
  "objectApiName": z.unknown().nullish(),
  "reportId": z.unknown().nullish(),
});

const SalesforceV2ObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SalesforceV2Object"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": SalesforceV2ObjectDatasetTypePropertiesCreate.nullish(),
});

const SalesforceServiceCloudV2ObjectDatasetTypePropertiesCreate: z.ZodType = z
  .object({
    "objectApiName": z.unknown().nullish(),
    "reportId": z.unknown().nullish(),
  });

const SalesforceServiceCloudV2ObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("SalesforceServiceCloudV2Object"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": SalesforceServiceCloudV2ObjectDatasetTypePropertiesCreate
    .nullish(),
});

const WarehouseTableDatasetTypePropertiesCreate: z.ZodType = z.object({
  "schema": z.unknown().nullish(),
  "table": z.unknown().nullish(),
});

const WarehouseTableDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("WarehouseTable"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": WarehouseTableDatasetTypePropertiesCreate.nullish(),
});

const ServiceNowV2DatasetTypePropertiesCreate: z.ZodType = z.object({
  "tableName": z.unknown().nullish(),
  "valueType": z.string().nullish(),
});

const ServiceNowV2ObjectDatasetCreate: z.ZodType = z.looseObject({
  "type": z.literal("ServiceNowV2Object"),
  "description": z.string().nullish(),
  "structure": z.unknown().nullish(),
  "schema": z.unknown().nullish(),
  "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
    .nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DatasetFolderCreate.nullish(),
  "typeProperties": ServiceNowV2DatasetTypePropertiesCreate.nullish(),
});

const DatasetCreate: z.ZodType = z.union([
  AmazonS3DatasetCreate,
  AvroDatasetCreate,
  ExcelDatasetCreate,
  ParquetDatasetCreate,
  DelimitedTextDatasetCreate,
  JsonDatasetCreate,
  XmlDatasetCreate,
  OrcDatasetCreate,
  BinaryDatasetCreate,
  IcebergDatasetCreate,
  AzureBlobDatasetCreate,
  AzureTableDatasetCreate,
  AzureSqlTableDatasetCreate,
  AzureSqlMITableDatasetCreate,
  AzureSqlDWTableDatasetCreate,
  CassandraTableDatasetCreate,
  CustomDatasetCreate,
  CosmosDbSqlApiCollectionDatasetCreate,
  DocumentDbCollectionDatasetCreate,
  DynamicsEntityDatasetCreate,
  DynamicsCrmEntityDatasetCreate,
  CommonDataServiceForAppsEntityDatasetCreate,
  AzureDataLakeStoreDatasetCreate,
  AzureBlobFSDatasetCreate,
  Office365DatasetCreate,
  FileShareDatasetCreate,
  MongoDbCollectionDatasetCreate,
  MongoDbAtlasCollectionDatasetCreate,
  MongoDbV2CollectionDatasetCreate,
  CosmosDbMongoDbApiCollectionDatasetCreate,
  ODataResourceDatasetCreate,
  OracleTableDatasetCreate,
  AmazonRdsForOracleTableDatasetCreate,
  TeradataTableDatasetCreate,
  AzureMySqlTableDatasetCreate,
  AmazonRedshiftTableDatasetCreate,
  Db2TableDatasetCreate,
  RelationalTableDatasetCreate,
  InformixTableDatasetCreate,
  OdbcTableDatasetCreate,
  MySqlTableDatasetCreate,
  PostgreSqlTableDatasetCreate,
  PostgreSqlV2TableDatasetCreate,
  MicrosoftAccessTableDatasetCreate,
  SalesforceObjectDatasetCreate,
  SalesforceServiceCloudObjectDatasetCreate,
  SybaseTableDatasetCreate,
  SapBwCubeDatasetCreate,
  SapCloudForCustomerResourceDatasetCreate,
  SapEccResourceDatasetCreate,
  SapHanaTableDatasetCreate,
  SapOpenHubTableDatasetCreate,
  SqlServerTableDatasetCreate,
  AmazonRdsForSqlServerTableDatasetCreate,
  RestResourceDatasetCreate,
  SapTableResourceDatasetCreate,
  SapOdpResourceDatasetCreate,
  WebTableDatasetCreate,
  AzureSearchIndexDatasetCreate,
  HttpDatasetCreate,
  AmazonMWSObjectDatasetCreate,
  AzurePostgreSqlTableDatasetCreate,
  ConcurObjectDatasetCreate,
  CouchbaseTableDatasetCreate,
  DrillTableDatasetCreate,
  EloquaObjectDatasetCreate,
  GoogleBigQueryObjectDatasetCreate,
  GoogleBigQueryV2ObjectDatasetCreate,
  GreenplumTableDatasetCreate,
  HBaseObjectDatasetCreate,
  HiveObjectDatasetCreate,
  HubspotObjectDatasetCreate,
  ImpalaObjectDatasetCreate,
  JiraObjectDatasetCreate,
  MagentoObjectDatasetCreate,
  MariaDBTableDatasetCreate,
  AzureMariaDBTableDatasetCreate,
  MarketoObjectDatasetCreate,
  PaypalObjectDatasetCreate,
  PhoenixObjectDatasetCreate,
  PrestoObjectDatasetCreate,
  QuickBooksObjectDatasetCreate,
  ServiceNowObjectDatasetCreate,
  ShopifyObjectDatasetCreate,
  SparkObjectDatasetCreate,
  SquareObjectDatasetCreate,
  XeroObjectDatasetCreate,
  ZohoObjectDatasetCreate,
  NetezzaTableDatasetCreate,
  VerticaTableDatasetCreate,
  SalesforceMarketingCloudObjectDatasetCreate,
  ResponsysObjectDatasetCreate,
  DynamicsAXResourceDatasetCreate,
  OracleServiceCloudObjectDatasetCreate,
  AzureDataExplorerTableDatasetCreate,
  GoogleAdWordsObjectDatasetCreate,
  SnowflakeDatasetCreate,
  SnowflakeV2DatasetCreate,
  SharePointOnlineListResourceDatasetCreate,
  AzureDatabricksDeltaLakeDatasetCreate,
  LakeHouseTableDatasetCreate,
  SalesforceV2ObjectDatasetCreate,
  SalesforceServiceCloudV2ObjectDatasetCreate,
  WarehouseTableDatasetCreate,
  ServiceNowV2ObjectDatasetCreate,
  z.looseObject({
    "type": z.string().nullish(),
    "description": z.string().nullish(),
    "structure": z.unknown().nullish(),
    "schema": z.unknown().nullish(),
    "linkedServiceName": LinkedServiceReferenceCreate.nullish(),
    "parameters": z.record(z.string(), ParameterSpecificationCreate.nullable())
      .nullish(),
    "annotations": z.array(z.unknown()).nullish(),
    "folder": DatasetFolderCreate.nullish(),
  }),
]);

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

const LinkedServiceReference = z.looseObject({
  "type": z.string().describe("Linked service reference type.").nullish(),
  "referenceName": z.string().describe("Reference LinkedService name.")
    .nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).describe(
    "Arguments for LinkedService.",
  ).nullish(),
});

const ParameterSpecification = z.looseObject({
  "type": z.string().describe("Parameter type.").nullish(),
  "defaultValue": z.unknown().describe("Default value of parameter.").nullish(),
});

const DatasetFolder = z.looseObject({
  "name": z.string().describe("The name of the folder that this Dataset is in.")
    .nullish(),
});

const Dataset = z.looseObject({
  "type": z.string().describe("Type of dataset.").nullish(),
  "description": z.string().describe("Dataset description.").nullish(),
  "structure": z.unknown().describe(
    "Columns that define the structure of the dataset. Type: array (or Expression with resultType array), itemType: DatasetDataElement.",
  ).nullish(),
  "schema": z.unknown().describe(
    "Columns that define the physical type schema of the dataset. Type: array (or Expression with resultType array), itemType: DatasetSchemaDataElement.",
  ).nullish(),
  "linkedServiceName": LinkedServiceReference.describe(
    "Linked service reference.",
  ).nullish(),
  "parameters": z.record(z.string(), ParameterSpecification.nullable())
    .describe("Parameters for dataset.").nullish(),
  "annotations": z.array(z.unknown()).describe(
    "List of tags that can be used for describing the Dataset.",
  ).nullish(),
  "folder": DatasetFolder.describe(
    "The folder that this Dataset is in. If not specified, Dataset will appear at the root level.",
  ).nullish(),
});

const DatasetResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The dataset name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": Dataset.describe("Dataset properties.").nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DatasetCreate.nullish(),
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
    "Name of the factory-dataset (path parameter datasetName).",
  ).optional(),
  "properties": DatasetInput.describe("Dataset properties.").nullish(),
});

/** Swamp extension model for Microsoft.DataFactory/factories/datasets. Registered at `@swamp/azure/datafactory/factory-dataset`. */
export const model = {
  type: "@swamp/azure/datafactory/factory-dataset",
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
        "Microsoft.DataFactory/factories/datasets as last read from Azure",
      schema: DatasetResource,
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
      description: "A factory-dataset found by list, named from its ARM ID",
      schema: DatasetResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the factory-dataset, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "if-match": z.string().describe(
          "ETag of the dataset entity.  Should only be specified for update, for which it should match existing entity or can be * for unconditional update.",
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
      description: "Gets a dataset.",
      arguments: z.object({
        "if-none-match": z.string().describe(
          "ETag of the dataset entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the factory-dataset is gone.",
      arguments: z.object({
        "if-none-match": z.string().describe(
          "ETag of the dataset entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a dataset.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List factory-dataset resources; each is stored as an item named from its ARM ID. Operations: listByFactory.",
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
  },
};
