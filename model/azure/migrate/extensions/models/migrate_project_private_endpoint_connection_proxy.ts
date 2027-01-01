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

// Auto-generated extension model for @swamp/azure/migrate/migrate-project-private-endpoint-connection-proxy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/migrateProjects/privateEndpointConnectionProxies.
 *
 * Get the of private link proxy resources from a migrate project and private link proxy resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/privateEndpointConnectionProxies/{pecProxyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/privateEndpointConnectionProxies/{pecProxyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/privateEndpointConnectionProxies/{pecProxyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
  "list:listPrivateEndpointConnectionProxies": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/privateEndpointConnectionProxies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
  "validate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/privateEndpointConnectionProxies/{pecProxyName}/validate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "eTagArg",
        "wire": "eTag",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "migrateProjects/privateEndpointConnectionProxies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/privateEndpointConnectionProxies/{pecProxyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "migrateProjectName": "migrateProjectName",
      "pecProxyName": "name",
    },
    "knownApiVersions": [
      "2023-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const PrivateEndpointConnectionProxyPropertiesInput = z.object({});

const PrivateEndpointConnectionProxyPropertiesCreate: z.ZodType = z.object({});

const PrivateLinkServiceConnection = z.looseObject({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "groupIds": z.array(z.string()).nullish(),
  "requestMessage": z.string().nullish(),
});

const GroupConnectivityInformation = z.looseObject({
  "id": z.string().nullish(),
  "groupId": z.string().nullish(),
  "memberName": z.string().nullish(),
  "customerVisibleFqdns": z.array(z.string()).nullish(),
  "internalFqdn": z.string().nullish(),
  "redirectMapId": z.string().nullish(),
  "privateLinkServiceArmRegion": z.string().nullish(),
});

const ResourceId = z.looseObject({
  "id": z.string().nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe("Private link connection state.").nullish(),
  "description": z.string().describe("Description of the object.").nullish(),
  "actionsRequired": z.string().describe("Action required.").nullish(),
});

const PrivateLinkServiceProxy = z.looseObject({
  "id": z.string().nullish(),
  "groupConnectivityInformation": z.array(GroupConnectivityInformation)
    .nullish(),
  "remotePrivateEndpointConnection": ResourceId.describe(
    "Defines resource ID of a private endpoint connection.",
  ).nullish(),
  "remotePrivateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("Private endpoint connection state.").nullish(),
});

const IpConfiguration = z.looseObject({
  "id": z.string().nullish(),
  "privateIpAddress": z.string().nullish(),
  "linkIdentifier": z.string().nullish(),
  "groupId": z.string().nullish(),
  "memberName": z.string().nullish(),
});

const PrivateEndpointDetails = z.looseObject({
  "id": z.string().nullish(),
  "manualPrivateLinkServiceConnections": z.array(PrivateLinkServiceConnection)
    .nullish(),
  "privateLinkServiceConnections": z.array(PrivateLinkServiceConnection)
    .nullish(),
  "privateLinkServiceProxies": z.array(PrivateLinkServiceProxy).nullish(),
  "connectionDetails": z.array(IpConfiguration).nullish(),
});

const PrivateEndpointConnectionProxyProperties = z.looseObject({
  "remotePrivateEndpoint": PrivateEndpointDetails.describe(
    "Defines Private endpoint additional details.",
  ).nullish(),
  "status": z.string().nullish(),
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

const PrivateEndpointConnectionProxy = z.looseObject({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "eTag": z.string().nullish(),
  "properties": PrivateEndpointConnectionProxyProperties.describe(
    "Properties of a private endpoint connection proxy.",
  ).nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "eTag": z.string().nullish(),
  "properties": PrivateEndpointConnectionProxyPropertiesCreate.nullish(),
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
    "Name of the migrate-project-private-endpoint-connection-proxy (path parameter pecProxyName).",
  ).optional(),
  "eTag": z.string().nullish(),
  "properties": PrivateEndpointConnectionProxyPropertiesInput.describe(
    "Properties of a private endpoint connection proxy.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/migrateProjects/privateEndpointConnectionProxies. Registered at `@swamp/azure/migrate/migrate-project-private-endpoint-connection-proxy`. */
export const model = {
  type:
    "@swamp/azure/migrate/migrate-project-private-endpoint-connection-proxy",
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
        "Microsoft.Migrate/migrateProjects/privateEndpointConnectionProxies as last read from Azure",
      schema: PrivateEndpointConnectionProxy,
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
        "A migrate-project-private-endpoint-connection-proxy found by list, named from its ARM ID",
      schema: PrivateEndpointConnectionProxy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the migrate-project-private-endpoint-connection-proxy, or converge it to the definition (PUT is idempotent).",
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
        "Get the of private link proxy resources from a migrate project and private link proxy resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the migrate-project-private-endpoint-connection-proxy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Delete the private endpoint proxy. Deleting non-existent private endpoint proxy is a no-operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List migrate-project-private-endpoint-connection-proxy resources; each is stored as an item named from its ARM ID. Operations: listPrivateEndpointConnectionProxies.",
      arguments: z.object({
        listOperation: z.enum(["listPrivateEndpointConnectionProxies"]).default(
          "listPrivateEndpointConnectionProxies",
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
    "validate": {
      description:
        "Validates private endpoint connection using a project and private endpoint connection proxy",
      arguments: z.object({
        "eTagArg": z.string().nullish(),
        "propertiesArg": PrivateEndpointConnectionProxyPropertiesInput.describe(
          "Properties of a private endpoint connection proxy.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["validate"], "validate", args, true),
    },
  },
};
