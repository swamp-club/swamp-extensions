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

// Auto-generated extension model for @swamp/azure/recoveryservices/vault-backup-fabric-protection-container-protected-item
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems.
 *
 * Base class for backup items.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/protectionContainers/{containerName}/protectedItems/{protectedItemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2019-06-15",
      "2019-05-13",
      "2016-06-01",
    ],
    "headers": [
      {
        "arg": "x-ms-authorization-auxiliary",
        "wire": "x-ms-authorization-auxiliary",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/protectionContainers/{containerName}/protectedItems/{protectedItemName}",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2019-06-15",
      "2019-05-13",
      "2016-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/protectionContainers/{containerName}/protectedItems/{protectedItemName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2019-06-15",
      "2019-05-13",
      "2016-06-01",
    ],
  },
  "trigger": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/protectionContainers/{containerName}/protectedItems/{protectedItemName}/backup",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "locationArg",
        "wire": "location",
      },
      {
        "arg": "tagsArg",
        "wire": "tags",
      },
      {
        "arg": "eTagArg",
        "wire": "eTag",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2016-12-01",
      "2016-06-01",
    ],
  },
  "execute": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/protectionContainers/{containerName}/protectedItems/{protectedItemName}/configureSourceScan",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "sourceScanAction",
        "wire": "sourceScanAction",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
    ],
  },
  "recoveryPointsRecommendedForMoveList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/protectionContainers/{containerName}/protectedItems/{protectedItemName}/recoveryPointsRecommendedForMove",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "objectType",
        "wire": "objectType",
      },
      {
        "arg": "excludedRPList",
        "wire": "excludedRPList",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "vaults/backupFabrics/protectionContainers/protectedItems",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/protectionContainers/{containerName}/protectedItems/{protectedItemName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
      "fabricName": "fabricName",
      "containerName": "containerName",
      "protectedItemName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2019-06-15",
      "2019-05-13",
      "2016-06-01",
    ],
    "fieldVersions": [
      [
        "properties.containerName",
        "2019-05-13",
        null,
      ],
      [
        "properties.backupSetName",
        "2019-05-13",
        null,
      ],
      [
        "properties.createMode",
        "2019-05-13",
        null,
      ],
      [
        "properties.deferredDeleteTimeInUTC",
        "2019-05-13",
        null,
      ],
      [
        "properties.isScheduledForDeferredDelete",
        "2019-05-13",
        null,
      ],
      [
        "properties.deferredDeleteTimeRemaining",
        "2019-05-13",
        null,
      ],
      [
        "properties.isDeferredDeleteScheduleUpcoming",
        "2019-05-13",
        null,
      ],
      [
        "properties.isRehydrate",
        "2019-05-13",
        null,
      ],
      [
        "properties.resourceGuardOperationRequests",
        "2021-07-01",
        null,
      ],
      [
        "properties.isArchiveEnabled",
        "2021-10-01",
        null,
      ],
      [
        "properties.policyName",
        "2021-10-01",
        null,
      ],
      [
        "properties.softDeleteRetentionPeriodInDays",
        "2023-02-01",
        null,
      ],
      [
        "properties.sourceSideScanInfo",
        "2026-02-01",
        null,
      ],
      [
        "properties.sourceSideScanInfo.sourceSideScanStatus",
        "2025-02-01",
        null,
      ],
      [
        "properties.sourceSideScanInfo.sourceSideScanSummary",
        "2025-02-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SourceSideScanInfoInput = z.object({
  "sourceSideScanStatus": z.string().describe(
    "Threat status of the container Known values: Configured, NotConfigured, NotApplicable, ConfigurationFailed.",
  ).nullish(),
  "sourceSideScanSummary": z.string().describe(
    "Threat summary for the container Known values: Unknown, NotApplicable, Suspicious, Healthy, NoThreatsReported.",
  ).nullish(),
});

const ProtectedItemInput = z.looseObject({
  "protectedItemType": z.string().describe("backup item type."),
  "containerName": z.string().describe("Unique name of container").nullish(),
  "sourceResourceId": z.string().describe(
    "ARM ID of the resource to be backed up.",
  ).nullish(),
  "policyId": z.string().describe(
    "ID of the backup policy with which this item is backed up.",
  ).nullish(),
  "lastRecoveryPoint": z.string().describe(
    "Timestamp when the last (latest) backup copy was created for this backup item.",
  ).nullish(),
  "backupSetName": z.string().describe(
    "Name of the backup set the backup item belongs to",
  ).nullish(),
  "createMode": z.string().describe(
    "Create mode to indicate recovery of existing soft deleted data source or creation of new data source. Known values: Invalid, Default, Recover.",
  ).nullish(),
  "deferredDeleteTimeInUTC": z.string().describe(
    "Time for deferred deletion in UTC",
  ).nullish(),
  "isScheduledForDeferredDelete": z.boolean().describe(
    "Flag to identify whether the DS is scheduled for deferred delete",
  ).nullish(),
  "deferredDeleteTimeRemaining": z.string().describe(
    "Time remaining before the DS marked for deferred delete is permanently deleted",
  ).nullish(),
  "isDeferredDeleteScheduleUpcoming": z.boolean().describe(
    "Flag to identify whether the deferred deleted DS is to be purged soon",
  ).nullish(),
  "isRehydrate": z.boolean().describe(
    "Flag to identify that deferred deleted DS is to be moved into Pause state",
  ).nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuardOperationRequests on which LAC check will be performed",
  ).nullish(),
  "isArchiveEnabled": z.boolean().describe(
    "Flag to identify whether datasource is protected in archive",
  ).nullish(),
  "policyName": z.string().describe("Name of the policy used for protection")
    .nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().describe(
    "Soft delete retention period in days",
  ).nullish(),
  "sourceSideScanInfo": SourceSideScanInfoInput.describe(
    "Source side threat information",
  ).nullish(),
});

