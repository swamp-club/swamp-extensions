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

// Auto-generated extension model for @swamp/azure/securityinsights/case-relation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SecurityInsights/cases/relations.
 *
 * Gets a case relation.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{operationalInsightsResourceProvider}/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/cases/{caseId}/relations/{relationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{operationalInsightsResourceProvider}/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/cases/{caseId}/relations/{relationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{operationalInsightsResourceProvider}/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/cases/{caseId}/relations/{relationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-01-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{operationalInsightsResourceProvider}/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/cases/{caseId}/relations",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$top",
        "wire": "$top",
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
      "2019-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "cases/relations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{operationalInsightsResourceProvider}/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/cases/{caseId}/relations/{relationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "operationalInsightsResourceProvider":
        "operationalInsightsResourceProvider",
      "workspaceName": "workspaceName",
      "caseId": "caseId",
      "relationName": "name",
    },
    "knownApiVersions": [
      "2019-01-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const RelationNodeInput = z.object({
  "relationNodeId": z.string().describe("Relation Node Id").nullish(),
  "etag": z.string().describe("Etag for relation node").nullish(),
  "relationAdditionalProperties": z.record(z.string(), z.string().nullable())
    .describe("Additional set of properties").nullish(),
});

const RelationsModelInputPropertiesInput = z.object({
  "relationName": z.string().describe("Name of relation").nullish(),
  "sourceRelationNode": RelationNodeInput.describe("Relation source node")
    .nullish(),
  "targetRelationNode": RelationNodeInput.describe("Relation target node")
    .nullish(),
});

const RelationNodeCreate: z.ZodType = z.object({
  "relationNodeId": z.string().nullish(),
  "etag": z.string().nullish(),
  "relationAdditionalProperties": z.record(z.string(), z.string().nullable())
    .nullish(),
});

const RelationsModelInputPropertiesCreate: z.ZodType = z.object({
  "relationName": z.string().nullish(),
  "sourceRelationNode": RelationNodeCreate.nullish(),
  "targetRelationNode": RelationNodeCreate.nullish(),
});

const CaseRelationProperties = z.looseObject({
  "relationName": z.string().describe("Name of relation").nullish(),
  "bookmarkId": z.string().describe("The case related bookmark id").nullish(),
  "caseIdentifier": z.string().describe("The case identifier").nullish(),
  "bookmarkName": z.string().describe("The case related bookmark name")
    .nullish(),
});

const CaseRelation = z.looseObject({
  "id": z.string().describe("Azure resource Id").nullish(),
  "name": z.string().describe("Azure resource name").nullish(),
  "type": z.string().describe("Azure resource type").nullish(),
  "kind": z.string().describe("The type of relation node").nullish(),
  "etag": z.string().describe("ETag for relation").nullish(),
  "properties": CaseRelationProperties.describe("Case relation properties")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "etag": z.string().nullish(),
  "properties": RelationsModelInputPropertiesCreate.nullish(),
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
  "operationalInsightsResourceProvider": z.string().describe(
    "Path parameter operationalInsightsResourceProvider.",
  ).optional(),
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "caseId": z.string().describe("Path parameter caseId.").optional(),
  "name": z.string().describe(
    "Name of the case-relation (path parameter relationName).",
  ).optional(),
  "etag": z.string().describe("ETag for relation").nullish(),
  "properties": RelationsModelInputPropertiesInput.describe(
    "Relation input properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.SecurityInsights/cases/relations. Registered at `@swamp/azure/securityinsights/case-relation`. */
export const model = {
  type: "@swamp/azure/securityinsights/case-relation",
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
        "Microsoft.SecurityInsights/cases/relations as last read from Azure",
      schema: CaseRelation,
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
      description: "A case-relation found by list, named from its ARM ID",
      schema: CaseRelation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the case-relation, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a case relation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the case-relation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete the case relation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List case-relation resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "Filters the results, based on a Boolean condition. Optional.",
        ).optional(),
        "$orderby": z.string().describe("Sorts the results. Optional.")
          .optional(),
        "$top": z.number().int().describe(
          "Returns only the first n results. Optional.",
        ).optional(),
        "$skipToken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional.",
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
