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

// Auto-generated extension model for @swamp/azure/migrate/migrate-project-solution
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/migrateProjects/solutions.
 *
 * Gets a solution in the migrate project.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/solutions/{solutionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/solutions/{solutionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/solutions/{solutionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/solutions/{solutionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
  "list:listSolutions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/solutions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
  "cleanupData": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/solutions/{solutionName}/cleanupData",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
  "getConfig": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/solutions/{solutionName}/getConfig",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "migrateProjects/solutions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/solutions/{solutionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "migrateProjectName": "migrateProjectName",
      "solutionName": "name",
    },
    "knownApiVersions": [
      "2023-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SolutionSummaryInput = z.object({});

const SolutionDetailsInput = z.object({
  "groupCount": z.number().int().describe(
    "Gets or sets the count of groups reported by the solution.",
  ).nullish(),
  "assessmentCount": z.number().int().describe(
    "Gets or sets the count of assessments reported by the solution.",
  ).nullish(),
  "extendedDetails": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the extended details reported by the solution.",
  ).nullish(),
});

const SolutionPropertiesInput = z.object({
  "tool": z.string().describe(
    "Gets or sets the tool being used in the solution. Known values: ServerDiscovery, ServerAssessment, ServerMigration, Cloudamize, Turbonomic, Zerto, CorentTech, ServerAssessmentV1, ServerMigration_Replication, Carbonite, DataMigrationAssistant, DatabaseMigrationService, Device42, JetStream, RackWare, UnifyCloud, Flexera, ServerDiscovery_Import, Lakeside, AppServiceMigrationAssistant, Movere, CloudSphere, Modernization, ServerMigration_DataReplication, Unknown.",
  ).nullish(),
  "purpose": z.string().describe(
    "Gets or sets the purpose of the solution. Known values: Discovery, Assessment, Migration.",
  ).nullish(),
  "goal": z.string().describe(
    "Gets or sets the goal of the solution. Known values: Servers, Databases, DesktopVirtualization, WebApplications, DataCenter.",
  ).nullish(),
  "status": z.string().describe(
    "Gets or sets the current status of the solution. Known values: Inactive, Active.",
  ).nullish(),
  "cleanupState": z.string().describe(
    "Gets or sets the cleanup state of the solution. Known values: None, Started, InProgress, Completed, Failed.",
  ).nullish(),
  "summary": SolutionSummaryInput.describe(
    "Gets or sets the summary of the solution.",
  ).nullish(),
  "details": SolutionDetailsInput.describe(
    "Gets or sets the details of the solution.",
  ).nullish(),
});

const SolutionSummaryCreate: z.ZodType = z.object({});

const SolutionDetailsCreate: z.ZodType = z.object({
  "groupCount": z.number().int().nullish(),
  "assessmentCount": z.number().int().nullish(),
  "extendedDetails": z.record(z.string(), z.string().nullable()).nullish(),
});

const SolutionPropertiesCreate: z.ZodType = z.object({
  "tool": z.string().nullish(),
  "purpose": z.string().nullish(),
  "goal": z.string().nullish(),
  "status": z.string().nullish(),
  "cleanupState": z.string().nullish(),
  "summary": SolutionSummaryCreate.nullish(),
  "details": SolutionDetailsCreate.nullish(),
});

const SolutionSummaryUpdate: z.ZodType = z.object({});

const SolutionDetailsUpdate: z.ZodType = z.object({
  "groupCount": z.number().int().nullish(),
  "assessmentCount": z.number().int().nullish(),
  "extendedDetails": z.record(z.string(), z.string().nullable()).nullish(),
});

const SolutionPropertiesUpdate: z.ZodType = z.object({
  "tool": z.string().nullish(),
  "purpose": z.string().nullish(),
  "goal": z.string().nullish(),
  "status": z.string().nullish(),
  "cleanupState": z.string().nullish(),
  "summary": SolutionSummaryUpdate.nullish(),
  "details": SolutionDetailsUpdate.nullish(),
});

const SolutionSummary = z.looseObject({
  "instanceType": z.string().describe("Gets the Instance type.").nullish(),
});

const SolutionDetails = z.looseObject({
  "groupCount": z.number().int().describe(
    "Gets or sets the count of groups reported by the solution.",
  ).nullish(),
  "assessmentCount": z.number().int().describe(
    "Gets or sets the count of assessments reported by the solution.",
  ).nullish(),
  "extendedDetails": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the extended details reported by the solution.",
  ).nullish(),
});

const SolutionProperties = z.looseObject({
  "tool": z.string().describe(
    "Gets or sets the tool being used in the solution.",
  ).nullish(),
  "purpose": z.string().describe("Gets or sets the purpose of the solution.")
    .nullish(),
  "goal": z.string().describe("Gets or sets the goal of the solution.")
    .nullish(),
  "status": z.string().describe(
    "Gets or sets the current status of the solution.",
  ).nullish(),
  "cleanupState": z.string().describe(
    "Gets or sets the cleanup state of the solution.",
  ).nullish(),
  "summary": SolutionSummary.describe(
    "Gets or sets the summary of the solution.",
  ).nullish(),
  "details": SolutionDetails.describe(
    "Gets or sets the details of the solution.",
  ).nullish(),
});

const Solution = z.looseObject({
  "id": z.string().describe(
    "Gets the relative URL to get to this REST resource.",
  ).nullish(),
  "name": z.string().describe("Gets the name of this REST resource.").nullish(),
  "type": z.string().describe("Gets the type of this REST resource.").nullish(),
  "etag": z.string().describe(
    "Gets or sets the ETAG for optimistic concurrency control.",
  ).nullish(),
  "properties": SolutionProperties.describe(
    "Gets or sets the properties of the solution.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "etag": z.string().nullish(),
  "properties": SolutionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "etag": z.string().nullish(),
  "properties": SolutionPropertiesUpdate.nullish(),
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
  "migrateProjectName": z.string().describe(
    "Path parameter migrateProjectName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the migrate-project-solution (path parameter solutionName).",
  ).optional(),
  "etag": z.string().describe(
    "Gets or sets the ETAG for optimistic concurrency control.",
  ).nullish(),
  "properties": SolutionPropertiesInput.describe(
    "Gets or sets the properties of the solution.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/migrateProjects/solutions. Registered at `@swamp/azure/migrate/migrate-project-solution`. */
export const model = {
  type: "@swamp/azure/migrate/migrate-project-solution",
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
        "Microsoft.Migrate/migrateProjects/solutions as last read from Azure",
      schema: Solution,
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
        "A migrate-project-solution found by list, named from its ARM ID",
      schema: Solution,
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
        "Create the migrate-project-solution, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a solution in the migrate project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the migrate-project-solution is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update a solution with specified name. Supports partial updates, for example only tags can be provided.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete the solution. Deleting non-existent project is a no-operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List migrate-project-solution resources; each is stored as an item named from its ARM ID. Operations: listSolutions.",
      arguments: z.object({
        listOperation: z.enum(["listSolutions"]).default("listSolutions")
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
    "cleanupData": {
      description: "Cleanup the solution data in the migrate project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cleanupData"],
          "cleanupData",
          args,
          true,
        ),
    },
    "getConfig": {
      description: "Gets the config for the solution in the migrate project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getConfig"],
          "getConfig",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