const SourceSideScanInfoCreate: z.ZodType = z.object({
  "sourceSideScanStatus": z.string().nullish(),
  "sourceSideScanSummary": z.string().nullish(),
});

const ResourceHealthDetailsCreate: z.ZodType = z.object({});

const KPIResourceHealthDetailsCreate: z.ZodType = z.object({
  "resourceHealthStatus": z.string().nullish(),
  "resourceHealthDetails": z.array(ResourceHealthDetailsCreate).nullish(),
});

const AzureFileshareProtectedItemExtendedInfoCreate: z.ZodType = z.object({
  "oldestRecoveryPoint": z.string().nullish(),
  "recoveryPointCount": z.number().int().nullish(),
  "policyState": z.string().nullish(),
});

const AzureFileshareProtectedItemCreate: z.ZodType = z.object({
  "protectedItemType": z.literal("AzureFileShareProtectedItem"),
  "containerName": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "policyId": z.string().nullish(),
  "lastRecoveryPoint": z.string().nullish(),
  "backupSetName": z.string().nullish(),
  "createMode": z.string().nullish(),
  "deferredDeleteTimeInUTC": z.string().nullish(),
  "isScheduledForDeferredDelete": z.boolean().nullish(),
  "deferredDeleteTimeRemaining": z.string().nullish(),
  "isDeferredDeleteScheduleUpcoming": z.boolean().nullish(),
  "isRehydrate": z.boolean().nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "isArchiveEnabled": z.boolean().nullish(),
  "policyName": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
  "sourceSideScanInfo": SourceSideScanInfoCreate.nullish(),
  "friendlyName": z.string().nullish(),
  "protectionStatus": z.string().nullish(),
  "protectionState": z.string().nullish(),
  "lastBackupStatus": z.string().nullish(),
  "lastBackupTime": z.string().nullish(),
  "kpisHealths": z.record(z.string(), KPIResourceHealthDetailsCreate.nullable())
    .nullish(),
  "extendedInfo": AzureFileshareProtectedItemExtendedInfoCreate.nullish(),
});

const AzureIaaSVMHealthDetailsCreate: z.ZodType = z.object({});

const AzureIaaSVMProtectedItemExtendedInfoCreate: z.ZodType = z.object({
  "oldestRecoveryPoint": z.string().nullish(),
  "oldestRecoveryPointInVault": z.string().nullish(),
  "oldestRecoveryPointInArchive": z.string().nullish(),
  "newestRecoveryPointInArchive": z.string().nullish(),
  "recoveryPointCount": z.number().int().nullish(),
  "policyInconsistent": z.boolean().nullish(),
});

const DiskExclusionPropertiesCreate: z.ZodType = z.object({
  "diskLunList": z.array(z.number().int()).nullish(),
  "isInclusionList": z.boolean().nullish(),
});

const ExtendedPropertiesCreate: z.ZodType = z.object({
  "diskExclusionProperties": DiskExclusionPropertiesCreate.nullish(),
  "linuxVmApplicationName": z.string().nullish(),
});

