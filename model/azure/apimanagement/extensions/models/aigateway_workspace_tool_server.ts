// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/apimanagement/aigateway-workspace-tool-server
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/aigateways/workspaces/toolServers.
 *
 * An AI Gateway tool server resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/toolServers/{toolServerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/toolServers/{toolServerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/toolServers/{toolServerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/toolServers/{toolServerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/toolServers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
    ],
  },
  "listSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/toolServers/{toolServerName}/listSecrets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
    ],
  },
  "getOauth2LoginLinks": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/toolServers/{toolServerName}/getOauth2LoginLinks",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "endpointId",
        "wire": "endpointId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiManagement",
    "resourceType": "aigateways/workspaces/toolServers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/toolServers/{toolServerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "aiGatewayName": "aiGatewayName",
      "workspaceName": "workspaceName",
      "toolServerName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AiGatewayDestinationEndpointInput = z.object({
  "url": z.string().describe("Destination HTTPS or HTTP URL."),
});

const AiGatewayMcpUrlConfigurationInput = z.object({
  "endpoint": AiGatewayDestinationEndpointInput.describe(
    "Backend MCP server endpoint.",
  ),
  "transport": z.string().describe(
    "MCP transport. Known values: streamableHttp.",
  ).nullish(),
});

const AiGatewayOpenApiSpecSourceInput = z.object({
  "type": z.string().describe("Source type. Known values: inline, url."),
  "contentBase64": z.string().meta({ sensitive: true }).describe(
    "Base64-encoded OpenAPI document. Required when type is inline.",
  ).nullish(),
  "url": z.string().describe(
    "URL of the OpenAPI document. Required when type is url.",
  ).nullish(),
});

const AiGatewayOpenApiConfigurationInput = z.object({
  "specSource": AiGatewayOpenApiSpecSourceInput.describe(
    "OpenAPI document source.",
  ),
});

const AiGatewaySecretHeaderInput = z.object({
  "name": z.string().describe("HTTP header name."),
  "value": z.string().meta({ sensitive: true }).describe(
    "Secret HTTP header value. Omitted from ordinary read responses.",
  ).nullish(),
});

const AiGatewayToolServerFederationAppCredentialInput = z.object({
  "type": z.string().describe(
    "Federation application credential type. Known values: userAssignedManagedIdentity.",
  ),
  "clientId": z.string().describe(
    "Client ID of a user-assigned managed identity available to this AI Gateway.",
  ).nullish(),
});

const AiGatewayToolServerFederationInput = z.object({
  "applicationId": z.string().describe(
    "Application (client) ID of the customer-owned federation application.",
  ).nullish(),
  "appCredential": AiGatewayToolServerFederationAppCredentialInput.describe(
    "Credential used to authenticate the federation application.",
  ).nullish(),
});

const AiGatewayToolServerTokenExchangeInput = z.object({
  "profile": z.string().describe(
    "Token-exchange profile. Known values: entraOnBehalfOf.",
  ),
  "federatedClientApplication": AiGatewayToolServerFederationInput.describe(
    "Customer-owned federated client application identity.",
  ).nullish(),
  "scopes": z.array(z.string()).describe(
    "Delegated scopes requested from the target tool server resource.",
  ).nullish(),
});

const AiGatewayToolServerOauth2ParameterInput = z.object({
  "name": z.string().describe("OAuth parameter name."),
  "value": z.string().describe("OAuth parameter value."),
});

const AiGatewayToolServerOauth2AuthenticationInput = z.object({
  "issuer": z.string().describe(
    "Expected OAuth authorization-server issuer for remote MCP discovery.",
  ).nullish(),
  "authorizationEndpoint": AiGatewayDestinationEndpointInput.describe(
    "OAuth authorization endpoint.",
  ).nullish(),
  "tokenEndpoint": AiGatewayDestinationEndpointInput.describe(
    "OAuth token endpoint.",
  ).nullish(),
  "clientId": z.string().describe("OAuth client identifier.").nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "OAuth client secret.",
  ).nullish(),
  "scopes": z.array(z.string()).describe("OAuth scopes to request.").nullish(),
  "grantType": z.string().describe(
    "OAuth grant type. Known values: clientCredentials, authorizationCode.",
  ).nullish(),
  "tokenExchange": AiGatewayToolServerTokenExchangeInput.describe(
    "Chained token-exchange configuration.",
  ).nullish(),
  "authorizationParameters": z.array(AiGatewayToolServerOauth2ParameterInput)
    .describe("Additional authorization endpoint parameters.").nullish(),
  "tokenParameters": z.array(AiGatewayToolServerOauth2ParameterInput).describe(
    "Additional token endpoint parameters.",
  ).nullish(),
});

const AiGatewayToolServerManagedIdentityAuthenticationInput = z.object({
  "resource": z.string().describe(
    "Token audience for managed identity authentication.",
  ).nullish(),
  "clientId": z.string().describe(
    "Client ID of a user-assigned managed identity.",
  ).nullish(),
});

const AiGatewayToolServerAuthenticationInput = z.object({
  "headers": z.array(AiGatewaySecretHeaderInput).describe(
    "Static headers injected when calling the endpoint.",
  ).nullish(),
  "oauth2": AiGatewayToolServerOauth2AuthenticationInput.describe(
    "OAuth 2.0 configuration.",
  ).nullish(),
  "managedIdentity": AiGatewayToolServerManagedIdentityAuthenticationInput
    .describe("Managed identity configuration.").nullish(),
});

const AiGatewayToolServerEndpointInput = z.object({
  "id": z.string().describe(
    "Stable endpoint identifier. Up to 64 alphanumeric characters or hyphens, starting and ending with an alphanumeric character. Generated when omitted.",
  ).nullish(),
  "namespace": z.string().describe(
    "Optional namespace used to prefix tool names.",
  ).nullish(),
  "kind": z.string().describe("Endpoint type. Known values: mcp, openApi."),
  "mcp": AiGatewayMcpUrlConfigurationInput.describe(
    "Backend MCP configuration. Required when kind is mcp.",
  ).nullish(),
  "openApi": AiGatewayOpenApiConfigurationInput.describe(
    "OpenAPI configuration. Required when kind is openApi.",
  ).nullish(),
  "authentication": AiGatewayToolServerAuthenticationInput.describe(
    "Backend authentication configuration.",
  ).nullish(),
  "tools": z.array(z.string()).describe(
    "Upstream tool names or glob patterns to expose.",
  ).nullish(),
  "mode": z.string().describe(
    "Failure mode when the endpoint fails. Defaults to failOpen. Known values: failOpen, failClosed.",
  ).nullish(),
});

const AiGatewayNameValuePairInput = z.object({
  "name": z.string().describe("Entry name."),
  "value": z.string().describe("Entry value."),
});

