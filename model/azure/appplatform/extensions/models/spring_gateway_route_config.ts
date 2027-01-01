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

// Auto-generated extension model for @swamp/azure/appplatform/spring-gateway-route-config
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppPlatform/Spring/gateways/routeConfigs.
 *
 * Get the Spring Cloud Gateway route configs.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/gateways/{gatewayName}/routeConfigs/{routeConfigName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-03-01-preview",
      "2022-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/gateways/{gatewayName}/routeConfigs/{routeConfigName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-03-01-preview",
      "2022-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/gateways/{gatewayName}/routeConfigs/{routeConfigName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-03-01-preview",
      "2022-01-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/gateways/{gatewayName}/routeConfigs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-03-01-preview",
      "2022-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppPlatform",
    "resourceType": "Spring/gateways/routeConfigs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/gateways/{gatewayName}/routeConfigs/{routeConfigName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "gatewayName": "gatewayName",
      "routeConfigName": "name",
    },
    "knownApiVersions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-03-01-preview",
      "2022-01-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2022-12-01",
        null,
      ],
      [
        "properties.appResourceId",
        "2022-12-01",
        null,
      ],
      [
        "properties.openApi",
        "2022-12-01",
        null,
      ],
      [
        "properties.openApi.uri",
        "2022-12-01",
        null,
      ],
      [
        "properties.protocol",
        "2022-12-01",
        null,
      ],
      [
        "properties.routes",
        "2022-12-01",
        null,
      ],
      [
        "properties.routes[].title",
        "2022-12-01",
        null,
      ],
      [
        "properties.routes[].description",
        "2022-12-01",
        null,
      ],
      [
        "properties.routes[].uri",
        "2022-12-01",
        null,
      ],
      [
        "properties.routes[].ssoEnabled",
        "2022-12-01",
        null,
      ],
      [
        "properties.routes[].tokenRelay",
        "2022-12-01",
        null,
      ],
      [
        "properties.routes[].predicates",
        "2022-12-01",
        null,
      ],
      [
        "properties.routes[].filters",
        "2022-12-01",
        null,
      ],
      [
        "properties.routes[].order",
        "2022-12-01",
        null,
      ],
      [
        "properties.routes[].tags",
        "2022-12-01",
        null,
      ],
      [
        "properties.ssoEnabled",
        "2023-12-01",
        null,
      ],
      [
        "properties.predicates",
        "2023-12-01",
        null,
      ],
      [
        "properties.filters",
        "2023-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const GatewayRouteConfigOpenApiPropertiesInput = z.object({
  "uri": z.string().describe("The URI of OpenAPI specification.").nullish(),
});

const GatewayApiRouteInput = z.object({
  "title": z.string().describe(
    "A title, will be applied to methods in the generated OpenAPI documentation.",
  ).nullish(),
  "description": z.string().describe(
    "A description, will be applied to methods in the generated OpenAPI documentation.",
  ).nullish(),
  "uri": z.string().describe("Full uri, will override `appName`.").nullish(),
  "ssoEnabled": z.boolean().describe("Enable sso validation.").nullish(),
  "tokenRelay": z.boolean().describe(
    "Pass currently-authenticated user's identity token to application service, default is 'false'",
  ).nullish(),
  "predicates": z.array(z.string()).describe(
    "A number of conditions to evaluate a route for each request. Each predicate may be evaluated against request headers and parameter values. All of the predicates associated with a route must evaluate to true for the route to be matched to the request.",
  ).nullish(),
  "filters": z.array(z.string()).describe(
    "To modify the request before sending it to the target endpoint, or the received response.",
  ).nullish(),
  "order": z.number().int().describe("Route processing order.").nullish(),
  "tags": z.array(z.string()).describe(
    "Classification tags, will be applied to methods in the generated OpenAPI documentation.",
  ).nullish(),
});

const GatewayRouteConfigPropertiesInput = z.object({
  "appResourceId": z.string().describe(
    "The resource Id of the Azure Spring Apps app, required unless route defines `uri`.",
  ).nullish(),
  "openApi": GatewayRouteConfigOpenApiPropertiesInput.describe(
    "OpenAPI properties of Spring Cloud Gateway route config.",
  ).nullish(),
  "protocol": z.string().describe(
    "Protocol of routed Azure Spring Apps applications. Known values: HTTP, HTTPS.",
  ).nullish(),
  "routes": z.array(GatewayApiRouteInput).describe(
    "Array of API routes, each route contains properties such as `title`, `uri`, `ssoEnabled`, `predicates`, `filters`.",
  ).nullish(),
  "ssoEnabled": z.boolean().describe("Enable Single Sign-On in app level.")
    .nullish(),
  "predicates": z.array(z.string()).describe(
    "A number of conditions to evaluate a route for each request in app level. Each predicate may be evaluated against request headers and parameter values. All of the predicates associated with a route must evaluate to true for the route to be matched to the request.",
  ).nullish(),
  "filters": z.array(z.string()).describe(
    "To modify the request before sending it to the target endpoint, or the received response in app level.",
  ).nullish(),
});

