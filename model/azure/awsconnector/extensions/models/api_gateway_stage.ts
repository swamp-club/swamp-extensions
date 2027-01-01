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

// Auto-generated extension model for @swamp/azure/awsconnector/api-gateway-stage
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/apiGatewayStages.
 *
 * Get a ApiGatewayStage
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/apiGatewayStages/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/apiGatewayStages/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/apiGatewayStages/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/apiGatewayStages/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/apiGatewayStages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/apiGatewayStages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AwsConnector",
    "resourceType": "apiGatewayStages",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/apiGatewayStages/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2024-12-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AccessLogSettingInput = z.object({
  "destinationArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the CloudWatch Logs log group or Kinesis Data Firehose delivery stream to receive access logs. If you specify a Kinesis Data Firehose delivery stream, the stream name must begin with ``amazon-apigateway-``. This parameter is required to enable access logging.",
  ).nullish(),
  "format": z.string().describe(
    "A single line format of the access logs of data, as specified by selected [$context variables](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-mapping-template-reference.html#context-variable-reference). The format must include at least ``$context.requestId``. This parameter is required to enable access logging.",
  ).nullish(),
});

const CanarySettingInput = z.object({
  "deploymentId": z.string().describe("The ID of the canary deployment.")
    .nullish(),
  "percentTraffic": z.number().int().describe(
    "The percent (0-100) of traffic diverted to a canary deployment.",
  ).nullish(),
  "stageVariableOverrides": z.record(z.string(), z.string().nullable())
    .describe(
      "Stage variables overridden for a canary release deployment, including new stage variables introduced in the canary. These stage variables are represented as a string-to-string map between stage variable names and their values.",
    ).nullish(),
  "useStageCache": z.boolean().describe(
    "A Boolean flag to indicate whether the canary deployment uses the stage cache or not.",
  ).nullish(),
});

const MethodSettingInput = z.object({
  "cacheDataEncrypted": z.boolean().describe(
    "Specifies whether the cached responses are encrypted.",
  ).nullish(),
  "cacheTtlInSeconds": z.number().int().describe(
    "Specifies the time to live (TTL), in seconds, for cached responses. The higher the TTL, the longer the response will be cached.",
  ).nullish(),
  "cachingEnabled": z.boolean().describe(
    "Specifies whether responses should be cached and returned for requests. A cache cluster must be enabled on the stage for responses to be cached.",
  ).nullish(),
  "dataTraceEnabled": z.boolean().describe(
    "Specifies whether data trace logging is enabled for this method, which affects the log entries pushed to Amazon CloudWatch Logs. This can be useful to troubleshoot APIs, but can result in logging sensitive data. We recommend that you don't enable this option for production APIs.",
  ).nullish(),
  "httpMethod": z.string().describe(
    "The HTTP method. To apply settings to multiple resources and methods, specify an asterisk (``*``) for the ``HttpMethod`` and ``/*`` for the ``ResourcePath``. This parameter is required when you specify a ``MethodSetting``.",
  ).nullish(),
  "loggingLevel": z.string().describe(
    "Specifies the logging level for this method, which affects the log entries pushed to Amazon CloudWatch Logs. Valid values are ``OFF``, ``ERROR``, and ``INFO``. Choose ``ERROR`` to write only error-level entries to CloudWatch Logs, or choose ``INFO`` to include all ``ERROR`` events as well as extra informational events.",
  ).nullish(),
  "metricsEnabled": z.boolean().describe(
    "Specifies whether Amazon CloudWatch metrics are enabled for this method.",
  ).nullish(),
  "resourcePath": z.string().describe(
    "The resource path for this method. Forward slashes (``/``) are encoded as ``~1`` and the initial slash must include a forward slash. For example, the path value ``/resource/subresource`` must be encoded as ``/~1resource~1subresource``. To specify the root path, use only a slash (``/``). To apply settings to multiple resources and methods, specify an asterisk (``*``) for the ``HttpMethod`` and ``/*`` for the ``ResourcePath``. This parameter is required when you specify a ``MethodSetting``.",
  ).nullish(),
  "throttlingBurstLimit": z.number().int().describe(
    "Specifies the throttling burst limit.",
  ).nullish(),
  "throttlingRateLimit": z.number().int().describe(
    "Specifies the throttling rate limit.",
  ).nullish(),
});

