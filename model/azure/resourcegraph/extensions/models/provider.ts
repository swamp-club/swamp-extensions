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

// Auto-generated extension model for @swamp/azure/resourcegraph/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ResourceGraph operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "generateQuery": {
    "verb": "POST",
    "path": "/providers/Microsoft.ResourceGraph/generateQuery",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "history",
        "wire": "history",
      },
      {
        "arg": "prompt",
        "wire": "prompt",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-01-preview",
    ],
  },
  "resourceChangeDetails": {
    "verb": "POST",
    "path": "/providers/Microsoft.ResourceGraph/resourceChangeDetails",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
      {
        "arg": "changeIds",
        "wire": "changeIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2020-09-01-preview",
      "2020-04-01-preview",
      "2018-09-01-preview",
    ],
  },
  "resourceChanges": {
    "verb": "POST",
    "path": "/providers/Microsoft.ResourceGraph/resourceChanges",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
      {
        "arg": "subscriptionId",
        "wire": "subscriptionId",
      },
      {
        "arg": "interval",
        "wire": "interval",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "table",
        "wire": "table",
      },
      {
        "arg": "fetchPropertyChanges",
        "wire": "fetchPropertyChanges",
      },
      {
        "arg": "fetchSnapshots",
        "wire": "fetchSnapshots",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2020-09-01-preview",
      "2020-04-01-preview",
      "2018-09-01-preview",
    ],
  },
  "resources": {
    "verb": "POST",
    "path": "/providers/Microsoft.ResourceGraph/resources",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "subscriptions",
        "wire": "subscriptions",
      },
      {
        "arg": "managementGroups",
        "wire": "managementGroups",
      },
      {
        "arg": "query",
        "wire": "query",
      },
      {
        "arg": "options",
        "wire": "options",
      },
      {
        "arg": "facets",
        "wire": "facets",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2023-09-01-preview",
      "2022-10-01",
      "2021-06-01-preview",
      "2021-03-01",
      "2020-04-01-preview",
      "2019-04-01",
      "2018-09-01-preview",
    ],
  },
  "resourcesHistory": {
    "verb": "POST",
    "path": "/providers/Microsoft.ResourceGraph/resourcesHistory",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "subscriptions",
        "wire": "subscriptions",
      },
      {
        "arg": "query",
        "wire": "query",
      },
      {
        "arg": "options",
        "wire": "options",
      },
      {
        "arg": "managementGroups",
        "wire": "managementGroups",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2021-06-01-preview",
      "2020-04-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "generateQuery": {
    "provider": "Microsoft.ResourceGraph",
    "resourceType": "generateQuery",
    "instancePath": "/providers/Microsoft.ResourceGraph/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2023-09-01-preview",
    ],
    "fieldVersions": [],
  },
  "resourceChangeDetails": {
    "provider": "Microsoft.ResourceGraph",
    "resourceType": "resourceChangeDetails",
    "instancePath": "/providers/Microsoft.ResourceGraph/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2024-04-01",
      "2020-09-01-preview",
      "2020-04-01-preview",
      "2018-09-01-preview",
    ],
    "fieldVersions": [],
  },
  "resourceChanges": {
    "provider": "Microsoft.ResourceGraph",
    "resourceType": "resourceChanges",
    "instancePath": "/providers/Microsoft.ResourceGraph/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2024-04-01",
      "2020-09-01-preview",
      "2020-04-01-preview",
      "2018-09-01-preview",
    ],
    "fieldVersions": [],
  },
  "resources": {
    "provider": "Microsoft.ResourceGraph",
    "resourceType": "resources",
    "instancePath": "/providers/Microsoft.ResourceGraph/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2024-04-01",
      "2023-09-01-preview",
      "2022-10-01",
      "2021-06-01-preview",
      "2021-03-01",
      "2020-04-01-preview",
      "2019-04-01",
      "2018-09-01-preview",
    ],
    "fieldVersions": [],
  },
  "resourcesHistory": {
    "provider": "Microsoft.ResourceGraph",
    "resourceType": "resourcesHistory",
    "instancePath": "/providers/Microsoft.ResourceGraph/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2024-04-01",
      "2021-06-01-preview",
      "2020-04-01-preview",
    ],
    "fieldVersions": [],
  },
};

