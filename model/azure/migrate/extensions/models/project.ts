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

// Auto-generated extension model for @swamp/azure/migrate/project
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/projects.
 *
 * Get the project with the specified name.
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-02",
      "2017-11-11-preview",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-02",
      "2017-11-11-preview",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-02",
      "2017-11-11-preview",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-02-02",
      "2017-11-11-preview",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Migrate/projects",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-02",
      "2017-11-11-preview",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Migrate/projects",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-02",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
  "listByProject": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/assessments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-02",
      "2017-11-11-preview",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
  "getKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/keys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-02",
      "2017-11-11-preview",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "projects",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "name",
    },
    "knownApiVersions": [
      "2018-02-02",
      "2017-11-11-preview",
    ],
    "fieldVersions": [
      [
        "eTag",
        "2018-02-02",
        null,
      ],
      [
        "location",
        "2018-02-02",
        null,
      ],
      [
        "tags",
        "2018-02-02",
        null,
      ],
      [
        "properties",
        "2018-02-02",
        null,
      ],
      [
        "properties.customerWorkspaceId",
        "2018-02-02",
        null,
      ],
      [
        "properties.customerWorkspaceLocation",
        "2018-02-02",
        null,
      ],
      [
        "properties.provisioningState",
        "2018-02-02",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ProjectPropertiesInput = z.object({
  "customerWorkspaceId": z.string().describe(
    "ARM ID of the Service Map workspace created by user.",
  ).nullish(),
  "customerWorkspaceLocation": z.string().describe(
    "Location of the Service Map workspace created by user.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the project. Known values: Accepted, Creating, Deleting, Failed, Moving, Succeeded.",
  ).nullish(),
});

const ProjectPropertiesCreate: z.ZodType = z.object({
  "customerWorkspaceId": z.string().nullish(),
  "customerWorkspaceLocation": z.string().nullish(),
  "provisioningState": z.string().nullish(),
});

const ProjectPropertiesUpdate: z.ZodType = z.object({
  "customerWorkspaceId": z.string().nullish(),
  "customerWorkspaceLocation": z.string().nullish(),
  "provisioningState": z.string().nullish(),
});

const ProjectProperties = z.looseObject({
  "createdTimestamp": z.string().describe(
    "Time when this project was created. Date-Time represented in ISO-8601 format.",
  ).nullish(),
  "updatedTimestamp": z.string().describe(
    "Time when this project was last updated. Date-Time represented in ISO-8601 format.",
  ).nullish(),
  "discoveryStatus": z.string().describe(
    "Reports whether project is under discovery.",
  ).nullish(),
  "customerWorkspaceId": z.string().describe(
    "ARM ID of the Service Map workspace created by user.",
  ).nullish(),
  "customerWorkspaceLocation": z.string().describe(
    "Location of the Service Map workspace created by user.",
  ).nullish(),
  "lastDiscoveryTimestamp": z.string().describe(
    "Time when this project was created. Date-Time represented in ISO-8601 format. This value will be null until discovery is complete.",
  ).nullish(),
  "lastDiscoverySessionId": z.string().describe(
    "Session id of the last discovery.",
  ).nullish(),
  "numberOfGroups": z.number().int().describe(
    "Number of groups created in the project.",
  ).nullish(),
  "numberOfMachines": z.number().int().describe(
    "Number of machines in the project.",
  ).nullish(),
  "numberOfAssessments": z.number().int().describe(
    "Number of assessments created in the project.",
  ).nullish(),
  "lastAssessmentTimestamp": z.string().describe(
    "Time when last assessment was created. Date-Time represented in ISO-8601 format. This value will be null until assessment is created.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state of the project.")
    .nullish(),
});

const Project = z.looseObject({
  "id": z.string().describe(
    "Path reference to this project /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}",
  ).nullish(),
  "name": z.string().describe("Name of the project.").nullish(),
  "type": z.string().describe(
    "Type of the object = [Microsoft.Migrate/projects].",
  ).nullish(),
  "eTag": z.string().describe("For optimistic concurrency control.").nullish(),
  "location": z.string().describe("Azure location in which project is created.")
    .nullish(),
  "tags": z.unknown().describe("Tags provided by Azure Tagging service.")
    .nullish(),
  "properties": ProjectProperties.describe("Properties of the project.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "eTag": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.unknown().nullish(),
  "properties": ProjectPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "eTag": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.unknown().nullish(),
  "properties": ProjectPropertiesUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the project (path parameter projectName).",
  ).optional(),
  "eTag": z.string().describe("For optimistic concurrency control.").nullish(),
  "location": z.string().describe("Azure location in which project is created.")
    .nullish(),
  "tags": z.unknown().describe("Tags provided by Azure Tagging service.")
    .nullish(),
  "properties": ProjectPropertiesInput.describe("Properties of the project.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Migrate/projects. Registered at `@swamp/azure/migrate/project`. */
export const model = {
  type: "@swamp/azure/migrate/project",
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
      description: "Microsoft.Migrate/projects as last read from Azure",
      schema: Project,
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
      description: "A project found by list, named from its ARM ID",
      schema: Project,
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
        "Create the project, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Standard request header. Used by service to respond to client in appropriate language.",
        ).optional(),
      }),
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
      description: "Get the project with the specified name.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Standard request header. Used by service to respond to client in appropriate language.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the project is gone.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Standard request header. Used by service to respond to client in appropriate language.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update a project with specified name. Supports partial updates, for example only tags can be provided.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Standard request header. Used by service to respond to client in appropriate language.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete the project. Deleting non-existent project is a no-operation.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Standard request header. Used by service to respond to client in appropriate language.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List project resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "Accept-Language": z.string().describe(
          "Standard request header. Used by service to respond to client in appropriate language.",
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
    "listByProject": {
      description: "Get all assessments created in the project.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Standard request header. Used by service to respond to client in appropriate language.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByProject"],
          "listByProject",
          args,
          false,
        ),
    },
    "getKeys": {
      description:
        "Gets the Log Analytics Workspace ID and Primary Key for the specified project.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Standard request header. Used by service to respond to client in appropriate language.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getKeys"],
          "getKeys",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
