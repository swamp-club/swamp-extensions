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

// Auto-generated extension model for @swamp/azure/machinelearning/web-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearning/webServices.
 *
 * Gets the Web Service Definition as specified by a subscription, resource group, and name. Note that the storage credentials and web service keys are not returned by this call. To get the web service access keys, call List Keys.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/webServices/{webServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-01-01",
      "2016-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/webServices/{webServiceName}",
    "lro": false,
    "query": [
      {
        "arg": "region",
        "wire": "region",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-01-01",
      "2016-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/webServices/{webServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-01-01",
      "2016-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/webServices/{webServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-01-01",
      "2016-05-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/webServices",
    "lro": false,
    "query": [
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-01-01",
      "2016-05-01-preview",
    ],
  },
  "list:listBySubscriptionId": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.MachineLearning/webServices",
    "lro": false,
    "query": [
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-01-01",
      "2016-05-01-preview",
    ],
  },
  "createRegionalProperties": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/webServices/{webServiceName}/CreateRegionalBlob",
    "lro": true,
    "query": [
      {
        "arg": "region",
        "wire": "region",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-01-01",
    ],
  },
  "listKeys": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/webServices/{webServiceName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-01-01",
      "2016-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearning",
    "resourceType": "webServices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearning/webServices/{webServiceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "webServiceName": "name",
    },
    "knownApiVersions": [
      "2017-01-01",
      "2016-05-01-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2017-01-01",
        null,
      ],
      [
        "tags",
        "2017-01-01",
        null,
      ],
      [
        "properties",
        "2017-01-01",
        null,
      ],
      [
        "properties.title",
        "2017-01-01",
        null,
      ],
      [
        "properties.description",
        "2017-01-01",
        null,
      ],
      [
        "properties.keys",
        "2017-01-01",
        null,
      ],
      [
        "properties.keys.primary",
        "2017-01-01",
        null,
      ],
      [
        "properties.keys.secondary",
        "2017-01-01",
        null,
      ],
      [
        "properties.readOnly",
        "2017-01-01",
        null,
      ],
      [
        "properties.exposeSampleData",
        "2017-01-01",
        null,
      ],
      [
        "properties.realtimeConfiguration",
        "2017-01-01",
        null,
      ],
      [
        "properties.realtimeConfiguration.maxConcurrentCalls",
        "2017-01-01",
        null,
      ],
      [
        "properties.diagnostics",
        "2017-01-01",
        null,
      ],
      [
        "properties.diagnostics.level",
        "2017-01-01",
        null,
      ],
      [
        "properties.diagnostics.expiry",
        "2017-01-01",
        null,
      ],
      [
        "properties.storageAccount",
        "2017-01-01",
        null,
      ],
      [
        "properties.storageAccount.name",
        "2017-01-01",
        null,
      ],
      [
        "properties.storageAccount.key",
        "2017-01-01",
        null,
      ],
      [
        "properties.machineLearningWorkspace",
        "2017-01-01",
        null,
      ],
      [
        "properties.machineLearningWorkspace.id",
        "2017-01-01",
        null,
      ],
      [
        "properties.commitmentPlan",
        "2017-01-01",
        null,
      ],
      [
        "properties.commitmentPlan.id",
        "2017-01-01",
        null,
      ],
      [
        "properties.input",
        "2017-01-01",
        null,
      ],
      [
        "properties.input.title",
        "2017-01-01",
        null,
      ],
      [
        "properties.input.description",
        "2017-01-01",
        null,
      ],
      [
        "properties.input.type",
        "2017-01-01",
        null,
      ],
      [
        "properties.input.properties",
        "2017-01-01",
        null,
      ],
      [
        "properties.output",
        "2017-01-01",
        null,
      ],
      [
        "properties.output.title",
        "2017-01-01",
        null,
      ],
      [
        "properties.output.description",
        "2017-01-01",
        null,
      ],
      [
        "properties.output.type",
        "2017-01-01",
        null,
      ],
      [
        "properties.output.properties",
        "2017-01-01",
        null,
      ],
      [
        "properties.exampleRequest",
        "2017-01-01",
        null,
      ],
      [
        "properties.exampleRequest.inputs",
        "2017-01-01",
        null,
      ],
      [
        "properties.exampleRequest.globalParameters",
        "2017-01-01",
        null,
      ],
      [
        "properties.assets",
        "2017-01-01",
        null,
      ],
      [
        "properties.parameters",
        "2017-01-01",
        null,
      ],
      [
        "properties.packageType",
        "2017-01-01",
        null,
      ],
      [
        "properties.payloadsInBlobStorage",
        "2017-01-01",
        null,
      ],
      [
        "properties.payloadsLocation",
        "2017-01-01",
        null,
      ],
      [
        "properties.payloadsLocation.uri",
        "2017-01-01",
        null,
      ],
      [
        "properties.payloadsLocation.credentials",
        "2017-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WebServiceKeysInput: z.ZodType = z.object({
  "primary": z.string().describe("The primary access key.").nullish(),
  "secondary": z.string().describe("The secondary access key.").nullish(),
});

