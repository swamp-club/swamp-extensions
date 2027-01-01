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

// Auto-generated extension model for @swamp/azure/migrate/modernize-project-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/modernizeProjects/jobs.
 *
 * Gets the details of the job.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}/jobs/{workflowName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}/jobs",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "modernizeProjects/jobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/modernizeProjects/{modernizeProjectName}/jobs/{workflowName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "modernizeProjectName": "modernizeProjectName",
      "workflowName": "name",
    },
    "knownApiVersions": [
      "2022-05-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const TaskModelCustomProperties = z.looseObject({
  "instanceType": z.string().describe("Gets or sets the instance type.")
    .nullish(),
});

const TaskModel = z.looseObject({
  "id": z.string().describe("Gets the ID.").nullish(),
  "taskName": z.string().describe("Gets or sets the task name.").nullish(),
  "state": z.string().describe("Gets or sets the task state.").nullish(),
  "startTime": z.string().describe("Gets or sets the start time.").nullish(),
  "endTime": z.string().describe("Gets or sets the end time.").nullish(),
  "customProperties": TaskModelCustomProperties.describe(
    "Task model custom properties.",
  ).nullish(),
});

const ErrorModel = z.looseObject({
  "id": z.string().describe("Gets the ID.").nullish(),
  "code": z.string().describe("Gets or sets the error code.").nullish(),
  "type": z.string().describe("Gets or sets the error type.").nullish(),
  "severity": z.string().describe("Gets or sets the error severity.").nullish(),
  "creationTime": z.string().describe(
    "Gets or sets the creation time of error.",
  ).nullish(),
  "message": z.string().describe("Gets or sets the error message.").nullish(),
  "causes": z.string().describe("Gets or sets the possible causes of error.")
    .nullish(),
  "recommendation": z.string().describe(
    "Gets or sets the recommended action to resolve error.",
  ).nullish(),
});

const WorkflowModelCustomProperties = z.looseObject({
  "instanceType": z.string().describe("Gets or sets the instance type.")
    .nullish(),
  "affectedObjectDetails": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets any custom properties of the affected object.",
  ).nullish(),
});

const WorkflowModelProperties = z.looseObject({
  "displayName": z.string().describe("Gets or sets the friendly display name.")
    .nullish(),
  "state": z.string().describe("Gets or sets the workflow state.").nullish(),
  "startTime": z.string().describe("Gets or sets the start time.").nullish(),
  "endTime": z.string().describe("Gets or sets the end time.").nullish(),
  "objectId": z.string().describe("Gets or sets the affected object Id.")
    .nullish(),
  "objectName": z.string().describe("Gets or sets the affected object name.")
    .nullish(),
  "objectInternalId": z.string().describe(
    "Gets or sets the affected object internal Id.",
  ).nullish(),
  "objectInternalName": z.string().describe(
    "Gets or sets the affected object internal name.",
  ).nullish(),
  "objectType": z.string().describe("Gets or sets the object type.").nullish(),
  "workloadInstanceProviderId": z.string().describe(
    "Gets or sets the workload instance provider.",
  ).nullish(),
  "workloadDeploymentProviderId": z.string().describe(
    "Gets or sets the workload deployment provider.",
  ).nullish(),
  "allowedActions": z.array(z.string()).describe(
    "Gets or sets the list of allowed actions on the workflow.",
  ).nullish(),
  "activityId": z.string().describe("Gets or sets the workflow activity id.")
    .nullish(),
  "tasks": z.array(TaskModel).describe("Gets or sets the list of tasks.")
    .nullish(),
  "errors": z.array(ErrorModel).describe("Gets or sets the list of errors.")
    .nullish(),
  "customProperties": WorkflowModelCustomProperties.describe(
    "Workflow model custom properties.",
  ).nullish(),
});

const WorkflowModel = z.looseObject({
  "properties": WorkflowModelProperties.describe("Workflow model properties.")
    .nullish(),
  "id": z.string().describe("Gets or sets the Id of the resource.").nullish(),
  "name": z.string().describe("Gets or sets the name of the resource.")
    .nullish(),
  "type": z.string().describe("Gets or sets the type of the resource.")
    .nullish(),
  "systemData": z.looseObject({
    "createdBy": z.string().describe(
      "Gets or sets identity that created the resource.",
    ).nullish(),
    "createdByType": z.string().describe(
      "Gets or sets the type of identity that created the resource: user, application,\r\nmanagedIdentity.",
    ).nullish(),
    "createdAt": z.string().describe(
      "Gets or sets the timestamp of resource creation (UTC).",
    ).nullish(),
    "lastModifiedBy": z.string().describe(
      "Gets or sets the identity that last modified the resource.",
    ).nullish(),
    "lastModifiedByType": z.string().describe(
      "Gets or sets the type of identity that last modified the resource: user, application,\r\nmanagedIdentity.",
    ).nullish(),
    "lastModifiedAt": z.string().describe(
      "Gets or sets the timestamp of resource last modification (UTC).",
    ).nullish(),
  }).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the resource tags.",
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
  "modernizeProjectName": z.string().describe(
    "Path parameter modernizeProjectName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the modernize-project-job (path parameter workflowName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Migrate/modernizeProjects/jobs. Registered at `@swamp/azure/migrate/modernize-project-job`. */
export const model = {
  type: "@swamp/azure/migrate/modernize-project-job",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, modernizeProjectName, name",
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
        "Microsoft.Migrate/modernizeProjects/jobs as last read from Azure",
      schema: WorkflowModel,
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
        "A modernize-project-job found by list, named from its ARM ID",
      schema: WorkflowModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets the details of the job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the modernize-project-job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List modernize-project-job resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("Filter string.").optional(),
        "continuationToken": z.string().describe("Continuation token.")
          .optional(),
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
  },
};
