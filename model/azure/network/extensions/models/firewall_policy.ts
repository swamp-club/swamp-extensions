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

// Auto-generated extension model for @swamp/azure/network/firewall-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/firewallPolicies.
 *
 * FirewallPolicy Resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}",
    "lro": true,
    "query": [
      {
        "arg": "afcManagedSync",
        "wire": "afcManagedSync",
      },
    ],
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}",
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
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}",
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies",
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
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/firewallPolicies",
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
    ],
  },
  "firewallPolicyIdpsSignaturesList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}/listIdpsSignatures",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "filters",
        "wire": "filters",
      },
      {
        "arg": "search",
        "wire": "search",
      },
      {
        "arg": "orderBy",
        "wire": "orderBy",
      },
      {
        "arg": "resultsPerPage",
        "wire": "resultsPerPage",
      },
      {
        "arg": "skip",
        "wire": "skip",
      },
    ],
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
    ],
  },
  "firewallPolicyIdpsSignaturesFilterValuesList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}/listIdpsFilterOptions",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "filterName",
        "wire": "filterName",
      },
    ],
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
    ],
  },
  "deploy": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}/deploy",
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
    ],
  },
  "firewallPolicyIdpsSignaturesOverridesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}/signatureOverrides",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "firewallPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "firewallPolicyName": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties.threatIntelWhitelist",
        "2020-04-01",
        null,
      ],
      [
        "properties.threatIntelWhitelist.ipAddresses",
        "2020-04-01",
        null,
      ],
      [
        "properties.threatIntelWhitelist.fqdns",
        "2020-04-01",
        null,
      ],
      [
        "properties.insights",
        "2020-11-01",
        null,
      ],
      [
        "properties.insights.isEnabled",
        "2020-11-01",
        null,
      ],
      [
        "properties.insights.retentionDays",
        "2020-11-01",
        null,
      ],
      [
        "properties.insights.logAnalyticsResources",
        "2020-11-01",
        null,
      ],
      [
        "properties.insights.logAnalyticsResources.workspaces",
        "2020-11-01",
        null,
      ],
      [
        "properties.insights.logAnalyticsResources.workspaces[].region",
        "2020-11-01",
        null,
      ],
      [
        "properties.insights.logAnalyticsResources.workspaces[].workspaceId",
        "2020-11-01",
        null,
      ],
      [
        "properties.insights.logAnalyticsResources.workspaces[].workspaceId.id",
        "2020-11-01",
        null,
      ],
      [
        "properties.insights.logAnalyticsResources.defaultWorkspaceId",
        "2020-11-01",
        null,
      ],
      [
        "properties.insights.logAnalyticsResources.defaultWorkspaceId.id",
        "2020-11-01",
        null,
      ],
      [
        "properties.snat",
        "2020-11-01",
        null,
      ],
      [
        "properties.snat.privateRanges",
        "2020-11-01",
        null,
      ],
      [
        "properties.snat.autoLearnPrivateRanges",
        "2022-01-01",
        null,
      ],
      [
        "properties.sql",
        "2021-03-01",
        null,
      ],
      [
        "properties.sql.allowSqlRedirect",
        "2021-03-01",
        null,
      ],
      [
        "properties.dnsSettings",
        "2020-05-01",
        null,
      ],
      [
        "properties.dnsSettings.servers",
        "2020-05-01",
        null,
      ],
      [
        "properties.dnsSettings.enableProxy",
        "2020-05-01",
        null,
      ],
      [
        "properties.dnsSettings.requireProxyForNetworkRules",
        "2020-05-01",
        null,
      ],
      [
        "properties.explicitProxy",
        "2022-01-01",
        null,
      ],
      [
        "properties.explicitProxy.enableExplicitProxy",
        "2022-01-01",
        null,
      ],
      [
        "properties.explicitProxy.httpPort",
        "2022-01-01",
        null,
      ],
      [
        "properties.explicitProxy.httpsPort",
        "2022-01-01",
        null,
      ],
      [
        "properties.explicitProxy.enablePacFile",
        "2022-01-01",
        null,
      ],
      [
        "properties.explicitProxy.pacFilePort",
        "2022-01-01",
        null,
      ],
      [
        "properties.explicitProxy.pacFile",
        "2022-01-01",
        null,
      ],
      [
        "properties.intrusionDetection",
        "2020-07-01",
        null,
      ],
      [
        "properties.intrusionDetection.mode",
        "2020-07-01",
        null,
      ],
      [
        "properties.intrusionDetection.profile",
        "2023-06-01",
        null,
      ],
      [
        "properties.intrusionDetection.configuration",
        "2020-07-01",
        null,
      ],
      [
        "properties.intrusionDetection.configuration.signatureOverrides",
        "2020-07-01",
        null,
      ],
      [
        "properties.intrusionDetection.configuration.signatureOverrides[].id",
        "2020-07-01",
        null,
      ],
      [
        "properties.intrusionDetection.configuration.signatureOverrides[].mode",
        "2020-07-01",
        null,
      ],
      [
        "properties.intrusionDetection.configuration.bypassTrafficSettings",
        "2020-07-01",
        null,
      ],
      [
        "properties.intrusionDetection.configuration.bypassTrafficSettings[].name",
        "2020-07-01",
        null,
      ],
      [
        "properties.intrusionDetection.configuration.bypassTrafficSettings[].description",
        "2020-07-01",
        null,
      ],
      [
        "properties.intrusionDetection.configuration.bypassTrafficSettings[].protocol",
        "2020-07-01",
        null,
      ],
      [
        "properties.intrusionDetection.configuration.bypassTrafficSettings[].sourceAddresses",
        "2020-07-01",
        null,
      ],
      [
        "properties.intrusionDetection.configuration.bypassTrafficSettings[].destinationAddresses",
        "2020-07-01",
        null,
      ],
      [
        "properties.intrusionDetection.configuration.bypassTrafficSettings[].destinationPorts",
        "2020-07-01",
        null,
      ],
      [
        "properties.intrusionDetection.configuration.bypassTrafficSettings[].sourceIpGroups",
        "2020-07-01",
        null,
      ],
      [
        "properties.intrusionDetection.configuration.bypassTrafficSettings[].destinationIpGroups",
        "2020-07-01",
        null,
      ],
      [
        "properties.intrusionDetection.configuration.privateRanges",
        "2021-08-01",
        null,
      ],
      [
        "properties.transportSecurity",
        "2020-07-01",
        null,
      ],
      [
        "properties.transportSecurity.certificateAuthority",
        "2020-07-01",
        null,
      ],
      [
        "properties.transportSecurity.certificateAuthority.keyVaultSecretId",
        "2020-07-01",
        null,
      ],
      [
        "properties.transportSecurity.certificateAuthority.name",
        "2020-07-01",
        null,
      ],
      [
        "properties.sku",
        "2020-07-01",
        null,
      ],
      [
        "properties.sku.tier",
        "2020-07-01",
        null,
      ],
      [
        "identity",
        "2020-07-01",
        null,
      ],
      [
        "identity.type",
        "2020-07-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2020-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SubResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const FirewallPolicyThreatIntelWhitelistInput = z.object({
  "ipAddresses": z.array(z.string()).describe(
    "List of IP addresses for the ThreatIntel Whitelist.",
  ).nullish(),
  "fqdns": z.array(z.string()).describe(
    "List of FQDNs for the ThreatIntel Whitelist.",
  ).nullish(),
});