const RealtimeConfigurationInput: z.ZodType = z.object({
  "maxConcurrentCalls": z.number().int().describe(
    "Specifies the maximum concurrent calls that can be made to the web service. Minimum value: 4, Maximum value: 200.",
  ).nullish(),
});

const DiagnosticsConfigurationInput: z.ZodType = z.object({
  "level": z.string().describe(
    "Specifies the verbosity of the diagnostic output. Valid values are: None - disables tracing; Error - collects only error (stderr) traces; All - collects all traces (stdout and stderr). Known values: None, Error, All.",
  ),
  "expiry": z.string().describe(
    "Specifies the date and time when the logging will cease. If null, diagnostic collection is not time limited.",
  ).nullish(),
});

const StorageAccountInput: z.ZodType = z.object({
  "name": z.string().describe("Specifies the name of the storage account.")
    .nullish(),
  "key": z.string().describe(
    "Specifies the key used to access the storage account.",
  ).nullish(),
});

const MachineLearningWorkspaceInput: z.ZodType = z.object({
  "id": z.string().describe(
    "Specifies the workspace ID of the machine learning workspace associated with the web service",
  ),
});

const CommitmentPlanInput: z.ZodType = z.object({
  "id": z.string().describe(
    "Specifies the Azure Resource Manager ID of the commitment plan associated with the web service.",
  ),
});

const ColumnSpecificationInput: z.ZodType = z.object({
  "type": z.string().describe(
    "Data type of the column. Known values: Boolean, Integer, Number, String.",
  ),
  "format": z.string().describe(
    "Additional format information for the data type. Known values: Byte, Char, Complex64, Complex128, Date-time, Date-timeOffset, Double, Duration, Float, Int8, Int16, Int32, Int64, Uint8, Uint16, Uint32, Uint64.",
  ).nullish(),
  "enum": z.array(z.unknown()).describe(
    "If the data type is categorical, this provides the list of accepted categories.",
  ).nullish(),
  "x-ms-isnullable": z.boolean().describe(
    "Flag indicating if the type supports null values or not.",
  ).nullish(),
  "x-ms-isordered": z.boolean().describe(
    "Flag indicating whether the categories are treated as an ordered set or not, if this is a categorical column.",
  ).nullish(),
});

const TableSpecificationInput: z.ZodType = z.object({
  "title": z.string().describe("Swagger schema title.").nullish(),
  "description": z.string().describe("Swagger schema description.").nullish(),
  "type": z.string().describe("The type of the entity described in swagger."),
  "format": z.string().describe("The format, if 'type' is not 'object'")
    .nullish(),
  "properties": z.record(z.string(), ColumnSpecificationInput.nullable())
    .describe("The set of columns within the data table.").nullish(),
});

const ServiceInputOutputSpecificationInput: z.ZodType = z.object({
  "title": z.string().describe("The title of your Swagger schema.").nullish(),
  "description": z.string().describe("The description of the Swagger schema.")
    .nullish(),
  "type": z.string().describe(
    "The type of the entity described in swagger. Always 'object'.",
  ),
  "properties": z.record(z.string(), TableSpecificationInput.nullable())
    .describe(
      "Specifies a collection that contains the column schema for each input or output of the web service. For more information, see the Swagger specification.",
    ),
});

const ExampleRequestInput: z.ZodType = z.object({
  "inputs": z.record(z.string(), z.array(z.array(z.unknown())).nullable())
    .describe(
      "Sample input data for the web service's input(s) given as an input name to sample input values matrix map.",
    ).nullish(),
  "globalParameters": z.record(z.string(), z.unknown().nullable()).describe(
    "Sample input data for the web service's global parameters",
  ).nullish(),
});

const BlobLocationInput: z.ZodType = z.object({
  "uri": z.string().describe(
    "The URI from which the blob is accessible from. For example, aml://abc for system assets or https://xyz for user assets or payload.",
  ),
  "credentials": z.string().describe(
    "Access credentials for the blob, if applicable (e.g. blob specified by storage account connection string + blob URI)",
  ).nullish(),
});

const InputPortInput: z.ZodType = z.object({
  "type": z.string().describe("Port data type. Known values: Dataset.")
    .nullish(),
});

const OutputPortInput: z.ZodType = z.object({
  "type": z.string().describe("Port data type. Known values: Dataset.")
    .nullish(),
});

const ModeValueInfoInput: z.ZodType = z.object({
  "interfaceString": z.string().describe(
    "The interface string name for the nested parameter.",
  ).nullish(),
  "parameters": z.array(z.lazy(() => ModuleAssetParameterInput)).describe(
    "The definition of the parameter.",
  ).nullish(),
});

const ModuleAssetParameterInput: z.ZodType = z.object({
  "name": z.string().describe("Parameter name.").nullish(),
  "parameterType": z.string().describe("Parameter type.").nullish(),
  "modeValuesInfo": z.record(z.string(), ModeValueInfoInput.nullable())
    .describe(
      "Definitions for nested interface parameters if this is a complex module parameter.",
    ).nullish(),
});

