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

// Auto-generated extension model for @swamp/azure/dataprotection/backup-vault-backup-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataProtection/backupVaults/backupInstances.
 *
 * BackupInstance Resource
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
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupInstances/{backupInstanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupInstances/{backupInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupInstances/{backupInstanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
    "headers": [
      {
        "arg": "x-ms-authorization-auxiliary",
        "wire": "x-ms-authorization-auxiliary",
      },
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
  },
  "adhocBackup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupInstances/{backupInstanceName}/backup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "backupRuleOptions",
        "wire": "backupRuleOptions",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
  },
  "validateForModifyBackup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupInstances/{backupInstanceName}/validateForModifyBackup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "backupInstance",
        "wire": "backupInstance",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-02-01-preview",
      "2023-08-01-preview",
    ],
  },
  "triggerRehydrate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupInstances/{backupInstanceName}/rehydrate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "recoveryPointId",
        "wire": "recoveryPointId",
      },
      {
        "arg": "rehydrationPriority",
        "wire": "rehydrationPriority",
      },
      {
        "arg": "rehydrationRetentionDuration",
        "wire": "rehydrationRetentionDuration",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
  },
  "triggerRestore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupInstances/{backupInstanceName}/restore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "objectType",
        "wire": "objectType",
      },
      {
        "arg": "restoreTargetInfo",
        "wire": "restoreTargetInfo",
      },
      {
        "arg": "sourceDataStoreType",
        "wire": "sourceDataStoreType",
      },
      {
        "arg": "sourceResourceId",
        "wire": "sourceResourceId",
      },
      {
        "arg": "resourceGuardOperationRequests",
        "wire": "resourceGuardOperationRequests",
      },
      {
        "arg": "identityDetails",
        "wire": "identityDetails",
      },
      {
        "arg": "recoveryPointId",
        "wire": "recoveryPointId",
      },
      {
        "arg": "rehydrationPriority",
        "wire": "rehydrationPriority",
      },
      {
        "arg": "rehydrationRetentionDuration",
        "wire": "rehydrationRetentionDuration",
      },
      {
        "arg": "recoveryPointTime",
        "wire": "recoveryPointTime",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
    "headers": [
      {
        "arg": "x-ms-authorization-auxiliary",
        "wire": "x-ms-authorization-auxiliary",
      },
    ],
  },
  "resumeBackups": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupInstances/{backupInstanceName}/resumeBackups",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
    ],
  },
  "resumeProtection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupInstances/{backupInstanceName}/resumeProtection",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
    ],
  },
  "stopProtection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupInstances/{backupInstanceName}/stopProtection",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceGuardOperationRequests",
        "wire": "resourceGuardOperationRequests",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
    ],
    "headers": [
      {
        "arg": "x-ms-authorization-auxiliary",
        "wire": "x-ms-authorization-auxiliary",
      },
    ],
  },
  "suspendBackups": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupInstances/{backupInstanceName}/suspendBackups",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceGuardOperationRequests",
        "wire": "resourceGuardOperationRequests",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
    ],
    "headers": [
      {
        "arg": "x-ms-authorization-auxiliary",
        "wire": "x-ms-authorization-auxiliary",
      },
    ],
  },
  "syncBackupInstance": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupInstances/{backupInstanceName}/sync",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "syncType",
        "wire": "syncType",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
    ],
  },
  "validateForRestore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupInstances/{backupInstanceName}/validateRestore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "restoreRequestObject",
        "wire": "restoreRequestObject",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
  },
  "find": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupInstances/{backupInstanceName}/findRestorableTimeRanges",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "sourceDataStoreType",
        "wire": "sourceDataStoreType",
      },
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataProtection",
    "resourceType": "backupVaults/backupInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupInstances/{backupInstanceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
      "backupInstanceName": "name",
    },
    "knownApiVersions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-01",
        null,
      ],
      [
        "properties.dataSourceInfo.resourceProperties",
        "2023-05-01",
        null,
      ],
      [
        "properties.dataSourceInfo.resourceProperties.objectType",
        "2023-05-01",
        null,
      ],
      [
        "properties.dataSourceSetInfo.resourceProperties",
        "2023-05-01",
        null,
      ],
      [
        "properties.dataSourceSetInfo.resourceProperties.objectType",
        "2023-05-01",
        null,
      ],
      [
        "properties.policyInfo.policyParameters.backupDatasourceParametersList",
        "2023-01-01",
        null,
      ],
      [
        "properties.policyInfo.policyParameters.backupDatasourceParametersList[].objectType",
        "2023-01-01",
        null,
      ],
      [
        "properties.resourceGuardOperationRequests",
        "2024-04-01",
        null,
      ],
      [
        "properties.datasourceAuthCredentials",
        "2021-07-01",
        null,
      ],
      [
        "properties.datasourceAuthCredentials.objectType",
        "2021-07-01",
        null,
      ],
      [
        "properties.validationType",
        "2022-01-01",
        null,
      ],
      [
        "properties.identityDetails",
        "2023-05-01",
        null,
      ],
      [
        "properties.identityDetails.useSystemAssignedIdentity",
        "2023-05-01",
        null,
      ],
      [
        "properties.identityDetails.userAssignedIdentityArmUrl",
        "2023-05-01",
        null,
      ],
      [
        "tags",
        "2022-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BaseResourcePropertiesInput: z.ZodType = z.looseObject({
  "objectType": z.string().describe(
    "Type of the specific object - used for deserializing Known values: DefaultResourceProperties.",
  ),
});

