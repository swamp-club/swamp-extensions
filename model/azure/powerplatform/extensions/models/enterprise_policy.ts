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

// Auto-generated extension model for @swamp/azure/powerplatform/enterprise-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.PowerPlatform/enterprisePolicies.
 *
 * Definition of the EnterprisePolicy.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PowerPlatform/enterprisePolicies/{enterprisePolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-10-30-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PowerPlatform/enterprisePolicies/{enterprisePolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-10-30-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PowerPlatform/enterprisePolicies/{enterprisePolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-10-30-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PowerPlatform/enterprisePolicies/{enterprisePolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-10-30-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PowerPlatform/enterprisePolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-10-30-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.PowerPlatform/enterprisePolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-10-30-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.PowerPlatform",
    "resourceType": "enterprisePolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PowerPlatform/enterprisePolicies/{enterprisePolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "enterprisePolicyName": "name",
    },
    "knownApiVersions": [
      "2020-10-30-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const PropertiesLockboxInput = z.object({
  "state": z.string().describe(
    "lockbox configuration Known values: Enabled, Disabled, NotConfigured.",
  ).nullish(),
});

const KeyPropertiesInput = z.object({
  "name": z.string().describe(
    "The identifier of the key vault key used to encrypt data.",
  ).nullish(),
  "version": z.string().describe(
    "The version of the identity which will be used to access key vault.",
  ).nullish(),
});

const KeyVaultPropertiesInput = z.object({
  "id": z.string().describe("Uri of KeyVault").nullish(),
  "key": KeyPropertiesInput.describe(
    "Identity of the secret that includes name and version.",
  ).nullish(),
});

const PropertiesEncryptionInput = z.object({
  "keyVault": KeyVaultPropertiesInput.describe("Key vault properties.")
    .nullish(),
  "state": z.string().describe(
    "The state of onboarding, which only appears in the response. Known values: Enabled, Disabled, NotConfigured.",
  ).nullish(),
});

const SubnetPropertiesInput = z.object({
  "name": z.string().describe("Subnet name.").nullish(),
});

const VirtualNetworkPropertiesInput = z.object({
  "id": z.string().describe("Uri of the virtual network.").nullish(),
  "subnet": SubnetPropertiesInput.describe("Properties of a subnet.").nullish(),
});

const PropertiesNetworkInjectionInput = z.object({
  "virtualNetworks": z.array(VirtualNetworkPropertiesInput).describe(
    "Network injection configuration",
  ).nullish(),
});

const PropertiesInput = z.object({
  "lockbox": PropertiesLockboxInput.describe("Settings concerning lockbox.")
    .nullish(),
  "encryption": PropertiesEncryptionInput.describe(
    "The encryption settings for a configuration store.",
  ).nullish(),
  "networkInjection": PropertiesNetworkInjectionInput.describe(
    "Settings concerning network injection.",
  ).nullish(),
  "healthStatus": z.string().describe(
    "The health status of the resource. Known values: Undetermined, Healthy, Warning, Unhealthy.",
  ).nullish(),
});

const EnterprisePolicyIdentityInput = z.object({
  "type": z.enum(["SystemAssigned", "None"]).describe(
    "The type of identity used for the EnterprisePolicy. Currently, the only supported type is 'SystemAssigned', which implicitly creates an identity.",
  ).nullish(),
});

const PropertiesLockboxCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const KeyPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "version": z.string().nullish(),
});

const KeyVaultPropertiesCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "key": KeyPropertiesCreate.nullish(),
});

const PropertiesEncryptionCreate: z.ZodType = z.object({
  "keyVault": KeyVaultPropertiesCreate.nullish(),
  "state": z.string().nullish(),
});

const SubnetPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const VirtualNetworkPropertiesCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "subnet": SubnetPropertiesCreate.nullish(),
});

const PropertiesNetworkInjectionCreate: z.ZodType = z.object({
  "virtualNetworks": z.array(VirtualNetworkPropertiesCreate).nullish(),
});

const PropertiesCreate: z.ZodType = z.object({
  "lockbox": PropertiesLockboxCreate.nullish(),
  "encryption": PropertiesEncryptionCreate.nullish(),
  "networkInjection": PropertiesNetworkInjectionCreate.nullish(),
  "healthStatus": z.string().nullish(),
});

const EnterprisePolicyIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const EnterprisePolicyIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const PropertiesLockboxUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const KeyPropertiesUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "version": z.string().nullish(),
});

const KeyVaultPropertiesUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "key": KeyPropertiesUpdate.nullish(),
});

const PropertiesEncryptionUpdate: z.ZodType = z.object({
  "keyVault": KeyVaultPropertiesUpdate.nullish(),
  "state": z.string().nullish(),
});

const SubnetPropertiesUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const VirtualNetworkPropertiesUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "subnet": SubnetPropertiesUpdate.nullish(),
});

const PropertiesNetworkInjectionUpdate: z.ZodType = z.object({
  "virtualNetworks": z.array(VirtualNetworkPropertiesUpdate).nullish(),
});

const PropertiesUpdate: z.ZodType = z.object({
  "lockbox": PropertiesLockboxUpdate.nullish(),
  "encryption": PropertiesEncryptionUpdate.nullish(),
  "networkInjection": PropertiesNetworkInjectionUpdate.nullish(),
  "healthStatus": z.string().nullish(),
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

const PropertiesLockbox = z.looseObject({
  "state": z.string().describe("lockbox configuration").nullish(),
});

const KeyProperties = z.looseObject({
  "name": z.string().describe(
    "The identifier of the key vault key used to encrypt data.",
  ).nullish(),
  "version": z.string().describe(
    "The version of the identity which will be used to access key vault.",
  ).nullish(),
});

const KeyVaultProperties = z.looseObject({
  "id": z.string().describe("Uri of KeyVault").nullish(),
  "key": KeyProperties.describe(
    "Identity of the secret that includes name and version.",
  ).nullish(),
});

const PropertiesEncryption = z.looseObject({
  "keyVault": KeyVaultProperties.describe("Key vault properties.").nullish(),
  "state": z.string().describe(
    "The state of onboarding, which only appears in the response.",
  ).nullish(),
});

const SubnetProperties = z.looseObject({
  "name": z.string().describe("Subnet name.").nullish(),
});

const VirtualNetworkProperties = z.looseObject({
  "id": z.string().describe("Uri of the virtual network.").nullish(),
  "subnet": SubnetProperties.describe("Properties of a subnet.").nullish(),
});

const PropertiesNetworkInjection = z.looseObject({
  "virtualNetworks": z.array(VirtualNetworkProperties).describe(
    "Network injection configuration",
  ).nullish(),
});

const Properties = z.looseObject({
  "systemId": z.string().describe(
    "The internally assigned unique identifier of the resource.",
  ).nullish(),
  "lockbox": PropertiesLockbox.describe("Settings concerning lockbox.")
    .nullish(),
  "encryption": PropertiesEncryption.describe(
    "The encryption settings for a configuration store.",
  ).nullish(),
  "networkInjection": PropertiesNetworkInjection.describe(
    "Settings concerning network injection.",
  ).nullish(),
  "healthStatus": z.string().describe("The health status of the resource.")
    .nullish(),
});

const EnterprisePolicyIdentity = z.looseObject({
  "systemAssignedIdentityPrincipalId": z.string().describe(
    "The principal id of EnterprisePolicy identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id associated with the EnterprisePolicy.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the EnterprisePolicy. Currently, the only supported type is 'SystemAssigned', which implicitly creates an identity.",
  ).nullish(),
});

const EnterprisePolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The EnterprisePolicy name.").nullish(),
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
  "properties": Properties.describe(
    "The properties that define configuration for the enterprise policy",
  ).nullish(),
  "identity": EnterprisePolicyIdentity.describe(
    "The identity of the EnterprisePolicy.",
  ).nullish(),
  "kind": z.string().describe("The kind (type) of Enterprise Policy.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": PropertiesCreate.nullish(),
  "identity": EnterprisePolicyIdentityCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": EnterprisePolicyIdentityUpdate.nullish(),
  "kind": z.string().nullish(),
  "properties": PropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "kind"];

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
    "Name of the enterprise-policy (path parameter enterprisePolicyName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": PropertiesInput.describe(
    "The properties that define configuration for the enterprise policy",
  ).nullish(),
  "identity": EnterprisePolicyIdentityInput.describe(
    "The identity of the EnterprisePolicy.",
  ).nullish(),
  "kind": z.string().describe(
    "The kind (type) of Enterprise Policy. Known values: Lockbox, PrivateEndpoint, Encryption, NetworkInjection, Identity.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.PowerPlatform/enterprisePolicies. Registered at `@swamp/azure/powerplatform/enterprise-policy`. */
export const model = {
  type: "@swamp/azure/powerplatform/enterprise-policy",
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
        "Microsoft.PowerPlatform/enterprisePolicies as last read from Azure",
      schema: EnterprisePolicy,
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
      description: "A enterprise-policy found by list, named from its ARM ID",
      schema: EnterprisePolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the enterprise-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Get information about an EnterprisePolicy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the enterprise-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an EnterprisePolicy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an EnterprisePolicy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List enterprise-policy resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