const AssetItemInput: z.ZodType = z.object({
  "name": z.string().describe("Asset's friendly name."),
  "id": z.string().describe("Asset's Id.").nullish(),
  "type": z.string().describe("Asset's type. Known values: Module, Resource."),
  "locationInfo": BlobLocationInput.describe(
    "Access information for the asset.",
  ),
  "inputPorts": z.record(z.string(), InputPortInput.nullable()).describe(
    "Information about the asset's input ports.",
  ).nullish(),
  "outputPorts": z.record(z.string(), OutputPortInput.nullable()).describe(
    "Information about the asset's output ports.",
  ).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "If the asset is a custom module, this holds the module's metadata.",
  ).nullish(),
  "parameters": z.array(ModuleAssetParameterInput).describe(
    "If the asset is a custom module, this holds the module's parameters.",
  ).nullish(),
});

const WebServiceParameterInput: z.ZodType = z.object({
  "value": z.unknown().describe("The parameter value").nullish(),
  "certificateThumbprint": z.string().describe(
    "If the parameter value in 'value' field is encrypted, the thumbprint of the certificate should be put here.",
  ).nullish(),
});

const WebServicePropertiesInput: z.ZodType = z.looseObject({
  "title": z.string().describe("The title of the web service.").nullish(),
  "description": z.string().describe("The description of the web service.")
    .nullish(),
  "keys": WebServiceKeysInput.describe(
    "Contains the web service provisioning keys. If you do not specify provisioning keys, the Azure Machine Learning system generates them for you. Note: The keys are not returned from calls to GET operations.",
  ).nullish(),
  "readOnly": z.boolean().describe(
    "When set to true, indicates that the web service is read-only and can no longer be updated or patched, only removed. Default, is false. Note: Once set to true, you cannot change its value.",
  ).nullish(),
  "exposeSampleData": z.boolean().describe(
    "When set to true, sample data is included in the web service's swagger definition. The default value is true.",
  ).nullish(),
  "realtimeConfiguration": RealtimeConfigurationInput.describe(
    "Contains the configuration settings for the web service endpoint.",
  ).nullish(),
  "diagnostics": DiagnosticsConfigurationInput.describe(
    "Settings controlling the diagnostics traces collection for the web service.",
  ).nullish(),
  "storageAccount": StorageAccountInput.describe(
    "Specifies the storage account that Azure Machine Learning uses to store information about the web service. Only the name of the storage account is returned from calls to GET operations. When updating the storage account information, you must ensure that all necessary assets are available in the new storage account or calls to your web service will fail.",
  ).nullish(),
  "machineLearningWorkspace": MachineLearningWorkspaceInput.describe(
    "Specifies the Machine Learning workspace containing the experiment that is source for the web service.",
  ).nullish(),
  "commitmentPlan": CommitmentPlanInput.describe(
    "Contains the commitment plan associated with this web service. Set at creation time. Once set, this value cannot be changed. Note: The commitment plan is not returned from calls to GET operations.",
  ).nullish(),
  "input": ServiceInputOutputSpecificationInput.describe(
    "Contains the Swagger 2.0 schema describing one or more of the web service's inputs. For more information, see the Swagger specification.",
  ).nullish(),
  "output": ServiceInputOutputSpecificationInput.describe(
    "Contains the Swagger 2.0 schema describing one or more of the web service's outputs. For more information, see the Swagger specification.",
  ).nullish(),
  "exampleRequest": ExampleRequestInput.describe(
    "Defines sample input data for one or more of the service's inputs.",
  ).nullish(),
  "assets": z.record(z.string(), AssetItemInput.nullable()).describe(
    "Contains user defined properties describing web service assets. Properties are expressed as Key/Value pairs.",
  ).nullish(),
  "parameters": z.record(z.string(), WebServiceParameterInput.nullable())
    .describe(
      "The set of global parameters values defined for the web service, given as a global parameter name to default value map. If no default value is specified, the parameter is considered to be required.",
    ).nullish(),
  "packageType": z.string().describe(
    "Specifies the package type. Valid values are Graph (Specifies a web service published through the Machine Learning Studio) and Code (Specifies a web service published using code such as Python). Note: Code is not supported at this time. Known values: Graph.",
  ),
  "payloadsInBlobStorage": z.boolean().describe(
    "When set to true, indicates that the payload size is larger than 3 MB. Otherwise false. If the payload size exceed 3 MB, the payload is stored in a blob and the PayloadsLocation parameter contains the URI of the blob. Otherwise, this will be set to false and Assets, Input, Output, Package, Parameters, ExampleRequest are inline. The Payload sizes is determined by adding the size of the Assets, Input, Output, Package, Parameters, and the ExampleRequest.",
  ).nullish(),
  "payloadsLocation": BlobLocationInput.describe(
    "The URI of the payload blob. This parameter contains a value only if the payloadsInBlobStorage parameter is set to true. Otherwise is set to null.",
  ).nullish(),
});

const WebServiceKeysCreate: z.ZodType = z.object({
  "primary": z.string().nullish(),
  "secondary": z.string().nullish(),
});

const RealtimeConfigurationCreate: z.ZodType = z.object({
  "maxConcurrentCalls": z.number().int().nullish(),
});