const AiGatewayCostLimitOverrideInput = z.object({
  "claims": z.array(AiGatewayNameValuePairInput).describe(
    "Authenticated token claims that must all match; claim names are case-sensitive.",
  ).nullish(),
  "apiKeyResourceId": z.string().describe(
    "Azure resource identifier of the API key selecting this override.",
  ).nullish(),
  "amount": z.number().describe("Override budget in US dollars."),
});

const AiGatewayManagedIdentityAuthenticationInput = z.object({
  "resource": z.string().describe(
    "Target Entra resource or audience URI requested for managed identity authentication.",
  ).nullish(),
  "clientId": z.string().describe(
    "Client ID of a user-assigned managed identity; omit for system-assigned identity.",
  ).nullish(),
});

const AiGatewayAgentHookAuthenticationInput = z.object({
  "managedIdentity": AiGatewayManagedIdentityAuthenticationInput.describe(
    "Managed identity configuration for the hook endpoint.",
  ).nullish(),
  "headers": z.array(AiGatewaySecretHeaderInput).describe(
    "Secret HTTP headers injected when calling the hook endpoint.",
  ).nullish(),
});

const AiGatewayAgentHookInput = z.object({
  "mode": z.string().describe(
    "Failure mode when the hook call fails. Known values: failOpen, failClosed.",
  ).nullish(),
  "endpoint": AiGatewayDestinationEndpointInput.describe(
    "Hook destination URL.",
  ).nullish(),
  "authentication": AiGatewayAgentHookAuthenticationInput.describe(
    "Hook authentication settings.",
  ).nullish(),
  "headers": z.array(AiGatewayNameValuePairInput).describe(
    "Literal, non-secret HTTP headers, returned by read operations.",
  ).nullish(),
});

const AiGatewayAgentHooksInput = z.object({
  "preToolCall": AiGatewayAgentHookInput.describe(
    "Hook invoked before calling a tool.",
  ).nullish(),
  "postToolCall": AiGatewayAgentHookInput.describe(
    "Hook invoked after calling a tool.",
  ).nullish(),
  "preModelCall": AiGatewayAgentHookInput.describe(
    "Hook invoked before calling a model.",
  ).nullish(),
  "postModelCall": AiGatewayAgentHookInput.describe(
    "Hook invoked after calling a model.",
  ).nullish(),
});

const AiGatewayFallbackTargetInput = z.object({
  "modelId": z.string().describe(
    "Resource identifier of a model in the same workspace.",
  ),
});

const AiGatewayPolicyInput = z.object({
  "type": z.string().describe(
    "Policy type. Known values: tokenLimit, contentSafety, fallback, ipFilter, requestRateLimit, cors, costLimit, toolThreatProtection, agentHooks.",
  ),
  "scope": z.string().describe(
    "Policy scope. Workspace counter policies use workspace; other policies use resource. Agent hooks require an explicit resource scope. Known values: resource, workspace.",
  ).nullish(),
  "id": z.string().describe(
    "Stable identifier, required for costLimit and agentHooks policies.",
  ).nullish(),
  "count": z.number().int().describe(
    "Token or request count allowed during a tokenLimit or requestRateLimit period.",
  ).nullish(),
  "period": z.string().describe(
    "Counter period. Token limits support minute/hour/day; request rate limits support minute/hour/day or whole-second ISO 8601 durations (e.g., PT37S); cost limits support hour/day/week/month/year. Known values: minute, hour, day, week, month, year.",
  ).nullish(),
  "counterKey": z.array(z.string()).describe(
    "Unique public dimensions used to partition a token, cost, or request counter.",
  ).nullish(),
  "amount": z.number().describe("Cost budget in US dollars.").nullish(),
  "overrides": z.array(AiGatewayCostLimitOverrideInput).describe(
    "Ordered cost-budget overrides; supported only for counterKey [identity]. The first match wins.",
  ).nullish(),
  "preInvocation": z.boolean().describe(
    "Whether to check tool requests for threats.",
  ).nullish(),
  "postInvocation": z.boolean().describe(
    "Whether to check tool responses for threats.",
  ).nullish(),
  "mode": z.string().describe(
    "Default failure mode for agent hooks. Known values: failOpen, failClosed.",
  ).nullish(),
  "endpoint": AiGatewayDestinationEndpointInput.describe(
    "Default destination URL for agent hooks.",
  ).nullish(),
  "authentication": AiGatewayAgentHookAuthenticationInput.describe(
    "Default outbound authentication for agent hooks.",
  ).nullish(),
  "headers": z.array(AiGatewayNameValuePairInput).describe(
    "Literal non-secret default HTTP headers for agent hooks.",
  ).nullish(),
  "hooks": AiGatewayAgentHooksInput.describe(
    "Lifecycle hooks; requires agent-hook authoring to be enabled on the gateway.",
  ).nullish(),
  "hateSeverity": z.string().describe(
    "Hate-content severity threshold. Known values: Low, Medium, High, None.",
  ).nullish(),
  "violenceSeverity": z.string().describe(
    "Violence-content severity threshold. Known values: Low, Medium, High, None.",
  ).nullish(),
  "sexualSeverity": z.string().describe(
    "Sexual-content severity threshold. Known values: Low, Medium, High, None.",
  ).nullish(),
  "selfHarmSeverity": z.string().describe(
    "Self-harm-content severity threshold. Known values: Low, Medium, High, None.",
  ).nullish(),
  "threshold": z.number().int().describe(
    "Consecutive failure count that opens a fallback circuit.",
  ).nullish(),
  "tripDurationSeconds": z.number().int().describe(
    "Duration for which the fallback circuit remains open.",
  ).nullish(),
  "fallbackTargets": z.array(AiGatewayFallbackTargetInput).describe(
    "Ordered fallback model targets.",
  ).nullish(),
  "action": z.string().describe(
    "IP filtering action. Known values: Allow, Deny.",
  ).nullish(),
  "cidrRanges": z.array(z.string()).describe("CIDR ranges to allow or deny.")
    .nullish(),
  "allowedOrigins": z.array(z.string()).describe(
    "Origins allowed by a CORS policy.",
  ).nullish(),
  "allowedMethods": z.array(z.string()).describe(
    "HTTP methods allowed by a CORS policy.",
  ).nullish(),
  "allowedHeaders": z.array(z.string()).describe(
    "HTTP headers allowed by a CORS policy.",
  ).nullish(),
  "exposeHeaders": z.array(z.string()).describe(
    "Response headers exposed to the browser.",
  ).nullish(),
  "allowCredentials": z.boolean().describe(
    "Whether browsers may send credentials.",
  ).nullish(),
  "terminateUnmatchedRequest": z.boolean().describe(
    "Whether unmatched CORS requests are terminated.",
  ).nullish(),
  "preflightResultMaxAge": z.number().int().describe(
    "Browser preflight cache duration in seconds.",
  ).nullish(),
});

