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

// Auto-generated extension model for @swamp/azure/network/route-filter
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/routeFilters.
 *
 * Route Filter Resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/routeFilters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
    ],
  },
  "routeFilterRulesDelete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}/routeFilterRules/{ruleName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
    ],
    "pathArgs": {
      "ruleName": "ruleName",
    },
  },
  "routeFilterRulesGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}/routeFilterRules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
    ],
    "pathArgs": {
      "ruleName": "ruleName",
    },
  },
  "routeFilterRulesCreateOrUpdate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}/routeFilterRules/{ruleName}",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "idArg",
        "wire": "id",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "locationArg",
        "wire": "location",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
    ],
    "pathArgs": {
      "ruleName": "ruleName",
    },
  },
  "listByRouteFilter": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}/routeFilterRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "routeFilters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "routeFilterName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties.rules[].name",
        "2017-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RouteFilterRulePropertiesFormatInput = z.object({
  "access": z.string().describe(
    "The access type of the rule. Known values: Allow, Deny.",
  ),
  "routeFilterRuleType": z.string().describe(
    "The rule type of the rule. Known values: Community.",
  ),
  "communities": z.array(z.string()).describe(
    "The collection for bgp community values to filter on. e.g. ['12076:5010','12076:5020'].",
  ),
});

const RouteFilterRuleInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": RouteFilterRulePropertiesFormatInput.describe(
    "Properties of the route filter rule.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "location": z.string().describe("Resource location.").nullish(),
});

const RouteFilterPropertiesFormatInput = z.object({
  "rules": z.array(RouteFilterRuleInput).describe(
    "Collection of RouteFilterRules contained within a route filter.",
  ).nullish(),
});

const RouteFilterRulePropertiesFormatCreate: z.ZodType = z.object({
  "access": z.string().nullish(),
  "routeFilterRuleType": z.string().nullish(),
  "communities": z.array(z.string()).nullish(),
});

const RouteFilterRuleCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": RouteFilterRulePropertiesFormatCreate.nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
});

const RouteFilterPropertiesFormatCreate: z.ZodType = z.object({
  "rules": z.array(RouteFilterRuleCreate).nullish(),
});

const RouteFilterRulePropertiesFormat = z.looseObject({
  "access": z.string().describe("The access type of the rule.").nullish(),
  "routeFilterRuleType": z.string().describe("The rule type of the rule.")
    .nullish(),
  "communities": z.array(z.string()).describe(
    "The collection for bgp community values to filter on. e.g. ['12076:5010','12076:5020'].",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the route filter rule resource.",
  ).nullish(),
});

const RouteFilterRule = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": RouteFilterRulePropertiesFormat.describe(
    "Properties of the route filter rule.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const AdvertisedPublicPrefixProperties = z.looseObject({
  "prefix": z.string().describe("Advertised Public Prefix.").nullish(),
  "validationId": z.string().describe(
    "Validation string that contains circuit peering info.",
  ).nullish(),
  "signature": z.string().describe(
    "Signed string generated by encrypting validationId with a private key.",
  ).nullish(),
  "validationState": z.string().describe(
    "Advertised Public Prefix State that denotes if the prefix is validated or not.",
  ).nullish(),
});

const ExpressRouteCircuitPeeringConfig = z.looseObject({
  "advertisedPublicPrefixes": z.array(z.string()).describe(
    "The reference to AdvertisedPublicPrefixes.",
  ).nullish(),
  "advertisedCommunities": z.array(z.string()).describe(
    "The communities of bgp peering. Specified for microsoft peering.",
  ).nullish(),
  "advertisedPublicPrefixesState": z.string().describe(
    "The advertised public prefix state of the Peering resource.",
  ).nullish(),
  "legacyMode": z.number().int().describe("The legacy mode of the peering.")
    .nullish(),
  "customerASN": z.number().int().describe("The CustomerASN of the peering.")
    .nullish(),
  "routingRegistryName": z.string().describe(
    "The RoutingRegistryName of the configuration.",
  ).nullish(),
  "advertisedPublicPrefixInfo": z.array(AdvertisedPublicPrefixProperties)
    .describe("List of Prefix information required to perform validation.")
    .nullish(),
});

