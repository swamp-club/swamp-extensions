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

// Auto-generated extension model for @swamp/azure/apimanagement/service-api-operation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/service/apis/operations.
 *
 * API Operation details.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/operations/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/operations/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/operations/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/operations/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByApi": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/operations",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "apiOperationsPolicyGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/operations/{operationId}/policy",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-10-10",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiManagement",
    "resourceType": "service/apis/operations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/operations/{operationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "apiId": "apiId",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "fieldVersions": [
      [
        "properties",
        "2017-03-01",
        null,
      ],
      [
        "properties.templateParameters",
        "2017-03-01",
        null,
      ],
      [
        "properties.templateParameters[].name",
        "2017-03-01",
        null,
      ],
      [
        "properties.templateParameters[].description",
        "2017-03-01",
        null,
      ],
      [
        "properties.templateParameters[].type",
        "2017-03-01",
        null,
      ],
      [
        "properties.templateParameters[].defaultValue",
        "2017-03-01",
        null,
      ],
      [
        "properties.templateParameters[].required",
        "2017-03-01",
        null,
      ],
      [
        "properties.templateParameters[].values",
        "2017-03-01",
        null,
      ],
      [
        "properties.templateParameters[].schemaId",
        "2021-08-01",
        null,
      ],
      [
        "properties.templateParameters[].typeName",
        "2021-08-01",
        null,
      ],
      [
        "properties.templateParameters[].examples",
        "2021-08-01",
        null,
      ],
      [
        "properties.description",
        "2017-03-01",
        null,
      ],
      [
        "properties.request",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.description",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.queryParameters",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.queryParameters[].name",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.queryParameters[].description",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.queryParameters[].type",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.queryParameters[].defaultValue",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.queryParameters[].required",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.queryParameters[].values",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.queryParameters[].schemaId",
        "2021-08-01",
        null,
      ],
      [
        "properties.request.queryParameters[].typeName",
        "2021-08-01",
        null,
      ],
      [
        "properties.request.queryParameters[].examples",
        "2021-08-01",
        null,
      ],
      [
        "properties.request.headers",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.headers[].name",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.headers[].description",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.headers[].type",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.headers[].defaultValue",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.headers[].required",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.headers[].values",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.headers[].schemaId",
        "2021-08-01",
        null,
      ],
      [
        "properties.request.headers[].typeName",
        "2021-08-01",
        null,
      ],
      [
        "properties.request.headers[].examples",
        "2021-08-01",
        null,
      ],
      [
        "properties.request.representations",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.representations[].contentType",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.representations[].schemaId",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.representations[].typeName",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.representations[].formParameters",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.representations[].formParameters[].name",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.representations[].formParameters[].description",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.representations[].formParameters[].type",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.representations[].formParameters[].defaultValue",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.representations[].formParameters[].required",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.representations[].formParameters[].values",
        "2017-03-01",
        null,
      ],
      [
        "properties.request.representations[].formParameters[].schemaId",
        "2021-08-01",
        null,
      ],
      [
        "properties.request.representations[].formParameters[].typeName",
        "2021-08-01",
        null,
      ],
      [
        "properties.request.representations[].formParameters[].examples",
        "2021-08-01",
        null,
      ],
      [
        "properties.request.representations[].examples",
        "2021-08-01",
        null,
      ],
      [
        "properties.responses",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].statusCode",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].description",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].representations",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].representations[].contentType",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].representations[].schemaId",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].representations[].typeName",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].representations[].formParameters",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].representations[].formParameters[].name",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].representations[].formParameters[].description",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].representations[].formParameters[].type",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].representations[].formParameters[].defaultValue",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].representations[].formParameters[].required",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].representations[].formParameters[].values",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].representations[].formParameters[].schemaId",
        "2021-08-01",
        null,
      ],
      [
        "properties.responses[].representations[].formParameters[].typeName",
        "2021-08-01",
        null,
      ],
      [
        "properties.responses[].representations[].formParameters[].examples",
        "2021-08-01",
        null,
      ],
      [
        "properties.responses[].representations[].examples",
        "2021-08-01",
        null,
      ],
      [
        "properties.responses[].headers",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].headers[].name",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].headers[].description",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].headers[].type",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].headers[].defaultValue",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].headers[].required",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].headers[].values",
        "2017-03-01",
        null,
      ],
      [
        "properties.responses[].headers[].schemaId",
        "2021-08-01",
        null,
      ],
      [
        "properties.responses[].headers[].typeName",
        "2021-08-01",
        null,
      ],
      [
        "properties.responses[].headers[].examples",
        "2021-08-01",
        null,
      ],
      [
        "properties.policies",
        "2017-03-01",
        null,
      ],
      [
        "properties.displayName",
        "2017-03-01",
        null,
      ],
      [
        "properties.method",
        "2017-03-01",
        null,
      ],
      [
        "properties.urlTemplate",
        "2017-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ParameterExampleContractInput = z.object({
  "summary": z.string().describe("Short description for the example").nullish(),
  "description": z.string().describe("Long description for the example")
    .nullish(),
  "value": z.unknown().describe(
    "Example value. May be a primitive value, or an object.",
  ).nullish(),
  "externalValue": z.string().describe(
    "A URL that points to the literal example",
  ).nullish(),
});

