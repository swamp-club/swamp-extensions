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

// Auto-generated extension model for @swamp/azure/awsconnector/app-sync-graphql-api
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/appSyncGraphqlApis.
 *
 * Get a AppSyncGraphqlApi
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/appSyncGraphqlApis/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/appSyncGraphqlApis/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/appSyncGraphqlApis/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/appSyncGraphqlApis/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/appSyncGraphqlApis",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/appSyncGraphqlApis",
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
    "resourceType": "appSyncGraphqlApis",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/appSyncGraphqlApis/{name}",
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

const AuthenticationTypeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: AMAZON_COGNITO_USER_POOLS, API_KEY, AWS_IAM, AWS_LAMBDA, OPENID_CONNECT.",
  ).nullish(),
});

const LambdaAuthorizerConfigInput = z.object({
  "authorizerResultTtlInSeconds": z.number().int().describe(
    "<p>The number of seconds a response should be cached for. The default is 0 seconds, which disables caching. If you don't specify a value for <code>authorizerResultTtlInSeconds</code>, the default value is used. The maximum value is one hour (3600 seconds). The Lambda function can override this by returning a <code>ttlOverride</code> key in its response.</p>",
  ).nullish(),
  "authorizerUri": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the Lambda function to be called for authorization. This can be a standard Lambda ARN, a version ARN (<code>.../v3</code>), or an alias ARN. </p> <p> <b>Note</b>: This Lambda function must have the following resource-based policy assigned to it. When configuring Lambda authorizers in the console, this is done for you. To use the Command Line Interface (CLI), run the following:</p> <p> <code>aws lambda add-permission --function-name 'arn:aws:lambda:us-east-2:111122223333:function:my-function' --statement-id 'appsync' --principal appsync.amazonaws.com --action lambda:InvokeFunction</code> </p>",
  ).nullish(),
  "identityValidationExpression": z.string().describe(
    "<p>A regular expression for validation of tokens before the Lambda function is called.</p>",
  ).nullish(),
});

const OpenIDConnectConfigInput = z.object({
  "authTTL": z.number().int().describe(
    "<p>The number of milliseconds that a token is valid after being authenticated.</p>",
  ).nullish(),
  "clientId": z.string().describe(
    "<p>The client identifier of the relying party at the OpenID identity provider. This identifier is typically obtained when the relying party is registered with the OpenID identity provider. You can specify a regular expression so that AppSync can validate against multiple client identifiers at a time.</p>",
  ).nullish(),
  "iatTTL": z.number().int().describe(
    "<p>The number of milliseconds that a token is valid after it's issued to a user.</p>",
  ).nullish(),
  "issuer": z.string().describe(
    "<p>The issuer for the OIDC configuration. The issuer returned by discovery must exactly match the value of <code>iss</code> in the ID token.</p>",
  ).nullish(),
});

const CognitoUserPoolConfigInput = z.object({
  "appIdClientRegex": z.string().describe(
    "<p>A regular expression for validating the incoming Amazon Cognito user pool app client ID. If this value isn't set, no filtering is applied.</p>",
  ).nullish(),
  "awsRegion": z.string().describe(
    "<p>The Amazon Web Services Region in which the user pool was created.</p>",
  ).nullish(),
  "userPoolId": z.string().describe("<p>The user pool ID.</p>").nullish(),
});

const AdditionalAuthenticationProviderInput = z.object({
  "authenticationType": AuthenticationTypeEnumValueInput.describe(
    "<p>The authentication type: API key, Identity and Access Management (IAM), OpenID Connect (OIDC), Amazon Cognito user pools, or Lambda.</p>",
  ).nullish(),
  "lambdaAuthorizerConfig": LambdaAuthorizerConfigInput.describe(
    "<p>Configuration for Lambda function authorization.</p>",
  ).nullish(),
  "openIDConnectConfig": OpenIDConnectConfigInput.describe(
    "<p>The OIDC configuration.</p>",
  ).nullish(),
  "userPoolConfig": CognitoUserPoolConfigInput.describe(
    "<p>The Amazon Cognito user pool configuration.</p>",
  ).nullish(),
});

const GraphQLApiTypeEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: GRAPHQL, MERGED.")
    .nullish(),
});

const DataSourceLevelMetricsBehaviorEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: FULL_REQUEST_DATA_SOURCE_METRICS, PER_DATA_SOURCE_METRICS.",
  ).nullish(),
});

const OperationLevelMetricsConfigEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: DISABLED, ENABLED.",
  ).nullish(),
});

const ResolverLevelMetricsBehaviorEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: FULL_REQUEST_RESOLVER_METRICS, PER_RESOLVER_METRICS.",
  ).nullish(),
});

const EnhancedMetricsConfigInput = z.object({
  "dataSourceLevelMetricsBehavior": DataSourceLevelMetricsBehaviorEnumValueInput
    .describe(
      "<p>Controls how data source metrics will be emitted to CloudWatch. Data source metrics include:</p> <ul> <li> <p>Requests: The number of invocations that occured during a request.</p> </li> <li> <p>Latency: The time to complete a data source invocation.</p> </li> <li> <p>Errors: The number of errors that occurred during a data source invocation.</p> </li> </ul> <p>These metrics can be emitted to CloudWatch per data source or for all data sources in the request. Metrics will be recorded by API ID and data source name. <code>dataSourceLevelMetricsBehavior</code> accepts one of these values at a time:</p> <ul> <li> <p> <code>FULL_REQUEST_DATA_SOURCE_METRICS</code>: Records and emits metric data for all data sources in the request.</p> </li> <li> <p> <code>PER_DATA_SOURCE_METRICS</code>: Records and emits metric data for data sources that have the <code>metricsConfig</code> value set to <code>ENABLED</code>.</p> </li> </ul>",
    ).nullish(),
  "operationLevelMetricsConfig": OperationLevelMetricsConfigEnumValueInput
    .describe(
      "<p> Controls how operation metrics will be emitted to CloudWatch. Operation metrics include:</p> <ul> <li> <p>Requests: The number of times a specified GraphQL operation was called.</p> </li> <li> <p>GraphQL errors: The number of GraphQL errors that occurred during a specified GraphQL operation.</p> </li> </ul> <p>Metrics will be recorded by API ID and operation name. You can set the value to <code>ENABLED</code> or <code>DISABLED</code>.</p>",
    ).nullish(),
  "resolverLevelMetricsBehavior": ResolverLevelMetricsBehaviorEnumValueInput
    .describe(
      "<p>Controls how resolver metrics will be emitted to CloudWatch. Resolver metrics include:</p> <ul> <li> <p>GraphQL errors: The number of GraphQL errors that occurred.</p> </li> <li> <p>Requests: The number of invocations that occurred during a request. </p> </li> <li> <p>Latency: The time to complete a resolver invocation.</p> </li> <li> <p>Cache hits: The number of cache hits during a request.</p> </li> <li> <p>Cache misses: The number of cache misses during a request.</p> </li> </ul> <p>These metrics can be emitted to CloudWatch per resolver or for all resolvers in the request. Metrics will be recorded by API ID and resolver name. <code>resolverLevelMetricsBehavior</code> accepts one of these values at a time:</p> <ul> <li> <p> <code>FULL_REQUEST_RESOLVER_METRICS</code>: Records and emits metric data for all resolvers in the request.</p> </li> <li> <p> <code>PER_RESOLVER_METRICS</code>: Records and emits metric data for resolvers that have the <code>metricsConfig</code> value set to <code>ENABLED</code>.</p> </li> </ul>",
    ).nullish(),
});

const GraphQLApiIntrospectionConfigEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: DISABLED, ENABLED.",
  ).nullish(),
});

const FieldLogLevelEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: ALL, ERROR, NONE.")
    .nullish(),
});

