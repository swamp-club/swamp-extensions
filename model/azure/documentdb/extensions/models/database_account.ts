// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/documentdb/database-account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DocumentDB/databaseAccounts.
 *
 * An Azure Cosmos DB database account.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/databaseAccounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "failoverPriorityChange": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/failoverPriorityChange",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "failoverPolicies",
        "wire": "failoverPolicies",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "listConnectionStrings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/listConnectionStrings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "offlineRegion": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/offlineRegion",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "region",
        "wire": "region",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "onlineRegion": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/onlineRegion",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "region",
        "wire": "region",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "getReadOnlyKeys": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/readonlykeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "listReadOnlyKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/readonlykeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "regenerateKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/regenerateKey",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyKind",
        "wire": "keyKind",
      },
      {
        "arg": "skipAccountKeysLastUsageCheck",
        "wire": "skipAccountKeysLastUsageCheck",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "listMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/metrics",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "listUsages": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/usages",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "listMetricDefinitions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/metricDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "databaseListMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/databases/{databaseRid}/metrics",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
    "pathArgs": {
      "databaseRid": "databaseRid",
    },
  },
  "databaseListUsages": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/databases/{databaseRid}/usages",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
    "pathArgs": {
      "databaseRid": "databaseRid",
    },
  },
  "databaseListMetricDefinitions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/databases/{databaseRid}/metricDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
    "pathArgs": {
      "databaseRid": "databaseRid",
    },
  },
  "collectionListMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/databases/{databaseRid}/collections/{collectionRid}/metrics",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
    "pathArgs": {
      "databaseRid": "databaseRid",
      "collectionRid": "collectionRid",
    },
  },
  "collectionListUsages": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/databases/{databaseRid}/collections/{collectionRid}/usages",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
    "pathArgs": {
      "databaseRid": "databaseRid",
      "collectionRid": "collectionRid",
    },
  },
  "collectionListMetricDefinitions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/databases/{databaseRid}/collections/{collectionRid}/metricDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
    "pathArgs": {
      "databaseRid": "databaseRid",
      "collectionRid": "collectionRid",
    },
  },
  "collectionRegionListMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/region/{region}/databases/{databaseRid}/collections/{collectionRid}/metrics",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
    "pathArgs": {
      "region": "region",
      "databaseRid": "databaseRid",
      "collectionRid": "collectionRid",
    },
  },
  "databaseAccountRegionListMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/region/{region}/metrics",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
    "pathArgs": {
      "region": "region",
    },
  },
  "percentileSourceTargetListMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/sourceRegion/{sourceRegion}/targetRegion/{targetRegion}/percentile/metrics",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
    "pathArgs": {
      "sourceRegion": "sourceRegion",
      "targetRegion": "targetRegion",
    },
  },
  "percentileTargetListMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/targetRegion/{targetRegion}/percentile/metrics",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
    "pathArgs": {
      "targetRegion": "targetRegion",
    },
  },
  "percentileListMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/percentile/metrics",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
  },
  "collectionPartitionRegionListMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/region/{region}/databases/{databaseRid}/collections/{collectionRid}/partitions/metrics",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
    "pathArgs": {
      "region": "region",
      "databaseRid": "databaseRid",
      "collectionRid": "collectionRid",
    },
  },
  "collectionPartitionListMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/databases/{databaseRid}/collections/{collectionRid}/partitions/metrics",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
    "pathArgs": {
      "databaseRid": "databaseRid",
      "collectionRid": "collectionRid",
    },
  },
  "collectionPartitionListUsages": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/databases/{databaseRid}/collections/{collectionRid}/partitions/usages",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
    "pathArgs": {
      "databaseRid": "databaseRid",
      "collectionRid": "collectionRid",
    },
  },
  "partitionKeyRangeIdListMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/databases/{databaseRid}/collections/{collectionRid}/partitionKeyRangeId/{partitionKeyRangeId}/metrics",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
    "pathArgs": {
      "databaseRid": "databaseRid",
      "collectionRid": "collectionRid",
      "partitionKeyRangeId": "partitionKeyRangeId",
    },
  },
  "partitionKeyRangeIdRegionListMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/region/{region}/databases/{databaseRid}/collections/{collectionRid}/partitionKeyRangeId/{partitionKeyRangeId}/metrics",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
    "pathArgs": {
      "region": "region",
      "databaseRid": "databaseRid",
      "collectionRid": "collectionRid",
      "partitionKeyRangeId": "partitionKeyRangeId",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DocumentDB",
    "resourceType": "databaseAccounts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
      "2016-03-31",
      "2016-03-19",
      "2015-11-06",
      "2015-04-08",
      "2014-04-01",
    ],
    "fieldVersions": [
      [
        "identity",
        "2021-01-15",
        null,
      ],
      [
        "identity.type",
        "2021-01-15",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-01-15",
        null,
      ],
      [
        "properties.ipRules",
        "2020-04-01",
        null,
      ],
      [
        "properties.ipRules[].ipAddressOrRange",
        "2020-04-01",
        null,
      ],
      [
        "properties.disableKeyBasedMetadataWriteAccess",
        "2019-08-01",
        null,
      ],
      [
        "properties.keyVaultKeyUri",
        "2019-12-12",
        null,
      ],
      [
        "properties.defaultIdentity",
        "2021-03-15",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-01-15",
        null,
      ],
      [
        "properties.enableFreeTier",
        "2020-04-01",
        null,
      ],
      [
        "properties.apiProperties",
        "2020-04-01",
        null,
      ],
      [
        "properties.apiProperties.serverVersion",
        "2020-04-01",
        null,
      ],
      [
        "properties.enableAnalyticalStorage",
        "2020-04-01",
        null,
      ],
      [
        "properties.analyticalStorageConfiguration",
        "2021-05-15",
        null,
      ],
      [
        "properties.analyticalStorageConfiguration.schemaType",
        "2021-05-15",
        null,
      ],
      [
        "properties.createMode",
        "2021-06-15",
        null,
      ],
      [
        "properties.backupPolicy",
        "2020-09-01",
        null,
      ],
      [
        "properties.backupPolicy.type",
        "2020-09-01",
        null,
      ],
      [
        "properties.backupPolicy.migrationState",
        "2021-06-15",
        null,
      ],
      [
        "properties.backupPolicy.migrationState.status",
        "2021-06-15",
        null,
      ],
      [
        "properties.backupPolicy.migrationState.targetType",
        "2021-06-15",
        null,
      ],
      [
        "properties.backupPolicy.migrationState.startTime",
        "2021-06-15",
        null,
      ],
      [
        "properties.backupPolicy.backupRetentionLockExpirationTimestamp",
        "2026-07-15",
        null,
      ],
      [
        "properties.cors",
        "2020-04-01",
        null,
      ],
      [
        "properties.cors[].allowedOrigins",
        "2020-04-01",
        null,
      ],
      [
        "properties.cors[].allowedMethods",
        "2020-04-01",
        null,
      ],
      [
        "properties.cors[].allowedHeaders",
        "2020-04-01",
        null,
      ],
      [
        "properties.cors[].exposedHeaders",
        "2020-04-01",
        null,
      ],
      [
        "properties.cors[].maxAgeInSeconds",
        "2020-04-01",
        null,
      ],
      [
        "properties.networkAclBypass",
        "2021-01-15",
        null,
      ],
      [
        "properties.networkAclBypassResourceIds",
        "2021-01-15",
        null,
      ],
      [
        "properties.diagnosticLogSettings",
        "2026-07-15",
        null,
      ],
      [
        "properties.diagnosticLogSettings.enableFullTextQuery",
        "2026-07-15",
        null,
      ],
      [
        "properties.disableLocalAuth",
        "2021-06-15",
        null,
      ],
      [
        "properties.restoreParameters",
        "2021-06-15",
        null,
      ],
      [
        "properties.restoreParameters.restoreSource",
        "2021-06-15",
        null,
      ],
      [
        "properties.restoreParameters.restoreTimestampInUtc",
        "2021-06-15",
        null,
      ],
      [
        "properties.restoreParameters.restoreWithTtlDisabled",
        "2024-08-15",
        null,
      ],
      [
        "properties.restoreParameters.restoreMode",
        "2021-06-15",
        null,
      ],
      [
        "properties.restoreParameters.databasesToRestore",
        "2021-06-15",
        null,
      ],
      [
        "properties.restoreParameters.databasesToRestore[].databaseName",
        "2021-06-15",
        null,
      ],
      [
        "properties.restoreParameters.databasesToRestore[].collectionNames",
        "2021-06-15",
        null,
      ],
      [
        "properties.restoreParameters.gremlinDatabasesToRestore",
        "2022-11-15",
        null,
      ],
      [
        "properties.restoreParameters.gremlinDatabasesToRestore[].databaseName",
        "2022-11-15",
        null,
      ],
      [
        "properties.restoreParameters.gremlinDatabasesToRestore[].graphNames",
        "2022-11-15",
        null,
      ],
      [
        "properties.restoreParameters.tablesToRestore",
        "2022-11-15",
        null,
      ],
      [
        "properties.restoreParameters.sourceBackupLocation",
        "2025-10-15",
        null,
      ],
      [
        "properties.capacity",
        "2021-10-15",
        null,
      ],
      [
        "properties.capacity.totalThroughputLimit",
        "2021-10-15",
        null,
      ],
      [
        "properties.capacityMode",
        "2026-07-15",
        null,
      ],
      [
        "properties.enableMaterializedViews",
        "2026-07-15",
        null,
      ],
      [
        "properties.enableEmbeddingGenerator",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.enablePartitionMerge",
        "2022-08-15",
        null,
      ],
      [
        "properties.enableBurstCapacity",
        "2023-09-15",
        null,
      ],
      [
        "properties.minimalTlsVersion",
        "2022-11-15",
        null,
      ],
      [
        "properties.customerManagedKeyStatus",
        "2023-09-15",
        null,
      ],
      [
        "properties.enablePriorityBasedExecution",
        "2025-10-15",
        null,
      ],
      [
        "properties.defaultPriorityLevel",
        "2025-10-15",
        null,
      ],
      [
        "properties.enablePerRegionPerPartitionAutoscale",
        "2024-11-15",
        null,
      ],
      [
        "properties.enableAllVersionsAndDeletesChangeFeed",
        "2026-07-15",
        null,
      ],
      [
        "properties.softDeleteConfiguration",
        "2026-07-15",
        null,
      ],
      [
        "properties.softDeleteConfiguration.softDeletionEnabled",
        "2026-03-15",
        null,
      ],
      [
        "properties.softDeleteConfiguration.minMinutesBeforePermanentDeletionAllowed",
        "2026-03-15",
        null,
      ],
      [
        "properties.softDeleteConfiguration.softDeleteRetentionPeriodInMinutes",
        "2026-03-15",
        null,
      ],
      [
        "properties.enforceHierarchicalPartitionKeyIdLastLevel",
        "2026-03-15",
        null,
      ],
      [
        "properties.perPartitionAutomaticFailoverEnabled",
        "2026-07-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ManagedServiceIdentityUserAssignedIdentitiesInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned,UserAssigned",
    "None",
  ]).describe(
    "The type of identity used for the resource. The type 'SystemAssigned,UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the service.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    ManagedServiceIdentityUserAssignedIdentitiesInput.nullable(),
  ).describe(
    "The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const ConsistencyPolicyInput = z.object({
  "defaultConsistencyLevel": z.enum([
    "Eventual",
    "Session",
    "BoundedStaleness",
    "Strong",
    "ConsistentPrefix",
  ]).describe(
    "The default consistency level and configuration settings of the Cosmos DB account.",
  ),
  "maxStalenessPrefix": z.number().int().describe(
    "When used with the Bounded Staleness consistency level, this value represents the number of stale requests tolerated. Accepted range for this value is 1 – 2,147,483,647. Required when defaultConsistencyPolicy is set to 'BoundedStaleness'.",
  ).nullish(),
  "maxIntervalInSeconds": z.number().int().describe(
    "When used with the Bounded Staleness consistency level, this value represents the time amount of staleness (in seconds) tolerated. Accepted range for this value is 5 - 86400. Required when defaultConsistencyPolicy is set to 'BoundedStaleness'.",
  ).nullish(),
});

