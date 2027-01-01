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

// Auto-generated extension model for @swamp/azure/logic/integration-service-environment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Logic/integrationServiceEnvironments.
 *
 * Gets an integration service environment.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Logic/integrationServiceEnvironments/{integrationServiceEnvironmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Logic/integrationServiceEnvironments/{integrationServiceEnvironmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Logic/integrationServiceEnvironments/{integrationServiceEnvironmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Logic/integrationServiceEnvironments/{integrationServiceEnvironmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-05-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Logic/integrationServiceEnvironments",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Logic/integrationServiceEnvironments",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Logic/integrationServiceEnvironments/{integrationServiceEnvironmentName}/restart",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-05-01",
    ],
  },
  "integrationServiceEnvironmentSkusList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Logic/integrationServiceEnvironments/{integrationServiceEnvironmentName}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
    ],
  },
  "integrationServiceEnvironmentNetworkHealthGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Logic/integrationServiceEnvironments/{integrationServiceEnvironmentName}/health/network",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Logic",
    "resourceType": "integrationServiceEnvironments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Logic/integrationServiceEnvironments/{integrationServiceEnvironmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroup": "resourceGroup",
      "integrationServiceEnvironmentName": "name",
    },
    "knownApiVersions": [
      "2019-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const IpAddressInput = z.object({
  "address": z.string().describe("The address.").nullish(),
});

const FlowEndpointsInput = z.object({
  "outgoingIpAddresses": z.array(IpAddressInput).describe(
    "The outgoing ip address.",
  ).nullish(),
  "accessEndpointIpAddresses": z.array(IpAddressInput).describe(
    "The access endpoint ip address.",
  ).nullish(),
});

const FlowEndpointsConfigurationInput = z.object({
  "workflow": FlowEndpointsInput.describe("The workflow endpoints.").nullish(),
  "connector": FlowEndpointsInput.describe("The connector endpoints.")
    .nullish(),
});

const IntegrationServiceEnvironmentAccessEndpointInput = z.object({
  "type": z.string().describe(
    "The access endpoint type. Known values: NotSpecified, External, Internal.",
  ).nullish(),
});

const ResourceReferenceInput = z.object({
  "id": z.string().describe("The resource id.").nullish(),
});

const NetworkConfigurationInput = z.object({
  "virtualNetworkAddressSpace": z.string().describe(
    "Gets the virtual network address space.",
  ).nullish(),
  "accessEndpoint": IntegrationServiceEnvironmentAccessEndpointInput.describe(
    "The access endpoint.",
  ).nullish(),
  "subnets": z.array(ResourceReferenceInput).describe("The subnets.").nullish(),
});

const IntegrationServiceEnvironmenEncryptionKeyReferenceInput = z.object({
  "keyVault": ResourceReferenceInput.describe("The key vault reference.")
    .nullish(),
  "keyName": z.string().describe("Gets the key name in the Key Vault.")
    .nullish(),
  "keyVersion": z.string().describe(
    "Gets the version of the key specified in the keyName property.",
  ).nullish(),
});

const IntegrationServiceEnvironmenEncryptionConfigurationInput = z.object({
  "encryptionKeyReference":
    IntegrationServiceEnvironmenEncryptionKeyReferenceInput.describe(
      "The encryption key reference.",
    ).nullish(),
});

const IntegrationServiceEnvironmentPropertiesInput = z.object({
  "provisioningState": z.string().describe(
    "The provisioning state. Known values: NotSpecified, Accepted, Running, Ready, Creating, Created, Deleting, Deleted, Canceled, Failed, Succeeded, Moving, Updating, Registering, Registered, Unregistering, Unregistered, Completed, Renewing, Pending, Waiting, InProgress.",
  ).nullish(),
  "state": z.string().describe(
    "The integration service environment state. Known values: NotSpecified, Completed, Enabled, Disabled, Deleted, Suspended.",
  ).nullish(),
  "integrationServiceEnvironmentId": z.string().describe(
    "Gets the tracking id.",
  ).nullish(),
  "endpointsConfiguration": FlowEndpointsConfigurationInput.describe(
    "The endpoints configuration.",
  ).nullish(),
  "networkConfiguration": NetworkConfigurationInput.describe(
    "The network configuration.",
  ).nullish(),
  "encryptionConfiguration":
    IntegrationServiceEnvironmenEncryptionConfigurationInput.describe(
      "The encryption configuration.",
    ).nullish(),
});

const IntegrationServiceEnvironmentSkuInput = z.object({
  "name": z.string().describe(
    "The sku name. Known values: NotSpecified, Premium, Developer.",
  ).nullish(),
  "capacity": z.number().int().describe("The sku capacity.").nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "Type of managed service identity. The type 'SystemAssigned' includes an implicitly created identity. The type 'None' will remove any identities from the resource. Known values: SystemAssigned, UserAssigned, None.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The list of user assigned identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}",
  ).nullish(),
});

