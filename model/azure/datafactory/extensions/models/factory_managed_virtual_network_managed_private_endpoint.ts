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

// Auto-generated extension model for @swamp/azure/datafactory/factory-managed-virtual-network-managed-private-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataFactory/factories/managedVirtualNetworks/managedPrivateEndpoints.
 *
 * Managed private endpoint resource type.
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
  dropKeys,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/managedVirtualNetworks/{managedVirtualNetworkName}/managedPrivateEndpoints/{managedPrivateEndpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
    "headers": [
      {
        "arg": "if-match",
        "wire": "if-match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/managedVirtualNetworks/{managedVirtualNetworkName}/managedPrivateEndpoints/{managedPrivateEndpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
    "headers": [
      {
        "arg": "if-none-match",
        "wire": "if-none-match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/managedVirtualNetworks/{managedVirtualNetworkName}/managedPrivateEndpoints/{managedPrivateEndpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
    ],
  },
  "list:listByFactory": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/managedVirtualNetworks/{managedVirtualNetworkName}/managedPrivateEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataFactory",
    "resourceType": "factories/managedVirtualNetworks/managedPrivateEndpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/managedVirtualNetworks/{managedVirtualNetworkName}/managedPrivateEndpoints/{managedPrivateEndpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "factoryName": "factoryName",
      "managedVirtualNetworkName": "managedVirtualNetworkName",
      "managedPrivateEndpointName": "name",
    },
    "knownApiVersions": [
      "2018-06-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ConnectionStatePropertiesInput = z.object({});

const ManagedPrivateEndpointInput = z.looseObject({
  "connectionState": ConnectionStatePropertiesInput.describe(
    "The managed private endpoint connection state",
  ).nullish(),
  "fqdns": z.array(z.string()).describe("Fully qualified domain names")
    .nullish(),
  "groupId": z.string().describe(
    "The groupId to which the managed private endpoint is created",
  ).nullish(),
  "privateLinkResourceId": z.string().describe(
    "The ARM resource ID of the resource to which the managed private endpoint is created",
  ).nullish(),
});

const ConnectionStatePropertiesCreate: z.ZodType = z.object({});

const ManagedPrivateEndpointCreate: z.ZodType = z.preprocess(
  dropKeys(["isReserved", "provisioningState"]),
  z.looseObject({
    "connectionState": ConnectionStatePropertiesCreate.nullish(),
    "fqdns": z.array(z.string()).nullish(),
    "groupId": z.string().nullish(),
    "privateLinkResourceId": z.string().nullish(),
  }),
);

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

const ConnectionStateProperties = z.looseObject({
  "actionsRequired": z.string().describe(
    "The actions required on the managed private endpoint",
  ).nullish(),
  "description": z.string().describe("The managed private endpoint description")
    .nullish(),
  "status": z.string().describe("The approval status").nullish(),
});

const ManagedPrivateEndpoint = z.looseObject({
  "connectionState": ConnectionStateProperties.describe(
    "The managed private endpoint connection state",
  ).nullish(),
  "fqdns": z.array(z.string()).describe("Fully qualified domain names")
    .nullish(),
  "groupId": z.string().describe(
    "The groupId to which the managed private endpoint is created",
  ).nullish(),
  "isReserved": z.boolean().describe(
    "Denotes whether the managed private endpoint is reserved",
  ).nullish(),
  "privateLinkResourceId": z.string().describe(
    "The ARM resource ID of the resource to which the managed private endpoint is created",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The managed private endpoint provisioning state",
  ).nullish(),
});

const ManagedPrivateEndpointResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Managed private endpoint name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ManagedPrivateEndpoint.describe(
    "Managed private endpoint properties.",
  ).nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ManagedPrivateEndpointCreate.nullish(),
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
  "factoryName": z.string().describe("Path parameter factoryName.").optional(),
  "managedVirtualNetworkName": z.string().describe(
    "Path parameter managedVirtualNetworkName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the factory-managed-virtual-network-managed-private-endpoint (path parameter managedPrivateEndpointName).",
  ).optional(),
  "properties": ManagedPrivateEndpointInput.describe(
    "Managed private endpoint properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataFactory/factories/managedVirtualNetworks/managedPrivateEndpoints. Registered at `@swamp/azure/datafactory/factory-managed-virtual-network-managed-private-endpoint`. */
export const model = {
  type:
    "@swamp/azure/datafactory/factory-managed-virtual-network-managed-private-endpoint",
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
        "Microsoft.DataFactory/factories/managedVirtualNetworks/managedPrivateEndpoints as last read from Azure",
      schema: ManagedPrivateEndpointResource,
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
        "A factory-managed-virtual-network-managed-private-endpoint found by list, named from its ARM ID",
      schema: ManagedPrivateEndpointResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the factory-managed-virtual-network-managed-private-endpoint, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "if-match": z.string().describe(
          "ETag of the managed private endpoint entity. Should only be specified for update, for which it should match existing entity or can be * for unconditional update.",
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
      description: "Gets a managed private endpoint.",
      arguments: z.object({
        "if-none-match": z.string().describe(
          "ETag of the managed private endpoint entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the factory-managed-virtual-network-managed-private-endpoint is gone.",
      arguments: z.object({
        "if-none-match": z.string().describe(
          "ETag of the managed private endpoint entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a managed private endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List factory-managed-virtual-network-managed-private-endpoint resources; each is stored as an item named from its ARM ID. Operations: listByFactory.",
      arguments: z.object({
        listOperation: z.enum(["listByFactory"]).default("listByFactory")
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
