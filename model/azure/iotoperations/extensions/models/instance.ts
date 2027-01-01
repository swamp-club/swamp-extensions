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

// Auto-generated extension model for @swamp/azure/iotoperations/instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperations/instances.
 *
 * A Instance resource is a logical container for a set of child resources.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.IoTOperations/instances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperations",
    "resourceType": "instances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "instanceName": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "tags",
        "2024-11-01",
        null,
      ],
      [
        "location",
        "2024-11-01",
        null,
      ],
      [
        "properties",
        "2024-11-01",
        null,
      ],
      [
        "properties.description",
        "2024-11-01",
        null,
      ],
      [
        "properties.schemaRegistryRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.schemaRegistryRef.resourceId",
        "2024-11-01",
        null,
      ],
      [
        "properties.defaultSecretProviderClassRef",
        "2025-10-01",
        null,
      ],
      [
        "properties.defaultSecretProviderClassRef.resourceId",
        "2024-11-01",
        null,
      ],
      [
        "properties.features",
        "2025-04-01",
        null,
      ],
      [
        "properties.adrNamespaceRef",
        "2025-10-01",
        null,
      ],
      [
        "properties.adrNamespaceRef.resourceId",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-11-01",
        null,
      ],
      [
        "identity",
        "2024-11-01",
        null,
      ],
      [
        "identity.type",
        "2024-11-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2024-11-01",
        null,
      ],
      [
        "sku",
        "2026-10-01",
        null,
      ],
      [
        "sku.name",
        "2024-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SchemaRegistryRefInput = z.object({
  "resourceId": z.string().describe("The resource ID of the Schema Registry."),
});

const SecretProviderClassRefInput = z.object({
  "resourceId": z.string().describe(
    "The resource ID of the AIO Secret provider class.",
  ),
});

const InstanceFeatureInput = z.object({
  "mode": z.string().describe(
    "The state of the feature. Known values: Stable, Preview, Disabled.",
  ).nullish(),
  "settings": z.record(z.string(), z.string().nullable()).describe(
    "The settings of the feature.",
  ).nullish(),
});

const AzureDeviceRegistryNamespaceRefInput = z.object({
  "resourceId": z.string().describe(
    "The resource ID of the Azure Device Registry Namespace.",
  ),
});

const InstancePropertiesInput = z.object({
  "description": z.string().describe("Detailed description of the Instance.")
    .nullish(),
  "schemaRegistryRef": SchemaRegistryRefInput.describe(
    "The reference to the Schema Registry for this AIO Instance.",
  ),
  "defaultSecretProviderClassRef": SecretProviderClassRefInput.describe(
    "The reference to the AIO Secret provider class.",
  ).nullish(),
  "features": z.record(z.string(), InstanceFeatureInput.nullable()).describe(
    "The features of the AIO Instance.",
  ).nullish(),
  "adrNamespaceRef": AzureDeviceRegistryNamespaceRefInput.describe(
    "The Azure Device Registry Namespace used by Assets, Discovered Assets and devices",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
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

const InstanceSkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Determines the billing meter applied to this instance. Known values: Essentials, Standard.",
  ),
});

const SchemaRegistryRefCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const SecretProviderClassRefCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const InstanceFeatureCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "settings": z.record(z.string(), z.string().nullable()).nullish(),
});

const AzureDeviceRegistryNamespaceRefCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const InstancePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "schemaRegistryRef": SchemaRegistryRefCreate.nullish(),
  "defaultSecretProviderClassRef": SecretProviderClassRefCreate.nullish(),
  "features": z.record(z.string(), InstanceFeatureCreate.nullable()).nullish(),
  "adrNamespaceRef": AzureDeviceRegistryNamespaceRefCreate.nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const InstanceSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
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

const SchemaRegistryRef = z.looseObject({
  "resourceId": z.string().describe("The resource ID of the Schema Registry.")
    .nullish(),
});

const SecretProviderClassRef = z.looseObject({
  "resourceId": z.string().describe(
    "The resource ID of the AIO Secret provider class.",
  ).nullish(),
});

const InstanceFeature = z.looseObject({
  "mode": z.string().describe("The state of the feature.").nullish(),
  "settings": z.record(z.string(), z.string().nullable()).describe(
    "The settings of the feature.",
  ).nullish(),
});

const AzureDeviceRegistryNamespaceRef = z.looseObject({
  "resourceId": z.string().describe(
    "The resource ID of the Azure Device Registry Namespace.",
  ).nullish(),
});

const InstanceProperties = z.looseObject({
  "description": z.string().describe("Detailed description of the Instance.")
    .nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
  "version": z.string().describe("The Azure IoT Operations version.").nullish(),
  "schemaRegistryRef": SchemaRegistryRef.describe(
    "The reference to the Schema Registry for this AIO Instance.",
  ).nullish(),
  "defaultSecretProviderClassRef": SecretProviderClassRef.describe(
    "The reference to the AIO Secret provider class.",
  ).nullish(),
  "features": z.record(z.string(), InstanceFeature.nullable()).describe(
    "The features of the AIO Instance.",
  ).nullish(),
  "adrNamespaceRef": AzureDeviceRegistryNamespaceRef.describe(
    "The Azure Device Registry Namespace used by Assets, Discovered Assets and devices",
  ).nullish(),
  "healthState": z.string().describe("The health state of the resource.")
    .nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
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

const InstanceSku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Determines the billing meter applied to this instance.",
  ).nullish(),
});

const InstanceResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of instance.").nullish(),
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
  "properties": InstanceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Edge location of the resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "sku": InstanceSku.describe(
    "The billing SKU for the AIO Instance. Defaults to Standard.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": InstancePropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "sku": InstanceSkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "extendedLocation"];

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
    "Name of the instance (path parameter instanceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": InstancePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Edge location of the resource. Set at create; cannot change.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "sku": InstanceSkuInput.describe(
    "The billing SKU for the AIO Instance. Defaults to Standard. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperations/instances. Registered at `@swamp/azure/iotoperations/instance`. */
export const model = {
  type: "@swamp/azure/iotoperations/instance",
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
      description: "Microsoft.IoTOperations/instances as last read from Azure",
      schema: InstanceResource,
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
      description: "A instance found by list, named from its ARM ID",
      schema: InstanceResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the instance, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a InstanceResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a InstanceResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a InstanceResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List instance resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
