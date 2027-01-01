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

// Auto-generated extension model for @swamp/azure/hybridcompute/private-link-scope
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridCompute/privateLinkScopes.
 *
 * An Azure Arc PrivateLinkScope definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/privateLinkScopes/{scopeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/privateLinkScopes/{scopeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/privateLinkScopes/{scopeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/privateLinkScopes/{scopeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/privateLinkScopes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridCompute/privateLinkScopes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridCompute",
    "resourceType": "privateLinkScopes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/privateLinkScopes/{scopeName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "scopeName": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-07-15",
        null,
      ],
      [
        "tags",
        "2021-05-20",
        null,
      ],
      [
        "location",
        "2021-05-20",
        null,
      ],
      [
        "properties",
        "2021-05-20",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-05-20",
        null,
      ],
      [
        "properties.serviceExtensions",
        "2026-07-15",
        null,
      ],
      [
        "properties.serviceExtensions[].serviceExtensionType",
        "2026-07-15",
        null,
      ],
      [
        "properties.serviceExtensions[].serviceExtensionPublicNetworkAccess",
        "2026-07-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ServiceExtensionInput = z.object({
  "serviceExtensionType": z.string().describe(
    "The name of the Azure Arc Extension.",
  ).nullish(),
  "serviceExtensionPublicNetworkAccess": z.string().describe(
    "The network access policy to determine if the specified Azure Arc Extension can use public Azure Arc Extension service endpoints. Known values: Enabled, Disabled.",
  ).nullish(),
});

const HybridComputePrivateLinkScopePropertiesInput = z.object({
  "publicNetworkAccess": z.string().describe(
    "Indicates whether machines associated with the private link scope can also use public Azure Arc service endpoints. Known values: Enabled, Disabled.",
  ).nullish(),
  "serviceExtensions": z.array(ServiceExtensionInput).describe(
    "Enable private link validation for an Azure Arc Extension.",
  ).nullish(),
});

const ServiceExtensionCreate: z.ZodType = z.object({
  "serviceExtensionType": z.string().nullish(),
  "serviceExtensionPublicNetworkAccess": z.string().nullish(),
});

const HybridComputePrivateLinkScopePropertiesCreate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
  "serviceExtensions": z.array(ServiceExtensionCreate).nullish(),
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

const PrivateEndpointProperty = z.looseObject({
  "id": z.string().describe("Resource id of the private endpoint.").nullish(),
});

const PrivateLinkServiceConnectionStateProperty = z.looseObject({
  "status": z.string().describe("The private link service connection status.")
    .nullish(),
  "description": z.string().describe(
    "The private link service connection description.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "The actions required for private link service connection.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpointProperty.describe(
    "Private endpoint which the connection belongs to.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateProperty
    .describe("Connection state of the private endpoint connection.").nullish(),
  "provisioningState": z.string().describe(
    "State of the private endpoint connection.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe("List of group IDs.").nullish(),
});

const PrivateEndpointConnectionDataModel = z.looseObject({
  "id": z.string().describe("The ARM Resource Id of the Private Endpoint.")
    .nullish(),
  "name": z.string().describe("The Name of the Private Endpoint.").nullish(),
  "type": z.string().describe("Azure resource type").nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "The Private Endpoint Connection properties.",
  ).nullish(),
});

const ServiceExtension = z.looseObject({
  "serviceExtensionType": z.string().describe(
    "The name of the Azure Arc Extension.",
  ).nullish(),
  "serviceExtensionPublicNetworkAccess": z.string().describe(
    "The network access policy to determine if the specified Azure Arc Extension can use public Azure Arc Extension service endpoints.",
  ).nullish(),
});

const HybridComputePrivateLinkScopeProperties = z.looseObject({
  "publicNetworkAccess": z.string().describe(
    "Indicates whether machines associated with the private link scope can also use public Azure Arc service endpoints.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Current state of this PrivateLinkScope: whether or not is has been provisioned within the resource group it is defined. Users cannot change this value but are able to read from it. Values will include Provisioning ,Succeeded, Canceled and Failed.",
  ).nullish(),
  "privateLinkScopeId": z.string().describe(
    "The Guid id of the private link scope.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionDataModel)
    .describe("The collection of associated Private Endpoint Connections.")
    .nullish(),
  "serviceExtensions": z.array(ServiceExtension).describe(
    "Enable private link validation for an Azure Arc Extension.",
  ).nullish(),
});

const HybridComputePrivateLinkScope = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the Azure Arc PrivateLinkScope resource.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": HybridComputePrivateLinkScopeProperties.describe(
    "Properties that define a Azure Arc PrivateLinkScope resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": HybridComputePrivateLinkScopePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "name": z.string().describe(
    "Name of the private-link-scope (path parameter scopeName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": HybridComputePrivateLinkScopePropertiesInput.describe(
    "Properties that define a Azure Arc PrivateLinkScope resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HybridCompute/privateLinkScopes. Registered at `@swamp/azure/hybridcompute/private-link-scope`. */
export const model = {
  type: "@swamp/azure/hybridcompute/private-link-scope",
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
        "Microsoft.HybridCompute/privateLinkScopes as last read from Azure",
      schema: HybridComputePrivateLinkScope,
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
      description: "A private-link-scope found by list, named from its ARM ID",
      schema: HybridComputePrivateLinkScope,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the private-link-scope, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns a Azure Arc PrivateLinkScope.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the private-link-scope is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing PrivateLinkScope's tags. To update other fields use the CreateOrUpdate method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Azure Arc PrivateLinkScope.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List private-link-scope resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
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