const LocationInput = z.object({
  "locationName": z.string().describe("The name of the region.").nullish(),
  "failoverPriority": z.number().int().describe(
    "The failover priority of the region. A failover priority of 0 indicates a write region. The maximum value for a failover priority = (total number of regions - 1). Failover priority values must be unique for each of the regions in which the database account exists.",
  ).nullish(),
  "isZoneRedundant": z.boolean().describe(
    "Flag to indicate whether or not this region is an AvailabilityZone region",
  ).nullish(),
});

const IpAddressOrRangeInput = z.object({
  "ipAddressOrRange": z.string().describe(
    "A single IPv4 address or a single IPv4 address range in CIDR format. Provided IPs must be well-formatted and cannot be contained in one of the following ranges: 10.0.0.0/8, 100.64.0.0/10, 172.16.0.0/12, 192.168.0.0/16, since these are not enforceable by the IP address filter. Example of valid inputs: “23.40.210.245” or “23.40.210.0/8”.",
  ).nullish(),
});

const CapabilityInput = z.object({
  "name": z.string().describe(
    'Name of the Cosmos DB capability. For example, "name": "EnableCassandra". Current values also include "EnableTable" and "EnableGremlin".',
  ).nullish(),
});

const VirtualNetworkRuleInput = z.object({
  "id": z.string().describe(
    "Resource ID of a subnet, for example: /subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}.",
  ).nullish(),
  "ignoreMissingVNetServiceEndpoint": z.boolean().describe(
    "Create firewall rule before the virtual network has vnet service endpoint enabled.",
  ).nullish(),
});

const ApiPropertiesInput = z.object({
  "serverVersion": z.string().describe(
    "Describes the version of the MongoDB account. Known values: 3.2, 3.6, 4.0, 4.2, 5.0, 6.0, 7.0.",
  ).nullish(),
});

const AnalyticalStorageConfigurationInput = z.object({
  "schemaType": z.string().describe(
    "Describes the types of schema for analytical storage. Known values: WellDefined, FullFidelity.",
  ).nullish(),
});

const BackupPolicyMigrationStateInput = z.object({
  "status": z.string().describe(
    "Describes the status of migration between backup policy types. Known values: Invalid, InProgress, Completed, Failed.",
  ).nullish(),
  "targetType": z.string().describe(
    "Describes the target backup policy type of the backup policy migration. Known values: Periodic, Continuous.",
  ).nullish(),
  "startTime": z.string().describe(
    "Time at which the backup policy migration started (ISO-8601 format).",
  ).nullish(),
});

const BackupPolicyInput = z.looseObject({
  "type": z.string().describe(
    "Describes the mode of backups. Known values: Periodic, Continuous.",
  ),
  "migrationState": BackupPolicyMigrationStateInput.describe(
    "The object representing the state of the migration between the backup policies.",
  ).nullish(),
  "backupRetentionLockExpirationTimestamp": z.string().describe(
    "The UTC timestamp until which changes that reduce backup retention are locked.\nWhile active, this timestamp can only be extended.",
  ).nullish(),
});

const CorsPolicyInput = z.object({
  "allowedOrigins": z.string().describe(
    "The origin domains that are permitted to make a request against the service via CORS.",
  ),
  "allowedMethods": z.string().describe(
    "The methods (HTTP request verbs) that the origin domain may use for a CORS request.",
  ).nullish(),
  "allowedHeaders": z.string().describe(
    "The request headers that the origin domain may specify on the CORS request.",
  ).nullish(),
  "exposedHeaders": z.string().describe(
    "The response headers that may be sent in the response to the CORS request and exposed by the browser to the request issuer.",
  ).nullish(),
  "maxAgeInSeconds": z.number().int().describe(
    "The maximum amount time that a browser should cache the preflight OPTIONS request.",
  ).nullish(),
});

const DiagnosticLogSettingsInput = z.object({
  "enableFullTextQuery": z.enum(["None", "True", "False"]).describe(
    "Describe the level of detail with which queries are to be logged.",
  ).nullish(),
});

const DatabaseRestoreResourceInput = z.object({
  "databaseName": z.string().describe(
    "The name of the database available for restore.",
  ).nullish(),
  "collectionNames": z.array(z.string()).describe(
    "The names of the collections available for restore.",
  ).nullish(),
});

const GremlinDatabaseRestoreResourceInput = z.object({
  "databaseName": z.string().describe(
    "The name of the gremlin database available for restore.",
  ).nullish(),
  "graphNames": z.array(z.string()).describe(
    "The names of the graphs available for restore.",
  ).nullish(),
});

const RestoreParametersInput = z.object({
  "restoreSource": z.string().describe(
    "The id of the restorable database account from which the restore has to be initiated. For example: /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{restorableDatabaseAccountName}",
  ).nullish(),
  "restoreTimestampInUtc": z.string().describe(
    "Time to which the account has to be restored (ISO-8601 format).",
  ).nullish(),
  "restoreWithTtlDisabled": z.boolean().describe(
    "Specifies whether the restored account will have Time-To-Live disabled upon the successful restore.",
  ).nullish(),
  "restoreMode": z.string().describe(
    "Describes the mode of the restore. Known values: PointInTime.",
  ).nullish(),
  "databasesToRestore": z.array(DatabaseRestoreResourceInput).describe(
    "List of specific databases available for restore.",
  ).nullish(),
  "gremlinDatabasesToRestore": z.array(GremlinDatabaseRestoreResourceInput)
    .describe("List of specific gremlin databases available for restore.")
    .nullish(),
  "tablesToRestore": z.array(z.string()).describe(
    "List of specific tables available for restore.",
  ).nullish(),
  "sourceBackupLocation": z.string().describe(
    "The source backup location for restore.",
  ).nullish(),
});

const CapacityInput = z.object({
  "totalThroughputLimit": z.number().int().describe(
    "The total throughput limit imposed on the account. A totalThroughputLimit of 2000 imposes a strict limit of max throughput that can be provisioned on that account to be 2000. A totalThroughputLimit of -1 indicates no limits on provisioning of throughput.",
  ).nullish(),
});

const SoftDeleteConfigurationInput = z.object({
  "softDeletionEnabled": z.boolean().describe(
    "Flag to indicate whether soft delete is enabled on the account.",
  ).nullish(),
  "minMinutesBeforePermanentDeletionAllowed": z.number().int().describe(
    "Minimum number of minutes before a soft deleted resource can be permanently deleted.",
  ).nullish(),
  "softDeleteRetentionPeriodInMinutes": z.number().int().describe(
    "Soft delete retention period in minutes for resources.",
  ).nullish(),
});

