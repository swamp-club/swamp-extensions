// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/cdn/profile-afd-endpoint-route
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cdn/profiles/afdEndpoints/routes.
 *
 * Friendly Routes name mapping to the any Routes or secret related information.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/afdEndpoints/{endpointName}/routes/{routeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/afdEndpoints/{endpointName}/routes/{routeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/afdEndpoints/{endpointName}/routes/{routeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/afdEndpoints/{endpointName}/routes/{routeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "list:listByEndpoint": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/afdEndpoints/{endpointName}/routes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cdn",
    "resourceType": "profiles/afdEndpoints/routes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/afdEndpoints/{endpointName}/routes/{routeName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "profileName": "profileName",
      "endpointName": "endpointName",
      "routeName": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "properties.cacheConfiguration",
        "2021-06-01",
        null,
      ],
      [
        "properties.cacheConfiguration.queryStringCachingBehavior",
        "2021-06-01",
        null,
      ],
      [
        "properties.cacheConfiguration.queryParameters",
        "2021-06-01",
        null,
      ],
      [
        "properties.cacheConfiguration.compressionSettings",
        "2021-06-01",
        null,
      ],
      [
        "properties.cacheConfiguration.compressionSettings.contentTypesToCompress",
        "2021-06-01",
        null,
      ],
      [
        "properties.cacheConfiguration.compressionSettings.isCompressionEnabled",
        "2021-06-01",
        null,
      ],
      [
        "properties.grpcState",
        "2025-12-01",
        "2025-12-01",
      ],
    ],
  },
  read: OPS.get,
};

const ActivatedResourceReferenceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const ResourceReferenceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const CompressionSettingsInput = z.object({
  "contentTypesToCompress": z.array(z.string()).describe(
    "List of content types on which compression applies. The value should be a valid MIME type.",
  ).nullish(),
  "isCompressionEnabled": z.boolean().describe(
    "Indicates whether content compression is enabled on AzureFrontDoor. Default value is false. If compression is enabled, content will be served as compressed if user requests for a compressed version. Content won't be compressed on AzureFrontDoor when requested content is smaller than 1 byte or larger than 1 MB.",
  ).nullish(),
});

const AfdRouteCacheConfigurationInput = z.object({
  "queryStringCachingBehavior": z.string().describe(
    "Defines how Frontdoor caches requests that include query strings. You can ignore any query strings when caching, ignore specific query strings, cache every request with a unique URL, or cache specific query strings. Known values: IgnoreQueryString, UseQueryString, IgnoreSpecifiedQueryStrings, IncludeSpecifiedQueryStrings.",
  ).nullish(),
  "queryParameters": z.string().describe(
    "query parameters to include or exclude (comma separated).",
  ).nullish(),
  "compressionSettings": CompressionSettingsInput.describe(
    "compression settings.",
  ).nullish(),
});

const RoutePropertiesInput = z.object({
  "customDomains": z.array(ActivatedResourceReferenceInput).describe(
    "Domains referenced by this endpoint.",
  ).nullish(),
  "originGroup": ResourceReferenceInput.describe(
    "A reference to the origin group.",
  ).nullish(),
  "originPath": z.string().describe(
    "A directory path on the origin that AzureFrontDoor can use to retrieve content from, e.g. contoso.cloudapp.net/originpath.",
  ).nullish(),
  "ruleSets": z.array(ResourceReferenceInput).describe(
    "rule sets referenced by this endpoint.",
  ).nullish(),
  "supportedProtocols": z.array(z.string()).describe(
    "List of supported protocols for this route.",
  ).nullish(),
  "patternsToMatch": z.array(z.string()).describe(
    "The route patterns of the rule.",
  ).nullish(),
  "cacheConfiguration": AfdRouteCacheConfigurationInput.describe(
    "The caching configuration for this route. To disable caching, do not provide a cacheConfiguration object.",
  ).nullish(),
  "forwardingProtocol": z.string().describe(
    "Protocol this rule will use when forwarding traffic to backends. Known values: HttpOnly, HttpsOnly, MatchRequest.",
  ).nullish(),
  "linkToDefaultDomain": z.string().describe(
    "whether this route will be linked to the default endpoint domain. Known values: Enabled, Disabled.",
  ).nullish(),
  "httpsRedirect": z.string().describe(
    "Whether to automatically redirect HTTP traffic to HTTPS traffic. Note that this is a easy way to set up this rule and it will be the first rule that gets executed. Known values: Enabled, Disabled.",
  ).nullish(),
  "enabledState": z.string().describe(
    "Whether to enable use of this rule. Permitted values are 'Enabled' or 'Disabled' Known values: Enabled, Disabled.",
  ).nullish(),
  "grpcState": z.string().describe(
    "Whether or not gRPC is enabled on this route. Permitted values are 'Enabled' or 'Disabled' Known values: Enabled, Disabled.",
  ).nullish(),
});

const ActivatedResourceReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ResourceReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const CompressionSettingsCreate: z.ZodType = z.object({
  "contentTypesToCompress": z.array(z.string()).nullish(),
  "isCompressionEnabled": z.boolean().nullish(),
});

const AfdRouteCacheConfigurationCreate: z.ZodType = z.object({
  "queryStringCachingBehavior": z.string().nullish(),
  "queryParameters": z.string().nullish(),
  "compressionSettings": CompressionSettingsCreate.nullish(),
});

const RoutePropertiesCreate: z.ZodType = z.object({
  "customDomains": z.array(ActivatedResourceReferenceCreate).nullish(),
  "originGroup": ResourceReferenceCreate.nullish(),
  "originPath": z.string().nullish(),
  "ruleSets": z.array(ResourceReferenceCreate).nullish(),
  "supportedProtocols": z.array(z.string()).nullish(),
  "patternsToMatch": z.array(z.string()).nullish(),
  "cacheConfiguration": AfdRouteCacheConfigurationCreate.nullish(),
  "forwardingProtocol": z.string().nullish(),
  "linkToDefaultDomain": z.string().nullish(),
  "httpsRedirect": z.string().nullish(),
  "enabledState": z.string().nullish(),
  "grpcState": z.string().nullish(),
});

const ActivatedResourceReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ResourceReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const CompressionSettingsUpdate: z.ZodType = z.object({
  "contentTypesToCompress": z.array(z.string()).nullish(),
  "isCompressionEnabled": z.boolean().nullish(),
});

const AfdRouteCacheConfigurationUpdate: z.ZodType = z.object({
  "queryStringCachingBehavior": z.string().nullish(),
  "queryParameters": z.string().nullish(),
  "compressionSettings": CompressionSettingsUpdate.nullish(),
});

const RouteUpdatePropertiesParametersUpdate: z.ZodType = z.object({
  "customDomains": z.array(ActivatedResourceReferenceUpdate).nullish(),
  "originGroup": ResourceReferenceUpdate.nullish(),
  "originPath": z.string().nullish(),
  "ruleSets": z.array(ResourceReferenceUpdate).nullish(),
  "supportedProtocols": z.array(z.string()).nullish(),
  "patternsToMatch": z.array(z.string()).nullish(),
  "cacheConfiguration": AfdRouteCacheConfigurationUpdate.nullish(),
  "forwardingProtocol": z.string().nullish(),
  "linkToDefaultDomain": z.string().nullish(),
  "httpsRedirect": z.string().nullish(),
  "enabledState": z.string().nullish(),
  "grpcState": z.string().nullish(),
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

const ActivatedResourceReference = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "isActive": z.boolean().describe("Whether the resource is active or inactive")
    .nullish(),
});

const ResourceReference = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const CompressionSettings = z.looseObject({
  "contentTypesToCompress": z.array(z.string()).describe(
    "List of content types on which compression applies. The value should be a valid MIME type.",
  ).nullish(),
  "isCompressionEnabled": z.boolean().describe(
    "Indicates whether content compression is enabled on AzureFrontDoor. Default value is false. If compression is enabled, content will be served as compressed if user requests for a compressed version. Content won't be compressed on AzureFrontDoor when requested content is smaller than 1 byte or larger than 1 MB.",
  ).nullish(),
});

const AfdRouteCacheConfiguration = z.looseObject({
  "queryStringCachingBehavior": z.string().describe(
    "Defines how Frontdoor caches requests that include query strings. You can ignore any query strings when caching, ignore specific query strings, cache every request with a unique URL, or cache specific query strings.",
  ).nullish(),
  "queryParameters": z.string().describe(
    "query parameters to include or exclude (comma separated).",
  ).nullish(),
  "compressionSettings": CompressionSettings.describe("compression settings.")
    .nullish(),
});

