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

// Auto-generated extension model for @swamp/azure/network/virtual-hub-route-map
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/virtualHubs/routeMaps.
 *
 * The RouteMap child resource of a Virtual hub.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeMaps/{routeMapName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeMaps/{routeMapName}",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeMaps/{routeMapName}",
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeMaps",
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
    "resourceType": "virtualHubs/routeMaps",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeMaps/{routeMapName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualHubName": "virtualHubName",
      "routeMapName": "name",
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
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CriterionInput = z.object({
  "routePrefix": z.array(z.string()).describe(
    "List of route prefixes which this criteria matches.",
  ).nullish(),
  "community": z.array(z.string()).describe(
    "List of BGP communities which this criteria matches.",
  ).nullish(),
  "asPath": z.array(z.string()).describe(
    "List of AS paths which this criteria matches.",
  ).nullish(),
  "matchCondition": z.string().describe(
    "Match condition to apply RouteMap rules. Known values: Unknown, Contains, Equals, NotContains, NotEquals.",
  ).nullish(),
});

const ParameterInput = z.object({
  "routePrefix": z.array(z.string()).describe("List of route prefixes.")
    .nullish(),
  "community": z.array(z.string()).describe("List of BGP communities.")
    .nullish(),
  "asPath": z.array(z.string()).describe("List of AS paths.").nullish(),
});

const ActionInput = z.object({
  "type": z.string().describe(
    "Type of action to be taken. Supported types are 'Remove', 'Add', 'Replace', and 'Drop.' Known values: Unknown, Remove, Add, Replace, Drop.",
  ).nullish(),
  "parameters": z.array(ParameterInput).describe(
    "List of parameters relevant to the action.For instance if type is drop then parameters has list of prefixes to be dropped.If type is add, parameters would have list of ASN numbers to be added",
  ).nullish(),
});

const RouteMapRuleInput = z.object({
  "name": z.string().describe("The unique name for the rule.").nullish(),
  "matchCriteria": z.array(CriterionInput).describe(
    "List of matching criterion which will be applied to traffic.",
  ).nullish(),
  "actions": z.array(ActionInput).describe(
    "List of actions which will be applied on a match.",
  ).nullish(),
  "nextStepIfMatched": z.string().describe(
    "Next step after rule is evaluated. Current supported behaviors are 'Continue'(to next rule) and 'Terminate'. Known values: Unknown, Continue, Terminate.",
  ).nullish(),
});

const RouteMapPropertiesInput = z.object({
  "associatedInboundConnections": z.array(z.string()).describe(
    "List of connections which have this RoutMap associated for inbound traffic.",
  ).nullish(),
  "associatedOutboundConnections": z.array(z.string()).describe(
    "List of connections which have this RoutMap associated for outbound traffic.",
  ).nullish(),
  "rules": z.array(RouteMapRuleInput).describe(
    "List of RouteMap rules to be applied.",
  ).nullish(),
});

const CriterionCreate: z.ZodType = z.object({
  "routePrefix": z.array(z.string()).nullish(),
  "community": z.array(z.string()).nullish(),
  "asPath": z.array(z.string()).nullish(),
  "matchCondition": z.string().nullish(),
});

const ParameterCreate: z.ZodType = z.object({
  "routePrefix": z.array(z.string()).nullish(),
  "community": z.array(z.string()).nullish(),
  "asPath": z.array(z.string()).nullish(),
});

const ActionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "parameters": z.array(ParameterCreate).nullish(),
});

const RouteMapRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "matchCriteria": z.array(CriterionCreate).nullish(),
  "actions": z.array(ActionCreate).nullish(),
  "nextStepIfMatched": z.string().nullish(),
});

const RouteMapPropertiesCreate: z.ZodType = z.object({
  "associatedInboundConnections": z.array(z.string()).nullish(),
  "associatedOutboundConnections": z.array(z.string()).nullish(),
  "rules": z.array(RouteMapRuleCreate).nullish(),
});

const Criterion = z.looseObject({
  "routePrefix": z.array(z.string()).describe(
    "List of route prefixes which this criteria matches.",
  ).nullish(),
  "community": z.array(z.string()).describe(
    "List of BGP communities which this criteria matches.",
  ).nullish(),
  "asPath": z.array(z.string()).describe(
    "List of AS paths which this criteria matches.",
  ).nullish(),
  "matchCondition": z.string().describe(
    "Match condition to apply RouteMap rules.",
  ).nullish(),
});

const Parameter = z.looseObject({
  "routePrefix": z.array(z.string()).describe("List of route prefixes.")
    .nullish(),
  "community": z.array(z.string()).describe("List of BGP communities.")
    .nullish(),
  "asPath": z.array(z.string()).describe("List of AS paths.").nullish(),
});

const Action = z.looseObject({
  "type": z.string().describe(
    "Type of action to be taken. Supported types are 'Remove', 'Add', 'Replace', and 'Drop.'",
  ).nullish(),
  "parameters": z.array(Parameter).describe(
    "List of parameters relevant to the action.For instance if type is drop then parameters has list of prefixes to be dropped.If type is add, parameters would have list of ASN numbers to be added",
  ).nullish(),
});

const RouteMapRule = z.looseObject({
  "name": z.string().describe("The unique name for the rule.").nullish(),
  "matchCriteria": z.array(Criterion).describe(
    "List of matching criterion which will be applied to traffic.",
  ).nullish(),
  "actions": z.array(Action).describe(
    "List of actions which will be applied on a match.",
  ).nullish(),
  "nextStepIfMatched": z.string().describe(
    "Next step after rule is evaluated. Current supported behaviors are 'Continue'(to next rule) and 'Terminate'.",
  ).nullish(),
});

const RouteMapProperties = z.looseObject({
  "associatedInboundConnections": z.array(z.string()).describe(
    "List of connections which have this RoutMap associated for inbound traffic.",
  ).nullish(),
  "associatedOutboundConnections": z.array(z.string()).describe(
    "List of connections which have this RoutMap associated for outbound traffic.",
  ).nullish(),
  "rules": z.array(RouteMapRule).describe(
    "List of RouteMap rules to be applied.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the RouteMap resource.",
  ).nullish(),
});

const RouteMap = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
  "properties": RouteMapProperties.describe(
    "Properties of the RouteMap resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RouteMapPropertiesCreate.nullish(),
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
  "virtualHubName": z.string().describe("Path parameter virtualHubName.")
    .optional(),
  "name": z.string().describe(
    "Name of the virtual-hub-route-map (path parameter routeMapName).",
  ).optional(),
  "properties": RouteMapPropertiesInput.describe(
    "Properties of the RouteMap resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/virtualHubs/routeMaps. Registered at `@swamp/azure/network/virtual-hub-route-map`. */
export const model = {
  type: "@swamp/azure/network/virtual-hub-route-map",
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
        "Microsoft.Network/virtualHubs/routeMaps as last read from Azure",
      schema: RouteMap,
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
        "A virtual-hub-route-map found by list, named from its ARM ID",
      schema: RouteMap,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-hub-route-map, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves the details of a RouteMap.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-hub-route-map is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a RouteMap.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-hub-route-map resources; each is stored as an item named from its ARM ID. Operations: list.",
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
