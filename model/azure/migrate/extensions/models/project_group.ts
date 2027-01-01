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

// Auto-generated extension model for @swamp/azure/migrate/project-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/projects/groups.
 *
 * Get information related to a specific group in the project. Returns a json object of type 'group' as specified in the models section.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/groups/{groupName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/groups/{groupName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/groups/{groupName}",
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
  "list:listByProject": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/groups",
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
    "resourceType": "projects/groups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/groups/{groupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "groupName": "name",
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
        "properties",
        "2018-02-02",
        null,
      ],
      [
        "properties.machines",
        "2018-02-02",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const GroupPropertiesInput = z.object({
  "machines": z.array(z.string()).describe(
    "List of machine names that are part of this group.",
  ),
});

const GroupPropertiesCreate: z.ZodType = z.object({
  "machines": z.array(z.string()).nullish(),
});

const GroupProperties = z.looseObject({
  "machines": z.array(z.string()).describe(
    "List of machine names that are part of this group.",
  ).nullish(),
  "assessments": z.array(z.string()).describe(
    "List of References to Assessments created on this group.",
  ).nullish(),
  "createdTimestamp": z.string().describe(
    "Time when this project was created. Date-Time represented in ISO-8601 format.",
  ).nullish(),
  "updatedTimestamp": z.string().describe(
    "Time when this project was last updated. Date-Time represented in ISO-8601 format.",
  ).nullish(),
});

const Group = z.looseObject({
  "id": z.string().describe(
    "Path reference to this group. /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/groups/{groupName}",
  ).nullish(),
  "name": z.string().describe("Name of the group.").nullish(),
  "eTag": z.string().describe("For optimistic concurrency control.").nullish(),
  "type": z.string().describe(
    "Type of the object = [Microsoft.Migrate/projects/groups].",
  ).nullish(),
  "properties": GroupProperties.describe("Properties of the group.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "eTag": z.string().nullish(),
  "properties": GroupPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
    "Name of the project-group (path parameter groupName).",
  ).optional(),
  "eTag": z.string().describe("For optimistic concurrency control.").nullish(),
  "properties": GroupPropertiesInput.describe("Properties of the group.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Migrate/projects/groups. Registered at `@swamp/azure/migrate/project-group`. */
export const model = {
  type: "@swamp/azure/migrate/project-group",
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
      description: "Microsoft.Migrate/projects/groups as last read from Azure",
      schema: Group,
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
      description: "A project-group found by list, named from its ARM ID",
      schema: Group,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the project-group, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Get information related to a specific group in the project. Returns a json object of type 'group' as specified in the models section.",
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
        "Refresh stored state from Azure; records notFound when the project-group is gone.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Standard request header. Used by service to respond to client in appropriate language.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Delete the group from the project. The machines remain in the project. Deleting a non-existent group results in a no-operation.",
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
        "List project-group resources; each is stored as an item named from its ARM ID. Operations: listByProject.",
      arguments: z.object({
        listOperation: z.enum(["listByProject"]).default("listByProject")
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
  },
};