const ParameterContractInput = z.object({
  "name": z.string().describe("Parameter name."),
  "description": z.string().describe("Parameter description.").nullish(),
  "type": z.string().describe("Parameter type."),
  "defaultValue": z.string().describe("Default parameter value.").nullish(),
  "required": z.boolean().describe(
    "Specifies whether parameter is required or not.",
  ).nullish(),
  "values": z.array(z.string()).describe("Parameter values.").nullish(),
  "schemaId": z.string().describe("Schema identifier.").nullish(),
  "typeName": z.string().describe("Type name defined by the schema.").nullish(),
  "examples": z.record(z.string(), ParameterExampleContractInput.nullable())
    .describe("Exampled defined for the parameter.").nullish(),
});

const RepresentationContractInput = z.object({
  "contentType": z.string().describe(
    "Specifies a registered or custom content type for this representation, e.g. application/xml.",
  ),
  "schemaId": z.string().describe(
    "Schema identifier. Applicable only if 'contentType' value is neither 'application/x-www-form-urlencoded' nor 'multipart/form-data'.",
  ).nullish(),
  "typeName": z.string().describe(
    "Type name defined by the schema. Applicable only if 'contentType' value is neither 'application/x-www-form-urlencoded' nor 'multipart/form-data'.",
  ).nullish(),
  "formParameters": z.array(ParameterContractInput).describe(
    "Collection of form parameters. Required if 'contentType' value is either 'application/x-www-form-urlencoded' or 'multipart/form-data'..",
  ).nullish(),
  "examples": z.record(z.string(), ParameterExampleContractInput.nullable())
    .describe("Exampled defined for the representation.").nullish(),
});

const RequestContractInput = z.object({
  "description": z.string().describe("Operation request description.")
    .nullish(),
  "queryParameters": z.array(ParameterContractInput).describe(
    "Collection of operation request query parameters.",
  ).nullish(),
  "headers": z.array(ParameterContractInput).describe(
    "Collection of operation request headers.",
  ).nullish(),
  "representations": z.array(RepresentationContractInput).describe(
    "Collection of operation request representations.",
  ).nullish(),
});

const ResponseContractInput = z.object({
  "statusCode": z.number().int().describe(
    "Operation response HTTP status code.",
  ),
  "description": z.string().describe("Operation response description.")
    .nullish(),
  "representations": z.array(RepresentationContractInput).describe(
    "Collection of operation response representations.",
  ).nullish(),
  "headers": z.array(ParameterContractInput).describe(
    "Collection of operation response headers.",
  ).nullish(),
});

const ParameterExampleContractCreate: z.ZodType = z.object({
  "summary": z.string().nullish(),
  "description": z.string().nullish(),
  "value": z.unknown().nullish(),
  "externalValue": z.string().nullish(),
});

const ParameterContractCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "type": z.string().nullish(),
  "defaultValue": z.string().nullish(),
  "required": z.boolean().nullish(),
  "values": z.array(z.string()).nullish(),
  "schemaId": z.string().nullish(),
  "typeName": z.string().nullish(),
  "examples": z.record(z.string(), ParameterExampleContractCreate.nullable())
    .nullish(),
});

const RepresentationContractCreate: z.ZodType = z.object({
  "contentType": z.string().nullish(),
  "schemaId": z.string().nullish(),
  "typeName": z.string().nullish(),
  "formParameters": z.array(ParameterContractCreate).nullish(),
  "examples": z.record(z.string(), ParameterExampleContractCreate.nullable())
    .nullish(),
});

const RequestContractCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "queryParameters": z.array(ParameterContractCreate).nullish(),
  "headers": z.array(ParameterContractCreate).nullish(),
  "representations": z.array(RepresentationContractCreate).nullish(),
});

const ResponseContractCreate: z.ZodType = z.object({
  "statusCode": z.number().int().nullish(),
  "description": z.string().nullish(),
  "representations": z.array(RepresentationContractCreate).nullish(),
  "headers": z.array(ParameterContractCreate).nullish(),
});