const DatabaseAccountCreateUpdatePropertiesInput = z.object({
  "consistencyPolicy": ConsistencyPolicyInput.describe(
    "The consistency policy for the Cosmos DB account.",
  ).nullish(),
  "locations": z.array(LocationInput).describe(
    "An array that contains the georeplication locations enabled for the Cosmos DB account.",
  ),
  "databaseAccountOfferType": z.literal("Standard").describe(
    "The offer type for the Cosmos DB database account.",
  ),
  "ipRules": z.array(IpAddressOrRangeInput).describe("List of IpRules.")
    .nullish(),
  "isVirtualNetworkFilterEnabled": z.boolean().describe(
    "Flag to indicate whether to enable/disable Virtual Network ACL rules.",
  ).nullish(),
  "enableAutomaticFailover": z.boolean().describe(
    "Enables automatic failover of the write region in the rare event that the region is unavailable due to an outage. Automatic failover will result in a new write region for the account and is chosen based on the failover priorities configured for the account.",
  ).nullish(),
  "capabilities": z.array(CapabilityInput).describe(
    "List of Cosmos DB capabilities for the account",
  ).nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRuleInput).describe(
    "List of Virtual Network ACL rules configured for the Cosmos DB account.",
  ).nullish(),
  "enableMultipleWriteLocations": z.boolean().describe(
    "Enables the account to write in multiple locations",
  ).nullish(),
  "enableCassandraConnector": z.boolean().describe(
    "Enables the cassandra connector on the Cosmos DB C* account",
  ).nullish(),
  "connectorOffer": z.string().describe(
    "The cassandra connector offer type for the Cosmos DB database C* account. Known values: Small.",
  ).nullish(),
  "disableKeyBasedMetadataWriteAccess": z.boolean().describe(
    "Disable write operations on metadata resources (databases, containers, throughput) via account keys",
  ).nullish(),
  "keyVaultKeyUri": z.string().describe("The URI of the key vault").nullish(),
  "defaultIdentity": z.string().describe(
    'The default identity for accessing key vault used in features like customer managed keys. The default identity needs to be explicitly set by the users. It can be "FirstPartyIdentity", "SystemAssignedIdentity" and more.',
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether requests from Public Network are allowed Known values: Enabled, Disabled, SecuredByPerimeter.",
  ).nullish(),
  "enableFreeTier": z.boolean().describe(
    "Flag to indicate whether Free Tier is enabled.",
  ).nullish(),
  "apiProperties": ApiPropertiesInput.describe(
    "API specific properties. Currently, supported only for MongoDB API.",
  ).nullish(),
  "enableAnalyticalStorage": z.boolean().describe(
    "Flag to indicate whether to enable storage analytics.",
  ).nullish(),
  "analyticalStorageConfiguration": AnalyticalStorageConfigurationInput
    .describe("Analytical storage specific properties.").nullish(),
  "createMode": z.string().describe(
    "Enum to indicate the mode of account creation. Known values: Default, Restore.",
  ).nullish(),
  "backupPolicy": BackupPolicyInput.describe(
    "The object representing the policy for taking backups on an account.",
  ).nullish(),
  "cors": z.array(CorsPolicyInput).describe(
    "The CORS policy for the Cosmos DB database account.",
  ).nullish(),
  "networkAclBypass": z.enum(["None", "AzureServices"]).describe(
    "Indicates what services are allowed to bypass firewall checks.",
  ).nullish(),
  "networkAclBypassResourceIds": z.array(z.string()).describe(
    "An array that contains the Resource Ids for Network Acl Bypass for the Cosmos DB account.",
  ).nullish(),
  "diagnosticLogSettings": DiagnosticLogSettingsInput.describe(
    "The Object representing the different Diagnostic log settings for the Cosmos DB Account.",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "Opt-out of local authentication and ensure only MSI and AAD can be used exclusively for authentication.",
  ).nullish(),
  "restoreParameters": RestoreParametersInput.describe(
    "Parameters to indicate the information about the restore.",
  ).nullish(),
  "capacity": CapacityInput.describe(
    "The object that represents all properties related to capacity enforcement on an account.",
  ).nullish(),
  "capacityMode": z.string().describe(
    "Indicates the capacityMode of the Cosmos DB account. Known values: None, Provisioned, Serverless.",
  ).nullish(),
  "enableMaterializedViews": z.boolean().describe(
    "Flag to indicate whether to enable MaterializedViews on the Cosmos DB account",
  ).nullish(),
  "enableEmbeddingGenerator": z.boolean().describe(
    "Set to true when creating a Cosmos DB for NoSQL account to enable Integrated Embeddings. Enabling it requires continuous backup and all versions and deletes change feed. This setting cannot be changed after account creation. Set at create; cannot change.",
  ).nullish(),
  "enablePartitionMerge": z.boolean().describe(
    "Flag to indicate enabling/disabling of Partition Merge feature on the account",
  ).nullish(),
  "enableBurstCapacity": z.boolean().describe(
    "Flag to indicate enabling/disabling of Burst Capacity Preview feature on the account",
  ).nullish(),
  "minimalTlsVersion": z.string().describe(
    "Indicates the minimum allowed Tls version. The default is Tls 1.0, except for Cassandra and Mongo API's, which only work with Tls 1.2. Known values: Tls, Tls11, Tls12.",
  ).nullish(),
  "customerManagedKeyStatus": z.string().describe(
    "Indicates the status of the Customer Managed Key feature on the account. In case there are errors, the property provides troubleshooting guidance.",
  ).nullish(),
  "enablePriorityBasedExecution": z.boolean().describe(
    "Flag to indicate enabling/disabling of Priority Based Execution Preview feature on the account",
  ).nullish(),
  "defaultPriorityLevel": z.string().describe(
    "Enum to indicate default Priority Level of request for Priority Based Execution. Known values: High, Low.",
  ).nullish(),
  "enablePerRegionPerPartitionAutoscale": z.boolean().describe(
    "Flag to indicate enabling/disabling of Per-Region Per-partition autoscale Preview feature on the account",
  ).nullish(),
  "enableAllVersionsAndDeletesChangeFeed": z.boolean().describe(
    "Flag to indicate if All Versions and Deletes Change feed feature is enabled on the account",
  ).nullish(),
  "softDeleteConfiguration": SoftDeleteConfigurationInput.describe(
    "The configuration for soft delete on the Cosmos DB account.",
  ).nullish(),
  "enforceHierarchicalPartitionKeyIdLastLevel": z.boolean().describe(
    "Flag to indicate enabling/disabling of hierarchical partition key ID last level enforcement on the account.",
  ).nullish(),
  "perPartitionAutomaticFailoverEnabled": z.boolean().describe(
    "Flag to indicate enabling/disabling of per-partition automatic failover on the account, which automatically fails over individual partitions to available regions during a regional outage. Opt-in; defaults to false.",
  ).nullish(),
});

const PeriodicModePropertiesInput = z.object({
  "backupIntervalInMinutes": z.number().int().describe(
    "An integer representing the interval in minutes between two backups",
  ).nullish(),
  "backupRetentionIntervalInHours": z.number().int().describe(
    "An integer representing the time (in hours) that each backup is retained",
  ).nullish(),
  "backupStorageRedundancy": z.string().describe(
    "Enum to indicate type of backup residency Known values: Geo, Local, Zone.",
  ).nullish(),
});

const ContinuousModePropertiesInput = z.object({
  "tier": z.string().describe(
    "Enum to indicate type of Continuos backup mode Known values: Continuous7Days, Continuous30Days, Continuous35Days.",
  ).nullish(),
});

const ManagedServiceIdentityUserAssignedIdentitiesCreate: z.ZodType = z.object(
  {},
);

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    ManagedServiceIdentityUserAssignedIdentitiesCreate.nullable(),
  ).nullish(),
});

const ConsistencyPolicyCreate: z.ZodType = z.object({
  "defaultConsistencyLevel": z.string().nullish(),
  "maxStalenessPrefix": z.number().int().nullish(),
  "maxIntervalInSeconds": z.number().int().nullish(),
});

const LocationCreate: z.ZodType = z.object({
  "locationName": z.string().nullish(),
  "failoverPriority": z.number().int().nullish(),
  "isZoneRedundant": z.boolean().nullish(),
});

const IpAddressOrRangeCreate: z.ZodType = z.object({
  "ipAddressOrRange": z.string().nullish(),
});

const CapabilityCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const VirtualNetworkRuleCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "ignoreMissingVNetServiceEndpoint": z.boolean().nullish(),
});

const ApiPropertiesCreate: z.ZodType = z.object({
  "serverVersion": z.string().nullish(),
});

const AnalyticalStorageConfigurationCreate: z.ZodType = z.object({
  "schemaType": z.string().nullish(),
});

const BackupPolicyMigrationStateCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "targetType": z.string().nullish(),
  "startTime": z.string().nullish(),
});

const PeriodicModePropertiesCreate: z.ZodType = z.object({
  "backupIntervalInMinutes": z.number().int().nullish(),
  "backupRetentionIntervalInHours": z.number().int().nullish(),
  "backupStorageRedundancy": z.string().nullish(),
});

const PeriodicModeBackupPolicyCreate: z.ZodType = z.object({
  "type": z.literal("Periodic"),
  "migrationState": BackupPolicyMigrationStateCreate.nullish(),
  "backupRetentionLockExpirationTimestamp": z.string().nullish(),
  "periodicModeProperties": PeriodicModePropertiesCreate.nullish(),
});

const ContinuousModePropertiesCreate: z.ZodType = z.object({
  "tier": z.string().nullish(),
});

const ContinuousModeBackupPolicyCreate: z.ZodType = z.object({
  "type": z.literal("Continuous"),
  "migrationState": BackupPolicyMigrationStateCreate.nullish(),
  "backupRetentionLockExpirationTimestamp": z.string().nullish(),
  "continuousModeProperties": ContinuousModePropertiesCreate.nullish(),
});

const BackupPolicyCreate: z.ZodType = z.union([
  PeriodicModeBackupPolicyCreate,
  ContinuousModeBackupPolicyCreate,
  z.object({
    "type": z.string().nullish(),
    "migrationState": BackupPolicyMigrationStateCreate.nullish(),
    "backupRetentionLockExpirationTimestamp": z.string().nullish(),
  }),
]);

const CorsPolicyCreate: z.ZodType = z.object({
  "allowedOrigins": z.string().nullish(),
  "allowedMethods": z.string().nullish(),
  "allowedHeaders": z.string().nullish(),
  "exposedHeaders": z.string().nullish(),
  "maxAgeInSeconds": z.number().int().nullish(),
});

const DiagnosticLogSettingsCreate: z.ZodType = z.object({
  "enableFullTextQuery": z.string().nullish(),
});

const DatabaseRestoreResourceCreate: z.ZodType = z.object({
  "databaseName": z.string().nullish(),
  "collectionNames": z.array(z.string()).nullish(),
});

const GremlinDatabaseRestoreResourceCreate: z.ZodType = z.object({
  "databaseName": z.string().nullish(),
  "graphNames": z.array(z.string()).nullish(),
});

const RestoreParametersCreate: z.ZodType = z.object({
  "restoreSource": z.string().nullish(),
  "restoreTimestampInUtc": z.string().nullish(),
  "restoreWithTtlDisabled": z.boolean().nullish(),
  "restoreMode": z.string().nullish(),
  "databasesToRestore": z.array(DatabaseRestoreResourceCreate).nullish(),
  "gremlinDatabasesToRestore": z.array(GremlinDatabaseRestoreResourceCreate)
    .nullish(),
  "tablesToRestore": z.array(z.string()).nullish(),
  "sourceBackupLocation": z.string().nullish(),
});

