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

// Auto-generated extension model for @swamp/azure/storagesync/storage-sync-service-sync-group-cloud-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StorageSync/storageSyncServices/syncGroups/cloudEndpoints.
 *
 * Cloud Endpoint object.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/cloudEndpoints/{cloudEndpointName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/cloudEndpoints/{cloudEndpointName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/cloudEndpoints/{cloudEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/cloudEndpoints/{cloudEndpointName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/cloudEndpoints",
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
  "preBackup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/cloudEndpoints/{cloudEndpointName}/prebackup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "azureFileShare",
        "wire": "azureFileShare",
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
  "postBackup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/cloudEndpoints/{cloudEndpointName}/postbackup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "azureFileShare",
        "wire": "azureFileShare",
      },
    ],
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
  "preRestore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/cloudEndpoints/{cloudEndpointName}/prerestore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "partition",
        "wire": "partition",
      },
      {
        "arg": "replicaGroup",
        "wire": "replicaGroup",
      },
      {
        "arg": "requestId",
        "wire": "requestId",
      },
      {
        "arg": "azureFileShareUri",
        "wire": "azureFileShareUri",
      },
      {
        "arg": "status",
        "wire": "status",
      },
      {
        "arg": "sourceAzureFileShareUri",
        "wire": "sourceAzureFileShareUri",
      },
      {
        "arg": "backupMetadataPropertyBag",
        "wire": "backupMetadataPropertyBag",
      },
      {
        "arg": "restoreFileSpec",
        "wire": "restoreFileSpec",
      },
      {
        "arg": "pauseWaitForSyncDrainTimePeriodInSeconds",
        "wire": "pauseWaitForSyncDrainTimePeriodInSeconds",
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
  "restoreheartbeat": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/cloudEndpoints/{cloudEndpointName}/restoreheartbeat",
    "lro": false,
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
  "postRestore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/cloudEndpoints/{cloudEndpointName}/postrestore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "partition",
        "wire": "partition",
      },
      {
        "arg": "replicaGroup",
        "wire": "replicaGroup",
      },
      {
        "arg": "requestId",
        "wire": "requestId",
      },
      {
        "arg": "azureFileShareUri",
        "wire": "azureFileShareUri",
      },
      {
        "arg": "status",
        "wire": "status",
      },
      {
        "arg": "sourceAzureFileShareUri",
        "wire": "sourceAzureFileShareUri",
      },
      {
        "arg": "failedFileList",
        "wire": "failedFileList",
      },
      {
        "arg": "restoreFileSpec",
        "wire": "restoreFileSpec",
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
  "triggerChangeDetection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/cloudEndpoints/{cloudEndpointName}/triggerChangeDetection",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "directoryPath",
        "wire": "directoryPath",
      },
      {
        "arg": "changeDetectionMode",
        "wire": "changeDetectionMode",
      },
      {
        "arg": "paths",
        "wire": "paths",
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
    ],
  },
  "afsShareMetadataCertificatePublicKeys": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/cloudEndpoints/{cloudEndpointName}/afsShareMetadataCertificatePublicKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01",
      "2022-09-01",
      "2022-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StorageSync",
    "resourceType": "storageSyncServices/syncGroups/cloudEndpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/syncGroups/{syncGroupName}/cloudEndpoints/{cloudEndpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "storageSyncServiceName": "storageSyncServiceName",
      "syncGroupName": "syncGroupName",
      "cloudEndpointName": "name",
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
        "properties.storageAccountResourceId",
        "2018-04-02",
        null,
      ],
      [
        "properties.azureFileShareName",
        "2019-02-01",
        null,
      ],
      [
        "properties.storageAccountTenantId",
        "2018-04-02",
        null,
      ],
      [
        "properties.friendlyName",
        "2019-03-01",
        null,
      ],
      [
        "properties.changeEnumerationIntervalDays",
        "2025-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CloudEndpointCreateParametersPropertiesCreate: z.ZodType = z.object({
  "storageAccountResourceId": z.string().nullish(),
  "azureFileShareName": z.string().nullish(),
  "storageAccountTenantId": z.string().nullish(),
  "friendlyName": z.string().nullish(),
  "changeEnumerationIntervalDays": z.number().int().nullish(),
});

const CloudEndpointUpdatePropertiesUpdate: z.ZodType = z.object({
  "changeEnumerationIntervalDays": z.number().int().nullish(),
});

