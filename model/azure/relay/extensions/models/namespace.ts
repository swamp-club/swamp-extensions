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

// Auto-generated extension model for @swamp/azure/relay/namespace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Relay/namespaces.
 *
 * Description of a namespace resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Relay/namespaces/{namespaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2024-01-01",
      "2021-11-01",
      "2018-01-01-preview",
      "2017-04-01",
      "2016-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Relay/namespaces/{namespaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2024-01-01",
      "2021-11-01",
      "2018-01-01-preview",
      "2017-04-01",
      "2016-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Relay/namespaces/{namespaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2024-01-01",
      "2021-11-01",
      "2018-01-01-preview",
      "2017-04-01",
      "2016-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Relay/namespaces/{namespaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2024-01-01",
      "2021-11-01",
      "2018-01-01-preview",
      "2017-04-01",
      "2016-07-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Relay/namespaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2024-01-01",
      "2021-11-01",
      "2018-01-01-preview",
      "2017-04-01",
      "2016-07-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Relay/namespaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2024-01-01",
      "2021-11-01",
      "2018-01-01-preview",
      "2017-04-01",
      "2016-07-01",
    ],
  },
  "listPostAuthorizationRules": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Relay/namespaces/{namespaceName}/AuthorizationRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Relay",
    "resourceType": "namespaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Relay/namespaces/{namespaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2024-01-01",
      "2021-11-01",
      "2018-01-01-preview",
      "2017-04-01",
      "2016-07-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-01-01",
        null,
      ],
      [
        "properties.privateEndpointConnections",
        "2021-11-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].name",
        "2024-01-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties",
        "2021-11-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateEndpoint",
        "2021-11-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateEndpoint.id",
        "2021-11-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState",
        "2021-11-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.status",
        "2021-11-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.description",
        "2021-11-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.provisioningState",
        "2021-11-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-11-01",
        null,
      ],
      [
        "properties.minimumTlsVersion",
        "2026-01-01",
        null,
      ],
      [
        "properties.clusterArmId",
        "2026-07-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PrivateEndpointInput = z.object({
  "id": z.string().describe("The ARM identifier for Private Endpoint.")
    .nullish(),
});

const ConnectionStateInput = z.object({
  "status": z.string().describe(
    "Status of the connection. Known values: Pending, Approved, Rejected, Disconnected.",
  ).nullish(),
  "description": z.string().describe("Description of the connection state.")
    .nullish(),
});

const PrivateEndpointConnectionPropertiesInput = z.object({
  "privateEndpoint": PrivateEndpointInput.describe(
    "The Private Endpoint resource for this Connection.",
  ).nullish(),
  "privateLinkServiceConnectionState": ConnectionStateInput.describe(
    "Details about the state of the connection.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Private Endpoint Connection. Known values: Creating, Updating, Deleting, Succeeded, Canceled, Failed.",
  ).nullish(),
});

const PrivateEndpointConnectionInput = z.object({
  "name": z.string().describe("The PrivateEndpointConnection name").nullish(),
  "properties": PrivateEndpointConnectionPropertiesInput.describe(
    "Properties of the PrivateEndpointConnection.",
  ).nullish(),
});

const RelayNamespacePropertiesInput = z.object({
  "privateEndpointConnections": z.array(PrivateEndpointConnectionInput)
    .describe("List of private endpoint connections.").nullish(),
  "publicNetworkAccess": z.string().describe(
    "This determines if traffic is allowed over public network. By default it is enabled. Known values: Enabled, Disabled, SecuredByPerimeter.",
  ).nullish(),
  "minimumTlsVersion": z.string().describe(
    "The minimum TLS version for the namespace.\nSupported values are 1.2 and 1.3.\nThe service defaults to 1.2 when the property is omitted.\nExisting namespaces configured with TLS 1.0 or 1.1 are reported as TLS 1.2. Known values: 1.2, 1.3.",
  ).nullish(),
  "clusterArmId": z.string().describe("Cluster ARM ID of the Namespace.")
    .nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe("Name of this SKU. Known values: Standard."),
  "tier": z.string().describe("The tier of this SKU. Known values: Standard.")
    .nullish(),
});

const PrivateEndpointCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ConnectionStateCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
});

