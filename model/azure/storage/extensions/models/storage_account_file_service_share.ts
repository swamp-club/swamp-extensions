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

// Auto-generated extension model for @swamp/azure/storage/storage-account-file-service-share
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Storage/storageAccounts/fileServices/shares.
 *
 * Properties of the file share, including Id, resource name, resource type, Etag.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/shares/{shareName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/shares/{shareName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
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
    ],
    "headers": [
      {
        "arg": "x-ms-snapshot",
        "wire": "x-ms-snapshot",
      },
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/shares/{shareName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/shares/{shareName}",
    "lro": false,
    "query": [
      {
        "arg": "$include",
        "wire": "$include",
      },
    ],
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
    ],
    "headers": [
      {
        "arg": "x-ms-snapshot",
        "wire": "x-ms-snapshot",
      },
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/shares",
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
        "arg": "$expand",
        "wire": "$expand",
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
    ],
  },
  "restore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/shares/{shareName}/restore",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "deletedShareName",
        "wire": "deletedShareName",
      },
      {
        "arg": "deletedShareVersion",
        "wire": "deletedShareVersion",
      },
    ],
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
    ],
  },
  "lease": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/shares/{shareName}/lease",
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
    ],
    "headers": [
      {
        "arg": "x-ms-snapshot",
        "wire": "x-ms-snapshot",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Storage",
    "resourceType": "storageAccounts/fileServices/shares",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/shares/{shareName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "shareName": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "properties.provisionedIops",
        "2024-01-01",
        null,
      ],
      [
        "properties.provisionedBandwidthMibps",
        "2024-01-01",
        null,
      ],
      [
        "properties.enabledProtocols",
        "2019-06-01",
        null,
      ],
      [
        "properties.rootSquash",
        "2019-06-01",
        null,
      ],
      [
        "properties.accessTier",
        "2019-06-01",
        null,
      ],
      [
        "properties.signedIdentifiers",
        "2021-04-01",
        null,
      ],
      [
        "properties.signedIdentifiers[].id",
        "2021-04-01",
        null,
      ],
      [
        "properties.signedIdentifiers[].accessPolicy",
        "2021-04-01",
        null,
      ],
      [
        "properties.signedIdentifiers[].accessPolicy.startTime",
        "2021-04-01",
        null,
      ],
      [
        "properties.signedIdentifiers[].accessPolicy.expiryTime",
        "2021-04-01",
        null,
      ],
      [
        "properties.signedIdentifiers[].accessPolicy.permission",
        "2021-04-01",
        null,
      ],
      [
        "properties.fileSharePaidBursting",
        "2024-01-01",
        null,
      ],
      [
        "properties.fileSharePaidBursting.paidBurstingEnabled",
        "2024-01-01",
        null,
      ],
      [
        "properties.fileSharePaidBursting.paidBurstingMaxIops",
        "2024-01-01",
        null,
      ],
      [
        "properties.fileSharePaidBursting.paidBurstingMaxBandwidthMibps",
        "2024-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AccessPolicyInput = z.object({
  "startTime": z.string().describe("Start time of the access policy").nullish(),
  "expiryTime": z.string().describe("Expiry time of the access policy")
    .nullish(),
  "permission": z.string().describe("List of abbreviated permissions.")
    .nullish(),
});

const SignedIdentifierInput = z.object({
  "id": z.string().describe("An unique identifier of the stored access policy.")
    .nullish(),
  "accessPolicy": AccessPolicyInput.describe("Access policy").nullish(),
});

const FileSharePropertiesFileSharePaidBurstingInput = z.object({
  "paidBurstingEnabled": z.boolean().describe(
    "Indicates whether paid bursting is enabled for the share. This property is only for file shares created under Files Provisioned v1 SSD account type.",
  ).nullish(),
  "paidBurstingMaxIops": z.number().int().describe(
    "The maximum paid bursting IOPS for the share. This property is only for file shares created under Files Provisioned v1 SSD account type. The maximum allowed value is 102400 which is the maximum allowed IOPS for a share.",
  ).nullish(),
  "paidBurstingMaxBandwidthMibps": z.number().int().describe(
    "The maximum paid bursting bandwidth for the share, in mebibytes per second. This property is only for file shares created under Files Provisioned v1 SSD account type. The maximum allowed value is 10340 which is the maximum allowed bandwidth for a share.",
  ).nullish(),
});

const FileSharePropertiesInput = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "A name-value pair to associate with the share as metadata.",
  ).nullish(),
  "shareQuota": z.number().int().describe(
    "The provisioned size of the share, in gibibytes. Must be greater than 0, and less than or equal to 5TB (5120). For Large File Shares, the maximum size is 102400. For file shares created under Files Provisioned v2 account type, please refer to the GetFileServiceUsage API response for the minimum and maximum allowed provisioned storage size.",
  ).nullish(),
  "provisionedIops": z.number().int().describe(
    "The provisioned IOPS of the share. This property is only for file shares created under Files Provisioned v2 account type. Please refer to the GetFileServiceUsage API response for the minimum and maximum allowed value for provisioned IOPS.",
  ).nullish(),
  "provisionedBandwidthMibps": z.number().int().describe(
    "The provisioned bandwidth of the share, in mebibytes per second. This property is only for file shares created under Files Provisioned v2 account type. Please refer to the GetFileServiceUsage API response for the minimum and maximum allowed value for provisioned bandwidth.",
  ).nullish(),
  "enabledProtocols": z.string().describe(
    "The authentication protocol that is used for the file share. Can only be specified when creating a share. Known values: SMB, NFS. Set at create; cannot change.",
  ).nullish(),
  "rootSquash": z.string().describe(
    "The property is for NFS share only. The default is NoRootSquash. Known values: NoRootSquash, RootSquash, AllSquash.",
  ).nullish(),
  "accessTier": z.string().describe(
    "Access tier for specific share. GpV2 account can choose between TransactionOptimized (default), Hot, and Cool. FileStorage account can choose Premium. Known values: TransactionOptimized, Hot, Cool, Premium.",
  ).nullish(),
  "signedIdentifiers": z.array(SignedIdentifierInput).describe(
    "List of stored access policies specified on the share.",
  ).nullish(),
  "fileSharePaidBursting": FileSharePropertiesFileSharePaidBurstingInput
    .describe("File Share Paid Bursting properties.").nullish(),
});

