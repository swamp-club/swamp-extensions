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

// Auto-generated extension model for @swamp/azure/migrate/migrate-project-runbook
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/migrateProjects/runbooks.
 *
 * Runbook resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "execute": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/execute",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "regenerate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/regenerate",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "generateUploadUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/generateUploadUrl",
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
  "generateDownloadUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/generateDownloadUrl",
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
  "validateInput": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/validateInput",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "addStep": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/addStep",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "stepRef",
        "wire": "stepRef",
      },
      {
        "arg": "workstreamId",
        "wire": "workstreamId",
      },
      {
        "arg": "displayName",
        "wire": "displayName",
      },
      {
        "arg": "description",
        "wire": "description",
      },
      {
        "arg": "dependsOn",
        "wire": "dependsOn",
      },
      {
        "arg": "entities",
        "wire": "entities",
      },
      {
        "arg": "scriptName",
        "wire": "scriptName",
      },
      {
        "arg": "executionLocation",
        "wire": "executionLocation",
      },
      {
        "arg": "executionScope",
        "wire": "executionScope",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "updateStep": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/updateStep",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "stepId",
        "wire": "stepId",
      },
      {
        "arg": "displayName",
        "wire": "displayName",
      },
      {
        "arg": "description",
        "wire": "description",
      },
      {
        "arg": "dependsOn",
        "wire": "dependsOn",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "deleteStep": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/deleteStep",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "stepId",
        "wire": "stepId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "mergeWorkstreams": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/mergeWorkstreams",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "workstreamIds",
        "wire": "workstreamIds",
      },
      {
        "arg": "displayName",
        "wire": "displayName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "splitWorkstream": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}/splitWorkstream",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "sourceWorkstreamId",
        "wire": "sourceWorkstreamId",
      },
      {
        "arg": "stepIds",
        "wire": "stepIds",
      },
      {
        "arg": "displayName",
        "wire": "displayName",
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
    "resourceType": "migrateProjects/runbooks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/runbooks/{runbookName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "runbookName": "name",
    },
    "knownApiVersions": [
      "2026-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.scope",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.scope.scopeType",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.description",
        "2025-03-30-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RunbookScopePropertiesInput = z.looseObject({
  "scopeType": z.string().describe(
    "Scope type for this runbook. Known values: Wave.",
  ),
});

const RunbookPropertiesInput = z.object({
  "scope": RunbookScopePropertiesInput.describe("Runbook scope definition."),
  "description": z.string().describe("Runbook description.").nullish(),
});

const RunbookScopeWavePropertiesCreate: z.ZodType = z.object({
  "scopeType": z.literal("Wave"),
  "waveId": z.string().nullish(),
});

const RunbookScopePropertiesCreate: z.ZodType = z.union([
  RunbookScopeWavePropertiesCreate,
  z.object({
    "scopeType": z.string().nullish(),
  }),
]);

const RunbookPropertiesCreate: z.ZodType = z.object({
  "scope": RunbookScopePropertiesCreate.nullish(),
  "description": z.string().nullish(),
});

const RunbookStepEntityPairInput = z.object({
  "dependentEntity": z.string().describe(
    "Migration entity resource name in the dependent step.",
  ),
  "waitsFor": z.string().describe(
    "Migration entity resource name in the target step.",
  ),
});