const PrivateEndpointConnectionPropertiesCreate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointCreate.nullish(),
  "privateLinkServiceConnectionState": ConnectionStateCreate.nullish(),
  "provisioningState": z.string().nullish(),
});

const PrivateEndpointConnectionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": PrivateEndpointConnectionPropertiesCreate.nullish(),
});

const RelayNamespacePropertiesCreate: z.ZodType = z.object({
  "privateEndpointConnections": z.array(PrivateEndpointConnectionCreate)
    .nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "minimumTlsVersion": z.string().nullish(),
  "clusterArmId": z.string().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const PrivateEndpointUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ConnectionStateUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
});

const PrivateEndpointConnectionPropertiesUpdate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointUpdate.nullish(),
  "privateLinkServiceConnectionState": ConnectionStateUpdate.nullish(),
  "provisioningState": z.string().nullish(),
});

const PrivateEndpointConnectionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": PrivateEndpointConnectionPropertiesUpdate.nullish(),
});

const RelayNamespacePropertiesUpdate: z.ZodType = z.object({
  "privateEndpointConnections": z.array(PrivateEndpointConnectionUpdate)
    .nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "minimumTlsVersion": z.string().nullish(),
  "clusterArmId": z.string().nullish(),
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
  "id": z.string().describe("The ARM identifier for Private Endpoint.")
    .nullish(),
});

const ConnectionState = z.looseObject({
  "status": z.string().describe("Status of the connection.").nullish(),
  "description": z.string().describe("Description of the connection state.")
    .nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe(
    "The Private Endpoint resource for this Connection.",
  ).nullish(),
  "privateLinkServiceConnectionState": ConnectionState.describe(
    "Details about the state of the connection.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Private Endpoint Connection.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The PrivateEndpointConnection name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Properties of the PrivateEndpointConnection.",
  ).nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const RelayNamespaceProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the Namespace.",
  ).nullish(),
  "status": z.string().describe("Status of the Namespace.").nullish(),
  "createdAt": z.string().describe("The time the namespace was created.")
    .nullish(),
  "updatedAt": z.string().describe("The time the namespace was updated.")
    .nullish(),
  "serviceBusEndpoint": z.string().describe(
    "Endpoint you can use to perform Service Bus operations.",
  ).nullish(),
  "metricId": z.string().describe("Identifier for Azure Insights metrics.")
    .nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connections.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "This determines if traffic is allowed over public network. By default it is enabled.",
  ).nullish(),
  "minimumTlsVersion": z.string().describe(
    "The minimum TLS version for the namespace.\nSupported values are 1.2 and 1.3.\nThe service defaults to 1.2 when the property is omitted.\nExisting namespaces configured with TLS 1.0 or 1.1 are reported as TLS 1.2.",
  ).nullish(),
  "clusterArmId": z.string().describe("Cluster ARM ID of the Namespace.")
    .nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("Name of this SKU.").nullish(),
  "tier": z.string().describe("The tier of this SKU.").nullish(),
});

const RelayNamespace = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The namespace name").nullish(),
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
  "properties": RelayNamespaceProperties.describe(
    "Description of Relay namespace",
  ).nullish(),
  "sku": Sku.describe("SKU of the namespace.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": RelayNamespacePropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": SkuUpdate.nullish(),
  "properties": RelayNamespacePropertiesUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the namespace (path parameter namespaceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": RelayNamespacePropertiesInput.describe(
    "Description of Relay namespace",
  ).nullish(),
  "sku": SkuInput.describe("SKU of the namespace.").nullish(),
});

/** Swamp extension model for Microsoft.Relay/namespaces. Registered at `@swamp/azure/relay/namespace`. */
export const model = {
  type: "@swamp/azure/relay/namespace",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: listPostAuthorizationRules",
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
      description: "Microsoft.Relay/namespaces as last read from Azure",
      schema: RelayNamespace,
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
      description: "A namespace found by list, named from its ARM ID",
      schema: RelayNamespace,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the namespace, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns the description for the specified namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the namespace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Creates or updates a namespace. Once created, this namespace's resource manifest is immutable. This operation is idempotent.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes an existing namespace. This operation also removes all associated resources under the namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List namespace resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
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
    "listPostAuthorizationRules": {
      description: "Authorization rules for a namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPostAuthorizationRules"],
          "listPostAuthorizationRules",
          args,
          false,
        ),
    },
  },
};
