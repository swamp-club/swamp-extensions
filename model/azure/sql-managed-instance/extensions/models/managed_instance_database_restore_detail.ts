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

// Auto-generated extension model for @swamp/azure/sql-managed-instance/managed-instance-database-restore-detail
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/managedInstances/databases/restoreDetails.
 *
 * A managed database restore details.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/restoreDetails/{restoreDetailsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2018-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "managedInstances/databases/restoreDetails",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/restoreDetails/{restoreDetailsName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "managedInstanceName": "managedInstanceName",
      "databaseName": "databaseName",
      "restoreDetailsName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2018-06-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const ManagedDatabaseRestoreDetailsBackupSetProperties = z.looseObject({
  "status": z.string().describe("Backup set status.").nullish(),
  "firstStripeName": z.string().describe("First stripe name.").nullish(),
  "numberOfStripes": z.number().int().describe("Number of stripes.").nullish(),
  "backupSizeMB": z.number().int().describe("Backup size.").nullish(),
  "restoreStartedTimestampUtc": z.string().describe("Last restored file time.")
    .nullish(),
  "restoreFinishedTimestampUtc": z.string().describe("Last restored file time.")
    .nullish(),
});

const ManagedDatabaseRestoreDetailsUnrestorableFileProperties = z.looseObject({
  "name": z.string().describe("File name.").nullish(),
});

const ManagedDatabaseRestoreDetailsProperties = z.looseObject({
  "type": z.string().describe("Restore type.").nullish(),
  "status": z.string().describe("Restore status.").nullish(),
  "blockReason": z.string().describe(
    "The reason why restore is in Blocked state.",
  ).nullish(),
  "lastUploadedFileName": z.string().describe("Last uploaded file name.")
    .nullish(),
  "lastUploadedFileTime": z.string().describe("Last uploaded file time.")
    .nullish(),
  "lastRestoredFileName": z.string().describe("Last restored file name.")
    .nullish(),
  "lastRestoredFileTime": z.string().describe("Last restored file time.")
    .nullish(),
  "percentCompleted": z.number().int().describe("Percent completed.").nullish(),
  "currentRestoredSizeMB": z.number().int().describe(
    "Current restored size MB.",
  ).nullish(),
  "currentRestorePlanSizeMB": z.number().int().describe(
    "Current restore plan size MB.",
  ).nullish(),
  "currentBackupType": z.string().describe("Current backup type.").nullish(),
  "currentRestoringFileName": z.string().describe(
    "Current restoring file name.",
  ).nullish(),
  "numberOfFilesDetected": z.number().int().describe(
    "Number of files detected.",
  ).nullish(),
  "numberOfFilesQueued": z.number().int().describe("Number of files queued.")
    .nullish(),
  "numberOfFilesSkipped": z.number().int().describe("Number of files skipped.")
    .nullish(),
  "numberOfFilesRestoring": z.number().int().describe(
    "Number of files restoring.",
  ).nullish(),
  "numberOfFilesRestored": z.number().int().describe(
    "Number of files restored.",
  ).nullish(),
  "numberOfFilesUnrestorable": z.number().int().describe(
    "Number of files unrestorable.",
  ).nullish(),
  "fullBackupSets": z.array(ManagedDatabaseRestoreDetailsBackupSetProperties)
    .describe("Full backup sets.").nullish(),
  "diffBackupSets": z.array(ManagedDatabaseRestoreDetailsBackupSetProperties)
    .describe("Diff backup sets.").nullish(),
  "logBackupSets": z.array(ManagedDatabaseRestoreDetailsBackupSetProperties)
    .describe("Log backup sets.").nullish(),
  "unrestorableFiles": z.array(
    ManagedDatabaseRestoreDetailsUnrestorableFileProperties,
  ).describe("Unrestorable files.").nullish(),
});

const ManagedDatabaseRestoreDetailsResult = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the restore details to retrieve.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ManagedDatabaseRestoreDetailsProperties.describe(
    "Resource properties.",
  ).nullish(),
});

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
  "managedInstanceName": z.string().describe(
    "Path parameter managedInstanceName.",
  ).optional(),
  "databaseName": z.string().describe("Path parameter databaseName.")
    .optional(),
  "name": z.string().describe(
    "Name of the managed-instance-database-restore-detail (path parameter restoreDetailsName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Sql/managedInstances/databases/restoreDetails. Registered at `@swamp/azure/sql-managed-instance/managed-instance-database-restore-detail`. */
export const model = {
  type:
    "@swamp/azure/sql-managed-instance/managed-instance-database-restore-detail",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Sql/managedInstances/databases/restoreDetails as last read from Azure",
      schema: ManagedDatabaseRestoreDetailsResult,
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
    get: {
      description: "Gets managed database restore details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-instance-database-restore-detail is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
