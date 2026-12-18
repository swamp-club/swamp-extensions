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

// Auto-generated extension model for @swamp/azure/apimanagement/aigateway-workspace-alias
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/aigateways/workspaces/aliases.
 *
 * A stable client-facing model identity backed by an ordered pool of models.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/aliases/{aliasId}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/aliases/{aliasId}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/aliases/{aliasId}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/aliases/{aliasId}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/aliases",
    "lro": false,
    "query": [],
    "bodyFields": null,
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
    "resourceType": "aigateways/workspaces/aliases",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/aliases/{aliasId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "aiGatewayName": "aiGatewayName",
      "workspaceName": "workspaceName",
      "aliasId": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AiGatewayAliasTargetInput = z.object({
  "resourceId": z.string().describe(
    "Azure resource identifier of the target model in the default workspace.",
  ),
  "selectorModelName": z.string().describe(
    "Unversioned canonical model name grouping equivalent serving deployments.",
  ).nullish(),
  "when": z.string().describe(
    "Optional Boolean CEL expression wrapped in @cel(...) controlling eligibility for new backend selections.",
  ).nullish(),
  "priority": z.number().int().describe(
    "Routing priority. Lower values are preferred; the effective default is zero.",
  ).nullish(),
  "weight": z.number().int().describe(
    "Relative selection weight within a priority group. The effective default is one.",
  ).nullish(),
});

const AiGatewaySessionBackendPreferenceInput = z.object({
  "key": z.string().describe(
    "CEL expression returning the caller session key.",
  ),
});

const AiGatewayModelSelectionInput = z.object({
  "objective": z.string().describe(
    "Configured quality/cost objective. Known values: Balanced, Cost, Quality.",
  ),
  "allowedRequestOverrides": z.array(z.string()).describe(
    "Allowed per-request behaviors. Omitting the property or sending an empty array denies overrides and disables function-tool compatibility filtering.",
  ).nullish(),
});

const AiGatewayAliasFailureRuleInput = z.object({
  "when": z.string().describe(
    "Boolean @cel(...) expression evaluated against the current routing failure.",
  ),
  "retryAttempts": z.number().int().describe(
    "Maximum additional attempts on the same backend; defaults to zero.",
  ).nullish(),
  "excludeFor": z.string().describe(
    "Optional ISO 8601 duration or duration-valued @cel(...) expression for excluding the failed backend.",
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

const AiGatewayDestinationEndpointInput = z.object({
  "url": z.string().describe("Destination HTTPS or HTTP URL."),
});

const AiGatewayManagedIdentityAuthenticationInput = z.object({
  "resource": z.string().describe(
    "Target Entra resource or audience URI requested for managed identity authentication.",
  ).nullish(),
  "clientId": z.string().describe(
    "Client ID of a user-assigned managed identity; omit for system-assigned identity.",
  ).nullish(),
});

const AiGatewaySecretHeaderInput = z.object({
  "name": z.string().describe("HTTP header name."),
  "value": z.string().meta({ sensitive: true }).describe(
    "Secret HTTP header value. Omitted from ordinary read responses.",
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

const AiGatewayAliasPropertiesInput = z.object({
  "aliasName": z.string().describe(
    "Client-facing routing name sent in the request model field.",
  ).nullish(),
  "description": z.string().describe("Description of the alias.").nullish(),
  "backendModels": z.array(AiGatewayAliasTargetInput).describe(
    "Ordered target models used for routing.",
  ),
  "selectionOrder": z.array(z.string()).describe("Ordered routing stages.")
    .nullish(),
  "sessionBackendPreference": AiGatewaySessionBackendPreferenceInput.describe(
    "Stateless backend preference using an existing caller session key.",
  ).nullish(),
  "autoModelSelection": AiGatewayModelSelectionInput.describe(
    "Automatic model selection settings used with the autoModelSelection stage.",
  ).nullish(),
  "failures": z.array(AiGatewayAliasFailureRuleInput).describe(
    "Ordered failure rules; only the first matching rule is applied.",
  ).nullish(),
  "maxRetryAttempts": z.number().int().describe(
    "Maximum additional backend attempts after the first request.",
  ).nullish(),
  "policies": z.array(AiGatewayPolicyInput).describe(
    "Inline policies applied to requests routed through the alias.",
  ).nullish(),
});

const AiGatewayAliasTargetUpdateInput = z.object({
  "resourceId": z.string().describe(
    "Azure resource identifier of the target model in the default workspace.",
  ).nullish(),
  "selectorModelName": z.string().describe(
    "Unversioned canonical model name grouping equivalent serving deployments.",
  ).nullish(),
  "when": z.string().describe(
    "Optional Boolean CEL expression wrapped in @cel(...) controlling eligibility for new backend selections.",
  ).nullish(),
  "priority": z.number().int().describe(
    "Routing priority. Lower values are preferred; the effective default is zero.",
  ).nullish(),
  "weight": z.number().int().describe(
    "Relative selection weight within a priority group. The effective default is one.",
  ).nullish(),
});

const AiGatewayAliasFailureRuleUpdateInput = z.object({
  "when": z.string().describe(
    "Boolean @cel(...) expression evaluated against the current routing failure.",
  ).nullish(),
  "retryAttempts": z.number().int().describe(
    "Maximum additional attempts on the same backend; defaults to zero.",
  ).nullish(),
  "excludeFor": z.string().describe(
    "Optional ISO 8601 duration or duration-valued @cel(...) expression for excluding the failed backend.",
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

const AiGatewayDestinationEndpointUpdateInput = z.object({
  "url": z.string().describe("Destination HTTPS or HTTP URL.").nullish(),
});

const AiGatewaySecretHeaderUpdateInput = z.object({
  "name": z.string().describe("HTTP header name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe(
    "Secret HTTP header value.",
  ).nullish(),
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

const AiGatewayAliasTargetCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "selectorModelName": z.string().nullish(),
  "when": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "weight": z.number().int().nullish(),
});

const AiGatewaySessionBackendPreferenceCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
});

const AiGatewayModelSelectionCreate: z.ZodType = z.object({
  "objective": z.string().nullish(),
  "allowedRequestOverrides": z.array(z.string()).nullish(),
});

const AiGatewayAliasFailureRuleCreate: z.ZodType = z.object({
  "when": z.string().nullish(),
  "retryAttempts": z.number().int().nullish(),
  "excludeFor": z.string().nullish(),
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

const AiGatewayDestinationEndpointCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
});

const AiGatewayManagedIdentityAuthenticationCreate: z.ZodType = z.object({
  "resource": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const AiGatewaySecretHeaderCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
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

const AiGatewayAliasPropertiesCreate: z.ZodType = z.object({
  "aliasName": z.string().nullish(),
  "description": z.string().nullish(),
  "backendModels": z.array(AiGatewayAliasTargetCreate).nullish(),
  "selectionOrder": z.array(z.string()).nullish(),
  "sessionBackendPreference": AiGatewaySessionBackendPreferenceCreate.nullish(),
  "autoModelSelection": AiGatewayModelSelectionCreate.nullish(),
  "failures": z.array(AiGatewayAliasFailureRuleCreate).nullish(),
  "maxRetryAttempts": z.number().int().nullish(),
  "policies": z.array(AiGatewayPolicyCreate).nullish(),
});

const AiGatewayAliasTargetUpdateUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "selectorModelName": z.string().nullish(),
  "when": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "weight": z.number().int().nullish(),
});

const AiGatewaySessionBackendPreferenceUpdateUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
});

const AiGatewayModelSelectionUpdateUpdate: z.ZodType = z.object({
  "objective": z.string().nullish(),
  "allowedRequestOverrides": z.array(z.string()).nullish(),
});

const AiGatewayAliasFailureRuleUpdateUpdate: z.ZodType = z.object({
  "when": z.string().nullish(),
  "retryAttempts": z.number().int().nullish(),
  "excludeFor": z.string().nullish(),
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

const AiGatewayDestinationEndpointUpdateUpdate: z.ZodType = z.object({
  "url": z.string().nullish(),
});

const AiGatewayManagedIdentityAuthenticationUpdate: z.ZodType = z.object({
  "resource": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const AiGatewaySecretHeaderUpdateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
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

const AiGatewayAliasUpdatePropertiesUpdate: z.ZodType = z.object({
  "aliasName": z.string().nullish(),
  "description": z.string().nullish(),
  "backendModels": z.array(AiGatewayAliasTargetUpdateUpdate).nullish(),
  "selectionOrder": z.array(z.string()).nullish(),
  "sessionBackendPreference": AiGatewaySessionBackendPreferenceUpdateUpdate
    .nullish(),
  "autoModelSelection": AiGatewayModelSelectionUpdateUpdate.nullish(),
  "failures": z.array(AiGatewayAliasFailureRuleUpdateUpdate).nullish(),
  "maxRetryAttempts": z.number().int().nullish(),
  "policies": z.array(AiGatewayPolicyUpdateUpdate).nullish(),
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

const AiGatewayAliasTarget = z.looseObject({
  "resourceId": z.string().describe(
    "Azure resource identifier of the target model in the default workspace.",
  ).nullish(),
  "selectorModelName": z.string().describe(
    "Unversioned canonical model name grouping equivalent serving deployments.",
  ).nullish(),
  "when": z.string().describe(
    "Optional Boolean CEL expression wrapped in @cel(...) controlling eligibility for new backend selections.",
  ).nullish(),
  "priority": z.number().int().describe(
    "Routing priority. Lower values are preferred; the effective default is zero.",
  ).nullish(),
  "weight": z.number().int().describe(
    "Relative selection weight within a priority group. The effective default is one.",
  ).nullish(),
});

const AiGatewaySessionBackendPreference = z.looseObject({
  "key": z.string().describe("CEL expression returning the caller session key.")
    .nullish(),
});

const AiGatewayModelSelection = z.looseObject({
  "objective": z.string().describe("Configured quality/cost objective.")
    .nullish(),
  "allowedRequestOverrides": z.array(z.string()).describe(
    "Allowed per-request behaviors. Omitting the property or sending an empty array denies overrides and disables function-tool compatibility filtering.",
  ).nullish(),
});

const AiGatewayAliasFailureRule = z.looseObject({
  "when": z.string().describe(
    "Boolean @cel(...) expression evaluated against the current routing failure.",
  ).nullish(),
  "retryAttempts": z.number().int().describe(
    "Maximum additional attempts on the same backend; defaults to zero.",
  ).nullish(),
  "excludeFor": z.string().describe(
    "Optional ISO 8601 duration or duration-valued @cel(...) expression for excluding the failed backend.",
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

const AiGatewayDestinationEndpoint = z.looseObject({
  "url": z.string().describe("Destination HTTPS or HTTP URL.").nullish(),
});

const AiGatewayManagedIdentityAuthentication = z.looseObject({
  "resource": z.string().describe(
    "Target Entra resource or audience URI requested for managed identity authentication.",
  ).nullish(),
  "clientId": z.string().describe(
    "Client ID of a user-assigned managed identity; omit for system-assigned identity.",
  ).nullish(),
});

const AiGatewaySecretHeader = z.looseObject({
  "name": z.string().describe("HTTP header name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe(
    "Secret HTTP header value. Omitted from ordinary read responses.",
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

const AiGatewayAliasProperties = z.looseObject({
  "aliasName": z.string().describe(
    "Client-facing routing name sent in the request model field.",
  ).nullish(),
  "description": z.string().describe("Description of the alias.").nullish(),
  "backendModels": z.array(AiGatewayAliasTarget).describe(
    "Ordered target models used for routing.",
  ).nullish(),
  "selectionOrder": z.array(z.string()).describe("Ordered routing stages.")
    .nullish(),
  "sessionBackendPreference": AiGatewaySessionBackendPreference.describe(
    "Stateless backend preference using an existing caller session key.",
  ).nullish(),
  "autoModelSelection": AiGatewayModelSelection.describe(
    "Automatic model selection settings used with the autoModelSelection stage.",
  ).nullish(),
  "failures": z.array(AiGatewayAliasFailureRule).describe(
    "Ordered failure rules; only the first matching rule is applied.",
  ).nullish(),
  "maxRetryAttempts": z.number().int().describe(
    "Maximum additional backend attempts after the first request.",
  ).nullish(),
  "supportedEndpoints": z.array(z.string()).describe(
    "Native endpoints common to every target model; translated endpoints are excluded.",
  ).nullish(),
  "gatewayEndpoints": z.array(AiGatewayEndpoint).describe(
    "Invocation endpoints, when endpoint metadata is enabled for this gateway.",
  ).nullish(),
  "policies": z.array(AiGatewayPolicy).describe(
    "Inline policies applied to requests routed through the alias.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const AiGatewayAliasResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the AiGatewayAliasResource")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AiGatewayAliasProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AiGatewayAliasPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AiGatewayAliasUpdatePropertiesUpdate.nullish(),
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
    "Name of the aigateway-workspace-alias (path parameter aliasId).",
  ).optional(),
  "properties": z.object({
    "aliasName": z.string().describe(
      "Client-facing routing name sent in the request model field.",
    ).nullish(),
    "description": z.string().describe("Description of the alias.").nullish(),
    "backendModels": z.union([
      z.array(AiGatewayAliasTargetInput),
      z.array(AiGatewayAliasTargetUpdateInput),
    ]).describe("Ordered target models used for routing.").nullish(),
    "selectionOrder": z.array(z.string()).describe("Ordered routing stages.")
      .nullish(),
    "sessionBackendPreference": z.object({
      "key": z.string().describe(
        "CEL expression returning the caller session key.",
      ).nullish(),
    }).describe(
      "Stateless backend preference using an existing caller session key.",
    ).nullish(),
    "autoModelSelection": z.object({
      "objective": z.string().describe(
        "Configured quality/cost objective. Known values: Balanced, Cost, Quality.",
      ).nullish(),
      "allowedRequestOverrides": z.array(z.string()).describe(
        "Allowed per-request behaviors. Omitting the property or sending an empty array denies overrides and disables function-tool compatibility filtering.",
      ).nullish(),
    }).describe(
      "Automatic model selection settings used with the autoModelSelection stage.",
    ).nullish(),
    "failures": z.union([
      z.array(AiGatewayAliasFailureRuleInput),
      z.array(AiGatewayAliasFailureRuleUpdateInput),
    ]).describe(
      "Ordered failure rules; only the first matching rule is applied.",
    ).nullish(),
    "maxRetryAttempts": z.number().int().describe(
      "Maximum additional backend attempts after the first request.",
    ).nullish(),
    "policies": z.union([
      z.array(AiGatewayPolicyInput),
      z.array(AiGatewayPolicyUpdateInput),
    ]).describe("Inline policies applied to requests routed through the alias.")
      .nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.ApiManagement/aigateways/workspaces/aliases. Registered at `@swamp/azure/apimanagement/aigateway-workspace-alias`. */
export const model = {
  type: "@swamp/azure/apimanagement/aigateway-workspace-alias",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ApiManagement/aigateways/workspaces/aliases as last read from Azure",
      schema: AiGatewayAliasResource,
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
        "A aigateway-workspace-alias found by list, named from its ARM ID",
      schema: AiGatewayAliasResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the aigateway-workspace-alias, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a AiGatewayAliasResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the aigateway-workspace-alias is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a AiGatewayAliasResource",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The If-Match header that makes a request conditional.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a AiGatewayAliasResource",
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
        "List aigateway-workspace-alias resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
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
  },
};