const LogConfigInput = z.object({
  "cloudWatchLogsRoleArn": z.string().describe(
    "<p>The service role that AppSync assumes to publish to CloudWatch logs in your account.</p>",
  ).nullish(),
  "excludeVerboseContent": z.boolean().describe(
    "<p>Set to TRUE to exclude sections that contain information such as headers, context, and evaluated mapping templates, regardless of logging level.</p>",
  ).nullish(),
  "fieldLogLevel": FieldLogLevelEnumValueInput.describe(
    "<p>The field logging level. Values can be NONE, ERROR, or ALL.</p> <ul> <li> <p> <b>NONE</b>: No field-level logs are captured.</p> </li> <li> <p> <b>ERROR</b>: Logs the following information only for the fields that are in error:</p> <ul> <li> <p>The error section in the server response.</p> </li> <li> <p>Field-level errors.</p> </li> <li> <p>The generated request/response functions that got resolved for error fields.</p> </li> </ul> </li> <li> <p> <b>ALL</b>: The following information is logged for all fields in the query:</p> <ul> <li> <p>Field-level tracing information.</p> </li> <li> <p>The generated request/response functions that got resolved for each field.</p> </li> </ul> </li> </ul>",
  ).nullish(),
});

const DefaultActionEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: ALLOW, DENY.")
    .nullish(),
});

const UserPoolConfigInput = z.object({
  "appIdClientRegex": z.string().describe(
    "<p>A regular expression for validating the incoming Amazon Cognito user pool app client ID. If this value isn't set, no filtering is applied.</p>",
  ).nullish(),
  "awsRegion": z.string().describe(
    "<p>The Amazon Web Services Region in which the user pool was created.</p>",
  ).nullish(),
  "defaultAction": DefaultActionEnumValueInput.describe(
    "<p>The action that you want your GraphQL API to take when a request that uses Amazon Cognito user pool authentication doesn't match the Amazon Cognito user pool configuration.</p>",
  ).nullish(),
  "userPoolId": z.string().describe("<p>The user pool ID.</p>").nullish(),
});

const GraphQLApiVisibilityEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: GLOBAL, PRIVATE.")
    .nullish(),
});

const AwsAppSyncGraphqlApiPropertiesInput = z.object({
  "additionalAuthenticationProviders": z.array(
    AdditionalAuthenticationProviderInput,
  ).describe(
    "<p>A list of additional authentication providers for the <code>GraphqlApi</code> API.</p>",
  ).nullish(),
  "apiId": z.string().describe("<p>The API ID.</p>").nullish(),
  "apiType": GraphQLApiTypeEnumValueInput.describe(
    "<p>The value that indicates whether the GraphQL API is a standard API (<code>GRAPHQL</code>) or merged API (<code>MERGED</code>).</p>",
  ).nullish(),
  "arn": z.string().describe("<p>The Amazon Resource Name (ARN).</p>")
    .nullish(),
  "authenticationType": AuthenticationTypeEnumValueInput.describe(
    "<p>The authentication type.</p>",
  ).nullish(),
  "dns": z.record(z.string(), z.string().nullable()).describe(
    "<p>The DNS records for the API.</p>",
  ).nullish(),
  "enhancedMetricsConfig": EnhancedMetricsConfigInput.describe(
    "<p>The <code>enhancedMetricsConfig</code> object.</p>",
  ).nullish(),
  "introspectionConfig": GraphQLApiIntrospectionConfigEnumValueInput.describe(
    "<p>Sets the value of the GraphQL API to enable (<code>ENABLED</code>) or disable (<code>DISABLED</code>) introspection. If no value is provided, the introspection configuration will be set to <code>ENABLED</code> by default. This field will produce an error if the operation attempts to use the introspection feature while this field is disabled.</p> <p>For more information about introspection, see <a href='https://graphql.org/learn/introspection/'>GraphQL introspection</a>.</p>",
  ).nullish(),
  "lambdaAuthorizerConfig": LambdaAuthorizerConfigInput.describe(
    "<p>Configuration for Lambda function authorization.</p>",
  ).nullish(),
  "logConfig": LogConfigInput.describe(
    "<p>The Amazon CloudWatch Logs configuration.</p>",
  ).nullish(),
  "mergedApiExecutionRoleArn": z.string().describe(
    "<p>The Identity and Access Management service role ARN for a merged API. The AppSync service assumes this role on behalf of the Merged API to validate access to source APIs at runtime and to prompt the <code>AUTO_MERGE</code> to update the merged API endpoint with the source API changes automatically.</p>",
  ).nullish(),
  "name": z.string().describe("<p>The API name.</p>").nullish(),
  "openIDConnectConfig": OpenIDConnectConfigInput.describe(
    "<p>The OpenID Connect configuration.</p>",
  ).nullish(),
  "owner": z.string().describe("<p>The account owner of the GraphQL API.</p>")
    .nullish(),
  "ownerContact": z.string().describe(
    "<p>The owner contact information for an API resource.</p> <p>This field accepts any string input with a length of 0 - 256 characters.</p>",
  ).nullish(),
  "queryDepthLimit": z.number().int().describe(
    "<p>The maximum depth a query can have in a single request. Depth refers to the amount of nested levels allowed in the body of query. The default value is <code>0</code> (or unspecified), which indicates there's no depth limit. If you set a limit, it can be between <code>1</code> and <code>75</code> nested levels. This field will produce a limit error if the operation falls out of bounds.</p> <p>Note that fields can still be set to nullable or non-nullable. If a non-nullable field produces an error, the error will be thrown upwards to the first nullable field available.</p>",
  ).nullish(),
  "resolverCountLimit": z.number().int().describe(
    "<p>The maximum number of resolvers that can be invoked in a single request. The default value is <code>0</code> (or unspecified), which will set the limit to <code>10000</code>. When specified, the limit value can be between <code>1</code> and <code>10000</code>. This field will produce a limit error if the operation falls out of bounds.</p>",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "<p>The tags.</p>",
  ).nullish(),
  "uris": z.record(z.string(), z.string().nullable()).describe(
    "<p>The URIs.</p>",
  ).nullish(),
  "userPoolConfig": UserPoolConfigInput.describe(
    "<p>The Amazon Cognito user pool configuration.</p>",
  ).nullish(),
  "visibility": GraphQLApiVisibilityEnumValueInput.describe(
    "<p>Sets the value of the GraphQL API to public (<code>GLOBAL</code>) or private (<code>PRIVATE</code>). If no value is provided, the visibility will be set to <code>GLOBAL</code> by default. This value cannot be changed once the API has been created.</p>",
  ).nullish(),
  "wafWebAclArn": z.string().describe(
    "<p>The ARN of the WAF access control list (ACL) associated with this <code>GraphqlApi</code>, if one exists.</p>",
  ).nullish(),
  "xrayEnabled": z.boolean().describe(
    "<p>A flag indicating whether to use X-Ray tracing for this <code>GraphqlApi</code>.</p>",
  ).nullish(),
});

