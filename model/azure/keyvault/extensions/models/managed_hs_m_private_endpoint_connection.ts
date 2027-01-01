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

// Auto-generated extension model for @swamp/azure/keyvault/managed-hs-m-private-endpoint-connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.KeyVault/managedHSMs/privateEndpointConnections.
 *
 * Private endpoint connection resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/privateEndpointConnections/{privateEndpointConnectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/privateEndpointConnections/{privateEndpointConnectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/privateEndpointConnections/{privateEndpointConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "list:listByResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/privateEndpointConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.KeyVault",
    "resourceType": "managedHSMs/privateEndpointConnections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/privateEndpointConnections/{privateEndpointConnectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "managedHSMName",
      "privateEndpointConnectionName": "name",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties",
        "2021-10-01",
        null,
      ],
      [
        "properties.privateEndpoint",
        "2021-10-01",
        null,
      ],
      [
        "properties.privateLinkServiceConnectionState",
        "2021-10-01",
        null,
      ],
      [
        "properties.privateLinkServiceConnectionState.status",
        "2021-10-01",
        null,
      ],
      [
        "properties.privateLinkServiceConnectionState.description",
        "2021-10-01",
        null,
      ],
      [
        "properties.privateLinkServiceConnectionState.actionsRequired",
        "2021-10-01",
        null,
      ],
      [
        "sku",
        "2021-10-01",
        null,
      ],
      [
        "sku.family",
        "2021-10-01",
        null,
      ],
      [
        "sku.name",
        "2021-10-01",
        null,
      ],
      [
        "identity",
        "2023-07-01",
        null,
      ],
      [
        "identity.type",
        "2023-07-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-07-01",
        null,
      ],
      [
        "etag",
        "2021-10-01",
        null,
      ],
      [
        "location",
        "2021-10-01",
        null,
      ],
      [
        "tags",
        "2021-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MhsmPrivateEndpointInput = z.object({});

const MhsmPrivateLinkServiceConnectionStateInput = z.object({
  "status": z.string().describe(
    "Indicates whether the connection has been approved, rejected or removed by the key vault owner. Known values: Pending, Approved, Rejected, Disconnected.",
  ).nullish(),
  "description": z.string().describe("The reason for approval or rejection.")
    .nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer. Known values: None.",
  ).nullish(),
});

const MhsmPrivateEndpointConnectionPropertiesInput = z.object({
  "privateEndpoint": MhsmPrivateEndpointInput.describe(
    "Properties of the private endpoint object.",
  ).nullish(),
  "privateLinkServiceConnectionState":
    MhsmPrivateLinkServiceConnectionStateInput.describe(
      "Approval state of the private link connection.",
    ).nullish(),
});

const ManagedHsmSkuInput = z.object({
  "family": z.string().describe(
    "SKU Family of the managed HSM Pool Known values: B, C.",
  ),
  "name": z.string().describe(
    "SKU of the managed HSM Pool Known values: Standard_B1, Custom_B32, Custom_B6, Custom_C42, Custom_C10, Standard_B1v2, Standard_B5v2, Standard_B10v2, Standard_B15v2, Standard_B20v2.",
  ),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const MhsmPrivateEndpointCreate: z.ZodType = z.object({});

const MhsmPrivateLinkServiceConnectionStateCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
  "actionsRequired": z.string().nullish(),
});

const MhsmPrivateEndpointConnectionPropertiesCreate: z.ZodType = z.object({
  "privateEndpoint": MhsmPrivateEndpointCreate.nullish(),
  "privateLinkServiceConnectionState":
    MhsmPrivateLinkServiceConnectionStateCreate.nullish(),
});

const ManagedHsmSkuCreate: z.ZodType = z.object({
  "family": z.string().nullish(),
  "name": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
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

const MhsmPrivateEndpoint = z.looseObject({
  "id": z.string().describe("Full identifier of the private endpoint resource.")
    .nullish(),
});

const MhsmPrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been approved, rejected or removed by the key vault owner.",
  ).nullish(),
  "description": z.string().describe("The reason for approval or rejection.")
    .nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const MhsmPrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": MhsmPrivateEndpoint.describe(
    "Properties of the private endpoint object.",
  ).nullish(),
  "privateLinkServiceConnectionState": MhsmPrivateLinkServiceConnectionState
    .describe("Approval state of the private link connection.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the private endpoint connection.",
  ).nullish(),
});

const ManagedHsmSku = z.looseObject({
  "family": z.string().describe("SKU Family of the managed HSM Pool").nullish(),
  "name": z.string().describe("SKU of the managed HSM Pool").nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const MhsmPrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the private endpoint connection associated with the managed hsm pool.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MhsmPrivateEndpointConnectionProperties.describe(
    "Resource properties.",
  ).nullish(),
  "sku": ManagedHsmSku.describe("SKU details").nullish(),
  "identity": ManagedServiceIdentity.describe("Managed service identity")
    .nullish(),
  "etag": z.string().describe(
    "Modified whenever there is a change in the state of private endpoint connection.",
  ).nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MhsmPrivateEndpointConnectionPropertiesCreate.nullish(),
  "sku": ManagedHsmSkuCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "etag": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "managedHSMName": z.string().describe("Path parameter name.").optional(),
  "name": z.string().describe(
    "Name of the managed-hs-m-private-endpoint-connection (path parameter privateEndpointConnectionName).",
  ).optional(),
  "properties": MhsmPrivateEndpointConnectionPropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
  "sku": ManagedHsmSkuInput.describe("SKU details").nullish(),
  "identity": ManagedServiceIdentityInput.describe("Managed service identity")
    .nullish(),
  "etag": z.string().describe(
    "Modified whenever there is a change in the state of private endpoint connection.",
  ).nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

/** Swamp extension model for Microsoft.KeyVault/managedHSMs/privateEndpointConnections. Registered at `@swamp/azure/keyvault/managed-hs-m-private-endpoint-connection`. */
export const model = {
  type: "@swamp/azure/keyvault/managed-hs-m-private-endpoint-connection",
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
        "Microsoft.KeyVault/managedHSMs/privateEndpointConnections as last read from Azure",
      schema: MhsmPrivateEndpointConnection,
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
        "A managed-hs-m-private-endpoint-connection found by list, named from its ARM ID",
      schema: MhsmPrivateEndpointConnection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-hs-m-private-endpoint-connection, or converge it to the definition (PUT is idempotent).",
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
        "Gets the specified private endpoint connection associated with the managed HSM Pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-hs-m-private-endpoint-connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the specified private endpoint connection associated with the managed hsm pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-hs-m-private-endpoint-connection resources; each is stored as an item named from its ARM ID. Operations: listByResource.",
      arguments: z.object({
        listOperation: z.enum(["listByResource"]).default("listByResource")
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
