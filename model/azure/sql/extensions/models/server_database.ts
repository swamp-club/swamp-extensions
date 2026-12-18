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

// Auto-generated extension model for @swamp/azure/sql/server-database
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/servers/databases.
 *
 * A database resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2017-10-01-preview",
      "2017-03-01-preview",
      "2014-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2017-10-01-preview",
      "2017-03-01-preview",
      "2014-04-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2017-10-01-preview",
      "2017-03-01-preview",
      "2014-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2017-10-01-preview",
      "2017-03-01-preview",
      "2014-04-01",
    ],
  },
  "list:listByServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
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
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2017-10-01-preview",
      "2017-03-01-preview",
      "2014-04-01",
    ],
  },
  "listByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/columns",
    "lro": false,
    "query": [
      {
        "arg": "schema",
        "wire": "schema",
      },
      {
        "arg": "table",
        "wire": "table",
      },
      {
        "arg": "column",
        "wire": "column",
      },
      {
        "arg": "orderBy",
        "wire": "orderBy",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
    ],
  },
  "revalidate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/encryptionProtector/{encryptionProtectorName}/revalidate",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
    ],
    "pathArgs": {
      "encryptionProtectorName": "encryptionProtectorName",
    },
  },
  "revert": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/encryptionProtector/{encryptionProtectorName}/revert",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
    ],
    "pathArgs": {
      "encryptionProtectorName": "encryptionProtectorName",
    },
  },
  "databaseOperationsListByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/operations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-10-01-preview",
      "2017-03-01-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/operations/{operationId}/cancel",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-10-01-preview",
      "2017-03-01-preview",
    ],
    "pathArgs": {
      "operationId": "operationId",
    },
  },
  "export": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/export",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "storageKeyType",
        "wire": "storageKeyType",
      },
      {
        "arg": "storageKey",
        "wire": "storageKey",
      },
      {
        "arg": "storageUri",
        "wire": "storageUri",
      },
      {
        "arg": "administratorLogin",
        "wire": "administratorLogin",
      },
      {
        "arg": "administratorLoginPassword",
        "wire": "administratorLoginPassword",
      },
      {
        "arg": "authenticationType",
        "wire": "authenticationType",
      },
      {
        "arg": "networkIsolation",
        "wire": "networkIsolation",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-03-01-preview",
      "2014-04-01",
    ],
  },
  "failover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/failover",
    "lro": true,
    "query": [
      {
        "arg": "replicaType",
        "wire": "replicaType",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2018-06-01-preview",
    ],
  },
  "importDatabase": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/import",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "storageKeyType",
        "wire": "storageKeyType",
      },
      {
        "arg": "storageKey",
        "wire": "storageKey",
      },
      {
        "arg": "storageUri",
        "wire": "storageUri",
      },
      {
        "arg": "administratorLogin",
        "wire": "administratorLogin",
      },
      {
        "arg": "administratorLoginPassword",
        "wire": "administratorLoginPassword",
      },
      {
        "arg": "authenticationType",
        "wire": "authenticationType",
      },
      {
        "arg": "networkIsolation",
        "wire": "networkIsolation",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
    ],
  },
  "rename": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/move",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2017-10-01-preview",
      "2017-03-01-preview",
    ],
  },
  "pause": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/pause",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2017-10-01-preview",
      "2017-03-01-preview",
      "2014-04-01",
    ],
  },
  "resume": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/resume",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2017-10-01-preview",
      "2017-03-01-preview",
      "2014-04-01",
    ],
  },
  "upgradeDataWarehouse": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/upgradeDataWarehouse",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2017-10-01-preview",
    ],
  },
  "databaseUsagesListByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/usages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2014-04-01",
    ],
  },
  "databasesCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/restorePoints",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "restorePointLabel",
        "wire": "restorePointLabel",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-03-01-preview",
    ],
  },
  "listCurrentByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/currentSensitivityLabels",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$count",
        "wire": "$count",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-03-01-preview",
    ],
  },
  "sensitivityLabelsUpdate": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/currentSensitivityLabels",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "operations",
        "wire": "operations",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
    ],
  },
  "listRecommendedByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/recommendedSensitivityLabels",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "includeDisabledRecommendations",
        "wire": "includeDisabledRecommendations",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-03-01-preview",
    ],
  },
  "recommendedSensitivityLabelsUpdate": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/recommendedSensitivityLabels",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "operations",
        "wire": "operations",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
    ],
  },
  "sensitivityLabelsListByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/sensitivityLabels",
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
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
    ],
  },
  "synapseLinkWorkspacesListByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/linkWorkspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
    ],
  },
  "queriesListByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/topQueries",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2014-04-01",
    ],
  },
  "listByQuery": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/topQueries/{topQueryName}/statistics",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2014-04-01",
    ],
    "pathArgs": {
      "topQueryName": "topQueryName",
    },
  },
  "topQueriesQueryTextListByQuery": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/topQueries/{topQueryName}/queryText",
    "lro": false,
    "query": [
      {
        "arg": "includeQueryText",
        "wire": "includeQueryText",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2014-04-01",
    ],
    "pathArgs": {
      "topQueryName": "topQueryName",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "servers/databases",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "serverName",
      "databaseName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2017-10-01-preview",
      "2017-03-01-preview",
      "2014-04-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01",
        null,
      ],
      [
        "properties.elasticPoolId",
        "2021-11-01",
        null,
      ],
      [
        "properties.recoveryServicesRecoveryPointId",
        "2021-11-01",
        null,
      ],
      [
        "properties.longTermRetentionBackupResourceId",
        "2021-11-01",
        null,
      ],
      [
        "properties.recoverableDatabaseId",
        "2021-11-01",
        null,
      ],
      [
        "properties.restorableDroppedDatabaseId",
        "2021-11-01",
        null,
      ],
      [
        "properties.catalogCollation",
        "2021-11-01",
        null,
      ],
      [
        "properties.licenseType",
        "2021-11-01",
        null,
      ],
      [
        "properties.highAvailabilityReplicaCount",
        "2021-11-01",
        null,
      ],
      [
        "properties.secondaryType",
        "2021-11-01",
        null,
      ],
      [
        "properties.autoPauseDelay",
        "2021-11-01",
        null,
      ],
      [
        "properties.requestedBackupStorageRedundancy",
        "2021-11-01",
        null,
      ],
      [
        "properties.minCapacity",
        "2021-11-01",
        null,
      ],
      [
        "properties.maintenanceConfigurationId",
        "2021-11-01",
        null,
      ],
      [
        "properties.isLedgerOn",
        "2021-11-01",
        null,
      ],
      [
        "properties.federatedClientId",
        "2021-11-01",
        null,
      ],
      [
        "properties.keys",
        "2023-08-01",
        null,
      ],
      [
        "properties.encryptionProtector",
        "2023-08-01",
        null,
      ],
      [
        "properties.preferredEnclaveType",
        "2023-08-01",
        null,
      ],
      [
        "properties.useFreeLimit",
        "2023-08-01",
        null,
      ],
      [
        "properties.freeLimitExhaustionBehavior",
        "2023-08-01",
        null,
      ],
      [
        "properties.sourceResourceId",
        "2021-11-01",
        null,
      ],
      [
        "properties.manualCutover",
        "2023-08-01",
        null,
      ],
      [
        "properties.performCutover",
        "2023-08-01",
        null,
      ],
      [
        "properties.availabilityZone",
        "2023-08-01",
        null,
      ],
      [
        "properties.encryptionProtectorAutoRotation",
        "2023-08-01",
        null,
      ],
      [
        "sku",
        "2021-11-01",
        null,
      ],
      [
        "sku.name",
        "2021-11-01",
        null,
      ],
      [
        "sku.tier",
        "2021-11-01",
        null,
      ],
      [
        "sku.size",
        "2021-11-01",
        null,
      ],
      [
        "sku.family",
        "2021-11-01",
        null,
      ],
      [
        "sku.capacity",
        "2021-11-01",
        null,
      ],
      [
        "identity",
        "2021-11-01",
        null,
      ],
      [
        "identity.type",
        "2021-11-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DatabaseKeyInput = z.object({});

const DatabasePropertiesInput = z.object({
  "createMode": z.string().describe(
    "Specifies the mode of database creation.\n\nDefault: regular database creation.\n\nCopy: creates a database as a copy of an existing database. sourceDatabaseId must be specified as the resource ID of the source database.\n\nSecondary: creates a database as a secondary replica of an existing database. sourceDatabaseId must be specified as the resource ID of the existing primary database.\n\nPointInTimeRestore: Creates a database by restoring a point in time backup of an existing database. sourceDatabaseId must be specified as the resource ID of the existing database, and restorePointInTime must be specified.\n\nRecovery: Creates a database by restoring a geo-replicated backup. sourceDatabaseId must be specified as the recoverable database resource ID to restore.\n\nRestore: Creates a database by restoring a backup of a deleted database. sourceDatabaseId must be specified. If sourceDatabaseId is the database's original resource ID, then sourceDatabaseDeletionDate must be specified. Otherwise sourceDatabaseId must be the restorable dropped database resource ID and sourceDatabaseDeletionDate is ignored. restorePointInTime may also be specified to restore from an earlier point in time.\n\nRestoreLongTermRetentionBackup: Creates a database by restoring from a long term retention vault. recoveryServicesRecoveryPointResourceId must be specified as the recovery point resource ID.\n\nCopy, Secondary, and RestoreLongTermRetentionBackup are not supported for DataWarehouse edition. Known values: Default, Copy, Secondary, PointInTimeRestore, Restore, Recovery, RestoreExternalBackup, RestoreExternalBackupSecondary, RestoreLongTermRetentionBackup, OnlineSecondary. Set at create; cannot change.",
  ).nullish(),
  "collation": z.string().describe(
    "The collation of the database. Set at create; cannot change.",
  ).nullish(),
  "maxSizeBytes": z.number().int().describe(
    "The max size of the database expressed in bytes.",
  ).nullish(),
  "sampleName": z.string().describe(
    "The name of the sample schema to apply when creating this database. Known values: AdventureWorksLT, WideWorldImportersStd, WideWorldImportersFull. Set at create; cannot change.",
  ).nullish(),
  "elasticPoolId": z.string().describe(
    "The resource identifier of the elastic pool containing this database.",
  ).nullish(),
  "sourceDatabaseId": z.string().describe(
    "The resource identifier of the source database associated with create operation of this database. Set at create; cannot change.",
  ).nullish(),
  "restorePointInTime": z.string().describe(
    "Specifies the point in time (ISO8601 format) of the source database that will be restored to create the new database. Set at create; cannot change.",
  ).nullish(),
  "sourceDatabaseDeletionDate": z.string().describe(
    "Specifies the time that the database was deleted. Set at create; cannot change.",
  ).nullish(),
  "recoveryServicesRecoveryPointId": z.string().describe(
    "The resource identifier of the recovery point associated with create operation of this database. Set at create; cannot change.",
  ).nullish(),
  "longTermRetentionBackupResourceId": z.string().describe(
    "The resource identifier of the long term retention backup associated with create operation of this database. Set at create; cannot change.",
  ).nullish(),
  "recoverableDatabaseId": z.string().describe(
    "The resource identifier of the recoverable database associated with create operation of this database. Set at create; cannot change.",
  ).nullish(),
  "restorableDroppedDatabaseId": z.string().describe(
    "The resource identifier of the restorable dropped database associated with create operation of this database. Set at create; cannot change.",
  ).nullish(),
  "catalogCollation": z.string().describe(
    "Collation of the metadata catalog. Known values: DATABASE_DEFAULT, SQL_Latin1_General_CP1_CI_AS. Set at create; cannot change.",
  ).nullish(),
  "zoneRedundant": z.boolean().describe(
    "Whether or not this database is zone redundant, which means the replicas of this database will be spread across multiple availability zones.",
  ).nullish(),
  "licenseType": z.string().describe(
    "The license type to apply for this database. `LicenseIncluded` if you need a license, or `BasePrice` if you have a license and are eligible for the Azure Hybrid Benefit. Known values: LicenseIncluded, BasePrice.",
  ).nullish(),
  "readScale": z.string().describe(
    "The state of read-only routing. If enabled, connections that have application intent set to readonly in their connection string may be routed to a readonly secondary replica in the same region. Not applicable to a Hyperscale database within an elastic pool. Known values: Enabled, Disabled.",
  ).nullish(),
  "highAvailabilityReplicaCount": z.number().int().describe(
    "The number of secondary replicas associated with the Business Critical, Premium, or Hyperscale edition database that are used to provide high availability. Not applicable to a Hyperscale database within an elastic pool.",
  ).nullish(),
  "secondaryType": z.string().describe(
    "The secondary type of the database if it is a secondary.  Valid values are Geo, Named and Standby. Known values: Geo, Named, Standby.",
  ).nullish(),
  "autoPauseDelay": z.number().int().describe(
    "Time in minutes after which database is automatically paused. A value of -1 means that automatic pause is disabled",
  ).nullish(),
  "requestedBackupStorageRedundancy": z.string().describe(
    "The storage account type to be used to store backups for this database. Known values: Geo, Local, Zone, GeoZone.",
  ).nullish(),
  "minCapacity": z.number().describe(
    "Minimal capacity that database will always have allocated, if not paused",
  ).nullish(),
  "maintenanceConfigurationId": z.string().describe(
    "Maintenance configuration id assigned to the database. This configuration defines the period when the maintenance updates will occur.",
  ).nullish(),
  "isLedgerOn": z.boolean().describe(
    "Whether or not this database is a ledger database, which means all tables in the database are ledger tables. Note: the value of this property cannot be changed after the database has been created.",
  ).nullish(),
  "federatedClientId": z.string().describe(
    "The Client id used for cross tenant per database CMK scenario",
  ).nullish(),
  "keys": z.record(z.string(), DatabaseKeyInput.nullable()).describe(
    "The resource ids of the user assigned identities to use",
  ).nullish(),
  "encryptionProtector": z.string().describe(
    "The azure key vault URI of the database if it's configured with per Database Customer Managed Keys.",
  ).nullish(),
  "preferredEnclaveType": z.string().describe(
    "Type of enclave requested on the database i.e. Default or VBS enclaves. Known values: Default, VBS.",
  ).nullish(),
  "useFreeLimit": z.boolean().describe(
    "Whether or not the database uses free monthly limits. Allowed on one database in a subscription.",
  ).nullish(),
  "freeLimitExhaustionBehavior": z.string().describe(
    "Specifies the behavior when monthly free limits are exhausted for the free database.\n\nAutoPause: The database will be auto paused upon exhaustion of free limits for remainder of the month.\n\nBillForUsage: The database will continue to be online upon exhaustion of free limits and any overage will be billed. Known values: AutoPause, BillOverUsage.",
  ).nullish(),
  "sourceResourceId": z.string().describe(
    "The resource identifier of the source associated with the create operation of this database.\n\nThis property is only supported for DataWarehouse edition and allows to restore across subscriptions.\n\nWhen sourceResourceId is specified, sourceDatabaseId, recoverableDatabaseId, restorableDroppedDatabaseId and sourceDatabaseDeletionDate must not be specified and CreateMode must be PointInTimeRestore, Restore or Recover.\n\nWhen createMode is PointInTimeRestore, sourceResourceId must be the resource ID of the existing database or existing sql pool, and restorePointInTime must be specified.\n\nWhen createMode is Restore, sourceResourceId must be the resource ID of restorable dropped database or restorable dropped sql pool.\n\nWhen createMode is Recover, sourceResourceId must be the resource ID of recoverable database or recoverable sql pool.\n\nWhen source subscription belongs to a different tenant than target subscription, “x-ms-authorization-auxiliary” header must contain authentication token for the source tenant. For more details about “x-ms-authorization-auxiliary” header see https://docs.microsoft.com/en-us/azure/azure-resource-manager/management/authenticate-multi-tenant Set at create; cannot change.",
  ).nullish(),
  "manualCutover": z.boolean().describe(
    "Whether or not customer controlled manual cutover needs to be done during Update Database operation to Hyperscale tier.\n\nThis property is only applicable when scaling database from Business Critical/General Purpose/Premium/Standard tier to Hyperscale tier.\n\nWhen manualCutover is specified, the scaling operation will wait for user input to trigger cutover to Hyperscale database.\n\nTo trigger cutover, please provide 'performCutover' parameter when the Scaling operation is in Waiting state.",
  ).nullish(),
  "performCutover": z.boolean().describe(
    "To trigger customer controlled manual cutover during the wait state while Scaling operation is in progress.\n\nThis property parameter is only applicable for scaling operations that are initiated along with 'manualCutover' parameter.\n\nThis property is only applicable when scaling database from Business Critical/General Purpose/Premium/Standard tier to Hyperscale tier is already in progress.\n\nWhen performCutover is specified, the scaling operation will trigger cutover and perform role-change to Hyperscale database.",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "Specifies the availability zone the database is pinned to. Known values: NoPreference, 1, 2, 3.",
  ).nullish(),
  "encryptionProtectorAutoRotation": z.boolean().describe(
    "The flag to enable or disable auto rotation of database encryption protector AKV key.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU, typically, a letter + Number code, e.g. P3.",
  ),
  "tier": z.string().describe(
    "The tier or edition of the particular SKU, e.g. Basic, Premium.",
  ).nullish(),
  "size": z.string().describe("Size of the particular SKU").nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe("Capacity of the particular SKU.")
    .nullish(),
});

const DatabaseUserIdentityInput = z.object({});

const DatabaseIdentityInput = z.object({
  "type": z.string().describe(
    "The identity type Known values: None, UserAssigned.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    DatabaseUserIdentityInput.nullable(),
  ).describe("The resource ids of the user assigned identities to use")
    .nullish(),
});

const DatabaseKeyCreate: z.ZodType = z.object({});

const DatabasePropertiesCreate: z.ZodType = z.object({
  "createMode": z.string().nullish(),
  "collation": z.string().nullish(),
  "maxSizeBytes": z.number().int().nullish(),
  "sampleName": z.string().nullish(),
  "elasticPoolId": z.string().nullish(),
  "sourceDatabaseId": z.string().nullish(),
  "restorePointInTime": z.string().nullish(),
  "sourceDatabaseDeletionDate": z.string().nullish(),
  "recoveryServicesRecoveryPointId": z.string().nullish(),
  "longTermRetentionBackupResourceId": z.string().nullish(),
  "recoverableDatabaseId": z.string().nullish(),
  "restorableDroppedDatabaseId": z.string().nullish(),
  "catalogCollation": z.string().nullish(),
  "zoneRedundant": z.boolean().nullish(),
  "licenseType": z.string().nullish(),
  "readScale": z.string().nullish(),
  "highAvailabilityReplicaCount": z.number().int().nullish(),
  "secondaryType": z.string().nullish(),
  "autoPauseDelay": z.number().int().nullish(),
  "requestedBackupStorageRedundancy": z.string().nullish(),
  "minCapacity": z.number().nullish(),
  "maintenanceConfigurationId": z.string().nullish(),
  "isLedgerOn": z.boolean().nullish(),
  "federatedClientId": z.string().nullish(),
  "keys": z.record(z.string(), DatabaseKeyCreate.nullable()).nullish(),
  "encryptionProtector": z.string().nullish(),
  "preferredEnclaveType": z.string().nullish(),
  "useFreeLimit": z.boolean().nullish(),
  "freeLimitExhaustionBehavior": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "manualCutover": z.boolean().nullish(),
  "performCutover": z.boolean().nullish(),
  "availabilityZone": z.string().nullish(),
  "encryptionProtectorAutoRotation": z.boolean().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const DatabaseUserIdentityCreate: z.ZodType = z.object({});

const DatabaseIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    DatabaseUserIdentityCreate.nullable(),
  ).nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const DatabaseUserIdentityUpdate: z.ZodType = z.object({});

const DatabaseIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    DatabaseUserIdentityUpdate.nullable(),
  ).nullish(),
});

