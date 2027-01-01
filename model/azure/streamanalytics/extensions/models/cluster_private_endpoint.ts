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

// Auto-generated extension model for @swamp/azure/streamanalytics/cluster-private-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StreamAnalytics/clusters/privateEndpoints.
 *
 * Gets information about the specified Private Endpoint.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/clusters/{clusterName}/privateEndpoints/{privateEndpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-03-01-preview",
      "2020-03-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/clusters/{clusterName}/privateEndpoints/{privateEndpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-03-01-preview",
      "2020-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/clusters/{clusterName}/privateEndpoints/{privateEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-03-01-preview",
      "2020-03-01",
    ],
  },
  "list:listByCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/clusters/{clusterName}/privateEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-03-01-preview",
      "2020-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StreamAnalytics",
    "resourceType": "clusters/privateEndpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StreamAnalytics/clusters/{clusterName}/privateEndpoints/{privateEndpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "privateEndpointName": "name",
    },
    "knownApiVersions": [
      "2020-03-01-preview",
      "2020-03-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const PrivateLinkConnectionStateInput = z.object({});

const PrivateLinkServiceConnectionPropertiesInput = z.object({
  "privateLinkServiceId": z.string().describe(
    "The resource id of the private link service. Required on PUT (CreateOrUpdate) requests.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe(
    "The ID(s) of the group(s) obtained from the remote resource that this private endpoint should connect to. Required on PUT (CreateOrUpdate) requests.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkConnectionStateInput.describe(
    "A collection of read-only information about the state of the connection to the private remote resource.",
  ).nullish(),
});

const PrivateLinkServiceConnectionInput = z.object({
  "properties": PrivateLinkServiceConnectionPropertiesInput.describe(
    "Bag of properties defining a privatelinkServiceConnection.",
  ).nullish(),
});

const PrivateEndpointPropertiesInput = z.object({
  "manualPrivateLinkServiceConnections": z.array(
    PrivateLinkServiceConnectionInput,
  ).describe(
    "A list of connections to the remote resource. Immutable after it is set.",
  ).nullish(),
});

const PrivateLinkConnectionStateCreate: z.ZodType = z.object({});

const PrivateLinkServiceConnectionPropertiesCreate: z.ZodType = z.object({
  "privateLinkServiceId": z.string().nullish(),
  "groupIds": z.array(z.string()).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkConnectionStateCreate
    .nullish(),
});

const PrivateLinkServiceConnectionCreate: z.ZodType = z.object({
  "properties": PrivateLinkServiceConnectionPropertiesCreate.nullish(),
});

const PrivateEndpointPropertiesCreate: z.ZodType = z.object({
  "manualPrivateLinkServiceConnections": z.array(
    PrivateLinkServiceConnectionCreate,
  ).nullish(),
});

const PrivateLinkConnectionState = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the remote resource/service.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateLinkServiceConnectionProperties = z.looseObject({
  "privateLinkServiceId": z.string().describe(
    "The resource id of the private link service. Required on PUT (CreateOrUpdate) requests.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe(
    "The ID(s) of the group(s) obtained from the remote resource that this private endpoint should connect to. Required on PUT (CreateOrUpdate) requests.",
  ).nullish(),
  "requestMessage": z.string().describe(
    "A message passed to the owner of the remote resource with this connection request. Restricted to 140 chars.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkConnectionState.describe(
    "A collection of read-only information about the state of the connection to the private remote resource.",
  ).nullish(),
});

const PrivateLinkServiceConnection = z.looseObject({
  "properties": PrivateLinkServiceConnectionProperties.describe(
    "Bag of properties defining a privatelinkServiceConnection.",
  ).nullish(),
});

const PrivateEndpointProperties = z.looseObject({
  "createdDate": z.string().describe(
    "The date when this private endpoint was created.",
  ).nullish(),
  "manualPrivateLinkServiceConnections": z.array(PrivateLinkServiceConnection)
    .describe(
      "A list of connections to the remote resource. Immutable after it is set.",
    ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource Id for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    "The type of the resource. Ex- Microsoft.Compute/virtualMachines or Microsoft.Storage/storageAccounts.",
  ).nullish(),
  "properties": PrivateEndpointProperties.describe(
    "The properties associated with a private endpoint.",
  ).nullish(),
  "etag": z.string().describe(
    "Unique opaque string (generally a GUID) that represents the metadata state of the resource (private endpoint) and changes whenever the resource is updated. Required on PUT (CreateOrUpdate) requests.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PrivateEndpointPropertiesCreate.nullish(),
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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the cluster-private-endpoint (path parameter privateEndpointName).",
  ).optional(),
  "properties": PrivateEndpointPropertiesInput.describe(
    "The properties associated with a private endpoint.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.StreamAnalytics/clusters/privateEndpoints. Registered at `@swamp/azure/streamanalytics/cluster-private-endpoint`. */
export const model = {
  type: "@swamp/azure/streamanalytics/cluster-private-endpoint",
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
        "Microsoft.StreamAnalytics/clusters/privateEndpoints as last read from Azure",
      schema: PrivateEndpoint,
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
        "A cluster-private-endpoint found by list, named from its ARM ID",
      schema: PrivateEndpoint,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-private-endpoint, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the resource. Omit this value to always overwrite the current record set. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new resource to be created, but to prevent updating an existing record set. Other values will result in a 412 Pre-condition Failed response.",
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
      description: "Gets information about the specified Private Endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-private-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete the specified private endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-private-endpoint resources; each is stored as an item named from its ARM ID. Operations: listByCluster.",
      arguments: z.object({
        listOperation: z.enum(["listByCluster"]).default("listByCluster")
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