const AccessPolicyCreate: z.ZodType = z.object({
  "startTime": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "permission": z.string().nullish(),
});

const SignedIdentifierCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "accessPolicy": AccessPolicyCreate.nullish(),
});

const FileSharePropertiesFileSharePaidBurstingCreate: z.ZodType = z.object({
  "paidBurstingEnabled": z.boolean().nullish(),
  "paidBurstingMaxIops": z.number().int().nullish(),
  "paidBurstingMaxBandwidthMibps": z.number().int().nullish(),
});

const FileSharePropertiesCreate: z.ZodType = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "shareQuota": z.number().int().nullish(),
  "provisionedIops": z.number().int().nullish(),
  "provisionedBandwidthMibps": z.number().int().nullish(),
  "enabledProtocols": z.string().nullish(),
  "rootSquash": z.string().nullish(),
  "accessTier": z.string().nullish(),
  "signedIdentifiers": z.array(SignedIdentifierCreate).nullish(),
  "fileSharePaidBursting": FileSharePropertiesFileSharePaidBurstingCreate
    .nullish(),
});

const AccessPolicyUpdate: z.ZodType = z.object({
  "startTime": z.string().nullish(),
  "expiryTime": z.string().nullish(),
  "permission": z.string().nullish(),
});

const SignedIdentifierUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "accessPolicy": AccessPolicyUpdate.nullish(),
});

const FileSharePropertiesFileSharePaidBurstingUpdate: z.ZodType = z.object({
  "paidBurstingEnabled": z.boolean().nullish(),
  "paidBurstingMaxIops": z.number().int().nullish(),
  "paidBurstingMaxBandwidthMibps": z.number().int().nullish(),
});

const FileSharePropertiesUpdate: z.ZodType = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "shareQuota": z.number().int().nullish(),
  "provisionedIops": z.number().int().nullish(),
  "provisionedBandwidthMibps": z.number().int().nullish(),
  "rootSquash": z.string().nullish(),
  "accessTier": z.string().nullish(),
  "signedIdentifiers": z.array(SignedIdentifierUpdate).nullish(),
  "fileSharePaidBursting": FileSharePropertiesFileSharePaidBurstingUpdate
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

const AccessPolicy = z.looseObject({
  "startTime": z.string().describe("Start time of the access policy").nullish(),
  "expiryTime": z.string().describe("Expiry time of the access policy")
    .nullish(),
  "permission": z.string().describe("List of abbreviated permissions.")
    .nullish(),
});

const SignedIdentifier = z.looseObject({
  "id": z.string().describe("An unique identifier of the stored access policy.")
    .nullish(),
  "accessPolicy": AccessPolicy.describe("Access policy").nullish(),
});

