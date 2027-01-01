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

// Auto-generated extension model for @swamp/azure/fluidrelay/fluid-relay-server
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.FluidRelay/fluidRelayServers.
 *
 * Get a Fluid Relay server.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.FluidRelay/fluidRelayServers/{fluidRelayServerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-20-preview",
      "2022-06-01",
      "2022-05-26",
      "2022-05-11",
      "2022-04-21",
      "2022-02-15",
      "2021-09-10-preview",
      "2021-08-30-preview",
      "2021-06-15-preview",
      "2021-03-12-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.FluidRelay/fluidRelayServers/{fluidRelayServerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-20-preview",
      "2022-06-01",
      "2022-05-26",
      "2022-05-11",
      "2022-04-21",
      "2022-02-15",
      "2021-09-10-preview",
      "2021-08-30-preview",
      "2021-06-15-preview",
      "2021-03-12-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.FluidRelay/fluidRelayServers/{fluidRelayServerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-20-preview",
      "2022-06-01",
      "2022-05-26",
      "2022-05-11",
      "2022-04-21",
      "2022-02-15",
      "2021-09-10-preview",
      "2021-08-30-preview",
      "2021-06-15-preview",
      "2021-03-12-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.FluidRelay/fluidRelayServers/{fluidRelayServerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-06-20-preview",
      "2022-06-01",
      "2022-05-26",
      "2022-05-11",
      "2022-04-21",
      "2022-02-15",
      "2021-09-10-preview",
      "2021-08-30-preview",
      "2021-06-15-preview",
      "2021-03-12-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.FluidRelay/fluidRelayServers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-20-preview",
      "2022-06-01",
      "2022-05-26",
      "2022-05-11",
      "2022-04-21",
      "2022-02-15",
      "2021-09-10-preview",
      "2021-08-30-preview",
      "2021-06-15-preview",
      "2021-03-12-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.FluidRelay/fluidRelayServers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-20-preview",
      "2022-06-01",
      "2022-05-26",
      "2022-05-11",
      "2022-04-21",
      "2022-02-15",
      "2021-09-10-preview",
      "2021-08-30-preview",
      "2021-06-15-preview",
      "2021-03-12-preview",
    ],
  },
  "getKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.FluidRelay/fluidRelayServers/{fluidRelayServerName}/getKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-26",
      "2022-05-11",
      "2022-04-21",
      "2022-02-15",
      "2021-09-10-preview",
      "2021-08-30-preview",
      "2021-06-15-preview",
      "2021-03-12-preview",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.FluidRelay/fluidRelayServers/{fluidRelayServerName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-20-preview",
      "2022-06-01",
      "2022-05-26",
      "2022-05-11",
      "2022-04-21",
    ],
  },
  "regenerateKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.FluidRelay/fluidRelayServers/{fluidRelayServerName}/regenerateKey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyName",
        "wire": "keyName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-20-preview",
      "2022-06-01",
      "2022-05-26",
      "2022-05-11",
      "2022-04-21",
      "2022-02-15",
      "2021-09-10-preview",
      "2021-08-30-preview",
      "2021-06-15-preview",
      "2021-03-12-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.FluidRelay",
    "resourceType": "fluidRelayServers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.FluidRelay/fluidRelayServers/{fluidRelayServerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroup": "resourceGroup",
      "fluidRelayServerName": "name",
    },
    "knownApiVersions": [
      "2025-06-20-preview",
      "2022-06-01",
      "2022-05-26",
      "2022-05-11",
      "2022-04-21",
      "2022-02-15",
      "2021-09-10-preview",
      "2021-08-30-preview",
      "2021-06-15-preview",
      "2021-03-12-preview",
    ],
    "fieldVersions": [
      [
        "tags",
        "2022-02-15",
        null,
      ],
      [
        "location",
        "2022-02-15",
        null,
      ],
      [
        "properties",
        "2022-02-15",
        null,
      ],
      [
        "properties.sharedKeyAccess",
        "2025-06-20-preview",
        null,
      ],
      [
        "properties.privateKeyAccess",
        "2025-06-20-preview",
        null,
      ],
      [
        "properties.provisioningState",
        "2022-02-15",
        null,
      ],
      [
        "properties.encryption",
        "2022-04-21",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption",
        "2022-04-21",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyIdentity",
        "2022-04-21",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyIdentity.identityType",
        "2022-04-21",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyIdentity.userAssignedIdentityResourceId",
        "2022-04-21",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyUrl",
        "2022-04-21",
        null,
      ],
      [
        "properties.storagesku",
        "2022-05-26",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2025-06-20-preview",
        null,
      ],
      [
        "identity",
        "2022-02-15",
        null,
      ],
      [
        "identity.type",
        "2022-02-15",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-02-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CustomerManagedKeyEncryptionPropertiesInput = z.object({
  "keyEncryptionKeyIdentity": z.object({
    "identityType": z.enum(["SystemAssigned", "UserAssigned"]).describe(
      "Values can be SystemAssigned or UserAssigned",
    ).nullish(),
    "userAssignedIdentityResourceId": z.string().describe(
      "user assigned identity to use for accessing key encryption key Url. Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identityType systemAssignedIdentity.",
    ).nullish(),
  }).describe(
    "All identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault.",
  ).nullish(),
  "keyEncryptionKeyUrl": z.string().describe(
    "key encryption key Url, with or without a version. Ex: https://contosovault.vault.azure.net/keys/contosokek/562a4bb76b524a1493a6afe8e536ee78 or https://contosovault.vault.azure.net/keys/contosokek. Key auto rotation is enabled by providing a key uri without version. Otherwise, customer is responsible for rotating the key. The keyEncryptionKeyIdentity(either SystemAssigned or UserAssigned) should have permission to access this key url.",
  ).nullish(),
});

const EncryptionPropertiesInput = z.object({
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionPropertiesInput
    .describe(
      "All Customer-managed key encryption properties for the resource.",
    ).nullish(),
});

const IdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(z.string(), z.object({}).nullable())
    .describe("The list of user identities associated with the resource.")
    .nullish(),
});

