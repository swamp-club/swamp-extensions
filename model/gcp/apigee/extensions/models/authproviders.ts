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

// Auto-generated extension model for @swamp/gcp/apigee/authproviders
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud Apigee AuthProviders.
 *
 * A named configuration for one IdP (ingress) or one backend token service (egress).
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
  return `${parent}/authProviders/${shortName}`;
}

const BASE_URL = "https://apigee.googleapis.com/";

const GET_CONFIG = {
  "id": "apigee.projects.locations.authProviders.get",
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
  "id": "apigee.projects.locations.authProviders.create",
  "path": "v1/{+parent}/authProviders",
  "httpMethod": "POST",
  "parameterOrder": [
    "parent",
  ],
  "parameters": {
    "authProviderId": {
      "location": "query",
    },
    "parent": {
      "location": "path",
      "required": true,
    },
  },
} as const;

const PATCH_CONFIG = {
  "id": "apigee.projects.locations.authProviders.patch",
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
  "id": "apigee.projects.locations.authProviders.delete",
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
  "id": "apigee.projects.locations.authProviders.list",
  "path": "v1/{+parent}/authProviders",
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
  awsIamConfig: z.object({
    audience: z.string().describe(
      "Optional. The Google ID token's `aud`. Defaults to `sts.amazonaws.com`.",
    ).optional(),
    authModel: z.enum([
      "AUTH_MODEL_UNSPECIFIED",
      "WORKLOAD_IDENTITY_FEDERATION",
    ]).describe("Required. How Apigee obtains AWS credentials.").optional(),
    gcpServiceAccount: z.string().describe(
      "Optional. Overrides the AuthProvider's `google_identity` for this step.",
    ).optional(),
    region: z.string().describe(
      "Required. AWS region, for example `us-east-1`.",
    ).optional(),
    roleArn: z.string().describe(
      "Required. The IAM role to assume, for example `arn:aws:iam::123456789012:role/ApigeeBedrockCallerRole`.",
    ).optional(),
    service: z.string().describe(
      "Required. SigV4 service name, for example `bedrock` or `s3`.",
    ).optional(),
  }).describe("Configuration for `AWS_IAM`.").optional(),
  caching: z.object({
    keyStrategy: z.enum([
      "KEY_STRATEGY_UNSPECIFIED",
      "PER_PROVIDER_AND_SCOPE",
      "SUBJECT_AND_AUDIENCE",
    ]).describe("Optional. How cache entries are keyed.").optional(),
    preemptiveRefreshDisabled: z.boolean().describe(
      "Optional. Disables background refresh of credentials before they expire. Defaults to false, so preemptive refresh is enabled.",
    ).optional(),
    refreshThresholdPercent: z.number().int().describe(
      "Optional. Machine-to-machine credentials: refresh at this percentage of their lifetime. Unset applies the default 80.",
    ).optional(),
    ttlBuffer: z.string().describe(
      "Optional. User-delegated credentials: refresh this long before they expire. Defaults to 60s.",
    ).optional(),
  }).describe("Optional. Egress only. How runtimes cache the credential.")
    .optional(),
  clientCredentialsConfig: z.object({
    clientAuth: z.object({
      audience: z.string().describe(
        "Optional. `WORKLOAD_IDENTITY_FEDERATION` only. The Google ID token's `aud`. Defaults to `api://AzureADTokenExchange`, the Microsoft Entra ID value, so the default is meaningful only for `ENTRA_OBO`. With `TOKEN_EXCHANGE` or `CLIENT_CREDENTIALS`, set `audience` explicitly.",
      ).optional(),
      caCertificates: z.array(z.string()).describe(
        "Optional. PEM CA certificates trusted for the token endpoint, in addition to public roots.",
      ).optional(),
      clientId: z.string().describe("Required. The OAuth client ID.")
        .optional(),
      clientSecret: z.string().describe(
        "Optional. Required for `CLIENT_SECRET_*`. Format: `projects/*/secrets/*/versions/*`.",
      ).optional(),
      gcpServiceAccount: z.string().describe(
        "Optional. Overrides the AuthProvider's `google_identity` for this step.",
      ).optional(),
      method: z.enum([
        "METHOD_UNSPECIFIED",
        "CLIENT_SECRET_BASIC",
        "CLIENT_SECRET_POST",
        "PRIVATE_KEY_JWT",
        "TLS_CLIENT_AUTH",
        "WORKLOAD_IDENTITY_FEDERATION",
      ]).describe("Required. The client authentication method.").optional(),
      signingKey: z.object({
        algorithm: z.enum(["ALGORITHM_UNSPECIFIED", "RS256", "ES256", "PS256"])
          .describe(
            "Required. The JWS signing algorithm. Must match the key version.",
          ).optional(),
        kmsKeyVersion: z.string().describe(
          "Required. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.",
        ).optional(),
        x5tS256: z.string().describe(
          "Optional. SHA-256 certificate thumbprint, sent as the JWS `x5t#S256` header. Required by Microsoft Entra ID.",
        ).optional(),
      }).describe("Optional. Required for `PRIVATE_KEY_JWT`.").optional(),
      tlsClientCertificate: z.string().describe(
        "Optional. Required for `TLS_CLIENT_AUTH`. Secret version holding the PEM certificate chain.",
      ).optional(),
      tlsClientKey: z.string().describe(
        "Optional. Required for `TLS_CLIENT_AUTH`. Secret version holding the PEM private key.",
      ).optional(),
    }).describe("Required. How Apigee authenticates to the token endpoint.")
      .optional(),
    tokenEndpoint: z.string().describe(
      "Required. The token endpoint URL. Must be HTTPS.",
    ).optional(),
  }).describe("Configuration for `CLIENT_CREDENTIALS`.").optional(),
  defaultScopes: z.array(z.string()).describe(
    "Optional. Egress only. OAuth scopes requested when the binding names none.",
  ).optional(),
  delivery: z.object({
    incomingAuthHeaderPreserved: z.boolean().describe(
      "Optional. Whether the caller's inbound `Authorization` header is kept on the outbound request. Defaults to false, so the header is stripped, which enforces the MCP no-token-passthrough rule.",
    ).optional(),
    parameter: z.string().describe(
      "Optional. Name of the header, query parameter or cookie. Defaults to `Authorization`.",
    ).optional(),
    prefix: z.string().describe(
      "Optional. Value prefix. Unset applies the default `Bearer ` for `HEADER`; an explicit empty string sends the credential with no prefix.",
    ).optional(),
    type: z.enum(["TYPE_UNSPECIFIED", "HEADER", "QUERY_PARAM", "COOKIE"])
      .describe("Optional. Where the credential goes.").optional(),
  }).describe(
    "Optional. Egress only. How the credential is written onto the outbound request.",
  ).optional(),
  description: z.string().describe(
    "Optional. Description, at most 1024 characters.",
  ).optional(),
  displayName: z.string().describe(
    "Optional. Human-readable name, at most 63 characters.",
  ).optional(),
  entraOboConfig: z.object({
    clientAuth: z.object({
      audience: z.string().describe(
        "Optional. `WORKLOAD_IDENTITY_FEDERATION` only. The Google ID token's `aud`. Defaults to `api://AzureADTokenExchange`, the Microsoft Entra ID value, so the default is meaningful only for `ENTRA_OBO`. With `TOKEN_EXCHANGE` or `CLIENT_CREDENTIALS`, set `audience` explicitly.",
      ).optional(),
      caCertificates: z.array(z.string()).describe(
        "Optional. PEM CA certificates trusted for the token endpoint, in addition to public roots.",
      ).optional(),
      clientId: z.string().describe("Required. The OAuth client ID.")
        .optional(),
      clientSecret: z.string().describe(
        "Optional. Required for `CLIENT_SECRET_*`. Format: `projects/*/secrets/*/versions/*`.",
      ).optional(),
      gcpServiceAccount: z.string().describe(
        "Optional. Overrides the AuthProvider's `google_identity` for this step.",
      ).optional(),
      method: z.enum([
        "METHOD_UNSPECIFIED",
        "CLIENT_SECRET_BASIC",
        "CLIENT_SECRET_POST",
        "PRIVATE_KEY_JWT",
        "TLS_CLIENT_AUTH",
        "WORKLOAD_IDENTITY_FEDERATION",
      ]).describe("Required. The client authentication method.").optional(),
      signingKey: z.object({
        algorithm: z.enum(["ALGORITHM_UNSPECIFIED", "RS256", "ES256", "PS256"])
          .describe(
            "Required. The JWS signing algorithm. Must match the key version.",
          ).optional(),
        kmsKeyVersion: z.string().describe(
          "Required. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.",
        ).optional(),
        x5tS256: z.string().describe(
          "Optional. SHA-256 certificate thumbprint, sent as the JWS `x5t#S256` header. Required by Microsoft Entra ID.",
        ).optional(),
      }).describe("Optional. Required for `PRIVATE_KEY_JWT`.").optional(),
      tlsClientCertificate: z.string().describe(
        "Optional. Required for `TLS_CLIENT_AUTH`. Secret version holding the PEM certificate chain.",
      ).optional(),
      tlsClientKey: z.string().describe(
        "Optional. Required for `TLS_CLIENT_AUTH`. Secret version holding the PEM private key.",
      ).optional(),
    }).describe(
      "Required. How Apigee authenticates to Entra ID. One of `CLIENT_SECRET_POST`, `PRIVATE_KEY_JWT` or `WORKLOAD_IDENTITY_FEDERATION`.",
    ).optional(),
    tenantId: z.string().describe(
      "Required. The Microsoft Entra directory (tenant) ID.",
    ).optional(),
    tokenEndpoint: z.string().describe(
      "Optional. The token endpoint URL. Defaults to `https://login.microsoftonline.com/{tenant_id}/oauth2/v2.0/token`.",
    ).optional(),
  }).describe("Configuration for `ENTRA_OBO`.").optional(),
  gatewayServiceAccount: z.object({}).describe(
    "Present to use the deployment service account of the proxy or shared flow that holds the binding. A shared flow never falls back to the calling proxy's service account.",
  ).optional(),
  gcpServiceAccount: z.string().describe(
    "Email of a service account that the runtime acts as.",
  ).optional(),
  jwtBearerAssertionConfig: z.object({
    audience: z.string().describe("Required. The assertion's `aud`.")
      .optional(),
    clientAuth: z.object({
      audience: z.string().describe(
        "Optional. `WORKLOAD_IDENTITY_FEDERATION` only. The Google ID token's `aud`. Defaults to `api://AzureADTokenExchange`, the Microsoft Entra ID value, so the default is meaningful only for `ENTRA_OBO`. With `TOKEN_EXCHANGE` or `CLIENT_CREDENTIALS`, set `audience` explicitly.",
      ).optional(),
      caCertificates: z.array(z.string()).describe(
        "Optional. PEM CA certificates trusted for the token endpoint, in addition to public roots.",
      ).optional(),
      clientId: z.string().describe("Required. The OAuth client ID.")
        .optional(),
      clientSecret: z.string().describe(
        "Optional. Required for `CLIENT_SECRET_*`. Format: `projects/*/secrets/*/versions/*`.",
      ).optional(),
      gcpServiceAccount: z.string().describe(
        "Optional. Overrides the AuthProvider's `google_identity` for this step.",
      ).optional(),
      method: z.enum([
        "METHOD_UNSPECIFIED",
        "CLIENT_SECRET_BASIC",
        "CLIENT_SECRET_POST",
        "PRIVATE_KEY_JWT",
        "TLS_CLIENT_AUTH",
        "WORKLOAD_IDENTITY_FEDERATION",
      ]).describe("Required. The client authentication method.").optional(),
      signingKey: z.object({
        algorithm: z.enum(["ALGORITHM_UNSPECIFIED", "RS256", "ES256", "PS256"])
          .describe(
            "Required. The JWS signing algorithm. Must match the key version.",
          ).optional(),
        kmsKeyVersion: z.string().describe(
          "Required. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.",
        ).optional(),
        x5tS256: z.string().describe(
          "Optional. SHA-256 certificate thumbprint, sent as the JWS `x5t#S256` header. Required by Microsoft Entra ID.",
        ).optional(),
      }).describe("Optional. Required for `PRIVATE_KEY_JWT`.").optional(),
      tlsClientCertificate: z.string().describe(
        "Optional. Required for `TLS_CLIENT_AUTH`. Secret version holding the PEM certificate chain.",
      ).optional(),
      tlsClientKey: z.string().describe(
        "Optional. Required for `TLS_CLIENT_AUTH`. Secret version holding the PEM private key.",
      ).optional(),
    }).describe(
      "Optional. How Apigee authenticates to the token endpoint, for token endpoints that require client authentication alongside the assertion.",
    ).optional(),
    issuer: z.string().describe(
      "Required. The assertion's `iss`, usually the backend's client ID.",
    ).optional(),
    signingKey: z.object({
      algorithm: z.enum(["ALGORITHM_UNSPECIFIED", "RS256", "ES256", "PS256"])
        .describe(
          "Required. The JWS signing algorithm. Must match the key version.",
        ).optional(),
      kmsKeyVersion: z.string().describe(
        "Required. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.",
      ).optional(),
      x5tS256: z.string().describe(
        "Optional. SHA-256 certificate thumbprint, sent as the JWS `x5t#S256` header. Required by Microsoft Entra ID.",
      ).optional(),
    }).describe("Required. The Cloud KMS key that signs the assertion.")
      .optional(),
    staticSubject: z.string().describe(
      "Optional. Required for `STATIC_SERVICE_USER`; rejected otherwise.",
    ).optional(),
    subjectMapping: z.object({
      fallbackClaims: z.array(z.string()).describe(
        "Optional. Claims tried in order when `source_claim` is absent.",
      ).optional(),
      requestParam: z.string().describe(
        "Optional. If set, the mapped subject is also sent in this request parameter, for example `requested_subject`.",
      ).optional(),
      sourceClaim: z.string().describe(
        "Required. A claim verified at ingress, for example `email`.",
      ).optional(),
      subjectTokenType: z.string().describe(
        "Optional. RFC 8693 `subject_token_type`. Defaults to `urn:ietf:params:oauth:token-type:jwt`.",
      ).optional(),
      transform: z.object({
        pattern: z.string().describe("Optional. `REGEX` only. RE2 pattern.")
          .optional(),
        replacement: z.string().describe(
          "Optional. `REGEX` only. Replacement string.",
        ).optional(),
        templateValue: z.string().describe(
          "Optional. `TEMPLATE` only, for example `{claim}@salesforce.corp.com`.",
        ).optional(),
        type: z.enum(["TYPE_UNSPECIFIED", "NONE", "TEMPLATE", "REGEX"])
          .describe("Required. The rewrite type.").optional(),
      }).describe("Optional. Optional rewrite of the selected value.")
        .optional(),
    }).describe("Optional. Required for `DYNAMIC_USER`; rejected otherwise.")
      .optional(),
    subjectStrategy: z.enum([
      "SUBJECT_STRATEGY_UNSPECIFIED",
      "DYNAMIC_USER",
      "STATIC_SERVICE_USER",
    ]).describe("Required. Where the assertion's `sub` comes from.").optional(),
    tokenEndpoint: z.string().describe(
      "Required. The token endpoint URL. Must be HTTPS.",
    ).optional(),
  }).describe("Configuration for `JWT_BEARER_ASSERTION`.").optional(),
  name: z.string().describe(
    "Identifier. Format: `projects/{project}/locations/{location}/authProviders/{auth_provider}`.",
  ).optional(),
  oidcVerifierConfig: z.object({
    apiKeyBinding: z.object({
      contextHydrationEnabled: z.boolean().describe(
        "Optional. If true, loads the app and its approved API Products into the request context.",
      ).optional(),
      sourceClaim: z.string().describe(
        "Optional. Top-level claim name to read. If unset (recommended), the value mapped by `claim_mappings.client_id` is used.",
      ).optional(),
      targetField: z.enum(["TARGET_FIELD_UNSPECIFIED", "APIGEE_CONSUMER_KEY"])
        .describe("Required. The Apigee field to match.").optional(),
    }).describe(
      "Optional. If set, resolves the caller's app (Developer App or AppGroup app) from a token claim (the app-centric model). If unset, API Products match through `identityBindings` (the app-less model).",
    ).optional(),
    claimMappings: z.object({
      clientId: z.string().describe(
        "Optional. Claim holding the OAuth client ID, for example `cid`, `client_id`, `azp` or `appid`. Populates `identity.clientId`.",
      ).optional(),
      custom: z.record(z.string(), z.string()).describe(
        "Optional. Populates `identity.custom.` for each entry.",
      ).optional(),
      displayName: z.string().describe(
        "Optional. Populates `identity.displayName`.",
      ).optional(),
      groups: z.string().describe(
        "Optional. Populates `identity.groups`, normalized to a list of at most 1,000 strings.",
      ).optional(),
      principal: z.string().describe(
        "Required. Claim holding the caller's stable ID, for example `sub` or `oid`. Never email. Populates `identity.principal`.",
      ).optional(),
      scopes: z.string().describe(
        "Optional. Populates `identity.scopes`. If unset, `scope` then `scp` is used.",
      ).optional(),
      team: z.string().describe(
        "Optional. Populates `identity.team`, which AX records as `identity_team`.",
      ).optional(),
    }).describe("Required. Maps IdP claims to `identity.*` flow variables.")
      .optional(),
    clockSkew: z.string().describe(
      "Optional. Allowed clock skew for `exp`, `nbf` and `iat`. Defaults to 60s; at most 300s.",
    ).optional(),
    discoveryUri: z.string().describe(
      "Required. URL of the IdP's OIDC discovery document. Must be HTTPS.",
    ).optional(),
    expectedAudiences: z.array(z.string()).describe(
      "Optional. Accepted `aud` values, at most 20. A proxy can override them with ``.",
    ).optional(),
    requiredIssuers: z.array(z.string()).describe(
      "Required. Accepted `iss` values.",
    ).optional(),
  }).describe("Configuration for `OIDC_VERIFIER`.").optional(),
  staticSecretConfig: z.object({
    secretVersion: z.string().describe(
      "Required. The Secret Manager secret version holding the API key or token. Format: `projects/*/secrets/*/versions/*`. `versions/latest` is polled for rotation.",
    ).optional(),
  }).describe("Configuration for `STATIC_SECRET`.").optional(),
  tokenExchangeConfig: z.object({
    actorServiceAccount: z.string().describe(
      "Optional. `DELEGATION` only. Service account for the actor token. Overrides the AuthProvider's `google_identity`.",
    ).optional(),
    clientAuth: z.object({
      audience: z.string().describe(
        "Optional. `WORKLOAD_IDENTITY_FEDERATION` only. The Google ID token's `aud`. Defaults to `api://AzureADTokenExchange`, the Microsoft Entra ID value, so the default is meaningful only for `ENTRA_OBO`. With `TOKEN_EXCHANGE` or `CLIENT_CREDENTIALS`, set `audience` explicitly.",
      ).optional(),
      caCertificates: z.array(z.string()).describe(
        "Optional. PEM CA certificates trusted for the token endpoint, in addition to public roots.",
      ).optional(),
      clientId: z.string().describe("Required. The OAuth client ID.")
        .optional(),
      clientSecret: z.string().describe(
        "Optional. Required for `CLIENT_SECRET_*`. Format: `projects/*/secrets/*/versions/*`.",
      ).optional(),
      gcpServiceAccount: z.string().describe(
        "Optional. Overrides the AuthProvider's `google_identity` for this step.",
      ).optional(),
      method: z.enum([
        "METHOD_UNSPECIFIED",
        "CLIENT_SECRET_BASIC",
        "CLIENT_SECRET_POST",
        "PRIVATE_KEY_JWT",
        "TLS_CLIENT_AUTH",
        "WORKLOAD_IDENTITY_FEDERATION",
      ]).describe("Required. The client authentication method.").optional(),
      signingKey: z.object({
        algorithm: z.enum(["ALGORITHM_UNSPECIFIED", "RS256", "ES256", "PS256"])
          .describe(
            "Required. The JWS signing algorithm. Must match the key version.",
          ).optional(),
        kmsKeyVersion: z.string().describe(
          "Required. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.",
        ).optional(),
        x5tS256: z.string().describe(
          "Optional. SHA-256 certificate thumbprint, sent as the JWS `x5t#S256` header. Required by Microsoft Entra ID.",
        ).optional(),
      }).describe("Optional. Required for `PRIVATE_KEY_JWT`.").optional(),
      tlsClientCertificate: z.string().describe(
        "Optional. Required for `TLS_CLIENT_AUTH`. Secret version holding the PEM certificate chain.",
      ).optional(),
      tlsClientKey: z.string().describe(
        "Optional. Required for `TLS_CLIENT_AUTH`. Secret version holding the PEM private key.",
      ).optional(),
    }).describe("Required. How Apigee authenticates to the token endpoint.")
      .optional(),
    delegationMode: z.enum([
      "DELEGATION_MODE_UNSPECIFIED",
      "IMPERSONATION",
      "DELEGATION",
    ]).describe("Required. Delegation or impersonation.").optional(),
    exchangeProtocol: z.enum(["EXCHANGE_PROTOCOL_UNSPECIFIED", "RFC8693"])
      .describe("Optional. The exchange protocol.").optional(),
    requestedTokenType: z.string().describe(
      "Optional. RFC 8693 `requested_token_type`. Defaults to `urn:ietf:params:oauth:token-type:access_token`.",
    ).optional(),
    subjectMapping: z.object({
      fallbackClaims: z.array(z.string()).describe(
        "Optional. Claims tried in order when `source_claim` is absent.",
      ).optional(),
      requestParam: z.string().describe(
        "Optional. If set, the mapped subject is also sent in this request parameter, for example `requested_subject`.",
      ).optional(),
      sourceClaim: z.string().describe(
        "Required. A claim verified at ingress, for example `email`.",
      ).optional(),
      subjectTokenType: z.string().describe(
        "Optional. RFC 8693 `subject_token_type`. Defaults to `urn:ietf:params:oauth:token-type:jwt`.",
      ).optional(),
      transform: z.object({
        pattern: z.string().describe("Optional. `REGEX` only. RE2 pattern.")
          .optional(),
        replacement: z.string().describe(
          "Optional. `REGEX` only. Replacement string.",
        ).optional(),
        templateValue: z.string().describe(
          "Optional. `TEMPLATE` only, for example `{claim}@salesforce.corp.com`.",
        ).optional(),
        type: z.enum(["TYPE_UNSPECIFIED", "NONE", "TEMPLATE", "REGEX"])
          .describe("Required. The rewrite type.").optional(),
      }).describe("Optional. Optional rewrite of the selected value.")
        .optional(),
    }).describe(
      "Required. How the user's subject is derived from the verified caller token.",
    ).optional(),
    targetAudience: z.string().describe(
      "Optional. RFC 8693 `audience` parameter.",
    ).optional(),
    targetResources: z.array(z.string()).describe(
      "Optional. RFC 8693 / RFC 8707 `resource` parameters.",
    ).optional(),
    tokenEndpoint: z.string().describe(
      "Required. The token endpoint URL. Must be HTTPS.",
    ).optional(),
  }).describe("Configuration for `TOKEN_EXCHANGE`.").optional(),
  authProviderId: z.string().describe(
    "Required. The ID to use for the AuthProvider, which becomes the final component of its resource name. Must be 1-63 characters, start with a lowercase letter, end with a lowercase letter or digit, and contain only lowercase letters, digits and hyphens.",
  ).optional(),
  location: z.string().describe(
    "The location for this resource (e.g., 'us', 'us-central1', 'europe-west1')",
  ).optional(),
});

