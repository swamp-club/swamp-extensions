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

// Auto-generated extension model for @swamp/azure/signalrservice/web-pub-sub-shared-private-link-resource
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SignalRService/webPubSub/sharedPrivateLinkResources.
 *
 * Describes a Shared Private Link Resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}/sharedPrivateLinkResources/{sharedPrivateLinkResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-08-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2023-02-01",
      "2022-08-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}/sharedPrivateLinkResources/{sharedPrivateLinkResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-08-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2023-02-01",
      "2022-08-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}/sharedPrivateLinkResources/{sharedPrivateLinkResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-12-01-preview",
      "2025-08-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2023-02-01",
      "2022-08-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}/sharedPrivateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-08-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2023-02-01",
      "2022-08-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SignalRService",
    "resourceType": "webPubSub/sharedPrivateLinkResources",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SignalRService/webPubSub/{resourceName}/sharedPrivateLinkResources/{sharedPrivateLinkResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "sharedPrivateLinkResourceName": "name",
    },
    "knownApiVersions": [
      "2025-12-01-preview",
      "2025-08-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2023-02-01",
      "2022-08-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01-preview",
        null,
      ],
      [
        "properties",
        "2021-10-01",
        null,
      ],
      [
        "properties.groupId",
        "2021-10-01",
        null,
      ],
      [
        "properties.privateLinkResourceId",
        "2021-10-01",
        null,
      ],
      [
        "properties.requestMessage",
        "2021-10-01",
        null,
      ],
      [
        "properties.fqdns",
        "2024-08-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SharedPrivateLinkResourcePropertiesInput = z.object({
  "groupId": z.string().describe(
    "The group id from the provider of resource the shared private link resource is for",
  ),
  "privateLinkResourceId": z.string().describe(
    "The resource id of the resource the shared private link resource is for",
  ),
  "requestMessage": z.string().describe(
    "The request message for requesting approval of the shared private link resource",
  ).nullish(),
  "fqdns": z.array(z.string()).describe(
    "A list of FQDNs for third party private link service",
  ).nullish(),
});

const SharedPrivateLinkResourcePropertiesCreate: z.ZodType = z.object({
  "groupId": z.string().nullish(),
  "privateLinkResourceId": z.string().nullish(),
  "requestMessage": z.string().nullish(),
  "fqdns": z.array(z.string()).nullish(),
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

const SharedPrivateLinkResourceProperties = z.looseObject({
  "groupId": z.string().describe(
    "The group id from the provider of resource the shared private link resource is for",
  ).nullish(),
  "privateLinkResourceId": z.string().describe(
    "The resource id of the resource the shared private link resource is for",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "requestMessage": z.string().describe(
    "The request message for requesting approval of the shared private link resource",
  ).nullish(),
  "fqdns": z.array(z.string()).describe(
    "A list of FQDNs for third party private link service",
  ).nullish(),
  "status": z.string().describe("Status of the shared private link resource")
    .nullish(),
});

const SharedPrivateLinkResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the shared private link resource.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SharedPrivateLinkResourceProperties.describe(
    "Describes the properties of an existing Shared Private Link Resource",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SharedPrivateLinkResourcePropertiesCreate.nullish(),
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the web-pub-sub-shared-private-link-resource (path parameter sharedPrivateLinkResourceName).",
  ).optional(),
  "properties": SharedPrivateLinkResourcePropertiesInput.describe(
    "Describes the properties of an existing Shared Private Link Resource",
  ).nullish(),
});

/** Swamp extension model for Microsoft.SignalRService/webPubSub/sharedPrivateLinkResources. Registered at `@swamp/azure/signalrservice/web-pub-sub-shared-private-link-resource`. */
export const model = {
  type: "@swamp/azure/signalrservice/web-pub-sub-shared-private-link-resource",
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
        "Microsoft.SignalRService/webPubSub/sharedPrivateLinkResources as last read from Azure",
      schema: SharedPrivateLinkResource,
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
        "A web-pub-sub-shared-private-link-resource found by list, named from its ARM ID",
      schema: SharedPrivateLinkResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the web-pub-sub-shared-private-link-resource, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the specified shared private link resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the web-pub-sub-shared-private-link-resource is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete the specified shared private link resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List web-pub-sub-shared-private-link-resource resources; each is stored as an item named from its ARM ID. Operations: list.",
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