const CustomerManagedKeyEncryptionPropertiesCreate: z.ZodType = z.object({
  "keyEncryptionKeyIdentity": z.object({
    "identityType": z.string().nullish(),
    "userAssignedIdentityResourceId": z.string().nullish(),
  }).nullish(),
  "keyEncryptionKeyUrl": z.string().nullish(),
});

const EncryptionPropertiesCreate: z.ZodType = z.object({
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionPropertiesCreate
    .nullish(),
});

const FluidRelayServerPropertiesCreate: z.ZodType = z.object({
  "sharedKeyAccess": z.string().nullish(),
  "privateKeyAccess": z.string().nullish(),
  "provisioningState": z.string().nullish(),
  "encryption": EncryptionPropertiesCreate.nullish(),
  "storagesku": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(z.string(), z.object({}).nullable())
    .nullish(),
});

const CustomerManagedKeyEncryptionPropertiesUpdate: z.ZodType = z.object({
  "keyEncryptionKeyIdentity": z.object({
    "identityType": z.string().nullish(),
    "userAssignedIdentityResourceId": z.string().nullish(),
  }).nullish(),
  "keyEncryptionKeyUrl": z.string().nullish(),
});

const EncryptionPropertiesUpdate: z.ZodType = z.object({
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionPropertiesUpdate
    .nullish(),
});

