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

// Auto-generated extension model for @swamp/azure/azureresiliencemanagement/recovery-plan-recovery-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs.
 *
 * Represents a recovery job resource in the Azure Resilience Management provider namespace.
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
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs/{recoveryJobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "list:recoveryJobsList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs/{recoveryJobName}/cancel",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "description",
        "wire": "description",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "resume": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs/{recoveryJobName}/resume",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "description",
        "wire": "description",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "retry": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs/{recoveryJobName}/retry",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "recoveryJobsCancel": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs/{recoveryJobName}/cancel",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "description",
        "wire": "description",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "recoveryJobsResume": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs/{recoveryJobName}/resume",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "description",
        "wire": "description",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "recoveryJobsRetry": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs/{recoveryJobName}/retry",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureResilienceManagement",
    "resourceType": "recoveryPlans/recoveryJobs",
    "instancePath":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs/{recoveryJobName}",
    "pathParams": {
      "serviceGroupName": "serviceGroupName",
      "recoveryPlanName": "recoveryPlanName",
      "recoveryJobName": "name",
    },
    "knownApiVersions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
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

const JobErrorInfo: z.ZodType = z.looseObject({
  "errorCode": z.string().describe("A code representing the error.").nullish(),
  "errorMessage": z.string().describe(
    "A detailed message explaining the error.",
  ).nullish(),
  "recommendations": z.array(z.string()).describe(
    "A list of recommendations to resolve the error.",
  ).nullish(),
  "additionalErrorDetails": z.array(z.lazy(() => JobErrorInfo)).describe(
    "Structured child errors that provide additional details about this error. Each child can contain further errors.",
  ).nullish(),
});

const JobUserComment: z.ZodType = z.looseObject({
  "commentType": z.string().describe("The type of the user comment.").nullish(),
  "commentTime": z.string().describe("The time of user comment.").nullish(),
  "comments": z.string().describe("User Comment").nullish(),
});

const JobRetryDetails: z.ZodType = z.looseObject({
  "status": z.string().describe("The current status of the job execution.")
    .nullish(),
  "startTime": z.string().describe("The start time of the job execution.")
    .nullish(),
  "endTime": z.string().describe("The end time of the job execution.")
    .nullish(),
  "duration": z.string().describe(
    "The time elapsed during the execution of this job.",
  ).nullish(),
  "errorDetails": JobErrorInfo.describe(
    "Details of any errors that occurred during the execution of this job.",
  ).nullish(),
  "retryAttempt": z.number().int().describe(
    "The retry attempt number of the job.",
  ).nullish(),
  "userComments": z.array(JobUserComment).describe("User Comments.").nullish(),
});

const JobTaskDetail: z.ZodType = z.looseObject({
  "status": z.string().describe("The current status of the job execution.")
    .nullish(),
  "startTime": z.string().describe("The start time of the job execution.")
    .nullish(),
  "endTime": z.string().describe("The end time of the job execution.")
    .nullish(),
  "duration": z.string().describe(
    "The time elapsed during the execution of this job.",
  ).nullish(),
  "errorDetails": JobErrorInfo.describe(
    "Details of any errors that occurred during the execution of this job.",
  ).nullish(),
  "taskId": z.string().describe("Identifier of the task.").nullish(),
  "taskName": z.string().describe("Friendly name of the task.").nullish(),
  "linkedJobIds": z.array(z.string()).describe(
    "Identifiers of linked jobs to this task.",
  ).nullish(),
  "userComments": z.array(JobUserComment).describe("User Comments.").nullish(),
  "subTasksList": z.array(z.lazy(() => JobTaskDetail)).describe(
    "List of sub-tasks associated with this job.",
  ).nullish(),
  "retryDetails": z.array(JobRetryDetails).describe(
    "Retry details of the task.",
  ).nullish(),
});

const JobAdditionalDetail: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the job detail.").nullish(),
  "value": z.string().describe("The value of the job detail.").nullish(),
});

const JobExtendedInfo: z.ZodType = z.looseObject({
  "tasksList": z.array(JobTaskDetail).describe(
    "List of tasks associated with this job.",
  ).nullish(),
  "dynamicErrorMessage": z.string().describe(
    "Non localized error message on job execution.",
  ).nullish(),
  "additionalDetails": z.array(JobAdditionalDetail).describe(
    "Additional job details as name-value pairs. The service can add new names without an API version change; clients should ignore unrecognized names.",
  ).nullish(),
});