const IpAddressCreate: z.ZodType = z.object({
  "address": z.string().nullish(),
});

const FlowEndpointsCreate: z.ZodType = z.object({
  "outgoingIpAddresses": z.array(IpAddressCreate).nullish(),
  "accessEndpointIpAddresses": z.array(IpAddressCreate).nullish(),
});

const FlowEndpointsConfigurationCreate: z.ZodType = z.object({
  "workflow": FlowEndpointsCreate.nullish(),
  "connector": FlowEndpointsCreate.nullish(),
});

const IntegrationServiceEnvironmentAccessEndpointCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const ResourceReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const NetworkConfigurationCreate: z.ZodType = z.object({
  "virtualNetworkAddressSpace": z.string().nullish(),
  "accessEndpoint": IntegrationServiceEnvironmentAccessEndpointCreate.nullish(),
  "subnets": z.array(ResourceReferenceCreate).nullish(),
});

const IntegrationServiceEnvironmenEncryptionKeyReferenceCreate: z.ZodType = z
  .object({
    "keyVault": ResourceReferenceCreate.nullish(),
    "keyName": z.string().nullish(),
    "keyVersion": z.string().nullish(),
  });

const IntegrationServiceEnvironmenEncryptionConfigurationCreate: z.ZodType = z
  .object({
    "encryptionKeyReference":
      IntegrationServiceEnvironmenEncryptionKeyReferenceCreate.nullish(),
  });

const IntegrationServiceEnvironmentPropertiesCreate: z.ZodType = z.object({
  "provisioningState": z.string().nullish(),
  "state": z.string().nullish(),
  "integrationServiceEnvironmentId": z.string().nullish(),
  "endpointsConfiguration": FlowEndpointsConfigurationCreate.nullish(),
  "networkConfiguration": NetworkConfigurationCreate.nullish(),
  "encryptionConfiguration":
    IntegrationServiceEnvironmenEncryptionConfigurationCreate.nullish(),
});

const IntegrationServiceEnvironmentSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const IpAddressUpdate: z.ZodType = z.object({
  "address": z.string().nullish(),
});

const FlowEndpointsUpdate: z.ZodType = z.object({
  "outgoingIpAddresses": z.array(IpAddressUpdate).nullish(),
  "accessEndpointIpAddresses": z.array(IpAddressUpdate).nullish(),
});

const FlowEndpointsConfigurationUpdate: z.ZodType = z.object({
  "workflow": FlowEndpointsUpdate.nullish(),
  "connector": FlowEndpointsUpdate.nullish(),
});

const IntegrationServiceEnvironmentAccessEndpointUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const ResourceReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const NetworkConfigurationUpdate: z.ZodType = z.object({
  "virtualNetworkAddressSpace": z.string().nullish(),
  "accessEndpoint": IntegrationServiceEnvironmentAccessEndpointUpdate.nullish(),
  "subnets": z.array(ResourceReferenceUpdate).nullish(),
});

const IntegrationServiceEnvironmenEncryptionKeyReferenceUpdate: z.ZodType = z
  .object({
    "keyVault": ResourceReferenceUpdate.nullish(),
    "keyName": z.string().nullish(),
    "keyVersion": z.string().nullish(),
  });

const IntegrationServiceEnvironmenEncryptionConfigurationUpdate: z.ZodType = z
  .object({
    "encryptionKeyReference":
      IntegrationServiceEnvironmenEncryptionKeyReferenceUpdate.nullish(),
  });

const IntegrationServiceEnvironmentPropertiesUpdate: z.ZodType = z.object({
  "provisioningState": z.string().nullish(),
  "state": z.string().nullish(),
  "integrationServiceEnvironmentId": z.string().nullish(),
  "endpointsConfiguration": FlowEndpointsConfigurationUpdate.nullish(),
  "networkConfiguration": NetworkConfigurationUpdate.nullish(),
  "encryptionConfiguration":
    IntegrationServiceEnvironmenEncryptionConfigurationUpdate.nullish(),
});

const IntegrationServiceEnvironmentSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
});

const IpAddress = z.looseObject({
  "address": z.string().describe("The address.").nullish(),
});

const FlowEndpoints = z.looseObject({
  "outgoingIpAddresses": z.array(IpAddress).describe("The outgoing ip address.")
    .nullish(),
  "accessEndpointIpAddresses": z.array(IpAddress).describe(
    "The access endpoint ip address.",
  ).nullish(),
});

const FlowEndpointsConfiguration = z.looseObject({
  "workflow": FlowEndpoints.describe("The workflow endpoints.").nullish(),
  "connector": FlowEndpoints.describe("The connector endpoints.").nullish(),
});

const IntegrationServiceEnvironmentAccessEndpoint = z.looseObject({
  "type": z.string().describe("The access endpoint type.").nullish(),
});

