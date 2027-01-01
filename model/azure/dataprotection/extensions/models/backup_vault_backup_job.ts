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

// Auto-generated extension model for @swamp/azure/dataprotection/backup-vault-backup-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataProtection/backupVaults/backupJobs.
 *
 * AzureBackup Job Resource Class
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupJobs/{jobId}",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupJobs",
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
  "generateProgressUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupJobs/{jobId}/generateProgressUrl",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-08-01-preview",
    ],
  },
  "triggerCancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupJobs/{jobId}/triggerCancel",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-02-01-preview",
      "2023-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataProtection",
    "resourceType": "backupVaults/backupJobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupJobs/{jobId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
      "jobId": "name",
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
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const RestoreJobRecoveryPointDetails: z.ZodType = z.looseObject({
  "recoveryPointID": z.string().nullish(),
  "recoveryPointTime": z.string().nullish(),
});

const JobSubTask: z.ZodType = z.looseObject({
  "additionalDetails": z.record(z.string(), z.string().nullable()).describe(
    "Additional details of Sub Tasks",
  ).nullish(),
  "taskId": z.number().int().describe("Task Id of the Sub Task").nullish(),
  "taskName": z.string().describe("Name of the Sub Task").nullish(),
  "taskProgress": z.string().describe("Progress of the Sub Task").nullish(),
  "taskStatus": z.string().describe("Status of the Sub Task").nullish(),
});

const UserFacingWarningDetail: z.ZodType = z.looseObject({
  "resourceName": z.string().describe(
    "Name of resource for which warning is raised.",
  ).nullish(),
  "warning": UserFacingError.describe("Error details for the warning.")
    .nullish(),
});

const JobExtendedInfo: z.ZodType = z.looseObject({
  "additionalDetails": z.record(z.string(), z.string().nullable()).describe(
    "Job's Additional Details",
  ).nullish(),
  "backupInstanceState": z.string().describe("State of the Backup Instance")
    .nullish(),
  "dataTransferredInBytes": z.number().describe("Number of bytes transferred")
    .nullish(),
  "recoveryDestination": z.string().describe(
    "Destination where restore is done",
  ).nullish(),
  "sourceRecoverPoint": RestoreJobRecoveryPointDetails.describe(
    "Details of the Source Recovery Point",
  ).nullish(),
  "subTasks": z.array(JobSubTask).describe("List of Sub Tasks of the job")
    .nullish(),
  "targetRecoverPoint": RestoreJobRecoveryPointDetails.describe(
    "Details of the Target Recovery Point",
  ).nullish(),
  "warningDetails": z.array(UserFacingWarningDetail).describe(
    "A List, detailing the warnings related to the job",
  ).nullish(),
});

const AzureBackupJob: z.ZodType = z.looseObject({
  "activityID": z.string().describe("Job Activity Id").nullish(),
  "backupInstanceFriendlyName": z.string().describe(
    "Name of the Backup Instance",
  ).nullish(),
  "backupInstanceId": z.string().describe("ARM ID of the Backup Instance")
    .nullish(),
  "dataSourceId": z.string().describe("ARM ID of the DataSource").nullish(),
  "dataSourceLocation": z.string().describe("Location of the DataSource")
    .nullish(),
  "dataSourceName": z.string().describe("User Friendly Name of the DataSource")
    .nullish(),
  "dataSourceSetName": z.string().describe(
    "Data Source Set Name of the DataSource",
  ).nullish(),
  "dataSourceType": z.string().describe("Type of DataSource").nullish(),
  "duration": z.string().describe("Total run time of the job. ISO 8601 format.")
    .nullish(),
  "endTime": z.string().describe("EndTime of the job(in UTC)").nullish(),
  "errorDetails": z.array(UserFacingError).describe(
    "A List, detailing the errors related to the job",
  ).nullish(),
  "extendedInfo": JobExtendedInfo.describe("Extended Information about the job")
    .nullish(),
  "isUserTriggered": z.boolean().describe(
    "Indicated that whether the job is adhoc(true) or scheduled(false)",
  ).nullish(),
  "operation": z.string().describe(
    "It indicates the type of Job i.e. Backup:full/log/diff ;Restore:ALR/OLR; Tiering:Backup/Archive ; Management:ConfigureProtection/UnConfigure",
  ).nullish(),
  "operationCategory": z.string().describe(
    "It indicates the type of Job i.e. Backup/Restore/Tiering/Management",
  ).nullish(),
  "policyId": z.string().describe("ARM ID of the policy").nullish(),
  "policyName": z.string().describe("Name of the policy").nullish(),
  "progressEnabled": z.boolean().describe(
    "Indicated whether progress is enabled for the job",
  ).nullish(),
  "progressUrl": z.string().describe("Url which contains job's progress")
    .nullish(),
  "rehydrationPriority": z.string().describe(
    "Priority to be used for rehydration",
  ).nullish(),
  "restoreType": z.string().describe(
    "It indicates the sub type of operation i.e. in case of Restore it can be ALR/OLR",
  ).nullish(),
  "sourceResourceGroup": z.string().describe(
    "Resource Group Name of the Datasource",
  ).nullish(),
  "sourceSubscriptionID": z.string().describe(
    "SubscriptionId corresponding to the DataSource",
  ).nullish(),
  "startTime": z.string().describe("StartTime of the job(in UTC)").nullish(),
  "status": z.string().describe(
    "Status of the job like InProgress/Completed/Failed/Cancelled/CompletedWithWarnings/Cancelling/Paused",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "Subscription Id of the corresponding backup vault",
  ).nullish(),
  "supportedActions": z.array(z.string()).describe("List of supported actions")
    .nullish(),
  "vaultName": z.string().describe("Name of the vault").nullish(),
  "etag": z.string().nullish(),
  "sourceDataStoreName": z.string().nullish(),
  "destinationDataStoreName": z.string().nullish(),
});

const AzureBackupJobResource: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The Job ID. This is a GUID-formatted string (e.g. 00000000-0000-0000-0000-000000000000).",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AzureBackupJob.describe("AzureBackupJobResource properties")
    .nullish(),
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
  "vaultName": z.string().describe("Path parameter vaultName.").optional(),
  "name": z.string().describe(
    "Name of the backup-vault-backup-job (path parameter jobId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DataProtection/backupVaults/backupJobs. Registered at `@swamp/azure/dataprotection/backup-vault-backup-job`. */
export const model = {
  type: "@swamp/azure/dataprotection/backup-vault-backup-job",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, vaultName, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: generateProgressUrl, triggerCancel",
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
        "Microsoft.DataProtection/backupVaults/backupJobs as last read from Azure",
      schema: AzureBackupJobResource,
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
        "A backup-vault-backup-job found by list, named from its ARM ID",
      schema: AzureBackupJobResource,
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
    get: {
      description: "Gets a job with id in a backup vault",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the backup-vault-backup-job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List backup-vault-backup-job resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "generateProgressUrl": {
      description:
        "Generates read SAS URL for a blob from which current job progress can be read.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateProgressUrl"],
          "generateProgressUrl",
          args,
          true,
          "secretResult",
        ),
    },
    "triggerCancel": {
      description:
        "Triggers cancellation of Job and returns an OperationID to track.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["triggerCancel"],
          "triggerCancel",
          args,
          true,
        ),
    },
  },
};