const CapacityCreate: z.ZodType = z.object({
  "totalThroughputLimit": z.number().int().nullish(),
});

const SoftDeleteConfigurationCreate: z.ZodType = z.object({
  "softDeletionEnabled": z.boolean().nullish(),
  "minMinutesBeforePermanentDeletionAllowed": z.number().int().nullish(),
  "softDeleteRetentionPeriodInMinutes": z.number().int().nullish(),
});

const DatabaseAccountCreateUpdatePropertiesCreate: z.ZodType = z.object({
  "consistencyPolicy": ConsistencyPolicyCreate.nullish(),
  "locations": z.array(LocationCreate).nullish(),
  "databaseAccountOfferType": z.literal("Standard").nullish(),
  "ipRules": z.array(IpAddressOrRangeCreate).nullish(),
  "isVirtualNetworkFilterEnabled": z.boolean().nullish(),
  "enableAutomaticFailover": z.boolean().nullish(),
  "capabilities": z.array(CapabilityCreate).nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRuleCreate).nullish(),
  "enableMultipleWriteLocations": z.boolean().nullish(),
  "enableCassandraConnector": z.boolean().nullish(),
  "connectorOffer": z.string().nullish(),
  "disableKeyBasedMetadataWriteAccess": z.boolean().nullish(),
  "keyVaultKeyUri": z.string().nullish(),
  "defaultIdentity": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "enableFreeTier": z.boolean().nullish(),
  "apiProperties": ApiPropertiesCreate.nullish(),
  "enableAnalyticalStorage": z.boolean().nullish(),
  "analyticalStorageConfiguration": AnalyticalStorageConfigurationCreate
    .nullish(),
  "createMode": z.string().nullish(),
  "backupPolicy": BackupPolicyCreate.nullish(),
  "cors": z.array(CorsPolicyCreate).nullish(),
  "networkAclBypass": z.string().nullish(),
  "networkAclBypassResourceIds": z.array(z.string()).nullish(),
  "diagnosticLogSettings": DiagnosticLogSettingsCreate.nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "restoreParameters": RestoreParametersCreate.nullish(),
  "capacity": CapacityCreate.nullish(),
  "capacityMode": z.string().nullish(),
  "enableMaterializedViews": z.boolean().nullish(),
  "enableEmbeddingGenerator": z.boolean().nullish(),
  "enablePartitionMerge": z.boolean().nullish(),
  "enableBurstCapacity": z.boolean().nullish(),
  "minimalTlsVersion": z.string().nullish(),
  "customerManagedKeyStatus": z.string().nullish(),
  "enablePriorityBasedExecution": z.boolean().nullish(),
  "defaultPriorityLevel": z.string().nullish(),
  "enablePerRegionPerPartitionAutoscale": z.boolean().nullish(),
  "enableAllVersionsAndDeletesChangeFeed": z.boolean().nullish(),
  "softDeleteConfiguration": SoftDeleteConfigurationCreate.nullish(),
  "enforceHierarchicalPartitionKeyIdLastLevel": z.boolean().nullish(),
  "perPartitionAutomaticFailoverEnabled": z.boolean().nullish(),
});

const ManagedServiceIdentityUserAssignedIdentitiesUpdate: z.ZodType = z.object(
  {},
);

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    ManagedServiceIdentityUserAssignedIdentitiesUpdate.nullable(),
  ).nullish(),
});

const ConsistencyPolicyUpdate: z.ZodType = z.object({
  "defaultConsistencyLevel": z.string().nullish(),
  "maxStalenessPrefix": z.number().int().nullish(),
  "maxIntervalInSeconds": z.number().int().nullish(),
});

const LocationUpdate: z.ZodType = z.object({
  "locationName": z.string().nullish(),
  "failoverPriority": z.number().int().nullish(),
  "isZoneRedundant": z.boolean().nullish(),
});

const IpAddressOrRangeUpdate: z.ZodType = z.object({
  "ipAddressOrRange": z.string().nullish(),
});

const CapabilityUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const VirtualNetworkRuleUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "ignoreMissingVNetServiceEndpoint": z.boolean().nullish(),
});

const ApiPropertiesUpdate: z.ZodType = z.object({
  "serverVersion": z.string().nullish(),
});

const AnalyticalStorageConfigurationUpdate: z.ZodType = z.object({
  "schemaType": z.string().nullish(),
});

const BackupPolicyMigrationStateUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "targetType": z.string().nullish(),
  "startTime": z.string().nullish(),
});

const PeriodicModePropertiesUpdate: z.ZodType = z.object({
  "backupIntervalInMinutes": z.number().int().nullish(),
  "backupRetentionIntervalInHours": z.number().int().nullish(),
  "backupStorageRedundancy": z.string().nullish(),
});

const PeriodicModeBackupPolicyUpdate: z.ZodType = z.object({
  "type": z.literal("Periodic"),
  "migrationState": BackupPolicyMigrationStateUpdate.nullish(),
  "backupRetentionLockExpirationTimestamp": z.string().nullish(),
  "periodicModeProperties": PeriodicModePropertiesUpdate.nullish(),
});

const ContinuousModePropertiesUpdate: z.ZodType = z.object({
  "tier": z.string().nullish(),
});

const ContinuousModeBackupPolicyUpdate: z.ZodType = z.object({
  "type": z.literal("Continuous"),
  "migrationState": BackupPolicyMigrationStateUpdate.nullish(),
  "backupRetentionLockExpirationTimestamp": z.string().nullish(),
  "continuousModeProperties": ContinuousModePropertiesUpdate.nullish(),
});

const BackupPolicyUpdate: z.ZodType = z.union([
  PeriodicModeBackupPolicyUpdate,
  ContinuousModeBackupPolicyUpdate,
  z.object({
    "type": z.string().nullish(),
    "migrationState": BackupPolicyMigrationStateUpdate.nullish(),
    "backupRetentionLockExpirationTimestamp": z.string().nullish(),
  }),
]);

const CorsPolicyUpdate: z.ZodType = z.object({
  "allowedOrigins": z.string().nullish(),
  "allowedMethods": z.string().nullish(),
  "allowedHeaders": z.string().nullish(),
  "exposedHeaders": z.string().nullish(),
  "maxAgeInSeconds": z.number().int().nullish(),
});

const DiagnosticLogSettingsUpdate: z.ZodType = z.object({
  "enableFullTextQuery": z.string().nullish(),
});

const CapacityUpdate: z.ZodType = z.object({
  "totalThroughputLimit": z.number().int().nullish(),
});

const SoftDeleteConfigurationUpdate: z.ZodType = z.object({
  "softDeletionEnabled": z.boolean().nullish(),
  "minMinutesBeforePermanentDeletionAllowed": z.number().int().nullish(),
  "softDeleteRetentionPeriodInMinutes": z.number().int().nullish(),
});

const DatabaseAccountUpdatePropertiesUpdate: z.ZodType = z.object({
  "consistencyPolicy": ConsistencyPolicyUpdate.nullish(),
  "locations": z.array(LocationUpdate).nullish(),
  "ipRules": z.array(IpAddressOrRangeUpdate).nullish(),
  "isVirtualNetworkFilterEnabled": z.boolean().nullish(),
  "enableAutomaticFailover": z.boolean().nullish(),
  "capabilities": z.array(CapabilityUpdate).nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRuleUpdate).nullish(),
  "enableMultipleWriteLocations": z.boolean().nullish(),
  "enableCassandraConnector": z.boolean().nullish(),
  "connectorOffer": z.string().nullish(),
  "disableKeyBasedMetadataWriteAccess": z.boolean().nullish(),
  "keyVaultKeyUri": z.string().nullish(),
  "defaultIdentity": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "enableFreeTier": z.boolean().nullish(),
  "apiProperties": ApiPropertiesUpdate.nullish(),
  "enableAnalyticalStorage": z.boolean().nullish(),
  "analyticalStorageConfiguration": AnalyticalStorageConfigurationUpdate
    .nullish(),
  "backupPolicy": BackupPolicyUpdate.nullish(),
  "cors": z.array(CorsPolicyUpdate).nullish(),
  "networkAclBypass": z.string().nullish(),
  "networkAclBypassResourceIds": z.array(z.string()).nullish(),
  "diagnosticLogSettings": DiagnosticLogSettingsUpdate.nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "capacity": CapacityUpdate.nullish(),
  "capacityMode": z.string().nullish(),
  "enableMaterializedViews": z.boolean().nullish(),
  "enablePartitionMerge": z.boolean().nullish(),
  "enableBurstCapacity": z.boolean().nullish(),
  "minimalTlsVersion": z.string().nullish(),
  "customerManagedKeyStatus": z.string().nullish(),
  "enablePriorityBasedExecution": z.boolean().nullish(),
  "defaultPriorityLevel": z.string().nullish(),
  "enablePerRegionPerPartitionAutoscale": z.boolean().nullish(),
  "enableAllVersionsAndDeletesChangeFeed": z.boolean().nullish(),
  "softDeleteConfiguration": SoftDeleteConfigurationUpdate.nullish(),
  "enforceHierarchicalPartitionKeyIdLastLevel": z.boolean().nullish(),
  "perPartitionAutomaticFailoverEnabled": z.boolean().nullish(),
});

