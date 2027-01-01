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

// Auto-generated extension model for @swamp/azure/network/ddos-custom-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/ddosCustomPolicies.
 *
 * A DDoS custom policy in a resource group.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/ddosCustomPolicies/{ddosCustomPolicyName}",
    "lro": true,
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
      "2018-11-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/ddosCustomPolicies/{ddosCustomPolicyName}",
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
      "2018-11-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/ddosCustomPolicies/{ddosCustomPolicyName}",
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
      "2018-11-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/ddosCustomPolicies/{ddosCustomPolicyName}",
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
      "2018-11-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/ddosCustomPolicies",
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
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/ddosCustomPolicies",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "ddosCustomPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/ddosCustomPolicies/{ddosCustomPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "ddosCustomPolicyName": "name",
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
      "2018-11-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties.detectionRules",
        "2025-03-01",
        null,
      ],
      [
        "properties.detectionRules[].name",
        "2025-03-01",
        null,
      ],
      [
        "properties.detectionRules[].properties",
        "2025-03-01",
        null,
      ],
      [
        "properties.detectionRules[].properties.detectionMode",
        "2025-03-01",
        null,
      ],
      [
        "properties.detectionRules[].properties.trafficDetectionRule",
        "2025-03-01",
        null,
      ],
      [
        "properties.detectionRules[].properties.trafficDetectionRule.trafficType",
        "2025-03-01",
        null,
      ],
      [
        "properties.detectionRules[].properties.trafficDetectionRule.packetsPerSecond",
        "2025-03-01",
        null,
      ],
      [
        "properties.mitigationRules",
        "2026-03-01",
        null,
      ],
      [
        "properties.mitigationRules[].name",
        "2025-05-01",
        null,
      ],
      [
        "properties.mitigationRules[].properties",
        "2025-05-01",
        null,
      ],
      [
        "properties.mitigationRules[].properties.trafficScope",
        "2025-05-01",
        null,
      ],
      [
        "properties.mitigationRules[].properties.tcpDefaultMitigations",
        "2025-05-01",
        null,
      ],
      [
        "properties.mitigationRules[].properties.tcpDefaultMitigations.perSourceRateLimiting",
        "2025-05-01",
        null,
      ],
      [
        "properties.mitigationRules[].properties.tcpDefaultMitigations.perSourceRateLimiting.packetsPerSecond",
        "2025-05-01",
        null,
      ],
      [
        "properties.mitigationRules[].properties.tcpDefaultMitigations.perSourceConnectionRateLimiting",
        "2025-05-01",
        null,
      ],
      [
        "properties.mitigationRules[].properties.tcpDefaultMitigations.perSourceConnectionRateLimiting.connectionsPerSecond",
        "2025-05-01",
        null,
      ],
      [
        "properties.mitigationRules[].properties.udpDefaultMitigations",
        "2025-05-01",
        null,
      ],
      [
        "properties.mitigationRules[].properties.udpDefaultMitigations.perSourceRateLimiting",
        "2025-05-01",
        null,
      ],
      [
        "properties.mitigationRules[].properties.udpDefaultMitigations.perSourceRateLimiting.packetsPerSecond",
        "2025-05-01",
        null,
      ],
      [
        "properties.mitigationRules[].properties.sourcePolicyOverrides",
        "2025-05-01",
        null,
      ],
      [
        "properties.mitigationRules[].properties.sourcePolicyOverrides[].policyAction",
        "2025-05-01",
        null,
      ],
      [
        "properties.mitigationRules[].properties.sourcePolicyOverrides[].policyAction.actionType",
        "2025-05-01",
        null,
      ],
      [
        "properties.mitigationRules[].properties.sourcePolicyOverrides[].conditions",
        "2025-05-01",
        null,
      ],
      [
        "properties.mitigationRules[].properties.sourcePolicyOverrides[].conditions.ipPrefixes",
        "2025-05-01",
        null,
      ],
      [
        "properties.mitigationRules[].properties.sourcePolicyOverrides[].conditions.geoMatches",
        "2025-05-01",
        null,
      ],
      [
        "properties.mitigationRules[].properties.sourcePolicyOverrides[].conditions.geoMatches[].continent",
        "2025-05-01",
        null,
      ],
      [
        "properties.mitigationRules[].properties.sourcePolicyOverrides[].conditions.geoMatches[].countryCode",
        "2025-05-01",
        null,
      ],
      [
        "properties.frontEndIpConfiguration",
        "2025-03-01",
        null,
      ],
      [
        "properties.frontEndIpConfiguration[].id",
        "2025-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TrafficDetectionRuleInput = z.object({
  "trafficType": z.string().describe(
    "The traffic type (one of Tcp, Udp, TcpSyn) that the detection rule will be applied upon. Known values: Tcp, Udp, TcpSyn.",
  ).nullish(),
  "packetsPerSecond": z.number().int().describe(
    "The customized packets per second threshold.",
  ).nullish(),
});

