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

// Auto-generated extension model for @swamp/azure/extendedlocation/custom-location
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ExtendedLocation/customLocations.
 *
 * Custom Locations definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ExtendedLocation/customLocations/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-15-preview",
      "2021-08-31-preview",
      "2021-08-15",
      "2021-03-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ExtendedLocation/customLocations/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-15-preview",
      "2021-08-31-preview",
      "2021-08-15",
      "2021-03-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ExtendedLocation/customLocations/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-15-preview",
      "2021-08-31-preview",
      "2021-08-15",
      "2021-03-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ExtendedLocation/customLocations/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-09-15-preview",
      "2021-08-31-preview",
      "2021-08-15",
      "2021-03-15-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ExtendedLocation/customLocations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-15-preview",
      "2021-08-31-preview",
      "2021-08-15",
      "2021-03-15-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ExtendedLocation/customLocations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-15-preview",
      "2021-08-31-preview",
      "2021-08-15",
      "2021-03-15-preview",
    ],
  },
  "listEnabledResourceTypes": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ExtendedLocation/customLocations/{resourceName}/enabledResourceTypes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-15-preview",
      "2021-08-31-preview",
      "2021-08-15",
      "2021-03-15-preview",
    ],
  },
  "findTargetResourceGroup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ExtendedLocation/customLocations/{resourceName}/findTargetResourceGroup",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "labels",
        "wire": "labels",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-15-preview",
      "2021-08-31-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ExtendedLocation",
    "resourceType": "customLocations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ExtendedLocation/customLocations/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2024-09-15-preview",
      "2021-08-31-preview",
      "2021-08-15",
      "2021-03-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2021-08-31-preview",
        null,
      ],
      [
        "tags",
        "2021-08-15",
        null,
      ],
      [
        "location",
        "2021-08-15",
        null,
      ],
      [
        "properties",
        "2021-08-15",
        null,
      ],
      [
        "properties.authentication",
        "2021-08-15",
        null,
      ],
      [
        "properties.authentication.type",
        "2021-08-15",
        null,
      ],
      [
        "properties.authentication.value",
        "2021-08-15",
        null,
      ],
      [
        "properties.clusterExtensionIds",
        "2021-08-15",
        null,
      ],
      [
        "properties.displayName",
        "2021-08-15",
        null,
      ],
      [
        "properties.hostResourceId",
        "2021-08-15",
        null,
      ],
      [
        "properties.hostType",
        "2021-08-15",
        null,
      ],
      [
        "properties.namespace",
        "2021-08-15",
        null,
      ],
      [
        "properties.provisioningState",
        "2021-08-15",
        null,
      ],
      [
        "identity",
        "2021-08-15",
        null,
      ],
      [
        "identity.type",
        "2021-08-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CustomLocationPropertiesAuthenticationInput = z.object({
  "type": z.string().describe("The type of the Custom Locations authentication")
    .nullish(),
  "value": z.string().meta({ sensitive: true }).describe(
    "The kubeconfig value.",
  ).nullish(),
});

const CustomLocationPropertiesInput = z.object({
  "authentication": CustomLocationPropertiesAuthenticationInput.describe(
    "This is optional input that contains the authentication that should be used to generate the namespace.",
  ).nullish(),
  "clusterExtensionIds": z.array(z.string()).describe(
    "Contains the reference to the add-on that contains charts to deploy CRDs and operators.",
  ).nullish(),
  "displayName": z.string().describe(
    "Display name for the Custom Locations location.",
  ).nullish(),
  "hostResourceId": z.string().describe(
    "Connected Cluster or AKS Cluster. The Custom Locations RP will perform a checkAccess API for listAdminCredentials permissions.",
  ).nullish(),
  "hostType": z.string().describe(
    "Type of host the Custom Locations is referencing (Kubernetes, etc...). Known values: Kubernetes.",
  ).nullish(),
  "namespace": z.string().describe(
    "Kubernetes namespace that will be created on the specified cluster.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning State for the Custom Location.",
  ).nullish(),
});

const IdentityInput = z.object({
  "type": z.string().describe(
    "The identity type. Known values: SystemAssigned, None.",
  ).nullish(),
});

const CustomLocationPropertiesAuthenticationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "value": z.string().nullish(),
});