const AzureIaaSClassicComputeVMProtectedItemCreate: z.ZodType = z.object({
  "protectedItemType": z.literal("Microsoft.ClassicCompute/virtualMachines"),
  "containerName": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "policyId": z.string().nullish(),
  "lastRecoveryPoint": z.string().nullish(),
  "backupSetName": z.string().nullish(),
  "createMode": z.string().nullish(),
  "deferredDeleteTimeInUTC": z.string().nullish(),
  "isScheduledForDeferredDelete": z.boolean().nullish(),
  "deferredDeleteTimeRemaining": z.string().nullish(),
  "isDeferredDeleteScheduleUpcoming": z.boolean().nullish(),
  "isRehydrate": z.boolean().nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "isArchiveEnabled": z.boolean().nullish(),
  "policyName": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
  "sourceSideScanInfo": SourceSideScanInfoCreate.nullish(),
  "protectionStatus": z.string().nullish(),
  "protectionState": z.string().nullish(),
  "healthDetails": z.array(AzureIaaSVMHealthDetailsCreate).nullish(),
  "kpisHealths": z.record(z.string(), KPIResourceHealthDetailsCreate.nullable())
    .nullish(),
  "lastBackupStatus": z.string().nullish(),
  "extendedInfo": AzureIaaSVMProtectedItemExtendedInfoCreate.nullish(),
  "extendedProperties": ExtendedPropertiesCreate.nullish(),
  "existingBasicVMProtection": z.string().nullish(),
});

const AzureIaaSVMProtectedItemCreate: z.ZodType = z.object({
  "protectedItemType": z.literal("AzureIaaSVMProtectedItem"),
  "containerName": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "policyId": z.string().nullish(),
  "lastRecoveryPoint": z.string().nullish(),
  "backupSetName": z.string().nullish(),
  "createMode": z.string().nullish(),
  "deferredDeleteTimeInUTC": z.string().nullish(),
  "isScheduledForDeferredDelete": z.boolean().nullish(),
  "deferredDeleteTimeRemaining": z.string().nullish(),
  "isDeferredDeleteScheduleUpcoming": z.boolean().nullish(),
  "isRehydrate": z.boolean().nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "isArchiveEnabled": z.boolean().nullish(),
  "policyName": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
  "sourceSideScanInfo": SourceSideScanInfoCreate.nullish(),
  "protectionStatus": z.string().nullish(),
  "protectionState": z.string().nullish(),
  "healthDetails": z.array(AzureIaaSVMHealthDetailsCreate).nullish(),
  "kpisHealths": z.record(z.string(), KPIResourceHealthDetailsCreate.nullable())
    .nullish(),
  "lastBackupStatus": z.string().nullish(),
  "extendedInfo": AzureIaaSVMProtectedItemExtendedInfoCreate.nullish(),
  "extendedProperties": ExtendedPropertiesCreate.nullish(),
  "existingBasicVMProtection": z.string().nullish(),
});

const AzureIaaSComputeVMProtectedItemCreate: z.ZodType = z.object({
  "protectedItemType": z.literal("Microsoft.Compute/virtualMachines"),
  "containerName": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "policyId": z.string().nullish(),
  "lastRecoveryPoint": z.string().nullish(),
  "backupSetName": z.string().nullish(),
  "createMode": z.string().nullish(),
  "deferredDeleteTimeInUTC": z.string().nullish(),
  "isScheduledForDeferredDelete": z.boolean().nullish(),
  "deferredDeleteTimeRemaining": z.string().nullish(),
  "isDeferredDeleteScheduleUpcoming": z.boolean().nullish(),
  "isRehydrate": z.boolean().nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "isArchiveEnabled": z.boolean().nullish(),
  "policyName": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
  "sourceSideScanInfo": SourceSideScanInfoCreate.nullish(),
  "protectionStatus": z.string().nullish(),
  "protectionState": z.string().nullish(),
  "healthDetails": z.array(AzureIaaSVMHealthDetailsCreate).nullish(),
  "kpisHealths": z.record(z.string(), KPIResourceHealthDetailsCreate.nullable())
    .nullish(),
  "lastBackupStatus": z.string().nullish(),
  "extendedInfo": AzureIaaSVMProtectedItemExtendedInfoCreate.nullish(),
  "extendedProperties": ExtendedPropertiesCreate.nullish(),
  "existingBasicVMProtection": z.string().nullish(),
});

const AzureSqlProtectedItemExtendedInfoCreate: z.ZodType = z.object({
  "oldestRecoveryPoint": z.string().nullish(),
  "recoveryPointCount": z.number().int().nullish(),
  "policyState": z.string().nullish(),
});

const AzureSqlProtectedItemCreate: z.ZodType = z.object({
  "protectedItemType": z.literal("Microsoft.Sql/servers/databases"),
  "containerName": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "policyId": z.string().nullish(),
  "lastRecoveryPoint": z.string().nullish(),
  "backupSetName": z.string().nullish(),
  "createMode": z.string().nullish(),
  "deferredDeleteTimeInUTC": z.string().nullish(),
  "isScheduledForDeferredDelete": z.boolean().nullish(),
  "deferredDeleteTimeRemaining": z.string().nullish(),
  "isDeferredDeleteScheduleUpcoming": z.boolean().nullish(),
  "isRehydrate": z.boolean().nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "isArchiveEnabled": z.boolean().nullish(),
  "policyName": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
  "sourceSideScanInfo": SourceSideScanInfoCreate.nullish(),
  "protectedItemDataId": z.string().nullish(),
  "protectionState": z.string().nullish(),
  "extendedInfo": AzureSqlProtectedItemExtendedInfoCreate.nullish(),
});

