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

// Auto-generated extension model for @swamp/azure/cdn/profile-security-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cdn/profiles/securityPolicies.
 *
 * SecurityPolicy association for AzureFrontDoor profile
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/securityPolicies/{securityPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/securityPolicies/{securityPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/securityPolicies/{securityPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/securityPolicies/{securityPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "list:listByProfile": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/securityPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cdn",
    "resourceType": "profiles/securityPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/securityPolicies/{securityPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "profileName": "profileName",
      "securityPolicyName": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WebApplicationFirewallScrubbingRulesInput = z.object({
  "matchVariable": z.string().describe(
    "The variable to be scrubbed from the logs. Known values: RequestIPAddress, RequestUri, QueryStringArgNames, RequestHeaderNames, RequestCookieNames, RequestBodyPostArgNames, RequestBodyJsonArgNames.",
  ),
  "selectorMatchOperator": z.string().describe(
    "When matchVariable is a collection, operate on the selector to specify which elements in the collection this rule applies to. Known values: EqualsAny, Equals.",
  ),
  "selector": z.string().describe(
    "When matchVariable is a collection, operator used to specify which elements in the collection this rule applies to.",
  ).nullish(),
  "state": z.string().describe(
    "Defines the state of a log scrubbing rule. Default value is enabled. Known values: Enabled, Disabled.",
  ).nullish(),
});

const PolicySettingsLogScrubbingInput = z.object({
  "state": z.string().describe(
    "State of the log scrubbing config. Default value is Enabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "scrubbingRules": z.array(WebApplicationFirewallScrubbingRulesInput).describe(
    "List of log scrubbing rules applied to the Web Application Firewall logs.",
  ).nullish(),
});

const PolicySettingsAfdInput = z.object({
  "enabledState": z.string().describe(
    "Describes if the policy is in enabled or disabled state. Defaults to Enabled if not specified. Known values: Disabled, Enabled.",
  ).nullish(),
  "mode": z.string().describe(
    "Describes if it is in detection mode or prevention mode at policy level. Known values: Prevention, Detection.",
  ).nullish(),
  "redirectUrl": z.string().describe(
    "If action type is redirect, this field represents redirect URL for the client.",
  ).nullish(),
  "customBlockResponseStatusCode": z.number().int().describe(
    "If the action type is block, customer can override the response status code.",
  ).nullish(),
  "customBlockResponseBody": z.string().describe(
    "If the action type is block, customer can override the response body. The body must be specified in base64 encoding.",
  ).nullish(),
  "requestBodyCheck": z.string().describe(
    "Describes if policy managed rules will inspect the request body content. Known values: Disabled, Enabled.",
  ).nullish(),
  "javascriptChallengeExpirationInMinutes": z.number().int().describe(
    "Defines the JavaScript challenge cookie validity lifetime in minutes. This setting is only applicable to Premium_AzureFrontDoor. Value must be an integer between 5 and 1440 with the default value being 30.",
  ).nullish(),
  "captchaExpirationInMinutes": z.number().int().describe(
    "Defines the Captcha cookie validity lifetime in minutes. This setting is only applicable to Premium_AzureFrontDoor. Value must be an integer between 5 and 1440 with the default value being 30.",
  ).nullish(),
  "logScrubbing": PolicySettingsLogScrubbingInput.describe(
    "Defines rules that scrub sensitive fields in the Web Application Firewall logs.",
  ).nullish(),
});

const GroupByVariableInput = z.object({
  "variableName": z.string().describe(
    "Describes the supported variable for group by Known values: SocketAddr, GeoLocation, None.",
  ),
});

const MatchConditionAfdInput = z.object({
  "matchVariable": z.string().describe(
    "Request variable to compare with. Known values: RemoteAddress, RequestMethod, QueryString, PostArgs, RequestUri, RequestHeader, RequestBody, RequestScheme, UrlPath, UrlFileExtension, UrlFileName, HttpVersion, Cookies, IsDevice, SocketAddr, ClientPort, ServerPort, HostName, SslProtocol.",
  ),
  "selector": z.string().describe(
    "Match against a specific key from the QueryString, PostArgs, RequestHeader or Cookies variables. Default is null.",
  ).nullish(),
  "operator": z.string().describe(
    "Comparison type to use for matching with the variable value. Known values: Any, IPMatch, GeoMatch, Equal, Contains, LessThan, GreaterThan, LessThanOrEqual, GreaterThanOrEqual, BeginsWith, EndsWith, RegEx.",
  ),
  "negateCondition": z.boolean().describe(
    "Describes if the result of this condition should be negated.",
  ).nullish(),
  "matchValue": z.array(z.string()).describe("List of possible match values."),
  "transforms": z.array(z.string()).describe("List of transforms.").nullish(),
});

const CustomRuleAfdInput = z.object({
  "name": z.string().describe("Describes the name of the rule.").nullish(),
  "priority": z.number().int().describe(
    "Describes priority of the rule. Rules with a lower value will be evaluated before rules with a higher value.",
  ),
  "enabledState": z.string().describe(
    "Describes if the custom rule is in enabled or disabled state. Defaults to Enabled if not specified. Known values: Disabled, Enabled.",
  ).nullish(),
  "ruleType": z.string().describe(
    "Describes type of rule. Known values: MatchRule, RateLimitRule.",
  ),
  "rateLimitDurationInMinutes": z.number().int().describe(
    "Time window for resetting the rate limit count. Default is 1 minute.",
  ).nullish(),
  "rateLimitThreshold": z.number().int().describe(
    "Number of allowed requests per client within the time window.",
  ).nullish(),
  "groupBy": z.array(GroupByVariableInput).describe(
    "Describes the list of variables to group the rate limit requests",
  ).nullish(),
  "matchConditions": z.array(MatchConditionAfdInput).describe(
    "List of match conditions.",
  ),
  "action": z.string().describe(
    "Describes what action to be applied when rule matches. Known values: Allow, Block, Log, Redirect, AnomalyScoring, JSChallenge, CAPTCHA.",
  ),
});

const CustomRuleListAfdInput = z.object({
  "rules": z.array(CustomRuleAfdInput).describe("List of rules").nullish(),
});

const ManagedRuleExclusionInput = z.object({
  "matchVariable": z.string().describe(
    "The variable type to be excluded. Known values: RequestHeaderNames, RequestCookieNames, QueryStringArgNames, RequestBodyPostArgNames, RequestBodyJsonArgNames.",
  ),
  "selectorMatchOperator": z.string().describe(
    "Comparison operator to apply to the selector when specifying which elements in the collection this exclusion applies to. Known values: Equals, Contains, StartsWith, EndsWith, EqualsAny.",
  ),
  "selector": z.string().describe(
    "Selector value for which elements in the collection this exclusion applies to.",
  ),
});

const ManagedRuleOverrideAfdInput = z.object({
  "ruleId": z.string().describe("Identifier for the managed rule."),
  "enabledState": z.string().describe(
    "Describes if the managed rule is in enabled or disabled state. Defaults to Disabled if not specified. Known values: Disabled, Enabled.",
  ).nullish(),
  "action": z.string().describe(
    "Describes the override action to be applied when rule matches. Known values: Allow, Block, Log, Redirect, AnomalyScoring, JSChallenge, CAPTCHA.",
  ).nullish(),
  "exclusions": z.array(ManagedRuleExclusionInput).describe(
    "Describes the exclusions that are applied to this specific rule.",
  ).nullish(),
});

const ManagedRuleGroupOverrideAfdInput = z.object({
  "ruleGroupName": z.string().describe(
    "Describes the managed rule group to override.",
  ),
  "exclusions": z.array(ManagedRuleExclusionInput).describe(
    "Describes the exclusions that are applied to all rules in the group.",
  ).nullish(),
  "rules": z.array(ManagedRuleOverrideAfdInput).describe(
    "List of rules that will be disabled. If none specified, all rules in the group will be disabled.",
  ).nullish(),
});

const ManagedRuleSetAfdInput = z.object({
  "ruleSetType": z.string().describe("Defines the rule set type to use."),
  "ruleSetVersion": z.string().describe(
    "Defines the version of the rule set to use.",
  ),
  "ruleSetAction": z.string().describe(
    "Defines the rule set action. Known values: Block, Log, Redirect.",
  ).nullish(),
  "exclusions": z.array(ManagedRuleExclusionInput).describe(
    "Describes the exclusions that are applied to all rules in the set.",
  ).nullish(),
  "ruleGroupOverrides": z.array(ManagedRuleGroupOverrideAfdInput).describe(
    "Defines the rule group overrides to apply to the rule set.",
  ).nullish(),
});

const ManagedRuleSetListAfdInput = z.object({
  "managedRuleSets": z.array(ManagedRuleSetAfdInput).describe(
    "List of rule sets.",
  ).nullish(),
});

const WebApplicationFirewallPolicyPropertiesInput = z.object({
  "policySettings": PolicySettingsAfdInput.describe(
    "Describes settings for the policy.",
  ).nullish(),
  "customRules": CustomRuleListAfdInput.describe(
    "Describes custom rules inside the policy.",
  ).nullish(),
  "managedRules": ManagedRuleSetListAfdInput.describe(
    "Describes managed rules inside the policy.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "Name of the pricing tier. Known values: Standard_Verizon, Premium_Verizon, Custom_Verizon, Standard_Akamai, Standard_ChinaCdn, Standard_Microsoft, Standard_AzureFrontDoor, Premium_AzureFrontDoor, Classic_AzureFrontDoor, Standard_955BandWidth_ChinaCdn, Standard_AvgBandWidth_ChinaCdn, StandardPlus_ChinaCdn, StandardPlus_955BandWidth_ChinaCdn, StandardPlus_AvgBandWidth_ChinaCdn.",
  ).nullish(),
});

const ActivatedResourceReferenceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const ResourceReferenceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const SecurityPolicyWebApplicationFirewallAssociationInput = z.object({
  "domains": z.array(ActivatedResourceReferenceInput).describe(
    "List of domains.",
  ).nullish(),
  "patternsToMatch": z.array(z.string()).describe("List of paths").nullish(),
  "routes": z.array(ResourceReferenceInput).describe("List of routes.")
    .nullish(),
});

const WebApplicationFirewallScrubbingRulesCreate: z.ZodType = z.object({
  "matchVariable": z.string().nullish(),
  "selectorMatchOperator": z.string().nullish(),
  "selector": z.string().nullish(),
  "state": z.string().nullish(),
});

const PolicySettingsLogScrubbingCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "scrubbingRules": z.array(WebApplicationFirewallScrubbingRulesCreate)
    .nullish(),
});

const PolicySettingsAfdCreate: z.ZodType = z.object({
  "enabledState": z.string().nullish(),
  "mode": z.string().nullish(),
  "redirectUrl": z.string().nullish(),
  "customBlockResponseStatusCode": z.number().int().nullish(),
  "customBlockResponseBody": z.string().nullish(),
  "requestBodyCheck": z.string().nullish(),
  "javascriptChallengeExpirationInMinutes": z.number().int().nullish(),
  "captchaExpirationInMinutes": z.number().int().nullish(),
  "logScrubbing": PolicySettingsLogScrubbingCreate.nullish(),
});

const GroupByVariableCreate: z.ZodType = z.object({
  "variableName": z.string().nullish(),
});

const MatchConditionAfdCreate: z.ZodType = z.object({
  "matchVariable": z.string().nullish(),
  "selector": z.string().nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValue": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const CustomRuleAfdCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "enabledState": z.string().nullish(),
  "ruleType": z.string().nullish(),
  "rateLimitDurationInMinutes": z.number().int().nullish(),
  "rateLimitThreshold": z.number().int().nullish(),
  "groupBy": z.array(GroupByVariableCreate).nullish(),
  "matchConditions": z.array(MatchConditionAfdCreate).nullish(),
  "action": z.string().nullish(),
});

const CustomRuleListAfdCreate: z.ZodType = z.object({
  "rules": z.array(CustomRuleAfdCreate).nullish(),
});

const ManagedRuleExclusionCreate: z.ZodType = z.object({
  "matchVariable": z.string().nullish(),
  "selectorMatchOperator": z.string().nullish(),
  "selector": z.string().nullish(),
});

const ManagedRuleOverrideAfdCreate: z.ZodType = z.object({
  "ruleId": z.string().nullish(),
  "enabledState": z.string().nullish(),
  "action": z.string().nullish(),
  "exclusions": z.array(ManagedRuleExclusionCreate).nullish(),
});

const ManagedRuleGroupOverrideAfdCreate: z.ZodType = z.object({
  "ruleGroupName": z.string().nullish(),
  "exclusions": z.array(ManagedRuleExclusionCreate).nullish(),
  "rules": z.array(ManagedRuleOverrideAfdCreate).nullish(),
});

const ManagedRuleSetAfdCreate: z.ZodType = z.object({
  "ruleSetType": z.string().nullish(),
  "ruleSetVersion": z.string().nullish(),
  "ruleSetAction": z.string().nullish(),
  "exclusions": z.array(ManagedRuleExclusionCreate).nullish(),
  "ruleGroupOverrides": z.array(ManagedRuleGroupOverrideAfdCreate).nullish(),
});

const ManagedRuleSetListAfdCreate: z.ZodType = z.object({
  "managedRuleSets": z.array(ManagedRuleSetAfdCreate).nullish(),
});

const WebApplicationFirewallPolicyPropertiesCreate: z.ZodType = z.object({
  "policySettings": PolicySettingsAfdCreate.nullish(),
  "customRules": CustomRuleListAfdCreate.nullish(),
  "managedRules": ManagedRuleSetListAfdCreate.nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const WebApplicationFirewallPolicyCreate: z.ZodType = z.object({
  "properties": WebApplicationFirewallPolicyPropertiesCreate.nullish(),
  "etag": z.string().nullish(),
  "sku": SkuCreate.nullish(),
});

const ActivatedResourceReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ResourceReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const SecurityPolicyWebApplicationFirewallAssociationCreate: z.ZodType = z
  .object({
    "domains": z.array(ActivatedResourceReferenceCreate).nullish(),
    "patternsToMatch": z.array(z.string()).nullish(),
    "routes": z.array(ResourceReferenceCreate).nullish(),
  });

const SecurityPolicyWebApplicationFirewallParametersWithEmbeddedWafPolicyCreate:
  z.ZodType = z.object({
    "type": z.literal("WebApplicationFirewallEmbedded"),
    "wafPolicy": WebApplicationFirewallPolicyCreate.nullish(),
    "associations": z.array(
      SecurityPolicyWebApplicationFirewallAssociationCreate,
    ).nullish(),
  });

const SecurityPolicyWebApplicationFirewallParametersCreate: z.ZodType = z
  .object({
    "type": z.literal("WebApplicationFirewall"),
    "wafPolicy": ResourceReferenceCreate.nullish(),
    "associations": z.array(
      SecurityPolicyWebApplicationFirewallAssociationCreate,
    ).nullish(),
    "isProfileLevel": z.boolean().nullish(),
  });

const SecurityPolicyPropertiesParametersCreate: z.ZodType = z.union([
  SecurityPolicyWebApplicationFirewallParametersWithEmbeddedWafPolicyCreate,
  SecurityPolicyWebApplicationFirewallParametersCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const SecurityPolicyPropertiesCreate: z.ZodType = z.object({
  "parameters": SecurityPolicyPropertiesParametersCreate.nullish(),
});

const WebApplicationFirewallScrubbingRulesUpdate: z.ZodType = z.object({
  "matchVariable": z.string().nullish(),
  "selectorMatchOperator": z.string().nullish(),
  "selector": z.string().nullish(),
  "state": z.string().nullish(),
});

const PolicySettingsLogScrubbingUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "scrubbingRules": z.array(WebApplicationFirewallScrubbingRulesUpdate)
    .nullish(),
});

const PolicySettingsAfdUpdate: z.ZodType = z.object({
  "enabledState": z.string().nullish(),
  "mode": z.string().nullish(),
  "redirectUrl": z.string().nullish(),
  "customBlockResponseStatusCode": z.number().int().nullish(),
  "customBlockResponseBody": z.string().nullish(),
  "requestBodyCheck": z.string().nullish(),
  "javascriptChallengeExpirationInMinutes": z.number().int().nullish(),
  "captchaExpirationInMinutes": z.number().int().nullish(),
  "logScrubbing": PolicySettingsLogScrubbingUpdate.nullish(),
});

const GroupByVariableUpdate: z.ZodType = z.object({
  "variableName": z.string().nullish(),
});

const MatchConditionAfdUpdate: z.ZodType = z.object({
  "matchVariable": z.string().nullish(),
  "selector": z.string().nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValue": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const CustomRuleAfdUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "enabledState": z.string().nullish(),
  "ruleType": z.string().nullish(),
  "rateLimitDurationInMinutes": z.number().int().nullish(),
  "rateLimitThreshold": z.number().int().nullish(),
  "groupBy": z.array(GroupByVariableUpdate).nullish(),
  "matchConditions": z.array(MatchConditionAfdUpdate).nullish(),
  "action": z.string().nullish(),
});

const CustomRuleListAfdUpdate: z.ZodType = z.object({
  "rules": z.array(CustomRuleAfdUpdate).nullish(),
});

const ManagedRuleExclusionUpdate: z.ZodType = z.object({
  "matchVariable": z.string().nullish(),
  "selectorMatchOperator": z.string().nullish(),
  "selector": z.string().nullish(),
});

const ManagedRuleOverrideAfdUpdate: z.ZodType = z.object({
  "ruleId": z.string().nullish(),
  "enabledState": z.string().nullish(),
  "action": z.string().nullish(),
  "exclusions": z.array(ManagedRuleExclusionUpdate).nullish(),
});

const ManagedRuleGroupOverrideAfdUpdate: z.ZodType = z.object({
  "ruleGroupName": z.string().nullish(),
  "exclusions": z.array(ManagedRuleExclusionUpdate).nullish(),
  "rules": z.array(ManagedRuleOverrideAfdUpdate).nullish(),
});

const ManagedRuleSetAfdUpdate: z.ZodType = z.object({
  "ruleSetType": z.string().nullish(),
  "ruleSetVersion": z.string().nullish(),
  "ruleSetAction": z.string().nullish(),
  "exclusions": z.array(ManagedRuleExclusionUpdate).nullish(),
  "ruleGroupOverrides": z.array(ManagedRuleGroupOverrideAfdUpdate).nullish(),
});

const ManagedRuleSetListAfdUpdate: z.ZodType = z.object({
  "managedRuleSets": z.array(ManagedRuleSetAfdUpdate).nullish(),
});

const WebApplicationFirewallPolicyPropertiesUpdate: z.ZodType = z.object({
  "policySettings": PolicySettingsAfdUpdate.nullish(),
  "customRules": CustomRuleListAfdUpdate.nullish(),
  "managedRules": ManagedRuleSetListAfdUpdate.nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const WebApplicationFirewallPolicyUpdate: z.ZodType = z.object({
  "properties": WebApplicationFirewallPolicyPropertiesUpdate.nullish(),
  "etag": z.string().nullish(),
  "sku": SkuUpdate.nullish(),
});

const ActivatedResourceReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ResourceReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const SecurityPolicyWebApplicationFirewallAssociationUpdate: z.ZodType = z
  .object({
    "domains": z.array(ActivatedResourceReferenceUpdate).nullish(),
    "patternsToMatch": z.array(z.string()).nullish(),
    "routes": z.array(ResourceReferenceUpdate).nullish(),
  });

const SecurityPolicyWebApplicationFirewallParametersWithEmbeddedWafPolicyUpdate:
  z.ZodType = z.object({
    "type": z.literal("WebApplicationFirewallEmbedded"),
    "wafPolicy": WebApplicationFirewallPolicyUpdate.nullish(),
    "associations": z.array(
      SecurityPolicyWebApplicationFirewallAssociationUpdate,
    ).nullish(),
  });

const SecurityPolicyWebApplicationFirewallParametersUpdate: z.ZodType = z
  .object({
    "type": z.literal("WebApplicationFirewall"),
    "wafPolicy": ResourceReferenceUpdate.nullish(),
    "associations": z.array(
      SecurityPolicyWebApplicationFirewallAssociationUpdate,
    ).nullish(),
    "isProfileLevel": z.boolean().nullish(),
  });

const SecurityPolicyPropertiesParametersUpdate: z.ZodType = z.union([
  SecurityPolicyWebApplicationFirewallParametersWithEmbeddedWafPolicyUpdate,
  SecurityPolicyWebApplicationFirewallParametersUpdate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const SecurityPolicyUpdatePropertiesUpdate: z.ZodType = z.object({
  "parameters": SecurityPolicyPropertiesParametersUpdate.nullish(),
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

const SecurityPolicyPropertiesParameters = z.looseObject({
  "type": z.string().describe("The type of the Security policy to create.")
    .nullish(),
});

const SecurityPolicyProperties = z.looseObject({
  "provisioningState": z.string().describe("Provisioning status").nullish(),
  "deploymentStatus": z.string().nullish(),
  "profileName": z.string().describe(
    "The name of the profile which holds the security policy.",
  ).nullish(),
  "parameters": SecurityPolicyPropertiesParameters.describe(
    "object which contains security policy parameters",
  ).nullish(),
});

const SecurityPolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the security policy under the profile.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SecurityPolicyProperties.describe(
    "The json object that contains properties required to create a security policy",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SecurityPolicyPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SecurityPolicyUpdatePropertiesUpdate.nullish(),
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
  "profileName": z.string().describe("Path parameter profileName.").optional(),
  "name": z.string().describe(
    "Name of the profile-security-policy (path parameter securityPolicyName).",
  ).optional(),
  "properties": z.object({
    "parameters": z.looseObject({
      "type": z.union([
        z.string(),
        z.literal("WebApplicationFirewallEmbedded"),
        z.literal("WebApplicationFirewall"),
      ]).describe(
        "The type of the Security policy to create. Known values: WebApplicationFirewall, WebApplicationFirewallEmbedded.",
      ).nullish(),
      "wafPolicy": z.object({
        "properties": WebApplicationFirewallPolicyPropertiesInput.describe(
          "Properties of the web application firewall policy.",
        ).nullish(),
        "etag": z.string().describe(
          "Gets a unique read-only string that changes whenever the resource is updated.",
        ).nullish(),
        "sku": SkuInput.describe(
          "The pricing tier of web application firewall policy. Defaults to Classic_AzureFrontDoor if not specified.",
        ).nullish(),
        "id": z.string().describe("Resource ID.").nullish(),
      }).describe("Properties of the web application firewall policy.")
        .nullish(),
      "associations": z.array(
        SecurityPolicyWebApplicationFirewallAssociationInput,
      ).describe("Waf associations").nullish(),
      "isProfileLevel": z.boolean().describe(
        "Indicates if this is a profile-level WAF policy.",
      ).nullish(),
    }).describe("object which contains security policy parameters").nullish(),
  }).describe(
    "The json object that contains properties required to create a security policy",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Cdn/profiles/securityPolicies. Registered at `@swamp/azure/cdn/profile-security-policy`. */
export const model = {
  type: "@swamp/azure/cdn/profile-security-policy",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, profileName, name, properties",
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
        "Microsoft.Cdn/profiles/securityPolicies as last read from Azure",
      schema: SecurityPolicy,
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
        "A profile-security-policy found by list, named from its ARM ID",
      schema: SecurityPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the profile-security-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an existing security policy within a profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the profile-security-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing security policy within a profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an existing security policy within profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List profile-security-policy resources; each is stored as an item named from its ARM ID. Operations: listByProfile.",
      arguments: z.object({
        listOperation: z.enum(["listByProfile"]).default("listByProfile")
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
