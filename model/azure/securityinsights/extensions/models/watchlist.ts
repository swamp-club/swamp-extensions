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

// Auto-generated extension model for @swamp/azure/securityinsights/watchlist
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SecurityInsights/watchlists.
 *
 * Represents a Watchlist in Azure Security Insights.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/watchlists/{watchlistAlias}",
    "lro": true,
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/watchlists/{watchlistAlias}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/watchlists/{watchlistAlias}",
    "lro": true,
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/watchlists",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "watchlists",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/watchlists/{watchlistAlias}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "watchlistAlias": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties",
        "2021-10-01",
        null,
      ],
      [
        "properties.watchlistId",
        "2021-10-01",
        null,
      ],
      [
        "properties.displayName",
        "2021-10-01",
        null,
      ],
      [
        "properties.provider",
        "2021-10-01",
        null,
      ],
      [
        "properties.source",
        "2021-10-01",
        null,
      ],
      [
        "properties.sourceType",
        "2024-09-01",
        null,
      ],
      [
        "properties.created",
        "2021-10-01",
        null,
      ],
      [
        "properties.updated",
        "2021-10-01",
        null,
      ],
      [
        "properties.createdBy",
        "2021-10-01",
        null,
      ],
      [
        "properties.createdBy.objectId",
        "2021-10-01",
        null,
      ],
      [
        "properties.updatedBy",
        "2021-10-01",
        null,
      ],
      [
        "properties.updatedBy.objectId",
        "2021-10-01",
        null,
      ],
      [
        "properties.description",
        "2021-10-01",
        null,
      ],
      [
        "properties.watchlistType",
        "2021-10-01",
        null,
      ],
      [
        "properties.watchlistAlias",
        "2021-10-01",
        null,
      ],
      [
        "properties.isDeleted",
        "2021-10-01",
        null,
      ],
      [
        "properties.labels",
        "2021-10-01",
        null,
      ],
      [
        "properties.defaultDuration",
        "2021-10-01",
        null,
      ],
      [
        "properties.tenantId",
        "2021-10-01",
        null,
      ],
      [
        "properties.numberOfLinesToSkip",
        "2021-10-01",
        null,
      ],
      [
        "properties.rawContent",
        "2021-10-01",
        null,
      ],
      [
        "properties.itemsSearchKey",
        "2021-10-01",
        null,
      ],
      [
        "properties.contentType",
        "2021-10-01",
        null,
      ],
      [
        "properties.uploadStatus",
        "2021-10-01",
        null,
      ],
      [
        "etag",
        "2021-10-01",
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

const WatchlistPropertiesInput = z.object({
  "watchlistId": z.string().describe("The id (a Guid) of the watchlist")
    .nullish(),
  "displayName": z.string().describe("The display name of the watchlist"),
  "provider": z.string().describe("The provider of the watchlist"),
  "source": z.string().describe(
    "The filename of the watchlist, called 'source'",
  ).nullish(),
  "sourceType": z.string().describe(
    "The sourceType of the watchlist Known values: Local, AzureStorage.",
  ).nullish(),
  "created": z.string().describe("The time the watchlist was created")
    .nullish(),
  "updated": z.string().describe("The last time the watchlist was updated")
    .nullish(),
  "createdBy": UserInfoInput.describe(
    "Describes a user that created the watchlist",
  ).nullish(),
  "updatedBy": UserInfoInput.describe(
    "Describes a user that updated the watchlist",
  ).nullish(),
  "description": z.string().describe("A description of the watchlist")
    .nullish(),
  "watchlistType": z.string().describe("The type of the watchlist").nullish(),
  "watchlistAlias": z.string().describe("The alias of the watchlist").nullish(),
  "isDeleted": z.boolean().describe(
    "A flag that indicates if the watchlist is deleted or not",
  ).nullish(),
  "labels": z.array(z.string()).describe(
    "List of labels relevant to this watchlist",
  ).nullish(),
  "defaultDuration": z.string().describe(
    "The default duration of a watchlist (in ISO 8601 duration format)",
  ).nullish(),
  "tenantId": z.string().describe("The tenantId where the watchlist belongs to")
    .nullish(),
  "numberOfLinesToSkip": z.number().int().describe(
    "The number of lines in a csv/tsv content to skip before the header",
  ).nullish(),
  "rawContent": z.string().describe(
    "The raw content that represents to watchlist items to create. In case of csv/tsv content type, it's the content of the file that will parsed by the endpoint",
  ).nullish(),
  "itemsSearchKey": z.string().describe(
    "The search key is used to optimize query performance when using watchlists for joins with other data. For example, enable a column with IP addresses to be the designated SearchKey field, then use this field as the key field when joining to other event data by IP address.",
  ),
  "contentType": z.string().describe(
    "The content type of the raw content. Example : text/csv or text/tsv",
  ).nullish(),
  "uploadStatus": z.string().describe(
    "The status of the Watchlist upload : New, InProgress or Complete. **Note** : When a Watchlist upload status is InProgress, the Watchlist cannot be deleted",
  ).nullish(),
});

const UserInfoCreate: z.ZodType = z.object({
  "objectId": z.string().nullable().nullish(),
});

const WatchlistPropertiesCreate: z.ZodType = z.object({
  "watchlistId": z.string().nullish(),
  "displayName": z.string().nullish(),
  "provider": z.string().nullish(),
  "source": z.string().nullish(),
  "sourceType": z.string().nullish(),
  "created": z.string().nullish(),
  "updated": z.string().nullish(),
  "createdBy": UserInfoCreate.nullish(),
  "updatedBy": UserInfoCreate.nullish(),
  "description": z.string().nullish(),
  "watchlistType": z.string().nullish(),
  "watchlistAlias": z.string().nullish(),
  "isDeleted": z.boolean().nullish(),
  "labels": z.array(z.string()).nullish(),
  "defaultDuration": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "numberOfLinesToSkip": z.number().int().nullish(),
  "rawContent": z.string().nullish(),
  "itemsSearchKey": z.string().nullish(),
  "contentType": z.string().nullish(),
  "uploadStatus": z.string().nullish(),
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

const WatchlistProperties = z.looseObject({
  "watchlistId": z.string().describe("The id (a Guid) of the watchlist")
    .nullish(),
  "displayName": z.string().describe("The display name of the watchlist")
    .nullish(),
  "provider": z.string().describe("The provider of the watchlist").nullish(),
  "source": z.string().describe(
    "The filename of the watchlist, called 'source'",
  ).nullish(),
  "sourceType": z.string().describe("The sourceType of the watchlist")
    .nullish(),
  "created": z.string().describe("The time the watchlist was created")
    .nullish(),
  "updated": z.string().describe("The last time the watchlist was updated")
    .nullish(),
  "createdBy": UserInfo.describe("Describes a user that created the watchlist")
    .nullish(),
  "updatedBy": UserInfo.describe("Describes a user that updated the watchlist")
    .nullish(),
  "description": z.string().describe("A description of the watchlist")
    .nullish(),
  "watchlistType": z.string().describe("The type of the watchlist").nullish(),
  "watchlistAlias": z.string().describe("The alias of the watchlist").nullish(),
  "isDeleted": z.boolean().describe(
    "A flag that indicates if the watchlist is deleted or not",
  ).nullish(),
  "labels": z.array(z.string()).describe(
    "List of labels relevant to this watchlist",
  ).nullish(),
  "defaultDuration": z.string().describe(
    "The default duration of a watchlist (in ISO 8601 duration format)",
  ).nullish(),
  "tenantId": z.string().describe("The tenantId where the watchlist belongs to")
    .nullish(),
  "numberOfLinesToSkip": z.number().int().describe(
    "The number of lines in a csv/tsv content to skip before the header",
  ).nullish(),
  "rawContent": z.string().describe(
    "The raw content that represents to watchlist items to create. In case of csv/tsv content type, it's the content of the file that will parsed by the endpoint",
  ).nullish(),
  "itemsSearchKey": z.string().describe(
    "The search key is used to optimize query performance when using watchlists for joins with other data. For example, enable a column with IP addresses to be the designated SearchKey field, then use this field as the key field when joining to other event data by IP address.",
  ).nullish(),
  "contentType": z.string().describe(
    "The content type of the raw content. Example : text/csv or text/tsv",
  ).nullish(),
  "uploadStatus": z.string().describe(
    "The status of the Watchlist upload : New, InProgress or Complete. **Note** : When a Watchlist upload status is InProgress, the Watchlist cannot be deleted",
  ).nullish(),
  "provisioningState": z.string().describe("Describes provisioning state")
    .nullish(),
});

const Watchlist = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The watchlist alias").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": WatchlistProperties.describe("Watchlist properties").nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": WatchlistPropertiesCreate.nullish(),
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
    "Name of the watchlist (path parameter watchlistAlias).",
  ).optional(),
  "properties": WatchlistPropertiesInput.describe("Watchlist properties")
    .nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
});

/** Swamp extension model for Microsoft.SecurityInsights/watchlists. Registered at `@swamp/azure/securityinsights/watchlist`. */
export const model = {
  type: "@swamp/azure/securityinsights/watchlist",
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
        "Microsoft.SecurityInsights/watchlists as last read from Azure",
      schema: Watchlist,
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
      description: "A watchlist found by list, named from its ARM ID",
      schema: Watchlist,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the watchlist, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a watchlist, without its watchlist items.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the watchlist is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a watchlist.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List watchlist resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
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
