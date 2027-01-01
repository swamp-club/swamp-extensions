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

// Auto-generated extension model for @swamp/azure/securityinsights/bookmark
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SecurityInsights/bookmarks.
 *
 * Represents a bookmark in Azure Security Insights.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/bookmarks/{bookmarkId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
      "2020-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/bookmarks/{bookmarkId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
      "2020-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/bookmarks/{bookmarkId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
      "2020-01-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/bookmarks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
      "2020-01-01",
    ],
  },
  "expand": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/bookmarks/{bookmarkId}/expand",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "endTime",
        "wire": "endTime",
      },
      {
        "arg": "expansionId",
        "wire": "expansionId",
      },
      {
        "arg": "startTime",
        "wire": "startTime",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "bookmarks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/bookmarks/{bookmarkId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "bookmarkId": "name",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
      "2020-01-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties.entityMappings",
        "2025-10-01-preview",
        null,
      ],
      [
        "properties.entityMappings[].entityType",
        "2025-09-01",
        null,
      ],
      [
        "properties.entityMappings[].fieldMappings",
        "2025-09-01",
        null,
      ],
      [
        "properties.entityMappings[].fieldMappings[].identifier",
        "2025-09-01",
        null,
      ],
      [
        "properties.entityMappings[].fieldMappings[].value",
        "2025-09-01",
        null,
      ],
      [
        "properties.tactics",
        "2025-10-01-preview",
        null,
      ],
      [
        "properties.techniques",
        "2025-10-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const UserInfoInput = z.object({
  "objectId": z.string().nullable().describe("The object id of the user.")
    .nullish(),
});

const IncidentInfoInput = z.object({
  "incidentId": z.string().describe("Incident Id").nullish(),
  "severity": z.string().describe(
    "The severity of the incident Known values: High, Medium, Low, Informational.",
  ).nullish(),
  "title": z.string().describe("The title of the incident").nullish(),
  "relationName": z.string().describe("Relation Name").nullish(),
});

const EntityFieldMappingInput = z.object({
  "identifier": z.string().describe("Alert V3 identifier").nullish(),
  "value": z.string().describe("The value of the identifier").nullish(),
});

const BookmarkEntityMappingsInput = z.object({
  "entityType": z.string().describe("The entity type").nullish(),
  "fieldMappings": z.array(EntityFieldMappingInput).describe(
    "Array of fields mapping for that entity type",
  ).nullish(),
});

const BookmarkPropertiesInput = z.object({
  "created": z.string().describe("The time the bookmark was created").nullish(),
  "createdBy": UserInfoInput.describe(
    "Describes a user that created the bookmark",
  ).nullish(),
  "displayName": z.string().describe("The display name of the bookmark"),
  "labels": z.array(z.string()).describe(
    "List of labels relevant to this bookmark",
  ).nullish(),
  "notes": z.string().describe("The notes of the bookmark").nullish(),
  "query": z.string().describe("The query of the bookmark."),
  "queryResult": z.string().describe("The query result of the bookmark.")
    .nullish(),
  "updated": z.string().describe("The last time the bookmark was updated")
    .nullish(),
  "updatedBy": UserInfoInput.describe(
    "Describes a user that updated the bookmark",
  ).nullish(),
  "eventTime": z.string().describe("The bookmark event time").nullish(),
  "queryStartTime": z.string().describe("The start time for the query")
    .nullish(),
  "queryEndTime": z.string().describe("The end time for the query").nullish(),
  "incidentInfo": IncidentInfoInput.describe(
    "Describes an incident that relates to bookmark",
  ).nullish(),
  "entityMappings": z.array(BookmarkEntityMappingsInput).describe(
    "Describes the entity mappings of the bookmark",
  ).nullish(),
  "tactics": z.array(z.string()).describe("A list of relevant mitre attacks")
    .nullish(),
  "techniques": z.array(z.string()).describe(
    "A list of relevant mitre techniques",
  ).nullish(),
});

const UserInfoCreate: z.ZodType = z.object({
  "objectId": z.string().nullable().nullish(),
});

const IncidentInfoCreate: z.ZodType = z.object({
  "incidentId": z.string().nullish(),
  "severity": z.string().nullish(),
  "title": z.string().nullish(),
  "relationName": z.string().nullish(),
});

const EntityFieldMappingCreate: z.ZodType = z.object({
  "identifier": z.string().nullish(),
  "value": z.string().nullish(),
});

const BookmarkEntityMappingsCreate: z.ZodType = z.object({
  "entityType": z.string().nullish(),
  "fieldMappings": z.array(EntityFieldMappingCreate).nullish(),
});