const ErrorDetailCreate: z.ZodType = z.object({});

const AzureVmWorkloadProtectedItemExtendedInfoCreate: z.ZodType = z.object({
  "oldestRecoveryPoint": z.string().nullish(),
  "oldestRecoveryPointInVault": z.string().nullish(),
  "oldestRecoveryPointInArchive": z.string().nullish(),
  "newestRecoveryPointInArchive": z.string().nullish(),
  "recoveryPointCount": z.number().int().nullish(),
  "policyState": z.string().nullish(),
  "recoveryModel": z.string().nullish(),
});

const DistributedNodesInfoCreate: z.ZodType = z.object({
  "nodeName": z.string().nullish(),
  "status": z.string().nullish(),
  "errorDetail": ErrorDetailCreate.nullish(),
  "sourceResourceId": z.string().nullish(),
});

const AzureVmWorkloadProtectedItemCreate: z.ZodType = z.object({
  "protectedItemType": z.literal("AzureVmWorkloadProtectedItem"),
  "containerName": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "policyId": z.string().nullish(),
  "lastRecoveryPoint": z.string().nullish(),
  "backupSetName": z.string().nullish(),
  "createMode": z.string().nullish(),
  "deferredDeleteTimeInUTC": z.string().nullish(),
  "isScheduledForDeferredDelete": z.boolean().nullish(),
  "deferredDeleteTimeRemaining": z.string().nullish(),
  "isDeferredDeleteScheduleUpcoming": z.boolean().nullish(),
  "isRehydrate": z.boolean().nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "isArchiveEnabled": z.boolean().nullish(),
  "policyName": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
  "sourceSideScanInfo": SourceSideScanInfoCreate.nullish(),
  "serverName": z.string().nullish(),
  "parentName": z.string().nullish(),
  "parentType": z.string().nullish(),
  "protectionState": z.string().nullish(),
  "lastBackupStatus": z.string().nullish(),
  "lastBackupTime": z.string().nullish(),
  "lastBackupErrorDetail": ErrorDetailCreate.nullish(),
  "protectedItemDataSourceId": z.string().nullish(),
  "protectedItemHealthStatus": z.string().nullish(),
  "extendedInfo": AzureVmWorkloadProtectedItemExtendedInfoCreate.nullish(),
  "kpisHealths": z.record(z.string(), KPIResourceHealthDetailsCreate.nullable())
    .nullish(),
  "nodesList": z.array(DistributedNodesInfoCreate).nullish(),
});

const AzureVmWorkloadSAPAseDatabaseProtectedItemCreate: z.ZodType = z.object({
  "protectedItemType": z.literal("AzureVmWorkloadSAPAseDatabase"),
  "containerName": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "policyId": z.string().nullish(),
  "lastRecoveryPoint": z.string().nullish(),
  "backupSetName": z.string().nullish(),
  "createMode": z.string().nullish(),
  "deferredDeleteTimeInUTC": z.string().nullish(),
  "isScheduledForDeferredDelete": z.boolean().nullish(),
  "deferredDeleteTimeRemaining": z.string().nullish(),
  "isDeferredDeleteScheduleUpcoming": z.boolean().nullish(),
  "isRehydrate": z.boolean().nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "isArchiveEnabled": z.boolean().nullish(),
  "policyName": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
  "sourceSideScanInfo": SourceSideScanInfoCreate.nullish(),
  "serverName": z.string().nullish(),
  "parentName": z.string().nullish(),
  "parentType": z.string().nullish(),
  "protectionState": z.string().nullish(),
  "lastBackupStatus": z.string().nullish(),
  "lastBackupTime": z.string().nullish(),
  "lastBackupErrorDetail": ErrorDetailCreate.nullish(),
  "protectedItemDataSourceId": z.string().nullish(),
  "protectedItemHealthStatus": z.string().nullish(),
  "extendedInfo": AzureVmWorkloadProtectedItemExtendedInfoCreate.nullish(),
  "kpisHealths": z.record(z.string(), KPIResourceHealthDetailsCreate.nullable())
    .nullish(),
  "nodesList": z.array(DistributedNodesInfoCreate).nullish(),
});

