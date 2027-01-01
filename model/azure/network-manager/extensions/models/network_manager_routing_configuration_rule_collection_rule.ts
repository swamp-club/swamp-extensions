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

// Auto-generated extension model for @swamp/azure/network-manager/network-manager-routing-configuration-rule-collection-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/networkManagers/routingConfigurations/ruleCollections/rules.
 *
 * Network routing rule.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/routingConfigurations/{configurationName}/ruleCollections/{ruleCollectionName}/rules/{ruleName}",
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
      "2024-09-01-preview",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2023-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/routingConfigurations/{configurationName}/ruleCollections/{ruleCollectionName}/rules/{ruleName}",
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
      "2024-09-01-preview",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2023-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/routingConfigurations/{configurationName}/ruleCollections/{ruleCollectionName}/rules/{ruleName}",
    "lro": true,
    "query": [
      {
        "arg": "force",
        "wire": "force",
      },
    ],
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
      "2024-09-01-preview",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2023-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/routingConfigurations/{configurationName}/ruleCollections/{ruleCollectionName}/rules",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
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
      "2024-09-01-preview",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2023-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType":
      "networkManagers/routingConfigurations/ruleCollections/rules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/routingConfigurations/{configurationName}/ruleCollections/{ruleCollectionName}/rules/{ruleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkManagerName": "networkManagerName",
      "configurationName": "configurationName",
      "ruleCollectionName": "ruleCollectionName",
      "ruleName": "name",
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
      "2024-09-01-preview",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2023-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties",
        "2024-03-01",
        null,
      ],
      [
        "properties.description",
        "2024-03-01",
        null,
      ],
      [
        "properties.destination",
        "2024-03-01",
        null,
      ],
      [
        "properties.destination.type",
        "2024-03-01",
        null,
      ],
      [
        "properties.destination.destinationAddress",
        "2024-03-01",
        null,
      ],
      [
        "properties.nextHop",
        "2024-03-01",
        null,
      ],
      [
        "properties.nextHop.nextHopType",
        "2024-03-01",
        null,
      ],
      [
        "properties.nextHop.nextHopAddress",
        "2024-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RoutingRuleRouteDestinationInput = z.object({
  "type": z.string().describe(
    "Destination type. Known values: AddressPrefix, ServiceTag.",
  ),
  "destinationAddress": z.string().describe("Destination address."),
});

const RoutingRuleNextHopInput = z.object({
  "nextHopType": z.string().describe(
    "Next hop type. Known values: Internet, NoNextHop, VirtualAppliance, VirtualNetworkGateway, VnetLocal.",
  ),
  "nextHopAddress": z.string().describe(
    "Next hop address. Only required if the next hop type is VirtualAppliance.",
  ).nullish(),
});

const RoutingRulePropertiesFormatInput = z.object({
  "description": z.string().describe("A description for this rule.").nullish(),
  "destination": RoutingRuleRouteDestinationInput.describe(
    "Indicates the destination for this particular rule.",
  ),
  "nextHop": RoutingRuleNextHopInput.describe(
    "Indicates the next hop for this particular rule.",
  ),
});

const RoutingRuleRouteDestinationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "destinationAddress": z.string().nullish(),
});

const RoutingRuleNextHopCreate: z.ZodType = z.object({
  "nextHopType": z.string().nullish(),
  "nextHopAddress": z.string().nullish(),
});

const RoutingRulePropertiesFormatCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "destination": RoutingRuleRouteDestinationCreate.nullish(),
  "nextHop": RoutingRuleNextHopCreate.nullish(),
});

const RoutingRuleRouteDestination = z.looseObject({
  "type": z.string().describe("Destination type.").nullish(),
  "destinationAddress": z.string().describe("Destination address.").nullish(),
});

const RoutingRuleNextHop = z.looseObject({
  "nextHopType": z.string().describe("Next hop type.").nullish(),
  "nextHopAddress": z.string().describe(
    "Next hop address. Only required if the next hop type is VirtualAppliance.",
  ).nullish(),
});

const RoutingRulePropertiesFormat = z.looseObject({
  "description": z.string().describe("A description for this rule.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
  "resourceGuid": z.string().describe("Unique identifier for this resource.")
    .nullish(),
  "destination": RoutingRuleRouteDestination.describe(
    "Indicates the destination for this particular rule.",
  ).nullish(),
  "nextHop": RoutingRuleNextHop.describe(
    "Indicates the next hop for this particular rule.",
  ).nullish(),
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

const RoutingRule = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the rule.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "properties": RoutingRulePropertiesFormat.describe(
    "Indicates the properties of the routing rule",
  ).nullish(),
  "systemData": SystemData.describe(
    "The system metadata related to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RoutingRulePropertiesFormatCreate.nullish(),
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
  "networkManagerName": z.string().describe(
    "Path parameter networkManagerName.",
  ).optional(),
  "configurationName": z.string().describe("Path parameter configurationName.")
    .optional(),
  "ruleCollectionName": z.string().describe(
    "Path parameter ruleCollectionName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the network-manager-routing-configuration-rule-collection-rule (path parameter ruleName).",
  ).optional(),
  "properties": RoutingRulePropertiesFormatInput.describe(
    "Indicates the properties of the routing rule",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/networkManagers/routingConfigurations/ruleCollections/rules. Registered at `@swamp/azure/network-manager/network-manager-routing-configuration-rule-collection-rule`. */
export const model = {
  type:
    "@swamp/azure/network-manager/network-manager-routing-configuration-rule-collection-rule",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Network/networkManagers/routingConfigurations/ruleCollections/rules as last read from Azure",
      schema: RoutingRule,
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
        "A network-manager-routing-configuration-rule-collection-rule found by list, named from its ARM ID",
      schema: RoutingRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-manager-routing-configuration-rule-collection-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a network manager routing configuration routing rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-manager-routing-configuration-rule-collection-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a routing rule.",
      arguments: z.object({
        "force": z.boolean().describe(
          "Deletes the resource even if it is part of a deployed configuration. If the configuration has been deployed, the service will do a cleanup deployment in the background, prior to the delete.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-manager-routing-configuration-rule-collection-rule resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "An optional query parameter which specifies the maximum number of records to be returned by the server.",
        ).optional(),
        "$skipToken": z.string().describe(
          "SkipToken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skipToken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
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