const FirewallPolicyLogAnalyticsWorkspaceInput = z.object({
  "region": z.string().describe("Region to configure the Workspace.").nullish(),
  "workspaceId": SubResourceInput.describe(
    "The workspace Id for Firewall Policy Insights.",
  ).nullish(),
});

const FirewallPolicyLogAnalyticsResourcesInput = z.object({
  "workspaces": z.array(FirewallPolicyLogAnalyticsWorkspaceInput).describe(
    "List of workspaces for Firewall Policy Insights.",
  ).nullish(),
  "defaultWorkspaceId": SubResourceInput.describe(
    "The default workspace Id for Firewall Policy Insights.",
  ).nullish(),
});

const FirewallPolicyInsightsInput = z.object({
  "isEnabled": z.boolean().describe(
    "A flag to indicate if the insights are enabled on the policy.",
  ).nullish(),
  "retentionDays": z.number().int().describe(
    "Number of days the insights should be enabled on the policy.",
  ).nullish(),
  "logAnalyticsResources": FirewallPolicyLogAnalyticsResourcesInput.describe(
    "Workspaces needed to configure the Firewall Policy Insights.",
  ).nullish(),
});

const FirewallPolicySnatInput = z.object({
  "privateRanges": z.array(z.string()).describe(
    "List of private IP addresses/IP address ranges to not be SNAT.",
  ).nullish(),
  "autoLearnPrivateRanges": z.string().describe(
    "The operation mode for automatically learning private ranges to not be SNAT Known values: Enabled, Disabled.",
  ).nullish(),
});