const OperationContractPropertiesCreate: z.ZodType = z.object({
  "templateParameters": z.array(ParameterContractCreate).nullish(),
  "description": z.string().nullish(),
  "request": RequestContractCreate.nullish(),
  "responses": z.array(ResponseContractCreate).nullish(),
  "policies": z.string().nullish(),
  "displayName": z.string().nullish(),
  "method": z.string().nullish(),
  "urlTemplate": z.string().nullish(),
});

const ParameterExampleContractUpdate: z.ZodType = z.object({
  "summary": z.string().nullish(),
  "description": z.string().nullish(),
  "value": z.unknown().nullish(),
  "externalValue": z.string().nullish(),
});

const ParameterContractUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "type": z.string().nullish(),
  "defaultValue": z.string().nullish(),
  "required": z.boolean().nullish(),
  "values": z.array(z.string()).nullish(),
  "schemaId": z.string().nullish(),
  "typeName": z.string().nullish(),
  "examples": z.record(z.string(), ParameterExampleContractUpdate.nullable())
    .nullish(),
});

const RepresentationContractUpdate: z.ZodType = z.object({
  "contentType": z.string().nullish(),
  "schemaId": z.string().nullish(),
  "typeName": z.string().nullish(),
  "formParameters": z.array(ParameterContractUpdate).nullish(),
  "examples": z.record(z.string(), ParameterExampleContractUpdate.nullable())
    .nullish(),
});

const RequestContractUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "queryParameters": z.array(ParameterContractUpdate).nullish(),
  "headers": z.array(ParameterContractUpdate).nullish(),
  "representations": z.array(RepresentationContractUpdate).nullish(),
});

const ResponseContractUpdate: z.ZodType = z.object({
  "statusCode": z.number().int().nullish(),
  "description": z.string().nullish(),
  "representations": z.array(RepresentationContractUpdate).nullish(),
  "headers": z.array(ParameterContractUpdate).nullish(),
});