const DiagnosticsConfigurationCreate: z.ZodType = z.object({
  "level": z.string().nullish(),
  "expiry": z.string().nullish(),
});

const StorageAccountCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "key": z.string().nullish(),
});

const MachineLearningWorkspaceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const CommitmentPlanCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ColumnSpecificationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "format": z.string().nullish(),
  "enum": z.array(z.unknown()).nullish(),
  "x-ms-isnullable": z.boolean().nullish(),
  "x-ms-isordered": z.boolean().nullish(),
});

const TableSpecificationCreate: z.ZodType = z.object({
  "title": z.string().nullish(),
  "description": z.string().nullish(),
  "type": z.string().nullish(),
  "format": z.string().nullish(),
  "properties": z.record(z.string(), ColumnSpecificationCreate.nullable())
    .nullish(),
});

const ServiceInputOutputSpecificationCreate: z.ZodType = z.object({
  "title": z.string().nullish(),
  "description": z.string().nullish(),
  "type": z.string().nullish(),
  "properties": z.record(z.string(), TableSpecificationCreate.nullable())
    .nullish(),
});

const ExampleRequestCreate: z.ZodType = z.object({
  "inputs": z.record(z.string(), z.array(z.array(z.unknown())).nullable())
    .nullish(),
  "globalParameters": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const BlobLocationCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
  "credentials": z.string().nullish(),
});

const InputPortCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const OutputPortCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const ModeValueInfoCreate: z.ZodType = z.object({
  "interfaceString": z.string().nullish(),
  "parameters": z.array(z.lazy(() => ModuleAssetParameterCreate)).nullish(),
});

const ModuleAssetParameterCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "parameterType": z.string().nullish(),
  "modeValuesInfo": z.record(z.string(), ModeValueInfoCreate.nullable())
    .nullish(),
});

const AssetItemCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "id": z.string().nullish(),
  "type": z.string().nullish(),
  "locationInfo": BlobLocationCreate.nullish(),
  "inputPorts": z.record(z.string(), InputPortCreate.nullable()).nullish(),
  "outputPorts": z.record(z.string(), OutputPortCreate.nullable()).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "parameters": z.array(ModuleAssetParameterCreate).nullish(),
});

const WebServiceParameterCreate: z.ZodType = z.object({
  "value": z.unknown().nullish(),
  "certificateThumbprint": z.string().nullish(),
});

const GraphNodeCreate: z.ZodType = z.object({
  "assetId": z.string().nullish(),
  "inputId": z.string().nullish(),
  "outputId": z.string().nullish(),
  "parameters": z.record(z.string(), WebServiceParameterCreate.nullable())
    .nullish(),
});

const GraphEdgeCreate: z.ZodType = z.object({
  "sourceNodeId": z.string().nullish(),
  "sourcePortId": z.string().nullish(),
  "targetNodeId": z.string().nullish(),
  "targetPortId": z.string().nullish(),
});

const GraphParameterLinkCreate: z.ZodType = z.object({
  "nodeId": z.string().nullish(),
  "parameterKey": z.string().nullish(),
});

const GraphParameterCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "type": z.string().nullish(),
  "links": z.array(GraphParameterLinkCreate).nullish(),
});

const GraphPackageCreate: z.ZodType = z.object({
  "nodes": z.record(z.string(), GraphNodeCreate.nullable()).nullish(),
  "edges": z.array(GraphEdgeCreate).nullish(),
  "graphParameters": z.record(z.string(), GraphParameterCreate.nullable())
    .nullish(),
});

const WebServicePropertiesForGraphCreate: z.ZodType = z.preprocess(
  dropKeys(["createdOn", "modifiedOn", "provisioningState", "swaggerLocation"]),
  z.looseObject({
    "title": z.string().nullish(),
    "description": z.string().nullish(),
    "keys": WebServiceKeysCreate.nullish(),
    "readOnly": z.boolean().nullish(),
    "exposeSampleData": z.boolean().nullish(),
    "realtimeConfiguration": RealtimeConfigurationCreate.nullish(),
    "diagnostics": DiagnosticsConfigurationCreate.nullish(),
    "storageAccount": StorageAccountCreate.nullish(),
    "machineLearningWorkspace": MachineLearningWorkspaceCreate.nullish(),
    "commitmentPlan": CommitmentPlanCreate.nullish(),
    "input": ServiceInputOutputSpecificationCreate.nullish(),
    "output": ServiceInputOutputSpecificationCreate.nullish(),
    "exampleRequest": ExampleRequestCreate.nullish(),
    "assets": z.record(z.string(), AssetItemCreate.nullable()).nullish(),
    "parameters": z.record(z.string(), WebServiceParameterCreate.nullable())
      .nullish(),
    "packageType": z.literal("Graph"),
    "payloadsInBlobStorage": z.boolean().nullish(),
    "payloadsLocation": BlobLocationCreate.nullish(),
    "package": GraphPackageCreate.nullish(),
  }),
);

