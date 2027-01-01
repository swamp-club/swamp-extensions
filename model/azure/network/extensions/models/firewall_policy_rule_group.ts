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

// Auto-generated extension model for @swamp/azure/network/firewall-policy-rule-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/firewallPolicies/ruleGroups.
 *
 * Gets the specified FirewallPolicyRuleGroup.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}/ruleGroups/{ruleGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}/ruleGroups/{ruleGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}/ruleGroups/{ruleGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}/ruleGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "firewallPolicies/ruleGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}/ruleGroups/{ruleGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "firewallPolicyName": "firewallPolicyName",
      "ruleGroupName": "name",
    },
    "knownApiVersions": [
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const FirewallPolicyRuleInput = z.looseObject({
  "ruleType": z.string().describe(
    "The type of the rule. Known values: FirewallPolicyNatRule, FirewallPolicyFilterRule.",
  ),
  "name": z.string().describe("The name of the rule.").nullish(),
  "priority": z.number().int().describe(
    "Priority of the Firewall Policy Rule resource.",
  ).nullish(),
});

const FirewallPolicyRuleGroupPropertiesInput = z.object({
  "priority": z.number().int().describe(
    "Priority of the Firewall Policy Rule Group resource.",
  ).nullish(),
  "rules": z.array(FirewallPolicyRuleInput).describe(
    "Group of Firewall Policy rules.",
  ).nullish(),
});

const FirewallPolicyNatRuleActionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const FirewallPolicyRuleConditionApplicationProtocolCreate: z.ZodType = z
  .object({
    "protocolType": z.string().nullish(),
    "port": z.number().int().nullish(),
  });

const ApplicationRuleConditionCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "ruleConditionType": z.literal("ApplicationRuleCondition"),
  "sourceAddresses": z.array(z.string()).nullish(),
  "destinationAddresses": z.array(z.string()).nullish(),
  "protocols": z.array(FirewallPolicyRuleConditionApplicationProtocolCreate)
    .nullish(),
  "targetFqdns": z.array(z.string()).nullish(),
  "fqdnTags": z.array(z.string()).nullish(),
  "sourceIpGroups": z.array(z.string()).nullish(),
});

const NatRuleConditionCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "ruleConditionType": z.literal("NatRuleCondition"),
  "ipProtocols": z.array(z.string()).nullish(),
  "sourceAddresses": z.array(z.string()).nullish(),
  "destinationAddresses": z.array(z.string()).nullish(),
  "destinationPorts": z.array(z.string()).nullish(),
  "sourceIpGroups": z.array(z.string()).nullish(),
});

const NetworkRuleConditionCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "ruleConditionType": z.literal("NetworkRuleCondition"),
  "ipProtocols": z.array(z.string()).nullish(),
  "sourceAddresses": z.array(z.string()).nullish(),
  "destinationAddresses": z.array(z.string()).nullish(),
  "destinationPorts": z.array(z.string()).nullish(),
  "sourceIpGroups": z.array(z.string()).nullish(),
  "destinationIpGroups": z.array(z.string()).nullish(),
});

const FirewallPolicyRuleConditionCreate: z.ZodType = z.union([
  ApplicationRuleConditionCreate,
  NatRuleConditionCreate,
  NetworkRuleConditionCreate,
  z.object({
    "name": z.string().nullish(),
    "description": z.string().nullish(),
    "ruleConditionType": z.string().nullish(),
  }),
]);

const FirewallPolicyNatRuleCreate: z.ZodType = z.looseObject({
  "ruleType": z.literal("FirewallPolicyNatRule"),
  "name": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "action": FirewallPolicyNatRuleActionCreate.nullish(),
  "translatedAddress": z.string().nullish(),
  "translatedPort": z.string().nullish(),
  "ruleCondition": FirewallPolicyRuleConditionCreate.nullish(),
});

const FirewallPolicyFilterRuleActionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const FirewallPolicyFilterRuleCreate: z.ZodType = z.looseObject({
  "ruleType": z.literal("FirewallPolicyFilterRule"),
  "name": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "action": FirewallPolicyFilterRuleActionCreate.nullish(),
  "ruleConditions": z.array(FirewallPolicyRuleConditionCreate).nullish(),
});

const FirewallPolicyRuleCreate: z.ZodType = z.union([
  FirewallPolicyNatRuleCreate,
  FirewallPolicyFilterRuleCreate,
  z.object({
    "ruleType": z.string().nullish(),
    "name": z.string().nullish(),
    "priority": z.number().int().nullish(),
  }),
]);

const FirewallPolicyRuleGroupPropertiesCreate: z.ZodType = z.object({
  "priority": z.number().int().nullish(),
  "rules": z.array(FirewallPolicyRuleCreate).nullish(),
});

const FirewallPolicyRule = z.looseObject({
  "ruleType": z.string().describe("The type of the rule.").nullish(),
  "name": z.string().describe("The name of the rule.").nullish(),
  "priority": z.number().int().describe(
    "Priority of the Firewall Policy Rule resource.",
  ).nullish(),
});

const FirewallPolicyRuleGroupProperties = z.looseObject({
  "priority": z.number().int().describe(
    "Priority of the Firewall Policy Rule Group resource.",
  ).nullish(),
  "rules": z.array(FirewallPolicyRule).describe(
    "Group of Firewall Policy rules.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the firewall policy rule group resource.",
  ).nullish(),
});

const FirewallPolicyRuleGroup = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": FirewallPolicyRuleGroupProperties.describe(
    "The properties of the firewall policy rule group.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Rule Group type.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": FirewallPolicyRuleGroupPropertiesCreate.nullish(),
  "name": z.string().nullish(),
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
  "firewallPolicyName": z.string().describe(
    "Path parameter firewallPolicyName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the firewall-policy-rule-group (path parameter ruleGroupName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": FirewallPolicyRuleGroupPropertiesInput.describe(
    "The properties of the firewall policy rule group.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/firewallPolicies/ruleGroups. Registered at `@swamp/azure/network/firewall-policy-rule-group`. */
export const model = {
  type: "@swamp/azure/network/firewall-policy-rule-group",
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
        "Microsoft.Network/firewallPolicies/ruleGroups as last read from Azure",
      schema: FirewallPolicyRuleGroup,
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
        "A firewall-policy-rule-group found by list, named from its ARM ID",
      schema: FirewallPolicyRuleGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the firewall-policy-rule-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified FirewallPolicyRuleGroup.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the firewall-policy-rule-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the specified FirewallPolicyRuleGroup.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List firewall-policy-rule-group resources; each is stored as an item named from its ARM ID. Operations: list.",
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
