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

// Auto-generated extension model for @swamp/azure/storage/storage-account-storage-task-assignment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Storage/storageAccounts/storageTaskAssignments.
 *
 * The storage task assignment.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/storageTaskAssignments/{storageTaskAssignmentName}",
    "lro": true,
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/storageTaskAssignments/{storageTaskAssignmentName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/storageTaskAssignments/{storageTaskAssignmentName}",
    "lro": true,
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/storageTaskAssignments/{storageTaskAssignmentName}",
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/storageTaskAssignments",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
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
    ],
  },
  "storageTaskAssignmentInstancesReportList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/storageTaskAssignments/{storageTaskAssignmentName}/reports",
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
    ],
  },
  "stopAssignment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/storageTaskAssignments/{storageTaskAssignmentName}/stopAssignment",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Storage",
    "resourceType": "storageAccounts/storageTaskAssignments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/storageTaskAssignments/{storageTaskAssignmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "storageTaskAssignmentName": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ExecutionTargetInput = z.object({
  "prefix": z.array(z.string()).describe(
    "Required list of object prefixes to be included for task execution",
  ).nullish(),
  "excludePrefix": z.array(z.string()).describe(
    "List of object prefixes to be excluded from task execution. If there is a conflict between include and exclude prefixes, the exclude prefix will be the determining factor",
  ).nullish(),
});

const TriggerParametersInput = z.object({
  "startFrom": z.string().describe(
    "When to start task execution. This is a required field when ExecutionTrigger.properties.type is 'OnSchedule'; this property should not be present when ExecutionTrigger.properties.type is 'RunOnce'",
  ).nullish(),
  "interval": z.number().int().describe(
    "Run interval of task execution. This is a required field when ExecutionTrigger.properties.type is 'OnSchedule'; this property should not be present when ExecutionTrigger.properties.type is 'RunOnce'",
  ).nullish(),
  "intervalUnit": z.string().describe(
    "Run interval unit of task execution. This is a required field when ExecutionTrigger.properties.type is 'OnSchedule'; this property should not be present when ExecutionTrigger.properties.type is 'RunOnce' Known values: Days.",
  ).nullish(),
  "endBy": z.string().describe(
    "When to end task execution. This is a required field when ExecutionTrigger.properties.type is 'OnSchedule'; this property should not be present when ExecutionTrigger.properties.type is 'RunOnce'",
  ).nullish(),
  "startOn": z.string().describe(
    "When to start task execution. This is a required field when ExecutionTrigger.properties.type is 'RunOnce'; this property should not be present when ExecutionTrigger.properties.type is 'OnSchedule'",
  ).nullish(),
});

const ExecutionTriggerInput = z.object({
  "type": z.string().describe(
    "The trigger type of the storage task assignment execution Known values: RunOnce, OnSchedule, MockRun.",
  ),
  "parameters": TriggerParametersInput.describe(
    "The trigger parameters of the storage task assignment execution",
  ),
});

const StorageTaskAssignmentExecutionContextInput = z.object({
  "target": ExecutionTargetInput.describe(
    "Execution target of the storage task assignment",
  ).nullish(),
  "trigger": ExecutionTriggerInput.describe(
    "Execution trigger of the storage task assignment",
  ),
});

const StorageTaskAssignmentReportInput = z.object({
  "prefix": z.string().describe(
    "The container prefix for the location of storage task assignment report",
  ),
});

const StorageTaskReportPropertiesInput = z.object({});

const StorageTaskAssignmentPropertiesInput = z.object({
  "taskId": z.string().describe("Id of the corresponding storage task"),
  "enabled": z.boolean().describe(
    "Whether the storage task assignment is enabled or not",
  ),
  "description": z.string().describe(
    "Text that describes the purpose of the storage task assignment",
  ),
  "executionContext": StorageTaskAssignmentExecutionContextInput.describe(
    "The storage task assignment execution context",
  ),
  "report": StorageTaskAssignmentReportInput.describe(
    "The storage task assignment report",
  ),
  "runStatus": StorageTaskReportPropertiesInput.describe(
    "Run status of storage task assignment",
  ).nullish(),
});

const ExecutionTargetCreate: z.ZodType = z.object({
  "prefix": z.array(z.string()).nullish(),
  "excludePrefix": z.array(z.string()).nullish(),
});