const FirewallPolicySQLInput = z.object({
  "allowSqlRedirect": z.boolean().describe(
    "A flag to indicate if SQL Redirect traffic filtering is enabled. Turning on the flag requires no rule using port 11000-11999.",
  ).nullish(),
});

const DnsSettingsInput = z.object({
  "servers": z.array(z.string()).describe("List of Custom DNS Servers.")
    .nullish(),
  "enableProxy": z.boolean().describe(
    "Enable DNS Proxy on Firewalls attached to the Firewall Policy.",
  ).nullish(),
  "requireProxyForNetworkRules": z.boolean().nullable().describe(
    "FQDNs in Network Rules are supported when set to true.",
  ).nullish(),
});

const ExplicitProxyInput = z.object({
  "enableExplicitProxy": z.boolean().nullable().describe(
    "When set to true, explicit proxy mode is enabled.",
  ).nullish(),
  "httpPort": z.number().int().describe(
    "Port number for explicit proxy http protocol, cannot be greater than 64000.",
  ).nullish(),
  "httpsPort": z.number().int().describe(
    "Port number for explicit proxy https protocol, cannot be greater than 64000.",
  ).nullish(),
  "enablePacFile": z.boolean().nullable().describe(
    "When set to true, pac file port and url needs to be provided.",
  ).nullish(),
  "pacFilePort": z.number().int().describe(
    "Port number for firewall to serve PAC file.",
  ).nullish(),
  "pacFile": z.string().describe("SAS URL for PAC file.").nullish(),
});

const FirewallPolicyIntrusionDetectionSignatureSpecificationInput = z.object({
  "id": z.string().describe("Signature id.").nullish(),
  "mode": z.string().describe(
    "The signature state. Known values: Off, Alert, Deny.",
  ).nullish(),
});

const FirewallPolicyIntrusionDetectionBypassTrafficSpecificationsInput = z
  .object({
    "name": z.string().describe("Name of the bypass traffic rule.").nullish(),
    "description": z.string().describe(
      "Description of the bypass traffic rule.",
    ).nullish(),
    "protocol": z.string().describe(
      "The rule bypass protocol. Known values: TCP, UDP, ICMP, ANY.",
    ).nullish(),
    "sourceAddresses": z.array(z.string()).describe(
      "List of source IP addresses or ranges for this rule.",
    ).nullish(),
    "destinationAddresses": z.array(z.string()).describe(
      "List of destination IP addresses or ranges for this rule.",
    ).nullish(),
    "destinationPorts": z.array(z.string()).describe(
      "List of destination ports or ranges.",
    ).nullish(),
    "sourceIpGroups": z.array(z.string()).describe(
      "List of source IpGroups for this rule.",
    ).nullish(),
    "destinationIpGroups": z.array(z.string()).describe(
      "List of destination IpGroups for this rule.",
    ).nullish(),
  });

const FirewallPolicyIntrusionDetectionConfigurationInput = z.object({
  "signatureOverrides": z.array(
    FirewallPolicyIntrusionDetectionSignatureSpecificationInput,
  ).describe("List of specific signatures states.").nullish(),
  "bypassTrafficSettings": z.array(
    FirewallPolicyIntrusionDetectionBypassTrafficSpecificationsInput,
  ).describe("List of rules for traffic to bypass.").nullish(),
  "privateRanges": z.array(z.string()).describe(
    "IDPS Private IP address ranges are used to identify traffic direction (i.e. inbound, outbound, etc.). By default, only ranges defined by IANA RFC 1918 are considered private IP addresses. To modify default ranges, specify your Private IP address ranges with this property",
  ).nullish(),
});

