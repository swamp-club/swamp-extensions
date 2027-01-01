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

// Auto-generated extension model for @swamp/azure/deviceupdate/account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DeviceUpdate/accounts.
 *
 * Returns account details for the given account name.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DeviceUpdate/accounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DeviceUpdate",
    "resourceType": "accounts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts/{accountName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "name",
    },
    "knownApiVersions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
    "fieldVersions": [
      [
        "tags",
        "2022-10-01",
        null,
      ],
      [
        "location",
        "2022-10-01",
        null,
      ],
      [
        "properties",
        "2022-10-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2022-10-01",
        null,
      ],
      [
        "properties.privateEndpointConnections",
        "2022-10-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties",
        "2022-10-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateEndpoint",
        "2022-10-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState",
        "2022-10-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.status",
        "2022-10-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.description",
        "2022-10-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.actionsRequired",
        "2022-10-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.groupIds",
        "2022-10-01",
        null,
      ],
      [
        "properties.sku",
        "2022-10-01",
        null,
      ],
      [
        "properties.encryption",
        "2023-07-01",
        null,
      ],
      [
        "properties.encryption.keyVaultKeyUri",
        "2023-07-01",
        null,
      ],
      [
        "properties.encryption.userAssignedIdentity",
        "2023-07-01",
        null,
      ],
      [
        "identity",
        "2022-10-01",
        null,
      ],
      [
        "identity.type",
        "2022-10-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-10-01",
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
    "The resource of private end point.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateInput
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ),
  "groupIds": z.array(z.string()).describe("Array of group IDs.").nullish(),
});

const PrivateEndpointConnectionInput = z.object({
  "properties": PrivateEndpointConnectionPropertiesInput.describe(
    "Resource properties.",
  ),
});

const EncryptionInput = z.object({
  "keyVaultKeyUri": z.string().describe("The URI of the key vault").nullish(),
  "userAssignedIdentity": z.string().describe(
    "The full resourceId of the user assigned identity to be used for key vault access. Identity has to be also assigned to the Account",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed). Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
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
  "groupIds": z.array(z.string()).nullish(),
});

const PrivateEndpointConnectionCreate: z.ZodType = z.object({
  "properties": PrivateEndpointConnectionPropertiesCreate.nullish(),
});

const EncryptionCreate: z.ZodType = z.object({
  "keyVaultKeyUri": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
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

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The ARM identifier for Private Endpoint")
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
  "privateEndpoint": PrivateEndpoint.describe(
    "The resource of private end point.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "groupIds": z.array(z.string()).describe("Array of group IDs.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const Encryption = z.looseObject({
  "keyVaultKeyUri": z.string().describe("The URI of the key vault").nullish(),
  "userAssignedIdentity": z.string().describe(
    "The full resourceId of the user assigned identity to be used for key vault access. Identity has to be also assigned to the Account",
  ).nullish(),
});

const Location = z.looseObject({
  "name": z.string().nullish(),
  "role": z.string().describe("Whether the location is primary or failover")
    .nullish(),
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
    "Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed).",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const Account = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "properties": z.looseObject({
    "provisioningState": z.string().describe("Provisioning state.").nullish(),
    "hostName": z.string().describe("API host name.").nullish(),
    "publicNetworkAccess": z.string().describe(
      "Whether or not public network access is allowed for the account.",
    ).nullish(),
    "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
      "List of private endpoint connections associated with the account.",
    ).nullish(),
    "sku": z.string().describe("Device Update Sku").nullish(),
    "encryption": Encryption.describe("CMK encryption at rest properties")
      .nullish(),
    "locations": z.array(Location).describe(
      "Device Update account primary and failover location details",
    ).nullish(),
  }).describe("Device Update account properties.").nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The type of identity used for the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": z.object({
    "publicNetworkAccess": z.string().nullish(),
    "privateEndpointConnections": z.array(PrivateEndpointConnectionCreate)
      .nullish(),
    "sku": z.string().nullish(),
    "encryption": EncryptionCreate.nullish(),
  }).nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "location": z.string().nullish(),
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
    "Name of the account (path parameter accountName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "publicNetworkAccess": z.string().describe(
      "Whether or not public network access is allowed for the account. Known values: Enabled, Disabled.",
    ).nullish(),
    "privateEndpointConnections": z.array(PrivateEndpointConnectionInput)
      .describe(
        "List of private endpoint connections associated with the account.",
      ).nullish(),
    "sku": z.string().describe(
      "Device Update Sku Known values: Free, Standard.",
    ).nullish(),
    "encryption": EncryptionInput.describe("CMK encryption at rest properties")
      .nullish(),
  }).describe("Device Update account properties.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The type of identity used for the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DeviceUpdate/accounts. Registered at `@swamp/azure/deviceupdate/account`. */
export const model = {
  type: "@swamp/azure/deviceupdate/account",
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
      description: "Microsoft.DeviceUpdate/accounts as last read from Azure",
      schema: Account,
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
      description: "A account found by list, named from its ARM ID",
      schema: Account,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns account details for the given account name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates account's patchable properties",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
