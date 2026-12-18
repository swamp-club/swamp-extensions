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

// Auto-generated extension model for @swamp/azure/storagesync/storage-sync-service-sync-group-server-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StorageSync/storageSyncServices/syncGroups/serverEndpoints.
 *
 * Server Endpoint object.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/serverEndpoints/{serverEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01",
      "2022-09-01",
      "2022-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-10-01",
      "2019-06-01",
      "2019-03-01",
      "2019-02-01",
      "2018-10-01",
      "2018-07-01",
      "2018-04-02",
      "2017-06-05-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/serverEndpoints/{serverEndpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01",
      "2022-09-01",
      "2022-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-10-01",
      "2019-06-01",
      "2019-03-01",
      "2019-02-01",
      "2018-10-01",
      "2018-07-01",
      "2018-04-02",
      "2017-06-05-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/serverEndpoints/{serverEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01",
      "2022-09-01",
      "2022-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-10-01",
      "2019-06-01",
      "2019-03-01",
      "2019-02-01",
      "2018-10-01",
      "2018-07-01",
      "2018-04-02",
      "2017-06-05-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/serverEndpoints/{serverEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-12-01",
      "2022-09-01",
      "2022-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-10-01",
      "2019-06-01",
      "2019-03-01",
      "2019-02-01",
      "2018-10-01",
      "2018-07-01",
      "2018-04-02",
      "2017-06-05-preview",
    ],
  },
  "list:listBySyncGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/serverEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01",
      "2022-09-01",
      "2022-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-10-01",
      "2019-06-01",
      "2019-03-01",
      "2019-02-01",
      "2018-10-01",
      "2018-07-01",
      "2018-04-02",
      "2017-06-05-preview",
    ],
  },
  "recallAction": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/serverEndpoints/{serverEndpointName}/recallAction",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "pattern",
        "wire": "pattern",
      },
      {
        "arg": "recallPath",
        "wire": "recallPath",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-12-01",
      "2022-09-01",
      "2022-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-10-01",
      "2019-06-01",
      "2019-03-01",
      "2019-02-01",
      "2018-10-01",
      "2018-07-01",
      "2018-04-02",
      "2017-06-05-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StorageSync",
    "resourceType": "storageSyncServices/syncGroups/serverEndpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/serverEndpoints/{serverEndpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "storageSyncServiceName": "storageSyncServiceName",
      "syncGroupName": "syncGroupName",
      "serverEndpointName": "name",
    },
    "knownApiVersions": [
      "2025-12-01",
      "2022-09-01",
      "2022-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-10-01",
      "2019-06-01",
      "2019-03-01",
      "2019-02-01",
      "2018-10-01",
      "2018-07-01",
      "2018-04-02",
      "2017-06-05-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2018-04-02",
        null,
      ],
      [
        "properties.serverLocalPath",
        "2018-04-02",
        null,
      ],
      [
        "properties.cloudTiering",
        "2018-04-02",
        null,
      ],
      [
        "properties.volumeFreeSpacePercent",
        "2018-04-02",
        null,
      ],
      [
        "properties.tierFilesOlderThanDays",
        "2018-07-01",
        null,
      ],
      [
        "properties.friendlyName",
        "2018-04-02",
        null,
      ],
      [
        "properties.serverResourceId",
        "2018-04-02",
        null,
      ],
      [
        "properties.offlineDataTransfer",
        "2018-10-01",
        null,
      ],
      [
        "properties.offlineDataTransferShareName",
        "2018-10-01",
        null,
      ],
      [
        "properties.initialDownloadPolicy",
        "2020-03-01",
        null,
      ],
      [
        "properties.localCacheMode",
        "2020-03-01",
        null,
      ],
      [
        "properties.initialUploadPolicy",
        "2020-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ServerEndpointCreateParametersPropertiesInput = z.object({
  "serverLocalPath": z.string().describe("Server Local path.").nullish(),
  "cloudTiering": z.string().describe("Cloud Tiering. Known values: on, off.")
    .nullish(),
  "volumeFreeSpacePercent": z.number().int().describe(
    "Level of free space to be maintained by Cloud Tiering if it is enabled.",
  ).nullish(),
  "tierFilesOlderThanDays": z.number().int().describe(
    "Tier files older than days.",
  ).nullish(),
  "friendlyName": z.string().describe("Friendly Name").nullish(),
  "serverResourceId": z.string().describe("Server Resource Id.").nullish(),
  "offlineDataTransfer": z.string().describe(
    "Offline data transfer Known values: on, off.",
  ).nullish(),
  "offlineDataTransferShareName": z.string().describe(
    "Offline data transfer share name",
  ).nullish(),
  "initialDownloadPolicy": z.string().describe(
    "Policy for how namespace and files are recalled during FastDr. Known values: NamespaceOnly, NamespaceThenModifiedFiles, AvoidTieredFiles.",
  ).nullish(),
  "localCacheMode": z.string().describe(
    "Policy for enabling follow-the-sun business models: link local cache to cloud behavior to pre-populate before local access. Known values: DownloadNewAndModifiedFiles, UpdateLocallyCachedFiles.",
  ).nullish(),
  "initialUploadPolicy": z.string().describe(
    "Policy for how the initial upload sync session is performed. Known values: ServerAuthoritative, Merge.",
  ).nullish(),
});

