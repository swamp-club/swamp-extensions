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

// Auto-generated extension model for @swamp/azure/network/firewall-policy-rule-collection-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/firewallPolicies/ruleCollectionGroups.
 *
 * Rule Collection Group resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}/ruleCollectionGroups/{ruleCollectionGroupName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}/ruleCollectionGroups/{ruleCollectionGroupName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}/ruleCollectionGroups/{ruleCollectionGroupName}",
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}/ruleCollectionGroups",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "firewallPolicies/ruleCollectionGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}/ruleCollectionGroups/{ruleCollectionGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "firewallPolicyName": "firewallPolicyName",
      "ruleCollectionGroupName": "name",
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
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const FirewallPolicyRuleCollectionInput = z.looseObject({
  "ruleCollectionType": z.string().describe(
    "The type of the rule collection. Known values: FirewallPolicyNatRuleCollection, FirewallPolicyFilterRuleCollection.",
  ),
  "name": z.string().describe("The name of the rule collection.").nullish(),
  "priority": z.number().int().describe(
    "Priority of the Firewall Policy Rule Collection resource.",
  ).nullish(),
});

const FirewallPolicyRuleCollectionGroupPropertiesInput = z.object({
  "priority": z.number().int().describe(
    "Priority of the Firewall Policy Rule Collection Group resource.",
  ).nullish(),
  "ruleCollections": z.array(FirewallPolicyRuleCollectionInput).describe(
    "Group of Firewall Policy rule collections.",
  ).nullish(),
});

const FirewallPolicyNatRuleCollectionActionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const FirewallPolicyRuleApplicationProtocolCreate: z.ZodType = z.object({
  "protocolType": z.string().nullish(),
  "port": z.number().int().nullish(),
});

const FirewallPolicyHttpHeaderToInsertCreate: z.ZodType = z.object({
  "headerName": z.string().nullish(),
  "headerValue": z.string().nullish(),
});

const ApplicationRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "ruleType": z.literal("ApplicationRule"),
  "sourceAddresses": z.array(z.string()).nullish(),
  "destinationAddresses": z.array(z.string()).nullish(),
  "protocols": z.array(FirewallPolicyRuleApplicationProtocolCreate).nullish(),
  "targetFqdns": z.array(z.string()).nullish(),
  "targetUrls": z.array(z.string()).nullish(),
  "fqdnTags": z.array(z.string()).nullish(),
  "sourceIpGroups": z.array(z.string()).nullish(),
  "sourceKubeSelectorGroups": z.array(z.string()).nullish(),
  "terminateTLS": z.boolean().nullish(),
  "webCategories": z.array(z.string()).nullish(),
  "httpHeadersToInsert": z.array(FirewallPolicyHttpHeaderToInsertCreate)
    .nullish(),
});

const NatRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "ruleType": z.literal("NatRule"),
  "ipProtocols": z.array(z.string()).nullish(),
  "sourceAddresses": z.array(z.string()).nullish(),
  "destinationAddresses": z.array(z.string()).nullish(),
  "destinationPorts": z.array(z.string()).nullish(),
  "translatedAddress": z.string().nullish(),
  "translatedPort": z.string().nullish(),
  "sourceIpGroups": z.array(z.string()).nullish(),
  "translatedFqdn": z.string().nullish(),
});

const NetworkRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "ruleType": z.literal("NetworkRule"),
  "ipProtocols": z.array(z.string()).nullish(),
  "sourceAddresses": z.array(z.string()).nullish(),
  "destinationAddresses": z.array(z.string()).nullish(),
  "destinationPorts": z.array(z.string()).nullish(),
  "sourceIpGroups": z.array(z.string()).nullish(),
  "destinationIpGroups": z.array(z.string()).nullish(),
  "destinationFqdns": z.array(z.string()).nullish(),
  "sourceKubeSelectorGroups": z.array(z.string()).nullish(),
  "sourceGeoLocations": z.array(z.string()).nullish(),
  "destinationGeoLocations": z.array(z.string()).nullish(),
});

