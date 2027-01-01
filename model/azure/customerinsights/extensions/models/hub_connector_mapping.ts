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

// Auto-generated extension model for @swamp/azure/customerinsights/hub-connector-mapping
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CustomerInsights/hubs/connectors/mappings.
 *
 * Gets a connector mapping in the connector.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/connectors/{connectorName}/mappings/{mappingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/connectors/{connectorName}/mappings/{mappingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/connectors/{connectorName}/mappings/{mappingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
  "list:listByConnector": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/connectors/{connectorName}/mappings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CustomerInsights",
    "resourceType": "hubs/connectors/mappings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/connectors/{connectorName}/mappings/{mappingName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "hubName": "hubName",
      "connectorName": "connectorName",
      "mappingName": "name",
    },
    "knownApiVersions": [
      "2017-04-26",
      "2017-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ConnectorMappingErrorManagementInput = z.object({
  "errorManagementType": z.enum([
    "RejectAndContinue",
    "StopImport",
    "RejectUntilLimit",
  ]).describe("The type of error management to use for the mapping."),
  "errorLimit": z.number().int().describe(
    "The error limit allowed while importing data.",
  ).nullish(),
});

const ConnectorMappingFormatInput = z.object({
  "formatType": z.enum(["TextFormat"]).describe("The type mapping format."),
  "columnDelimiter": z.string().describe(
    "The character that signifies a break between columns.",
  ).nullish(),
  "acceptLanguage": z.string().describe("The oData language.").nullish(),
  "quoteCharacter": z.string().describe(
    "Quote character, used to indicate enquoted fields.",
  ).nullish(),
  "quoteEscapeCharacter": z.string().describe(
    "Escape character for quotes, can be the same as the quoteCharacter.",
  ).nullish(),
  "arraySeparator": z.string().describe("Character separating array elements.")
    .nullish(),
});

const ConnectorMappingAvailabilityInput = z.object({
  "frequency": z.enum(["Minute", "Hour", "Day", "Week", "Month"]).describe(
    "The frequency to update.",
  ).nullish(),
  "interval": z.number().int().describe(
    "The interval of the given frequency to use.",
  ),
});

const ConnectorMappingStructureInput = z.object({
  "propertyName": z.string().describe(
    "The property name of the mapping entity.",
  ),
  "columnName": z.string().describe("The column name of the import file."),
  "customFormatSpecifier": z.string().describe(
    "Custom format specifier for input parsing.",
  ).nullish(),
  "isEncrypted": z.boolean().describe("Indicates if the column is encrypted.")
    .nullish(),
});

const ConnectorMappingCompleteOperationInput = z.object({
  "completionOperationType": z.enum(["DoNothing", "DeleteFile", "MoveFile"])
    .describe("The type of completion operation.").nullish(),
  "destinationFolder": z.string().describe(
    "The destination folder where files will be moved to once the import is done.",
  ).nullish(),
});

const ConnectorMappingPropertiesInput = z.object({
  "folderPath": z.string().describe("The folder path for the mapping.")
    .nullish(),
  "fileFilter": z.string().describe("The file filter for the mapping.")
    .nullish(),
  "hasHeader": z.boolean().describe("If the file contains a header or not.")
    .nullish(),
  "errorManagement": ConnectorMappingErrorManagementInput.describe(
    "The error management setting for the mapping.",
  ),
  "format": ConnectorMappingFormatInput.describe(
    "The format of mapping property.",
  ),
  "availability": ConnectorMappingAvailabilityInput.describe(
    "The availability of mapping property.",
  ),
  "structure": z.array(ConnectorMappingStructureInput).describe(
    "Ingestion mapping information at property level.",
  ),
  "completeOperation": ConnectorMappingCompleteOperationInput.describe(
    "The operation after import is done.",
  ),
});

const ConnectorMappingInput = z.object({
  "connectorType": z.string().describe(
    "Type of connector. Known values: None, CRM, AzureBlob, Salesforce, ExchangeOnline, Outbound.",
  ).nullish(),
  "entityType": z.enum(["None", "Profile", "Interaction", "Relationship"])
    .describe("Defines which entity type the file should map to."),
  "entityTypeName": z.string().describe("The mapping entity name."),
  "displayName": z.string().describe("Display name for the connector mapping.")
    .nullish(),
  "description": z.string().describe(
    "The description of the connector mapping.",
  ).nullish(),
  "mappingProperties": ConnectorMappingPropertiesInput.describe(
    "The properties of the mapping.",
  ),
});

const ConnectorMappingErrorManagementCreate: z.ZodType = z.object({
  "errorManagementType": z.string().nullish(),
  "errorLimit": z.number().int().nullish(),
});

const ConnectorMappingFormatCreate: z.ZodType = z.object({
  "formatType": z.string().nullish(),
  "columnDelimiter": z.string().nullish(),
  "acceptLanguage": z.string().nullish(),
  "quoteCharacter": z.string().nullish(),
  "quoteEscapeCharacter": z.string().nullish(),
  "arraySeparator": z.string().nullish(),
});

const ConnectorMappingAvailabilityCreate: z.ZodType = z.object({
  "frequency": z.string().nullish(),
  "interval": z.number().int().nullish(),
});

const ConnectorMappingStructureCreate: z.ZodType = z.object({
  "propertyName": z.string().nullish(),
  "columnName": z.string().nullish(),
  "customFormatSpecifier": z.string().nullish(),
  "isEncrypted": z.boolean().nullish(),
});

const ConnectorMappingCompleteOperationCreate: z.ZodType = z.object({
  "completionOperationType": z.string().nullish(),
  "destinationFolder": z.string().nullish(),
});

const ConnectorMappingPropertiesCreate: z.ZodType = z.object({
  "folderPath": z.string().nullish(),
  "fileFilter": z.string().nullish(),
  "hasHeader": z.boolean().nullish(),
  "errorManagement": ConnectorMappingErrorManagementCreate.nullish(),
  "format": ConnectorMappingFormatCreate.nullish(),
  "availability": ConnectorMappingAvailabilityCreate.nullish(),
  "structure": z.array(ConnectorMappingStructureCreate).nullish(),
  "completeOperation": ConnectorMappingCompleteOperationCreate.nullish(),
});

const ConnectorMappingCreate: z.ZodType = z.object({
  "connectorType": z.string().nullish(),
  "entityType": z.string().nullish(),
  "entityTypeName": z.string().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "mappingProperties": ConnectorMappingPropertiesCreate.nullish(),
});

const ConnectorMappingErrorManagement = z.looseObject({
  "errorManagementType": z.string().describe(
    "The type of error management to use for the mapping.",
  ).nullish(),
  "errorLimit": z.number().int().describe(
    "The error limit allowed while importing data.",
  ).nullish(),
});

const ConnectorMappingFormat = z.looseObject({
  "formatType": z.string().describe("The type mapping format.").nullish(),
  "columnDelimiter": z.string().describe(
    "The character that signifies a break between columns.",
  ).nullish(),
  "acceptLanguage": z.string().describe("The oData language.").nullish(),
  "quoteCharacter": z.string().describe(
    "Quote character, used to indicate enquoted fields.",
  ).nullish(),
  "quoteEscapeCharacter": z.string().describe(
    "Escape character for quotes, can be the same as the quoteCharacter.",
  ).nullish(),
  "arraySeparator": z.string().describe("Character separating array elements.")
    .nullish(),
});

const ConnectorMappingAvailability = z.looseObject({
  "frequency": z.string().describe("The frequency to update.").nullish(),
  "interval": z.number().int().describe(
    "The interval of the given frequency to use.",
  ).nullish(),
});

const ConnectorMappingStructure = z.looseObject({
  "propertyName": z.string().describe(
    "The property name of the mapping entity.",
  ).nullish(),
  "columnName": z.string().describe("The column name of the import file.")
    .nullish(),
  "customFormatSpecifier": z.string().describe(
    "Custom format specifier for input parsing.",
  ).nullish(),
  "isEncrypted": z.boolean().describe("Indicates if the column is encrypted.")
    .nullish(),
});

const ConnectorMappingCompleteOperation = z.looseObject({
  "completionOperationType": z.string().describe(
    "The type of completion operation.",
  ).nullish(),
  "destinationFolder": z.string().describe(
    "The destination folder where files will be moved to once the import is done.",
  ).nullish(),
});

const ConnectorMappingProperties = z.looseObject({
  "folderPath": z.string().describe("The folder path for the mapping.")
    .nullish(),
  "fileFilter": z.string().describe("The file filter for the mapping.")
    .nullish(),
  "hasHeader": z.boolean().describe("If the file contains a header or not.")
    .nullish(),
  "errorManagement": ConnectorMappingErrorManagement.describe(
    "The error management setting for the mapping.",
  ).nullish(),
  "format": ConnectorMappingFormat.describe("The format of mapping property.")
    .nullish(),
  "availability": ConnectorMappingAvailability.describe(
    "The availability of mapping property.",
  ).nullish(),
  "structure": z.array(ConnectorMappingStructure).describe(
    "Ingestion mapping information at property level.",
  ).nullish(),
  "completeOperation": ConnectorMappingCompleteOperation.describe(
    "The operation after import is done.",
  ).nullish(),
});

const ConnectorMapping = z.looseObject({
  "connectorName": z.string().describe("The connector name.").nullish(),
  "connectorType": z.string().describe("Type of connector.").nullish(),
  "created": z.string().describe("The created time.").nullish(),
  "lastModified": z.string().describe("The last modified time.").nullish(),
  "entityType": z.string().describe(
    "Defines which entity type the file should map to.",
  ).nullish(),
  "entityTypeName": z.string().describe("The mapping entity name.").nullish(),
  "connectorMappingName": z.string().describe("The connector mapping name")
    .nullish(),
  "displayName": z.string().describe("Display name for the connector mapping.")
    .nullish(),
  "description": z.string().describe(
    "The description of the connector mapping.",
  ).nullish(),
  "dataFormatId": z.string().describe("The DataFormat ID.").nullish(),
  "mappingProperties": ConnectorMappingProperties.describe(
    "The properties of the mapping.",
  ).nullish(),
  "nextRunTime": z.string().describe(
    "The next run time based on customer's settings.",
  ).nullish(),
  "runId": z.string().describe("The RunId.").nullish(),
  "state": z.string().describe("State of connector mapping.").nullish(),
  "tenantId": z.string().describe("The hub name.").nullish(),
});

const ConnectorMappingResourceFormat = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": ConnectorMapping.describe("The connector mapping definition.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ConnectorMappingCreate.nullish(),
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
  "hubName": z.string().describe("Path parameter hubName.").optional(),
  "connectorName": z.string().describe("Path parameter connectorName.")
    .optional(),
  "name": z.string().describe(
    "Name of the hub-connector-mapping (path parameter mappingName).",
  ).optional(),
  "properties": ConnectorMappingInput.describe(
    "The connector mapping definition.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.CustomerInsights/hubs/connectors/mappings. Registered at `@swamp/azure/customerinsights/hub-connector-mapping`. */
export const model = {
  type: "@swamp/azure/customerinsights/hub-connector-mapping",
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
        "Microsoft.CustomerInsights/hubs/connectors/mappings as last read from Azure",
      schema: ConnectorMappingResourceFormat,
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
        "A hub-connector-mapping found by list, named from its ARM ID",
      schema: ConnectorMappingResourceFormat,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the hub-connector-mapping, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a connector mapping in the connector.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the hub-connector-mapping is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a connector mapping in the connector.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List hub-connector-mapping resources; each is stored as an item named from its ARM ID. Operations: listByConnector.",
      arguments: z.object({
        listOperation: z.enum(["listByConnector"]).default("listByConnector")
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
