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

// Auto-generated extension model for @swamp/azure/apimanagement/service-api-diagnostic
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/service/apis/diagnostics.
 *
 * Diagnostic details.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/diagnostics/{diagnosticId}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/diagnostics/{diagnosticId}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/diagnostics/{diagnosticId}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/diagnostics/{diagnosticId}",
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
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/diagnostics",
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
    ],
  },
  "listByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/diagnostics/{diagnosticId}/loggers",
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
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-01-01",
      "2017-03-01",
    ],
  },
  "apiDiagnosticLoggerDelete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/diagnostics/{diagnosticId}/loggers/{loggerid}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-01-01",
      "2017-03-01",
    ],
    "pathArgs": {
      "loggerid": "loggerid",
    },
  },
  "apiDiagnosticLoggerCreateOrUpdate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/diagnostics/{diagnosticId}/loggers/{loggerid}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-01-01",
      "2017-03-01",
    ],
    "pathArgs": {
      "loggerid": "loggerid",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiManagement",
    "resourceType": "service/apis/diagnostics",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/diagnostics/{diagnosticId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "apiId": "apiId",
      "diagnosticId": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties.alwaysLog",
        "2019-01-01",
        null,
      ],
      [
        "properties.loggerId",
        "2019-01-01",
        null,
      ],
      [
        "properties.sampling",
        "2019-01-01",
        null,
      ],
      [
        "properties.sampling.samplingType",
        "2019-01-01",
        null,
      ],
      [
        "properties.sampling.percentage",
        "2019-01-01",
        null,
      ],
      [
        "properties.frontend",
        "2019-01-01",
        null,
      ],
      [
        "properties.frontend.request",
        "2019-01-01",
        null,
      ],
      [
        "properties.frontend.request.headers",
        "2019-01-01",
        null,
      ],
      [
        "properties.frontend.request.body",
        "2019-01-01",
        null,
      ],
      [
        "properties.frontend.request.body.bytes",
        "2019-01-01",
        null,
      ],
      [
        "properties.frontend.request.dataMasking",
        "2020-12-01",
        null,
      ],
      [
        "properties.frontend.request.dataMasking.queryParams",
        "2020-12-01",
        null,
      ],
      [
        "properties.frontend.request.dataMasking.queryParams[].value",
        "2020-12-01",
        null,
      ],
      [
        "properties.frontend.request.dataMasking.queryParams[].mode",
        "2020-12-01",
        null,
      ],
      [
        "properties.frontend.request.dataMasking.headers",
        "2020-12-01",
        null,
      ],
      [
        "properties.frontend.request.dataMasking.headers[].value",
        "2020-12-01",
        null,
      ],
      [
        "properties.frontend.request.dataMasking.headers[].mode",
        "2020-12-01",
        null,
      ],
      [
        "properties.frontend.response",
        "2019-01-01",
        null,
      ],
      [
        "properties.frontend.response.headers",
        "2019-01-01",
        null,
      ],
      [
        "properties.frontend.response.body",
        "2019-01-01",
        null,
      ],
      [
        "properties.frontend.response.body.bytes",
        "2019-01-01",
        null,
      ],
      [
        "properties.frontend.response.dataMasking",
        "2020-12-01",
        null,
      ],
      [
        "properties.frontend.response.dataMasking.queryParams",
        "2020-12-01",
        null,
      ],
      [
        "properties.frontend.response.dataMasking.queryParams[].value",
        "2020-12-01",
        null,
      ],
      [
        "properties.frontend.response.dataMasking.queryParams[].mode",
        "2020-12-01",
        null,
      ],
      [
        "properties.frontend.response.dataMasking.headers",
        "2020-12-01",
        null,
      ],
      [
        "properties.frontend.response.dataMasking.headers[].value",
        "2020-12-01",
        null,
      ],
      [
        "properties.frontend.response.dataMasking.headers[].mode",
        "2020-12-01",
        null,
      ],
      [
        "properties.backend",
        "2019-01-01",
        null,
      ],
      [
        "properties.backend.request",
        "2019-01-01",
        null,
      ],
      [
        "properties.backend.request.headers",
        "2019-01-01",
        null,
      ],
      [
        "properties.backend.request.body",
        "2019-01-01",
        null,
      ],
      [
        "properties.backend.request.body.bytes",
        "2019-01-01",
        null,
      ],
      [
        "properties.backend.request.dataMasking",
        "2020-12-01",
        null,
      ],
      [
        "properties.backend.request.dataMasking.queryParams",
        "2020-12-01",
        null,
      ],
      [
        "properties.backend.request.dataMasking.queryParams[].value",
        "2020-12-01",
        null,
      ],
      [
        "properties.backend.request.dataMasking.queryParams[].mode",
        "2020-12-01",
        null,
      ],
      [
        "properties.backend.request.dataMasking.headers",
        "2020-12-01",
        null,
      ],
      [
        "properties.backend.request.dataMasking.headers[].value",
        "2020-12-01",
        null,
      ],
      [
        "properties.backend.request.dataMasking.headers[].mode",
        "2020-12-01",
        null,
      ],
      [
        "properties.backend.response",
        "2019-01-01",
        null,
      ],
      [
        "properties.backend.response.headers",
        "2019-01-01",
        null,
      ],
      [
        "properties.backend.response.body",
        "2019-01-01",
        null,
      ],
      [
        "properties.backend.response.body.bytes",
        "2019-01-01",
        null,
      ],
      [
        "properties.backend.response.dataMasking",
        "2020-12-01",
        null,
      ],
      [
        "properties.backend.response.dataMasking.queryParams",
        "2020-12-01",
        null,
      ],
      [
        "properties.backend.response.dataMasking.queryParams[].value",
        "2020-12-01",
        null,
      ],
      [
        "properties.backend.response.dataMasking.queryParams[].mode",
        "2020-12-01",
        null,
      ],
      [
        "properties.backend.response.dataMasking.headers",
        "2020-12-01",
        null,
      ],
      [
        "properties.backend.response.dataMasking.headers[].value",
        "2020-12-01",
        null,
      ],
      [
        "properties.backend.response.dataMasking.headers[].mode",
        "2020-12-01",
        null,
      ],
      [
        "properties.largeLanguageModel",
        "2024-06-01-preview",
        null,
      ],
      [
        "properties.largeLanguageModel.logs",
        "2024-06-01-preview",
        null,
      ],
      [
        "properties.largeLanguageModel.requests",
        "2024-06-01-preview",
        null,
      ],
      [
        "properties.largeLanguageModel.requests.messages",
        "2024-06-01-preview",
        null,
      ],
      [
        "properties.largeLanguageModel.requests.maxSizeInBytes",
        "2024-06-01-preview",
        null,
      ],
      [
        "properties.largeLanguageModel.responses",
        "2024-06-01-preview",
        null,
      ],
      [
        "properties.largeLanguageModel.responses.messages",
        "2024-06-01-preview",
        null,
      ],
      [
        "properties.largeLanguageModel.responses.maxSizeInBytes",
        "2024-06-01-preview",
        null,
      ],
      [
        "properties.logClientIp",
        "2019-12-01",
        null,
      ],
      [
        "properties.httpCorrelationProtocol",
        "2019-01-01",
        null,
      ],
      [
        "properties.verbosity",
        "2019-01-01",
        null,
      ],
      [
        "properties.operationNameFormat",
        "2020-12-01",
        null,
      ],
      [
        "properties.metrics",
        "2020-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SamplingSettingsInput = z.object({
  "samplingType": z.string().describe("Sampling type. Known values: fixed.")
    .nullish(),
  "percentage": z.number().describe("Rate of sampling for fixed-rate sampling.")
    .nullish(),
});