const ExpressRouteCircuitStats = z.looseObject({
  "primarybytesIn": z.number().int().describe(
    "The Primary BytesIn of the peering.",
  ).nullish(),
  "primarybytesOut": z.number().int().describe(
    "The primary BytesOut of the peering.",
  ).nullish(),
  "secondarybytesIn": z.number().int().describe(
    "The secondary BytesIn of the peering.",
  ).nullish(),
  "secondarybytesOut": z.number().int().describe(
    "The secondary BytesOut of the peering.",
  ).nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const Ipv6ExpressRouteCircuitPeeringConfig = z.looseObject({
  "primaryPeerAddressPrefix": z.string().describe("The primary address prefix.")
    .nullish(),
  "secondaryPeerAddressPrefix": z.string().describe(
    "The secondary address prefix.",
  ).nullish(),
  "microsoftPeeringConfig": ExpressRouteCircuitPeeringConfig.describe(
    "The Microsoft peering configuration.",
  ).nullish(),
  "routeFilter": SubResource.describe(
    "The reference to the RouteFilter resource.",
  ).nullish(),
  "state": z.string().describe("The state of peering.").nullish(),
});

const ExpressRouteConnectionId = z.looseObject({
  "id": z.string().describe("The ID of the ExpressRouteConnection.").nullish(),
});

const Ipv6CircuitConnectionConfig = z.looseObject({
  "addressPrefix": z.string().describe(
    "/125 IP address space to carve out customer addresses for global reach.",
  ).nullish(),
  "circuitConnectionStatus": z.string().describe(
    "Express Route Circuit connection state.",
  ).nullish(),
});

const ExpressRouteCircuitConnectionPropertiesFormat = z.looseObject({
  "expressRouteCircuitPeering": SubResource.describe(
    "Reference to Express Route Circuit Private Peering Resource of the circuit initiating connection.",
  ).nullish(),
  "peerExpressRouteCircuitPeering": SubResource.describe(
    "Reference to Express Route Circuit Private Peering Resource of the peered circuit.",
  ).nullish(),
  "addressPrefix": z.string().describe(
    "/29 IP address space to carve out Customer addresses for tunnels.",
  ).nullish(),
  "authorizationKey": z.string().describe("The authorization key.").nullish(),
  "ipv6CircuitConnectionConfig": Ipv6CircuitConnectionConfig.describe(
    "IPv6 Address PrefixProperties of the express route circuit connection.",
  ).nullish(),
  "circuitConnectionStatus": z.string().describe(
    "Express Route Circuit connection state.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the express route circuit connection resource.",
  ).nullish(),
});

const ExpressRouteCircuitConnection = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the express route circuit connection.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": ExpressRouteCircuitConnectionPropertiesFormat.describe(
    "Properties of the express route circuit connection.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const PeerExpressRouteCircuitConnectionPropertiesFormat = z.looseObject({
  "expressRouteCircuitPeering": SubResource.describe(
    "Reference to Express Route Circuit Private Peering Resource of the circuit.",
  ).nullish(),
  "peerExpressRouteCircuitPeering": SubResource.describe(
    "Reference to Express Route Circuit Private Peering Resource of the peered circuit.",
  ).nullish(),
  "addressPrefix": z.string().describe(
    "/29 IP address space to carve out Customer addresses for tunnels.",
  ).nullish(),
  "circuitConnectionStatus": z.string().describe(
    "Express Route Circuit connection state.",
  ).nullish(),
  "connectionName": z.string().describe(
    "The name of the express route circuit connection resource.",
  ).nullish(),
  "authResourceGuid": z.string().describe(
    "The resource guid of the authorization used for the express route circuit connection.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the peer express route circuit connection resource.",
  ).nullish(),
});

