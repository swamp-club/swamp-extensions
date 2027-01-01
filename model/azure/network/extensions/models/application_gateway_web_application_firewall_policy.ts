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

// Auto-generated extension model for @swamp/azure/network/application-gateway-web-application-firewall-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/ApplicationGatewayWebApplicationFirewallPolicies.
 *
 * Defines web application firewall policy.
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/ApplicationGatewayWebApplicationFirewallPolicies/{policyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/ApplicationGatewayWebApplicationFirewallPolicies/{policyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/ApplicationGatewayWebApplicationFirewallPolicies/{policyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/ApplicationGatewayWebApplicationFirewallPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/ApplicationGatewayWebApplicationFirewallPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "ApplicationGatewayWebApplicationFirewallPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/ApplicationGatewayWebApplicationFirewallPolicies/{policyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "policyName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties.policySettings.state",
        "2019-08-01",
        null,
      ],
      [
        "properties.policySettings.requestBodyCheck",
        "2019-08-01",
        null,
      ],
      [
        "properties.policySettings.requestBodyInspectLimitInKB",
        "2022-11-01",
        null,
      ],
      [
        "properties.policySettings.requestBodyEnforcement",
        "2022-11-01",
        null,
      ],
      [
        "properties.policySettings.maxRequestBodySizeInKb",
        "2019-08-01",
        null,
      ],
      [
        "properties.policySettings.fileUploadEnforcement",
        "2022-11-01",
        null,
      ],
      [
        "properties.policySettings.fileUploadLimitInMb",
        "2019-08-01",
        null,
      ],
      [
        "properties.policySettings.customBlockResponseStatusCode",
        "2022-07-01",
        null,
      ],
      [
        "properties.policySettings.customBlockResponseBody",
        "2022-07-01",
        null,
      ],
      [
        "properties.policySettings.logScrubbing",
        "2022-11-01",
        null,
      ],
      [
        "properties.policySettings.logScrubbing.state",
        "2022-11-01",
        null,
      ],
      [
        "properties.policySettings.logScrubbing.scrubbingRules",
        "2022-11-01",
        null,
      ],
      [
        "properties.policySettings.logScrubbing.scrubbingRules[].matchVariable",
        "2022-11-01",
        null,
      ],
      [
        "properties.policySettings.logScrubbing.scrubbingRules[].selectorMatchOperator",
        "2022-11-01",
        null,
      ],
      [
        "properties.policySettings.logScrubbing.scrubbingRules[].selector",
        "2022-11-01",
        null,
      ],
      [
        "properties.policySettings.logScrubbing.scrubbingRules[].state",
        "2022-11-01",
        null,
      ],
      [
        "properties.policySettings.jsChallengeCookieExpirationInMins",
        "2023-11-01",
        null,
      ],
      [
        "properties.policySettings.captchaCookieExpirationInMins",
        "2025-05-01",
        "2025-07-01",
      ],
      [
        "properties.policySettings.captchaExpirationInMins",
        "2025-07-01",
        null,
      ],
      [
        "properties.customRules[].state",
        "2022-09-01",
        null,
      ],
      [
        "properties.customRules[].rateLimitDuration",
        "2022-11-01",
        null,
      ],
      [
        "properties.customRules[].rateLimitThreshold",
        "2022-11-01",
        null,
      ],
      [
        "properties.customRules[].groupByUserSession",
        "2022-11-01",
        null,
      ],
      [
        "properties.customRules[].groupByUserSession[].groupByVariables",
        "2022-11-01",
        null,
      ],
      [
        "properties.customRules[].groupByUserSession[].groupByVariables[].variableName",
        "2022-11-01",
        null,
      ],
      [
        "properties.managedRules",
        "2019-08-01",
        null,
      ],
      [
        "properties.managedRules.exceptions",
        "2024-03-01",
        null,
      ],
      [
        "properties.managedRules.exceptions[].matchVariable",
        "2024-03-01",
        null,
      ],
      [
        "properties.managedRules.exceptions[].values",
        "2024-03-01",
        null,
      ],
      [
        "properties.managedRules.exceptions[].valueMatchOperator",
        "2024-03-01",
        null,
      ],
      [
        "properties.managedRules.exceptions[].selectorMatchOperator",
        "2024-03-01",
        null,
      ],
      [
        "properties.managedRules.exceptions[].selector",
        "2024-03-01",
        null,
      ],
      [
        "properties.managedRules.exceptions[].exceptionManagedRuleSets",
        "2024-03-01",
        null,
      ],
      [
        "properties.managedRules.exceptions[].exceptionManagedRuleSets[].ruleSetType",
        "2024-03-01",
        null,
      ],
      [
        "properties.managedRules.exceptions[].exceptionManagedRuleSets[].ruleSetVersion",
        "2024-03-01",
        null,
      ],
      [
        "properties.managedRules.exceptions[].exceptionManagedRuleSets[].ruleGroups",
        "2024-03-01",
        null,
      ],
      [
        "properties.managedRules.exceptions[].exceptionManagedRuleSets[].ruleGroups[].ruleGroupName",
        "2024-03-01",
        null,
      ],
      [
        "properties.managedRules.exceptions[].exceptionManagedRuleSets[].ruleGroups[].rules",
        "2024-03-01",
        null,
      ],
      [
        "properties.managedRules.exceptions[].exceptionManagedRuleSets[].ruleGroups[].rules[].ruleId",
        "2024-03-01",
        null,
      ],
      [
        "properties.managedRules.exclusions",
        "2019-08-01",
        null,
      ],
      [
        "properties.managedRules.exclusions[].matchVariable",
        "2019-08-01",
        null,
      ],
      [
        "properties.managedRules.exclusions[].selectorMatchOperator",
        "2019-08-01",
        null,
      ],
      [
        "properties.managedRules.exclusions[].selector",
        "2019-08-01",
        null,
      ],
      [
        "properties.managedRules.exclusions[].exclusionManagedRuleSets",
        "2021-05-01",
        null,
      ],
      [
        "properties.managedRules.exclusions[].exclusionManagedRuleSets[].ruleSetType",
        "2021-05-01",
        null,
      ],
      [
        "properties.managedRules.exclusions[].exclusionManagedRuleSets[].ruleSetVersion",
        "2021-05-01",
        null,
      ],
      [
        "properties.managedRules.exclusions[].exclusionManagedRuleSets[].ruleGroups",
        "2021-05-01",
        null,
      ],
      [
        "properties.managedRules.exclusions[].exclusionManagedRuleSets[].ruleGroups[].ruleGroupName",
        "2021-05-01",
        null,
      ],
      [
        "properties.managedRules.exclusions[].exclusionManagedRuleSets[].ruleGroups[].rules",
        "2021-05-01",
        null,
      ],
      [
        "properties.managedRules.exclusions[].exclusionManagedRuleSets[].ruleGroups[].rules[].ruleId",
        "2021-05-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets",
        "2019-08-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleSetType",
        "2019-08-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleSetVersion",
        "2019-08-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides",
        "2019-08-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].ruleGroupName",
        "2019-08-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].rules",
        "2019-08-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].rules[].ruleId",
        "2019-08-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].rules[].state",
        "2019-08-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].rules[].action",
        "2022-05-01",
        null,
      ],
      [
        "properties.managedRules.managedRuleSets[].ruleGroupOverrides[].rules[].sensitivity",
        "2024-03-01",
        null,
      ],
      [
        "properties.tier",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WebApplicationFirewallScrubbingRulesInput: z.ZodType = z.object({
  "matchVariable": z.string().describe(
    "The variable to be scrubbed from the logs. Known values: RequestHeaderNames, RequestCookieNames, RequestArgNames, RequestPostArgNames, RequestJSONArgNames, RequestIPAddress.",
  ),
  "selectorMatchOperator": z.string().describe(
    "When matchVariable is a collection, operate on the selector to specify which elements in the collection this rule applies to. Known values: Equals, EqualsAny.",
  ),
  "selector": z.string().describe(
    "When matchVariable is a collection, operator used to specify which elements in the collection this rule applies to.",
  ).nullish(),
  "state": z.string().describe(
    "Defines the state of log scrubbing rule. Default value is Enabled. Known values: Enabled, Disabled.",
  ).nullish(),
});

const PolicySettingsLogScrubbingInput: z.ZodType = z.object({
  "state": z.string().describe(
    "State of the log scrubbing config. Default value is Enabled. Known values: Disabled, Enabled.",
  ).nullish(),
  "scrubbingRules": z.array(WebApplicationFirewallScrubbingRulesInput).describe(
    "The rules that are applied to the logs for scrubbing.",
  ).nullish(),
});

const PolicySettingsInput: z.ZodType = z.object({
  "state": z.string().describe(
    "The state of the policy. Known values: Disabled, Enabled.",
  ).nullish(),
  "mode": z.string().describe(
    "The mode of the policy. Known values: Prevention, Detection.",
  ).nullish(),
  "requestBodyCheck": z.boolean().describe(
    "Whether to allow WAF to check request Body.",
  ).nullish(),
  "requestBodyInspectLimitInKB": z.number().int().describe(
    "Max inspection limit in KB for request body inspection for WAF.",
  ).nullish(),
  "requestBodyEnforcement": z.boolean().describe(
    "Whether allow WAF to enforce request body limits.",
  ).nullish(),
  "maxRequestBodySizeInKb": z.number().int().describe(
    "Maximum request body size in Kb for WAF.",
  ).nullish(),
  "fileUploadEnforcement": z.boolean().describe(
    "Whether allow WAF to enforce file upload limits.",
  ).nullish(),
  "fileUploadLimitInMb": z.number().int().describe(
    "Maximum file upload size in Mb for WAF.",
  ).nullish(),
  "customBlockResponseStatusCode": z.number().int().describe(
    "If the action type is block, customer can override the response status code.",
  ).nullish(),
  "customBlockResponseBody": z.string().describe(
    "If the action type is block, customer can override the response body. The body must be specified in base64 encoding.",
  ).nullish(),
  "logScrubbing": PolicySettingsLogScrubbingInput.describe(
    "To scrub sensitive log fields",
  ).nullish(),
  "jsChallengeCookieExpirationInMins": z.number().int().describe(
    "Web Application Firewall JavaScript Challenge Cookie Expiration time in minutes.",
  ).nullish(),
  "captchaCookieExpirationInMins": z.number().int().describe(
    "Web Application Firewall CAPTCHA Cookie Expiration time in minutes.",
  ).nullish(),
  "captchaExpirationInMins": z.number().int().describe(
    "Web Application Firewall CAPTCHA Cookie Expiration time in minutes.",
  ).nullish(),
});

const MatchVariableInput: z.ZodType = z.object({
  "variableName": z.string().describe(
    "Match Variable. Known values: RemoteAddr, RequestMethod, QueryString, PostArgs, RequestUri, RequestHeaders, RequestBody, RequestCookies.",
  ),
  "selector": z.string().describe("The selector of match variable.").nullish(),
});

const MatchConditionInput: z.ZodType = z.object({
  "matchVariables": z.array(MatchVariableInput).describe(
    "List of match variables.",
  ),
  "operator": z.string().describe(
    "The operator to be matched. Known values: IPMatch, Equal, Contains, LessThan, GreaterThan, LessThanOrEqual, GreaterThanOrEqual, BeginsWith, EndsWith, Regex, GeoMatch, Any.",
  ),
  "negationConditon": z.boolean().describe(
    "Whether this is negate condition or not.",
  ).nullish(),
  "matchValues": z.array(z.string()).describe("Match value."),
  "transforms": z.array(z.string()).describe("List of transforms.").nullish(),
});

const GroupByVariableInput: z.ZodType = z.object({
  "variableName": z.string().describe(
    "User Session clause variable. Known values: ClientAddr, GeoLocation, None, ClientAddrXFFHeader, GeoLocationXFFHeader.",
  ),
});

const GroupByUserSessionInput: z.ZodType = z.object({
  "groupByVariables": z.array(GroupByVariableInput).describe(
    "List of group by clause variables.",
  ),
});

const WebApplicationFirewallCustomRuleInput: z.ZodType = z.object({
  "name": z.string().describe(
    "The name of the resource that is unique within a policy. This name can be used to access the resource.",
  ).nullish(),
  "priority": z.number().int().describe(
    "Priority of the rule. Rules with a lower value will be evaluated before rules with a higher value.",
  ),
  "state": z.string().describe(
    "Describes if the custom rule is in enabled or disabled state. Defaults to Enabled if not specified. Known values: Disabled, Enabled.",
  ).nullish(),
  "rateLimitDuration": z.string().describe(
    "Duration over which Rate Limit policy will be applied. Applies only when ruleType is RateLimitRule. Known values: OneMin, FiveMins.",
  ).nullish(),
  "rateLimitThreshold": z.number().int().describe(
    "Rate Limit threshold to apply in case ruleType is RateLimitRule. Must be greater than or equal to 1",
  ).nullish(),
  "ruleType": z.string().describe(
    "The rule type. Known values: MatchRule, RateLimitRule, Invalid.",
  ),
  "matchConditions": z.array(MatchConditionInput).describe(
    "List of match conditions.",
  ),
  "groupByUserSession": z.array(GroupByUserSessionInput).describe(
    "List of user session identifier group by clauses.",
  ).nullish(),
  "action": z.string().describe(
    "Type of Actions. Known values: Allow, Block, Log, JSChallenge, CAPTCHA.",
  ),
});

const ExclusionManagedRuleInput: z.ZodType = z.object({
  "ruleId": z.string().describe("Identifier for the managed rule."),
});

const ExclusionManagedRuleGroupInput: z.ZodType = z.object({
  "ruleGroupName": z.string().describe("The managed rule group for exclusion."),
  "rules": z.array(ExclusionManagedRuleInput).describe(
    "List of rules that will be excluded. If none specified, all rules in the group will be excluded.",
  ).nullish(),
});

const ExclusionManagedRuleSetInput: z.ZodType = z.object({
  "ruleSetType": z.string().describe("Defines the rule set type to use."),
  "ruleSetVersion": z.string().describe(
    "Defines the version of the rule set to use.",
  ),
  "ruleGroups": z.array(ExclusionManagedRuleGroupInput).describe(
    "Defines the rule groups to apply to the rule set.",
  ).nullish(),
});

const ExceptionEntryInput: z.ZodType = z.object({
  "matchVariable": z.string().describe(
    "The variable on which we evaluate the exception condition Known values: RequestURI, RemoteAddr, RequestHeader.",
  ),
  "values": z.array(z.string()).describe("Allowed values for the matchVariable")
    .nullish(),
  "valueMatchOperator": z.string().describe(
    "Operates on the allowed values for the matchVariable Known values: Equals, Contains, StartsWith, EndsWith, IPMatch.",
  ),
  "selectorMatchOperator": z.string().describe(
    "When the matchVariable points to a key-value pair (e.g, RequestHeader), this operates on the selector Known values: Equals, Contains, StartsWith, EndsWith.",
  ).nullish(),
  "selector": z.string().describe(
    "When the matchVariable points to a key-value pair (e.g, RequestHeader), this identifies the key.",
  ).nullish(),
  "exceptionManagedRuleSets": z.array(ExclusionManagedRuleSetInput).describe(
    "The managed rule sets that are associated with the exception.",
  ).nullish(),
});

const OwaspCrsExclusionEntryInput: z.ZodType = z.object({
  "matchVariable": z.string().describe(
    "The variable to be excluded. Known values: RequestHeaderNames, RequestCookieNames, RequestArgNames, RequestHeaderKeys, RequestHeaderValues, RequestCookieKeys, RequestCookieValues, RequestArgKeys, RequestArgValues.",
  ),
  "selectorMatchOperator": z.string().describe(
    "When matchVariable is a collection, operate on the selector to specify which elements in the collection this exclusion applies to. Known values: Equals, Contains, StartsWith, EndsWith, EqualsAny.",
  ),
  "selector": z.string().describe(
    "When matchVariable is a collection, operator used to specify which elements in the collection this exclusion applies to.",
  ),
  "exclusionManagedRuleSets": z.array(ExclusionManagedRuleSetInput).describe(
    "The managed rule sets that are associated with the exclusion.",
  ).nullish(),
});

const ManagedRuleOverrideInput: z.ZodType = z.object({
  "ruleId": z.string().describe("Identifier for the managed rule."),
  "state": z.string().describe(
    "The state of the managed rule. Defaults to Disabled if not specified. Known values: Disabled, Enabled.",
  ).nullish(),
  "action": z.string().describe(
    "Describes the override action to be applied when rule matches. Known values: AnomalyScoring, Allow, Block, Log, JSChallenge, CAPTCHA.",
  ).nullish(),
  "sensitivity": z.string().describe(
    "Describes the override sensitivity to be applied when rule matches. Known values: Low, Medium, High.",
  ).nullish(),
});

const ManagedRuleGroupOverrideInput: z.ZodType = z.object({
  "ruleGroupName": z.string().describe("The managed rule group to override."),
  "rules": z.array(ManagedRuleOverrideInput).describe(
    "List of rules that will be disabled. If none specified, all rules in the group will be disabled.",
  ).nullish(),
});

const ManagedRuleSetInput: z.ZodType = z.object({
  "ruleSetType": z.string().describe("Defines the rule set type to use."),
  "ruleSetVersion": z.string().describe(
    "Defines the version of the rule set to use.",
  ),
  "ruleGroupOverrides": z.array(ManagedRuleGroupOverrideInput).describe(
    "Defines the rule group overrides to apply to the rule set.",
  ).nullish(),
});

const ManagedRulesDefinitionInput: z.ZodType = z.object({
  "exceptions": z.array(ExceptionEntryInput).describe(
    "The exceptions that are applied on the policy.",
  ).nullish(),
  "exclusions": z.array(OwaspCrsExclusionEntryInput).describe(
    "The Exclusions that are applied on the policy.",
  ).nullish(),
  "managedRuleSets": z.array(ManagedRuleSetInput).describe(
    "The managed rule sets that are associated with the policy.",
  ),
});

const WebApplicationFirewallPolicyPropertiesFormatInput: z.ZodType = z.object({
  "policySettings": PolicySettingsInput.describe(
    "The PolicySettings for policy.",
  ).nullish(),
  "customRules": z.array(WebApplicationFirewallCustomRuleInput).describe(
    "The custom rules inside the policy.",
  ).nullish(),
  "managedRules": ManagedRulesDefinitionInput.describe(
    "Describes the managedRules structure.",
  ),
  "tier": z.string().describe(
    "Tier of a web application firewall policy. Known values: Standard, Basic.",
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
  "state": z.string().nullish(),
  "mode": z.string().nullish(),
  "requestBodyCheck": z.boolean().nullish(),
  "requestBodyInspectLimitInKB": z.number().int().nullish(),
  "requestBodyEnforcement": z.boolean().nullish(),
  "maxRequestBodySizeInKb": z.number().int().nullish(),
  "fileUploadEnforcement": z.boolean().nullish(),
  "fileUploadLimitInMb": z.number().int().nullish(),
  "customBlockResponseStatusCode": z.number().int().nullish(),
  "customBlockResponseBody": z.string().nullish(),
  "logScrubbing": PolicySettingsLogScrubbingCreate.nullish(),
  "jsChallengeCookieExpirationInMins": z.number().int().nullish(),
  "captchaCookieExpirationInMins": z.number().int().nullish(),
  "captchaExpirationInMins": z.number().int().nullish(),
});

const MatchVariableCreate: z.ZodType = z.object({
  "variableName": z.string().nullish(),
  "selector": z.string().nullish(),
});

const MatchConditionCreate: z.ZodType = z.object({
  "matchVariables": z.array(MatchVariableCreate).nullish(),
  "operator": z.string().nullish(),
  "negationConditon": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const GroupByVariableCreate: z.ZodType = z.object({
  "variableName": z.string().nullish(),
});

const GroupByUserSessionCreate: z.ZodType = z.object({
  "groupByVariables": z.array(GroupByVariableCreate).nullish(),
});

const WebApplicationFirewallCustomRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "state": z.string().nullish(),
  "rateLimitDuration": z.string().nullish(),
  "rateLimitThreshold": z.number().int().nullish(),
  "ruleType": z.string().nullish(),
  "matchConditions": z.array(MatchConditionCreate).nullish(),
  "groupByUserSession": z.array(GroupByUserSessionCreate).nullish(),
  "action": z.string().nullish(),
});

const ExclusionManagedRuleCreate: z.ZodType = z.object({
  "ruleId": z.string().nullish(),
});

const ExclusionManagedRuleGroupCreate: z.ZodType = z.object({
  "ruleGroupName": z.string().nullish(),
  "rules": z.array(ExclusionManagedRuleCreate).nullish(),
});

const ExclusionManagedRuleSetCreate: z.ZodType = z.object({
  "ruleSetType": z.string().nullish(),
  "ruleSetVersion": z.string().nullish(),
  "ruleGroups": z.array(ExclusionManagedRuleGroupCreate).nullish(),
});

const ExceptionEntryCreate: z.ZodType = z.object({
  "matchVariable": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
  "valueMatchOperator": z.string().nullish(),
  "selectorMatchOperator": z.string().nullish(),
  "selector": z.string().nullish(),
  "exceptionManagedRuleSets": z.array(ExclusionManagedRuleSetCreate).nullish(),
});

const OwaspCrsExclusionEntryCreate: z.ZodType = z.object({
  "matchVariable": z.string().nullish(),
  "selectorMatchOperator": z.string().nullish(),
  "selector": z.string().nullish(),
  "exclusionManagedRuleSets": z.array(ExclusionManagedRuleSetCreate).nullish(),
});

const ManagedRuleOverrideCreate: z.ZodType = z.object({
  "ruleId": z.string().nullish(),
  "state": z.string().nullish(),
  "action": z.string().nullish(),
  "sensitivity": z.string().nullish(),
});

const ManagedRuleGroupOverrideCreate: z.ZodType = z.object({
  "ruleGroupName": z.string().nullish(),
  "rules": z.array(ManagedRuleOverrideCreate).nullish(),
});

const ManagedRuleSetCreate: z.ZodType = z.object({
  "ruleSetType": z.string().nullish(),
  "ruleSetVersion": z.string().nullish(),
  "ruleGroupOverrides": z.array(ManagedRuleGroupOverrideCreate).nullish(),
});

const ManagedRulesDefinitionCreate: z.ZodType = z.object({
  "exceptions": z.array(ExceptionEntryCreate).nullish(),
  "exclusions": z.array(OwaspCrsExclusionEntryCreate).nullish(),
  "managedRuleSets": z.array(ManagedRuleSetCreate).nullish(),
});

const WebApplicationFirewallPolicyPropertiesFormatCreate: z.ZodType = z.object({
  "policySettings": PolicySettingsCreate.nullish(),
  "customRules": z.array(WebApplicationFirewallCustomRuleCreate).nullish(),
  "managedRules": ManagedRulesDefinitionCreate.nullish(),
  "tier": z.string().nullish(),
});

const WebApplicationFirewallScrubbingRules: z.ZodType = z.looseObject({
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
    "Defines the state of log scrubbing rule. Default value is Enabled.",
  ).nullish(),
});

const PolicySettingsLogScrubbing: z.ZodType = z.looseObject({
  "state": z.string().describe(
    "State of the log scrubbing config. Default value is Enabled.",
  ).nullish(),
  "scrubbingRules": z.array(WebApplicationFirewallScrubbingRules).describe(
    "The rules that are applied to the logs for scrubbing.",
  ).nullish(),
});

const PolicySettings: z.ZodType = z.looseObject({
  "state": z.string().describe("The state of the policy.").nullish(),
  "mode": z.string().describe("The mode of the policy.").nullish(),
  "requestBodyCheck": z.boolean().describe(
    "Whether to allow WAF to check request Body.",
  ).nullish(),
  "requestBodyInspectLimitInKB": z.number().int().describe(
    "Max inspection limit in KB for request body inspection for WAF.",
  ).nullish(),
  "requestBodyEnforcement": z.boolean().describe(
    "Whether allow WAF to enforce request body limits.",
  ).nullish(),
  "maxRequestBodySizeInKb": z.number().int().describe(
    "Maximum request body size in Kb for WAF.",
  ).nullish(),
  "fileUploadEnforcement": z.boolean().describe(
    "Whether allow WAF to enforce file upload limits.",
  ).nullish(),
  "fileUploadLimitInMb": z.number().int().describe(
    "Maximum file upload size in Mb for WAF.",
  ).nullish(),
  "customBlockResponseStatusCode": z.number().int().describe(
    "If the action type is block, customer can override the response status code.",
  ).nullish(),
  "customBlockResponseBody": z.string().describe(
    "If the action type is block, customer can override the response body. The body must be specified in base64 encoding.",
  ).nullish(),
  "logScrubbing": PolicySettingsLogScrubbing.describe(
    "To scrub sensitive log fields",
  ).nullish(),
  "jsChallengeCookieExpirationInMins": z.number().int().describe(
    "Web Application Firewall JavaScript Challenge Cookie Expiration time in minutes.",
  ).nullish(),
  "captchaCookieExpirationInMins": z.number().int().describe(
    "Web Application Firewall CAPTCHA Cookie Expiration time in minutes.",
  ).nullish(),
  "captchaExpirationInMins": z.number().int().describe(
    "Web Application Firewall CAPTCHA Cookie Expiration time in minutes.",
  ).nullish(),
});

const MatchVariable: z.ZodType = z.looseObject({
  "variableName": z.string().describe("Match Variable.").nullish(),
  "selector": z.string().describe("The selector of match variable.").nullish(),
});

const MatchCondition: z.ZodType = z.looseObject({
  "matchVariables": z.array(MatchVariable).describe("List of match variables.")
    .nullish(),
  "operator": z.string().describe("The operator to be matched.").nullish(),
  "negationConditon": z.boolean().describe(
    "Whether this is negate condition or not.",
  ).nullish(),
  "matchValues": z.array(z.string()).describe("Match value.").nullish(),
  "transforms": z.array(z.string()).describe("List of transforms.").nullish(),
});

const GroupByVariable: z.ZodType = z.looseObject({
  "variableName": z.string().describe("User Session clause variable.")
    .nullish(),
});

const GroupByUserSession: z.ZodType = z.looseObject({
  "groupByVariables": z.array(GroupByVariable).describe(
    "List of group by clause variables.",
  ).nullish(),
});

const WebApplicationFirewallCustomRule: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "The name of the resource that is unique within a policy. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "priority": z.number().int().describe(
    "Priority of the rule. Rules with a lower value will be evaluated before rules with a higher value.",
  ).nullish(),
  "state": z.string().describe(
    "Describes if the custom rule is in enabled or disabled state. Defaults to Enabled if not specified.",
  ).nullish(),
  "rateLimitDuration": z.string().describe(
    "Duration over which Rate Limit policy will be applied. Applies only when ruleType is RateLimitRule.",
  ).nullish(),
  "rateLimitThreshold": z.number().int().describe(
    "Rate Limit threshold to apply in case ruleType is RateLimitRule. Must be greater than or equal to 1",
  ).nullish(),
  "ruleType": z.string().describe("The rule type.").nullish(),
  "matchConditions": z.array(MatchCondition).describe(
    "List of match conditions.",
  ).nullish(),
  "groupByUserSession": z.array(GroupByUserSession).describe(
    "List of user session identifier group by clauses.",
  ).nullish(),
  "action": z.string().describe("Type of Actions.").nullish(),
});

