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

// Auto-generated extension model for @swamp/azure/appplatform/spring-api-portal
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppPlatform/Spring/apiPortals.
 *
 * Get the API portal and its properties.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apiPortals/{apiPortalName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apiPortals/{apiPortalName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apiPortals/{apiPortalName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apiPortals",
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
  "validateDomain": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apiPortals/{apiPortalName}/validateDomain",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
    ],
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
    "resourceType": "Spring/apiPortals",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apiPortals/{apiPortalName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "apiPortalName": "name",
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
        "properties.public",
        "2022-12-01",
        null,
      ],
      [
        "properties.httpsOnly",
        "2022-12-01",
        null,
      ],
      [
        "properties.gatewayIds",
        "2022-12-01",
        null,
      ],
      [
        "properties.sourceUrls",
        "2022-12-01",
        null,
      ],
      [
        "properties.ssoProperties",
        "2022-12-01",
        null,
      ],
      [
        "properties.ssoProperties.scope",
        "2022-12-01",
        null,
      ],
      [
        "properties.ssoProperties.clientId",
        "2022-12-01",
        null,
      ],
      [
        "properties.ssoProperties.clientSecret",
        "2022-12-01",
        null,
      ],
      [
        "properties.ssoProperties.issuerUri",
        "2022-12-01",
        null,
      ],
      [
        "properties.apiTryOutEnabledState",
        "2023-12-01",
        null,
      ],
      [
        "sku",
        "2022-12-01",
        null,
      ],
      [
        "sku.name",
        "2022-12-01",
        null,
      ],
      [
        "sku.tier",
        "2022-12-01",
        null,
      ],
      [
        "sku.capacity",
        "2022-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SsoPropertiesInput = z.object({
  "scope": z.array(z.string()).describe(
    "It defines the specific actions applications can be allowed to do on a user's behalf",
  ).nullish(),
  "clientId": z.string().describe("The public identifier for the application")
    .nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "The secret known only to the application and the authorization server",
  ).nullish(),
  "issuerUri": z.string().describe("The URI of Issuer Identifier").nullish(),
});

const ApiPortalPropertiesInput = z.object({
  "public": z.boolean().describe(
    "Indicates whether the API portal exposes endpoint.",
  ).nullish(),
  "httpsOnly": z.boolean().describe("Indicate if only https is allowed.")
    .nullish(),
  "gatewayIds": z.array(z.string()).describe(
    "The array of resource Ids of gateway to integrate with API portal.",
  ).nullish(),
  "sourceUrls": z.array(z.string()).describe(
    "Collection of OpenAPI source URL locations.",
  ).nullish(),
  "ssoProperties": SsoPropertiesInput.describe(
    "Single sign-on related configuration",
  ).nullish(),
  "apiTryOutEnabledState": z.string().describe(
    "Indicates whether the API try-out feature is enabled or disabled. When enabled, users can try out the API by sending requests and viewing responses in API portal. When disabled, users cannot try out the API. Known values: Enabled, Disabled.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe("Name of the Sku").nullish(),
  "tier": z.string().describe("Tier of the Sku").nullish(),
  "capacity": z.number().int().describe(
    "Current capacity of the target resource",
  ).nullish(),
});

const SsoPropertiesCreate: z.ZodType = z.object({
  "scope": z.array(z.string()).nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "issuerUri": z.string().nullish(),
});

const ApiPortalPropertiesCreate: z.ZodType = z.object({
  "public": z.boolean().nullish(),
  "httpsOnly": z.boolean().nullish(),
  "gatewayIds": z.array(z.string()).nullish(),
  "sourceUrls": z.array(z.string()).nullish(),
  "ssoProperties": SsoPropertiesCreate.nullish(),
  "apiTryOutEnabledState": z.string().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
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

const SsoProperties = z.looseObject({
  "scope": z.array(z.string()).describe(
    "It defines the specific actions applications can be allowed to do on a user's behalf",
  ).nullish(),
  "clientId": z.string().describe("The public identifier for the application")
    .nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "The secret known only to the application and the authorization server",
  ).nullish(),
  "issuerUri": z.string().describe("The URI of Issuer Identifier").nullish(),
});

const ApiPortalResourceRequests = z.looseObject({
  "cpu": z.string().describe("CPU allocated to each API portal instance")
    .nullish(),
  "memory": z.string().describe("Memory allocated to each API portal instance")
    .nullish(),
});

const ApiPortalInstance = z.looseObject({
  "name": z.string().describe("Name of the API portal instance").nullish(),
  "status": z.string().describe("Status of the API portal instance").nullish(),
});

const ApiPortalProperties = z.looseObject({
  "provisioningState": z.string().describe("State of the API portal.")
    .nullish(),
  "public": z.boolean().describe(
    "Indicates whether the API portal exposes endpoint.",
  ).nullish(),
  "url": z.string().describe(
    "URL of the API portal, exposed when 'public' is true.",
  ).nullish(),
  "httpsOnly": z.boolean().describe("Indicate if only https is allowed.")
    .nullish(),
  "gatewayIds": z.array(z.string()).describe(
    "The array of resource Ids of gateway to integrate with API portal.",
  ).nullish(),
  "sourceUrls": z.array(z.string()).describe(
    "Collection of OpenAPI source URL locations.",
  ).nullish(),
  "ssoProperties": SsoProperties.describe(
    "Single sign-on related configuration",
  ).nullish(),
  "resourceRequests": ApiPortalResourceRequests.describe(
    "The requested resource quantity for required CPU and Memory.",
  ).nullish(),
  "instances": z.array(ApiPortalInstance).describe(
    "Collection of instances belong to API portal.",
  ).nullish(),
  "apiTryOutEnabledState": z.string().describe(
    "Indicates whether the API try-out feature is enabled or disabled. When enabled, users can try out the API by sending requests and viewing responses in API portal. When disabled, users cannot try out the API.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("Name of the Sku").nullish(),
  "tier": z.string().describe("Tier of the Sku").nullish(),
  "capacity": z.number().int().describe(
    "Current capacity of the target resource",
  ).nullish(),
});

const ApiPortalResource = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource.")
    .nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": ApiPortalProperties.describe("API portal properties payload")
    .nullish(),
  "sku": Sku.describe("Sku of the API portal resource").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ApiPortalPropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the spring-api-portal (path parameter apiPortalName).",
  ).optional(),
  "properties": ApiPortalPropertiesInput.describe(
    "API portal properties payload",
  ).nullish(),
  "sku": SkuInput.describe("Sku of the API portal resource").nullish(),
});

/** Swamp extension model for Microsoft.AppPlatform/Spring/apiPortals. Registered at `@swamp/azure/appplatform/spring-api-portal`. */
export const model = {
  type: "@swamp/azure/appplatform/spring-api-portal",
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
        "Microsoft.AppPlatform/Spring/apiPortals as last read from Azure",
      schema: ApiPortalResource,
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
      description: "A spring-api-portal found by list, named from its ARM ID",
      schema: ApiPortalResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the spring-api-portal, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the API portal and its properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the spring-api-portal is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete the default API portal.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List spring-api-portal resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "validateDomain": {
      description: "Check the domains are valid as well as not in use.",
      arguments: z.object({
        "nameArg": z.string().describe("Name to be validated").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateDomain"],
          "validateDomain",
          args,
          true,
        ),
    },
  },
};