const BodyDiagnosticSettingsInput = z.object({
  "bytes": z.number().int().describe("Number of request body bytes to log.")
    .nullish(),
});

const DataMaskingEntityInput = z.object({
  "value": z.string().describe(
    "The name of an entity to mask (e.g. a name of a header or a query parameter).",
  ).nullish(),
  "mode": z.string().describe("Data masking mode. Known values: Mask, Hide.")
    .nullish(),
});

const DataMaskingInput = z.object({
  "queryParams": z.array(DataMaskingEntityInput).describe(
    "Masking settings for Url query parameters",
  ).nullish(),
  "headers": z.array(DataMaskingEntityInput).describe(
    "Masking settings for headers",
  ).nullish(),
});

const HttpMessageDiagnosticInput = z.object({
  "headers": z.array(z.string()).describe("Array of HTTP Headers to log.")
    .nullish(),
  "body": BodyDiagnosticSettingsInput.describe("Body logging settings.")
    .nullish(),
  "dataMasking": DataMaskingInput.describe("Data masking settings.").nullish(),
});

const PipelineDiagnosticSettingsInput = z.object({
  "request": HttpMessageDiagnosticInput.describe(
    "Diagnostic settings for request.",
  ).nullish(),
  "response": HttpMessageDiagnosticInput.describe(
    "Diagnostic settings for response.",
  ).nullish(),
});

