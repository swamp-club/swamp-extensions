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

// Auto-generated extension model for @swamp/azure/migrate/migrate-project-private-endpoint-connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/migrateProjects/privateEndpointConnections.
 *
 * Get the private endpoint with the specified name.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/privateEndpointConnections/{peConnectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
      "2020-05-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/privateEndpointConnections/{peConnectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
      "2020-05-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/privateEndpointConnections/{peConnectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
      "2020-05-01",
    ],
  },
  "list:getPrivateEndpointConnections": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/privateEndpointConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
      "2020-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "migrateProjects/privateEndpointConnections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/privateEndpointConnections/{peConnectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "migrateProjectName": "migrateProjectName",
      "peConnectionName": "name",
    },
    "knownApiVersions": [
      "2023-01-01",
      "2020-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const PrivateLinkServiceConnectionStateInput = z.object({
  "status": z.string().describe(
    "Private link connection state. Known values: Approved, Pending, Rejected, Disconnected.",
  ).nullish(),
  "description": z.string().describe("Description of the object.").nullish(),
  "actionsRequired": z.string().describe("Action required.").nullish(),
});

const PrivateEndpointConnectionPropertiesInput = z.object({
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateInput
    .describe("Gets the properties of the object.").nullish(),
});

const PrivateLinkServiceConnectionStateCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
  "actionsRequired": z.string().nullish(),
});

const PrivateEndpointConnectionPropertiesCreate: z.ZodType = z.object({
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateCreate
    .nullish(),
});

const ResourceId = z.looseObject({
  "id": z.string().nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe("Private link connection state.").nullish(),
  "description": z.string().describe("Description of the object.").nullish(),
  "actionsRequired": z.string().describe("Action required.").nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "provisioningState": z.string().describe("Provisioning state.").nullish(),
  "privateEndpoint": ResourceId.describe(
    "Defines resource ID of a private endpoint connection.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("Gets the properties of the object.").nullish(),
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

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe("Relative URL to get this Sites.").nullish(),
  "name": z.string().describe("Gets the name of the resource.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
  "eTag": z.string().describe(
    "Gets the tag for optimistic concurrency control.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Gets the properties of the object.",
  ).nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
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
  "migrateProjectName": z.string().describe(
    "Path parameter migrateProjectName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the migrate-project-private-endpoint-connection (path parameter peConnectionName).",
  ).optional(),
  "properties": PrivateEndpointConnectionPropertiesInput.describe(
    "Gets the properties of the object.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/migrateProjects/privateEndpointConnections. Registered at `@swamp/azure/migrate/migrate-project-private-endpoint-connection`. */
export const model = {
  type: "@swamp/azure/migrate/migrate-project-private-endpoint-connection",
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
        "Microsoft.Migrate/migrateProjects/privateEndpointConnections as last read from Azure",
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
        "A migrate-project-private-endpoint-connection found by list, named from its ARM ID",
      schema: PrivateEndpointConnection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the migrate-project-private-endpoint-connection, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the private endpoint with the specified name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the migrate-project-private-endpoint-connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Delete the private endpoint. Deleting non-existent private endpoint is a no-operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List migrate-project-private-endpoint-connection resources; each is stored as an item named from its ARM ID. Operations: getPrivateEndpointConnections.",
      arguments: z.object({
        listOperation: z.enum(["getPrivateEndpointConnections"]).default(
          "getPrivateEndpointConnections",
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
