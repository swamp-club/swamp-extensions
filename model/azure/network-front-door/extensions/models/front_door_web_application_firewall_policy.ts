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

// Auto-generated extension model for @swamp/azure/network-front-door/front-door-web-application-firewall-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/FrontDoorWebApplicationFirewallPolicies.
 *
 * Retrieve protection policy with specified name within a resource group.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies/{policyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2025-03-01",
      "2024-02-01",
      "2022-05-01",
      "2021-06-01",
      "2020-11-01",
      "2020-04-01",
      "2019-10-01",
      "2019-03-01-preview",
      "2019-03-01",
      "2018-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies/{policyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2025-03-01",
      "2024-02-01",
      "2022-05-01",
      "2021-06-01",
      "2020-11-01",
      "2020-04-01",
      "2019-10-01",
      "2019-03-01-preview",
      "2019-03-01",
      "2018-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies/{policyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2025-03-01",
      "2024-02-01",
      "2022-05-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies/{policyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2025-03-01",
      "2024-02-01",
      "2022-05-01",
      "2021-06-01",
      "2020-11-01",
      "2020-04-01",
      "2019-10-01",
      "2019-03-01-preview",
      "2019-03-01",
      "2018-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2025-03-01",
      "2024-02-01",
      "2022-05-01",
      "2021-06-01",
      "2020-11-01",
      "2020-04-01",
      "2019-10-01",
      "2019-03-01-preview",
      "2019-03-01",
      "2018-08-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2025-03-01",
      "2024-02-01",
      "2022-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "FrontDoorWebApplicationFirewallPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies/{policyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "policyName": "name",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2025-03-01",
      "2024-02-01",
      "2022-05-01",
      "2021-06-01",
      "2020-11-01",
      "2020-04-01",
      "2019-10-01",
      "2019-03-01-preview",
      "2019-03-01",
      "2018-08-01-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2019-03-01",
        null,
      ],
      [
        "tags",
        "2019-03-01",
        null,
      ],
      [
        "properties",
        "2019-03-01",
        null,
      ],
      [
        "properties.policySettings",
        "2019-03-01",
        null,
      ],
      [
        "properties.policySettings.enabledState",
        "2019-03-01",
        null,
      ],
      [
        "properties.policySettings.mode",
        "2019-03-01",
        null,
      ],
      [
        "properties.policySettings.redirectUrl",
        "2019-03-01",
        null,
      ],
      [
        "properties.policySettings.customBlockResponseStatusCode",
        "2019-03-01",
        null,
      ],
      [
        "properties.policySettings.customBlockResponseBody",
        "2019-03-01",
        null,
      ],
      [
        "properties.policySettings.requestBodyCheck",
        "2020-11-01",
        null,
      ],
      [
        "properties.policySettings.javascriptChallengeExpirationInMinutes",
        "2024-02-01",
        null,
      ],
      [
        "properties.policySettings.captchaExpirationInMinutes",
        "2025-03-01",
        null,
      ],
      [
        "properties.policySettings.logScrubbing",
        "2024-02-01",
        null,
      ],
      [
        "properties.policySettings.logScrubbing.state",
        "2024-02-01",
        null,
      ],
      [
        "properties.policySettings.logScrubbing.scrubbingRules",
        "2024-02-01",
        null,
      ],
      [
        "properties.policySettings.logScrubbing.scrubbingRules[].matchVariable",
        "2024-02-01",
        null,
      ],
      [
        "properties.policySettings.logScrubbing.scrubbingRules[].selectorMatchOperator",
        "2024-02-01",
        null,
      ],
      [
        "properties.policySettings.logScrubbing.scrubbingRules[].selector",
        "2024-02-01",
        null,
      ],
      [
        "properties.policySettings.logScrubbing.scrubbingRules[].state",
        "2024-02-01",
        null,
      ],
      [
        "properties.customRules",
        "2019-03-01",
        null,
      ],
      [
        "properties.customRules.rules",
        "2019-03-01",
        null,
      ],
      [
        "properties.customRules.rules[].name",
        "2019-03-01",
        null,
      ],
      [
        "properties.customRules.rules[].priority",
        "2019-03-01",
        null,
      ],
      [
        "properties.customRules.rules[].enabledState",
        "2019-03-01",
        null,
      ],
      [
        "properties.customRules.rules[].ruleType",
        "2019-03-01",
        null,
      ],
      [
        "properties.customRules.rules[].rateLimitDurationInMinutes",
        "2019-03-01",
        null,
      ],
      [
        "properties.customRules.rules[].rateLimitThreshold",
        "2019-03-01",
        null,
      ],
      [
        "properties.customRules.rules[].groupBy",
        "2024-02-01",
        null,
      ],
      [
        "properties.customRules.rules[].groupBy[].variableName",
        "2024-02-01",
        null,
      ],
      [
        "properties.customRules.rules[].matchConditions",
        "2019-03-01",
        null,
      ],
      [
        "properties.customRules.rules[].matchConditions[].matchVariable",
        "2019-03-01",
        null,
      ],
      [
        "properties.customRules.rules[].matchConditions[].selector",
        "2019-03-01",
        null,
      ],
      [
        "properties.customRules.rules[].matchConditions[].operator",
        "2019-03-01",
        null,
      ],
      [
        "properties.customRules.rules[].matchConditions[].negateCondition",
        "2019-03-01",
        null,
      ],
      [
        "properties.customRules.rules[].matchConditions[].matchValue",
        "2019-03-01",
        null,
      ],
      [
        "properties.customRules.rules[].matchConditions[].transforms",
        "2019-03-01",
        null,
      ],
      [
        "properties.customRules.rules[].action",
        "2019-03-01",
        null,
      ],
      [
        "properties.managedRules",
        "2019-03-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets",
        "2019-03-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleSetType",
        "2019-03-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleSetVersion",
        "2019-03-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleSetAction",
        "2020-11-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].exclusions",
        "2019-10-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].exclusions[].matchVariable",
        "2019-10-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].exclusions[].selectorMatchOperator",
        "2019-10-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].exclusions[].selector",
        "2019-10-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides",
        "2019-03-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].ruleGroupName",
        "2019-03-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].exclusions",
        "2019-10-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].exclusions[].matchVariable",
        "2019-10-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].exclusions[].selectorMatchOperator",
        "2019-10-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].exclusions[].selector",
        "2019-10-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].rules",
        "2019-03-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].rules[].ruleId",
        "2019-03-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].rules[].enabledState",
        "2019-03-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].rules[].action",
        "2019-03-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].rules[].sensitivity",
        "2025-10-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].rules[].exclusions",
        "2019-10-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].rules[].exclusions[].matchVariable",
        "2019-10-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].rules[].exclusions[].selectorMatchOperator",
        "2019-10-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].rules[].exclusions[].selector",
        "2019-10-01",
        null,
      ],
      [
        "properties.managedRules.exceptionsList",
        "2025-11-01",
        null,
      ],
      [
        "properties.managedRules.exceptionsList.exceptions",
        "2025-11-01",
        null,
      ],
      [
        "properties.managedRules.exceptionsList.exceptions[].matchVariable",
        "2025-11-01",
        null,
      ],
      [
        "properties.managedRules.exceptionsList.exceptions[].selectorMatchOperator",
        "2025-11-01",
        null,
      ],
      [
        "properties.managedRules.exceptionsList.exceptions[].selector",
        "2025-11-01",
        null,
      ],
      [
        "properties.managedRules.exceptionsList.exceptions[].valueMatchOperator",
        "2025-11-01",
        null,
      ],
      [
        "properties.managedRules.exceptionsList.exceptions[].matchValues",
        "2025-11-01",
        null,
      ],
      [
        "properties.managedRules.exceptionsList.exceptions[].scopes",
        "2025-11-01",
        null,
      ],
      [
        "properties.managedRules.exceptionsList.exceptions[].scopes[].ruleSetType",
        "2025-11-01",
        null,
      ],
      [
        "properties.managedRules.exceptionsList.exceptions[].scopes[].ruleSetVersion",
        "2025-11-01",
        null,
      ],
      [
        "properties.managedRules.exceptionsList.exceptions[].scopes[].ruleGroupScopes",
        "2025-11-01",
        null,
      ],
      [
        "properties.managedRules.exceptionsList.exceptions[].scopes[].ruleGroupScopes[].ruleGroupName",
        "2025-11-01",
        null,
      ],
      [
        "properties.managedRules.exceptionsList.exceptions[].scopes[].ruleGroupScopes[].ruleScopes",
        "2025-11-01",
        null,
      ],
      [
        "properties.managedRules.exceptionsList.exceptions[].scopes[].ruleGroupScopes[].ruleScopes[].ruleId",
        "2025-11-01",
        null,
      ],
      [
        "etag",
        "2019-03-01",
        null,
      ],
      [
        "sku",
        "2020-11-01",
        null,
      ],
      [
        "sku.name",
        "2020-11-01",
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

const PolicySettingsInput = z.object({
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
    "Describes the supported variable for group by Known values: SocketAddr, GeoLocation, None, Asn, Ja4.",
  ),
});

const MatchConditionInput = z.object({
  "matchVariable": z.string().describe(
    "Request variable to compare with. Known values: RemoteAddr, RequestMethod, QueryString, PostArgs, RequestUri, RequestHeader, RequestBody, Cookies, SocketAddr, JA4.",
  ),
  "selector": z.string().describe(
    "Match against a specific key from the QueryString, PostArgs, RequestHeader or Cookies variables. Default is null.",
  ).nullish(),
  "operator": z.string().describe(
    "Comparison type to use for matching with the variable value. Known values: Any, IPMatch, GeoMatch, Equal, Contains, LessThan, GreaterThan, LessThanOrEqual, GreaterThanOrEqual, BeginsWith, EndsWith, RegEx, ServiceTagMatch, AsnMatch, ClientFingerprint.",
  ),
  "negateCondition": z.boolean().describe(
    "Describes if the result of this condition should be negated.",
  ).nullish(),
  "matchValue": z.array(z.string()).describe("List of possible match values."),
  "transforms": z.array(z.string()).describe("List of transforms.").nullish(),
});

const CustomRuleInput = z.object({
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
  "matchConditions": z.array(MatchConditionInput).describe(
    "List of match conditions.",
  ),
  "action": z.string().describe(
    "Describes what action to be applied when rule matches. Known values: Allow, Block, Log, Redirect, AnomalyScoring, JSChallenge, CAPTCHA.",
  ),
});

const CustomRuleListInput = z.object({
  "rules": z.array(CustomRuleInput).describe("List of rules").nullish(),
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

const ManagedRuleOverrideInput = z.object({
  "ruleId": z.string().describe("Identifier for the managed rule."),
  "enabledState": z.string().describe(
    "Describes if the managed rule is in enabled or disabled state. Defaults to Disabled if not specified. Known values: Disabled, Enabled.",
  ).nullish(),
  "action": z.string().describe(
    "Describes the override action to be applied when rule matches. Known values: Allow, Block, Log, Redirect, AnomalyScoring, JSChallenge, CAPTCHA.",
  ).nullish(),
  "sensitivity": z.string().describe(
    "Describes the override sensitivity to be applied when rule matches. Known values: Low, Medium, High.",
  ).nullish(),
  "exclusions": z.array(ManagedRuleExclusionInput).describe(
    "Describes the exclusions that are applied to this specific rule.",
  ).nullish(),
});

const ManagedRuleGroupOverrideInput = z.object({
  "ruleGroupName": z.string().describe(
    "Describes the managed rule group to override.",
  ),
  "exclusions": z.array(ManagedRuleExclusionInput).describe(
    "Describes the exclusions that are applied to all rules in the group.",
  ).nullish(),
  "rules": z.array(ManagedRuleOverrideInput).describe(
    "List of rules that will be disabled. If none specified, all rules in the group will be disabled.",
  ).nullish(),
});

const ManagedRuleSetInput = z.object({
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
  "ruleGroupOverrides": z.array(ManagedRuleGroupOverrideInput).describe(
    "Defines the rule group overrides to apply to the rule set.",
  ).nullish(),
});

const RuleScopeInput = z.object({
  "ruleId": z.string().describe("Defines the rule id."),
});

const RuleGroupScopeInput = z.object({
  "ruleGroupName": z.string().describe("Defines the rule group name."),
  "ruleScopes": z.array(RuleScopeInput).describe("List of rule scopes.")
    .nullish(),
});

const ManagedRuleSetScopeInput = z.object({
  "ruleSetType": z.string().describe(
    "Defines the rule set type.\nExamples: DefaultRuleSet, Microsoft_DefaultRuleSet,\nMicrosoft_BotManagerRuleSet, Microsoft_HTTPDDoSRuleSet, BotProtection",
  ),
  "ruleSetVersion": z.string().describe("Defines the version of the rule set."),
  "ruleGroupScopes": z.array(RuleGroupScopeInput).describe(
    "List of rule group scopes.",
  ).nullish(),
});

const ManagedRuleSetExceptionInput = z.object({
  "matchVariable": z.string().describe(
    "The variable to be evaluated for excluding the request. Known values: RequestUri, SocketAddr, RequestHeaderNames.",
  ),
  "selectorMatchOperator": z.string().describe(
    "Comparison operator to apply to the selector when specifying which elements\nin the collection this exception applies to. Known values: Equals.",
  ).nullish(),
  "selector": z.string().describe(
    "When matchVariable is a collection, operator used to specify which elements\nin the collection this exception applies to.\nCurrently supported only for RequestHeaderNames.",
  ).nullish(),
  "valueMatchOperator": z.string().describe(
    "Comparison operator to apply to the value to be matched. Known values: Equals, Contains, StartsWith, EndsWith, EqualsAny, IPMatch.",
  ),
  "matchValues": z.array(z.string()).describe(
    "List of values to be matched with.",
  ),
  "scopes": z.array(ManagedRuleSetScopeInput).describe(
    "Scope(s) of the exception.",
  ),
});

const ManagedRuleSetExceptionListInput = z.object({
  "exceptions": z.array(ManagedRuleSetExceptionInput).describe(
    "List of exceptions.",
  ).nullish(),
});

const ManagedRuleSetListInput = z.object({
  "managedRuleSets": z.array(ManagedRuleSetInput).describe("List of rule sets.")
    .nullish(),
  "exceptionsList": ManagedRuleSetExceptionListInput.describe(
    "List of exceptions applied on the managed rule sets.",
  ).nullish(),
});

const WebApplicationFirewallPolicyPropertiesInput = z.object({
  "policySettings": PolicySettingsInput.describe(
    "Describes settings for the policy.",
  ).nullish(),
  "customRules": CustomRuleListInput.describe(
    "Describes custom rules inside the policy.",
  ).nullish(),
  "managedRules": ManagedRuleSetListInput.describe(
    "Describes managed rules inside the policy.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "Name of the pricing tier. Known values: Classic_AzureFrontDoor, Standard_AzureFrontDoor, Premium_AzureFrontDoor.",
  ).nullish(),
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

const PolicySettingsCreate: z.ZodType = z.object({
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

const MatchConditionCreate: z.ZodType = z.object({
  "matchVariable": z.string().nullish(),
  "selector": z.string().nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValue": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const CustomRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "enabledState": z.string().nullish(),
  "ruleType": z.string().nullish(),
  "rateLimitDurationInMinutes": z.number().int().nullish(),
  "rateLimitThreshold": z.number().int().nullish(),
  "groupBy": z.array(GroupByVariableCreate).nullish(),
  "matchConditions": z.array(MatchConditionCreate).nullish(),
  "action": z.string().nullish(),
});

const CustomRuleListCreate: z.ZodType = z.object({
  "rules": z.array(CustomRuleCreate).nullish(),
});

const ManagedRuleExclusionCreate: z.ZodType = z.object({
  "matchVariable": z.string().nullish(),
  "selectorMatchOperator": z.string().nullish(),
  "selector": z.string().nullish(),
});

const ManagedRuleOverrideCreate: z.ZodType = z.object({
  "ruleId": z.string().nullish(),
  "enabledState": z.string().nullish(),
  "action": z.string().nullish(),
  "sensitivity": z.string().nullish(),
  "exclusions": z.array(ManagedRuleExclusionCreate).nullish(),
});

const ManagedRuleGroupOverrideCreate: z.ZodType = z.object({
  "ruleGroupName": z.string().nullish(),
  "exclusions": z.array(ManagedRuleExclusionCreate).nullish(),
  "rules": z.array(ManagedRuleOverrideCreate).nullish(),
});

const ManagedRuleSetCreate: z.ZodType = z.object({
  "ruleSetType": z.string().nullish(),
  "ruleSetVersion": z.string().nullish(),
  "ruleSetAction": z.string().nullish(),
  "exclusions": z.array(ManagedRuleExclusionCreate).nullish(),
  "ruleGroupOverrides": z.array(ManagedRuleGroupOverrideCreate).nullish(),
});

const RuleScopeCreate: z.ZodType = z.object({
  "ruleId": z.string().nullish(),
});

const RuleGroupScopeCreate: z.ZodType = z.object({
  "ruleGroupName": z.string().nullish(),
  "ruleScopes": z.array(RuleScopeCreate).nullish(),
});

const ManagedRuleSetScopeCreate: z.ZodType = z.object({
  "ruleSetType": z.string().nullish(),
  "ruleSetVersion": z.string().nullish(),
  "ruleGroupScopes": z.array(RuleGroupScopeCreate).nullish(),
});

const ManagedRuleSetExceptionCreate: z.ZodType = z.object({
  "matchVariable": z.string().nullish(),
  "selectorMatchOperator": z.string().nullish(),
  "selector": z.string().nullish(),
  "valueMatchOperator": z.string().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "scopes": z.array(ManagedRuleSetScopeCreate).nullish(),
});

const ManagedRuleSetExceptionListCreate: z.ZodType = z.object({
  "exceptions": z.array(ManagedRuleSetExceptionCreate).nullish(),
});

const ManagedRuleSetListCreate: z.ZodType = z.object({
  "managedRuleSets": z.array(ManagedRuleSetCreate).nullish(),
  "exceptionsList": ManagedRuleSetExceptionListCreate.nullish(),
});

const WebApplicationFirewallPolicyPropertiesCreate: z.ZodType = z.object({
  "policySettings": PolicySettingsCreate.nullish(),
  "customRules": CustomRuleListCreate.nullish(),
  "managedRules": ManagedRuleSetListCreate.nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const WebApplicationFirewallScrubbingRules = z.looseObject({
  "matchVariable": z.string().describe(
    "The variable to be scrubbed from the logs.",
  ).nullish(),
  "selectorMatchOperator": z.string().describe(
    "When matchVariable is a collection, operate on the selector to specify which elements in the collection this rule applies to.",
  ).nullish(),
  "selector": z.string().describe(
    "When matchVariable is a collection, operator used to specify which elements in the collection this rule applies to.",
  ).nullish(),
  "state": z.string().describe(
    "Defines the state of a log scrubbing rule. Default value is enabled.",
  ).nullish(),
});

const PolicySettingsLogScrubbing = z.looseObject({
  "state": z.string().describe(
    "State of the log scrubbing config. Default value is Enabled.",
  ).nullish(),
  "scrubbingRules": z.array(WebApplicationFirewallScrubbingRules).describe(
    "List of log scrubbing rules applied to the Web Application Firewall logs.",
  ).nullish(),
});

const PolicySettings = z.looseObject({
  "enabledState": z.string().describe(
    "Describes if the policy is in enabled or disabled state. Defaults to Enabled if not specified.",
  ).nullish(),
  "mode": z.string().describe(
    "Describes if it is in detection mode or prevention mode at policy level.",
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
    "Describes if policy managed rules will inspect the request body content.",
  ).nullish(),
  "javascriptChallengeExpirationInMinutes": z.number().int().describe(
    "Defines the JavaScript challenge cookie validity lifetime in minutes. This setting is only applicable to Premium_AzureFrontDoor. Value must be an integer between 5 and 1440 with the default value being 30.",
  ).nullish(),
  "captchaExpirationInMinutes": z.number().int().describe(
    "Defines the Captcha cookie validity lifetime in minutes. This setting is only applicable to Premium_AzureFrontDoor. Value must be an integer between 5 and 1440 with the default value being 30.",
  ).nullish(),
  "logScrubbing": PolicySettingsLogScrubbing.describe(
    "Defines rules that scrub sensitive fields in the Web Application Firewall logs.",
  ).nullish(),
});

const GroupByVariable = z.looseObject({
  "variableName": z.string().describe(
    "Describes the supported variable for group by",
  ).nullish(),
});

const MatchCondition = z.looseObject({
  "matchVariable": z.string().describe("Request variable to compare with.")
    .nullish(),
  "selector": z.string().describe(
    "Match against a specific key from the QueryString, PostArgs, RequestHeader or Cookies variables. Default is null.",
  ).nullish(),
  "operator": z.string().describe(
    "Comparison type to use for matching with the variable value.",
  ).nullish(),
  "negateCondition": z.boolean().describe(
    "Describes if the result of this condition should be negated.",
  ).nullish(),
  "matchValue": z.array(z.string()).describe("List of possible match values.")
    .nullish(),
  "transforms": z.array(z.string()).describe("List of transforms.").nullish(),
});

const CustomRule = z.looseObject({
  "name": z.string().describe("Describes the name of the rule.").nullish(),
  "priority": z.number().int().describe(
    "Describes priority of the rule. Rules with a lower value will be evaluated before rules with a higher value.",
  ).nullish(),
  "enabledState": z.string().describe(
    "Describes if the custom rule is in enabled or disabled state. Defaults to Enabled if not specified.",
  ).nullish(),
  "ruleType": z.string().describe("Describes type of rule.").nullish(),
  "rateLimitDurationInMinutes": z.number().int().describe(
    "Time window for resetting the rate limit count. Default is 1 minute.",
  ).nullish(),
  "rateLimitThreshold": z.number().int().describe(
    "Number of allowed requests per client within the time window.",
  ).nullish(),
  "groupBy": z.array(GroupByVariable).describe(
    "Describes the list of variables to group the rate limit requests",
  ).nullish(),
  "matchConditions": z.array(MatchCondition).describe(
    "List of match conditions.",
  ).nullish(),
  "action": z.string().describe(
    "Describes what action to be applied when rule matches.",
  ).nullish(),
});

const CustomRuleList = z.looseObject({
  "rules": z.array(CustomRule).describe("List of rules").nullish(),
});

const ManagedRuleExclusion = z.looseObject({
  "matchVariable": z.string().describe("The variable type to be excluded.")
    .nullish(),
  "selectorMatchOperator": z.string().describe(
    "Comparison operator to apply to the selector when specifying which elements in the collection this exclusion applies to.",
  ).nullish(),
  "selector": z.string().describe(
    "Selector value for which elements in the collection this exclusion applies to.",
  ).nullish(),
});

const ManagedRuleOverride = z.looseObject({
  "ruleId": z.string().describe("Identifier for the managed rule.").nullish(),
  "enabledState": z.string().describe(
    "Describes if the managed rule is in enabled or disabled state. Defaults to Disabled if not specified.",
  ).nullish(),
  "action": z.string().describe(
    "Describes the override action to be applied when rule matches.",
  ).nullish(),
  "sensitivity": z.string().describe(
    "Describes the override sensitivity to be applied when rule matches.",
  ).nullish(),
  "exclusions": z.array(ManagedRuleExclusion).describe(
    "Describes the exclusions that are applied to this specific rule.",
  ).nullish(),
});

const ManagedRuleGroupOverride = z.looseObject({
  "ruleGroupName": z.string().describe(
    "Describes the managed rule group to override.",
  ).nullish(),
  "exclusions": z.array(ManagedRuleExclusion).describe(
    "Describes the exclusions that are applied to all rules in the group.",
  ).nullish(),
  "rules": z.array(ManagedRuleOverride).describe(
    "List of rules that will be disabled. If none specified, all rules in the group will be disabled.",
  ).nullish(),
});

const ManagedRuleSet = z.looseObject({
  "ruleSetType": z.string().describe("Defines the rule set type to use.")
    .nullish(),
  "ruleSetVersion": z.string().describe(
    "Defines the version of the rule set to use.",
  ).nullish(),
  "ruleSetAction": z.string().describe("Defines the rule set action.")
    .nullish(),
  "exclusions": z.array(ManagedRuleExclusion).describe(
    "Describes the exclusions that are applied to all rules in the set.",
  ).nullish(),
  "ruleGroupOverrides": z.array(ManagedRuleGroupOverride).describe(
    "Defines the rule group overrides to apply to the rule set.",
  ).nullish(),
});

const RuleScope = z.looseObject({
  "ruleId": z.string().describe("Defines the rule id.").nullish(),
});

const RuleGroupScope = z.looseObject({
  "ruleGroupName": z.string().describe("Defines the rule group name.")
    .nullish(),
  "ruleScopes": z.array(RuleScope).describe("List of rule scopes.").nullish(),
});

const ManagedRuleSetScope = z.looseObject({
  "ruleSetType": z.string().describe(
    "Defines the rule set type.\nExamples: DefaultRuleSet, Microsoft_DefaultRuleSet,\nMicrosoft_BotManagerRuleSet, Microsoft_HTTPDDoSRuleSet, BotProtection",
  ).nullish(),
  "ruleSetVersion": z.string().describe("Defines the version of the rule set.")
    .nullish(),
  "ruleGroupScopes": z.array(RuleGroupScope).describe(
    "List of rule group scopes.",
  ).nullish(),
});

const ManagedRuleSetException = z.looseObject({
  "matchVariable": z.string().describe(
    "The variable to be evaluated for excluding the request.",
  ).nullish(),
  "selectorMatchOperator": z.string().describe(
    "Comparison operator to apply to the selector when specifying which elements\nin the collection this exception applies to.",
  ).nullish(),
  "selector": z.string().describe(
    "When matchVariable is a collection, operator used to specify which elements\nin the collection this exception applies to.\nCurrently supported only for RequestHeaderNames.",
  ).nullish(),
  "valueMatchOperator": z.string().describe(
    "Comparison operator to apply to the value to be matched.",
  ).nullish(),
  "matchValues": z.array(z.string()).describe(
    "List of values to be matched with.",
  ).nullish(),
  "scopes": z.array(ManagedRuleSetScope).describe("Scope(s) of the exception.")
    .nullish(),
});

const ManagedRuleSetExceptionList = z.looseObject({
  "exceptions": z.array(ManagedRuleSetException).describe("List of exceptions.")
    .nullish(),
});

const ManagedRuleSetList = z.looseObject({
  "managedRuleSets": z.array(ManagedRuleSet).describe("List of rule sets.")
    .nullish(),
  "exceptionsList": ManagedRuleSetExceptionList.describe(
    "List of exceptions applied on the managed rule sets.",
  ).nullish(),
});

const FrontendEndpointLink = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const RoutingRuleLink = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const SecurityPolicyLink = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const WebApplicationFirewallPolicyProperties = z.looseObject({
  "policySettings": PolicySettings.describe(
    "Describes settings for the policy.",
  ).nullish(),
  "customRules": CustomRuleList.describe(
    "Describes custom rules inside the policy.",
  ).nullish(),
  "managedRules": ManagedRuleSetList.describe(
    "Describes managed rules inside the policy.",
  ).nullish(),
  "frontendEndpointLinks": z.array(FrontendEndpointLink).describe(
    "Describes Frontend Endpoints associated with this Web Application Firewall policy.",
  ).nullish(),
  "routingRuleLinks": z.array(RoutingRuleLink).describe(
    "Describes Routing Rules associated with this Web Application Firewall policy.",
  ).nullish(),
  "securityPolicyLinks": z.array(SecurityPolicyLink).describe(
    "Describes Security Policy associated with this Web Application Firewall policy.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state of the policy.")
    .nullish(),
  "resourceState": z.string().describe("Resource status of the policy.")
    .nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("Name of the pricing tier.").nullish(),
});

const WebApplicationFirewallPolicy = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": WebApplicationFirewallPolicyProperties.describe(
    "Properties of the web application firewall policy.",
  ).nullish(),
  "etag": z.string().describe(
    "Gets a unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "sku": Sku.describe(
    "The pricing tier of web application firewall policy. Defaults to Classic_AzureFrontDoor if not specified.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": WebApplicationFirewallPolicyPropertiesCreate.nullish(),
  "etag": z.string().nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "name": z.string().describe(
    "Name of the front-door-web-application-firewall-policy (path parameter policyName).",
  ).optional(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": WebApplicationFirewallPolicyPropertiesInput.describe(
    "Properties of the web application firewall policy.",
  ).nullish(),
  "etag": z.string().describe(
    "Gets a unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "sku": SkuInput.describe(
    "The pricing tier of web application firewall policy. Defaults to Classic_AzureFrontDoor if not specified.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/FrontDoorWebApplicationFirewallPolicies. Registered at `@swamp/azure/network-front-door/front-door-web-application-firewall-policy`. */
export const model = {
  type:
    "@swamp/azure/network-front-door/front-door-web-application-firewall-policy",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Network/FrontDoorWebApplicationFirewallPolicies as last read from Azure",
      schema: WebApplicationFirewallPolicy,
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
        "A front-door-web-application-firewall-policy found by list, named from its ARM ID",
      schema: WebApplicationFirewallPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the front-door-web-application-firewall-policy, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Retrieve protection policy with specified name within a resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the front-door-web-application-firewall-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Patch a specific frontdoor webApplicationFirewall policy for tags update under the specified subscription and resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes Policy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List front-door-web-application-firewall-policy resources; each is stored as an item named from its ARM ID. Operations: list, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["list", "listBySubscription"]).default("list")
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