const LLMMessageDiagnosticSettingsInput = z.object({
  "messages": z.string().describe(
    "Specifies which message should be logged. Currently there is only 'all' option. Known values: all.",
  ).nullish(),
  "maxSizeInBytes": z.number().int().describe(
    "Maximum size of message to logs in bytes. The default size is 32KB.",
  ).nullish(),
});

const LLMDiagnosticSettingsInput = z.object({
  "logs": z.string().describe(
    "Specifies whether default diagnostic should be enabled for Large Language Models or not. Known values: enabled, disabled.",
  ).nullish(),
  "requests": LLMMessageDiagnosticSettingsInput.describe(
    "Diagnostic settings for Large Language Models requests.",
  ).nullish(),
  "responses": LLMMessageDiagnosticSettingsInput.describe(
    "Diagnostic settings for Large Language Models responses.",
  ).nullish(),
});

const DiagnosticContractPropertiesInput = z.object({
  "alwaysLog": z.string().describe(
    "Specifies for what type of messages sampling settings should not apply. Known values: allErrors.",
  ).nullish(),
  "loggerId": z.string().describe("Resource Id of a target logger."),
  "sampling": SamplingSettingsInput.describe(
    "Sampling settings for Diagnostic.",
  ).nullish(),
  "frontend": PipelineDiagnosticSettingsInput.describe(
    "Diagnostic settings for incoming/outgoing HTTP messages to the Gateway.",
  ).nullish(),
  "backend": PipelineDiagnosticSettingsInput.describe(
    "Diagnostic settings for incoming/outgoing HTTP messages to the Backend",
  ).nullish(),
  "largeLanguageModel": LLMDiagnosticSettingsInput.describe(
    "Large Language Models diagnostic settings",
  ).nullish(),
  "logClientIp": z.boolean().describe("Log the ClientIP. Default is false.")
    .nullish(),
  "httpCorrelationProtocol": z.string().describe(
    "Sets correlation protocol to use for Application Insights diagnostics. Known values: None, Legacy, W3C.",
  ).nullish(),
  "verbosity": z.string().describe(
    "The verbosity level applied to traces emitted by trace policies. Known values: verbose, information, error.",
  ).nullish(),
  "operationNameFormat": z.string().describe(
    "The format of the Operation Name for Application Insights telemetries. Default is Name. Known values: Name, Url.",
  ).nullish(),
  "metrics": z.boolean().describe(
    "Emit custom metrics via emit-metric policy. Applicable only to Application Insights diagnostic settings.",
  ).nullish(),
});

const SamplingSettingsCreate: z.ZodType = z.object({
  "samplingType": z.string().nullish(),
  "percentage": z.number().nullish(),
});

const BodyDiagnosticSettingsCreate: z.ZodType = z.object({
  "bytes": z.number().int().nullish(),
});

const DataMaskingEntityCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "mode": z.string().nullish(),
});

const DataMaskingCreate: z.ZodType = z.object({
  "queryParams": z.array(DataMaskingEntityCreate).nullish(),
  "headers": z.array(DataMaskingEntityCreate).nullish(),
});

const HttpMessageDiagnosticCreate: z.ZodType = z.object({
  "headers": z.array(z.string()).nullish(),
  "body": BodyDiagnosticSettingsCreate.nullish(),
  "dataMasking": DataMaskingCreate.nullish(),
});

const PipelineDiagnosticSettingsCreate: z.ZodType = z.object({
  "request": HttpMessageDiagnosticCreate.nullish(),
  "response": HttpMessageDiagnosticCreate.nullish(),
});

const LLMMessageDiagnosticSettingsCreate: z.ZodType = z.object({
  "messages": z.string().nullish(),
  "maxSizeInBytes": z.number().int().nullish(),
});

const LLMDiagnosticSettingsCreate: z.ZodType = z.object({
  "logs": z.string().nullish(),
  "requests": LLMMessageDiagnosticSettingsCreate.nullish(),
  "responses": LLMMessageDiagnosticSettingsCreate.nullish(),
});

const DiagnosticContractPropertiesCreate: z.ZodType = z.object({
  "alwaysLog": z.string().nullish(),
  "loggerId": z.string().nullish(),
  "sampling": SamplingSettingsCreate.nullish(),
  "frontend": PipelineDiagnosticSettingsCreate.nullish(),
  "backend": PipelineDiagnosticSettingsCreate.nullish(),
  "largeLanguageModel": LLMDiagnosticSettingsCreate.nullish(),
  "logClientIp": z.boolean().nullish(),
  "httpCorrelationProtocol": z.string().nullish(),
  "verbosity": z.string().nullish(),
  "operationNameFormat": z.string().nullish(),
  "metrics": z.boolean().nullish(),
});

