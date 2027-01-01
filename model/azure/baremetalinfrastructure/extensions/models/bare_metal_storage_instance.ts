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

// Auto-generated extension model for @swamp/azure/baremetalinfrastructure/bare-metal-storage-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.BareMetalInfrastructure/bareMetalStorageInstances.
 *
 * Gets an Azure Bare Metal Storage instance for the specified subscription, resource group, and instance name.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BareMetalInfrastructure/bareMetalStorageInstances/{azureBareMetalStorageInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01-preview",
      "2023-11-01-preview",
      "2023-08-04-preview",
      "2023-04-06",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BareMetalInfrastructure/bareMetalStorageInstances/{azureBareMetalStorageInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01-preview",
      "2023-11-01-preview",
      "2023-08-04-preview",
      "2023-04-06",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BareMetalInfrastructure/bareMetalStorageInstances/{azureBareMetalStorageInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01-preview",
      "2023-11-01-preview",
      "2023-08-04-preview",
      "2023-04-06",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BareMetalInfrastructure/bareMetalStorageInstances/{azureBareMetalStorageInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-08-01-preview",
      "2023-11-01-preview",
      "2023-08-04-preview",
      "2023-04-06",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BareMetalInfrastructure/bareMetalStorageInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01-preview",
      "2023-11-01-preview",
      "2023-08-04-preview",
      "2023-04-06",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.BareMetalInfrastructure/bareMetalStorageInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01-preview",
      "2023-11-01-preview",
      "2023-08-04-preview",
      "2023-04-06",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.BareMetalInfrastructure",
    "resourceType": "bareMetalStorageInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BareMetalInfrastructure/bareMetalStorageInstances/{azureBareMetalStorageInstanceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "azureBareMetalStorageInstanceName": "name",
    },
    "knownApiVersions": [
      "2024-08-01-preview",
      "2023-11-01-preview",
      "2023-08-04-preview",
      "2023-04-06",
    ],
    "fieldVersions": [
      [
        "identity",
        "2023-11-01-preview",
        null,
      ],
      [
        "identity.type",
        "2023-11-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const StorageBillingPropertiesInput = z.object({
  "billingMode": z.string().describe(
    "the billing mode for the storage instance",
  ).nullish(),
  "azureBareMetalStorageInstanceSize": z.string().describe(
    "the SKU type that is provisioned",
  ).nullish(),
});

const StoragePropertiesInput = z.object({
  "provisioningState": z.string().describe(
    "State of provisioning of the AzureBareMetalStorageInstance Known values: Accepted, Creating, Updating, Failed, Succeeded, Deleting, Canceled, Migrating.",
  ).nullish(),
  "offeringType": z.string().describe(
    "the offering type for which the resource is getting provisioned",
  ).nullish(),
  "storageType": z.string().describe(
    "the storage protocol for which the resource is getting provisioned",
  ).nullish(),
  "generation": z.string().describe("the kind of storage instance").nullish(),
  "hardwareType": z.string().describe(
    "the hardware type of the storage instance",
  ).nullish(),
  "workloadType": z.string().describe(
    "the workload for which the resource is getting provisioned",
  ).nullish(),
  "storageBillingProperties": StorageBillingPropertiesInput.describe(
    "the billing related information for the resource",
  ).nullish(),
});

const AzureBareMetalStorageInstancePropertiesInput = z.object({
  "azureBareMetalStorageInstanceUniqueIdentifier": z.string().describe(
    "Specifies the AzureBareMetaStorageInstance unique ID.",
  ).nullish(),
  "storageProperties": StoragePropertiesInput.describe(
    "Specifies the storage properties for the AzureBareMetalStorage instance.",
  ).nullish(),
});

const AzureBareMetalStorageInstanceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of identity used for the Azure Bare Metal Storage Instance. The type 'SystemAssigned' refers to an implicitly created identity. The type 'None' will remove any identities from the Azure Bare Metal Storage Instance. Known values: SystemAssigned, None.",
  ).nullish(),
});

const StorageBillingPropertiesCreate: z.ZodType = z.object({
  "billingMode": z.string().nullish(),
  "azureBareMetalStorageInstanceSize": z.string().nullish(),
});

