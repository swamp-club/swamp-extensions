// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/dell-storage/filesystem
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Dell.Storage/filesystems.
 *
 * Get a FileSystemResource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dell.Storage/filesystems/{filesystemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2025-03-21-preview",
      "2025-03-21",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dell.Storage/filesystems/{filesystemName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2025-03-21-preview",
      "2025-03-21",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dell.Storage/filesystems/{filesystemName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2025-03-21-preview",
      "2025-03-21",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dell.Storage/filesystems/{filesystemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01-preview",
      "2025-03-21-preview",
      "2025-03-21",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dell.Storage/filesystems",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2025-03-21-preview",
      "2025-03-21",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Dell.Storage/filesystems",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2025-03-21-preview",
      "2025-03-21",
    ],
  },
  "latestLinkedSaaS": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dell.Storage/filesystems/{filesystemName}/latestLinkedSaaS",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Dell.Storage",
    "resourceType": "filesystems",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dell.Storage/filesystems/{filesystemName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "filesystemName": "name",
    },
    "knownApiVersions": [
      "2026-03-01-preview",
      "2025-03-21-preview",
      "2025-03-21",
    ],
    "fieldVersions": [
      [
        "properties.marketplace.saasResourceId",
        "2026-03-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const LiftrBaseStorageCapacityInput = z.object({
  "min": z.string().describe("Minimum Capacity").nullish(),
  "max": z.string().describe("Maximum Capacity").nullish(),
  "incremental": z.string().describe("Units to be increased").nullish(),
  "current": z.string().describe("Current Capacity of the resource").nullish(),
});

const LiftrBaseMarketplaceDetailsInput = z.object({
  "marketplaceSubscriptionId": z.string().describe(
    "Marketplace Subscription Id",
  ).nullish(),
  "planId": z.string().describe("Plan Id").nullish(),
  "offerId": z.string().describe("Offer Id").nullish(),
  "publisherId": z.string().describe("Publisher Id").nullish(),
  "privateOfferId": z.string().describe("Private Offer Id").nullish(),
  "planName": z.string().describe("Plan Name").nullish(),
  "endDate": z.string().describe("End Date of the subscription").nullish(),
  "termUnit": z.string().describe("Term Unit").nullish(),
  "saasResourceId": z.string().describe(
    "SaaS Resource Id for the marketplace subscription",
  ).nullish(),
});

const LiftrBaseUserDetailsInput = z.object({
  "email": z.string().meta({ sensitive: true }).describe("User Email"),
});

const LiftrBaseEncryptionIdentityPropertiesInput = z.object({
  "identityType": z.string().describe(
    "Identity type - SystemAssigned/UserAssigned - Only UserAssigned is supported now Known values: SystemAssigned, UserAssigned.",
  ).nullish(),
  "identityResourceId": z.string().describe(
    "User-assigned identity resource id - Only when user opts for UserAssigned identity and hence optional",
  ).nullish(),
});

const LiftrBaseEncryptionPropertiesInput = z.object({
  "encryptionType": z.string().describe(
    "Encryption Type - MMK/CMK Known values: Microsoft-managed keys (MMK), Customer-managed keys (CMK).",
  ),
  "keyUrl": z.string().describe(
    "Versioned Encryption Key Url - Only when user opts for CMK and hence optional",
  ).nullish(),
  "encryptionIdentityProperties": LiftrBaseEncryptionIdentityPropertiesInput
    .describe(
      "Identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault - Only when user opts for CMK and hence optional",
    ).nullish(),
});

const LiftrBaseStorageFileSystemResourcePropertiesInput = z.object({
  "capacity": LiftrBaseStorageCapacityInput.describe(
    "Capacity for Dell Filesystem, Will be received as part of Job Status",
  ).nullish(),
  "marketplace": LiftrBaseMarketplaceDetailsInput.describe(
    "Marketplace details",
  ),
  "delegatedSubnetId": z.string().describe(
    "Delegated subnet id for Vnet injection",
  ),
  "delegatedSubnetCidr": z.string().describe(
    "Domain range for the delegated subnet",
  ),
  "user": LiftrBaseUserDetailsInput.describe("User Details"),
  "fileSystemId": z.string().describe("File system Id of the resource")
    .nullish(),
  "smartConnectFqdn": z.string().describe("Smart Connect FQDN of the resource")
    .nullish(),
  "oneFsUrl": z.string().describe("OneFS url").nullish(),
  "dellReferenceNumber": z.string().describe(
    "DellReferenceNumber of the resource",
  ),
  "encryption": LiftrBaseEncryptionPropertiesInput.describe(
    "EncryptionProperties of the resource",
  ),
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

const LiftrBaseStorageCapacityCreate: z.ZodType = z.object({
  "min": z.string().nullish(),
  "max": z.string().nullish(),
  "incremental": z.string().nullish(),
  "current": z.string().nullish(),
});

const LiftrBaseMarketplaceDetailsCreate: z.ZodType = z.object({
  "marketplaceSubscriptionId": z.string().nullish(),
  "planId": z.string().nullish(),
  "offerId": z.string().nullish(),
  "publisherId": z.string().nullish(),
  "privateOfferId": z.string().nullish(),
  "planName": z.string().nullish(),
  "endDate": z.string().nullish(),
  "termUnit": z.string().nullish(),
  "saasResourceId": z.string().nullish(),
});

const LiftrBaseUserDetailsCreate: z.ZodType = z.object({
  "email": z.string().nullish(),
});

const LiftrBaseEncryptionIdentityPropertiesCreate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "identityResourceId": z.string().nullish(),
});

const LiftrBaseEncryptionPropertiesCreate: z.ZodType = z.object({
  "encryptionType": z.string().nullish(),
  "keyUrl": z.string().nullish(),
  "encryptionIdentityProperties": LiftrBaseEncryptionIdentityPropertiesCreate
    .nullish(),
});

const LiftrBaseStorageFileSystemResourcePropertiesCreate: z.ZodType = z.object({
  "capacity": LiftrBaseStorageCapacityCreate.nullish(),
  "marketplace": LiftrBaseMarketplaceDetailsCreate.nullish(),
  "delegatedSubnetId": z.string().nullish(),
  "delegatedSubnetCidr": z.string().nullish(),
  "user": LiftrBaseUserDetailsCreate.nullish(),
  "fileSystemId": z.string().nullish(),
  "smartConnectFqdn": z.string().nullish(),
  "oneFsUrl": z.string().nullish(),
  "dellReferenceNumber": z.string().nullish(),
  "encryption": LiftrBaseEncryptionPropertiesCreate.nullish(),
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

const LiftrBaseStorageManagedServiceIdentityUpdateUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
});

const LiftrBaseStorageCapacityUpdate: z.ZodType = z.object({
  "min": z.string().nullish(),
  "max": z.string().nullish(),
  "incremental": z.string().nullish(),
  "current": z.string().nullish(),
});

const LiftrBaseEncryptionIdentityUpdatePropertiesUpdate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "identityResourceId": z.string().nullish(),
});