const SamplingSettingsUpdate: z.ZodType = z.object({
  "samplingType": z.string().nullish(),
  "percentage": z.number().nullish(),
});

const BodyDiagnosticSettingsUpdate: z.ZodType = z.object({
  "bytes": z.number().int().nullish(),
});

const DataMaskingEntityUpdate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "mode": z.string().nullish(),
});

const DataMaskingUpdate: z.ZodType = z.object({
  "queryParams": z.array(DataMaskingEntityUpdate).nullish(),
  "headers": z.array(DataMaskingEntityUpdate).nullish(),
});

const HttpMessageDiagnosticUpdate: z.ZodType = z.object({
  "headers": z.array(z.string()).nullish(),
  "body": BodyDiagnosticSettingsUpdate.nullish(),
  "dataMasking": DataMaskingUpdate.nullish(),
});

const PipelineDiagnosticSettingsUpdate: z.ZodType = z.object({
  "request": HttpMessageDiagnosticUpdate.nullish(),
  "response": HttpMessageDiagnosticUpdate.nullish(),
});

const LLMMessageDiagnosticSettingsUpdate: z.ZodType = z.object({
  "messages": z.string().nullish(),
  "maxSizeInBytes": z.number().int().nullish(),
});

const LLMDiagnosticSettingsUpdate: z.ZodType = z.object({
  "logs": z.string().nullish(),
  "requests": LLMMessageDiagnosticSettingsUpdate.nullish(),
  "responses": LLMMessageDiagnosticSettingsUpdate.nullish(),
});