const DdosDetectionRulePropertiesFormatInput = z.object({
  "detectionMode": z.string().describe(
    "The detection mode for the DDoS detection rule. Known values: TrafficThreshold.",
  ).nullish(),
  "trafficDetectionRule": TrafficDetectionRuleInput.describe(
    "The traffic detection rule details.",
  ).nullish(),
});

const DdosDetectionRuleInput = z.object({
  "name": z.string().describe("The name of the DDoS detection rule.").nullish(),
  "properties": DdosDetectionRulePropertiesFormatInput.describe(
    "Properties of the DDoS detection rule.",
  ).nullish(),
});

const DdosTcpPerSourceRateLimitPolicyInput = z.object({
  "packetsPerSecond": z.number().int().describe(
    "The maximum number of TCP packets allowed per second from a source IP.",
  ),
});

const DdosTcpPerSourceConnectionRateLimitPolicyInput = z.object({
  "connectionsPerSecond": z.number().int().describe(
    "The maximum number of new TCP connections established per second from a source IP.",
  ),
});

const DdosTcpDefaultMitigationsInput = z.object({
  "perSourceRateLimiting": DdosTcpPerSourceRateLimitPolicyInput.describe(
    "The per-source TCP packet rate limit.",
  ).nullish(),
  "perSourceConnectionRateLimiting":
    DdosTcpPerSourceConnectionRateLimitPolicyInput.describe(
      "The per-source rate limit for new TCP connection establishments.",
    ).nullish(),
});

const DdosUdpPerSourceRateLimitPolicyInput = z.object({
  "packetsPerSecond": z.number().int().describe(
    "The maximum number of UDP packets allowed per second from a source IP.",
  ),
});

const DdosUdpDefaultMitigationsInput = z.object({
  "perSourceRateLimiting": DdosUdpPerSourceRateLimitPolicyInput.describe(
    "The per-source UDP packet rate limit.",
  ).nullish(),
});

const DdosSourcePolicyActionInput = z.object({
  "actionType": z.string().describe(
    "The source policy action type. Known values: Deny, Permit.",
  ),
});

const DdosGeoMatchInput = z.object({
  "continent": z.string().describe(
    "The continent to match. Country membership follows the service-defined mapping documented on DdosGeoMatch. Known values: Africa, Antarctica, Asia, Europe, NorthAmerica, Oceania, SouthAmerica.",
  ).nullish(),
  "countryCode": z.string().describe(
    "The uppercase two-letter ISO 3166-1 alpha-2 code for the country or territory to match.",
  ).nullish(),
});

const DdosSourceMatchConditionsInput = z.object({
  "ipPrefixes": z.array(z.string()).describe(
    "The IPv4 or IPv6 CIDR prefixes in `<address>/<prefix-length>` format. Entries are evaluated with OR semantics.",
  ).nullish(),
  "geoMatches": z.array(DdosGeoMatchInput).describe(
    "The geographic matches. Entries are evaluated with OR semantics.",
  ).nullish(),
});