const RunbookStepDependencyInput = z.object({
  "waitFor": z.string().describe(
    "What must complete in the target step before the dependent step can run. Known values: Step, Entity, MappedEntities.",
  ),
  "stepId": z.string().describe("Target step identifier this step depends on."),
  "entityPairs": z.array(RunbookStepEntityPairInput).describe(
    "Explicit migration entity pairs for mapped entity dependencies.",
  ).nullish(),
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

const RunbookScopeProperties = z.looseObject({
  "scopeType": z.string().describe("Scope type for this runbook.").nullish(),
});

const RunbookProperties = z.looseObject({
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "scope": RunbookScopeProperties.describe("Runbook scope definition.")
    .nullish(),
  "artifactId": z.string().describe(
    "Azure resource ID of the artifact associated with this runbook. The resource type is intentionally unconstrained to support additional artifact resource types.",
  ).nullish(),
  "state": z.string().describe("Current runbook state.").nullish(),
  "description": z.string().describe("Runbook description.").nullish(),
});

const Runbook = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Runbook ARM name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RunbookProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RunbookPropertiesCreate.nullish(),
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
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "name": z.string().describe(
    "Name of the migrate-project-runbook (path parameter runbookName).",
  ).optional(),
  "properties": RunbookPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/migrateProjects/runbooks. Registered at `@swamp/azure/migrate/migrate-project-runbook`. */
export const model = {
  type: "@swamp/azure/migrate/migrate-project-runbook",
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
        "Microsoft.Migrate/migrateProjects/runbooks as last read from Azure",
      schema: Runbook,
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
        "A migrate-project-runbook found by list, named from its ARM ID",
      schema: Runbook,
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
    create: {
      description:
        "Create the migrate-project-runbook, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a runbook.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the migrate-project-runbook is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a runbook.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List migrate-project-runbook resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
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
    "execute": {
      description: "Starts an execution of the runbook.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["execute"], "execute", args, true),
    },
    "regenerate": {
      description:
        "Regenerates the runbook from its current scope and configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerate"],
          "regenerate",
          args,
          true,
          "secretResult",
        ),
    },
    "generateUploadUrl": {
      description: "Generates an upload URL for runbook artifact content.",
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
    "generateDownloadUrl": {
      description: "Generates a download URL for runbook artifact content.",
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
    "validateInput": {
      description:
        "Validates the runbook input and returns the validated runbook.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateInput"],
          "validateInput",
          args,
          true,
        ),
    },
    "addStep": {
      description: "Adds a step to the runbook.",
      arguments: z.object({
        "stepRef": z.union([
          z.string(),
          z.literal("common.manual"),
          z.literal("common.approval"),
          z.literal("common.script"),
        ]).describe(
          "Reference value that identifies the concrete runbook step type. Known values: common.manual, common.approval, common.script.",
        ).nullish(),
        "workstreamId": z.string().describe(
          "Identifier of the workstream to which the step is added.",
        ).nullish(),
        "displayName": z.string().describe("Display name for the runbook step.")
          .nullish(),
        "description": z.string().describe("Runbook step description.")
          .nullish(),
        "dependsOn": z.array(RunbookStepDependencyInput).describe(
          "Dependencies for this runbook step.",
        ).nullish(),
        "entities": z.array(z.string()).describe(
          "Migration entity resource names associated with this approval step.",
        ).nullish(),
        "scriptName": z.string().describe(
          "Identifier of the script to execute.",
        ).nullish(),
        "executionLocation": z.string().describe(
          "Location where the script runs. Known values: Host, AzureVM, SourceVM.",
        ).nullish(),
        "executionScope": z.string().describe(
          "Whether the script runs once for the runbook (Once, only valid with Host location) or once per selected entity (PerEntity, not valid with Host location). Required; it is not derived from the execution location. Known values: Once, PerEntity.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["addStep"], "addStep", args, true),
    },
    "updateStep": {
      description: "Updates a step in the runbook.",
      arguments: z.object({
        "stepId": z.string().describe("Runbook step identifier.").nullish(),
        "displayName": z.string().describe("Display name for the runbook step.")
          .nullish(),
        "description": z.string().describe("Runbook step description.")
          .nullish(),
        "dependsOn": z.array(RunbookStepDependencyInput).describe(
          "Dependencies for this runbook step.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateStep"],
          "updateStep",
          args,
          true,
        ),
    },
    "deleteStep": {
      description: "Deletes a step from the runbook.",
      arguments: z.object({
        "stepId": z.string().describe("Runbook step identifier.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteStep"],
          "deleteStep",
          args,
          true,
        ),
    },
    "mergeWorkstreams": {
      description: "Merges multiple runbook workstreams into one workstream.",
      arguments: z.object({
        "workstreamIds": z.array(z.string()).describe(
          "Workstream IDs to merge.",
        ).nullish(),
        "displayName": z.string().describe(
          "Display name for the merged workstream.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["mergeWorkstreams"],
          "mergeWorkstreams",
          args,
          true,
        ),
    },
    "splitWorkstream": {
      description: "Splits selected steps into a new runbook workstream.",
      arguments: z.object({
        "sourceWorkstreamId": z.string().describe(
          "Source workstream identifier.",
        ).nullish(),
        "stepIds": z.array(z.string()).describe(
          "Runbook step IDs to move to the new workstream.",
        ).nullish(),
        "displayName": z.string().describe(
          "Display name for the new workstream.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["splitWorkstream"],
          "splitWorkstream",
          args,
          true,
        ),
    },
  },
};