const FirewallPolicyRuleCreate: z.ZodType = z.union([
  ApplicationRuleCreate,
  NatRuleCreate,
  NetworkRuleCreate,
  z.object({
    "name": z.string().nullish(),
    "description": z.string().nullish(),
    "ruleType": z.string().nullish(),
  }),
]);

const FirewallPolicyNatRuleCollectionCreate: z.ZodType = z.object({
  "ruleCollectionType": z.literal("FirewallPolicyNatRuleCollection"),
  "name": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "action": FirewallPolicyNatRuleCollectionActionCreate.nullish(),
  "rules": z.array(FirewallPolicyRuleCreate).nullish(),
});

const FirewallPolicyFilterRuleCollectionActionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const FirewallPolicyFilterRuleCollectionCreate: z.ZodType = z.object({
  "ruleCollectionType": z.literal("FirewallPolicyFilterRuleCollection"),
  "name": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "action": FirewallPolicyFilterRuleCollectionActionCreate.nullish(),
  "rules": z.array(FirewallPolicyRuleCreate).nullish(),
});

const FirewallPolicyRuleCollectionCreate: z.ZodType = z.union([
  FirewallPolicyNatRuleCollectionCreate,
  FirewallPolicyFilterRuleCollectionCreate,
  z.object({
    "ruleCollectionType": z.string().nullish(),
    "name": z.string().nullish(),
    "priority": z.number().int().nullish(),
  }),
]);

const FirewallPolicyRuleCollectionGroupPropertiesCreate: z.ZodType = z.object({
  "priority": z.number().int().nullish(),
  "ruleCollections": z.array(FirewallPolicyRuleCollectionCreate).nullish(),
});

const FirewallPolicyRuleCollection = z.looseObject({
  "ruleCollectionType": z.string().describe("The type of the rule collection.")
    .nullish(),
  "name": z.string().describe("The name of the rule collection.").nullish(),
  "priority": z.number().int().describe(
    "Priority of the Firewall Policy Rule Collection resource.",
  ).nullish(),
});

const FirewallPolicyRuleCollectionGroupProperties = z.looseObject({
  "size": z.string().describe(
    "A read-only string that represents the size of the FirewallPolicyRuleCollectionGroupProperties in MB. (ex 1.2MB)",
  ).nullish(),
  "priority": z.number().int().describe(
    "Priority of the Firewall Policy Rule Collection Group resource.",
  ).nullish(),
  "ruleCollections": z.array(FirewallPolicyRuleCollection).describe(
    "Group of Firewall Policy rule collections.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the firewall policy rule collection group resource.",
  ).nullish(),
});

const FirewallPolicyRuleCollectionGroup = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": FirewallPolicyRuleCollectionGroupProperties.describe(
    "The properties of the firewall policy rule collection group.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": FirewallPolicyRuleCollectionGroupPropertiesCreate.nullish(),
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
    "Name of the firewall-policy-rule-collection-group (path parameter ruleCollectionGroupName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": FirewallPolicyRuleCollectionGroupPropertiesInput.describe(
    "The properties of the firewall policy rule collection group.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/firewallPolicies/ruleCollectionGroups. Registered at `@swamp/azure/network/firewall-policy-rule-collection-group`. */
export const model = {
  type: "@swamp/azure/network/firewall-policy-rule-collection-group",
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
        "Microsoft.Network/firewallPolicies/ruleCollectionGroups as last read from Azure",
      schema: FirewallPolicyRuleCollectionGroup,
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
        "A firewall-policy-rule-collection-group found by list, named from its ARM ID",
      schema: FirewallPolicyRuleCollectionGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the firewall-policy-rule-collection-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified FirewallPolicyRuleCollectionGroup.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the firewall-policy-rule-collection-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the specified FirewallPolicyRuleCollectionGroup.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List firewall-policy-rule-collection-group resources; each is stored as an item named from its ARM ID. Operations: list.",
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