const DiagnosticContractPropertiesUpdate: z.ZodType = z.object({
  "alwaysLog": z.string().nullish(),
  "loggerId": z.string().nullish(),
  "sampling": SamplingSettingsUpdate.nullish(),
  "frontend": PipelineDiagnosticSettingsUpdate.nullish(),
  "backend": PipelineDiagnosticSettingsUpdate.nullish(),
  "largeLanguageModel": LLMDiagnosticSettingsUpdate.nullish(),
  "logClientIp": z.boolean().nullish(),
  "httpCorrelationProtocol": z.string().nullish(),
  "verbosity": z.string().nullish(),
  "operationNameFormat": z.string().nullish(),
  "metrics": z.boolean().nullish(),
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

const SamplingSettings = z.looseObject({
  "samplingType": z.string().describe("Sampling type.").nullish(),
  "percentage": z.number().describe("Rate of sampling for fixed-rate sampling.")
    .nullish(),
});

const BodyDiagnosticSettings = z.looseObject({
  "bytes": z.number().int().describe("Number of request body bytes to log.")
    .nullish(),
});

const DataMaskingEntity = z.looseObject({
  "value": z.string().describe(
    "The name of an entity to mask (e.g. a name of a header or a query parameter).",
  ).nullish(),
  "mode": z.string().describe("Data masking mode.").nullish(),
});

const DataMasking = z.looseObject({
  "queryParams": z.array(DataMaskingEntity).describe(
    "Masking settings for Url query parameters",
  ).nullish(),
  "headers": z.array(DataMaskingEntity).describe("Masking settings for headers")
    .nullish(),
});

const HttpMessageDiagnostic = z.looseObject({
  "headers": z.array(z.string()).describe("Array of HTTP Headers to log.")
    .nullish(),
  "body": BodyDiagnosticSettings.describe("Body logging settings.").nullish(),
  "dataMasking": DataMasking.describe("Data masking settings.").nullish(),
});

const PipelineDiagnosticSettings = z.looseObject({
  "request": HttpMessageDiagnostic.describe("Diagnostic settings for request.")
    .nullish(),
  "response": HttpMessageDiagnostic.describe(
    "Diagnostic settings for response.",
  ).nullish(),
});

const LLMMessageDiagnosticSettings = z.looseObject({
  "messages": z.string().describe(
    "Specifies which message should be logged. Currently there is only 'all' option.",
  ).nullish(),
  "maxSizeInBytes": z.number().int().describe(
    "Maximum size of message to logs in bytes. The default size is 32KB.",
  ).nullish(),
});

const LLMDiagnosticSettings = z.looseObject({
  "logs": z.string().describe(
    "Specifies whether default diagnostic should be enabled for Large Language Models or not.",
  ).nullish(),
  "requests": LLMMessageDiagnosticSettings.describe(
    "Diagnostic settings for Large Language Models requests.",
  ).nullish(),
  "responses": LLMMessageDiagnosticSettings.describe(
    "Diagnostic settings for Large Language Models responses.",
  ).nullish(),
});

const DiagnosticContractProperties = z.looseObject({
  "alwaysLog": z.string().describe(
    "Specifies for what type of messages sampling settings should not apply.",
  ).nullish(),
  "loggerId": z.string().describe("Resource Id of a target logger.").nullish(),
  "sampling": SamplingSettings.describe("Sampling settings for Diagnostic.")
    .nullish(),
  "frontend": PipelineDiagnosticSettings.describe(
    "Diagnostic settings for incoming/outgoing HTTP messages to the Gateway.",
  ).nullish(),
  "backend": PipelineDiagnosticSettings.describe(
    "Diagnostic settings for incoming/outgoing HTTP messages to the Backend",
  ).nullish(),
  "largeLanguageModel": LLMDiagnosticSettings.describe(
    "Large Language Models diagnostic settings",
  ).nullish(),
  "logClientIp": z.boolean().describe("Log the ClientIP. Default is false.")
    .nullish(),
  "httpCorrelationProtocol": z.string().describe(
    "Sets correlation protocol to use for Application Insights diagnostics.",
  ).nullish(),
  "verbosity": z.string().describe(
    "The verbosity level applied to traces emitted by trace policies.",
  ).nullish(),
  "operationNameFormat": z.string().describe(
    "The format of the Operation Name for Application Insights telemetries. Default is Name.",
  ).nullish(),
  "metrics": z.boolean().describe(
    "Emit custom metrics via emit-metric policy. Applicable only to Application Insights diagnostic settings.",
  ).nullish(),
});

const DiagnosticContract = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Diagnostic identifier. Must be unique in the current API Management service instance.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DiagnosticContractProperties.describe(
    "Diagnostic entity contract properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DiagnosticContractPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": DiagnosticContractPropertiesUpdate.nullish(),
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
    "Name of the service-api-diagnostic (path parameter diagnosticId).",
  ).optional(),
  "properties": DiagnosticContractPropertiesInput.describe(
    "Diagnostic entity contract properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ApiManagement/service/apis/diagnostics. Registered at `@swamp/azure/apimanagement/service-api-diagnostic`. */
export const model = {
  type: "@swamp/azure/apimanagement/service-api-diagnostic",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: listByService",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: apiDiagnosticLoggerDelete, apiDiagnosticLoggerCreateOrUpdate",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Microsoft.ApiManagement/service/apis/diagnostics as last read from Azure",
      schema: DiagnosticContract,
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
        "A service-api-diagnostic found by list, named from its ARM ID",
      schema: DiagnosticContract,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the service-api-diagnostic, or converge it to the definition (PUT is idempotent).",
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
        "Gets the details of the Diagnostic for an API specified by its identifier.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-api-diagnostic is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the details of the Diagnostic for an API specified by its identifier.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. ETag should match the current entity state from the header response of the GET request or it should be * for unconditional update.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified Diagnostic from an API.",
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
        "List service-api-diagnostic resources; each is stored as an item named from its ARM ID. Operations: listByService.",
      arguments: z.object({
        listOperation: z.enum(["listByService"]).default("listByService")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "|     Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| name | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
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
    "listByService": {
      description:
        "Lists all loggers associated with the specified Diagnostic of an API.",
      arguments: z.object({
        "$filter": z.string().describe(
          "| Field       | Supported operators    | Supported functions               |\n|-------------|------------------------|-----------------------------------|\n| id          | ge, le, eq, ne, gt, lt | substringof, startswith, endswith |\n| type        | eq                     |                                   |",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByService"],
          "listByService",
          args,
          false,
        ),
    },
    "apiDiagnosticLoggerDelete": {
      description: "Deletes the specified Logger from Diagnostic for an API.",
      arguments: z.object({
        "loggerid": z.string().describe("Path parameter loggerid."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["apiDiagnosticLoggerDelete"],
          "apiDiagnosticLoggerDelete",
          args,
          true,
        ),
    },
    "apiDiagnosticLoggerCreateOrUpdate": {
      description: "Attaches a logger to a diagnostic for an API.",
      arguments: z.object({
        "loggerid": z.string().describe("Path parameter loggerid."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["apiDiagnosticLoggerCreateOrUpdate"],
          "apiDiagnosticLoggerCreateOrUpdate",
          args,
          true,
        ),
    },
  },
};
