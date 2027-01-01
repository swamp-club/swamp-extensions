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

// Auto-generated extension model for @swamp/gcp/bigqueryconnection/connections
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud BigQuery Connection Connections.
 *
 * Configuration parameters to establish connection with an external data source, except the credential attributes.
 *
 * Wraps the GCP resource as a swamp model so create, get, update,
 * delete, and sync can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  createResource,
  deleteResource,
  type ExplicitGcpCredentials,
  getProjectId,
  isResourceNotFoundError,
  listResources,
  readResource,
  storeDeleted,
  updateResource,
} from "./_lib/gcp.ts";

/** Construct the fully-qualified resource name from parent and short name. */
function buildResourceName(parent: string, shortName: string): string {
  return `${parent}/connections/${shortName}`;
}

const BASE_URL = "https://bigqueryconnection.googleapis.com/";

const GET_CONFIG = {
  "id": "bigqueryconnection.projects.locations.connections.get",
  "path": "v1/{+name}",
  "httpMethod": "GET",
  "parameterOrder": [
    "name",
  ],
  "parameters": {
    "name": {
      "location": "path",
      "required": true,
    },
  },
} as const;

const INSERT_CONFIG = {
  "id": "bigqueryconnection.projects.locations.connections.create",
  "path": "v1/{+parent}/connections",
  "httpMethod": "POST",
  "parameterOrder": [
    "parent",
  ],
  "parameters": {
    "connectionId": {
      "location": "query",
    },
    "parent": {
      "location": "path",
      "required": true,
    },
  },
} as const;

const PATCH_CONFIG = {
  "id": "bigqueryconnection.projects.locations.connections.patch",
  "path": "v1/{+name}",
  "httpMethod": "PATCH",
  "parameterOrder": [
    "name",
  ],
  "parameters": {
    "name": {
      "location": "path",
      "required": true,
    },
    "updateMask": {
      "location": "query",
    },
  },
} as const;

const DELETE_CONFIG = {
  "id": "bigqueryconnection.projects.locations.connections.delete",
  "path": "v1/{+name}",
  "httpMethod": "DELETE",
  "parameterOrder": [
    "name",
  ],
  "parameters": {
    "name": {
      "location": "path",
      "required": true,
    },
  },
} as const;

const LIST_CONFIG = {
  "id": "bigqueryconnection.projects.locations.connections.list",
  "path": "v1/{+parent}/connections",
  "httpMethod": "GET",
  "parameterOrder": [
    "parent",
  ],
  "parameters": {
    "pageSize": {
      "location": "query",
    },
    "pageToken": {
      "location": "query",
    },
    "parent": {
      "location": "path",
      "required": true,
    },
  },
} as const;