const ServerEndpointCreateParametersPropertiesCreate: z.ZodType = z.object({
  "serverLocalPath": z.string().nullish(),
  "cloudTiering": z.string().nullish(),
  "volumeFreeSpacePercent": z.number().int().nullish(),
  "tierFilesOlderThanDays": z.number().int().nullish(),
  "friendlyName": z.string().nullish(),
  "serverResourceId": z.string().nullish(),
  "offlineDataTransfer": z.string().nullish(),
  "offlineDataTransferShareName": z.string().nullish(),
  "initialDownloadPolicy": z.string().nullish(),
  "localCacheMode": z.string().nullish(),
  "initialUploadPolicy": z.string().nullish(),
});

const ServerEndpointUpdatePropertiesUpdate: z.ZodType = z.object({
  "cloudTiering": z.string().nullish(),
  "volumeFreeSpacePercent": z.number().int().nullish(),
  "tierFilesOlderThanDays": z.number().int().nullish(),
  "offlineDataTransfer": z.string().nullish(),
  "offlineDataTransferShareName": z.string().nullish(),
  "localCacheMode": z.string().nullish(),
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

const ServerEndpointFilesNotSyncingError = z.looseObject({
  "errorCode": z.number().int().describe("Error code (HResult)").nullish(),
  "persistentCount": z.number().int().describe(
    "Count of persistent files not syncing with the specified error code",
  ).nullish(),
  "transientCount": z.number().int().describe(
    "Count of transient files not syncing with the specified error code",
  ).nullish(),
});

const ServerEndpointSyncSessionStatus = z.looseObject({
  "lastSyncResult": z.number().int().describe("Last sync result (HResult)")
    .nullish(),
  "lastSyncTimestamp": z.string().describe("Last sync timestamp").nullish(),
  "lastSyncSuccessTimestamp": z.string().describe("Last sync success timestamp")
    .nullish(),
  "lastSyncPerItemErrorCount": z.number().int().describe(
    "Last sync per item error count.",
  ).nullish(),
  "persistentFilesNotSyncingCount": z.number().int().describe(
    "Count of persistent files not syncing.",
  ).nullish(),
  "transientFilesNotSyncingCount": z.number().int().describe(
    "Count of transient files not syncing.",
  ).nullish(),
  "filesNotSyncingErrors": z.array(ServerEndpointFilesNotSyncingError).describe(
    "Array of per-item errors coming from the last sync session.",
  ).nullish(),
  "lastSyncMode": z.string().describe("Sync mode").nullish(),
});

const ServerEndpointSyncActivityStatus = z.looseObject({
  "timestamp": z.string().describe("Timestamp when properties were updated")
    .nullish(),
  "perItemErrorCount": z.number().int().describe("Per item error count")
    .nullish(),
  "appliedItemCount": z.number().int().describe("Applied item count.")
    .nullish(),
  "totalItemCount": z.number().int().describe("Total item count (if available)")
    .nullish(),
  "appliedBytes": z.number().int().describe("Applied bytes").nullish(),
  "totalBytes": z.number().int().describe("Total bytes (if available)")
    .nullish(),
  "syncMode": z.string().describe("Sync mode").nullish(),
  "sessionMinutesRemaining": z.number().int().describe(
    "Session minutes remaining (if available)",
  ).nullish(),
  "remainingFileCount": z.number().int().describe(
    "Remaining file count (if totals are final)",
  ).nullish(),
  "remainingDirectoryCount": z.number().int().describe(
    "Remaining directory count (if totals are final)",
  ).nullish(),
  "remainingDeleteCount": z.number().int().describe(
    "Remaining delete count (if totals are final)",
  ).nullish(),
  "remainingLogicalSizeBytes": z.number().int().describe(
    "Remaining logical size in bytes (if totals are final)",
  ).nullish(),
  "isRemainingFinal": z.boolean().describe(
    "Whether the remaining counts are final",
  ).nullish(),
  "recentItemsPerSecond": z.number().describe(
    "Recent throughput in items per second",
  ).nullish(),
  "recentMegabytesPerSecond": z.number().describe(
    "Recent throughput in megabytes per second",
  ).nullish(),
  "inProgressLargeFilePath": z.string().describe(
    "Path of large file currently in progress",
  ).nullish(),
  "inProgressLargeFileSizeBytes": z.number().int().describe(
    "Size in bytes of large file currently in progress",
  ).nullish(),
  "inProgressLargeFilePercentComplete": z.number().int().describe(
    "Percent complete (0-100) of large file currently in progress",
  ).nullish(),
  "warning": z.string().describe("Warning type (if any)").nullish(),
});

const ServerEndpointBackgroundDataDownloadActivity = z.looseObject({
  "timestamp": z.string().describe("Timestamp when properties were updated")
    .nullish(),
  "startedTimestamp": z.string().describe(
    "Timestamp when the operation started",
  ).nullish(),
  "percentProgress": z.number().int().describe("Progress percentage").nullish(),
  "downloadedBytes": z.number().int().describe(
    "Running count of bytes downloaded",
  ).nullish(),
});

const ServerEndpointSyncStatus = z.looseObject({
  "downloadHealth": z.string().describe("Download Health Status.").nullish(),
  "uploadHealth": z.string().describe("Upload Health Status.").nullish(),
  "combinedHealth": z.string().describe("Combined Health Status.").nullish(),
  "syncActivity": z.string().describe("Sync activity").nullish(),
  "totalPersistentFilesNotSyncingCount": z.number().int().describe(
    "Total count of persistent files not syncing (combined upload + download).",
  ).nullish(),
  "lastUpdatedTimestamp": z.string().describe("Last Updated Timestamp")
    .nullish(),
  "uploadStatus": ServerEndpointSyncSessionStatus.describe("Upload Status")
    .nullish(),
  "downloadStatus": ServerEndpointSyncSessionStatus.describe("Download Status")
    .nullish(),
  "uploadActivity": ServerEndpointSyncActivityStatus.describe(
    "Upload sync activity",
  ).nullish(),
  "downloadActivity": ServerEndpointSyncActivityStatus.describe(
    "Download sync activity",
  ).nullish(),
  "offlineDataTransferStatus": z.string().describe(
    "Offline Data Transfer State",
  ).nullish(),
  "backgroundDataDownloadActivity": ServerEndpointBackgroundDataDownloadActivity
    .describe("Background data download activity").nullish(),
});

const CloudTieringSpaceSavings = z.looseObject({
  "lastUpdatedTimestamp": z.string().describe("Last updated timestamp")
    .nullish(),
  "volumeSizeBytes": z.number().int().describe("Volume size").nullish(),
  "totalSizeCloudBytes": z.number().int().describe(
    "Total size of content in the azure file share",
  ).nullish(),
  "cachedSizeBytes": z.number().int().describe(
    "Cached content size on the server",
  ).nullish(),
  "spaceSavingsPercent": z.number().int().describe(
    "Percentage of cached size over total size",
  ).nullish(),
  "spaceSavingsBytes": z.number().int().describe(
    "Count of bytes saved on the server",
  ).nullish(),
});

const CloudTieringCachePerformance = z.looseObject({
  "lastUpdatedTimestamp": z.string().describe("Last updated timestamp")
    .nullish(),
  "cacheHitBytes": z.number().int().describe(
    "Count of bytes that were served from the local server",
  ).nullish(),
  "cacheMissBytes": z.number().int().describe(
    "Count of bytes that were served from the cloud",
  ).nullish(),
  "cacheHitBytesPercent": z.number().int().describe(
    "Percentage of total bytes (hit + miss) that were served from the local server",
  ).nullish(),
});

const FilesNotTieringError = z.looseObject({
  "errorCode": z.number().int().describe("Error code (HResult)").nullish(),
  "fileCount": z.number().int().describe("Count of files with this error")
    .nullish(),
});

const CloudTieringFilesNotTiering = z.looseObject({
  "lastUpdatedTimestamp": z.string().describe("Last updated timestamp")
    .nullish(),
  "totalFileCount": z.number().int().describe(
    "Last cloud tiering result (HResult)",
  ).nullish(),
  "errors": z.array(FilesNotTieringError).describe("Array of tiering errors")
    .nullish(),
});

const CloudTieringVolumeFreeSpacePolicyStatus = z.looseObject({
  "lastUpdatedTimestamp": z.string().describe("Last updated timestamp")
    .nullish(),
  "effectiveVolumeFreeSpacePolicy": z.number().int().describe(
    "In the case where multiple server endpoints are present in a volume, an effective free space policy is applied.",
  ).nullish(),
  "currentVolumeFreeSpacePercent": z.number().int().describe(
    "Current volume free space percentage.",
  ).nullish(),
});

const CloudTieringDatePolicyStatus = z.looseObject({
  "lastUpdatedTimestamp": z.string().describe("Last updated timestamp")
    .nullish(),
  "tieredFilesMostRecentAccessTimestamp": z.string().describe(
    "Most recent access time of tiered files",
  ).nullish(),
});

const CloudTieringLowDiskMode = z.looseObject({
  "lastUpdatedTimestamp": z.string().describe("Last updated timestamp")
    .nullish(),
  "state": z.string().describe("Low disk mode state").nullish(),
});

const ServerEndpointCloudTieringStatus = z.looseObject({
  "lastUpdatedTimestamp": z.string().describe("Last updated timestamp")
    .nullish(),
  "health": z.string().describe("Cloud tiering health state.").nullish(),
  "healthLastUpdatedTimestamp": z.string().describe(
    "The last updated timestamp of health state",
  ).nullish(),
  "lastCloudTieringResult": z.number().int().describe(
    "Last cloud tiering result (HResult)",
  ).nullish(),
  "lastSuccessTimestamp": z.string().describe(
    "Last cloud tiering success timestamp",
  ).nullish(),
  "spaceSavings": CloudTieringSpaceSavings.describe(
    "Information regarding how much local space cloud tiering is saving.",
  ).nullish(),
  "cachePerformance": CloudTieringCachePerformance.describe(
    "Information regarding how well the local cache on the server is performing.",
  ).nullish(),
  "filesNotTiering": CloudTieringFilesNotTiering.describe(
    "Information regarding files that failed to be tiered",
  ).nullish(),
  "volumeFreeSpacePolicyStatus": CloudTieringVolumeFreeSpacePolicyStatus
    .describe("Status of the volume free space policy").nullish(),
  "datePolicyStatus": CloudTieringDatePolicyStatus.describe(
    "Status of the date policy",
  ).nullish(),
  "lowDiskMode": CloudTieringLowDiskMode.describe(
    "Information regarding the low disk mode state",
  ).nullish(),
});

const ServerEndpointRecallError = z.looseObject({
  "errorCode": z.number().int().describe("Error code (HResult)").nullish(),
  "count": z.number().int().describe("Count of occurences of the error")
    .nullish(),
});

const ServerEndpointRecallStatus = z.looseObject({
  "lastUpdatedTimestamp": z.string().describe("Last updated timestamp")
    .nullish(),
  "totalRecallErrorsCount": z.number().int().describe(
    "Total count of recall errors.",
  ).nullish(),
  "recallErrors": z.array(ServerEndpointRecallError).describe(
    "Array of recall errors",
  ).nullish(),
});

const ServerEndpointProvisioningStepStatus = z.looseObject({
  "name": z.string().describe("Name of the provisioning step").nullish(),
  "status": z.string().describe("Status of the provisioning step").nullish(),
  "startTime": z.string().describe("Start time of the provisioning step")
    .nullish(),
  "minutesLeft": z.number().int().describe(
    "Estimated completion time of the provisioning step in minutes",
  ).nullish(),
  "progressPercentage": z.number().int().describe(
    "Estimated progress percentage",
  ).nullish(),
  "endTime": z.string().describe("End time of the provisioning step").nullish(),
  "errorCode": z.number().int().describe(
    "Error code (HResult) for the provisioning step",
  ).nullish(),
  "additionalInformation": z.record(z.string(), z.string().nullable()).describe(
    "Additional information for the provisioning step",
  ).nullish(),
});

const ServerEndpointProvisioningStatus = z.looseObject({
  "provisioningStatus": z.string().describe(
    "Server Endpoint provisioning status",
  ).nullish(),
  "provisioningType": z.string().describe("Server Endpoint provisioning type")
    .nullish(),
  "provisioningStepStatuses": z.array(ServerEndpointProvisioningStepStatus)
    .describe(
      "Provisioning Step status information for each step in the provisioning process",
    ).nullish(),
});

const ServerEndpointProperties = z.looseObject({
  "serverLocalPath": z.string().describe("Server Local path.").nullish(),
  "cloudTiering": z.string().describe("Cloud Tiering.").nullish(),
  "volumeFreeSpacePercent": z.number().int().describe(
    "Level of free space to be maintained by Cloud Tiering if it is enabled.",
  ).nullish(),
  "tierFilesOlderThanDays": z.number().int().describe(
    "Tier files older than days.",
  ).nullish(),
  "friendlyName": z.string().describe("Friendly Name").nullish(),
  "serverResourceId": z.string().describe("Server Resource Id.").nullish(),
  "provisioningState": z.string().describe("ServerEndpoint Provisioning State")
    .nullish(),
  "lastWorkflowId": z.string().describe("ServerEndpoint lastWorkflowId")
    .nullish(),
  "lastOperationName": z.string().describe("Resource Last Operation Name")
    .nullish(),
  "syncStatus": ServerEndpointSyncStatus.describe("Server Endpoint sync status")
    .nullish(),
  "offlineDataTransfer": z.string().describe("Offline data transfer").nullish(),
  "offlineDataTransferStorageAccountResourceId": z.string().describe(
    "Offline data transfer storage account resource ID",
  ).nullish(),
  "offlineDataTransferStorageAccountTenantId": z.string().describe(
    "Offline data transfer storage account tenant ID",
  ).nullish(),
  "offlineDataTransferShareName": z.string().describe(
    "Offline data transfer share name",
  ).nullish(),
  "cloudTieringStatus": ServerEndpointCloudTieringStatus.describe(
    "Cloud tiering status. Only populated if cloud tiering is enabled.",
  ).nullish(),
  "recallStatus": ServerEndpointRecallStatus.describe(
    "Recall status. Only populated if cloud tiering is enabled.",
  ).nullish(),
  "initialDownloadPolicy": z.string().describe(
    "Policy for how namespace and files are recalled during FastDr.",
  ).nullish(),
  "localCacheMode": z.string().describe(
    "Policy for enabling follow-the-sun business models: link local cache to cloud behavior to pre-populate before local access.",
  ).nullish(),
  "initialUploadPolicy": z.string().describe(
    "Policy for how the initial upload sync session is performed.",
  ).nullish(),
  "serverName": z.string().describe("Server name").nullish(),
  "serverEndpointProvisioningStatus": ServerEndpointProvisioningStatus.describe(
    "Server Endpoint provisioning status",
  ).nullish(),
});

const ServerEndpoint = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of Server Endpoint object.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ServerEndpointProperties.describe("Server Endpoint properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ServerEndpointCreateParametersPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ServerEndpointUpdatePropertiesUpdate.nullish(),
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
  "storageSyncServiceName": z.string().describe(
    "Path parameter storageSyncServiceName.",
  ).optional(),
  "syncGroupName": z.string().describe("Path parameter syncGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the storage-sync-service-sync-group-server-endpoint (path parameter serverEndpointName).",
  ).optional(),
  "properties": z.object({
    "serverLocalPath": z.string().describe("Server Local path.").nullish(),
    "cloudTiering": z.string().describe("Cloud Tiering. Known values: on, off.")
      .nullish(),
    "volumeFreeSpacePercent": z.number().int().describe(
      "Level of free space to be maintained by Cloud Tiering if it is enabled.",
    ).nullish(),
    "tierFilesOlderThanDays": z.number().int().describe(
      "Tier files older than days.",
    ).nullish(),
    "friendlyName": z.string().describe("Friendly Name").nullish(),
    "serverResourceId": z.string().describe("Server Resource Id.").nullish(),
    "offlineDataTransfer": z.string().describe(
      "Offline data transfer Known values: on, off.",
    ).nullish(),
    "offlineDataTransferShareName": z.string().describe(
      "Offline data transfer share name",
    ).nullish(),
    "initialDownloadPolicy": z.string().describe(
      "Policy for how namespace and files are recalled during FastDr. Known values: NamespaceOnly, NamespaceThenModifiedFiles, AvoidTieredFiles.",
    ).nullish(),
    "localCacheMode": z.string().describe(
      "Policy for enabling follow-the-sun business models: link local cache to cloud behavior to pre-populate before local access. Known values: DownloadNewAndModifiedFiles, UpdateLocallyCachedFiles.",
    ).nullish(),
    "initialUploadPolicy": z.string().describe(
      "Policy for how the initial upload sync session is performed. Known values: ServerAuthoritative, Merge.",
    ).nullish(),
  }).describe("The parameters used to create the server endpoint.").nullish(),
});

/** Swamp extension model for Microsoft.StorageSync/storageSyncServices/syncGroups/serverEndpoints. Registered at `@swamp/azure/storagesync/storage-sync-service-sync-group-server-endpoint`. */
export const model = {
  type:
    "@swamp/azure/storagesync/storage-sync-service-sync-group-server-endpoint",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.StorageSync/storageSyncServices/syncGroups/serverEndpoints as last read from Azure",
      schema: ServerEndpoint,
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
        "A storage-sync-service-sync-group-server-endpoint found by list, named from its ARM ID",
      schema: ServerEndpoint,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-sync-service-sync-group-server-endpoint, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ServerEndpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-sync-service-sync-group-server-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch a given ServerEndpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a given ServerEndpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-sync-service-sync-group-server-endpoint resources; each is stored as an item named from its ARM ID. Operations: listBySyncGroup.",
      arguments: z.object({
        listOperation: z.enum(["listBySyncGroup"]).default("listBySyncGroup")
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
    "recallAction": {
      description: "Recall a server endpoint.",
      arguments: z.object({
        "pattern": z.string().describe("Pattern of the files.").nullish(),
        "recallPath": z.string().describe("Recall path.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recallAction"],
          "recallAction",
          args,
          true,
        ),
    },
  },
};