const DatabaseKeyUpdate: z.ZodType = z.object({});

const DatabaseUpdatePropertiesUpdate: z.ZodType = z.object({
  "maxSizeBytes": z.number().int().nullish(),
  "elasticPoolId": z.string().nullish(),
  "zoneRedundant": z.boolean().nullish(),
  "licenseType": z.string().nullish(),
  "readScale": z.string().nullish(),
  "highAvailabilityReplicaCount": z.number().int().nullish(),
  "secondaryType": z.string().nullish(),
  "autoPauseDelay": z.number().int().nullish(),
  "requestedBackupStorageRedundancy": z.string().nullish(),
  "minCapacity": z.number().nullish(),
  "maintenanceConfigurationId": z.string().nullish(),
  "isLedgerOn": z.boolean().nullish(),
  "federatedClientId": z.string().nullish(),
  "keys": z.record(z.string(), DatabaseKeyUpdate.nullable()).nullish(),
  "encryptionProtector": z.string().nullish(),
  "preferredEnclaveType": z.string().nullish(),
  "useFreeLimit": z.boolean().nullish(),
  "freeLimitExhaustionBehavior": z.string().nullish(),
  "manualCutover": z.boolean().nullish(),
  "performCutover": z.boolean().nullish(),
  "encryptionProtectorAutoRotation": z.boolean().nullish(),
});