const ResourceReference = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "name": z.string().describe("Gets the resource name.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
});

const NetworkConfiguration = z.looseObject({
  "virtualNetworkAddressSpace": z.string().describe(
    "Gets the virtual network address space.",
  ).nullish(),
  "accessEndpoint": IntegrationServiceEnvironmentAccessEndpoint.describe(
    "The access endpoint.",
  ).nullish(),
  "subnets": z.array(ResourceReference).describe("The subnets.").nullish(),
});

const IntegrationServiceEnvironmenEncryptionKeyReference = z.looseObject({
  "keyVault": ResourceReference.describe("The key vault reference.").nullish(),
  "keyName": z.string().describe("Gets the key name in the Key Vault.")
    .nullish(),
  "keyVersion": z.string().describe(
    "Gets the version of the key specified in the keyName property.",
  ).nullish(),
});

const IntegrationServiceEnvironmenEncryptionConfiguration = z.looseObject({
  "encryptionKeyReference": IntegrationServiceEnvironmenEncryptionKeyReference
    .describe("The encryption key reference.").nullish(),
});

const IntegrationServiceEnvironmentProperties = z.looseObject({
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "state": z.string().describe("The integration service environment state.")
    .nullish(),
  "integrationServiceEnvironmentId": z.string().describe(
    "Gets the tracking id.",
  ).nullish(),
  "endpointsConfiguration": FlowEndpointsConfiguration.describe(
    "The endpoints configuration.",
  ).nullish(),
  "networkConfiguration": NetworkConfiguration.describe(
    "The network configuration.",
  ).nullish(),
  "encryptionConfiguration": IntegrationServiceEnvironmenEncryptionConfiguration
    .describe("The encryption configuration.").nullish(),
});

const IntegrationServiceEnvironmentSku = z.looseObject({
  "name": z.string().describe("The sku name.").nullish(),
  "capacity": z.number().int().describe("The sku capacity.").nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe("Principal Id of user assigned identity")
    .nullish(),
  "clientId": z.string().describe("Client Id of user assigned identity")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "type": z.string().describe(
    "Type of managed service identity. The type 'SystemAssigned' includes an implicitly created identity. The type 'None' will remove any identities from the resource.",
  ).nullish(),
  "tenantId": z.string().describe("Tenant of managed service identity.")
    .nullish(),
  "principalId": z.string().describe(
    "Principal Id of managed service identity.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The list of user assigned identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}",
  ).nullish(),
});

const IntegrationServiceEnvironment = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "name": z.string().describe("Gets the resource name.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": IntegrationServiceEnvironmentProperties.describe(
    "The integration service environment properties.",
  ).nullish(),
  "sku": IntegrationServiceEnvironmentSku.describe("The sku.").nullish(),
  "identity": ManagedServiceIdentity.describe(
    "Managed service identity properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": IntegrationServiceEnvironmentPropertiesCreate.nullish(),
  "sku": IntegrationServiceEnvironmentSkuCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": IntegrationServiceEnvironmentPropertiesUpdate.nullish(),
  "sku": IntegrationServiceEnvironmentSkuUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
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
  "resourceGroup": z.string().describe("Path parameter resourceGroup.")
    .optional(),
  "name": z.string().describe(
    "Name of the integration-service-environment (path parameter integrationServiceEnvironmentName).",
  ).optional(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": IntegrationServiceEnvironmentPropertiesInput.describe(
    "The integration service environment properties.",
  ).nullish(),
  "sku": IntegrationServiceEnvironmentSkuInput.describe("The sku.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "Managed service identity properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Logic/integrationServiceEnvironments. Registered at `@swamp/azure/logic/integration-service-environment`. */
export const model = {
  type: "@swamp/azure/logic/integration-service-environment",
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
      description:
        "Methods added: integrationServiceEnvironmentNetworkHealthGet",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Microsoft.Logic/integrationServiceEnvironments as last read from Azure",
      schema: IntegrationServiceEnvironment,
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
        "A integration-service-environment found by list, named from its ARM ID",
      schema: IntegrationServiceEnvironment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the integration-service-environment, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an integration service environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the integration-service-environment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an integration service environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an integration service environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List integration-service-environment resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The number of items to be included in the result.",
        ).optional(),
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
    "restart": {
      description: "Restarts an integration service environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "integrationServiceEnvironmentSkusList": {
      description: "Gets a list of integration service environment Skus.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["integrationServiceEnvironmentSkusList"],
          "integrationServiceEnvironmentSkusList",
          args,
          false,
        ),
    },
    "integrationServiceEnvironmentNetworkHealthGet": {
      description: "Gets the integration service environment network health.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["integrationServiceEnvironmentNetworkHealthGet"],
          "integrationServiceEnvironmentNetworkHealthGet",
          args,
          false,
        ),
    },
  },
};