const RestoreFileSpecInput = z.object({
  "path": z.string().describe("Restore file spec path").nullish(),
  "isdir": z.boolean().describe("Restore file spec isdir").nullish(),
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

const CloudEndpointLastChangeEnumerationStatus = z.looseObject({
  "startedTimestamp": z.string().describe(
    "Timestamp when change enumeration started",
  ).nullish(),
  "completedTimestamp": z.string().describe(
    "Timestamp when change enumeration completed",
  ).nullish(),
  "namespaceFilesCount": z.number().int().describe(
    "Count of files in the namespace",
  ).nullish(),
  "namespaceDirectoriesCount": z.number().int().describe(
    "Count of directories in the namespace",
  ).nullish(),
  "namespaceSizeBytes": z.number().int().describe("Namespace size in bytes")
    .nullish(),
  "nextRunTimestamp": z.string().describe(
    "Timestamp of when change enumeration is expected to run again",
  ).nullish(),
});

const CloudEndpointChangeEnumerationActivity = z.looseObject({
  "lastUpdatedTimestamp": z.string().describe("Last updated timestamp")
    .nullish(),
  "operationState": z.string().describe("Change enumeration operation state")
    .nullish(),
  "statusCode": z.number().int().describe(
    "When non-zero, indicates an issue that is delaying change enumeration",
  ).nullish(),
  "startedTimestamp": z.string().describe(
    "Timestamp when change enumeration started",
  ).nullish(),
  "processedFilesCount": z.number().int().describe("Count of files processed")
    .nullish(),
  "processedDirectoriesCount": z.number().int().describe(
    "Count of directories processed",
  ).nullish(),
  "totalFilesCount": z.number().int().describe(
    "Total count of files enumerated",
  ).nullish(),
  "totalDirectoriesCount": z.number().int().describe(
    "Total count of directories enumerated",
  ).nullish(),
  "totalSizeBytes": z.number().int().describe("Total enumerated size in bytes")
    .nullish(),
  "progressPercent": z.number().int().describe(
    "Progress percentage for change enumeration run, excluding processing of deletes",
  ).nullish(),
  "minutesRemaining": z.number().int().describe(
    "Estimate of time remaining for the enumeration run",
  ).nullish(),
  "totalCountsState": z.string().describe(
    "Change enumeration total counts state",
  ).nullish(),
  "deletesProgressPercent": z.number().int().describe(
    "Progress percentage for processing deletes. This is done separately from the rest of the enumeration run",
  ).nullish(),
});

const CloudEndpointChangeEnumerationStatus = z.looseObject({
  "lastUpdatedTimestamp": z.string().describe("Last updated timestamp")
    .nullish(),
  "lastEnumerationStatus": CloudEndpointLastChangeEnumerationStatus.describe(
    "Status of last completed change enumeration",
  ).nullish(),
  "activity": CloudEndpointChangeEnumerationActivity.describe(
    "Change enumeration activity",
  ).nullish(),
});

const CloudEndpointProperties = z.looseObject({
  "storageAccountResourceId": z.string().describe("Storage Account Resource Id")
    .nullish(),
  "azureFileShareName": z.string().describe("Azure file share name").nullish(),
  "storageAccountTenantId": z.string().describe("Storage Account Tenant Id")
    .nullish(),
  "partnershipId": z.string().describe("Partnership Id").nullish(),
  "friendlyName": z.string().describe("Friendly Name").nullish(),
  "backupEnabled": z.string().describe("Backup Enabled").nullish(),
  "provisioningState": z.string().describe("CloudEndpoint Provisioning State")
    .nullish(),
  "lastWorkflowId": z.string().describe("CloudEndpoint lastWorkflowId")
    .nullish(),
  "lastOperationName": z.string().describe("Resource Last Operation Name")
    .nullish(),
  "changeEnumerationStatus": CloudEndpointChangeEnumerationStatus.describe(
    "Cloud endpoint change enumeration status",
  ).nullish(),
  "changeEnumerationIntervalDays": z.number().int().describe(
    "The interval for enumerating changes on the cloud endpoint.",
  ).nullish(),
});

const CloudEndpoint = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of Cloud Endpoint object.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CloudEndpointProperties.describe("Cloud Endpoint properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CloudEndpointCreateParametersPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": CloudEndpointUpdatePropertiesUpdate.nullish(),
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
    "Name of the storage-sync-service-sync-group-cloud-endpoint (path parameter cloudEndpointName).",
  ).optional(),
  "properties": z.object({
    "storageAccountResourceId": z.string().describe(
      "Storage Account Resource Id",
    ).nullish(),
    "azureFileShareName": z.string().describe("Azure file share name")
      .nullish(),
    "storageAccountTenantId": z.string().describe("Storage Account Tenant Id")
      .nullish(),
    "friendlyName": z.string().describe("Friendly Name").nullish(),
    "changeEnumerationIntervalDays": z.number().int().describe(
      "The interval for enumerating changes on the cloud endpoint.",
    ).nullish(),
  }).describe("The parameters used to create the cloud endpoint.").nullish(),
});