const NetworkIsolationSettingsInput = z.object({
  "storageAccountResourceId": z.string().describe(
    "The resource id for the storage account used to store BACPAC file. If set, private endpoint connection will be created for the storage account. Must match storage account used for StorageUri parameter. Set at create; cannot change.",
  ).nullish(),
  "sqlServerResourceId": z.string().describe(
    "The resource id for the SQL server which is the target of this request. If set, private endpoint connection will be created for the SQL server. Must match server which is target of the operation. Set at create; cannot change.",
  ).nullish(),
});

const SensitivityLabelPropertiesInput = z.object({
  "labelName": z.string().describe("The label name.").nullish(),
  "labelId": z.string().describe("The label ID.").nullish(),
  "informationType": z.string().describe("The information type.").nullish(),
  "informationTypeId": z.string().describe("The information type ID.")
    .nullish(),
  "rank": z.enum(["None", "Low", "Medium", "High", "Critical"]).nullish(),
  "clientClassificationSource": z.string().describe(
    "Known values: None, Native, Recommended, MIP.",
  ).nullish(),
});

const SensitivityLabelInput = z.object({
  "name": z.string().describe("The source of the sensitivity label.").nullish(),
  "properties": SensitivityLabelPropertiesInput.describe("Resource properties.")
    .nullish(),
});

