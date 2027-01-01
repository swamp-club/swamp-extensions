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

// Auto-generated extension model for @swamp/azure/migrate/migrate-project-runbook-execution
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/migrateProjects/runbooks/executions.
 *
 * Runbook execution resource.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/executions/{runbookExecutionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/executions/{runbookExecutionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/executions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "generateDownloadUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/executions/{runbookExecutionName}/generateDownloadUrl",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "mode",
        "wire": "mode",
      },
      {
        "arg": "includeMetadata",
        "wire": "includeMetadata",
      },
      {
        "arg": "path",
        "wire": "path",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "generateUploadUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/executions/{runbookExecutionName}/generateUploadUrl",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "path",
        "wire": "path",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "performAction": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/executions/{runbookExecutionName}/performAction",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "action",
        "wire": "action",
      },
      {
        "arg": "comment",
        "wire": "comment",
      },
      {
        "arg": "targetId",
        "wire": "targetId",
      },
      {
        "arg": "entities",
        "wire": "entities",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "updateStepStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/executions/{runbookExecutionName}/updateStepStatus",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "action",
        "wire": "action",
      },
      {
        "arg": "comment",
        "wire": "comment",
      },
      {
        "arg": "targetId",
        "wire": "targetId",
      },
      {
        "arg": "entities",
        "wire": "entities",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "provideApproval": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/executions/{runbookExecutionName}/provideApproval",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "action",
        "wire": "action",
      },
      {
        "arg": "comment",
        "wire": "comment",
      },
      {
        "arg": "targetId",
        "wire": "targetId",
      },
      {
        "arg": "entities",
        "wire": "entities",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "migrateProjects/runbooks/executions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/executions/{runbookExecutionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "runbookName": "runbookName",
      "runbookExecutionName": "name",
    },
    "knownApiVersions": [
      "2026-08-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const RunbookExecutionPatchPropertiesInput = z.object({
  "status": z.string().describe("Updated status for runbook execution.")
    .nullish(),
});

const RunbookExecutionPatchPropertiesUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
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

const RunbookExecutionProperties = z.looseObject({
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "runbookArtifactVersionId": z.string().describe(
    "Runbook artifact version identifier used for this execution.",
  ).nullish(),
  "executionArtifactId": z.string().describe(
    "Azure resource ID of the execution artifact for this runbook execution. The resource type is intentionally unconstrained to support additional artifact resource types.",
  ).nullish(),
  "status": z.string().describe("Current runbook execution status.").nullish(),
  "startTime": z.string().describe("Start time of runbook execution.")
    .nullish(),
  "endTime": z.string().describe("End time of runbook execution.").nullish(),
});

const RunbookExecution = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Runbook execution ARM name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RunbookExecutionProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": RunbookExecutionPatchPropertiesUpdate.nullish(),
});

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
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "runbookName": z.string().describe("Path parameter runbookName.").optional(),
  "name": z.string().describe(
    "Name of the migrate-project-runbook-execution (path parameter runbookExecutionName).",
  ).optional(),
  "properties": RunbookExecutionPatchPropertiesInput.describe(
    "Properties to update on the runbook execution.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/migrateProjects/runbooks/executions. Registered at `@swamp/azure/migrate/migrate-project-runbook-execution`. */
export const model = {
  type: "@swamp/azure/migrate/migrate-project-runbook-execution",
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
        "Microsoft.Migrate/migrateProjects/runbooks/executions as last read from Azure",
      schema: RunbookExecution,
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
        "A migrate-project-runbook-execution found by list, named from its ARM ID",
      schema: RunbookExecution,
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
      description: "Gets a runbook execution.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the migrate-project-runbook-execution is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a runbook execution.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List migrate-project-runbook-execution resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
      arguments: z.object({
        listOperation: z.enum(["listByParent"]).default("listByParent")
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
    "generateDownloadUrl": {
      description:
        "Generates a download URL for runbook execution artifact content.",
      arguments: z.object({
        "mode": z.union([z.string(), z.literal("Directory"), z.literal("File")])
          .describe("Artifact download mode. Known values: Directory, File.")
          .nullish(),
        "includeMetadata": z.boolean().describe(
          "Whether to include artifact metadata in the download.",
        ).nullish(),
        "path": z.string().describe(
          "Relative path of the artifact file to download.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateDownloadUrl"],
          "generateDownloadUrl",
          args,
          true,
          "secretResult",
        ),
    },
    "generateUploadUrl": {
      description:
        "Generates an upload URL for runbook execution artifact content.",
      arguments: z.object({
        "path": z.string().describe(
          "Relative path of the artifact content to upload.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateUploadUrl"],
          "generateUploadUrl",
          args,
          true,
          "secretResult",
        ),
    },
    "performAction": {
      description: "Performs an action on the runbook execution.",
      arguments: z.object({
        "action": z.string().describe(
          "Action to be performed on runbook execution. Known values: Start, Pause, Resume, Cancel, Retry, Complete, Approve.",
        ).nullish(),
        "comment": z.string().describe(
          "Optional comment associated with the action.",
        ).nullish(),
        "targetId": z.string().describe("Target identifier for the action.")
          .nullish(),
        "entities": z.array(z.string()).describe(
          "Migration entity resource names in scope for this action.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["performAction"],
          "performAction",
          args,
          true,
        ),
    },
    "updateStepStatus": {
      description: "Updates the status of a step in the runbook execution.",
      arguments: z.object({
        "action": z.string().describe(
          "Action to be performed on runbook execution. Known values: Start, Pause, Resume, Cancel, Retry, Complete, Approve.",
        ).nullish(),
        "comment": z.string().describe(
          "Optional comment associated with the action.",
        ).nullish(),
        "targetId": z.string().describe("Target identifier for the action.")
          .nullish(),
        "entities": z.array(z.string()).describe(
          "Migration entity resource names in scope for this action.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateStepStatus"],
          "updateStepStatus",
          args,
          true,
        ),
    },
    "provideApproval": {
      description:
        "Provides an approval decision for a step in the runbook execution.",
      arguments: z.object({
        "action": z.string().describe(
          "Action to be performed on runbook execution. Known values: Start, Pause, Resume, Cancel, Retry, Complete, Approve.",
        ).nullish(),
        "comment": z.string().describe(
          "Optional comment associated with the action.",
        ).nullish(),
        "targetId": z.string().describe("Target identifier for the action.")
          .nullish(),
        "entities": z.array(z.string()).describe(
          "Migration entity resource names in scope for this action.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["provideApproval"],
          "provideApproval",
          args,
          true,
        ),
    },
  },
};