const DatasourceInput: z.ZodType = z.object({
  "datasourceType": z.string().describe("DatasourceType of the resource.")
    .nullish(),
  "objectType": z.string().describe(
    "Type of Datasource object, used to initialize the right inherited type",
  ).nullish(),
  "resourceID": z.string().describe(
    "Full ARM ID of the resource. For azure resources, this is ARM ID. For non azure resources, this will be the ID created by backup service via Fabric/Vault.",
  ),
  "resourceLocation": z.string().describe("Location of datasource.").nullish(),
  "resourceName": z.string().describe(
    "Unique identifier of the resource in the context of parent.",
  ).nullish(),
  "resourceType": z.string().describe("Resource Type of Datasource.").nullish(),
  "resourceUri": z.string().describe("Uri of the resource.").nullish(),
  "resourceProperties": BaseResourcePropertiesInput.describe(
    "Properties specific to data source",
  ).nullish(),
});

const DatasourceSetInput: z.ZodType = z.object({
  "datasourceType": z.string().describe("DatasourceType of the resource.")
    .nullish(),
  "objectType": z.string().describe(
    "Type of Datasource object, used to initialize the right inherited type",
  ).nullish(),
  "resourceID": z.string().describe(
    "Full ARM ID of the resource. For azure resources, this is ARM ID. For non azure resources, this will be the ID created by backup service via Fabric/Vault.",
  ),
  "resourceLocation": z.string().describe("Location of datasource.").nullish(),
  "resourceName": z.string().describe(
    "Unique identifier of the resource in the context of parent.",
  ).nullish(),
  "resourceType": z.string().describe("Resource Type of Datasource.").nullish(),
  "resourceUri": z.string().describe("Uri of the resource.").nullish(),
  "resourceProperties": BaseResourcePropertiesInput.describe(
    "Properties specific to data source set",
  ).nullish(),
});

const DataStoreParametersInput: z.ZodType = z.looseObject({
  "objectType": z.string().describe(
    "Type of the specific object - used for deserializing",
  ),
  "dataStoreType": z.string().describe(
    "type of datastore; Operational/Vault/Archive Known values: OperationalStore, VaultStore, ArchiveStore.",
  ),
});

const BackupDatasourceParametersInput: z.ZodType = z.looseObject({
  "objectType": z.string().describe(
    "Type of the specific object - used for deserializing",
  ),
});

