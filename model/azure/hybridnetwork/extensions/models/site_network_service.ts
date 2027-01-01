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

// Auto-generated extension model for @swamp/azure/hybridnetwork/site-network-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridNetwork/siteNetworkServices.
 *
 * Gets information about the specified site network service.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/siteNetworkServices/{siteNetworkServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/siteNetworkServices/{siteNetworkServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/siteNetworkServices/{siteNetworkServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/siteNetworkServices/{siteNetworkServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/siteNetworkServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridNetwork/siteNetworkServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridNetwork",
    "resourceType": "siteNetworkServices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/siteNetworkServices/{siteNetworkServiceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "siteNetworkServiceName": "name",
    },
    "knownApiVersions": [
      "2024-04-15",
      "2023-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ManagedResourceGroupConfigurationInput = z.object({
  "name": z.string().describe("Managed resource group name.").nullish(),
  "location": z.string().describe("Managed resource group location.").nullish(),
});

const ReferencedResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const DeploymentResourceIdReferenceInput = z.looseObject({
  "idType": z.string().describe(
    "The resource reference arm id type. Known values: Unknown, Open, Secret.",
  ),
});

const SiteNetworkServicePropertiesFormatInput = z.object({
  "managedResourceGroupConfiguration": ManagedResourceGroupConfigurationInput
    .describe("Managed resource group configuration.").nullish(),
  "siteReference": ReferencedResourceInput.describe("The site details")
    .nullish(),
  "networkServiceDesignVersionResourceReference":
    DeploymentResourceIdReferenceInput.describe(
      "The network service design version resource reference.",
    ).nullish(),
  "desiredStateConfigurationGroupValueReferences": z.record(
    z.string(),
    ReferencedResourceInput.nullable(),
  ).describe(
    "The goal state of the site network service resource. This has references to the configuration group value objects that describe the desired state of the site network service.",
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

const SkuInput = z.object({
  "name": z.string().describe(
    "Name of this Sku Known values: Basic, Standard.",
  ),
});

const ManagedResourceGroupConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "location": z.string().nullish(),
});

const ReferencedResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const SecretDeploymentResourceReferenceCreate: z.ZodType = z.looseObject({
  "idType": z.literal("Secret"),
  "id": z.string().nullish(),
});

const OpenDeploymentResourceReferenceCreate: z.ZodType = z.looseObject({
  "idType": z.literal("Open"),
  "id": z.string().nullish(),
});

const DeploymentResourceIdReferenceCreate: z.ZodType = z.union([
  SecretDeploymentResourceReferenceCreate,
  OpenDeploymentResourceReferenceCreate,
  z.object({
    "idType": z.string().nullish(),
  }),
]);

const SiteNetworkServicePropertiesFormatCreate: z.ZodType = z.object({
  "managedResourceGroupConfiguration": ManagedResourceGroupConfigurationCreate
    .nullish(),
  "siteReference": ReferencedResourceCreate.nullish(),
  "networkServiceDesignVersionResourceReference":
    DeploymentResourceIdReferenceCreate.nullish(),
  "desiredStateConfigurationGroupValueReferences": z.record(
    z.string(),
    ReferencedResourceCreate.nullable(),
  ).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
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

const ManagedResourceGroupConfiguration = z.looseObject({
  "name": z.string().describe("Managed resource group name.").nullish(),
  "location": z.string().describe("Managed resource group location.").nullish(),
});

const ReferencedResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const DeploymentResourceIdReference = z.looseObject({
  "idType": z.string().describe("The resource reference arm id type.")
    .nullish(),
});

const SiteNetworkServicePropertiesFormat = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the site network service resource.",
  ).nullish(),
  "managedResourceGroupConfiguration": ManagedResourceGroupConfiguration
    .describe("Managed resource group configuration.").nullish(),
  "siteReference": ReferencedResource.describe("The site details").nullish(),
  "publisherName": z.string().describe(
    "The publisher name for the site network service.",
  ).nullish(),
  "publisherScope": z.string().describe("The scope of the publisher.")
    .nullish(),
  "networkServiceDesignGroupName": z.string().describe(
    "The network service design group name for the site network service.",
  ).nullish(),
  "networkServiceDesignVersionName": z.string().describe(
    "The network service design version for the site network service.",
  ).nullish(),
  "networkServiceDesignVersionOfferingLocation": z.string().describe(
    "The location of the network service design offering.",
  ).nullish(),
  "networkServiceDesignVersionResourceReference": DeploymentResourceIdReference
    .describe("The network service design version resource reference.")
    .nullish(),
  "desiredStateConfigurationGroupValueReferences": z.record(
    z.string(),
    ReferencedResource.nullable(),
  ).describe(
    "The goal state of the site network service resource. This has references to the configuration group value objects that describe the desired state of the site network service.",
  ).nullish(),
  "lastStateNetworkServiceDesignVersionName": z.string().describe(
    "The network service design version for the site network service.",
  ).nullish(),
  "lastStateConfigurationGroupValueReferences": z.record(
    z.string(),
    ReferencedResource.nullable(),
  ).describe("The last state of the site network service resource.").nullish(),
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

const Sku = z.looseObject({
  "name": z.string().describe("Name of this Sku").nullish(),
  "tier": z.string().describe("The SKU tier based on the SKU name.").nullish(),
});

const SiteNetworkService = z.looseObject({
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
  "properties": SiteNetworkServicePropertiesFormat.describe(
    "Site network service properties.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed identity of the Site network service, if configured.",
  ).nullish(),
  "sku": Sku.describe("Sku of the site network service.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SiteNetworkServicePropertiesFormatCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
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
    "Name of the site-network-service (path parameter siteNetworkServiceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": SiteNetworkServicePropertiesFormatInput.describe(
    "Site network service properties.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed identity of the Site network service, if configured.",
  ).nullish(),
  "sku": SkuInput.describe("Sku of the site network service.").nullish(),
});

/** Swamp extension model for Microsoft.HybridNetwork/siteNetworkServices. Registered at `@swamp/azure/hybridnetwork/site-network-service`. */
export const model = {
  type: "@swamp/azure/hybridnetwork/site-network-service",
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
        "Microsoft.HybridNetwork/siteNetworkServices as last read from Azure",
      schema: SiteNetworkService,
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
        "A site-network-service found by list, named from its ARM ID",
      schema: SiteNetworkService,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the site-network-service, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about the specified site network service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the site-network-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a site update tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified site network service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List site-network-service resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