const ApplicationGatewaySku: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of an application gateway SKU.").nullish(),
  "tier": z.string().describe("Tier of an application gateway.").nullish(),
  "capacity": z.number().int().describe(
    "Capacity (instance count) of an application gateway.",
  ).nullish(),
  "family": z.string().describe("Family of an application gateway SKU.")
    .nullish(),
});

const ApplicationGatewaySslPolicy: z.ZodType = z.looseObject({
  "disabledSslProtocols": z.array(z.string()).describe(
    "Ssl protocols to be disabled on application gateway.",
  ).nullish(),
  "policyType": z.string().describe("Type of Ssl Policy.").nullish(),
  "policyName": z.string().describe("Name of Ssl predefined policy.").nullish(),
  "cipherSuites": z.array(z.string()).describe(
    "Ssl cipher suites to be enabled in the specified order to application gateway.",
  ).nullish(),
  "minProtocolVersion": z.string().describe(
    "Minimum version of Ssl protocol to be supported on application gateway.",
  ).nullish(),
});

const SubResource: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const ApplicationGatewayIPConfigurationPropertiesFormat: z.ZodType = z
  .looseObject({
    "subnet": SubResource.describe(
      "Reference to the subnet resource. A subnet from where application gateway gets its private address.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the application gateway IP configuration resource.",
    ).nullish(),
  });

const ApplicationGatewayIPConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayIPConfigurationPropertiesFormat.describe(
    "Properties of the application gateway IP configuration.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the IP configuration that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayAuthenticationCertificatePropertiesFormat: z.ZodType = z
  .looseObject({
    "data": z.string().describe("Certificate public data.").nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the authentication certificate resource.",
    ).nullish(),
  });

const ApplicationGatewayAuthenticationCertificate: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayAuthenticationCertificatePropertiesFormat
    .describe(
      "Properties of the application gateway authentication certificate.",
    ).nullish(),
  "name": z.string().describe(
    "Name of the authentication certificate that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayTrustedRootCertificatePropertiesFormat: z.ZodType = z
  .looseObject({
    "data": z.string().describe("Certificate public data.").nullish(),
    "keyVaultSecretId": z.string().describe(
      "Secret Id of (base-64 encoded unencrypted pfx) 'Secret' or 'Certificate' object stored in KeyVault.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the trusted root certificate resource.",
    ).nullish(),
  });

const ApplicationGatewayTrustedRootCertificate: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayTrustedRootCertificatePropertiesFormat
    .describe("Properties of the application gateway trusted root certificate.")
    .nullish(),
  "name": z.string().describe(
    "Name of the trusted root certificate that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayTrustedClientCertificatePropertiesFormat: z.ZodType = z
  .looseObject({
    "data": z.string().describe("Certificate public data.").nullish(),
    "validatedCertData": z.string().describe("Validated certificate data.")
      .nullish(),
    "clientCertIssuerDN": z.string().describe(
      "Distinguished name of client certificate issuer.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the trusted client certificate resource.",
    ).nullish(),
  });

const ApplicationGatewayTrustedClientCertificate: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayTrustedClientCertificatePropertiesFormat
    .describe(
      "Properties of the application gateway trusted client certificate.",
    ).nullish(),
  "name": z.string().describe(
    "Name of the trusted client certificate that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayManagedHsm: z.ZodType = z.looseObject({
  "keyId": z.string().describe("Key identifier of a key stored in Managed HSM.")
    .nullish(),
  "publicCertData": z.string().describe(
    "Base-64 encoded value of a base-64 public certificate.",
  ).nullish(),
});

const ApplicationGatewaySslCertificatePropertiesFormat: z.ZodType = z
  .looseObject({
    "data": z.string().describe(
      "Base-64 encoded pfx certificate. Only applicable in PUT Request.",
    ).nullish(),
    "password": z.string().meta({ sensitive: true }).describe(
      "Password for the pfx file specified in data. Only applicable in PUT request.",
    ).nullish(),
    "publicCertData": z.string().describe(
      "Base-64 encoded Public cert data corresponding to pfx specified in data. Only applicable in GET request.",
    ).nullish(),
    "keyVaultSecretId": z.string().describe(
      "Secret Id of (base-64 encoded unencrypted pfx) 'Secret' or 'Certificate' object stored in KeyVault.",
    ).nullish(),
    "hsm": ApplicationGatewayManagedHsm.describe(
      "Managed HSM properties of the Application Gateway resource.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the SSL certificate resource.",
    ).nullish(),
  });

const ApplicationGatewaySslCertificate: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewaySslCertificatePropertiesFormat.describe(
    "Properties of the application gateway SSL certificate.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the SSL certificate that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayFrontendIPConfigurationPropertiesFormat: z.ZodType = z
  .looseObject({
    "privateIPAddress": z.string().describe(
      "PrivateIPAddress of the network interface IP Configuration.",
    ).nullish(),
    "privateIPAllocationMethod": z.string().describe(
      "The private IP address allocation method.",
    ).nullish(),
    "subnet": SubResource.describe("Reference to the subnet resource.")
      .nullish(),
    "publicIPAddress": SubResource.describe(
      "Reference to the PublicIP resource.",
    ).nullish(),
    "privateLinkConfiguration": SubResource.describe(
      "Reference to the application gateway private link configuration.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the frontend IP configuration resource.",
    ).nullish(),
  });

const ApplicationGatewayFrontendIPConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayFrontendIPConfigurationPropertiesFormat
    .describe(
      "Properties of the application gateway frontend IP configuration.",
    ).nullish(),
  "name": z.string().describe(
    "Name of the frontend IP configuration that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayFrontendPortPropertiesFormat: z.ZodType = z.looseObject(
  {
    "port": z.number().int().describe("Frontend port.").nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the frontend port resource.",
    ).nullish(),
  },
);

const ApplicationGatewayFrontendPort: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayFrontendPortPropertiesFormat.describe(
    "Properties of the application gateway frontend port.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the frontend port that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayProbeHealthResponseMatch: z.ZodType = z.looseObject({
  "body": z.string().describe(
    "Body that must be contained in the health response. Default value is empty.",
  ).nullish(),
  "statusCodes": z.array(z.string()).describe(
    "Allowed ranges of healthy status codes. Default range of healthy status codes is 200-399.",
  ).nullish(),
});