const PolicyParametersInput: z.ZodType = z.object({
  "dataStoreParametersList": z.array(DataStoreParametersInput).describe(
    "Gets or sets the DataStore Parameters",
  ).nullish(),
  "backupDatasourceParametersList": z.array(BackupDatasourceParametersInput)
    .describe("Gets or sets the Backup Data Source Parameters").nullish(),
});

const PolicyInfoInput: z.ZodType = z.object({
  "policyId": z.string(),
  "policyParameters": PolicyParametersInput.describe(
    "Policy parameters for the backup instance",
  ).nullish(),
});

const AuthCredentialsInput: z.ZodType = z.looseObject({
  "objectType": z.string().describe(
    "Type of the specific object - used for deserializing",
  ),
});

const IdentityDetailsInput: z.ZodType = z.object({
  "useSystemAssignedIdentity": z.boolean().describe(
    "Specifies if the BI is protected by System Identity.",
  ).nullish(),
  "userAssignedIdentityArmUrl": z.string().describe(
    "ARM URL for User Assigned Identity.",
  ).nullish(),
});

const BackupInstanceInput: z.ZodType = z.object({
  "friendlyName": z.string().describe(
    "Gets or sets the Backup Instance friendly name.",
  ).nullish(),
  "dataSourceInfo": DatasourceInput.describe(
    "Gets or sets the data source information.",
  ),
  "dataSourceSetInfo": DatasourceSetInput.describe(
    "Gets or sets the data source set information.",
  ).nullish(),
  "policyInfo": PolicyInfoInput.describe(
    "Gets or sets the policy information.",
  ),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuardOperationRequests on which LAC check will be performed",
  ).nullish(),
  "datasourceAuthCredentials": AuthCredentialsInput.describe(
    "Credentials to use to authenticate with data source provider.",
  ).nullish(),
  "validationType": z.string().describe(
    "Specifies the type of validation. In case of DeepValidation, all validations from /validateForBackup API will run again. Known values: ShallowValidation, DeepValidation.",
  ).nullish(),
  "identityDetails": IdentityDetailsInput.describe(
    "Contains information of the Identity Details for the BI.\nIf it is null, default will be considered as System Assigned.",
  ).nullish(),
  "objectType": z.string(),
});

const DefaultResourcePropertiesCreate: z.ZodType = z.object({
  "objectType": z.literal("DefaultResourceProperties"),
});

const BaseResourcePropertiesCreate: z.ZodType = z.union([
  DefaultResourcePropertiesCreate,
  z.object({
    "objectType": z.string().nullish(),
  }),
]);

const DatasourceCreate: z.ZodType = z.object({
  "datasourceType": z.string().nullish(),
  "objectType": z.string().nullish(),
  "resourceID": z.string().nullish(),
  "resourceLocation": z.string().nullish(),
  "resourceName": z.string().nullish(),
  "resourceType": z.string().nullish(),
  "resourceUri": z.string().nullish(),
  "resourceProperties": BaseResourcePropertiesCreate.nullish(),
});

const DatasourceSetCreate: z.ZodType = z.object({
  "datasourceType": z.string().nullish(),
  "objectType": z.string().nullish(),
  "resourceID": z.string().nullish(),
  "resourceLocation": z.string().nullish(),
  "resourceName": z.string().nullish(),
  "resourceType": z.string().nullish(),
  "resourceUri": z.string().nullish(),
  "resourceProperties": BaseResourcePropertiesCreate.nullish(),
});

const AzureOperationalStoreParametersCreate: z.ZodType = z.object({
  "objectType": z.literal("AzureOperationalStoreParameters"),
  "dataStoreType": z.string().nullish(),
  "resourceGroupId": z.string().nullish(),
});

const DataStoreParametersCreate: z.ZodType = z.union([
  AzureOperationalStoreParametersCreate,
  z.object({
    "objectType": z.string().nullish(),
    "dataStoreType": z.string().nullish(),
  }),
]);

const NamespacedNameResourceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "namespace": z.string().nullish(),
});