const FirewallPolicyIntrusionDetectionInput = z.object({
  "mode": z.string().describe(
    "Intrusion detection general state. When attached to a parent policy, the firewall's effective IDPS mode is the stricter mode of the two. Known values: Off, Alert, Deny.",
  ).nullish(),
  "profile": z.string().describe(
    "IDPS profile name. When attached to a parent policy, the firewall's effective profile is the profile name of the parent policy. Known values: Off, Emerging, Core, Extended.",
  ).nullish(),
  "configuration": FirewallPolicyIntrusionDetectionConfigurationInput.describe(
    "Intrusion detection configuration properties.",
  ).nullish(),
});

const FirewallPolicyCertificateAuthorityInput = z.object({
  "keyVaultSecretId": z.string().describe(
    "Secret Id of (base-64 encoded unencrypted pfx) 'Secret' or 'Certificate' object stored in KeyVault.",
  ).nullish(),
  "name": z.string().describe("Name of the CA certificate.").nullish(),
});

const FirewallPolicyTransportSecurityInput = z.object({
  "certificateAuthority": FirewallPolicyCertificateAuthorityInput.describe(
    "The CA used for intermediate CA generation.",
  ).nullish(),
});

const FirewallPolicySkuInput = z.object({
  "tier": z.string().describe(
    "Tier of Firewall Policy. Known values: Standard, Premium, Basic.",
  ).nullish(),
});

const FirewallPolicyPropertiesFormatInput = z.object({
  "basePolicy": SubResourceInput.describe(
    "The parent firewall policy from which rules are inherited.",
  ).nullish(),
  "threatIntelMode": z.string().describe(
    "The operation mode for Threat Intelligence. Known values: Alert, Deny, Off.",
  ).nullish(),
  "threatIntelWhitelist": FirewallPolicyThreatIntelWhitelistInput.describe(
    "ThreatIntel Whitelist for Firewall Policy.",
  ).nullish(),
  "insights": FirewallPolicyInsightsInput.describe(
    "Insights on Firewall Policy.",
  ).nullish(),
  "snat": FirewallPolicySnatInput.describe(
    "The private IP addresses/IP ranges to which traffic will not be SNAT.",
  ).nullish(),
  "sql": FirewallPolicySQLInput.describe("SQL Settings definition.").nullish(),
  "dnsSettings": DnsSettingsInput.describe("DNS Proxy Settings definition.")
    .nullish(),
  "explicitProxy": ExplicitProxyInput.describe(
    "Explicit Proxy Settings definition.",
  ).nullish(),
  "intrusionDetection": FirewallPolicyIntrusionDetectionInput.describe(
    "The configuration for Intrusion detection.",
  ).nullish(),
  "transportSecurity": FirewallPolicyTransportSecurityInput.describe(
    "TLS Configuration definition.",
  ).nullish(),
  "sku": FirewallPolicySkuInput.describe("The Firewall Policy SKU.").nullish(),
});

const Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesInput =
  z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe(
    "The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesInput
      .nullable(),
  ).describe(
    "The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const FirewallPolicyThreatIntelWhitelistCreate: z.ZodType = z.object({
  "ipAddresses": z.array(z.string()).nullish(),
  "fqdns": z.array(z.string()).nullish(),
});

const FirewallPolicyLogAnalyticsWorkspaceCreate: z.ZodType = z.object({
  "region": z.string().nullish(),
  "workspaceId": SubResourceCreate.nullish(),
});

const FirewallPolicyLogAnalyticsResourcesCreate: z.ZodType = z.object({
  "workspaces": z.array(FirewallPolicyLogAnalyticsWorkspaceCreate).nullish(),
  "defaultWorkspaceId": SubResourceCreate.nullish(),
});

const FirewallPolicyInsightsCreate: z.ZodType = z.object({
  "isEnabled": z.boolean().nullish(),
  "retentionDays": z.number().int().nullish(),
  "logAnalyticsResources": FirewallPolicyLogAnalyticsResourcesCreate.nullish(),
});

