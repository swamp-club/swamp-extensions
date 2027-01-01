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

// Auto-generated extension model for @swamp/azure/network-front-door/front-door-rules-engine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/frontDoors/rulesEngines.
 *
 * Gets a Rules Engine Configuration with the specified name within the specified Front Door.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/rulesEngines/{rulesEngineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/rulesEngines/{rulesEngineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/rulesEngines/{rulesEngineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
    ],
  },
  "list:listByFrontDoor": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/rulesEngines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "frontDoors/rulesEngines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/rulesEngines/{rulesEngineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "frontDoorName": "frontDoorName",
      "rulesEngineName": "name",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const HeaderActionInput = z.object({
  "headerActionType": z.string().describe(
    "Which type of manipulation to apply to the header. Known values: Append, Delete, Overwrite.",
  ),
  "headerName": z.string().describe(
    "The name of the header this action will apply to.",
  ),
  "value": z.string().describe(
    "The value to update the given header name with. This value is not used if the actionType is Delete.",
  ).nullish(),
});

const RouteConfigurationInput = z.looseObject({
  "@odata.type": z.string(),
});

const RulesEngineActionInput = z.object({
  "requestHeaderActions": z.array(HeaderActionInput).describe(
    "A list of header actions to apply from the request from AFD to the origin.",
  ).nullish(),
  "responseHeaderActions": z.array(HeaderActionInput).describe(
    "A list of header actions to apply from the response from AFD to the client.",
  ).nullish(),
  "routeConfigurationOverride": RouteConfigurationInput.describe(
    "Override the route configuration.",
  ).nullish(),
});

const RulesEngineMatchConditionInput = z.object({
  "rulesEngineMatchVariable": z.string().describe(
    "Match Variable Known values: IsMobile, RemoteAddr, RequestMethod, QueryString, PostArgs, RequestUri, RequestPath, RequestFilename, RequestFilenameExtension, RequestHeader, RequestBody, RequestScheme.",
  ),
  "selector": z.string().describe(
    "Name of selector in RequestHeader or RequestBody to be matched",
  ).nullish(),
  "rulesEngineOperator": z.string().describe(
    "Describes operator to apply to the match condition. Known values: Any, IPMatch, GeoMatch, Equal, Contains, LessThan, GreaterThan, LessThanOrEqual, GreaterThanOrEqual, BeginsWith, EndsWith.",
  ),
  "negateCondition": z.boolean().describe(
    "Describes if this is negate condition or not",
  ).nullish(),
  "rulesEngineMatchValue": z.array(z.string()).describe(
    "Match values to match against. The operator will apply to each value in here with OR semantics. If any of them match the variable with the given operator this match condition is considered a match.",
  ),
  "transforms": z.array(z.string()).describe("List of transforms").nullish(),
});

const RulesEngineRuleInput = z.object({
  "name": z.string().describe("A name to refer to this specific rule."),
  "priority": z.number().int().describe("A priority assigned to this rule."),
  "action": RulesEngineActionInput.describe(
    "Actions to perform on the request and response if all of the match conditions are met.",
  ),
  "matchConditions": z.array(RulesEngineMatchConditionInput).describe(
    "A list of match conditions that must meet in order for the actions of this rule to run. Having no match conditions means the actions will always run.",
  ).nullish(),
  "matchProcessingBehavior": z.string().describe(
    "If this rule is a match should the rules engine continue running the remaining rules or stop. If not present, defaults to Continue. Known values: Continue, Stop.",
  ).nullish(),
});

const RulesEnginePropertiesInput = z.object({
  "rules": z.array(RulesEngineRuleInput).describe(
    "A list of rules that define a particular Rules Engine Configuration.",
  ).nullish(),
});

const HeaderActionCreate: z.ZodType = z.object({
  "headerActionType": z.string().nullish(),
  "headerName": z.string().nullish(),
  "value": z.string().nullish(),
});

const CacheConfigurationCreate: z.ZodType = z.object({
  "queryParameterStripDirective": z.string().nullish(),
  "queryParameters": z.string().nullish(),
  "dynamicCompression": z.string().nullish(),
  "cacheDuration": z.string().nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ForwardingConfigurationCreate: z.ZodType = z.looseObject({
  "@odata.type": z.literal(
    "#Microsoft.Azure.FrontDoor.Models.FrontdoorForwardingConfiguration",
  ),
  "customForwardingPath": z.string().nullish(),
  "forwardingProtocol": z.string().nullish(),
  "cacheConfiguration": CacheConfigurationCreate.nullish(),
  "backendPool": SubResourceCreate.nullish(),
});

const RedirectConfigurationCreate: z.ZodType = z.looseObject({
  "@odata.type": z.literal(
    "#Microsoft.Azure.FrontDoor.Models.FrontdoorRedirectConfiguration",
  ),
  "redirectType": z.string().nullish(),
  "redirectProtocol": z.string().nullish(),
  "customHost": z.string().nullish(),
  "customPath": z.string().nullish(),
  "customFragment": z.string().nullish(),
  "customQueryString": z.string().nullish(),
});

const RouteConfigurationCreate: z.ZodType = z.union([
  ForwardingConfigurationCreate,
  RedirectConfigurationCreate,
  z.object({
    "@odata.type": z.string().nullish(),
  }),
]);

const RulesEngineActionCreate: z.ZodType = z.object({
  "requestHeaderActions": z.array(HeaderActionCreate).nullish(),
  "responseHeaderActions": z.array(HeaderActionCreate).nullish(),
  "routeConfigurationOverride": RouteConfigurationCreate.nullish(),
});

const RulesEngineMatchConditionCreate: z.ZodType = z.object({
  "rulesEngineMatchVariable": z.string().nullish(),
  "selector": z.string().nullish(),
  "rulesEngineOperator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "rulesEngineMatchValue": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const RulesEngineRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "action": RulesEngineActionCreate.nullish(),
  "matchConditions": z.array(RulesEngineMatchConditionCreate).nullish(),
  "matchProcessingBehavior": z.string().nullish(),
});

const RulesEnginePropertiesCreate: z.ZodType = z.object({
  "rules": z.array(RulesEngineRuleCreate).nullish(),
});

const HeaderAction = z.looseObject({
  "headerActionType": z.string().describe(
    "Which type of manipulation to apply to the header.",
  ).nullish(),
  "headerName": z.string().describe(
    "The name of the header this action will apply to.",
  ).nullish(),
  "value": z.string().describe(
    "The value to update the given header name with. This value is not used if the actionType is Delete.",
  ).nullish(),
});

const RouteConfiguration = z.looseObject({
  "@odata.type": z.string().nullish(),
});

const RulesEngineAction = z.looseObject({
  "requestHeaderActions": z.array(HeaderAction).describe(
    "A list of header actions to apply from the request from AFD to the origin.",
  ).nullish(),
  "responseHeaderActions": z.array(HeaderAction).describe(
    "A list of header actions to apply from the response from AFD to the client.",
  ).nullish(),
  "routeConfigurationOverride": RouteConfiguration.describe(
    "Override the route configuration.",
  ).nullish(),
});

const RulesEngineMatchCondition = z.looseObject({
  "rulesEngineMatchVariable": z.string().describe("Match Variable").nullish(),
  "selector": z.string().describe(
    "Name of selector in RequestHeader or RequestBody to be matched",
  ).nullish(),
  "rulesEngineOperator": z.string().describe(
    "Describes operator to apply to the match condition.",
  ).nullish(),
  "negateCondition": z.boolean().describe(
    "Describes if this is negate condition or not",
  ).nullish(),
  "rulesEngineMatchValue": z.array(z.string()).describe(
    "Match values to match against. The operator will apply to each value in here with OR semantics. If any of them match the variable with the given operator this match condition is considered a match.",
  ).nullish(),
  "transforms": z.array(z.string()).describe("List of transforms").nullish(),
});

const RulesEngineRule = z.looseObject({
  "name": z.string().describe("A name to refer to this specific rule.")
    .nullish(),
  "priority": z.number().int().describe("A priority assigned to this rule.")
    .nullish(),
  "action": RulesEngineAction.describe(
    "Actions to perform on the request and response if all of the match conditions are met.",
  ).nullish(),
  "matchConditions": z.array(RulesEngineMatchCondition).describe(
    "A list of match conditions that must meet in order for the actions of this rule to run. Having no match conditions means the actions will always run.",
  ).nullish(),
  "matchProcessingBehavior": z.string().describe(
    "If this rule is a match should the rules engine continue running the remaining rules or stop. If not present, defaults to Continue.",
  ).nullish(),
});

const RulesEngineProperties = z.looseObject({
  "rules": z.array(RulesEngineRule).describe(
    "A list of rules that define a particular Rules Engine Configuration.",
  ).nullish(),
  "resourceState": z.string().describe("Resource status.").nullish(),
});

const RulesEngine = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": RulesEngineProperties.describe(
    "Properties of the Rules Engine Configuration.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RulesEnginePropertiesCreate.nullish(),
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
  "frontDoorName": z.string().describe("Path parameter frontDoorName.")
    .optional(),
  "name": z.string().describe(
    "Name of the front-door-rules-engine (path parameter rulesEngineName).",
  ).optional(),
  "properties": RulesEnginePropertiesInput.describe(
    "Properties of the Rules Engine Configuration.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/frontDoors/rulesEngines. Registered at `@swamp/azure/network-front-door/front-door-rules-engine`. */
export const model = {
  type: "@swamp/azure/network-front-door/front-door-rules-engine",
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
        "Microsoft.Network/frontDoors/rulesEngines as last read from Azure",
      schema: RulesEngine,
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
        "A front-door-rules-engine found by list, named from its ARM ID",
      schema: RulesEngine,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the front-door-rules-engine, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets a Rules Engine Configuration with the specified name within the specified Front Door.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the front-door-rules-engine is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes an existing Rules Engine Configuration with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List front-door-rules-engine resources; each is stored as an item named from its ARM ID. Operations: listByFrontDoor.",
      arguments: z.object({
        listOperation: z.enum(["listByFrontDoor"]).default("listByFrontDoor")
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