const WebServicePropertiesCreate: z.ZodType = z.union([
  WebServicePropertiesForGraphCreate,
  z.object({
    "title": z.string().nullish(),
    "description": z.string().nullish(),
    "keys": WebServiceKeysCreate.nullish(),
    "readOnly": z.boolean().nullish(),
    "exposeSampleData": z.boolean().nullish(),
    "realtimeConfiguration": RealtimeConfigurationCreate.nullish(),
    "diagnostics": DiagnosticsConfigurationCreate.nullish(),
    "storageAccount": StorageAccountCreate.nullish(),
    "machineLearningWorkspace": MachineLearningWorkspaceCreate.nullish(),
    "commitmentPlan": CommitmentPlanCreate.nullish(),
    "input": ServiceInputOutputSpecificationCreate.nullish(),
    "output": ServiceInputOutputSpecificationCreate.nullish(),
    "exampleRequest": ExampleRequestCreate.nullish(),
    "assets": z.record(z.string(), AssetItemCreate.nullable()).nullish(),
    "parameters": z.record(z.string(), WebServiceParameterCreate.nullable())
      .nullish(),
    "packageType": z.string().nullish(),
    "payloadsInBlobStorage": z.boolean().nullish(),
    "payloadsLocation": BlobLocationCreate.nullish(),
  }),
]);

const WebServiceKeysUpdate: z.ZodType = z.object({
  "primary": z.string().nullish(),
  "secondary": z.string().nullish(),
});

const RealtimeConfigurationUpdate: z.ZodType = z.object({
  "maxConcurrentCalls": z.number().int().nullish(),
});

const DiagnosticsConfigurationUpdate: z.ZodType = z.object({
  "level": z.string().nullish(),
  "expiry": z.string().nullish(),
});

const StorageAccountUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "key": z.string().nullish(),
});

const MachineLearningWorkspaceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const CommitmentPlanUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ColumnSpecificationUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "format": z.string().nullish(),
  "enum": z.array(z.unknown()).nullish(),
  "x-ms-isnullable": z.boolean().nullish(),
  "x-ms-isordered": z.boolean().nullish(),
});

const TableSpecificationUpdate: z.ZodType = z.object({
  "title": z.string().nullish(),
  "description": z.string().nullish(),
  "type": z.string().nullish(),
  "format": z.string().nullish(),
  "properties": z.record(z.string(), ColumnSpecificationUpdate.nullable())
    .nullish(),
});

const ServiceInputOutputSpecificationUpdate: z.ZodType = z.object({
  "title": z.string().nullish(),
  "description": z.string().nullish(),
  "type": z.string().nullish(),
  "properties": z.record(z.string(), TableSpecificationUpdate.nullable())
    .nullish(),
});

const ExampleRequestUpdate: z.ZodType = z.object({
  "inputs": z.record(z.string(), z.array(z.array(z.unknown())).nullable())
    .nullish(),
  "globalParameters": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const BlobLocationUpdate: z.ZodType = z.object({
  "uri": z.string().nullish(),
  "credentials": z.string().nullish(),
});

const InputPortUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const OutputPortUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const ModeValueInfoUpdate: z.ZodType = z.object({
  "interfaceString": z.string().nullish(),
  "parameters": z.array(z.lazy(() => ModuleAssetParameterUpdate)).nullish(),
});

const ModuleAssetParameterUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "parameterType": z.string().nullish(),
  "modeValuesInfo": z.record(z.string(), ModeValueInfoUpdate.nullable())
    .nullish(),
});

const AssetItemUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "id": z.string().nullish(),
  "type": z.string().nullish(),
  "locationInfo": BlobLocationUpdate.nullish(),
  "inputPorts": z.record(z.string(), InputPortUpdate.nullable()).nullish(),
  "outputPorts": z.record(z.string(), OutputPortUpdate.nullable()).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "parameters": z.array(ModuleAssetParameterUpdate).nullish(),
});

const WebServiceParameterUpdate: z.ZodType = z.object({
  "value": z.unknown().nullish(),
  "certificateThumbprint": z.string().nullish(),
});

const GraphNodeUpdate: z.ZodType = z.object({
  "assetId": z.string().nullish(),
  "inputId": z.string().nullish(),
  "outputId": z.string().nullish(),
  "parameters": z.record(z.string(), WebServiceParameterUpdate.nullable())
    .nullish(),
});

const GraphEdgeUpdate: z.ZodType = z.object({
  "sourceNodeId": z.string().nullish(),
  "sourcePortId": z.string().nullish(),
  "targetNodeId": z.string().nullish(),
  "targetPortId": z.string().nullish(),
});

const GraphParameterLinkUpdate: z.ZodType = z.object({
  "nodeId": z.string().nullish(),
  "parameterKey": z.string().nullish(),
});

const GraphParameterUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "type": z.string().nullish(),
  "links": z.array(GraphParameterLinkUpdate).nullish(),
});

const GraphPackageUpdate: z.ZodType = z.object({
  "nodes": z.record(z.string(), GraphNodeUpdate.nullable()).nullish(),
  "edges": z.array(GraphEdgeUpdate).nullish(),
  "graphParameters": z.record(z.string(), GraphParameterUpdate.nullable())
    .nullish(),
});

