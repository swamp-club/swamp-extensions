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

// Auto-generated extension model for @swamp/azure/datafactory/factory-adfcdc
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataFactory/factories/adfcdcs.
 *
 * Change data capture resource type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/adfcdcs/{changeDataCaptureName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/adfcdcs/{changeDataCaptureName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/adfcdcs/{changeDataCaptureName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
    ],
  },
  "list:listByFactory": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/adfcdcs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/adfcdcs/{changeDataCaptureName}/start",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/adfcdcs/{changeDataCaptureName}/stop",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
    ],
  },
  "status": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/adfcdcs/{changeDataCaptureName}/status",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataFactory",
    "resourceType": "factories/adfcdcs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/adfcdcs/{changeDataCaptureName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "factoryName": "factoryName",
      "changeDataCaptureName": "name",
    },
    "knownApiVersions": [
      "2018-06-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ChangeDataCaptureFolderInput = z.object({
  "name": z.string().describe("The name of the folder that this CDC is in.")
    .nullish(),
});

const MapperTableSchemaInput = z.object({
  "name": z.string().describe("Name of the column.").nullish(),
  "dataType": z.string().describe("Data type of the column.").nullish(),
});

const MapperDslConnectorPropertiesInput = z.object({
  "name": z.string().describe("Name of the property.").nullish(),
  "value": z.unknown().describe("Value of the property.").nullish(),
});

const MapperTablePropertiesInput = z.object({
  "schema": z.array(MapperTableSchemaInput).describe(
    "List of columns for the source table.",
  ).nullish(),
  "dslConnectorProperties": z.array(MapperDslConnectorPropertiesInput).describe(
    "List of name/value pairs for connection properties.",
  ).nullish(),
});

const MapperTableInput = z.object({
  "name": z.string().describe("Name of the table.").nullish(),
  "properties": MapperTablePropertiesInput.describe("Table properties.")
    .nullish(),
});

const LinkedServiceReferenceInput = z.object({
  "type": z.string().describe(
    "Linked service reference type. Known values: LinkedServiceReference.",
  ),
  "referenceName": z.string().describe("Reference LinkedService name."),
  "parameters": z.record(z.string(), z.unknown().nullable()).describe(
    "Arguments for LinkedService.",
  ).nullish(),
});

const MapperConnectionInput = z.object({
  "linkedService": LinkedServiceReferenceInput.describe(
    "Linked service reference.",
  ).nullish(),
  "linkedServiceType": z.string().describe(
    "Type of the linked service e.g.: AzureBlobFS.",
  ).nullish(),
  "type": z.string().describe(
    "Type of connection via linked service or dataset. Known values: linkedservicetype.",
  ),
  "isInlineDataset": z.boolean().describe(
    "A boolean indicating whether linked service is of type inline dataset. Currently only inline datasets are supported.",
  ).nullish(),
  "commonDslConnectorProperties": z.array(MapperDslConnectorPropertiesInput)
    .describe("List of name/value pairs for connection properties.").nullish(),
});

const MapperSourceConnectionsInfoInput = z.object({
  "sourceEntities": z.array(MapperTableInput).describe(
    "List of source tables for a source connection.",
  ).nullish(),
  "connection": MapperConnectionInput.describe("Source connection details.")
    .nullish(),
});

const MapperConnectionReferenceInput = z.object({
  "connectionName": z.string().describe("Name of the connection").nullish(),
  "type": z.string().describe(
    "Type of connection via linked service or dataset. Known values: linkedservicetype.",
  ).nullish(),
});

const MapperAttributeReferenceInput = z.object({
  "name": z.string().describe("Name of the column.").nullish(),
  "entity": z.string().describe("Name of the table.").nullish(),
  "entityConnectionReference": MapperConnectionReferenceInput.describe(
    "The connection reference for the connection.",
  ).nullish(),
});

const MapperAttributeMappingInput = z.object({
  "name": z.string().describe("Name of the target column.").nullish(),
  "type": z.string().describe(
    "Type of the CDC attribute mapping. Note: 'Advanced' mapping type is also saved as 'Derived'. Known values: Direct, Derived, Aggregate.",
  ).nullish(),
  "functionName": z.string().describe(
    "Name of the function used for 'Aggregate' and 'Derived' (except 'Advanced') type mapping.",
  ).nullish(),
  "expression": z.string().describe(
    "Expression used for 'Aggregate' and 'Derived' type mapping.",
  ).nullish(),
  "attributeReference": MapperAttributeReferenceInput.describe(
    "Reference of the source column used in the mapping. It is used for 'Direct' mapping type only.",
  ).nullish(),
  "attributeReferences": z.array(MapperAttributeReferenceInput).describe(
    "List of references for source columns. It is used for 'Derived' and 'Aggregate' type mappings only.",
  ).nullish(),
});