const AiGatewayToolServerPropertiesInput = z.object({
  "displayName": z.string().describe("Display name of the tool server.")
    .nullish(),
  "description": z.string().describe("Description of the tool server.")
    .nullish(),
  "accessState": z.string().describe(
    "Whether the tool server is available to callers. Known values: active, blocked.",
  ).nullish(),
  "toolServerType": z.string().describe(
    "Tool server type. Known values: mcp, openApi, connector.",
  ),
  "versions": z.array(z.string()).describe(
    "Runtime API versions exposed by this tool server.",
  ).nullish(),
  "allowList": z.array(z.string()).describe(
    "Tool names or patterns explicitly allowed.",
  ).nullish(),
  "blockList": z.array(z.string()).describe(
    "Tool names or patterns explicitly blocked.",
  ).nullish(),
  "endpoints": z.array(AiGatewayToolServerEndpointInput).describe(
    "Endpoint configurations exposed by this tool server.",
  ).nullish(),
  "policies": z.array(AiGatewayPolicyInput).describe(
    "Inline policies applied to this tool server.",
  ).nullish(),
  "path": z.string().describe("Runtime path for the tool server.").nullish(),
  "subscriptionRequired": z.boolean().describe(
    "Whether a subscription is required to invoke the tool server.",
  ).nullish(),
});

const AiGatewayDestinationEndpointUpdateInput = z.object({
  "url": z.string().describe("Destination HTTPS or HTTP URL.").nullish(),
});

const AiGatewayMcpUrlConfigurationUpdateInput = z.object({
  "endpoint": AiGatewayDestinationEndpointUpdateInput.describe(
    "Backend MCP server endpoint.",
  ).nullish(),
  "transport": z.string().describe(
    "MCP transport. Known values: streamableHttp.",
  ).nullish(),
});

const AiGatewayOpenApiSpecSourceUpdateInput = z.object({
  "type": z.string().describe("Source type. Known values: inline, url.")
    .nullish(),
  "contentBase64": z.string().meta({ sensitive: true }).describe(
    "Base64-encoded OpenAPI document.",
  ).nullish(),
  "url": z.string().describe("URL of the OpenAPI document.").nullish(),
});

const AiGatewayOpenApiConfigurationUpdateInput = z.object({
  "specSource": AiGatewayOpenApiSpecSourceUpdateInput.describe(
    "OpenAPI document source.",
  ).nullish(),
});

const AiGatewaySecretHeaderUpdateInput = z.object({
  "name": z.string().describe("HTTP header name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe(
    "Secret HTTP header value.",
  ).nullish(),
});

const AiGatewayToolServerAuthenticationUpdateInput = z.object({
  "headers": z.array(AiGatewaySecretHeaderUpdateInput).describe(
    "Static headers injected when calling the endpoint.",
  ).nullish(),
  "oauth2": AiGatewayToolServerOauth2AuthenticationInput.describe(
    "OAuth 2.0 configuration.",
  ).nullish(),
  "managedIdentity": AiGatewayToolServerManagedIdentityAuthenticationInput
    .describe("Managed identity configuration.").nullish(),
});

const AiGatewayToolServerEndpointUpdateInput = z.object({
  "id": z.string().describe("Stable endpoint identifier.").nullish(),
  "namespace": z.string().describe(
    "Optional namespace used to prefix tool names.",
  ).nullish(),
  "kind": z.string().describe("Endpoint type. Known values: mcp, openApi.")
    .nullish(),
  "mcp": AiGatewayMcpUrlConfigurationUpdateInput.describe(
    "Backend MCP configuration.",
  ).nullish(),
  "openApi": AiGatewayOpenApiConfigurationUpdateInput.describe(
    "OpenAPI configuration.",
  ).nullish(),
  "authentication": AiGatewayToolServerAuthenticationUpdateInput.describe(
    "Backend authentication configuration.",
  ).nullish(),
  "tools": z.array(z.string()).describe(
    "Upstream tool names or glob patterns to expose.",
  ).nullish(),
  "mode": z.string().describe(
    "Failure mode when the endpoint fails. Known values: failOpen, failClosed.",
  ).nullish(),
});

const AiGatewayNameValuePairUpdateInput = z.object({
  "name": z.string().describe("Entry name.").nullish(),
  "value": z.string().describe("Entry value.").nullish(),
});

const AiGatewayCostLimitOverrideUpdateInput = z.object({
  "claims": z.array(AiGatewayNameValuePairUpdateInput).describe(
    "Authenticated token claims that must all match; claim names are case-sensitive.",
  ).nullish(),
  "apiKeyResourceId": z.string().describe(
    "Azure resource identifier of the API key selecting this override.",
  ).nullish(),
  "amount": z.number().describe("Override budget in US dollars.").nullish(),
});

const AiGatewayAgentHookAuthenticationUpdateInput = z.object({
  "managedIdentity": AiGatewayManagedIdentityAuthenticationInput.describe(
    "Managed identity configuration for the hook endpoint.",
  ).nullish(),
  "headers": z.array(AiGatewaySecretHeaderUpdateInput).describe(
    "Secret HTTP headers injected when calling the hook endpoint.",
  ).nullish(),
});

const AiGatewayAgentHookUpdateInput = z.object({
  "mode": z.string().describe(
    "Failure mode when the hook call fails. Known values: failOpen, failClosed.",
  ).nullish(),
  "endpoint": AiGatewayDestinationEndpointUpdateInput.describe(
    "Hook destination URL.",
  ).nullish(),
  "authentication": AiGatewayAgentHookAuthenticationUpdateInput.describe(
    "Hook authentication settings.",
  ).nullish(),
  "headers": z.array(AiGatewayNameValuePairUpdateInput).describe(
    "Literal, non-secret HTTP headers.",
  ).nullish(),
});

const AiGatewayAgentHooksUpdateInput = z.object({
  "preToolCall": AiGatewayAgentHookUpdateInput.describe(
    "Hook invoked before calling a tool.",
  ).nullish(),
  "postToolCall": AiGatewayAgentHookUpdateInput.describe(
    "Hook invoked after calling a tool.",
  ).nullish(),
  "preModelCall": AiGatewayAgentHookUpdateInput.describe(
    "Hook invoked before calling a model.",
  ).nullish(),
  "postModelCall": AiGatewayAgentHookUpdateInput.describe(
    "Hook invoked after calling a model.",
  ).nullish(),
});

const AiGatewayFallbackTargetUpdateInput = z.object({
  "modelId": z.string().describe(
    "Resource identifier of a model in the same workspace.",
  ).nullish(),
});