/** Swamp extension model for Microsoft.StorageSync/storageSyncServices/syncGroups/cloudEndpoints. Registered at `@swamp/azure/storagesync/storage-sync-service-sync-group-cloud-endpoint`. */
export const model = {
  type:
    "@swamp/azure/storagesync/storage-sync-service-sync-group-cloud-endpoint",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, storageSyncServiceName, syncGroupName, name, properties",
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
        "Microsoft.StorageSync/storageSyncServices/syncGroups/cloudEndpoints as last read from Azure",
      schema: CloudEndpoint,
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
        "A storage-sync-service-sync-group-cloud-endpoint found by list, named from its ARM ID",
      schema: CloudEndpoint,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-sync-service-sync-group-cloud-endpoint, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a given CloudEndpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-sync-service-sync-group-cloud-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch a given CloudEndpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a given CloudEndpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-sync-service-sync-group-cloud-endpoint resources; each is stored as an item named from its ARM ID. Operations: listBySyncGroup.",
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
    "preBackup": {
      description: "Pre Backup a given CloudEndpoint.",
      arguments: z.object({
        "azureFileShare": z.string().describe("Azure File Share.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["preBackup"], "preBackup", args, true),
    },
    "postBackup": {
      description: "Post Backup a given CloudEndpoint.",
      arguments: z.object({
        "azureFileShare": z.string().describe("Azure File Share.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["postBackup"],
          "postBackup",
          args,
          true,
        ),
    },
    "preRestore": {
      description: "Pre Restore a given CloudEndpoint.",
      arguments: z.object({
        "partition": z.string().describe("Pre Restore partition.").nullish(),
        "replicaGroup": z.string().describe("Pre Restore replica group.")
          .nullish(),
        "requestId": z.string().describe("Pre Restore request id.").nullish(),
        "azureFileShareUri": z.string().describe(
          "Pre Restore Azure file share uri.",
        ).nullish(),
        "status": z.string().describe("Pre Restore Azure status.").nullish(),
        "sourceAzureFileShareUri": z.string().describe(
          "Pre Restore Azure source azure file share uri.",
        ).nullish(),
        "backupMetadataPropertyBag": z.string().describe(
          "Pre Restore backup metadata property bag.",
        ).nullish(),
        "restoreFileSpec": z.array(RestoreFileSpecInput).describe(
          "Pre Restore restore file spec array.",
        ).nullish(),
        "pauseWaitForSyncDrainTimePeriodInSeconds": z.number().int().describe(
          "Pre Restore pause wait for sync drain time period in seconds.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["preRestore"],
          "preRestore",
          args,
          true,
        ),
    },
    "restoreheartbeat": {
      description: "Restore Heartbeat a given CloudEndpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restoreheartbeat"],
          "restoreheartbeat",
          args,
          true,
        ),
    },
    "postRestore": {
      description: "Post Restore a given CloudEndpoint.",
      arguments: z.object({
        "partition": z.string().describe("Post Restore partition.").nullish(),
        "replicaGroup": z.string().describe("Post Restore replica group.")
          .nullish(),
        "requestId": z.string().describe("Post Restore request id.").nullish(),
        "azureFileShareUri": z.string().describe(
          "Post Restore Azure file share uri.",
        ).nullish(),
        "status": z.string().describe("Post Restore Azure status.").nullish(),
        "sourceAzureFileShareUri": z.string().describe(
          "Post Restore Azure source azure file share uri.",
        ).nullish(),
        "failedFileList": z.string().describe(
          "Post Restore Azure failed file list.",
        ).nullish(),
        "restoreFileSpec": z.array(RestoreFileSpecInput).describe(
          "Post Restore restore file spec array.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["postRestore"],
          "postRestore",
          args,
          true,
        ),
    },
    "triggerChangeDetection": {
      description:
        "Triggers detection of changes performed on Azure File share connected to the specified Azure File Sync Cloud Endpoint.",
      arguments: z.object({
        "directoryPath": z.string().describe(
          "Relative path to a directory Azure File share for which change detection is to be performed.",
        ).nullish(),
        "changeDetectionMode": z.string().describe(
          "Change Detection Mode. Applies to a directory specified in directoryPath parameter. Known values: Default, Recursive.",
        ).nullish(),
        "paths": z.array(z.string()).describe(
          "Array of relative paths on the Azure File share to be included in the change detection. Can be files and directories.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["triggerChangeDetection"],
          "triggerChangeDetection",
          args,
          true,
        ),
    },
    "afsShareMetadataCertificatePublicKeys": {
      description:
        "Get the AFS file share metadata signing certificate public keys.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["afsShareMetadataCertificatePublicKeys"],
          "afsShareMetadataCertificatePublicKeys",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