const MapperAttributeMappingsInput = z.object({
  "attributeMappings": z.array(MapperAttributeMappingInput).describe(
    "List of attribute mappings.",
  ).nullish(),
});

const DataMapperMappingInput = z.object({
  "targetEntityName": z.string().describe("Name of the target table").nullish(),
  "sourceEntityName": z.string().describe("Name of the source table").nullish(),
  "sourceConnectionReference": MapperConnectionReferenceInput.describe(
    "The connection reference for the source connection.",
  ).nullish(),
  "attributeMappingInfo": MapperAttributeMappingsInput.describe(
    "This holds the user provided attribute mapping information.",
  ).nullish(),
  "sourceDenormalizeInfo": z.unknown().describe(
    "This holds the source denormalization information used while joining multiple sources.",
  ).nullish(),
});

const MapperTargetConnectionsInfoInput = z.object({
  "targetEntities": z.array(MapperTableInput).describe(
    "List of source tables for a target connection.",
  ).nullish(),
  "connection": MapperConnectionInput.describe("Source connection details.")
    .nullish(),
  "dataMapperMappings": z.array(DataMapperMappingInput).describe(
    "List of table mappings.",
  ).nullish(),
  "relationships": z.array(z.unknown()).describe(
    "List of relationship info among the tables.",
  ).nullish(),
});

const MapperPolicyRecurrenceInput = z.object({
  "frequency": z.string().describe(
    "Frequency of period in terms of 'Hour', 'Minute' or 'Second'. Known values: Hour, Minute, Second.",
  ).nullish(),
  "interval": z.number().int().describe(
    "Actual interval value as per chosen frequency.",
  ).nullish(),
});

const MapperPolicyInput = z.object({
  "mode": z.string().describe("Mode of running the CDC: batch vs continuous.")
    .nullish(),
  "recurrence": MapperPolicyRecurrenceInput.describe(
    "Defines the frequency and interval for running the CDC for batch mode.",
  ).nullish(),
});

const ChangeDataCaptureInput = z.object({
  "folder": ChangeDataCaptureFolderInput.describe(
    "The folder that this CDC is in. If not specified, CDC will appear at the root level.",
  ).nullish(),
  "description": z.string().describe(
    "The description of the change data capture.",
  ).nullish(),
  "sourceConnectionsInfo": z.array(MapperSourceConnectionsInfoInput).describe(
    "List of sources connections that can be used as sources in the CDC.",
  ),
  "targetConnectionsInfo": z.array(MapperTargetConnectionsInfoInput).describe(
    "List of target connections that can be used as sources in the CDC.",
  ),
  "policy": MapperPolicyInput.describe("CDC policy"),
  "allowVNetOverride": z.boolean().describe(
    "A boolean to determine if the vnet configuration needs to be overwritten.",
  ).nullish(),
  "status": z.string().describe(
    "Status of the CDC as to if it is running or stopped.",
  ).nullish(),
});

const ChangeDataCaptureFolderCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const MapperTableSchemaCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "dataType": z.string().nullish(),
});

const MapperDslConnectorPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.unknown().nullish(),
});

const MapperTablePropertiesCreate: z.ZodType = z.object({
  "schema": z.array(MapperTableSchemaCreate).nullish(),
  "dslConnectorProperties": z.array(MapperDslConnectorPropertiesCreate)
    .nullish(),
});

const MapperTableCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": MapperTablePropertiesCreate.nullish(),
});

const LinkedServiceReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const MapperConnectionCreate: z.ZodType = z.object({
  "linkedService": LinkedServiceReferenceCreate.nullish(),
  "linkedServiceType": z.string().nullish(),
  "type": z.string().nullish(),
  "isInlineDataset": z.boolean().nullish(),
  "commonDslConnectorProperties": z.array(MapperDslConnectorPropertiesCreate)
    .nullish(),
});

const MapperSourceConnectionsInfoCreate: z.ZodType = z.object({
  "sourceEntities": z.array(MapperTableCreate).nullish(),
  "connection": MapperConnectionCreate.nullish(),
});

const MapperConnectionReferenceCreate: z.ZodType = z.object({
  "connectionName": z.string().nullish(),
  "type": z.string().nullish(),
});

const MapperAttributeReferenceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "entity": z.string().nullish(),
  "entityConnectionReference": MapperConnectionReferenceCreate.nullish(),
});

const MapperAttributeMappingCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "functionName": z.string().nullish(),
  "expression": z.string().nullish(),
  "attributeReference": MapperAttributeReferenceCreate.nullish(),
  "attributeReferences": z.array(MapperAttributeReferenceCreate).nullish(),
});

const MapperAttributeMappingsCreate: z.ZodType = z.object({
  "attributeMappings": z.array(MapperAttributeMappingCreate).nullish(),
});