const GlobalArgsSchema = z.object({
  name: z.string().describe(
    "Instance name for this resource (used as the unique identifier in the factory pattern)",
  ),
  accessToken: z.string().meta({ sensitive: true }).describe(
    "GCP OAuth2 access token; overrides GCP_ACCESS_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  credentialsJson: z.string().meta({ sensitive: true }).describe(
    "GCP service account JSON credentials; overrides GOOGLE_APPLICATION_CREDENTIALS_JSON environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  project: z.string().describe(
    "GCP project ID; overrides GCP_PROJECT / GOOGLE_CLOUD_PROJECT environment variables.",
  ).optional(),
  scopes: z.string().describe(
    "Comma-separated OAuth scopes to request when minting access tokens via gcloud. Defaults to the API's Discovery Document scopes.",
  ).optional(),
  quotaProject: z.string().describe(
    "GCP project ID for quota and billing attribution; sets the x-goog-user-project header. Overrides GOOGLE_CLOUD_QUOTA_PROJECT environment variable. Required for APIs like Cloud Identity when using user credentials.",
  ).optional(),
  apiEndpoint: z.string().describe(
    "Custom API endpoint for emulators; overrides GCP_API_ENDPOINT environment variable. Defaults to the service's production URL.",
  ).optional(),
  aws: z.object({
    accessRole: z.object({
      iamRoleId: z.string().describe(
        "The user’s AWS IAM Role that trusts the Google-owned AWS IAM user Connection.",
      ).optional(),
      identity: z.string().describe(
        "A unique Google-owned and Google-generated identity for the Connection. This identity will be used to access the user's AWS IAM Role.",
      ).optional(),
      serviceAccountId: z.string().describe(
        "Output only. The email address of the Google-owned service account that represents the connection's identity. Grant IAM roles to this service account, for example, to let the connection resolve the Service Directory service in `AwsProperties.service_directory_service`.",
      ).optional(),
    }).describe(
      "Authentication using Google owned service account to assume into customer's AWS IAM Role.",
    ).optional(),
    crossCloudCacheOptions: z.object({
      enabled: z.boolean().describe(
        "Optional. Whether cross-cloud caching is enabled. This only affects queries through BigQuery. If this value is `true`, read data and metadata are stored in a cache, which can increase performance and decrease network egress costs for cross-cloud queries. If this value is `false`, cross-cloud caching is disabled.",
      ).optional(),
    }).describe(
      "Optional. Configuration options for cross-cloud caching of data and metadata files.",
    ).optional(),
    serviceDirectoryService: z.string().describe(
      "Optional. The Service Directory resource name for routing traffic to AWS over a private network connection through Cross-Cloud Interconnect, in the format `projects/{project_id}/locations/{location}/namespaces/{namespace_id}/services/{service_id}`.",
    ).optional(),
  }).describe("Amazon Web Services (AWS) properties.").optional(),
  azure: z.object({
    application: z.string().describe(
      "Output only. The name of the Azure Active Directory Application.",
    ).optional(),
    clientId: z.string().describe(
      "Output only. The client id of the Azure Active Directory Application.",
    ).optional(),
    crossCloudCacheOptions: z.object({
      enabled: z.boolean().describe(
        "Optional. Whether cross-cloud caching is enabled. This only affects queries through BigQuery. If this value is `true`, read data and metadata are stored in a cache, which can increase performance and decrease network egress costs for cross-cloud queries. If this value is `false`, cross-cloud caching is disabled.",
      ).optional(),
    }).describe(
      "Optional. Configuration options for cross-cloud caching of data and metadata files.",
    ).optional(),
    customerTenantId: z.string().describe(
      "The id of customer's directory that host the data.",
    ).optional(),
    federatedApplicationClientId: z.string().describe(
      "The client ID of the user's Azure Active Directory Application used for a federated connection.",
    ).optional(),
    identity: z.string().describe(
      "Output only. A unique Google-owned and Google-generated identity for the Connection. This identity will be used to access the user's Azure Active Directory Application.",
    ).optional(),
    objectId: z.string().describe(
      "Output only. The object id of the Azure Active Directory Application.",
    ).optional(),
    redirectUri: z.string().describe(
      "The URL user will be redirected to after granting consent during connection setup.",
    ).optional(),
    serviceAccountId: z.string().describe(
      "Output only. The email address of the Google-owned service account that represents the connection's identity. Grant IAM roles to this service account, for example, to let the connection resolve the Service Directory service in `AzureProperties.service_directory_service`.",
    ).optional(),
    serviceDirectoryService: z.string().describe(
      "Optional. The service directory resource name for routing traffic over a private network connection through Cross-Cloud Interconnect, in the format `projects/{project_id}/locations/{location}/namespaces/{namespace_id}/services/{service_id}`.",
    ).optional(),
  }).describe("Azure properties.").optional(),
  cloudResource: z.object({
    serviceAccountId: z.string().describe(
      "Output only. The account ID of the service created for the purpose of this connection. The service account does not have any permissions associated with it when it is created. After creation, customers delegate permissions to the service account. When the connection is used in the context of an operation in BigQuery, the service account will be used to connect to the desired resources in GCP. The account ID is in the form of: @gcp-sa-bigquery-cloudresource.iam.gserviceaccount.com",
    ).optional(),
  }).describe("Cloud Resource properties.").optional(),
  cloudSpanner: z.object({
    database: z.string().describe(
      "Cloud Spanner database in the form `project/instance/database'",
    ).optional(),
    databaseRole: z.string().describe(
      "Optional. Cloud Spanner database role for fine-grained access control. The Cloud Spanner admin should have provisioned the database role with appropriate permissions, such as `SELECT` and `INSERT`. Other users should only use roles provided by their Cloud Spanner admins. For more details, see [About fine-grained access control] (https://cloud.google.com/spanner/docs/fgac-about). REQUIRES: The database role name must start with a letter, and can only contain letters, numbers, and underscores.",
    ).optional(),
    maxParallelism: z.number().int().describe(
      "Allows setting max parallelism per query when executing on Spanner independent compute resources. If unspecified, default values of parallelism are chosen that are dependent on the Cloud Spanner instance configuration. REQUIRES: `use_parallelism` must be set. REQUIRES: `use_data_boost` must be set.",
    ).optional(),
    useDataBoost: z.boolean().describe(
      "If set, the request will be executed via Spanner independent compute resources. REQUIRES: `use_parallelism` must be set.",
    ).optional(),
    useParallelism: z.boolean().describe(
      "If parallelism should be used when reading from Cloud Spanner",
    ).optional(),
    useServerlessAnalytics: z.boolean().describe(
      "Deprecated: prefer use_data_boost instead. If the serverless analytics service should be used to read data from Cloud Spanner. Note: `use_parallelism` must be set when using serverless analytics.",
    ).optional(),
  }).describe("Cloud Spanner properties.").optional(),
  cloudSql: z.object({
    credential: z.object({
      password: z.string().describe("The password for the credential.")
        .optional(),
      username: z.string().describe("The username for the credential.")
        .optional(),
    }).describe("Input only. Cloud SQL credential.").optional(),
    database: z.string().describe("Database name.").optional(),
    instanceId: z.string().describe(
      "Cloud SQL instance ID in the form `project:location:instance`.",
    ).optional(),
    serviceAccountId: z.string().describe(
      "Output only. The account ID of the service used for the purpose of this connection. When the connection is used in the context of an operation in BigQuery, this service account will serve as the identity being used for connecting to the CloudSQL instance specified in this connection.",
    ).optional(),
    type: z.enum(["DATABASE_TYPE_UNSPECIFIED", "POSTGRES", "MYSQL"]).describe(
      "Type of the Cloud SQL database.",
    ).optional(),
  }).describe("Cloud SQL properties.").optional(),
  configuration: z.object({
    asset: z.object({
      database: z.string().describe("Name of the database.").optional(),
      googleCloudResource: z.string().describe(
        "Full Google Cloud resource name - https://cloud.google.com/apis/design/resource_names#full_resource_name. Example: `//library.googleapis.com/shelves/shelf1/books/book2`",
      ).optional(),
    }).describe("Data asset.").optional(),
    authentication: z.object({
      parameters: z.record(
        z.string(),
        z.object({
          boolValue: z.boolean().describe("A boolean parameter value.")
            .optional(),
          doubleValue: z.number().describe("A double parameter value.")
            .optional(),
          int32Value: z.number().int().describe("An int32 parameter value.")
            .optional(),
          secretValue: z.object({
            plaintext: z.unknown().describe("Input only. Secret as plaintext.")
              .optional(),
            secretType: z.unknown().describe(
              "Output only. Indicates type of secret. Can be used to check type of stored secret value even if it's `INPUT_ONLY`.",
            ).optional(),
          }).describe(
            "A secret parameter value. Allowed only for Authentication parameters.",
          ).optional(),
          stringValue: z.string().describe("A string parameter value.")
            .optional(),
        }),
      ).describe(
        "Optional. A map of name-value pairs for connector-specific parameters. These extra configuration parameters aren't standardized in the configuration sections. To update a single parameter value, call ConnectionService.UpdateConnection with `update_mask` set to `configuration.parameters.parameter_id`. If parameter_id doesn't fit the `[a-zA-Z0-9_]+` pattern, parameter_id should be escaped with backticks—for example, ``configuration.parameters.`parameter id` ``.",
      ).optional(),
      serviceAccount: z.string().describe(
        "Output only. Google-managed service account associated with this connection, e.g., `service-{project_number}@gcp-sa-bigqueryconnection.iam.gserviceaccount.com`. BigQuery jobs using this connection will act as `service_account` identity while connecting to the datasource.",
      ).optional(),
      usernamePassword: z.object({
        password: z.object({
          plaintext: z.string().describe("Input only. Secret as plaintext.")
            .optional(),
          secretType: z.enum(["SECRET_TYPE_UNSPECIFIED", "PLAINTEXT"]).describe(
            "Output only. Indicates type of secret. Can be used to check type of stored secret value even if it's `INPUT_ONLY`.",
          ).optional(),
        }).describe("Required. Password.").optional(),
        username: z.string().describe("Required. Username.").optional(),
      }).describe("Username/password authentication.").optional(),
    }).describe("Client authentication.").optional(),
    connectorId: z.string().describe(
      "Required. Immutable. The ID of the Connector these parameters are configured for.",
    ).optional(),
    endpoint: z.object({
      hostPort: z.string().describe(
        "Host and port in a format of `hostname:port` as defined in https://www.ietf.org/rfc/rfc3986.html#section-3.2.2 and https://www.ietf.org/rfc/rfc3986.html#section-3.2.3.",
      ).optional(),
    }).describe(
      "Specifies how to reach the remote system this connection is pointing to.",
    ).optional(),
    network: z.object({
      privateServiceConnect: z.object({
        networkAttachment: z.string().describe(
          "Required. Network Attachment name in the format of `projects/{project}/regions/{region}/networkAttachments/{networkattachment}`.",
        ).optional(),
      }).describe("Private Service Connect networking configuration.")
        .optional(),
    }).describe("Networking configuration.").optional(),
    parameters: z.record(
      z.string(),
      z.object({
        boolValue: z.boolean().describe("A boolean parameter value.")
          .optional(),
        doubleValue: z.number().describe("A double parameter value.")
          .optional(),
        int32Value: z.number().int().describe("An int32 parameter value.")
          .optional(),
        secretValue: z.object({
          plaintext: z.string().describe("Input only. Secret as plaintext.")
            .optional(),
          secretType: z.enum(["SECRET_TYPE_UNSPECIFIED", "PLAINTEXT"]).describe(
            "Output only. Indicates type of secret. Can be used to check type of stored secret value even if it's `INPUT_ONLY`.",
          ).optional(),
        }).describe(
          "A secret parameter value. Allowed only for Authentication parameters.",
        ).optional(),
        stringValue: z.string().describe("A string parameter value.")
          .optional(),
      }),
    ).describe(
      "Optional. A map of name-value pairs for connector-specific parameters. These extra configuration parameters aren't standardized in the configuration sections. To update a single parameter value, call ConnectionService.UpdateConnection with `update_mask` set to `configuration.parameters.parameter_id`. If parameter_id doesn't fit the `[a-zA-Z0-9_]+` pattern, parameter_id should be escaped with backticks—for example, ``configuration.parameters.`parameter id` ``.",
    ).optional(),
    tls: z.object({
      mode: z.enum([
        "MODE_UNSPECIFIED",
        "DISABLE",
        "ENCRYPT_VERIFY_NONE",
        "ENCRYPT_VERIFY_CA",
        "ENCRYPT_VERIFY_CA_AND_HOST",
      ]).describe("Optional. The mode of TLS configuration.").optional(),
      privatePki: z.object({
        trustedCertificatesPem: z.string().describe(
          "Optional. a PEM-encoded list of certificates to trust",
        ).optional(),
      }).describe("Optional. Private PKI.").optional(),
      webPki: z.object({}).describe("Optional. Web PKI.").optional(),
    }).describe("Optional. TLS configuration options.").optional(),
  }).describe("Optional. Connector configuration.").optional(),
  description: z.string().describe("User provided description.").optional(),
  friendlyName: z.string().describe(
    "User provided display name for the connection.",
  ).optional(),
  kmsKeyName: z.string().describe(
    "Optional. The Cloud KMS key that is used for credentials encryption. If omitted, internal Google owned encryption keys are used. Example: `projects/[kms_project_id]/locations/[region]/keyRings/[key_region]/cryptoKeys/[key]`",
  ).optional(),
  mcp: z.object({
    allowedTools: z.enum([
      "ALLOWED_TOOLS_UNSPECIFIED",
      "READ_ONLY_TOOLS",
      "ALL_TOOLS",
    ]).describe(
      "Optional. Specifies which tools on the remote MCP server can be called. If omitted or set to `ALLOWED_TOOLS_UNSPECIFIED`, defaults to `READ_ONLY_TOOLS`.",
    ).optional(),
    oauthConfig: z.object({
      authorizationUrl: z.string().describe(
        "Optional. The OAuth 2.0 authorization endpoint URL of the external identity provider (for example, `https://login.microsoftonline.com/{tenant}/oauth2/v2.0/authorize` or `https://github.com/login/oauth/authorize?allow_signup=true`), where users are directed to grant consent. This URL can include query parameters required or supported by the identity provider (for example, `?prompt=consent`, `?access_type=offline`, or `?allow_signup=true`). Required when connecting to a third-party service with `grant_type` set to `AUTHORIZATION_CODE`. Omit for Google (`*.googleapis.com`) services or when `grant_type` is `CLIENT_CREDENTIALS`. Unlike `consent_url` (which is an output-only, per-user link containing dynamic session parameters), this field is the static endpoint URL configured by the connection administrator.",
      ).optional(),
      clientId: z.string().describe(
        "Optional. The OAuth 2.0 client ID issued by the external identity provider when registering the OAuth application. Required when connecting to a third-party service (for both `AUTHORIZATION_CODE` and `CLIENT_CREDENTIALS` grant types). Omit for Google (`*.googleapis.com`) services.",
      ).optional(),
      clientSecret: z.string().describe(
        "Optional. Input only. The plaintext OAuth 2.0 client secret corresponding to `client_id`. This value is write-only: it is securely stored for token exchanges and is never returned in read responses (see `client_secret_set` to check whether a secret has been configured). Required for third-party services unless `client_secret_version` is specified instead. Mutually exclusive with `client_secret_version`.",
      ).optional(),
      clientSecretSet: z.boolean().describe(
        "Output only. Indicates whether a `client_secret` has been configured on this connection (since `client_secret` itself is input-only and omitted from read responses).",
      ).optional(),
      clientSecretVersion: z.string().describe(
        "Optional. The Secret Manager resource name of a secret version containing the OAuth 2.0 client secret corresponding to `client_id`. Format: `projects/{project}/secrets/{secret}/versions/{version}` Use this field instead of `client_secret` to manage and rotate the client secret in your own Secret Manager project. Mutually exclusive with `client_secret`.",
      ).optional(),
      consentUrl: z.string().describe(
        "Output only. The per-user OAuth 2.0 consent URL that the caller must visit in a browser to grant consent for this connection. This field is dynamically computed for the calling principal on `ConnectionService.GetConnection` and is not persisted on the connection. It is populated only when the connection's `grant_type` requires per-user consent.",
      ).optional(),
      grantType: z.enum([
        "GRANT_TYPE_UNSPECIFIED",
        "AUTHORIZATION_CODE",
        "CLIENT_CREDENTIALS",
      ]).describe(
        "Optional. The OAuth 2.0 grant type that determines how credentials are obtained and whose identity is presented to the remote service. If omitted or set to `GRANT_TYPE_UNSPECIFIED`, defaults to `AUTHORIZATION_CODE`.",
      ).optional(),
      redirectUrl: z.string().describe(
        "Output only. The OAuth 2.0 redirect URI (callback URL) generated by BigQuery for this connection. Populated when connecting to a third-party service with `grant_type` set to `AUTHORIZATION_CODE`. The connection administrator must register this URL as an allowed redirect URI in their third-party OAuth application settings so that the identity provider can redirect users back to Google Cloud after they grant consent via `consent_url`.",
      ).optional(),
      scopes: z.array(z.string()).describe(
        "Optional. The OAuth 2.0 scopes to request from the authorization server when obtaining credentials (for example, `https://www.googleapis.com/auth/drive.readonly`). When per-user consent is required, the user is prompted to grant the union of these scopes on the authorization server's consent screen.",
      ).optional(),
      tokenUrl: z.string().describe(
        "Optional. The OAuth 2.0 token endpoint URL of the external identity provider (for example, `https://login.microsoftonline.com/{tenant}/oauth2/v2.0/token`), used to exchange authorization codes or client credentials for access tokens. Required when connecting to a third-party service (for both `AUTHORIZATION_CODE` and `CLIENT_CREDENTIALS` grant types). Omit for Google (`*.googleapis.com`) services, which use Google's built-in OAuth endpoints automatically.",
      ).optional(),
    }).describe(
      "Optional. OAuth 2.0 configuration for authenticating to the remote MCP server.",
    ).optional(),
    serverUrl: z.string().describe(
      "Optional. The base URL of the remote MCP server, including the `https://` scheme, host, and optional path (for example, `https://example.googleapis.com/mcp`).",
    ).optional(),
  }).describe("Optional. Model Context Protocol (MCP) properties.").optional(),
  salesforceDataCloud: z.object({
    crossCloudCacheOptions: z.object({
      enabled: z.boolean().describe(
        "Optional. Whether cross-cloud caching is enabled. This only affects queries through BigQuery. If this value is `true`, read data and metadata are stored in a cache, which can increase performance and decrease network egress costs for cross-cloud queries. If this value is `false`, cross-cloud caching is disabled.",
      ).optional(),
    }).describe(
      "Optional. Configuration options for cross-cloud caching of data and metadata files.",
    ).optional(),
    identity: z.string().describe(
      "Output only. A unique Google-owned and Google-generated service account identity for the connection.",
    ).optional(),
    instanceUri: z.string().describe(
      "The URL to the user's Salesforce DataCloud instance.",
    ).optional(),
    tenantId: z.string().describe("The ID of the user's Salesforce tenant.")
      .optional(),
  }).describe(
    "Optional. Salesforce DataCloud properties. This field is intended for use only by Salesforce partner projects. This field contains properties for your Salesforce DataCloud connection.",
  ).optional(),
  spark: z.object({
    metastoreServiceConfig: z.object({
      metastoreService: z.string().describe(
        "Optional. Resource name of an existing Dataproc Metastore service. Example: * `projects/[project_id]/locations/[region]/services/[service_id]`",
      ).optional(),
    }).describe(
      "Optional. Dataproc Metastore Service configuration for the connection.",
    ).optional(),
    serviceAccountId: z.string().describe(
      "Output only. The account ID of the service created for the purpose of this connection. The service account does not have any permissions associated with it when it is created. After creation, customers delegate permissions to the service account. When the connection is used in the context of a stored procedure for Apache Spark in BigQuery, the service account is used to connect to the desired resources in Google Cloud. The account ID is in the form of: bqcx--@gcp-sa-bigquery-consp.iam.gserviceaccount.com",
    ).optional(),
    sparkHistoryServerConfig: z.object({
      dataprocCluster: z.string().describe(
        "Optional. Resource name of an existing Dataproc Cluster to act as a Spark History Server for the connection. Example: * `projects/[project_id]/regions/[region]/clusters/[cluster_name]`",
      ).optional(),
    }).describe(
      "Optional. Spark History Server configuration for the connection.",
    ).optional(),
  }).describe("Spark properties.").optional(),
  connectionId: z.string().describe(
    "Optional. Connection id that should be assigned to the created connection.",
  ).optional(),
  location: z.string().describe(
    "The location for this resource (e.g., 'us', 'us-central1', 'europe-west1')",
  ).optional(),
});