const SensitivityLabelUpdatePropertiesInput = z.object({
  "op": z.enum(["set", "remove"]),
  "schema": z.string().describe("Schema name of the column to update."),
  "table": z.string().describe("Table name of the column to update."),
  "column": z.string().describe("Column name to update."),
  "sensitivityLabel": SensitivityLabelInput.describe(
    "The sensitivity label information to apply on a column.",
  ).nullish(),
});

const SensitivityLabelUpdateInput = z.object({
  "properties": SensitivityLabelUpdatePropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
});

const RecommendedSensitivityLabelUpdatePropertiesInput = z.object({
  "op": z.enum(["enable", "disable"]),
  "schema": z.string().describe("Schema name of the column to update."),
  "table": z.string().describe("Table name of the column to update."),
  "column": z.string().describe("Column name to update."),
});

const RecommendedSensitivityLabelUpdateInput = z.object({
  "properties": RecommendedSensitivityLabelUpdatePropertiesInput.describe(
    "Resource properties.",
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

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU, typically, a letter + Number code, e.g. P3.",
  ).nullish(),
  "tier": z.string().describe(
    "The tier or edition of the particular SKU, e.g. Basic, Premium.",
  ).nullish(),
  "size": z.string().describe("Size of the particular SKU").nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe("Capacity of the particular SKU.")
    .nullish(),
});

const DatabaseKey = z.looseObject({
  "type": z.string().describe(
    "The database key type. Only supported value is 'AzureKeyVault'.",
  ).nullish(),
  "thumbprint": z.string().describe("Thumbprint of the database key.")
    .nullish(),
  "creationDate": z.string().describe("The database key creation date.")
    .nullish(),
  "subregion": z.string().describe("Subregion of the server key.").nullish(),
  "keyVersion": z.string().describe("The database key's version.").nullish(),
});