const ApplicationGatewayProbePropertiesFormat: z.ZodType = z.looseObject({
  "protocol": z.string().describe("The protocol used for the probe.").nullish(),
  "host": z.string().describe("Host name to send the probe to.").nullish(),
  "serverNameIndication": z.string().describe(
    "Server name indication for TLS protocol probe.",
  ).nullish(),
  "path": z.string().describe(
    "Relative path of probe. Valid path starts from '/'. Probe is sent to <Protocol>://<host>:<port><path>.",
  ).nullish(),
  "interval": z.number().int().describe(
    "The probing interval in seconds. This is the time interval between two consecutive probes. Acceptable values are from 1 second to 86400 seconds.",
  ).nullish(),
  "timeout": z.number().int().describe(
    "The probe timeout in seconds. Probe marked as failed if valid response is not received with this timeout period. Acceptable values are from 1 second to 86400 seconds.",
  ).nullish(),
  "unhealthyThreshold": z.number().int().describe(
    "The probe retry count. Backend server is marked down after consecutive probe failure count reaches UnhealthyThreshold. Acceptable values are from 1 second to 20.",
  ).nullish(),
  "pickHostNameFromBackendHttpSettings": z.boolean().describe(
    "Whether the host header should be picked from the backend http settings. Default value is false.",
  ).nullish(),
  "pickHostNameFromBackendSettings": z.boolean().describe(
    "Whether the server name indication should be picked from the backend settings for Tls protocol. Default value is false.",
  ).nullish(),
  "minServers": z.number().int().describe(
    "Minimum number of servers that are always marked healthy. Default value is 0.",
  ).nullish(),
  "match": ApplicationGatewayProbeHealthResponseMatch.describe(
    "Criterion for classifying a healthy probe response.",
  ).nullish(),
  "enableProbeProxyProtocolHeader": z.boolean().describe(
    "Whether to send Proxy Protocol header along with the Health Probe over TCP or TLS protocol. Default value is false.",
  ).nullish(),
  "pickServerNameIndicationFromBackendSettings": z.boolean().describe(
    "Whether to pick server name indication from the backend settings for Tls protocol. Default value is true.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the probe resource.",
  ).nullish(),
  "port": z.number().int().describe(
    "Custom port which will be used for probing the backend servers. The valid value ranges from 1 to 65535. In case not set, port from http settings will be used. This property is valid for Basic, Standard_v2 and WAF_v2 only.",
  ).nullish(),
});

const ApplicationGatewayProbe: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayProbePropertiesFormat.describe(
    "Properties of the application gateway probe.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the probe that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const NetworkInterfaceTapConfigurationPropertiesFormat: z.ZodType = z
  .looseObject({
    "virtualNetworkTap": z.lazy(() => VirtualNetworkTap).describe(
      "The reference to the Virtual Network Tap resource.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the network interface tap configuration resource.",
    ).nullish(),
  });

const NetworkInterfaceTapConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": NetworkInterfaceTapConfigurationPropertiesFormat.describe(
    "Properties of the Virtual Network Tap configuration.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ApplicationSecurityGroupPropertiesFormat: z.ZodType = z.looseObject({
  "resourceGuid": z.string().describe(
    "The resource GUID property of the application security group resource. It uniquely identifies a resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the application security group resource.",
  ).nullish(),
});

const ApplicationSecurityGroup: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the application security group.")
    .nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ApplicationSecurityGroupPropertiesFormat.describe(
    "Properties of the application security group.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const SecurityRulePropertiesFormat: z.ZodType = z.looseObject({
  "description": z.string().describe(
    "A description for this rule. Restricted to 140 chars.",
  ).nullish(),
  "protocol": z.string().describe("Network protocol this rule applies to.")
    .nullish(),
  "sourcePortRange": z.string().describe(
    "The source port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.",
  ).nullish(),
  "destinationPortRange": z.string().describe(
    "The destination port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.",
  ).nullish(),
  "sourceAddressPrefix": z.string().describe(
    "The CIDR or source IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used. If this is an ingress rule, specifies where network traffic originates from.",
  ).nullish(),
  "sourceAddressPrefixes": z.array(z.string()).describe(
    "The CIDR or source IP ranges.",
  ).nullish(),
  "sourceApplicationSecurityGroups": z.array(ApplicationSecurityGroup).describe(
    "The application security group specified as source.",
  ).nullish(),
  "destinationAddressPrefix": z.string().describe(
    "The destination address prefix. CIDR or destination IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used.",
  ).nullish(),
  "destinationAddressPrefixes": z.array(z.string()).describe(
    "The destination address prefixes. CIDR or destination IP ranges.",
  ).nullish(),
  "destinationApplicationSecurityGroups": z.array(ApplicationSecurityGroup)
    .describe("The application security group specified as destination.")
    .nullish(),
  "sourcePortRanges": z.array(z.string()).describe("The source port ranges.")
    .nullish(),
  "destinationPortRanges": z.array(z.string()).describe(
    "The destination port ranges.",
  ).nullish(),
  "access": z.string().describe("The network traffic is allowed or denied.")
    .nullish(),
  "priority": z.number().int().describe(
    "The priority of the rule. The value can be between 100 and 4096. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.",
  ).nullish(),
  "direction": z.string().describe(
    "The direction of the rule. The direction specifies if rule will be evaluated on incoming or outgoing traffic.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the security rule resource.",
  ).nullish(),
});

const SecurityRule: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": SecurityRulePropertiesFormat.describe(
    "Properties of the security rule.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const PrivateLinkServiceConnectionState: z.ZodType = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const ApprovalReference: z.ZodType = z.looseObject({
  "privateEndpointId": z.string().describe(
    "The ARM resource id of an existing approved private endpoint whose approval state is inherited by this connection.",
  ).nullish(),
});

const PrivateLinkServiceConnectionProperties: z.ZodType = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the private link service connection resource.",
  ).nullish(),
  "privateLinkServiceId": z.string().describe(
    "The resource id of private link service.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe(
    "The ID(s) of the group(s) obtained from the remote resource that this private endpoint should connect to.",
  ).nullish(),
  "requestMessage": z.string().describe(
    "A message passed to the owner of the remote resource with this connection request. Restricted to 140 chars.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of read-only information about the state of the connection to the remote resource.",
    ).nullish(),
  "approvalReference": ApprovalReference.describe(
    "A reference to an existing approved private endpoint whose connection approval state should be inherited by this connection at creation time.",
  ).nullish(),
});

const PrivateLinkServiceConnection: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": PrivateLinkServiceConnectionProperties.describe(
    "Properties of the private link service connection.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CustomDnsConfigPropertiesFormat: z.ZodType = z.looseObject({
  "fqdn": z.string().describe(
    "Fqdn that resolves to private endpoint ip address.",
  ).nullish(),
  "ipAddresses": z.array(z.string()).describe(
    "A list of private ip addresses of the private endpoint.",
  ).nullish(),
});

const PrivateEndpointIPConfigurationProperties: z.ZodType = z.looseObject({
  "groupId": z.string().describe(
    "The ID of a group obtained from the remote resource that this private endpoint should connect to.",
  ).nullish(),
  "memberName": z.string().describe(
    "The member name of a group obtained from the remote resource that this private endpoint should connect to.",
  ).nullish(),
  "privateIPAddress": z.string().describe(
    "A private ip address obtained from the private endpoint's subnet.",
  ).nullish(),
});

const PrivateEndpointIPConfiguration: z.ZodType = z.looseObject({
  "properties": PrivateEndpointIPConfigurationProperties.describe(
    "Properties of private endpoint IP configurations.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group.",
  ).nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const PrivateEndpointProperties: z.ZodType = z.looseObject({
  "subnet": z.lazy(() => Subnet).describe(
    "The ID of the subnet from which the private IP will be allocated.",
  ).nullish(),
  "networkInterfaces": z.array(z.lazy(() => NetworkInterface)).describe(
    "An array of references to the network interfaces created for this private endpoint.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint resource.",
  ).nullish(),
  "ipVersionType": z.string().describe(
    "Specifies the IP version type for the private IPs of the private endpoint. If not defined, this defaults to IPv4.",
  ).nullish(),
  "privateLinkServiceConnections": z.array(PrivateLinkServiceConnection)
    .describe(
      "A grouping of information about the connection to the remote resource.",
    ).nullish(),
  "manualPrivateLinkServiceConnections": z.array(PrivateLinkServiceConnection)
    .describe(
      "A grouping of information about the connection to the remote resource. Used when the network admin does not have access to approve connections to the remote resource.",
    ).nullish(),
  "customDnsConfigs": z.array(CustomDnsConfigPropertiesFormat).describe(
    "An array of custom dns configurations.",
  ).nullish(),
  "applicationSecurityGroups": z.array(ApplicationSecurityGroup).describe(
    "Application security groups in which the private endpoint IP configuration is included.",
  ).nullish(),
  "ipConfigurations": z.array(PrivateEndpointIPConfiguration).describe(
    "A list of IP configurations of the private endpoint. This will be used to map to the First Party Service's endpoints.",
  ).nullish(),
  "customNetworkInterfaceName": z.string().describe(
    "The custom name of the network interface attached to the private endpoint.",
  ).nullish(),
  "billingSku": z.string().describe("The billing sku of the private endpoint.")
    .nullish(),
});

const ExtendedLocation: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const PrivateEndpoint: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the private endpoint.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": PrivateEndpointProperties.describe(
    "Properties of the private endpoint.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the load balancer.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const NetworkInterfaceDnsSettings: z.ZodType = z.looseObject({
  "dnsServers": z.array(z.string()).describe(
    "List of DNS servers IP addresses. Use 'AzureProvidedDNS' to switch to azure provided DNS resolution. 'AzureProvidedDNS' value cannot be combined with other IPs, it must be the only value in dnsServers collection.",
  ).nullish(),
  "appliedDnsServers": z.array(z.string()).describe(
    "If the VM that uses this NIC is part of an Availability Set, then this list will have the union of all DNS servers from all NICs that are part of the Availability Set. This property is what is configured on each of those VMs.",
  ).nullish(),
  "internalDnsNameLabel": z.string().describe(
    "Relative DNS name for this NIC used for internal communications between VMs in the same virtual network.",
  ).nullish(),
  "internalFqdn": z.string().describe(
    "Fully qualified DNS name supporting internal communications between VMs in the same virtual network.",
  ).nullish(),
  "internalDomainNameSuffix": z.string().describe(
    "Even if internalDnsNameLabel is not specified, a DNS entry is created for the primary NIC of the VM. This DNS name can be constructed by concatenating the VM name with the value of internalDomainNameSuffix.",
  ).nullish(),
});

const PrivateLinkServiceIpConfigurationProperties: z.ZodType = z.looseObject({
  "privateIPAddress": z.string().describe(
    "The private IP address of the IP configuration.",
  ).nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "The private IP address allocation method.",
  ).nullish(),
  "subnet": z.lazy(() => Subnet).describe(
    "The reference to the subnet resource.",
  ).nullish(),
  "primary": z.boolean().describe(
    "Whether the ip configuration is primary or not.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private link service IP configuration resource.",
  ).nullish(),
  "privateIPAddressVersion": z.string().describe(
    "Whether the specific IP configuration is IPv4 or IPv6. Default is IPv4.",
  ).nullish(),
});

const PrivateLinkServiceIpConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": PrivateLinkServiceIpConfigurationProperties.describe(
    "Properties of the private link service ip configuration.",
  ).nullish(),
  "name": z.string().describe(
    "The name of private link service ip configuration.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("The resource type.").nullish(),
});

const PrivateEndpointConnectionProperties: z.ZodType = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe(
    "The resource of private end point.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
  "linkIdentifier": z.string().describe("The consumer link id.").nullish(),
  "privateEndpointLocation": z.string().describe(
    "The location of the private endpoint.",
  ).nullish(),
});

const PrivateEndpointConnection: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Properties of the private end point connection.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const PrivateLinkServicePropertiesVisibility: z.ZodType = z.looseObject({
  "subscriptions": z.array(z.string()).describe("The list of subscriptions.")
    .nullish(),
});

const PrivateLinkServicePropertiesAutoApproval: z.ZodType = z.looseObject({
  "subscriptions": z.array(z.string()).describe("The list of subscriptions.")
    .nullish(),
});

const PrivateLinkServiceProperties: z.ZodType = z.looseObject({
  "loadBalancerFrontendIpConfigurations": z.array(
    z.lazy(() => FrontendIPConfiguration),
  ).describe("An array of references to the load balancer IP configurations.")
    .nullish(),
  "ipConfigurations": z.array(PrivateLinkServiceIpConfiguration).describe(
    "An array of private link service IP configurations.",
  ).nullish(),
  "destinationIPAddress": z.string().describe(
    "The destination IP address of the private link service.",
  ).nullish(),
  "accessMode": z.string().describe(
    "The access mode of the private link service.",
  ).nullish(),
  "networkInterfaces": z.array(z.lazy(() => NetworkInterface)).describe(
    "An array of references to the network interfaces created for this private link service.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private link service resource.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "An array of list about connections to the private endpoint.",
  ).nullish(),
  "visibility": PrivateLinkServicePropertiesVisibility.describe(
    "The visibility list of the private link service.",
  ).nullish(),
  "autoApproval": PrivateLinkServicePropertiesAutoApproval.describe(
    "The auto-approval list of the private link service.",
  ).nullish(),
  "fqdns": z.array(z.string()).describe("The list of Fqdn.").nullish(),
  "alias": z.string().describe("The alias of the private link service.")
    .nullish(),
  "enableProxyProtocol": z.boolean().describe(
    "Whether the private link service is enabled for proxy protocol or not.",
  ).nullish(),
});

const PrivateLinkService: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the private link service.")
    .nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": PrivateLinkServiceProperties.describe(
    "Properties of the private link service.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the load balancer.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const NetworkInterfacePropertiesFormat: z.ZodType = z.looseObject({
  "virtualMachine": SubResource.describe("The reference to a virtual machine.")
    .nullish(),
  "networkSecurityGroup": z.lazy(() => NetworkSecurityGroup).describe(
    "The reference to the NetworkSecurityGroup resource.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe(
    "A reference to the private endpoint to which the network interface is linked.",
  ).nullish(),
  "ipConfigurations": z.array(z.lazy(() => NetworkInterfaceIPConfiguration))
    .describe("A list of IPConfigurations of the network interface.").nullish(),
  "tapConfigurations": z.array(NetworkInterfaceTapConfiguration).describe(
    "A list of TapConfigurations of the network interface.",
  ).nullish(),
  "dnsSettings": NetworkInterfaceDnsSettings.describe(
    "The DNS settings in network interface.",
  ).nullish(),
  "macAddress": z.string().describe("The MAC address of the network interface.")
    .nullish(),
  "networkAdapterIndex": z.number().int().describe(
    "The index of the physical network adapter.",
  ).nullish(),
  "primary": z.boolean().describe(
    "Whether this is a primary network interface on a virtual machine.",
  ).nullish(),
  "vnetEncryptionSupported": z.boolean().describe(
    "Whether the virtual machine this nic is attached to supports encryption.",
  ).nullish(),
  "defaultOutboundConnectivityEnabled": z.boolean().describe(
    "Whether default outbound connectivity for nic was configured or not.",
  ).nullish(),
  "enableAcceleratedNetworking": z.boolean().describe(
    "If the network interface is configured for accelerated networking. Not applicable to VM sizes which require accelerated networking.",
  ).nullish(),
  "disableTcpStateTracking": z.boolean().describe(
    "Indicates whether to disable tcp state tracking.",
  ).nullish(),
  "enableIPForwarding": z.boolean().describe(
    "Indicates whether IP forwarding is enabled on this network interface.",
  ).nullish(),
  "hostedWorkloads": z.array(z.string()).describe(
    "A list of references to linked BareMetal resources.",
  ).nullish(),
  "dscpConfiguration": SubResource.describe(
    "A reference to the dscp configuration to which the network interface is linked.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the network interface resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the network interface resource.",
  ).nullish(),
  "workloadType": z.string().describe(
    "WorkloadType of the NetworkInterface for BareMetal resources",
  ).nullish(),
  "nicType": z.string().describe("Type of Network Interface resource.")
    .nullish(),
  "privateLinkService": PrivateLinkService.describe(
    "Privatelinkservice of the network interface resource.",
  ).nullish(),
  "migrationPhase": z.string().describe(
    "Migration phase of Network Interface resource.",
  ).nullish(),
  "auxiliaryMode": z.string().describe(
    "Auxiliary mode of Network Interface resource.",
  ).nullish(),
  "auxiliarySku": z.string().describe(
    "Auxiliary sku of Network Interface resource.",
  ).nullish(),
});