const WebServicePropertiesForGraphUpdate: z.ZodType = z.preprocess(
  dropKeys(["createdOn", "modifiedOn", "provisioningState", "swaggerLocation"]),
  z.looseObject({
    "title": z.string().nullish(),
    "description": z.string().nullish(),
    "keys": WebServiceKeysUpdate.nullish(),
    "readOnly": z.boolean().nullish(),
    "exposeSampleData": z.boolean().nullish(),
    "realtimeConfiguration": RealtimeConfigurationUpdate.nullish(),
    "diagnostics": DiagnosticsConfigurationUpdate.nullish(),
    "storageAccount": StorageAccountUpdate.nullish(),
    "machineLearningWorkspace": MachineLearningWorkspaceUpdate.nullish(),
    "commitmentPlan": CommitmentPlanUpdate.nullish(),
    "input": ServiceInputOutputSpecificationUpdate.nullish(),
    "output": ServiceInputOutputSpecificationUpdate.nullish(),
    "exampleRequest": ExampleRequestUpdate.nullish(),
    "assets": z.record(z.string(), AssetItemUpdate.nullable()).nullish(),
    "parameters": z.record(z.string(), WebServiceParameterUpdate.nullable())
      .nullish(),
    "packageType": z.literal("Graph"),
    "payloadsInBlobStorage": z.boolean().nullish(),
    "payloadsLocation": BlobLocationUpdate.nullish(),
    "package": GraphPackageUpdate.nullish(),
  }),
);

const WebServicePropertiesUpdate: z.ZodType = z.union([
  WebServicePropertiesForGraphUpdate,
  z.object({
    "title": z.string().nullish(),
    "description": z.string().nullish(),
    "keys": WebServiceKeysUpdate.nullish(),
    "readOnly": z.boolean().nullish(),
    "exposeSampleData": z.boolean().nullish(),
    "realtimeConfiguration": RealtimeConfigurationUpdate.nullish(),
    "diagnostics": DiagnosticsConfigurationUpdate.nullish(),
    "storageAccount": StorageAccountUpdate.nullish(),
    "machineLearningWorkspace": MachineLearningWorkspaceUpdate.nullish(),
    "commitmentPlan": CommitmentPlanUpdate.nullish(),
    "input": ServiceInputOutputSpecificationUpdate.nullish(),
    "output": ServiceInputOutputSpecificationUpdate.nullish(),
    "exampleRequest": ExampleRequestUpdate.nullish(),
    "assets": z.record(z.string(), AssetItemUpdate.nullable()).nullish(),
    "parameters": z.record(z.string(), WebServiceParameterUpdate.nullable())
      .nullish(),
    "packageType": z.string().nullish(),
    "payloadsInBlobStorage": z.boolean().nullish(),
    "payloadsLocation": BlobLocationUpdate.nullish(),
  }),
]);

const WebServiceKeys: z.ZodType = z.looseObject({
  "primary": z.string().describe("The primary access key.").nullish(),
  "secondary": z.string().describe("The secondary access key.").nullish(),
});

const RealtimeConfiguration: z.ZodType = z.looseObject({
  "maxConcurrentCalls": z.number().int().describe(
    "Specifies the maximum concurrent calls that can be made to the web service. Minimum value: 4, Maximum value: 200.",
  ).nullish(),
});

const DiagnosticsConfiguration: z.ZodType = z.looseObject({
  "level": z.string().describe(
    "Specifies the verbosity of the diagnostic output. Valid values are: None - disables tracing; Error - collects only error (stderr) traces; All - collects all traces (stdout and stderr).",
  ).nullish(),
  "expiry": z.string().describe(
    "Specifies the date and time when the logging will cease. If null, diagnostic collection is not time limited.",
  ).nullish(),
});

const StorageAccount: z.ZodType = z.looseObject({
  "name": z.string().describe("Specifies the name of the storage account.")
    .nullish(),
  "key": z.string().describe(
    "Specifies the key used to access the storage account.",
  ).nullish(),
});

const MachineLearningWorkspace: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Specifies the workspace ID of the machine learning workspace associated with the web service",
  ).nullish(),
});

const CommitmentPlan: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Specifies the Azure Resource Manager ID of the commitment plan associated with the web service.",
  ).nullish(),
});

const ColumnSpecification: z.ZodType = z.looseObject({
  "type": z.string().describe("Data type of the column.").nullish(),
  "format": z.string().describe(
    "Additional format information for the data type.",
  ).nullish(),
  "enum": z.array(z.unknown()).describe(
    "If the data type is categorical, this provides the list of accepted categories.",
  ).nullish(),
  "x-ms-isnullable": z.boolean().describe(
    "Flag indicating if the type supports null values or not.",
  ).nullish(),
  "x-ms-isordered": z.boolean().describe(
    "Flag indicating whether the categories are treated as an ordered set or not, if this is a categorical column.",
  ).nullish(),
});

const TableSpecification: z.ZodType = z.looseObject({
  "title": z.string().describe("Swagger schema title.").nullish(),
  "description": z.string().describe("Swagger schema description.").nullish(),
  "type": z.string().describe("The type of the entity described in swagger.")
    .nullish(),
  "format": z.string().describe("The format, if 'type' is not 'object'")
    .nullish(),
  "properties": z.record(z.string(), ColumnSpecification.nullable()).describe(
    "The set of columns within the data table.",
  ).nullish(),
});

