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

// Auto-generated extension model for @swamp/azure/kusto/cluster-managed-private-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Kusto/clusters/managedPrivateEndpoints.
 *
 * Class representing a managed private endpoint.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/managedPrivateEndpoints/{managedPrivateEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/managedPrivateEndpoints/{managedPrivateEndpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/managedPrivateEndpoints/{managedPrivateEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/managedPrivateEndpoints/{managedPrivateEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/managedPrivateEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Kusto",
    "resourceType": "clusters/managedPrivateEndpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/managedPrivateEndpoints/{managedPrivateEndpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "managedPrivateEndpointName": "name",
    },
    "knownApiVersions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-02-14",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ManagedPrivateEndpointPropertiesInput = z.object({
  "privateLinkResourceId": z.string().describe(
    "The ARM resource ID of the resource for which the managed private endpoint is created.",
  ),
  "privateLinkResourceRegion": z.string().describe(
    "The region of the resource to which the managed private endpoint is created.",
  ).nullish(),
  "groupId": z.string().describe(
    "The groupId in which the managed private endpoint is created.",
  ),
  "requestMessage": z.string().describe("The user request message.").nullish(),
});

const ManagedPrivateEndpointPropertiesCreate: z.ZodType = z.object({
  "privateLinkResourceId": z.string().nullish(),
  "privateLinkResourceRegion": z.string().nullish(),
  "groupId": z.string().nullish(),
  "requestMessage": z.string().nullish(),
});

const ManagedPrivateEndpointPropertiesUpdate: z.ZodType = z.object({
  "privateLinkResourceId": z.string().nullish(),
  "privateLinkResourceRegion": z.string().nullish(),
  "groupId": z.string().nullish(),
  "requestMessage": z.string().nullish(),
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

const ManagedPrivateEndpointProperties = z.looseObject({
  "privateLinkResourceId": z.string().describe(
    "The ARM resource ID of the resource for which the managed private endpoint is created.",
  ).nullish(),
  "privateLinkResourceRegion": z.string().describe(
    "The region of the resource to which the managed private endpoint is created.",
  ).nullish(),
  "groupId": z.string().describe(
    "The groupId in which the managed private endpoint is created.",
  ).nullish(),
  "requestMessage": z.string().describe("The user request message.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioned state of the resource.",
  ).nullish(),
});

const ManagedPrivateEndpoint = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the managed private endpoint.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ManagedPrivateEndpointProperties.describe(
    "A managed private endpoint.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ManagedPrivateEndpointPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ManagedPrivateEndpointPropertiesUpdate.nullish(),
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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the cluster-managed-private-endpoint (path parameter managedPrivateEndpointName).",
  ).optional(),
  "properties": ManagedPrivateEndpointPropertiesInput.describe(
    "A managed private endpoint.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Kusto/clusters/managedPrivateEndpoints. Registered at `@swamp/azure/kusto/cluster-managed-private-endpoint`. */
export const model = {
  type: "@swamp/azure/kusto/cluster-managed-private-endpoint",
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
        "Microsoft.Kusto/clusters/managedPrivateEndpoints as last read from Azure",
      schema: ManagedPrivateEndpoint,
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
        "A cluster-managed-private-endpoint found by list, named from its ARM ID",
      schema: ManagedPrivateEndpoint,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-managed-private-endpoint, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a managed private endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-managed-private-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a managed private endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a managed private endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-managed-private-endpoint resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