const AppSyncGraphqlApiPropertiesInput = z.object({
  "awsProperties": AwsAppSyncGraphqlApiPropertiesInput.describe(
    "AWS Properties",
  ).nullish(),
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

const AuthenticationTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const LambdaAuthorizerConfigCreate: z.ZodType = z.object({
  "authorizerResultTtlInSeconds": z.number().int().nullish(),
  "authorizerUri": z.string().nullish(),
  "identityValidationExpression": z.string().nullish(),
});

const OpenIDConnectConfigCreate: z.ZodType = z.object({
  "authTTL": z.number().int().nullish(),
  "clientId": z.string().nullish(),
  "iatTTL": z.number().int().nullish(),
  "issuer": z.string().nullish(),
});

const CognitoUserPoolConfigCreate: z.ZodType = z.object({
  "appIdClientRegex": z.string().nullish(),
  "awsRegion": z.string().nullish(),
  "userPoolId": z.string().nullish(),
});

const AdditionalAuthenticationProviderCreate: z.ZodType = z.object({
  "authenticationType": AuthenticationTypeEnumValueCreate.nullish(),
  "lambdaAuthorizerConfig": LambdaAuthorizerConfigCreate.nullish(),
  "openIDConnectConfig": OpenIDConnectConfigCreate.nullish(),
  "userPoolConfig": CognitoUserPoolConfigCreate.nullish(),
});

const GraphQLApiTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const DataSourceLevelMetricsBehaviorEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const OperationLevelMetricsConfigEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ResolverLevelMetricsBehaviorEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const EnhancedMetricsConfigCreate: z.ZodType = z.object({
  "dataSourceLevelMetricsBehavior":
    DataSourceLevelMetricsBehaviorEnumValueCreate.nullish(),
  "operationLevelMetricsConfig": OperationLevelMetricsConfigEnumValueCreate
    .nullish(),
  "resolverLevelMetricsBehavior": ResolverLevelMetricsBehaviorEnumValueCreate
    .nullish(),
});

const GraphQLApiIntrospectionConfigEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const FieldLogLevelEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const LogConfigCreate: z.ZodType = z.object({
  "cloudWatchLogsRoleArn": z.string().nullish(),
  "excludeVerboseContent": z.boolean().nullish(),
  "fieldLogLevel": FieldLogLevelEnumValueCreate.nullish(),
});

const DefaultActionEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const UserPoolConfigCreate: z.ZodType = z.object({
  "appIdClientRegex": z.string().nullish(),
  "awsRegion": z.string().nullish(),
  "defaultAction": DefaultActionEnumValueCreate.nullish(),
  "userPoolId": z.string().nullish(),
});

const GraphQLApiVisibilityEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const AwsAppSyncGraphqlApiPropertiesCreate: z.ZodType = z.object({
  "additionalAuthenticationProviders": z.array(
    AdditionalAuthenticationProviderCreate,
  ).nullish(),
  "apiId": z.string().nullish(),
  "apiType": GraphQLApiTypeEnumValueCreate.nullish(),
  "arn": z.string().nullish(),
  "authenticationType": AuthenticationTypeEnumValueCreate.nullish(),
  "dns": z.record(z.string(), z.string().nullable()).nullish(),
  "enhancedMetricsConfig": EnhancedMetricsConfigCreate.nullish(),
  "introspectionConfig": GraphQLApiIntrospectionConfigEnumValueCreate.nullish(),
  "lambdaAuthorizerConfig": LambdaAuthorizerConfigCreate.nullish(),
  "logConfig": LogConfigCreate.nullish(),
  "mergedApiExecutionRoleArn": z.string().nullish(),
  "name": z.string().nullish(),
  "openIDConnectConfig": OpenIDConnectConfigCreate.nullish(),
  "owner": z.string().nullish(),
  "ownerContact": z.string().nullish(),
  "queryDepthLimit": z.number().int().nullish(),
  "resolverCountLimit": z.number().int().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "uris": z.record(z.string(), z.string().nullable()).nullish(),
  "userPoolConfig": UserPoolConfigCreate.nullish(),
  "visibility": GraphQLApiVisibilityEnumValueCreate.nullish(),
  "wafWebAclArn": z.string().nullish(),
  "xrayEnabled": z.boolean().nullish(),
});

const AppSyncGraphqlApiPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsAppSyncGraphqlApiPropertiesCreate.nullish(),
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

const AuthenticationTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const LambdaAuthorizerConfig = z.looseObject({
  "authorizerResultTtlInSeconds": z.number().int().describe(
    "<p>The number of seconds a response should be cached for. The default is 0 seconds, which disables caching. If you don't specify a value for <code>authorizerResultTtlInSeconds</code>, the default value is used. The maximum value is one hour (3600 seconds). The Lambda function can override this by returning a <code>ttlOverride</code> key in its response.</p>",
  ).nullish(),
  "authorizerUri": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the Lambda function to be called for authorization. This can be a standard Lambda ARN, a version ARN (<code>.../v3</code>), or an alias ARN. </p> <p> <b>Note</b>: This Lambda function must have the following resource-based policy assigned to it. When configuring Lambda authorizers in the console, this is done for you. To use the Command Line Interface (CLI), run the following:</p> <p> <code>aws lambda add-permission --function-name 'arn:aws:lambda:us-east-2:111122223333:function:my-function' --statement-id 'appsync' --principal appsync.amazonaws.com --action lambda:InvokeFunction</code> </p>",
  ).nullish(),
  "identityValidationExpression": z.string().describe(
    "<p>A regular expression for validation of tokens before the Lambda function is called.</p>",
  ).nullish(),
});

const OpenIDConnectConfig = z.looseObject({
  "authTTL": z.number().int().describe(
    "<p>The number of milliseconds that a token is valid after being authenticated.</p>",
  ).nullish(),
  "clientId": z.string().describe(
    "<p>The client identifier of the relying party at the OpenID identity provider. This identifier is typically obtained when the relying party is registered with the OpenID identity provider. You can specify a regular expression so that AppSync can validate against multiple client identifiers at a time.</p>",
  ).nullish(),
  "iatTTL": z.number().int().describe(
    "<p>The number of milliseconds that a token is valid after it's issued to a user.</p>",
  ).nullish(),
  "issuer": z.string().describe(
    "<p>The issuer for the OIDC configuration. The issuer returned by discovery must exactly match the value of <code>iss</code> in the ID token.</p>",
  ).nullish(),
});

const CognitoUserPoolConfig = z.looseObject({
  "appIdClientRegex": z.string().describe(
    "<p>A regular expression for validating the incoming Amazon Cognito user pool app client ID. If this value isn't set, no filtering is applied.</p>",
  ).nullish(),
  "awsRegion": z.string().describe(
    "<p>The Amazon Web Services Region in which the user pool was created.</p>",
  ).nullish(),
  "userPoolId": z.string().describe("<p>The user pool ID.</p>").nullish(),
});

const AdditionalAuthenticationProvider = z.looseObject({
  "authenticationType": AuthenticationTypeEnumValue.describe(
    "<p>The authentication type: API key, Identity and Access Management (IAM), OpenID Connect (OIDC), Amazon Cognito user pools, or Lambda.</p>",
  ).nullish(),
  "lambdaAuthorizerConfig": LambdaAuthorizerConfig.describe(
    "<p>Configuration for Lambda function authorization.</p>",
  ).nullish(),
  "openIDConnectConfig": OpenIDConnectConfig.describe(
    "<p>The OIDC configuration.</p>",
  ).nullish(),
  "userPoolConfig": CognitoUserPoolConfig.describe(
    "<p>The Amazon Cognito user pool configuration.</p>",
  ).nullish(),
});

const GraphQLApiTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const DataSourceLevelMetricsBehaviorEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const OperationLevelMetricsConfigEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ResolverLevelMetricsBehaviorEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const EnhancedMetricsConfig = z.looseObject({
  "dataSourceLevelMetricsBehavior": DataSourceLevelMetricsBehaviorEnumValue
    .describe(
      "<p>Controls how data source metrics will be emitted to CloudWatch. Data source metrics include:</p> <ul> <li> <p>Requests: The number of invocations that occured during a request.</p> </li> <li> <p>Latency: The time to complete a data source invocation.</p> </li> <li> <p>Errors: The number of errors that occurred during a data source invocation.</p> </li> </ul> <p>These metrics can be emitted to CloudWatch per data source or for all data sources in the request. Metrics will be recorded by API ID and data source name. <code>dataSourceLevelMetricsBehavior</code> accepts one of these values at a time:</p> <ul> <li> <p> <code>FULL_REQUEST_DATA_SOURCE_METRICS</code>: Records and emits metric data for all data sources in the request.</p> </li> <li> <p> <code>PER_DATA_SOURCE_METRICS</code>: Records and emits metric data for data sources that have the <code>metricsConfig</code> value set to <code>ENABLED</code>.</p> </li> </ul>",
    ).nullish(),
  "operationLevelMetricsConfig": OperationLevelMetricsConfigEnumValue.describe(
    "<p> Controls how operation metrics will be emitted to CloudWatch. Operation metrics include:</p> <ul> <li> <p>Requests: The number of times a specified GraphQL operation was called.</p> </li> <li> <p>GraphQL errors: The number of GraphQL errors that occurred during a specified GraphQL operation.</p> </li> </ul> <p>Metrics will be recorded by API ID and operation name. You can set the value to <code>ENABLED</code> or <code>DISABLED</code>.</p>",
  ).nullish(),
  "resolverLevelMetricsBehavior": ResolverLevelMetricsBehaviorEnumValue
    .describe(
      "<p>Controls how resolver metrics will be emitted to CloudWatch. Resolver metrics include:</p> <ul> <li> <p>GraphQL errors: The number of GraphQL errors that occurred.</p> </li> <li> <p>Requests: The number of invocations that occurred during a request. </p> </li> <li> <p>Latency: The time to complete a resolver invocation.</p> </li> <li> <p>Cache hits: The number of cache hits during a request.</p> </li> <li> <p>Cache misses: The number of cache misses during a request.</p> </li> </ul> <p>These metrics can be emitted to CloudWatch per resolver or for all resolvers in the request. Metrics will be recorded by API ID and resolver name. <code>resolverLevelMetricsBehavior</code> accepts one of these values at a time:</p> <ul> <li> <p> <code>FULL_REQUEST_RESOLVER_METRICS</code>: Records and emits metric data for all resolvers in the request.</p> </li> <li> <p> <code>PER_RESOLVER_METRICS</code>: Records and emits metric data for resolvers that have the <code>metricsConfig</code> value set to <code>ENABLED</code>.</p> </li> </ul>",
    ).nullish(),
});

const GraphQLApiIntrospectionConfigEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const FieldLogLevelEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const LogConfig = z.looseObject({
  "cloudWatchLogsRoleArn": z.string().describe(
    "<p>The service role that AppSync assumes to publish to CloudWatch logs in your account.</p>",
  ).nullish(),
  "excludeVerboseContent": z.boolean().describe(
    "<p>Set to TRUE to exclude sections that contain information such as headers, context, and evaluated mapping templates, regardless of logging level.</p>",
  ).nullish(),
  "fieldLogLevel": FieldLogLevelEnumValue.describe(
    "<p>The field logging level. Values can be NONE, ERROR, or ALL.</p> <ul> <li> <p> <b>NONE</b>: No field-level logs are captured.</p> </li> <li> <p> <b>ERROR</b>: Logs the following information only for the fields that are in error:</p> <ul> <li> <p>The error section in the server response.</p> </li> <li> <p>Field-level errors.</p> </li> <li> <p>The generated request/response functions that got resolved for error fields.</p> </li> </ul> </li> <li> <p> <b>ALL</b>: The following information is logged for all fields in the query:</p> <ul> <li> <p>Field-level tracing information.</p> </li> <li> <p>The generated request/response functions that got resolved for each field.</p> </li> </ul> </li> </ul>",
  ).nullish(),
});

const DefaultActionEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const UserPoolConfig = z.looseObject({
  "appIdClientRegex": z.string().describe(
    "<p>A regular expression for validating the incoming Amazon Cognito user pool app client ID. If this value isn't set, no filtering is applied.</p>",
  ).nullish(),
  "awsRegion": z.string().describe(
    "<p>The Amazon Web Services Region in which the user pool was created.</p>",
  ).nullish(),
  "defaultAction": DefaultActionEnumValue.describe(
    "<p>The action that you want your GraphQL API to take when a request that uses Amazon Cognito user pool authentication doesn't match the Amazon Cognito user pool configuration.</p>",
  ).nullish(),
  "userPoolId": z.string().describe("<p>The user pool ID.</p>").nullish(),
});

const GraphQLApiVisibilityEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const AwsAppSyncGraphqlApiProperties = z.looseObject({
  "additionalAuthenticationProviders": z.array(AdditionalAuthenticationProvider)
    .describe(
      "<p>A list of additional authentication providers for the <code>GraphqlApi</code> API.</p>",
    ).nullish(),
  "apiId": z.string().describe("<p>The API ID.</p>").nullish(),
  "apiType": GraphQLApiTypeEnumValue.describe(
    "<p>The value that indicates whether the GraphQL API is a standard API (<code>GRAPHQL</code>) or merged API (<code>MERGED</code>).</p>",
  ).nullish(),
  "arn": z.string().describe("<p>The Amazon Resource Name (ARN).</p>")
    .nullish(),
  "authenticationType": AuthenticationTypeEnumValue.describe(
    "<p>The authentication type.</p>",
  ).nullish(),
  "dns": z.record(z.string(), z.string().nullable()).describe(
    "<p>The DNS records for the API.</p>",
  ).nullish(),
  "enhancedMetricsConfig": EnhancedMetricsConfig.describe(
    "<p>The <code>enhancedMetricsConfig</code> object.</p>",
  ).nullish(),
  "introspectionConfig": GraphQLApiIntrospectionConfigEnumValue.describe(
    "<p>Sets the value of the GraphQL API to enable (<code>ENABLED</code>) or disable (<code>DISABLED</code>) introspection. If no value is provided, the introspection configuration will be set to <code>ENABLED</code> by default. This field will produce an error if the operation attempts to use the introspection feature while this field is disabled.</p> <p>For more information about introspection, see <a href='https://graphql.org/learn/introspection/'>GraphQL introspection</a>.</p>",
  ).nullish(),
  "lambdaAuthorizerConfig": LambdaAuthorizerConfig.describe(
    "<p>Configuration for Lambda function authorization.</p>",
  ).nullish(),
  "logConfig": LogConfig.describe(
    "<p>The Amazon CloudWatch Logs configuration.</p>",
  ).nullish(),
  "mergedApiExecutionRoleArn": z.string().describe(
    "<p>The Identity and Access Management service role ARN for a merged API. The AppSync service assumes this role on behalf of the Merged API to validate access to source APIs at runtime and to prompt the <code>AUTO_MERGE</code> to update the merged API endpoint with the source API changes automatically.</p>",
  ).nullish(),
  "name": z.string().describe("<p>The API name.</p>").nullish(),
  "openIDConnectConfig": OpenIDConnectConfig.describe(
    "<p>The OpenID Connect configuration.</p>",
  ).nullish(),
  "owner": z.string().describe("<p>The account owner of the GraphQL API.</p>")
    .nullish(),
  "ownerContact": z.string().describe(
    "<p>The owner contact information for an API resource.</p> <p>This field accepts any string input with a length of 0 - 256 characters.</p>",
  ).nullish(),
  "queryDepthLimit": z.number().int().describe(
    "<p>The maximum depth a query can have in a single request. Depth refers to the amount of nested levels allowed in the body of query. The default value is <code>0</code> (or unspecified), which indicates there's no depth limit. If you set a limit, it can be between <code>1</code> and <code>75</code> nested levels. This field will produce a limit error if the operation falls out of bounds.</p> <p>Note that fields can still be set to nullable or non-nullable. If a non-nullable field produces an error, the error will be thrown upwards to the first nullable field available.</p>",
  ).nullish(),
  "resolverCountLimit": z.number().int().describe(
    "<p>The maximum number of resolvers that can be invoked in a single request. The default value is <code>0</code> (or unspecified), which will set the limit to <code>10000</code>. When specified, the limit value can be between <code>1</code> and <code>10000</code>. This field will produce a limit error if the operation falls out of bounds.</p>",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "<p>The tags.</p>",
  ).nullish(),
  "uris": z.record(z.string(), z.string().nullable()).describe(
    "<p>The URIs.</p>",
  ).nullish(),
  "userPoolConfig": UserPoolConfig.describe(
    "<p>The Amazon Cognito user pool configuration.</p>",
  ).nullish(),
  "visibility": GraphQLApiVisibilityEnumValue.describe(
    "<p>Sets the value of the GraphQL API to public (<code>GLOBAL</code>) or private (<code>PRIVATE</code>). If no value is provided, the visibility will be set to <code>GLOBAL</code> by default. This value cannot be changed once the API has been created.</p>",
  ).nullish(),
  "wafWebAclArn": z.string().describe(
    "<p>The ARN of the WAF access control list (ACL) associated with this <code>GraphqlApi</code>, if one exists.</p>",
  ).nullish(),
  "xrayEnabled": z.boolean().describe(
    "<p>A flag indicating whether to use X-Ray tracing for this <code>GraphqlApi</code>.</p>",
  ).nullish(),
});

const AppSyncGraphqlApiProperties = z.looseObject({
  "awsProperties": AwsAppSyncGraphqlApiProperties.describe("AWS Properties")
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

const AppSyncGraphqlApi = z.looseObject({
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
  "properties": AppSyncGraphqlApiProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AppSyncGraphqlApiPropertiesCreate.nullish(),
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
    "Name of the app-sync-graphql-api (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": AppSyncGraphqlApiPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/appSyncGraphqlApis. Registered at `@swamp/azure/awsconnector/app-sync-graphql-api`. */
export const model = {
  type: "@swamp/azure/awsconnector/app-sync-graphql-api",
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
        "Microsoft.AwsConnector/appSyncGraphqlApis as last read from Azure",
      schema: AppSyncGraphqlApi,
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
        "A app-sync-graphql-api found by list, named from its ARM ID",
      schema: AppSyncGraphqlApi,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the app-sync-graphql-api, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a AppSyncGraphqlApi",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the app-sync-graphql-api is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a AppSyncGraphqlApi",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a AppSyncGraphqlApi",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List app-sync-graphql-api resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
