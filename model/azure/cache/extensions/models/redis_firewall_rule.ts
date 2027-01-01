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

// Auto-generated extension model for @swamp/azure/cache/redis-firewall-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cache/redis/firewallRules.
 *
 * A firewall rule on a redis cache has a name, and describes a contiguous range of IP addresses permitted to connect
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{cacheName}/firewallRules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
      "2019-07-01",
      "2018-03-01",
      "2017-10-01",
      "2017-02-01",
      "2016-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{cacheName}/firewallRules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
      "2019-07-01",
      "2018-03-01",
      "2017-10-01",
      "2017-02-01",
      "2016-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{cacheName}/firewallRules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
      "2019-07-01",
      "2018-03-01",
      "2017-10-01",
      "2017-02-01",
      "2016-04-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{cacheName}/firewallRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
      "2019-07-01",
      "2018-03-01",
      "2017-10-01",
      "2017-02-01",
      "2016-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cache",
    "resourceType": "redis/firewallRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{cacheName}/firewallRules/{ruleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cacheName": "cacheName",
      "ruleName": "name",
    },
    "knownApiVersions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
      "2019-07-01",
      "2018-03-01",
      "2017-10-01",
      "2017-02-01",
      "2016-04-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RedisFirewallRulePropertiesInput = z.object({
  "startIP": z.string().describe("lowest IP address included in the range"),
  "endIP": z.string().describe("highest IP address included in the range"),
});

const RedisFirewallRulePropertiesCreate: z.ZodType = z.object({
  "startIP": z.string().nullish(),
  "endIP": z.string().nullish(),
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

const RedisFirewallRuleProperties = z.looseObject({
  "startIP": z.string().describe("lowest IP address included in the range")
    .nullish(),
  "endIP": z.string().describe("highest IP address included in the range")
    .nullish(),
});

const RedisFirewallRule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the firewall rule.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RedisFirewallRuleProperties.describe(
    "redis cache firewall rule properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RedisFirewallRulePropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "cacheName": z.string().describe("Path parameter cacheName.").optional(),
  "name": z.string().describe(
    "Name of the redis-firewall-rule (path parameter ruleName).",
  ).optional(),
  "properties": RedisFirewallRulePropertiesInput.describe(
    "redis cache firewall rule properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Cache/redis/firewallRules. Registered at `@swamp/azure/cache/redis-firewall-rule`. */
export const model = {
  type: "@swamp/azure/cache/redis-firewall-rule",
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
        "Microsoft.Cache/redis/firewallRules as last read from Azure",
      schema: RedisFirewallRule,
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
      description: "A redis-firewall-rule found by list, named from its ARM ID",
      schema: RedisFirewallRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the redis-firewall-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a single firewall rule in a specified redis cache.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the redis-firewall-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a single firewall rule in a specified redis cache.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List redis-firewall-rule resources; each is stored as an item named from its ARM ID. Operations: list.",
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
