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

// Auto-generated extension model for @swamp/azure/digitaltwins/digital-twins-instance-private-endpoint-connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DigitalTwins/digitalTwinsInstances/privateEndpointConnections.
 *
 * Get private endpoint connection properties for the given private endpoint.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}/privateEndpointConnections/{privateEndpointConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-31",
      "2022-10-31",
      "2022-05-31",
      "2021-06-30-preview",
      "2020-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}/privateEndpointConnections/{privateEndpointConnectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-31",
      "2022-10-31",
      "2022-05-31",
      "2021-06-30-preview",
      "2020-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}/privateEndpointConnections/{privateEndpointConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-01-31",
      "2022-10-31",
      "2022-05-31",
      "2021-06-30-preview",
      "2020-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DigitalTwins",
    "resourceType": "digitalTwinsInstances/privateEndpointConnections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}/privateEndpointConnections/{privateEndpointConnectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "privateEndpointConnectionName": "name",
    },
    "knownApiVersions": [
      "2023-01-31",
      "2022-10-31",
      "2022-05-31",
      "2021-06-30-preview",
      "2020-12-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const PrivateEndpointInput = z.object({});

const ConnectionPropertiesInput = z.object({
  "privateEndpoint": PrivateEndpointInput.describe("The private endpoint.")
    .nullish(),
  "groupIds": z.array(z.string()).describe(
    "The list of group ids for the private endpoint connection.",
  ).nullish(),
  "privateLinkServiceConnectionState": z.object({
    "status": z.string().describe(
      "The status of a private endpoint connection. Known values: Pending, Approved, Rejected, Disconnected.",
    ),
    "description": z.string().describe(
      "The description for the current state of a private endpoint connection.",
    ),
    "actionsRequired": z.string().describe(
      "Actions required for a private endpoint connection.",
    ).nullish(),
  }).describe("The connection state.").nullish(),
});

const PrivateEndpointCreate: z.ZodType = z.object({});

const ConnectionPropertiesCreate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointCreate.nullish(),
  "groupIds": z.array(z.string()).nullish(),
  "privateLinkServiceConnectionState": z.object({
    "status": z.string().nullish(),
    "description": z.string().nullish(),
    "actionsRequired": z.string().nullish(),
  }).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
});

const ConnectionProperties = z.looseObject({
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "privateEndpoint": PrivateEndpoint.describe("The private endpoint.")
    .nullish(),
  "groupIds": z.array(z.string()).describe(
    "The list of group ids for the private endpoint connection.",
  ).nullish(),
  "privateLinkServiceConnectionState": z.looseObject({
    "status": z.string().describe(
      "The status of a private endpoint connection.",
    ).nullish(),
    "description": z.string().describe(
      "The description for the current state of a private endpoint connection.",
    ).nullish(),
    "actionsRequired": z.string().describe(
      "Actions required for a private endpoint connection.",
    ).nullish(),
  }).describe("The connection state.").nullish(),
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
  "id": z.string().describe("The resource identifier.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": ConnectionProperties.describe("The connection properties.")
    .nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the private endpoint connection.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ConnectionPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
    "Name of the digital-twins-instance-private-endpoint-connection (path parameter privateEndpointConnectionName).",
  ).optional(),
  "properties": ConnectionPropertiesInput.describe("The connection properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.DigitalTwins/digitalTwinsInstances/privateEndpointConnections. Registered at `@swamp/azure/digitaltwins/digital-twins-instance-private-endpoint-connection`. */
export const model = {
  type:
    "@swamp/azure/digitaltwins/digital-twins-instance-private-endpoint-connection",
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
        "Microsoft.DigitalTwins/digitalTwinsInstances/privateEndpointConnections as last read from Azure",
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
  },
  methods: {
    create: {
      description:
        "Create the digital-twins-instance-private-endpoint-connection, or converge it to the definition (PUT is idempotent).",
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
        "Get private endpoint connection properties for the given private endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the digital-twins-instance-private-endpoint-connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Delete private endpoint connection with the specified name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