const NetworkInterface: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the network interface.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": NetworkInterfacePropertiesFormat.describe(
    "Properties of the network interface.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the network interface.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const RetentionPolicyParameters: z.ZodType = z.looseObject({
  "days": z.number().int().describe(
    "Number of days to retain flow log records.",
  ).nullish(),
  "enabled": z.boolean().describe("Flag to enable/disable retention.")
    .nullish(),
});

const FlowLogFormatParameters: z.ZodType = z.looseObject({
  "type": z.string().describe("The file type of flow log.").nullish(),
  "version": z.number().int().describe(
    "The version (revision) of the flow log.",
  ).nullish(),
});

const TrafficAnalyticsConfigurationProperties: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe("Flag to enable/disable traffic analytics.")
    .nullish(),
  "workspaceId": z.string().describe(
    "The resource guid of the attached workspace.",
  ).nullish(),
  "workspaceRegion": z.string().describe(
    "The location of the attached workspace.",
  ).nullish(),
  "workspaceResourceId": z.string().describe(
    "Resource Id of the attached workspace.",
  ).nullish(),
  "trafficAnalyticsInterval": z.number().int().describe(
    "The interval in minutes which would decide how frequently TA service should do flow analytics.",
  ).nullish(),
});

const TrafficAnalyticsProperties: z.ZodType = z.looseObject({
  "networkWatcherFlowAnalyticsConfiguration":
    TrafficAnalyticsConfigurationProperties.describe(
      "Parameters that define the configuration of traffic analytics.",
    ).nullish(),
});

const FlowLogPropertiesFormat: z.ZodType = z.looseObject({
  "targetResourceId": z.string().describe(
    "ID of network security group to which flow log will be applied.",
  ).nullish(),
  "targetResourceGuid": z.string().describe(
    "Guid of network security group to which flow log will be applied.",
  ).nullish(),
  "storageId": z.string().describe(
    "ID of the storage account which is used to store the flow log.",
  ).nullish(),
  "enabledFilteringCriteria": z.string().describe(
    "Optional field to filter network traffic logs based on SrcIP, SrcPort, DstIP, DstPort, Protocol, Encryption, Direction and Action. If not specified, all network traffic will be logged.",
  ).nullish(),
  "recordTypes": z.string().describe(
    "Optional field to filter network traffic logs based on flow states. Value of this field could be any comma separated combination string of letters B,C,E or D. B represents Begin, when a flow is created. C represents Continue for an ongoing flow generated at every five-minute interval. E represents End, when a flow is terminated. D represents Deny, when a flow is denied. If not specified, all network traffic will be logged.",
  ).nullish(),
  "enabled": z.boolean().describe("Flag to enable/disable flow logging.")
    .nullish(),
  "retentionPolicy": RetentionPolicyParameters.describe(
    "Parameters that define the retention policy for flow log.",
  ).nullish(),
  "format": FlowLogFormatParameters.describe(
    "Parameters that define the flow log format.",
  ).nullish(),
  "flowAnalyticsConfiguration": TrafficAnalyticsProperties.describe(
    "Parameters that define the configuration of traffic analytics.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the flow log.",
  ).nullish(),
});

const Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalproperties:
  z.ZodType = z.looseObject({
    "principalId": z.string().describe(
      "The principal id of user assigned identity.",
    ).nullish(),
    "clientId": z.string().describe("The client id of user assigned identity.")
      .nullish(),
  });

const ManagedServiceIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalproperties
      .nullable(),
  ).describe(
    "The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const FlowLog: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the flow log resource.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": FlowLogPropertiesFormat.describe("Properties of the flow log.")
    .nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "FlowLog resource Managed Identity",
  ).nullish(),
});

const NetworkSecurityGroupPropertiesFormat: z.ZodType = z.looseObject({
  "flushConnection": z.boolean().describe(
    "When enabled, flows created from Network Security Group connections will be re-evaluated when rules are updates. Initial enablement will trigger re-evaluation.",
  ).nullish(),
  "securityRules": z.array(SecurityRule).describe(
    "A collection of security rules of the network security group.",
  ).nullish(),
  "defaultSecurityRules": z.array(SecurityRule).describe(
    "The default security rules of network security group.",
  ).nullish(),
  "networkInterfaces": z.array(NetworkInterface).describe(
    "A collection of references to network interfaces.",
  ).nullish(),
  "subnets": z.array(z.lazy(() => Subnet)).describe(
    "A collection of references to subnets.",
  ).nullish(),
  "flowLogs": z.array(FlowLog).describe(
    "A collection of references to flow log resources.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the network security group resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the network security group resource.",
  ).nullish(),
});

const NetworkSecurityGroup: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the network security group.")
    .nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": NetworkSecurityGroupPropertiesFormat.describe(
    "Properties of the network security group.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const RouteNextHopEcmp: z.ZodType = z.looseObject({
  "nextHopIpAddresses": z.array(z.string()).describe(
    "List of next hop IP addresses for ECMP routing. Must contain between 2 and 64 IP addresses.",
  ).nullish(),
});

const RoutePropertiesFormat: z.ZodType = z.looseObject({
  "addressPrefix": z.string().describe(
    "The destination CIDR to which the route applies.",
  ).nullish(),
  "nextHopType": z.string().describe(
    "The type of Azure hop the packet should be sent to.",
  ).nullish(),
  "nextHopIpAddress": z.string().describe(
    "The IP address packets should be forwarded to. Next hop values are only allowed in routes where the next hop type is VirtualAppliance.",
  ).nullish(),
  "nextHop": RouteNextHopEcmp.describe(
    "The next hop definition containing ECMP next hop IP addresses. Only allowed when nextHopType is VirtualApplianceEcmp.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the route resource.",
  ).nullish(),
  "hasBgpOverride": z.boolean().describe(
    "A value indicating whether this route overrides overlapping BGP routes regardless of LPM.",
  ).nullish(),
});

const Route: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the route.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": RoutePropertiesFormat.describe("Properties of the route.")
    .nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const RouteTablePropertiesFormat: z.ZodType = z.looseObject({
  "routes": z.array(Route).describe(
    "Collection of routes contained within a route table.",
  ).nullish(),
  "subnets": z.array(z.lazy(() => Subnet)).describe(
    "A collection of references to subnets.",
  ).nullish(),
  "disableBgpRoutePropagation": z.boolean().describe(
    "Whether to disable the routes learned by BGP on that route table. True means disable.",
  ).nullish(),
  "disablePeeringRoute": z.string().describe(
    "Whether to disable the routes learned by peering on the route table. 'None' means peering routes are enabled, 'All' means all peering routes are disabled.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the route table resource.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the route table.",
  ).nullish(),
});

const RouteTable: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the route table.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": RouteTablePropertiesFormat.describe(
    "Properties of the route table.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ServiceEndpointPropertiesFormat: z.ZodType = z.looseObject({
  "service": z.string().describe("The type of the endpoint service.").nullish(),
  "networkIdentifier": SubResource.describe(
    "SubResource as network identifier.",
  ).nullish(),
  "locations": z.array(z.string()).describe("A list of locations.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the service endpoint resource.",
  ).nullish(),
});

const ServiceEndpointPolicyDefinitionPropertiesFormat: z.ZodType = z
  .looseObject({
    "description": z.string().describe(
      "A description for this rule. Restricted to 140 chars.",
    ).nullish(),
    "service": z.string().describe("Service endpoint name.").nullish(),
    "serviceResources": z.array(z.string()).describe(
      "A list of service resources.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the service endpoint policy definition resource.",
    ).nullish(),
  });

const ServiceEndpointPolicyDefinition: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": ServiceEndpointPolicyDefinitionPropertiesFormat.describe(
    "Properties of the service endpoint policy definition.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ServiceEndpointPolicyPropertiesFormat: z.ZodType = z.looseObject({
  "serviceEndpointPolicyDefinitions": z.array(ServiceEndpointPolicyDefinition)
    .describe(
      "A collection of service endpoint policy definitions of the service endpoint policy.",
    ).nullish(),
  "subnets": z.array(z.lazy(() => Subnet)).describe(
    "A collection of references to subnets.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the service endpoint policy resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the service endpoint policy resource.",
  ).nullish(),
  "serviceAlias": z.string().describe(
    "The alias indicating if the policy belongs to a service",
  ).nullish(),
  "contextualServiceEndpointPolicies": z.array(z.string()).describe(
    "A collection of contextual service endpoint policy.",
  ).nullish(),
});

const ServiceEndpointPolicy: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the service endpoint policy.")
    .nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ServiceEndpointPolicyPropertiesFormat.describe(
    "Properties of the service end point policy.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "kind": z.string().describe(
    "Kind of service endpoint policy. This is metadata used for the Azure portal experience.",
  ).nullish(),
});

const PublicIPAddressDnsSettings: z.ZodType = z.looseObject({
  "domainNameLabel": z.string().describe(
    "The domain name label. The concatenation of the domain name label and the regionalized DNS zone make up the fully qualified domain name associated with the public IP address. If a domain name label is specified, an A DNS record is created for the public IP in the Microsoft Azure DNS system.",
  ).nullish(),
  "domainNameLabelScope": z.string().describe(
    "The domain name label scope. If a domain name label and a domain name label scope are specified, an A DNS record is created for the public IP in the Microsoft Azure DNS system with a hashed value includes in FQDN.",
  ).nullish(),
  "fqdn": z.string().describe(
    "The Fully Qualified Domain Name of the A DNS record associated with the public IP. This is the concatenation of the domainNameLabel and the regionalized DNS zone.",
  ).nullish(),
  "reverseFqdn": z.string().describe(
    "The reverse FQDN. A user-visible, fully qualified domain name that resolves to this public IP address. If the reverseFqdn is specified, then a PTR DNS record is created pointing from the IP address in the in-addr.arpa domain to the reverse FQDN.",
  ).nullish(),
});

const DdosSettings: z.ZodType = z.looseObject({
  "protectionMode": z.string().describe(
    "The DDoS protection mode of the public IP",
  ).nullish(),
  "ddosCustomPolicy": SubResource.describe(
    "The DDoS custom policy associated with the public IP.",
  ).nullish(),
  "ddosProtectionPlan": SubResource.describe(
    "The DDoS protection plan associated with the public IP. Can only be set if ProtectionMode is Enabled",
  ).nullish(),
});

const IpTag: z.ZodType = z.looseObject({
  "ipTagType": z.string().describe("The IP tag type. Example: FirstPartyUsage.")
    .nullish(),
  "tag": z.string().describe(
    "The value of the IP tag associated with the public IP. Example: SQL.",
  ).nullish(),
  "firstPartyServiceTagId": z.string().describe(
    "The resource ID of the first party service tag associated with the IP tag.",
  ).nullish(),
});

const NatGatewayPropertiesFormat: z.ZodType = z.looseObject({
  "idleTimeoutInMinutes": z.number().int().describe(
    "The idle timeout of the nat gateway.",
  ).nullish(),
  "publicIpAddresses": z.array(SubResource).describe(
    "An array of public ip addresses V4 associated with the nat gateway resource.",
  ).nullish(),
  "publicIpAddressesV6": z.array(SubResource).describe(
    "An array of public ip addresses V6 associated with the nat gateway resource.",
  ).nullish(),
  "publicIpPrefixes": z.array(SubResource).describe(
    "An array of public ip prefixes V4 associated with the nat gateway resource.",
  ).nullish(),
  "publicIpPrefixesV6": z.array(SubResource).describe(
    "An array of public ip prefixes V6 associated with the nat gateway resource.",
  ).nullish(),
  "subnets": z.array(SubResource).describe(
    "An array of references to the subnets using this nat gateway resource.",
  ).nullish(),
  "sourceVirtualNetwork": SubResource.describe(
    "A reference to the source virtual network using this nat gateway resource.",
  ).nullish(),
  "serviceGateway": SubResource.describe(
    "Reference to an existing service gateway.",
  ).nullish(),
  "nat64": z.string().describe(
    "Whether Nat64 is enabled for the NAT gateway resource.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the NAT gateway resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the NAT gateway resource.",
  ).nullish(),
});

const NatGatewaySku: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of Nat Gateway SKU.").nullish(),
});

const NatGateway: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the nat gateway.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": NatGatewayPropertiesFormat.describe("Nat Gateway properties.")
    .nullish(),
  "sku": NatGatewaySku.describe("The nat gateway SKU.").nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting the zone in which Nat Gateway should be deployed.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const PublicIPAddressPropertiesFormat: z.ZodType = z.looseObject({
  "publicIPAllocationMethod": z.string().describe(
    "The public IP address allocation method.",
  ).nullish(),
  "publicIPAddressVersion": z.string().describe(
    "The public IP address version.",
  ).nullish(),
  "ipConfiguration": z.lazy(() => IPConfiguration).describe(
    "The IP configuration associated with the public IP address.",
  ).nullish(),
  "dnsSettings": PublicIPAddressDnsSettings.describe(
    "The FQDN of the DNS record associated with the public IP address.",
  ).nullish(),
  "ddosSettings": DdosSettings.describe(
    "The DDoS protection custom policy associated with the public IP address.",
  ).nullish(),
  "ipTags": z.array(IpTag).describe(
    "The list of tags associated with the public IP address.",
  ).nullish(),
  "ipAddress": z.string().describe(
    "The IP address associated with the public IP address resource.",
  ).nullish(),
  "publicIPPrefix": SubResource.describe(
    "The Public IP Prefix this Public IP Address should be allocated from.",
  ).nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "The idle timeout of the public IP address.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the public IP address resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the public IP address resource.",
  ).nullish(),
  "servicePublicIPAddress": z.lazy(() => PublicIPAddress).describe(
    "The service public IP address of the public IP address resource.",
  ).nullish(),
  "natGateway": NatGateway.describe("The NatGateway for the Public IP address.")
    .nullish(),
  "migrationPhase": z.string().describe("Migration phase of Public IP Address.")
    .nullish(),
  "linkedPublicIPAddress": z.lazy(() => PublicIPAddress).describe(
    "The linked public IP address of the public IP address resource.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the public IP address when the VM using it is deleted",
  ).nullish(),
  "upgradedToV2": z.boolean().describe(
    "Whether the public IP address SKU has been upgraded from Standard to StandardV2.",
  ).nullish(),
});

const PublicIPAddressSku: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of a public IP address SKU.").nullish(),
  "tier": z.string().describe("Tier of a public IP address SKU.").nullish(),
});

const PublicIPAddress: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the public IP Address.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": PublicIPAddressPropertiesFormat.describe(
    "Public IP address properties.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the public ip address.",
  ).nullish(),
  "sku": PublicIPAddressSku.describe("The public IP address SKU.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting the IP allocated for the resource needs to come from.",
  ).nullish(),
});