const ServiceInputOutputSpecification: z.ZodType = z.looseObject({
  "title": z.string().describe("The title of your Swagger schema.").nullish(),
  "description": z.string().describe("The description of the Swagger schema.")
    .nullish(),
  "type": z.string().describe(
    "The type of the entity described in swagger. Always 'object'.",
  ).nullish(),
  "properties": z.record(z.string(), TableSpecification.nullable()).describe(
    "Specifies a collection that contains the column schema for each input or output of the web service. For more information, see the Swagger specification.",
  ).nullish(),
});

const ExampleRequest: z.ZodType = z.looseObject({
  "inputs": z.record(z.string(), z.array(z.array(z.unknown())).nullable())
    .describe(
      "Sample input data for the web service's input(s) given as an input name to sample input values matrix map.",
    ).nullish(),
  "globalParameters": z.record(z.string(), z.unknown().nullable()).describe(
    "Sample input data for the web service's global parameters",
  ).nullish(),
});

const BlobLocation: z.ZodType = z.looseObject({
  "uri": z.string().describe(
    "The URI from which the blob is accessible from. For example, aml://abc for system assets or https://xyz for user assets or payload.",
  ).nullish(),
  "credentials": z.string().describe(
    "Access credentials for the blob, if applicable (e.g. blob specified by storage account connection string + blob URI)",
  ).nullish(),
});

const InputPort: z.ZodType = z.looseObject({
  "type": z.string().describe("Port data type.").nullish(),
});

const OutputPort: z.ZodType = z.looseObject({
  "type": z.string().describe("Port data type.").nullish(),
});

const ModeValueInfo: z.ZodType = z.looseObject({
  "interfaceString": z.string().describe(
    "The interface string name for the nested parameter.",
  ).nullish(),
  "parameters": z.array(z.lazy(() => ModuleAssetParameter)).describe(
    "The definition of the parameter.",
  ).nullish(),
});

const ModuleAssetParameter: z.ZodType = z.looseObject({
  "name": z.string().describe("Parameter name.").nullish(),
  "parameterType": z.string().describe("Parameter type.").nullish(),
  "modeValuesInfo": z.record(z.string(), ModeValueInfo.nullable()).describe(
    "Definitions for nested interface parameters if this is a complex module parameter.",
  ).nullish(),
});

const AssetItem: z.ZodType = z.looseObject({
  "name": z.string().describe("Asset's friendly name.").nullish(),
  "id": z.string().describe("Asset's Id.").nullish(),
  "type": z.string().describe("Asset's type.").nullish(),
  "locationInfo": BlobLocation.describe("Access information for the asset.")
    .nullish(),
  "inputPorts": z.record(z.string(), InputPort.nullable()).describe(
    "Information about the asset's input ports.",
  ).nullish(),
  "outputPorts": z.record(z.string(), OutputPort.nullable()).describe(
    "Information about the asset's output ports.",
  ).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "If the asset is a custom module, this holds the module's metadata.",
  ).nullish(),
  "parameters": z.array(ModuleAssetParameter).describe(
    "If the asset is a custom module, this holds the module's parameters.",
  ).nullish(),
});

const WebServiceParameter: z.ZodType = z.looseObject({
  "value": z.unknown().describe("The parameter value").nullish(),
  "certificateThumbprint": z.string().describe(
    "If the parameter value in 'value' field is encrypted, the thumbprint of the certificate should be put here.",
  ).nullish(),
});