const OperationUpdateContractPropertiesUpdate: z.ZodType = z.object({
  "templateParameters": z.array(ParameterContractUpdate).nullish(),
  "description": z.string().nullish(),
  "request": RequestContractUpdate.nullish(),
  "responses": z.array(ResponseContractUpdate).nullish(),
  "policies": z.string().nullish(),
  "displayName": z.string().nullish(),
  "method": z.string().nullish(),
  "urlTemplate": z.string().nullish(),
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

const ParameterExampleContract = z.looseObject({
  "summary": z.string().describe("Short description for the example").nullish(),
  "description": z.string().describe("Long description for the example")
    .nullish(),
  "value": z.unknown().describe(
    "Example value. May be a primitive value, or an object.",
  ).nullish(),
  "externalValue": z.string().describe(
    "A URL that points to the literal example",
  ).nullish(),
});

const ParameterContract = z.looseObject({
  "name": z.string().describe("Parameter name.").nullish(),
  "description": z.string().describe("Parameter description.").nullish(),
  "type": z.string().describe("Parameter type.").nullish(),
  "defaultValue": z.string().describe("Default parameter value.").nullish(),
  "required": z.boolean().describe(
    "Specifies whether parameter is required or not.",
  ).nullish(),
  "values": z.array(z.string()).describe("Parameter values.").nullish(),
  "schemaId": z.string().describe("Schema identifier.").nullish(),
  "typeName": z.string().describe("Type name defined by the schema.").nullish(),
  "examples": z.record(z.string(), ParameterExampleContract.nullable())
    .describe("Exampled defined for the parameter.").nullish(),
});

const RepresentationContract = z.looseObject({
  "contentType": z.string().describe(
    "Specifies a registered or custom content type for this representation, e.g. application/xml.",
  ).nullish(),
  "schemaId": z.string().describe(
    "Schema identifier. Applicable only if 'contentType' value is neither 'application/x-www-form-urlencoded' nor 'multipart/form-data'.",
  ).nullish(),
  "typeName": z.string().describe(
    "Type name defined by the schema. Applicable only if 'contentType' value is neither 'application/x-www-form-urlencoded' nor 'multipart/form-data'.",
  ).nullish(),
  "formParameters": z.array(ParameterContract).describe(
    "Collection of form parameters. Required if 'contentType' value is either 'application/x-www-form-urlencoded' or 'multipart/form-data'..",
  ).nullish(),
  "examples": z.record(z.string(), ParameterExampleContract.nullable())
    .describe("Exampled defined for the representation.").nullish(),
});

const RequestContract = z.looseObject({
  "description": z.string().describe("Operation request description.")
    .nullish(),
  "queryParameters": z.array(ParameterContract).describe(
    "Collection of operation request query parameters.",
  ).nullish(),
  "headers": z.array(ParameterContract).describe(
    "Collection of operation request headers.",
  ).nullish(),
  "representations": z.array(RepresentationContract).describe(
    "Collection of operation request representations.",
  ).nullish(),
});

const ResponseContract = z.looseObject({
  "statusCode": z.number().int().describe(
    "Operation response HTTP status code.",
  ).nullish(),
  "description": z.string().describe("Operation response description.")
    .nullish(),
  "representations": z.array(RepresentationContract).describe(
    "Collection of operation response representations.",
  ).nullish(),
  "headers": z.array(ParameterContract).describe(
    "Collection of operation response headers.",
  ).nullish(),
});

const OperationContractProperties = z.looseObject({
  "templateParameters": z.array(ParameterContract).describe(
    "Collection of URL template parameters.",
  ).nullish(),
  "description": z.string().describe(
    "Description of the operation. May include HTML formatting tags.",
  ).nullish(),
  "request": RequestContract.describe("An entity containing request details.")
    .nullish(),
  "responses": z.array(ResponseContract).describe(
    "Array of Operation responses.",
  ).nullish(),
  "policies": z.string().describe("Operation Policies").nullish(),
  "displayName": z.string().describe("Operation Name.").nullish(),
  "method": z.string().describe(
    "A Valid HTTP Operation Method. Typical Http Methods like GET, PUT, POST but not limited by only them.",
  ).nullish(),
  "urlTemplate": z.string().describe(
    "Relative URL template identifying the target resource for this operation. May include parameters. Example: /customers/{cid}/orders/{oid}/?date={date}",
  ).nullish(),
});

const OperationContract = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Operation identifier within an API. Must be unique in the current API Management service instance.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": OperationContractProperties.describe(
    "Properties of the Operation Contract.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": OperationContractPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": OperationUpdateContractPropertiesUpdate.nullish(),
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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "apiId": z.string().describe("Path parameter apiId.").optional(),
  "name": z.string().describe(
    "Name of the service-api-operation (path parameter operationId).",
  ).optional(),
  "properties": z.object({
    "templateParameters": z.array(ParameterContractInput).describe(
      "Collection of URL template parameters.",
    ).nullish(),
    "description": z.string().describe(
      "Description of the operation. May include HTML formatting tags.",
    ).nullish(),
    "request": RequestContractInput.describe(
      "An entity containing request details.",
    ).nullish(),
    "responses": z.array(ResponseContractInput).describe(
      "Array of Operation responses.",
    ).nullish(),
    "policies": z.string().describe("Operation Policies").nullish(),
    "displayName": z.string().describe("Operation Name.").nullish(),
    "method": z.string().describe(
      "A Valid HTTP Operation Method. Typical Http Methods like GET, PUT, POST but not limited by only them.",
    ).nullish(),
    "urlTemplate": z.string().describe(
      "Relative URL template identifying the target resource for this operation. May include parameters. Example: /customers/{cid}/orders/{oid}/?date={date}",
    ).nullish(),
  }).describe("Properties of the Operation Contract.").nullish(),
});

/** Swamp extension model for Microsoft.ApiManagement/service/apis/operations. Registered at `@swamp/azure/apimanagement/service-api-operation`. */
export const model = {
  type: "@swamp/azure/apimanagement/service-api-operation",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, serviceName, apiId, name, properties",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: apiOperationsPolicyGet",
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
        "Microsoft.ApiManagement/service/apis/operations as last read from Azure",
      schema: OperationContract,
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
        "A service-api-operation found by list, named from its ARM ID",
      schema: OperationContract,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the service-api-operation, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. Not required when creating an entity, but required when updating an entity.",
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
      description:
        "Gets the details of the API Operation specified by its identifier.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-api-operation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the details of the operation in the API specified by its identifier.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. ETag should match the current entity state from the header response of the GET request or it should be * for unconditional update.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified operation in the API.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. ETag should match the current entity state from the header response of the GET request or it should be * for unconditional update.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List service-api-operation resources; each is stored as an item named from its ARM ID. Operations: listByApi.",
      arguments: z.object({
        listOperation: z.enum(["listByApi"]).default("listByApi")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "|     Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| name | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| displayName | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| method | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| description | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| urlTemplate | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
        "tags": z.string().describe("Include tags in the response.").optional(),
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
    "apiOperationsPolicyGet": {
      description: "Get the policy configuration at the API Operation level.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["apiOperationsPolicyGet"],
          "apiOperationsPolicyGet",
          args,
          false,
        ),
    },
  },
};
