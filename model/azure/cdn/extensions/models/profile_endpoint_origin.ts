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

// Auto-generated extension model for @swamp/azure/cdn/profile-endpoint-origin
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cdn/profiles/endpoints/origins.
 *
 * CDN origin is the source of the content being delivered via CDN. When the edge nodes represented by an endpoint do not have the requested content cached, they attempt to fetch it from one or more of the configured origins.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/origins/{originName}",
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
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/origins/{originName}",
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
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/origins/{originName}",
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
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/origins/{originName}",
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
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "list:listByEndpoint": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/origins",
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
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cdn",
    "resourceType": "profiles/endpoints/origins",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/origins/{originName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "profileName": "profileName",
      "endpointName": "endpointName",
      "originName": "name",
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
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "properties.originHostHeader",
        "2019-12-31",
        null,
      ],
      [
        "properties.priority",
        "2019-12-31",
        null,
      ],
      [
        "properties.weight",
        "2019-12-31",
        null,
      ],
      [
        "properties.enabled",
        "2019-12-31",
        null,
      ],
      [
        "properties.privateLinkAlias",
        "2020-04-15",
        null,
      ],
      [
        "properties.privateLinkResourceId",
        "2020-04-15",
        null,
      ],
      [
        "properties.privateLinkLocation",
        "2020-04-15",
        null,
      ],
      [
        "properties.privateLinkApprovalMessage",
        "2020-04-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const OriginPropertiesInput = z.object({
  "hostName": z.string().describe(
    "The address of the origin. Domain names, IPv4 addresses, and IPv6 addresses are supported.This should be unique across all origins in an endpoint.",
  ),
  "httpPort": z.number().int().describe(
    "The value of the HTTP port. Must be between 1 and 65535.",
  ).nullish(),
  "httpsPort": z.number().int().describe(
    "The value of the HTTPS port. Must be between 1 and 65535.",
  ).nullish(),
  "originHostHeader": z.string().describe(
    "The host header value sent to the origin with each request. If you leave this blank, the request hostname determines this value. Azure CDN origins, such as Web Apps, Blob Storage, and Cloud Services require this host header value to match the origin hostname by default. This overrides the host header defined at Endpoint",
  ).nullish(),
  "priority": z.number().int().describe(
    "Priority of origin in given origin group for load balancing. Higher priorities will not be used for load balancing if any lower priority origin is healthy.Must be between 1 and 5",
  ).nullish(),
  "weight": z.number().int().describe(
    "Weight of the origin in given origin group for load balancing. Must be between 1 and 1000",
  ).nullish(),
  "enabled": z.boolean().describe("Origin is enabled for load balancing or not")
    .nullish(),
  "privateLinkAlias": z.string().describe(
    "The Alias of the Private Link resource. Populating this optional field indicates that this origin is 'Private'",
  ).nullish(),
  "privateLinkResourceId": z.string().describe(
    "The Resource Id of the Private Link resource. Populating this optional field indicates that this backend is 'Private'",
  ).nullish(),
  "privateLinkLocation": z.string().describe(
    "The location of the Private Link resource. Required only if 'privateLinkResourceId' is populated",
  ).nullish(),
  "privateLinkApprovalMessage": z.string().describe(
    "A custom message to be included in the approval request to connect to the Private Link.",
  ).nullish(),
});

const OriginPropertiesCreate: z.ZodType = z.object({
  "hostName": z.string().nullish(),
  "httpPort": z.number().int().nullish(),
  "httpsPort": z.number().int().nullish(),
  "originHostHeader": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "weight": z.number().int().nullish(),
  "enabled": z.boolean().nullish(),
  "privateLinkAlias": z.string().nullish(),
  "privateLinkResourceId": z.string().nullish(),
  "privateLinkLocation": z.string().nullish(),
  "privateLinkApprovalMessage": z.string().nullish(),
});

