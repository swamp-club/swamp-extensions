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

// Auto-generated extension model for @swamp/azure/management/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Management operations with no resource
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
  "checkNameAvailability": {
    "verb": "POST",
    "path": "/providers/Microsoft.Management/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
      "2020-02-01",
      "2019-11-01",
      "2018-03-01-preview",
      "2018-01-01-preview",
    ],
  },
  "entitiesList": {
    "verb": "POST",
    "path": "/providers/Microsoft.Management/getEntities",
    "lro": false,
    "query": [
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$search",
        "wire": "$search",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$view",
        "wire": "$view",
      },
      {
        "arg": "groupName",
        "wire": "groupName",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
      "2020-02-01",
      "2019-11-01",
      "2018-03-01-preview",
      "2018-01-01-preview",
    ],
    "headers": [
      {
        "arg": "Cache-Control",
        "wire": "Cache-Control",
      },
    ],
  },
  "managementGroupsList": {
    "verb": "GET",
    "path": "/providers/Microsoft.Management/managementGroups",
    "lro": false,
    "query": [
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
      "2020-02-01",
      "2019-11-01",
      "2018-03-01-preview",
      "2018-01-01-preview",
      "2017-11-01-preview",
      "2017-08-31-preview",
    ],
    "headers": [
      {
        "arg": "Cache-Control",
        "wire": "Cache-Control",
      },
    ],
  },
  "startTenantBackfill": {
    "verb": "POST",
    "path": "/providers/Microsoft.Management/startTenantBackfill",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
      "2020-02-01",
      "2019-11-01",
      "2018-03-01-preview",
    ],
  },
  "tenantBackfillStatus": {
    "verb": "POST",
    "path": "/providers/Microsoft.Management/tenantBackfillStatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
      "2020-02-01",
      "2019-11-01",
      "2018-03-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkNameAvailability": {
    "provider": "Microsoft.Management",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.Management/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2024-02-01-preview",
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
      "2020-02-01",
      "2019-11-01",
      "2018-03-01-preview",
      "2018-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "entitiesList": {
    "provider": "Microsoft.Management",
    "resourceType": "getEntities",
    "instancePath": "/providers/Microsoft.Management/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2024-02-01-preview",
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
      "2020-02-01",
      "2019-11-01",
      "2018-03-01-preview",
      "2018-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "managementGroupsList": {
    "provider": "Microsoft.Management",
    "resourceType": "managementGroups",
    "instancePath": "/providers/Microsoft.Management/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2024-02-01-preview",
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
      "2020-02-01",
      "2019-11-01",
      "2018-03-01-preview",
      "2018-01-01-preview",
      "2017-11-01-preview",
      "2017-08-31-preview",
    ],
    "fieldVersions": [],
  },
  "startTenantBackfill": {
    "provider": "Microsoft.Management",
    "resourceType": "startTenantBackfill",
    "instancePath": "/providers/Microsoft.Management/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2024-02-01-preview",
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
      "2020-02-01",
      "2019-11-01",
      "2018-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "tenantBackfillStatus": {
    "provider": "Microsoft.Management",
    "resourceType": "tenantBackfillStatus",
    "instancePath": "/providers/Microsoft.Management/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2024-02-01-preview",
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
      "2020-02-01",
      "2019-11-01",
      "2018-03-01-preview",
    ],
    "fieldVersions": [],
  },
};

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
});