const CustomLocationPropertiesCreate: z.ZodType = z.object({
  "authentication": CustomLocationPropertiesAuthenticationCreate.nullish(),
  "clusterExtensionIds": z.array(z.string()).nullish(),
  "displayName": z.string().nullish(),
  "hostResourceId": z.string().nullish(),
  "hostType": z.string().nullish(),
  "namespace": z.string().nullish(),
  "provisioningState": z.string().nullish(),
});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const CustomLocationPropertiesAuthenticationUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "value": z.string().nullish(),
});

const CustomLocationPropertiesUpdate: z.ZodType = z.object({
  "authentication": CustomLocationPropertiesAuthenticationUpdate.nullish(),
  "clusterExtensionIds": z.array(z.string()).nullish(),
  "displayName": z.string().nullish(),
  "hostResourceId": z.string().nullish(),
  "hostType": z.string().nullish(),
  "namespace": z.string().nullish(),
  "provisioningState": z.string().nullish(),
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

const CustomLocationPropertiesAuthentication = z.looseObject({
  "type": z.string().describe("The type of the Custom Locations authentication")
    .nullish(),
  "value": z.string().meta({ sensitive: true }).describe(
    "The kubeconfig value.",
  ).nullish(),
});

const CustomLocationProperties = z.looseObject({
  "authentication": CustomLocationPropertiesAuthentication.describe(
    "This is optional input that contains the authentication that should be used to generate the namespace.",
  ).nullish(),
  "clusterExtensionIds": z.array(z.string()).describe(
    "Contains the reference to the add-on that contains charts to deploy CRDs and operators.",
  ).nullish(),
  "displayName": z.string().describe(
    "Display name for the Custom Locations location.",
  ).nullish(),
  "hostResourceId": z.string().describe(
    "Connected Cluster or AKS Cluster. The Custom Locations RP will perform a checkAccess API for listAdminCredentials permissions.",
  ).nullish(),
  "hostType": z.string().describe(
    "Type of host the Custom Locations is referencing (Kubernetes, etc...).",
  ).nullish(),
  "namespace": z.string().describe(
    "Kubernetes namespace that will be created on the specified cluster.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning State for the Custom Location.",
  ).nullish(),
});

const Identity = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("The identity type.").nullish(),
});

const CustomLocation = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Custom Locations name.").nullish(),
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
  "properties": CustomLocationProperties.describe(
    "The set of properties specific to a Custom Location",
  ).nullish(),
  "identity": Identity.describe("Identity for the resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CustomLocationPropertiesCreate.nullish(),
  "identity": IdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": IdentityUpdate.nullish(),
  "properties": CustomLocationPropertiesUpdate.nullish(),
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
    "Name of the custom-location (path parameter resourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": CustomLocationPropertiesInput.describe(
    "The set of properties specific to a Custom Location",
  ).nullish(),
  "identity": IdentityInput.describe("Identity for the resource.").nullish(),
});

/** Swamp extension model for Microsoft.ExtendedLocation/customLocations. Registered at `@swamp/azure/extendedlocation/custom-location`. */
export const model = {
  type: "@swamp/azure/extendedlocation/custom-location",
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
        "Microsoft.ExtendedLocation/customLocations as last read from Azure",
      schema: CustomLocation,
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
      description: "A custom-location found by list, named from its ARM ID",
      schema: CustomLocation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the custom-location, or converge it to the definition (PUT is idempotent).",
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
        "Gets the details of the customLocation with a specified resource group and name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the custom-location is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates a Custom Location with the specified Resource Name in the specified Resource Group and Subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the Custom Location with the specified Resource Name, Resource Group, and Subscription Id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List custom-location resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "listEnabledResourceTypes": {
      description: "Gets the list of the Enabled Resource Types.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listEnabledResourceTypes"],
          "listEnabledResourceTypes",
          args,
          false,
        ),
    },
    "findTargetResourceGroup": {
      description:
        "Returns the target resource group associated with the resource sync rules of the Custom Location that match the rules passed in with the Find Target Resource Group Request.",
      arguments: z.object({
        "labels": z.record(z.string(), z.string().nullable()).describe(
          "Labels of the custom resource, this is a map of {key,value} pairs.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["findTargetResourceGroup"],
          "findTargetResourceGroup",
          args,
          true,
        ),
    },
  },
};