const DataMapperMappingCreate: z.ZodType = z.object({
  "targetEntityName": z.string().nullish(),
  "sourceEntityName": z.string().nullish(),
  "sourceConnectionReference": MapperConnectionReferenceCreate.nullish(),
  "attributeMappingInfo": MapperAttributeMappingsCreate.nullish(),
  "sourceDenormalizeInfo": z.unknown().nullish(),
});

const MapperTargetConnectionsInfoCreate: z.ZodType = z.object({
  "targetEntities": z.array(MapperTableCreate).nullish(),
  "connection": MapperConnectionCreate.nullish(),
  "dataMapperMappings": z.array(DataMapperMappingCreate).nullish(),
  "relationships": z.array(z.unknown()).nullish(),
});

const MapperPolicyRecurrenceCreate: z.ZodType = z.object({
  "frequency": z.string().nullish(),
  "interval": z.number().int().nullish(),
});

const MapperPolicyCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "recurrence": MapperPolicyRecurrenceCreate.nullish(),
});

const ChangeDataCaptureCreate: z.ZodType = z.object({
  "folder": ChangeDataCaptureFolderCreate.nullish(),
  "description": z.string().nullish(),
  "sourceConnectionsInfo": z.array(MapperSourceConnectionsInfoCreate).nullish(),
  "targetConnectionsInfo": z.array(MapperTargetConnectionsInfoCreate).nullish(),
  "policy": MapperPolicyCreate.nullish(),
  "allowVNetOverride": z.boolean().nullish(),
  "status": z.string().nullish(),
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

const ChangeDataCaptureFolder = z.looseObject({
  "name": z.string().describe("The name of the folder that this CDC is in.")
    .nullish(),
});

const MapperTableSchema = z.looseObject({
  "name": z.string().describe("Name of the column.").nullish(),
  "dataType": z.string().describe("Data type of the column.").nullish(),
});

const MapperDslConnectorProperties = z.looseObject({
  "name": z.string().describe("Name of the property.").nullish(),
  "value": z.unknown().describe("Value of the property.").nullish(),
});

const MapperTableProperties = z.looseObject({
  "schema": z.array(MapperTableSchema).describe(
    "List of columns for the source table.",
  ).nullish(),
  "dslConnectorProperties": z.array(MapperDslConnectorProperties).describe(
    "List of name/value pairs for connection properties.",
  ).nullish(),
});

const MapperTable = z.looseObject({
  "name": z.string().describe("Name of the table.").nullish(),
  "properties": MapperTableProperties.describe("Table properties.").nullish(),
});

const LinkedServiceReference = z.looseObject({
  "type": z.string().describe("Linked service reference type.").nullish(),
  "referenceName": z.string().describe("Reference LinkedService name.")
    .nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).describe(
    "Arguments for LinkedService.",
  ).nullish(),
});

const MapperConnection = z.looseObject({
  "linkedService": LinkedServiceReference.describe("Linked service reference.")
    .nullish(),
  "linkedServiceType": z.string().describe(
    "Type of the linked service e.g.: AzureBlobFS.",
  ).nullish(),
  "type": z.string().describe(
    "Type of connection via linked service or dataset.",
  ).nullish(),
  "isInlineDataset": z.boolean().describe(
    "A boolean indicating whether linked service is of type inline dataset. Currently only inline datasets are supported.",
  ).nullish(),
  "commonDslConnectorProperties": z.array(MapperDslConnectorProperties)
    .describe("List of name/value pairs for connection properties.").nullish(),
});

const MapperSourceConnectionsInfo = z.looseObject({
  "sourceEntities": z.array(MapperTable).describe(
    "List of source tables for a source connection.",
  ).nullish(),
  "connection": MapperConnection.describe("Source connection details.")
    .nullish(),
});

const MapperConnectionReference = z.looseObject({
  "connectionName": z.string().describe("Name of the connection").nullish(),
  "type": z.string().describe(
    "Type of connection via linked service or dataset.",
  ).nullish(),
});

const MapperAttributeReference = z.looseObject({
  "name": z.string().describe("Name of the column.").nullish(),
  "entity": z.string().describe("Name of the table.").nullish(),
  "entityConnectionReference": MapperConnectionReference.describe(
    "The connection reference for the connection.",
  ).nullish(),
});

const MapperAttributeMapping = z.looseObject({
  "name": z.string().describe("Name of the target column.").nullish(),
  "type": z.string().describe(
    "Type of the CDC attribute mapping. Note: 'Advanced' mapping type is also saved as 'Derived'.",
  ).nullish(),
  "functionName": z.string().describe(
    "Name of the function used for 'Aggregate' and 'Derived' (except 'Advanced') type mapping.",
  ).nullish(),
  "expression": z.string().describe(
    "Expression used for 'Aggregate' and 'Derived' type mapping.",
  ).nullish(),
  "attributeReference": MapperAttributeReference.describe(
    "Reference of the source column used in the mapping. It is used for 'Direct' mapping type only.",
  ).nullish(),
  "attributeReferences": z.array(MapperAttributeReference).describe(
    "List of references for source columns. It is used for 'Derived' and 'Aggregate' type mappings only.",
  ).nullish(),
});

const MapperAttributeMappings = z.looseObject({
  "attributeMappings": z.array(MapperAttributeMapping).describe(
    "List of attribute mappings.",
  ).nullish(),
});

const DataMapperMapping = z.looseObject({
  "targetEntityName": z.string().describe("Name of the target table").nullish(),
  "sourceEntityName": z.string().describe("Name of the source table").nullish(),
  "sourceConnectionReference": MapperConnectionReference.describe(
    "The connection reference for the source connection.",
  ).nullish(),
  "attributeMappingInfo": MapperAttributeMappings.describe(
    "This holds the user provided attribute mapping information.",
  ).nullish(),
  "sourceDenormalizeInfo": z.unknown().describe(
    "This holds the source denormalization information used while joining multiple sources.",
  ).nullish(),
});

const MapperTargetConnectionsInfo = z.looseObject({
  "targetEntities": z.array(MapperTable).describe(
    "List of source tables for a target connection.",
  ).nullish(),
  "connection": MapperConnection.describe("Source connection details.")
    .nullish(),
  "dataMapperMappings": z.array(DataMapperMapping).describe(
    "List of table mappings.",
  ).nullish(),
  "relationships": z.array(z.unknown()).describe(
    "List of relationship info among the tables.",
  ).nullish(),
});

const MapperPolicyRecurrence = z.looseObject({
  "frequency": z.string().describe(
    "Frequency of period in terms of 'Hour', 'Minute' or 'Second'.",
  ).nullish(),
  "interval": z.number().int().describe(
    "Actual interval value as per chosen frequency.",
  ).nullish(),
});

const MapperPolicy = z.looseObject({
  "mode": z.string().describe("Mode of running the CDC: batch vs continuous.")
    .nullish(),
  "recurrence": MapperPolicyRecurrence.describe(
    "Defines the frequency and interval for running the CDC for batch mode.",
  ).nullish(),
});

const ChangeDataCapture = z.looseObject({
  "folder": ChangeDataCaptureFolder.describe(
    "The folder that this CDC is in. If not specified, CDC will appear at the root level.",
  ).nullish(),
  "description": z.string().describe(
    "The description of the change data capture.",
  ).nullish(),
  "sourceConnectionsInfo": z.array(MapperSourceConnectionsInfo).describe(
    "List of sources connections that can be used as sources in the CDC.",
  ).nullish(),
  "targetConnectionsInfo": z.array(MapperTargetConnectionsInfo).describe(
    "List of target connections that can be used as sources in the CDC.",
  ).nullish(),
  "policy": MapperPolicy.describe("CDC policy").nullish(),
  "allowVNetOverride": z.boolean().describe(
    "A boolean to determine if the vnet configuration needs to be overwritten.",
  ).nullish(),
  "status": z.string().describe(
    "Status of the CDC as to if it is running or stopped.",
  ).nullish(),
});

const ChangeDataCaptureResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The change data capture name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ChangeDataCapture.describe(
    "Properties of the change data capture.",
  ).nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ChangeDataCaptureCreate.nullish(),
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
    "Name of the factory-adfcdc (path parameter changeDataCaptureName).",
  ).optional(),
  "properties": ChangeDataCaptureInput.describe(
    "Properties of the change data capture.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataFactory/factories/adfcdcs. Registered at `@swamp/azure/datafactory/factory-adfcdc`. */
export const model = {
  type: "@swamp/azure/datafactory/factory-adfcdc",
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
        "Microsoft.DataFactory/factories/adfcdcs as last read from Azure",
      schema: ChangeDataCaptureResource,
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
      description: "A factory-adfcdc found by list, named from its ARM ID",
      schema: ChangeDataCaptureResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the factory-adfcdc, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "if-match": z.string().describe(
          "ETag of the change data capture entity. Should only be specified for update, for which it should match existing entity or can be * for unconditional update.",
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
      description: "Gets a change data capture.",
      arguments: z.object({
        "if-none-match": z.string().describe(
          "ETag of the change data capture entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the factory-adfcdc is gone.",
      arguments: z.object({
        "if-none-match": z.string().describe(
          "ETag of the change data capture entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a change data capture.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List factory-adfcdc resources; each is stored as an item named from its ARM ID. Operations: listByFactory.",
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
    "start": {
      description: "Starts a change data capture.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Stops a change data capture.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "status": {
      description:
        "Gets the current status for the change data capture resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["status"], "status", args, false),
    },
  },
};