const OriginUpdatePropertiesParametersUpdate: z.ZodType = z.object({
  "hostName": z.string().nullish(),
  "httpPort": z.number().int().nullish(),
  "httpsPort": z.number().int().nullish(),
  "originHostHeader": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "weight": z.number().int().nullish(),
  "enabled": z.boolean().nullish(),
  "privateLinkAlias": z.string().nullish(),
  "privateLinkResourceId": z.string().nullish(),
  "privateLinkLocation": z.string().nullish(),
  "privateLinkApprovalMessage": z.string().nullish(),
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

const OriginProperties = z.looseObject({
  "hostName": z.string().describe(
    "The address of the origin. Domain names, IPv4 addresses, and IPv6 addresses are supported.This should be unique across all origins in an endpoint.",
  ).nullish(),
  "httpPort": z.number().int().describe(
    "The value of the HTTP port. Must be between 1 and 65535.",
  ).nullish(),
  "httpsPort": z.number().int().describe(
    "The value of the HTTPS port. Must be between 1 and 65535.",
  ).nullish(),
  "originHostHeader": z.string().describe(
    "The host header value sent to the origin with each request. If you leave this blank, the request hostname determines this value. Azure CDN origins, such as Web Apps, Blob Storage, and Cloud Services require this host header value to match the origin hostname by default. This overrides the host header defined at Endpoint",
  ).nullish(),
  "priority": z.number().int().describe(
    "Priority of origin in given origin group for load balancing. Higher priorities will not be used for load balancing if any lower priority origin is healthy.Must be between 1 and 5",
  ).nullish(),
  "weight": z.number().int().describe(
    "Weight of the origin in given origin group for load balancing. Must be between 1 and 1000",
  ).nullish(),
  "enabled": z.boolean().describe("Origin is enabled for load balancing or not")
    .nullish(),
  "privateLinkAlias": z.string().describe(
    "The Alias of the Private Link resource. Populating this optional field indicates that this origin is 'Private'",
  ).nullish(),
  "privateLinkResourceId": z.string().describe(
    "The Resource Id of the Private Link resource. Populating this optional field indicates that this backend is 'Private'",
  ).nullish(),
  "privateLinkLocation": z.string().describe(
    "The location of the Private Link resource. Required only if 'privateLinkResourceId' is populated",
  ).nullish(),
  "privateLinkApprovalMessage": z.string().describe(
    "A custom message to be included in the approval request to connect to the Private Link.",
  ).nullish(),
  "resourceState": z.string().describe("Resource status of the origin.")
    .nullish(),
  "provisioningState": z.string().describe("Provisioning status of the origin.")
    .nullish(),
  "privateEndpointStatus": z.string().describe(
    "The approval status for the connection to the Private Link",
  ).nullish(),
});

const Origin = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the origin which is unique within the endpoint.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": OriginProperties.describe(
    "The JSON object that contains the properties of the origin.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": OriginPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": OriginUpdatePropertiesParametersUpdate.nullish(),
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
    "Name of the profile-endpoint-origin (path parameter originName).",
  ).optional(),
  "properties": z.object({
    "hostName": z.string().describe(
      "The address of the origin. Domain names, IPv4 addresses, and IPv6 addresses are supported.This should be unique across all origins in an endpoint.",
    ).nullish(),
    "httpPort": z.number().int().describe(
      "The value of the HTTP port. Must be between 1 and 65535.",
    ).nullish(),
    "httpsPort": z.number().int().describe(
      "The value of the HTTPS port. Must be between 1 and 65535.",
    ).nullish(),
    "originHostHeader": z.string().describe(
      "The host header value sent to the origin with each request. If you leave this blank, the request hostname determines this value. Azure CDN origins, such as Web Apps, Blob Storage, and Cloud Services require this host header value to match the origin hostname by default. This overrides the host header defined at Endpoint",
    ).nullish(),
    "priority": z.number().int().describe(
      "Priority of origin in given origin group for load balancing. Higher priorities will not be used for load balancing if any lower priority origin is healthy.Must be between 1 and 5",
    ).nullish(),
    "weight": z.number().int().describe(
      "Weight of the origin in given origin group for load balancing. Must be between 1 and 1000",
    ).nullish(),
    "enabled": z.boolean().describe(
      "Origin is enabled for load balancing or not",
    ).nullish(),
    "privateLinkAlias": z.string().describe(
      "The Alias of the Private Link resource. Populating this optional field indicates that this origin is 'Private'",
    ).nullish(),
    "privateLinkResourceId": z.string().describe(
      "The Resource Id of the Private Link resource. Populating this optional field indicates that this backend is 'Private'",
    ).nullish(),
    "privateLinkLocation": z.string().describe(
      "The location of the Private Link resource. Required only if 'privateLinkResourceId' is populated",
    ).nullish(),
    "privateLinkApprovalMessage": z.string().describe(
      "A custom message to be included in the approval request to connect to the Private Link.",
    ).nullish(),
  }).describe("The JSON object that contains the properties of the origin.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Cdn/profiles/endpoints/origins. Registered at `@swamp/azure/cdn/profile-endpoint-origin`. */
export const model = {
  type: "@swamp/azure/cdn/profile-endpoint-origin",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Cdn/profiles/endpoints/origins as last read from Azure",
      schema: Origin,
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
        "A profile-endpoint-origin found by list, named from its ARM ID",
      schema: Origin,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the profile-endpoint-origin, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an existing origin within an endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the profile-endpoint-origin is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing origin within an endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an existing origin within an endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List profile-endpoint-origin resources; each is stored as an item named from its ARM ID. Operations: listByEndpoint.",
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