const FileSharePropertiesFileSharePaidBursting = z.looseObject({
  "paidBurstingEnabled": z.boolean().describe(
    "Indicates whether paid bursting is enabled for the share. This property is only for file shares created under Files Provisioned v1 SSD account type.",
  ).nullish(),
  "paidBurstingMaxIops": z.number().int().describe(
    "The maximum paid bursting IOPS for the share. This property is only for file shares created under Files Provisioned v1 SSD account type. The maximum allowed value is 102400 which is the maximum allowed IOPS for a share.",
  ).nullish(),
  "paidBurstingMaxBandwidthMibps": z.number().int().describe(
    "The maximum paid bursting bandwidth for the share, in mebibytes per second. This property is only for file shares created under Files Provisioned v1 SSD account type. The maximum allowed value is 10340 which is the maximum allowed bandwidth for a share.",
  ).nullish(),
});

const FileShareProperties = z.looseObject({
  "lastModifiedTime": z.string().describe(
    "Returns the date and time the share was last modified.",
  ).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "A name-value pair to associate with the share as metadata.",
  ).nullish(),
  "shareQuota": z.number().int().describe(
    "The provisioned size of the share, in gibibytes. Must be greater than 0, and less than or equal to 5TB (5120). For Large File Shares, the maximum size is 102400. For file shares created under Files Provisioned v2 account type, please refer to the GetFileServiceUsage API response for the minimum and maximum allowed provisioned storage size.",
  ).nullish(),
  "provisionedIops": z.number().int().describe(
    "The provisioned IOPS of the share. This property is only for file shares created under Files Provisioned v2 account type. Please refer to the GetFileServiceUsage API response for the minimum and maximum allowed value for provisioned IOPS.",
  ).nullish(),
  "provisionedBandwidthMibps": z.number().int().describe(
    "The provisioned bandwidth of the share, in mebibytes per second. This property is only for file shares created under Files Provisioned v2 account type. Please refer to the GetFileServiceUsage API response for the minimum and maximum allowed value for provisioned bandwidth.",
  ).nullish(),
  "includedBurstIops": z.number().int().describe(
    "The calculated burst IOPS of the share. This property is only for file shares created under Files Provisioned v2 account type.",
  ).nullish(),
  "maxBurstCreditsForIops": z.number().int().describe(
    "The calculated maximum burst credits for the share. This property is only for file shares created under Files Provisioned v2 account type.",
  ).nullish(),
  "nextAllowedQuotaDowngradeTime": z.string().describe(
    "Returns the next allowed provisioned storage size downgrade time for the share. This property is only for file shares created under Files Provisioned v1 SSD and Files Provisioned v2 account type",
  ).nullish(),
  "nextAllowedProvisionedIopsDowngradeTime": z.string().describe(
    "Returns the next allowed provisioned IOPS downgrade time for the share. This property is only for file shares created under Files Provisioned v2 account type.",
  ).nullish(),
  "nextAllowedProvisionedBandwidthDowngradeTime": z.string().describe(
    "Returns the next allowed provisioned bandwidth downgrade time for the share. This property is only for file shares created under Files Provisioned v2 account type.",
  ).nullish(),
  "enabledProtocols": z.string().describe(
    "The authentication protocol that is used for the file share. Can only be specified when creating a share.",
  ).nullish(),
  "rootSquash": z.string().describe(
    "The property is for NFS share only. The default is NoRootSquash.",
  ).nullish(),
  "version": z.string().describe("The version of the share.").nullish(),
  "deleted": z.boolean().describe("Indicates whether the share was deleted.")
    .nullish(),
  "deletedTime": z.string().describe(
    "The deleted time if the share was deleted.",
  ).nullish(),
  "remainingRetentionDays": z.number().int().describe(
    "Remaining retention days for share that was soft deleted.",
  ).nullish(),
  "accessTier": z.string().describe(
    "Access tier for specific share. GpV2 account can choose between TransactionOptimized (default), Hot, and Cool. FileStorage account can choose Premium.",
  ).nullish(),
  "accessTierChangeTime": z.string().describe(
    "Indicates the last modification time for share access tier.",
  ).nullish(),
  "accessTierStatus": z.string().describe(
    "Indicates if there is a pending transition for access tier.",
  ).nullish(),
  "shareUsageBytes": z.number().int().describe(
    "The approximate size of the data stored on the share. Note that this value may not include all recently created or recently resized files.",
  ).nullish(),
  "leaseStatus": z.string().describe("The lease status of the share.")
    .nullish(),
  "leaseState": z.string().describe("Lease state of the share.").nullish(),
  "leaseDuration": z.string().describe(
    "Specifies whether the lease on a share is of infinite or fixed duration, only when the share is leased.",
  ).nullish(),
  "signedIdentifiers": z.array(SignedIdentifier).describe(
    "List of stored access policies specified on the share.",
  ).nullish(),
  "snapshotTime": z.string().describe(
    'Creation time of share snapshot returned in the response of list shares with expand param "snapshots".',
  ).nullish(),
  "fileSharePaidBursting": FileSharePropertiesFileSharePaidBursting.describe(
    "File Share Paid Bursting properties.",
  ).nullish(),
});