const DdosSourcePolicyOverrideInput = z.object({
  "policyAction": DdosSourcePolicyActionInput.describe(
    "The action to apply to matching traffic.",
  ),
  "conditions": DdosSourceMatchConditionsInput.describe(
    "The source conditions that select traffic for the action.",
  ),
});

const DdosMitigationRulePropertiesFormatInput = z.object({
  "trafficScope": z.string().describe(
    "The traffic protocol to which the mitigation rule applies. Known values: Tcp, Udp.",
  ),
  "tcpDefaultMitigations": DdosTcpDefaultMitigationsInput.describe(
    "The default TCP mitigations. This property is valid only when trafficScope is Tcp.",
  ).nullish(),
  "udpDefaultMitigations": DdosUdpDefaultMitigationsInput.describe(
    "The default UDP mitigations. This property is valid only when trafficScope is Udp.",
  ).nullish(),
  "sourcePolicyOverrides": z.array(DdosSourcePolicyOverrideInput).describe(
    "Source-specific actions that override the default mitigations. A rule supports at most one Deny override and one Permit override.",
  ).nullish(),
});

const DdosMitigationRuleInput = z.object({
  "name": z.string().describe("The name of the DDoS mitigation rule."),
  "properties": DdosMitigationRulePropertiesFormatInput.describe(
    "Properties of the DDoS mitigation rule.",
  ),
});

const SubResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const DdosCustomPolicyPropertiesFormatInput = z.object({
  "detectionRules": z.array(DdosDetectionRuleInput).describe(
    "The list of DDoS detection rules associated with the custom policy.",
  ).nullish(),
  "mitigationRules": z.array(DdosMitigationRuleInput).describe(
    "The list of DDoS mitigation rules associated with the custom policy.",
  ).nullish(),
  "frontEndIpConfiguration": z.array(SubResourceInput).describe(
    "The list of frontend IP configurations associated with the custom policy.",
  ).nullish(),
});

const TrafficDetectionRuleCreate: z.ZodType = z.object({
  "trafficType": z.string().nullish(),
  "packetsPerSecond": z.number().int().nullish(),
});

const DdosDetectionRulePropertiesFormatCreate: z.ZodType = z.object({
  "detectionMode": z.string().nullish(),
  "trafficDetectionRule": TrafficDetectionRuleCreate.nullish(),
});

const DdosDetectionRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": DdosDetectionRulePropertiesFormatCreate.nullish(),
});

const DdosTcpPerSourceRateLimitPolicyCreate: z.ZodType = z.object({
  "packetsPerSecond": z.number().int().nullish(),
});

const DdosTcpPerSourceConnectionRateLimitPolicyCreate: z.ZodType = z.object({
  "connectionsPerSecond": z.number().int().nullish(),
});

const DdosTcpDefaultMitigationsCreate: z.ZodType = z.object({
  "perSourceRateLimiting": DdosTcpPerSourceRateLimitPolicyCreate.nullish(),
  "perSourceConnectionRateLimiting":
    DdosTcpPerSourceConnectionRateLimitPolicyCreate.nullish(),
});

const DdosUdpPerSourceRateLimitPolicyCreate: z.ZodType = z.object({
  "packetsPerSecond": z.number().int().nullish(),
});

const DdosUdpDefaultMitigationsCreate: z.ZodType = z.object({
  "perSourceRateLimiting": DdosUdpPerSourceRateLimitPolicyCreate.nullish(),
});

const DdosSourcePolicyActionCreate: z.ZodType = z.object({
  "actionType": z.string().nullish(),
});

const DdosGeoMatchCreate: z.ZodType = z.object({
  "continent": z.string().nullish(),
  "countryCode": z.string().nullish(),
});

const DdosSourceMatchConditionsCreate: z.ZodType = z.object({
  "ipPrefixes": z.array(z.string()).nullish(),
  "geoMatches": z.array(DdosGeoMatchCreate).nullish(),
});