const TriggerParametersCreate: z.ZodType = z.object({
  "startFrom": z.string().nullish(),
  "interval": z.number().int().nullish(),
  "intervalUnit": z.string().nullish(),
  "endBy": z.string().nullish(),
  "startOn": z.string().nullish(),
});

const ExecutionTriggerCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "parameters": TriggerParametersCreate.nullish(),
});

const StorageTaskAssignmentExecutionContextCreate: z.ZodType = z.object({
  "target": ExecutionTargetCreate.nullish(),
  "trigger": ExecutionTriggerCreate.nullish(),
});

const StorageTaskAssignmentReportCreate: z.ZodType = z.object({
  "prefix": z.string().nullish(),
});

const StorageTaskReportPropertiesCreate: z.ZodType = z.object({});

const StorageTaskAssignmentPropertiesCreate: z.ZodType = z.object({
  "taskId": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "description": z.string().nullish(),
  "executionContext": StorageTaskAssignmentExecutionContextCreate.nullish(),
  "report": StorageTaskAssignmentReportCreate.nullish(),
  "runStatus": StorageTaskReportPropertiesCreate.nullish(),
});

const ExecutionTargetUpdate: z.ZodType = z.object({
  "prefix": z.array(z.string()).nullish(),
  "excludePrefix": z.array(z.string()).nullish(),
});

const TriggerParametersUpdateUpdate: z.ZodType = z.object({
  "startFrom": z.string().nullish(),
  "interval": z.number().int().nullish(),
  "intervalUnit": z.string().nullish(),
  "endBy": z.string().nullish(),
  "startOn": z.string().nullish(),
});

const ExecutionTriggerUpdateUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "parameters": TriggerParametersUpdateUpdate.nullish(),
});

const StorageTaskAssignmentUpdateExecutionContextUpdate: z.ZodType = z.object({
  "target": ExecutionTargetUpdate.nullish(),
  "trigger": ExecutionTriggerUpdateUpdate.nullish(),
});

const StorageTaskAssignmentUpdateReportUpdate: z.ZodType = z.object({
  "prefix": z.string().nullish(),
});

const StorageTaskReportPropertiesUpdate: z.ZodType = z.object({});

const StorageTaskAssignmentUpdatePropertiesUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "description": z.string().nullish(),
  "executionContext": StorageTaskAssignmentUpdateExecutionContextUpdate
    .nullish(),
  "report": StorageTaskAssignmentUpdateReportUpdate.nullish(),
  "runStatus": StorageTaskReportPropertiesUpdate.nullish(),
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

const ExecutionTarget = z.looseObject({
  "prefix": z.array(z.string()).describe(
    "Required list of object prefixes to be included for task execution",
  ).nullish(),
  "excludePrefix": z.array(z.string()).describe(
    "List of object prefixes to be excluded from task execution. If there is a conflict between include and exclude prefixes, the exclude prefix will be the determining factor",
  ).nullish(),
});

const TriggerParameters = z.looseObject({
  "startFrom": z.string().describe(
    "When to start task execution. This is a required field when ExecutionTrigger.properties.type is 'OnSchedule'; this property should not be present when ExecutionTrigger.properties.type is 'RunOnce'",
  ).nullish(),
  "interval": z.number().int().describe(
    "Run interval of task execution. This is a required field when ExecutionTrigger.properties.type is 'OnSchedule'; this property should not be present when ExecutionTrigger.properties.type is 'RunOnce'",
  ).nullish(),
  "intervalUnit": z.string().describe(
    "Run interval unit of task execution. This is a required field when ExecutionTrigger.properties.type is 'OnSchedule'; this property should not be present when ExecutionTrigger.properties.type is 'RunOnce'",
  ).nullish(),
  "endBy": z.string().describe(
    "When to end task execution. This is a required field when ExecutionTrigger.properties.type is 'OnSchedule'; this property should not be present when ExecutionTrigger.properties.type is 'RunOnce'",
  ).nullish(),
  "startOn": z.string().describe(
    "When to start task execution. This is a required field when ExecutionTrigger.properties.type is 'RunOnce'; this property should not be present when ExecutionTrigger.properties.type is 'OnSchedule'",
  ).nullish(),
});

const ExecutionTrigger = z.looseObject({
  "type": z.string().describe(
    "The trigger type of the storage task assignment execution",
  ).nullish(),
  "parameters": TriggerParameters.describe(
    "The trigger parameters of the storage task assignment execution",
  ).nullish(),
});