const TagInput = z.object({
  "key": z.string().describe(
    "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:.",
  ).nullish(),
  "value": z.string().describe(
    "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:.",
  ).nullish(),
});

const AwsApiGatewayStagePropertiesInput = z.object({
  "accessLogSetting": AccessLogSettingInput.describe(
    "Access log settings, including the access log format and access log destination ARN. The ``AccessLogSetting`` property type specifies settings for logging access in this stage.  ``AccessLogSetting`` is a property of the [AWS::ApiGateway::Stage](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-stage.html) resource.",
  ).nullish(),
  "cacheClusterEnabled": z.boolean().describe(
    "Specifies whether a cache cluster is enabled for the stage.",
  ).nullish(),
  "cacheClusterSize": z.string().describe(
    "The stage's cache capacity in GB. For more information about choosing a cache size, see [Enabling API caching to enhance responsiveness](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html).",
  ).nullish(),
  "canarySetting": CanarySettingInput.describe(
    "Settings for the canary deployment in this stage. Configuration settings of a canary deployment.",
  ).nullish(),
  "clientCertificateId": z.string().describe(
    "The identifier of a client certificate for an API stage.",
  ).nullish(),
  "deploymentId": z.string().describe(
    "The identifier of the Deployment that the stage points to.",
  ).nullish(),
  "description": z.string().describe("The stage's description.").nullish(),
  "documentationVersion": z.string().describe(
    "The version of the associated API documentation.",
  ).nullish(),
  "methodSettings": z.array(MethodSettingInput).describe(
    "A map that defines the method settings for a Stage resource. Keys (designated as ``/{method_setting_key`` below) are method paths defined as ``{resource_path}/{http_method}`` for an individual method override, or ``/\\*/\\*`` for overriding all methods in the stage.",
  ).nullish(),
  "restApiId": z.string().describe(
    "The string identifier of the associated RestApi.",
  ).nullish(),
  "stageName": z.string().describe(
    "The name of the stage is the first path segment in the Uniform Resource Identifier (URI) of a call to API Gateway. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.",
  ).nullish(),
  "tags": z.array(TagInput).describe(
    "The collection of tags. Each tag element is associated with a given resource.",
  ).nullish(),
  "tracingEnabled": z.boolean().describe(
    "Specifies whether active tracing with X-ray is enabled for the Stage.",
  ).nullish(),
  "variables": z.record(z.string(), z.string().nullable()).describe(
    "A map (string-to-string map) that defines the stage variables, where the variable name is the key and the variable value is the value. Variable names are limited to alphanumeric characters. Values must match the following regular expression: ``[A-Za-z0-9-._~:/?#&=,]+``.",
  ).nullish(),
});

const ApiGatewayStagePropertiesInput = z.object({
  "awsProperties": AwsApiGatewayStagePropertiesInput.describe("AWS Properties")
    .nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
});

const AccessLogSettingCreate: z.ZodType = z.object({
  "destinationArn": z.string().nullish(),
  "format": z.string().nullish(),
});

const CanarySettingCreate: z.ZodType = z.object({
  "deploymentId": z.string().nullish(),
  "percentTraffic": z.number().int().nullish(),
  "stageVariableOverrides": z.record(z.string(), z.string().nullable())
    .nullish(),
  "useStageCache": z.boolean().nullish(),
});