const DdosSourcePolicyOverrideCreate: z.ZodType = z.object({
  "policyAction": DdosSourcePolicyActionCreate.nullish(),
  "conditions": DdosSourceMatchConditionsCreate.nullish(),
});

const DdosMitigationRulePropertiesFormatCreate: z.ZodType = z.object({
  "trafficScope": z.string().nullish(),
  "tcpDefaultMitigations": DdosTcpDefaultMitigationsCreate.nullish(),
  "udpDefaultMitigations": DdosUdpDefaultMitigationsCreate.nullish(),
  "sourcePolicyOverrides": z.array(DdosSourcePolicyOverrideCreate).nullish(),
});

const DdosMitigationRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": DdosMitigationRulePropertiesFormatCreate.nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const DdosCustomPolicyPropertiesFormatCreate: z.ZodType = z.object({
  "detectionRules": z.array(DdosDetectionRuleCreate).nullish(),
  "mitigationRules": z.array(DdosMitigationRuleCreate).nullish(),
  "frontEndIpConfiguration": z.array(SubResourceCreate).nullish(),
});

const TrafficDetectionRule = z.looseObject({
  "trafficType": z.string().describe(
    "The traffic type (one of Tcp, Udp, TcpSyn) that the detection rule will be applied upon.",
  ).nullish(),
  "packetsPerSecond": z.number().int().describe(
    "The customized packets per second threshold.",
  ).nullish(),
});

const DdosDetectionRulePropertiesFormat = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the DDoS detection rule.",
  ).nullish(),
  "detectionMode": z.string().describe(
    "The detection mode for the DDoS detection rule.",
  ).nullish(),
  "trafficDetectionRule": TrafficDetectionRule.describe(
    "The traffic detection rule details.",
  ).nullish(),
});

const DdosDetectionRule = z.looseObject({
  "id": z.string().describe("The resource ID of the DDoS detection rule.")
    .nullish(),
  "name": z.string().describe("The name of the DDoS detection rule.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": DdosDetectionRulePropertiesFormat.describe(
    "Properties of the DDoS detection rule.",
  ).nullish(),
});

const DdosTcpPerSourceRateLimitPolicy = z.looseObject({
  "packetsPerSecond": z.number().int().describe(
    "The maximum number of TCP packets allowed per second from a source IP.",
  ).nullish(),
});

const DdosTcpPerSourceConnectionRateLimitPolicy = z.looseObject({
  "connectionsPerSecond": z.number().int().describe(
    "The maximum number of new TCP connections established per second from a source IP.",
  ).nullish(),
});

const DdosTcpDefaultMitigations = z.looseObject({
  "perSourceRateLimiting": DdosTcpPerSourceRateLimitPolicy.describe(
    "The per-source TCP packet rate limit.",
  ).nullish(),
  "perSourceConnectionRateLimiting": DdosTcpPerSourceConnectionRateLimitPolicy
    .describe(
      "The per-source rate limit for new TCP connection establishments.",
    ).nullish(),
});

const DdosUdpPerSourceRateLimitPolicy = z.looseObject({
  "packetsPerSecond": z.number().int().describe(
    "The maximum number of UDP packets allowed per second from a source IP.",
  ).nullish(),
});

const DdosUdpDefaultMitigations = z.looseObject({
  "perSourceRateLimiting": DdosUdpPerSourceRateLimitPolicy.describe(
    "The per-source UDP packet rate limit.",
  ).nullish(),
});

const DdosSourcePolicyAction = z.looseObject({
  "actionType": z.string().describe("The source policy action type.").nullish(),
});

const DdosGeoMatch = z.looseObject({
  "continent": z.string().describe(
    "The continent to match. Country membership follows the service-defined mapping documented on DdosGeoMatch.",
  ).nullish(),
  "countryCode": z.string().describe(
    "The uppercase two-letter ISO 3166-1 alpha-2 code for the country or territory to match.",
  ).nullish(),
});

const DdosSourceMatchConditions = z.looseObject({
  "ipPrefixes": z.array(z.string()).describe(
    "The IPv4 or IPv6 CIDR prefixes in `<address>/<prefix-length>` format. Entries are evaluated with OR semantics.",
  ).nullish(),
  "geoMatches": z.array(DdosGeoMatch).describe(
    "The geographic matches. Entries are evaluated with OR semantics.",
  ).nullish(),
});

const DdosSourcePolicyOverride = z.looseObject({
  "policyAction": DdosSourcePolicyAction.describe(
    "The action to apply to matching traffic.",
  ).nullish(),
  "conditions": DdosSourceMatchConditions.describe(
    "The source conditions that select traffic for the action.",
  ).nullish(),
});

const DdosMitigationRulePropertiesFormat = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the DDoS mitigation rule.",
  ).nullish(),
  "trafficScope": z.string().describe(
    "The traffic protocol to which the mitigation rule applies.",
  ).nullish(),
  "tcpDefaultMitigations": DdosTcpDefaultMitigations.describe(
    "The default TCP mitigations. This property is valid only when trafficScope is Tcp.",
  ).nullish(),
  "udpDefaultMitigations": DdosUdpDefaultMitigations.describe(
    "The default UDP mitigations. This property is valid only when trafficScope is Udp.",
  ).nullish(),
  "sourcePolicyOverrides": z.array(DdosSourcePolicyOverride).describe(
    "Source-specific actions that override the default mitigations. A rule supports at most one Deny override and one Permit override.",
  ).nullish(),
});

