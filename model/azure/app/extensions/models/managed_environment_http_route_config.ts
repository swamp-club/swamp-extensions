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

// Auto-generated extension model for @swamp/azure/app/managed-environment-http-route-config
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/managedEnvironments/httpRouteConfigs.
 *
 * A set of host names and http request routing rules for a Container App Environment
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/httpRouteConfigs/{httpRouteName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2024-10-02-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/httpRouteConfigs/{httpRouteName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2024-10-02-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/httpRouteConfigs/{httpRouteName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2024-10-02-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/httpRouteConfigs/{httpRouteName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2024-10-02-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/httpRouteConfigs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2024-10-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "managedEnvironments/httpRouteConfigs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/httpRouteConfigs/{httpRouteName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "environmentName": "environmentName",
      "httpRouteName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2024-10-02-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2025-07-01",
        null,
      ],
      [
        "properties.customDomains",
        "2025-07-01",
        null,
      ],
      [
        "properties.customDomains[].name",
        "2025-07-01",
        null,
      ],
      [
        "properties.customDomains[].bindingType",
        "2025-07-01",
        null,
      ],
      [
        "properties.customDomains[].certificateId",
        "2025-07-01",
        null,
      ],
      [
        "properties.rules",
        "2025-07-01",
        null,
      ],
      [
        "properties.rules[].targets",
        "2025-07-01",
        null,
      ],
      [
        "properties.rules[].targets[].containerApp",
        "2025-07-01",
        null,
      ],
      [
        "properties.rules[].targets[].revision",
        "2025-07-01",
        null,
      ],
      [
        "properties.rules[].targets[].label",
        "2025-07-01",
        null,
      ],
      [
        "properties.rules[].targets[].weight",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.rules[].routes",
        "2025-07-01",
        null,
      ],
      [
        "properties.rules[].routes[].match",
        "2025-07-01",
        null,
      ],
      [
        "properties.rules[].routes[].match.prefix",
        "2025-07-01",
        null,
      ],
      [
        "properties.rules[].routes[].match.path",
        "2025-07-01",
        null,
      ],
      [
        "properties.rules[].routes[].match.pathSeparatedPrefix",
        "2025-07-01",
        null,
      ],
      [
        "properties.rules[].routes[].match.caseSensitive",
        "2025-07-01",
        null,
      ],
      [
        "properties.rules[].routes[].action",
        "2025-07-01",
        null,
      ],
      [
        "properties.rules[].routes[].action.prefixRewrite",
        "2025-07-01",
        null,
      ],
      [
        "properties.rules[].description",
        "2025-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CustomDomainInput = z.object({
  "name": z.string().describe("Hostname."),
  "bindingType": z.string().describe(
    "Custom Domain binding type. Known values: Disabled, SniEnabled, Auto.",
  ).nullish(),
  "certificateId": z.string().describe(
    "Resource Id of the Certificate to be bound to this hostname. Must exist in the Managed Environment.",
  ).nullish(),
});

const HttpRouteTargetInput = z.object({
  "containerApp": z.string().describe(
    "Container App Name to route requests to",
  ),
  "revision": z.string().describe("Revision to route requests to").nullish(),
  "label": z.string().describe("Label to route requests to").nullish(),
  "weight": z.number().int().describe("Weighted routing").nullish(),
});

const HttpRouteMatchInput = z.object({
  "prefix": z.string().describe("match on all prefix's. Not exact").nullish(),
  "path": z.string().describe("match on exact path").nullish(),
  "pathSeparatedPrefix": z.string().describe("match on all prefix's. Not exact")
    .nullish(),
  "caseSensitive": z.boolean().describe("path case sensitive, default is true")
    .nullish(),
});

const HttpRouteActionInput = z.object({
  "prefixRewrite": z.string().describe("Rewrite prefix, default is no rewrites")
    .nullish(),
});

const HttpRouteInput = z.object({
  "match": HttpRouteMatchInput.describe("Conditions route will match on")
    .nullish(),
  "action": HttpRouteActionInput.describe(
    "Once route is matched, what is the desired action",
  ).nullish(),
});

const HttpRouteRuleInput = z.object({
  "targets": z.array(HttpRouteTargetInput).describe(
    "Targets- container apps, revisions, labels",
  ).nullish(),
  "routes": z.array(HttpRouteInput).describe(
    "Routing configuration that will allow matches on specific paths/headers.",
  ).nullish(),
  "description": z.string().describe("Description of rule. Optional.")
    .nullish(),
});

const HttpRouteConfigPropertiesInput = z.object({
  "customDomains": z.array(CustomDomainInput).describe(
    "Custom domain bindings for http Routes' hostnames.",
  ).nullish(),
  "rules": z.array(HttpRouteRuleInput).describe(
    "Routing Rules for http route resource.",
  ).nullish(),
});

const CustomDomainCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "bindingType": z.string().nullish(),
  "certificateId": z.string().nullish(),
});

const HttpRouteTargetCreate: z.ZodType = z.object({
  "containerApp": z.string().nullish(),
  "revision": z.string().nullish(),
  "label": z.string().nullish(),
  "weight": z.number().int().nullish(),
});

const HttpRouteMatchCreate: z.ZodType = z.object({
  "prefix": z.string().nullish(),
  "path": z.string().nullish(),
  "pathSeparatedPrefix": z.string().nullish(),
  "caseSensitive": z.boolean().nullish(),
});

const HttpRouteActionCreate: z.ZodType = z.object({
  "prefixRewrite": z.string().nullish(),
});

const HttpRouteCreate: z.ZodType = z.object({
  "match": HttpRouteMatchCreate.nullish(),
  "action": HttpRouteActionCreate.nullish(),
});

