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

// Auto-generated extension model for @swamp/azure/network/location-application-gateway-waf-dynamic-manifest
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/locations/applicationGatewayWafDynamicManifests.
 *
 * Response for ApplicationGatewayWafDynamicManifest API service call.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/applicationGatewayWafDynamicManifests/dafault",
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
    ],
  },
  "list:applicationGatewayWafDynamicManifestsGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/applicationGatewayWafDynamicManifests",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "locations/applicationGatewayWafDynamicManifests",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/applicationGatewayWafDynamicManifests/dafault",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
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
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DefaultRuleSetPropertyFormat = z.looseObject({
  "ruleSetType": z.string().describe(
    "The type of the web application firewall rule set.",
  ).nullish(),
  "ruleSetVersion": z.string().describe(
    "The version of the web application firewall rule set type.",
  ).nullish(),
  "displayName": z.string().describe(
    "Human-readable display name for the managed rule set version (e.g., 'Default Ruleset 2.2 (Latest, Recommended)').",
  ).nullish(),
});

const ApplicationGatewayFirewallRule = z.looseObject({
  "ruleId": z.number().int().describe(
    "The identifier of the web application firewall rule.",
  ).nullish(),
  "ruleIdString": z.string().describe(
    "The string representation of the web application firewall rule identifier.",
  ).nullish(),
  "state": z.string().describe(
    "The string representation of the web application firewall rule state.",
  ).nullish(),
  "action": z.string().describe(
    "The string representation of the web application firewall rule action.",
  ).nullish(),
  "sensitivity": z.string().describe(
    "The string representation of the web application firewall rule sensitivity.",
  ).nullish(),
  "paranoiaLevel": z.string().describe(
    "OWASP CRS paranoia level of a managed rule. Applicable only for DRS and OWASP rules.",
  ).nullish(),
  "description": z.string().describe(
    "The description of the web application firewall rule.",
  ).nullish(),
});

const ApplicationGatewayFirewallRuleGroup = z.looseObject({
  "ruleGroupName": z.string().describe(
    "The name of the web application firewall rule group.",
  ).nullish(),
  "description": z.string().describe(
    "The description of the web application firewall rule group.",
  ).nullish(),
  "rules": z.array(ApplicationGatewayFirewallRule).describe(
    "The rules of the web application firewall rule group.",
  ).nullish(),
});

const ApplicationGatewayFirewallManifestRuleSet = z.looseObject({
  "ruleSetType": z.string().describe(
    "The type of the web application firewall rule set.",
  ).nullish(),
  "ruleSetVersion": z.string().describe(
    "The version of the web application firewall rule set type.",
  ).nullish(),
  "status": z.string().describe("The rule set status").nullish(),
  "displayName": z.string().describe(
    "Human-readable display name for the managed rule set version (e.g., 'Default Ruleset 2.2 (Latest, Recommended)').",
  ).nullish(),
  "tiers": z.array(z.string()).describe(
    "Tier of an application gateway that support the rule set.",
  ).nullish(),
  "ruleGroups": z.array(ApplicationGatewayFirewallRuleGroup).describe(
    "The rule groups of the web application firewall rule set.",
  ).nullish(),
});

const ApplicationGatewayWafDynamicManifestPropertiesResult = z.looseObject({
  "defaultRuleSet": DefaultRuleSetPropertyFormat.describe(
    "The default ruleset.",
  ).nullish(),
  "availableRuleSets": z.array(ApplicationGatewayFirewallManifestRuleSet)
    .describe("The available rulesets.").nullish(),
});

const ApplicationGatewayWafDynamicManifestResult = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": ApplicationGatewayWafDynamicManifestPropertiesResult.describe(
    "Properties of the ApplicationGatewayWafDynamicManifest .",
  ).nullish(),
});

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
  "location": z.string().describe("Path parameter location.").optional(),
});

/** Swamp extension model for Microsoft.Network/locations/applicationGatewayWafDynamicManifests. Registered at `@swamp/azure/network/location-application-gateway-waf-dynamic-manifest`. */
export const model = {
  type:
    "@swamp/azure/network/location-application-gateway-waf-dynamic-manifest",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location",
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
        "Microsoft.Network/locations/applicationGatewayWafDynamicManifests as last read from Azure",
      schema: ApplicationGatewayWafDynamicManifestResult,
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
        "A location-application-gateway-waf-dynamic-manifest found by list, named from its ARM ID",
      schema: ApplicationGatewayWafDynamicManifestResult,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets the regional application gateway waf manifest.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-application-gateway-waf-dynamic-manifest is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-application-gateway-waf-dynamic-manifest resources; each is stored as an item named from its ARM ID. Operations: applicationGatewayWafDynamicManifestsGet.",
      arguments: z.object({
        listOperation: z.enum(["applicationGatewayWafDynamicManifestsGet"])
          .default("applicationGatewayWafDynamicManifestsGet")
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