const ExecutionConfigurations: z.ZodType = z.looseObject({
  "userConsent": z.string().describe(
    "User consent for performing recovery action.",
  ).nullish(),
});

const RecoveryJobProperties: z.ZodType = z.looseObject({
  "status": z.string().describe("The current status of the job execution.")
    .nullish(),
  "startTime": z.string().describe("The start time of the job execution.")
    .nullish(),
  "endTime": z.string().describe("The end time of the job execution.")
    .nullish(),
  "duration": z.string().describe(
    "The time elapsed during the execution of this job.",
  ).nullish(),
  "errorDetails": JobErrorInfo.describe(
    "Details of any errors that occurred during the execution of this job.",
  ).nullish(),
  "resourceId": z.string().describe(
    "The resource for which this job was created. This is typically the resource that the job is intended to manage or operate on.",
  ).nullish(),
  "operation": z.string().describe(
    "The operation that this job is intended to perform.",
  ).nullish(),
  "retryDetails": z.array(JobRetryDetails).describe(
    "Details of any retries that have been attempted for this job.",
  ).nullish(),
  "jobExtendedInfo": JobExtendedInfo.describe(
    "Additional information about the job.",
  ).nullish(),
  "userComments": z.array(JobUserComment).describe("User Comments.").nullish(),
  "jobType": z.literal("RecoveryPlan").describe(
    "Discriminator for the Job object hierarchy.",
  ).nullish(),
  "executionConfigurations": ExecutionConfigurations.describe(
    "Execution configurations for the job.",
  ).nullish(),
  "triggeredBy": z.string().describe(
    "Indicates whether the job was triggered by the system or a user.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.literal("NeedsAttention"),
  ]).describe("The provisioning state of the recovery job.").nullish(),
});

const RecoveryJob: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The unique name (GUID) of the recovery job.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RecoveryJobProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "serviceGroupName": z.string().describe("Path parameter serviceGroupName.")
    .optional(),
  "recoveryPlanName": z.string().describe("Path parameter recoveryPlanName.")
    .optional(),
  "name": z.string().describe(
    "Name of the recovery-plan-recovery-job (path parameter recoveryJobName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs. Registered at `@swamp/azure/azureresiliencemanagement/recovery-plan-recovery-job`. */
export const model = {
  type: "@swamp/azure/azureresiliencemanagement/recovery-plan-recovery-job",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: serviceGroupName, recoveryPlanName, name",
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
        "Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs as last read from Azure",
      schema: RecoveryJob,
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
        "A recovery-plan-recovery-job found by list, named from its ARM ID",
      schema: RecoveryJob,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get a RecoveryJob Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the recovery-plan-recovery-job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List recovery-plan-recovery-job resources; each is stored as an item named from its ARM ID. Operations: list, recoveryJobsList.",
      arguments: z.object({
        listOperation: z.enum(["list", "recoveryJobsList"]).default("list")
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
    "cancel": {
      description:
        "This action attempts to cancel the ongoing recovery orchestration job. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "description": z.string().describe(
          "User-provided input for the action.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "resume": {
      description:
        "This action resumes the ongoing recovery orchestration job that was paused for required user intervention. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "description": z.string().describe(
          "User-provided input for the action.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resume"], "resume", args, true),
    },
    "retry": {
      description:
        "This action retries the ongoing recovery orchestration job for resources that failed in previous attempts. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["retry"], "retry", args, true),
    },
    "recoveryJobsCancel": {
      description:
        "This action attempts to cancel the ongoing recovery orchestration job.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "description": z.string().describe(
          "User-provided input for the action.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryJobsCancel"],
          "recoveryJobsCancel",
          args,
          true,
        ),
    },
    "recoveryJobsResume": {
      description:
        "This action resumes the ongoing recovery orchestration job that was paused for required user intervention.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "description": z.string().describe(
          "User-provided input for the action.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryJobsResume"],
          "recoveryJobsResume",
          args,
          true,
        ),
    },
    "recoveryJobsRetry": {
      description:
        "This action retries the ongoing recovery orchestration job for resources that failed in previous attempts.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryJobsRetry"],
          "recoveryJobsRetry",
          args,
          true,
        ),
    },
  },
};