const FirewallPolicySnatCreate: z.ZodType = z.object({
  "privateRanges": z.array(z.string()).nullish(),
  "autoLearnPrivateRanges": z.string().nullish(),
});

const FirewallPolicySQLCreate: z.ZodType = z.object({
  "allowSqlRedirect": z.boolean().nullish(),
});

const DnsSettingsCreate: z.ZodType = z.object({
  "servers": z.array(z.string()).nullish(),
  "enableProxy": z.boolean().nullish(),
  "requireProxyForNetworkRules": z.boolean().nullable().nullish(),
});

const ExplicitProxyCreate: z.ZodType = z.object({
  "enableExplicitProxy": z.boolean().nullable().nullish(),
  "httpPort": z.number().int().nullish(),
  "httpsPort": z.number().int().nullish(),
  "enablePacFile": z.boolean().nullable().nullish(),
  "pacFilePort": z.number().int().nullish(),
  "pacFile": z.string().nullish(),
});

const FirewallPolicyIntrusionDetectionSignatureSpecificationCreate: z.ZodType =
  z.object({
    "id": z.string().nullish(),
    "mode": z.string().nullish(),
  });

const FirewallPolicyIntrusionDetectionBypassTrafficSpecificationsCreate:
  z.ZodType = z.object({
    "name": z.string().nullish(),
    "description": z.string().nullish(),
    "protocol": z.string().nullish(),
    "sourceAddresses": z.array(z.string()).nullish(),
    "destinationAddresses": z.array(z.string()).nullish(),
    "destinationPorts": z.array(z.string()).nullish(),
    "sourceIpGroups": z.array(z.string()).nullish(),
    "destinationIpGroups": z.array(z.string()).nullish(),
  });

const FirewallPolicyIntrusionDetectionConfigurationCreate: z.ZodType = z.object(
  {
    "signatureOverrides": z.array(
      FirewallPolicyIntrusionDetectionSignatureSpecificationCreate,
    ).nullish(),
    "bypassTrafficSettings": z.array(
      FirewallPolicyIntrusionDetectionBypassTrafficSpecificationsCreate,
    ).nullish(),
    "privateRanges": z.array(z.string()).nullish(),
  },
);

const FirewallPolicyIntrusionDetectionCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "profile": z.string().nullish(),
  "configuration": FirewallPolicyIntrusionDetectionConfigurationCreate
    .nullish(),
});

const FirewallPolicyCertificateAuthorityCreate: z.ZodType = z.object({
  "keyVaultSecretId": z.string().nullish(),
  "name": z.string().nullish(),
});

const FirewallPolicyTransportSecurityCreate: z.ZodType = z.object({
  "certificateAuthority": FirewallPolicyCertificateAuthorityCreate.nullish(),
});

const FirewallPolicySkuCreate: z.ZodType = z.object({
  "tier": z.string().nullish(),
});

const FirewallPolicyPropertiesFormatCreate: z.ZodType = z.object({
  "basePolicy": SubResourceCreate.nullish(),
  "threatIntelMode": z.string().nullish(),
  "threatIntelWhitelist": FirewallPolicyThreatIntelWhitelistCreate.nullish(),
  "insights": FirewallPolicyInsightsCreate.nullish(),
  "snat": FirewallPolicySnatCreate.nullish(),
  "sql": FirewallPolicySQLCreate.nullish(),
  "dnsSettings": DnsSettingsCreate.nullish(),
  "explicitProxy": ExplicitProxyCreate.nullish(),
  "intrusionDetection": FirewallPolicyIntrusionDetectionCreate.nullish(),
  "transportSecurity": FirewallPolicyTransportSecurityCreate.nullish(),
  "sku": FirewallPolicySkuCreate.nullish(),
});

const Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesCreate:
  z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesCreate
      .nullable(),
  ).nullish(),
});

const FilterItemsInput = z.object({
  "field": z.string().describe("The name of the field we would like to filter")
    .nullish(),
  "values": z.array(z.string()).describe(
    "List of values to filter the current field by",
  ).nullish(),
});