const StoragePropertiesCreate: z.ZodType = z.object({
  "provisioningState": z.string().nullish(),
  "offeringType": z.string().nullish(),
  "storageType": z.string().nullish(),
  "generation": z.string().nullish(),
  "hardwareType": z.string().nullish(),
  "workloadType": z.string().nullish(),
  "storageBillingProperties": StorageBillingPropertiesCreate.nullish(),
});

const AzureBareMetalStorageInstancePropertiesCreate: z.ZodType = z.object({
  "azureBareMetalStorageInstanceUniqueIdentifier": z.string().nullish(),
  "storageProperties": StoragePropertiesCreate.nullish(),
});

const AzureBareMetalStorageInstanceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const AzureBareMetalStorageInstanceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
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

const StorageBillingProperties = z.looseObject({
  "billingMode": z.string().describe(
    "the billing mode for the storage instance",
  ).nullish(),
  "azureBareMetalStorageInstanceSize": z.string().describe(
    "the SKU type that is provisioned",
  ).nullish(),
});

const StorageProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "State of provisioning of the AzureBareMetalStorageInstance",
  ).nullish(),
  "offeringType": z.string().describe(
    "the offering type for which the resource is getting provisioned",
  ).nullish(),
  "storageType": z.string().describe(
    "the storage protocol for which the resource is getting provisioned",
  ).nullish(),
  "generation": z.string().describe("the kind of storage instance").nullish(),
  "hardwareType": z.string().describe(
    "the hardware type of the storage instance",
  ).nullish(),
  "workloadType": z.string().describe(
    "the workload for which the resource is getting provisioned",
  ).nullish(),
  "storageBillingProperties": StorageBillingProperties.describe(
    "the billing related information for the resource",
  ).nullish(),
});

const AzureBareMetalStorageInstanceProperties = z.looseObject({
  "azureBareMetalStorageInstanceUniqueIdentifier": z.string().describe(
    "Specifies the AzureBareMetaStorageInstance unique ID.",
  ).nullish(),
  "storageProperties": StorageProperties.describe(
    "Specifies the storage properties for the AzureBareMetalStorage instance.",
  ).nullish(),
});

const AzureBareMetalStorageInstanceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of Azure Bare Metal Storage Instance identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID associated with the Azure Bare Metal Storage Instance. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the Azure Bare Metal Storage Instance. The type 'SystemAssigned' refers to an implicitly created identity. The type 'None' will remove any identities from the Azure Bare Metal Storage Instance.",
  ).nullish(),
});

const AzureBareMetalStorageInstance = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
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
  "properties": AzureBareMetalStorageInstanceProperties.describe(
    "AzureBareMetalStorageInstance properties",
  ).nullish(),
  "identity": AzureBareMetalStorageInstanceIdentity.describe(
    "The identity of Azure Bare Metal Storage Instance, if configured.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AzureBareMetalStorageInstancePropertiesCreate.nullish(),
  "identity": AzureBareMetalStorageInstanceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": AzureBareMetalStorageInstanceIdentityUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the bare-metal-storage-instance (path parameter azureBareMetalStorageInstanceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": AzureBareMetalStorageInstancePropertiesInput.describe(
    "AzureBareMetalStorageInstance properties",
  ).nullish(),
  "identity": AzureBareMetalStorageInstanceIdentityInput.describe(
    "The identity of Azure Bare Metal Storage Instance, if configured.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.BareMetalInfrastructure/bareMetalStorageInstances. Registered at `@swamp/azure/baremetalinfrastructure/bare-metal-storage-instance`. */
export const model = {
  type: "@swamp/azure/baremetalinfrastructure/bare-metal-storage-instance",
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
        "Microsoft.BareMetalInfrastructure/bareMetalStorageInstances as last read from Azure",
      schema: AzureBareMetalStorageInstance,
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
        "A bare-metal-storage-instance found by list, named from its ARM ID",
      schema: AzureBareMetalStorageInstance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the bare-metal-storage-instance, or converge it to the definition (PUT is idempotent).",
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
        "Gets an Azure Bare Metal Storage instance for the specified subscription, resource group, and instance name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the bare-metal-storage-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Patches the Tags field of a Azure BareMetalStorage instance for the specified subscription, resource group, and instance name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes an Azure Bare Metal Storage Instance for the specified subscription, resource group, and instance name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List bare-metal-storage-instance resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
