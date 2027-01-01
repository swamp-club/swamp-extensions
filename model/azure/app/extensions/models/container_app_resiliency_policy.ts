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

// Auto-generated extension model for @swamp/azure/app/container-app-resiliency-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/containerApps/resiliencyPolicies.
 *
 * Configuration to setup App Resiliency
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{appName}/resiliencyPolicies/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{appName}/resiliencyPolicies/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{appName}/resiliencyPolicies/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{appName}/resiliencyPolicies/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{appName}/resiliencyPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "containerApps/resiliencyPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{appName}/resiliencyPolicies/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "appName": "appName",
      "name": "name",
    },
    "knownApiVersions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2026-01-01",
        null,
      ],
      [
        "properties.timeoutPolicy",
        "2026-01-01",
        null,
      ],
      [
        "properties.timeoutPolicy.responseTimeoutInSeconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.timeoutPolicy.connectionTimeoutInSeconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.httpRetryPolicy",
        "2026-01-01",
        null,
      ],
      [
        "properties.httpRetryPolicy.maxRetries",
        "2026-01-01",
        null,
      ],
      [
        "properties.httpRetryPolicy.retryBackOff",
        "2026-01-01",
        null,
      ],
      [
        "properties.httpRetryPolicy.retryBackOff.initialDelayInMilliseconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.httpRetryPolicy.retryBackOff.maxIntervalInMilliseconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.httpRetryPolicy.matches",
        "2026-01-01",
        null,
      ],
      [
        "properties.httpRetryPolicy.matches.headers",
        "2026-01-01",
        null,
      ],
      [
        "properties.httpRetryPolicy.matches.headers[].header",
        "2026-01-01",
        null,
      ],
      [
        "properties.httpRetryPolicy.matches.headers[].match",
        "2026-01-01",
        null,
      ],
      [
        "properties.httpRetryPolicy.matches.headers[].match.exactMatch",
        "2026-01-01",
        null,
      ],
      [
        "properties.httpRetryPolicy.matches.headers[].match.prefixMatch",
        "2026-01-01",
        null,
      ],
      [
        "properties.httpRetryPolicy.matches.headers[].match.suffixMatch",
        "2026-01-01",
        null,
      ],
      [
        "properties.httpRetryPolicy.matches.headers[].match.regexMatch",
        "2026-01-01",
        null,
      ],
      [
        "properties.httpRetryPolicy.matches.httpStatusCodes",
        "2026-01-01",
        null,
      ],
      [
        "properties.httpRetryPolicy.matches.errors",
        "2026-01-01",
        null,
      ],
      [
        "properties.tcpRetryPolicy",
        "2026-01-01",
        null,
      ],
      [
        "properties.tcpRetryPolicy.maxConnectAttempts",
        "2026-01-01",
        null,
      ],
      [
        "properties.circuitBreakerPolicy",
        "2026-01-01",
        null,
      ],
      [
        "properties.circuitBreakerPolicy.consecutiveErrors",
        "2026-01-01",
        null,
      ],
      [
        "properties.circuitBreakerPolicy.intervalInSeconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.circuitBreakerPolicy.maxEjectionPercent",
        "2026-01-01",
        null,
      ],
      [
        "properties.httpConnectionPool",
        "2026-01-01",
        null,
      ],
      [
        "properties.httpConnectionPool.http1MaxPendingRequests",
        "2026-01-01",
        null,
      ],
      [
        "properties.httpConnectionPool.http2MaxRequests",
        "2026-01-01",
        null,
      ],
      [
        "properties.tcpConnectionPool",
        "2026-01-01",
        null,
      ],
      [
        "properties.tcpConnectionPool.maxConnections",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TimeoutPolicyInput = z.object({
  "responseTimeoutInSeconds": z.number().int().describe(
    "Timeout, in seconds, for a request to respond",
  ).nullish(),
  "connectionTimeoutInSeconds": z.number().int().describe(
    "Timeout, in seconds, for a request to initiate a connection",
  ).nullish(),
});

const HttpRetryPolicyRetryBackOffInput = z.object({
  "initialDelayInMilliseconds": z.number().int().describe(
    "Initial delay, in milliseconds, before retrying a request",
  ).nullish(),
  "maxIntervalInMilliseconds": z.number().int().describe(
    "Maximum interval, in milliseconds, between retries",
  ).nullish(),
});

const HeaderMatchMatchInput = z.object({
  "exactMatch": z.string().describe("Exact value of the header").nullish(),
  "prefixMatch": z.string().describe("Prefix value of the header").nullish(),
  "suffixMatch": z.string().describe("Suffix value of the header").nullish(),
  "regexMatch": z.string().describe("Regex value of the header").nullish(),
});

const HeaderMatchInput = z.object({
  "header": z.string().describe("Name of the header").nullish(),
  "match": HeaderMatchMatchInput.describe("Type of match to perform").nullish(),
});

const HttpRetryPolicyMatchesInput = z.object({
  "headers": z.array(HeaderMatchInput).describe(
    "Headers that must be present for a request to be retried",
  ).nullish(),
  "httpStatusCodes": z.array(z.number().int()).describe(
    "Additional http status codes that can trigger a retry",
  ).nullish(),
  "errors": z.array(z.string()).describe("Errors that can trigger a retry")
    .nullish(),
});

const HttpRetryPolicyInput = z.object({
  "maxRetries": z.number().int().describe(
    "Maximum number of times a request will retry",
  ).nullish(),
  "retryBackOff": HttpRetryPolicyRetryBackOffInput.describe(
    "Settings for retry backoff characteristics",
  ).nullish(),
  "matches": HttpRetryPolicyMatchesInput.describe(
    "Conditions that must be met for a request to be retried",
  ).nullish(),
});

const TcpRetryPolicyInput = z.object({
  "maxConnectAttempts": z.number().int().describe(
    "Maximum number of attempts to connect to the tcp service",
  ).nullish(),
});

const CircuitBreakerPolicyInput = z.object({
  "consecutiveErrors": z.number().int().describe(
    "Number of consecutive errors before the circuit breaker opens",
  ).nullish(),
  "intervalInSeconds": z.number().int().describe(
    "The time interval, in seconds, between endpoint checks. This can result in opening the circuit breaker if the check fails as well as closing the circuit breaker if the check succeeds. Defaults to 10s.",
  ).nullish(),
  "maxEjectionPercent": z.number().int().describe(
    "Maximum percentage of hosts that will be ejected after failure threshold has been met",
  ).nullish(),
});

const HttpConnectionPoolInput = z.object({
  "http1MaxPendingRequests": z.number().int().describe(
    "Maximum number of pending http1 requests allowed",
  ).nullish(),
  "http2MaxRequests": z.number().int().describe(
    "Maximum number of http2 requests allowed",
  ).nullish(),
});

const TcpConnectionPoolInput = z.object({
  "maxConnections": z.number().int().describe(
    "Maximum number of tcp connections allowed",
  ).nullish(),
});

const AppResiliencyPropertiesInput = z.object({
  "timeoutPolicy": TimeoutPolicyInput.describe("Policy to set request timeouts")
    .nullish(),
  "httpRetryPolicy": HttpRetryPolicyInput.describe(
    "Policy that defines http request retry conditions",
  ).nullish(),
  "tcpRetryPolicy": TcpRetryPolicyInput.describe(
    "Policy that defines tcp request retry conditions",
  ).nullish(),
  "circuitBreakerPolicy": CircuitBreakerPolicyInput.describe(
    "Policy that defines circuit breaker conditions",
  ).nullish(),
  "httpConnectionPool": HttpConnectionPoolInput.describe(
    "Defines parameters for http connection pooling",
  ).nullish(),
  "tcpConnectionPool": TcpConnectionPoolInput.describe(
    "Defines parameters for tcp connection pooling",
  ).nullish(),
});

const TimeoutPolicyCreate: z.ZodType = z.object({
  "responseTimeoutInSeconds": z.number().int().nullish(),
  "connectionTimeoutInSeconds": z.number().int().nullish(),
});

const HttpRetryPolicyRetryBackOffCreate: z.ZodType = z.object({
  "initialDelayInMilliseconds": z.number().int().nullish(),
  "maxIntervalInMilliseconds": z.number().int().nullish(),
});

const HeaderMatchMatchCreate: z.ZodType = z.object({
  "exactMatch": z.string().nullish(),
  "prefixMatch": z.string().nullish(),
  "suffixMatch": z.string().nullish(),
  "regexMatch": z.string().nullish(),
});

const HeaderMatchCreate: z.ZodType = z.object({
  "header": z.string().nullish(),
  "match": HeaderMatchMatchCreate.nullish(),
});

const HttpRetryPolicyMatchesCreate: z.ZodType = z.object({
  "headers": z.array(HeaderMatchCreate).nullish(),
  "httpStatusCodes": z.array(z.number().int()).nullish(),
  "errors": z.array(z.string()).nullish(),
});

const HttpRetryPolicyCreate: z.ZodType = z.object({
  "maxRetries": z.number().int().nullish(),
  "retryBackOff": HttpRetryPolicyRetryBackOffCreate.nullish(),
  "matches": HttpRetryPolicyMatchesCreate.nullish(),
});

const TcpRetryPolicyCreate: z.ZodType = z.object({
  "maxConnectAttempts": z.number().int().nullish(),
});

const CircuitBreakerPolicyCreate: z.ZodType = z.object({
  "consecutiveErrors": z.number().int().nullish(),
  "intervalInSeconds": z.number().int().nullish(),
  "maxEjectionPercent": z.number().int().nullish(),
});

const HttpConnectionPoolCreate: z.ZodType = z.object({
  "http1MaxPendingRequests": z.number().int().nullish(),
  "http2MaxRequests": z.number().int().nullish(),
});

const TcpConnectionPoolCreate: z.ZodType = z.object({
  "maxConnections": z.number().int().nullish(),
});

const AppResiliencyPropertiesCreate: z.ZodType = z.object({
  "timeoutPolicy": TimeoutPolicyCreate.nullish(),
  "httpRetryPolicy": HttpRetryPolicyCreate.nullish(),
  "tcpRetryPolicy": TcpRetryPolicyCreate.nullish(),
  "circuitBreakerPolicy": CircuitBreakerPolicyCreate.nullish(),
  "httpConnectionPool": HttpConnectionPoolCreate.nullish(),
  "tcpConnectionPool": TcpConnectionPoolCreate.nullish(),
});

const TimeoutPolicyUpdate: z.ZodType = z.object({
  "responseTimeoutInSeconds": z.number().int().nullish(),
  "connectionTimeoutInSeconds": z.number().int().nullish(),
});

const HttpRetryPolicyRetryBackOffUpdate: z.ZodType = z.object({
  "initialDelayInMilliseconds": z.number().int().nullish(),
  "maxIntervalInMilliseconds": z.number().int().nullish(),
});

const HeaderMatchMatchUpdate: z.ZodType = z.object({
  "exactMatch": z.string().nullish(),
  "prefixMatch": z.string().nullish(),
  "suffixMatch": z.string().nullish(),
  "regexMatch": z.string().nullish(),
});

const HeaderMatchUpdate: z.ZodType = z.object({
  "header": z.string().nullish(),
  "match": HeaderMatchMatchUpdate.nullish(),
});

const HttpRetryPolicyMatchesUpdate: z.ZodType = z.object({
  "headers": z.array(HeaderMatchUpdate).nullish(),
  "httpStatusCodes": z.array(z.number().int()).nullish(),
  "errors": z.array(z.string()).nullish(),
});

const HttpRetryPolicyUpdate: z.ZodType = z.object({
  "maxRetries": z.number().int().nullish(),
  "retryBackOff": HttpRetryPolicyRetryBackOffUpdate.nullish(),
  "matches": HttpRetryPolicyMatchesUpdate.nullish(),
});

const TcpRetryPolicyUpdate: z.ZodType = z.object({
  "maxConnectAttempts": z.number().int().nullish(),
});

const CircuitBreakerPolicyUpdate: z.ZodType = z.object({
  "consecutiveErrors": z.number().int().nullish(),
  "intervalInSeconds": z.number().int().nullish(),
  "maxEjectionPercent": z.number().int().nullish(),
});

const HttpConnectionPoolUpdate: z.ZodType = z.object({
  "http1MaxPendingRequests": z.number().int().nullish(),
  "http2MaxRequests": z.number().int().nullish(),
});

const TcpConnectionPoolUpdate: z.ZodType = z.object({
  "maxConnections": z.number().int().nullish(),
});

const AppResiliencyPropertiesUpdate: z.ZodType = z.object({
  "timeoutPolicy": TimeoutPolicyUpdate.nullish(),
  "httpRetryPolicy": HttpRetryPolicyUpdate.nullish(),
  "tcpRetryPolicy": TcpRetryPolicyUpdate.nullish(),
  "circuitBreakerPolicy": CircuitBreakerPolicyUpdate.nullish(),
  "httpConnectionPool": HttpConnectionPoolUpdate.nullish(),
  "tcpConnectionPool": TcpConnectionPoolUpdate.nullish(),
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

const TimeoutPolicy = z.looseObject({
  "responseTimeoutInSeconds": z.number().int().describe(
    "Timeout, in seconds, for a request to respond",
  ).nullish(),
  "connectionTimeoutInSeconds": z.number().int().describe(
    "Timeout, in seconds, for a request to initiate a connection",
  ).nullish(),
});

const HttpRetryPolicyRetryBackOff = z.looseObject({
  "initialDelayInMilliseconds": z.number().int().describe(
    "Initial delay, in milliseconds, before retrying a request",
  ).nullish(),
  "maxIntervalInMilliseconds": z.number().int().describe(
    "Maximum interval, in milliseconds, between retries",
  ).nullish(),
});

const HeaderMatchMatch = z.looseObject({
  "exactMatch": z.string().describe("Exact value of the header").nullish(),
  "prefixMatch": z.string().describe("Prefix value of the header").nullish(),
  "suffixMatch": z.string().describe("Suffix value of the header").nullish(),
  "regexMatch": z.string().describe("Regex value of the header").nullish(),
});

const HeaderMatch = z.looseObject({
  "header": z.string().describe("Name of the header").nullish(),
  "match": HeaderMatchMatch.describe("Type of match to perform").nullish(),
});

const HttpRetryPolicyMatches = z.looseObject({
  "headers": z.array(HeaderMatch).describe(
    "Headers that must be present for a request to be retried",
  ).nullish(),
  "httpStatusCodes": z.array(z.number().int()).describe(
    "Additional http status codes that can trigger a retry",
  ).nullish(),
  "errors": z.array(z.string()).describe("Errors that can trigger a retry")
    .nullish(),
});

const HttpRetryPolicy = z.looseObject({
  "maxRetries": z.number().int().describe(
    "Maximum number of times a request will retry",
  ).nullish(),
  "retryBackOff": HttpRetryPolicyRetryBackOff.describe(
    "Settings for retry backoff characteristics",
  ).nullish(),
  "matches": HttpRetryPolicyMatches.describe(
    "Conditions that must be met for a request to be retried",
  ).nullish(),
});

const TcpRetryPolicy = z.looseObject({
  "maxConnectAttempts": z.number().int().describe(
    "Maximum number of attempts to connect to the tcp service",
  ).nullish(),
});

const CircuitBreakerPolicy = z.looseObject({
  "consecutiveErrors": z.number().int().describe(
    "Number of consecutive errors before the circuit breaker opens",
  ).nullish(),
  "intervalInSeconds": z.number().int().describe(
    "The time interval, in seconds, between endpoint checks. This can result in opening the circuit breaker if the check fails as well as closing the circuit breaker if the check succeeds. Defaults to 10s.",
  ).nullish(),
  "maxEjectionPercent": z.number().int().describe(
    "Maximum percentage of hosts that will be ejected after failure threshold has been met",
  ).nullish(),
});

const HttpConnectionPool = z.looseObject({
  "http1MaxPendingRequests": z.number().int().describe(
    "Maximum number of pending http1 requests allowed",
  ).nullish(),
  "http2MaxRequests": z.number().int().describe(
    "Maximum number of http2 requests allowed",
  ).nullish(),
});

const TcpConnectionPool = z.looseObject({
  "maxConnections": z.number().int().describe(
    "Maximum number of tcp connections allowed",
  ).nullish(),
});

const AppResiliencyProperties = z.looseObject({
  "timeoutPolicy": TimeoutPolicy.describe("Policy to set request timeouts")
    .nullish(),
  "httpRetryPolicy": HttpRetryPolicy.describe(
    "Policy that defines http request retry conditions",
  ).nullish(),
  "tcpRetryPolicy": TcpRetryPolicy.describe(
    "Policy that defines tcp request retry conditions",
  ).nullish(),
  "circuitBreakerPolicy": CircuitBreakerPolicy.describe(
    "Policy that defines circuit breaker conditions",
  ).nullish(),
  "httpConnectionPool": HttpConnectionPool.describe(
    "Defines parameters for http connection pooling",
  ).nullish(),
  "tcpConnectionPool": TcpConnectionPool.describe(
    "Defines parameters for tcp connection pooling",
  ).nullish(),
});

const AppResiliency = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the resiliency policy.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AppResiliencyProperties.describe(
    "App Resiliency resource specific properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AppResiliencyPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AppResiliencyPropertiesUpdate.nullish(),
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
  "appName": z.string().describe("Path parameter appName.").optional(),
  "name": z.string().describe(
    "Name of the container-app-resiliency-policy (path parameter name).",
  ).optional(),
  "properties": AppResiliencyPropertiesInput.describe(
    "App Resiliency resource specific properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.App/containerApps/resiliencyPolicies. Registered at `@swamp/azure/app/container-app-resiliency-policy`. */
export const model = {
  type: "@swamp/azure/app/container-app-resiliency-policy",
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
        "Microsoft.App/containerApps/resiliencyPolicies as last read from Azure",
      schema: AppResiliency,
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
        "A container-app-resiliency-policy found by list, named from its ARM ID",
      schema: AppResiliency,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the container-app-resiliency-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Get container app resiliency policy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the container-app-resiliency-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update container app resiliency policy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete container app resiliency policy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List container-app-resiliency-policy resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
