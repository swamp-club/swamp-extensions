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

// Auto-generated extension model for @swamp/azure/cdn/cdn-web-application-firewall-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cdn/cdnWebApplicationFirewallPolicies.
 *
 * Defines web application firewall policy for Azure CDN.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/cdnWebApplicationFirewallPolicies/{policyName}",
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
      "2020-04-15",
      "2020-03-31",
      "2019-06-15-preview",
      "2019-06-15",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/cdnWebApplicationFirewallPolicies/{policyName}",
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
      "2020-04-15",
      "2020-03-31",
      "2019-06-15-preview",
      "2019-06-15",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/cdnWebApplicationFirewallPolicies/{policyName}",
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
      "2020-04-15",
      "2020-03-31",
      "2019-06-15-preview",
      "2019-06-15",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/cdnWebApplicationFirewallPolicies/{policyName}",
    "lro": false,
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
      "2020-04-15",
      "2020-03-31",
      "2019-06-15-preview",
      "2019-06-15",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/cdnWebApplicationFirewallPolicies",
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
      "2020-04-15",
      "2020-03-31",
      "2019-06-15-preview",
      "2019-06-15",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cdn",
    "resourceType": "cdnWebApplicationFirewallPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/cdnWebApplicationFirewallPolicies/{policyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "policyName": "name",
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
      "2020-04-15",
      "2020-03-31",
      "2019-06-15-preview",
      "2019-06-15",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "properties.extendedProperties",
        "2023-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PolicySettingsInput = z.object({
  "enabledState": z.string().describe(
    "describes if the policy is in enabled state or disabled state Known values: Disabled, Enabled.",
  ).nullish(),
  "mode": z.string().describe(
    "Describes if it is in detection mode or prevention mode at policy level. Known values: Prevention, Detection.",
  ).nullish(),
  "defaultRedirectUrl": z.string().describe(
    "If action type is redirect, this field represents the default redirect URL for the client.",
  ).nullish(),
  "defaultCustomBlockResponseStatusCode": z.union([
    z.number().int(),
    z.literal(200),
    z.literal(403),
    z.literal(405),
    z.literal(406),
    z.literal(429),
  ]).describe(
    "If the action type is block, this field defines the default customer overridable http response status code.",
  ).nullish(),
  "defaultCustomBlockResponseBody": z.string().describe(
    "If the action type is block, customer can override the response body. The body must be specified in base64 encoding.",
  ).nullish(),
});

const MatchConditionInput = z.object({
  "matchVariable": z.string().describe(
    "Match variable to compare against. Known values: RemoteAddr, SocketAddr, RequestMethod, RequestHeader, RequestUri, QueryString, RequestBody, Cookies, PostArgs.",
  ),
  "selector": z.string().describe(
    "Selector can used to match a specific key for QueryString, Cookies, RequestHeader or PostArgs.",
  ).nullish(),
  "operator": z.string().describe(
    "Describes operator to be matched Known values: Any, IPMatch, GeoMatch, Equal, Contains, LessThan, GreaterThan, LessThanOrEqual, GreaterThanOrEqual, BeginsWith, EndsWith, RegEx.",
  ),
  "negateCondition": z.boolean().describe(
    "Describes if the result of this condition should be negated.",
  ).nullish(),
  "matchValue": z.array(z.string()).describe("List of possible match values."),
  "transforms": z.array(z.string()).describe("List of transforms.").nullish(),
});

const RateLimitRuleInput = z.object({
  "name": z.string().describe("Defines the name of the custom rule"),
  "enabledState": z.string().describe(
    "Describes if the custom rule is in enabled or disabled state. Defaults to Enabled if not specified. Known values: Disabled, Enabled.",
  ).nullish(),
  "priority": z.number().int().describe(
    "Defines in what order this rule be evaluated in the overall list of custom rules",
  ),
  "matchConditions": z.array(MatchConditionInput).describe(
    "List of match conditions.",
  ),
  "action": z.string().describe(
    "Describes what action to be applied when rule matches Known values: Allow, Block, Log, Redirect, AnomalyScoring, JSChallenge, CAPTCHA.",
  ),
  "rateLimitThreshold": z.number().int().describe(
    "Defines rate limit threshold.",
  ),
  "rateLimitDurationInMinutes": z.number().int().describe(
    "Defines rate limit duration. Default is 1 minute.",
  ),
});

const RateLimitRuleListInput = z.object({
  "rules": z.array(RateLimitRuleInput).describe("List of rules").nullish(),
});

