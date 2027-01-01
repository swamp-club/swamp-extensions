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

// Auto-generated extension model for @swamp/azure/datalakeanalytics/account-firewall-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataLakeAnalytics/accounts/firewallRules.
 *
 * Gets the specified Data Lake Analytics firewall rule.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeAnalytics/accounts/{accountName}/firewallRules/{firewallRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-11-01-preview",
      "2016-11-01",
      "2015-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeAnalytics/accounts/{accountName}/firewallRules/{firewallRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-11-01-preview",
      "2016-11-01",
      "2015-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeAnalytics/accounts/{accountName}/firewallRules/{firewallRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-11-01-preview",
      "2016-11-01",
      "2015-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeAnalytics/accounts/{accountName}/firewallRules/{firewallRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-11-01-preview",
      "2016-11-01",
      "2015-10-01-preview",
    ],
  },
  "list:listByAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeAnalytics/accounts/{accountName}/firewallRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-11-01-preview",
      "2016-11-01",
      "2015-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataLakeAnalytics",
    "resourceType": "accounts/firewallRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeAnalytics/accounts/{accountName}/firewallRules/{firewallRuleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "firewallRuleName": "name",
    },
    "knownApiVersions": [
      "2019-11-01-preview",
      "2016-11-01",
      "2015-10-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2016-11-01",
        null,
      ],
      [
        "properties.startIpAddress",
        "2016-11-01",
        null,
      ],
      [
        "properties.endIpAddress",
        "2016-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CreateOrUpdateFirewallRulePropertiesCreate: z.ZodType = z.object({
  "startIpAddress": z.string().nullish(),
  "endIpAddress": z.string().nullish(),
});

const UpdateFirewallRulePropertiesUpdate: z.ZodType = z.object({
  "startIpAddress": z.string().nullish(),
  "endIpAddress": z.string().nullish(),
});

const FirewallRuleProperties = z.looseObject({
  "startIpAddress": z.string().describe(
    "The start IP address for the firewall rule. This can be either ipv4 or ipv6. Start and End should be in the same protocol.",
  ).nullish(),
  "endIpAddress": z.string().describe(
    "The end IP address for the firewall rule. This can be either ipv4 or ipv6. Start and End should be in the same protocol.",
  ).nullish(),
});

const FirewallRule = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": FirewallRuleProperties.describe("The firewall rule properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CreateOrUpdateFirewallRulePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": UpdateFirewallRulePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the account-firewall-rule (path parameter firewallRuleName).",
  ).optional(),
  "properties": z.object({
    "startIpAddress": z.string().describe(
      "The start IP address for the firewall rule. This can be either ipv4 or ipv6. Start and End should be in the same protocol.",
    ).nullish(),
    "endIpAddress": z.string().describe(
      "The end IP address for the firewall rule. This can be either ipv4 or ipv6. Start and End should be in the same protocol.",
    ).nullish(),
  }).describe(
    "The firewall rule properties to use when creating a new firewall rule.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataLakeAnalytics/accounts/firewallRules. Registered at `@swamp/azure/datalakeanalytics/account-firewall-rule`. */
export const model = {
  type: "@swamp/azure/datalakeanalytics/account-firewall-rule",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, accountName, name, properties",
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
        "Microsoft.DataLakeAnalytics/accounts/firewallRules as last read from Azure",
      schema: FirewallRule,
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
        "A account-firewall-rule found by list, named from its ARM ID",
      schema: FirewallRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-firewall-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified Data Lake Analytics firewall rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-firewall-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the specified firewall rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the specified firewall rule from the specified Data Lake Analytics account",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-firewall-rule resources; each is stored as an item named from its ARM ID. Operations: listByAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByAccount"]).default("listByAccount")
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