const FailoverPolicyInput = z.object({
  "locationName": z.string().describe(
    "The name of the region in which the database account exists.",
  ).nullish(),
  "failoverPriority": z.number().int().describe(
    "The failover priority of the region. A failover priority of 0 indicates a write region. The maximum value for a failover priority = (total number of regions - 1). Failover priority values must be unique for each of the regions in which the database account exists.",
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

const IpAddressOrRange = z.looseObject({
  "ipAddressOrRange": z.string().describe(
    "A single IPv4 address or a single IPv4 address range in CIDR format. Provided IPs must be well-formatted and cannot be contained in one of the following ranges: 10.0.0.0/8, 100.64.0.0/10, 172.16.0.0/12, 192.168.0.0/16, since these are not enforceable by the IP address filter. Example of valid inputs: “23.40.210.245” or “23.40.210.0/8”.",
  ).nullish(),
});

const ConsistencyPolicy = z.looseObject({
  "defaultConsistencyLevel": z.string().describe(
    "The default consistency level and configuration settings of the Cosmos DB account.",
  ).nullish(),
  "maxStalenessPrefix": z.number().int().describe(
    "When used with the Bounded Staleness consistency level, this value represents the number of stale requests tolerated. Accepted range for this value is 1 – 2,147,483,647. Required when defaultConsistencyPolicy is set to 'BoundedStaleness'.",
  ).nullish(),
  "maxIntervalInSeconds": z.number().int().describe(
    "When used with the Bounded Staleness consistency level, this value represents the time amount of staleness (in seconds) tolerated. Accepted range for this value is 5 - 86400. Required when defaultConsistencyPolicy is set to 'BoundedStaleness'.",
  ).nullish(),
});

const Capability = z.looseObject({
  "name": z.string().describe(
    'Name of the Cosmos DB capability. For example, "name": "EnableCassandra". Current values also include "EnableTable" and "EnableGremlin".',
  ).nullish(),
});

const Location = z.looseObject({
  "id": z.string().describe(
    "The unique identifier of the region within the database account. Example: &lt;accountName&gt;-&lt;locationName&gt;.",
  ).nullish(),
  "locationName": z.string().describe("The name of the region.").nullish(),
  "documentEndpoint": z.string().describe(
    "The connection endpoint for the specific region. Example: https://&lt;accountName&gt;-&lt;locationName&gt;.documents.azure.com:443/",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
  "failoverPriority": z.number().int().describe(
    "The failover priority of the region. A failover priority of 0 indicates a write region. The maximum value for a failover priority = (total number of regions - 1). Failover priority values must be unique for each of the regions in which the database account exists.",
  ).nullish(),
  "isZoneRedundant": z.boolean().describe(
    "Flag to indicate whether or not this region is an AvailabilityZone region",
  ).nullish(),
});

const FailoverPolicy = z.looseObject({
  "id": z.string().describe(
    "The unique identifier of the region in which the database account replicates to. Example: &lt;accountName&gt;-&lt;locationName&gt;.",
  ).nullish(),
  "locationName": z.string().describe(
    "The name of the region in which the database account exists.",
  ).nullish(),
  "failoverPriority": z.number().int().describe(
    "The failover priority of the region. A failover priority of 0 indicates a write region. The maximum value for a failover priority = (total number of regions - 1). Failover priority values must be unique for each of the regions in which the database account exists.",
  ).nullish(),
});

const VirtualNetworkRule = z.looseObject({
  "id": z.string().describe(
    "Resource ID of a subnet, for example: /subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}.",
  ).nullish(),
  "ignoreMissingVNetServiceEndpoint": z.boolean().describe(
    "Create firewall rule before the virtual network has vnet service endpoint enabled.",
  ).nullish(),
});

const PrivateEndpointProperty = z.looseObject({
  "id": z.string().describe("Resource id of the private endpoint.").nullish(),
});

const PrivateLinkServiceConnectionStateProperty = z.looseObject({
  "status": z.string().describe("The private link service connection status.")
    .nullish(),
  "description": z.string().describe(
    "The private link service connection description.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "Any action that is required beyond basic workflow (approve/ reject/ disconnect)",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpointProperty.describe(
    "Private endpoint which the connection belongs to.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateProperty
    .describe("Connection State of the Private Endpoint Connection.").nullish(),
  "groupId": z.string().describe("Group id of the private endpoint.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the private endpoint.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the private endpoint connection.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const ApiProperties = z.looseObject({
  "serverVersion": z.string().describe(
    "Describes the version of the MongoDB account.",
  ).nullish(),
});

const AnalyticalStorageConfiguration = z.looseObject({
  "schemaType": z.string().describe(
    "Describes the types of schema for analytical storage.",
  ).nullish(),
});

const DatabaseRestoreResource = z.looseObject({
  "databaseName": z.string().describe(
    "The name of the database available for restore.",
  ).nullish(),
  "collectionNames": z.array(z.string()).describe(
    "The names of the collections available for restore.",
  ).nullish(),
});

const GremlinDatabaseRestoreResource = z.looseObject({
  "databaseName": z.string().describe(
    "The name of the gremlin database available for restore.",
  ).nullish(),
  "graphNames": z.array(z.string()).describe(
    "The names of the graphs available for restore.",
  ).nullish(),
});

const RestoreParameters = z.looseObject({
  "restoreSource": z.string().describe(
    "The id of the restorable database account from which the restore has to be initiated. For example: /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{restorableDatabaseAccountName}",
  ).nullish(),
  "restoreTimestampInUtc": z.string().describe(
    "Time to which the account has to be restored (ISO-8601 format).",
  ).nullish(),
  "restoreWithTtlDisabled": z.boolean().describe(
    "Specifies whether the restored account will have Time-To-Live disabled upon the successful restore.",
  ).nullish(),
  "restoreMode": z.string().describe("Describes the mode of the restore.")
    .nullish(),
  "databasesToRestore": z.array(DatabaseRestoreResource).describe(
    "List of specific databases available for restore.",
  ).nullish(),
  "gremlinDatabasesToRestore": z.array(GremlinDatabaseRestoreResource).describe(
    "List of specific gremlin databases available for restore.",
  ).nullish(),
  "tablesToRestore": z.array(z.string()).describe(
    "List of specific tables available for restore.",
  ).nullish(),
  "sourceBackupLocation": z.string().describe(
    "The source backup location for restore.",
  ).nullish(),
});

const BackupPolicyMigrationState = z.looseObject({
  "status": z.string().describe(
    "Describes the status of migration between backup policy types.",
  ).nullish(),
  "targetType": z.string().describe(
    "Describes the target backup policy type of the backup policy migration.",
  ).nullish(),
  "startTime": z.string().describe(
    "Time at which the backup policy migration started (ISO-8601 format).",
  ).nullish(),
});

const BackupPolicy = z.looseObject({
  "type": z.string().describe("Describes the mode of backups.").nullish(),
  "migrationState": BackupPolicyMigrationState.describe(
    "The object representing the state of the migration between the backup policies.",
  ).nullish(),
  "backupRetentionLockExpirationTimestamp": z.string().describe(
    "The UTC timestamp until which changes that reduce backup retention are locked.\nWhile active, this timestamp can only be extended.",
  ).nullish(),
});

const CorsPolicy = z.looseObject({
  "allowedOrigins": z.string().describe(
    "The origin domains that are permitted to make a request against the service via CORS.",
  ).nullish(),
  "allowedMethods": z.string().describe(
    "The methods (HTTP request verbs) that the origin domain may use for a CORS request.",
  ).nullish(),
  "allowedHeaders": z.string().describe(
    "The request headers that the origin domain may specify on the CORS request.",
  ).nullish(),
  "exposedHeaders": z.string().describe(
    "The response headers that may be sent in the response to the CORS request and exposed by the browser to the request issuer.",
  ).nullish(),
  "maxAgeInSeconds": z.number().int().describe(
    "The maximum amount time that a browser should cache the preflight OPTIONS request.",
  ).nullish(),
});

const DiagnosticLogSettings = z.looseObject({
  "enableFullTextQuery": z.string().describe(
    "Describe the level of detail with which queries are to be logged.",
  ).nullish(),
});

const Capacity = z.looseObject({
  "totalThroughputLimit": z.number().int().describe(
    "The total throughput limit imposed on the account. A totalThroughputLimit of 2000 imposes a strict limit of max throughput that can be provisioned on that account to be 2000. A totalThroughputLimit of -1 indicates no limits on provisioning of throughput.",
  ).nullish(),
});

const CapacityModeChangeTransitionState = z.looseObject({
  "capacityModeTransitionStatus": z.string().describe(
    "The transition status of capacity mode.",
  ).nullish(),
  "currentCapacityMode": z.string().describe(
    "Indicates the current capacity mode of the account.",
  ).nullish(),
  "previousCapacityMode": z.string().describe(
    "Indicates the previous capacity mode of the account before successful transition.",
  ).nullish(),
  "capacityModeTransitionBeginTimestamp": z.string().describe(
    "Begin time in UTC of the capacity mode change.",
  ).nullish(),
  "capacityModeTransitionEndTimestamp": z.string().describe(
    "End time in UTC of the capacity mode change.",
  ).nullish(),
  "capacityModeLastSuccessfulTransitionEndTimestamp": z.string().describe(
    "End time in UTC of the last successful capacity mode change.",
  ).nullish(),
});

const AccountKeyMetadata = z.looseObject({
  "generationTime": z.string().describe(
    "Generation time in UTC of the key in ISO-8601 format. If the value is missing from the object, it means that the last key regeneration was triggered before 2022-06-18.",
  ).nullish(),
  "approximateLastUsageTime": z.string().describe(
    "Approximate time in UTC of the most recent usage of the key in ISO-8601 format.\nIf the value is missing from the object, it means there is no recorded data plane\nusage for this key.",
  ).nullish(),
});

const DatabaseAccountKeysMetadata = z.looseObject({
  "primaryMasterKey": AccountKeyMetadata.describe(
    "The metadata related to the Primary Read-Write Key for the given Cosmos DB database account.",
  ).nullish(),
  "secondaryMasterKey": AccountKeyMetadata.describe(
    "The metadata related to the Secondary Read-Write Key for the given Cosmos DB database account.",
  ).nullish(),
  "primaryReadonlyMasterKey": AccountKeyMetadata.describe(
    "The metadata related to the Primary Read-Only Key for the given Cosmos DB database account.",
  ).nullish(),
  "secondaryReadonlyMasterKey": AccountKeyMetadata.describe(
    "The metadata related to the Secondary Read-Only Key for the given Cosmos DB database account.",
  ).nullish(),
});

const SoftDeleteConfiguration = z.looseObject({
  "softDeletionEnabled": z.boolean().describe(
    "Flag to indicate whether soft delete is enabled on the account.",
  ).nullish(),
  "minMinutesBeforePermanentDeletionAllowed": z.number().int().describe(
    "Minimum number of minutes before a soft deleted resource can be permanently deleted.",
  ).nullish(),
  "softDeleteRetentionPeriodInMinutes": z.number().int().describe(
    "Soft delete retention period in minutes for resources.",
  ).nullish(),
});

const DatabaseAccountGetProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
  "documentEndpoint": z.string().describe(
    "The connection endpoint for the Cosmos DB database account.",
  ).nullish(),
  "databaseAccountOfferType": z.literal("Standard").describe(
    "The offer type for the Cosmos DB database account. Default value: Standard.",
  ).nullish(),
  "ipRules": z.array(IpAddressOrRange).describe("List of IpRules.").nullish(),
  "isVirtualNetworkFilterEnabled": z.boolean().describe(
    "Flag to indicate whether to enable/disable Virtual Network ACL rules.",
  ).nullish(),
  "enableAutomaticFailover": z.boolean().describe(
    "Enables automatic failover of the write region in the rare event that the region is unavailable due to an outage. Automatic failover will result in a new write region for the account and is chosen based on the failover priorities configured for the account.",
  ).nullish(),
  "consistencyPolicy": ConsistencyPolicy.describe(
    "The consistency policy for the Cosmos DB database account.",
  ).nullish(),
  "capabilities": z.array(Capability).describe(
    "List of Cosmos DB capabilities for the account",
  ).nullish(),
  "writeLocations": z.array(Location).describe(
    "An array that contains the write location for the Cosmos DB account.",
  ).nullish(),
  "readLocations": z.array(Location).describe(
    "An array that contains of the read locations enabled for the Cosmos DB account.",
  ).nullish(),
  "locations": z.array(Location).describe(
    "An array that contains all of the locations enabled for the Cosmos DB account.",
  ).nullish(),
  "failoverPolicies": z.array(FailoverPolicy).describe(
    "An array that contains the regions ordered by their failover priorities.",
  ).nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRule).describe(
    "List of Virtual Network ACL rules configured for the Cosmos DB account.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of Private Endpoint Connections configured for the Cosmos DB account.",
  ).nullish(),
  "enableMultipleWriteLocations": z.boolean().describe(
    "Enables the account to write in multiple locations",
  ).nullish(),
  "enableCassandraConnector": z.boolean().describe(
    "Enables the cassandra connector on the Cosmos DB C* account",
  ).nullish(),
  "connectorOffer": z.string().describe(
    "The cassandra connector offer type for the Cosmos DB database C* account.",
  ).nullish(),
  "disableKeyBasedMetadataWriteAccess": z.boolean().describe(
    "Disable write operations on metadata resources (databases, containers, throughput) via account keys",
  ).nullish(),
  "keyVaultKeyUri": z.string().describe("The URI of the key vault").nullish(),
  "defaultIdentity": z.string().describe(
    'The default identity for accessing key vault used in features like customer managed keys. The default identity needs to be explicitly set by the users. It can be "FirstPartyIdentity", "SystemAssignedIdentity" and more.',
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether requests from Public Network are allowed",
  ).nullish(),
  "enableFreeTier": z.boolean().describe(
    "Flag to indicate whether Free Tier is enabled.",
  ).nullish(),
  "apiProperties": ApiProperties.describe("API specific properties.").nullish(),
  "enableAnalyticalStorage": z.boolean().describe(
    "Flag to indicate whether to enable storage analytics.",
  ).nullish(),
  "analyticalStorageConfiguration": AnalyticalStorageConfiguration.describe(
    "Analytical storage specific properties.",
  ).nullish(),
  "instanceId": z.string().describe(
    "A unique identifier assigned to the database account",
  ).nullish(),
  "createMode": z.string().describe(
    "Enum to indicate the mode of account creation.",
  ).nullish(),
  "restoreParameters": RestoreParameters.describe(
    "Parameters to indicate the information about the restore.",
  ).nullish(),
  "backupPolicy": BackupPolicy.describe(
    "The object representing the policy for taking backups on an account.",
  ).nullish(),
  "cors": z.array(CorsPolicy).describe(
    "The CORS policy for the Cosmos DB database account.",
  ).nullish(),
  "networkAclBypass": z.string().describe(
    "Indicates what services are allowed to bypass firewall checks.",
  ).nullish(),
  "networkAclBypassResourceIds": z.array(z.string()).describe(
    "An array that contains the Resource Ids for Network Acl Bypass for the Cosmos DB account.",
  ).nullish(),
  "diagnosticLogSettings": DiagnosticLogSettings.describe(
    "The Object representing the different Diagnostic log settings for the Cosmos DB Account.",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "Opt-out of local authentication and ensure only MSI and AAD can be used exclusively for authentication.",
  ).nullish(),
  "capacity": Capacity.describe(
    "The object that represents all properties related to capacity enforcement on an account.",
  ).nullish(),
  "capacityMode": z.string().describe(
    "Indicates the capacityMode of the Cosmos DB account.",
  ).nullish(),
  "capacityModeChangeTransitionState": CapacityModeChangeTransitionState
    .describe(
      "The object that represents the migration state for the CapacityMode of the Cosmos DB account.",
    ).nullish(),
  "enableMaterializedViews": z.boolean().describe(
    "Flag to indicate whether to enable MaterializedViews on the Cosmos DB account",
  ).nullish(),
  "enableEmbeddingGenerator": z.boolean().describe(
    "Flag to indicate whether Integrated Embeddings is enabled on the Cosmos DB account. This property is supported only for API for NoSQL accounts.",
  ).nullish(),
  "keysMetadata": DatabaseAccountKeysMetadata.describe(
    "The object that represents the metadata for the Account Keys of the Cosmos DB account.",
  ).nullish(),
  "enablePartitionMerge": z.boolean().describe(
    "Flag to indicate enabling/disabling of Partition Merge feature on the account",
  ).nullish(),
  "enableBurstCapacity": z.boolean().describe(
    "Flag to indicate enabling/disabling of Burst Capacity Preview feature on the account",
  ).nullish(),
  "minimalTlsVersion": z.string().describe(
    "Indicates the minimum allowed Tls version. The default is Tls 1.0, except for Cassandra and Mongo API's, which only work with Tls 1.2.",
  ).nullish(),
  "customerManagedKeyStatus": z.string().describe(
    "Indicates the status of the Customer Managed Key feature on the account. In case there are errors, the property provides troubleshooting guidance.",
  ).nullish(),
  "keyVaultKeyUriVersion": z.string().describe(
    "The version of the Customer Managed Key currently being used by the account",
  ).nullish(),
  "enablePriorityBasedExecution": z.boolean().describe(
    "Flag to indicate enabling/disabling of Priority Based Execution Preview feature on the account",
  ).nullish(),
  "defaultPriorityLevel": z.string().describe(
    "Enum to indicate default Priority Level of request for Priority Based Execution.",
  ).nullish(),
  "enablePerRegionPerPartitionAutoscale": z.boolean().describe(
    "Flag to indicate enabling/disabling of Per-Region Per-partition autoscale Preview feature on the account",
  ).nullish(),
  "enableAllVersionsAndDeletesChangeFeed": z.boolean().describe(
    "Flag to indicate if All Versions and Deletes Change feed feature is enabled on the account",
  ).nullish(),
  "softDeleteConfiguration": SoftDeleteConfiguration.describe(
    "The configuration for soft delete on the Cosmos DB account.",
  ).nullish(),
  "throughputPoolDedicatedRUs": z.number().int().describe(
    "Total dedicated throughput (RU/s) for database account. Represents the sum of all manual provisioned throughput and all autoscale max RU/s across all shared throughput databases and dedicated throughput containers in the account for 1 region. READ ONLY.",
  ).nullish(),
  "throughputPoolMaxConsumableRUs": z.number().int().describe(
    "When this account is part of a fleetspace with throughput pooling enabled, this is the maximum additional throughput (RU/s) that can be consumed from the pool, summed across all shared throughput databases and dedicated throughput containers in the account for 1 region.  READ ONLY.",
  ).nullish(),
  "enforceHierarchicalPartitionKeyIdLastLevel": z.boolean().describe(
    "Flag to indicate enabling/disabling of hierarchical partition key ID last level enforcement on the account.",
  ).nullish(),
  "perPartitionAutomaticFailoverEnabled": z.boolean().describe(
    "Flag to indicate enabling/disabling of per-partition automatic failover on the account, which automatically fails over individual partitions to available regions during a regional outage. Opt-in; defaults to false.",
  ).nullish(),
});

const ManagedServiceIdentityUserAssignedIdentities = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the resource. The type 'SystemAssigned,UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the service.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    ManagedServiceIdentityUserAssignedIdentities.nullable(),
  ).describe(
    "The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const DatabaseAccountGetResults = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Cosmos DB database account name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DatabaseAccountGetProperties.describe(
    "Properties for the database account.",
  ).nullish(),
  "location": z.string().describe(
    "The location of the resource group to which the resource belongs.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    'Tags are a list of key-value pairs that describe the resource. These tags can be used in viewing and grouping this resource (across resource groups). A maximum of 15 tags can be provided for a resource. Each tag must have a key no greater than 128 characters and value no greater than 256 characters. For example, the default experience for a template type is set with \\"defaultExperience\\": \\"Cassandra\\". Current \\"defaultExperience\\" values also include \\"Table\\", \\"Graph\\", \\"DocumentDB\\", and \\"MongoDB\\".',
  ).nullish(),
  "identity": ManagedServiceIdentity.describe("Identity for the resource.")
    .nullish(),
  "kind": z.string().describe(
    "Indicates the type of database account. This can only be set at database account creation.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "kind": z.string().nullish(),
  "properties": DatabaseAccountCreateUpdatePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "properties": DatabaseAccountUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
    "Name of the database-account (path parameter accountName).",
  ).optional(),
  "location": z.string().describe(
    "The location of the resource group to which the resource belongs.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    'Tags are a list of key-value pairs that describe the resource. These tags can be used in viewing and grouping this resource (across resource groups). A maximum of 15 tags can be provided for a resource. Each tag must have a key no greater than 128 characters and value no greater than 256 characters. For example, the default experience for a template type is set with "defaultExperience": "Cassandra". Current "defaultExperience" values also include "Table", "Graph", "DocumentDB", and "MongoDB".',
  ).nullish(),
  "identity": ManagedServiceIdentityInput.nullish(),
  "kind": z.string().describe(
    "Indicates the type of database account. This can only be set at database account creation. Known values: GlobalDocumentDB, MongoDB, Parse.",
  ).nullish(),
  "properties": z.object({
    "consistencyPolicy": ConsistencyPolicyInput.describe(
      "The consistency policy for the Cosmos DB account.",
    ).nullish(),
    "locations": z.array(LocationInput).describe(
      "An array that contains the georeplication locations enabled for the Cosmos DB account.",
    ).nullish(),
    "databaseAccountOfferType": z.literal("Standard").describe(
      "The offer type for the Cosmos DB database account.",
    ).nullish(),
    "ipRules": z.array(IpAddressOrRangeInput).describe("List of IpRules.")
      .nullish(),
    "isVirtualNetworkFilterEnabled": z.boolean().describe(
      "Flag to indicate whether to enable/disable Virtual Network ACL rules.",
    ).nullish(),
    "enableAutomaticFailover": z.boolean().describe(
      "Enables automatic failover of the write region in the rare event that the region is unavailable due to an outage. Automatic failover will result in a new write region for the account and is chosen based on the failover priorities configured for the account.",
    ).nullish(),
    "capabilities": z.array(CapabilityInput).describe(
      "List of Cosmos DB capabilities for the account",
    ).nullish(),
    "virtualNetworkRules": z.array(VirtualNetworkRuleInput).describe(
      "List of Virtual Network ACL rules configured for the Cosmos DB account.",
    ).nullish(),
    "enableMultipleWriteLocations": z.boolean().describe(
      "Enables the account to write in multiple locations",
    ).nullish(),
    "enableCassandraConnector": z.boolean().describe(
      "Enables the cassandra connector on the Cosmos DB C* account",
    ).nullish(),
    "connectorOffer": z.string().describe(
      "The cassandra connector offer type for the Cosmos DB database C* account. Known values: Small.",
    ).nullish(),
    "disableKeyBasedMetadataWriteAccess": z.boolean().describe(
      "Disable write operations on metadata resources (databases, containers, throughput) via account keys",
    ).nullish(),
    "keyVaultKeyUri": z.string().describe("The URI of the key vault").nullish(),
    "defaultIdentity": z.string().describe(
      'The default identity for accessing key vault used in features like customer managed keys. The default identity needs to be explicitly set by the users. It can be "FirstPartyIdentity", "SystemAssignedIdentity" and more.',
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Whether requests from Public Network are allowed Known values: Enabled, Disabled, SecuredByPerimeter.",
    ).nullish(),
    "enableFreeTier": z.boolean().describe(
      "Flag to indicate whether Free Tier is enabled.",
    ).nullish(),
    "apiProperties": ApiPropertiesInput.describe(
      "API specific properties. Currently, supported only for MongoDB API.",
    ).nullish(),
    "enableAnalyticalStorage": z.boolean().describe(
      "Flag to indicate whether to enable storage analytics.",
    ).nullish(),
    "analyticalStorageConfiguration": AnalyticalStorageConfigurationInput
      .describe("Analytical storage specific properties.").nullish(),
    "createMode": z.string().describe(
      "Enum to indicate the mode of account creation. Known values: Default, Restore.",
    ).nullish(),
    "backupPolicy": z.looseObject({
      "type": z.union([
        z.string(),
        z.literal("Periodic"),
        z.literal("Continuous"),
      ]).describe(
        "Describes the mode of backups. Known values: Periodic, Continuous.",
      ).nullish(),
      "migrationState": BackupPolicyMigrationStateInput.describe(
        "The object representing the state of the migration between the backup policies.",
      ).nullish(),
      "backupRetentionLockExpirationTimestamp": z.string().describe(
        "The UTC timestamp until which changes that reduce backup retention are locked.\nWhile active, this timestamp can only be extended.",
      ).nullish(),
      "periodicModeProperties": PeriodicModePropertiesInput.describe(
        "Configuration values for periodic mode backup",
      ).nullish(),
      "continuousModeProperties": ContinuousModePropertiesInput.describe(
        "Configuration values for continuous mode backup",
      ).nullish(),
    }).describe(
      "The object representing the policy for taking backups on an account.",
    ).nullish(),
    "cors": z.array(CorsPolicyInput).describe(
      "The CORS policy for the Cosmos DB database account.",
    ).nullish(),
    "networkAclBypass": z.enum(["None", "AzureServices"]).describe(
      "Indicates what services are allowed to bypass firewall checks.",
    ).nullish(),
    "networkAclBypassResourceIds": z.array(z.string()).describe(
      "An array that contains the Resource Ids for Network Acl Bypass for the Cosmos DB account.",
    ).nullish(),
    "diagnosticLogSettings": DiagnosticLogSettingsInput.describe(
      "The Object representing the different Diagnostic log settings for the Cosmos DB Account.",
    ).nullish(),
    "disableLocalAuth": z.boolean().describe(
      "Opt-out of local authentication and ensure only MSI and AAD can be used exclusively for authentication.",
    ).nullish(),
    "restoreParameters": RestoreParametersInput.describe(
      "Parameters to indicate the information about the restore.",
    ).nullish(),
    "capacity": CapacityInput.describe(
      "The object that represents all properties related to capacity enforcement on an account.",
    ).nullish(),
    "capacityMode": z.string().describe(
      "Indicates the capacityMode of the Cosmos DB account. Known values: None, Provisioned, Serverless.",
    ).nullish(),
    "enableMaterializedViews": z.boolean().describe(
      "Flag to indicate whether to enable MaterializedViews on the Cosmos DB account",
    ).nullish(),
    "enableEmbeddingGenerator": z.boolean().describe(
      "Set to true when creating a Cosmos DB for NoSQL account to enable Integrated Embeddings. Enabling it requires continuous backup and all versions and deletes change feed. This setting cannot be changed after account creation. Set at create; cannot change.",
    ).nullish(),
    "enablePartitionMerge": z.boolean().describe(
      "Flag to indicate enabling/disabling of Partition Merge feature on the account",
    ).nullish(),
    "enableBurstCapacity": z.boolean().describe(
      "Flag to indicate enabling/disabling of Burst Capacity Preview feature on the account",
    ).nullish(),
    "minimalTlsVersion": z.string().describe(
      "Indicates the minimum allowed Tls version. The default is Tls 1.0, except for Cassandra and Mongo API's, which only work with Tls 1.2. Known values: Tls, Tls11, Tls12.",
    ).nullish(),
    "customerManagedKeyStatus": z.string().describe(
      "Indicates the status of the Customer Managed Key feature on the account. In case there are errors, the property provides troubleshooting guidance.",
    ).nullish(),
    "enablePriorityBasedExecution": z.boolean().describe(
      "Flag to indicate enabling/disabling of Priority Based Execution Preview feature on the account",
    ).nullish(),
    "defaultPriorityLevel": z.string().describe(
      "Enum to indicate default Priority Level of request for Priority Based Execution. Known values: High, Low.",
    ).nullish(),
    "enablePerRegionPerPartitionAutoscale": z.boolean().describe(
      "Flag to indicate enabling/disabling of Per-Region Per-partition autoscale Preview feature on the account",
    ).nullish(),
    "enableAllVersionsAndDeletesChangeFeed": z.boolean().describe(
      "Flag to indicate if All Versions and Deletes Change feed feature is enabled on the account",
    ).nullish(),
    "softDeleteConfiguration": SoftDeleteConfigurationInput.describe(
      "The configuration for soft delete on the Cosmos DB account.",
    ).nullish(),
    "enforceHierarchicalPartitionKeyIdLastLevel": z.boolean().describe(
      "Flag to indicate enabling/disabling of hierarchical partition key ID last level enforcement on the account.",
    ).nullish(),
    "perPartitionAutomaticFailoverEnabled": z.boolean().describe(
      "Flag to indicate enabling/disabling of per-partition automatic failover on the account, which automatically fails over individual partitions to available regions during a regional outage. Opt-in; defaults to false.",
    ).nullish(),
  }).describe(
    "Properties to create and update Azure Cosmos DB database accounts.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DocumentDB/databaseAccounts. Registered at `@swamp/azure/documentdb/database-account`. */
export const model = {
  type: "@swamp/azure/documentdb/database-account",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DocumentDB/databaseAccounts as last read from Azure",
      schema: DatabaseAccountGetResults,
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
      description: "A database-account found by list, named from its ARM ID",
      schema: DatabaseAccountGetResults,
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
        "Create the database-account, or converge it to the definition (PUT is idempotent).",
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
        "Retrieves the properties of an existing Azure Cosmos DB database account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the database-account is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the properties of an existing Azure Cosmos DB database account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an existing Azure Cosmos DB database account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List database-account resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "failoverPriorityChange": {
      description:
        "Changes the failover priority for the Azure Cosmos DB database account. A failover priority of 0 indicates a write region. The maximum value for a failover priority = (total number of regions - 1). Failover priority values must be unique for each of the regions in which the database account exists.",
      arguments: z.object({
        "failoverPolicies": z.array(FailoverPolicyInput).describe(
          "List of failover policies.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["failoverPriorityChange"],
          "failoverPriorityChange",
          args,
          true,
        ),
    },
    "listKeys": {
      description:
        "Lists the access keys for the specified Azure Cosmos DB database account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listKeys"],
          "listKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "listConnectionStrings": {
      description:
        "Lists the connection strings for the specified Azure Cosmos DB database account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listConnectionStrings"],
          "listConnectionStrings",
          args,
          false,
          "secretResult",
        ),
    },
    "offlineRegion": {
      description:
        "Offline the specified region for the specified Azure Cosmos DB database account.",
      arguments: z.object({
        "region": z.string().describe(
          "Cosmos DB region, with spaces between words and each word capitalized.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["offlineRegion"],
          "offlineRegion",
          args,
          true,
        ),
    },
    "onlineRegion": {
      description:
        "Online the specified region for the specified Azure Cosmos DB database account.",
      arguments: z.object({
        "region": z.string().describe(
          "Cosmos DB region, with spaces between words and each word capitalized.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["onlineRegion"],
          "onlineRegion",
          args,
          true,
        ),
    },
    "getReadOnlyKeys": {
      description:
        "Lists the read-only access keys for the specified Azure Cosmos DB database account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getReadOnlyKeys"],
          "getReadOnlyKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "listReadOnlyKeys": {
      description:
        "Lists the read-only access keys for the specified Azure Cosmos DB database account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listReadOnlyKeys"],
          "listReadOnlyKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "regenerateKey": {
      description:
        "Regenerates an access key for the specified Azure Cosmos DB database account.",
      arguments: z.object({
        "keyKind": z.string().describe(
          "The access key to regenerate. Known values: primary, secondary, primaryReadonly, secondaryReadonly.",
        ).nullish(),
        "skipAccountKeysLastUsageCheck": z.boolean().describe(
          "Optional flag indicating whether to skip account keys last usage check.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateKey"],
          "regenerateKey",
          args,
          true,
        ),
    },
    "listMetrics": {
      description:
        "Retrieves the metrics determined by the given filter for the given database account.",
      arguments: z.object({
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of metrics to return. The parameters that can be filtered are name.value (name of the metric, can have an or of multiple names), startTime, endTime, and timeGrain. The supported operator is eq.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMetrics"],
          "listMetrics",
          args,
          false,
        ),
    },
    "listUsages": {
      description:
        "Retrieves the usages (most recent data) for the given database account.",
      arguments: z.object({
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of usages to return. The supported parameter is name.value (name of the metric, can have an or of multiple names).",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listUsages"],
          "listUsages",
          args,
          false,
        ),
    },
    "listMetricDefinitions": {
      description:
        "Retrieves metric definitions for the given database account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMetricDefinitions"],
          "listMetricDefinitions",
          args,
          false,
        ),
    },
    "databaseListMetrics": {
      description:
        "Retrieves the metrics determined by the given filter for the given database account and database.",
      arguments: z.object({
        "databaseRid": z.string().describe("Path parameter databaseRid."),
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of metrics to return. The parameters that can be filtered are name.value (name of the metric, can have an or of multiple names), startTime, endTime, and timeGrain. The supported operator is eq.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["databaseListMetrics"],
          "databaseListMetrics",
          args,
          false,
        ),
    },
    "databaseListUsages": {
      description:
        "Retrieves the usages (most recent data) for the given database.",
      arguments: z.object({
        "databaseRid": z.string().describe("Path parameter databaseRid."),
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of usages to return. The supported parameter is name.value (name of the metric, can have an or of multiple names).",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["databaseListUsages"],
          "databaseListUsages",
          args,
          false,
        ),
    },
    "databaseListMetricDefinitions": {
      description: "Retrieves metric definitions for the given database.",
      arguments: z.object({
        "databaseRid": z.string().describe("Path parameter databaseRid."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["databaseListMetricDefinitions"],
          "databaseListMetricDefinitions",
          args,
          false,
        ),
    },
    "collectionListMetrics": {
      description:
        "Retrieves the metrics determined by the given filter for the given database account and collection.",
      arguments: z.object({
        "databaseRid": z.string().describe("Path parameter databaseRid."),
        "collectionRid": z.string().describe("Path parameter collectionRid."),
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of metrics to return. The parameters that can be filtered are name.value (name of the metric, can have an or of multiple names), startTime, endTime, and timeGrain. The supported operator is eq.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["collectionListMetrics"],
          "collectionListMetrics",
          args,
          false,
        ),
    },
    "collectionListUsages": {
      description:
        "Retrieves the usages (most recent storage data) for the given collection.",
      arguments: z.object({
        "databaseRid": z.string().describe("Path parameter databaseRid."),
        "collectionRid": z.string().describe("Path parameter collectionRid."),
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of usages to return. The supported parameter is name.value (name of the metric, can have an or of multiple names).",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["collectionListUsages"],
          "collectionListUsages",
          args,
          false,
        ),
    },
    "collectionListMetricDefinitions": {
      description: "Retrieves metric definitions for the given collection.",
      arguments: z.object({
        "databaseRid": z.string().describe("Path parameter databaseRid."),
        "collectionRid": z.string().describe("Path parameter collectionRid."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["collectionListMetricDefinitions"],
          "collectionListMetricDefinitions",
          args,
          false,
        ),
    },
    "collectionRegionListMetrics": {
      description:
        "Retrieves the metrics determined by the given filter for the given database account, collection and region.",
      arguments: z.object({
        "region": z.string().describe("Path parameter region."),
        "databaseRid": z.string().describe("Path parameter databaseRid."),
        "collectionRid": z.string().describe("Path parameter collectionRid."),
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of metrics to return. The parameters that can be filtered are name.value (name of the metric, can have an or of multiple names), startTime, endTime, and timeGrain. The supported operator is eq.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["collectionRegionListMetrics"],
          "collectionRegionListMetrics",
          args,
          false,
        ),
    },
    "databaseAccountRegionListMetrics": {
      description:
        "Retrieves the metrics determined by the given filter for the given database account and region.",
      arguments: z.object({
        "region": z.string().describe("Path parameter region."),
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of metrics to return. The parameters that can be filtered are name.value (name of the metric, can have an or of multiple names), startTime, endTime, and timeGrain. The supported operator is eq.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["databaseAccountRegionListMetrics"],
          "databaseAccountRegionListMetrics",
          args,
          false,
        ),
    },
    "percentileSourceTargetListMetrics": {
      description:
        "Retrieves the metrics determined by the given filter for the given account, source and target region. This url is only for PBS and Replication Latency data",
      arguments: z.object({
        "sourceRegion": z.string().describe("Path parameter sourceRegion."),
        "targetRegion": z.string().describe("Path parameter targetRegion."),
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of metrics to return. The parameters that can be filtered are name.value (name of the metric, can have an or of multiple names), startTime, endTime, and timeGrain. The supported operator is eq.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["percentileSourceTargetListMetrics"],
          "percentileSourceTargetListMetrics",
          args,
          false,
        ),
    },
    "percentileTargetListMetrics": {
      description:
        "Retrieves the metrics determined by the given filter for the given account target region. This url is only for PBS and Replication Latency data",
      arguments: z.object({
        "targetRegion": z.string().describe("Path parameter targetRegion."),
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of metrics to return. The parameters that can be filtered are name.value (name of the metric, can have an or of multiple names), startTime, endTime, and timeGrain. The supported operator is eq.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["percentileTargetListMetrics"],
          "percentileTargetListMetrics",
          args,
          false,
        ),
    },
    "percentileListMetrics": {
      description:
        "Retrieves the metrics determined by the given filter for the given database account. This url is only for PBS and Replication Latency data",
      arguments: z.object({
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of metrics to return. The parameters that can be filtered are name.value (name of the metric, can have an or of multiple names), startTime, endTime, and timeGrain. The supported operator is eq.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["percentileListMetrics"],
          "percentileListMetrics",
          args,
          false,
        ),
    },
    "collectionPartitionRegionListMetrics": {
      description:
        "Retrieves the metrics determined by the given filter for the given collection and region, split by partition.",
      arguments: z.object({
        "region": z.string().describe("Path parameter region."),
        "databaseRid": z.string().describe("Path parameter databaseRid."),
        "collectionRid": z.string().describe("Path parameter collectionRid."),
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of metrics to return. The parameters that can be filtered are name.value (name of the metric, can have an or of multiple names), startTime, endTime, and timeGrain. The supported operator is eq.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["collectionPartitionRegionListMetrics"],
          "collectionPartitionRegionListMetrics",
          args,
          false,
        ),
    },
    "collectionPartitionListMetrics": {
      description:
        "Retrieves the metrics determined by the given filter for the given collection, split by partition.",
      arguments: z.object({
        "databaseRid": z.string().describe("Path parameter databaseRid."),
        "collectionRid": z.string().describe("Path parameter collectionRid."),
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of metrics to return. The parameters that can be filtered are name.value (name of the metric, can have an or of multiple names), startTime, endTime, and timeGrain. The supported operator is eq.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["collectionPartitionListMetrics"],
          "collectionPartitionListMetrics",
          args,
          false,
        ),
    },
    "collectionPartitionListUsages": {
      description:
        "Retrieves the usages (most recent storage data) for the given collection, split by partition.",
      arguments: z.object({
        "databaseRid": z.string().describe("Path parameter databaseRid."),
        "collectionRid": z.string().describe("Path parameter collectionRid."),
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of usages to return. The supported parameter is name.value (name of the metric, can have an or of multiple names).",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["collectionPartitionListUsages"],
          "collectionPartitionListUsages",
          args,
          false,
        ),
    },
    "partitionKeyRangeIdListMetrics": {
      description:
        "Retrieves the metrics determined by the given filter for the given partition key range id.",
      arguments: z.object({
        "databaseRid": z.string().describe("Path parameter databaseRid."),
        "collectionRid": z.string().describe("Path parameter collectionRid."),
        "partitionKeyRangeId": z.string().describe(
          "Path parameter partitionKeyRangeId.",
        ),
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of metrics to return. The parameters that can be filtered are name.value (name of the metric, can have an or of multiple names), startTime, endTime, and timeGrain. The supported operator is eq.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["partitionKeyRangeIdListMetrics"],
          "partitionKeyRangeIdListMetrics",
          args,
          false,
        ),
    },
    "partitionKeyRangeIdRegionListMetrics": {
      description:
        "Retrieves the metrics determined by the given filter for the given partition key range id and region.",
      arguments: z.object({
        "region": z.string().describe("Path parameter region."),
        "databaseRid": z.string().describe("Path parameter databaseRid."),
        "collectionRid": z.string().describe("Path parameter collectionRid."),
        "partitionKeyRangeId": z.string().describe(
          "Path parameter partitionKeyRangeId.",
        ),
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of metrics to return. The parameters that can be filtered are name.value (name of the metric, can have an or of multiple names), startTime, endTime, and timeGrain. The supported operator is eq.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["partitionKeyRangeIdRegionListMetrics"],
          "partitionKeyRangeIdRegionListMetrics",
          args,
          false,
        ),
    },
  },
};