const PeerExpressRouteCircuitConnection = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": PeerExpressRouteCircuitConnectionPropertiesFormat.describe(
    "Properties of the peer express route circuit connection.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ExpressRouteCircuitPeeringPropertiesFormat = z.looseObject({
  "peeringType": z.string().describe("The peering type.").nullish(),
  "state": z.string().describe("The peering state.").nullish(),
  "azureASN": z.number().int().describe("The Azure ASN.").nullish(),
  "peerASN": z.number().int().describe("The peer ASN.").nullish(),
  "primaryPeerAddressPrefix": z.string().describe("The primary address prefix.")
    .nullish(),
  "secondaryPeerAddressPrefix": z.string().describe(
    "The secondary address prefix.",
  ).nullish(),
  "primaryAzurePort": z.string().describe("The primary port.").nullish(),
  "secondaryAzurePort": z.string().describe("The secondary port.").nullish(),
  "sharedKey": z.string().meta({ sensitive: true }).describe("The shared key.")
    .nullish(),
  "vlanId": z.number().int().describe("The VLAN ID.").nullish(),
  "microsoftPeeringConfig": ExpressRouteCircuitPeeringConfig.describe(
    "The Microsoft peering configuration.",
  ).nullish(),
  "stats": ExpressRouteCircuitStats.describe(
    "The peering stats of express route circuit.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the express route circuit peering resource.",
  ).nullish(),
  "gatewayManagerEtag": z.string().describe("The GatewayManager Etag.")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "Who was the last to modify the peering.",
  ).nullish(),
  "routeFilter": SubResource.describe(
    "The reference to the RouteFilter resource.",
  ).nullish(),
  "ipv6PeeringConfig": Ipv6ExpressRouteCircuitPeeringConfig.describe(
    "The IPv6 peering configuration.",
  ).nullish(),
  "expressRouteConnection": ExpressRouteConnectionId.describe(
    "The ExpressRoute connection.",
  ).nullish(),
  "connections": z.array(ExpressRouteCircuitConnection).describe(
    "The list of circuit connections associated with Azure Private Peering for this circuit.",
  ).nullish(),
  "peeredConnections": z.array(PeerExpressRouteCircuitConnection).describe(
    "The list of peered circuit connections associated with Azure Private Peering for this circuit.",
  ).nullish(),
});

const ExpressRouteCircuitPeering = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the peering.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": ExpressRouteCircuitPeeringPropertiesFormat.describe(
    "Properties of the express route circuit peering.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const RouteFilterPropertiesFormat = z.looseObject({
  "rules": z.array(RouteFilterRule).describe(
    "Collection of RouteFilterRules contained within a route filter.",
  ).nullish(),
  "peerings": z.array(ExpressRouteCircuitPeering).describe(
    "A collection of references to express route circuit peerings.",
  ).nullish(),
  "ipv6Peerings": z.array(ExpressRouteCircuitPeering).describe(
    "A collection of references to express route circuit ipv6 peerings.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the route filter resource.",
  ).nullish(),
});

const RouteFilter = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the route filter.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": RouteFilterPropertiesFormat.describe(
    "Properties of the route filter.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": RouteFilterPropertiesFormatCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the route-filter (path parameter routeFilterName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": RouteFilterPropertiesFormatInput.describe(
    "Properties of the route filter.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/routeFilters. Registered at `@swamp/azure/network/route-filter`. */
export const model = {
  type: "@swamp/azure/network/route-filter",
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
      toVersion: "2026.12.23.1",
      description: "API versions added: 2026-07-01",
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
      description: "Microsoft.Network/routeFilters as last read from Azure",
      schema: RouteFilter,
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
      description: "A route-filter found by list, named from its ARM ID",
      schema: RouteFilter,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the route-filter, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified route filter.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Expands referenced express route bgp peering resources.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the route-filter is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Expands referenced express route bgp peering resources.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates tags of a route filter.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified route filter.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List route-filter resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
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
    "routeFilterRulesDelete": {
      description: "Deletes the specified rule from a route filter.",
      arguments: z.object({
        "ruleName": z.string().describe("Path parameter ruleName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["routeFilterRulesDelete"],
          "routeFilterRulesDelete",
          args,
          true,
        ),
    },
    "routeFilterRulesGet": {
      description: "Gets the specified rule from a route filter.",
      arguments: z.object({
        "ruleName": z.string().describe("Path parameter ruleName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["routeFilterRulesGet"],
          "routeFilterRulesGet",
          args,
          false,
        ),
    },
    "routeFilterRulesCreateOrUpdate": {
      description: "Creates or updates a route in the specified route filter.",
      arguments: z.object({
        "ruleName": z.string().describe("Path parameter ruleName."),
        "idArg": z.string().describe("Resource ID.").nullish(),
        "propertiesArg": RouteFilterRulePropertiesFormatInput.describe(
          "Properties of the route filter rule.",
        ).nullish(),
        "nameArg": z.string().describe(
          "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
        ).nullish(),
        "locationArg": z.string().describe("Resource location.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["routeFilterRulesCreateOrUpdate"],
          "routeFilterRulesCreateOrUpdate",
          args,
          true,
        ),
    },
    "listByRouteFilter": {
      description: "Gets all RouteFilterRules in a route filter.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByRouteFilter"],
          "listByRouteFilter",
          args,
          false,
        ),
    },
  },
};
