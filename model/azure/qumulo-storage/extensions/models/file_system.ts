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

// Auto-generated extension model for @swamp/azure/qumulo-storage/file-system
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Qumulo.Storage/fileSystems.
 *
 * Concrete tracked resource types can be created by aliasing this type using a specific property type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Qumulo.Storage/fileSystems/{fileSystemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-19",
      "2022-10-12-preview",
      "2022-10-12",
      "2022-06-27-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Qumulo.Storage/fileSystems/{fileSystemName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-19",
      "2022-10-12-preview",
      "2022-10-12",
      "2022-06-27-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Qumulo.Storage/fileSystems/{fileSystemName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-19",
      "2022-10-12-preview",
      "2022-10-12",
      "2022-06-27-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Qumulo.Storage/fileSystems/{fileSystemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-06-19",
      "2022-10-12-preview",
      "2022-10-12",
      "2022-06-27-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Qumulo.Storage/fileSystems",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-19",
      "2022-10-12-preview",
      "2022-10-12",
      "2022-06-27-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Qumulo.Storage/fileSystems",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-19",
      "2022-10-12-preview",
      "2022-10-12",
      "2022-06-27-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Qumulo.Storage",
    "resourceType": "fileSystems",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Qumulo.Storage/fileSystems/{fileSystemName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "fileSystemName": "name",
    },
    "knownApiVersions": [
      "2024-06-19",
      "2022-10-12-preview",
      "2022-10-12",
      "2022-06-27-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-04-16",
        null,
      ],
      [
        "tags",
        "2022-10-12",
        null,
      ],
      [
        "location",
        "2022-10-12",
        null,
      ],
      [
        "properties",
        "2022-10-12",
        null,
      ],
      [
        "properties.marketplaceDetails",
        "2022-10-12",
        null,
      ],
      [
        "properties.marketplaceDetails.marketplaceSubscriptionId",
        "2022-10-12",
        null,
      ],
      [
        "properties.marketplaceDetails.planId",
        "2022-10-12",
        null,
      ],
      [
        "properties.marketplaceDetails.offerId",
        "2022-10-12",
        null,
      ],
      [
        "properties.marketplaceDetails.publisherId",
        "2022-10-12",
        null,
      ],
      [
        "properties.marketplaceDetails.termUnit",
        "2024-06-19",
        null,
      ],
      [
        "properties.storageSku",
        "2022-10-12",
        null,
      ],
      [
        "properties.userDetails",
        "2022-10-12",
        null,
      ],
      [
        "properties.userDetails.email",
        "2022-10-12",
        null,
      ],
      [
        "properties.delegatedSubnetId",
        "2022-10-12",
        null,
      ],
      [
        "properties.performanceTier",
        "2025-10-01-preview",
        null,
      ],
      [
        "properties.clusterLoginUrl",
        "2022-10-12",
        null,
      ],
      [
        "properties.privateIPs",
        "2022-10-12",
        null,
      ],
      [
        "properties.adminPassword",
        "2022-10-12",
        null,
      ],
      [
        "properties.availabilityZone",
        "2022-10-12",
        null,
      ],
      [
        "identity",
        "2022-10-12",
        null,
      ],
      [
        "identity.type",
        "2022-10-12",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-10-12",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MarketplaceDetailsInput = z.object({
  "marketplaceSubscriptionId": z.string().describe(
    "Marketplace Subscription Id",
  ).nullish(),
  "planId": z.string().describe("Plan Id"),
  "offerId": z.string().describe("Offer Id"),
  "publisherId": z.string().describe("Publisher Id").nullish(),
  "termUnit": z.string().describe("Term Unit").nullish(),
});

