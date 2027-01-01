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

// Auto-generated extension model for @swamp/azure/operationalinsights/query-pack-query
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OperationalInsights/queryPacks/queries.
 *
 * A Log Analytics QueryPack-Query definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/queryPacks/{queryPackName}/queries/{id}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2019-09-01-preview",
      "2019-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/queryPacks/{queryPackName}/queries/{id}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2019-09-01-preview",
      "2019-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/queryPacks/{queryPackName}/queries/{id}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2019-09-01-preview",
      "2019-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/queryPacks/{queryPackName}/queries/{id}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2019-09-01-preview",
      "2019-09-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/queryPacks/{queryPackName}/queries",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "includeBody",
        "wire": "includeBody",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2019-09-01-preview",
      "2019-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OperationalInsights",
    "resourceType": "queryPacks/queries",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/queryPacks/{queryPackName}/queries/{id}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "queryPackName": "queryPackName",
      "id": "name",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2019-09-01-preview",
      "2019-09-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const LogAnalyticsQueryPackQueryPropertiesRelatedInput = z.object({
  "categories": z.array(z.string()).describe(
    "The related categories for the function.",
  ).nullish(),
  "resourceTypes": z.array(z.string()).describe(
    "The related resource types for the function.",
  ).nullish(),
  "solutions": z.array(z.string()).describe(
    "The related Log Analytics solutions for the function.",
  ).nullish(),
});

const LogAnalyticsQueryPackQueryPropertiesInput = z.object({
  "displayName": z.string().describe(
    "Unique display name for your query within the Query Pack.",
  ),
  "description": z.string().describe("Description of the query.").nullish(),
  "body": z.string().describe("Body of the query."),
  "related": LogAnalyticsQueryPackQueryPropertiesRelatedInput.describe(
    "The related metadata items for the function.",
  ).nullish(),
  "tags": z.record(z.string(), z.array(z.string()).nullable()).describe(
    "Tags associated with the query.",
  ).nullish(),
  "properties": z.unknown().describe(
    "Additional properties that can be set for the query.",
  ).nullish(),
});

const LogAnalyticsQueryPackQueryPropertiesRelatedCreate: z.ZodType = z.object({
  "categories": z.array(z.string()).nullish(),
  "resourceTypes": z.array(z.string()).nullish(),
  "solutions": z.array(z.string()).nullish(),
});

const LogAnalyticsQueryPackQueryPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "body": z.string().nullish(),
  "related": LogAnalyticsQueryPackQueryPropertiesRelatedCreate.nullish(),
  "tags": z.record(z.string(), z.array(z.string()).nullable()).nullish(),
  "properties": z.unknown().nullish(),
});

const LogAnalyticsQueryPackQueryPropertiesRelatedUpdate: z.ZodType = z.object({
  "categories": z.array(z.string()).nullish(),
  "resourceTypes": z.array(z.string()).nullish(),
  "solutions": z.array(z.string()).nullish(),
});

const LogAnalyticsQueryPackQueryPropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "body": z.string().nullish(),
  "related": LogAnalyticsQueryPackQueryPropertiesRelatedUpdate.nullish(),
  "tags": z.record(z.string(), z.array(z.string()).nullable()).nullish(),
  "properties": z.unknown().nullish(),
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

const LogAnalyticsQueryPackQueryPropertiesRelated = z.looseObject({
  "categories": z.array(z.string()).describe(
    "The related categories for the function.",
  ).nullish(),
  "resourceTypes": z.array(z.string()).describe(
    "The related resource types for the function.",
  ).nullish(),
  "solutions": z.array(z.string()).describe(
    "The related Log Analytics solutions for the function.",
  ).nullish(),
});

const LogAnalyticsQueryPackQueryProperties = z.looseObject({
  "id": z.string().describe(
    "The unique ID of your application. This field cannot be changed.",
  ).nullish(),
  "displayName": z.string().describe(
    "Unique display name for your query within the Query Pack.",
  ).nullish(),
  "timeCreated": z.string().describe(
    "Creation Date for the Log Analytics Query, in ISO 8601 format.",
  ).nullish(),
  "timeModified": z.string().describe(
    "Last modified date of the Log Analytics Query, in ISO 8601 format.",
  ).nullish(),
  "author": z.string().describe("Object Id of user creating the query.")
    .nullish(),
  "description": z.string().describe("Description of the query.").nullish(),
  "body": z.string().describe("Body of the query.").nullish(),
  "related": LogAnalyticsQueryPackQueryPropertiesRelated.describe(
    "The related metadata items for the function.",
  ).nullish(),
  "tags": z.record(z.string(), z.array(z.string()).nullable()).describe(
    "Tags associated with the query.",
  ).nullish(),
  "properties": z.unknown().describe(
    "Additional properties that can be set for the query.",
  ).nullish(),
});

const LogAnalyticsQueryPackQuery = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The id of a specific query defined in the Log Analytics QueryPack",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": LogAnalyticsQueryPackQueryProperties.describe(
    "Properties that define an Log Analytics QueryPack-Query resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": LogAnalyticsQueryPackQueryPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": LogAnalyticsQueryPackQueryPropertiesUpdate.nullish(),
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
  "queryPackName": z.string().describe("Path parameter queryPackName.")
    .optional(),
  "name": z.string().describe(
    "Name of the query-pack-query (path parameter id).",
  ).optional(),
  "properties": LogAnalyticsQueryPackQueryPropertiesInput.describe(
    "Properties that define an Log Analytics QueryPack-Query resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.OperationalInsights/queryPacks/queries. Registered at `@swamp/azure/operationalinsights/query-pack-query`. */
export const model = {
  type: "@swamp/azure/operationalinsights/query-pack-query",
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
        "Microsoft.OperationalInsights/queryPacks/queries as last read from Azure",
      schema: LogAnalyticsQueryPackQuery,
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
      description: "A query-pack-query found by list, named from its ARM ID",
      schema: LogAnalyticsQueryPackQuery,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the query-pack-query, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets a specific Log Analytics Query defined within a Log Analytics QueryPack.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the query-pack-query is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Adds or Updates a specific Query within a Log Analytics QueryPack.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a specific Query defined within an Log Analytics QueryPack.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List query-pack-query resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe("Maximum items returned in page.")
          .optional(),
        "includeBody": z.boolean().describe(
          "Flag indicating whether or not to return the body of each applicable query. If false, only return the query information.",
        ).optional(),
        "$skipToken": z.string().describe(
          "Base64 encoded token used to fetch the next page of items. Default is null.",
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
