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

// Auto-generated extension model for @swamp/azure/hybridconnectivity/endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridConnectivity/endpoints.
 *
 * The endpoint for the target resource.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{resourceUri}/providers/Microsoft.HybridConnectivity/endpoints/{endpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
      "2024-12-01",
      "2023-03-15",
      "2022-05-01-preview",
      "2021-10-06-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.HybridConnectivity/endpoints/{endpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
      "2024-12-01",
      "2023-03-15",
      "2022-05-01-preview",
      "2021-10-06-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{resourceUri}/providers/Microsoft.HybridConnectivity/endpoints/{endpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
      "2024-12-01",
      "2023-03-15",
      "2022-05-01-preview",
      "2021-10-06-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceUri}/providers/Microsoft.HybridConnectivity/endpoints/{endpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-01",
      "2024-12-01",
      "2023-03-15",
      "2022-05-01-preview",
      "2021-10-06-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{resourceUri}/providers/Microsoft.HybridConnectivity/endpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
      "2024-12-01",
      "2023-03-15",
      "2022-05-01-preview",
      "2021-10-06-preview",
    ],
  },
  "listCredentials": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.HybridConnectivity/endpoints/{endpointName}/listCredentials",
    "lro": false,
    "query": [
      {
        "arg": "expiresin",
        "wire": "expiresin",
      },
    ],
    "bodyFields": [
      {
        "arg": "serviceName",
        "wire": "serviceName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
      "2024-12-01",
      "2023-03-15",
      "2022-05-01-preview",
      "2021-10-06-preview",
    ],
  },
  "listIngressGatewayCredentials": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.HybridConnectivity/endpoints/{endpointName}/listIngressGatewayCredentials",
    "lro": false,
    "query": [
      {
        "arg": "expiresin",
        "wire": "expiresin",
      },
    ],
    "bodyFields": [
      {
        "arg": "serviceName",
        "wire": "serviceName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
      "2024-12-01",
      "2023-03-15",
    ],
  },
  "listManagedProxyDetails": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.HybridConnectivity/endpoints/{endpointName}/listManagedProxyDetails",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "service",
        "wire": "service",
      },
      {
        "arg": "hostname",
        "wire": "hostname",
      },
      {
        "arg": "serviceName",
        "wire": "serviceName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
      "2024-12-01",
      "2023-03-15",
      "2022-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridConnectivity",
    "resourceType": "endpoints",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.HybridConnectivity/endpoints/{endpointName}",
    "pathParams": {
      "resourceUri": "resourceUri",
      "endpointName": "name",
    },
    "knownApiVersions": [
      "2027-01-01",
      "2024-12-01",
      "2023-03-15",
      "2022-05-01-preview",
      "2021-10-06-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-12-01",
        null,
      ],
      [
        "properties",
        "2023-03-15",
        null,
      ],
      [
        "properties.type",
        "2023-03-15",
        null,
      ],
      [
        "properties.resourceId",
        "2023-03-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const EndpointPropertiesInput = z.object({
  "type": z.string().describe(
    "The type of endpoint. Known values: default, custom.",
  ),
  "resourceId": z.string().describe(
    "The resource Id of the connectivity endpoint (optional).",
  ).nullish(),
});

const EndpointPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const EndpointPropertiesUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "resourceId": z.string().nullish(),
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

const EndpointProperties = z.looseObject({
  "type": z.string().describe("The type of endpoint.").nullish(),
  "resourceId": z.string().describe(
    "The resource Id of the connectivity endpoint (optional).",
  ).nullish(),
  "provisioningState": z.string().describe("The resource provisioning state.")
    .nullish(),
});

const EndpointResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The endpoint name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EndpointProperties.describe("The endpoint properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EndpointPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": EndpointPropertiesUpdate.nullish(),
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
  "resourceUri": z.string().describe(
    "Resource ID this endpoint applies to (path parameter resourceUri).",
  ).optional(),
  "name": z.string().describe(
    "Name of the endpoint (path parameter endpointName).",
  ).optional(),
  "properties": EndpointPropertiesInput.describe("The endpoint properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.HybridConnectivity/endpoints. Registered at `@swamp/azure/hybridconnectivity/endpoint`. */
export const model = {
  type: "@swamp/azure/hybridconnectivity/endpoint",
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
        "Microsoft.HybridConnectivity/endpoints as last read from Azure",
      schema: EndpointResource,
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
      description: "A endpoint found by list, named from its ARM ID",
      schema: EndpointResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the endpoint, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the endpoint to the resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the endpoint to the target resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the endpoint access to the target resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List endpoint resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "listCredentials": {
      description: "Gets the endpoint access credentials to the resource.",
      arguments: z.object({
        "expiresin": z.number().int().describe(
          "The is how long the endpoint access token is valid (in seconds).",
        ).optional(),
        "serviceName": z.string().describe(
          "The name of the service. If not provided, the request will by pass the generation of service configuration token Known values: SSH, WAC.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCredentials"],
          "listCredentials",
          args,
          false,
          "secretResult",
        ),
    },
    "listIngressGatewayCredentials": {
      description: "Gets the ingress gateway endpoint credentials",
      arguments: z.object({
        "expiresin": z.number().int().describe(
          "The is how long the endpoint access token is valid (in seconds).",
        ).optional(),
        "serviceName": z.string().describe(
          "The name of the service. If not provided, the request will by pass the generation of service configuration token. Known values: SSH, WAC.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listIngressGatewayCredentials"],
          "listIngressGatewayCredentials",
          args,
          false,
          "secretResult",
        ),
    },
    "listManagedProxyDetails": {
      description: "Fetches the managed proxy details",
      arguments: z.object({
        "service": z.string().describe("The name of the service.").nullish(),
        "hostname": z.string().describe("The target host name.").nullish(),
        "serviceName": z.string().describe(
          "The name of the service. It is an optional property, if not provided, service configuration tokens issue code would be by passed. Known values: SSH, WAC.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listManagedProxyDetails"],
          "listManagedProxyDetails",
          args,
          false,
        ),
    },
  },
};