const FluidRelayServerUpdatePropertiesUpdate: z.ZodType = z.object({
  "encryption": EncryptionPropertiesUpdate.nullish(),
  "sharedKeyAccess": z.string().nullish(),
  "privateKeyAccess": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(z.string(), z.object({}).nullable())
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

const FluidRelayEndpoints = z.looseObject({
  "ordererEndpoints": z.array(z.string()).describe(
    "The Fluid Relay Orderer endpoints.",
  ).nullish(),
  "storageEndpoints": z.array(z.string()).describe(
    "The Fluid Relay storage endpoints.",
  ).nullish(),
  "serviceEndpoints": z.array(z.string()).describe(
    "The Fluid Relay service endpoints.",
  ).nullish(),
});

const CustomerManagedKeyEncryptionProperties = z.looseObject({
  "keyEncryptionKeyIdentity": z.looseObject({
    "identityType": z.string().describe(
      "Values can be SystemAssigned or UserAssigned",
    ).nullish(),
    "userAssignedIdentityResourceId": z.string().describe(
      "user assigned identity to use for accessing key encryption key Url. Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identityType systemAssignedIdentity.",
    ).nullish(),
  }).describe(
    "All identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault.",
  ).nullish(),
  "keyEncryptionKeyUrl": z.string().describe(
    "key encryption key Url, with or without a version. Ex: https://contosovault.vault.azure.net/keys/contosokek/562a4bb76b524a1493a6afe8e536ee78 or https://contosovault.vault.azure.net/keys/contosokek. Key auto rotation is enabled by providing a key uri without version. Otherwise, customer is responsible for rotating the key. The keyEncryptionKeyIdentity(either SystemAssigned or UserAssigned) should have permission to access this key url.",
  ).nullish(),
});

const EncryptionProperties = z.looseObject({
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionProperties
    .describe(
      "All Customer-managed key encryption properties for the resource.",
    ).nullish(),
});

const SystemData2 = z.looseObject({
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
  "id": z.string().describe("The ARM identifier for private endpoint.")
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
  "groupIds": z.array(z.string()).describe(
    "The group ids for the private endpoint resource.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe("The private endpoint resource.")
    .nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData2.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const FluidRelayServerProperties = z.looseObject({
  "frsTenantId": z.string().describe("The Fluid tenantId for this server")
    .nullish(),
  "fluidRelayEndpoints": FluidRelayEndpoints.describe(
    "The Fluid Relay Service endpoints for this server.",
  ).nullish(),
  "sharedKeyAccess": z.string().describe(
    "Indicates the current access status for the server using shared keys.",
  ).nullish(),
  "privateKeyAccess": z.string().describe(
    "Indicates the current access status for the server using private keys.",
  ).nullish(),
  "provisioningState": z.string().describe("Provision states for FluidRelay RP")
    .nullish(),
  "encryption": EncryptionProperties.describe(
    "All encryption configuration for a resource.",
  ).nullish(),
  "storagesku": z.string().describe(
    "Sku of the storage associated with the resource",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Indicates if public network access is enabled.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connections.",
  ).nullish(),
});

const Identity = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    z.looseObject({
      "principalId": z.string().describe(
        "The principal id of user assigned identity.",
      ).nullish(),
      "clientId": z.string().describe(
        "The client id of user assigned identity.",
      ).nullish(),
    }).nullable(),
  ).describe("The list of user identities associated with the resource.")
    .nullish(),
});

const FluidRelayServer = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "System meta data for this resource, including creation and modification information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": FluidRelayServerProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": Identity.describe("The type of identity used for the resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": FluidRelayServerPropertiesCreate.nullish(),
  "identity": IdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": FluidRelayServerUpdatePropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": IdentityUpdate.nullish(),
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
  "resourceGroup": z.string().describe("Path parameter resourceGroup.")
    .optional(),
  "name": z.string().describe(
    "Name of the fluid-relay-server (path parameter fluidRelayServerName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "sharedKeyAccess": z.string().describe(
      "Indicates the current access status for the server using shared keys. Known values: Enabled, Disabled.",
    ).nullish(),
    "privateKeyAccess": z.string().describe(
      "Indicates the current access status for the server using private keys. Known values: Enabled, Disabled.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "Provision states for FluidRelay RP Known values: Succeeded, Failed, Canceled.",
    ).nullish(),
    "encryption": EncryptionPropertiesInput.describe(
      "All encryption configuration for a resource.",
    ).nullish(),
    "storagesku": z.string().describe(
      "Sku of the storage associated with the resource Known values: standard, basic.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Indicates if public network access is enabled. Known values: Enabled, Disabled.",
    ).nullish(),
  }).describe(
    "The resource-specific properties for this resource. Set at create; cannot change.",
  ).nullish(),
  "identity": IdentityInput.describe(
    "The type of identity used for the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.FluidRelay/fluidRelayServers. Registered at `@swamp/azure/fluidrelay/fluid-relay-server`. */
export const model = {
  type: "@swamp/azure/fluidrelay/fluid-relay-server",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroup, name, tags, location, properties, identity",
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
        "Microsoft.FluidRelay/fluidRelayServers as last read from Azure",
      schema: FluidRelayServer,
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
      description: "A fluid-relay-server found by list, named from its ARM ID",
      schema: FluidRelayServer,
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
        "Create the fluid-relay-server, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Fluid Relay server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the fluid-relay-server is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Fluid Relay server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Fluid Relay server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List fluid-relay-server resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "getKeys": {
      description: "Get primary and secondary key for this server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getKeys"],
          "getKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "listKeys": {
      description: "Get primary and secondary key for this server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listKeys"],
          "listKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "regenerateKey": {
      description: "Regenerate the primary or secondary key for this server.",
      arguments: z.object({
        "keyName": z.enum(["key1", "key2"]).describe("The key to regenerate.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateKey"],
          "regenerateKey",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