const FileShare = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the file share within the specified storage account. File share names must be between 3 and 63 characters in length and use numbers, lower-case letters and dash (-) only. Every dash (-) character must be immediately preceded and followed by a letter or number.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": FileShareProperties.describe("Properties of the file share.")
    .nullish(),
  "etag": z.string().describe("Resource Etag.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": FileSharePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": FileSharePropertiesUpdate.nullish(),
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
    "Name of the storage-account-file-service-share (path parameter shareName).",
  ).optional(),
  "properties": FileSharePropertiesInput.describe(
    "Properties of the file share.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Storage/storageAccounts/fileServices/shares. Registered at `@swamp/azure/storage/storage-account-file-service-share`. */
export const model = {
  type: "@swamp/azure/storage/storage-account-file-service-share",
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
        "Microsoft.Storage/storageAccounts/fileServices/shares as last read from Azure",
      schema: FileShare,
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
        "A storage-account-file-service-share found by list, named from its ARM ID",
      schema: FileShare,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-account-file-service-share, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "$expand": z.string().describe(
          "Optional, used to expand the properties within share's properties. Valid values are: snapshots. Should be passed as a string with delimiter ','",
        ).optional(),
      }),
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
      description: "Gets properties of a specified share.",
      arguments: z.object({
        "x-ms-snapshot": z.string().describe(
          "Optional, used to retrieve properties of a snapshot.",
        ).optional(),
        "$expand": z.string().describe(
          "Optional, used to expand the properties within share's properties. Valid values are: stats. Should be passed as a string with delimiter ','.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-account-file-service-share is gone.",
      arguments: z.object({
        "x-ms-snapshot": z.string().describe(
          "Optional, used to retrieve properties of a snapshot.",
        ).optional(),
        "$expand": z.string().describe(
          "Optional, used to expand the properties within share's properties. Valid values are: stats. Should be passed as a string with delimiter ','.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates share properties as specified in request body. Properties not mentioned in the request will not be changed. Update fails if the specified share does not already exist.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes specified share under its account.",
      arguments: z.object({
        "x-ms-snapshot": z.string().describe(
          "Optional, used to delete a snapshot.",
        ).optional(),
        "$include": z.string().describe(
          "Optional. Valid values are: snapshots, leased-snapshots, none. The default value is snapshots. For 'snapshots', the file share is deleted including all of its file share snapshots. If the file share contains leased-snapshots, the deletion fails. For 'leased-snapshots', the file share is deleted included all of its file share snapshots (leased/unleased). For 'none', the file share is deleted if it has no share snapshots. If the file share contains any snapshots (leased or unleased), the deletion fails.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-account-file-service-share resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$maxpagesize": z.string().describe(
          "Optional. Specified maximum number of shares that can be included in the list.",
        ).optional(),
        "$filter": z.string().describe(
          "Optional. When specified, only share names starting with the filter will be listed.",
        ).optional(),
        "$expand": z.string().describe(
          "Optional, used to expand the properties within share's properties. Valid values are: deleted, snapshots. Should be passed as a string with delimiter ','",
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
    "restore": {
      description:
        "Restore a file share within a valid retention days if share soft delete is enabled",
      arguments: z.object({
        "deletedShareName": z.string().describe(
          "Required. Identify the name of the deleted share that will be restored.",
        ).nullish(),
        "deletedShareVersion": z.string().describe(
          "Required. Identify the version of the deleted share that will be restored.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restore"], "restore", args, true),
    },
    "lease": {
      description:
        "The Lease Share operation establishes and manages a lock on a share for delete operations. The lock duration can be 15 to 60 seconds, or can be infinite.",
      arguments: z.object({
        "x-ms-snapshot": z.string().describe(
          "Optional. Specify the snapshot time to lease a snapshot.",
        ).optional(),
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
  },
};
