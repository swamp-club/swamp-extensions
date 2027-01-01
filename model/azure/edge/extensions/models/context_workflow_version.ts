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

// Auto-generated extension model for @swamp/azure/edge/context-workflow-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Edge/contexts/workflows/versions.
 *
 * Workflow Version Resource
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/contexts/{contextName}/workflows/{workflowName}/versions/{versionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/contexts/{contextName}/workflows/{workflowName}/versions/{versionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/contexts/{contextName}/workflows/{workflowName}/versions/{versionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/contexts/{contextName}/workflows/{workflowName}/versions/{versionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
  },
  "list:listByWorkflow": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/contexts/{contextName}/workflows/{workflowName}/versions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Edge",
    "resourceType": "contexts/workflows/versions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/contexts/{contextName}/workflows/{workflowName}/versions/{versionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "contextName": "contextName",
      "workflowName": "workflowName",
      "versionName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
    "fieldVersions": [
      [
        "properties.stageSpec[].targetId",
        null,
        "2025-06-01",
      ],
    ],
  },
  read: OPS.get,
};

const TaskSpecInput = z.object({
  "name": z.string().describe("Name of Task"),
  "targetId": z.string().describe("Target ARM id").nullish(),
  "specification": z.record(z.string(), z.unknown().nullable()).describe(
    "Task specification",
  ),
});

const ErrorActionInput = z.object({
  "mode": z.string().describe(
    "Error action mode Known values: stopOnAnyFailure, stopOnNFailures, silentlyContinue.",
  ).nullish(),
  "maxToleratedFailures": z.number().int().describe("Max tolerated failures")
    .nullish(),
});

const TaskOptionInput = z.object({
  "concurrency": z.number().int().describe(
    "Parallel worker numbers of the tasks",
  ).nullish(),
  "errorAction": ErrorActionInput.describe("Error action for the tasks")
    .nullish(),
});

const StageSpecInput = z.object({
  "name": z.string().describe("Name of Stage"),
  "targetId": z.string().describe("Target ARM id").nullish(),
  "specification": z.record(z.string(), z.unknown().nullable()).describe(
    "Stage specification",
  ).nullish(),
  "tasks": z.array(TaskSpecInput).describe("List of tasks in the stage")
    .nullish(),
  "taskOption": TaskOptionInput.describe("Task option for the stage").nullish(),
});

const WorkflowVersionPropertiesInput = z.object({
  "stageSpec": z.array(StageSpecInput).describe("A list of stage specs"),
  "specification": z.record(z.string(), z.unknown().nullable()).describe(
    "Execution specification",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone, CustomLocation.",
  ),
});

const TaskSpecCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "targetId": z.string().nullish(),
  "specification": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const ErrorActionCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "maxToleratedFailures": z.number().int().nullish(),
});

const TaskOptionCreate: z.ZodType = z.object({
  "concurrency": z.number().int().nullish(),
  "errorAction": ErrorActionCreate.nullish(),
});

const StageSpecCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "targetId": z.string().nullish(),
  "specification": z.record(z.string(), z.unknown().nullable()).nullish(),
  "tasks": z.array(TaskSpecCreate).nullish(),
  "taskOption": TaskOptionCreate.nullish(),
});

const WorkflowVersionPropertiesCreate: z.ZodType = z.object({
  "stageSpec": z.array(StageSpecCreate).nullish(),
  "specification": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const TaskSpecUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "targetId": z.string().nullish(),
  "specification": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const ErrorActionUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "maxToleratedFailures": z.number().int().nullish(),
});

const TaskOptionUpdate: z.ZodType = z.object({
  "concurrency": z.number().int().nullish(),
  "errorAction": ErrorActionUpdate.nullish(),
});

const StageSpecUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "targetId": z.string().nullish(),
  "specification": z.record(z.string(), z.unknown().nullable()).nullish(),
  "tasks": z.array(TaskSpecUpdate).nullish(),
  "taskOption": TaskOptionUpdate.nullish(),
});

const WorkflowVersionPropertiesUpdate: z.ZodType = z.object({
  "stageSpec": z.array(StageSpecUpdate).nullish(),
  "specification": z.record(z.string(), z.unknown().nullable()).nullish(),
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

const TaskSpec = z.looseObject({
  "name": z.string().describe("Name of Task").nullish(),
  "targetId": z.string().describe("Target ARM id").nullish(),
  "specification": z.record(z.string(), z.unknown().nullable()).describe(
    "Task specification",
  ).nullish(),
});

const ErrorAction = z.looseObject({
  "mode": z.string().describe("Error action mode").nullish(),
  "maxToleratedFailures": z.number().int().describe("Max tolerated failures")
    .nullish(),
});

const TaskOption = z.looseObject({
  "concurrency": z.number().int().describe(
    "Parallel worker numbers of the tasks",
  ).nullish(),
  "errorAction": ErrorAction.describe("Error action for the tasks").nullish(),
});

const StageSpec = z.looseObject({
  "name": z.string().describe("Name of Stage").nullish(),
  "targetId": z.string().describe("Target ARM id").nullish(),
  "specification": z.record(z.string(), z.unknown().nullable()).describe(
    "Stage specification",
  ).nullish(),
  "tasks": z.array(TaskSpec).describe("List of tasks in the stage").nullish(),
  "taskOption": TaskOption.describe("Task option for the stage").nullish(),
});

const WorkflowVersionProperties = z.looseObject({
  "revision": z.number().int().describe(
    "Revision number of resolved config for this workflow version",
  ).nullish(),
  "configuration": z.string().describe("Resolved configuration values")
    .nullish(),
  "stageSpec": z.array(StageSpec).describe("A list of stage specs").nullish(),
  "reviewId": z.string().describe(
    "Review id of resolved config for this workflow version",
  ).nullish(),
  "state": z.string().describe("State of workflow version").nullish(),
  "specification": z.record(z.string(), z.unknown().nullable()).describe(
    "Execution specification",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Initialized"),
    z.literal("InProgress"),
    z.literal("Deleting"),
    z.string(),
  ]).describe("Provisioning state of resource").nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const WorkflowVersion = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the workflowVersion.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": WorkflowVersionProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": WorkflowVersionPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": WorkflowVersionPropertiesUpdate.nullish(),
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
  "contextName": z.string().describe("Path parameter contextName.").optional(),
  "workflowName": z.string().describe("Path parameter workflowName.")
    .optional(),
  "name": z.string().describe(
    "Name of the context-workflow-version (path parameter versionName).",
  ).optional(),
  "properties": WorkflowVersionPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Edge/contexts/workflows/versions. Registered at `@swamp/azure/edge/context-workflow-version`. */
export const model = {
  type: "@swamp/azure/edge/context-workflow-version",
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
        "Microsoft.Edge/contexts/workflows/versions as last read from Azure",
      schema: WorkflowVersion,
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
        "A context-workflow-version found by list, named from its ARM ID",
      schema: WorkflowVersion,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the context-workflow-version, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Workflow Version Resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the context-workflow-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "update an WorkflowVersion Resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Workflow Version Resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List context-workflow-version resources; each is stored as an item named from its ARM ID. Operations: listByWorkflow.",
      arguments: z.object({
        listOperation: z.enum(["listByWorkflow"]).default("listByWorkflow")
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
  },
};
