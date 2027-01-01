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

// Auto-generated extension model for @swamp/azure/appconfiguration/configuration-store-private-endpoint-connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppConfiguration/configurationStores/privateEndpointConnections.
 *
 * A private endpoint connection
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/privateEndpointConnections/{privateEndpointConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-03-01",
      "2022-05-01",
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
      "2020-06-01",
      "2019-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/privateEndpointConnections/{privateEndpointConnectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-03-01",
      "2022-05-01",
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
      "2020-06-01",
      "2019-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/privateEndpointConnections/{privateEndpointConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-03-01",
      "2022-05-01",
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
      "2020-06-01",
      "2019-11-01-preview",
    ],
  },
  "list:listByConfigurationStore": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/privateEndpointConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-03-01",
      "2022-05-01",
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
      "2020-06-01",
      "2019-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppConfiguration",
    "resourceType": "configurationStores/privateEndpointConnections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/privateEndpointConnections/{privateEndpointConnectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "configStoreName": "configStoreName",
      "privateEndpointConnectionName": "name",
    },
    "knownApiVersions": [
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-03-01",
      "2022-05-01",
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
      "2020-06-01",
      "2019-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-02-01-preview",
        null,
      ],
      [
        "properties",
        "2020-06-01",
        null,
      ],
      [
        "properties.privateEndpoint",
        "2020-06-01",
        null,
      ],
      [
        "properties.privateEndpoint.id",
        "2020-06-01",
        null,
      ],
      [
        "properties.privateLinkServiceConnectionState",
        "2020-06-01",
        null,
      ],
      [
        "properties.privateLinkServiceConnectionState.status",
        "2020-06-01",
        null,
      ],
      [
        "properties.privateLinkServiceConnectionState.description",
        "2020-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PrivateEndpointInput = z.object({
  "id": z.string().describe("The resource Id for private endpoint").nullish(),
});

const PrivateLinkServiceConnectionStateInput = z.object({
  "status": z.string().describe(
    "The private link service connection status. Known values: Pending, Approved, Rejected, Disconnected.",
  ).nullish(),
  "description": z.string().describe(
    "The private link service connection description.",
  ).nullish(),
});

const PrivateEndpointConnectionPropertiesInput = z.object({
  "privateEndpoint": PrivateEndpointInput.describe(
    "The resource of private endpoint.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateInput
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ),
});

const PrivateEndpointCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const PrivateLinkServiceConnectionStateCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
});

const PrivateEndpointConnectionPropertiesCreate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointCreate.nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateCreate
    .nullish(),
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

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The resource Id for private endpoint").nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe("The private link service connection status.")
    .nullish(),
  "description": z.string().describe(
    "The private link service connection description.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "Any action that is required beyond basic workflow (approve/ reject/ disconnect)",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning status of the private endpoint connection.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe(
    "The resource of private endpoint.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Private endpoint connection name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "The properties of a private endpoint.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PrivateEndpointConnectionPropertiesCreate.nullish(),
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
  "configStoreName": z.string().describe("Path parameter configStoreName.")
    .optional(),
  "name": z.string().describe(
    "Name of the configuration-store-private-endpoint-connection (path parameter privateEndpointConnectionName).",
  ).optional(),
  "properties": PrivateEndpointConnectionPropertiesInput.describe(
    "The properties of a private endpoint.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AppConfiguration/configurationStores/privateEndpointConnections. Registered at `@swamp/azure/appconfiguration/configuration-store-private-endpoint-connection`. */
export const model = {
  type:
    "@swamp/azure/appconfiguration/configuration-store-private-endpoint-connection",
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
        "Microsoft.AppConfiguration/configurationStores/privateEndpointConnections as last read from Azure",
      schema: PrivateEndpointConnection,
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
        "A configuration-store-private-endpoint-connection found by list, named from its ARM ID",
      schema: PrivateEndpointConnection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the configuration-store-private-endpoint-connection, or converge it to the definition (PUT is idempotent).",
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
        "Gets the specified private endpoint connection associated with the configuration store.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the configuration-store-private-endpoint-connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a private endpoint connection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List configuration-store-private-endpoint-connection resources; each is stored as an item named from its ARM ID. Operations: listByConfigurationStore.",
      arguments: z.object({
        listOperation: z.enum(["listByConfigurationStore"]).default(
          "listByConfigurationStore",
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
