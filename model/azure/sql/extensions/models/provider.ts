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

// Auto-generated extension model for @swamp/azure/sql/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql operations with no resource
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
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/checkNameAvailability",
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
      "2014-04-01",
    ],
  },
  "deletedServersList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/deletedServers",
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
    ],
  },
  "listByLocation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/capabilities",
    "lro": false,
    "query": [
      {
        "arg": "include",
        "wire": "include",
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
      "2018-06-01-preview",
      "2017-10-01-preview",
      "2015-05-01",
      "2014-04-01",
    ],
    "pathArgs": {
      "locationName": "locationName",
    },
  },
  "longTermRetentionBackupsListByLocation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionBackups",
    "lro": false,
    "query": [
      {
        "arg": "onlyLatestPerDatabase",
        "wire": "onlyLatestPerDatabase",
      },
      {
        "arg": "databaseState",
        "wire": "databaseState",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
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
    "pathArgs": {
      "locationName": "locationName",
    },
  },
  "longTermRetentionManagedInstanceBackupsListByLocation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstanceBackups",
    "lro": false,
    "query": [
      {
        "arg": "onlyLatestPerDatabase",
        "wire": "onlyLatestPerDatabase",
      },
      {
        "arg": "databaseState",
        "wire": "databaseState",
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
      "2018-06-01-preview",
    ],
    "pathArgs": {
      "locationName": "locationName",
    },
  },
  "listByInstance": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionManagedInstanceBackups",
    "lro": false,
    "query": [
      {
        "arg": "onlyLatestPerDatabase",
        "wire": "onlyLatestPerDatabase",
      },
      {
        "arg": "databaseState",
        "wire": "databaseState",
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
      "2018-06-01-preview",
    ],
    "pathArgs": {
      "locationName": "locationName",
      "managedInstanceName": "managedInstanceName",
    },
  },
  "listByServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionServers/{longTermRetentionServerName}/longTermRetentionBackups",
    "lro": false,
    "query": [
      {
        "arg": "onlyLatestPerDatabase",
        "wire": "onlyLatestPerDatabase",
      },
      {
        "arg": "databaseState",
        "wire": "databaseState",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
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
    "pathArgs": {
      "locationName": "locationName",
      "longTermRetentionServerName": "longTermRetentionServerName",
    },
  },
  "completeRestore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/managedDatabaseRestoreAzureAsyncOperation/{operationId}/completeRestore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "lastBackupName",
        "wire": "lastBackupName",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-03-01-preview",
    ],
    "pathArgs": {
      "locationName": "locationName",
      "operationId": "operationId",
    },
  },
  "listSyncDatabaseIds": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/syncDatabaseIds",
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
      "2019-06-01-preview",
      "2015-05-01-preview",
    ],
    "pathArgs": {
      "locationName": "locationName",
    },
  },
  "listByResourceGroupLocation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionBackups",
    "lro": false,
    "query": [
      {
        "arg": "onlyLatestPerDatabase",
        "wire": "onlyLatestPerDatabase",
      },
      {
        "arg": "databaseState",
        "wire": "databaseState",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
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
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "locationName": "locationName",
    },
  },
  "longTermRetentionManagedInstanceBackupsListByResourceGroupLocation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstanceBackups",
    "lro": false,
    "query": [
      {
        "arg": "onlyLatestPerDatabase",
        "wire": "onlyLatestPerDatabase",
      },
      {
        "arg": "databaseState",
        "wire": "databaseState",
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
      "2018-06-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "locationName": "locationName",
    },
  },
  "listByResourceGroupInstance": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionManagedInstanceBackups",
    "lro": false,
    "query": [
      {
        "arg": "onlyLatestPerDatabase",
        "wire": "onlyLatestPerDatabase",
      },
      {
        "arg": "databaseState",
        "wire": "databaseState",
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
      "2018-06-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "locationName": "locationName",
      "managedInstanceName": "managedInstanceName",
    },
  },
  "listByResourceGroupServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionServers/{longTermRetentionServerName}/longTermRetentionBackups",
    "lro": false,
    "query": [
      {
        "arg": "onlyLatestPerDatabase",
        "wire": "onlyLatestPerDatabase",
      },
      {
        "arg": "databaseState",
        "wire": "databaseState",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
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
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "locationName": "locationName",
      "longTermRetentionServerName": "longTermRetentionServerName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkNameAvailability": {
    "provider": "Microsoft.Sql",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.Sql/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2014-04-01",
    ],
    "fieldVersions": [],
  },
  "deletedServersList": {
    "provider": "Microsoft.Sql",
    "resourceType": "deletedServers",
    "instancePath": "/providers/Microsoft.Sql/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
    ],
    "fieldVersions": [],
  },
  "listByLocation": {
    "provider": "Microsoft.Sql",
    "resourceType": "locations/capabilities",
    "instancePath": "/providers/Microsoft.Sql/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2018-06-01-preview",
      "2017-10-01-preview",
      "2015-05-01",
      "2014-04-01",
    ],
    "fieldVersions": [],
  },
  "longTermRetentionBackupsListByLocation": {
    "provider": "Microsoft.Sql",
    "resourceType": "locations/longTermRetentionBackups",
    "instancePath": "/providers/Microsoft.Sql/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2017-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "longTermRetentionManagedInstanceBackupsListByLocation": {
    "provider": "Microsoft.Sql",
    "resourceType": "locations/longTermRetentionManagedInstanceBackups",
    "instancePath": "/providers/Microsoft.Sql/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2018-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByInstance": {
    "provider": "Microsoft.Sql",
    "resourceType":
      "locations/longTermRetentionManagedInstances/longTermRetentionManagedInstanceBackups",
    "instancePath": "/providers/Microsoft.Sql/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2018-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByServer": {
    "provider": "Microsoft.Sql",
    "resourceType":
      "locations/longTermRetentionServers/longTermRetentionBackups",
    "instancePath": "/providers/Microsoft.Sql/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2017-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "completeRestore": {
    "provider": "Microsoft.Sql",
    "resourceType":
      "locations/managedDatabaseRestoreAzureAsyncOperation/completeRestore",
    "instancePath": "/providers/Microsoft.Sql/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2017-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "listSyncDatabaseIds": {
    "provider": "Microsoft.Sql",
    "resourceType": "locations/syncDatabaseIds",
    "instancePath": "/providers/Microsoft.Sql/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2015-05-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroupLocation": {
    "provider": "Microsoft.Sql",
    "resourceType": "locations/longTermRetentionBackups",
    "instancePath": "/providers/Microsoft.Sql/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2017-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "longTermRetentionManagedInstanceBackupsListByResourceGroupLocation": {
    "provider": "Microsoft.Sql",
    "resourceType": "locations/longTermRetentionManagedInstanceBackups",
    "instancePath": "/providers/Microsoft.Sql/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2018-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroupInstance": {
    "provider": "Microsoft.Sql",
    "resourceType":
      "locations/longTermRetentionManagedInstances/longTermRetentionManagedInstanceBackups",
    "instancePath": "/providers/Microsoft.Sql/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2018-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroupServer": {
    "provider": "Microsoft.Sql",
    "resourceType":
      "locations/longTermRetentionServers/longTermRetentionBackups",
    "instancePath": "/providers/Microsoft.Sql/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2017-03-01-preview",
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
});

/** Swamp extension model for Microsoft.Sql operations. Registered at `@swamp/azure/sql/provider`. */
export const model = {
  type: "@swamp/azure/sql/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: listByInstance, listByServer, completeRestore, listByResourceGroupInstance, listByResourceGroupServer",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Determines whether a resource can be created with the specified name.",
      arguments: z.object({
        "name": z.string().nullish(),
        "type": z.enum(["Microsoft.Sql/servers"]).nullish(),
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
    "deletedServersList": {
      description: "Gets a list of all deleted servers in a subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["deletedServersList"],
          OPS["deletedServersList"],
          "deletedServersList",
          args,
          false,
        ),
    },
    "listByLocation": {
      description:
        "Gets the subscription capabilities available for the specified location.",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
        "include": z.string().describe(
          "If specified, restricts the response to only include the selected item. Known values: supportedEditions, supportedElasticPoolEditions, supportedManagedInstanceVersions, supportedInstancePoolEditions, supportedManagedInstanceEditions, supportedJobAgentVersions.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByLocation"],
          OPS["listByLocation"],
          "listByLocation",
          args,
          false,
        ),
    },
    "longTermRetentionBackupsListByLocation": {
      description:
        "Lists the long term retention backups for a given location.",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
        "onlyLatestPerDatabase": z.boolean().describe(
          "Whether or not to only get the latest backup for each database.",
        ).optional(),
        "databaseState": z.string().describe(
          "Whether to query against just live databases, just deleted databases, or all databases. Known values: All, Live, Deleted.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "An opaque token that identifies a starting point in the collection.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of elements to return from the collection.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["longTermRetentionBackupsListByLocation"],
          OPS["longTermRetentionBackupsListByLocation"],
          "longTermRetentionBackupsListByLocation",
          args,
          false,
        ),
    },
    "longTermRetentionManagedInstanceBackupsListByLocation": {
      description:
        "Lists the long term retention backups for managed databases in a given location.",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
        "onlyLatestPerDatabase": z.boolean().describe(
          "Whether or not to only get the latest backup for each database.",
        ).optional(),
        "databaseState": z.string().describe(
          "Whether to query against just live databases, just deleted databases, or all databases. Known values: All, Live, Deleted.",
        ).optional(),
        "$skip": z.number().int().describe(
          "The number of elements in the collection to skip.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of elements to return from the collection.",
        ).optional(),
        "$filter": z.string().describe(
          "An OData filter expression that filters elements in the collection.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["longTermRetentionManagedInstanceBackupsListByLocation"],
          OPS["longTermRetentionManagedInstanceBackupsListByLocation"],
          "longTermRetentionManagedInstanceBackupsListByLocation",
          args,
          false,
        ),
    },
    "listByInstance": {
      description:
        "Lists the long term retention backups for a given managed instance.",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
        "managedInstanceName": z.string().describe(
          "Path parameter managedInstanceName.",
        ),
        "onlyLatestPerDatabase": z.boolean().describe(
          "Whether or not to only get the latest backup for each database.",
        ).optional(),
        "databaseState": z.string().describe(
          "Whether to query against just live databases, just deleted databases, or all databases. Known values: All, Live, Deleted.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByInstance"],
          OPS["listByInstance"],
          "listByInstance",
          args,
          false,
        ),
    },
    "listByServer": {
      description: "Lists the long term retention backups for a given server.",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
        "longTermRetentionServerName": z.string().describe(
          "Path parameter longTermRetentionServerName.",
        ),
        "onlyLatestPerDatabase": z.boolean().describe(
          "Whether or not to only get the latest backup for each database.",
        ).optional(),
        "databaseState": z.string().describe(
          "Whether to query against just live databases, just deleted databases, or all databases. Known values: All, Live, Deleted.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "An opaque token that identifies a starting point in the collection.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of elements to return from the collection.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByServer"],
          OPS["listByServer"],
          "listByServer",
          args,
          false,
        ),
    },
    "completeRestore": {
      description: "Completes the restore operation on a managed database.",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
        "operationId": z.string().describe("Path parameter operationId."),
        "lastBackupName": z.string().describe("The last backup name to apply")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["completeRestore"],
          OPS["completeRestore"],
          "completeRestore",
          args,
          false,
        ),
    },
    "listSyncDatabaseIds": {
      description: "Gets a collection of sync database ids.",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listSyncDatabaseIds"],
          OPS["listSyncDatabaseIds"],
          "listSyncDatabaseIds",
          args,
          false,
        ),
    },
    "listByResourceGroupLocation": {
      description:
        "Lists the long term retention backups for a given location based on resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "locationName": z.string().describe("Path parameter locationName."),
        "onlyLatestPerDatabase": z.boolean().describe(
          "Whether or not to only get the latest backup for each database.",
        ).optional(),
        "databaseState": z.string().describe(
          "Whether to query against just live databases, just deleted databases, or all databases. Known values: All, Live, Deleted.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "An opaque token that identifies a starting point in the collection.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of elements to return from the collection.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByResourceGroupLocation"],
          OPS["listByResourceGroupLocation"],
          "listByResourceGroupLocation",
          args,
          false,
        ),
    },
    "longTermRetentionManagedInstanceBackupsListByResourceGroupLocation": {
      description:
        "Lists the long term retention backups for managed databases in a given location.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "locationName": z.string().describe("Path parameter locationName."),
        "onlyLatestPerDatabase": z.boolean().describe(
          "Whether or not to only get the latest backup for each database.",
        ).optional(),
        "databaseState": z.string().describe(
          "Whether to query against just live databases, just deleted databases, or all databases. Known values: All, Live, Deleted.",
        ).optional(),
        "$skip": z.number().int().describe(
          "The number of elements in the collection to skip.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of elements to return from the collection.",
        ).optional(),
        "$filter": z.string().describe(
          "An OData filter expression that filters elements in the collection.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES[
            "longTermRetentionManagedInstanceBackupsListByResourceGroupLocation"
          ],
          OPS[
            "longTermRetentionManagedInstanceBackupsListByResourceGroupLocation"
          ],
          "longTermRetentionManagedInstanceBackupsListByResourceGroupLocation",
          args,
          false,
        ),
    },
    "listByResourceGroupInstance": {
      description:
        "Lists the long term retention backups for a given managed instance.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "locationName": z.string().describe("Path parameter locationName."),
        "managedInstanceName": z.string().describe(
          "Path parameter managedInstanceName.",
        ),
        "onlyLatestPerDatabase": z.boolean().describe(
          "Whether or not to only get the latest backup for each database.",
        ).optional(),
        "databaseState": z.string().describe(
          "Whether to query against just live databases, just deleted databases, or all databases. Known values: All, Live, Deleted.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByResourceGroupInstance"],
          OPS["listByResourceGroupInstance"],
          "listByResourceGroupInstance",
          args,
          false,
        ),
    },
    "listByResourceGroupServer": {
      description:
        "Lists the long term retention backups for a given server based on resource groups.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "locationName": z.string().describe("Path parameter locationName."),
        "longTermRetentionServerName": z.string().describe(
          "Path parameter longTermRetentionServerName.",
        ),
        "onlyLatestPerDatabase": z.boolean().describe(
          "Whether or not to only get the latest backup for each database.",
        ).optional(),
        "databaseState": z.string().describe(
          "Whether to query against just live databases, just deleted databases, or all databases. Known values: All, Live, Deleted.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "An opaque token that identifies a starting point in the collection.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of elements to return from the collection.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByResourceGroupServer"],
          OPS["listByResourceGroupServer"],
          "listByResourceGroupServer",
          args,
          false,
        ),
    },
  },
};