const IPConfigurationPropertiesFormat: z.ZodType = z.looseObject({
  "privateIPAddress": z.string().describe(
    "The private IP address of the IP configuration.",
  ).nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "The private IP address allocation method.",
  ).nullish(),
  "subnet": z.lazy(() => Subnet).describe(
    "The reference to the subnet resource.",
  ).nullish(),
  "publicIPAddress": PublicIPAddress.describe(
    "The reference to the public IP resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the IP configuration resource.",
  ).nullish(),
});

const IPConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": IPConfigurationPropertiesFormat.describe(
    "Properties of the IP configuration.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const IPConfigurationProfilePropertiesFormat: z.ZodType = z.looseObject({
  "subnet": z.lazy(() => Subnet).describe(
    "The reference to the subnet resource to create a container network interface ip configuration.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the IP configuration profile resource.",
  ).nullish(),
});

const IPConfigurationProfile: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": IPConfigurationProfilePropertiesFormat.describe(
    "Properties of the IP configuration profile.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Sub Resource type.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ResourceNavigationLinkFormat: z.ZodType = z.looseObject({
  "linkedResourceType": z.string().describe(
    "Resource type of the linked resource.",
  ).nullish(),
  "link": z.string().describe("Link to the external resource.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource navigation link resource.",
  ).nullish(),
});

const ResourceNavigationLink: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource navigation link identifier.").nullish(),
  "properties": ResourceNavigationLinkFormat.describe(
    "Resource navigation link properties format.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
});

const ServiceAssociationLinkPropertiesFormat: z.ZodType = z.looseObject({
  "linkedResourceType": z.string().describe(
    "Resource type of the linked resource.",
  ).nullish(),
  "link": z.string().describe("Link to the external resource.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the service association link resource.",
  ).nullish(),
  "allowDelete": z.boolean().describe("If true, the resource can be deleted.")
    .nullish(),
  "locations": z.array(z.string()).describe("A list of locations.").nullish(),
});

const ServiceAssociationLink: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ServiceAssociationLinkPropertiesFormat.describe(
    "Resource navigation link properties format.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
});

const ServiceDelegationPropertiesFormat: z.ZodType = z.looseObject({
  "serviceName": z.string().describe(
    "The name of the service to whom the subnet should be delegated (e.g. Microsoft.Sql/servers).",
  ).nullish(),
  "actions": z.array(z.string()).describe(
    "The actions permitted to the service upon delegation.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the service delegation resource.",
  ).nullish(),
});

const Delegation: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ServiceDelegationPropertiesFormat.describe(
    "Properties of the subnet.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a subnet. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
});

const IpamPoolPrefixAllocationPool: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Resource id of the associated Azure IpamPool resource.",
  ).nullish(),
});

const IpamPoolPrefixAllocation: z.ZodType = z.looseObject({
  "pool": IpamPoolPrefixAllocationPool.nullish(),
  "numberOfIpAddresses": z.string().describe(
    "Number of IP addresses to allocate.",
  ).nullish(),
  "allocatedAddressPrefixes": z.array(z.string()).describe(
    "List of assigned IP address prefixes in the IpamPool of the associated resource.",
  ).nullish(),
});

const SubnetPropertiesFormat: z.ZodType = z.looseObject({
  "addressPrefix": z.string().describe("The address prefix for the subnet.")
    .nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "List of address prefixes for the subnet.",
  ).nullish(),
  "networkSecurityGroup": NetworkSecurityGroup.describe(
    "The reference to the NetworkSecurityGroup resource.",
  ).nullish(),
  "routeTable": RouteTable.describe("The reference to the RouteTable resource.")
    .nullish(),
  "natGateway": SubResource.describe("Nat gateway associated with this subnet.")
    .nullish(),
  "serviceEndpoints": z.array(ServiceEndpointPropertiesFormat).describe(
    "An array of service endpoints.",
  ).nullish(),
  "serviceEndpointPolicies": z.array(ServiceEndpointPolicy).describe(
    "An array of service endpoint policies.",
  ).nullish(),
  "privateEndpoints": z.array(PrivateEndpoint).describe(
    "An array of references to private endpoints.",
  ).nullish(),
  "ipConfigurations": z.array(IPConfiguration).describe(
    "An array of references to the network interface IP configurations using subnet.",
  ).nullish(),
  "ipConfigurationProfiles": z.array(IPConfigurationProfile).describe(
    "Array of IP configuration profiles which reference this subnet.",
  ).nullish(),
  "ipAllocations": z.array(SubResource).describe(
    "Array of IpAllocation which reference this subnet.",
  ).nullish(),
  "resourceNavigationLinks": z.array(ResourceNavigationLink).describe(
    "An array of references to the external resources using subnet.",
  ).nullish(),
  "serviceAssociationLinks": z.array(ServiceAssociationLink).describe(
    "An array of references to services injecting into this subnet.",
  ).nullish(),
  "delegations": z.array(Delegation).describe(
    "An array of references to the delegations on the subnet.",
  ).nullish(),
  "purpose": z.string().describe(
    "A read-only string identifying the intention of use for this subnet based on delegations and other user-defined properties.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the subnet resource.",
  ).nullish(),
  "privateEndpointNetworkPolicies": z.string().describe(
    "Enable or Disable apply network policies on private end point in the subnet.",
  ).nullish(),
  "privateLinkServiceNetworkPolicies": z.string().describe(
    "Enable or Disable apply network policies on private link service in the subnet.",
  ).nullish(),
  "applicationGatewayIPConfigurations": z.array(
    ApplicationGatewayIPConfiguration,
  ).describe(
    "Application gateway IP configurations of virtual network resource.",
  ).nullish(),
  "sharingScope": z.string().describe(
    "Set this property to Tenant to allow sharing subnet with other subscriptions in your AAD tenant. This property can only be set if defaultOutboundAccess is set to false, both properties can only be set if subnet is empty.",
  ).nullish(),
  "defaultOutboundAccess": z.boolean().describe(
    "Set this property to false to disable default outbound connectivity for all VMs in the subnet.",
  ).nullish(),
  "ipamPoolPrefixAllocations": z.array(IpamPoolPrefixAllocation).describe(
    "A list of IPAM Pools for allocating IP address prefixes.",
  ).nullish(),
  "serviceGateway": SubResource.describe(
    "Reference to an existing service gateway.",
  ).nullish(),
});

const Subnet: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the subnet.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": SubnetPropertiesFormat.describe("Properties of the subnet.")
    .nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const DdosFrontendIpConfigurationSettings: z.ZodType = z.looseObject({
  "ddosCustomPolicy": SubResource.describe(
    "The reference to the DDoS Custom Policy resource.",
  ).nullish(),
});

const FrontendIPConfigurationPropertiesFormat: z.ZodType = z.looseObject({
  "inboundNatRules": z.array(SubResource).describe(
    "An array of references to inbound rules that use this frontend IP.",
  ).nullish(),
  "inboundNatPools": z.array(SubResource).describe(
    "An array of references to inbound pools that use this frontend IP.",
  ).nullish(),
  "outboundRules": z.array(SubResource).describe(
    "An array of references to outbound rules that use this frontend IP.",
  ).nullish(),
  "loadBalancingRules": z.array(SubResource).describe(
    "An array of references to load balancing rules that use this frontend IP.",
  ).nullish(),
  "privateIPAddress": z.string().describe(
    "The private IP address of the IP configuration.",
  ).nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "The Private IP allocation method.",
  ).nullish(),
  "privateIPAddressVersion": z.string().describe(
    "Whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4.",
  ).nullish(),
  "subnet": Subnet.describe("The reference to the subnet resource.").nullish(),
  "publicIPAddress": PublicIPAddress.describe(
    "The reference to the Public IP resource.",
  ).nullish(),
  "publicIPPrefix": SubResource.describe(
    "The reference to the Public IP Prefix resource.",
  ).nullish(),
  "gatewayLoadBalancer": SubResource.describe(
    "The reference to gateway load balancer frontend IP.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the frontend IP configuration resource.",
  ).nullish(),
  "ddosSettings": DdosFrontendIpConfigurationSettings.describe(
    "The DDoS protection settings associated with the frontend IP configuration.",
  ).nullish(),
  "enableConnectionTracking": z.boolean().describe(
    "Enables UDP flow tracking for traffic associated with the frontend IP configuration. When enabled, packets belonging to the same UDP flow are consistently directed to the same backend instance. This setting applies to all associated load balancing rules and takes precedence over rule-level enableConnectionTracking settings.",
  ).nullish(),
});

const FrontendIPConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within the set of frontend IP configurations used by the load balancer. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": FrontendIPConfigurationPropertiesFormat.describe(
    "Properties of the load balancer probe.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting the IP allocated for the resource needs to come from.",
  ).nullish(),
});

const VirtualNetworkTapPropertiesFormat: z.ZodType = z.looseObject({
  "networkInterfaceTapConfigurations": z.array(NetworkInterfaceTapConfiguration)
    .describe(
      "Specifies the list of resource IDs for the network interface IP configuration that needs to be tapped.",
    ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the virtual network tap resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the virtual network tap resource.",
  ).nullish(),
  "destinationNetworkInterfaceIPConfiguration": z.lazy(() =>
    NetworkInterfaceIPConfiguration
  ).describe(
    "The reference to the private IP Address of the collector nic that will receive the tap.",
  ).nullish(),
  "destinationLoadBalancerFrontEndIPConfiguration": FrontendIPConfiguration
    .describe(
      "The reference to the private IP address on the internal Load Balancer that will receive the tap.",
    ).nullish(),
  "destinationPort": z.number().int().describe(
    "The VXLAN destination port that will receive the tapped traffic.",
  ).nullish(),
});

const VirtualNetworkTap: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of virtual network tap.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": VirtualNetworkTapPropertiesFormat.describe(
    "Virtual Network Tap Properties.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const GatewayLoadBalancerTunnelInterface: z.ZodType = z.looseObject({
  "port": z.number().int().describe(
    "Port of gateway load balancer tunnel interface.",
  ).nullish(),
  "identifier": z.number().int().describe(
    "Identifier of gateway load balancer tunnel interface.",
  ).nullish(),
  "protocol": z.string().describe(
    "Protocol of gateway load balancer tunnel interface.",
  ).nullish(),
  "type": z.string().describe(
    "Traffic type of gateway load balancer tunnel interface.",
  ).nullish(),
});

const NatRulePortMapping: z.ZodType = z.looseObject({
  "inboundNatRuleName": z.string().describe("Name of inbound NAT rule.")
    .nullish(),
  "frontendPort": z.number().int().describe("Frontend port.").nullish(),
  "backendPort": z.number().int().describe("Backend port.").nullish(),
});

const LoadBalancerBackendAddressPropertiesFormat: z.ZodType = z.looseObject({
  "virtualNetwork": SubResource.describe(
    "Reference to an existing virtual network.",
  ).nullish(),
  "subnet": SubResource.describe("Reference to an existing subnet.").nullish(),
  "ipAddress": z.string().describe(
    "IP Address belonging to the referenced virtual network.",
  ).nullish(),
  "networkInterfaceIPConfiguration": SubResource.describe(
    "Reference to IP address defined in network interfaces.",
  ).nullish(),
  "loadBalancerFrontendIPConfiguration": SubResource.describe(
    "Reference to the frontend ip address configuration defined in regional loadbalancer.",
  ).nullish(),
  "inboundNatRulesPortMapping": z.array(NatRulePortMapping).describe(
    "Collection of inbound NAT rule port mappings.",
  ).nullish(),
  "adminState": z.string().describe(
    "A list of administrative states which once set can override health probe so that Load Balancer will always forward new connections to backend, or deny new connections and reset existing connections.",
  ).nullish(),
});

const LoadBalancerBackendAddress: z.ZodType = z.looseObject({
  "properties": LoadBalancerBackendAddressPropertiesFormat.describe(
    "Properties of load balancer backend address pool.",
  ).nullish(),
  "name": z.string().describe("Name of the backend address.").nullish(),
});

const BackendAddressPoolPropertiesFormat: z.ZodType = z.looseObject({
  "location": z.string().describe("The location of the backend address pool.")
    .nullish(),
  "tunnelInterfaces": z.array(GatewayLoadBalancerTunnelInterface).describe(
    "An array of gateway load balancer tunnel interfaces.",
  ).nullish(),
  "loadBalancerBackendAddresses": z.array(LoadBalancerBackendAddress).describe(
    "An array of backend addresses.",
  ).nullish(),
  "backendIPConfigurations": z.array(
    z.lazy(() => NetworkInterfaceIPConfiguration),
  ).describe(
    "An array of references to IP addresses defined in network interfaces.",
  ).nullish(),
  "loadBalancingRules": z.array(SubResource).describe(
    "An array of references to load balancing rules that use this backend address pool.",
  ).nullish(),
  "outboundRule": SubResource.describe(
    "A reference to an outbound rule that uses this backend address pool.",
  ).nullish(),
  "outboundRules": z.array(SubResource).describe(
    "An array of references to outbound rules that use this backend address pool.",
  ).nullish(),
  "inboundNatRules": z.array(SubResource).describe(
    "An array of references to inbound NAT rules that use this backend address pool.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the backend address pool resource.",
  ).nullish(),
  "drainPeriodInSeconds": z.number().int().describe(
    "Amount of seconds Load Balancer waits for before sending RESET to client and backend address.",
  ).nullish(),
  "virtualNetwork": SubResource.describe("A reference to a virtual network.")
    .nullish(),
  "syncMode": z.string().describe(
    "Backend address synchronous mode for the backend pool",
  ).nullish(),
});

const BackendAddressPool: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the backend address pool.")
    .nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": BackendAddressPoolPropertiesFormat.describe(
    "Properties of load balancer backend address pool.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const InboundNatRulePropertiesFormat: z.ZodType = z.looseObject({
  "frontendIPConfiguration": SubResource.describe(
    "A reference to frontend IP addresses.",
  ).nullish(),
  "backendIPConfiguration": z.lazy(() => NetworkInterfaceIPConfiguration)
    .describe(
      "A reference to a private IP address defined on a network interface of a VM. Traffic sent to the frontend port of each of the frontend IP configurations is forwarded to the backend IP.",
    ).nullish(),
  "protocol": z.string().describe(
    "The reference to the transport protocol used by the load balancing rule.",
  ).nullish(),
  "frontendPort": z.number().int().describe(
    "The port for the external endpoint. Port numbers for each rule must be unique within the Load Balancer. Acceptable values range from 1 to 65534.",
  ).nullish(),
  "backendPort": z.number().int().describe(
    "The port used for the internal endpoint. Acceptable values range from 1 to 65535.",
  ).nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "The timeout for the TCP idle connection. The value can be set between 4 and 30 minutes. The default value is 4 minutes. This element is only used when the protocol is set to TCP.",
  ).nullish(),
  "enableFloatingIP": z.boolean().describe(
    "Configures a virtual machine's endpoint for the floating IP capability required to configure a SQL AlwaysOn Availability Group. This setting is required when using the SQL AlwaysOn Availability Groups in SQL server. This setting can't be changed after you create the endpoint.",
  ).nullish(),
  "enableTcpReset": z.boolean().describe(
    "Receive bidirectional TCP Reset on TCP flow idle timeout or unexpected connection termination. This element is only used when the protocol is set to TCP.",
  ).nullish(),
  "frontendPortRangeStart": z.number().int().describe(
    "The port range start for the external endpoint. This property is used together with BackendAddressPool and FrontendPortRangeEnd. Individual inbound NAT rule port mappings will be created for each backend address from BackendAddressPool. Acceptable values range from 1 to 65534.",
  ).nullish(),
  "frontendPortRangeEnd": z.number().int().describe(
    "The port range end for the external endpoint. This property is used together with BackendAddressPool and FrontendPortRangeStart. Individual inbound NAT rule port mappings will be created for each backend address from BackendAddressPool. Acceptable values range from 1 to 65534.",
  ).nullish(),
  "backendAddressPool": SubResource.describe(
    "A reference to backendAddressPool resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the inbound NAT rule resource.",
  ).nullish(),
});

const InboundNatRule: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the inbound NAT rule.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": InboundNatRulePropertiesFormat.describe(
    "Properties of load balancer inbound NAT rule.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const NetworkInterfaceIPConfigurationPrivateLinkConnectionProperties:
  z.ZodType = z.looseObject({
    "groupId": z.string().describe(
      "The group ID for current private link connection.",
    ).nullish(),
    "requiredMemberName": z.string().describe(
      "The required member name for current private link connection.",
    ).nullish(),
    "fqdns": z.array(z.string()).describe(
      "List of FQDNs for current private link connection.",
    ).nullish(),
  });

