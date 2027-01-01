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

// Auto-generated extension model for @swamp/azure/customerinsights/hub-view
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CustomerInsights/hubs/views.
 *
 * Gets a view in the hub.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/views/{viewName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/views/{viewName}",
    "lro": false,
    "query": [
      {
        "arg": "userId",
        "wire": "userId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/views/{viewName}",
    "lro": false,
    "query": [
      {
        "arg": "userId",
        "wire": "userId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
  "list:listByHub": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/views",
    "lro": false,
    "query": [
      {
        "arg": "userId",
        "wire": "userId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CustomerInsights",
    "resourceType": "hubs/views",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/views/{viewName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "hubName": "hubName",
      "viewName": "name",
    },
    "knownApiVersions": [
      "2017-04-26",
      "2017-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ViewInput = z.object({
  "userId": z.string().describe("the user ID.").nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "Localized display name for the view.",
  ).nullish(),
  "definition": z.string().describe("View definition."),
});

const ViewCreate: z.ZodType = z.object({
  "userId": z.string().nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).nullish(),
  "definition": z.string().nullish(),
});

const View = z.looseObject({
  "viewName": z.string().describe("Name of the view.").nullish(),
  "userId": z.string().describe("the user ID.").nullish(),
  "tenantId": z.string().describe("the hub name.").nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "Localized display name for the view.",
  ).nullish(),
  "definition": z.string().describe("View definition.").nullish(),
  "changed": z.string().describe("Date time when view was last modified.")
    .nullish(),
  "created": z.string().describe("Date time when view was created.").nullish(),
});

const ViewResourceFormat = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": View.describe("The view in Customer 360 web application.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ViewCreate.nullish(),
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
  "hubName": z.string().describe("Path parameter hubName.").optional(),
  "name": z.string().describe("Name of the hub-view (path parameter viewName).")
    .optional(),
  "properties": ViewInput.describe("The view in Customer 360 web application.")
    .nullish(),
});

/** Swamp extension model for Microsoft.CustomerInsights/hubs/views. Registered at `@swamp/azure/customerinsights/hub-view`. */
export const model = {
  type: "@swamp/azure/customerinsights/hub-view",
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
        "Microsoft.CustomerInsights/hubs/views as last read from Azure",
      schema: ViewResourceFormat,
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
      description: "A hub-view found by list, named from its ARM ID",
      schema: ViewResourceFormat,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the hub-view, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "userId": z.string().describe(
          "The user ID. Use * to retrieve hub level view.",
        ),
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
      description: "Gets a view in the hub.",
      arguments: z.object({
        "userId": z.string().describe(
          "The user ID. Use * to retrieve hub level view.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the hub-view is gone.",
      arguments: z.object({
        "userId": z.string().describe(
          "The user ID. Use * to retrieve hub level view.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a view in the specified hub.",
      arguments: z.object({
        "userId": z.string().describe(
          "The user ID. Use * to retrieve hub level view.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List hub-view resources; each is stored as an item named from its ARM ID. Operations: listByHub.",
      arguments: z.object({
        listOperation: z.enum(["listByHub"]).default("listByHub")
          .describe("Which list operation to call"),
        "userId": z.string().describe(
          "The user ID. Use * to retrieve hub level views.",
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