const AiGatewayPolicyUpdateInput = z.object({
  "type": z.string().describe(
    "Policy type. Known values: tokenLimit, contentSafety, fallback, ipFilter, requestRateLimit, cors, costLimit, toolThreatProtection, agentHooks.",
  ).nullish(),
  "scope": z.string().describe(
    "Aggregation scope supported by the policy and its parent resource. Known values: resource, workspace.",
  ).nullish(),
  "id": z.string().describe("Stable identifier for costLimit or agentHooks.")
    .nullish(),
  "count": z.number().int().describe(
    "Token or request count allowed during a tokenLimit or requestRateLimit period.",
  ).nullish(),
  "period": z.string().describe(
    "Counter period. Token limits support minute/hour/day; request rate limits support minute/hour/day or whole-second ISO 8601 durations (e.g., PT37S); cost limits support hour/day/week/month/year. Known values: minute, hour, day, week, month, year.",
  ).nullish(),
  "counterKey": z.array(z.string()).describe(
    "Public dimensions used to partition a token, cost, or request counter.",
  ).nullish(),
  "amount": z.number().describe("Cost budget in US dollars.").nullish(),
  "overrides": z.array(AiGatewayCostLimitOverrideUpdateInput).describe(
    "Ordered cost-budget overrides.",
  ).nullish(),
  "preInvocation": z.boolean().describe(
    "Whether to check tool requests for threats.",
  ).nullish(),
  "postInvocation": z.boolean().describe(
    "Whether to check tool responses for threats.",
  ).nullish(),
  "mode": z.string().describe(
    "Default failure mode for agent hooks. Known values: failOpen, failClosed.",
  ).nullish(),
  "endpoint": AiGatewayDestinationEndpointUpdateInput.describe(
    "Default destination URL for agent hooks.",
  ).nullish(),
  "authentication": AiGatewayAgentHookAuthenticationUpdateInput.describe(
    "Default outbound authentication for agent hooks.",
  ).nullish(),
  "headers": z.array(AiGatewayNameValuePairUpdateInput).describe(
    "Literal non-secret default HTTP headers for agent hooks.",
  ).nullish(),
  "hooks": AiGatewayAgentHooksUpdateInput.describe("Lifecycle hooks to update.")
    .nullish(),
  "hateSeverity": z.string().describe(
    "Hate-content severity threshold. Known values: Low, Medium, High, None.",
  ).nullish(),
  "violenceSeverity": z.string().describe(
    "Violence-content severity threshold. Known values: Low, Medium, High, None.",
  ).nullish(),
  "sexualSeverity": z.string().describe(
    "Sexual-content severity threshold. Known values: Low, Medium, High, None.",
  ).nullish(),
  "selfHarmSeverity": z.string().describe(
    "Self-harm-content severity threshold. Known values: Low, Medium, High, None.",
  ).nullish(),
  "threshold": z.number().int().describe(
    "Consecutive failure count that opens a fallback circuit.",
  ).nullish(),
  "tripDurationSeconds": z.number().int().describe(
    "Duration for which the fallback circuit remains open.",
  ).nullish(),
  "fallbackTargets": z.array(AiGatewayFallbackTargetUpdateInput).describe(
    "Ordered fallback model targets.",
  ).nullish(),
  "action": z.string().describe(
    "IP filtering action. Known values: Allow, Deny.",
  ).nullish(),
  "cidrRanges": z.array(z.string()).describe("CIDR ranges to allow or deny.")
    .nullish(),
  "allowedOrigins": z.array(z.string()).describe(
    "Origins allowed by a CORS policy.",
  ).nullish(),
  "allowedMethods": z.array(z.string()).describe(
    "HTTP methods allowed by a CORS policy.",
  ).nullish(),
  "allowedHeaders": z.array(z.string()).describe(
    "HTTP headers allowed by a CORS policy.",
  ).nullish(),
  "exposeHeaders": z.array(z.string()).describe(
    "Response headers exposed to the browser.",
  ).nullish(),
  "allowCredentials": z.boolean().describe(
    "Whether browsers may send credentials.",
  ).nullish(),
  "terminateUnmatchedRequest": z.boolean().describe(
    "Whether unmatched CORS requests are terminated.",
  ).nullish(),
  "preflightResultMaxAge": z.number().int().describe(
    "Browser preflight cache duration in seconds.",
  ).nullish(),
});

const AiGatewayDestinationEndpointCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
});

const AiGatewayMcpUrlConfigurationCreate: z.ZodType = z.object({
  "endpoint": AiGatewayDestinationEndpointCreate.nullish(),
  "transport": z.string().nullish(),
});

const AiGatewayOpenApiSpecSourceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "contentBase64": z.string().nullish(),
  "url": z.string().nullish(),
});

const AiGatewayOpenApiConfigurationCreate: z.ZodType = z.object({
  "specSource": AiGatewayOpenApiSpecSourceCreate.nullish(),
});

const AiGatewaySecretHeaderCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const AiGatewayToolServerFederationAppCredentialCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const AiGatewayToolServerFederationCreate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "appCredential": AiGatewayToolServerFederationAppCredentialCreate.nullish(),
});

const AiGatewayToolServerTokenExchangeCreate: z.ZodType = z.object({
  "profile": z.string().nullish(),
  "federatedClientApplication": AiGatewayToolServerFederationCreate.nullish(),
  "scopes": z.array(z.string()).nullish(),
});

const AiGatewayToolServerOauth2ParameterCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const AiGatewayToolServerOauth2AuthenticationCreate: z.ZodType = z.object({
  "issuer": z.string().nullish(),
  "authorizationEndpoint": AiGatewayDestinationEndpointCreate.nullish(),
  "tokenEndpoint": AiGatewayDestinationEndpointCreate.nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "scopes": z.array(z.string()).nullish(),
  "grantType": z.string().nullish(),
  "tokenExchange": AiGatewayToolServerTokenExchangeCreate.nullish(),
  "authorizationParameters": z.array(AiGatewayToolServerOauth2ParameterCreate)
    .nullish(),
  "tokenParameters": z.array(AiGatewayToolServerOauth2ParameterCreate)
    .nullish(),
});

const AiGatewayToolServerManagedIdentityAuthenticationCreate: z.ZodType = z
  .object({
    "resource": z.string().nullish(),
    "clientId": z.string().nullish(),
  });

const AiGatewayToolServerAuthenticationCreate: z.ZodType = z.object({
  "headers": z.array(AiGatewaySecretHeaderCreate).nullish(),
  "oauth2": AiGatewayToolServerOauth2AuthenticationCreate.nullish(),
  "managedIdentity": AiGatewayToolServerManagedIdentityAuthenticationCreate
    .nullish(),
});

const AiGatewayToolServerEndpointCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "namespace": z.string().nullish(),
  "kind": z.string().nullish(),
  "mcp": AiGatewayMcpUrlConfigurationCreate.nullish(),
  "openApi": AiGatewayOpenApiConfigurationCreate.nullish(),
  "authentication": AiGatewayToolServerAuthenticationCreate.nullish(),
  "tools": z.array(z.string()).nullish(),
  "mode": z.string().nullish(),
});

const AiGatewayNameValuePairCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const AiGatewayCostLimitOverrideCreate: z.ZodType = z.object({
  "claims": z.array(AiGatewayNameValuePairCreate).nullish(),
  "apiKeyResourceId": z.string().nullish(),
  "amount": z.number().nullish(),
});