const NetworkInterfaceIPConfigurationPropertiesFormat: z.ZodType = z
  .looseObject({
    "gatewayLoadBalancer": SubResource.describe(
      "The reference to gateway load balancer frontend IP.",
    ).nullish(),
    "virtualNetworkTaps": z.array(VirtualNetworkTap).describe(
      "The reference to Virtual Network Taps.",
    ).nullish(),
    "applicationGatewayBackendAddressPools": z.array(
      z.lazy(() => ApplicationGatewayBackendAddressPool),
    ).describe(
      "The reference to ApplicationGatewayBackendAddressPool resource.",
    ).nullish(),
    "loadBalancerBackendAddressPools": z.array(BackendAddressPool).describe(
      "The reference to LoadBalancerBackendAddressPool resource.",
    ).nullish(),
    "loadBalancerInboundNatRules": z.array(InboundNatRule).describe(
      "A list of references of LoadBalancerInboundNatRules.",
    ).nullish(),
    "privateIPAddress": z.string().describe(
      "Private IP address of the IP configuration. It can be a single IP address or a CIDR block in the format <address>/<prefix-length>.",
    ).nullish(),
    "privateIPAddressPrefixLength": z.number().int().nullable().describe(
      "The private IP address prefix length. If specified and the allocation method is dynamic, the service will allocate a CIDR block instead of a single IP address.",
    ).nullish(),
    "privateIPAllocationMethod": z.string().describe(
      "The private IP address allocation method.",
    ).nullish(),
    "privateIPAddressVersion": z.string().describe(
      "Whether the specific IP configuration is IPv4 or IPv6. Default is IPv4.",
    ).nullish(),
    "subnet": Subnet.describe("Subnet bound to the IP configuration.")
      .nullish(),
    "primary": z.boolean().describe(
      "Whether this is a primary customer address on the network interface.",
    ).nullish(),
    "publicIPAddress": PublicIPAddress.describe(
      "Public IP address bound to the IP configuration.",
    ).nullish(),
    "applicationSecurityGroups": z.array(ApplicationSecurityGroup).describe(
      "Application security groups in which the IP configuration is included.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the network interface IP configuration.",
    ).nullish(),
    "privateLinkConnectionProperties":
      NetworkInterfaceIPConfigurationPrivateLinkConnectionProperties.describe(
        "PrivateLinkConnection properties for the network interface.",
      ).nullish(),
  });

const NetworkInterfaceIPConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the ip configuration.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": NetworkInterfaceIPConfigurationPropertiesFormat.describe(
    "Network interface IP configuration properties.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ApplicationGatewayBackendAddress: z.ZodType = z.looseObject({
  "fqdn": z.string().describe("Fully qualified domain name (FQDN).").nullish(),
  "ipAddress": z.string().describe("IP address.").nullish(),
});

const ApplicationGatewayBackendAddressPoolPropertiesFormat: z.ZodType = z
  .looseObject({
    "backendIPConfigurations": z.array(NetworkInterfaceIPConfiguration)
      .describe(
        "Collection of references to IPs defined in network interfaces.",
      ).nullish(),
    "backendAddresses": z.array(ApplicationGatewayBackendAddress).describe(
      "Backend addresses.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the backend address pool resource.",
    ).nullish(),
  });

const ApplicationGatewayBackendAddressPool: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayBackendAddressPoolPropertiesFormat.describe(
    "Properties of the application gateway backend address pool.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the backend address pool that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayConnectionDraining: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether connection draining is enabled or not.",
  ).nullish(),
  "drainTimeoutInSec": z.number().int().describe(
    "The number of seconds connection draining is active. Acceptable values are from 1 second to 3600 seconds.",
  ).nullish(),
});

const ApplicationGatewayBackendHttpSettingsPropertiesFormat: z.ZodType = z
  .looseObject({
    "port": z.number().int().describe("The destination port on the backend.")
      .nullish(),
    "protocol": z.string().describe(
      "The protocol used to communicate with the backend.",
    ).nullish(),
    "cookieBasedAffinity": z.string().describe("Cookie based affinity.")
      .nullish(),
    "requestTimeout": z.number().int().describe(
      "Request timeout in seconds. Application Gateway will fail the request if response is not received within RequestTimeout. Acceptable values are from 1 second to 86400 seconds.",
    ).nullish(),
    "probe": SubResource.describe("Probe resource of an application gateway.")
      .nullish(),
    "authenticationCertificates": z.array(SubResource).describe(
      "Array of references to application gateway authentication certificates.",
    ).nullish(),
    "trustedRootCertificates": z.array(SubResource).describe(
      "Array of references to application gateway trusted root certificates.",
    ).nullish(),
    "connectionDraining": ApplicationGatewayConnectionDraining.describe(
      "Connection draining of the backend http settings resource.",
    ).nullish(),
    "hostName": z.string().describe(
      "Host header to be sent to the backend servers.",
    ).nullish(),
    "pickHostNameFromBackendAddress": z.boolean().describe(
      "Whether to pick host header should be picked from the host name of the backend server. Default value is false.",
    ).nullish(),
    "affinityCookieName": z.string().describe(
      "Cookie name to use for the affinity cookie.",
    ).nullish(),
    "probeEnabled": z.boolean().describe(
      "Whether the probe is enabled. Default value is false.",
    ).nullish(),
    "path": z.string().describe(
      "Path which should be used as a prefix for all HTTP requests. Null means no path will be prefixed. Default value is null.",
    ).nullish(),
    "dedicatedBackendConnection": z.boolean().describe(
      "Enable or disable dedicated connection per backend server. Default is set to false.",
    ).nullish(),
    "validateCertChainAndExpiry": z.boolean().describe(
      "Verify or skip both chain and expiry validations of the certificate on the backend server. Default is set to true.",
    ).nullish(),
    "validateSNI": z.boolean().describe(
      "When enabled, verifies if the Common Name of the certificate provided by the backend server matches the Server Name Indication (SNI) value. Default value is true.",
    ).nullish(),
    "sniName": z.string().describe(
      "Specify an SNI value to match the common name of the certificate on the backend. By default, the application gateway uses the incoming request’s host header as the SNI. Default value is null.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the backend HTTP settings resource.",
    ).nullish(),
  });

const ApplicationGatewayBackendHttpSettings: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayBackendHttpSettingsPropertiesFormat.describe(
    "Properties of the application gateway backend HTTP settings.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the backend http settings that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayBackendSettingsPropertiesFormat: z.ZodType = z
  .looseObject({
    "port": z.number().int().describe("The destination port on the backend.")
      .nullish(),
    "protocol": z.string().describe(
      "The protocol used to communicate with the backend.",
    ).nullish(),
    "timeout": z.number().int().describe(
      "Connection timeout in seconds. Application Gateway will fail the request if response is not received within ConnectionTimeout. Acceptable values are from 1 second to 86400 seconds.",
    ).nullish(),
    "probe": SubResource.describe("Probe resource of an application gateway.")
      .nullish(),
    "trustedRootCertificates": z.array(SubResource).describe(
      "Array of references to application gateway trusted root certificates.",
    ).nullish(),
    "hostName": z.string().describe(
      "Server name indication to be sent to the backend servers for Tls protocol.",
    ).nullish(),
    "pickHostNameFromBackendAddress": z.boolean().describe(
      "Whether to pick server name indication from the host name of the backend server for Tls protocol. Default value is false.",
    ).nullish(),
    "enableL4ClientIpPreservation": z.boolean().describe(
      "Whether to send Proxy Protocol header to backend servers over TCP or TLS protocols. Default value is false.",
    ).nullish(),
    "pickServerNameIndicationFromBackendAddress": z.boolean().describe(
      "Whether to pick server name indication from the backend server name for Tls protocol. Default value is false.",
    ).nullish(),
    "validateCertChainAndExpiry": z.boolean().describe(
      "Verify or skip both chain and expiry validations of the certificate on the backend server. Default is set to true.",
    ).nullish(),
    "validateSNI": z.boolean().describe(
      "When enabled, verifies if the Common Name of the certificate provided by the backend server matches the Server Name Indication (SNI) value. Default value is true.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the backend HTTP settings resource.",
    ).nullish(),
  });

const ApplicationGatewayBackendSettings: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayBackendSettingsPropertiesFormat.describe(
    "Properties of the application gateway backend settings.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the backend settings that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayCustomError: z.ZodType = z.looseObject({
  "statusCode": z.string().describe(
    "Status code of the application gateway custom error.",
  ).nullish(),
  "customErrorPageUrl": z.string().describe(
    "Error page URL of the application gateway custom error.",
  ).nullish(),
});

const ApplicationGatewayHttpListenerPropertiesFormat: z.ZodType = z.looseObject(
  {
    "frontendIPConfiguration": SubResource.describe(
      "Frontend IP configuration resource of an application gateway.",
    ).nullish(),
    "frontendPort": SubResource.describe(
      "Frontend port resource of an application gateway.",
    ).nullish(),
    "protocol": z.string().describe("Protocol of the HTTP listener.").nullish(),
    "hostName": z.string().describe("Host name of HTTP listener.").nullish(),
    "sslCertificate": SubResource.describe(
      "SSL certificate resource of an application gateway.",
    ).nullish(),
    "sslProfile": SubResource.describe(
      "SSL profile resource of the application gateway.",
    ).nullish(),
    "requireServerNameIndication": z.boolean().describe(
      "Applicable only if protocol is https. Enables SNI for multi-hosting.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the HTTP listener resource.",
    ).nullish(),
    "customErrorConfigurations": z.array(ApplicationGatewayCustomError)
      .describe("Custom error configurations of the HTTP listener.").nullish(),
    "firewallPolicy": SubResource.describe(
      "Reference to the FirewallPolicy resource.",
    ).nullish(),
    "hostNames": z.array(z.string()).describe(
      "List of Host names for HTTP Listener that allows special wildcard characters as well.",
    ).nullish(),
  },
);

const ApplicationGatewayHttpListener: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayHttpListenerPropertiesFormat.describe(
    "Properties of the application gateway HTTP listener.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the HTTP listener that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayListenerPropertiesFormat: z.ZodType = z.looseObject({
  "frontendIPConfiguration": SubResource.describe(
    "Frontend IP configuration resource of an application gateway.",
  ).nullish(),
  "frontendPort": SubResource.describe(
    "Frontend port resource of an application gateway.",
  ).nullish(),
  "protocol": z.string().describe("Protocol of the listener.").nullish(),
  "sslCertificate": SubResource.describe(
    "SSL certificate resource of an application gateway.",
  ).nullish(),
  "sslProfile": SubResource.describe(
    "SSL profile resource of the application gateway.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the listener resource.",
  ).nullish(),
  "hostNames": z.array(z.string()).describe(
    "List of Server Name Indications(SNI) for TLS Multi-site Listener that allows special wildcard characters as well.",
  ).nullish(),
});

const ApplicationGatewayListener: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayListenerPropertiesFormat.describe(
    "Properties of the application gateway listener.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the listener that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayClientAuthConfiguration: z.ZodType = z.looseObject({
  "verifyClientCertIssuerDN": z.boolean().describe(
    "Verify client certificate issuer name on the application gateway.",
  ).nullish(),
  "verifyClientRevocation": z.string().describe(
    "Verify client certificate revocation status.",
  ).nullish(),
  "verifyClientAuthMode": z.string().describe(
    "Verify client Authentication mode.",
  ).nullish(),
});

const ApplicationGatewaySslProfilePropertiesFormat: z.ZodType = z.looseObject({
  "trustedClientCertificates": z.array(SubResource).describe(
    "Array of references to application gateway trusted client certificates.",
  ).nullish(),
  "sslPolicy": ApplicationGatewaySslPolicy.describe(
    "SSL policy of the application gateway resource.",
  ).nullish(),
  "clientAuthConfiguration": ApplicationGatewayClientAuthConfiguration.describe(
    "Client authentication configuration of the application gateway resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the HTTP listener resource.",
  ).nullish(),
});

const ApplicationGatewaySslProfile: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewaySslProfilePropertiesFormat.describe(
    "Properties of the application gateway SSL profile.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the SSL profile that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayPathRulePropertiesFormat: z.ZodType = z.looseObject({
  "paths": z.array(z.string()).describe("Path rules of URL path map.")
    .nullish(),
  "backendAddressPool": SubResource.describe(
    "Backend address pool resource of URL path map path rule.",
  ).nullish(),
  "backendHttpSettings": SubResource.describe(
    "Backend http settings resource of URL path map path rule.",
  ).nullish(),
  "redirectConfiguration": SubResource.describe(
    "Redirect configuration resource of URL path map path rule.",
  ).nullish(),
  "rewriteRuleSet": SubResource.describe(
    "Rewrite rule set resource of URL path map path rule.",
  ).nullish(),
  "loadDistributionPolicy": SubResource.describe(
    "Load Distribution Policy resource of URL path map path rule.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the path rule resource.",
  ).nullish(),
  "firewallPolicy": SubResource.describe(
    "Reference to the FirewallPolicy resource.",
  ).nullish(),
});

const ApplicationGatewayPathRule: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayPathRulePropertiesFormat.describe(
    "Properties of the application gateway path rule.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the path rule that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayUrlPathMapPropertiesFormat: z.ZodType = z.looseObject({
  "defaultBackendAddressPool": SubResource.describe(
    "Default backend address pool resource of URL path map.",
  ).nullish(),
  "defaultBackendHttpSettings": SubResource.describe(
    "Default backend http settings resource of URL path map.",
  ).nullish(),
  "defaultRewriteRuleSet": SubResource.describe(
    "Default Rewrite rule set resource of URL path map.",
  ).nullish(),
  "defaultRedirectConfiguration": SubResource.describe(
    "Default redirect configuration resource of URL path map.",
  ).nullish(),
  "defaultLoadDistributionPolicy": SubResource.describe(
    "Default Load Distribution Policy resource of URL path map.",
  ).nullish(),
  "pathRules": z.array(ApplicationGatewayPathRule).describe(
    "Path rule of URL path map resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the URL path map resource.",
  ).nullish(),
});

const ApplicationGatewayUrlPathMap: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayUrlPathMapPropertiesFormat.describe(
    "Properties of the application gateway URL path map.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the URL path map that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayAuthConfig: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the auth configuration.").nullish(),
  "authenticationPolicy": SubResource.describe(
    "Reference to the authentication policy (Microsoft.Network/authenticationPolicies) resource.",
  ).nullish(),
});

const ApplicationGatewayAdvancedRoutingRulePropertiesFormat: z.ZodType = z
  .looseObject({
    "priority": z.number().int().describe(
      "Priority of the advanced routing rule. Must be unique within the containing advanced routing map. Rules are evaluated in ascending priority order.",
    ).nullish(),
    "advancedRoutingConditionSet": SubResource.describe(
      "Advanced routing condition set resource evaluated by this rule.",
    ).nullish(),
    "backendAddressPool": SubResource.describe(
      "Backend address pool resource of the advanced routing rule. Required unless redirectConfiguration is specified.",
    ).nullish(),
    "backendHttpSettings": SubResource.describe(
      "Backend http settings resource of the advanced routing rule. Required unless redirectConfiguration is specified.",
    ).nullish(),
    "redirectConfiguration": SubResource.describe(
      "Redirect configuration resource of the advanced routing rule. Cannot be combined with backendAddressPool or backendHttpSettings.",
    ).nullish(),
    "rewriteRuleSet": SubResource.describe(
      "Rewrite rule set resource of the advanced routing rule.",
    ).nullish(),
    "authConfigs": z.array(ApplicationGatewayAuthConfig).describe(
      "Authentication configuration bindings of the advanced routing rule. Only one authentication configuration is supported. Authentication configuration names must be unique across the Application Gateway, and an Application Gateway can reference at most 100 distinct authentication policies. Authentication policies can only be bound to Application Gateways using the Standard_v2 or WAF_v2 SKU.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the advanced routing rule resource.",
    ).nullish(),
  });

