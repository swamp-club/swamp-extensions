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

// Auto-generated extension model for @swamp/azure/edge/solution-template-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Edge/solutionTemplates/versions.
 *
 * Solution Template Version Resource. Contains configurations that use expressions which can be resolved hierarchically along with edge specifications.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/solutionTemplates/{solutionTemplateName}/versions/{solutionTemplateVersionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/solutionTemplates/{solutionTemplateName}/versions/{solutionTemplateVersionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/solutionTemplates/{solutionTemplateName}/versions/{solutionTemplateVersionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/solutionTemplates/{solutionTemplateName}/versions/{solutionTemplateVersionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
    ],
  },
  "list:listBySolutionTemplate": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/solutionTemplates/{solutionTemplateName}/versions",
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
  "bulkDeploySolution": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/solutionTemplates/{solutionTemplateName}/versions/{solutionTemplateVersionName}/bulkDeploySolution",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targets",
        "wire": "targets",
      },
      {
        "arg": "solutionInstanceName",
        "wire": "solutionInstanceName",
      },
      {
        "arg": "solutionDependencies",
        "wire": "solutionDependencies",
      },
    ],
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
  "bulkPublishSolution": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/solutionTemplates/{solutionTemplateName}/versions/{solutionTemplateVersionName}/bulkPublishSolution",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targets",
        "wire": "targets",
      },
      {
        "arg": "solutionInstanceName",
        "wire": "solutionInstanceName",
      },
      {
        "arg": "solutionDependencies",
        "wire": "solutionDependencies",
      },
      {
        "arg": "solutionConfiguration",
        "wire": "solutionConfiguration",
      },
    ],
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
  "bulkReviewSolution": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/solutionTemplates/{solutionTemplateName}/versions/{solutionTemplateVersionName}/bulkReviewSolution",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targets",
        "wire": "targets",
      },
      {
        "arg": "solutionInstanceName",
        "wire": "solutionInstanceName",
      },
      {
        "arg": "solutionDependencies",
        "wire": "solutionDependencies",
      },
      {
        "arg": "solutionConfiguration",
        "wire": "solutionConfiguration",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Edge",
    "resourceType": "solutionTemplates/versions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/solutionTemplates/{solutionTemplateName}/versions/{solutionTemplateVersionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "solutionTemplateName": "solutionTemplateName",
      "solutionTemplateVersionName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-03-01",
      "2025-08-15-preview",
      "2025-08-01",
      "2025-06-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SolutionTemplateVersionPropertiesInput: z.ZodType = z.object({
  "configurations": z.union([
    z.string(),
    z.record(z.string(), z.unknown().nullable()),
  ]).describe("Config expressions for this solution version").nullish(),
  "specification": z.record(z.string(), z.unknown().nullable()).describe(
    "App components spec",
  ),
  "orchestratorType": z.string().describe("Orchestrator type Known values: TO.")
    .nullish(),
});

const SolutionTemplateVersionPropertiesCreate: z.ZodType = z.object({
  "configurations": z.union([
    z.string(),
    z.record(z.string(), z.unknown().nullable()),
  ]).nullish(),
  "specification": z.record(z.string(), z.unknown().nullable()).nullish(),
  "orchestratorType": z.string().nullish(),
});

const SolutionTemplateVersionPropertiesUpdate: z.ZodType = z.object({
  "configurations": z.union([
    z.string(),
    z.record(z.string(), z.unknown().nullable()),
  ]).nullish(),
  "specification": z.record(z.string(), z.unknown().nullable()).nullish(),
  "orchestratorType": z.string().nullish(),
});

const BulkDeployTargetDetailsInput: z.ZodType = z.object({
  "targetId": z.string().describe("ArmId of Target"),
  "solutionInstanceName": z.string().describe("Name of the solution instance")
    .nullish(),
  "solutionVersionId": z.string().describe("ArmId of Target Solution Version"),
});

const SolutionDependencyParameterInput: z.ZodType = z.object({
  "solutionVersionId": z.string().describe("Solution Version Id").nullish(),
  "solutionTemplateId": z.string().describe("Solution Template Id").nullish(),
  "solutionTemplateVersion": z.string().describe("Solution Template Version")
    .nullish(),
  "solutionInstanceName": z.string().describe("Solution Instance Name")
    .nullish(),
  "targetId": z.string().describe("Target Id").nullish(),
  "dependencies": z.array(z.lazy(() => SolutionDependencyParameterInput))
    .describe("Solution dependencies").nullish(),
});