const MethodSettingCreate: z.ZodType = z.object({
  "cacheDataEncrypted": z.boolean().nullish(),
  "cacheTtlInSeconds": z.number().int().nullish(),
  "cachingEnabled": z.boolean().nullish(),
  "dataTraceEnabled": z.boolean().nullish(),
  "httpMethod": z.string().nullish(),
  "loggingLevel": z.string().nullish(),
  "metricsEnabled": z.boolean().nullish(),
  "resourcePath": z.string().nullish(),
  "throttlingBurstLimit": z.number().int().nullish(),
  "throttlingRateLimit": z.number().int().nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const AwsApiGatewayStagePropertiesCreate: z.ZodType = z.object({
  "accessLogSetting": AccessLogSettingCreate.nullish(),
  "cacheClusterEnabled": z.boolean().nullish(),
  "cacheClusterSize": z.string().nullish(),
  "canarySetting": CanarySettingCreate.nullish(),
  "clientCertificateId": z.string().nullish(),
  "deploymentId": z.string().nullish(),
  "description": z.string().nullish(),
  "documentationVersion": z.string().nullish(),
  "methodSettings": z.array(MethodSettingCreate).nullish(),
  "restApiId": z.string().nullish(),
  "stageName": z.string().nullish(),
  "tags": z.array(TagCreate).nullish(),
  "tracingEnabled": z.boolean().nullish(),
  "variables": z.record(z.string(), z.string().nullable()).nullish(),
});

const ApiGatewayStagePropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsApiGatewayStagePropertiesCreate.nullish(),
  "publicCloudConnectorsResourceId": z.string().nullish(),
  "awsAccountId": z.string().nullish(),
  "arn": z.string().nullish(),
  "publicCloudResourceName": z.string().nullish(),
  "awsSourceSchema": z.string().nullish(),
  "awsRegion": z.string().nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).nullish(),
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

const AccessLogSetting = z.looseObject({
  "destinationArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the CloudWatch Logs log group or Kinesis Data Firehose delivery stream to receive access logs. If you specify a Kinesis Data Firehose delivery stream, the stream name must begin with ``amazon-apigateway-``. This parameter is required to enable access logging.",
  ).nullish(),
  "format": z.string().describe(
    "A single line format of the access logs of data, as specified by selected [$context variables](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-mapping-template-reference.html#context-variable-reference). The format must include at least ``$context.requestId``. This parameter is required to enable access logging.",
  ).nullish(),
});

const CanarySetting = z.looseObject({
  "deploymentId": z.string().describe("The ID of the canary deployment.")
    .nullish(),
  "percentTraffic": z.number().int().describe(
    "The percent (0-100) of traffic diverted to a canary deployment.",
  ).nullish(),
  "stageVariableOverrides": z.record(z.string(), z.string().nullable())
    .describe(
      "Stage variables overridden for a canary release deployment, including new stage variables introduced in the canary. These stage variables are represented as a string-to-string map between stage variable names and their values.",
    ).nullish(),
  "useStageCache": z.boolean().describe(
    "A Boolean flag to indicate whether the canary deployment uses the stage cache or not.",
  ).nullish(),
});

const MethodSetting = z.looseObject({
  "cacheDataEncrypted": z.boolean().describe(
    "Specifies whether the cached responses are encrypted.",
  ).nullish(),
  "cacheTtlInSeconds": z.number().int().describe(
    "Specifies the time to live (TTL), in seconds, for cached responses. The higher the TTL, the longer the response will be cached.",
  ).nullish(),
  "cachingEnabled": z.boolean().describe(
    "Specifies whether responses should be cached and returned for requests. A cache cluster must be enabled on the stage for responses to be cached.",
  ).nullish(),
  "dataTraceEnabled": z.boolean().describe(
    "Specifies whether data trace logging is enabled for this method, which affects the log entries pushed to Amazon CloudWatch Logs. This can be useful to troubleshoot APIs, but can result in logging sensitive data. We recommend that you don't enable this option for production APIs.",
  ).nullish(),
  "httpMethod": z.string().describe(
    "The HTTP method. To apply settings to multiple resources and methods, specify an asterisk (``*``) for the ``HttpMethod`` and ``/*`` for the ``ResourcePath``. This parameter is required when you specify a ``MethodSetting``.",
  ).nullish(),
  "loggingLevel": z.string().describe(
    "Specifies the logging level for this method, which affects the log entries pushed to Amazon CloudWatch Logs. Valid values are ``OFF``, ``ERROR``, and ``INFO``. Choose ``ERROR`` to write only error-level entries to CloudWatch Logs, or choose ``INFO`` to include all ``ERROR`` events as well as extra informational events.",
  ).nullish(),
  "metricsEnabled": z.boolean().describe(
    "Specifies whether Amazon CloudWatch metrics are enabled for this method.",
  ).nullish(),
  "resourcePath": z.string().describe(
    "The resource path for this method. Forward slashes (``/``) are encoded as ``~1`` and the initial slash must include a forward slash. For example, the path value ``/resource/subresource`` must be encoded as ``/~1resource~1subresource``. To specify the root path, use only a slash (``/``). To apply settings to multiple resources and methods, specify an asterisk (``*``) for the ``HttpMethod`` and ``/*`` for the ``ResourcePath``. This parameter is required when you specify a ``MethodSetting``.",
  ).nullish(),
  "throttlingBurstLimit": z.number().int().describe(
    "Specifies the throttling burst limit.",
  ).nullish(),
  "throttlingRateLimit": z.number().int().describe(
    "Specifies the throttling rate limit.",
  ).nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe(
    "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:.",
  ).nullish(),
  "value": z.string().describe(
    "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:.",
  ).nullish(),
});