const AiGatewayManagedIdentityAuthenticationCreate: z.ZodType = z.object({
  "resource": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const AiGatewayAgentHookAuthenticationCreate: z.ZodType = z.object({
  "managedIdentity": AiGatewayManagedIdentityAuthenticationCreate.nullish(),
  "headers": z.array(AiGatewaySecretHeaderCreate).nullish(),
});

const AiGatewayAgentHookCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "endpoint": AiGatewayDestinationEndpointCreate.nullish(),
  "authentication": AiGatewayAgentHookAuthenticationCreate.nullish(),
  "headers": z.array(AiGatewayNameValuePairCreate).nullish(),
});

const AiGatewayAgentHooksCreate: z.ZodType = z.object({
  "preToolCall": AiGatewayAgentHookCreate.nullish(),
  "postToolCall": AiGatewayAgentHookCreate.nullish(),
  "preModelCall": AiGatewayAgentHookCreate.nullish(),
  "postModelCall": AiGatewayAgentHookCreate.nullish(),
});

const AiGatewayFallbackTargetCreate: z.ZodType = z.object({
  "modelId": z.string().nullish(),
});

const AiGatewayPolicyCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "scope": z.string().nullish(),
  "id": z.string().nullish(),
  "count": z.number().int().nullish(),
  "period": z.string().nullish(),
  "counterKey": z.array(z.string()).nullish(),
  "amount": z.number().nullish(),
  "overrides": z.array(AiGatewayCostLimitOverrideCreate).nullish(),
  "preInvocation": z.boolean().nullish(),
  "postInvocation": z.boolean().nullish(),
  "mode": z.string().nullish(),
  "endpoint": AiGatewayDestinationEndpointCreate.nullish(),
  "authentication": AiGatewayAgentHookAuthenticationCreate.nullish(),
  "headers": z.array(AiGatewayNameValuePairCreate).nullish(),
  "hooks": AiGatewayAgentHooksCreate.nullish(),
  "hateSeverity": z.string().nullish(),
  "violenceSeverity": z.string().nullish(),
  "sexualSeverity": z.string().nullish(),
  "selfHarmSeverity": z.string().nullish(),
  "threshold": z.number().int().nullish(),
  "tripDurationSeconds": z.number().int().nullish(),
  "fallbackTargets": z.array(AiGatewayFallbackTargetCreate).nullish(),
  "action": z.string().nullish(),
  "cidrRanges": z.array(z.string()).nullish(),
  "allowedOrigins": z.array(z.string()).nullish(),
  "allowedMethods": z.array(z.string()).nullish(),
  "allowedHeaders": z.array(z.string()).nullish(),
  "exposeHeaders": z.array(z.string()).nullish(),
  "allowCredentials": z.boolean().nullish(),
  "terminateUnmatchedRequest": z.boolean().nullish(),
  "preflightResultMaxAge": z.number().int().nullish(),
});

const AiGatewayToolServerPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "accessState": z.string().nullish(),
  "toolServerType": z.string().nullish(),
  "versions": z.array(z.string()).nullish(),
  "allowList": z.array(z.string()).nullish(),
  "blockList": z.array(z.string()).nullish(),
  "endpoints": z.array(AiGatewayToolServerEndpointCreate).nullish(),
  "policies": z.array(AiGatewayPolicyCreate).nullish(),
  "path": z.string().nullish(),
  "subscriptionRequired": z.boolean().nullish(),
});

const AiGatewayDestinationEndpointUpdateUpdate: z.ZodType = z.object({
  "url": z.string().nullish(),
});

const AiGatewayMcpUrlConfigurationUpdateUpdate: z.ZodType = z.object({
  "endpoint": AiGatewayDestinationEndpointUpdateUpdate.nullish(),
  "transport": z.string().nullish(),
});

const AiGatewayOpenApiSpecSourceUpdateUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "contentBase64": z.string().nullish(),
  "url": z.string().nullish(),
});

const AiGatewayOpenApiConfigurationUpdateUpdate: z.ZodType = z.object({
  "specSource": AiGatewayOpenApiSpecSourceUpdateUpdate.nullish(),
});

const AiGatewaySecretHeaderUpdateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const AiGatewayDestinationEndpointUpdate: z.ZodType = z.object({
  "url": z.string().nullish(),
});

const AiGatewayToolServerFederationAppCredentialUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const AiGatewayToolServerFederationUpdate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "appCredential": AiGatewayToolServerFederationAppCredentialUpdate.nullish(),
});

const AiGatewayToolServerTokenExchangeUpdate: z.ZodType = z.object({
  "profile": z.string().nullish(),
  "federatedClientApplication": AiGatewayToolServerFederationUpdate.nullish(),
  "scopes": z.array(z.string()).nullish(),
});

const AiGatewayToolServerOauth2ParameterUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const AiGatewayToolServerOauth2AuthenticationUpdate: z.ZodType = z.object({
  "issuer": z.string().nullish(),
  "authorizationEndpoint": AiGatewayDestinationEndpointUpdate.nullish(),
  "tokenEndpoint": AiGatewayDestinationEndpointUpdate.nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "scopes": z.array(z.string()).nullish(),
  "grantType": z.string().nullish(),
  "tokenExchange": AiGatewayToolServerTokenExchangeUpdate.nullish(),
  "authorizationParameters": z.array(AiGatewayToolServerOauth2ParameterUpdate)
    .nullish(),
  "tokenParameters": z.array(AiGatewayToolServerOauth2ParameterUpdate)
    .nullish(),
});

const AiGatewayToolServerManagedIdentityAuthenticationUpdate: z.ZodType = z
  .object({
    "resource": z.string().nullish(),
    "clientId": z.string().nullish(),
  });

const AiGatewayToolServerAuthenticationUpdateUpdate: z.ZodType = z.object({
  "headers": z.array(AiGatewaySecretHeaderUpdateUpdate).nullish(),
  "oauth2": AiGatewayToolServerOauth2AuthenticationUpdate.nullish(),
  "managedIdentity": AiGatewayToolServerManagedIdentityAuthenticationUpdate
    .nullish(),
});

const AiGatewayToolServerEndpointUpdateUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "namespace": z.string().nullish(),
  "kind": z.string().nullish(),
  "mcp": AiGatewayMcpUrlConfigurationUpdateUpdate.nullish(),
  "openApi": AiGatewayOpenApiConfigurationUpdateUpdate.nullish(),
  "authentication": AiGatewayToolServerAuthenticationUpdateUpdate.nullish(),
  "tools": z.array(z.string()).nullish(),
  "mode": z.string().nullish(),
});

const AiGatewayNameValuePairUpdateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const AiGatewayCostLimitOverrideUpdateUpdate: z.ZodType = z.object({
  "claims": z.array(AiGatewayNameValuePairUpdateUpdate).nullish(),
  "apiKeyResourceId": z.string().nullish(),
  "amount": z.number().nullish(),
});