const AzureVmWorkloadSAPHanaDatabaseProtectedItemCreate: z.ZodType = z.object({
  "protectedItemType": z.literal("AzureVmWorkloadSAPHanaDatabase"),
  "containerName": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "policyId": z.string().nullish(),
  "lastRecoveryPoint": z.string().nullish(),
  "backupSetName": z.string().nullish(),
  "createMode": z.string().nullish(),
  "deferredDeleteTimeInUTC": z.string().nullish(),
  "isScheduledForDeferredDelete": z.boolean().nullish(),
  "deferredDeleteTimeRemaining": z.string().nullish(),
  "isDeferredDeleteScheduleUpcoming": z.boolean().nullish(),
  "isRehydrate": z.boolean().nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "isArchiveEnabled": z.boolean().nullish(),
  "policyName": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
  "sourceSideScanInfo": SourceSideScanInfoCreate.nullish(),
  "serverName": z.string().nullish(),
  "parentName": z.string().nullish(),
  "parentType": z.string().nullish(),
  "protectionState": z.string().nullish(),
  "lastBackupStatus": z.string().nullish(),
  "lastBackupTime": z.string().nullish(),
  "lastBackupErrorDetail": ErrorDetailCreate.nullish(),
  "protectedItemDataSourceId": z.string().nullish(),
  "protectedItemHealthStatus": z.string().nullish(),
  "extendedInfo": AzureVmWorkloadProtectedItemExtendedInfoCreate.nullish(),
  "kpisHealths": z.record(z.string(), KPIResourceHealthDetailsCreate.nullable())
    .nullish(),
  "nodesList": z.array(DistributedNodesInfoCreate).nullish(),
});

const AzureVmWorkloadSAPHanaDBInstanceProtectedItemCreate: z.ZodType = z.object(
  {
    "protectedItemType": z.literal("AzureVmWorkloadSAPHanaDBInstance"),
    "containerName": z.string().nullish(),
    "sourceResourceId": z.string().nullish(),
    "policyId": z.string().nullish(),
    "lastRecoveryPoint": z.string().nullish(),
    "backupSetName": z.string().nullish(),
    "createMode": z.string().nullish(),
    "deferredDeleteTimeInUTC": z.string().nullish(),
    "isScheduledForDeferredDelete": z.boolean().nullish(),
    "deferredDeleteTimeRemaining": z.string().nullish(),
    "isDeferredDeleteScheduleUpcoming": z.boolean().nullish(),
    "isRehydrate": z.boolean().nullish(),
    "resourceGuardOperationRequests": z.array(z.string()).nullish(),
    "isArchiveEnabled": z.boolean().nullish(),
    "policyName": z.string().nullish(),
    "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
    "sourceSideScanInfo": SourceSideScanInfoCreate.nullish(),
    "serverName": z.string().nullish(),
    "parentName": z.string().nullish(),
    "parentType": z.string().nullish(),
    "protectionState": z.string().nullish(),
    "lastBackupStatus": z.string().nullish(),
    "lastBackupTime": z.string().nullish(),
    "lastBackupErrorDetail": ErrorDetailCreate.nullish(),
    "protectedItemDataSourceId": z.string().nullish(),
    "protectedItemHealthStatus": z.string().nullish(),
    "extendedInfo": AzureVmWorkloadProtectedItemExtendedInfoCreate.nullish(),
    "kpisHealths": z.record(
      z.string(),
      KPIResourceHealthDetailsCreate.nullable(),
    ).nullish(),
    "nodesList": z.array(DistributedNodesInfoCreate).nullish(),
  },
);

const AzureVmWorkloadSQLDatabaseProtectedItemCreate: z.ZodType = z.object({
  "protectedItemType": z.literal("AzureVmWorkloadSQLDatabase"),
  "containerName": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "policyId": z.string().nullish(),
  "lastRecoveryPoint": z.string().nullish(),
  "backupSetName": z.string().nullish(),
  "createMode": z.string().nullish(),
  "deferredDeleteTimeInUTC": z.string().nullish(),
  "isScheduledForDeferredDelete": z.boolean().nullish(),
  "deferredDeleteTimeRemaining": z.string().nullish(),
  "isDeferredDeleteScheduleUpcoming": z.boolean().nullish(),
  "isRehydrate": z.boolean().nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "isArchiveEnabled": z.boolean().nullish(),
  "policyName": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
  "sourceSideScanInfo": SourceSideScanInfoCreate.nullish(),
  "serverName": z.string().nullish(),
  "parentName": z.string().nullish(),
  "parentType": z.string().nullish(),
  "protectionState": z.string().nullish(),
  "lastBackupStatus": z.string().nullish(),
  "lastBackupTime": z.string().nullish(),
  "lastBackupErrorDetail": ErrorDetailCreate.nullish(),
  "protectedItemDataSourceId": z.string().nullish(),
  "protectedItemHealthStatus": z.string().nullish(),
  "extendedInfo": AzureVmWorkloadProtectedItemExtendedInfoCreate.nullish(),
  "kpisHealths": z.record(z.string(), KPIResourceHealthDetailsCreate.nullable())
    .nullish(),
  "nodesList": z.array(DistributedNodesInfoCreate).nullish(),
  "parentProtectedItem": z.string().nullish(),
  "protectionLevel": z.string().nullish(),
});