const StateSchema = z.object({
  awsIamConfig: z.object({
    audience: z.string(),
    authModel: z.string(),
    gcpServiceAccount: z.string(),
    region: z.string(),
    roleArn: z.string(),
    service: z.string(),
  }).partial().optional(),
  caching: z.object({
    keyStrategy: z.string(),
    preemptiveRefreshDisabled: z.boolean(),
    refreshThresholdPercent: z.number(),
    ttlBuffer: z.string(),
  }).partial().optional(),
  clientCredentialsConfig: z.object({
    clientAuth: z.object({
      audience: z.string(),
      caCertificates: z.array(z.string()),
      clientId: z.string(),
      clientSecret: z.string(),
      gcpServiceAccount: z.string(),
      method: z.string(),
      signingKey: z.object({
        algorithm: z.string(),
        kmsKeyVersion: z.string(),
        x5tS256: z.string(),
      }).partial(),
      tlsClientCertificate: z.string(),
      tlsClientKey: z.string(),
    }).partial(),
    tokenEndpoint: z.string(),
  }).partial().optional(),
  createTime: z.string().optional(),
  defaultScopes: z.array(z.string()).optional(),
  delivery: z.object({
    incomingAuthHeaderPreserved: z.boolean(),
    parameter: z.string(),
    prefix: z.string(),
    type: z.string(),
  }).partial().optional(),
  description: z.string().optional(),
  displayName: z.string().optional(),
  entraOboConfig: z.object({
    clientAuth: z.object({
      audience: z.string(),
      caCertificates: z.array(z.string()),
      clientId: z.string(),
      clientSecret: z.string(),
      gcpServiceAccount: z.string(),
      method: z.string(),
      signingKey: z.object({
        algorithm: z.string(),
        kmsKeyVersion: z.string(),
        x5tS256: z.string(),
      }).partial(),
      tlsClientCertificate: z.string(),
      tlsClientKey: z.string(),
    }).partial(),
    tenantId: z.string(),
    tokenEndpoint: z.string(),
  }).partial().optional(),
  gatewayServiceAccount: z.object({}).partial().optional(),
  gcpServiceAccount: z.string().optional(),
  jwtBearerAssertionConfig: z.object({
    audience: z.string(),
    clientAuth: z.object({
      audience: z.string(),
      caCertificates: z.array(z.string()),
      clientId: z.string(),
      clientSecret: z.string(),
      gcpServiceAccount: z.string(),
      method: z.string(),
      signingKey: z.object({
        algorithm: z.string(),
        kmsKeyVersion: z.string(),
        x5tS256: z.string(),
      }).partial(),
      tlsClientCertificate: z.string(),
      tlsClientKey: z.string(),
    }).partial(),
    issuer: z.string(),
    signingKey: z.object({
      algorithm: z.string(),
      kmsKeyVersion: z.string(),
      x5tS256: z.string(),
    }).partial(),
    staticSubject: z.string(),
    subjectMapping: z.object({
      fallbackClaims: z.array(z.string()),
      requestParam: z.string(),
      sourceClaim: z.string(),
      subjectTokenType: z.string(),
      transform: z.object({
        pattern: z.string(),
        replacement: z.string(),
        templateValue: z.string(),
        type: z.string(),
      }).partial(),
    }).partial(),
    subjectStrategy: z.string(),
    tokenEndpoint: z.string(),
  }).partial().optional(),
  name: z.string(),
  oidcVerifierConfig: z.object({
    apiKeyBinding: z.object({
      contextHydrationEnabled: z.boolean(),
      sourceClaim: z.string(),
      targetField: z.string(),
    }).partial(),
    claimMappings: z.object({
      clientId: z.string(),
      custom: z.record(z.string(), z.unknown()),
      displayName: z.string(),
      groups: z.string(),
      principal: z.string(),
      scopes: z.string(),
      team: z.string(),
    }).partial(),
    clockSkew: z.string(),
    discoveryUri: z.string(),
    expectedAudiences: z.array(z.string()),
    requiredIssuers: z.array(z.string()),
  }).partial().optional(),
  staticSecretConfig: z.object({
    secretVersion: z.string(),
  }).partial().optional(),
  tokenExchangeConfig: z.object({
    actorServiceAccount: z.string(),
    clientAuth: z.object({
      audience: z.string(),
      caCertificates: z.array(z.string()),
      clientId: z.string(),
      clientSecret: z.string(),
      gcpServiceAccount: z.string(),
      method: z.string(),
      signingKey: z.object({
        algorithm: z.string(),
        kmsKeyVersion: z.string(),
        x5tS256: z.string(),
      }).partial(),
      tlsClientCertificate: z.string(),
      tlsClientKey: z.string(),
    }).partial(),
    delegationMode: z.string(),
    exchangeProtocol: z.string(),
    requestedTokenType: z.string(),
    subjectMapping: z.object({
      fallbackClaims: z.array(z.string()),
      requestParam: z.string(),
      sourceClaim: z.string(),
      subjectTokenType: z.string(),
      transform: z.object({
        pattern: z.string(),
        replacement: z.string(),
        templateValue: z.string(),
        type: z.string(),
      }).partial(),
    }).partial(),
    targetAudience: z.string(),
    targetResources: z.array(z.string()),
    tokenEndpoint: z.string(),
  }).partial().optional(),
  updateTime: z.string().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).optional(),
  credentialsJson: z.string().meta({ sensitive: true }).optional(),
  project: z.string().optional(),
  scopes: z.string().optional(),
  quotaProject: z.string().optional(),
  apiEndpoint: z.string().optional(),
  awsIamConfig: z.object({
    audience: z.string().describe(
      "Optional. The Google ID token's `aud`. Defaults to `sts.amazonaws.com`.",
    ).optional(),
    authModel: z.enum([
      "AUTH_MODEL_UNSPECIFIED",
      "WORKLOAD_IDENTITY_FEDERATION",
    ]).describe("Required. How Apigee obtains AWS credentials.").optional(),
    gcpServiceAccount: z.string().describe(
      "Optional. Overrides the AuthProvider's `google_identity` for this step.",
    ).optional(),
    region: z.string().describe(
      "Required. AWS region, for example `us-east-1`.",
    ).optional(),
    roleArn: z.string().describe(
      "Required. The IAM role to assume, for example `arn:aws:iam::123456789012:role/ApigeeBedrockCallerRole`.",
    ).optional(),
    service: z.string().describe(
      "Required. SigV4 service name, for example `bedrock` or `s3`.",
    ).optional(),
  }).describe("Configuration for `AWS_IAM`.").optional(),
  caching: z.object({
    keyStrategy: z.enum([
      "KEY_STRATEGY_UNSPECIFIED",
      "PER_PROVIDER_AND_SCOPE",
      "SUBJECT_AND_AUDIENCE",
    ]).describe("Optional. How cache entries are keyed.").optional(),
    preemptiveRefreshDisabled: z.boolean().describe(
      "Optional. Disables background refresh of credentials before they expire. Defaults to false, so preemptive refresh is enabled.",
    ).optional(),
    refreshThresholdPercent: z.number().int().describe(
      "Optional. Machine-to-machine credentials: refresh at this percentage of their lifetime. Unset applies the default 80.",
    ).optional(),
    ttlBuffer: z.string().describe(
      "Optional. User-delegated credentials: refresh this long before they expire. Defaults to 60s.",
    ).optional(),
  }).describe("Optional. Egress only. How runtimes cache the credential.")
    .optional(),
  clientCredentialsConfig: z.object({
    clientAuth: z.object({
      audience: z.string().describe(
        "Optional. `WORKLOAD_IDENTITY_FEDERATION` only. The Google ID token's `aud`. Defaults to `api://AzureADTokenExchange`, the Microsoft Entra ID value, so the default is meaningful only for `ENTRA_OBO`. With `TOKEN_EXCHANGE` or `CLIENT_CREDENTIALS`, set `audience` explicitly.",
      ).optional(),
      caCertificates: z.array(z.string()).describe(
        "Optional. PEM CA certificates trusted for the token endpoint, in addition to public roots.",
      ).optional(),
      clientId: z.string().describe("Required. The OAuth client ID.")
        .optional(),
      clientSecret: z.string().describe(
        "Optional. Required for `CLIENT_SECRET_*`. Format: `projects/*/secrets/*/versions/*`.",
      ).optional(),
      gcpServiceAccount: z.string().describe(
        "Optional. Overrides the AuthProvider's `google_identity` for this step.",
      ).optional(),
      method: z.enum([
        "METHOD_UNSPECIFIED",
        "CLIENT_SECRET_BASIC",
        "CLIENT_SECRET_POST",
        "PRIVATE_KEY_JWT",
        "TLS_CLIENT_AUTH",
        "WORKLOAD_IDENTITY_FEDERATION",
      ]).describe("Required. The client authentication method.").optional(),
      signingKey: z.object({
        algorithm: z.enum(["ALGORITHM_UNSPECIFIED", "RS256", "ES256", "PS256"])
          .describe(
            "Required. The JWS signing algorithm. Must match the key version.",
          ).optional(),
        kmsKeyVersion: z.string().describe(
          "Required. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.",
        ).optional(),
        x5tS256: z.string().describe(
          "Optional. SHA-256 certificate thumbprint, sent as the JWS `x5t#S256` header. Required by Microsoft Entra ID.",
        ).optional(),
      }).describe("Optional. Required for `PRIVATE_KEY_JWT`.").optional(),
      tlsClientCertificate: z.string().describe(
        "Optional. Required for `TLS_CLIENT_AUTH`. Secret version holding the PEM certificate chain.",
      ).optional(),
      tlsClientKey: z.string().describe(
        "Optional. Required for `TLS_CLIENT_AUTH`. Secret version holding the PEM private key.",
      ).optional(),
    }).describe("Required. How Apigee authenticates to the token endpoint.")
      .optional(),
    tokenEndpoint: z.string().describe(
      "Required. The token endpoint URL. Must be HTTPS.",
    ).optional(),
  }).describe("Configuration for `CLIENT_CREDENTIALS`.").optional(),
  defaultScopes: z.array(z.string()).describe(
    "Optional. Egress only. OAuth scopes requested when the binding names none.",
  ).optional(),
  delivery: z.object({
    incomingAuthHeaderPreserved: z.boolean().describe(
      "Optional. Whether the caller's inbound `Authorization` header is kept on the outbound request. Defaults to false, so the header is stripped, which enforces the MCP no-token-passthrough rule.",
    ).optional(),
    parameter: z.string().describe(
      "Optional. Name of the header, query parameter or cookie. Defaults to `Authorization`.",
    ).optional(),
    prefix: z.string().describe(
      "Optional. Value prefix. Unset applies the default `Bearer ` for `HEADER`; an explicit empty string sends the credential with no prefix.",
    ).optional(),
    type: z.enum(["TYPE_UNSPECIFIED", "HEADER", "QUERY_PARAM", "COOKIE"])
      .describe("Optional. Where the credential goes.").optional(),
  }).describe(
    "Optional. Egress only. How the credential is written onto the outbound request.",
  ).optional(),
  description: z.string().describe(
    "Optional. Description, at most 1024 characters.",
  ).optional(),
  displayName: z.string().describe(
    "Optional. Human-readable name, at most 63 characters.",
  ).optional(),
  entraOboConfig: z.object({
    clientAuth: z.object({
      audience: z.string().describe(
        "Optional. `WORKLOAD_IDENTITY_FEDERATION` only. The Google ID token's `aud`. Defaults to `api://AzureADTokenExchange`, the Microsoft Entra ID value, so the default is meaningful only for `ENTRA_OBO`. With `TOKEN_EXCHANGE` or `CLIENT_CREDENTIALS`, set `audience` explicitly.",
      ).optional(),
      caCertificates: z.array(z.string()).describe(
        "Optional. PEM CA certificates trusted for the token endpoint, in addition to public roots.",
      ).optional(),
      clientId: z.string().describe("Required. The OAuth client ID.")
        .optional(),
      clientSecret: z.string().describe(
        "Optional. Required for `CLIENT_SECRET_*`. Format: `projects/*/secrets/*/versions/*`.",
      ).optional(),
      gcpServiceAccount: z.string().describe(
        "Optional. Overrides the AuthProvider's `google_identity` for this step.",
      ).optional(),
      method: z.enum([
        "METHOD_UNSPECIFIED",
        "CLIENT_SECRET_BASIC",
        "CLIENT_SECRET_POST",
        "PRIVATE_KEY_JWT",
        "TLS_CLIENT_AUTH",
        "WORKLOAD_IDENTITY_FEDERATION",
      ]).describe("Required. The client authentication method.").optional(),
      signingKey: z.object({
        algorithm: z.enum(["ALGORITHM_UNSPECIFIED", "RS256", "ES256", "PS256"])
          .describe(
            "Required. The JWS signing algorithm. Must match the key version.",
          ).optional(),
        kmsKeyVersion: z.string().describe(
          "Required. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.",
        ).optional(),
        x5tS256: z.string().describe(
          "Optional. SHA-256 certificate thumbprint, sent as the JWS `x5t#S256` header. Required by Microsoft Entra ID.",
        ).optional(),
      }).describe("Optional. Required for `PRIVATE_KEY_JWT`.").optional(),
      tlsClientCertificate: z.string().describe(
        "Optional. Required for `TLS_CLIENT_AUTH`. Secret version holding the PEM certificate chain.",
      ).optional(),
      tlsClientKey: z.string().describe(
        "Optional. Required for `TLS_CLIENT_AUTH`. Secret version holding the PEM private key.",
      ).optional(),
    }).describe(
      "Required. How Apigee authenticates to Entra ID. One of `CLIENT_SECRET_POST`, `PRIVATE_KEY_JWT` or `WORKLOAD_IDENTITY_FEDERATION`.",
    ).optional(),
    tenantId: z.string().describe(
      "Required. The Microsoft Entra directory (tenant) ID.",
    ).optional(),
    tokenEndpoint: z.string().describe(
      "Optional. The token endpoint URL. Defaults to `https://login.microsoftonline.com/{tenant_id}/oauth2/v2.0/token`.",
    ).optional(),
  }).describe("Configuration for `ENTRA_OBO`.").optional(),
  gatewayServiceAccount: z.object({}).describe(
    "Present to use the deployment service account of the proxy or shared flow that holds the binding. A shared flow never falls back to the calling proxy's service account.",
  ).optional(),
  gcpServiceAccount: z.string().describe(
    "Email of a service account that the runtime acts as.",
  ).optional(),
  jwtBearerAssertionConfig: z.object({
    audience: z.string().describe("Required. The assertion's `aud`.")
      .optional(),
    clientAuth: z.object({
      audience: z.string().describe(
        "Optional. `WORKLOAD_IDENTITY_FEDERATION` only. The Google ID token's `aud`. Defaults to `api://AzureADTokenExchange`, the Microsoft Entra ID value, so the default is meaningful only for `ENTRA_OBO`. With `TOKEN_EXCHANGE` or `CLIENT_CREDENTIALS`, set `audience` explicitly.",
      ).optional(),
      caCertificates: z.array(z.string()).describe(
        "Optional. PEM CA certificates trusted for the token endpoint, in addition to public roots.",
      ).optional(),
      clientId: z.string().describe("Required. The OAuth client ID.")
        .optional(),
      clientSecret: z.string().describe(
        "Optional. Required for `CLIENT_SECRET_*`. Format: `projects/*/secrets/*/versions/*`.",
      ).optional(),
      gcpServiceAccount: z.string().describe(
        "Optional. Overrides the AuthProvider's `google_identity` for this step.",
      ).optional(),
      method: z.enum([
        "METHOD_UNSPECIFIED",
        "CLIENT_SECRET_BASIC",
        "CLIENT_SECRET_POST",
        "PRIVATE_KEY_JWT",
        "TLS_CLIENT_AUTH",
        "WORKLOAD_IDENTITY_FEDERATION",
      ]).describe("Required. The client authentication method.").optional(),
      signingKey: z.object({
        algorithm: z.enum(["ALGORITHM_UNSPECIFIED", "RS256", "ES256", "PS256"])
          .describe(
            "Required. The JWS signing algorithm. Must match the key version.",
          ).optional(),
        kmsKeyVersion: z.string().describe(
          "Required. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.",
        ).optional(),
        x5tS256: z.string().describe(
          "Optional. SHA-256 certificate thumbprint, sent as the JWS `x5t#S256` header. Required by Microsoft Entra ID.",
        ).optional(),
      }).describe("Optional. Required for `PRIVATE_KEY_JWT`.").optional(),
      tlsClientCertificate: z.string().describe(
        "Optional. Required for `TLS_CLIENT_AUTH`. Secret version holding the PEM certificate chain.",
      ).optional(),
      tlsClientKey: z.string().describe(
        "Optional. Required for `TLS_CLIENT_AUTH`. Secret version holding the PEM private key.",
      ).optional(),
    }).describe(
      "Optional. How Apigee authenticates to the token endpoint, for token endpoints that require client authentication alongside the assertion.",
    ).optional(),
    issuer: z.string().describe(
      "Required. The assertion's `iss`, usually the backend's client ID.",
    ).optional(),
    signingKey: z.object({
      algorithm: z.enum(["ALGORITHM_UNSPECIFIED", "RS256", "ES256", "PS256"])
        .describe(
          "Required. The JWS signing algorithm. Must match the key version.",
        ).optional(),
      kmsKeyVersion: z.string().describe(
        "Required. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.",
      ).optional(),
      x5tS256: z.string().describe(
        "Optional. SHA-256 certificate thumbprint, sent as the JWS `x5t#S256` header. Required by Microsoft Entra ID.",
      ).optional(),
    }).describe("Required. The Cloud KMS key that signs the assertion.")
      .optional(),
    staticSubject: z.string().describe(
      "Optional. Required for `STATIC_SERVICE_USER`; rejected otherwise.",
    ).optional(),
    subjectMapping: z.object({
      fallbackClaims: z.array(z.string()).describe(
        "Optional. Claims tried in order when `source_claim` is absent.",
      ).optional(),
      requestParam: z.string().describe(
        "Optional. If set, the mapped subject is also sent in this request parameter, for example `requested_subject`.",
      ).optional(),
      sourceClaim: z.string().describe(
        "Required. A claim verified at ingress, for example `email`.",
      ).optional(),
      subjectTokenType: z.string().describe(
        "Optional. RFC 8693 `subject_token_type`. Defaults to `urn:ietf:params:oauth:token-type:jwt`.",
      ).optional(),
      transform: z.object({
        pattern: z.string().describe("Optional. `REGEX` only. RE2 pattern.")
          .optional(),
        replacement: z.string().describe(
          "Optional. `REGEX` only. Replacement string.",
        ).optional(),
        templateValue: z.string().describe(
          "Optional. `TEMPLATE` only, for example `{claim}@salesforce.corp.com`.",
        ).optional(),
        type: z.enum(["TYPE_UNSPECIFIED", "NONE", "TEMPLATE", "REGEX"])
          .describe("Required. The rewrite type.").optional(),
      }).describe("Optional. Optional rewrite of the selected value.")
        .optional(),
    }).describe("Optional. Required for `DYNAMIC_USER`; rejected otherwise.")
      .optional(),
    subjectStrategy: z.enum([
      "SUBJECT_STRATEGY_UNSPECIFIED",
      "DYNAMIC_USER",
      "STATIC_SERVICE_USER",
    ]).describe("Required. Where the assertion's `sub` comes from.").optional(),
    tokenEndpoint: z.string().describe(
      "Required. The token endpoint URL. Must be HTTPS.",
    ).optional(),
  }).describe("Configuration for `JWT_BEARER_ASSERTION`.").optional(),
  name: z.string().describe(
    "Identifier. Format: `projects/{project}/locations/{location}/authProviders/{auth_provider}`.",
  ).optional(),
  oidcVerifierConfig: z.object({
    apiKeyBinding: z.object({
      contextHydrationEnabled: z.boolean().describe(
        "Optional. If true, loads the app and its approved API Products into the request context.",
      ).optional(),
      sourceClaim: z.string().describe(
        "Optional. Top-level claim name to read. If unset (recommended), the value mapped by `claim_mappings.client_id` is used.",
      ).optional(),
      targetField: z.enum(["TARGET_FIELD_UNSPECIFIED", "APIGEE_CONSUMER_KEY"])
        .describe("Required. The Apigee field to match.").optional(),
    }).describe(
      "Optional. If set, resolves the caller's app (Developer App or AppGroup app) from a token claim (the app-centric model). If unset, API Products match through `identityBindings` (the app-less model).",
    ).optional(),
    claimMappings: z.object({
      clientId: z.string().describe(
        "Optional. Claim holding the OAuth client ID, for example `cid`, `client_id`, `azp` or `appid`. Populates `identity.clientId`.",
      ).optional(),
      custom: z.record(z.string(), z.string()).describe(
        "Optional. Populates `identity.custom.` for each entry.",
      ).optional(),
      displayName: z.string().describe(
        "Optional. Populates `identity.displayName`.",
      ).optional(),
      groups: z.string().describe(
        "Optional. Populates `identity.groups`, normalized to a list of at most 1,000 strings.",
      ).optional(),
      principal: z.string().describe(
        "Required. Claim holding the caller's stable ID, for example `sub` or `oid`. Never email. Populates `identity.principal`.",
      ).optional(),
      scopes: z.string().describe(
        "Optional. Populates `identity.scopes`. If unset, `scope` then `scp` is used.",
      ).optional(),
      team: z.string().describe(
        "Optional. Populates `identity.team`, which AX records as `identity_team`.",
      ).optional(),
    }).describe("Required. Maps IdP claims to `identity.*` flow variables.")
      .optional(),
    clockSkew: z.string().describe(
      "Optional. Allowed clock skew for `exp`, `nbf` and `iat`. Defaults to 60s; at most 300s.",
    ).optional(),
    discoveryUri: z.string().describe(
      "Required. URL of the IdP's OIDC discovery document. Must be HTTPS.",
    ).optional(),
    expectedAudiences: z.array(z.string()).describe(
      "Optional. Accepted `aud` values, at most 20. A proxy can override them with ``.",
    ).optional(),
    requiredIssuers: z.array(z.string()).describe(
      "Required. Accepted `iss` values.",
    ).optional(),
  }).describe("Configuration for `OIDC_VERIFIER`.").optional(),
  staticSecretConfig: z.object({
    secretVersion: z.string().describe(
      "Required. The Secret Manager secret version holding the API key or token. Format: `projects/*/secrets/*/versions/*`. `versions/latest` is polled for rotation.",
    ).optional(),
  }).describe("Configuration for `STATIC_SECRET`.").optional(),
  tokenExchangeConfig: z.object({
    actorServiceAccount: z.string().describe(
      "Optional. `DELEGATION` only. Service account for the actor token. Overrides the AuthProvider's `google_identity`.",
    ).optional(),
    clientAuth: z.object({
      audience: z.string().describe(
        "Optional. `WORKLOAD_IDENTITY_FEDERATION` only. The Google ID token's `aud`. Defaults to `api://AzureADTokenExchange`, the Microsoft Entra ID value, so the default is meaningful only for `ENTRA_OBO`. With `TOKEN_EXCHANGE` or `CLIENT_CREDENTIALS`, set `audience` explicitly.",
      ).optional(),
      caCertificates: z.array(z.string()).describe(
        "Optional. PEM CA certificates trusted for the token endpoint, in addition to public roots.",
      ).optional(),
      clientId: z.string().describe("Required. The OAuth client ID.")
        .optional(),
      clientSecret: z.string().describe(
        "Optional. Required for `CLIENT_SECRET_*`. Format: `projects/*/secrets/*/versions/*`.",
      ).optional(),
      gcpServiceAccount: z.string().describe(
        "Optional. Overrides the AuthProvider's `google_identity` for this step.",
      ).optional(),
      method: z.enum([
        "METHOD_UNSPECIFIED",
        "CLIENT_SECRET_BASIC",
        "CLIENT_SECRET_POST",
        "PRIVATE_KEY_JWT",
        "TLS_CLIENT_AUTH",
        "WORKLOAD_IDENTITY_FEDERATION",
      ]).describe("Required. The client authentication method.").optional(),
      signingKey: z.object({
        algorithm: z.enum(["ALGORITHM_UNSPECIFIED", "RS256", "ES256", "PS256"])
          .describe(
            "Required. The JWS signing algorithm. Must match the key version.",
          ).optional(),
        kmsKeyVersion: z.string().describe(
          "Required. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.",
        ).optional(),
        x5tS256: z.string().describe(
          "Optional. SHA-256 certificate thumbprint, sent as the JWS `x5t#S256` header. Required by Microsoft Entra ID.",
        ).optional(),
      }).describe("Optional. Required for `PRIVATE_KEY_JWT`.").optional(),
      tlsClientCertificate: z.string().describe(
        "Optional. Required for `TLS_CLIENT_AUTH`. Secret version holding the PEM certificate chain.",
      ).optional(),
      tlsClientKey: z.string().describe(
        "Optional. Required for `TLS_CLIENT_AUTH`. Secret version holding the PEM private key.",
      ).optional(),
    }).describe("Required. How Apigee authenticates to the token endpoint.")
      .optional(),
    delegationMode: z.enum([
      "DELEGATION_MODE_UNSPECIFIED",
      "IMPERSONATION",
      "DELEGATION",
    ]).describe("Required. Delegation or impersonation.").optional(),
    exchangeProtocol: z.enum(["EXCHANGE_PROTOCOL_UNSPECIFIED", "RFC8693"])
      .describe("Optional. The exchange protocol.").optional(),
    requestedTokenType: z.string().describe(
      "Optional. RFC 8693 `requested_token_type`. Defaults to `urn:ietf:params:oauth:token-type:access_token`.",
    ).optional(),
    subjectMapping: z.object({
      fallbackClaims: z.array(z.string()).describe(
        "Optional. Claims tried in order when `source_claim` is absent.",
      ).optional(),
      requestParam: z.string().describe(
        "Optional. If set, the mapped subject is also sent in this request parameter, for example `requested_subject`.",
      ).optional(),
      sourceClaim: z.string().describe(
        "Required. A claim verified at ingress, for example `email`.",
      ).optional(),
      subjectTokenType: z.string().describe(
        "Optional. RFC 8693 `subject_token_type`. Defaults to `urn:ietf:params:oauth:token-type:jwt`.",
      ).optional(),
      transform: z.object({
        pattern: z.string().describe("Optional. `REGEX` only. RE2 pattern.")
          .optional(),
        replacement: z.string().describe(
          "Optional. `REGEX` only. Replacement string.",
        ).optional(),
        templateValue: z.string().describe(
          "Optional. `TEMPLATE` only, for example `{claim}@salesforce.corp.com`.",
        ).optional(),
        type: z.enum(["TYPE_UNSPECIFIED", "NONE", "TEMPLATE", "REGEX"])
          .describe("Required. The rewrite type.").optional(),
      }).describe("Optional. Optional rewrite of the selected value.")
        .optional(),
    }).describe(
      "Required. How the user's subject is derived from the verified caller token.",
    ).optional(),
    targetAudience: z.string().describe(
      "Optional. RFC 8693 `audience` parameter.",
    ).optional(),
    targetResources: z.array(z.string()).describe(
      "Optional. RFC 8693 / RFC 8707 `resource` parameters.",
    ).optional(),
    tokenEndpoint: z.string().describe(
      "Required. The token endpoint URL. Must be HTTPS.",
    ).optional(),
  }).describe("Configuration for `TOKEN_EXCHANGE`.").optional(),
  authProviderId: z.string().describe(
    "Required. The ID to use for the AuthProvider, which becomes the final component of its resource name. Must be 1-63 characters, start with a lowercase letter, end with a lowercase letter or digit, and contain only lowercase letters, digits and hyphens.",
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

/** Swamp extension model for Google Cloud Apigee AuthProviders. Registered at `@swamp/gcp/apigee/authproviders`. */
export const model = {
  type: "@swamp/gcp/apigee/authproviders",
  version: "2027.01.01.1",
  upgrades: [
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
        "A named configuration for one IdP (ingress) or one backend token service (egr...",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a authProviders",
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
        if (g["awsIamConfig"] !== undefined) {
          body["awsIamConfig"] = g["awsIamConfig"];
        }
        if (g["caching"] !== undefined) body["caching"] = g["caching"];
        if (g["clientCredentialsConfig"] !== undefined) {
          body["clientCredentialsConfig"] = g["clientCredentialsConfig"];
        }
        if (g["defaultScopes"] !== undefined) {
          body["defaultScopes"] = g["defaultScopes"];
        }
        if (g["delivery"] !== undefined) body["delivery"] = g["delivery"];
        if (g["description"] !== undefined) {
          body["description"] = g["description"];
        }
        if (g["displayName"] !== undefined) {
          body["displayName"] = g["displayName"];
        }
        if (g["entraOboConfig"] !== undefined) {
          body["entraOboConfig"] = g["entraOboConfig"];
        }
        if (g["gatewayServiceAccount"] !== undefined) {
          body["gatewayServiceAccount"] = g["gatewayServiceAccount"];
        }
        if (g["gcpServiceAccount"] !== undefined) {
          body["gcpServiceAccount"] = g["gcpServiceAccount"];
        }
        if (g["jwtBearerAssertionConfig"] !== undefined) {
          body["jwtBearerAssertionConfig"] = g["jwtBearerAssertionConfig"];
        }
        if (g["name"] !== undefined) body["name"] = g["name"];
        if (g["oidcVerifierConfig"] !== undefined) {
          body["oidcVerifierConfig"] = g["oidcVerifierConfig"];
        }
        if (g["staticSecretConfig"] !== undefined) {
          body["staticSecretConfig"] = g["staticSecretConfig"];
        }
        if (g["tokenExchangeConfig"] !== undefined) {
          body["tokenExchangeConfig"] = g["tokenExchangeConfig"];
        }
        if (g["authProviderId"] !== undefined) {
          params["authProviderId"] = String(g["authProviderId"]);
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
          {
            listConfig: LIST_CONFIG,
            listParams: {
              "parent": `projects/${projectId}/locations/${
                String(g["location"] ?? "")
              }`,
            },
            matchField: "displayName",
            matchValue: String(g["displayName"] ?? ""),
          },
          credentials,
        ) as StateData;
        const instanceName = ((g.name ?? result.name)?.toString() ?? "current")
          .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a authProviders",
      arguments: z.object({
        identifier: z.string().describe("The name of the authProviders"),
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
        const instanceName =
          ((g.name ?? result.name)?.toString() ?? args.identifier).replace(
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
      description: "Update authProviders attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific authProviders by name (e.g. one discovered by list)",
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
        if (g["awsIamConfig"] !== undefined) {
          body["awsIamConfig"] = g["awsIamConfig"];
        }
        if (g["caching"] !== undefined) body["caching"] = g["caching"];
        if (g["clientCredentialsConfig"] !== undefined) {
          body["clientCredentialsConfig"] = g["clientCredentialsConfig"];
        }
        if (g["defaultScopes"] !== undefined) {
          body["defaultScopes"] = g["defaultScopes"];
        }
        if (g["delivery"] !== undefined) body["delivery"] = g["delivery"];
        if (g["description"] !== undefined) {
          body["description"] = g["description"];
        }
        if (g["displayName"] !== undefined) {
          body["displayName"] = g["displayName"];
        }
        if (g["entraOboConfig"] !== undefined) {
          body["entraOboConfig"] = g["entraOboConfig"];
        }
        if (g["gatewayServiceAccount"] !== undefined) {
          body["gatewayServiceAccount"] = g["gatewayServiceAccount"];
        }
        if (g["gcpServiceAccount"] !== undefined) {
          body["gcpServiceAccount"] = g["gcpServiceAccount"];
        }
        if (g["jwtBearerAssertionConfig"] !== undefined) {
          body["jwtBearerAssertionConfig"] = g["jwtBearerAssertionConfig"];
        }
        if (g["oidcVerifierConfig"] !== undefined) {
          body["oidcVerifierConfig"] = g["oidcVerifierConfig"];
        }
        if (g["staticSecretConfig"] !== undefined) {
          body["staticSecretConfig"] = g["staticSecretConfig"];
        }
        if (g["tokenExchangeConfig"] !== undefined) {
          body["tokenExchangeConfig"] = g["tokenExchangeConfig"];
        }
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
      description: "Delete the authProviders",
      arguments: z.object({
        identifier: z.string().describe("The name of the authProviders"),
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
      description: "Sync authProviders state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific authProviders by name (e.g. one discovered by list)",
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
      description: "List authProviders resources",
      arguments: z.object({
        pageSize: z.number().describe(
          "Optional. Maximum number of AuthProviders to return. Defaults to 50; values above 1000 are coerced to 1000.",
        ).optional(),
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
          "authProviders",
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
    compute: {
      description: "compute",
      arguments: z.object({
        etag: z.any().optional(),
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
        if (args["etag"] !== undefined) params["etag"] = String(args["etag"]);
        const result = await createResource(
          baseUrl,
          {
            "id": "apigee.projects.locations.authProviders.compute",
            "path": "v1/{+parent}/authProviders:compute",
            "httpMethod": "GET",
            "parameterOrder": ["parent"],
            "parameters": {
              "etag": { "location": "query" },
              "parent": { "location": "path", "required": true },
            },
          },
          params,
          undefined,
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