const AwsApiGatewayStageProperties = z.looseObject({
  "accessLogSetting": AccessLogSetting.describe(
    "Access log settings, including the access log format and access log destination ARN. The ``AccessLogSetting`` property type specifies settings for logging access in this stage.  ``AccessLogSetting`` is a property of the [AWS::ApiGateway::Stage](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-stage.html) resource.",
  ).nullish(),
  "cacheClusterEnabled": z.boolean().describe(
    "Specifies whether a cache cluster is enabled for the stage.",
  ).nullish(),
  "cacheClusterSize": z.string().describe(
    "The stage's cache capacity in GB. For more information about choosing a cache size, see [Enabling API caching to enhance responsiveness](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html).",
  ).nullish(),
  "canarySetting": CanarySetting.describe(
    "Settings for the canary deployment in this stage. Configuration settings of a canary deployment.",
  ).nullish(),
  "clientCertificateId": z.string().describe(
    "The identifier of a client certificate for an API stage.",
  ).nullish(),
  "deploymentId": z.string().describe(
    "The identifier of the Deployment that the stage points to.",
  ).nullish(),
  "description": z.string().describe("The stage's description.").nullish(),
  "documentationVersion": z.string().describe(
    "The version of the associated API documentation.",
  ).nullish(),
  "methodSettings": z.array(MethodSetting).describe(
    "A map that defines the method settings for a Stage resource. Keys (designated as ``/{method_setting_key`` below) are method paths defined as ``{resource_path}/{http_method}`` for an individual method override, or ``/\\*/\\*`` for overriding all methods in the stage.",
  ).nullish(),
  "restApiId": z.string().describe(
    "The string identifier of the associated RestApi.",
  ).nullish(),
  "stageName": z.string().describe(
    "The name of the stage is the first path segment in the Uniform Resource Identifier (URI) of a call to API Gateway. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.",
  ).nullish(),
  "tags": z.array(Tag).describe(
    "The collection of tags. Each tag element is associated with a given resource.",
  ).nullish(),
  "tracingEnabled": z.boolean().describe(
    "Specifies whether active tracing with X-ray is enabled for the Stage.",
  ).nullish(),
  "variables": z.record(z.string(), z.string().nullable()).describe(
    "A map (string-to-string map) that defines the stage variables, where the variable name is the key and the variable value is the value. Variable names are limited to alphanumeric characters. Values must match the following regular expression: ``[A-Za-z0-9-._~:/?#&=,]+``.",
  ).nullish(),
});

const ApiGatewayStageProperties = z.looseObject({
  "awsProperties": AwsApiGatewayStageProperties.describe("AWS Properties")
    .nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
});

const ApiGatewayStage = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": ApiGatewayStageProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ApiGatewayStagePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
    "Name of the api-gateway-stage (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ApiGatewayStagePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/apiGatewayStages. Registered at `@swamp/azure/awsconnector/api-gateway-stage`. */
export const model = {
  type: "@swamp/azure/awsconnector/api-gateway-stage",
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
        "Microsoft.AwsConnector/apiGatewayStages as last read from Azure",
      schema: ApiGatewayStage,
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
      description: "A api-gateway-stage found by list, named from its ARM ID",
      schema: ApiGatewayStage,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the api-gateway-stage, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ApiGatewayStage",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the api-gateway-stage is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a ApiGatewayStage",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a ApiGatewayStage",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List api-gateway-stage resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