/** Swamp extension model for Microsoft.Management operations. Registered at `@swamp/azure/management/provider`. */
export const model = {
  type: "@swamp/azure/management/provider",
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
    "checkNameAvailability": {
      description:
        "Checks if the specified management group name is valid and unique",
      arguments: z.object({
        "name": z.string().describe("the name to check for availability")
          .nullish(),
        "type": z.literal("Microsoft.Management/managementGroups").describe(
          "fully qualified resource type which includes provider namespace",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkNameAvailability"],
          OPS["checkNameAvailability"],
          "checkNameAvailability",
          args,
          false,
        ),
    },
    "entitiesList": {
      description:
        "List all entities (Management Groups, Subscriptions, etc.) for the authenticated user.",
      arguments: z.object({
        "Cache-Control": z.string().describe(
          "Indicates whether the request should utilize any caches. Populate the header with 'no-cache' value to bypass existing caches.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Page continuation token is only used if a previous operation returned a partial result.\nIf a previous response contains a nextLink element, the value of the nextLink element will include a token parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$skip": z.number().int().describe(
          "Number of entities to skip over when retrieving results. Passing this in will override $skipToken.",
        ).optional(),
        "$top": z.number().int().describe(
          "Number of elements to return when retrieving results. Passing this in will override $skipToken.",
        ).optional(),
        "$select": z.string().describe(
          "This parameter specifies the fields to include in the response. Can include any combination of Name,DisplayName,Type,ParentDisplayNameChain,ParentChain, e.g. '$select=Name,DisplayName,Type,ParentDisplayNameChain,ParentNameChain'. When specified the $select parameter can override select in $skipToken.",
        ).optional(),
        "$search": z.string().describe(
          "The $search parameter is used in conjunction with the $filter parameter to return three different outputs depending on the parameter passed in.\nWith $search=AllowedParents the API will return the entity info of all groups that the requested entity will be able to reparent to as determined by the user's permissions.\nWith $search=AllowedChildren the API will return the entity info of all entities that can be added as children of the requested entity.\nWith $search=ParentAndFirstLevelChildren the API will return the parent and  first level of children that the user has either direct access to or indirect access via one of their descendants.\nWith $search=ParentOnly the API will return only the group if the user has access to at least one of the descendants of the group.\nWith $search=ChildrenOnly the API will return only the first level of children of the group entity info specified in $filter.  The user must have direct access to the children entities or one of it's descendants for it to show up in the results. Known values: AllowedParents, AllowedChildren, ParentAndFirstLevelChildren, ParentOnly, ChildrenOnly.",
        ).optional(),
        "$filter": z.string().describe(
          "The filter parameter allows you to filter on the the name or display name fields. You can check for equality on the name field (e.g. name eq '{entityName}')  and you can check for substrings on either the name or display name fields(e.g. contains(name, '{substringToSearch}'), contains(displayName, '{substringToSearch')). Note that the '{entityName}' and '{substringToSearch}' fields are checked case insensitively.",
        ).optional(),
        "$view": z.string().describe(
          "The view parameter allows clients to filter the type of data that is returned by the getEntities call. Known values: FullHierarchy, GroupsOnly, SubscriptionsOnly, Audit.",
        ).optional(),
        "groupName": z.string().describe(
          "A filter which allows the get entities call to focus on a particular group (i.e. \"$filter=name eq 'groupName'\")",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["entitiesList"],
          OPS["entitiesList"],
          "entitiesList",
          args,
          false,
        ),
    },
    "managementGroupsList": {
      description: "List management groups for the authenticated user.",
      arguments: z.object({
        "Cache-Control": z.string().describe(
          "Indicates whether the request should utilize any caches. Populate the header with 'no-cache' value to bypass existing caches.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Page continuation token is only used if a previous operation returned a partial result.\nIf a previous response contains a nextLink element, the value of the nextLink element will include a token parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["managementGroupsList"],
          OPS["managementGroupsList"],
          "managementGroupsList",
          args,
          false,
        ),
    },
    "startTenantBackfill": {
      description: "Starts backfilling subscriptions for the Tenant.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["startTenantBackfill"],
          OPS["startTenantBackfill"],
          "startTenantBackfill",
          args,
          false,
        ),
    },
    "tenantBackfillStatus": {
      description: "Gets tenant backfill status",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["tenantBackfillStatus"],
          OPS["tenantBackfillStatus"],
          "tenantBackfillStatus",
          args,
          false,
        ),
    },
  },
};