const AzureVmWorkloadSQLInstanceProtectedItemCreate: z.ZodType = z.object({
  "protectedItemType": z.literal("AzureVmWorkloadSQLInstance"),
  "containerName": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "policyId": z.string().nullish(),
  "lastRecoveryPoint": z.string().nullish(),
  "backupSetName": z.string().nullish(),
  "createMode": z.string().nullish(),
  "deferredDeleteTimeInUTC": z.string().nullish(),
  "isScheduledForDeferredDelete": z.boolean().nullish(),
  "deferredDeleteTimeRemaining": z.string().nullish(),
  "isDeferredDeleteScheduleUpcoming": z.boolean().nullish(),
  "isRehydrate": z.boolean().nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "isArchiveEnabled": z.boolean().nullish(),
  "policyName": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
  "sourceSideScanInfo": SourceSideScanInfoCreate.nullish(),
  "serverName": z.string().nullish(),
  "parentName": z.string().nullish(),
  "parentType": z.string().nullish(),
  "protectionState": z.string().nullish(),
  "lastBackupStatus": z.string().nullish(),
  "lastBackupTime": z.string().nullish(),
  "lastBackupErrorDetail": ErrorDetailCreate.nullish(),
  "protectedItemDataSourceId": z.string().nullish(),
  "protectedItemHealthStatus": z.string().nullish(),
  "extendedInfo": AzureVmWorkloadProtectedItemExtendedInfoCreate.nullish(),
  "kpisHealths": z.record(z.string(), KPIResourceHealthDetailsCreate.nullable())
    .nullish(),
  "nodesList": z.array(DistributedNodesInfoCreate).nullish(),
  "childDatabaseNameList": z.array(z.string()).nullish(),
  "instanceProtectionReadiness": z.string().nullish(),
});

const DPMProtectedItemExtendedInfoCreate: z.ZodType = z.object({
  "protectableObjectLoadPath": z.record(z.string(), z.string().nullable())
    .nullish(),
  "protected": z.boolean().nullish(),
  "isPresentOnCloud": z.boolean().nullish(),
  "lastBackupStatus": z.string().nullish(),
  "lastRefreshedAt": z.string().nullish(),
  "oldestRecoveryPoint": z.string().nullish(),
  "recoveryPointCount": z.number().int().nullish(),
  "onPremiseOldestRecoveryPoint": z.string().nullish(),
  "onPremiseLatestRecoveryPoint": z.string().nullish(),
  "onPremiseRecoveryPointCount": z.number().int().nullish(),
  "isCollocated": z.boolean().nullish(),
  "protectionGroupName": z.string().nullish(),
  "diskStorageUsedInBytes": z.string().nullish(),
  "totalDiskStorageSizeInBytes": z.string().nullish(),
});

const DPMProtectedItemCreate: z.ZodType = z.object({
  "protectedItemType": z.literal("DPMProtectedItem"),
  "containerName": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "policyId": z.string().nullish(),
  "lastRecoveryPoint": z.string().nullish(),
  "backupSetName": z.string().nullish(),
  "createMode": z.string().nullish(),
  "deferredDeleteTimeInUTC": z.string().nullish(),
  "isScheduledForDeferredDelete": z.boolean().nullish(),
  "deferredDeleteTimeRemaining": z.string().nullish(),
  "isDeferredDeleteScheduleUpcoming": z.boolean().nullish(),
  "isRehydrate": z.boolean().nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "isArchiveEnabled": z.boolean().nullish(),
  "policyName": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
  "sourceSideScanInfo": SourceSideScanInfoCreate.nullish(),
  "friendlyName": z.string().nullish(),
  "backupEngineName": z.string().nullish(),
  "protectionState": z.string().nullish(),
  "extendedInfo": DPMProtectedItemExtendedInfoCreate.nullish(),
});

const GenericProtectedItemCreate: z.ZodType = z.object({
  "protectedItemType": z.literal("GenericProtectedItem"),
  "containerName": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "policyId": z.string().nullish(),
  "lastRecoveryPoint": z.string().nullish(),
  "backupSetName": z.string().nullish(),
  "createMode": z.string().nullish(),
  "deferredDeleteTimeInUTC": z.string().nullish(),
  "isScheduledForDeferredDelete": z.boolean().nullish(),
  "deferredDeleteTimeRemaining": z.string().nullish(),
  "isDeferredDeleteScheduleUpcoming": z.boolean().nullish(),
  "isRehydrate": z.boolean().nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "isArchiveEnabled": z.boolean().nullish(),
  "policyName": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
  "sourceSideScanInfo": SourceSideScanInfoCreate.nullish(),
  "friendlyName": z.string().nullish(),
  "policyState": z.string().nullish(),
  "protectionState": z.string().nullish(),
  "protectedItemId": z.number().int().nullish(),
  "sourceAssociations": z.record(z.string(), z.string().nullable()).nullish(),
  "fabricName": z.string().nullish(),
});