const RouteProperties = z.looseObject({
  "endpointName": z.string().describe(
    "The name of the endpoint which holds the route.",
  ).nullish(),
  "customDomains": z.array(ActivatedResourceReference).describe(
    "Domains referenced by this endpoint.",
  ).nullish(),
  "originGroup": ResourceReference.describe("A reference to the origin group.")
    .nullish(),
  "originPath": z.string().describe(
    "A directory path on the origin that AzureFrontDoor can use to retrieve content from, e.g. contoso.cloudapp.net/originpath.",
  ).nullish(),
  "ruleSets": z.array(ResourceReference).describe(
    "rule sets referenced by this endpoint.",
  ).nullish(),
  "supportedProtocols": z.array(z.string()).describe(
    "List of supported protocols for this route.",
  ).nullish(),
  "patternsToMatch": z.array(z.string()).describe(
    "The route patterns of the rule.",
  ).nullish(),
  "cacheConfiguration": AfdRouteCacheConfiguration.describe(
    "The caching configuration for this route. To disable caching, do not provide a cacheConfiguration object.",
  ).nullish(),
  "forwardingProtocol": z.string().describe(
    "Protocol this rule will use when forwarding traffic to backends.",
  ).nullish(),
  "linkToDefaultDomain": z.string().describe(
    "whether this route will be linked to the default endpoint domain.",
  ).nullish(),
  "httpsRedirect": z.string().describe(
    "Whether to automatically redirect HTTP traffic to HTTPS traffic. Note that this is a easy way to set up this rule and it will be the first rule that gets executed.",
  ).nullish(),
  "enabledState": z.string().describe(
    "Whether to enable use of this rule. Permitted values are 'Enabled' or 'Disabled'",
  ).nullish(),
  "grpcState": z.string().describe(
    "Whether or not gRPC is enabled on this route. Permitted values are 'Enabled' or 'Disabled'",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning status").nullish(),
  "deploymentStatus": z.string().nullish(),
});

const Route = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the routing rule.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RouteProperties.describe(
    "The JSON object that contains the properties of the Routes to create.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RoutePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": RouteUpdatePropertiesParametersUpdate.nullish(),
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
  "profileName": z.string().describe("Path parameter profileName.").optional(),
  "endpointName": z.string().describe("Path parameter endpointName.")
    .optional(),
  "name": z.string().describe(
    "Name of the profile-afd-endpoint-route (path parameter routeName).",
  ).optional(),
  "properties": z.object({
    "customDomains": z.array(ActivatedResourceReferenceInput).describe(
      "Domains referenced by this endpoint.",
    ).nullish(),
    "originGroup": ResourceReferenceInput.describe(
      "A reference to the origin group.",
    ).nullish(),
    "originPath": z.string().describe(
      "A directory path on the origin that AzureFrontDoor can use to retrieve content from, e.g. contoso.cloudapp.net/originpath.",
    ).nullish(),
    "ruleSets": z.array(ResourceReferenceInput).describe(
      "rule sets referenced by this endpoint.",
    ).nullish(),
    "supportedProtocols": z.array(z.string()).describe(
      "List of supported protocols for this route.",
    ).nullish(),
    "patternsToMatch": z.array(z.string()).describe(
      "The route patterns of the rule.",
    ).nullish(),
    "cacheConfiguration": AfdRouteCacheConfigurationInput.describe(
      "The caching configuration for this route. To disable caching, do not provide a cacheConfiguration object.",
    ).nullish(),
    "forwardingProtocol": z.string().describe(
      "Protocol this rule will use when forwarding traffic to backends. Known values: HttpOnly, HttpsOnly, MatchRequest.",
    ).nullish(),
    "linkToDefaultDomain": z.string().describe(
      "whether this route will be linked to the default endpoint domain. Known values: Enabled, Disabled.",
    ).nullish(),
    "httpsRedirect": z.string().describe(
      "Whether to automatically redirect HTTP traffic to HTTPS traffic. Note that this is a easy way to set up this rule and it will be the first rule that gets executed. Known values: Enabled, Disabled.",
    ).nullish(),
    "enabledState": z.string().describe(
      "Whether to enable use of this rule. Permitted values are 'Enabled' or 'Disabled' Known values: Enabled, Disabled.",
    ).nullish(),
    "grpcState": z.string().describe(
      "Whether or not gRPC is enabled on this route. Permitted values are 'Enabled' or 'Disabled' Known values: Enabled, Disabled.",
    ).nullish(),
  }).describe(
    "The JSON object that contains the properties of the Routes to create.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Cdn/profiles/afdEndpoints/routes. Registered at `@swamp/azure/cdn/profile-afd-endpoint-route`. */
export const model = {
  type: "@swamp/azure/cdn/profile-afd-endpoint-route",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Cdn/profiles/afdEndpoints/routes as last read from Azure",
      schema: Route,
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
        "A profile-afd-endpoint-route found by list, named from its ARM ID",
      schema: Route,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the profile-afd-endpoint-route, or converge it to the definition (PUT is idempotent).",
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
        "Gets an existing route with the specified route name under the specified subscription, resource group, profile, and AzureFrontDoor endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the profile-afd-endpoint-route is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing route with the specified route name under the specified subscription, resource group, profile, and AzureFrontDoor endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes an existing route with the specified route name under the specified subscription, resource group, profile, and AzureFrontDoor endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List profile-afd-endpoint-route resources; each is stored as an item named from its ARM ID. Operations: listByEndpoint.",
      arguments: z.object({
        listOperation: z.enum(["listByEndpoint"]).default("listByEndpoint")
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