const AiGatewayManagedIdentityAuthenticationUpdate: z.ZodType = z.object({
  "resource": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const AiGatewayAgentHookAuthenticationUpdateUpdate: z.ZodType = z.object({
  "managedIdentity": AiGatewayManagedIdentityAuthenticationUpdate.nullish(),
  "headers": z.array(AiGatewaySecretHeaderUpdateUpdate).nullish(),
});

const AiGatewayAgentHookUpdateUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "endpoint": AiGatewayDestinationEndpointUpdateUpdate.nullish(),
  "authentication": AiGatewayAgentHookAuthenticationUpdateUpdate.nullish(),
  "headers": z.array(AiGatewayNameValuePairUpdateUpdate).nullish(),
});

const AiGatewayAgentHooksUpdateUpdate: z.ZodType = z.object({
  "preToolCall": AiGatewayAgentHookUpdateUpdate.nullish(),
  "postToolCall": AiGatewayAgentHookUpdateUpdate.nullish(),
  "preModelCall": AiGatewayAgentHookUpdateUpdate.nullish(),
  "postModelCall": AiGatewayAgentHookUpdateUpdate.nullish(),
});

const AiGatewayFallbackTargetUpdateUpdate: z.ZodType = z.object({
  "modelId": z.string().nullish(),
});

const AiGatewayPolicyUpdateUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "scope": z.string().nullish(),
  "id": z.string().nullish(),
  "count": z.number().int().nullish(),
  "period": z.string().nullish(),
  "counterKey": z.array(z.string()).nullish(),
  "amount": z.number().nullish(),
  "overrides": z.array(AiGatewayCostLimitOverrideUpdateUpdate).nullish(),
  "preInvocation": z.boolean().nullish(),
  "postInvocation": z.boolean().nullish(),
  "mode": z.string().nullish(),
  "endpoint": AiGatewayDestinationEndpointUpdateUpdate.nullish(),
  "authentication": AiGatewayAgentHookAuthenticationUpdateUpdate.nullish(),
  "headers": z.array(AiGatewayNameValuePairUpdateUpdate).nullish(),
  "hooks": AiGatewayAgentHooksUpdateUpdate.nullish(),
  "hateSeverity": z.string().nullish(),
  "violenceSeverity": z.string().nullish(),
  "sexualSeverity": z.string().nullish(),
  "selfHarmSeverity": z.string().nullish(),
  "threshold": z.number().int().nullish(),
  "tripDurationSeconds": z.number().int().nullish(),
  "fallbackTargets": z.array(AiGatewayFallbackTargetUpdateUpdate).nullish(),
  "action": z.string().nullish(),
  "cidrRanges": z.array(z.string()).nullish(),
  "allowedOrigins": z.array(z.string()).nullish(),
  "allowedMethods": z.array(z.string()).nullish(),
  "allowedHeaders": z.array(z.string()).nullish(),
  "exposeHeaders": z.array(z.string()).nullish(),
  "allowCredentials": z.boolean().nullish(),
  "terminateUnmatchedRequest": z.boolean().nullish(),
  "preflightResultMaxAge": z.number().int().nullish(),
});

const AiGatewayToolServerUpdatePropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "accessState": z.string().nullish(),
  "toolServerType": z.string().nullish(),
  "versions": z.array(z.string()).nullish(),
  "allowList": z.array(z.string()).nullish(),
  "blockList": z.array(z.string()).nullish(),
  "endpoints": z.array(AiGatewayToolServerEndpointUpdateUpdate).nullish(),
  "policies": z.array(AiGatewayPolicyUpdateUpdate).nullish(),
  "path": z.string().nullish(),
  "subscriptionRequired": z.boolean().nullish(),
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

const AiGatewayDestinationEndpoint = z.looseObject({
  "url": z.string().describe("Destination HTTPS or HTTP URL.").nullish(),
});

const AiGatewayMcpUrlConfiguration = z.looseObject({
  "endpoint": AiGatewayDestinationEndpoint.describe(
    "Backend MCP server endpoint.",
  ).nullish(),
  "transport": z.string().describe("MCP transport.").nullish(),
});

const AiGatewayOpenApiSpecSource = z.looseObject({
  "type": z.string().describe("Source type.").nullish(),
  "contentBase64": z.string().meta({ sensitive: true }).describe(
    "Base64-encoded OpenAPI document. Required when type is inline.",
  ).nullish(),
  "url": z.string().describe(
    "URL of the OpenAPI document. Required when type is url.",
  ).nullish(),
});

const AiGatewayOpenApiConfiguration = z.looseObject({
  "specSource": AiGatewayOpenApiSpecSource.describe("OpenAPI document source.")
    .nullish(),
});

const AiGatewaySecretHeader = z.looseObject({
  "name": z.string().describe("HTTP header name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe(
    "Secret HTTP header value. Omitted from ordinary read responses.",
  ).nullish(),
});

const AiGatewayToolServerFederationAppCredential = z.looseObject({
  "type": z.string().describe("Federation application credential type.")
    .nullish(),
  "clientId": z.string().describe(
    "Client ID of a user-assigned managed identity available to this AI Gateway.",
  ).nullish(),
});

const AiGatewayToolServerFederation = z.looseObject({
  "applicationId": z.string().describe(
    "Application (client) ID of the customer-owned federation application.",
  ).nullish(),
  "appCredential": AiGatewayToolServerFederationAppCredential.describe(
    "Credential used to authenticate the federation application.",
  ).nullish(),
});

const AiGatewayToolServerTokenExchange = z.looseObject({
  "profile": z.string().describe("Token-exchange profile.").nullish(),
  "federatedClientApplication": AiGatewayToolServerFederation.describe(
    "Customer-owned federated client application identity.",
  ).nullish(),
  "scopes": z.array(z.string()).describe(
    "Delegated scopes requested from the target tool server resource.",
  ).nullish(),
});

const AiGatewayToolServerOauth2Parameter = z.looseObject({
  "name": z.string().describe("OAuth parameter name.").nullish(),
  "value": z.string().describe("OAuth parameter value.").nullish(),
});

const AiGatewayToolServerOauth2Authentication = z.looseObject({
  "issuer": z.string().describe(
    "Expected OAuth authorization-server issuer for remote MCP discovery.",
  ).nullish(),
  "authorizationEndpoint": AiGatewayDestinationEndpoint.describe(
    "OAuth authorization endpoint.",
  ).nullish(),
  "tokenEndpoint": AiGatewayDestinationEndpoint.describe(
    "OAuth token endpoint.",
  ).nullish(),
  "clientId": z.string().describe("OAuth client identifier.").nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "OAuth client secret.",
  ).nullish(),
  "scopes": z.array(z.string()).describe("OAuth scopes to request.").nullish(),
  "grantType": z.string().describe("OAuth grant type.").nullish(),
  "tokenExchange": AiGatewayToolServerTokenExchange.describe(
    "Chained token-exchange configuration.",
  ).nullish(),
  "authorizationParameters": z.array(AiGatewayToolServerOauth2Parameter)
    .describe("Additional authorization endpoint parameters.").nullish(),
  "tokenParameters": z.array(AiGatewayToolServerOauth2Parameter).describe(
    "Additional token endpoint parameters.",
  ).nullish(),
  "status": z.string().describe("Current OAuth connection status.").nullish(),
  "loginLink": z.string().describe(
    "Login link used to complete interactive authorization.",
  ).nullish(),
  "statusUpdatedUtc": z.string().describe(
    "UTC timestamp of the last OAuth connection-status transition.",
  ).nullish(),
});

