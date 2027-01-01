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

// Auto-generated extension model for @swamp/azure/web/connection-gateway
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/connectionGateways.
 *
 * Gets a specific gateway under a subscription and in a specific resource group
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
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/connectionGateways/{connectionGatewayName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/connectionGateways/{connectionGatewayName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/connectionGateways/{connectionGatewayName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/connectionGateways/{connectionGatewayName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "connectionGateways",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/connectionGateways/{connectionGatewayName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "connectionGatewayName": "name",
    },
    "knownApiVersions": [
      "2016-06-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ConnectionGatewayReferenceInput = z.object({
  "id": z.string().describe("Resource reference id").nullish(),
  "type": z.string().describe("Resource reference type").nullish(),
  "location": z.string().describe("Resource reference location").nullish(),
  "name": z.string().describe("Resource reference name").nullish(),
});

const ConnectionGatewayReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "type": z.string().nullish(),
  "location": z.string().nullish(),
  "name": z.string().nullish(),
});

const ConnectionGatewayReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "type": z.string().nullish(),
  "location": z.string().nullish(),
  "name": z.string().nullish(),
});

const ConnectionGatewayReference = z.looseObject({
  "id": z.string().describe("Resource reference id").nullish(),
  "type": z.string().describe("Resource reference type").nullish(),
  "location": z.string().describe("Resource reference location").nullish(),
  "name": z.string().describe("Resource reference name").nullish(),
});

const ConnectionGatewayDefinition = z.looseObject({
  "id": z.string().describe("Resource id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "etag": z.string().describe("Resource ETag").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": z.looseObject({
    "connectionGatewayInstallation": ConnectionGatewayReference.describe(
      "The gateway installation reference",
    ).nullish(),
    "contactInformation": z.array(z.string()).describe("The gateway admin")
      .nullish(),
    "displayName": z.string().describe("The gateway display name").nullish(),
    "description": z.string().describe("The gateway description").nullish(),
    "machineName": z.string().describe("The machine name of the gateway")
      .nullish(),
    "status": z.unknown().describe("The gateway status").nullish(),
    "backendUri": z.string().describe("The URI of the backend").nullish(),
  }).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "etag": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": z.object({
    "connectionGatewayInstallation": ConnectionGatewayReferenceCreate.nullish(),
    "contactInformation": z.array(z.string()).nullish(),
    "displayName": z.string().nullish(),
    "description": z.string().nullish(),
    "machineName": z.string().nullish(),
    "status": z.unknown().nullish(),
    "backendUri": z.string().nullish(),
  }).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "etag": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": z.object({
    "connectionGatewayInstallation": ConnectionGatewayReferenceUpdate.nullish(),
    "contactInformation": z.array(z.string()).nullish(),
    "displayName": z.string().nullish(),
    "description": z.string().nullish(),
    "machineName": z.string().nullish(),
    "status": z.unknown().nullish(),
    "backendUri": z.string().nullish(),
  }).nullish(),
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
  "name": z.string().describe(
    "Name of the connection-gateway (path parameter connectionGatewayName).",
  ).optional(),
  "location": z.string().describe("Resource location").nullish(),
  "etag": z.string().describe("Resource ETag").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": z.object({
    "connectionGatewayInstallation": ConnectionGatewayReferenceInput.describe(
      "The gateway installation reference",
    ).nullish(),
    "contactInformation": z.array(z.string()).describe("The gateway admin")
      .nullish(),
    "displayName": z.string().describe("The gateway display name").nullish(),
    "description": z.string().describe("The gateway description").nullish(),
    "machineName": z.string().describe("The machine name of the gateway")
      .nullish(),
    "status": z.unknown().describe("The gateway status").nullish(),
    "backendUri": z.string().describe("The URI of the backend").nullish(),
  }).nullish(),
});

/** Swamp extension model for Microsoft.Web/connectionGateways. Registered at `@swamp/azure/web/connection-gateway`. */
export const model = {
  type: "@swamp/azure/web/connection-gateway",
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
      description: "Microsoft.Web/connectionGateways as last read from Azure",
      schema: ConnectionGatewayDefinition,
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
        "Create the connection-gateway, or converge it to the definition (PUT is idempotent).",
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
        "Gets a specific gateway under a subscription and in a specific resource group",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the connection-gateway is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a connection gateway's tags",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a specific gateway for under a subscription and in a specific resource group",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
