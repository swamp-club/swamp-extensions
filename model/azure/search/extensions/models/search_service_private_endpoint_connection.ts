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

// Auto-generated extension model for @swamp/azure/search/search-service-private-endpoint-connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Search/searchServices/privateEndpointConnections.
 *
 * Describes an existing private endpoint connection to the Azure AI Search service.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/privateEndpointConnections/{privateEndpointConnectionName}",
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
      "2020-03-13",
      "2019-10-01-preview",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/privateEndpointConnections/{privateEndpointConnectionName}",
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
      "2020-03-13",
      "2019-10-01-preview",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/privateEndpointConnections/{privateEndpointConnectionName}",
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
      "2020-03-13",
      "2019-10-01-preview",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/privateEndpointConnections",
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
      "2020-03-13",
      "2019-10-01-preview",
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
    "resourceType": "searchServices/privateEndpointConnections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/privateEndpointConnections/{privateEndpointConnectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "searchServiceName": "searchServiceName",
      "privateEndpointConnectionName": "name",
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
      "2020-03-13",
      "2019-10-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties",
        "2020-03-13",
        null,
      ],
      [
        "properties.privateEndpoint",
        "2020-03-13",
        null,
      ],
      [
        "properties.privateEndpoint.id",
        "2020-03-13",
        null,
      ],
      [
        "properties.privateLinkServiceConnectionState",
        "2020-03-13",
        null,
      ],
      [
        "properties.privateLinkServiceConnectionState.status",
        "2020-03-13",
        null,
      ],
      [
        "properties.privateLinkServiceConnectionState.description",
        "2020-03-13",
        null,
      ],
      [
        "properties.privateLinkServiceConnectionState.actionsRequired",
        "2020-03-13",
        null,
      ],
      [
        "properties.groupId",
        "2022-09-01",
        null,
      ],
      [
        "properties.provisioningState",
        "2022-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PrivateEndpointConnectionPropertiesPrivateEndpointInput = z.object({
  "id": z.string().describe(
    "The resource ID of the private endpoint resource from Microsoft.Network provider.",
  ).nullish(),
});

const PrivateEndpointConnectionPropertiesPrivateLinkServiceConnectionStateInput =
  z.object({
    "status": z.enum(["Pending", "Approved", "Rejected", "Disconnected"])
      .describe(
        "Status of the the private link service connection. Valid values are Pending, Approved, Rejected, or Disconnected.",
      ).nullish(),
    "description": z.string().describe(
      "The description for the private link service connection state.",
    ).nullish(),
    "actionsRequired": z.string().describe(
      "A description of any extra actions that may be required.",
    ).nullish(),
  });

const PrivateEndpointConnectionPropertiesInput = z.object({
  "privateEndpoint": PrivateEndpointConnectionPropertiesPrivateEndpointInput
    .describe("The private endpoint resource from Microsoft.Network provider.")
    .nullish(),
  "privateLinkServiceConnectionState":
    PrivateEndpointConnectionPropertiesPrivateLinkServiceConnectionStateInput
      .describe(
        "Describes the current state of an existing Azure Private Link service connection to the private endpoint.",
      ).nullish(),
  "groupId": z.string().describe(
    "The group ID of the Azure resource for which the private link service is for.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private link service connection. Valid values are Updating, Deleting, Failed, Succeeded, Incomplete, or Canceled. Known values: Updating, Deleting, Failed, Succeeded, Incomplete, Canceled.",
  ).nullish(),
});

const PrivateEndpointConnectionPropertiesPrivateEndpointCreate: z.ZodType = z
  .object({
    "id": z.string().nullish(),
  });

const PrivateEndpointConnectionPropertiesPrivateLinkServiceConnectionStateCreate:
  z.ZodType = z.object({
    "status": z.string().nullish(),
    "description": z.string().nullish(),
    "actionsRequired": z.string().nullish(),
  });

const PrivateEndpointConnectionPropertiesCreate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointConnectionPropertiesPrivateEndpointCreate
    .nullish(),
  "privateLinkServiceConnectionState":
    PrivateEndpointConnectionPropertiesPrivateLinkServiceConnectionStateCreate
      .nullish(),
  "groupId": z.string().nullish(),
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

const PrivateEndpointConnectionPropertiesPrivateEndpoint = z.looseObject({
  "id": z.string().describe(
    "The resource ID of the private endpoint resource from Microsoft.Network provider.",
  ).nullish(),
});

const PrivateEndpointConnectionPropertiesPrivateLinkServiceConnectionState = z
  .looseObject({
    "status": z.string().describe(
      "Status of the the private link service connection. Valid values are Pending, Approved, Rejected, or Disconnected.",
    ).nullish(),
    "description": z.string().describe(
      "The description for the private link service connection state.",
    ).nullish(),
    "actionsRequired": z.string().describe(
      "A description of any extra actions that may be required.",
    ).nullish(),
  });

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpointConnectionPropertiesPrivateEndpoint
    .describe("The private endpoint resource from Microsoft.Network provider.")
    .nullish(),
  "privateLinkServiceConnectionState":
    PrivateEndpointConnectionPropertiesPrivateLinkServiceConnectionState
      .describe(
        "Describes the current state of an existing Azure Private Link service connection to the private endpoint.",
      ).nullish(),
  "groupId": z.string().describe(
    "The group ID of the Azure resource for which the private link service is for.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private link service connection. Valid values are Updating, Deleting, Failed, Succeeded, Incomplete, or Canceled.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the private endpoint connection to the Azure AI Search service with the specified resource group.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Describes the properties of an existing private endpoint connection to the Azure AI Search service.",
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
  "searchServiceName": z.string().describe("Path parameter searchServiceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the search-service-private-endpoint-connection (path parameter privateEndpointConnectionName).",
  ).optional(),
  "properties": PrivateEndpointConnectionPropertiesInput.describe(
    "Describes the properties of an existing private endpoint connection to the Azure AI Search service.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Search/searchServices/privateEndpointConnections. Registered at `@swamp/azure/search/search-service-private-endpoint-connection`. */
export const model = {
  type: "@swamp/azure/search/search-service-private-endpoint-connection",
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
        "Microsoft.Search/searchServices/privateEndpointConnections as last read from Azure",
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
        "A search-service-private-endpoint-connection found by list, named from its ARM ID",
      schema: PrivateEndpointConnection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the search-service-private-endpoint-connection, or converge it to the definition (PUT is idempotent).",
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
        "Gets the details of the private endpoint connection to the search service in the given resource group.",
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
        "Refresh stored state from Azure; records notFound when the search-service-private-endpoint-connection is gone.",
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
        "Disconnects the private endpoint connection and deletes it from the search service.",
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
        "List search-service-private-endpoint-connection resources; each is stored as an item named from its ARM ID. Operations: listByService.",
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