const HistoryContextInput = z.object({
  "content": z.string().describe("Content generated by a given role"),
  "role": z.string().describe(
    "Role which generates the content e.g., user, assistant or system Known values: user, assistant, system.",
  ),
});

const ResourceChangesRequestParametersIntervalInput = z.object({
  "start": z.string().describe(
    "A datetime indicating the inclusive/closed start of the time interval, i.e. `[`**`start`**`, end)`. Specifying a `start` that occurs chronologically after `end` will result in an error.",
  ),
  "end": z.string().describe(
    "A datetime indicating the exclusive/open end of the time interval, i.e. `[start, `**`end`**`)`. Specifying an `end` that occurs chronologically before `start` will result in an error.",
  ),
});

const QueryRequestOptionsInput = z.object({
  "$skipToken": z.string().describe(
    "Continuation token for pagination, capturing the next page size and offset, as well as the context of the query.",
  ).nullish(),
  "$top": z.number().int().describe(
    "The maximum number of rows that the query should return. Overrides the page size when ```$skipToken``` property is present.",
  ).nullish(),
  "$skip": z.number().int().describe(
    "The number of rows to skip from the beginning of the results. Overrides the next page offset when ```$skipToken``` property is present.",
  ).nullish(),
  "resultFormat": z.enum(["table", "objectArray"]).describe(
    "Defines in which format query result returned.",
  ).nullish(),
  "allowPartialScopes": z.boolean().describe(
    "Only applicable for tenant and management group level queries to decide whether to allow partial scopes for result in case the number of subscriptions exceed allowed limits.",
  ).nullish(),
  "authorizationScopeFilter": z.enum([
    "AtScopeAndBelow",
    "AtScopeAndAbove",
    "AtScopeExact",
    "AtScopeAboveAndBelow",
  ]).describe(
    "Defines what level of authorization resources should be returned based on the which subscriptions and management groups are passed as scopes.",
  ).nullish(),
});

const FacetRequestOptionsInput = z.object({
  "sortBy": z.string().describe(
    "The column name or query expression to sort on. Defaults to count if not present.",
  ).nullish(),
  "sortOrder": z.enum(["asc", "desc"]).describe(
    "The sorting order by the selected column (count by default).",
  ).nullish(),
  "filter": z.string().describe(
    "Specifies the filter condition for the 'where' clause which will be run on main query's result, just before the actual faceting.",
  ).nullish(),
  "$top": z.number().int().describe(
    "The maximum number of facet rows that should be returned.",
  ).nullish(),
});

const FacetRequestInput = z.object({
  "expression": z.string().describe(
    "The column or list of columns to summarize by",
  ),
  "options": FacetRequestOptionsInput.describe(
    "The options for facet evaluation",
  ).nullish(),
});

const DateTimeIntervalInput = z.object({
  "start": z.string().describe(
    "A datetime indicating the inclusive/closed start of the time interval, i.e. `[`**`start`**`, end)`. Specifying a `start` that occurs chronologically after `end` will result in an error.",
  ),
  "end": z.string().describe(
    "A datetime indicating the exclusive/open end of the time interval, i.e. `[start, `**`end`**`)`. Specifying an `end` that occurs chronologically before `start` will result in an error.",
  ),
});

