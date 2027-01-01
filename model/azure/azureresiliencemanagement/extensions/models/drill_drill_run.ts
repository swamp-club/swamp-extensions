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

// Auto-generated extension model for @swamp/azure/azureresiliencemanagement/drill-drill-run
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureResilienceManagement/drills/drillRuns.
 *
 * DrillRun resource.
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
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}",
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
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns",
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
  "list:drillRunsList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns",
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
  "failOver": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/failOver",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "autoFailover",
        "wire": "autoFailover",
      },
      {
        "arg": "failoverProperties",
        "wire": "failoverProperties",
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
  "testFailOver": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/testFailOver",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "failoverProperties",
        "wire": "failoverProperties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
  "testFailOverCleanup": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/testFailOverCleanup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "comments",
        "wire": "comments",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
  "reprotect": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/reprotect",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "reprotectProperties",
        "wire": "reprotectProperties",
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
  "addNotes": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/addNotes",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "notes",
        "wire": "notes",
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
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/resume",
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
  "markAsComplete": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/markAsComplete",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "drillRunStage",
        "wire": "drillRunStage",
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
  "generateReport": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/generateReport",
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
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "listReportDownloadUrl": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/listReportDownloadUrl",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "format",
        "wire": "format",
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
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "drillRunsFailOver": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/failOver",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "autoFailover",
        "wire": "autoFailover",
      },
      {
        "arg": "failoverProperties",
        "wire": "failoverProperties",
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
  "drillRunsReprotect": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/reprotect",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "reprotectProperties",
        "wire": "reprotectProperties",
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
  "drillRunsAddNotes": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/addNotes",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "notes",
        "wire": "notes",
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
  "drillRunsResume": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/resume",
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
  "drillRunsMarkAsComplete": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/markAsComplete",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "drillRunStage",
        "wire": "drillRunStage",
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
  "drillRunsGenerateReport": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/generateReport",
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
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "drillRunsListReportDownloadUrl": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/listReportDownloadUrl",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "format",
        "wire": "format",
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
    "resourceType": "drills/drillRuns",
    "instancePath":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}",
    "pathParams": {
      "serviceGroupName": "serviceGroupName",
      "drillName": "drillName",
      "drillRunName": "name",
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

const ExecutionConfigurationsInput: z.ZodType = z.object({
  "userConsent": z.string().describe(
    "User consent for performing recovery action. Known values: Unspecified, Allowed.",
  ),
});

const FailoverRequestPropertiesInput: z.ZodType = z.object({
  "sourceLocations": z.array(z.string()).describe(
    "Source locations from where resources to be failed-over.",
  ),
  "selectedResourceIds": z.array(z.string()).describe(
    "Selected recovery resource Ids to be processed. If not provided, all qualified resources based on the source location(s) will be processed.",
  ).nullish(),
  "executionConfigurations": ExecutionConfigurationsInput.describe(
    "Execution configurations for the recovery action.",
  ).nullish(),
});

const FailoverRequestInput: z.ZodType = z.object({
  "failoverDirection": z.string().describe(
    "Type of Failover direction. Known values: FromSpecificLocations.",
  ),
  "failoverRequestProperties": FailoverRequestPropertiesInput.describe(
    "Additional properties for Failover.",
  ).nullish(),
});

const ReprotectRequestPropertiesInput: z.ZodType = z.object({
  "selectedResourceIds": z.array(z.string()).describe(
    "Selected recovery resource Ids to be processed. If not provided, all qualified resources will be processed.",
  ).nullish(),
});

const ReprotectRequestInput: z.ZodType = z.object({
  "reprotectRequestProperties": ReprotectRequestPropertiesInput.describe(
    "Additional properties for Reprotect.",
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

const SupportedVerbsForStage: z.ZodType = z.looseObject({
  "drillRunStage": z.string().describe("Name of stage.").nullish(),
  "supportedVerbs": z.array(z.string()).describe("Supported Verbs for stage.")
    .nullish(),
});

const ErrorDetails: z.ZodType = z.looseObject({
  "code": z.string().describe("Error code.").nullish(),
  "message": z.string().describe("Error message.").nullish(),
  "recommendations": z.array(z.string()).describe(
    "A list of recommendations to resolve the error.",
  ).nullish(),
});

const ReportStageStatus: z.ZodType = z.looseObject({
  "drillRunStage": z.string().describe(
    "Name of the Drill Run stage this status applies to.",
  ).nullish(),
  "generationStatus": z.string().describe(
    "Report generation status for this stage.",
  ).nullish(),
  "lastAttemptTimestamp": z.string().describe(
    "Timestamp of the last report generation attempt for this stage.",
  ).nullish(),
  "lastError": ErrorDetails.describe(
    "Error from the last failed report generation attempt for this stage.",
  ).nullish(),
});

const DrillReportSummary: z.ZodType = z.looseObject({
  "generationStatus": z.string().describe(
    "Overall report generation status for the Drill Run.",
  ).nullish(),
  "stageStatuses": z.array(ReportStageStatus).describe(
    "Per-stage report generation statuses.",
  ).nullish(),
  "availableFormats": z.array(z.string()).describe(
    "Formats the report is currently available for download in.",
  ).nullish(),
  "lastGeneratedTimestamp": z.string().describe(
    "Timestamp of the last successful report generation.",
  ).nullish(),
  "schemaVersion": z.string().describe(
    "Schema version of the generated report content.",
  ).nullish(),
  "finalizationState": z.string().describe(
    "Finalization state of the report. A finalized report is immutable.",
  ).nullish(),
  "lastError": ErrorDetails.describe(
    "Error from the last failed report generation attempt.",
  ).nullish(),
});

const DrillRunProperties: z.ZodType = z.looseObject({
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
  "jobType": z.literal("DrillRun").describe(
    "Discriminator for the Job object hierarchy.",
  ).nullish(),
  "executionConfigurations": ExecutionConfigurations.describe(
    "Execution configurations for the job.",
  ).nullish(),
  "triggeredBy": z.string().describe(
    "Indicates whether the job was triggered by the system or a user.",
  ).nullish(),
  "drillId": z.string().describe("Parent Drill resource.").nullish(),
  "metricValue": z.string().describe(
    "Measured aggregated Metric value through the drill run.",
  ).nullish(),
  "healthStatus": z.string().describe(
    "Measured health status through the drill run.",
  ).nullish(),
  "drillMode": z.string().describe("Drill mode.").nullish(),
  "attestation": z.string().describe("Attestation of this Drill Run.")
    .nullish(),
  "notes": z.array(z.string()).describe("Notes for this Drill.").nullish(),
  "supportedVerbsForStage": z.array(SupportedVerbsForStage).describe(
    "Matrix of Actions supported on Operations.",
  ).nullish(),
  "currentActiveOperationId": z.string().describe(
    "The currently active operationID on this Drill Run. There can be only one active.",
  ).nullish(),
  "report": DrillReportSummary.describe(
    "Summary of report generation for this Drill Run.",
  ).nullish(),
  "recoveryTimeObjective": z.string().describe(
    "Recovery time objective for the drill run.",
  ).nullish(),
});

const DrillRun: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the DrillRun (GUID).").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DrillRunProperties.describe(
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
  "drillName": z.string().describe("Path parameter drillName.").optional(),
  "name": z.string().describe(
    "Name of the drill-drill-run (path parameter drillRunName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.AzureResilienceManagement/drills/drillRuns. Registered at `@swamp/azure/azureresiliencemanagement/drill-drill-run`. */
export const model = {
  type: "@swamp/azure/azureresiliencemanagement/drill-drill-run",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: serviceGroupName, drillName, name",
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
        "Microsoft.AzureResilienceManagement/drills/drillRuns as last read from Azure",
      schema: DrillRun,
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
      description: "A drill-drill-run found by list, named from its ARM ID",
      schema: DrillRun,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get a DrillRun Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the drill-drill-run is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List drill-drill-run resources; each is stored as an item named from its ARM ID. Operations: list, drillRunsList.",
      arguments: z.object({
        listOperation: z.enum(["list", "drillRunsList"]).default("list")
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
    "failOver": {
      description:
        "This initiates a new Failover operation on this Drill Run. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "autoFailover": z.string().describe(
          "AutoFailover - whether to pause between Fault and Failover for manual input. Known values: Enable, Disable.",
        ).nullish(),
        "failoverProperties": FailoverRequestInput.describe(
          "The failover properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["failOver"], "failOver", args, true),
    },
    "testFailOver": {
      description:
        "This initiates a new Test-Failover operation on this Drill Run. Deprecated: The testFailOver operation is deprecated and has no direct replacement in 2026-09-30-preview. Clients must stop calling this operation.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "failoverProperties": FailoverRequestInput.describe(
          "The failover properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testFailOver"],
          "testFailOver",
          args,
          true,
        ),
    },
    "testFailOverCleanup": {
      description:
        "This initiates a new Test-Failover Cleanup operation on this Drill Run. Deprecated: The testFailOverCleanup operation is deprecated and has no direct replacement in 2026-09-30-preview. Clients must stop calling this operation.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "comments": z.string().describe("Comments for the request.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testFailOverCleanup"],
          "testFailOverCleanup",
          args,
          true,
        ),
    },
    "reprotect": {
      description:
        "This initiates a new Reprotect operation on this Drill Run. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "reprotectProperties": ReprotectRequestInput.describe(
          "The reprotect properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reprotect"], "reprotect", args, true),
    },
    "addNotes": {
      description:
        "This enables the user to add notes on this Drill Run. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "notes": z.string().describe("The notes string.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["addNotes"], "addNotes", args, true),
    },
    "resume": {
      description:
        "This unblocks a Failover workflow that is paused after the Fault stage, to proceed to the Failover stage. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resume"], "resume", args, true),
    },
    "markAsComplete": {
      description:
        "This enables the user to mark this stage as complete, disabling further retries on it. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "drillRunStage": z.string().describe(
          "State of the Drill Run. Known values: FaultInjection, Failover, TestFailover, TestFailoverCleanup, Reprotect, FailoverReverse, ReprotectReverse.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["markAsComplete"],
          "markAsComplete",
          args,
          true,
        ),
    },
    "generateReport": {
      description:
        "This generates, or regenerates, the report for this Drill Run. The action is idempotent and is safe to call at any time: a call that arrives while a generation is already running joins it, and a call made after a failed attempt retries it. A report that has been finalized is never regenerated. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateReport"],
          "generateReport",
          args,
          true,
        ),
    },
    "listReportDownloadUrl": {
      description:
        "This returns a short-lived, read-only URL to download the report for this Drill Run. The URL expires at the returned expiryTimestamp and grants access to that single report only. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "format": z.string().describe(
          "Format of the report to download. Defaults to Html when not specified. Known values: Html.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listReportDownloadUrl"],
          "listReportDownloadUrl",
          args,
          false,
        ),
    },
    "drillRunsFailOver": {
      description: "This initiates a new Failover operation on this Drill Run.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "autoFailover": z.string().describe(
          "AutoFailover - whether to pause between Fault and Failover for manual input. Known values: Enable, Disable.",
        ).nullish(),
        "failoverProperties": FailoverRequestInput.describe(
          "The failover properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["drillRunsFailOver"],
          "drillRunsFailOver",
          args,
          true,
        ),
    },
    "drillRunsReprotect": {
      description:
        "This initiates a new Reprotect operation on this Drill Run.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "reprotectProperties": ReprotectRequestInput.describe(
          "The reprotect properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["drillRunsReprotect"],
          "drillRunsReprotect",
          args,
          true,
        ),
    },
    "drillRunsAddNotes": {
      description: "This enables the user to add notes on this Drill Run.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "notes": z.string().describe("The notes string.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["drillRunsAddNotes"],
          "drillRunsAddNotes",
          args,
          true,
        ),
    },
    "drillRunsResume": {
      description:
        "This unblocks a Failover workflow that is paused after the Fault stage, to proceed to the Failover stage.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["drillRunsResume"],
          "drillRunsResume",
          args,
          true,
        ),
    },
    "drillRunsMarkAsComplete": {
      description:
        "This enables the user to mark this stage as complete, disabling further retries on it.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "drillRunStage": z.string().describe(
          "State of the Drill Run. Known values: FaultInjection, Failover, TestFailover, TestFailoverCleanup, Reprotect, FailoverReverse, ReprotectReverse.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["drillRunsMarkAsComplete"],
          "drillRunsMarkAsComplete",
          args,
          true,
        ),
    },
    "drillRunsGenerateReport": {
      description:
        "This generates, or regenerates, the report for this Drill Run. The action is idempotent and is safe to call at any time: a call that arrives while a generation is already running joins it, and a call made after a failed attempt retries it. A report that has been finalized is never regenerated.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["drillRunsGenerateReport"],
          "drillRunsGenerateReport",
          args,
          true,
        ),
    },
    "drillRunsListReportDownloadUrl": {
      description:
        "This returns a short-lived, read-only URL to download the report for this Drill Run. The URL expires at the returned expiryTimestamp and grants access to that single report only.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "format": z.string().describe(
          "Format of the report to download. Defaults to Html when not specified. Known values: Html.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["drillRunsListReportDownloadUrl"],
          "drillRunsListReportDownloadUrl",
          args,
          false,
        ),
    },
  },
};