const KubernetesClusterBackupDatasourceParametersCreate: z.ZodType = z.object({
  "objectType": z.literal("KubernetesClusterBackupDatasourceParameters"),
  "snapshotVolumes": z.boolean().nullish(),
  "includedVolumeTypes": z.array(z.string()).nullish(),
  "includeClusterScopeResources": z.boolean().nullish(),
  "includedNamespaces": z.array(z.string()).nullish(),
  "excludedNamespaces": z.array(z.string()).nullish(),
  "includedResourceTypes": z.array(z.string()).nullish(),
  "excludedResourceTypes": z.array(z.string()).nullish(),
  "labelSelectors": z.array(z.string()).nullish(),
  "backupHookReferences": z.array(NamespacedNameResourceCreate).nullish(),
});

const BlobBackupDatasourceParametersCreate: z.ZodType = z.object({
  "objectType": z.literal("BlobBackupDatasourceParameters"),
  "containersList": z.array(z.string()).nullish(),
});

const BlobBackupAutoProtectionRuleCreate: z.ZodType = z.object({
  "objectType": z.string().nullish(),
  "mode": z.string().nullish(),
  "type": z.string().nullish(),
  "pattern": z.string().nullish(),
});

const BlobBackupRuleBasedAutoProtectionSettingsCreate: z.ZodType = z.object({
  "objectType": z.literal("BlobBackupRuleBasedAutoProtectionSettings")
    .nullish(),
  "enabled": z.boolean().nullish(),
  "rules": z.array(BlobBackupAutoProtectionRuleCreate).nullish(),
});

const BlobBackupDatasourceParametersForAutoProtectionCreate: z.ZodType = z
  .object({
    "objectType": z.literal("BlobBackupDatasourceParametersForAutoProtection"),
    "autoProtectionSettings": BlobBackupRuleBasedAutoProtectionSettingsCreate
      .nullish(),
  });

const AdlsBlobBackupDatasourceParametersCreate: z.ZodType = z.object({
  "objectType": z.literal("AdlsBlobBackupDatasourceParameters"),
  "containersList": z.array(z.string()).nullish(),
});

const AdlsBlobBackupDatasourceParametersForAutoProtectionCreate: z.ZodType = z
  .object({
    "objectType": z.literal(
      "AdlsBlobBackupDatasourceParametersForAutoProtection",
    ),
    "autoProtectionSettings": BlobBackupRuleBasedAutoProtectionSettingsCreate
      .nullish(),
  });

const PostgreSqlFlexibleServerBackupDatasourceParametersCreate: z.ZodType = z
  .object({
    "objectType": z.literal(
      "PostgreSqlFlexibleServerBackupDatasourceParameters",
    ),
    "backupSolutionType": z.string().nullish(),
  });

const GenericBackupDatasourceParametersCreate: z.ZodType = z.object({
  "objectType": z.literal("GenericBackupDatasourceParameters"),
  "resourceSelectors": z.array(z.string()).nullish(),
});

const BackupDatasourceParametersCreate: z.ZodType = z.union([
  KubernetesClusterBackupDatasourceParametersCreate,
  BlobBackupDatasourceParametersCreate,
  BlobBackupDatasourceParametersForAutoProtectionCreate,
  AdlsBlobBackupDatasourceParametersCreate,
  AdlsBlobBackupDatasourceParametersForAutoProtectionCreate,
  PostgreSqlFlexibleServerBackupDatasourceParametersCreate,
  GenericBackupDatasourceParametersCreate,
  z.object({
    "objectType": z.string().nullish(),
  }),
]);

const PolicyParametersCreate: z.ZodType = z.object({
  "dataStoreParametersList": z.array(DataStoreParametersCreate).nullish(),
  "backupDatasourceParametersList": z.array(BackupDatasourceParametersCreate)
    .nullish(),
});

const PolicyInfoCreate: z.ZodType = z.object({
  "policyId": z.string().nullish(),
  "policyParameters": PolicyParametersCreate.nullish(),
});

const SecretStoreResourceCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
  "secretStoreType": z.string().nullish(),
  "value": z.string().nullish(),
});