const StorageTaskAssignmentExecutionContext = z.looseObject({
  "target": ExecutionTarget.describe(
    "Execution target of the storage task assignment",
  ).nullish(),
  "trigger": ExecutionTrigger.describe(
    "Execution trigger of the storage task assignment",
  ).nullish(),
});

const StorageTaskAssignmentReport = z.looseObject({
  "prefix": z.string().describe(
    "The container prefix for the location of storage task assignment report",
  ).nullish(),
});

const StorageTaskReportProperties = z.looseObject({
  "taskAssignmentId": z.string().describe(
    "Represents the Storage Task Assignment Id associated with the storage task that provided an execution context.",
  ).nullish(),
  "storageAccountId": z.string().describe(
    "Represents the Storage Account Id where the storage task definition was applied and executed.",
  ).nullish(),
  "startTime": z.string().describe(
    "Start time of the run instance. Filter options such as startTime gt '2023-06-26T20:51:24.4494016Z' and other comparison operators can be used as described for DateTime properties in https://learn.microsoft.com/rest/api/storageservices/querying-tables-and-entities#supported-comparison-operators",
  ).nullish(),
  "finishTime": z.string().describe(
    "End time of the run instance. Filter options such as startTime gt '2023-06-26T20:51:24.4494016Z' and other comparison operators can be used as described for DateTime properties in https://learn.microsoft.com/rest/api/storageservices/querying-tables-and-entities#supported-comparison-operators",
  ).nullish(),
  "objectsTargetedCount": z.string().describe(
    "Total number of objects that meet the condition as defined in the storage task assignment execution context. Filter options such as objectsTargetedCount gt 50 and other comparison operators can be used as described for Numerical properties in https://learn.microsoft.com/rest/api/storageservices/querying-tables-and-entities#supported-comparison-operators",
  ).nullish(),
  "objectsOperatedOnCount": z.string().describe(
    "Total number of objects that meet the storage tasks condition and were operated upon. Filter options such as objectsOperatedOnCount ge 100 and other comparison operators can be used as described for Numerical properties in https://learn.microsoft.com/rest/api/storageservices/querying-tables-and-entities#supported-comparison-operators",
  ).nullish(),
  "objectFailedCount": z.string().describe(
    "Total number of objects where task operation failed when was attempted. Filter options such as objectFailedCount eq 0 and other comparison operators can be used as described for Numerical properties in https://learn.microsoft.com/rest/api/storageservices/querying-tables-and-entities#supported-comparison-operators",
  ).nullish(),
  "objectsSucceededCount": z.string().describe(
    "Total number of objects where task operation succeeded when was attempted.Filter options such as objectsSucceededCount gt 150 and other comparison operators can be used as described for Numerical properties in https://learn.microsoft.com/rest/api/storageservices/querying-tables-and-entities#supported-comparison-operators",
  ).nullish(),
  "runStatusError": z.string().describe(
    "Well known Azure Storage error code that represents the error encountered during execution of the run instance.",
  ).nullish(),
  "runStatusEnum": z.string().describe(
    "Represents the status of the execution.",
  ).nullish(),
  "summaryReportPath": z.string().describe(
    "Full path to the verbose report stored in the reporting container as specified in the assignment execution context for the storage account.",
  ).nullish(),
  "taskId": z.string().describe("Storage Task Arm Id.").nullish(),
  "taskVersion": z.string().describe("Storage Task Version").nullish(),
  "runResult": z.string().describe(
    "Represents the overall result of the execution for the run instance",
  ).nullish(),
});

const StorageTaskAssignmentProperties = z.looseObject({
  "taskId": z.string().describe("Id of the corresponding storage task")
    .nullish(),
  "enabled": z.boolean().describe(
    "Whether the storage task assignment is enabled or not",
  ).nullish(),
  "description": z.string().describe(
    "Text that describes the purpose of the storage task assignment",
  ).nullish(),
  "executionContext": StorageTaskAssignmentExecutionContext.describe(
    "The storage task assignment execution context",
  ).nullish(),
  "report": StorageTaskAssignmentReport.describe(
    "The storage task assignment report",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Represents the provisioning state of the storage task assignment.",
  ).nullish(),
  "runStatus": StorageTaskReportProperties.describe(
    "Run status of storage task assignment",
  ).nullish(),
});

