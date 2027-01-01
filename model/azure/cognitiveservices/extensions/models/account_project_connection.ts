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

// Auto-generated extension model for @swamp/azure/cognitiveservices/account-project-connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CognitiveServices/accounts/projects/connections.
 *
 * Connection base resource schema.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/connections/{connectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/connections/{connectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/connections/{connectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/connections/{connectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/connections",
    "lro": false,
    "query": [
      {
        "arg": "target",
        "wire": "target",
      },
      {
        "arg": "category",
        "wire": "category",
      },
      {
        "arg": "includeAll",
        "wire": "includeAll",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CognitiveServices",
    "resourceType": "accounts/projects/connections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/connections/{connectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "projectName": "projectName",
      "connectionName": "name",
    },
    "knownApiVersions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-12-01",
        null,
      ],
      [
        "properties",
        "2025-06-01",
        null,
      ],
      [
        "properties.authType",
        "2025-06-01",
        null,
      ],
      [
        "properties.category",
        "2025-06-01",
        null,
      ],
      [
        "properties.error",
        "2025-06-01",
        null,
      ],
      [
        "properties.expiryTime",
        "2025-06-01",
        null,
      ],
      [
        "properties.isSharedToAll",
        "2025-06-01",
        null,
      ],
      [
        "properties.metadata",
        "2025-06-01",
        null,
      ],
      [
        "properties.peRequirement",
        "2025-06-01",
        null,
      ],
      [
        "properties.peStatus",
        "2025-06-01",
        null,
      ],
      [
        "properties.sharedUserList",
        "2025-06-01",
        null,
      ],
      [
        "properties.target",
        "2025-06-01",
        null,
      ],
      [
        "properties.useWorkspaceManagedIdentity",
        "2025-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ConnectionPropertiesV2Input = z.looseObject({
  "authType": z.string().describe(
    "Authentication type of the connection target Known values: PAT, ManagedIdentity, UsernamePassword, None, SAS, AccountKey, ServicePrincipal, AccessKey, ApiKey, CustomKeys, OAuth2, AAD, DelegatedSAS, ProjectManagedIdentity, AccountManagedIdentity, UserEntraToken, AgentUserImpersonation, AgenticIdentityToken, AgenticUser.",
  ),
  "category": z.string().describe(
    "Category of the connection Known values: PythonFeed, ContainerRegistry, Git, S3, Snowflake, AzureKeyVault, AzureSqlDb, AzureSynapseAnalytics, AzureMySqlDb, AzurePostgresDb, ADLSGen2, AzureContainerAppEnvironment, Redis, ApiKey, AzureOpenAI, AIServices, CognitiveSearch, CognitiveService, CustomKeys, AzureBlob, AzureStorageAccount, AzureOneLake, CosmosDb, CosmosDbMongoDbApi, AzureDataExplorer, AzureMariaDb, AzureDatabricksDeltaLake, AzureSqlMi, AzureTableStorage, AmazonRdsForOracle, AmazonRdsForSqlServer, AmazonRedshift, Db2, Drill, GoogleBigQuery, Greenplum, Hbase, Hive, Impala, Informix, MariaDb, MicrosoftAccess, MySql, Netezza, Oracle, Phoenix, PostgreSql, Presto, SapOpenHub, SapBw, SapHana, SapTable, Spark, SqlServer, Sybase, Teradata, Vertica, Pinecone, Databricks, Cassandra, Couchbase, MongoDbV2, MongoDbAtlas, AmazonS3Compatible, FileServer, FtpServer, GoogleCloudStorage, Hdfs, OracleCloudStorage, Sftp, GenericHttp, ODataRest, Odbc, GenericRest, RemoteTool, OpenAPI, AmazonMws, Concur, Dynamics, DynamicsAx, DynamicsCrm, GoogleAdWords, Hubspot, Jira, Magento, Marketo, Office365, Eloqua, Responsys, OracleServiceCloud, PayPal, QuickBooks, Salesforce, SalesforceServiceCloud, SalesforceMarketingCloud, SapCloudForCustomer, SapEcc, ServiceNow, SharePointOnlineList, Shopify, Square, WebTable, Xero, Zoho, GenericContainerRegistry, Elasticsearch, AppInsights, AppConfig, OpenAI, Serp, BingLLMSearch, Serverless, ManagedOnlineEndpoint, ApiManagement, ModelGateway, GroundingWithBingSearch, GroundingWithCustomSearch, Sharepoint, MicrosoftFabric, PowerPlatformEnvironment, RemoteA2A.",
  ).nullish(),
  "error": z.string().describe(
    "Provides the error message if the connection fails",
  ).nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Store user metadata for this connection",
  ).nullish(),
  "peRequirement": z.string().describe(
    "Specifies how private endpoints are used with this connection: 'Required', 'NotRequired', or 'NotApplicable'. Known values: Required, NotRequired, NotApplicable.",
  ).nullish(),
  "peStatus": z.string().describe(
    "Specifies the status of private endpoints for this connection: 'Inactive', 'Active', or 'NotApplicable'. Known values: Inactive, Active, NotApplicable.",
  ).nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().describe("The connection URL to be used.").nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
});

const ConnectionPersonalAccessTokenCreate: z.ZodType = z.object({
  "pat": z.string().nullish(),
});

const PATAuthTypeConnectionPropertiesCreate: z.ZodType = z.object({
  "authType": z.literal("PAT"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": ConnectionPersonalAccessTokenCreate.nullish(),
});

const ConnectionManagedIdentityCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const ManagedIdentityAuthTypeConnectionPropertiesCreate: z.ZodType = z.object({
  "authType": z.literal("ManagedIdentity"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": ConnectionManagedIdentityCreate.nullish(),
});

const ConnectionUsernamePasswordCreate: z.ZodType = z.object({
  "password": z.string().nullish(),
  "securityToken": z.string().nullish(),
  "username": z.string().nullish(),
});

const UsernamePasswordAuthTypeConnectionPropertiesCreate: z.ZodType = z.object({
  "authType": z.literal("UsernamePassword"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": ConnectionUsernamePasswordCreate.nullish(),
});

const NoneAuthTypeConnectionPropertiesCreate: z.ZodType = z.object({
  "authType": z.literal("None"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
});

const ConnectionSharedAccessSignatureCreate: z.ZodType = z.object({
  "sas": z.string().nullish(),
});

const SASAuthTypeConnectionPropertiesCreate: z.ZodType = z.object({
  "authType": z.literal("SAS"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": ConnectionSharedAccessSignatureCreate.nullish(),
});

const ConnectionAccountKeyCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
});

const AccountKeyAuthTypeConnectionPropertiesCreate: z.ZodType = z.object({
  "authType": z.literal("AccountKey"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": ConnectionAccountKeyCreate.nullish(),
});

const ConnectionServicePrincipalCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "tenantId": z.string().nullish(),
});

const ServicePrincipalAuthTypeConnectionPropertiesCreate: z.ZodType = z.object({
  "authType": z.literal("ServicePrincipal"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": ConnectionServicePrincipalCreate.nullish(),
});

const ConnectionAccessKeyCreate: z.ZodType = z.object({
  "accessKeyId": z.string().nullish(),
  "secretAccessKey": z.string().nullish(),
});

const AccessKeyAuthTypeConnectionPropertiesCreate: z.ZodType = z.object({
  "authType": z.literal("AccessKey"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": ConnectionAccessKeyCreate.nullish(),
});

const ConnectionApiKeyCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
});

const ApiKeyAuthConnectionPropertiesCreate: z.ZodType = z.object({
  "authType": z.literal("ApiKey"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": ConnectionApiKeyCreate.nullish(),
});

const CustomKeysCreate: z.ZodType = z.object({
  "keys": z.record(z.string(), z.string().nullable()).nullish(),
});

const CustomKeysConnectionPropertiesCreate: z.ZodType = z.object({
  "authType": z.literal("CustomKeys"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": CustomKeysCreate.nullish(),
});

const ConnectionOAuth2Create: z.ZodType = z.object({
  "authUrl": z.string().nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "developerToken": z.string().nullish(),
  "password": z.string().nullish(),
  "refreshToken": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "username": z.string().nullish(),
});

const OAuth2AuthTypeConnectionPropertiesCreate: z.ZodType = z.object({
  "authType": z.literal("OAuth2"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": ConnectionOAuth2Create.nullish(),
});

const AADAuthTypeConnectionPropertiesCreate: z.ZodType = z.object({
  "authType": z.literal("AAD"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
});

const ConnectionPropertiesV2Create: z.ZodType = z.union([
  PATAuthTypeConnectionPropertiesCreate,
  ManagedIdentityAuthTypeConnectionPropertiesCreate,
  UsernamePasswordAuthTypeConnectionPropertiesCreate,
  NoneAuthTypeConnectionPropertiesCreate,
  SASAuthTypeConnectionPropertiesCreate,
  AccountKeyAuthTypeConnectionPropertiesCreate,
  ServicePrincipalAuthTypeConnectionPropertiesCreate,
  AccessKeyAuthTypeConnectionPropertiesCreate,
  ApiKeyAuthConnectionPropertiesCreate,
  CustomKeysConnectionPropertiesCreate,
  OAuth2AuthTypeConnectionPropertiesCreate,
  AADAuthTypeConnectionPropertiesCreate,
  z.object({
    "authType": z.string().nullish(),
    "category": z.string().nullish(),
    "error": z.string().nullish(),
    "expiryTime": z.string().nullish(),
    "isSharedToAll": z.boolean().nullish(),
    "metadata": z.record(z.string(), z.string().nullable()).nullish(),
    "peRequirement": z.string().nullish(),
    "peStatus": z.string().nullish(),
    "sharedUserList": z.array(z.string()).nullish(),
    "target": z.string().nullish(),
    "useWorkspaceManagedIdentity": z.boolean().nullish(),
  }),
]);

const ConnectionPersonalAccessTokenUpdate: z.ZodType = z.object({
  "pat": z.string().nullish(),
});

const PATAuthTypeConnectionPropertiesUpdate: z.ZodType = z.object({
  "authType": z.literal("PAT"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": ConnectionPersonalAccessTokenUpdate.nullish(),
});

const ConnectionManagedIdentityUpdate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const ManagedIdentityAuthTypeConnectionPropertiesUpdate: z.ZodType = z.object({
  "authType": z.literal("ManagedIdentity"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": ConnectionManagedIdentityUpdate.nullish(),
});

const ConnectionUsernamePasswordUpdate: z.ZodType = z.object({
  "password": z.string().nullish(),
  "securityToken": z.string().nullish(),
  "username": z.string().nullish(),
});

const UsernamePasswordAuthTypeConnectionPropertiesUpdate: z.ZodType = z.object({
  "authType": z.literal("UsernamePassword"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": ConnectionUsernamePasswordUpdate.nullish(),
});

const NoneAuthTypeConnectionPropertiesUpdate: z.ZodType = z.object({
  "authType": z.literal("None"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
});

const ConnectionSharedAccessSignatureUpdate: z.ZodType = z.object({
  "sas": z.string().nullish(),
});

const SASAuthTypeConnectionPropertiesUpdate: z.ZodType = z.object({
  "authType": z.literal("SAS"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": ConnectionSharedAccessSignatureUpdate.nullish(),
});

const ConnectionAccountKeyUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
});

const AccountKeyAuthTypeConnectionPropertiesUpdate: z.ZodType = z.object({
  "authType": z.literal("AccountKey"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": ConnectionAccountKeyUpdate.nullish(),
});

const ConnectionServicePrincipalUpdate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "tenantId": z.string().nullish(),
});

const ServicePrincipalAuthTypeConnectionPropertiesUpdate: z.ZodType = z.object({
  "authType": z.literal("ServicePrincipal"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": ConnectionServicePrincipalUpdate.nullish(),
});

const ConnectionAccessKeyUpdate: z.ZodType = z.object({
  "accessKeyId": z.string().nullish(),
  "secretAccessKey": z.string().nullish(),
});

const AccessKeyAuthTypeConnectionPropertiesUpdate: z.ZodType = z.object({
  "authType": z.literal("AccessKey"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": ConnectionAccessKeyUpdate.nullish(),
});

const ConnectionApiKeyUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
});

const ApiKeyAuthConnectionPropertiesUpdate: z.ZodType = z.object({
  "authType": z.literal("ApiKey"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": ConnectionApiKeyUpdate.nullish(),
});

const CustomKeysUpdate: z.ZodType = z.object({
  "keys": z.record(z.string(), z.string().nullable()).nullish(),
});

const CustomKeysConnectionPropertiesUpdate: z.ZodType = z.object({
  "authType": z.literal("CustomKeys"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": CustomKeysUpdate.nullish(),
});

const ConnectionOAuth2Update: z.ZodType = z.object({
  "authUrl": z.string().nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "developerToken": z.string().nullish(),
  "password": z.string().nullish(),
  "refreshToken": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "username": z.string().nullish(),
});

const OAuth2AuthTypeConnectionPropertiesUpdate: z.ZodType = z.object({
  "authType": z.literal("OAuth2"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
  "credentials": ConnectionOAuth2Update.nullish(),
});

const AADAuthTypeConnectionPropertiesUpdate: z.ZodType = z.object({
  "authType": z.literal("AAD"),
  "category": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
});

const ConnectionPropertiesV2Update: z.ZodType = z.union([
  PATAuthTypeConnectionPropertiesUpdate,
  ManagedIdentityAuthTypeConnectionPropertiesUpdate,
  UsernamePasswordAuthTypeConnectionPropertiesUpdate,
  NoneAuthTypeConnectionPropertiesUpdate,
  SASAuthTypeConnectionPropertiesUpdate,
  AccountKeyAuthTypeConnectionPropertiesUpdate,
  ServicePrincipalAuthTypeConnectionPropertiesUpdate,
  AccessKeyAuthTypeConnectionPropertiesUpdate,
  ApiKeyAuthConnectionPropertiesUpdate,
  CustomKeysConnectionPropertiesUpdate,
  OAuth2AuthTypeConnectionPropertiesUpdate,
  AADAuthTypeConnectionPropertiesUpdate,
  z.object({
    "authType": z.string().nullish(),
    "category": z.string().nullish(),
    "error": z.string().nullish(),
    "expiryTime": z.string().nullish(),
    "isSharedToAll": z.boolean().nullish(),
    "metadata": z.record(z.string(), z.string().nullable()).nullish(),
    "peRequirement": z.string().nullish(),
    "peStatus": z.string().nullish(),
    "sharedUserList": z.array(z.string()).nullish(),
    "target": z.string().nullish(),
    "useWorkspaceManagedIdentity": z.boolean().nullish(),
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

const ConnectionPropertiesV2 = z.looseObject({
  "authType": z.string().describe(
    "Authentication type of the connection target",
  ).nullish(),
  "category": z.string().describe("Category of the connection").nullish(),
  "createdByWorkspaceArmId": z.string().nullish(),
  "error": z.string().describe(
    "Provides the error message if the connection fails",
  ).nullish(),
  "expiryTime": z.string().nullish(),
  "group": z.string().describe("Group based on connection category").nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Store user metadata for this connection",
  ).nullish(),
  "peRequirement": z.string().describe(
    "Specifies how private endpoints are used with this connection: 'Required', 'NotRequired', or 'NotApplicable'.",
  ).nullish(),
  "peStatus": z.string().describe(
    "Specifies the status of private endpoints for this connection: 'Inactive', 'Active', or 'NotApplicable'.",
  ).nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().describe("The connection URL to be used.").nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
});

const ConnectionPropertiesV2BasicResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Friendly name of the connection").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ConnectionPropertiesV2.describe(
    "Connection property base schema.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ConnectionPropertiesV2Create.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ConnectionPropertiesV2Update.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "name": z.string().describe(
    "Name of the account-project-connection (path parameter connectionName).",
  ).optional(),
  "properties": ConnectionPropertiesV2Input.describe(
    "Connection property base schema.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.CognitiveServices/accounts/projects/connections. Registered at `@swamp/azure/cognitiveservices/account-project-connection`. */
export const model = {
  type: "@swamp/azure/cognitiveservices/account-project-connection",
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
        "Microsoft.CognitiveServices/accounts/projects/connections as last read from Azure",
      schema: ConnectionPropertiesV2BasicResource,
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
        "A account-project-connection found by list, named from its ARM ID",
      schema: ConnectionPropertiesV2BasicResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-project-connection, or converge it to the definition (PUT is idempotent).",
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
      description: "Lists Cognitive Services project connection by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-project-connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update Cognitive Services project connection under the specified project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete Cognitive Services project connection by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-project-connection resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "target": z.string().describe("Target of the connection.").optional(),
        "category": z.string().describe("Category of the connection.")
          .optional(),
        "includeAll": z.boolean().describe(
          "query parameter that indicates if get connection call should return both connections and datastores",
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
  },
};