const SecretStoreBasedAuthCredentialsCreate: z.ZodType = z.object({
  "objectType": z.literal("SecretStoreBasedAuthCredentials"),
  "secretStoreResource": SecretStoreResourceCreate.nullish(),
});

const AuthCredentialsCreate: z.ZodType = z.union([
  SecretStoreBasedAuthCredentialsCreate,
  z.object({
    "objectType": z.string().nullish(),
  }),
]);

const IdentityDetailsCreate: z.ZodType = z.object({
  "useSystemAssignedIdentity": z.boolean().nullish(),
  "userAssignedIdentityArmUrl": z.string().nullish(),
});

const BackupInstanceCreate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "dataSourceInfo": DatasourceCreate.nullish(),
  "dataSourceSetInfo": DatasourceSetCreate.nullish(),
  "policyInfo": PolicyInfoCreate.nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "datasourceAuthCredentials": AuthCredentialsCreate.nullish(),
  "validationType": z.string().nullish(),
  "identityDetails": IdentityDetailsCreate.nullish(),
  "objectType": z.string().nullish(),
});

const AdhocBackupTriggerOptionInput: z.ZodType = z.object({
  "retentionTagOverride": z.string().nullish(),
});

const AdHocBackupRuleOptionsInput: z.ZodType = z.object({
  "ruleName": z.string(),
  "triggerOption": AdhocBackupTriggerOptionInput.describe(
    "Adhoc backup trigger option",
  ),
});

const RestoreTargetInfoBaseInput: z.ZodType = z.looseObject({
  "objectType": z.string().describe(
    "Type of Datasource object, used to initialize the right inherited type",
  ),
  "recoveryOption": z.string().describe(
    "Recovery Option Known values: FailIfExists.",
  ),
  "restoreLocation": z.string().describe("Target Restore region").nullish(),
});

