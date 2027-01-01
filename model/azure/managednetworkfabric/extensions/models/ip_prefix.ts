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

// Auto-generated extension model for @swamp/azure/managednetworkfabric/ip-prefix
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedNetworkFabric/ipPrefixes.
 *
 * The IP Prefix resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/ipPrefixes/{ipPrefixName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/ipPrefixes/{ipPrefixName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/ipPrefixes/{ipPrefixName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/ipPrefixes/{ipPrefixName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/ipPrefixes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedNetworkFabric/ipPrefixes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManagedNetworkFabric",
    "resourceType": "ipPrefixes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/ipPrefixes/{ipPrefixName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "ipPrefixName": "name",
    },
    "knownApiVersions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-15",
        null,
      ],
      [
        "tags",
        "2023-06-15",
        null,
      ],
      [
        "location",
        "2023-06-15",
        null,
      ],
      [
        "properties",
        "2023-06-15",
        null,
      ],
      [
        "properties.annotation",
        "2023-06-15",
        null,
      ],
      [
        "properties.ipPrefixRules",
        "2023-06-15",
        null,
      ],
      [
        "properties.ipPrefixRules[].action",
        "2023-06-15",
        null,
      ],
      [
        "properties.ipPrefixRules[].sequenceNumber",
        "2023-06-15",
        null,
      ],
      [
        "properties.ipPrefixRules[].networkPrefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.ipPrefixRules[].condition",
        "2023-06-15",
        null,
      ],
      [
        "properties.ipPrefixRules[].subnetMaskLength",
        "2023-06-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IpPrefixRuleInput = z.object({
  "action": z.string().describe(
    "Action to be taken on the configuration. Example: Permit | Deny. Known values: Permit, Deny.",
  ),
  "sequenceNumber": z.number().int().describe(
    "Sequence to insert to/delete from existing route. Prefix lists are evaluated starting with the lowest sequence number and continue down the list until a match is made. Once a match is made, the permit or deny statement is applied to that network and the rest of the list is ignored.",
  ),
  "networkPrefix": z.string().describe(
    "Network Prefix specifying IPv4/IPv6 packets to be permitted or denied. Example: 1.1.1.0/24 | 3FFE:FFFF:0:CD30::/126",
  ),
  "condition": z.string().describe(
    "Specify prefix-list bounds. Known values: EqualTo, GreaterThanOrEqualTo, LesserThanOrEqualTo, Range.",
  ).nullish(),
  "subnetMaskLength": z.string().describe(
    "SubnetMaskLength gives the minimum NetworkPrefix length to be matched. Possible values for IPv4 are 1 - 32 . Possible values of IPv6 are 1 - 128.",
  ).nullish(),
});

const IpPrefixRuleCreate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "sequenceNumber": z.number().int().nullish(),
  "networkPrefix": z.string().nullish(),
  "condition": z.string().nullish(),
  "subnetMaskLength": z.string().nullish(),
});

const IpPrefixPropertiesCreate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "ipPrefixRules": z.array(IpPrefixRuleCreate).nullish(),
});

const IpPrefixRuleUpdate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "sequenceNumber": z.number().int().nullish(),
  "networkPrefix": z.string().nullish(),
  "condition": z.string().nullish(),
  "subnetMaskLength": z.string().nullish(),
});

const IpPrefixPatchPropertiesUpdate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "ipPrefixRules": z.array(IpPrefixRuleUpdate).nullish(),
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

const IpPrefixRule = z.looseObject({
  "action": z.string().describe(
    "Action to be taken on the configuration. Example: Permit | Deny.",
  ).nullish(),
  "sequenceNumber": z.number().int().describe(
    "Sequence to insert to/delete from existing route. Prefix lists are evaluated starting with the lowest sequence number and continue down the list until a match is made. Once a match is made, the permit or deny statement is applied to that network and the rest of the list is ignored.",
  ).nullish(),
  "networkPrefix": z.string().describe(
    "Network Prefix specifying IPv4/IPv6 packets to be permitted or denied. Example: 1.1.1.0/24 | 3FFE:FFFF:0:CD30::/126",
  ).nullish(),
  "condition": z.string().describe("Specify prefix-list bounds.").nullish(),
  "subnetMaskLength": z.string().describe(
    "SubnetMaskLength gives the minimum NetworkPrefix length to be matched. Possible values for IPv4 are 1 - 32 . Possible values of IPv6 are 1 - 128.",
  ).nullish(),
});

const LastOperationProperties = z.looseObject({
  "details": z.string().describe(
    "Details status of the last operation performed on the resource.",
  ).nullish(),
});

const IpPrefixProperties = z.looseObject({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "networkFabricId": z.string().describe(
    "ARM Resource ID of the Network Fabric.",
  ).nullish(),
  "ipPrefixRules": z.array(IpPrefixRule).describe(
    "The list of IP Prefix Rules.",
  ).nullish(),
  "lastOperation": LastOperationProperties.describe(
    "Details of the last operation performed on the resource",
  ).nullish(),
  "configurationState": z.string().describe(
    "Configuration state of the resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "administrativeState": z.string().describe(
    "Administrative state of the resource.",
  ).nullish(),
});

const IpPrefix = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the IP Prefix.").nullish(),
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
  "properties": IpPrefixProperties.describe("The IP Prefix properties")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": IpPrefixPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": IpPrefixPatchPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the ip-prefix (path parameter ipPrefixName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "annotation": z.string().describe("Switch configuration description.")
      .nullish(),
    "ipPrefixRules": z.array(IpPrefixRuleInput).describe(
      "The list of IP Prefix Rules.",
    ).nullish(),
  }).describe("The IP Prefix properties").nullish(),
});

/** Swamp extension model for Microsoft.ManagedNetworkFabric/ipPrefixes. Registered at `@swamp/azure/managednetworkfabric/ip-prefix`. */
export const model = {
  type: "@swamp/azure/managednetworkfabric/ip-prefix",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties",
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
        "Microsoft.ManagedNetworkFabric/ipPrefixes as last read from Azure",
      schema: IpPrefix,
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
      description: "A ip-prefix found by list, named from its ARM ID",
      schema: IpPrefix,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the ip-prefix, or converge it to the definition (PUT is idempotent).",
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
      description: "Implements IP Prefix GET method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the ip-prefix is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "API to update certain properties of the IP Prefix resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Implements IP Prefix DELETE method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List ip-prefix resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