const CustomRuleInput = z.object({
  "name": z.string().describe("Defines the name of the custom rule"),
  "enabledState": z.string().describe(
    "Describes if the custom rule is in enabled or disabled state. Defaults to Enabled if not specified. Known values: Disabled, Enabled.",
  ).nullish(),
  "priority": z.number().int().describe(
    "Defines in what order this rule be evaluated in the overall list of custom rules",
  ),
  "matchConditions": z.array(MatchConditionInput).describe(
    "List of match conditions.",
  ),
  "action": z.string().describe(
    "Describes what action to be applied when rule matches Known values: Allow, Block, Log, Redirect, AnomalyScoring, JSChallenge, CAPTCHA.",
  ),
});

const CustomRuleListInput = z.object({
  "rules": z.array(CustomRuleInput).describe("List of rules").nullish(),
});

const ManagedRuleOverrideInput = z.object({
  "ruleId": z.string().describe("Identifier for the managed rule."),
  "enabledState": z.string().describe(
    "Describes if the managed rule is in enabled or disabled state. Defaults to Disabled if not specified. Known values: Disabled, Enabled.",
  ).nullish(),
  "action": z.string().describe(
    "Describes the override action to be applied when rule matches. Known values: Allow, Block, Log, Redirect, AnomalyScoring, JSChallenge, CAPTCHA.",
  ).nullish(),
});

const ManagedRuleGroupOverrideInput = z.object({
  "ruleGroupName": z.string().describe(
    "Describes the managed rule group within the rule set to override",
  ),
  "rules": z.array(ManagedRuleOverrideInput).describe(
    "List of rules that will be enabled. If none specified, all rules in the group will be disabled.",
  ).nullish(),
});

const ManagedRuleSetInput = z.object({
  "ruleSetType": z.string().describe("Defines the rule set type to use."),
  "ruleSetVersion": z.string().describe(
    "Defines the version of the rule set to use.",
  ),
  "anomalyScore": z.number().int().describe(
    "Verizon only : If the rule set supports anomaly detection mode, this describes the threshold for blocking requests.",
  ).nullish(),
  "ruleGroupOverrides": z.array(ManagedRuleGroupOverrideInput).describe(
    "Defines the rule overrides to apply to the rule set.",
  ).nullish(),
});

const ManagedRuleSetListInput = z.object({
  "managedRuleSets": z.array(ManagedRuleSetInput).describe("List of rule sets.")
    .nullish(),
});

const CdnWebApplicationFirewallPolicyPropertiesInput = z.object({
  "policySettings": PolicySettingsInput.describe(
    "Describes  policySettings for policy",
  ).nullish(),
  "rateLimitRules": RateLimitRuleListInput.describe(
    "Describes rate limit rules inside the policy.",
  ).nullish(),
  "customRules": CustomRuleListInput.describe(
    "Describes custom rules inside the policy.",
  ).nullish(),
  "managedRules": ManagedRuleSetListInput.describe(
    "Describes managed rules inside the policy.",
  ).nullish(),
  "extendedProperties": z.record(z.string(), z.string().nullable()).describe(
    "Key-Value pair representing additional properties for Web Application Firewall policy.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "Name of the pricing tier. Known values: Standard_Verizon, Premium_Verizon, Custom_Verizon, Standard_Akamai, Standard_ChinaCdn, Standard_Microsoft, Standard_AzureFrontDoor, Premium_AzureFrontDoor, Classic_AzureFrontDoor, Standard_955BandWidth_ChinaCdn, Standard_AvgBandWidth_ChinaCdn, StandardPlus_ChinaCdn, StandardPlus_955BandWidth_ChinaCdn, StandardPlus_AvgBandWidth_ChinaCdn.",
  ).nullish(),
});

const PolicySettingsCreate: z.ZodType = z.object({
  "enabledState": z.string().nullish(),
  "mode": z.string().nullish(),
  "defaultRedirectUrl": z.string().nullish(),
  "defaultCustomBlockResponseStatusCode": z.union([
    z.number().int(),
    z.literal(200),
    z.literal(403),
    z.literal(405),
    z.literal(406),
    z.literal(429),
  ]).nullish(),
  "defaultCustomBlockResponseBody": z.string().nullish(),
});

const MatchConditionCreate: z.ZodType = z.object({
  "matchVariable": z.string().nullish(),
  "selector": z.string().nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValue": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const RateLimitRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "enabledState": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "matchConditions": z.array(MatchConditionCreate).nullish(),
  "action": z.string().nullish(),
  "rateLimitThreshold": z.number().int().nullish(),
  "rateLimitDurationInMinutes": z.number().int().nullish(),
});

const RateLimitRuleListCreate: z.ZodType = z.object({
  "rules": z.array(RateLimitRuleCreate).nullish(),
});

const CustomRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "enabledState": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "matchConditions": z.array(MatchConditionCreate).nullish(),
  "action": z.string().nullish(),
});