const BookmarkPropertiesCreate: z.ZodType = z.object({
  "created": z.string().nullish(),
  "createdBy": UserInfoCreate.nullish(),
  "displayName": z.string().nullish(),
  "labels": z.array(z.string()).nullish(),
  "notes": z.string().nullish(),
  "query": z.string().nullish(),
  "queryResult": z.string().nullish(),
  "updated": z.string().nullish(),
  "updatedBy": UserInfoCreate.nullish(),
  "eventTime": z.string().nullish(),
  "queryStartTime": z.string().nullish(),
  "queryEndTime": z.string().nullish(),
  "incidentInfo": IncidentInfoCreate.nullish(),
  "entityMappings": z.array(BookmarkEntityMappingsCreate).nullish(),
  "tactics": z.array(z.string()).nullish(),
  "techniques": z.array(z.string()).nullish(),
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

const UserInfo = z.looseObject({
  "email": z.string().describe("The email of the user.").nullish(),
  "name": z.string().describe("The name of the user.").nullish(),
  "objectId": z.string().nullable().describe("The object id of the user.")
    .nullish(),
});

const IncidentInfo = z.looseObject({
  "incidentId": z.string().describe("Incident Id").nullish(),
  "severity": z.string().describe("The severity of the incident").nullish(),
  "title": z.string().describe("The title of the incident").nullish(),
  "relationName": z.string().describe("Relation Name").nullish(),
});

const EntityFieldMapping = z.looseObject({
  "identifier": z.string().describe("Alert V3 identifier").nullish(),
  "value": z.string().describe("The value of the identifier").nullish(),
});

const BookmarkEntityMappings = z.looseObject({
  "entityType": z.string().describe("The entity type").nullish(),
  "fieldMappings": z.array(EntityFieldMapping).describe(
    "Array of fields mapping for that entity type",
  ).nullish(),
});

const BookmarkProperties = z.looseObject({
  "created": z.string().describe("The time the bookmark was created").nullish(),
  "createdBy": UserInfo.describe("Describes a user that created the bookmark")
    .nullish(),
  "displayName": z.string().describe("The display name of the bookmark")
    .nullish(),
  "labels": z.array(z.string()).describe(
    "List of labels relevant to this bookmark",
  ).nullish(),
  "notes": z.string().describe("The notes of the bookmark").nullish(),
  "query": z.string().describe("The query of the bookmark.").nullish(),
  "queryResult": z.string().describe("The query result of the bookmark.")
    .nullish(),
  "updated": z.string().describe("The last time the bookmark was updated")
    .nullish(),
  "updatedBy": UserInfo.describe("Describes a user that updated the bookmark")
    .nullish(),
  "eventTime": z.string().describe("The bookmark event time").nullish(),
  "queryStartTime": z.string().describe("The start time for the query")
    .nullish(),
  "queryEndTime": z.string().describe("The end time for the query").nullish(),
  "incidentInfo": IncidentInfo.describe(
    "Describes an incident that relates to bookmark",
  ).nullish(),
  "entityMappings": z.array(BookmarkEntityMappings).describe(
    "Describes the entity mappings of the bookmark",
  ).nullish(),
  "tactics": z.array(z.string()).describe("A list of relevant mitre attacks")
    .nullish(),
  "techniques": z.array(z.string()).describe(
    "A list of relevant mitre techniques",
  ).nullish(),
});

const Bookmark = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Bookmark ID").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BookmarkProperties.describe("Bookmark properties").nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BookmarkPropertiesCreate.nullish(),
  "etag": z.string().nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the bookmark (path parameter bookmarkId).",
  ).optional(),
  "properties": BookmarkPropertiesInput.describe("Bookmark properties")
    .nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
});

/** Swamp extension model for Microsoft.SecurityInsights/bookmarks. Registered at `@swamp/azure/securityinsights/bookmark`. */
export const model = {
  type: "@swamp/azure/securityinsights/bookmark",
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
        "Microsoft.SecurityInsights/bookmarks as last read from Azure",
      schema: Bookmark,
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
      description: "A bookmark found by list, named from its ARM ID",
      schema: Bookmark,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the bookmark, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a bookmark.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the bookmark is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete the bookmark.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List bookmark resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "expand": {
      description: "Expand an bookmark",
      arguments: z.object({
        "endTime": z.string().describe(
          "The end date filter, so the only expansion results returned are before this date.",
        ).nullish(),
        "expansionId": z.string().describe(
          "The Id of the expansion to perform.",
        ).nullish(),
        "startTime": z.string().describe(
          "The start date filter, so the only expansion results returned are after this date.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["expand"], "expand", args, true),
    },
  },
};