const DatabaseProperties = z.looseObject({
  "createMode": z.string().describe(
    "Specifies the mode of database creation.\n\nDefault: regular database creation.\n\nCopy: creates a database as a copy of an existing database. sourceDatabaseId must be specified as the resource ID of the source database.\n\nSecondary: creates a database as a secondary replica of an existing database. sourceDatabaseId must be specified as the resource ID of the existing primary database.\n\nPointInTimeRestore: Creates a database by restoring a point in time backup of an existing database. sourceDatabaseId must be specified as the resource ID of the existing database, and restorePointInTime must be specified.\n\nRecovery: Creates a database by restoring a geo-replicated backup. sourceDatabaseId must be specified as the recoverable database resource ID to restore.\n\nRestore: Creates a database by restoring a backup of a deleted database. sourceDatabaseId must be specified. If sourceDatabaseId is the database's original resource ID, then sourceDatabaseDeletionDate must be specified. Otherwise sourceDatabaseId must be the restorable dropped database resource ID and sourceDatabaseDeletionDate is ignored. restorePointInTime may also be specified to restore from an earlier point in time.\n\nRestoreLongTermRetentionBackup: Creates a database by restoring from a long term retention vault. recoveryServicesRecoveryPointResourceId must be specified as the recovery point resource ID.\n\nCopy, Secondary, and RestoreLongTermRetentionBackup are not supported for DataWarehouse edition.",
  ).nullish(),
  "collation": z.string().describe("The collation of the database.").nullish(),
  "maxSizeBytes": z.number().int().describe(
    "The max size of the database expressed in bytes.",
  ).nullish(),
  "sampleName": z.string().describe(
    "The name of the sample schema to apply when creating this database.",
  ).nullish(),
  "elasticPoolId": z.string().describe(
    "The resource identifier of the elastic pool containing this database.",
  ).nullish(),
  "sourceDatabaseId": z.string().describe(
    "The resource identifier of the source database associated with create operation of this database.",
  ).nullish(),
  "status": z.string().describe("The status of the database.").nullish(),
  "databaseId": z.string().describe("The ID of the database.").nullish(),
  "creationDate": z.string().describe(
    "The creation date of the database (ISO8601 format).",
  ).nullish(),
  "currentServiceObjectiveName": z.string().describe(
    "The current service level objective name of the database.",
  ).nullish(),
  "requestedServiceObjectiveName": z.string().describe(
    "The requested service level objective name of the database.",
  ).nullish(),
  "defaultSecondaryLocation": z.string().describe(
    "The default secondary region for this database.",
  ).nullish(),
  "failoverGroupId": z.string().describe(
    "Failover Group resource identifier that this database belongs to.",
  ).nullish(),
  "restorePointInTime": z.string().describe(
    "Specifies the point in time (ISO8601 format) of the source database that will be restored to create the new database.",
  ).nullish(),
  "sourceDatabaseDeletionDate": z.string().describe(
    "Specifies the time that the database was deleted.",
  ).nullish(),
  "recoveryServicesRecoveryPointId": z.string().describe(
    "The resource identifier of the recovery point associated with create operation of this database.",
  ).nullish(),
  "longTermRetentionBackupResourceId": z.string().describe(
    "The resource identifier of the long term retention backup associated with create operation of this database.",
  ).nullish(),
  "recoverableDatabaseId": z.string().describe(
    "The resource identifier of the recoverable database associated with create operation of this database.",
  ).nullish(),
  "restorableDroppedDatabaseId": z.string().describe(
    "The resource identifier of the restorable dropped database associated with create operation of this database.",
  ).nullish(),
  "catalogCollation": z.string().describe("Collation of the metadata catalog.")
    .nullish(),
  "zoneRedundant": z.boolean().describe(
    "Whether or not this database is zone redundant, which means the replicas of this database will be spread across multiple availability zones.",
  ).nullish(),
  "licenseType": z.string().describe(
    "The license type to apply for this database. `LicenseIncluded` if you need a license, or `BasePrice` if you have a license and are eligible for the Azure Hybrid Benefit.",
  ).nullish(),
  "maxLogSizeBytes": z.number().int().describe(
    "The max log size for this database.",
  ).nullish(),
  "earliestRestoreDate": z.string().describe(
    "This records the earliest start date and time that restore is available for this database (ISO8601 format).",
  ).nullish(),
  "readScale": z.string().describe(
    "The state of read-only routing. If enabled, connections that have application intent set to readonly in their connection string may be routed to a readonly secondary replica in the same region. Not applicable to a Hyperscale database within an elastic pool.",
  ).nullish(),
  "highAvailabilityReplicaCount": z.number().int().describe(
    "The number of secondary replicas associated with the Business Critical, Premium, or Hyperscale edition database that are used to provide high availability. Not applicable to a Hyperscale database within an elastic pool.",
  ).nullish(),
  "secondaryType": z.string().describe(
    "The secondary type of the database if it is a secondary.  Valid values are Geo, Named and Standby.",
  ).nullish(),
  "currentSku": Sku.describe("The name and tier of the SKU.").nullish(),
  "autoPauseDelay": z.number().int().describe(
    "Time in minutes after which database is automatically paused. A value of -1 means that automatic pause is disabled",
  ).nullish(),
  "currentBackupStorageRedundancy": z.string().describe(
    "The storage account type used to store backups for this database.",
  ).nullish(),
  "requestedBackupStorageRedundancy": z.string().describe(
    "The storage account type to be used to store backups for this database.",
  ).nullish(),
  "minCapacity": z.number().describe(
    "Minimal capacity that database will always have allocated, if not paused",
  ).nullish(),
  "pausedDate": z.string().describe(
    "The date when database was paused by user configuration or action(ISO8601 format). Null if the database is ready.",
  ).nullish(),
  "resumedDate": z.string().describe(
    "The date when database was resumed by user action or database login (ISO8601 format). Null if the database is paused.",
  ).nullish(),
  "maintenanceConfigurationId": z.string().describe(
    "Maintenance configuration id assigned to the database. This configuration defines the period when the maintenance updates will occur.",
  ).nullish(),
  "isLedgerOn": z.boolean().describe(
    "Whether or not this database is a ledger database, which means all tables in the database are ledger tables. Note: the value of this property cannot be changed after the database has been created.",
  ).nullish(),
  "isInfraEncryptionEnabled": z.boolean().describe(
    "Infra encryption is enabled for this database.",
  ).nullish(),
  "federatedClientId": z.string().describe(
    "The Client id used for cross tenant per database CMK scenario",
  ).nullish(),
  "keys": z.record(z.string(), DatabaseKey.nullable()).describe(
    "The resource ids of the user assigned identities to use",
  ).nullish(),
  "encryptionProtector": z.string().describe(
    "The azure key vault URI of the database if it's configured with per Database Customer Managed Keys.",
  ).nullish(),
  "preferredEnclaveType": z.string().describe(
    "Type of enclave requested on the database i.e. Default or VBS enclaves.",
  ).nullish(),
  "useFreeLimit": z.boolean().describe(
    "Whether or not the database uses free monthly limits. Allowed on one database in a subscription.",
  ).nullish(),
  "freeLimitExhaustionBehavior": z.string().describe(
    "Specifies the behavior when monthly free limits are exhausted for the free database.\n\nAutoPause: The database will be auto paused upon exhaustion of free limits for remainder of the month.\n\nBillForUsage: The database will continue to be online upon exhaustion of free limits and any overage will be billed.",
  ).nullish(),
  "sourceResourceId": z.string().describe(
    "The resource identifier of the source associated with the create operation of this database.\n\nThis property is only supported for DataWarehouse edition and allows to restore across subscriptions.\n\nWhen sourceResourceId is specified, sourceDatabaseId, recoverableDatabaseId, restorableDroppedDatabaseId and sourceDatabaseDeletionDate must not be specified and CreateMode must be PointInTimeRestore, Restore or Recover.\n\nWhen createMode is PointInTimeRestore, sourceResourceId must be the resource ID of the existing database or existing sql pool, and restorePointInTime must be specified.\n\nWhen createMode is Restore, sourceResourceId must be the resource ID of restorable dropped database or restorable dropped sql pool.\n\nWhen createMode is Recover, sourceResourceId must be the resource ID of recoverable database or recoverable sql pool.\n\nWhen source subscription belongs to a different tenant than target subscription, “x-ms-authorization-auxiliary” header must contain authentication token for the source tenant. For more details about “x-ms-authorization-auxiliary” header see https://docs.microsoft.com/en-us/azure/azure-resource-manager/management/authenticate-multi-tenant",
  ).nullish(),
  "manualCutover": z.boolean().describe(
    "Whether or not customer controlled manual cutover needs to be done during Update Database operation to Hyperscale tier.\n\nThis property is only applicable when scaling database from Business Critical/General Purpose/Premium/Standard tier to Hyperscale tier.\n\nWhen manualCutover is specified, the scaling operation will wait for user input to trigger cutover to Hyperscale database.\n\nTo trigger cutover, please provide 'performCutover' parameter when the Scaling operation is in Waiting state.",
  ).nullish(),
  "performCutover": z.boolean().describe(
    "To trigger customer controlled manual cutover during the wait state while Scaling operation is in progress.\n\nThis property parameter is only applicable for scaling operations that are initiated along with 'manualCutover' parameter.\n\nThis property is only applicable when scaling database from Business Critical/General Purpose/Premium/Standard tier to Hyperscale tier is already in progress.\n\nWhen performCutover is specified, the scaling operation will trigger cutover and perform role-change to Hyperscale database.",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "Specifies the availability zone the database is pinned to.",
  ).nullish(),
  "encryptionProtectorAutoRotation": z.boolean().describe(
    "The flag to enable or disable auto rotation of database encryption protector AKV key.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Specifies the provisioning state for this resource",
  ).nullish(),
});

const DatabaseUserIdentity = z.looseObject({
  "principalId": z.string().describe("The Azure Active Directory principal id.")
    .nullish(),
  "clientId": z.string().describe("The Azure Active Directory client id.")
    .nullish(),
});

const DatabaseIdentity = z.looseObject({
  "type": z.string().describe("The identity type").nullish(),
  "tenantId": z.string().describe("The Azure Active Directory tenant id.")
    .nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    DatabaseUserIdentity.nullable(),
  ).describe("The resource ids of the user assigned identities to use")
    .nullish(),
});