const MabFileFolderProtectedItemExtendedInfoCreate: z.ZodType = z.object({
  "lastRefreshedAt": z.string().nullish(),
  "oldestRecoveryPoint": z.string().nullish(),
  "recoveryPointCount": z.number().int().nullish(),
});

const MabFileFolderProtectedItemCreate: z.ZodType = z.object({
  "protectedItemType": z.literal("MabFileFolderProtectedItem"),
  "containerName": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "policyId": z.string().nullish(),
  "lastRecoveryPoint": z.string().nullish(),
  "backupSetName": z.string().nullish(),
  "createMode": z.string().nullish(),
  "deferredDeleteTimeInUTC": z.string().nullish(),
  "isScheduledForDeferredDelete": z.boolean().nullish(),
  "deferredDeleteTimeRemaining": z.string().nullish(),
  "isDeferredDeleteScheduleUpcoming": z.boolean().nullish(),
  "isRehydrate": z.boolean().nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "isArchiveEnabled": z.boolean().nullish(),
  "policyName": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
  "sourceSideScanInfo": SourceSideScanInfoCreate.nullish(),
  "friendlyName": z.string().nullish(),
  "computerName": z.string().nullish(),
  "lastBackupStatus": z.string().nullish(),
  "lastBackupTime": z.string().nullish(),
  "protectionState": z.string().nullish(),
  "deferredDeleteSyncTimeInUTC": z.number().int().nullish(),
  "extendedInfo": MabFileFolderProtectedItemExtendedInfoCreate.nullish(),
});

const ProtectedItemCreate: z.ZodType = z.union([
  AzureFileshareProtectedItemCreate,
  AzureIaaSClassicComputeVMProtectedItemCreate,
  AzureIaaSVMProtectedItemCreate,
  AzureIaaSComputeVMProtectedItemCreate,
  AzureSqlProtectedItemCreate,
  AzureVmWorkloadProtectedItemCreate,
  AzureVmWorkloadSAPAseDatabaseProtectedItemCreate,
  AzureVmWorkloadSAPHanaDatabaseProtectedItemCreate,
  AzureVmWorkloadSAPHanaDBInstanceProtectedItemCreate,
  AzureVmWorkloadSQLDatabaseProtectedItemCreate,
  AzureVmWorkloadSQLInstanceProtectedItemCreate,
  DPMProtectedItemCreate,
  GenericProtectedItemCreate,
  MabFileFolderProtectedItemCreate,
  z.object({
    "protectedItemType": z.string().nullish(),
    "containerName": z.string().nullish(),
    "sourceResourceId": z.string().nullish(),
    "policyId": z.string().nullish(),
    "lastRecoveryPoint": z.string().nullish(),
    "backupSetName": z.string().nullish(),
    "createMode": z.string().nullish(),
    "deferredDeleteTimeInUTC": z.string().nullish(),
    "isScheduledForDeferredDelete": z.boolean().nullish(),
    "deferredDeleteTimeRemaining": z.string().nullish(),
    "isDeferredDeleteScheduleUpcoming": z.boolean().nullish(),
    "isRehydrate": z.boolean().nullish(),
    "resourceGuardOperationRequests": z.array(z.string()).nullish(),
    "isArchiveEnabled": z.boolean().nullish(),
    "policyName": z.string().nullish(),
    "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
    "sourceSideScanInfo": SourceSideScanInfoCreate.nullish(),
  }),
]);