const StateSchema = z.object({
  aws: z.object({
    accessRole: z.object({
      iamRoleId: z.string(),
      identity: z.string(),
      serviceAccountId: z.string(),
    }).partial(),
    crossCloudCacheOptions: z.object({
      enabled: z.boolean(),
    }).partial(),
    serviceDirectoryService: z.string(),
  }).partial().optional(),
  azure: z.object({
    application: z.string(),
    clientId: z.string(),
    crossCloudCacheOptions: z.object({
      enabled: z.boolean(),
    }).partial(),
    customerTenantId: z.string(),
    federatedApplicationClientId: z.string(),
    identity: z.string(),
    objectId: z.string(),
    redirectUri: z.string(),
    serviceAccountId: z.string(),
    serviceDirectoryService: z.string(),
  }).partial().optional(),
  cloudResource: z.object({
    serviceAccountId: z.string(),
  }).partial().optional(),
  cloudSpanner: z.object({
    database: z.string(),
    databaseRole: z.string(),
    maxParallelism: z.number(),
    useDataBoost: z.boolean(),
    useParallelism: z.boolean(),
    useServerlessAnalytics: z.boolean(),
  }).partial().optional(),
  cloudSql: z.object({
    credential: z.object({
      password: z.string(),
      username: z.string(),
    }).partial(),
    database: z.string(),
    instanceId: z.string(),
    serviceAccountId: z.string(),
    type: z.string(),
  }).partial().optional(),
  configuration: z.object({
    asset: z.object({
      database: z.string(),
      googleCloudResource: z.string(),
    }).partial(),
    authentication: z.object({
      parameters: z.record(z.string(), z.unknown()),
      serviceAccount: z.string(),
      usernamePassword: z.object({
        password: z.object({
          plaintext: z.string(),
          secretType: z.string(),
        }).partial(),
        username: z.string(),
      }).partial(),
    }).partial(),
    connectorId: z.string(),
    endpoint: z.object({
      hostPort: z.string(),
    }).partial(),
    network: z.object({
      privateServiceConnect: z.object({
        networkAttachment: z.string(),
      }).partial(),
    }).partial(),
    parameters: z.record(z.string(), z.unknown()),
    tls: z.object({
      mode: z.string(),
      privatePki: z.object({
        trustedCertificatesPem: z.string(),
      }).partial(),
      webPki: z.object({}).partial(),
    }).partial(),
  }).partial().optional(),
  creationTime: z.string().optional(),
  description: z.string().optional(),
  friendlyName: z.string().optional(),
  hasCredential: z.boolean().optional(),
  kmsKeyName: z.string().optional(),
  lastModifiedTime: z.string().optional(),
  mcp: z.object({
    allowedTools: z.string(),
    oauthConfig: z.object({
      authorizationUrl: z.string(),
      clientId: z.string(),
      clientSecret: z.string(),
      clientSecretSet: z.boolean(),
      clientSecretVersion: z.string(),
      consentUrl: z.string(),
      grantType: z.string(),
      redirectUrl: z.string(),
      scopes: z.array(z.string()),
      tokenUrl: z.string(),
    }).partial(),
    serverUrl: z.string(),
  }).partial().optional(),
  name: z.string(),
  salesforceDataCloud: z.object({
    crossCloudCacheOptions: z.object({
      enabled: z.boolean(),
    }).partial(),
    identity: z.string(),
    instanceUri: z.string(),
    tenantId: z.string(),
  }).partial().optional(),
  spark: z.object({
    metastoreServiceConfig: z.object({
      metastoreService: z.string(),
    }).partial(),
    serviceAccountId: z.string(),
    sparkHistoryServerConfig: z.object({
      dataprocCluster: z.string(),
    }).partial(),
  }).partial().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessToken: z.string().meta({ sensitive: true }).optional(),
  credentialsJson: z.string().meta({ sensitive: true }).optional(),
  project: z.string().optional(),
  scopes: z.string().optional(),
  quotaProject: z.string().optional(),
  apiEndpoint: z.string().optional(),
  aws: z.object({
    accessRole: z.object({
      iamRoleId: z.string().describe(
        "The user’s AWS IAM Role that trusts the Google-owned AWS IAM user Connection.",
      ).optional(),
      identity: z.string().describe(
        "A unique Google-owned and Google-generated identity for the Connection. This identity will be used to access the user's AWS IAM Role.",
      ).optional(),
      serviceAccountId: z.string().describe(
        "Output only. The email address of the Google-owned service account that represents the connection's identity. Grant IAM roles to this service account, for example, to let the connection resolve the Service Directory service in `AwsProperties.service_directory_service`.",
      ).optional(),
    }).describe(
      "Authentication using Google owned service account to assume into customer's AWS IAM Role.",
    ).optional(),
    crossCloudCacheOptions: z.object({
      enabled: z.boolean().describe(
        "Optional. Whether cross-cloud caching is enabled. This only affects queries through BigQuery. If this value is `true`, read data and metadata are stored in a cache, which can increase performance and decrease network egress costs for cross-cloud queries. If this value is `false`, cross-cloud caching is disabled.",
      ).optional(),
    }).describe(
      "Optional. Configuration options for cross-cloud caching of data and metadata files.",
    ).optional(),
    serviceDirectoryService: z.string().describe(
      "Optional. The Service Directory resource name for routing traffic to AWS over a private network connection through Cross-Cloud Interconnect, in the format `projects/{project_id}/locations/{location}/namespaces/{namespace_id}/services/{service_id}`.",
    ).optional(),
  }).describe("Amazon Web Services (AWS) properties.").optional(),
  azure: z.object({
    application: z.string().describe(
      "Output only. The name of the Azure Active Directory Application.",
    ).optional(),
    clientId: z.string().describe(
      "Output only. The client id of the Azure Active Directory Application.",
    ).optional(),
    crossCloudCacheOptions: z.object({
      enabled: z.boolean().describe(
        "Optional. Whether cross-cloud caching is enabled. This only affects queries through BigQuery. If this value is `true`, read data and metadata are stored in a cache, which can increase performance and decrease network egress costs for cross-cloud queries. If this value is `false`, cross-cloud caching is disabled.",
      ).optional(),
    }).describe(
      "Optional. Configuration options for cross-cloud caching of data and metadata files.",
    ).optional(),
    customerTenantId: z.string().describe(
      "The id of customer's directory that host the data.",
    ).optional(),
    federatedApplicationClientId: z.string().describe(
      "The client ID of the user's Azure Active Directory Application used for a federated connection.",
    ).optional(),
    identity: z.string().describe(
      "Output only. A unique Google-owned and Google-generated identity for the Connection. This identity will be used to access the user's Azure Active Directory Application.",
    ).optional(),
    objectId: z.string().describe(
      "Output only. The object id of the Azure Active Directory Application.",
    ).optional(),
    redirectUri: z.string().describe(
      "The URL user will be redirected to after granting consent during connection setup.",
    ).optional(),
    serviceAccountId: z.string().describe(
      "Output only. The email address of the Google-owned service account that represents the connection's identity. Grant IAM roles to this service account, for example, to let the connection resolve the Service Directory service in `AzureProperties.service_directory_service`.",
    ).optional(),
    serviceDirectoryService: z.string().describe(
      "Optional. The service directory resource name for routing traffic over a private network connection through Cross-Cloud Interconnect, in the format `projects/{project_id}/locations/{location}/namespaces/{namespace_id}/services/{service_id}`.",
    ).optional(),
  }).describe("Azure properties.").optional(),
  cloudResource: z.object({
    serviceAccountId: z.string().describe(
      "Output only. The account ID of the service created for the purpose of this connection. The service account does not have any permissions associated with it when it is created. After creation, customers delegate permissions to the service account. When the connection is used in the context of an operation in BigQuery, the service account will be used to connect to the desired resources in GCP. The account ID is in the form of: @gcp-sa-bigquery-cloudresource.iam.gserviceaccount.com",
    ).optional(),
  }).describe("Cloud Resource properties.").optional(),
  cloudSpanner: z.object({
    database: z.string().describe(
      "Cloud Spanner database in the form `project/instance/database'",
    ).optional(),
    databaseRole: z.string().describe(
      "Optional. Cloud Spanner database role for fine-grained access control. The Cloud Spanner admin should have provisioned the database role with appropriate permissions, such as `SELECT` and `INSERT`. Other users should only use roles provided by their Cloud Spanner admins. For more details, see [About fine-grained access control] (https://cloud.google.com/spanner/docs/fgac-about). REQUIRES: The database role name must start with a letter, and can only contain letters, numbers, and underscores.",
    ).optional(),
    maxParallelism: z.number().int().describe(
      "Allows setting max parallelism per query when executing on Spanner independent compute resources. If unspecified, default values of parallelism are chosen that are dependent on the Cloud Spanner instance configuration. REQUIRES: `use_parallelism` must be set. REQUIRES: `use_data_boost` must be set.",
    ).optional(),
    useDataBoost: z.boolean().describe(
      "If set, the request will be executed via Spanner independent compute resources. REQUIRES: `use_parallelism` must be set.",
    ).optional(),
    useParallelism: z.boolean().describe(
      "If parallelism should be used when reading from Cloud Spanner",
    ).optional(),
    useServerlessAnalytics: z.boolean().describe(
      "Deprecated: prefer use_data_boost instead. If the serverless analytics service should be used to read data from Cloud Spanner. Note: `use_parallelism` must be set when using serverless analytics.",
    ).optional(),
  }).describe("Cloud Spanner properties.").optional(),
  cloudSql: z.object({
    credential: z.object({
      password: z.string().describe("The password for the credential.")
        .optional(),
      username: z.string().describe("The username for the credential.")
        .optional(),
    }).describe("Input only. Cloud SQL credential.").optional(),
    database: z.string().describe("Database name.").optional(),
    instanceId: z.string().describe(
      "Cloud SQL instance ID in the form `project:location:instance`.",
    ).optional(),
    serviceAccountId: z.string().describe(
      "Output only. The account ID of the service used for the purpose of this connection. When the connection is used in the context of an operation in BigQuery, this service account will serve as the identity being used for connecting to the CloudSQL instance specified in this connection.",
    ).optional(),
    type: z.enum(["DATABASE_TYPE_UNSPECIFIED", "POSTGRES", "MYSQL"]).describe(
      "Type of the Cloud SQL database.",
    ).optional(),
  }).describe("Cloud SQL properties.").optional(),
  configuration: z.object({
    asset: z.object({
      database: z.string().describe("Name of the database.").optional(),
      googleCloudResource: z.string().describe(
        "Full Google Cloud resource name - https://cloud.google.com/apis/design/resource_names#full_resource_name. Example: `//library.googleapis.com/shelves/shelf1/books/book2`",
      ).optional(),
    }).describe("Data asset.").optional(),
    authentication: z.object({
      parameters: z.record(
        z.string(),
        z.object({
          boolValue: z.boolean().describe("A boolean parameter value.")
            .optional(),
          doubleValue: z.number().describe("A double parameter value.")
            .optional(),
          int32Value: z.number().int().describe("An int32 parameter value.")
            .optional(),
          secretValue: z.object({
            plaintext: z.unknown().describe("Input only. Secret as plaintext.")
              .optional(),
            secretType: z.unknown().describe(
              "Output only. Indicates type of secret. Can be used to check type of stored secret value even if it's `INPUT_ONLY`.",
            ).optional(),
          }).describe(
            "A secret parameter value. Allowed only for Authentication parameters.",
          ).optional(),
          stringValue: z.string().describe("A string parameter value.")
            .optional(),
        }),
      ).describe(
        "Optional. A map of name-value pairs for connector-specific parameters. These extra configuration parameters aren't standardized in the configuration sections. To update a single parameter value, call ConnectionService.UpdateConnection with `update_mask` set to `configuration.parameters.parameter_id`. If parameter_id doesn't fit the `[a-zA-Z0-9_]+` pattern, parameter_id should be escaped with backticks—for example, ``configuration.parameters.`parameter id` ``.",
      ).optional(),
      serviceAccount: z.string().describe(
        "Output only. Google-managed service account associated with this connection, e.g., `service-{project_number}@gcp-sa-bigqueryconnection.iam.gserviceaccount.com`. BigQuery jobs using this connection will act as `service_account` identity while connecting to the datasource.",
      ).optional(),
      usernamePassword: z.object({
        password: z.object({
          plaintext: z.string().describe("Input only. Secret as plaintext.")
            .optional(),
          secretType: z.enum(["SECRET_TYPE_UNSPECIFIED", "PLAINTEXT"]).describe(
            "Output only. Indicates type of secret. Can be used to check type of stored secret value even if it's `INPUT_ONLY`.",
          ).optional(),
        }).describe("Required. Password.").optional(),
        username: z.string().describe("Required. Username.").optional(),
      }).describe("Username/password authentication.").optional(),
    }).describe("Client authentication.").optional(),
    connectorId: z.string().describe(
      "Required. Immutable. The ID of the Connector these parameters are configured for.",
    ).optional(),
    endpoint: z.object({
      hostPort: z.string().describe(
        "Host and port in a format of `hostname:port` as defined in https://www.ietf.org/rfc/rfc3986.html#section-3.2.2 and https://www.ietf.org/rfc/rfc3986.html#section-3.2.3.",
      ).optional(),
    }).describe(
      "Specifies how to reach the remote system this connection is pointing to.",
    ).optional(),
    network: z.object({
      privateServiceConnect: z.object({
        networkAttachment: z.string().describe(
          "Required. Network Attachment name in the format of `projects/{project}/regions/{region}/networkAttachments/{networkattachment}`.",
        ).optional(),
      }).describe("Private Service Connect networking configuration.")
        .optional(),
    }).describe("Networking configuration.").optional(),
    parameters: z.record(
      z.string(),
      z.object({
        boolValue: z.boolean().describe("A boolean parameter value.")
          .optional(),
        doubleValue: z.number().describe("A double parameter value.")
          .optional(),
        int32Value: z.number().int().describe("An int32 parameter value.")
          .optional(),
        secretValue: z.object({
          plaintext: z.string().describe("Input only. Secret as plaintext.")
            .optional(),
          secretType: z.enum(["SECRET_TYPE_UNSPECIFIED", "PLAINTEXT"]).describe(
            "Output only. Indicates type of secret. Can be used to check type of stored secret value even if it's `INPUT_ONLY`.",
          ).optional(),
        }).describe(
          "A secret parameter value. Allowed only for Authentication parameters.",
        ).optional(),
        stringValue: z.string().describe("A string parameter value.")
          .optional(),
      }),
    ).describe(
      "Optional. A map of name-value pairs for connector-specific parameters. These extra configuration parameters aren't standardized in the configuration sections. To update a single parameter value, call ConnectionService.UpdateConnection with `update_mask` set to `configuration.parameters.parameter_id`. If parameter_id doesn't fit the `[a-zA-Z0-9_]+` pattern, parameter_id should be escaped with backticks—for example, ``configuration.parameters.`parameter id` ``.",
    ).optional(),
    tls: z.object({
      mode: z.enum([
        "MODE_UNSPECIFIED",
        "DISABLE",
        "ENCRYPT_VERIFY_NONE",
        "ENCRYPT_VERIFY_CA",
        "ENCRYPT_VERIFY_CA_AND_HOST",
      ]).describe("Optional. The mode of TLS configuration.").optional(),
      privatePki: z.object({
        trustedCertificatesPem: z.string().describe(
          "Optional. a PEM-encoded list of certificates to trust",
        ).optional(),
      }).describe("Optional. Private PKI.").optional(),
      webPki: z.object({}).describe("Optional. Web PKI.").optional(),
    }).describe("Optional. TLS configuration options.").optional(),
  }).describe("Optional. Connector configuration.").optional(),
  description: z.string().describe("User provided description.").optional(),
  friendlyName: z.string().describe(
    "User provided display name for the connection.",
  ).optional(),
  kmsKeyName: z.string().describe(
    "Optional. The Cloud KMS key that is used for credentials encryption. If omitted, internal Google owned encryption keys are used. Example: `projects/[kms_project_id]/locations/[region]/keyRings/[key_region]/cryptoKeys/[key]`",
  ).optional(),
  mcp: z.object({
    allowedTools: z.enum([
      "ALLOWED_TOOLS_UNSPECIFIED",
      "READ_ONLY_TOOLS",
      "ALL_TOOLS",
    ]).describe(
      "Optional. Specifies which tools on the remote MCP server can be called. If omitted or set to `ALLOWED_TOOLS_UNSPECIFIED`, defaults to `READ_ONLY_TOOLS`.",
    ).optional(),
    oauthConfig: z.object({
      authorizationUrl: z.string().describe(
        "Optional. The OAuth 2.0 authorization endpoint URL of the external identity provider (for example, `https://login.microsoftonline.com/{tenant}/oauth2/v2.0/authorize` or `https://github.com/login/oauth/authorize?allow_signup=true`), where users are directed to grant consent. This URL can include query parameters required or supported by the identity provider (for example, `?prompt=consent`, `?access_type=offline`, or `?allow_signup=true`). Required when connecting to a third-party service with `grant_type` set to `AUTHORIZATION_CODE`. Omit for Google (`*.googleapis.com`) services or when `grant_type` is `CLIENT_CREDENTIALS`. Unlike `consent_url` (which is an output-only, per-user link containing dynamic session parameters), this field is the static endpoint URL configured by the connection administrator.",
      ).optional(),
      clientId: z.string().describe(
        "Optional. The OAuth 2.0 client ID issued by the external identity provider when registering the OAuth application. Required when connecting to a third-party service (for both `AUTHORIZATION_CODE` and `CLIENT_CREDENTIALS` grant types). Omit for Google (`*.googleapis.com`) services.",
      ).optional(),
      clientSecret: z.string().describe(
        "Optional. Input only. The plaintext OAuth 2.0 client secret corresponding to `client_id`. This value is write-only: it is securely stored for token exchanges and is never returned in read responses (see `client_secret_set` to check whether a secret has been configured). Required for third-party services unless `client_secret_version` is specified instead. Mutually exclusive with `client_secret_version`.",
      ).optional(),
      clientSecretSet: z.boolean().describe(
        "Output only. Indicates whether a `client_secret` has been configured on this connection (since `client_secret` itself is input-only and omitted from read responses).",
      ).optional(),
      clientSecretVersion: z.string().describe(
        "Optional. The Secret Manager resource name of a secret version containing the OAuth 2.0 client secret corresponding to `client_id`. Format: `projects/{project}/secrets/{secret}/versions/{version}` Use this field instead of `client_secret` to manage and rotate the client secret in your own Secret Manager project. Mutually exclusive with `client_secret`.",
      ).optional(),
      consentUrl: z.string().describe(
        "Output only. The per-user OAuth 2.0 consent URL that the caller must visit in a browser to grant consent for this connection. This field is dynamically computed for the calling principal on `ConnectionService.GetConnection` and is not persisted on the connection. It is populated only when the connection's `grant_type` requires per-user consent.",
      ).optional(),
      grantType: z.enum([
        "GRANT_TYPE_UNSPECIFIED",
        "AUTHORIZATION_CODE",
        "CLIENT_CREDENTIALS",
      ]).describe(
        "Optional. The OAuth 2.0 grant type that determines how credentials are obtained and whose identity is presented to the remote service. If omitted or set to `GRANT_TYPE_UNSPECIFIED`, defaults to `AUTHORIZATION_CODE`.",
      ).optional(),
      redirectUrl: z.string().describe(
        "Output only. The OAuth 2.0 redirect URI (callback URL) generated by BigQuery for this connection. Populated when connecting to a third-party service with `grant_type` set to `AUTHORIZATION_CODE`. The connection administrator must register this URL as an allowed redirect URI in their third-party OAuth application settings so that the identity provider can redirect users back to Google Cloud after they grant consent via `consent_url`.",
      ).optional(),
      scopes: z.array(z.string()).describe(
        "Optional. The OAuth 2.0 scopes to request from the authorization server when obtaining credentials (for example, `https://www.googleapis.com/auth/drive.readonly`). When per-user consent is required, the user is prompted to grant the union of these scopes on the authorization server's consent screen.",
      ).optional(),
      tokenUrl: z.string().describe(
        "Optional. The OAuth 2.0 token endpoint URL of the external identity provider (for example, `https://login.microsoftonline.com/{tenant}/oauth2/v2.0/token`), used to exchange authorization codes or client credentials for access tokens. Required when connecting to a third-party service (for both `AUTHORIZATION_CODE` and `CLIENT_CREDENTIALS` grant types). Omit for Google (`*.googleapis.com`) services, which use Google's built-in OAuth endpoints automatically.",
      ).optional(),
    }).describe(
      "Optional. OAuth 2.0 configuration for authenticating to the remote MCP server.",
    ).optional(),
    serverUrl: z.string().describe(
      "Optional. The base URL of the remote MCP server, including the `https://` scheme, host, and optional path (for example, `https://example.googleapis.com/mcp`).",
    ).optional(),
  }).describe("Optional. Model Context Protocol (MCP) properties.").optional(),
  salesforceDataCloud: z.object({
    crossCloudCacheOptions: z.object({
      enabled: z.boolean().describe(
        "Optional. Whether cross-cloud caching is enabled. This only affects queries through BigQuery. If this value is `true`, read data and metadata are stored in a cache, which can increase performance and decrease network egress costs for cross-cloud queries. If this value is `false`, cross-cloud caching is disabled.",
      ).optional(),
    }).describe(
      "Optional. Configuration options for cross-cloud caching of data and metadata files.",
    ).optional(),
    identity: z.string().describe(
      "Output only. A unique Google-owned and Google-generated service account identity for the connection.",
    ).optional(),
    instanceUri: z.string().describe(
      "The URL to the user's Salesforce DataCloud instance.",
    ).optional(),
    tenantId: z.string().describe("The ID of the user's Salesforce tenant.")
      .optional(),
  }).describe(
    "Optional. Salesforce DataCloud properties. This field is intended for use only by Salesforce partner projects. This field contains properties for your Salesforce DataCloud connection.",
  ).optional(),
  spark: z.object({
    metastoreServiceConfig: z.object({
      metastoreService: z.string().describe(
        "Optional. Resource name of an existing Dataproc Metastore service. Example: * `projects/[project_id]/locations/[region]/services/[service_id]`",
      ).optional(),
    }).describe(
      "Optional. Dataproc Metastore Service configuration for the connection.",
    ).optional(),
    serviceAccountId: z.string().describe(
      "Output only. The account ID of the service created for the purpose of this connection. The service account does not have any permissions associated with it when it is created. After creation, customers delegate permissions to the service account. When the connection is used in the context of a stored procedure for Apache Spark in BigQuery, the service account is used to connect to the desired resources in Google Cloud. The account ID is in the form of: bqcx--@gcp-sa-bigquery-consp.iam.gserviceaccount.com",
    ).optional(),
    sparkHistoryServerConfig: z.object({
      dataprocCluster: z.string().describe(
        "Optional. Resource name of an existing Dataproc Cluster to act as a Spark History Server for the connection. Example: * `projects/[project_id]/regions/[region]/clusters/[cluster_name]`",
      ).optional(),
    }).describe(
      "Optional. Spark History Server configuration for the connection.",
    ).optional(),
  }).describe("Spark properties.").optional(),
  connectionId: z.string().describe(
    "Optional. Connection id that should be assigned to the created connection.",
  ).optional(),
  location: z.string().describe(
    "The location for this resource (e.g., 'us', 'us-central1', 'europe-west1')",
  ).optional(),
});