const Database = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the database.").nullish(),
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
  "properties": DatabaseProperties.describe("Resource properties.").nullish(),
  "sku": Sku.describe(
    "The database SKU.\n\nThe list of SKUs may vary by region and support offer. To determine the SKUs (including the SKU name, tier/edition, family, and capacity) that are available to your subscription in an Azure region, use the `Capabilities_ListByLocation` REST API or one of the following commands:\n\n```azurecli\naz sql db list-editions -l <location> -o table\n```\n\n```powershell\nGet-AzSqlServerServiceObjective -Location <location>\n```",
  ).nullish(),
  "kind": z.string().describe(
    "Kind of database. This is metadata used for the Azure portal experience.",
  ).nullish(),
  "managedBy": z.string().describe("Resource that manages the database.")
    .nullish(),
  "identity": DatabaseIdentity.describe(
    "The Azure Active Directory identity of the database.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DatabasePropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "identity": DatabaseIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "sku": SkuUpdate.nullish(),
  "identity": DatabaseIdentityUpdate.nullish(),
  "properties": DatabaseUpdatePropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "serverName": z.string().describe("Path parameter serverName.").optional(),
  "name": z.string().describe(
    "Name of the server-database (path parameter databaseName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "createMode": z.string().describe(
      "Specifies the mode of database creation.\n\nDefault: regular database creation.\n\nCopy: creates a database as a copy of an existing database. sourceDatabaseId must be specified as the resource ID of the source database.\n\nSecondary: creates a database as a secondary replica of an existing database. sourceDatabaseId must be specified as the resource ID of the existing primary database.\n\nPointInTimeRestore: Creates a database by restoring a point in time backup of an existing database. sourceDatabaseId must be specified as the resource ID of the existing database, and restorePointInTime must be specified.\n\nRecovery: Creates a database by restoring a geo-replicated backup. sourceDatabaseId must be specified as the recoverable database resource ID to restore.\n\nRestore: Creates a database by restoring a backup of a deleted database. sourceDatabaseId must be specified. If sourceDatabaseId is the database's original resource ID, then sourceDatabaseDeletionDate must be specified. Otherwise sourceDatabaseId must be the restorable dropped database resource ID and sourceDatabaseDeletionDate is ignored. restorePointInTime may also be specified to restore from an earlier point in time.\n\nRestoreLongTermRetentionBackup: Creates a database by restoring from a long term retention vault. recoveryServicesRecoveryPointResourceId must be specified as the recovery point resource ID.\n\nCopy, Secondary, and RestoreLongTermRetentionBackup are not supported for DataWarehouse edition. Known values: Default, Copy, Secondary, PointInTimeRestore, Restore, Recovery, RestoreExternalBackup, RestoreExternalBackupSecondary, RestoreLongTermRetentionBackup, OnlineSecondary. Set at create; cannot change.",
    ).nullish(),
    "collation": z.string().describe(
      "The collation of the database. Set at create; cannot change.",
    ).nullish(),
    "maxSizeBytes": z.number().int().describe(
      "The max size of the database expressed in bytes.",
    ).nullish(),
    "sampleName": z.string().describe(
      "The name of the sample schema to apply when creating this database. Known values: AdventureWorksLT, WideWorldImportersStd, WideWorldImportersFull. Set at create; cannot change.",
    ).nullish(),
    "elasticPoolId": z.string().describe(
      "The resource identifier of the elastic pool containing this database.",
    ).nullish(),
    "sourceDatabaseId": z.string().describe(
      "The resource identifier of the source database associated with create operation of this database. Set at create; cannot change.",
    ).nullish(),
    "restorePointInTime": z.string().describe(
      "Specifies the point in time (ISO8601 format) of the source database that will be restored to create the new database. Set at create; cannot change.",
    ).nullish(),
    "sourceDatabaseDeletionDate": z.string().describe(
      "Specifies the time that the database was deleted. Set at create; cannot change.",
    ).nullish(),
    "recoveryServicesRecoveryPointId": z.string().describe(
      "The resource identifier of the recovery point associated with create operation of this database. Set at create; cannot change.",
    ).nullish(),
    "longTermRetentionBackupResourceId": z.string().describe(
      "The resource identifier of the long term retention backup associated with create operation of this database. Set at create; cannot change.",
    ).nullish(),
    "recoverableDatabaseId": z.string().describe(
      "The resource identifier of the recoverable database associated with create operation of this database. Set at create; cannot change.",
    ).nullish(),
    "restorableDroppedDatabaseId": z.string().describe(
      "The resource identifier of the restorable dropped database associated with create operation of this database. Set at create; cannot change.",
    ).nullish(),
    "catalogCollation": z.string().describe(
      "Collation of the metadata catalog. Known values: DATABASE_DEFAULT, SQL_Latin1_General_CP1_CI_AS. Set at create; cannot change.",
    ).nullish(),
    "zoneRedundant": z.boolean().describe(
      "Whether or not this database is zone redundant, which means the replicas of this database will be spread across multiple availability zones.",
    ).nullish(),
    "licenseType": z.string().describe(
      "The license type to apply for this database. `LicenseIncluded` if you need a license, or `BasePrice` if you have a license and are eligible for the Azure Hybrid Benefit. Known values: LicenseIncluded, BasePrice.",
    ).nullish(),
    "readScale": z.string().describe(
      "The state of read-only routing. If enabled, connections that have application intent set to readonly in their connection string may be routed to a readonly secondary replica in the same region. Not applicable to a Hyperscale database within an elastic pool. Known values: Enabled, Disabled.",
    ).nullish(),
    "highAvailabilityReplicaCount": z.number().int().describe(
      "The number of secondary replicas associated with the Business Critical, Premium, or Hyperscale edition database that are used to provide high availability. Not applicable to a Hyperscale database within an elastic pool.",
    ).nullish(),
    "secondaryType": z.string().describe(
      "The secondary type of the database if it is a secondary.  Valid values are Geo, Named and Standby. Known values: Geo, Named, Standby.",
    ).nullish(),
    "autoPauseDelay": z.number().int().describe(
      "Time in minutes after which database is automatically paused. A value of -1 means that automatic pause is disabled",
    ).nullish(),
    "requestedBackupStorageRedundancy": z.string().describe(
      "The storage account type to be used to store backups for this database. Known values: Geo, Local, Zone, GeoZone.",
    ).nullish(),
    "minCapacity": z.number().describe(
      "Minimal capacity that database will always have allocated, if not paused",
    ).nullish(),
    "maintenanceConfigurationId": z.string().describe(
      "Maintenance configuration id assigned to the database. This configuration defines the period when the maintenance updates will occur.",
    ).nullish(),
    "isLedgerOn": z.boolean().describe(
      "Whether or not this database is a ledger database, which means all tables in the database are ledger tables. Note: the value of this property cannot be changed after the database has been created.",
    ).nullish(),
    "federatedClientId": z.string().describe(
      "The Client id used for cross tenant per database CMK scenario",
    ).nullish(),
    "keys": z.record(z.string(), DatabaseKeyInput.nullable()).describe(
      "The resource ids of the user assigned identities to use",
    ).nullish(),
    "encryptionProtector": z.string().describe(
      "The azure key vault URI of the database if it's configured with per Database Customer Managed Keys.",
    ).nullish(),
    "preferredEnclaveType": z.string().describe(
      "Type of enclave requested on the database i.e. Default or VBS enclaves. Known values: Default, VBS.",
    ).nullish(),
    "useFreeLimit": z.boolean().describe(
      "Whether or not the database uses free monthly limits. Allowed on one database in a subscription.",
    ).nullish(),
    "freeLimitExhaustionBehavior": z.string().describe(
      "Specifies the behavior when monthly free limits are exhausted for the free database.\n\nAutoPause: The database will be auto paused upon exhaustion of free limits for remainder of the month.\n\nBillForUsage: The database will continue to be online upon exhaustion of free limits and any overage will be billed. Known values: AutoPause, BillOverUsage.",
    ).nullish(),
    "sourceResourceId": z.string().describe(
      "The resource identifier of the source associated with the create operation of this database.\n\nThis property is only supported for DataWarehouse edition and allows to restore across subscriptions.\n\nWhen sourceResourceId is specified, sourceDatabaseId, recoverableDatabaseId, restorableDroppedDatabaseId and sourceDatabaseDeletionDate must not be specified and CreateMode must be PointInTimeRestore, Restore or Recover.\n\nWhen createMode is PointInTimeRestore, sourceResourceId must be the resource ID of the existing database or existing sql pool, and restorePointInTime must be specified.\n\nWhen createMode is Restore, sourceResourceId must be the resource ID of restorable dropped database or restorable dropped sql pool.\n\nWhen createMode is Recover, sourceResourceId must be the resource ID of recoverable database or recoverable sql pool.\n\nWhen source subscription belongs to a different tenant than target subscription, “x-ms-authorization-auxiliary” header must contain authentication token for the source tenant. For more details about “x-ms-authorization-auxiliary” header see https://docs.microsoft.com/en-us/azure/azure-resource-manager/management/authenticate-multi-tenant Set at create; cannot change.",
    ).nullish(),
    "manualCutover": z.boolean().describe(
      "Whether or not customer controlled manual cutover needs to be done during Update Database operation to Hyperscale tier.\n\nThis property is only applicable when scaling database from Business Critical/General Purpose/Premium/Standard tier to Hyperscale tier.\n\nWhen manualCutover is specified, the scaling operation will wait for user input to trigger cutover to Hyperscale database.\n\nTo trigger cutover, please provide 'performCutover' parameter when the Scaling operation is in Waiting state.",
    ).nullish(),
    "performCutover": z.boolean().describe(
      "To trigger customer controlled manual cutover during the wait state while Scaling operation is in progress.\n\nThis property parameter is only applicable for scaling operations that are initiated along with 'manualCutover' parameter.\n\nThis property is only applicable when scaling database from Business Critical/General Purpose/Premium/Standard tier to Hyperscale tier is already in progress.\n\nWhen performCutover is specified, the scaling operation will trigger cutover and perform role-change to Hyperscale database.",
    ).nullish(),
    "availabilityZone": z.string().describe(
      "Specifies the availability zone the database is pinned to. Known values: NoPreference, 1, 2, 3.",
    ).nullish(),
    "encryptionProtectorAutoRotation": z.boolean().describe(
      "The flag to enable or disable auto rotation of database encryption protector AKV key.",
    ).nullish(),
  }).describe("Resource properties.").nullish(),
  "sku": SkuInput.describe(
    "The database SKU.\n\nThe list of SKUs may vary by region and support offer. To determine the SKUs (including the SKU name, tier/edition, family, and capacity) that are available to your subscription in an Azure region, use the `Capabilities_ListByLocation` REST API or one of the following commands:\n\n```azurecli\naz sql db list-editions -l <location> -o table\n```\n\n```powershell\nGet-AzSqlServerServiceObjective -Location <location>\n```",
  ).nullish(),
  "identity": DatabaseIdentityInput.describe(
    "The Azure Active Directory identity of the database. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Sql/servers/databases. Registered at `@swamp/azure/sql/server-database`. */
export const model = {
  type: "@swamp/azure/sql/server-database",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Sql/servers/databases as last read from Azure",
      schema: Database,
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
      description: "A server-database found by list, named from its ARM ID",
      schema: Database,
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
        "Create the server-database, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a database.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The child resources to include in the response.",
        ).optional(),
        "$filter": z.string().describe(
          "An OData filter expression that filters elements in the collection.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the server-database is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The child resources to include in the response.",
        ).optional(),
        "$filter": z.string().describe(
          "An OData filter expression that filters elements in the collection.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List server-database resources; each is stored as an item named from its ARM ID. Operations: listByServer.",
      arguments: z.object({
        listOperation: z.enum(["listByServer"]).default("listByServer")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The number of elements to return from the collection.",
        ).optional(),
        "$skip": z.number().int().describe(
          "The number of elements in the collection to skip.",
        ).optional(),
        "$filter": z.string().describe(
          "An OData filter expression that filters elements in the collection.",
        ).optional(),
        "$orderby": z.string().describe("How the results should be ordered.")
          .optional(),
        "$skipToken": z.string().optional(),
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
    "listByDatabase": {
      description: "List database columns",
      arguments: z.object({
        "schema": z.array(z.string()).optional(),
        "table": z.array(z.string()).optional(),
        "column": z.array(z.string()).optional(),
        "orderBy": z.array(z.string()).optional(),
        "$skiptoken": z.string().describe(
          "An opaque token that identifies a starting point in the collection.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByDatabase"],
          "listByDatabase",
          args,
          false,
        ),
    },
    "revalidate": {
      description:
        "Revalidates an existing encryption protector for a particular database.",
      arguments: z.object({
        "encryptionProtectorName": z.string().describe(
          "Path parameter encryptionProtectorName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["revalidate"],
          "revalidate",
          args,
          true,
        ),
    },
    "revert": {
      description:
        "Reverts an existing encryption protector for a particular database.",
      arguments: z.object({
        "encryptionProtectorName": z.string().describe(
          "Path parameter encryptionProtectorName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["revert"], "revert", args, true),
    },
    "databaseOperationsListByDatabase": {
      description: "Gets a list of operations performed on the database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["databaseOperationsListByDatabase"],
          "databaseOperationsListByDatabase",
          args,
          false,
        ),
    },
    "cancel": {
      description: "Cancels the asynchronous operation on the database.",
      arguments: z.object({
        "operationId": z.string().describe("Path parameter operationId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "export": {
      description: "Exports a database.",
      arguments: z.object({
        "storageKeyType": z.string().describe(
          "Storage key type: StorageAccessKey, SharedAccessKey, or ManagedIdentity. Known values: SharedAccessKey, StorageAccessKey, ManagedIdentity. Set at create; cannot change.",
        ).nullish(),
        "storageKey": z.string().describe(
          "Storage key for the storage account. If StorageKeyType is ManagedIdentity, this field should specify the Managed Identity's resource ID. Set at create; cannot change.",
        ).nullish(),
        "storageUri": z.string().describe(
          "Storage Uri. Set at create; cannot change.",
        ).nullish(),
        "administratorLogin": z.string().describe(
          "Administrator login name. If AuthenticationType is ManagedIdentity, this field should specify the Managed Identity's resource ID. Set at create; cannot change.",
        ).nullish(),
        "administratorLoginPassword": z.string().meta({ sensitive: true })
          .describe(
            "Administrator login password. If AuthenticationType is ManagedIdentity, this field should not be specified. Set at create; cannot change.",
          ).nullish(),
        "authenticationType": z.string().describe(
          "Type of credentials provided for access to the target SQL server: SQL, ADPassword or ManagedIdentity. Set at create; cannot change.",
        ).nullish(),
        "networkIsolation": NetworkIsolationSettingsInput.describe(
          "Optional resource information to enable network isolation for request. Set at create; cannot change.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["export"],
          "export",
          args,
          true,
          "secretResult",
        ),
    },
    "failover": {
      description: "Failovers a database.",
      arguments: z.object({
        "replicaType": z.string().describe(
          "The type of replica to be failed over. Known values: Primary, ReadableSecondary.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["failover"], "failover", args, true),
    },
    "importDatabase": {
      description: "Imports a bacpac into a new database.",
      arguments: z.object({
        "storageKeyType": z.string().describe(
          "Storage key type: StorageAccessKey, SharedAccessKey, or ManagedIdentity. Known values: SharedAccessKey, StorageAccessKey, ManagedIdentity. Set at create; cannot change.",
        ).nullish(),
        "storageKey": z.string().describe(
          "Storage key for the storage account. If StorageKeyType is ManagedIdentity, this field should specify the Managed Identity's resource ID. Set at create; cannot change.",
        ).nullish(),
        "storageUri": z.string().describe(
          "Storage Uri. Set at create; cannot change.",
        ).nullish(),
        "administratorLogin": z.string().describe(
          "Administrator login name. If AuthenticationType is ManagedIdentity, this field should specify the Managed Identity's resource ID. Set at create; cannot change.",
        ).nullish(),
        "administratorLoginPassword": z.string().meta({ sensitive: true })
          .describe(
            "Administrator login password. If AuthenticationType is ManagedIdentity, this field should not be specified. Set at create; cannot change.",
          ).nullish(),
        "authenticationType": z.string().describe(
          "Type of credentials provided for access to the target SQL server: SQL, ADPassword or ManagedIdentity. Set at create; cannot change.",
        ).nullish(),
        "networkIsolation": NetworkIsolationSettingsInput.describe(
          "Optional resource information to enable network isolation for request. Set at create; cannot change.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["importDatabase"],
          "importDatabase",
          args,
          true,
          "secretResult",
        ),
    },
    "rename": {
      description: "Renames a database.",
      arguments: z.object({
        "id": z.string().describe("The target ID for the resource").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["rename"], "rename", args, true),
    },
    "pause": {
      description: "Pauses a database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["pause"], "pause", args, true),
    },
    "resume": {
      description: "Resumes a database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resume"], "resume", args, true),
    },
    "upgradeDataWarehouse": {
      description: "Upgrades a data warehouse.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["upgradeDataWarehouse"],
          "upgradeDataWarehouse",
          args,
          true,
        ),
    },
    "databaseUsagesListByDatabase": {
      description: "Gets database usages.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["databaseUsagesListByDatabase"],
          "databaseUsagesListByDatabase",
          args,
          false,
        ),
    },
    "databasesCreate": {
      description: "Creates a restore point for a data warehouse.",
      arguments: z.object({
        "restorePointLabel": z.string().describe(
          "The restore point label to apply",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["databasesCreate"],
          "databasesCreate",
          args,
          true,
        ),
    },
    "listCurrentByDatabase": {
      description: "Gets the sensitivity labels of a given database",
      arguments: z.object({
        "$skipToken": z.string().optional(),
        "$count": z.boolean().optional(),
        "$filter": z.string().describe(
          "An OData filter expression that filters elements in the collection.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCurrentByDatabase"],
          "listCurrentByDatabase",
          args,
          false,
        ),
    },
    "sensitivityLabelsUpdate": {
      description:
        "Update sensitivity labels of a given database using an operations batch.",
      arguments: z.object({
        "operations": z.array(SensitivityLabelUpdateInput).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["sensitivityLabelsUpdate"],
          "sensitivityLabelsUpdate",
          args,
          true,
        ),
    },
    "listRecommendedByDatabase": {
      description: "Gets the sensitivity labels of a given database",
      arguments: z.object({
        "$skipToken": z.string().optional(),
        "includeDisabledRecommendations": z.boolean().describe(
          "Specifies whether to include disabled recommendations or not.",
        ).optional(),
        "$filter": z.string().describe(
          "An OData filter expression that filters elements in the collection.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listRecommendedByDatabase"],
          "listRecommendedByDatabase",
          args,
          false,
        ),
    },
    "recommendedSensitivityLabelsUpdate": {
      description:
        "Update recommended sensitivity labels states of a given database using an operations batch.",
      arguments: z.object({
        "operations": z.array(RecommendedSensitivityLabelUpdateInput).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recommendedSensitivityLabelsUpdate"],
          "recommendedSensitivityLabelsUpdate",
          args,
          true,
        ),
    },
    "sensitivityLabelsListByDatabase": {
      description: "Gets the sensitivity labels of a given database",
      arguments: z.object({
        "$filter": z.string().describe(
          "An OData filter expression that filters elements in the collection.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["sensitivityLabelsListByDatabase"],
          "sensitivityLabelsListByDatabase",
          args,
          false,
        ),
    },
    "synapseLinkWorkspacesListByDatabase": {
      description: "Gets all synapselink workspaces for a database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["synapseLinkWorkspacesListByDatabase"],
          "synapseLinkWorkspacesListByDatabase",
          args,
          false,
        ),
    },
    "queriesListByDatabase": {
      description: "Get top resource consuming queries of a database",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["queriesListByDatabase"],
          "queriesListByDatabase",
          args,
          false,
        ),
    },
    "listByQuery": {
      description: "Get query statistics.",
      arguments: z.object({
        "topQueryName": z.string().describe("Path parameter topQueryName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByQuery"],
          "listByQuery",
          args,
          false,
        ),
    },
    "topQueriesQueryTextListByQuery": {
      description: "Gets the text of a query in a database.",
      arguments: z.object({
        "topQueryName": z.string().describe("Path parameter topQueryName."),
        "includeQueryText": z.boolean().describe(
          "Whether to include query text in the response. Defaults to false.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["topQueriesQueryTextListByQuery"],
          "topQueriesQueryTextListByQuery",
          args,
          false,
        ),
    },
  },
};