const AzureBackupRestoreRequestInput: z.ZodType = z.looseObject({
  "objectType": z.string(),
  "restoreTargetInfo": RestoreTargetInfoBaseInput.describe(
    "Gets or sets the restore target information.",
  ),
  "sourceDataStoreType": z.string().describe(
    "Gets or sets the type of the source data store. Known values: ArchiveStore, SnapshotStore, OperationalStore, VaultStore.",
  ),
  "sourceResourceId": z.string().describe(
    "Fully qualified Azure Resource Manager ID of the datasource which is being recovered.",
  ).nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuardOperationRequests on which LAC check will be performed",
  ).nullish(),
  "identityDetails": IdentityDetailsInput.describe(
    "Contains information of the Identity Details for the BI.\nIf it is null, default will be considered as System Assigned.",
  ).nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const BaseResourceProperties: z.ZodType = z.looseObject({
  "objectType": z.string().describe(
    "Type of the specific object - used for deserializing",
  ).nullish(),
});

const Datasource: z.ZodType = z.looseObject({
  "datasourceType": z.string().describe("DatasourceType of the resource.")
    .nullish(),
  "objectType": z.string().describe(
    "Type of Datasource object, used to initialize the right inherited type",
  ).nullish(),
  "resourceID": z.string().describe(
    "Full ARM ID of the resource. For azure resources, this is ARM ID. For non azure resources, this will be the ID created by backup service via Fabric/Vault.",
  ).nullish(),
  "resourceLocation": z.string().describe("Location of datasource.").nullish(),
  "resourceName": z.string().describe(
    "Unique identifier of the resource in the context of parent.",
  ).nullish(),
  "resourceType": z.string().describe("Resource Type of Datasource.").nullish(),
  "resourceUri": z.string().describe("Uri of the resource.").nullish(),
  "resourceProperties": BaseResourceProperties.describe(
    "Properties specific to data source",
  ).nullish(),
});

const DatasourceSet: z.ZodType = z.looseObject({
  "datasourceType": z.string().describe("DatasourceType of the resource.")
    .nullish(),
  "objectType": z.string().describe(
    "Type of Datasource object, used to initialize the right inherited type",
  ).nullish(),
  "resourceID": z.string().describe(
    "Full ARM ID of the resource. For azure resources, this is ARM ID. For non azure resources, this will be the ID created by backup service via Fabric/Vault.",
  ).nullish(),
  "resourceLocation": z.string().describe("Location of datasource.").nullish(),
  "resourceName": z.string().describe(
    "Unique identifier of the resource in the context of parent.",
  ).nullish(),
  "resourceType": z.string().describe("Resource Type of Datasource.").nullish(),
  "resourceUri": z.string().describe("Uri of the resource.").nullish(),
  "resourceProperties": BaseResourceProperties.describe(
    "Properties specific to data source set",
  ).nullish(),
});

const DataStoreParameters: z.ZodType = z.looseObject({
  "objectType": z.string().describe(
    "Type of the specific object - used for deserializing",
  ).nullish(),
  "dataStoreType": z.string().describe(
    "type of datastore; Operational/Vault/Archive",
  ).nullish(),
});

const BackupDatasourceParameters: z.ZodType = z.looseObject({
  "objectType": z.string().describe(
    "Type of the specific object - used for deserializing",
  ).nullish(),
});

const PolicyParameters: z.ZodType = z.looseObject({
  "dataStoreParametersList": z.array(DataStoreParameters).describe(
    "Gets or sets the DataStore Parameters",
  ).nullish(),
  "backupDatasourceParametersList": z.array(BackupDatasourceParameters)
    .describe("Gets or sets the Backup Data Source Parameters").nullish(),
});

const PolicyInfo: z.ZodType = z.looseObject({
  "policyId": z.string().nullish(),
  "policyVersion": z.string().nullish(),
  "policyParameters": PolicyParameters.describe(
    "Policy parameters for the backup instance",
  ).nullish(),
});

const InnerError: z.ZodType = z.looseObject({
  "additionalInfo": z.record(z.string(), z.string().nullable()).describe(
    "Any Key value pairs that can be provided to the client for additional  verbose information.",
  ).nullish(),
  "code": z.string().describe("Unique code for this error").nullish(),
  "embeddedInnerError": z.lazy(() => InnerError).describe(
    "Child Inner Error, to allow Nesting.",
  ).nullish(),
});

const UserFacingError: z.ZodType = z.looseObject({
  "code": z.string().describe("Unique code for this error").nullish(),
  "details": z.array(z.lazy(() => UserFacingError)).describe(
    "Additional related Errors",
  ).nullish(),
  "innerError": InnerError.describe("Inner Error").nullish(),
  "isRetryable": z.boolean().describe(
    "Whether the operation will be retryable or not",
  ).nullish(),
  "isUserError": z.boolean().describe(
    "Whether the operation is due to a user error or service error",
  ).nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "Any key value pairs that can be injected inside error object",
  ).nullish(),
  "message": z.string().nullish(),
  "recommendedAction": z.array(z.string()).describe(
    "RecommendedAction � localized.",
  ).nullish(),
  "target": z.string().describe("Target of the error.").nullish(),
});

const ProtectionStatusDetails: z.ZodType = z.looseObject({
  "errorDetails": UserFacingError.describe(
    "Specifies the protection status error of the resource",
  ).nullish(),
  "status": z.string().describe(
    "Specifies the protection status of the resource",
  ).nullish(),
});

const AuthCredentials: z.ZodType = z.looseObject({
  "objectType": z.string().describe(
    "Type of the specific object - used for deserializing",
  ).nullish(),
});

const IdentityDetails: z.ZodType = z.looseObject({
  "useSystemAssignedIdentity": z.boolean().describe(
    "Specifies if the BI is protected by System Identity.",
  ).nullish(),
  "userAssignedIdentityArmUrl": z.string().describe(
    "ARM URL for User Assigned Identity.",
  ).nullish(),
});