const HttpRouteRuleCreate: z.ZodType = z.object({
  "targets": z.array(HttpRouteTargetCreate).nullish(),
  "routes": z.array(HttpRouteCreate).nullish(),
  "description": z.string().nullish(),
});

const HttpRouteConfigPropertiesCreate: z.ZodType = z.object({
  "customDomains": z.array(CustomDomainCreate).nullish(),
  "rules": z.array(HttpRouteRuleCreate).nullish(),
});

const CustomDomainUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "bindingType": z.string().nullish(),
  "certificateId": z.string().nullish(),
});

const HttpRouteTargetUpdate: z.ZodType = z.object({
  "containerApp": z.string().nullish(),
  "revision": z.string().nullish(),
  "label": z.string().nullish(),
  "weight": z.number().int().nullish(),
});

const HttpRouteMatchUpdate: z.ZodType = z.object({
  "prefix": z.string().nullish(),
  "path": z.string().nullish(),
  "pathSeparatedPrefix": z.string().nullish(),
  "caseSensitive": z.boolean().nullish(),
});

const HttpRouteActionUpdate: z.ZodType = z.object({
  "prefixRewrite": z.string().nullish(),
});

const HttpRouteUpdate: z.ZodType = z.object({
  "match": HttpRouteMatchUpdate.nullish(),
  "action": HttpRouteActionUpdate.nullish(),
});

const HttpRouteRuleUpdate: z.ZodType = z.object({
  "targets": z.array(HttpRouteTargetUpdate).nullish(),
  "routes": z.array(HttpRouteUpdate).nullish(),
  "description": z.string().nullish(),
});

const HttpRouteConfigPropertiesUpdate: z.ZodType = z.object({
  "customDomains": z.array(CustomDomainUpdate).nullish(),
  "rules": z.array(HttpRouteRuleUpdate).nullish(),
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

const HttpRouteProvisioningErrors = z.looseObject({
  "timestamp": z.string().describe("Timestamp error occured at").nullish(),
  "message": z.string().describe("Description or error message").nullish(),
});

const CustomDomain = z.looseObject({
  "name": z.string().describe("Hostname.").nullish(),
  "bindingType": z.string().describe("Custom Domain binding type.").nullish(),
  "certificateId": z.string().describe(
    "Resource Id of the Certificate to be bound to this hostname. Must exist in the Managed Environment.",
  ).nullish(),
});

const HttpRouteTarget = z.looseObject({
  "containerApp": z.string().describe("Container App Name to route requests to")
    .nullish(),
  "revision": z.string().describe("Revision to route requests to").nullish(),
  "label": z.string().describe("Label to route requests to").nullish(),
  "weight": z.number().int().describe("Weighted routing").nullish(),
});

const HttpRouteMatch = z.looseObject({
  "prefix": z.string().describe("match on all prefix's. Not exact").nullish(),
  "path": z.string().describe("match on exact path").nullish(),
  "pathSeparatedPrefix": z.string().describe("match on all prefix's. Not exact")
    .nullish(),
  "caseSensitive": z.boolean().describe("path case sensitive, default is true")
    .nullish(),
});

const HttpRouteAction = z.looseObject({
  "prefixRewrite": z.string().describe("Rewrite prefix, default is no rewrites")
    .nullish(),
});

const HttpRoute = z.looseObject({
  "match": HttpRouteMatch.describe("Conditions route will match on").nullish(),
  "action": HttpRouteAction.describe(
    "Once route is matched, what is the desired action",
  ).nullish(),
});

const HttpRouteRule = z.looseObject({
  "targets": z.array(HttpRouteTarget).describe(
    "Targets- container apps, revisions, labels",
  ).nullish(),
  "routes": z.array(HttpRoute).describe(
    "Routing configuration that will allow matches on specific paths/headers.",
  ).nullish(),
  "description": z.string().describe("Description of rule. Optional.")
    .nullish(),
});

const HttpRouteConfigProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the Http Route Config in cluster",
  ).nullish(),
  "provisioningErrors": z.array(HttpRouteProvisioningErrors).describe(
    "List of errors when trying to reconcile http routes",
  ).nullish(),
  "fqdn": z.string().describe("FQDN of the route resource.").nullish(),
  "customDomains": z.array(CustomDomain).describe(
    "Custom domain bindings for http Routes' hostnames.",
  ).nullish(),
  "rules": z.array(HttpRouteRule).describe(
    "Routing Rules for http route resource.",
  ).nullish(),
});

const HttpRouteConfig = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Http Route Config Resource.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": HttpRouteConfigProperties.describe(
    "Http Route Config properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": HttpRouteConfigPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": HttpRouteConfigPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "environmentName": z.string().describe("Path parameter environmentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the managed-environment-http-route-config (path parameter httpRouteName).",
  ).optional(),
  "properties": HttpRouteConfigPropertiesInput.describe(
    "Http Route Config properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.App/managedEnvironments/httpRouteConfigs. Registered at `@swamp/azure/app/managed-environment-http-route-config`. */
export const model = {
  type: "@swamp/azure/app/managed-environment-http-route-config",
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
        "Microsoft.App/managedEnvironments/httpRouteConfigs as last read from Azure",
      schema: HttpRouteConfig,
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
        "A managed-environment-http-route-config found by list, named from its ARM ID",
      schema: HttpRouteConfig,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-environment-http-route-config, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the specified Managed Http Route Config.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-environment-http-route-config is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Patches an http route config resource. Only patching of tags is supported",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified Managed Http Route.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-environment-http-route-config resources; each is stored as an item named from its ARM ID. Operations: list.",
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
