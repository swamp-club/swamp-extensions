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

// Auto-generated extension model for @swamp/azure/datafactory/factory-dataflow
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataFactory/factories/dataflows.
 *
 * Data flow resource type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/dataflows/{dataFlowName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/dataflows/{dataFlowName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/dataflows/{dataFlowName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/dataflows",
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
    "resourceType": "factories/dataflows",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/dataflows/{dataFlowName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "factoryName": "factoryName",
      "dataFlowName": "name",
    },
    "knownApiVersions": [
      "2018-06-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DataFlowFolderInput = z.object({
  "name": z.string().describe(
    "The name of the folder that this data flow is in.",
  ).nullish(),
});

const DataFlowInput = z.looseObject({
  "type": z.string().describe("Type of data flow."),
  "description": z.string().describe("The description of the data flow.")
    .nullish(),
  "annotations": z.array(z.unknown()).describe(
    "List of tags that can be used for describing the data flow.",
  ).nullish(),
  "folder": DataFlowFolderInput.describe(
    "The folder that this data flow is in. If not specified, Data flow will appear at the root level.",
  ).nullish(),
});

const DataFlowFolderCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const DatasetReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const LinkedServiceReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const DataFlowReferenceCreate: z.ZodType = z.looseObject({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
  "datasetParameters": z.unknown().nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const DataFlowSourceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "dataset": DatasetReferenceCreate.nullish(),
  "linkedService": LinkedServiceReferenceCreate.nullish(),
  "flowlet": DataFlowReferenceCreate.nullish(),
  "schemaLinkedService": LinkedServiceReferenceCreate.nullish(),
});

const DataFlowSinkCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "dataset": DatasetReferenceCreate.nullish(),
  "linkedService": LinkedServiceReferenceCreate.nullish(),
  "flowlet": DataFlowReferenceCreate.nullish(),
  "schemaLinkedService": LinkedServiceReferenceCreate.nullish(),
  "rejectedDataLinkedService": LinkedServiceReferenceCreate.nullish(),
});

const TransformationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "dataset": DatasetReferenceCreate.nullish(),
  "linkedService": LinkedServiceReferenceCreate.nullish(),
  "flowlet": DataFlowReferenceCreate.nullish(),
});

const MappingDataFlowTypePropertiesCreate: z.ZodType = z.object({
  "sources": z.array(DataFlowSourceCreate).nullish(),
  "sinks": z.array(DataFlowSinkCreate).nullish(),
  "transformations": z.array(TransformationCreate).nullish(),
  "script": z.string().nullish(),
  "scriptLines": z.array(z.string()).nullish(),
});

const MappingDataFlowCreate: z.ZodType = z.object({
  "type": z.literal("MappingDataFlow"),
  "description": z.string().nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DataFlowFolderCreate.nullish(),
  "typeProperties": MappingDataFlowTypePropertiesCreate.nullish(),
});

const FlowletTypePropertiesCreate: z.ZodType = z.object({
  "sources": z.array(DataFlowSourceCreate).nullish(),
  "sinks": z.array(DataFlowSinkCreate).nullish(),
  "transformations": z.array(TransformationCreate).nullish(),
  "script": z.string().nullish(),
  "scriptLines": z.array(z.string()).nullish(),
});

const FlowletCreate: z.ZodType = z.object({
  "type": z.literal("Flowlet"),
  "description": z.string().nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DataFlowFolderCreate.nullish(),
  "typeProperties": FlowletTypePropertiesCreate.nullish(),
});

const PowerQuerySourceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "dataset": DatasetReferenceCreate.nullish(),
  "linkedService": LinkedServiceReferenceCreate.nullish(),
  "flowlet": DataFlowReferenceCreate.nullish(),
  "schemaLinkedService": LinkedServiceReferenceCreate.nullish(),
  "script": z.string().nullish(),
});

const PowerQueryTypePropertiesCreate: z.ZodType = z.object({
  "sources": z.array(PowerQuerySourceCreate).nullish(),
  "script": z.string().nullish(),
  "documentLocale": z.string().nullish(),
});

const WranglingDataFlowCreate: z.ZodType = z.object({
  "type": z.literal("WranglingDataFlow"),
  "description": z.string().nullish(),
  "annotations": z.array(z.unknown()).nullish(),
  "folder": DataFlowFolderCreate.nullish(),
  "typeProperties": PowerQueryTypePropertiesCreate.nullish(),
});

const DataFlowCreate: z.ZodType = z.union([
  MappingDataFlowCreate,
  FlowletCreate,
  WranglingDataFlowCreate,
  z.object({
    "type": z.string().nullish(),
    "description": z.string().nullish(),
    "annotations": z.array(z.unknown()).nullish(),
    "folder": DataFlowFolderCreate.nullish(),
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

const DataFlowFolder = z.looseObject({
  "name": z.string().describe(
    "The name of the folder that this data flow is in.",
  ).nullish(),
});

const DataFlow = z.looseObject({
  "type": z.string().describe("Type of data flow.").nullish(),
  "description": z.string().describe("The description of the data flow.")
    .nullish(),
  "annotations": z.array(z.unknown()).describe(
    "List of tags that can be used for describing the data flow.",
  ).nullish(),
  "folder": DataFlowFolder.describe(
    "The folder that this data flow is in. If not specified, Data flow will appear at the root level.",
  ).nullish(),
});

const DataFlowResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The data flow name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DataFlow.describe("Data flow properties.").nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DataFlowCreate.nullish(),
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
    "Name of the factory-dataflow (path parameter dataFlowName).",
  ).optional(),
  "properties": DataFlowInput.describe("Data flow properties.").nullish(),
});

/** Swamp extension model for Microsoft.DataFactory/factories/dataflows. Registered at `@swamp/azure/datafactory/factory-dataflow`. */
export const model = {
  type: "@swamp/azure/datafactory/factory-dataflow",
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
        "Microsoft.DataFactory/factories/dataflows as last read from Azure",
      schema: DataFlowResource,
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
      description: "A factory-dataflow found by list, named from its ARM ID",
      schema: DataFlowResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the factory-dataflow, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "if-match": z.string().describe(
          "ETag of the data flow entity. Should only be specified for update, for which it should match existing entity or can be * for unconditional update.",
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
      description: "Gets a data flow.",
      arguments: z.object({
        "if-none-match": z.string().describe(
          "ETag of the data flow entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the factory-dataflow is gone.",
      arguments: z.object({
        "if-none-match": z.string().describe(
          "ETag of the data flow entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a data flow.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List factory-dataflow resources; each is stored as an item named from its ARM ID. Operations: listByFactory.",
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