const _credentialKeys = new Set([
  "accessToken",
  "credentialsJson",
  "project",
  "scopes",
  "quotaProject",
  "apiEndpoint",
]);

function _buildGcpCredentials(
  g: Record<string, unknown>,
): ExplicitGcpCredentials {
  return {
    accessToken: g.accessToken as string | undefined,
    credentialsJson: g.credentialsJson as string | undefined,
    project: g.project as string | undefined,
    scopes: typeof g.scopes === "string"
      ? g.scopes.split(",").map((s: string) => s.trim())
      : undefined,
    quotaProject: g.quotaProject as string | undefined,
  };
}

/** Swamp extension model for Google Cloud BigQuery Connection Connections. Registered at `@swamp/gcp/bigqueryconnection/connections`. */
export const model = {
  type: "@swamp/gcp/bigqueryconnection/connections",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.04.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.02.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.03.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.03.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.03.3",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.19.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.19.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.21.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.21.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.24.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.25.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.07.1",
      description: "Added: accessToken, credentialsJson, project",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.16.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.17.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.17.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.18.1",
      description: "Added: scopes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.18.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.19.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.20.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.20.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.21.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.21.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.21.3",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.24.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.29.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.12.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.28.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.28.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.29.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.06.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.08.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.10.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.09.1",
      description: "Added: mcp",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  inputsSchema: InputsSchema,
  resources: {
    state: {
      description:
        "Configuration parameters to establish connection with an external data source...",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a connections",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        params["parent"] = `projects/${projectId}/locations/${
          String(g["location"] ?? "")
        }`;
        const body: Record<string, unknown> = {};
        if (g["aws"] !== undefined) body["aws"] = g["aws"];
        if (g["azure"] !== undefined) body["azure"] = g["azure"];
        if (g["cloudResource"] !== undefined) {
          body["cloudResource"] = g["cloudResource"];
        }
        if (g["cloudSpanner"] !== undefined) {
          body["cloudSpanner"] = g["cloudSpanner"];
        }
        if (g["cloudSql"] !== undefined) body["cloudSql"] = g["cloudSql"];
        if (g["configuration"] !== undefined) {
          body["configuration"] = g["configuration"];
        }
        if (g["description"] !== undefined) {
          body["description"] = g["description"];
        }
        if (g["friendlyName"] !== undefined) {
          body["friendlyName"] = g["friendlyName"];
        }
        if (g["kmsKeyName"] !== undefined) body["kmsKeyName"] = g["kmsKeyName"];
        if (g["mcp"] !== undefined) body["mcp"] = g["mcp"];
        if (g["salesforceDataCloud"] !== undefined) {
          body["salesforceDataCloud"] = g["salesforceDataCloud"];
        }
        if (g["spark"] !== undefined) body["spark"] = g["spark"];
        if (g["connectionId"] !== undefined) {
          params["connectionId"] = String(g["connectionId"]);
        }
        if (g["name"] !== undefined) {
          params["name"] = buildResourceName(
            `projects/${projectId}/locations/${String(g["location"] ?? "")}`,
            String(g["name"]),
          );
        }
        const result = await createResource(
          baseUrl,
          INSERT_CONFIG,
          params,
          body,
          GET_CONFIG,
          undefined,
          undefined,
          credentials,
        ) as StateData;
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a connections",
      arguments: z.object({
        identifier: z.string().describe("The name of the connections"),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        params["name"] = buildResourceName(
          `projects/${projectId}/locations/${String(g["location"] ?? "")}`,
          args.identifier,
        );
        const result = await readResource(
          baseUrl,
          GET_CONFIG,
          params,
          credentials,
        ) as StateData;
        const instanceName = (g.name?.toString() ?? args.identifier).replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    update: {
      description: "Update connections attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific connections by name (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const instanceName =
          (g.name?.toString() ?? args.identifier ?? "current").replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error(
            "No existing state found - run create, get, or list first",
          );
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const params: Record<string, string> = { project: projectId };
        const existingName = existing["name"]?.toString();
        if (existingName && existingName.includes("/")) {
          params["name"] = existingName;
        } else {
          params["name"] = buildResourceName(
            `projects/${projectId}/locations/${String(g["location"] ?? "")}`,
            existingName ?? g["name"]?.toString() ?? "",
          );
        }
        const body: Record<string, unknown> = {};
        if (g["aws"] !== undefined) body["aws"] = g["aws"];
        if (g["azure"] !== undefined) body["azure"] = g["azure"];
        if (g["cloudResource"] !== undefined) {
          body["cloudResource"] = g["cloudResource"];
        }
        if (g["cloudSpanner"] !== undefined) {
          body["cloudSpanner"] = g["cloudSpanner"];
        }
        if (g["cloudSql"] !== undefined) body["cloudSql"] = g["cloudSql"];
        if (g["configuration"] !== undefined) {
          body["configuration"] = g["configuration"];
        }
        if (g["description"] !== undefined) {
          body["description"] = g["description"];
        }
        if (g["friendlyName"] !== undefined) {
          body["friendlyName"] = g["friendlyName"];
        }
        if (g["kmsKeyName"] !== undefined) body["kmsKeyName"] = g["kmsKeyName"];
        if (g["mcp"] !== undefined) body["mcp"] = g["mcp"];
        if (g["salesforceDataCloud"] !== undefined) {
          body["salesforceDataCloud"] = g["salesforceDataCloud"];
        }
        if (g["spark"] !== undefined) body["spark"] = g["spark"];
        const updateMaskKeys = Object.keys(body);
        if (updateMaskKeys.length > 0) {
          params["updateMask"] = updateMaskKeys.join(",");
        }
        for (const key of Object.keys(existing)) {
          if (
            key === "fingerprint" || key === "labelFingerprint" ||
            key === "etag" || key.endsWith("Fingerprint")
          ) {
            body[key] = existing[key];
          }
        }
        const result = await updateResource(
          baseUrl,
          PATCH_CONFIG,
          params,
          body,
          GET_CONFIG,
          undefined,
          credentials,
        ) as StateData;
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    delete: {
      description: "Delete the connections",
      arguments: z.object({
        identifier: z.string().describe("The name of the connections"),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        params["name"] = buildResourceName(
          `projects/${projectId}/locations/${String(g["location"] ?? "")}`,
          args.identifier,
        );
        const { existed } = await deleteResource(
          baseUrl,
          DELETE_CONFIG,
          params,
          credentials,
        );
        const instanceName = (g.name?.toString() ?? args.identifier).replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(context, {
          config: DELETE_CONFIG,
          params,
          idPaths: { "name": ["name"] },
          instanceName,
        }, {
          identifier: args.identifier,
          existed,
          status: existed ? "deleted" : "not_found",
          deletedAt: new Date().toISOString(),
        });
      },
    },
    sync: {
      description: "Sync connections state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific connections by name (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const instanceName =
          (g.name?.toString() ?? args.identifier ?? "current").replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error(
            "No existing state found - run create, get, or list first",
          );
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        try {
          const params: Record<string, string> = { project: projectId };
          const existingName = existing.name?.toString();
          if (existingName && existingName.includes("/")) {
            params["name"] = existingName;
          } else {
            const shortName = existingName ?? g["name"]?.toString();
            if (!shortName) throw new Error("No identifier found");
            params["name"] = buildResourceName(
              `projects/${projectId}/locations/${String(g["location"] ?? "")}`,
              shortName,
            );
          }
          const result = await readResource(
            baseUrl,
            GET_CONFIG,
            params,
            credentials,
          ) as StateData;
          const handle = await context.writeResource(
            "state",
            instanceName,
            result,
          );
          return { dataHandles: [handle] };
        } catch (error: unknown) {
          if (isResourceNotFoundError(error)) {
            const handle = await context.writeResource("state", instanceName, {
              status: "not_found",
              syncedAt: new Date().toISOString(),
            });
            return { dataHandles: [handle] };
          }
          throw error;
        }
      },
    },
    list: {
      description: "List connections resources",
      arguments: z.object({
        pageSize: z.number().describe("Required. Page size.").optional(),
        maxPages: z.number().describe(
          "Maximum number of pages to fetch (default: 10)",
        ).optional(),
      }),
      execute: async (args: Record<string, unknown>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        params["parent"] = `projects/${projectId}/locations/${
          String(g["location"] ?? "")
        }`;
        if (args["pageSize"] !== undefined) {
          params["pageSize"] = String(args["pageSize"]);
        }
        const { items, nextPageToken } = await listResources(
          baseUrl,
          LIST_CONFIG,
          params,
          "connections",
          (args.maxPages as number | undefined) ?? 10,
          credentials,
        );
        const dataHandles = [];
        for (let i = 0; i < items.length; i++) {
          const item = items[i] as StateData;
          const instanceName = (item.name?.toString() ?? String(i)).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
          const handle = await context.writeResource(
            "state",
            instanceName,
            item,
          );
          dataHandles.push(handle);
        }
        return { dataHandles, result: { count: items.length, nextPageToken } };
      },
    },
    get_iam_policy: {
      description: "get iam policy",
      arguments: z.object({
        options: z.any().optional(),
      }),
      execute: async (args: Record<string, unknown>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          (g.name?.toString() ?? "current").replace(/[\/\\]/g, "_").replace(
            /\.\./g,
            "_",
          ).replace(/\0/g, ""),
        );
        if (!content) {
          throw new Error("No existing state found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        params["resource"] = existing["name"]?.toString() ??
          g["name"]?.toString() ?? "";
        const body: Record<string, unknown> = {};
        if (args["options"] !== undefined) body["options"] = args["options"];
        const result = await createResource(
          baseUrl,
          {
            "id":
              "bigqueryconnection.projects.locations.connections.getIamPolicy",
            "path": "v1/{+resource}:getIamPolicy",
            "httpMethod": "POST",
            "parameterOrder": ["resource"],
            "parameters": {
              "resource": { "location": "path", "required": true },
            },
          },
          params,
          body,
          undefined,
          undefined,
          undefined,
          credentials,
        );
        return { result };
      },
    },
    set_iam_policy: {
      description: "set iam policy",
      arguments: z.object({
        policy: z.any().optional(),
        updateMask: z.any().optional(),
      }),
      execute: async (args: Record<string, unknown>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          (g.name?.toString() ?? "current").replace(/[\/\\]/g, "_").replace(
            /\.\./g,
            "_",
          ).replace(/\0/g, ""),
        );
        if (!content) {
          throw new Error("No existing state found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        params["resource"] = existing["name"]?.toString() ??
          g["name"]?.toString() ?? "";
        const body: Record<string, unknown> = {};
        if (args["policy"] !== undefined) body["policy"] = args["policy"];
        if (args["updateMask"] !== undefined) {
          body["updateMask"] = args["updateMask"];
        }
        const result = await createResource(
          baseUrl,
          {
            "id":
              "bigqueryconnection.projects.locations.connections.setIamPolicy",
            "path": "v1/{+resource}:setIamPolicy",
            "httpMethod": "POST",
            "parameterOrder": ["resource"],
            "parameters": {
              "resource": { "location": "path", "required": true },
            },
          },
          params,
          body,
          undefined,
          undefined,
          undefined,
          credentials,
        );
        return { result };
      },
    },
    test_iam_permissions: {
      description: "test iam permissions",
      arguments: z.object({
        permissions: z.any().optional(),
      }),
      execute: async (args: Record<string, unknown>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          (g.name?.toString() ?? "current").replace(/[\/\\]/g, "_").replace(
            /\.\./g,
            "_",
          ).replace(/\0/g, ""),
        );
        if (!content) {
          throw new Error("No existing state found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        params["resource"] = existing["name"]?.toString() ??
          g["name"]?.toString() ?? "";
        const body: Record<string, unknown> = {};
        if (args["permissions"] !== undefined) {
          body["permissions"] = args["permissions"];
        }
        const result = await createResource(
          baseUrl,
          {
            "id":
              "bigqueryconnection.projects.locations.connections.testIamPermissions",
            "path": "v1/{+resource}:testIamPermissions",
            "httpMethod": "POST",
            "parameterOrder": ["resource"],
            "parameters": {
              "resource": { "location": "path", "required": true },
            },
          },
          params,
          body,
          undefined,
          undefined,
          undefined,
          credentials,
        );
        return { result };
      },
    },
  },
};
