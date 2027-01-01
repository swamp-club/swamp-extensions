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

// Auto-generated extension model for @swamp/azure/hardwaresecuritymodules/cloud-hsm-cluster-private-endpoint-connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HardwareSecurityModules/cloudHsmClusters/privateEndpointConnections.
 *
 * The private endpoint connection resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}/privateEndpointConnections/{peConnectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2023-12-10-preview",
      "2022-08-31-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}/privateEndpointConnections/{peConnectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2023-12-10-preview",
      "2022-08-31-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}/privateEndpointConnections/{peConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2023-12-10-preview",
      "2022-08-31-preview",
    ],
  },
  "list:listByCloudHsmCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}/privateEndpointConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2023-12-10-preview",
      "2022-08-31-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HardwareSecurityModules",
    "resourceType": "cloudHsmClusters/privateEndpointConnections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}/privateEndpointConnections/{peConnectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cloudHsmClusterName": "cloudHsmClusterName",
      "peConnectionName": "name",
    },
    "knownApiVersions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2023-12-10-preview",
      "2022-08-31-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-03-31",
        null,
      ],
      [
        "properties",
        "2025-03-31",
        null,
      ],
      [
        "properties.privateEndpoint",
        "2025-03-31",
        null,
      ],
      [
        "properties.privateLinkServiceConnectionState",
        "2025-03-31",
        null,
      ],
      [
        "properties.privateLinkServiceConnectionState.status",
        "2025-03-31",
        null,
      ],
      [
        "properties.privateLinkServiceConnectionState.description",
        "2025-03-31",
        null,
      ],
      [
        "properties.privateLinkServiceConnectionState.actionsRequired",
        "2025-03-31",
        null,
      ],
      [
        "etag",
        "2025-03-31",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PrivateEndpointInput = z.object({});

const PrivateLinkServiceConnectionStateInput = z.object({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service. Known values: Pending, Approved, Rejected.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionPropertiesInput = z.object({
  "privateEndpoint": PrivateEndpointInput.describe(
    "The private endpoint resource.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateInput
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ),
});

const PrivateEndpointCreate: z.ZodType = z.object({});

const PrivateLinkServiceConnectionStateCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
  "actionsRequired": z.string().nullish(),
});

const PrivateEndpointConnectionPropertiesCreate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointCreate.nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateCreate
    .nullish(),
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
  "id": z.string().describe("The resource identifier of the private endpoint")
    .nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe("The private endpoint resource.")
    .nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe(
    "The group ids for the private endpoint resource.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the private endpoint connection associated with the Cloud HSM Cluster.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Resource properties.",
  ).nullish(),
  "etag": z.string().describe(
    "Modified whenever there is a change in the state of private endpoint connection.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PrivateEndpointConnectionPropertiesCreate.nullish(),
  "etag": z.string().nullish(),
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
  "cloudHsmClusterName": z.string().describe(
    "Path parameter cloudHsmClusterName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the cloud-hsm-cluster-private-endpoint-connection (path parameter peConnectionName).",
  ).optional(),
  "properties": PrivateEndpointConnectionPropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
  "etag": z.string().describe(
    "Modified whenever there is a change in the state of private endpoint connection.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HardwareSecurityModules/cloudHsmClusters/privateEndpointConnections. Registered at `@swamp/azure/hardwaresecuritymodules/cloud-hsm-cluster-private-endpoint-connection`. */
export const model = {
  type:
    "@swamp/azure/hardwaresecuritymodules/cloud-hsm-cluster-private-endpoint-connection",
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
        "Microsoft.HardwareSecurityModules/cloudHsmClusters/privateEndpointConnections as last read from Azure",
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
        "A cloud-hsm-cluster-private-endpoint-connection found by list, named from its ARM ID",
      schema: PrivateEndpointConnection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cloud-hsm-cluster-private-endpoint-connection, or converge it to the definition (PUT is idempotent).",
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
        "Gets the private endpoint connection for the Cloud Hsm Cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-hsm-cluster-private-endpoint-connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the private endpoint connection for the Cloud Hsm Cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud-hsm-cluster-private-endpoint-connection resources; each is stored as an item named from its ARM ID. Operations: listByCloudHsmCluster.",
      arguments: z.object({
        listOperation: z.enum(["listByCloudHsmCluster"]).default(
          "listByCloudHsmCluster",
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
