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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/connections.
 *
 * Concrete proxy resource types can be created by aliasing this type using a specific property type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections/{connectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-08-01",
      "2020-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections/{connectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-08-01",
      "2020-06-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections/{connectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections/{connectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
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
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-08-01",
      "2020-06-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections",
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
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-08-01",
      "2020-06-01",
    ],
  },
  "listSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections/{connectionName}/listsecrets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
    ],
  },
  "testConnection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections/{connectionName}/testconnection",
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
    "returnsBody": false,
    "versions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-08-01-preview",
    ],
  },
  "getModels": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections/{connectionName}/models",
    "lro": false,
    "query": [
      {
        "arg": "proxy-api-version",
        "wire": "proxy-api-version",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-07-01-preview",
      "2024-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/connections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections/{connectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "connectionName": "name",
    },
    "knownApiVersions": [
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
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-08-01",
      "2020-06-01",
    ],
    "fieldVersions": [
      [
        "properties.error",
        "2025-12-01",
        null,
      ],
      [
        "properties.expiryTime",
        "2024-04-01",
        null,
      ],
      [
        "properties.isSharedToAll",
        "2024-04-01",
        null,
      ],
      [
        "properties.metadata",
        "2024-04-01",
        null,
      ],
      [
        "properties.peRequirement",
        "2025-12-01",
        null,
      ],
      [
        "properties.peStatus",
        "2025-12-01",
        null,
      ],
      [
        "properties.sharedUserList",
        "2024-04-01",
        null,
      ],
      [
        "properties.useWorkspaceManagedIdentity",
        "2025-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WorkspaceConnectionPropertiesV2Input = z.looseObject({
  "authType": z.string().describe(
    "Authentication type of the connection target Known values: PAT, ManagedIdentity, UsernamePassword, None, SAS, AccountKey, ServicePrincipal, AccessKey, ApiKey, CustomKeys, OAuth2, AAD, DelegatedSAS, ProjectManagedIdentity, AccountManagedIdentity, UserEntraToken, AgentUserImpersonation, AgenticIdentityToken, AgenticUser.",
  ),
  "category": z.string().describe(
    "Category of the connection Known values: PythonFeed, ContainerRegistry, Git, S3, Snowflake, AzureKeyVault, AzureSqlDb, AzureSynapseAnalytics, AzureMySqlDb, AzurePostgresDb, ADLSGen2, AzureContainerAppEnvironment, Redis, ApiKey, AzureOpenAI, AIServices, CognitiveSearch, CognitiveService, CustomKeys, AzureBlob, AzureStorageAccount, AzureOneLake, CosmosDb, CosmosDbMongoDbApi, AzureDataExplorer, AzureMariaDb, AzureDatabricksDeltaLake, AzureSqlMi, AzureTableStorage, AmazonRdsForOracle, AmazonRdsForSqlServer, AmazonRedshift, Db2, Drill, GoogleBigQuery, Greenplum, Hbase, Hive, Impala, Informix, MariaDb, MicrosoftAccess, MySql, Netezza, Oracle, Phoenix, PostgreSql, Presto, SapOpenHub, SapBw, SapHana, SapTable, Spark, SqlServer, Sybase, Teradata, Vertica, Pinecone, Databricks, Cassandra, Couchbase, MongoDbV2, MongoDbAtlas, AmazonS3Compatible, FileServer, FtpServer, GoogleCloudStorage, Hdfs, OracleCloudStorage, Sftp, GenericHttp, ODataRest, Odbc, GenericRest, RemoteTool, OpenAPI, AmazonMws, Concur, Dynamics, DynamicsAx, DynamicsCrm, GoogleAdWords, Hubspot, Jira, Magento, Marketo, Office365, Eloqua, Responsys, OracleServiceCloud, PayPal, QuickBooks, Salesforce, SalesforceServiceCloud, SalesforceMarketingCloud, SapCloudForCustomer, SapEcc, ServiceNow, SharePointOnlineList, Shopify, Square, WebTable, Xero, Zoho, GenericContainerRegistry, Elasticsearch, AppInsights, AppConfig, OpenAI, Serp, BingLLMSearch, Serverless, ManagedOnlineEndpoint, ApiManagement, ModelGateway, GroundingWithBingSearch, GroundingWithCustomSearch, Sharepoint, MicrosoftFabric, PowerPlatformEnvironment, RemoteA2A.",
  ).nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Store user metadata for this connection",
  ).nullish(),
  "peRequirement": z.string().describe(
    "Known values: Required, NotRequired, NotApplicable.",
  ).nullish(),
  "peStatus": z.string().describe(
    "Known values: Inactive, Active, NotApplicable.",
  ).nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
});