const GatewayRouteConfigOpenApiPropertiesCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
});

const GatewayApiRouteCreate: z.ZodType = z.object({
  "title": z.string().nullish(),
  "description": z.string().nullish(),
  "uri": z.string().nullish(),
  "ssoEnabled": z.boolean().nullish(),
  "tokenRelay": z.boolean().nullish(),
  "predicates": z.array(z.string()).nullish(),
  "filters": z.array(z.string()).nullish(),
  "order": z.number().int().nullish(),
  "tags": z.array(z.string()).nullish(),
});

const GatewayRouteConfigPropertiesCreate: z.ZodType = z.object({
  "appResourceId": z.string().nullish(),
  "openApi": GatewayRouteConfigOpenApiPropertiesCreate.nullish(),
  "protocol": z.string().nullish(),
  "routes": z.array(GatewayApiRouteCreate).nullish(),
  "ssoEnabled": z.boolean().nullish(),
  "predicates": z.array(z.string()).nullish(),
  "filters": z.array(z.string()).nullish(),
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
    "The timestamp of resource modification (UTC).",
  ).nullish(),
});

const GatewayRouteConfigOpenApiProperties = z.looseObject({
  "uri": z.string().describe("The URI of OpenAPI specification.").nullish(),
});

const GatewayApiRoute = z.looseObject({
  "title": z.string().describe(
    "A title, will be applied to methods in the generated OpenAPI documentation.",
  ).nullish(),
  "description": z.string().describe(
    "A description, will be applied to methods in the generated OpenAPI documentation.",
  ).nullish(),
  "uri": z.string().describe("Full uri, will override `appName`.").nullish(),
  "ssoEnabled": z.boolean().describe("Enable sso validation.").nullish(),
  "tokenRelay": z.boolean().describe(
    "Pass currently-authenticated user's identity token to application service, default is 'false'",
  ).nullish(),
  "predicates": z.array(z.string()).describe(
    "A number of conditions to evaluate a route for each request. Each predicate may be evaluated against request headers and parameter values. All of the predicates associated with a route must evaluate to true for the route to be matched to the request.",
  ).nullish(),
  "filters": z.array(z.string()).describe(
    "To modify the request before sending it to the target endpoint, or the received response.",
  ).nullish(),
  "order": z.number().int().describe("Route processing order.").nullish(),
  "tags": z.array(z.string()).describe(
    "Classification tags, will be applied to methods in the generated OpenAPI documentation.",
  ).nullish(),
});

const GatewayRouteConfigProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "State of the Spring Cloud Gateway route config.",
  ).nullish(),
  "appResourceId": z.string().describe(
    "The resource Id of the Azure Spring Apps app, required unless route defines `uri`.",
  ).nullish(),
  "openApi": GatewayRouteConfigOpenApiProperties.describe(
    "OpenAPI properties of Spring Cloud Gateway route config.",
  ).nullish(),
  "protocol": z.string().describe(
    "Protocol of routed Azure Spring Apps applications.",
  ).nullish(),
  "routes": z.array(GatewayApiRoute).describe(
    "Array of API routes, each route contains properties such as `title`, `uri`, `ssoEnabled`, `predicates`, `filters`.",
  ).nullish(),
  "ssoEnabled": z.boolean().describe("Enable Single Sign-On in app level.")
    .nullish(),
  "predicates": z.array(z.string()).describe(
    "A number of conditions to evaluate a route for each request in app level. Each predicate may be evaluated against request headers and parameter values. All of the predicates associated with a route must evaluate to true for the route to be matched to the request.",
  ).nullish(),
  "filters": z.array(z.string()).describe(
    "To modify the request before sending it to the target endpoint, or the received response in app level.",
  ).nullish(),
});

const GatewayRouteConfigResource = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource.")
    .nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": GatewayRouteConfigProperties.describe(
    "API route config of the Spring Cloud Gateway",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": GatewayRouteConfigPropertiesCreate.nullish(),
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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "gatewayName": z.string().describe("Path parameter gatewayName.").optional(),
  "name": z.string().describe(
    "Name of the spring-gateway-route-config (path parameter routeConfigName).",
  ).optional(),
  "properties": GatewayRouteConfigPropertiesInput.describe(
    "API route config of the Spring Cloud Gateway",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AppPlatform/Spring/gateways/routeConfigs. Registered at `@swamp/azure/appplatform/spring-gateway-route-config`. */
export const model = {
  type: "@swamp/azure/appplatform/spring-gateway-route-config",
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
        "Microsoft.AppPlatform/Spring/gateways/routeConfigs as last read from Azure",
      schema: GatewayRouteConfigResource,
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
        "A spring-gateway-route-config found by list, named from its ARM ID",
      schema: GatewayRouteConfigResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the spring-gateway-route-config, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the Spring Cloud Gateway route configs.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the spring-gateway-route-config is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete the Spring Cloud Gateway route config.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List spring-gateway-route-config resources; each is stored as an item named from its ARM ID. Operations: list.",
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