const CustomRuleListCreate: z.ZodType = z.object({
  "rules": z.array(CustomRuleCreate).nullish(),
});

const ManagedRuleOverrideCreate: z.ZodType = z.object({
  "ruleId": z.string().nullish(),
  "enabledState": z.string().nullish(),
  "action": z.string().nullish(),
});

const ManagedRuleGroupOverrideCreate: z.ZodType = z.object({
  "ruleGroupName": z.string().nullish(),
  "rules": z.array(ManagedRuleOverrideCreate).nullish(),
});

const ManagedRuleSetCreate: z.ZodType = z.object({
  "ruleSetType": z.string().nullish(),
  "ruleSetVersion": z.string().nullish(),
  "anomalyScore": z.number().int().nullish(),
  "ruleGroupOverrides": z.array(ManagedRuleGroupOverrideCreate).nullish(),
});

const ManagedRuleSetListCreate: z.ZodType = z.object({
  "managedRuleSets": z.array(ManagedRuleSetCreate).nullish(),
});

const CdnWebApplicationFirewallPolicyPropertiesCreate: z.ZodType = z.object({
  "policySettings": PolicySettingsCreate.nullish(),
  "rateLimitRules": RateLimitRuleListCreate.nullish(),
  "customRules": CustomRuleListCreate.nullish(),
  "managedRules": ManagedRuleSetListCreate.nullish(),
  "extendedProperties": z.record(z.string(), z.string().nullable()).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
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

const PolicySettings = z.looseObject({
  "enabledState": z.string().describe(
    "describes if the policy is in enabled state or disabled state",
  ).nullish(),
  "mode": z.string().describe(
    "Describes if it is in detection mode or prevention mode at policy level.",
  ).nullish(),
  "defaultRedirectUrl": z.string().describe(
    "If action type is redirect, this field represents the default redirect URL for the client.",
  ).nullish(),
  "defaultCustomBlockResponseStatusCode": z.union([
    z.number().int(),
    z.literal(200),
    z.literal(403),
    z.literal(405),
    z.literal(406),
    z.literal(429),
  ]).describe(
    "If the action type is block, this field defines the default customer overridable http response status code.",
  ).nullish(),
  "defaultCustomBlockResponseBody": z.string().describe(
    "If the action type is block, customer can override the response body. The body must be specified in base64 encoding.",
  ).nullish(),
});

const MatchCondition = z.looseObject({
  "matchVariable": z.string().describe("Match variable to compare against.")
    .nullish(),
  "selector": z.string().describe(
    "Selector can used to match a specific key for QueryString, Cookies, RequestHeader or PostArgs.",
  ).nullish(),
  "operator": z.string().describe("Describes operator to be matched").nullish(),
  "negateCondition": z.boolean().describe(
    "Describes if the result of this condition should be negated.",
  ).nullish(),
  "matchValue": z.array(z.string()).describe("List of possible match values.")
    .nullish(),
  "transforms": z.array(z.string()).describe("List of transforms.").nullish(),
});

const RateLimitRule = z.looseObject({
  "name": z.string().describe("Defines the name of the custom rule").nullish(),
  "enabledState": z.string().describe(
    "Describes if the custom rule is in enabled or disabled state. Defaults to Enabled if not specified.",
  ).nullish(),
  "priority": z.number().int().describe(
    "Defines in what order this rule be evaluated in the overall list of custom rules",
  ).nullish(),
  "matchConditions": z.array(MatchCondition).describe(
    "List of match conditions.",
  ).nullish(),
  "action": z.string().describe(
    "Describes what action to be applied when rule matches",
  ).nullish(),
  "rateLimitThreshold": z.number().int().describe(
    "Defines rate limit threshold.",
  ).nullish(),
  "rateLimitDurationInMinutes": z.number().int().describe(
    "Defines rate limit duration. Default is 1 minute.",
  ).nullish(),
});

const RateLimitRuleList = z.looseObject({
  "rules": z.array(RateLimitRule).describe("List of rules").nullish(),
});

const CustomRule = z.looseObject({
  "name": z.string().describe("Defines the name of the custom rule").nullish(),
  "enabledState": z.string().describe(
    "Describes if the custom rule is in enabled or disabled state. Defaults to Enabled if not specified.",
  ).nullish(),
  "priority": z.number().int().describe(
    "Defines in what order this rule be evaluated in the overall list of custom rules",
  ).nullish(),
  "matchConditions": z.array(MatchCondition).describe(
    "List of match conditions.",
  ).nullish(),
  "action": z.string().describe(
    "Describes what action to be applied when rule matches",
  ).nullish(),
});

const CustomRuleList = z.looseObject({
  "rules": z.array(CustomRule).describe("List of rules").nullish(),
});

const ManagedRuleOverride = z.looseObject({
  "ruleId": z.string().describe("Identifier for the managed rule.").nullish(),
  "enabledState": z.string().describe(
    "Describes if the managed rule is in enabled or disabled state. Defaults to Disabled if not specified.",
  ).nullish(),
  "action": z.string().describe(
    "Describes the override action to be applied when rule matches.",
  ).nullish(),
});

const ManagedRuleGroupOverride = z.looseObject({
  "ruleGroupName": z.string().describe(
    "Describes the managed rule group within the rule set to override",
  ).nullish(),
  "rules": z.array(ManagedRuleOverride).describe(
    "List of rules that will be enabled. If none specified, all rules in the group will be disabled.",
  ).nullish(),
});

const ManagedRuleSet = z.looseObject({
  "ruleSetType": z.string().describe("Defines the rule set type to use.")
    .nullish(),
  "ruleSetVersion": z.string().describe(
    "Defines the version of the rule set to use.",
  ).nullish(),
  "anomalyScore": z.number().int().describe(
    "Verizon only : If the rule set supports anomaly detection mode, this describes the threshold for blocking requests.",
  ).nullish(),
  "ruleGroupOverrides": z.array(ManagedRuleGroupOverride).describe(
    "Defines the rule overrides to apply to the rule set.",
  ).nullish(),
});

const ManagedRuleSetList = z.looseObject({
  "managedRuleSets": z.array(ManagedRuleSet).describe("List of rule sets.")
    .nullish(),
});

const CdnEndpoint = z.looseObject({
  "id": z.string().describe("ARM Resource ID string.").nullish(),
});

const CdnWebApplicationFirewallPolicyProperties = z.looseObject({
  "policySettings": PolicySettings.describe(
    "Describes  policySettings for policy",
  ).nullish(),
  "rateLimitRules": RateLimitRuleList.describe(
    "Describes rate limit rules inside the policy.",
  ).nullish(),
  "customRules": CustomRuleList.describe(
    "Describes custom rules inside the policy.",
  ).nullish(),
  "managedRules": ManagedRuleSetList.describe(
    "Describes managed rules inside the policy.",
  ).nullish(),
  "endpointLinks": z.array(CdnEndpoint).describe(
    "Describes Azure CDN endpoints associated with this Web Application Firewall policy.",
  ).nullish(),
  "extendedProperties": z.record(z.string(), z.string().nullable()).describe(
    "Key-Value pair representing additional properties for Web Application Firewall policy.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the WebApplicationFirewallPolicy.",
  ).nullish(),
  "resourceState": z.string().describe("Resource status of the policy.")
    .nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("Name of the pricing tier.").nullish(),
});

const CdnWebApplicationFirewallPolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the CdnWebApplicationFirewallPolicy.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": CdnWebApplicationFirewallPolicyProperties.describe(
    "Properties of the web application firewall policy.",
  ).nullish(),
  "etag": z.string().describe(
    "Gets a unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "sku": Sku.describe(
    "The pricing tier (defines a CDN provider, feature list and rate) of the CdnWebApplicationFirewallPolicy.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CdnWebApplicationFirewallPolicyPropertiesCreate.nullish(),
  "etag": z.string().nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "sku"];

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
    "Name of the cdn-web-application-firewall-policy (path parameter policyName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": CdnWebApplicationFirewallPolicyPropertiesInput.describe(
    "Properties of the web application firewall policy.",
  ).nullish(),
  "etag": z.string().describe(
    "Gets a unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "sku": SkuInput.describe(
    "The pricing tier (defines a CDN provider, feature list and rate) of the CdnWebApplicationFirewallPolicy.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Cdn/cdnWebApplicationFirewallPolicies. Registered at `@swamp/azure/cdn/cdn-web-application-firewall-policy`. */
export const model = {
  type: "@swamp/azure/cdn/cdn-web-application-firewall-policy",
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
        "Microsoft.Cdn/cdnWebApplicationFirewallPolicies as last read from Azure",
      schema: CdnWebApplicationFirewallPolicy,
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
        "A cdn-web-application-firewall-policy found by list, named from its ARM ID",
      schema: CdnWebApplicationFirewallPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cdn-web-application-firewall-policy, or converge it to the definition (PUT is idempotent).",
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
        "Refresh stored state from Azure; records notFound when the cdn-web-application-firewall-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update an existing CdnWebApplicationFirewallPolicy with the specified policy name under the specified subscription and resource group",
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
        "List cdn-web-application-firewall-policy resources; each is stored as an item named from its ARM ID. Operations: list.",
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