const ResourcesHistoryRequestOptionsInput = z.object({
  "interval": DateTimeIntervalInput.describe(
    "The time interval used to fetch history.",
  ).nullish(),
  "$top": z.number().int().describe(
    "The maximum number of rows that the query should return. Overrides the page size when ```$skipToken``` property is present.",
  ).nullish(),
  "$skip": z.number().int().describe(
    "The number of rows to skip from the beginning of the results. Overrides the next page offset when ```$skipToken``` property is present.",
  ).nullish(),
  "$skipToken": z.string().describe(
    "Continuation token for pagination, capturing the next page size and offset, as well as the context of the query.",
  ).nullish(),
  "resultFormat": z.enum(["table", "objectArray"]).describe(
    "Defines in which format query result returned.",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
});

/** Swamp extension model for Microsoft.ResourceGraph operations. Registered at `@swamp/azure/resourcegraph/provider`. */
export const model = {
  type: "@swamp/azure/resourcegraph/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "generateQuery": {
      description: "Generates ARG query for a given user prompt.",
      arguments: z.object({
        "history": z.array(HistoryContextInput).describe(
          "A collection of chat history to provide context in query generation",
        ).nullish(),
        "prompt": z.string().describe("Prompt text from user").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["generateQuery"],
          OPS["generateQuery"],
          "generateQuery",
          args,
          false,
        ),
    },
    "resourceChangeDetails": {
      description: "Get resource change details.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Specifies the list of resources for a change details request.",
        ).nullish(),
        "changeIds": z.array(z.string()).describe(
          "Specifies the list of change IDs for a change details request.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["resourceChangeDetails"],
          OPS["resourceChangeDetails"],
          "resourceChangeDetails",
          args,
          false,
        ),
    },
    "resourceChanges": {
      description: "List changes to a resource for a given time interval.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Specifies the list of resources for a changes request.",
        ).nullish(),
        "subscriptionId": z.string().describe(
          "The subscription id of resources to query the changes from.",
        ).nullish(),
        "interval": ResourceChangesRequestParametersIntervalInput.describe(
          "Specifies the date and time interval for a changes request.",
        ).nullish(),
        "$skipToken": z.string().describe(
          "Acts as the continuation token for paged responses.",
        ).nullish(),
        "$top": z.number().int().describe(
          "The maximum number of changes the client can accept in a paged response.",
        ).nullish(),
        "table": z.string().describe("The table name to query resources from.")
          .nullish(),
        "fetchPropertyChanges": z.boolean().describe(
          "The flag if set to true will fetch property changes",
        ).nullish(),
        "fetchSnapshots": z.boolean().describe(
          "The flag if set to true will fetch change snapshots",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["resourceChanges"],
          OPS["resourceChanges"],
          "resourceChanges",
          args,
          false,
        ),
    },
    "resources": {
      description:
        "Queries the resources managed by Azure Resource Manager for scopes specified in the request.",
      arguments: z.object({
        "subscriptions": z.array(z.string()).describe(
          "Azure subscriptions against which to execute the query.",
        ).nullish(),
        "managementGroups": z.array(z.string()).describe(
          "Azure management groups against which to execute the query. Example: [ 'mg1', 'mg2' ]",
        ).nullish(),
        "query": z.string().describe("The resources query.").nullish(),
        "options": QueryRequestOptionsInput.describe(
          "The query evaluation options",
        ).nullish(),
        "facets": z.array(FacetRequestInput).describe(
          "An array of facet requests to be computed against the query result.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["resources"],
          OPS["resources"],
          "resources",
          args,
          false,
        ),
    },
    "resourcesHistory": {
      description:
        "List all snapshots of a resource for a given time interval.",
      arguments: z.object({
        "subscriptions": z.array(z.string()).describe(
          "Azure subscriptions against which to execute the query.",
        ).nullish(),
        "query": z.string().describe("The resources query.").nullish(),
        "options": ResourcesHistoryRequestOptionsInput.describe(
          "The history request evaluation options",
        ).nullish(),
        "managementGroups": z.array(z.string()).describe(
          "Azure management groups against which to execute the query. Example: [ 'mg1', 'mg2' ]",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["resourcesHistory"],
          OPS["resourcesHistory"],
          "resourcesHistory",
          args,
          false,
        ),
    },
  },
};