const BackupInstance: z.ZodType = z.looseObject({
  "friendlyName": z.string().describe(
    "Gets or sets the Backup Instance friendly name.",
  ).nullish(),
  "dataSourceInfo": Datasource.describe(
    "Gets or sets the data source information.",
  ).nullish(),
  "dataSourceSetInfo": DatasourceSet.describe(
    "Gets or sets the data source set information.",
  ).nullish(),
  "policyInfo": PolicyInfo.describe("Gets or sets the policy information.")
    .nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuardOperationRequests on which LAC check will be performed",
  ).nullish(),
  "protectionStatus": ProtectionStatusDetails.describe(
    "Specifies the protection status of the resource",
  ).nullish(),
  "currentProtectionState": z.string().describe(
    "Specifies the current protection state of the resource",
  ).nullish(),
  "protectionErrorDetails": UserFacingError.describe(
    "Specifies the protection error of the resource",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Specifies the provisioning state of the resource i.e. provisioning/updating/Succeeded/Failed",
  ).nullish(),
  "datasourceAuthCredentials": AuthCredentials.describe(
    "Credentials to use to authenticate with data source provider.",
  ).nullish(),
  "validationType": z.string().describe(
    "Specifies the type of validation. In case of DeepValidation, all validations from /validateForBackup API will run again.",
  ).nullish(),
  "identityDetails": IdentityDetails.describe(
    "Contains information of the Identity Details for the BI.\nIf it is null, default will be considered as System Assigned.",
  ).nullish(),
  "objectType": z.string().nullish(),
});

