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

// Auto-generated extension model for @swamp/azure/search/search-service-shared-private-link-resource
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Search/searchServices/sharedPrivateLinkResources.
 *
 * Describes a shared private link resource managed by the Azure AI Search service.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/sharedPrivateLinkResources/{sharedPrivateLinkResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
    ],
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/sharedPrivateLinkResources/{sharedPrivateLinkResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
    ],
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/sharedPrivateLinkResources/{sharedPrivateLinkResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
    ],
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
  "list:listByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/sharedPrivateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
    ],
    "headers": [
      {
        "arg": "x-ms-client-request-id",
        "wire": "x-ms-client-request-id",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Search",
    "resourceType": "searchServices/sharedPrivateLinkResources",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/sharedPrivateLinkResources/{sharedPrivateLinkResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "searchServiceName": "searchServiceName",
      "sharedPrivateLinkResourceName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2023-11-01",
      "2022-09-01",
      "2021-04-01-preview",
      "2020-08-01-preview",
      "2020-08-01",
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

const SharedPrivateLinkResourcePropertiesInput = z.object({
  "privateLinkResourceId": z.string().describe(
    "The resource ID of the resource the shared private link resource is for.",
  ).nullish(),
  "groupId": z.string().describe(
    "The group ID from the provider of resource the shared private link resource is for.",
  ).nullish(),
  "requestMessage": z.string().describe(
    "The message for requesting approval of the shared private link resource.",
  ).nullish(),
  "resourceRegion": z.string().describe(
    "Optional. Can be used to specify the Azure Resource Manager location of the resource for which a shared private link is being created. This is only required for those resources whose DNS configuration are regional (such as Azure Kubernetes Service).",
  ).nullish(),
  "status": z.string().describe(
    "Status of the shared private link resource. Valid values are Pending, Approved, Rejected or Disconnected. Known values: Pending, Approved, Rejected, Disconnected.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the shared private link resource. Valid values are Updating, Deleting, Failed, Succeeded or Incomplete. Known values: Updating, Deleting, Failed, Succeeded, Incomplete.",
  ).nullish(),
});

const SharedPrivateLinkResourcePropertiesCreate: z.ZodType = z.object({
  "privateLinkResourceId": z.string().nullish(),
  "groupId": z.string().nullish(),
  "requestMessage": z.string().nullish(),
  "resourceRegion": z.string().nullish(),
  "status": z.string().nullish(),
  "provisioningState": z.string().nullish(),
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
  "privateLinkResourceId": z.string().describe(
    "The resource ID of the resource the shared private link resource is for.",
  ).nullish(),
  "groupId": z.string().describe(
    "The group ID from the provider of resource the shared private link resource is for.",
  ).nullish(),
  "requestMessage": z.string().describe(
    "The message for requesting approval of the shared private link resource.",
  ).nullish(),
  "resourceRegion": z.string().describe(
    "Optional. Can be used to specify the Azure Resource Manager location of the resource for which a shared private link is being created. This is only required for those resources whose DNS configuration are regional (such as Azure Kubernetes Service).",
  ).nullish(),
  "status": z.string().describe(
    "Status of the shared private link resource. Valid values are Pending, Approved, Rejected or Disconnected.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the shared private link resource. Valid values are Updating, Deleting, Failed, Succeeded or Incomplete.",
  ).nullish(),
});

const SharedPrivateLinkResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the shared private link resource managed by the Azure AI Search service within the specified resource group.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SharedPrivateLinkResourceProperties.describe(
    "Describes the properties of a shared private link resource managed by the Azure AI Search service.",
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
  "searchServiceName": z.string().describe("Path parameter searchServiceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the search-service-shared-private-link-resource (path parameter sharedPrivateLinkResourceName).",
  ).optional(),
  "properties": SharedPrivateLinkResourcePropertiesInput.describe(
    "Describes the properties of a shared private link resource managed by the Azure AI Search service.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Search/searchServices/sharedPrivateLinkResources. Registered at `@swamp/azure/search/search-service-shared-private-link-resource`. */
export const model = {
  type: "@swamp/azure/search/search-service-shared-private-link-resource",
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
        "Microsoft.Search/searchServices/sharedPrivateLinkResources as last read from Azure",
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
        "A search-service-shared-private-link-resource found by list, named from its ARM ID",
      schema: SharedPrivateLinkResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the search-service-shared-private-link-resource, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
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
        "Gets the details of the shared private link resource managed by the search service in the given resource group.",
      arguments: z.object({
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the search-service-shared-private-link-resource is gone.",
      arguments: z.object({
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Initiates the deletion of the shared private link resource from the search service.",
      arguments: z.object({
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List search-service-shared-private-link-resource resources; each is stored as an item named from its ARM ID. Operations: listByService.",
      arguments: z.object({
        listOperation: z.enum(["listByService"]).default("listByService")
          .describe("Which list operation to call"),
        "x-ms-client-request-id": z.string().describe(
          "A client-generated GUID value that identifies this request. If specified, this will be included in response information as a way to track the request.",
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
