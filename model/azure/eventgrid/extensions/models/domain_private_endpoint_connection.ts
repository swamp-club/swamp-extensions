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

// Auto-generated extension model for @swamp/azure/eventgrid/domain-private-endpoint-connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventGrid/domains/privateEndpointConnections.
 *
 * Get a specific private endpoint connection under a topic, domain, or partner namespace or namespace.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/domains/{parentName}/privateEndpointConnections/{privateEndpointConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-06-01",
      "2020-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/domains/{parentName}/privateEndpointConnections/{privateEndpointConnectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-06-01",
      "2020-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/domains/{parentName}/privateEndpointConnections/{privateEndpointConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-06-01",
      "2020-04-01-preview",
    ],
  },
  "list:listByResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/domains/{parentName}/privateEndpointConnections",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-06-01",
      "2020-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventGrid",
    "resourceType": "domains/privateEndpointConnections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/domains/{parentName}/privateEndpointConnections/{privateEndpointConnectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "parentName": "parentName",
      "privateEndpointConnectionName": "name",
    },
    "knownApiVersions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-06-01",
      "2020-04-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const PrivateEndpointInput = z.object({
  "id": z.string().describe("The ARM identifier for Private Endpoint.")
    .nullish(),
});

const ConnectionStateInput = z.object({
  "status": z.string().describe(
    "Status of the connection. Known values: Pending, Approved, Rejected, Disconnected.",
  ).nullish(),
  "description": z.string().describe("Description of the connection state.")
    .nullish(),
  "actionsRequired": z.string().describe("Actions required (if any).")
    .nullish(),
});

const PrivateEndpointConnectionPropertiesInput = z.object({
  "privateEndpoint": PrivateEndpointInput.describe(
    "The Private Endpoint resource for this Connection.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe(
    "GroupIds from the private link service resource.",
  ).nullish(),
  "privateLinkServiceConnectionState": ConnectionStateInput.describe(
    "Details about the state of the connection.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Private Endpoint Connection. Known values: Creating, Updating, Deleting, Succeeded, Canceled, Failed.",
  ).nullish(),
});

const PrivateEndpointCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ConnectionStateCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
  "actionsRequired": z.string().nullish(),
});

const PrivateEndpointConnectionPropertiesCreate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointCreate.nullish(),
  "groupIds": z.array(z.string()).nullish(),
  "privateLinkServiceConnectionState": ConnectionStateCreate.nullish(),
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

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The ARM identifier for Private Endpoint.")
    .nullish(),
});

const ConnectionState = z.looseObject({
  "status": z.string().describe("Status of the connection.").nullish(),
  "description": z.string().describe("Description of the connection state.")
    .nullish(),
  "actionsRequired": z.string().describe("Actions required (if any).")
    .nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe(
    "The Private Endpoint resource for this Connection.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe(
    "GroupIds from the private link service resource.",
  ).nullish(),
  "privateLinkServiceConnectionState": ConnectionState.describe(
    "Details about the state of the connection.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Private Endpoint Connection.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Properties of the PrivateEndpointConnection.",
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
  "parentName": z.string().describe("Path parameter parentName.").optional(),
  "name": z.string().describe(
    "Name of the domain-private-endpoint-connection (path parameter privateEndpointConnectionName).",
  ).optional(),
  "properties": PrivateEndpointConnectionPropertiesInput.describe(
    "Properties of the PrivateEndpointConnection.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.EventGrid/domains/privateEndpointConnections. Registered at `@swamp/azure/eventgrid/domain-private-endpoint-connection`. */
export const model = {
  type: "@swamp/azure/eventgrid/domain-private-endpoint-connection",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.EventGrid/domains/privateEndpointConnections as last read from Azure",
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
        "A domain-private-endpoint-connection found by list, named from its ARM ID",
      schema: PrivateEndpointConnection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the domain-private-endpoint-connection, or converge it to the definition (PUT is idempotent).",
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
        "Get a specific private endpoint connection under a topic, domain, or partner namespace or namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the domain-private-endpoint-connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Delete a specific private endpoint connection under a topic, domain, or partner namespace or namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List domain-private-endpoint-connection resources; each is stored as an item named from its ARM ID. Operations: listByResource.",
      arguments: z.object({
        listOperation: z.enum(["listByResource"]).default("listByResource")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The query used to filter the search results using OData syntax. Filtering is permitted on the 'name' property only and with limited number of OData operations. These operations are: the 'contains' function as well as the following logical operations: not, and, or, eq (for equal), and ne (for not equal). No arithmetic operations are supported. The following is a valid filter example: $filter=contains(namE, 'PATTERN') and name ne 'PATTERN-1'. The following is not a valid filter example: $filter=location eq 'westus'.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of results to return per page for the list operation. Valid range for top parameter is 1 to 100. If not specified, the default number of results to be returned is 20 items per page.",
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
