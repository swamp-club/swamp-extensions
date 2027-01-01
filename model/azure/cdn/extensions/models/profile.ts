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

// Auto-generated extension model for @swamp/azure/cdn/profile
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cdn/profiles.
 *
 * A profile is a logical grouping of endpoints that share the same settings.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/subscriptions/{subscriptionId}/providers/Microsoft.Cdn/profiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "checkEndpointNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/checkEndpointNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
      {
        "arg": "autoGeneratedDomainNameLabelScope",
        "wire": "autoGeneratedDomainNameLabelScope",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
    ],
  },
  "listResourceUsage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/usages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "checkHostNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/checkHostNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "hostName",
        "wire": "hostName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "validateSecret": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/validateSecret",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "secretType",
        "wire": "secretType",
      },
      {
        "arg": "secretSource",
        "wire": "secretSource",
      },
      {
        "arg": "secretVersion",
        "wire": "secretVersion",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
    ],
  },
  "upgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/upgrade",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "wafMappingList",
        "wire": "wafMappingList",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
    ],
  },
  "getLogAnalyticsMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/getLogAnalyticsMetrics",
    "lro": false,
    "query": [
      {
        "arg": "metrics",
        "wire": "metrics",
      },
      {
        "arg": "dateTimeBegin",
        "wire": "dateTimeBegin",
      },
      {
        "arg": "dateTimeEnd",
        "wire": "dateTimeEnd",
      },
      {
        "arg": "granularity",
        "wire": "granularity",
      },
      {
        "arg": "groupBy",
        "wire": "groupBy",
      },
      {
        "arg": "continents",
        "wire": "continents",
      },
      {
        "arg": "countryOrRegions",
        "wire": "countryOrRegions",
      },
      {
        "arg": "customDomains",
        "wire": "customDomains",
      },
      {
        "arg": "protocols",
        "wire": "protocols",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "getLogAnalyticsRankings": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/getLogAnalyticsRankings",
    "lro": false,
    "query": [
      {
        "arg": "rankings",
        "wire": "rankings",
      },
      {
        "arg": "metrics",
        "wire": "metrics",
      },
      {
        "arg": "maxRanking",
        "wire": "maxRanking",
      },
      {
        "arg": "dateTimeBegin",
        "wire": "dateTimeBegin",
      },
      {
        "arg": "dateTimeEnd",
        "wire": "dateTimeEnd",
      },
      {
        "arg": "customDomains",
        "wire": "customDomains",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "getLogAnalyticsLocations": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/getLogAnalyticsLocations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "getLogAnalyticsResources": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/getLogAnalyticsResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "getWafLogAnalyticsMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/getWafLogAnalyticsMetrics",
    "lro": false,
    "query": [
      {
        "arg": "metrics",
        "wire": "metrics",
      },
      {
        "arg": "dateTimeBegin",
        "wire": "dateTimeBegin",
      },
      {
        "arg": "dateTimeEnd",
        "wire": "dateTimeEnd",
      },
      {
        "arg": "granularity",
        "wire": "granularity",
      },
      {
        "arg": "actions",
        "wire": "actions",
      },
      {
        "arg": "groupBy",
        "wire": "groupBy",
      },
      {
        "arg": "ruleTypes",
        "wire": "ruleTypes",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "getWafLogAnalyticsRankings": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/getWafLogAnalyticsRankings",
    "lro": false,
    "query": [
      {
        "arg": "metrics",
        "wire": "metrics",
      },
      {
        "arg": "dateTimeBegin",
        "wire": "dateTimeBegin",
      },
      {
        "arg": "dateTimeEnd",
        "wire": "dateTimeEnd",
      },
      {
        "arg": "maxRanking",
        "wire": "maxRanking",
      },
      {
        "arg": "rankings",
        "wire": "rankings",
      },
      {
        "arg": "actions",
        "wire": "actions",
      },
      {
        "arg": "ruleTypes",
        "wire": "ruleTypes",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "migrationCommit": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/migrationCommit",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
    ],
  },
  "generateSsoUri": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/generateSsoUri",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "listSupportedOptimizationTypes": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/getSupportedOptimizationTypes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
    ],
  },
  "profilesListResourceUsage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/checkResourceUsage",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
    ],
  },
  "cdnCanMigrateToAfd": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/cdnCanMigrateToAfd",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
    ],
  },
  "cdnMigrateToAfd": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/cdnMigrateToAfd",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "skuArg",
        "wire": "sku",
      },
      {
        "arg": "migrationEndpointMappings",
        "wire": "migrationEndpointMappings",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
    ],
  },
  "migrationAbort": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/migrationAbort",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cdn",
    "resourceType": "profiles",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "profileName": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "properties.originResponseTimeoutSeconds",
        "2021-06-01",
        null,
      ],
      [
        "properties.logScrubbing",
        "2024-02-01",
        null,
      ],
      [
        "properties.logScrubbing.state",
        "2024-02-01",
        null,
      ],
      [
        "properties.logScrubbing.scrubbingRules",
        "2024-02-01",
        null,
      ],
      [
        "properties.logScrubbing.scrubbingRules[].matchVariable",
        "2024-02-01",
        null,
      ],
      [
        "properties.logScrubbing.scrubbingRules[].selectorMatchOperator",
        "2024-02-01",
        null,
      ],
      [
        "properties.logScrubbing.scrubbingRules[].selector",
        "2024-02-01",
        null,
      ],
      [
        "properties.logScrubbing.scrubbingRules[].state",
        "2024-02-01",
        null,
      ],
      [
        "sku",
        "2016-04-02",
        null,
      ],
      [
        "sku.name",
        "2016-04-02",
        null,
      ],
      [
        "identity",
        "2023-05-01",
        null,
      ],
      [
        "identity.type",
        "2023-05-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ProfileScrubbingRulesInput = z.object({
  "matchVariable": z.string().describe(
    "The variable to be scrubbed from the logs. Known values: RequestIPAddress, RequestUri, QueryStringArgNames, RequestHeaderNames, RequestCookieNames, RequestBodyPostArgNames, RequestBodyJsonArgNames.",
  ),
  "selectorMatchOperator": z.string().describe(
    "When matchVariable is a collection, operate on the selector to specify which elements in the collection this rule applies to. Known values: EqualsAny, Equals.",
  ),
  "selector": z.string().describe(
    "When matchVariable is a collection, operator used to specify which elements in the collection this rule applies to.",
  ).nullish(),
  "state": z.string().describe(
    "Defines the state of a log scrubbing rule. Default value is enabled. Known values: Enabled, Disabled.",
  ).nullish(),
});