const ApplicationGatewayAdvancedRoutingRule: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayAdvancedRoutingRulePropertiesFormat.describe(
    "Properties of the application gateway advanced routing rule.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the advanced routing rule that is unique within an advanced routing map.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayAdvancedRoutingMapPropertiesFormat: z.ZodType = z
  .looseObject({
    "defaultBackendAddressPool": SubResource.describe(
      "Default backend address pool resource of the advanced routing map. Required unless defaultRedirectConfiguration is specified.",
    ).nullish(),
    "defaultBackendHttpSettings": SubResource.describe(
      "Default backend http settings resource of the advanced routing map. Required unless defaultRedirectConfiguration is specified.",
    ).nullish(),
    "defaultRedirectConfiguration": SubResource.describe(
      "Default redirect configuration resource of the advanced routing map. Cannot be combined with defaultBackendAddressPool or defaultBackendHttpSettings.",
    ).nullish(),
    "defaultRewriteRuleSet": SubResource.describe(
      "Default rewrite rule set resource of the advanced routing map.",
    ).nullish(),
    "defaultAuthConfigs": z.array(ApplicationGatewayAuthConfig).describe(
      "Default authentication configuration bindings of the advanced routing map. Only one authentication configuration is supported. Authentication configuration names must be unique across the Application Gateway, and an Application Gateway can reference at most 100 distinct authentication policies. Authentication policies can only be bound to Application Gateways using the Standard_v2 or WAF_v2 SKU.",
    ).nullish(),
    "advancedRoutingRules": z.array(ApplicationGatewayAdvancedRoutingRule)
      .describe(
        "Advanced routing rules of the advanced routing map. Each rule must specify a priority that is unique within the map.",
      ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the advanced routing map resource.",
    ).nullish(),
  });

const ApplicationGatewayAdvancedRoutingMap: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayAdvancedRoutingMapPropertiesFormat.describe(
    "Properties of the application gateway advanced routing map.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the advanced routing map that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayRequestRoutingRulePropertiesFormat: z.ZodType = z
  .looseObject({
    "ruleType": z.string().describe("Rule type.").nullish(),
    "priority": z.number().int().describe(
      "Priority of the request routing rule.",
    ).nullish(),
    "backendAddressPool": SubResource.describe(
      "Backend address pool resource of the application gateway.",
    ).nullish(),
    "backendHttpSettings": SubResource.describe(
      "Backend http settings resource of the application gateway.",
    ).nullish(),
    "httpListener": SubResource.describe(
      "Http listener resource of the application gateway.",
    ).nullish(),
    "urlPathMap": SubResource.describe(
      "URL path map resource of the application gateway.",
    ).nullish(),
    "advancedRoutingMap": SubResource.describe(
      "Advanced routing map resource of the application gateway.",
    ).nullish(),
    "rewriteRuleSet": SubResource.describe(
      "Rewrite Rule Set resource in Basic rule of the application gateway.",
    ).nullish(),
    "redirectConfiguration": SubResource.describe(
      "Redirect configuration resource of the application gateway.",
    ).nullish(),
    "loadDistributionPolicy": SubResource.describe(
      "Load Distribution Policy resource of the application gateway.",
    ).nullish(),
    "entraJWTValidationConfig": SubResource.describe(
      "Entra JWT validation configuration resource of the application gateway.",
    ).nullish(),
    "authConfigs": z.array(ApplicationGatewayAuthConfig).describe(
      "Authentication configuration bindings of the request routing rule. Only one authentication configuration is supported. Authentication configuration names must be unique across the Application Gateway, and an Application Gateway can reference at most 100 distinct authentication policies. Authentication policies can only be bound to Application Gateways using the Standard_v2 or WAF_v2 SKU.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the request routing rule resource.",
    ).nullish(),
  });

const ApplicationGatewayRequestRoutingRule: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayRequestRoutingRulePropertiesFormat.describe(
    "Properties of the application gateway request routing rule.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the request routing rule that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayRoutingRulePropertiesFormat: z.ZodType = z.looseObject({
  "ruleType": z.string().describe("Rule type.").nullish(),
  "priority": z.number().int().describe("Priority of the routing rule.")
    .nullish(),
  "backendAddressPool": SubResource.describe(
    "Backend address pool resource of the application gateway.",
  ).nullish(),
  "backendSettings": SubResource.describe(
    "Backend settings resource of the application gateway.",
  ).nullish(),
  "listener": SubResource.describe(
    "Listener resource of the application gateway.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the request routing rule resource.",
  ).nullish(),
});

const ApplicationGatewayRoutingRule: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayRoutingRulePropertiesFormat.describe(
    "Properties of the application gateway routing rule.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the routing rule that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayRewriteRuleCondition: z.ZodType = z.looseObject({
  "variable": z.string().describe(
    "The condition parameter of the RewriteRuleCondition.",
  ).nullish(),
  "pattern": z.string().describe(
    "The pattern, either fixed string or regular expression, that evaluates the truthfulness of the condition.",
  ).nullish(),
  "ignoreCase": z.boolean().describe(
    "Setting this parameter to truth value with force the pattern to do a case in-sensitive comparison.",
  ).nullish(),
  "negate": z.boolean().describe(
    "Setting this value as truth will force to check the negation of the condition given by the user.",
  ).nullish(),
});

const HeaderValueMatcher: z.ZodType = z.looseObject({
  "pattern": z.string().describe(
    "The pattern, either fixed string or regular expression, that evaluates if a header value should be selected for rewrite.",
  ).nullish(),
  "ignoreCase": z.boolean().describe(
    "Setting this parameter to truth value with force the pattern to do a case in-sensitive comparison.",
  ).nullish(),
  "negate": z.boolean().describe(
    "Setting this value as truth will force to check the negation of the condition given by the user in the pattern field.",
  ).nullish(),
});

const ApplicationGatewayHeaderConfiguration: z.ZodType = z.looseObject({
  "headerName": z.string().describe("Header name of the header configuration.")
    .nullish(),
  "headerValueMatcher": HeaderValueMatcher.describe(
    'An optional field under "Rewrite Action". It lets you capture and modify the value(s) of a specific header when multiple headers with the same name exist. Currently supported for Set-Cookie Response header only. For more details, visit https://aka.ms/appgwheadercrud',
  ).nullish(),
  "headerValue": z.string().describe(
    "Header value of the header configuration.",
  ).nullish(),
});

const ApplicationGatewayUrlConfiguration: z.ZodType = z.looseObject({
  "modifiedPath": z.string().describe(
    "Url path which user has provided for url rewrite. Null means no path will be updated. Default value is null.",
  ).nullish(),
  "modifiedQueryString": z.string().describe(
    "Query string which user has provided for url rewrite. Null means no query string will be updated. Default value is null.",
  ).nullish(),
  "reroute": z.boolean().describe(
    "If set as true, it will re-evaluate the url path map provided in path based request routing rules using modified path. Default value is false.",
  ).nullish(),
});

const ApplicationGatewayRewriteRuleActionSet: z.ZodType = z.looseObject({
  "requestHeaderConfigurations": z.array(ApplicationGatewayHeaderConfiguration)
    .describe("Request Header Actions in the Action Set.").nullish(),
  "responseHeaderConfigurations": z.array(ApplicationGatewayHeaderConfiguration)
    .describe("Response Header Actions in the Action Set.").nullish(),
  "urlConfiguration": ApplicationGatewayUrlConfiguration.describe(
    "Url Configuration Action in the Action Set.",
  ).nullish(),
});

const ApplicationGatewayRewriteRule: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "Name of the rewrite rule that is unique within an Application Gateway.",
  ).nullish(),
  "ruleSequence": z.number().int().describe(
    "Rule Sequence of the rewrite rule that determines the order of execution of a particular rule in a RewriteRuleSet.",
  ).nullish(),
  "conditions": z.array(ApplicationGatewayRewriteRuleCondition).describe(
    "Conditions based on which the action set execution will be evaluated.",
  ).nullish(),
  "actionSet": ApplicationGatewayRewriteRuleActionSet.describe(
    "Set of actions to be done as part of the rewrite Rule.",
  ).nullish(),
});

const ApplicationGatewayRewriteRuleSetPropertiesFormat: z.ZodType = z
  .looseObject({
    "rewriteRules": z.array(ApplicationGatewayRewriteRule).describe(
      "Rewrite rules in the rewrite rule set.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the rewrite rule set resource.",
    ).nullish(),
  });

const ApplicationGatewayRewriteRuleSet: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayRewriteRuleSetPropertiesFormat.describe(
    "Properties of the application gateway rewrite rule set.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the rewrite rule set that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ApplicationGatewayAdvancedRoutingPropertyValueMatcher: z.ZodType = z
  .looseObject({
    "pattern": z.string().describe(
      "The pattern, either fixed string or regular expression, that the request property value is evaluated against.",
    ).nullish(),
    "ignoreCase": z.boolean().describe(
      "Setting this parameter to truth value with force the pattern to do a case in-sensitive comparison.",
    ).nullish(),
    "negate": z.boolean().describe(
      "Setting this value as truth will force to check the negation of the condition given by the user in the pattern field.",
    ).nullish(),
  });

const ApplicationGatewayAdvancedRoutingCondition: z.ZodType = z.looseObject({
  "conditionType": z.string().describe(
    "The type of request property the condition is evaluated against.",
  ).nullish(),
  "propertyName": z.string().describe(
    "Name of the request property the condition is evaluated against. Required when conditionType is Header or QueryString, and not applicable when conditionType is Path, ClientIP or Method.",
  ).nullish(),
  "propertyValues": z.array(z.string()).describe(
    "Values the request property is matched against. Exactly one of propertyValues or propertyValueMatcher must be specified.",
  ).nullish(),
  "propertyValueMatcher": ApplicationGatewayAdvancedRoutingPropertyValueMatcher
    .describe(
      "Pattern the request property is matched against. Exactly one of propertyValues or propertyValueMatcher must be specified. Not applicable when conditionType is ClientIP or Method.",
    ).nullish(),
});

const ApplicationGatewayAdvancedRoutingConditionSetPropertiesFormat: z.ZodType =
  z.looseObject({
    "routingConditions": z.array(ApplicationGatewayAdvancedRoutingCondition)
      .describe(
        "Routing conditions of the condition set. All conditions must be satisfied for the referencing advanced routing rule to match.",
      ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the advanced routing condition set resource.",
    ).nullish(),
  });

const ApplicationGatewayAdvancedRoutingConditionSet: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayAdvancedRoutingConditionSetPropertiesFormat
    .describe(
      "Properties of the application gateway advanced routing condition set.",
    ).nullish(),
  "name": z.string().describe(
    "Name of the advanced routing condition set that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayRedirectConfigurationPropertiesFormat: z.ZodType = z
  .looseObject({
    "redirectType": z.string().describe("HTTP redirection type.").nullish(),
    "targetListener": SubResource.describe(
      "Reference to a listener to redirect the request to.",
    ).nullish(),
    "targetUrl": z.string().describe("Url to redirect the request to.")
      .nullish(),
    "includePath": z.boolean().describe("Include path in the redirected url.")
      .nullish(),
    "includeQueryString": z.boolean().describe(
      "Include query string in the redirected url.",
    ).nullish(),
    "requestRoutingRules": z.array(SubResource).describe(
      "Request routing specifying redirect configuration.",
    ).nullish(),
    "urlPathMaps": z.array(SubResource).describe(
      "Url path maps specifying default redirect configuration.",
    ).nullish(),
    "pathRules": z.array(SubResource).describe(
      "Path rules specifying redirect configuration.",
    ).nullish(),
  });

const ApplicationGatewayRedirectConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayRedirectConfigurationPropertiesFormat
    .describe("Properties of the application gateway redirect configuration.")
    .nullish(),
  "name": z.string().describe(
    "Name of the redirect configuration that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayFirewallDisabledRuleGroup: z.ZodType = z.looseObject({
  "ruleGroupName": z.string().describe(
    "The name of the rule group that will be disabled.",
  ).nullish(),
  "rules": z.array(z.number().int()).describe(
    "The list of rules that will be disabled. If null, all rules of the rule group will be disabled.",
  ).nullish(),
});

const ApplicationGatewayFirewallExclusion: z.ZodType = z.looseObject({
  "matchVariable": z.string().describe("The variable to be excluded.")
    .nullish(),
  "selectorMatchOperator": z.string().describe(
    "When matchVariable is a collection, operate on the selector to specify which elements in the collection this exclusion applies to.",
  ).nullish(),
  "selector": z.string().describe(
    "When matchVariable is a collection, operator used to specify which elements in the collection this exclusion applies to.",
  ).nullish(),
});

const ApplicationGatewayWebApplicationFirewallConfiguration: z.ZodType = z
  .looseObject({
    "enabled": z.boolean().describe(
      "Whether the web application firewall is enabled or not.",
    ).nullish(),
    "firewallMode": z.string().describe("Web application firewall mode.")
      .nullish(),
    "ruleSetType": z.string().describe(
      "The type of the web application firewall rule set. Possible values are: 'OWASP'.",
    ).nullish(),
    "ruleSetVersion": z.string().describe("The version of the rule set type.")
      .nullish(),
    "disabledRuleGroups": z.array(ApplicationGatewayFirewallDisabledRuleGroup)
      .describe("The disabled rule groups.").nullish(),
    "requestBodyCheck": z.boolean().describe(
      "Whether allow WAF to check request Body.",
    ).nullish(),
    "maxRequestBodySize": z.number().int().describe(
      "Maximum request body size for WAF.",
    ).nullish(),
    "maxRequestBodySizeInKb": z.number().int().describe(
      "Maximum request body size in Kb for WAF.",
    ).nullish(),
    "fileUploadLimitInMb": z.number().int().describe(
      "Maximum file upload size in Mb for WAF.",
    ).nullish(),
    "exclusions": z.array(ApplicationGatewayFirewallExclusion).describe(
      "The exclusion list.",
    ).nullish(),
  });

const ApplicationGatewayAutoscaleConfiguration: z.ZodType = z.looseObject({
  "minCapacity": z.number().int().describe(
    "Lower bound on number of Application Gateway capacity.",
  ).nullish(),
  "maxCapacity": z.number().int().describe(
    "Upper bound on number of Application Gateway capacity.",
  ).nullish(),
});

const ApplicationGatewayPrivateLinkIpConfigurationProperties: z.ZodType = z
  .looseObject({
    "privateIPAddress": z.string().describe(
      "The private IP address of the IP configuration.",
    ).nullish(),
    "privateIPAllocationMethod": z.string().describe(
      "The private IP address allocation method.",
    ).nullish(),
    "subnet": SubResource.describe("Reference to the subnet resource.")
      .nullish(),
    "primary": z.boolean().describe(
      "Whether the ip configuration is primary or not.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the application gateway private link IP configuration.",
    ).nullish(),
  });

const ApplicationGatewayPrivateLinkIpConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayPrivateLinkIpConfigurationProperties.describe(
    "Properties of an application gateway private link ip configuration.",
  ).nullish(),
  "name": z.string().describe(
    "The name of application gateway private link ip configuration.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("The resource type.").nullish(),
});

const ApplicationGatewayPrivateLinkConfigurationProperties: z.ZodType = z
  .looseObject({
    "ipConfigurations": z.array(ApplicationGatewayPrivateLinkIpConfiguration)
      .describe(
        "An array of application gateway private link ip configurations.",
      ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the application gateway private link configuration.",
    ).nullish(),
  });

const ApplicationGatewayPrivateLinkConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayPrivateLinkConfigurationProperties.describe(
    "Properties of the application gateway private link configuration.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the private link configuration that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayPrivateEndpointConnectionProperties: z.ZodType = z
  .looseObject({
    "privateEndpoint": PrivateEndpoint.describe(
      "The resource of private end point.",
    ).nullish(),
    "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
      .describe(
        "A collection of information about the state of the connection between service consumer and provider.",
      ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the application gateway private endpoint connection resource.",
    ).nullish(),
    "linkIdentifier": z.string().describe("The consumer link id.").nullish(),
  });

const ApplicationGatewayPrivateEndpointConnection: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "Name of the private endpoint connection on an application gateway.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": ApplicationGatewayPrivateEndpointConnectionProperties.describe(
    "Properties of the application gateway private endpoint connection.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ApplicationGatewayLoadDistributionTargetPropertiesFormat: z.ZodType = z
  .looseObject({
    "weightPerServer": z.number().int().describe(
      "Weight per server. Range between 1 and 100.",
    ).nullish(),
    "backendAddressPool": SubResource.describe(
      "Backend address pool resource of the application gateway.",
    ).nullish(),
  });

const ApplicationGatewayLoadDistributionTarget: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayLoadDistributionTargetPropertiesFormat
    .describe("Properties of the application gateway load distribution target.")
    .nullish(),
  "name": z.string().describe(
    "Name of the load distribution policy that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayLoadDistributionPolicyPropertiesFormat: z.ZodType = z
  .looseObject({
    "loadDistributionTargets": z.array(ApplicationGatewayLoadDistributionTarget)
      .describe("Load Distribution Targets resource of an application gateway.")
      .nullish(),
    "loadDistributionAlgorithm": z.string().describe(
      "Load Distribution Targets resource of an application gateway.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the Load Distribution Policy resource.",
    ).nullish(),
  });

const ApplicationGatewayLoadDistributionPolicy: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayLoadDistributionPolicyPropertiesFormat
    .describe("Properties of the application gateway load distribution policy.")
    .nullish(),
  "name": z.string().describe(
    "Name of the load distribution policy that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const ApplicationGatewayEntraJWTValidationConfigPropertiesFormat: z.ZodType = z
  .looseObject({
    "unAuthorizedRequestAction": z.string().describe(
      "Unauthorized request action.",
    ).nullish(),
    "tenantId": z.string().describe(
      "The Tenant ID of the Microsoft Entra ID application.",
    ).nullish(),
    "clientId": z.string().describe(
      "The Client ID of the Microsoft Entra ID application.",
    ).nullish(),
    "audiences": z.array(z.string()).describe(
      "List of acceptable audience claims that can be present in the token (aud claim). A maximum of 5 audiences are permitted.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the entra jwt validation configuration resource.",
    ).nullish(),
  });

const ApplicationGatewayEntraJWTValidationConfig: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayEntraJWTValidationConfigPropertiesFormat
    .describe(
      "Properties of the application gateway entra jwt validation configuration.",
    ).nullish(),
  "name": z.string().describe(
    "Name of the entra jwt validation configuration that is unique within an application gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ApplicationGatewayGlobalConfiguration: z.ZodType = z.looseObject({
  "enableRequestBuffering": z.boolean().describe("Enable request buffering.")
    .nullish(),
  "enableResponseBuffering": z.boolean().describe("Enable response buffering.")
    .nullish(),
  "disableDefaultServerHeaderInResponse": z.boolean().describe(
    "Disable default server header in response.",
  ).nullish(),
});

const ApplicationGatewayPropertiesFormat: z.ZodType = z.looseObject({
  "sku": ApplicationGatewaySku.describe(
    "SKU of the application gateway resource.",
  ).nullish(),
  "deploymentTier": z.string().describe(
    "Deployment tier of the application gateway resource. Only valid on Standard_v2 and WAF_v2 SKUs.",
  ).nullish(),
  "sslPolicy": ApplicationGatewaySslPolicy.describe(
    "SSL policy of the application gateway resource.",
  ).nullish(),
  "operationalState": z.string().describe(
    "Operational state of the application gateway resource.",
  ).nullish(),
  "gatewayIPConfigurations": z.array(ApplicationGatewayIPConfiguration)
    .describe(
      "Subnets of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).",
    ).nullish(),
  "authenticationCertificates": z.array(
    ApplicationGatewayAuthenticationCertificate,
  ).describe(
    "Authentication certificates of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).",
  ).nullish(),
  "trustedRootCertificates": z.array(ApplicationGatewayTrustedRootCertificate)
    .describe(
      "Trusted Root certificates of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).",
    ).nullish(),
  "trustedClientCertificates": z.array(
    ApplicationGatewayTrustedClientCertificate,
  ).describe(
    "Trusted client certificates of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).",
  ).nullish(),
  "sslCertificates": z.array(ApplicationGatewaySslCertificate).describe(
    "SSL certificates of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).",
  ).nullish(),
  "frontendIPConfigurations": z.array(ApplicationGatewayFrontendIPConfiguration)
    .describe(
      "Frontend IP addresses of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).",
    ).nullish(),
  "frontendPorts": z.array(ApplicationGatewayFrontendPort).describe(
    "Frontend ports of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).",
  ).nullish(),
  "probes": z.array(ApplicationGatewayProbe).describe(
    "Probes of the application gateway resource.",
  ).nullish(),
  "backendAddressPools": z.array(ApplicationGatewayBackendAddressPool).describe(
    "Backend address pool of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).",
  ).nullish(),
  "backendHttpSettingsCollection": z.array(
    ApplicationGatewayBackendHttpSettings,
  ).describe(
    "Backend http settings of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).",
  ).nullish(),
  "backendSettingsCollection": z.array(ApplicationGatewayBackendSettings)
    .describe(
      "Backend settings of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).",
    ).nullish(),
  "httpListeners": z.array(ApplicationGatewayHttpListener).describe(
    "Http listeners of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).",
  ).nullish(),
  "listeners": z.array(ApplicationGatewayListener).describe(
    "Listeners of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).",
  ).nullish(),
  "sslProfiles": z.array(ApplicationGatewaySslProfile).describe(
    "SSL profiles of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).",
  ).nullish(),
  "urlPathMaps": z.array(ApplicationGatewayUrlPathMap).describe(
    "URL path map of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).",
  ).nullish(),
  "advancedRoutingMaps": z.array(ApplicationGatewayAdvancedRoutingMap).describe(
    "Advanced routing maps of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).",
  ).nullish(),
  "requestRoutingRules": z.array(ApplicationGatewayRequestRoutingRule).describe(
    "Request routing rules of the application gateway resource.",
  ).nullish(),
  "routingRules": z.array(ApplicationGatewayRoutingRule).describe(
    "Routing rules of the application gateway resource.",
  ).nullish(),
  "rewriteRuleSets": z.array(ApplicationGatewayRewriteRuleSet).describe(
    "Rewrite rules for the application gateway resource.",
  ).nullish(),
  "advancedRoutingConditionSets": z.array(
    ApplicationGatewayAdvancedRoutingConditionSet,
  ).describe(
    "Advanced routing condition sets of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).",
  ).nullish(),
  "redirectConfigurations": z.array(ApplicationGatewayRedirectConfiguration)
    .describe(
      "Redirect configurations of the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).",
    ).nullish(),
  "webApplicationFirewallConfiguration":
    ApplicationGatewayWebApplicationFirewallConfiguration.describe(
      "Web application firewall configuration.",
    ).nullish(),
  "firewallPolicy": SubResource.describe(
    "Reference to the FirewallPolicy resource.",
  ).nullish(),
  "enableHttp2": z.boolean().describe(
    "Whether HTTP2 is enabled on the application gateway resource.",
  ).nullish(),
  "enableFips": z.boolean().describe(
    "Whether FIPS is enabled on the application gateway resource.",
  ).nullish(),
  "enableConfidentialCompute": z.boolean().describe(
    "Whether Confidential Compute is enabled on the application gateway resource.",
  ).nullish(),
  "autoscaleConfiguration": ApplicationGatewayAutoscaleConfiguration.describe(
    "Autoscale Configuration.",
  ).nullish(),
  "reservedCapacity": z.number().int().describe(
    "The reserved capacity of the application gateway resource. Applicable to the Basic_v2 and Basic_WAF_v2 SKU tiers.",
  ).nullish(),
  "privateLinkConfigurations": z.array(
    ApplicationGatewayPrivateLinkConfiguration,
  ).describe("PrivateLink configurations on application gateway.").nullish(),
  "privateEndpointConnections": z.array(
    ApplicationGatewayPrivateEndpointConnection,
  ).describe("Private Endpoint connections on application gateway.").nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the application gateway resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the application gateway resource.",
  ).nullish(),
  "customErrorConfigurations": z.array(ApplicationGatewayCustomError).describe(
    "Custom error configurations of the application gateway resource.",
  ).nullish(),
  "forceFirewallPolicyAssociation": z.boolean().describe(
    "If true, associates a firewall policy with an application gateway regardless whether the policy differs from the WAF Config.",
  ).nullish(),
  "loadDistributionPolicies": z.array(ApplicationGatewayLoadDistributionPolicy)
    .describe("Load distribution policies of the application gateway resource.")
    .nullish(),
  "entraJWTValidationConfigs": z.array(
    ApplicationGatewayEntraJWTValidationConfig,
  ).describe(
    "Entra JWT validation configurations for the application gateway resource. For default limits, see [Application Gateway limits](https://docs.microsoft.com/azure/azure-subscription-service-limits#application-gateway-limits).",
  ).nullish(),
  "globalConfiguration": ApplicationGatewayGlobalConfiguration.describe(
    "Global Configuration.",
  ).nullish(),
  "defaultPredefinedSslPolicy": z.string().describe(
    "The default predefined SSL Policy applied on the application gateway resource.",
  ).nullish(),
});

const ApplicationGateway: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the application gateway.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ApplicationGatewayPropertiesFormat.describe(
    "Properties of the application gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting where the resource needs to come from.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The identity of the application gateway, if configured.",
  ).nullish(),
});

const ExclusionManagedRule: z.ZodType = z.looseObject({
  "ruleId": z.string().describe("Identifier for the managed rule.").nullish(),
});

const ExclusionManagedRuleGroup: z.ZodType = z.looseObject({
  "ruleGroupName": z.string().describe("The managed rule group for exclusion.")
    .nullish(),
  "rules": z.array(ExclusionManagedRule).describe(
    "List of rules that will be excluded. If none specified, all rules in the group will be excluded.",
  ).nullish(),
});

const ExclusionManagedRuleSet: z.ZodType = z.looseObject({
  "ruleSetType": z.string().describe("Defines the rule set type to use.")
    .nullish(),
  "ruleSetVersion": z.string().describe(
    "Defines the version of the rule set to use.",
  ).nullish(),
  "ruleGroups": z.array(ExclusionManagedRuleGroup).describe(
    "Defines the rule groups to apply to the rule set.",
  ).nullish(),
});

const ExceptionEntry: z.ZodType = z.looseObject({
  "matchVariable": z.string().describe(
    "The variable on which we evaluate the exception condition",
  ).nullish(),
  "values": z.array(z.string()).describe("Allowed values for the matchVariable")
    .nullish(),
  "valueMatchOperator": z.string().describe(
    "Operates on the allowed values for the matchVariable",
  ).nullish(),
  "selectorMatchOperator": z.string().describe(
    "When the matchVariable points to a key-value pair (e.g, RequestHeader), this operates on the selector",
  ).nullish(),
  "selector": z.string().describe(
    "When the matchVariable points to a key-value pair (e.g, RequestHeader), this identifies the key.",
  ).nullish(),
  "exceptionManagedRuleSets": z.array(ExclusionManagedRuleSet).describe(
    "The managed rule sets that are associated with the exception.",
  ).nullish(),
});

const OwaspCrsExclusionEntry: z.ZodType = z.looseObject({
  "matchVariable": z.string().describe("The variable to be excluded.")
    .nullish(),
  "selectorMatchOperator": z.string().describe(
    "When matchVariable is a collection, operate on the selector to specify which elements in the collection this exclusion applies to.",
  ).nullish(),
  "selector": z.string().describe(
    "When matchVariable is a collection, operator used to specify which elements in the collection this exclusion applies to.",
  ).nullish(),
  "exclusionManagedRuleSets": z.array(ExclusionManagedRuleSet).describe(
    "The managed rule sets that are associated with the exclusion.",
  ).nullish(),
});

const ManagedRuleOverride: z.ZodType = z.looseObject({
  "ruleId": z.string().describe("Identifier for the managed rule.").nullish(),
  "state": z.string().describe(
    "The state of the managed rule. Defaults to Disabled if not specified.",
  ).nullish(),
  "action": z.string().describe(
    "Describes the override action to be applied when rule matches.",
  ).nullish(),
  "sensitivity": z.string().describe(
    "Describes the override sensitivity to be applied when rule matches.",
  ).nullish(),
});

const ManagedRuleGroupOverride: z.ZodType = z.looseObject({
  "ruleGroupName": z.string().describe("The managed rule group to override.")
    .nullish(),
  "rules": z.array(ManagedRuleOverride).describe(
    "List of rules that will be disabled. If none specified, all rules in the group will be disabled.",
  ).nullish(),
});

const ManagedRuleSetRuleGroup: z.ZodType = z.looseObject({
  "ruleGroupName": z.string().describe("Name of the rule group").nullish(),
  "rules": z.array(z.number().int()).describe(
    "List of rules within the rule group",
  ).nullish(),
});

const ManagedRuleSet: z.ZodType = z.looseObject({
  "ruleSetType": z.string().describe("Defines the rule set type to use.")
    .nullish(),
  "ruleSetVersion": z.string().describe(
    "Defines the version of the rule set to use.",
  ).nullish(),
  "ruleGroupOverrides": z.array(ManagedRuleGroupOverride).describe(
    "Defines the rule group overrides to apply to the rule set.",
  ).nullish(),
  "computedDisabledRules": z.array(ManagedRuleSetRuleGroup).describe(
    "Stores the final list of disabled rule groups",
  ).nullish(),
});

const ManagedRulesDefinition: z.ZodType = z.looseObject({
  "exceptions": z.array(ExceptionEntry).describe(
    "The exceptions that are applied on the policy.",
  ).nullish(),
  "exclusions": z.array(OwaspCrsExclusionEntry).describe(
    "The Exclusions that are applied on the policy.",
  ).nullish(),
  "managedRuleSets": z.array(ManagedRuleSet).describe(
    "The managed rule sets that are associated with the policy.",
  ).nullish(),
});

const ApplicationGatewayForContainersReferenceDefinition: z.ZodType = z
  .looseObject({
    "id": z.string().describe(
      "Resource Id of the application gateway for containers.",
    ).nullish(),
  });

const WebApplicationFirewallPolicyPropertiesFormat: z.ZodType = z.looseObject({
  "policySettings": PolicySettings.describe("The PolicySettings for policy.")
    .nullish(),
  "customRules": z.array(WebApplicationFirewallCustomRule).describe(
    "The custom rules inside the policy.",
  ).nullish(),
  "applicationGateways": z.array(ApplicationGateway).describe(
    "A collection of references to application gateways.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the web application firewall policy resource.",
  ).nullish(),
  "resourceState": z.string().describe("Resource status of the policy.")
    .nullish(),
  "managedRules": ManagedRulesDefinition.describe(
    "Describes the managedRules structure.",
  ).nullish(),
  "httpListeners": z.array(SubResource).describe(
    "A collection of references to application gateway http listeners.",
  ).nullish(),
  "pathBasedRules": z.array(SubResource).describe(
    "A collection of references to application gateway path rules.",
  ).nullish(),
  "applicationGatewayForContainers": z.array(
    ApplicationGatewayForContainersReferenceDefinition,
  ).describe(
    "A collection of references to application gateway for containers.",
  ).nullish(),
  "tier": z.string().describe("Tier of a web application firewall policy.")
    .nullish(),
});

const WebApplicationFirewallPolicy: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the policy.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": WebApplicationFirewallPolicyPropertiesFormat.describe(
    "Properties of the web application firewall policy.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": WebApplicationFirewallPolicyPropertiesFormatCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
    "Name of the application-gateway-web-application-firewall-policy (path parameter policyName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": WebApplicationFirewallPolicyPropertiesFormatInput.describe(
    "Properties of the web application firewall policy.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/ApplicationGatewayWebApplicationFirewallPolicies. Registered at `@swamp/azure/network/application-gateway-web-application-firewall-policy`. */
export const model = {
  type:
    "@swamp/azure/network/application-gateway-web-application-firewall-policy",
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
      toVersion: "2026.12.23.1",
      description: "API versions added: 2026-07-01",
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
        "Microsoft.Network/ApplicationGatewayWebApplicationFirewallPolicies as last read from Azure",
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
        "A application-gateway-web-application-firewall-policy found by list, named from its ARM ID",
      schema: WebApplicationFirewallPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the application-gateway-web-application-firewall-policy, or converge it to the definition (PUT is idempotent).",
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
        "Refresh stored state from Azure; records notFound when the application-gateway-web-application-firewall-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes Policy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List application-gateway-web-application-firewall-policy resources; each is stored as an item named from its ARM ID. Operations: list, listAll.",
      arguments: z.object({
        listOperation: z.enum(["list", "listAll"]).default("list")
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