const BackupInstanceResource: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the backup instance.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BackupInstance.describe("BackupInstanceResource properties")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Proxy Resource tags.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BackupInstanceCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "name": z.string().describe(
    "Name of the backup-vault-backup-instance (path parameter backupInstanceName).",
  ).optional(),
  "properties": BackupInstanceInput.describe(
    "BackupInstanceResource properties",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Proxy Resource tags.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataProtection/backupVaults/backupInstances. Registered at `@swamp/azure/dataprotection/backup-vault-backup-instance`. */
export const model = {
  type: "@swamp/azure/dataprotection/backup-vault-backup-instance",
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
        "Microsoft.DataProtection/backupVaults/backupInstances as last read from Azure",
      schema: BackupInstanceResource,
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
        "A backup-vault-backup-instance found by list, named from its ARM ID",
      schema: BackupInstanceResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the backup-vault-backup-instance, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a backup instance with name in a backup vault",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the backup-vault-backup-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a backup instance in a backup vault",
      arguments: z.object({
        "x-ms-authorization-auxiliary": z.string().optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List backup-vault-backup-instance resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "adhocBackup": {
      description: "Trigger adhoc backup",
      arguments: z.object({
        "backupRuleOptions": AdHocBackupRuleOptionsInput.describe(
          "Name for the Rule of the Policy which needs to be applied for this backup",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["adhocBackup"],
          "adhocBackup",
          args,
          true,
        ),
    },
    "validateForModifyBackup": {
      description:
        "Validate whether update for backup instance will be successful or not",
      arguments: z.object({
        "backupInstance": BackupInstanceInput.describe("Backup Instance")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateForModifyBackup"],
          "validateForModifyBackup",
          args,
          true,
        ),
    },
    "triggerRehydrate": {
      description: "rehydrate recovery point for restore for a BackupInstance",
      arguments: z.object({
        "recoveryPointId": z.string().describe(
          "Id of the recovery point to be recovered",
        ).nullish(),
        "rehydrationPriority": z.string().describe(
          "Priority to be used for rehydration. Values High or Standard Known values: Invalid, High, Standard.",
        ).nullish(),
        "rehydrationRetentionDuration": z.string().describe(
          "Retention duration in ISO 8601 format i.e P10D .",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["triggerRehydrate"],
          "triggerRehydrate",
          args,
          true,
        ),
    },
    "triggerRestore": {
      description: "Triggers restore for a BackupInstance",
      arguments: z.object({
        "x-ms-authorization-auxiliary": z.string().optional(),
        "objectType": z.union([
          z.string(),
          z.literal("AzureBackupRecoveryPointBasedRestoreRequest"),
          z.literal("AzureBackupRestoreWithRehydrationRequest"),
          z.literal("AzureBackupRecoveryTimeBasedRestoreRequest"),
        ]).nullish(),
        "restoreTargetInfo": RestoreTargetInfoBaseInput.describe(
          "Gets or sets the restore target information.",
        ).nullish(),
        "sourceDataStoreType": z.string().describe(
          "Gets or sets the type of the source data store. Known values: ArchiveStore, SnapshotStore, OperationalStore, VaultStore.",
        ).nullish(),
        "sourceResourceId": z.string().describe(
          "Fully qualified Azure Resource Manager ID of the datasource which is being recovered.",
        ).nullish(),
        "resourceGuardOperationRequests": z.array(z.string()).describe(
          "ResourceGuardOperationRequests on which LAC check will be performed",
        ).nullish(),
        "identityDetails": IdentityDetailsInput.describe(
          "Contains information of the Identity Details for the BI.\nIf it is null, default will be considered as System Assigned.",
        ).nullish(),
        "recoveryPointId": z.string().nullish(),
        "rehydrationPriority": z.string().describe(
          "Priority to be used for rehydration. Values High or Standard Known values: Invalid, High, Standard.",
        ).nullish(),
        "rehydrationRetentionDuration": z.string().describe(
          "Retention duration in ISO 8601 format i.e P10D .",
        ).nullish(),
        "recoveryPointTime": z.string().describe(
          "The recovery time in ISO 8601 format example - 2020-08-14T17:30:00.0000000Z.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["triggerRestore"],
          "triggerRestore",
          args,
          true,
        ),
    },
    "resumeBackups": {
      description: "This operation will resume backups for backup instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resumeBackups"],
          "resumeBackups",
          args,
          true,
        ),
    },
    "resumeProtection": {
      description:
        "This operation will resume protection for a stopped backup instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resumeProtection"],
          "resumeProtection",
          args,
          true,
        ),
    },
    "stopProtection": {
      description:
        "This operation will stop protection of a backup instance and data will be held forever",
      arguments: z.object({
        "x-ms-authorization-auxiliary": z.string().optional(),
        "resourceGuardOperationRequests": z.array(z.string()).describe(
          "ResourceGuardOperationRequests on which LAC check will be performed",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopProtection"],
          "stopProtection",
          args,
          true,
        ),
    },
    "suspendBackups": {
      description:
        "This operation will stop backup for a backup instance and retains the backup data as per the policy (except latest Recovery point, which will be retained forever)",
      arguments: z.object({
        "x-ms-authorization-auxiliary": z.string().optional(),
        "resourceGuardOperationRequests": z.array(z.string()).describe(
          "ResourceGuardOperationRequests on which LAC check will be performed",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["suspendBackups"],
          "suspendBackups",
          args,
          true,
        ),
    },
    "syncBackupInstance": {
      description: "Sync backup instance again in case of failure",
      arguments: z.object({
        "syncType": z.string().describe(
          "Field indicating sync type e.g. to sync only in case of failure or in all cases Known values: Default, ForceResync.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["syncBackupInstance"],
          "syncBackupInstance",
          args,
          true,
        ),
    },
    "validateForRestore": {
      description: "Validates if Restore can be triggered for a DataSource",
      arguments: z.object({
        "restoreRequestObject": AzureBackupRestoreRequestInput.describe(
          "Gets or sets the restore request object.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateForRestore"],
          "validateForRestore",
          args,
          true,
        ),
    },
    "find": {
      description: "find",
      arguments: z.object({
        "sourceDataStoreType": z.string().describe(
          "Gets or sets the type of the source data store. Known values: OperationalStore, VaultStore, ArchiveStore.",
        ).nullish(),
        "startTime": z.string().describe(
          "Start time for the List Restore Ranges request. ISO 8601 format.",
        ).nullish(),
        "endTime": z.string().describe(
          "End time for the List Restore Ranges request. ISO 8601 format.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["find"], "find", args, true),
    },
  },
};