const ProfileLogScrubbingInput = z.object({
  "state": z.string().describe(
    "State of the log scrubbing config. Default value is Enabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "scrubbingRules": z.array(ProfileScrubbingRulesInput).describe(
    "List of log scrubbing rules applied to the Azure Front Door profile logs.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "Name of the pricing tier. Known values: Standard_Verizon, Premium_Verizon, Custom_Verizon, Standard_Akamai, Standard_ChinaCdn, Standard_Microsoft, Standard_AzureFrontDoor, Premium_AzureFrontDoor, Classic_AzureFrontDoor, Standard_955BandWidth_ChinaCdn, Standard_AvgBandWidth_ChinaCdn, StandardPlus_ChinaCdn, StandardPlus_955BandWidth_ChinaCdn, StandardPlus_AvgBandWidth_ChinaCdn.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const ProfileScrubbingRulesCreate: z.ZodType = z.object({
  "matchVariable": z.string().nullish(),
  "selectorMatchOperator": z.string().nullish(),
  "selector": z.string().nullish(),
  "state": z.string().nullish(),
});

const ProfileLogScrubbingCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "scrubbingRules": z.array(ProfileScrubbingRulesCreate).nullish(),
});

const ProfilePropertiesCreate: z.ZodType = z.object({
  "originResponseTimeoutSeconds": z.number().int().nullish(),
  "logScrubbing": ProfileLogScrubbingCreate.nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const ProfileScrubbingRulesUpdate: z.ZodType = z.object({
  "matchVariable": z.string().nullish(),
  "selectorMatchOperator": z.string().nullish(),
  "selector": z.string().nullish(),
  "state": z.string().nullish(),
});

const ProfileLogScrubbingUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "scrubbingRules": z.array(ProfileScrubbingRulesUpdate).nullish(),
});

const ProfilePropertiesUpdateParametersUpdate: z.ZodType = z.object({
  "originResponseTimeoutSeconds": z.number().int().nullish(),
  "logScrubbing": ProfileLogScrubbingUpdate.nullish(),
});

const ResourceReferenceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const ProfileChangeSkuWafMappingInput = z.object({
  "securityPolicyName": z.string().describe("The security policy name."),
  "changeToWafPolicy": ResourceReferenceInput.describe(
    "The new waf resource for the security policy to use.",
  ),
});

const MigrationEndpointMappingInput = z.object({
  "migratedFrom": z.string().describe(
    "Name of the classic CDN profile endpoint.",
  ).nullish(),
  "migratedTo": z.string().describe(
    "Name of the newly created migrated Azure Frontdoor Standard/Premium profile endpoint. This name will replace the name of the classic CDN endpoint resource.",
  ).nullish(),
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

const ProfileScrubbingRules = z.looseObject({
  "matchVariable": z.string().describe(
    "The variable to be scrubbed from the logs.",
  ).nullish(),
  "selectorMatchOperator": z.string().describe(
    "When matchVariable is a collection, operate on the selector to specify which elements in the collection this rule applies to.",
  ).nullish(),
  "selector": z.string().describe(
    "When matchVariable is a collection, operator used to specify which elements in the collection this rule applies to.",
  ).nullish(),
  "state": z.string().describe(
    "Defines the state of a log scrubbing rule. Default value is enabled.",
  ).nullish(),
});

const ProfileLogScrubbing = z.looseObject({
  "state": z.string().describe(
    "State of the log scrubbing config. Default value is Enabled.",
  ).nullish(),
  "scrubbingRules": z.array(ProfileScrubbingRules).describe(
    "List of log scrubbing rules applied to the Azure Front Door profile logs.",
  ).nullish(),
});

const ProfileProperties = z.looseObject({
  "resourceState": z.string().describe("Resource status of the profile.")
    .nullish(),
  "provisioningState": z.string().describe(
    "Provisioning status of the profile.",
  ).nullish(),
  "extendedProperties": z.record(z.string(), z.string().nullable()).describe(
    "Key-Value pair representing additional properties for profiles.",
  ).nullish(),
  "frontDoorId": z.string().describe("The Id of the frontdoor.").nullish(),
  "originResponseTimeoutSeconds": z.number().int().describe(
    "Send and receive timeout on forwarding request to the origin. When timeout is reached, the request fails and returns.",
  ).nullish(),
  "logScrubbing": ProfileLogScrubbing.describe(
    "Defines rules that scrub sensitive fields in the Azure Front Door profile logs.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("Name of the pricing tier.").nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const Profile = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the Azure Front Door Standard or Azure Front Door Premium or CDN profile which is unique within the resource group.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": ProfileProperties.describe(
    "The JSON object that contains the properties required to create a profile.",
  ).nullish(),
  "sku": Sku.describe(
    "The pricing tier (defines Azure Front Door Standard or Premium or a CDN provider, feature list and rate) of the profile.",
  ).nullish(),
  "kind": z.string().describe(
    "Kind of the profile. Used by portal to differentiate traditional CDN profile and new AFD profile.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ProfilePropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "properties": ProfilePropertiesUpdateParametersUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "sku"];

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
    "Name of the profile (path parameter profileName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "originResponseTimeoutSeconds": z.number().int().describe(
      "Send and receive timeout on forwarding request to the origin. When timeout is reached, the request fails and returns.",
    ).nullish(),
    "logScrubbing": ProfileLogScrubbingInput.describe(
      "Defines rules that scrub sensitive fields in the Azure Front Door profile logs.",
    ).nullish(),
  }).describe(
    "The JSON object that contains the properties required to create a profile.",
  ).nullish(),
  "sku": SkuInput.describe(
    "The pricing tier (defines Azure Front Door Standard or Premium or a CDN provider, feature list and rate) of the profile.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Cdn/profiles. Registered at `@swamp/azure/cdn/profile`. */
export const model = {
  type: "@swamp/azure/cdn/profile",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, sku, identity",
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
      description: "Microsoft.Cdn/profiles as last read from Azure",
      schema: Profile,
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
      description: "A profile found by list, named from its ARM ID",
      schema: Profile,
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
        "Create the profile, or converge it to the definition (PUT is idempotent).",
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
        "Gets an Azure Front Door Standard or Azure Front Door Premium or CDN profile with the specified profile name under the specified subscription and resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the profile is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing Azure Front Door Standard or Azure Front Door Premium or CDN profile with the specified profile name under the specified subscription and resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes an existing  Azure Front Door Standard or Azure Front Door Premium or CDN profile with the specified parameters. Deleting a profile will result in the deletion of all of the sub-resources including endpoints, origins and custom domains.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List profile resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "checkEndpointNameAvailability": {
      description:
        "Check the availability of an afdx endpoint name, and return the globally unique endpoint host name.",
      arguments: z.object({
        "nameArg": z.string().describe("The resource name to validate.")
          .nullish(),
        "type": z.string().describe(
          "The type of the resource whose name is to be validated. Known values: Microsoft.Cdn/Profiles/Endpoints, Microsoft.Cdn/Profiles/AfdEndpoints.",
        ).nullish(),
        "autoGeneratedDomainNameLabelScope": z.string().describe(
          "Indicates the endpoint name reuse scope. The default value is TenantReuse. Known values: TenantReuse, SubscriptionReuse, ResourceGroupReuse, NoReuse.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkEndpointNameAvailability"],
          "checkEndpointNameAvailability",
          args,
          true,
        ),
    },
    "listResourceUsage": {
      description:
        "Checks the quota and actual usage of endpoints under the given Azure Front Door profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listResourceUsage"],
          "listResourceUsage",
          args,
          false,
        ),
    },
    "checkHostNameAvailability": {
      description:
        "Validates the custom domain mapping to ensure it maps to the correct Azure Front Door endpoint in DNS.",
      arguments: z.object({
        "hostName": z.string().describe("The host name to validate.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkHostNameAvailability"],
          "checkHostNameAvailability",
          args,
          true,
        ),
    },
    "validateSecret": {
      description: "Validate a Secret in the profile.",
      arguments: z.object({
        "secretType": z.string().describe(
          "The secret type. Known values: UrlSigningKey, CustomerCertificate, ManagedCertificate, AzureFirstPartyManagedCertificate, MtlsCertificateChain.",
        ).nullish(),
        "secretSource": ResourceReferenceInput.describe(
          "Resource reference to the Azure Key Vault secret. Expected to be in format of /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/secrets/{secretName}",
        ).nullish(),
        "secretVersion": z.string().describe(
          "Secret version, if customer is using a specific version.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateSecret"],
          "validateSecret",
          args,
          true,
          "secretResult",
        ),
    },
    "upgrade": {
      description:
        "Upgrade a profile from Standard_AzureFrontDoor to Premium_AzureFrontDoor.",
      arguments: z.object({
        "wafMappingList": z.array(ProfileChangeSkuWafMappingInput).describe(
          "Web Application Firewall (WAF) and security policy mapping for the profile upgrade",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["upgrade"], "upgrade", args, true),
    },
    "getLogAnalyticsMetrics": {
      description: "Get log report for AFD profile",
      arguments: z.object({
        "metrics": z.array(z.string()),
        "dateTimeBegin": z.string(),
        "dateTimeEnd": z.string(),
        "granularity": z.string().describe("Known values: PT5M, PT1H, P1D."),
        "groupBy": z.array(z.string()).optional(),
        "continents": z.array(z.string()).optional(),
        "countryOrRegions": z.array(z.string()).optional(),
        "customDomains": z.array(z.string()),
        "protocols": z.array(z.string()),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getLogAnalyticsMetrics"],
          "getLogAnalyticsMetrics",
          args,
          false,
        ),
    },
    "getLogAnalyticsRankings": {
      description: "Get log analytics ranking report for AFD profile",
      arguments: z.object({
        "rankings": z.array(z.string()),
        "metrics": z.array(z.string()),
        "maxRanking": z.number().int(),
        "dateTimeBegin": z.string(),
        "dateTimeEnd": z.string(),
        "customDomains": z.array(z.string()).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getLogAnalyticsRankings"],
          "getLogAnalyticsRankings",
          args,
          false,
        ),
    },
    "getLogAnalyticsLocations": {
      description:
        "Get all available location names for AFD log analytics report.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getLogAnalyticsLocations"],
          "getLogAnalyticsLocations",
          args,
          false,
        ),
    },
    "getLogAnalyticsResources": {
      description:
        "Get all endpoints and custom domains available for AFD log report",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getLogAnalyticsResources"],
          "getLogAnalyticsResources",
          args,
          false,
        ),
    },
    "getWafLogAnalyticsMetrics": {
      description: "Get Waf related log analytics report for AFD profile.",
      arguments: z.object({
        "metrics": z.array(z.string()),
        "dateTimeBegin": z.string(),
        "dateTimeEnd": z.string(),
        "granularity": z.string().describe("Known values: PT5M, PT1H, P1D."),
        "actions": z.array(z.string()).optional(),
        "groupBy": z.array(z.string()).optional(),
        "ruleTypes": z.array(z.string()).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getWafLogAnalyticsMetrics"],
          "getWafLogAnalyticsMetrics",
          args,
          false,
        ),
    },
    "getWafLogAnalyticsRankings": {
      description: "Get WAF log analytics charts for AFD profile",
      arguments: z.object({
        "metrics": z.array(z.string()),
        "dateTimeBegin": z.string(),
        "dateTimeEnd": z.string(),
        "maxRanking": z.number().int(),
        "rankings": z.array(z.string()),
        "actions": z.array(z.string()).optional(),
        "ruleTypes": z.array(z.string()).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getWafLogAnalyticsRankings"],
          "getWafLogAnalyticsRankings",
          args,
          false,
        ),
    },
    "migrationCommit": {
      description:
        "Commit the migrated Azure Frontdoor(Standard/Premium) profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["migrationCommit"],
          "migrationCommit",
          args,
          true,
        ),
    },
    "generateSsoUri": {
      description:
        "Generates a dynamic SSO URI used to sign in to the CDN supplemental portal. Supplemental portal is used to configure advanced feature capabilities that are not yet available in the Azure portal, such as core reports in a standard profile; rules engine, advanced HTTP reports, and real-time stats and alerts in a premium profile. The SSO URI changes approximately every 10 minutes.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateSsoUri"],
          "generateSsoUri",
          args,
          true,
        ),
    },
    "listSupportedOptimizationTypes": {
      description:
        "Gets the supported optimization types for the current profile. A user can create an endpoint with an optimization type from the listed values.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSupportedOptimizationTypes"],
          "listSupportedOptimizationTypes",
          args,
          false,
        ),
    },
    "profilesListResourceUsage": {
      description:
        "Checks the quota and actual usage of endpoints under the given Azure Front Door Standard or Azure Front Door Premium or CDN profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["profilesListResourceUsage"],
          "profilesListResourceUsage",
          args,
          true,
        ),
    },
    "cdnCanMigrateToAfd": {
      description:
        "Checks if CDN profile can be migrated to Azure Frontdoor(Standard/Premium) profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cdnCanMigrateToAfd"],
          "cdnCanMigrateToAfd",
          args,
          true,
        ),
    },
    "cdnMigrateToAfd": {
      description:
        "Migrate the CDN profile to Azure Frontdoor(Standard/Premium) profile. This step prepares the profile for migration and will be followed by Commit to finalize the migration.",
      arguments: z.object({
        "skuArg": SkuInput.describe("Sku for the migration").nullish(),
        "migrationEndpointMappings": z.array(MigrationEndpointMappingInput)
          .describe(
            "A name map between classic CDN endpoints and AFD Premium/Standard endpoints.",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cdnMigrateToAfd"],
          "cdnMigrateToAfd",
          args,
          true,
        ),
    },
    "migrationAbort": {
      description: "Abort the migration to Azure Frontdoor Premium/Standard.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["migrationAbort"],
          "migrationAbort",
          args,
          true,
        ),
    },
  },
};