const OrderByInput = z.object({
  "field": z.string().describe("Describes the actual column name to sort by")
    .nullish(),
  "order": z.string().describe(
    "Describes if results should be in ascending/descending order Known values: Ascending, Descending.",
  ).nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const FirewallPolicyThreatIntelWhitelist = z.looseObject({
  "ipAddresses": z.array(z.string()).describe(
    "List of IP addresses for the ThreatIntel Whitelist.",
  ).nullish(),
  "fqdns": z.array(z.string()).describe(
    "List of FQDNs for the ThreatIntel Whitelist.",
  ).nullish(),
});

const FirewallPolicyLogAnalyticsWorkspace = z.looseObject({
  "region": z.string().describe("Region to configure the Workspace.").nullish(),
  "workspaceId": SubResource.describe(
    "The workspace Id for Firewall Policy Insights.",
  ).nullish(),
});

const FirewallPolicyLogAnalyticsResources = z.looseObject({
  "workspaces": z.array(FirewallPolicyLogAnalyticsWorkspace).describe(
    "List of workspaces for Firewall Policy Insights.",
  ).nullish(),
  "defaultWorkspaceId": SubResource.describe(
    "The default workspace Id for Firewall Policy Insights.",
  ).nullish(),
});

const FirewallPolicyInsights = z.looseObject({
  "isEnabled": z.boolean().describe(
    "A flag to indicate if the insights are enabled on the policy.",
  ).nullish(),
  "retentionDays": z.number().int().describe(
    "Number of days the insights should be enabled on the policy.",
  ).nullish(),
  "logAnalyticsResources": FirewallPolicyLogAnalyticsResources.describe(
    "Workspaces needed to configure the Firewall Policy Insights.",
  ).nullish(),
});

const FirewallPolicySnat = z.looseObject({
  "privateRanges": z.array(z.string()).describe(
    "List of private IP addresses/IP address ranges to not be SNAT.",
  ).nullish(),
  "autoLearnPrivateRanges": z.string().describe(
    "The operation mode for automatically learning private ranges to not be SNAT",
  ).nullish(),
});

const FirewallPolicySQL = z.looseObject({
  "allowSqlRedirect": z.boolean().describe(
    "A flag to indicate if SQL Redirect traffic filtering is enabled. Turning on the flag requires no rule using port 11000-11999.",
  ).nullish(),
});

const DnsSettings = z.looseObject({
  "servers": z.array(z.string()).describe("List of Custom DNS Servers.")
    .nullish(),
  "enableProxy": z.boolean().describe(
    "Enable DNS Proxy on Firewalls attached to the Firewall Policy.",
  ).nullish(),
  "requireProxyForNetworkRules": z.boolean().nullable().describe(
    "FQDNs in Network Rules are supported when set to true.",
  ).nullish(),
});

const ExplicitProxy = z.looseObject({
  "enableExplicitProxy": z.boolean().nullable().describe(
    "When set to true, explicit proxy mode is enabled.",
  ).nullish(),
  "httpPort": z.number().int().describe(
    "Port number for explicit proxy http protocol, cannot be greater than 64000.",
  ).nullish(),
  "httpsPort": z.number().int().describe(
    "Port number for explicit proxy https protocol, cannot be greater than 64000.",
  ).nullish(),
  "enablePacFile": z.boolean().nullable().describe(
    "When set to true, pac file port and url needs to be provided.",
  ).nullish(),
  "pacFilePort": z.number().int().describe(
    "Port number for firewall to serve PAC file.",
  ).nullish(),
  "pacFile": z.string().describe("SAS URL for PAC file.").nullish(),
});

const FirewallPolicyIntrusionDetectionSignatureSpecification = z.looseObject({
  "id": z.string().describe("Signature id.").nullish(),
  "mode": z.string().describe("The signature state.").nullish(),
});

const FirewallPolicyIntrusionDetectionBypassTrafficSpecifications = z
  .looseObject({
    "name": z.string().describe("Name of the bypass traffic rule.").nullish(),
    "description": z.string().describe(
      "Description of the bypass traffic rule.",
    ).nullish(),
    "protocol": z.string().describe("The rule bypass protocol.").nullish(),
    "sourceAddresses": z.array(z.string()).describe(
      "List of source IP addresses or ranges for this rule.",
    ).nullish(),
    "destinationAddresses": z.array(z.string()).describe(
      "List of destination IP addresses or ranges for this rule.",
    ).nullish(),
    "destinationPorts": z.array(z.string()).describe(
      "List of destination ports or ranges.",
    ).nullish(),
    "sourceIpGroups": z.array(z.string()).describe(
      "List of source IpGroups for this rule.",
    ).nullish(),
    "destinationIpGroups": z.array(z.string()).describe(
      "List of destination IpGroups for this rule.",
    ).nullish(),
  });

const FirewallPolicyIntrusionDetectionConfiguration = z.looseObject({
  "signatureOverrides": z.array(
    FirewallPolicyIntrusionDetectionSignatureSpecification,
  ).describe("List of specific signatures states.").nullish(),
  "bypassTrafficSettings": z.array(
    FirewallPolicyIntrusionDetectionBypassTrafficSpecifications,
  ).describe("List of rules for traffic to bypass.").nullish(),
  "privateRanges": z.array(z.string()).describe(
    "IDPS Private IP address ranges are used to identify traffic direction (i.e. inbound, outbound, etc.). By default, only ranges defined by IANA RFC 1918 are considered private IP addresses. To modify default ranges, specify your Private IP address ranges with this property",
  ).nullish(),
});

const FirewallPolicyIntrusionDetection = z.looseObject({
  "mode": z.string().describe(
    "Intrusion detection general state. When attached to a parent policy, the firewall's effective IDPS mode is the stricter mode of the two.",
  ).nullish(),
  "profile": z.string().describe(
    "IDPS profile name. When attached to a parent policy, the firewall's effective profile is the profile name of the parent policy.",
  ).nullish(),
  "configuration": FirewallPolicyIntrusionDetectionConfiguration.describe(
    "Intrusion detection configuration properties.",
  ).nullish(),
});

const FirewallPolicyCertificateAuthority = z.looseObject({
  "keyVaultSecretId": z.string().describe(
    "Secret Id of (base-64 encoded unencrypted pfx) 'Secret' or 'Certificate' object stored in KeyVault.",
  ).nullish(),
  "name": z.string().describe("Name of the CA certificate.").nullish(),
});

const FirewallPolicyTransportSecurity = z.looseObject({
  "certificateAuthority": FirewallPolicyCertificateAuthority.describe(
    "The CA used for intermediate CA generation.",
  ).nullish(),
});

const FirewallPolicySku = z.looseObject({
  "tier": z.string().describe("Tier of Firewall Policy.").nullish(),
});

const FirewallPolicyPropertiesFormat = z.looseObject({
  "size": z.string().describe(
    "A read-only string that represents the size of the FirewallPolicyPropertiesFormat in MB. (ex 0.5MB)",
  ).nullish(),
  "ruleCollectionGroups": z.array(SubResource).describe(
    "List of references to FirewallPolicyRuleCollectionGroups.",
  ).nullish(),
  "kubeSelectorGroups": z.array(SubResource).describe(
    "List of references to FirewallPolicyKubeSelectorGroups.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the firewall policy resource.",
  ).nullish(),
  "basePolicy": SubResource.describe(
    "The parent firewall policy from which rules are inherited.",
  ).nullish(),
  "firewalls": z.array(SubResource).describe(
    "List of references to Azure Firewalls that this Firewall Policy is associated with.",
  ).nullish(),
  "childPolicies": z.array(SubResource).describe(
    "List of references to Child Firewall Policies.",
  ).nullish(),
  "threatIntelMode": z.string().describe(
    "The operation mode for Threat Intelligence.",
  ).nullish(),
  "threatIntelWhitelist": FirewallPolicyThreatIntelWhitelist.describe(
    "ThreatIntel Whitelist for Firewall Policy.",
  ).nullish(),
  "insights": FirewallPolicyInsights.describe("Insights on Firewall Policy.")
    .nullish(),
  "snat": FirewallPolicySnat.describe(
    "The private IP addresses/IP ranges to which traffic will not be SNAT.",
  ).nullish(),
  "sql": FirewallPolicySQL.describe("SQL Settings definition.").nullish(),
  "dnsSettings": DnsSettings.describe("DNS Proxy Settings definition.")
    .nullish(),
  "explicitProxy": ExplicitProxy.describe("Explicit Proxy Settings definition.")
    .nullish(),
  "intrusionDetection": FirewallPolicyIntrusionDetection.describe(
    "The configuration for Intrusion detection.",
  ).nullish(),
  "transportSecurity": FirewallPolicyTransportSecurity.describe(
    "TLS Configuration definition.",
  ).nullish(),
  "sku": FirewallPolicySku.describe("The Firewall Policy SKU.").nullish(),
  "afcManaged": z.boolean().describe(
    "Indicates that the Firewall Policy is managed by AFC (Azure Firewall for Containers). When set, the policy is treated as read-only for callers that do not supply the AFC-managed sync marker on write operations.",
  ).nullish(),
});

const Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalproperties =
  z.looseObject({
    "principalId": z.string().describe(
      "The principal id of user assigned identity.",
    ).nullish(),
    "clientId": z.string().describe("The client id of user assigned identity.")
      .nullish(),
  });

const ManagedServiceIdentity = z.looseObject({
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

const FirewallPolicy = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the Firewall Policy.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": FirewallPolicyPropertiesFormat.describe(
    "Properties of the firewall policy.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The identity of the firewall policy.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": FirewallPolicyPropertiesFormatCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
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
    "Name of the firewall-policy (path parameter firewallPolicyName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": FirewallPolicyPropertiesFormatInput.describe(
    "Properties of the firewall policy.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The identity of the firewall policy.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/firewallPolicies. Registered at `@swamp/azure/network/firewall-policy`. */
export const model = {
  type: "@swamp/azure/network/firewall-policy",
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
      description: "Methods added: firewallPolicyIdpsSignaturesOverridesList",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
      description: "Microsoft.Network/firewallPolicies as last read from Azure",
      schema: FirewallPolicy,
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
      description: "A firewall-policy found by list, named from its ARM ID",
      schema: FirewallPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the firewall-policy, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "afcManagedSync": z.boolean().describe(
          "Indicates that the write originates from AFC (Azure Firewall for Containers) and is permitted to modify an AFC-managed Firewall Policy.",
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
      description: "Gets the specified Firewall Policy.",
      arguments: z.object({
        "$expand": z.string().describe("Expands referenced resources.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the firewall-policy is gone.",
      arguments: z.object({
        "$expand": z.string().describe("Expands referenced resources.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates tags of a Azure Firewall Policy resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified Firewall Policy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List firewall-policy resources; each is stored as an item named from its ARM ID. Operations: list, listAll.",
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
    "firewallPolicyIdpsSignaturesList": {
      description:
        "Retrieves the current status of IDPS signatures for the relevant policy. Maximal amount of returned signatures is 1000.",
      arguments: z.object({
        "filters": z.array(FilterItemsInput).describe(
          "Contain all filters names and values",
        ).nullish(),
        "search": z.string().describe("Search term in all columns").nullish(),
        "orderBy": OrderByInput.describe("Column to sort response by")
          .nullish(),
        "resultsPerPage": z.number().int().describe(
          "The number of the results to return in each page",
        ).nullish(),
        "skip": z.number().int().describe(
          "The number of records matching the filter to skip",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["firewallPolicyIdpsSignaturesList"],
          "firewallPolicyIdpsSignaturesList",
          args,
          true,
        ),
    },
    "firewallPolicyIdpsSignaturesFilterValuesList": {
      description:
        "Retrieves the current filter values for the signatures overrides",
      arguments: z.object({
        "filterName": z.string().describe(
          "Describes the name of the column which values will be returned",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["firewallPolicyIdpsSignaturesFilterValuesList"],
          "firewallPolicyIdpsSignaturesFilterValuesList",
          args,
          true,
        ),
    },
    "deploy": {
      description:
        "Deploys the firewall policy draft and child rule collection group drafts.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["deploy"], "deploy", args, true),
    },
    "firewallPolicyIdpsSignaturesOverridesList": {
      description:
        "Returns all signatures overrides objects for a specific policy as a list containing a single value.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["firewallPolicyIdpsSignaturesOverridesList"],
          "firewallPolicyIdpsSignaturesOverridesList",
          args,
          false,
        ),
    },
  },
};