const LiftrBaseEncryptionUpdatePropertiesUpdate: z.ZodType = z.object({
  "encryptionType": z.string().nullish(),
  "keyUrl": z.string().nullish(),
  "encryptionIdentityProperties":
    LiftrBaseEncryptionIdentityUpdatePropertiesUpdate.nullish(),
});

const LiftrBaseStorageFileSystemResourceUpdatePropertiesUpdate: z.ZodType = z
  .object({
    "delegatedSubnetId": z.string().nullish(),
    "capacity": LiftrBaseStorageCapacityUpdate.nullish(),
    "encryption": LiftrBaseEncryptionUpdatePropertiesUpdate.nullish(),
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

const LiftrBaseStorageCapacity = z.looseObject({
  "min": z.string().describe("Minimum Capacity").nullish(),
  "max": z.string().describe("Maximum Capacity").nullish(),
  "incremental": z.string().describe("Units to be increased").nullish(),
  "current": z.string().describe("Current Capacity of the resource").nullish(),
});

const LiftrBaseMarketplaceDetails = z.looseObject({
  "marketplaceSubscriptionId": z.string().describe(
    "Marketplace Subscription Id",
  ).nullish(),
  "planId": z.string().describe("Plan Id").nullish(),
  "offerId": z.string().describe("Offer Id").nullish(),
  "publisherId": z.string().describe("Publisher Id").nullish(),
  "privateOfferId": z.string().describe("Private Offer Id").nullish(),
  "planName": z.string().describe("Plan Name").nullish(),
  "marketplaceSubscriptionStatus": z.string().describe(
    "Marketplace subscription status",
  ).nullish(),
  "endDate": z.string().describe("End Date of the subscription").nullish(),
  "termUnit": z.string().describe("Term Unit").nullish(),
  "saasResourceId": z.string().describe(
    "SaaS Resource Id for the marketplace subscription",
  ).nullish(),
});

const LiftrBaseUserDetails = z.looseObject({
  "email": z.string().meta({ sensitive: true }).describe("User Email")
    .nullish(),
});

const LiftrBaseEncryptionIdentityProperties = z.looseObject({
  "identityType": z.string().describe(
    "Identity type - SystemAssigned/UserAssigned - Only UserAssigned is supported now",
  ).nullish(),
  "identityResourceId": z.string().describe(
    "User-assigned identity resource id - Only when user opts for UserAssigned identity and hence optional",
  ).nullish(),
});

const LiftrBaseEncryptionProperties = z.looseObject({
  "encryptionType": z.string().describe("Encryption Type - MMK/CMK").nullish(),
  "keyUrl": z.string().describe(
    "Versioned Encryption Key Url - Only when user opts for CMK and hence optional",
  ).nullish(),
  "encryptionIdentityProperties": LiftrBaseEncryptionIdentityProperties
    .describe(
      "Identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault - Only when user opts for CMK and hence optional",
    ).nullish(),
});

const LiftrBaseStorageFileSystemResourceProperties = z.looseObject({
  "capacity": LiftrBaseStorageCapacity.describe(
    "Capacity for Dell Filesystem, Will be received as part of Job Status",
  ).nullish(),
  "marketplace": LiftrBaseMarketplaceDetails.describe("Marketplace details")
    .nullish(),
  "provisioningState": z.string().describe("Provisioning State of the resource")
    .nullish(),
  "delegatedSubnetId": z.string().describe(
    "Delegated subnet id for Vnet injection",
  ).nullish(),
  "delegatedSubnetCidr": z.string().describe(
    "Domain range for the delegated subnet",
  ).nullish(),
  "user": LiftrBaseUserDetails.describe("User Details").nullish(),
  "fileSystemId": z.string().describe("File system Id of the resource")
    .nullish(),
  "smartConnectFqdn": z.string().describe("Smart Connect FQDN of the resource")
    .nullish(),
  "oneFsUrl": z.string().describe("OneFS url").nullish(),
  "dellReferenceNumber": z.string().describe(
    "DellReferenceNumber of the resource",
  ).nullish(),
  "encryption": LiftrBaseEncryptionProperties.describe(
    "EncryptionProperties of the resource",
  ).nullish(),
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

const LiftrBaseStorageFileSystemResource = z.looseObject({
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
  "properties": LiftrBaseStorageFileSystemResourceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": LiftrBaseStorageFileSystemResourcePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": LiftrBaseStorageManagedServiceIdentityUpdateUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": LiftrBaseStorageFileSystemResourceUpdatePropertiesUpdate
    .nullish(),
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
    "Name of the filesystem (path parameter filesystemName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "capacity": LiftrBaseStorageCapacityInput.describe(
      "Capacity for Dell Filesystem, Will be received as part of Job Status",
    ).nullish(),
    "marketplace": LiftrBaseMarketplaceDetailsInput.describe(
      "Marketplace details",
    ).nullish(),
    "delegatedSubnetId": z.string().describe(
      "Delegated subnet id for Vnet injection",
    ).nullish(),
    "delegatedSubnetCidr": z.string().describe(
      "Domain range for the delegated subnet",
    ).nullish(),
    "user": LiftrBaseUserDetailsInput.describe("User Details").nullish(),
    "fileSystemId": z.string().describe("File system Id of the resource")
      .nullish(),
    "smartConnectFqdn": z.string().describe(
      "Smart Connect FQDN of the resource",
    ).nullish(),
    "oneFsUrl": z.string().describe("OneFS url").nullish(),
    "dellReferenceNumber": z.string().describe(
      "DellReferenceNumber of the resource",
    ).nullish(),
    "encryption": z.object({
      "encryptionType": z.string().describe(
        "Encryption Type - MMK/CMK Known values: Microsoft-managed keys (MMK), Customer-managed keys (CMK).",
      ).nullish(),
      "keyUrl": z.string().describe(
        "Versioned Encryption Key Url - Only when user opts for CMK and hence optional",
      ).nullish(),
      "encryptionIdentityProperties": z.object({
        "identityType": z.string().describe(
          "Identity type - SystemAssigned/UserAssigned - Only UserAssigned is supported now Known values: SystemAssigned, UserAssigned.",
        ).nullish(),
        "identityResourceId": z.string().describe(
          "User-assigned identity resource id - Only when user opts for UserAssigned identity and hence optional",
        ).nullish(),
      }).describe(
        "Identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault - Only when user opts for CMK and hence optional",
      ).nullish(),
    }).describe("EncryptionProperties of the resource").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed). Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
    ).nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityInput.nullable(),
    ).describe(
      "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
    ).nullish(),
  }).describe("The managed service identities assigned to this resource.")
    .nullish(),
});

/** Swamp extension model for Dell.Storage/filesystems. Registered at `@swamp/azure/dell-storage/filesystem`. */
export const model = {
  type: "@swamp/azure/dell-storage/filesystem",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Dell.Storage/filesystems as last read from Azure",
      schema: LiftrBaseStorageFileSystemResource,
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
      description: "A filesystem found by list, named from its ARM ID",
      schema: LiftrBaseStorageFileSystemResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the filesystem, or converge it to the definition (PUT is idempotent).",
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
        "Refresh stored state from Azure; records notFound when the filesystem is gone.",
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
        "List filesystem resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "latestLinkedSaaS": {
      description:
        "Returns the latest SaaS linked to the Dell Storage Resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["latestLinkedSaaS"],
          "latestLinkedSaaS",
          args,
          true,
        ),
    },
  },
};