const BulkPublishTargetDetailsInput: z.ZodType = z.object({
  "targetId": z.string().describe("ArmId of Target"),
  "solutionDependencies": z.array(SolutionDependencyParameterInput).describe(
    "Solution dependencies",
  ).nullish(),
  "solutionInstanceName": z.string().describe("Name of the solution instance")
    .nullish(),
  "solutionVersionId": z.string().describe("ArmId of Target Solution Version")
    .nullish(),
  "solutionConfiguration": z.string().describe("Configuration of solution")
    .nullish(),
});

const BulkReviewTargetDetailsInput: z.ZodType = z.object({
  "targetId": z.string().describe("ArmId of Target"),
  "solutionDependencies": z.array(SolutionDependencyParameterInput).describe(
    "Solution dependencies",
  ).nullish(),
  "solutionInstanceName": z.string().describe("Name of the solution instance")
    .nullish(),
  "solutionConfiguration": z.string().describe("Configuration of solution")
    .nullish(),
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

const SolutionTemplateVersionProperties: z.ZodType = z.looseObject({
  "configurations": z.union([
    z.string(),
    z.record(z.string(), z.unknown().nullable()),
  ]).describe("Config expressions for this solution version").nullish(),
  "specification": z.record(z.string(), z.unknown().nullable()).describe(
    "App components spec",
  ).nullish(),
  "orchestratorType": z.string().describe("Orchestrator type").nullish(),
  "internalState": z.string().describe("Internal State of resource").nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Initialized"),
    z.literal("InProgress"),
    z.literal("Deleting"),
    z.string(),
  ]).describe("Provisioning state of resource").nullish(),
});

const SolutionTemplateVersion: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the SolutionTemplateVersion")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SolutionTemplateVersionProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SolutionTemplateVersionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SolutionTemplateVersionPropertiesUpdate.nullish(),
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
  "solutionTemplateName": z.string().describe(
    "Path parameter solutionTemplateName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the solution-template-version (path parameter solutionTemplateVersionName).",
  ).optional(),
  "properties": SolutionTemplateVersionPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Edge/solutionTemplates/versions. Registered at `@swamp/azure/edge/solution-template-version`. */
export const model = {
  type: "@swamp/azure/edge/solution-template-version",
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
        "Microsoft.Edge/solutionTemplates/versions as last read from Azure",
      schema: SolutionTemplateVersion,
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
        "A solution-template-version found by list, named from its ARM ID",
      schema: SolutionTemplateVersion,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the solution-template-version, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Solution Template Version Resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the solution-template-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Solution Template Version Resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Solution Template Version Resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List solution-template-version resources; each is stored as an item named from its ARM ID. Operations: listBySolutionTemplate.",
      arguments: z.object({
        listOperation: z.enum(["listBySolutionTemplate"]).default(
          "listBySolutionTemplate",
        )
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
    "bulkDeploySolution": {
      description: "Post request for bulk deploy",
      arguments: z.object({
        "targets": z.array(BulkDeployTargetDetailsInput).describe(
          "Targets to which solution needs to be deployed",
        ).nullish(),
        "solutionInstanceName": z.string().describe(
          "Name of the solution instance",
        ).nullish(),
        "solutionDependencies": z.array(SolutionDependencyParameterInput)
          .describe("Solution dependencies").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["bulkDeploySolution"],
          "bulkDeploySolution",
          args,
          true,
        ),
    },
    "bulkPublishSolution": {
      description: "Post request for bulk publish",
      arguments: z.object({
        "targets": z.array(BulkPublishTargetDetailsInput).describe(
          "Targets to which solution needs to be published",
        ).nullish(),
        "solutionInstanceName": z.string().describe(
          "Name of the solution instance",
        ).nullish(),
        "solutionDependencies": z.array(SolutionDependencyParameterInput)
          .describe("Solution dependencies").nullish(),
        "solutionConfiguration": z.string().describe(
          "Configuration of solution",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["bulkPublishSolution"],
          "bulkPublishSolution",
          args,
          true,
        ),
    },
    "bulkReviewSolution": {
      description: "Post request for bulk review",
      arguments: z.object({
        "targets": z.array(BulkReviewTargetDetailsInput).describe(
          "Targets to which solution needs to be published",
        ).nullish(),
        "solutionInstanceName": z.string().describe(
          "Name of the solution instance",
        ).nullish(),
        "solutionDependencies": z.array(SolutionDependencyParameterInput)
          .describe("Solution dependencies").nullish(),
        "solutionConfiguration": z.string().describe(
          "Configuration of solution",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["bulkReviewSolution"],
          "bulkReviewSolution",
          args,
          true,
        ),
    },
  },
};
