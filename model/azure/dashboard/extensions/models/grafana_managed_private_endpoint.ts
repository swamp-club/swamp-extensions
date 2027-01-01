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

// Auto-generated extension model for @swamp/azure/dashboard/grafana-managed-private-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Dashboard/grafana/managedPrivateEndpoints.
 *
 * The managed private endpoint resource type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Dashboard/grafana/{workspaceName}/managedPrivateEndpoints/{managedPrivateEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-08-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2023-10-01-preview",
      "2023-09-01",
      "2022-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Dashboard/grafana/{workspaceName}/managedPrivateEndpoints/{managedPrivateEndpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-08-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2023-10-01-preview",
      "2023-09-01",
      "2022-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Dashboard/grafana/{workspaceName}/managedPrivateEndpoints/{managedPrivateEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-08-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2023-10-01-preview",
      "2023-09-01",
      "2022-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Dashboard/grafana/{workspaceName}/managedPrivateEndpoints/{managedPrivateEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-08-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2023-10-01-preview",
      "2023-09-01",
      "2022-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Dashboard/grafana/{workspaceName}/managedPrivateEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-08-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2023-10-01-preview",
      "2023-09-01",
      "2022-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Dashboard",
    "resourceType": "grafana/managedPrivateEndpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Dashboard/grafana/{workspaceName}/managedPrivateEndpoints/{managedPrivateEndpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "managedPrivateEndpointName": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-08-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2023-10-01-preview",
      "2023-09-01",
      "2022-10-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-08-01",
        null,
      ],
      [
        "tags",
        "2023-09-01",
        null,
      ],
      [
        "location",
        "2023-09-01",
        null,
      ],
      [
        "properties",
        "2023-09-01",
        null,
      ],
      [
        "properties.privateLinkResourceId",
        "2023-09-01",
        null,
      ],
      [
        "properties.privateLinkResourceRegion",
        "2023-09-01",
        null,
      ],
      [
        "properties.groupIds",
        "2023-09-01",
        null,
      ],
      [
        "properties.requestMessage",
        "2023-09-01",
        null,
      ],
      [
        "properties.privateLinkServiceUrl",
        "2023-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ManagedPrivateEndpointModelPropertiesInput = z.object({
  "privateLinkResourceId": z.string().describe(
    "The ARM resource ID of the resource for which the managed private endpoint is pointing to. Set at create; cannot change.",
  ).nullish(),
  "privateLinkResourceRegion": z.string().describe(
    "The region of the resource to which the managed private endpoint is pointing to. Set at create; cannot change.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe(
    "The group Ids of the managed private endpoint. Set at create; cannot change.",
  ).nullish(),
  "requestMessage": z.string().describe(
    "User input request message of the managed private endpoint. Set at create; cannot change.",
  ).nullish(),
  "privateLinkServiceUrl": z.string().describe(
    "The URL of the data store behind the private link service. It would be the URL in the Grafana data source configuration page without the protocol and port. Set at create; cannot change.",
  ).nullish(),
});

const ManagedPrivateEndpointModelPropertiesCreate: z.ZodType = z.object({
  "privateLinkResourceId": z.string().nullish(),
  "privateLinkResourceRegion": z.string().nullish(),
  "groupIds": z.array(z.string()).nullish(),
  "requestMessage": z.string().nullish(),
  "privateLinkServiceUrl": z.string().nullish(),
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

const ManagedPrivateEndpointConnectionState = z.looseObject({
  "status": z.string().describe(
    "The approval/rejection status of managed private endpoint connection.",
  ).nullish(),
  "description": z.string().describe(
    "Gets or sets the reason for approval/rejection of the connection.",
  ).nullish(),
});

const ManagedPrivateEndpointModelProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "privateLinkResourceId": z.string().describe(
    "The ARM resource ID of the resource for which the managed private endpoint is pointing to.",
  ).nullish(),
  "privateLinkResourceRegion": z.string().describe(
    "The region of the resource to which the managed private endpoint is pointing to.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe(
    "The group Ids of the managed private endpoint.",
  ).nullish(),
  "requestMessage": z.string().describe(
    "User input request message of the managed private endpoint.",
  ).nullish(),
  "connectionState": ManagedPrivateEndpointConnectionState.describe(
    "The state of managed private endpoint connection.",
  ).nullish(),
  "privateLinkServiceUrl": z.string().describe(
    "The URL of the data store behind the private link service. It would be the URL in the Grafana data source configuration page without the protocol and port.",
  ).nullish(),
  "privateLinkServicePrivateIP": z.string().describe(
    "The private IP of private endpoint after approval. This property is empty before connection is approved.",
  ).nullish(),
});

const ManagedPrivateEndpointModel = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The managed private endpoint name of Azure Managed Grafana.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": ManagedPrivateEndpointModelProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ManagedPrivateEndpointModelPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the grafana-managed-private-endpoint (path parameter managedPrivateEndpointName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ManagedPrivateEndpointModelPropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Dashboard/grafana/managedPrivateEndpoints. Registered at `@swamp/azure/dashboard/grafana-managed-private-endpoint`. */
export const model = {
  type: "@swamp/azure/dashboard/grafana-managed-private-endpoint",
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
        "Microsoft.Dashboard/grafana/managedPrivateEndpoints as last read from Azure",
      schema: ManagedPrivateEndpointModel,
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
        "A grafana-managed-private-endpoint found by list, named from its ARM ID",
      schema: ManagedPrivateEndpointModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the grafana-managed-private-endpoint, or converge it to the definition (PUT is idempotent).",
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
        "Get a specific managed private endpoint of a grafana resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the grafana-managed-private-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update a managed private endpoint for an existing grafana resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a managed private endpoint for a grafana resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List grafana-managed-private-endpoint resources; each is stored as an item named from its ARM ID. Operations: list.",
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