const AiGatewayToolServerManagedIdentityAuthentication = z.looseObject({
  "resource": z.string().describe(
    "Token audience for managed identity authentication.",
  ).nullish(),
  "clientId": z.string().describe(
    "Client ID of a user-assigned managed identity.",
  ).nullish(),
});

const AiGatewayToolServerAuthentication = z.looseObject({
  "headers": z.array(AiGatewaySecretHeader).describe(
    "Static headers injected when calling the endpoint.",
  ).nullish(),
  "oauth2": AiGatewayToolServerOauth2Authentication.describe(
    "OAuth 2.0 configuration.",
  ).nullish(),
  "managedIdentity": AiGatewayToolServerManagedIdentityAuthentication.describe(
    "Managed identity configuration.",
  ).nullish(),
});

const AiGatewayToolServerEndpoint = z.looseObject({
  "id": z.string().describe(
    "Stable endpoint identifier. Up to 64 alphanumeric characters or hyphens, starting and ending with an alphanumeric character. Generated when omitted.",
  ).nullish(),
  "namespace": z.string().describe(
    "Optional namespace used to prefix tool names.",
  ).nullish(),
  "kind": z.string().describe("Endpoint type.").nullish(),
  "mcp": AiGatewayMcpUrlConfiguration.describe(
    "Backend MCP configuration. Required when kind is mcp.",
  ).nullish(),
  "openApi": AiGatewayOpenApiConfiguration.describe(
    "OpenAPI configuration. Required when kind is openApi.",
  ).nullish(),
  "authentication": AiGatewayToolServerAuthentication.describe(
    "Backend authentication configuration.",
  ).nullish(),
  "tools": z.array(z.string()).describe(
    "Upstream tool names or glob patterns to expose.",
  ).nullish(),
  "mode": z.string().describe(
    "Failure mode when the endpoint fails. Defaults to failOpen.",
  ).nullish(),
});

const AiGatewayNameValuePair = z.looseObject({
  "name": z.string().describe("Entry name.").nullish(),
  "value": z.string().describe("Entry value.").nullish(),
});

const AiGatewayCostLimitOverride = z.looseObject({
  "claims": z.array(AiGatewayNameValuePair).describe(
    "Authenticated token claims that must all match; claim names are case-sensitive.",
  ).nullish(),
  "apiKeyResourceId": z.string().describe(
    "Azure resource identifier of the API key selecting this override.",
  ).nullish(),
  "amount": z.number().describe("Override budget in US dollars.").nullish(),
});

const AiGatewayManagedIdentityAuthentication = z.looseObject({
  "resource": z.string().describe(
    "Target Entra resource or audience URI requested for managed identity authentication.",
  ).nullish(),
  "clientId": z.string().describe(
    "Client ID of a user-assigned managed identity; omit for system-assigned identity.",
  ).nullish(),
});

const AiGatewayAgentHookAuthentication = z.looseObject({
  "managedIdentity": AiGatewayManagedIdentityAuthentication.describe(
    "Managed identity configuration for the hook endpoint.",
  ).nullish(),
  "headers": z.array(AiGatewaySecretHeader).describe(
    "Secret HTTP headers injected when calling the hook endpoint.",
  ).nullish(),
});

const AiGatewayAgentHook = z.looseObject({
  "mode": z.string().describe("Failure mode when the hook call fails.")
    .nullish(),
  "endpoint": AiGatewayDestinationEndpoint.describe("Hook destination URL.")
    .nullish(),
  "authentication": AiGatewayAgentHookAuthentication.describe(
    "Hook authentication settings.",
  ).nullish(),
  "headers": z.array(AiGatewayNameValuePair).describe(
    "Literal, non-secret HTTP headers, returned by read operations.",
  ).nullish(),
});

const AiGatewayAgentHooks = z.looseObject({
  "preToolCall": AiGatewayAgentHook.describe(
    "Hook invoked before calling a tool.",
  ).nullish(),
  "postToolCall": AiGatewayAgentHook.describe(
    "Hook invoked after calling a tool.",
  ).nullish(),
  "preModelCall": AiGatewayAgentHook.describe(
    "Hook invoked before calling a model.",
  ).nullish(),
  "postModelCall": AiGatewayAgentHook.describe(
    "Hook invoked after calling a model.",
  ).nullish(),
});

const AiGatewayFallbackTarget = z.looseObject({
  "modelId": z.string().describe(
    "Resource identifier of a model in the same workspace.",
  ).nullish(),
});

const AiGatewayPolicy = z.looseObject({
  "type": z.string().describe("Policy type.").nullish(),
  "scope": z.string().describe(
    "Policy scope. Workspace counter policies use workspace; other policies use resource. Agent hooks require an explicit resource scope.",
  ).nullish(),
  "id": z.string().describe(
    "Stable identifier, required for costLimit and agentHooks policies.",
  ).nullish(),
  "count": z.number().int().describe(
    "Token or request count allowed during a tokenLimit or requestRateLimit period.",
  ).nullish(),
  "period": z.string().describe(
    "Counter period. Token limits support minute/hour/day; request rate limits support minute/hour/day or whole-second ISO 8601 durations (e.g., PT37S); cost limits support hour/day/week/month/year.",
  ).nullish(),
  "counterKey": z.array(z.string()).describe(
    "Unique public dimensions used to partition a token, cost, or request counter.",
  ).nullish(),
  "amount": z.number().describe("Cost budget in US dollars.").nullish(),
  "overrides": z.array(AiGatewayCostLimitOverride).describe(
    "Ordered cost-budget overrides; supported only for counterKey [identity]. The first match wins.",
  ).nullish(),
  "preInvocation": z.boolean().describe(
    "Whether to check tool requests for threats.",
  ).nullish(),
  "postInvocation": z.boolean().describe(
    "Whether to check tool responses for threats.",
  ).nullish(),
  "mode": z.string().describe("Default failure mode for agent hooks.")
    .nullish(),
  "endpoint": AiGatewayDestinationEndpoint.describe(
    "Default destination URL for agent hooks.",
  ).nullish(),
  "authentication": AiGatewayAgentHookAuthentication.describe(
    "Default outbound authentication for agent hooks.",
  ).nullish(),
  "headers": z.array(AiGatewayNameValuePair).describe(
    "Literal non-secret default HTTP headers for agent hooks.",
  ).nullish(),
  "hooks": AiGatewayAgentHooks.describe(
    "Lifecycle hooks; requires agent-hook authoring to be enabled on the gateway.",
  ).nullish(),
  "hateSeverity": z.string().describe("Hate-content severity threshold.")
    .nullish(),
  "violenceSeverity": z.string().describe(
    "Violence-content severity threshold.",
  ).nullish(),
  "sexualSeverity": z.string().describe("Sexual-content severity threshold.")
    .nullish(),
  "selfHarmSeverity": z.string().describe(
    "Self-harm-content severity threshold.",
  ).nullish(),
  "threshold": z.number().int().describe(
    "Consecutive failure count that opens a fallback circuit.",
  ).nullish(),
  "tripDurationSeconds": z.number().int().describe(
    "Duration for which the fallback circuit remains open.",
  ).nullish(),
  "fallbackTargets": z.array(AiGatewayFallbackTarget).describe(
    "Ordered fallback model targets.",
  ).nullish(),
  "action": z.string().describe("IP filtering action.").nullish(),
  "cidrRanges": z.array(z.string()).describe("CIDR ranges to allow or deny.")
    .nullish(),
  "allowedOrigins": z.array(z.string()).describe(
    "Origins allowed by a CORS policy.",
  ).nullish(),
  "allowedMethods": z.array(z.string()).describe(
    "HTTP methods allowed by a CORS policy.",
  ).nullish(),
  "allowedHeaders": z.array(z.string()).describe(
    "HTTP headers allowed by a CORS policy.",
  ).nullish(),
  "exposeHeaders": z.array(z.string()).describe(
    "Response headers exposed to the browser.",
  ).nullish(),
  "allowCredentials": z.boolean().describe(
    "Whether browsers may send credentials.",
  ).nullish(),
  "terminateUnmatchedRequest": z.boolean().describe(
    "Whether unmatched CORS requests are terminated.",
  ).nullish(),
  "preflightResultMaxAge": z.number().int().describe(
    "Browser preflight cache duration in seconds.",
  ).nullish(),
});

