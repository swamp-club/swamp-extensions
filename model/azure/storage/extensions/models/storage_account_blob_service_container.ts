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

// Auto-generated extension model for @swamp/azure/storage/storage-account-blob-service-container
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Storage/storageAccounts/blobServices/containers.
 *
 * Properties of the blob container, including Id, resource name, resource type, Etag.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/default/containers/{containerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/default/containers/{containerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/default/containers/{containerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/default/containers/{containerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/default/containers",
    "lro": false,
    "query": [
      {
        "arg": "$maxpagesize",
        "wire": "$maxpagesize",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$include",
        "wire": "$include",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
    ],
  },
  "setLegalHold": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/default/containers/{containerName}/setLegalHold",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "allowProtectedAppendWritesAll",
        "wire": "allowProtectedAppendWritesAll",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
    ],
  },
  "clearLegalHold": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/default/containers/{containerName}/clearLegalHold",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "allowProtectedAppendWritesAll",
        "wire": "allowProtectedAppendWritesAll",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
    ],
  },
  "lease": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/default/containers/{containerName}/lease",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "action",
        "wire": "action",
      },
      {
        "arg": "leaseId",
        "wire": "leaseId",
      },
      {
        "arg": "breakPeriod",
        "wire": "breakPeriod",
      },
      {
        "arg": "leaseDuration",
        "wire": "leaseDuration",
      },
      {
        "arg": "proposedLeaseId",
        "wire": "proposedLeaseId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
    ],
  },
  "objectLevelWorm": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/default/containers/{containerName}/migrate",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Storage",
    "resourceType": "storageAccounts/blobServices/containers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/default/containers/{containerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "containerName": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "properties.defaultEncryptionScope",
        "2019-06-01",
        null,
      ],
      [
        "properties.denyEncryptionScopeOverride",
        "2019-06-01",
        null,
      ],
      [
        "properties.immutableStorageWithVersioning",
        "2021-04-01",
        null,
      ],
      [
        "properties.immutableStorageWithVersioning.enabled",
        "2021-04-01",
        null,
      ],
      [
        "properties.enableNfsV3RootSquash",
        "2021-06-01",
        null,
      ],
      [
        "properties.enableNfsV3AllSquash",
        "2021-06-01",
        null,
      ],
      [
        "properties.blobAccessPointConfiguration",
        "2026-09-01",
        null,
      ],
      [
        "properties.blobAccessPointConfiguration.blobAccessPointConfigurationName",
        "2025-06-01",
        null,
      ],
      [
        "properties.blobAccessPointConfiguration.blobAccessPointConfigurationUniqueId",
        "2025-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ImmutableStorageWithVersioningInput = z.object({
  "enabled": z.boolean().describe(
    "This is an immutable property, when set to true it enables object level immutability at the container level.",
  ).nullish(),
});

const BlobAccessPointConfigurationConnectionInput = z.object({
  "blobAccessPointConfigurationName": z.string().describe(
    "Name of the Blob Access Point Configuration to connect to.",
  ).nullish(),
  "blobAccessPointConfigurationUniqueId": z.string().describe(
    "System-generated unique identifier of the Blob Access Point Configuration to connect to. If not provided on create, the service looks up and persists the current unique id.",
  ).nullish(),
});

const ContainerPropertiesInput = z.object({
  "defaultEncryptionScope": z.string().describe(
    "Default the container to use specified encryption scope for all writes.",
  ).nullish(),
  "denyEncryptionScopeOverride": z.boolean().describe(
    "Block override of encryption scope from the container default.",
  ).nullish(),
  "publicAccess": z.enum(["Container", "Blob", "None"]).describe(
    "Specifies whether data in the container may be accessed publicly and the level of access.",
  ).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "A name-value pair to associate with the container as metadata.",
  ).nullish(),
  "immutableStorageWithVersioning": ImmutableStorageWithVersioningInput
    .describe(
      "The object level immutability property of the container. The property is immutable and can only be set to true at the container creation time. Existing containers must undergo a migration process.",
    ).nullish(),
  "enableNfsV3RootSquash": z.boolean().describe(
    "Enable NFSv3 root squash on blob container.",
  ).nullish(),
  "enableNfsV3AllSquash": z.boolean().describe(
    "Enable NFSv3 all squash on blob container.",
  ).nullish(),
  "blobAccessPointConfiguration": BlobAccessPointConfigurationConnectionInput
    .describe(
      "Configuration that attaches this container to a Blob Access Point. If set, the container is a read-only virtual container whose read/list requests are forwarded to the connected backing data store. Cannot be changed, removed, or added after container creation. Set at create; cannot change.",
    ).nullish(),
});

const ImmutableStorageWithVersioningCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const BlobAccessPointConfigurationConnectionCreate: z.ZodType = z.object({
  "blobAccessPointConfigurationName": z.string().nullish(),
  "blobAccessPointConfigurationUniqueId": z.string().nullish(),
});

const ContainerPropertiesCreate: z.ZodType = z.object({
  "defaultEncryptionScope": z.string().nullish(),
  "denyEncryptionScopeOverride": z.boolean().nullish(),
  "publicAccess": z.string().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "immutableStorageWithVersioning": ImmutableStorageWithVersioningCreate
    .nullish(),
  "enableNfsV3RootSquash": z.boolean().nullish(),
  "enableNfsV3AllSquash": z.boolean().nullish(),
  "blobAccessPointConfiguration": BlobAccessPointConfigurationConnectionCreate
    .nullish(),
});

const ImmutableStorageWithVersioningUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ContainerPropertiesUpdate: z.ZodType = z.object({
  "defaultEncryptionScope": z.string().nullish(),
  "denyEncryptionScopeOverride": z.boolean().nullish(),
  "publicAccess": z.string().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "immutableStorageWithVersioning": ImmutableStorageWithVersioningUpdate
    .nullish(),
  "enableNfsV3RootSquash": z.boolean().nullish(),
  "enableNfsV3AllSquash": z.boolean().nullish(),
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

const ImmutabilityPolicyProperty = z.looseObject({
  "immutabilityPeriodSinceCreationInDays": z.number().int().describe(
    "The immutability period for the blobs in the container since the policy creation, in days.",
  ).nullish(),
  "state": z.string().describe(
    "The ImmutabilityPolicy state of a blob container, possible values include: Locked and Unlocked.",
  ).nullish(),
  "allowProtectedAppendWrites": z.boolean().describe(
    "This property can only be changed for unlocked time-based retention policies. When enabled, new blocks can be written to an append blob while maintaining immutability protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted. This property cannot be changed with ExtendImmutabilityPolicy API.",
  ).nullish(),
  "allowProtectedAppendWritesAll": z.boolean().describe(
    "This property can only be changed for unlocked time-based retention policies. When enabled, new blocks can be written to both 'Append and Bock Blobs' while maintaining immutability protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted. This property cannot be changed with ExtendImmutabilityPolicy API. The 'allowProtectedAppendWrites' and 'allowProtectedAppendWritesAll' properties are mutually exclusive.",
  ).nullish(),
});

const UpdateHistoryProperty = z.looseObject({
  "update": z.string().describe(
    "The ImmutabilityPolicy update type of a blob container, possible values include: put, lock and extend.",
  ).nullish(),
  "immutabilityPeriodSinceCreationInDays": z.number().int().describe(
    "The immutability period for the blobs in the container since the policy creation, in days.",
  ).nullish(),
  "timestamp": z.string().describe(
    "Returns the date and time the ImmutabilityPolicy was updated.",
  ).nullish(),
  "objectIdentifier": z.string().describe(
    "Returns the Object ID of the user who updated the ImmutabilityPolicy.",
  ).nullish(),
  "tenantId": z.string().describe(
    "Returns the Tenant ID that issued the token for the user who updated the ImmutabilityPolicy.",
  ).nullish(),
  "upn": z.string().describe(
    "Returns the User Principal Name of the user who updated the ImmutabilityPolicy.",
  ).nullish(),
  "allowProtectedAppendWrites": z.boolean().describe(
    "This property can only be changed for unlocked time-based retention policies. When enabled, new blocks can be written to an append blob while maintaining immutability protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted. This property cannot be changed with ExtendImmutabilityPolicy API.",
  ).nullish(),
  "allowProtectedAppendWritesAll": z.boolean().describe(
    "This property can only be changed for unlocked time-based retention policies. When enabled, new blocks can be written to both 'Append and Bock Blobs' while maintaining immutability protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted. This property cannot be changed with ExtendImmutabilityPolicy API. The 'allowProtectedAppendWrites' and 'allowProtectedAppendWritesAll' properties are mutually exclusive.",
  ).nullish(),
});

const ImmutabilityPolicyProperties = z.looseObject({
  "properties": ImmutabilityPolicyProperty.describe(
    "The properties of an ImmutabilityPolicy of a blob container.",
  ).nullish(),
  "etag": z.string().describe("ImmutabilityPolicy Etag.").nullish(),
  "updateHistory": z.array(UpdateHistoryProperty).describe(
    "The ImmutabilityPolicy update history of the blob container.",
  ).nullish(),
});

const TagProperty = z.looseObject({
  "tag": z.string().describe("The tag value.").nullish(),
  "timestamp": z.string().describe(
    "Returns the date and time the tag was added.",
  ).nullish(),
  "objectIdentifier": z.string().describe(
    "Returns the Object ID of the user who added the tag.",
  ).nullish(),
  "tenantId": z.string().describe(
    "Returns the Tenant ID that issued the token for the user who added the tag.",
  ).nullish(),
  "upn": z.string().describe(
    "Returns the User Principal Name of the user who added the tag.",
  ).nullish(),
});

const ProtectedAppendWritesHistory = z.looseObject({
  "allowProtectedAppendWritesAll": z.boolean().describe(
    "When enabled, new blocks can be written to both 'Append and Bock Blobs' while maintaining legal hold protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted.",
  ).nullish(),
  "timestamp": z.string().describe(
    "Returns the date and time the tag was added.",
  ).nullish(),
});

const LegalHoldProperties = z.looseObject({
  "hasLegalHold": z.boolean().describe(
    "The hasLegalHold public property is set to true by SRP if there are at least one existing tag. The hasLegalHold public property is set to false by SRP if all existing legal hold tags are cleared out. There can be a maximum of 1000 blob containers with hasLegalHold=true for a given account.",
  ).nullish(),
  "tags": z.array(TagProperty).describe(
    "The list of LegalHold tags of a blob container.",
  ).nullish(),
  "protectedAppendWritesHistory": ProtectedAppendWritesHistory.describe(
    "Protected append blob writes history.",
  ).nullish(),
});

const ImmutableStorageWithVersioning = z.looseObject({
  "enabled": z.boolean().describe(
    "This is an immutable property, when set to true it enables object level immutability at the container level.",
  ).nullish(),
  "timeStamp": z.string().describe(
    "Returns the date and time the object level immutability was enabled.",
  ).nullish(),
  "migrationState": z.string().describe(
    "This property denotes the container level immutability to object level immutability migration state.",
  ).nullish(),
});

const BlobAccessPointConfigurationConnection = z.looseObject({
  "blobAccessPointConfigurationName": z.string().describe(
    "Name of the Blob Access Point Configuration to connect to.",
  ).nullish(),
  "blobAccessPointConfigurationUniqueId": z.string().describe(
    "System-generated unique identifier of the Blob Access Point Configuration to connect to. If not provided on create, the service looks up and persists the current unique id.",
  ).nullish(),
});

const ContainerProperties = z.looseObject({
  "version": z.string().describe("The version of the deleted blob container.")
    .nullish(),
  "deleted": z.boolean().describe(
    "Indicates whether the blob container was deleted.",
  ).nullish(),
  "deletedTime": z.string().describe("Blob container deletion time.").nullish(),
  "remainingRetentionDays": z.number().int().describe(
    "Remaining retention days for soft deleted blob container.",
  ).nullish(),
  "defaultEncryptionScope": z.string().describe(
    "Default the container to use specified encryption scope for all writes.",
  ).nullish(),
  "denyEncryptionScopeOverride": z.boolean().describe(
    "Block override of encryption scope from the container default.",
  ).nullish(),
  "publicAccess": z.string().describe(
    "Specifies whether data in the container may be accessed publicly and the level of access.",
  ).nullish(),
  "lastModifiedTime": z.string().describe(
    "Returns the date and time the container was last modified.",
  ).nullish(),
  "leaseStatus": z.string().describe("The lease status of the container.")
    .nullish(),
  "leaseState": z.string().describe("Lease state of the container.").nullish(),
  "leaseDuration": z.string().describe(
    "Specifies whether the lease on a container is of infinite or fixed duration, only when the container is leased.",
  ).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "A name-value pair to associate with the container as metadata.",
  ).nullish(),
  "immutabilityPolicy": ImmutabilityPolicyProperties.describe(
    "The ImmutabilityPolicy property of the container.",
  ).nullish(),
  "legalHold": LegalHoldProperties.describe(
    "The LegalHold property of the container.",
  ).nullish(),
  "hasLegalHold": z.boolean().describe(
    "The hasLegalHold public property is set to true by SRP if there are at least one existing tag. The hasLegalHold public property is set to false by SRP if all existing legal hold tags are cleared out. There can be a maximum of 1000 blob containers with hasLegalHold=true for a given account.",
  ).nullish(),
  "hasImmutabilityPolicy": z.boolean().describe(
    "The hasImmutabilityPolicy public property is set to true by SRP if ImmutabilityPolicy has been created for this container. The hasImmutabilityPolicy public property is set to false by SRP if ImmutabilityPolicy has not been created for this container.",
  ).nullish(),
  "immutableStorageWithVersioning": ImmutableStorageWithVersioning.describe(
    "The object level immutability property of the container. The property is immutable and can only be set to true at the container creation time. Existing containers must undergo a migration process.",
  ).nullish(),
  "enableNfsV3RootSquash": z.boolean().describe(
    "Enable NFSv3 root squash on blob container.",
  ).nullish(),
  "enableNfsV3AllSquash": z.boolean().describe(
    "Enable NFSv3 all squash on blob container.",
  ).nullish(),
  "blobAccessPointConfiguration": BlobAccessPointConfigurationConnection
    .describe(
      "Configuration that attaches this container to a Blob Access Point. If set, the container is a read-only virtual container whose read/list requests are forwarded to the connected backing data store. Cannot be changed, removed, or added after container creation.",
    ).nullish(),
});

const BlobContainer = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the blob container within the specified storage account. Blob container names must be between 3 and 63 characters in length and use numbers, lower-case letters and dash (-) only. Every dash (-) character must be immediately preceded and followed by a letter or number.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ContainerProperties.describe(
    "Properties of the blob container.",
  ).nullish(),
  "etag": z.string().describe("Resource Etag.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ContainerPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ContainerPropertiesUpdate.nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the storage-account-blob-service-container (path parameter containerName).",
  ).optional(),
  "properties": ContainerPropertiesInput.describe(
    "Properties of the blob container.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Storage/storageAccounts/blobServices/containers. Registered at `@swamp/azure/storage/storage-account-blob-service-container`. */
export const model = {
  type: "@swamp/azure/storage/storage-account-blob-service-container",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: list",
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
        "Microsoft.Storage/storageAccounts/blobServices/containers as last read from Azure",
      schema: BlobContainer,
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
        "A storage-account-blob-service-container found by list, named from its ARM ID",
      schema: BlobContainer,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-account-blob-service-container, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets properties of a specified container.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-account-blob-service-container is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates container properties as specified in request body. Properties not mentioned in the request will be unchanged. Update fails if the specified container doesn't already exist.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes specified container under its account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-account-blob-service-container resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$maxpagesize": z.string().describe(
          "Optional. Specified maximum number of containers that can be included in the list.",
        ).optional(),
        "$filter": z.string().describe(
          "Optional. When specified, only container names starting with the filter will be listed.",
        ).optional(),
        "$include": z.string().describe(
          "Optional, used to include the properties for soft deleted blob containers. Known values: deleted.",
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
    "setLegalHold": {
      description:
        "Sets legal hold tags. Setting the same tag results in an idempotent operation. SetLegalHold follows an append pattern and does not clear out the existing tags that are not specified in the request.",
      arguments: z.object({
        "tags": z.array(z.string()).describe(
          "Each tag should be 3 to 23 alphanumeric characters and is normalized to lower case at SRP.",
        ).nullish(),
        "allowProtectedAppendWritesAll": z.boolean().describe(
          "When enabled, new blocks can be written to both 'Append and Bock Blobs' while maintaining legal hold protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["setLegalHold"],
          "setLegalHold",
          args,
          true,
        ),
    },
    "clearLegalHold": {
      description:
        "Clears legal hold tags. Clearing the same or non-existent tag results in an idempotent operation. ClearLegalHold clears out only the specified tags in the request.",
      arguments: z.object({
        "tags": z.array(z.string()).describe(
          "Each tag should be 3 to 23 alphanumeric characters and is normalized to lower case at SRP.",
        ).nullish(),
        "allowProtectedAppendWritesAll": z.boolean().describe(
          "When enabled, new blocks can be written to both 'Append and Bock Blobs' while maintaining legal hold protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["clearLegalHold"],
          "clearLegalHold",
          args,
          true,
        ),
    },
    "lease": {
      description:
        "The Lease Container operation establishes and manages a lock on a container for delete operations. The lock duration can be 15 to 60 seconds, or can be infinite.",
      arguments: z.object({
        "action": z.string().describe(
          "Specifies the lease action. Can be one of the available actions. Known values: Acquire, Renew, Change, Release, Break.",
        ).nullish(),
        "leaseId": z.string().describe(
          "Identifies the lease. Can be specified in any valid GUID string format.",
        ).nullish(),
        "breakPeriod": z.number().int().describe(
          "Optional. For a break action, proposed duration the lease should continue before it is broken, in seconds, between 0 and 60.",
        ).nullish(),
        "leaseDuration": z.number().int().describe(
          "Required for acquire. Specifies the duration of the lease, in seconds, or negative one (-1) for a lease that never expires.",
        ).nullish(),
        "proposedLeaseId": z.string().describe(
          "Optional for acquire, required for change. Proposed lease ID, in a GUID string format.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["lease"], "lease", args, true),
    },
    "objectLevelWorm": {
      description:
        "This operation migrates a blob container from container level WORM to object level immutability enabled container. Prerequisites require a container level immutability policy either in locked or unlocked state, Account level versioning must be enabled and there should be no Legal hold on the container.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["objectLevelWorm"],
          "objectLevelWorm",
          args,
          true,
        ),
    },
  },
};
