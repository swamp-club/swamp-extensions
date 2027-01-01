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

// Auto-generated extension model for @swamp/azure/eventhub/namespace-network-rule-set
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventHub/namespaces/networkRuleSets.
 *
 * Description of topic resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/networkRuleSets/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/networkRuleSets/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
    ],
  },
  "list:listNetworkRuleSet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/networkRuleSets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2017-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventHub",
    "resourceType": "namespaces/networkRuleSets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/networkRuleSets/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "namespaceName",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties.trustedServiceAccessEnabled",
        "2021-11-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SubnetInput = z.object({
  "id": z.string().describe("Resource ID of Virtual Network Subnet").nullish(),
});

const NWRuleSetVirtualNetworkRulesInput = z.object({
  "subnet": SubnetInput.describe("Subnet properties").nullish(),
  "ignoreMissingVnetServiceEndpoint": z.boolean().describe(
    "Value that indicates whether to ignore missing Vnet Service Endpoint",
  ).nullish(),
});

const NWRuleSetIpRulesInput = z.object({
  "ipMask": z.string().describe("IP Mask").nullish(),
  "action": z.string().describe("The IP Filter Action Known values: Allow.")
    .nullish(),
});

const NetworkRuleSetPropertiesInput = z.object({
  "trustedServiceAccessEnabled": z.boolean().describe(
    "Value that indicates whether Trusted Service Access is Enabled or not.",
  ).nullish(),
  "defaultAction": z.string().describe(
    "Default Action for Network Rule Set Known values: Allow, Deny.",
  ).nullish(),
  "virtualNetworkRules": z.array(NWRuleSetVirtualNetworkRulesInput).describe(
    "List VirtualNetwork Rules",
  ).nullish(),
  "ipRules": z.array(NWRuleSetIpRulesInput).describe("List of IpRules")
    .nullish(),
  "publicNetworkAccess": z.string().describe(
    "This determines if traffic is allowed over public network. By default it is enabled. If value is SecuredByPerimeter then Inbound and Outbound communication is controlled by the network security perimeter and profile's access rules. Known values: Enabled, Disabled, SecuredByPerimeter.",
  ).nullish(),
});

const SubnetCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const NWRuleSetVirtualNetworkRulesCreate: z.ZodType = z.object({
  "subnet": SubnetCreate.nullish(),
  "ignoreMissingVnetServiceEndpoint": z.boolean().nullish(),
});

const NWRuleSetIpRulesCreate: z.ZodType = z.object({
  "ipMask": z.string().nullish(),
  "action": z.string().nullish(),
});

const NetworkRuleSetPropertiesCreate: z.ZodType = z.object({
  "trustedServiceAccessEnabled": z.boolean().nullish(),
  "defaultAction": z.string().nullish(),
  "virtualNetworkRules": z.array(NWRuleSetVirtualNetworkRulesCreate).nullish(),
  "ipRules": z.array(NWRuleSetIpRulesCreate).nullish(),
  "publicNetworkAccess": z.string().nullish(),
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

const Subnet = z.looseObject({
  "id": z.string().describe("Resource ID of Virtual Network Subnet").nullish(),
});

const NWRuleSetVirtualNetworkRules = z.looseObject({
  "subnet": Subnet.describe("Subnet properties").nullish(),
  "ignoreMissingVnetServiceEndpoint": z.boolean().describe(
    "Value that indicates whether to ignore missing Vnet Service Endpoint",
  ).nullish(),
});

const NWRuleSetIpRules = z.looseObject({
  "ipMask": z.string().describe("IP Mask").nullish(),
  "action": z.string().describe("The IP Filter Action").nullish(),
});

const NetworkRuleSetProperties = z.looseObject({
  "trustedServiceAccessEnabled": z.boolean().describe(
    "Value that indicates whether Trusted Service Access is Enabled or not.",
  ).nullish(),
  "defaultAction": z.string().describe("Default Action for Network Rule Set")
    .nullish(),
  "virtualNetworkRules": z.array(NWRuleSetVirtualNetworkRules).describe(
    "List VirtualNetwork Rules",
  ).nullish(),
  "ipRules": z.array(NWRuleSetIpRules).describe("List of IpRules").nullish(),
  "publicNetworkAccess": z.string().describe(
    "This determines if traffic is allowed over public network. By default it is enabled. If value is SecuredByPerimeter then Inbound and Outbound communication is controlled by the network security perimeter and profile's access rules.",
  ).nullish(),
});

const NetworkRuleSet = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": NetworkRuleSetProperties.describe("NetworkRuleSet properties")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": NetworkRuleSetPropertiesCreate.nullish(),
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
  "namespaceName": z.string().describe("Path parameter namespaceName.")
    .optional(),
  "properties": NetworkRuleSetPropertiesInput.describe(
    "NetworkRuleSet properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.EventHub/namespaces/networkRuleSets. Registered at `@swamp/azure/eventhub/namespace-network-rule-set`. */
export const model = {
  type: "@swamp/azure/eventhub/namespace-network-rule-set",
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
        "Microsoft.EventHub/namespaces/networkRuleSets as last read from Azure",
      schema: NetworkRuleSet,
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
        "A namespace-network-rule-set found by list, named from its ARM ID",
      schema: NetworkRuleSet,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the namespace-network-rule-set, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets NetworkRuleSet for a Namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the namespace-network-rule-set is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List namespace-network-rule-set resources; each is stored as an item named from its ARM ID. Operations: listNetworkRuleSet.",
      arguments: z.object({
        listOperation: z.enum(["listNetworkRuleSet"]).default(
          "listNetworkRuleSet",
        )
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