const AiGatewayEndpoint = z.looseObject({
  "url": z.string().describe("Complete HTTPS invocation URL.").nullish(),
  "baseUrl": z.string().describe(
    "HTTPS base URL for SDKs that construct operation paths, when metadata is enabled.",
  ).nullish(),
  "api": z.string().describe(
    "API identifier relative to the provider prefix, when metadata is enabled.",
  ).nullish(),
});

const AiGatewayToolServerProperties = z.looseObject({
  "displayName": z.string().describe("Display name of the tool server.")
    .nullish(),
  "description": z.string().describe("Description of the tool server.")
    .nullish(),
  "accessState": z.string().describe(
    "Whether the tool server is available to callers.",
  ).nullish(),
  "toolServerType": z.string().describe("Tool server type.").nullish(),
  "versions": z.array(z.string()).describe(
    "Runtime API versions exposed by this tool server.",
  ).nullish(),
  "allowList": z.array(z.string()).describe(
    "Tool names or patterns explicitly allowed.",
  ).nullish(),
  "blockList": z.array(z.string()).describe(
    "Tool names or patterns explicitly blocked.",
  ).nullish(),
  "endpoints": z.array(AiGatewayToolServerEndpoint).describe(
    "Endpoint configurations exposed by this tool server.",
  ).nullish(),
  "policies": z.array(AiGatewayPolicy).describe(
    "Inline policies applied to this tool server.",
  ).nullish(),
  "path": z.string().describe("Runtime path for the tool server.").nullish(),
  "subscriptionRequired": z.boolean().describe(
    "Whether a subscription is required to invoke the tool server.",
  ).nullish(),
  "gatewayEndpoints": z.array(AiGatewayEndpoint).describe(
    "Read-only invocation URLs, with optional SDK metadata when endpoint enrichment is enabled.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const AiGatewayToolServerResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the AiGatewayToolServerResource")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AiGatewayToolServerProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AiGatewayToolServerPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AiGatewayToolServerUpdatePropertiesUpdate.nullish(),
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
  "aiGatewayName": z.string().describe("Path parameter aiGatewayName.")
    .optional(),
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the aigateway-workspace-tool-server (path parameter toolServerName).",
  ).optional(),
  "properties": z.object({
    "displayName": z.string().describe("Display name of the tool server.")
      .nullish(),
    "description": z.string().describe("Description of the tool server.")
      .nullish(),
    "accessState": z.string().describe(
      "Whether the tool server is available to callers. Known values: active, blocked.",
    ).nullish(),
    "toolServerType": z.string().describe(
      "Tool server type. Known values: mcp, openApi, connector.",
    ).nullish(),
    "versions": z.array(z.string()).describe(
      "Runtime API versions exposed by this tool server.",
    ).nullish(),
    "allowList": z.array(z.string()).describe(
      "Tool names or patterns explicitly allowed.",
    ).nullish(),
    "blockList": z.array(z.string()).describe(
      "Tool names or patterns explicitly blocked.",
    ).nullish(),
    "endpoints": z.union([
      z.array(AiGatewayToolServerEndpointInput),
      z.array(AiGatewayToolServerEndpointUpdateInput),
    ]).describe("Endpoint configurations exposed by this tool server.")
      .nullish(),
    "policies": z.union([
      z.array(AiGatewayPolicyInput),
      z.array(AiGatewayPolicyUpdateInput),
    ]).describe("Inline policies applied to this tool server.").nullish(),
    "path": z.string().describe("Runtime path for the tool server.").nullish(),
    "subscriptionRequired": z.boolean().describe(
      "Whether a subscription is required to invoke the tool server.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.ApiManagement/aigateways/workspaces/toolServers. Registered at `@swamp/azure/apimanagement/aigateway-workspace-tool-server`. */
export const model = {
  type: "@swamp/azure/apimanagement/aigateway-workspace-tool-server",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ApiManagement/aigateways/workspaces/toolServers as last read from Azure",
      schema: AiGatewayToolServerResource,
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
        "A aigateway-workspace-tool-server found by list, named from its ARM ID",
      schema: AiGatewayToolServerResource,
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
        "Create the aigateway-workspace-tool-server, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the resource. Required for an update.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow creating a new resource, but prevent updating an existing resource.",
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
      description: "Get a AiGatewayToolServerResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the aigateway-workspace-tool-server is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a AiGatewayToolServerResource",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The If-Match header that makes a request conditional.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a AiGatewayToolServerResource",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The If-Match header that makes a request conditional.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List aigateway-workspace-tool-server resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
      arguments: z.object({
        listOperation: z.enum(["listByWorkspace"]).default("listByWorkspace")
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
    "listSecrets": {
      description: "Lists secret values configured on tool server endpoints.",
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
    "getOauth2LoginLinks": {
      description:
        "Gets links to complete OAuth consent for a tool server endpoint.",
      arguments: z.object({
        "endpointId": z.string().describe(
          "Identifier of the endpoint configured on the tool server.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getOauth2LoginLinks"],
          "getOauth2LoginLinks",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