const BackupRequestInput = z.looseObject({
  "objectType": z.string().describe(
    "This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.",
  ),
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

const SourceSideScanInfo = z.looseObject({
  "sourceSideScanStatus": z.string().describe("Threat status of the container")
    .nullish(),
  "sourceSideScanSummary": z.string().describe(
    "Threat summary for the container",
  ).nullish(),
});

const ProtectedItem = z.looseObject({
  "protectedItemType": z.string().describe("backup item type.").nullish(),
  "backupManagementType": z.string().describe(
    "Type of backup management for the backed up item.",
  ).nullish(),
  "workloadType": z.string().describe("Type of workload this item represents.")
    .nullish(),
  "containerName": z.string().describe("Unique name of container").nullish(),
  "sourceResourceId": z.string().describe(
    "ARM ID of the resource to be backed up.",
  ).nullish(),
  "policyId": z.string().describe(
    "ID of the backup policy with which this item is backed up.",
  ).nullish(),
  "lastRecoveryPoint": z.string().describe(
    "Timestamp when the last (latest) backup copy was created for this backup item.",
  ).nullish(),
  "backupSetName": z.string().describe(
    "Name of the backup set the backup item belongs to",
  ).nullish(),
  "createMode": z.string().describe(
    "Create mode to indicate recovery of existing soft deleted data source or creation of new data source.",
  ).nullish(),
  "deferredDeleteTimeInUTC": z.string().describe(
    "Time for deferred deletion in UTC",
  ).nullish(),
  "isScheduledForDeferredDelete": z.boolean().describe(
    "Flag to identify whether the DS is scheduled for deferred delete",
  ).nullish(),
  "deferredDeleteTimeRemaining": z.string().describe(
    "Time remaining before the DS marked for deferred delete is permanently deleted",
  ).nullish(),
  "isDeferredDeleteScheduleUpcoming": z.boolean().describe(
    "Flag to identify whether the deferred deleted DS is to be purged soon",
  ).nullish(),
  "isRehydrate": z.boolean().describe(
    "Flag to identify that deferred deleted DS is to be moved into Pause state",
  ).nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuardOperationRequests on which LAC check will be performed",
  ).nullish(),
  "isArchiveEnabled": z.boolean().describe(
    "Flag to identify whether datasource is protected in archive",
  ).nullish(),
  "policyName": z.string().describe("Name of the policy used for protection")
    .nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().describe(
    "Soft delete retention period in days",
  ).nullish(),
  "sourceLocation": z.string().describe(
    "Source location of the protected item datasource.",
  ).nullish(),
  "vaultId": z.string().describe("ID of the vault which protects this item")
    .nullish(),
  "sourceSideScanInfo": SourceSideScanInfo.describe(
    "Source side threat information",
  ).nullish(),
});

const ProtectedItemResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Backed up item name whose details are to be fetched.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ProtectedItem.describe("ProtectedItemResource properties")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "eTag": z.string().describe("Optional ETag.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ProtectedItemCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "eTag": z.string().nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "vaultName": z.string().describe("Path parameter vaultName.").optional(),
  "fabricName": z.string().describe("Path parameter fabricName.").optional(),
  "containerName": z.string().describe("Path parameter containerName.")
    .optional(),
  "name": z.string().describe(
    "Name of the vault-backup-fabric-protection-container-protected-item (path parameter protectedItemName).",
  ).optional(),
  "properties": ProtectedItemInput.describe("ProtectedItemResource properties")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "eTag": z.string().describe("Optional ETag.").nullish(),
});

/** Swamp extension model for Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems. Registered at `@swamp/azure/recoveryservices/vault-backup-fabric-protection-container-protected-item`. */
export const model = {
  type:
    "@swamp/azure/recoveryservices/vault-backup-fabric-protection-container-protected-item",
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
        "Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems as last read from Azure",
      schema: ProtectedItemResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vault-backup-fabric-protection-container-protected-item, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "x-ms-authorization-auxiliary": z.string().optional(),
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
      description:
        "Provides the details of the backed up item. This is an asynchronous operation. To know the status of the operation,",
      arguments: z.object({
        "$filter": z.string().describe("OData filter options.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault-backup-fabric-protection-container-protected-item is gone.",
      arguments: z.object({
        "$filter": z.string().describe("OData filter options.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Used to disable backup of an item within a container. This is an asynchronous operation. To know the status of the",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    "trigger": {
      description:
        "Triggers backup for specified backed up item. This is an asynchronous operation. To know the status of the",
      arguments: z.object({
        "locationArg": z.string().describe("Resource location.").nullish(),
        "tagsArg": z.record(z.string(), z.string().nullable()).describe(
          "Resource tags.",
        ).nullish(),
        "eTagArg": z.string().describe("Optional ETag.").nullish(),
        "propertiesArg": BackupRequestInput.describe(
          "BackupRequestResource properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["trigger"], "trigger", args, true),
    },
    "execute": {
      description:
        "Configures source scan for a protected item. This is an asynchronous operation. To know the status of the",
      arguments: z.object({
        "sourceScanAction": z.string().describe(
          "Source scan action to perform Known values: Enable, Disable.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["execute"], "execute", args, true),
    },
    "recoveryPointsRecommendedForMoveList": {
      description:
        "Lists the recovery points recommended for move to another tier",
      arguments: z.object({
        "objectType": z.string().describe("Gets the class type.").nullish(),
        "excludedRPList": z.array(z.string()).describe(
          "List of Recovery Points excluded from Move",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryPointsRecommendedForMoveList"],
          "recoveryPointsRecommendedForMoveList",
          args,
          false,
        ),
    },
  },
};