const StorageTaskAssignment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the storage task assignment within the specified resource group. Storage task assignment names must be between 3 and 24 characters in length and use numbers and lower-case letters only.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": StorageTaskAssignmentProperties.describe(
    "Properties of the storage task assignment.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": StorageTaskAssignmentPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": StorageTaskAssignmentUpdatePropertiesUpdate.nullish(),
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
    "Name of the storage-account-storage-task-assignment (path parameter storageTaskAssignmentName).",
  ).optional(),
  "properties": z.object({
    "taskId": z.string().describe("Id of the corresponding storage task")
      .nullish(),
    "enabled": z.boolean().describe(
      "Whether the storage task assignment is enabled or not",
    ).nullish(),
    "description": z.string().describe(
      "Text that describes the purpose of the storage task assignment",
    ).nullish(),
    "executionContext": z.object({
      "target": ExecutionTargetInput.describe(
        "Execution target of the storage task assignment",
      ).nullish(),
      "trigger": z.object({
        "type": z.string().describe(
          "The trigger type of the storage task assignment execution Known values: RunOnce, OnSchedule, MockRun.",
        ).nullish(),
        "parameters": z.object({
          "startFrom": z.string().describe(
            "When to start task execution. This is a required field when ExecutionTrigger.properties.type is 'OnSchedule'; this property should not be present when ExecutionTrigger.properties.type is 'RunOnce'",
          ).nullish(),
          "interval": z.number().int().describe(
            "Run interval of task execution. This is a required field when ExecutionTrigger.properties.type is 'OnSchedule'; this property should not be present when ExecutionTrigger.properties.type is 'RunOnce'",
          ).nullish(),
          "intervalUnit": z.string().describe(
            "Run interval unit of task execution. This is a required field when ExecutionTrigger.properties.type is 'OnSchedule'; this property should not be present when ExecutionTrigger.properties.type is 'RunOnce' Known values: Days.",
          ).nullish(),
          "endBy": z.string().describe(
            "When to end task execution. This is a required field when ExecutionTrigger.properties.type is 'OnSchedule'; this property should not be present when ExecutionTrigger.properties.type is 'RunOnce'",
          ).nullish(),
          "startOn": z.string().describe(
            "When to start task execution. This is a required field when ExecutionTrigger.properties.type is 'RunOnce'; this property should not be present when ExecutionTrigger.properties.type is 'OnSchedule'",
          ).nullish(),
        }).describe(
          "The trigger parameters of the storage task assignment execution",
        ).nullish(),
      }).describe("Execution trigger of the storage task assignment").nullish(),
    }).describe("The storage task assignment execution context").nullish(),
    "report": z.object({
      "prefix": z.string().describe(
        "The container prefix for the location of storage task assignment report",
      ).nullish(),
    }).describe("The storage task assignment report").nullish(),
    "runStatus": StorageTaskReportPropertiesInput.describe(
      "Run status of storage task assignment",
    ).nullish(),
  }).describe("Properties of the storage task assignment.").nullish(),
});

/** Swamp extension model for Microsoft.Storage/storageAccounts/storageTaskAssignments. Registered at `@swamp/azure/storage/storage-account-storage-task-assignment`. */
export const model = {
  type: "@swamp/azure/storage/storage-account-storage-task-assignment",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Storage/storageAccounts/storageTaskAssignments as last read from Azure",
      schema: StorageTaskAssignment,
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
        "A storage-account-storage-task-assignment found by list, named from its ARM ID",
      schema: StorageTaskAssignment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-account-storage-task-assignment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the storage task assignment properties",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-account-storage-task-assignment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update storage task assignment properties",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the storage task assignment sub-resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-account-storage-task-assignment resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "Optional, specifies the maximum number of storage task assignment Ids to be included in the list response.",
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
    "storageTaskAssignmentInstancesReportList": {
      description:
        "Fetch the report summary of a single storage task assignment's instances",
      arguments: z.object({
        "$maxpagesize": z.number().int().describe(
          "Optional, specifies the maximum number of storage task assignment instances to be included in the list response.",
        ).optional(),
        "$filter": z.string().describe(
          "Optional. When specified, it can be used to query using reporting properties. See [Constructing Filter Strings](https://learn.microsoft.com/rest/api/storageservices/querying-tables-and-entities#constructing-filter-strings) for details.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["storageTaskAssignmentInstancesReportList"],
          "storageTaskAssignmentInstancesReportList",
          args,
          false,
        ),
    },
    "stopAssignment": {
      description:
        "Stops any active running storage action for the storage task assignment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopAssignment"],
          "stopAssignment",
          args,
          true,
        ),
    },
  },
};