const DdosMitigationRule = z.looseObject({
  "id": z.string().describe("The resource ID of the DDoS mitigation rule.")
    .nullish(),
  "name": z.string().describe("The name of the DDoS mitigation rule.")
    .nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": DdosMitigationRulePropertiesFormat.describe(
    "Properties of the DDoS mitigation rule.",
  ).nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const DdosCustomPolicyPropertiesFormat = z.looseObject({
  "resourceGuid": z.string().describe(
    "The resource GUID property of the DDoS custom policy resource. It uniquely identifies the resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the DDoS custom policy resource.",
  ).nullish(),
  "detectionRules": z.array(DdosDetectionRule).describe(
    "The list of DDoS detection rules associated with the custom policy.",
  ).nullish(),
  "mitigationRules": z.array(DdosMitigationRule).describe(
    "The list of DDoS mitigation rules associated with the custom policy.",
  ).nullish(),
  "frontEndIpConfiguration": z.array(SubResource).describe(
    "The list of frontend IP configurations associated with the custom policy.",
  ).nullish(),
  "publicIPAddresses": z.array(SubResource).describe(
    "The list of public IP addresses associated with the custom policy. This list is read-only.",
  ).nullish(),
});

const DdosCustomPolicy = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the DDoS custom policy.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": DdosCustomPolicyPropertiesFormat.describe(
    "Properties of the DDoS custom policy.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": DdosCustomPolicyPropertiesFormatCreate.nullish(),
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
    "Name of the ddos-custom-policy (path parameter ddosCustomPolicyName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": DdosCustomPolicyPropertiesFormatInput.describe(
    "Properties of the DDoS custom policy.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/ddosCustomPolicies. Registered at `@swamp/azure/network/ddos-custom-policy`. */
export const model = {
  type: "@swamp/azure/network/ddos-custom-policy",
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
        "Microsoft.Network/ddosCustomPolicies as last read from Azure",
      schema: DdosCustomPolicy,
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
      description: "A ddos-custom-policy found by list, named from its ARM ID",
      schema: DdosCustomPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the ddos-custom-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about the specified DDoS custom policy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the ddos-custom-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a DDoS custom policy tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified DDoS custom policy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List ddos-custom-policy resources; each is stored as an item named from its ARM ID. Operations: list, listAll.",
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