const UserDetailsInput = z.object({
  "email": z.string().meta({ sensitive: true }).describe("User Email"),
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

const MarketplaceDetailsCreate: z.ZodType = z.object({
  "marketplaceSubscriptionId": z.string().nullish(),
  "planId": z.string().nullish(),
  "offerId": z.string().nullish(),
  "publisherId": z.string().nullish(),
  "termUnit": z.string().nullish(),
});

const UserDetailsCreate: z.ZodType = z.object({
  "email": z.string().nullish(),
});

const FileSystemResourcePropertiesCreate: z.ZodType = z.object({
  "marketplaceDetails": MarketplaceDetailsCreate.nullish(),
  "storageSku": z.string().nullish(),
  "userDetails": UserDetailsCreate.nullish(),
  "delegatedSubnetId": z.string().nullish(),
  "performanceTier": z.string().nullish(),
  "clusterLoginUrl": z.string().nullish(),
  "privateIPs": z.array(z.string()).nullish(),
  "adminPassword": z.string().nullish(),
  "availabilityZone": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const MarketplaceDetailsUpdate: z.ZodType = z.object({
  "marketplaceSubscriptionId": z.string().nullish(),
  "planId": z.string().nullish(),
  "offerId": z.string().nullish(),
  "publisherId": z.string().nullish(),
  "termUnit": z.string().nullish(),
});

const UserDetailsUpdate: z.ZodType = z.object({
  "email": z.string().nullish(),
});

const FileSystemResourceUpdatePropertiesUpdate: z.ZodType = z.object({
  "marketplaceDetails": MarketplaceDetailsUpdate.nullish(),
  "userDetails": UserDetailsUpdate.nullish(),
  "delegatedSubnetId": z.string().nullish(),
  "performanceTier": z.string().nullish(),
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

const MarketplaceDetails = z.looseObject({
  "marketplaceSubscriptionId": z.string().describe(
    "Marketplace Subscription Id",
  ).nullish(),
  "planId": z.string().describe("Plan Id").nullish(),
  "offerId": z.string().describe("Offer Id").nullish(),
  "publisherId": z.string().describe("Publisher Id").nullish(),
  "termUnit": z.string().describe("Term Unit").nullish(),
  "marketplaceSubscriptionStatus": z.string().describe(
    "Marketplace subscription status",
  ).nullish(),
});

const UserDetails = z.looseObject({
  "email": z.string().meta({ sensitive: true }).describe("User Email")
    .nullish(),
});

const FileSystemResourceProperties = z.looseObject({
  "marketplaceDetails": MarketplaceDetails.describe("Marketplace details")
    .nullish(),
  "provisioningState": z.string().describe("Provisioning State of the resource")
    .nullish(),
  "storageSku": z.string().describe("Storage Sku").nullish(),
  "userDetails": UserDetails.describe("User Details").nullish(),
  "delegatedSubnetId": z.string().describe(
    "Delegated subnet id for Vnet injection",
  ).nullish(),
  "performanceTier": z.string().describe(
    "Pre-Provisioned Performance of the Resource",
  ).nullish(),
  "clusterLoginUrl": z.string().describe("File system Id of the resource")
    .nullish(),
  "privateIPs": z.array(z.string()).describe("Private IPs of the resource")
    .nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "Initial administrator password of the resource",
  ).nullish(),
  "availabilityZone": z.string().describe("Availability zone").nullish(),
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

const FileSystemResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the File System resource").nullish(),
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
  "properties": FileSystemResourceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": FileSystemResourcePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": FileSystemResourceUpdatePropertiesUpdate.nullish(),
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
    "Name of the file-system (path parameter fileSystemName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "marketplaceDetails": MarketplaceDetailsInput.describe(
      "Marketplace details",
    ).nullish(),
    "storageSku": z.string().describe("Storage Sku").nullish(),
    "userDetails": UserDetailsInput.describe("User Details").nullish(),
    "delegatedSubnetId": z.string().describe(
      "Delegated subnet id for Vnet injection",
    ).nullish(),
    "performanceTier": z.string().describe(
      "Pre-Provisioned Performance of the Resource",
    ).nullish(),
    "clusterLoginUrl": z.string().describe("File system Id of the resource")
      .nullish(),
    "privateIPs": z.array(z.string()).describe("Private IPs of the resource")
      .nullish(),
    "adminPassword": z.string().meta({ sensitive: true }).describe(
      "Initial administrator password of the resource",
    ).nullish(),
    "availabilityZone": z.string().describe("Availability zone").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Qumulo.Storage/fileSystems. Registered at `@swamp/azure/qumulo-storage/file-system`. */
export const model = {
  type: "@swamp/azure/qumulo-storage/file-system",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity",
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
      description: "Qumulo.Storage/fileSystems as last read from Azure",
      schema: FileSystemResource,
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
      description: "A file-system found by list, named from its ARM ID",
      schema: FileSystemResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the file-system, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a FileSystemResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the file-system is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a FileSystemResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a FileSystemResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List file-system resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