const WebServiceProperties: z.ZodType = z.looseObject({
  "title": z.string().describe("The title of the web service.").nullish(),
  "description": z.string().describe("The description of the web service.")
    .nullish(),
  "createdOn": z.string().describe(
    "Read Only: The date and time when the web service was created.",
  ).nullish(),
  "modifiedOn": z.string().describe(
    "Read Only: The date and time when the web service was last modified.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Read Only: The provision state of the web service. Valid values are Unknown, Provisioning, Succeeded, and Failed.",
  ).nullish(),
  "keys": WebServiceKeys.describe(
    "Contains the web service provisioning keys. If you do not specify provisioning keys, the Azure Machine Learning system generates them for you. Note: The keys are not returned from calls to GET operations.",
  ).nullish(),
  "readOnly": z.boolean().describe(
    "When set to true, indicates that the web service is read-only and can no longer be updated or patched, only removed. Default, is false. Note: Once set to true, you cannot change its value.",
  ).nullish(),
  "swaggerLocation": z.string().describe(
    "Read Only: Contains the URI of the swagger spec associated with this web service.",
  ).nullish(),
  "exposeSampleData": z.boolean().describe(
    "When set to true, sample data is included in the web service's swagger definition. The default value is true.",
  ).nullish(),
  "realtimeConfiguration": RealtimeConfiguration.describe(
    "Contains the configuration settings for the web service endpoint.",
  ).nullish(),
  "diagnostics": DiagnosticsConfiguration.describe(
    "Settings controlling the diagnostics traces collection for the web service.",
  ).nullish(),
  "storageAccount": StorageAccount.describe(
    "Specifies the storage account that Azure Machine Learning uses to store information about the web service. Only the name of the storage account is returned from calls to GET operations. When updating the storage account information, you must ensure that all necessary assets are available in the new storage account or calls to your web service will fail.",
  ).nullish(),
  "machineLearningWorkspace": MachineLearningWorkspace.describe(
    "Specifies the Machine Learning workspace containing the experiment that is source for the web service.",
  ).nullish(),
  "commitmentPlan": CommitmentPlan.describe(
    "Contains the commitment plan associated with this web service. Set at creation time. Once set, this value cannot be changed. Note: The commitment plan is not returned from calls to GET operations.",
  ).nullish(),
  "input": ServiceInputOutputSpecification.describe(
    "Contains the Swagger 2.0 schema describing one or more of the web service's inputs. For more information, see the Swagger specification.",
  ).nullish(),
  "output": ServiceInputOutputSpecification.describe(
    "Contains the Swagger 2.0 schema describing one or more of the web service's outputs. For more information, see the Swagger specification.",
  ).nullish(),
  "exampleRequest": ExampleRequest.describe(
    "Defines sample input data for one or more of the service's inputs.",
  ).nullish(),
  "assets": z.record(z.string(), AssetItem.nullable()).describe(
    "Contains user defined properties describing web service assets. Properties are expressed as Key/Value pairs.",
  ).nullish(),
  "parameters": z.record(z.string(), WebServiceParameter.nullable()).describe(
    "The set of global parameters values defined for the web service, given as a global parameter name to default value map. If no default value is specified, the parameter is considered to be required.",
  ).nullish(),
  "packageType": z.string().describe(
    "Specifies the package type. Valid values are Graph (Specifies a web service published through the Machine Learning Studio) and Code (Specifies a web service published using code such as Python). Note: Code is not supported at this time.",
  ).nullish(),
  "payloadsInBlobStorage": z.boolean().describe(
    "When set to true, indicates that the payload size is larger than 3 MB. Otherwise false. If the payload size exceed 3 MB, the payload is stored in a blob and the PayloadsLocation parameter contains the URI of the blob. Otherwise, this will be set to false and Assets, Input, Output, Package, Parameters, ExampleRequest are inline. The Payload sizes is determined by adding the size of the Assets, Input, Output, Package, Parameters, and the ExampleRequest.",
  ).nullish(),
  "payloadsLocation": BlobLocation.describe(
    "The URI of the payload blob. This parameter contains a value only if the payloadsInBlobStorage parameter is set to true. Otherwise is set to null.",
  ).nullish(),
});

const WebService: z.ZodType = z.looseObject({
  "id": z.string().describe("Specifies the resource ID.").nullish(),
  "name": z.string().describe("Specifies the name of the resource.").nullish(),
  "location": z.string().describe("Specifies the location of the resource.")
    .nullish(),
  "type": z.string().describe("Specifies the type of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Contains resource tags defined as key/value pairs.",
  ).nullish(),
  "properties": WebServiceProperties.describe(
    "Contains the property payload that describes the web service.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": WebServicePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": WebServicePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the web-service (path parameter webServiceName).",
  ).optional(),
  "location": z.string().describe("Specifies the location of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Contains resource tags defined as key/value pairs.",
  ).nullish(),
  "properties": WebServicePropertiesInput.describe(
    "Contains the property payload that describes the web service.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.MachineLearning/webServices. Registered at `@swamp/azure/machinelearning/web-service`. */
export const model = {
  type: "@swamp/azure/machinelearning/web-service",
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
        "Microsoft.MachineLearning/webServices as last read from Azure",
      schema: WebService,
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
      description: "A web-service found by list, named from its ARM ID",
      schema: WebService,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the web-service, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets the Web Service Definition as specified by a subscription, resource group, and name. Note that the storage credentials and web service keys are not returned by this call. To get the web service access keys, call List Keys.",
      arguments: z.object({
        "region": z.string().describe(
          "The region for which encrypted credential parameters are valid.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the web-service is gone.",
      arguments: z.object({
        "region": z.string().describe(
          "The region for which encrypted credential parameters are valid.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Modifies an existing web service resource. The PATCH API call is an asynchronous operation. To determine whether it has completed successfully, you must perform a Get operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified web service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List web-service resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscriptionId.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscriptionId"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$skiptoken": z.string().describe("Continuation token for pagination.")
          .optional(),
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
    "createRegionalProperties": {
      description:
        "Creates an encrypted credentials parameter blob for the specified region. To get the web service from a region other than the region in which it has been created, you must first call Create Regional Web Services Properties to create a copy of the encrypted credential parameter blob in that region. You only need to do this before the first time that you get the web service in the new region.",
      arguments: z.object({
        "region": z.string().describe(
          "The region for which encrypted credential parameters are created.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createRegionalProperties"],
          "createRegionalProperties",
          args,
          true,
        ),
    },
    "listKeys": {
      description: "Gets the access keys for the specified web service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listKeys"],
          "listKeys",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
