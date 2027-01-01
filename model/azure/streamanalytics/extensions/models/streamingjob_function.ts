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

// Auto-generated extension model for @swamp/azure/streamanalytics/streamingjob-function
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StreamAnalytics/streamingjobs/functions.
 *
 * Gets details about the specified function.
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/functions/{functionName}",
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/functions/{functionName}",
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/functions/{functionName}",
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/functions/{functionName}",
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/functions",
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
  "retrieveDefaultDefinition": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/functions/{functionName}/retrieveDefaultDefinition",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "bindingType",
        "wire": "bindingType",
      },
      {
        "arg": "bindingRetrievalProperties",
        "wire": "bindingRetrievalProperties",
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
  "test": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/functions/{functionName}/test",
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
    "resourceType": "streamingjobs/functions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/streamingjobs/{jobName}/functions/{functionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "jobName": "jobName",
      "functionName": "name",
    },
    "knownApiVersions": [
      "2021-10-01-preview",
      "2020-03-01",
      "2017-04-01-preview",
      "2016-03-01",
    ],
    "fieldVersions": [
      [
        "properties.properties",
        "2020-03-01",
        null,
      ],
      [
        "properties.properties.inputs",
        "2020-03-01",
        null,
      ],
      [
        "properties.properties.inputs[].dataType",
        "2020-03-01",
        null,
      ],
      [
        "properties.properties.inputs[].isConfigurationParameter",
        "2020-03-01",
        null,
      ],
      [
        "properties.properties.output",
        "2020-03-01",
        null,
      ],
      [
        "properties.properties.output.dataType",
        "2020-03-01",
        null,
      ],
      [
        "properties.properties.binding",
        "2020-03-01",
        null,
      ],
      [
        "properties.properties.binding.type",
        "2020-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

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

const CreateBodySchema: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": FunctionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": FunctionPropertiesUpdate.nullish(),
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
    "Name of the streamingjob-function (path parameter functionName).",
  ).optional(),
  "properties": FunctionPropertiesInput.describe(
    "The properties that are associated with a function.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.StreamAnalytics/streamingjobs/functions. Registered at `@swamp/azure/streamanalytics/streamingjob-function`. */
export const model = {
  type: "@swamp/azure/streamanalytics/streamingjob-function",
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
        "Added: subscriptionId, resourceGroupName, jobName, name, properties",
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
        "Microsoft.StreamAnalytics/streamingjobs/functions as last read from Azure",
      schema: FunctionSchema,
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
        "A streamingjob-function found by list, named from its ARM ID",
      schema: FunctionSchema,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the streamingjob-function, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the function. Omit this value to always overwrite the current function. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new function to be created, but to prevent updating an existing function. Other values will result in a 412 Pre-condition Failed response.",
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
      description: "Gets details about the specified function.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the streamingjob-function is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing function under an existing streaming job. This can be used to partially update (ie. update one or two properties) a function without affecting the rest the job or function definition.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the function. Omit this value to always overwrite the current function. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a function from the streaming job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List streamingjob-function resources; each is stored as an item named from its ARM ID. Operations: listByStreamingJob.",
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
    "retrieveDefaultDefinition": {
      description:
        "Retrieves the default definition of a function based on the parameters specified.",
      arguments: z.object({
        "bindingType": z.string().describe(
          "Indicates the function binding type.",
        ).nullish(),
        "bindingRetrievalProperties": z.object({
          "executeEndpoint": z.string().describe(
            "The Request-Response execute endpoint of the Azure Machine Learning Studio. Find out more here: https://docs.microsoft.com/en-us/azure/machine-learning/machine-learning-consume-web-services#request-response-service-rrs",
          ).nullish(),
          "udfType": z.enum(["Scalar"]).describe("The function type.")
            .nullish(),
          "script": z.string().describe(
            "The JavaScript code containing a single function definition. For example: 'function (x, y) { return x + y; }'.",
          ).nullish(),
        }).describe(
          "The binding retrieval properties associated with an Azure Machine learning Studio.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["retrieveDefaultDefinition"],
          "retrieveDefaultDefinition",
          args,
          false,
        ),
    },
    "test": {
      description:
        "Tests if the information provided for a function is valid. This can range from testing the connection to the underlying web service behind the function or making sure the function code provided is syntactically correct.",
      arguments: z.object({
        "nameArg": z.string().describe("Resource name").nullish(),
        "propertiesArg": FunctionPropertiesInput.describe(
          "The properties that are associated with a function.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["test"], "test", args, true),
    },
  },
};