const AADAuthTypeWorkspaceConnectionPropertiesCreate: z.ZodType = z.object({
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

const WorkspaceConnectionAccessKeyCreate: z.ZodType = z.object({
  "accessKeyId": z.string().nullish(),
  "secretAccessKey": z.string().nullish(),
});

const AccessKeyAuthTypeWorkspaceConnectionPropertiesCreate: z.ZodType = z
  .object({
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
    "credentials": WorkspaceConnectionAccessKeyCreate.nullish(),
  });

const WorkspaceConnectionAccountKeyCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
});

const AccountKeyAuthTypeWorkspaceConnectionPropertiesCreate: z.ZodType = z
  .object({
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
    "credentials": WorkspaceConnectionAccountKeyCreate.nullish(),
  });

const WorkspaceConnectionApiKeyCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
});

const ApiKeyAuthWorkspaceConnectionPropertiesCreate: z.ZodType = z.object({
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
  "credentials": WorkspaceConnectionApiKeyCreate.nullish(),
});

const CustomKeysCreate: z.ZodType = z.object({
  "keys": z.record(z.string(), z.string().nullable()).nullish(),
});

const CustomKeysWorkspaceConnectionPropertiesCreate: z.ZodType = z.object({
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

const WorkspaceConnectionManagedIdentityCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const ManagedIdentityAuthTypeWorkspaceConnectionPropertiesCreate: z.ZodType = z
  .object({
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
    "credentials": WorkspaceConnectionManagedIdentityCreate.nullish(),
  });

const NoneAuthTypeWorkspaceConnectionPropertiesCreate: z.ZodType = z.object({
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

const WorkspaceConnectionOAuth2Create: z.ZodType = z.object({
  "authUrl": z.string().nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "developerToken": z.string().nullish(),
  "password": z.string().nullish(),
  "refreshToken": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "username": z.string().nullish(),
});

const OAuth2AuthTypeWorkspaceConnectionPropertiesCreate: z.ZodType = z.object({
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
  "credentials": WorkspaceConnectionOAuth2Create.nullish(),
});

const WorkspaceConnectionPersonalAccessTokenCreate: z.ZodType = z.object({
  "pat": z.string().nullish(),
});

const PATAuthTypeWorkspaceConnectionPropertiesCreate: z.ZodType = z.object({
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
  "credentials": WorkspaceConnectionPersonalAccessTokenCreate.nullish(),
});

const WorkspaceConnectionSharedAccessSignatureCreate: z.ZodType = z.object({
  "sas": z.string().nullish(),
});

const SASAuthTypeWorkspaceConnectionPropertiesCreate: z.ZodType = z.object({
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
  "credentials": WorkspaceConnectionSharedAccessSignatureCreate.nullish(),
});

const WorkspaceConnectionServicePrincipalCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "tenantId": z.string().nullish(),
});

const ServicePrincipalAuthTypeWorkspaceConnectionPropertiesCreate: z.ZodType = z
  .object({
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
    "credentials": WorkspaceConnectionServicePrincipalCreate.nullish(),
  });

const WorkspaceConnectionUsernamePasswordCreate: z.ZodType = z.object({
  "password": z.string().nullish(),
  "securityToken": z.string().nullish(),
  "username": z.string().nullish(),
});

const UsernamePasswordAuthTypeWorkspaceConnectionPropertiesCreate: z.ZodType = z
  .object({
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
    "credentials": WorkspaceConnectionUsernamePasswordCreate.nullish(),
  });

const WorkspaceConnectionPropertiesV2Create: z.ZodType = z.union([
  AADAuthTypeWorkspaceConnectionPropertiesCreate,
  AccessKeyAuthTypeWorkspaceConnectionPropertiesCreate,
  AccountKeyAuthTypeWorkspaceConnectionPropertiesCreate,
  ApiKeyAuthWorkspaceConnectionPropertiesCreate,
  CustomKeysWorkspaceConnectionPropertiesCreate,
  ManagedIdentityAuthTypeWorkspaceConnectionPropertiesCreate,
  NoneAuthTypeWorkspaceConnectionPropertiesCreate,
  OAuth2AuthTypeWorkspaceConnectionPropertiesCreate,
  PATAuthTypeWorkspaceConnectionPropertiesCreate,
  SASAuthTypeWorkspaceConnectionPropertiesCreate,
  ServicePrincipalAuthTypeWorkspaceConnectionPropertiesCreate,
  UsernamePasswordAuthTypeWorkspaceConnectionPropertiesCreate,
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

const AADAuthTypeWorkspaceConnectionPropertiesUpdate: z.ZodType = z.object({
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

const WorkspaceConnectionAccessKeyUpdate: z.ZodType = z.object({
  "accessKeyId": z.string().nullish(),
  "secretAccessKey": z.string().nullish(),
});

const AccessKeyAuthTypeWorkspaceConnectionPropertiesUpdate: z.ZodType = z
  .object({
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
    "credentials": WorkspaceConnectionAccessKeyUpdate.nullish(),
  });

const WorkspaceConnectionAccountKeyUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
});

const AccountKeyAuthTypeWorkspaceConnectionPropertiesUpdate: z.ZodType = z
  .object({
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
    "credentials": WorkspaceConnectionAccountKeyUpdate.nullish(),
  });

const WorkspaceConnectionApiKeyUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
});

const ApiKeyAuthWorkspaceConnectionPropertiesUpdate: z.ZodType = z.object({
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
  "credentials": WorkspaceConnectionApiKeyUpdate.nullish(),
});

const CustomKeysUpdate: z.ZodType = z.object({
  "keys": z.record(z.string(), z.string().nullable()).nullish(),
});

const CustomKeysWorkspaceConnectionPropertiesUpdate: z.ZodType = z.object({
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

const WorkspaceConnectionManagedIdentityUpdate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const ManagedIdentityAuthTypeWorkspaceConnectionPropertiesUpdate: z.ZodType = z
  .object({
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
    "credentials": WorkspaceConnectionManagedIdentityUpdate.nullish(),
  });

const NoneAuthTypeWorkspaceConnectionPropertiesUpdate: z.ZodType = z.object({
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

const WorkspaceConnectionOAuth2Update: z.ZodType = z.object({
  "authUrl": z.string().nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "developerToken": z.string().nullish(),
  "password": z.string().nullish(),
  "refreshToken": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "username": z.string().nullish(),
});

const OAuth2AuthTypeWorkspaceConnectionPropertiesUpdate: z.ZodType = z.object({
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
  "credentials": WorkspaceConnectionOAuth2Update.nullish(),
});

const WorkspaceConnectionPersonalAccessTokenUpdate: z.ZodType = z.object({
  "pat": z.string().nullish(),
});

const PATAuthTypeWorkspaceConnectionPropertiesUpdate: z.ZodType = z.object({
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
  "credentials": WorkspaceConnectionPersonalAccessTokenUpdate.nullish(),
});

const WorkspaceConnectionSharedAccessSignatureUpdate: z.ZodType = z.object({
  "sas": z.string().nullish(),
});

const SASAuthTypeWorkspaceConnectionPropertiesUpdate: z.ZodType = z.object({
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
  "credentials": WorkspaceConnectionSharedAccessSignatureUpdate.nullish(),
});

const WorkspaceConnectionServicePrincipalUpdate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "tenantId": z.string().nullish(),
});

const ServicePrincipalAuthTypeWorkspaceConnectionPropertiesUpdate: z.ZodType = z
  .object({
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
    "credentials": WorkspaceConnectionServicePrincipalUpdate.nullish(),
  });

const WorkspaceConnectionUsernamePasswordUpdate: z.ZodType = z.object({
  "password": z.string().nullish(),
  "securityToken": z.string().nullish(),
  "username": z.string().nullish(),
});

const UsernamePasswordAuthTypeWorkspaceConnectionPropertiesUpdate: z.ZodType = z
  .object({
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
    "credentials": WorkspaceConnectionUsernamePasswordUpdate.nullish(),
  });

const WorkspaceConnectionPropertiesV2Update: z.ZodType = z.union([
  AADAuthTypeWorkspaceConnectionPropertiesUpdate,
  AccessKeyAuthTypeWorkspaceConnectionPropertiesUpdate,
  AccountKeyAuthTypeWorkspaceConnectionPropertiesUpdate,
  ApiKeyAuthWorkspaceConnectionPropertiesUpdate,
  CustomKeysWorkspaceConnectionPropertiesUpdate,
  ManagedIdentityAuthTypeWorkspaceConnectionPropertiesUpdate,
  NoneAuthTypeWorkspaceConnectionPropertiesUpdate,
  OAuth2AuthTypeWorkspaceConnectionPropertiesUpdate,
  PATAuthTypeWorkspaceConnectionPropertiesUpdate,
  SASAuthTypeWorkspaceConnectionPropertiesUpdate,
  ServicePrincipalAuthTypeWorkspaceConnectionPropertiesUpdate,
  UsernamePasswordAuthTypeWorkspaceConnectionPropertiesUpdate,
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

const WorkspaceConnectionPropertiesV2 = z.looseObject({
  "authType": z.string().describe(
    "Authentication type of the connection target",
  ).nullish(),
  "category": z.string().describe("Category of the connection").nullish(),
  "createdByWorkspaceArmId": z.string().nullish(),
  "error": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "group": z.string().describe("Group based on connection category").nullish(),
  "isSharedToAll": z.boolean().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Store user metadata for this connection",
  ).nullish(),
  "peRequirement": z.string().nullish(),
  "peStatus": z.string().nullish(),
  "sharedUserList": z.array(z.string()).nullish(),
  "target": z.string().nullish(),
  "useWorkspaceManagedIdentity": z.boolean().nullish(),
});

const WorkspaceConnectionPropertiesV2BasicResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Friendly name of the workspace connection")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": WorkspaceConnectionPropertiesV2.nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": WorkspaceConnectionPropertiesV2Create.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": WorkspaceConnectionPropertiesV2Update.nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-connection (path parameter connectionName).",
  ).optional(),
  "properties": WorkspaceConnectionPropertiesV2Input.nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/connections. Registered at `@swamp/azure/machinelearningservices/workspace-connection`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace-connection",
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
      toVersion: "2026.12.22.1",
      description: "API versions added: 2026-11-01",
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
        "Microsoft.MachineLearningServices/workspaces/connections as last read from Azure",
      schema: WorkspaceConnectionPropertiesV2BasicResource,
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
        "A workspace-connection found by list, named from its ARM ID",
      schema: WorkspaceConnectionPropertiesV2BasicResource,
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
        "Create the workspace-connection, or converge it to the definition (PUT is idempotent).",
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
      description: "Lists machine learning workspaces connections by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update machine learning workspaces connections under the specified workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete machine learning workspaces connections by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-connection resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "target": z.string().describe("Target of the workspace connection.")
          .optional(),
        "category": z.string().describe("Category of the workspace connection.")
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
    "listSecrets": {
      description:
        "List all the secrets of a machine learning workspaces connections.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSecrets"],
          "listSecrets",
          args,
          false,
          "secretResult",
        ),
    },
    "testConnection": {
      description:
        "Test machine learning workspaces connections under the specified workspace.",
      arguments: z.object({
        "nameArg": z.string().describe(
          "Friendly name of the workspace connection",
        ).nullish(),
        "propertiesArg": WorkspaceConnectionPropertiesV2Input.nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testConnection"],
          "testConnection",
          args,
          true,
        ),
    },
    "getModels": {
      description: "Get available models under the Azure OpenAI connection.",
      arguments: z.object({
        "proxy-api-version": z.string().describe(
          "Api version used by proxy call",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getModels"],
          "getModels",
          args,
          false,
        ),
    },
  },
};
